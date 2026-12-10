"""Scan crop -> scene spec (see src/lib/figure-scene.ts).

    python vec.py <crop.png> <width_mm> [out.json]

1. text: OCR for words; letter-sized marks it skipped are read by matching
   against Arial glyphs; small rings next to text become a degree sign
2. tables: long horizontal and vertical rules forming a grid with text in it
3. shading (grey or dotted areas), solid fills, dots, arrowheads
4. strokes: skeleton -> paths -> straight segments, arcs, circles, curves;
   collinear pieces joined; runs of short pieces become dashed lines
"""
import sys, json, math
import numpy as np, cv2
from PIL import ImageFont
from skimage.morphology import skeletonize
from vec_helpers import r2, walk, arclen, circle_fit, arc_span, smooth_path, seg_angle, join_collinear, dashes, cluster
import glyph

_ocr = None
def ocr():
    global _ocr
    if _ocr is None:
        from rapidocr_onnxruntime import RapidOCR
        _ocr = RapidOCR()
    return _ocr

ARIAL = ImageFont.truetype("C:/Windows/Fonts/arial.ttf", 100)
ARIAL_I = ImageFont.truetype("C:/Windows/Fonts/ariali.ttf", 100)
CASELESS = set("cosvwxzCOSVWXZ")


class V:
    def __init__(self, png, width_mm):
        g = cv2.imread(png, cv2.IMREAD_GRAYSCALE)
        self.raw = g
        self.H, self.W = g.shape
        self.k = width_mm / self.W
        self.px = lambda mm: mm / self.k
        # halftoned scans print grey as dot patterns: a light blur turns them back into grey
        self.g = cv2.GaussianBlur(g, (0, 0), 1.2)
        self.ink = (g < 150) | (self.g < 175)
        self.items = []
        self.used = np.zeros_like(self.ink)       # ink already turned into items
        # letters are read from ink darker than what is around it, so a label on grey shading stays apart from the shading
        r = int(self.px(1.6)) | 1
        bg = cv2.GaussianBlur(cv2.dilate(self.g, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (r, r))), (0, 0), self.px(0.4)).astype(np.int16)
        self.bg = bg
        self.tink = ((g < 150) & (bg > 215)) | ((self.g < 175) & (bg > 215)) | ((self.g < bg - 55) & (bg <= 215))
        n, self.lab, self.st, self.cen = cv2.connectedComponentsWithStats(self.tink.astype(np.uint8), 8)
        self.ncomp = n

    def mm(self, p): return [r2(p[0] * self.k), r2(p[1] * self.k)]

    def bilevel(self):
        h = np.histogram(self.raw, bins=[0, 40, 215, 256])[0]
        return h[1] < 0.01 * h.sum()

    # ------------------------------------------------------------------ text
    def add_text(self, t, box, italic=False):
        x0, y0, x1, y1 = box
        wmm = (x1 - x0 + 1) * self.k
        hmm = (y1 - y0 + 1) * self.k
        font = ARIAL_I if italic else ARIAL
        L = font.getlength(t) / 100 or 1
        bb = font.getbbox(t)                    # at size 100: ink box
        ink_h = (bb[3] - bb[1]) / 100 or 0.7
        ink_w = (bb[2] - bb[0]) / 100 or L
        size_w = wmm / ink_w
        size_h = hmm / ink_h
        size = size_h if len(t) <= 1 else min(size_w, size_h * 1.15)
        size = min(max(size, 1.8), 9)
        # "at" is the middle of a capital's height on the baseline used by the renderer (y + 0.35·size)
        asc = -bb[1] / 100                       # baseline offset of the ink top (font ascent at 100 = ~ 0.9)
        top_from_base = (ARIAL.getmetrics()[0] - bb[1]) / 100
        base = y0 * self.k + (ARIAL.getmetrics()[0] - bb[1]) / 100 * size
        cy = base - 0.35 * size
        cx = (x0 + x1 + 1) / 2 * self.k
        it = {"type": "text", "text": t, "at": [r2(cx), r2(cy)], "size": r2(size), "_box": [x0, y0, x1, y1]}
        if italic: it["italic"] = True
        self.items.append(it)

    def comps_in(self, box, slack):
        x0, y0, x1, y1 = box
        out = []
        for i in range(1, self.ncomp):
            x, y, w, h, a = self.st[i]
            if x >= x0 - slack and y >= y0 - slack and x + w <= x1 + slack and y + h <= y1 + slack: out.append(i)
        return out

    def texts(self):
        res, _ = ocr()(self.raw)
        taken = set()
        cap_h = []
        for b, t, s in res or []:
            t = t.strip()
            if float(s) < 0.45 or not t: continue
            q = np.array(b, dtype=float)
            ang = math.degrees(math.atan2(q[1][1] - q[0][1], q[1][0] - q[0][0]))
            if 3 < abs(ang) < 177 and len(t) > 1:
                self.tilted(t, q, ang, taken)
                continue
            box = [int(q[:, 0].min()), int(q[:, 1].min()), int(q[:, 0].max()), int(q[:, 1].max())]
            comps = [i for i in self.comps_in(box, int(self.px(0.6))) if i not in taken]
            # a single-character "word" is re-read by glyph matching below
            if not comps or len(t) == 1: continue
            # words made of what OCR saw must not swallow lines: every component small
            if any(self.st[i][3] > self.px(7) or self.st[i][2] > self.px(40) for i in comps): continue
            # OCR sometimes reads dashes or shading as text: most pieces must look like letters
            if not self.letterlike(t, comps): continue
            taken.update(comps)
            t = self.respace(t, comps)
            for t, comps in self.split_far(t, comps):
                m = np.isin(self.lab, comps)
                ys, xs = np.nonzero(m)
                self.used |= m
                self.add_text(t.replace("O", "0") if t.replace("O", "0").replace(" ", "").replace(".", "").isdigit() else t, [xs.min(), ys.min(), xs.max(), ys.max()])
                cap_h.append((ys.max() - ys.min()) * self.k)
        self.glyphs(taken)

    def tilted(self, t, q, ang, taken):
        """A label printed at an angle (along a road, a slope): kept as one text item rotated to match."""
        poly = q.astype(np.float32).reshape(-1, 1, 2)
        comps = []
        for i in range(1, self.ncomp):
            if i in taken: continue
            x, y, w, h, a = self.st[i]
            if max(w, h) > self.px(8): continue
            if cv2.pointPolygonTest(poly, (float(x + w / 2), float(y + h / 2)), False) >= 0: comps.append(i)
        if len(comps) < max(2, len(t.replace(" ", "")) // 2): return
        taken.update(comps)
        self.used |= np.isin(self.lab, comps)
        width = math.hypot(*(q[1] - q[0])) * self.k
        height = math.hypot(*(q[3] - q[0])) * self.k
        size = min(width / ((ARIAL.getlength(t) / 100) or 1), height * 0.85)
        cx, cy = q.mean(0) * self.k
        xs = [self.st[i][0] for i in comps]; ys = [self.st[i][1] for i in comps]
        x1 = [self.st[i][0] + self.st[i][2] for i in comps]; y1 = [self.st[i][1] + self.st[i][3] for i in comps]
        self.items.append({"type": "text", "text": t, "at": [r2(cx), r2(cy)], "size": r2(size), "rotate": r2(ang), "_box": [min(xs), min(ys), max(x1), max(y1)]})

    def split_far(self, t, comps):
        """OCR joins labels that share a line however far apart: split where the gap is much wider than a space."""
        words = t.split(" ")
        if len(words) < 2: return [(t, comps)]
        groups = []
        for i in sorted(comps, key=lambda i: self.st[i][0]):
            x, y, w, h, a = self.st[i]
            if groups and x <= groups[-1][1] + 1:
                groups[-1][1] = max(groups[-1][1], x + w); groups[-1][2].append(i)
            else:
                groups.append([x, x + w, [i]])
        cap = max(self.st[i][3] for i in comps)
        wg = [[groups[0]]]
        for g in groups[1:]:
            if g[0] - wg[-1][-1][1] > 0.3 * cap: wg.append([g])
            else: wg[-1].append(g)
        if len(wg) != len(words): return [(t, comps)]
        out = [[words[0], wg[0]]]
        for wd, grp in zip(words[1:], wg[1:]):
            if grp[0][0] - out[-1][1][-1][1] > 1.6 * cap: out.append([wd, grp])
            else: out[-1][0] += " " + wd; out[-1][1] = out[-1][1] + grp
        return [(w, [i for g in grp for i in g[2]]) for w, grp in out]

    def letterlike(self, t, comps):
        odd = sum(not (c.isalnum() or c in " $.,°%?()-+=×÷:/'&") for c in t)
        if odd > max(1, 0.15 * len(t)): return False
        big = [i for i in comps if self.st[i][3] * self.k >= 1.0]
        if not big: return False
        good = 0
        merged_ok = len(t.replace(" ", "")) > len(big)
        for i in big:
            r = glyph.read(self.lab == i)
            x, y, w, h, a = self.st[i]
            if (r and r[2] >= 0.8) or (merged_ok and w >= 0.9 * h): good += 1   # touching letters read as one piece
        return good >= 0.5 * len(big)

    def respace(self, t, comps):
        """OCR often drops the spaces between words: put them back where the printed gaps are."""
        chars = t.replace(" ", "")
        if len(chars) < 3: return t
        merged = []
        for x0, x1, h in sorted((self.st[i][0], self.st[i][0] + self.st[i][2], self.st[i][3]) for i in comps):
            if merged and x0 <= merged[-1][1] + 1:
                merged[-1][1] = max(merged[-1][1], x1); merged[-1][2] = max(merged[-1][2], h)
            else:
                merged.append([x0, x1, h])
        cap = float(np.percentile([m[2] for m in merged], 90))
        widths = [merged[j][0] - merged[j - 1][1] for j in range(1, len(merged))]
        small = float(np.median(widths)) if widths else 0
        cuts = [j for j, g in enumerate(widths, 1) if g > 0.28 * cap and g > 1.8 * max(1, small)]
        if len(cuts) <= t.count(" "): return t
        if len(merged) == len(chars):          # one piece per letter: the gaps say exactly where
            return "".join((" " if k in cuts else "") + c for k, c in enumerate(chars))
        gaps = [(merged[j][0] + merged[j - 1][1]) / 2 for j in cuts]
        X0, X1 = merged[0][0], merged[-1][1]
        adv = [ARIAL.getlength(c) for c in chars]
        cum = np.cumsum([0] + adv) / (sum(adv) or 1) * (X1 - X0) + X0
        cut = {int(np.argmin(np.abs(cum[1:-1] - g))) + 1 for g in gaps}
        return "".join((" " if k in cut else "") + c for k, c in enumerate(chars))

    def glyphs(self, taken):
        # letter-sized marks, each with its box; a dot just above or below joins it (i, j, ?, !)
        box, members = {}, {}
        dots = []
        for i in range(1, self.ncomp):
            if i in taken: continue
            x, y, w, h, a = self.st[i]
            hm, wm = h * self.k, w * self.k
            if 0.15 <= max(hm, wm) <= 1.0 and a > 0.45 * w * h: dots.append(i)
            if not (1.3 <= hm <= 6.5 and 0.2 <= wm <= 5.5): continue
            if a < 0.06 * w * h: continue
            box[i] = [x, y, x + w, y + h]; members[i] = [i]
        for d in dots:
            x, y, w, h, a = self.st[d]
            cx = x + w / 2
            for i, (bx0, by0, bx1, by1) in box.items():
                if i == d or not (bx0 - w <= cx <= bx1 + w): continue
                gap_below = y - by1; gap_above = by0 - (y + h)
                if -1 <= gap_below <= 0.45 * (by1 - by0) or -1 <= gap_above <= 0.45 * (by1 - by0):
                    members[i].append(d)
                    box[i] = [min(bx0, x), min(by0, y), max(bx1, x + w), max(by1, y + h)]
                    break
        reads = {}
        for i in box:
            r = glyph.read(np.isin(self.lab, members[i]))
            if len(members[i]) > 1:
                alone = glyph.read(self.lab == i)
                if alone and (not r or alone[2] > r[2]):
                    r = alone; members[i] = [i]
                    x, y, w, h, _ = self.st[i]; box[i] = [x, y, x + w, y + h]
            x_, y_, w_, h_, a_ = self.st[i]
            if r and r[0] in "eoOcC0aQ" and len(members[i]) == 1 and a_ > 0.62 * w_ * h_: r = None   # a solid dot, not a letter
            if r and r[2] >= 0.86: reads[i] = r
        if not reads: return
        H = lambda i: box[i][3] - box[i][1]
        hs = [H(i) for i, r in reads.items() if r[0].isupper() or r[0].isdigit()]
        cap = float(np.median(hs)) if hs else max(H(i) for i in reads)
        # group neighbours into words: same line, small gap
        words = []
        for i in sorted(reads, key=lambda i: box[i][0]):
            x, y, x1, y1 = box[i]; h = y1 - y
            for wd in words:
                lx, ly, lx1, ly1 = wd["box"]
                if 0 <= x - lx1 < max(h, ly1 - ly) * 0.55 and min(y1, ly1) - max(y, ly) > 0.4 * min(h, ly1 - ly):
                    wd["ids"].append(i); wd["box"] = [lx, min(ly, y), x1, max(ly1, y1)]
                    break
            else:
                words.append({"ids": [i], "box": [x, y, x1, y1]})
        for wd in words:
            chars, ital = [], []
            for i in wd["ids"]:
                c, style, s = reads[i]
                if c in CASELESS:
                    c = c.upper() if H(i) > 0.86 * cap else c.lower()
                chars.append(c); ital.append(style == "i")
            t = "".join(chars)
            # lone strokes read as letters (ticks, short lines) are not labels
            if t in ("I", "l", "1", "i", "j", "J", "L", "T", "V", "Y", "c", "C") and len(wd["ids"]) == 1:
                x, y, w, h, a = self.st[wd["ids"][0]]
                if a > 0.5 * w * h or w < 0.18 * h or reads[wd["ids"][0]][2] < 0.92: continue
            ids = [m for i in wd["ids"] for m in members[i]]
            self.used |= np.isin(self.lab, ids)
            italic = sum(ital) > len(ital) / 2 and all(ch.islower() for ch in t if ch.isalpha())
            self.add_text(t, wd["box"][:2] + [wd["box"][2] - 1, wd["box"][3] - 1], italic)
            taken.update(ids)
        self.degrees(taken)

    def degrees(self, taken):
        """A small ring just right of a number's top is a degree sign."""
        texts = [it for it in self.items if it["type"] == "text"]
        for i in range(1, self.ncomp):
            if i in taken: continue
            x, y, w, h, a = self.st[i]
            if not (self.px(0.35) <= max(w, h) <= self.px(1.5)): continue
            for t in texts:
                bx0, by0, bx1, by1 = t["_box"]
                if 0 <= x - bx1 <= self.px(0.9) and abs(y - by0) <= self.px(0.7) and not t["text"].endswith("°"):
                    t["text"] += "°"
                    t["_box"] = [bx0, by0, x + w - 1, by1]
                    self.used |= self.lab == i
                    taken.add(i)
                    break

    # ---------------------------------------------------------------- tables
    def tables(self):
        free = self.ink & ~self.used
        hk = cv2.getStructuringElement(cv2.MORPH_RECT, (int(self.px(5)), 1))
        vk = cv2.getStructuringElement(cv2.MORPH_RECT, (1, int(self.px(3.5))))
        hor = cv2.morphologyEx(free.astype(np.uint8), cv2.MORPH_OPEN, hk).astype(bool)
        ver = cv2.morphologyEx(free.astype(np.uint8), cv2.MORPH_OPEN, vk).astype(bool)
        grid = cv2.dilate((hor | ver).astype(np.uint8), np.ones((5, 5), np.uint8))
        n, lab, st, _ = cv2.connectedComponentsWithStats(grid, 8)
        texts = [it for it in self.items if it["type"] == "text"]
        for gi in range(1, n):
            x, y, w, h, a = st[gi]
            if w < self.px(15) or h < self.px(6): continue
            reg = lab == gi
            H_ = hor & reg; V_ = ver & reg
            hl = runs_h(H_, self.px(4))
            vl = runs_v(V_, self.px(3))
            if len(hl) < 2 or len(vl) < 2: continue
            ys = cluster([r[0] for r in hl], self.px(0.9))
            xs = cluster([r[0] for r in vl], self.px(0.9))
            x0, x1, y0, y1 = xs[0], xs[-1], ys[0], ys[-1]
            if len(xs) < 2 or len(ys) < 2 or len(xs) > 14 or len(ys) > 16: continue
            inside = [t for t in texts if x0 < t["_box"][0] and t["_box"][2] < x1 and y0 < t["_box"][1] and t["_box"][3] < y1]
            nr, nc = len(ys) - 1, len(xs) - 1
            cw = np.diff(xs); rh = np.diff(ys)
            square_grid = nr >= 3 and nc >= 3 and cw.std() < 0.08 * cw.mean() and rh.std() < 0.08 * rh.mean() and abs(cw.mean() - rh.mean()) < 0.15 * cw.mean()
            if square_grid or len(inside) < 2 or nr * nc < 2: continue
            tol = self.px(0.9)
            def hcov(yv, xa, xb):
                return any(abs(r[0] - yv) < tol and r[1] <= xa + tol and r[2] >= xb - tol for r in hl)
            def vcov(xv, ya, yb):
                return any(abs(r[0] - xv) < tol and r[1] <= ya + tol and r[2] >= yb - tol for r in vl)
            par = list(range(nr * nc))
            def f2(i):
                while par[i] != i:
                    par[i] = par[par[i]]; i = par[i]
                return i
            for r in range(nr):
                for c in range(nc):
                    if c + 1 < nc and not vcov(xs[c + 1], ys[r], ys[r + 1]): par[f2(r * nc + c)] = f2(r * nc + c + 1)
                    if r + 1 < nr and not hcov(ys[r + 1], xs[c], xs[c + 1]): par[f2(r * nc + c)] = f2((r + 1) * nc + c)
            groups = {}
            for r in range(nr):
                for c in range(nc): groups.setdefault(f2(r * nc + c), []).append((r, c))
            cells, ok = [], True
            for rc in groups.values():
                rs = [p for p, _ in rc]; cs = [q for _, q in rc]
                if (max(rs) - min(rs) + 1) * (max(cs) - min(cs) + 1) != len(rc): ok = False; break
                r0, c0, r1, c1 = min(rs), min(cs), max(rs) + 1, max(cs) + 1
                tx = [t for t in inside if xs[c0] < (t["_box"][0] + t["_box"][2]) / 2 < xs[c1] and ys[r0] < (t["_box"][1] + t["_box"][3]) / 2 < ys[r1]]
                tx.sort(key=lambda t: (t["_box"][1], t["_box"][0]))
                lines = []
                for t in tx:
                    if lines and abs(lines[-1][0] - t["_box"][1]) < (t["_box"][3] - t["_box"][1]) * 0.6: lines[-1][1].append(t)
                    else: lines.append([t["_box"][1], [t]])
                cell = {"row": r0, "col": c0, "text": "\n".join(" ".join(u["text"] for u in sorted(l[1], key=lambda u: u["_box"][0])) for l in lines)}
                if r1 - r0 > 1: cell["rowSpan"] = r1 - r0
                if c1 - c0 > 1: cell["colSpan"] = c1 - c0
                if tx:
                    left = min(t["_box"][0] for t in tx); right = max(t["_box"][2] for t in tx)
                    gl, gr = left - xs[c0], xs[c1] - right
                    if gl < gr * 0.45: cell["align"] = "left"
                    elif gr < gl * 0.45: cell["align"] = "right"
                    if any(t.get("italic") for t in tx): cell["italic"] = True
                # a shaded header cell
                sub = self.g[int(ys[r0]) + 3:int(ys[r1]) - 3, int(xs[c0]) + 3:int(xs[c1]) - 3]
                if sub.size and np.mean((sub > 60) & (sub < 215)) > 0.35: cell["fill"] = "light"
                cells.append(cell)
            if not ok or len(cells) < 2: continue
            wl = float(np.median([r[3] for r in hl + vl])) * self.k
            size = float(np.median([t["size"] for t in inside]))
            self.items = [it for it in self.items if not any(it is t for t in inside)]
            self.items.append({"type": "table", "at": self.mm([xs[0], ys[0]]), "cols": [r2(v * self.k) for v in cw], "rows": [r2(v * self.k) for v in rh], "cells": sorted(cells, key=lambda c: (c["row"], c["col"])), "size": r2(size), "width": r2(max(0.15, wl)), "_z": 1})
            self.used |= (cv2.dilate((H_ | V_).astype(np.uint8), np.ones((3, 3), np.uint8)).astype(bool) & self.ink)

    # --------------------------------------------------------------- regions
    def lines_mask(self, length_mm=3.0):
        """Ink that runs straight for a few mm in any of four directions: real lines, never stipple or halftone."""
        ink = ((self.raw < 128) if self.bilevel() else (self.g < 110)).astype(np.uint8)
        L = max(5, int(self.px(length_mm)))
        out = np.zeros_like(ink)
        for deg in range(0, 180, 10):
            k = np.zeros((L, L), np.uint8)
            c = (L - 1) / 2; dx = math.cos(math.radians(deg)) * c; dy = math.sin(math.radians(deg)) * c
            cv2.line(k, (int(round(c - dx)), int(round(c - dy))), (int(round(c + dx)), int(round(c + dy))), 1, 1)
            out |= cv2.morphologyEx(ink, cv2.MORPH_OPEN, k)
        return cv2.dilate(out, np.ones((3, 3), np.uint8)).astype(bool)

    def label_hole(self, c, textzone):
        """A hole in shading that is mostly a label is not a hole: the label sits on the shading."""
        m = np.zeros(textzone.shape, np.uint8)
        cv2.drawContours(m, [c], -1, 1, -1)
        zone = cv2.dilate(textzone.astype(np.uint8), np.ones((9, 9), np.uint8)).astype(bool)
        return (m.astype(bool) & zone).sum() > 0.5 * m.sum()

    def regions(self):
        g = self.g.astype(np.float32)
        free = self.ink & ~self.used
        textzone = cv2.dilate(self.used.astype(np.uint8), np.ones((7, 7), np.uint8)).astype(bool)
        keep = self.lines_mask()
        if self.bilevel():
            # stipple: a scatter of black specks whose density, not each speck, is the shade
            dark = (self.raw < 128).astype(np.float32) * (~textzone) * (~keep)
            dens = cv2.GaussianBlur(dark, (0, 0), self.px(0.5))
            mid = (dens > 0.1) & (dens < 0.9)
            tone_img = cv2.GaussianBlur(self.raw, (0, 0), self.px(0.5))
        else:
            g2 = cv2.GaussianBlur(self.raw, (0, 0), self.px(0.25))          # flattens even coarse halftone
            band = ((g2 > 55) & (g2 < 228)).astype(np.uint8) * (~keep) * (~textzone)
            # thin grey lines (a graph's grid) are lines, not shading: only areas wider than 1.2 mm count
            q = int(self.px(1.2)) | 1
            band = cv2.morphologyEx(band.astype(np.uint8), cv2.MORPH_OPEN, np.ones((q, q), np.uint8)).astype(np.float32)
            dens = cv2.GaussianBlur(band, (0, 0), self.px(0.3))
            mid = dens > 0.45
            tone_img = g2
        k = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (int(self.px(2.8)) | 1,) * 2)
        shade = cv2.morphologyEx(mid.astype(np.uint8), cv2.MORPH_OPEN, k)
        # the opening rounds corners off: grow back into the unsmoothed shading, which has the true outline
        raw_mid = (dens > (0.1 if self.bilevel() else 0.3)) | keep | (textzone & (self.bg <= 220))
        shade = cv2.dilate(shade, k).astype(bool) & raw_mid
        shade = cv2.morphologyEx(shade.astype(np.uint8), cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8)).astype(bool)
        self.shaded = False
        self.region_tone = np.full(self.raw.shape, -999, np.int16)
        if shade.any():
            cs, hier = cv2.findContours(shade.astype(np.uint8), cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE)
            hier = hier[0] if hier is not None else []
            for ci, c in enumerate(cs):
                if hier[ci][3] != -1: continue                 # a hole: drawn with its outline below
                if cv2.contourArea(c) < self.px(3.5) ** 2: continue
                holes = [cs[h] for h in range(len(cs)) if hier[h][3] == ci and cv2.contourArea(cs[h]) > self.px(1.5) ** 2 and not self.label_hole(cs[h], textzone)]
                m = np.zeros_like(shade, dtype=np.uint8)
                cv2.drawContours(m, [c], -1, 1, -1)
                for hc in holes: cv2.drawContours(m, [hc], -1, 0, -1)
                inner_ = cv2.erode(m, np.ones((5, 5), np.uint8)).astype(bool) & ~keep
                tone = int(np.median(tone_img[inner_ if inner_.any() else m.astype(bool)]))
                if tone > 236: continue
                self.region_tone[m.astype(bool)] = tone
                named = {230: "light", 189: "grey", 125: "dark"}
                near = min(named, key=lambda v: abs(v - tone))
                fill = named[near] if abs(near - tone) <= 6 else "#%02x%02x%02x" % (tone, tone, tone)
                ap = cv2.approxPolyDP(c, self.px(0.2), True)[:, 0, :]
                if holes:
                    def ring(cc):
                        q = cv2.approxPolyDP(cc, self.px(0.2), True)[:, 0, :]
                        return "M" + " L".join(f"{self.mm(p)[0]} {self.mm(p)[1]}" for p in q) + " Z"
                    self.items.append({"type": "curve", "d": " ".join([ring(c)] + [ring(hc) for hc in holes]), "fill": fill, "stroke": "none", "evenodd": True, "_z": 0})
                else:
                    self.items.append({"type": "poly", "points": [self.mm(p) for p in ap], "closed": True, "fill": fill, "stroke": "none", "_z": 0})
                self.shaded = True
            inner = cv2.erode(shade.astype(np.uint8), cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (int(self.px(0.6)) | 1,) * 2)).astype(bool)
            self.used |= free & inner & ~keep
            # only what is the shading's own grey: marks drawn on it (birds, a dot, grey lines) stay in the picture
            self.shade_erase = inner & ~keep & (np.abs(tone_img.astype(np.int16) - self.region_tone) < 40)
            free = self.ink & ~self.used
        # small round marks on their own (a dot grid, a marked point) are dots
        small_dots = []
        for i in range(1, self.ncomp):
            x, y, w, h, a = self.st[i]
            if not (self.px(0.3) <= max(w, h) <= self.px(1.3)) or max(w, h) > 1.6 * min(w, h): continue
            comp = self.lab[y:y + h, x:x + w] == i
            if a < 0.55 * w * h or (comp & self.used[y:y + h, x:x + w]).any(): continue
            small_dots.append(((x + w / 2, y + h / 2), max(w, h) / 2, i))
        # marks with a neighbour closer than 2 mm are dashes of a dashed line, not dots: leave them to the strokes
        pts = np.array([d[0] for d in small_dots]) if small_dots else np.zeros((0, 2))
        kept = []
        for j, d in enumerate(small_dots):
            dd = np.hypot(*(pts - pts[j]).T) if len(pts) else np.array([])
            dd[j] = 1e9
            if len(dd) and dd.min() < self.px(2.0): continue
            x, y, w, h, a = self.st[d[2]]
            self.used[y:y + h, x:x + w] |= self.lab[y:y + h, x:x + w] == d[2]
            kept.append((d[0], d[1]))
        small_dots = kept
        free = self.ink & ~self.used
        # solid areas, dots, arrowheads: what survives an opening wider than a line
        r = int(self.px(0.42)) * 2 + 1
        solid = cv2.morphologyEx(free.astype(np.uint8), cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (r, r))).astype(bool)
        n, lab, st, cen = cv2.connectedComponentsWithStats(solid.astype(np.uint8), 8)
        self.small_dots = small_dots
        self.blobs = []          # small blobs: arrowheads, dots or junctions, decided once lines are known
        for i in range(1, n):
            x, y, w, h, a = st[i]
            if a < self.px(0.35) ** 2 * 3: continue
            comp = lab == i
            c, _ = cv2.findContours(comp.astype(np.uint8), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
            cc = max(c, key=cv2.contourArea)
            ap = cv2.approxPolyDP(cc, self.px(0.15), True)[:, 0, :]
            dmax = max(w, h)
            per = cv2.arcLength(cc, True) or 1
            if dmax < self.px(3.2):
                self.blobs.append({"pts": ap.astype(float), "c": cen[i], "d": dmax, "round": 4 * math.pi * cv2.contourArea(cc) / per ** 2})
            else:
                self.items.append({"type": "poly", "points": [self.mm(p) for p in ap], "closed": True, "fill": "black", "stroke": "none", "_z": 2})
            self.used |= cv2.dilate(comp.astype(np.uint8), np.ones((3, 3), np.uint8)).astype(bool) & self.ink

    def col(self, tone):
        """A line printed in grey keeps its grey."""
        if tone < 105: return {}
        v = int(min(215, tone)); return {"stroke": "#%02x%02x%02x" % (v, v, v)}

    def arms(self, comp):
        """How many strokes leave a blob: ink pieces on a ring just outside it."""
        r1 = int(self.px(0.5)) | 1; r2_ = int(self.px(1.0)) | 1
        e1 = cv2.dilate(comp.astype(np.uint8), cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (r1, r1)))
        e2 = cv2.dilate(comp.astype(np.uint8), cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (r2_ * 2 + 1, r2_ * 2 + 1)))
        ring = (e2 > 0) & ~(e1 > 0) & self.ink
        return cv2.connectedComponents(ring.astype(np.uint8), connectivity=8)[0] - 1

    # --------------------------------------------------------------- strokes
    def strokes(self):
        s = self.ink & ~self.used
        s = cv2.morphologyEx(s.astype(np.uint8), cv2.MORPH_CLOSE, np.ones((3, 3), np.uint8)).astype(bool) & ~cv2.dilate(self.used.astype(np.uint8) & ~self.ink.astype(np.uint8), np.ones((1, 1), np.uint8)).astype(bool)
        n, lab, st, _ = cv2.connectedComponentsWithStats(s.astype(np.uint8), 8)
        for i in range(1, n):
            if st[i][4] < self.px(0.4) ** 2 * 2: s[lab == i] = False
        self.dist = cv2.distanceTransform((s & ((self.raw < 150) | (self.g < 110))).astype(np.uint8), cv2.DIST_L2, 3)
        paths = walk(skeletonize(s))
        paths = prune(paths, self.px(0.9))
        segs, curves, arcs = [], [], []
        eps = self.px(0.2)
        for path in paths:
            if len(path) < 2: continue
            p = np.array(path, dtype=np.float32)[:, ::-1]
            L = arclen(p)
            if L < self.px(0.6): continue
            w = float(np.median([self.dist[int(y), int(x)] for x, y in p])) * 2 * self.k
            tone = int(np.median([self.g[int(y), int(x)] for x, y in p]))
            closed = len(path) > 8 and np.hypot(*(p[0] - p[-1])) < self.px(0.8)
            ap = cv2.approxPolyDP(p.reshape(-1, 1, 2), eps, closed)[:, 0, :]
            if len(ap) >= 4 and L > self.px(3):
                c = circle_fit(p)
                if c and c[3] < self.px(0.16) and c[2] < self.px(90) and c[2] > self.px(0.6):
                    cx, cy, r, res = c
                    span = arc_span(np.degrees(np.arctan2(p[:, 1] - cy, p[:, 0] - cx)))
                    if span[2] > 20:
                        arcs.append([cx, cy, r, span[0], span[1], span[2], w, tone])
                        continue
            if len(ap) > 10 and L / len(ap) < self.px(1.6):
                step = max(1, int(self.px(0.5)))
                curves.append({"type": "curve", "d": smooth_path([self.mm(q) for q in p[::step]] + [self.mm(p[-1])]), "width": r2(w), **self.col(tone)})
                continue
            for a, b in zip(ap[:-1], ap[1:]):
                segs.append([float(a[0]), float(a[1]), float(b[0]), float(b[1]), w, tone])
            if closed and len(ap) > 2:
                segs.append([float(ap[-1][0]), float(ap[-1][1]), float(ap[0][0]), float(ap[0][1]), w, tone])
        segs = join_collinear(segs, self.px(1.3), 4, self.px(0.35))
        lines, dashed = dashes(segs, self.px)
        # arrowheads at line ends
        for l in lines:
            l.append(None)
        dots = list(self.small_dots)
        for b in self.blobs:
            cx, cy = b["c"]
            reach = b["d"] / 2 + self.px(0.9)
            near, aimed = [], []
            for l in lines:
                for e in (0, 1):
                    ex, ey = l[2 * e], l[2 * e + 1]
                    ox, oy = l[2 * (1 - e)], l[2 * (1 - e) + 1]
                    L = math.hypot(ex - ox, ey - oy) or 1
                    ux, uy = (ex - ox) / L, (ey - oy) / L
                    along = (cx - ex) * ux + (cy - ey) * uy
                    perp = abs((cx - ex) * uy - (cy - ey) * ux)
                    if math.hypot(cx - ex, cy - ey) < b["d"] / 2 + self.px(0.5): near.append((l, e))
                    if perp < self.px(0.45) and -self.px(0.8) < along < reach + self.px(0.6) and L > self.px(3): aimed.append((l, e))
            if len(aimed) == 1 and all(n_ is aimed[0][0] for n_, _ in near) and b["d"] >= self.px(1.2) and b["round"] < 0.82:
                l, e = aimed[0]
                ox, oy = l[2 * (1 - e)], l[2 * (1 - e) + 1]
                far = max(b["pts"], key=lambda q: math.hypot(q[0] - ox, q[1] - oy))
                l[2 * e], l[2 * e + 1] = float(far[0]), float(far[1])
                tag = "start" if e == 0 else "end"
                l.append(b["d"])                          # arrowhead length
                l[6] = "both" if l[6] and l[6] != tag else tag
            elif b["round"] > 0.84 and b["d"] < self.px(2.0) and len(near) <= 1:
                dots.append((b["c"], b["d"] / 2))
            elif near:
                for l, e in near:            # a junction: lines ending inside it meet at its middle
                    l[2 * e], l[2 * e + 1] = float(cx), float(cy)
            else:
                self.items.append({"type": "poly", "points": [self.mm(q) for q in b["pts"]], "closed": True, "fill": "black", "stroke": "none", "_z": 2})
        if dots:
            rr = float(np.median([d[1] for d in dots])) * self.k
            self.items.append({"type": "dots", "points": [self.mm(d[0]) for d in dots], "r": r2(rr), "_z": 3})
        lines = [l for l in lines if math.hypot(l[2] - l[0], l[3] - l[1]) > self.px(0.3)]
        for l in lines:
            it = {"type": "line", "from": self.mm(l[:2]), "to": self.mm(l[2:4]), "width": r2(max(0.15, l[4])), **self.col(l[5])}
            if l[6]:
                it["arrow"] = l[6]
                if len(l) > 7: it["head"] = r2(l[7] * self.k)
            self.items.append(it)
        for d in dashed:
            self.items.append({"type": "line", "from": self.mm(d[:2]), "to": self.mm(d[2:4]), "width": r2(max(0.15, d[4])), "dash": [r2(d[5] * self.k), r2(d[6] * self.k)], **self.col(d[7])})
        # arcs of one circle make the circle
        arcs.sort(key=lambda a: -a[5])
        done = [False] * len(arcs)
        for i, a in enumerate(arcs):
            if done[i]: continue
            group = [a]
            for j in range(i + 1, len(arcs)):
                b = arcs[j]
                if not done[j] and math.hypot(a[0] - b[0], a[1] - b[1]) < self.px(0.7) and abs(a[2] - b[2]) < self.px(0.5):
                    group.append(b); done[j] = True
            total = sum(g[5] for g in group)
            w = float(np.median([g[6] for g in group])); tone = float(np.median([g[7] for g in group]))
            if total > 300:
                cx = np.mean([g[0] for g in group]); cy = np.mean([g[1] for g in group]); r = np.mean([g[2] for g in group])
                self.items.append({"type": "circle", "centre": self.mm([cx, cy]), "r": r2(r * self.k), "width": r2(w), **self.col(tone)})
            else:
                for g in group:
                    self.items.append({"type": "arc", "centre": self.mm(g[:2]), "r": r2(g[2] * self.k), "from": r2(g[3]), "to": r2(g[4]), "width": r2(w), **self.col(g[7])})
        self.items += curves

    def spec(self):
        z = {"poly": 0, "rect": 0, "table": 1, "text": 5}
        items = sorted(self.items, key=lambda it: it.get("_z", z.get(it["type"], 3)))
        for it in items:
            for k in list(it):
                if k.startswith("_"): del it[k]
        return {"kind": "scene", "w": r2(self.W * self.k), "h": r2(self.H * self.k), "items": items}

    def run(self):
        self.texts()
        self.text_items = [dict(it) for it in self.items]
        self.textmask = self.used.copy()
        self.tables(); self.regions(); self.strokes()
        spec = self.spec()
        self.final_items = spec["items"]
        return spec

    def hybrid(self, name, mask_png):
        """Fallback for pictures: the ink as a traced asset, the labels as text on top."""
        zone = cv2.dilate(self.textmask.astype(np.uint8), np.ones((5, 5), np.uint8)).astype(bool)
        out = self.raw.copy(); out[zone] = 255
        # shading goes in as editable shapes under the picture; the picture keeps only the line work
        if getattr(self, "shade_erase", None) is not None: out[self.shade_erase] = 255
        cv2.imwrite(mask_png, out)
        json.dump({"shaded": False}, open(mask_png[:-4] + ".json", "w"))
        shading = [dict(it) for it in self.final_items if it.get("stroke") == "none" and it.get("fill") not in (None, "black") and it["type"] in ("poly", "curve")]
        texts = [dict(it) for it in self.text_items]
        for it in texts:
            for k in list(it):
                if k.startswith("_"): del it[k]
        W, H = r2(self.W * self.k), r2(self.H * self.k)
        return {"kind": "scene", "w": W, "h": H, "items": shading + [{"type": "asset", "name": name, "at": [0, 0], "w": W, "h": H}] + texts}


def runs_h(mask, minlen):
    """Horizontal rules: (y, x0, x1, thickness) per row band."""
    out = []
    n, lab, st, _ = cv2.connectedComponentsWithStats(mask.astype(np.uint8), 8)
    for i in range(1, n):
        x, y, w, h, a = st[i]
        if w >= minlen and h < w * 0.25: out.append((y + h / 2, x, x + w - 1, max(1.0, a / w)))
    return out

def runs_v(mask, minlen):
    out = []
    n, lab, st, _ = cv2.connectedComponentsWithStats(mask.astype(np.uint8), 8)
    for i in range(1, n):
        x, y, w, h, a = st[i]
        if h >= minlen and w < h * 0.25: out.append((x + w / 2, y, y + h - 1, max(1.0, a / h)))
    return out

def prune(paths, minlen):
    """Drop short spurs: paths with a free end that are tiny (skeleton hairs at corners)."""
    from collections import Counter
    ends = Counter()
    for p in paths:
        ends[p[0]] += 1; ends[p[-1]] += 1
    out = []
    for p in paths:
        free = (ends[p[0]] == 1) or (ends[p[-1]] == 1)
        if free and len(p) < minlen and not (ends[p[0]] == 1 and ends[p[-1]] == 1):
            continue
        out.append(p)
    return out


if __name__ == "__main__":
    png, wmm = sys.argv[1], float(sys.argv[2])
    spec = V(png, wmm).run()
    s = json.dumps(spec, ensure_ascii=False)
    if len(sys.argv) > 3: open(sys.argv[3], "w", encoding="utf8").write(s)
    else: print(s)
