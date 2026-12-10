import math
import numpy as np

def r2(v): return round(float(v), 2)

def neighbours(sk, y, x):
    H, W = sk.shape
    for dy in (-1, 0, 1):
        for dx in (-1, 0, 1):
            if (dy or dx) and 0 <= y + dy < H and 0 <= x + dx < W and sk[y + dy, x + dx]:
                yield y + dy, x + dx

def walk(sk):
    """Skeleton -> list of pixel paths between ends and junctions (loops included)."""
    sk = sk.copy()
    ys, xs = np.nonzero(sk)
    deg = {}
    for y, x in zip(ys, xs):
        deg[(y, x)] = sum(1 for _ in neighbours(sk, y, x))
    nodes = {p for p, d in deg.items() if d != 2}
    seen_edge = set()
    paths = []
    def step(a, b):
        path = [a, b]
        prev, cur = a, b
        while cur not in nodes:
            nxt = [q for q in neighbours(sk, *cur) if q != prev and q not in path[-3:]]
            if not nxt: break
            # prefer 4-neighbours to keep the path thin
            nxt.sort(key=lambda q: abs(q[0] - cur[0]) + abs(q[1] - cur[1]))
            prev, cur = cur, nxt[0]
            path.append(cur)
            if len(path) > 200000: break
        return path
    for a in nodes:
        for b in neighbours(sk, *a):
            e = (a, b)
            if e in seen_edge: continue
            p = step(a, b)
            seen_edge.add((p[0], p[1])); seen_edge.add((p[-1], p[-2]))
            for i in range(len(p) - 1): seen_edge.add((p[i], p[i + 1])); seen_edge.add((p[i + 1], p[i]))
            paths.append(p)
    # loops with no node (a circle)
    used = set(q for p in paths for q in p)
    for y, x in zip(ys, xs):
        if (y, x) in used: continue
        nb = list(neighbours(sk, y, x))
        if not nb: continue
        path = [(y, x)]
        prev, cur = None, (y, x)
        while True:
            nxt = [q for q in neighbours(sk, *cur) if q != prev and q not in used and q not in path[-3:]]
            if not nxt: break
            prev, cur = cur, nxt[0]
            if cur == path[0]: break
            path.append(cur)
        used.update(path)
        path.append(path[0])
        paths.append(path)
    return paths

def arclen(p): return float(np.sum(np.hypot(*np.diff(p, axis=0).T)))

def circle_fit(p):
    if len(p) < 8: return None
    x, y = p[:, 0].astype(float), p[:, 1].astype(float)
    A = np.c_[2 * x, 2 * y, np.ones_like(x)]
    b = x * x + y * y
    try:
        c, *_ = np.linalg.lstsq(A, b, rcond=None)
    except Exception:
        return None
    cx, cy = c[0], c[1]
    r = math.sqrt(max(c[2] + cx * cx + cy * cy, 0))
    res = float(np.abs(np.hypot(x - cx, y - cy) - r).mean())
    # a nearly straight run fits a huge circle; reject by sagitta
    return cx, cy, r, res

def arc_span(ang):
    a = np.sort(np.mod(ang, 360))
    gaps = np.diff(np.r_[a, a[0] + 360])
    i = int(np.argmax(gaps))
    start = a[(i + 1) % len(a)]
    end = a[i]
    span = (end - start) % 360
    # path direction: clockwise in SVG terms means increasing angle (y down)
    return float(start), float(end), float(span)

def smooth_path(pts):
    if len(pts) < 3: return "M " + " L ".join(f"{p[0]} {p[1]}" for p in pts)
    d = [f"M {pts[0][0]} {pts[0][1]}"]
    for i in range(1, len(pts) - 1):
        mx, my = (pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2
        d.append(f"Q {pts[i][0]} {pts[i][1]} {r2(mx)} {r2(my)}")
    d.append(f"L {pts[-1][0]} {pts[-1][1]}")
    return " ".join(d)

def seg_angle(s): return math.degrees(math.atan2(s[3] - s[1], s[2] - s[0])) % 180

def join_collinear(segs, tol, degs, off_tol=None):
    """Join segments that continue each other (same direction, ends close), e.g. a line cut by a crossing."""
    segs = [list(s) for s in segs if math.hypot(s[2] - s[0], s[3] - s[1]) > 0.5]
    changed = True
    while changed:
        changed = False
        out = []
        used = [False] * len(segs)
        for i, a in enumerate(segs):
            if used[i]: continue
            for j in range(i + 1, len(segs)):
                if used[j]: continue
                b = segs[j]
                da = abs(seg_angle(a) - seg_angle(b)); da = min(da, 180 - da)
                if da > degs: continue
                if len(a) > 5 and abs(a[5] - b[5]) > 45: continue
                # nearest ends
                ends = [(math.hypot(a[p] - b[q], a[p + 1] - b[q + 1]), p, q) for p in (0, 2) for q in (0, 2)]
                d, p, q = min(ends)
                if d > tol: continue
                # the far ends make the joined line; it must stay straight
                fa = (a[2 - p], a[3 - p]); fb = (b[2 - q], b[3 - q])
                L = math.hypot(fb[0] - fa[0], fb[1] - fa[1]) or 1
                off = max(abs((fb[0] - fa[0]) * (fa[1] - pt[1]) - (fa[0] - pt[0]) * (fb[1] - fa[1])) / L for pt in [(a[p], a[p + 1]), (b[q], b[q + 1])])
                if off > (off_tol if off_tol is not None else tol * 0.6): continue
                la = math.hypot(a[2] - a[0], a[3] - a[1]); lb = math.hypot(b[2] - b[0], b[3] - b[1])
                a[:] = [fa[0], fa[1], fb[0], fb[1], (a[4] * la + b[4] * lb) / (la + lb)] + ([(a[5] * la + b[5] * lb) / (la + lb)] if len(a) > 5 else [])
                used[j] = True
                changed = True
            out.append(a)
        segs = out
    return segs

def dashes(segs, px):
    """Runs of short collinear pieces with regular gaps -> one dashed line."""
    short = [s for s in segs if math.hypot(s[2] - s[0], s[3] - s[1]) < px(4.5)]
    long_ = [s for s in segs if s not in short]
    used = set()
    dashed = []
    for i, a in enumerate(short):
        if i in used: continue
        chain = [i]
        ang = seg_angle(a)
        grow = True
        while grow:
            grow = False
            for j, b in enumerate(short):
                if j in used or j in chain: continue
                db = abs(seg_angle(b) - ang); db = min(db, 180 - db)
                if db > 12: continue
                for k in chain:
                    c = short[k]
                    d = min(math.hypot(c[p] - b[q], c[p + 1] - b[q + 1]) for p in (0, 2) for q in (0, 2))
                    if d < px(3.2):
                        # and on the same line
                        L = math.hypot(c[2] - c[0], c[3] - c[1]) or 1
                        off = abs((c[2] - c[0]) * (c[1] - (b[1] + b[3]) / 2) - (c[0] - (b[0] + b[2]) / 2) * (c[3] - c[1])) / L
                        if off < px(0.5):
                            chain.append(j); grow = True
                            break
        if len(chain) >= 3:
            pts = np.array([[short[k][0], short[k][1]] for k in chain] + [[short[k][2], short[k][3]] for k in chain])
            dvec = np.array([math.cos(math.radians(ang)), math.sin(math.radians(ang))])
            t = pts @ dvec
            p0, p1 = pts[np.argmin(t)], pts[np.argmax(t)]
            on = float(np.median([math.hypot(short[k][2] - short[k][0], short[k][3] - short[k][1]) for k in chain]))
            total = float(t.max() - t.min())
            off = max(0.3, (total - on * len(chain)) / max(1, len(chain) - 1))
            w = float(np.median([short[k][4] for k in chain]))
            tone = float(np.median([short[k][5] if len(short[k]) > 5 else 0 for k in chain]))
            dashed.append([float(p0[0]), float(p0[1]), float(p1[0]), float(p1[1]), w, on, off, tone])
            used.update(chain)
    lines = long_ + [s for i, s in enumerate(short) if i not in used]
    return lines, dashed

def cluster(vals, tol):
    vals = sorted(vals)
    out = []
    for v in vals:
        if out and v - out[-1][-1] <= tol: out[-1].append(v)
        else: out.append([v])
    return [r2(sum(c) / len(c)) for c in out]

