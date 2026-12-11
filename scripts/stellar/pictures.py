"""Put the printed pictures back on the STELLAR sheets.

  python scripts/stellar/pictures.py <year> <pdfDir> [reviewDir]

Each picture block ({t:'pic'}) in src/data/stellar-<year>.json describes pictures
on its sheet's pages. The candidates are the pictures on those pages (pieces of
one picture joined, with the lines drawn around them) and diagrams drawn with
shapes, numbered in reading order. Each block gets the candidates that lie
between the text before it and the text after it, unless
scripts/stellar/picture-fixes.json says otherwise:

  { "P1B-05": { "1": [3] } }   sheet P1B-05, its 2nd picture block: candidate 3
  { "P1B-16": { "0": ["s1:0.41-0.88"] } }   a band of the sheet's 1st page, by
                               height (and optionally width: "s1:0.5-0.8:0.2-0.7")

Chosen candidates are cropped from the page as printed to
public/stellar/<year>/<book>/img/<sheet>-<n>.webp and listed in the block's
`images`; its text stays as the alt text. With [reviewDir], contact sheets of
every sheet's blocks and numbered candidates are written there for checking.
"""
import fitz, glob, json, os, re, sys, textwrap
from collections import Counter
from PIL import Image, ImageDraw, ImageFont

YEAR, PDFS = int(sys.argv[1]), sys.argv[2]
REVIEW = sys.argv[3] if len(sys.argv) > 3 else None
DATA = f'src/data/stellar-{YEAR}.json'
FIXES = json.load(open('scripts/stellar/picture-fixes.json', encoding='utf8')) if os.path.exists('scripts/stellar/picture-fixes.json') else {}
sheets = json.load(open(DATA, encoding='utf8'))
MIN = 40  # points: smaller ones are bullets and icons


def book_id(name):
    m = re.match(r'P(\d)_(?:(Std|Fdn)_)?(?:Book_([A-D])_)?Learning_Sheets', name)
    return f'P{m[1]}{(m[2] or "")[:1]}{m[3] or ""}'


pdfs = {book_id(os.path.basename(f)[:-4]): fitz.open(f) for f in glob.glob(os.path.join(PDFS, '*.pdf'))}


def plain(s):
    s = re.sub(r'\[\[([^\]]*)\]\](\(\d+\))?', r'\1', s or '')
    s = re.sub(r'[*_]{2,}|_{2,}|[(){}\[\]→…“”"‘’\']', ' ', s)
    return re.sub(r'\s+', ' ', s).strip()


def where(doc, pages, text):
    """(page, y) of the first few words of text on the sheet's pages, or None."""
    words = [w for w in plain(text).split(' ') if len(w) > 1 and not re.fullmatch(r'\d+\.?', w)]
    for n in (6, 4, 3):
        if len(words) < n:
            continue
        probe = ' '.join(words[:n])
        for p in pages:
            hits = doc[p - 1].search_for(probe)
            if hits:
                return (p, hits[0].y0)
    return None


_drawings = {}


def drawings(page):
    key = (page.parent.name, page.number)
    if key not in _drawings:
        _drawings[key] = [r for r in page.cluster_drawings() if r.width < 0.9 * page.rect.width]
    return _drawings[key]


def pictures(doc):
    """Every sizeable picture per page, and the ones repeated across the book (logos, borders)."""
    per, seen = {}, Counter()
    for p in range(1, len(doc) + 1):
        page, out = doc[p - 1], []
        area = page.rect.width * page.rect.height
        for im in page.get_images(full=True):
            for r in page.get_image_rects(im[0]):
                r = r & page.rect
                if r.width >= MIN and r.height >= MIN and r.width * r.height < 0.6 * area:
                    out.append((im[0], r))
        out = [(x, r) for x, r in out if not any(r != s and s.contains(r) for _, s in out)]
        per[p] = out
        seen.update({x for x, _ in out})
    return per, {x for x, c in seen.items() if c > 4}


def merged(page, rects, gap=10):
    """Join pictures that touch or nearly touch, with the lines drawn around them."""
    rects = [fitz.Rect(r) for r in rects]
    changed = True
    while changed:
        changed = False
        for i in range(len(rects)):
            near = rects[i] + (-gap, -gap, gap, gap)
            for d in drawings(page):
                if near.intersects(d) and not rects[i].contains(d) and d.width * d.height < 4 * rects[i].width * rects[i].height:
                    rects[i] |= d
                    changed = True
            for j in range(i + 1, len(rects)):
                if near.intersects(rects[j]):
                    rects[i] |= rects.pop(j)
                    changed = True
                    break
            if changed:
                break
    return rects


def candidates(doc, s, per, repeated):
    out = []
    for p in s['pages']:
        page = doc[p - 1]
        pics = merged(page, [r for x, r in per.get(p, []) if x not in repeated])
        out += [(p, r, True) for r in pics]
        # Diagrams drawn with shapes: crosswords, word webs, clines.
        for d in drawings(page):
            if d.width >= 80 and d.height >= 60 and not any(d.intersects(r) for r in pics):
                out.append((p, d, False))
    return sorted(out, key=lambda pr: (pr[0], round(pr[1].y0 / 20), pr[1].x0))


def elements(s):
    """The sheet in reading order: (kind, text, block or None)."""
    out = [('text', s['title'], None)] + [('text', w, None) for w in s['walt']] + [('text', s['instructions'], None)]
    def blocks(bs):
        for b in bs:
            if b['t'] == 'pic':
                out.append(('pic', '', b))
            else:
                t = b.get('text') or ' '.join(b.get('items') or []) or ' '.join(' '.join(r) for r in b.get('rows') or [])
                out.append(('text', t, None))
    blocks(s['blocks'])
    for p in s['parts']:
        out.append(('text', p['instructions'], None))
        blocks(p['blocks'])
        out += [('text', q['text'], None) for q in p['questions']]
    return out


def guess(doc, s, els, cands):
    """Candidate indices per picture block, from where they lie between the located texts."""
    pos = [where(doc, s['pages'], t) if k == 'text' and t else None for k, t, _ in els]
    pics = [b for k, _, b in els if k == 'pic']
    groups = []  # [[block ordinals], lower, upper, [candidate indices]]
    o = 0
    for i, (k, _, b) in enumerate(els):
        if k != 'pic':
            continue
        lo = next((pos[j] for j in range(i - 1, -1, -1) if pos[j]), (s['pages'][0], -1))
        hi = next((pos[j] for j in range(i + 1, len(els)) if pos[j]), (s['pages'][-1] + 1, 0))
        if groups and groups[-1][1] == lo and groups[-1][2] == hi:
            groups[-1][0].append(o)
        else:
            groups.append([[o], lo, hi, []])
        o += 1
    for c, (p, r, _) in enumerate(cands):
        key = (p, (r.y0 + r.y1) / 2)
        home = [g for g in groups if g[1] <= key < g[2]] if len(groups) > 1 else groups
        if home:
            home[0][3].append(c)
    out = {}
    for ords, _, _, found in groups:
        blocks = [pics[o] for o in ords]
        want = [max(1, len(re.findall(r'(?:^|[\s;(])\d\)|(?:^|;\s*)\d\.\s', b['text']))) for b in blocks]
        if len(blocks) == 1 or sum(want) != len(found):
            want = [1] * len(blocks)
            want[-1] = max(1, len(found) - len(blocks) + 1)
        i = 0
        for o, w in zip(ords, want):
            out[o] = found[i:i + w]
            i += w
    return out


font = ImageFont.truetype('C:/Windows/Fonts/arial.ttf', 15) if REVIEW else None
review_rows = []
done = total = 0
library = []  # crops of printed pictures (not drawn boxes or diagrams), for the picture library
books = {}
for s in sheets:
    doc = pdfs[s['bookId']]
    books.setdefault(s['bookId'], pictures(doc))
    per, repeated = books[s['bookId']]
    els = elements(s)
    els_pics = [b for k, _, b in els if k == 'pic']
    if not els_pics:
        continue
    for b in els_pics:
        b.pop('images', None)
    total += len(els_pics)
    cands = candidates(doc, s, per, repeated)
    key = s['id'].split('-', 1)[1]  # P1B-05, the same in every year
    chosen = guess(doc, s, els, cands)
    for o, idx in FIXES.get(key, {}).items():
        chosen[int(o)] = idx
    os.makedirs(f'public/stellar/{YEAR}/{s["bookId"]}/img', exist_ok=True)
    for o, b in enumerate(els_pics):
        paths = []
        for k, c in enumerate(chosen.get(o, [])):
            if isinstance(c, str):  # "s3:0.12-0.48[:0.1-0.9]": a band of the sheet's 3rd page
                m = re.fullmatch(r's(\d+):([\d.]+)-([\d.]+)(?::([\d.]+)-([\d.]+))?', c)
                p = s['pages'][int(m[1]) - 1]
                pr = doc[p - 1].rect
                x0, x1 = (float(m[4]), float(m[5])) if m[4] else (0.06, 0.94)
                r = fitz.Rect(pr.width * x0, pr.height * float(m[2]), pr.width * x1, pr.height * float(m[3]))
                path = f'/stellar/{YEAR}/{s["bookId"]}/img/{s["id"]}-r{o + 1}{k + 1}.webp'
                raster = False
            else:
                p, r, raster = cands[c]
                path = f'/stellar/{YEAR}/{s["bookId"]}/img/{s["id"]}-{c + 1}.webp'
            pix = doc[p - 1].get_pixmap(dpi=150, clip=r + (-2, -2, 2, 2))
            Image.frombytes('RGB', (pix.width, pix.height), pix.samples).save('public' + path, 'WEBP', quality=72, method=6)
            paths.append(path)
            if raster:
                library.append(path)
        if paths:
            b['images'] = paths
            done += 1
    if REVIEW:
        thumbs = []
        for c, (p, r, _) in enumerate(cands):
            pix = doc[p - 1].get_pixmap(dpi=50, clip=r)
            t = Image.frombytes('RGB', (pix.width, pix.height), pix.samples)
            t.thumbnail((170, 130))
            thumbs.append(t)
        review_rows.append((key, [(o, b['text'], chosen.get(o, [])) for o, b in enumerate(els_pics)], thumbs))

json.dump(sheets, open(DATA, 'w', encoding='utf8'), ensure_ascii=False, separators=(',', ':'))
print(f'{YEAR}: {done} of {total} picture blocks have their pictures')
json.dump(library, open(f'scripts/stellar/pictures-{YEAR}.json', 'w', encoding='utf8'), indent=0)

if REVIEW:
    os.makedirs(REVIEW, exist_ok=True)
    W, page_h, n = 1500, 1800, 0
    im = Image.new('RGB', (W, page_h), 'white')
    y = 0

    def flush():
        global im, y, n
        im.crop((0, 0, W, max(y, 1))).save(os.path.join(REVIEW, f'r{n:02d}.png'))
        n += 1
        im = Image.new('RGB', (W, page_h), 'white')
        y = 0

    for key, blocks, thumbs in review_rows:
        lines = []
        for o, text, ch in blocks:
            lines += textwrap.wrap(f'[{o}] -> {ch}: {text}', 75)[:4]
        rows = (len(thumbs) + 7) // 8
        h = max(len(lines) * 17 + 24, rows * 150 + 24)
        if y + h > page_h:
            flush()
        dr = ImageDraw.Draw(im)
        dr.line([(0, y), (W, y)], fill='black', width=2)
        dr.text((5, y + 4), key, fill='blue', font=font)
        dr.multiline_text((5, y + 22), '\n'.join(lines), fill='black', font=font)
        for c, t in enumerate(thumbs):
            x0, y0 = 560 + (c % 8) * 117, y + 6 + (c // 8) * 150
            t.thumbnail((112, 125))
            im.paste(t, (x0, y0 + 16))
            dr.text((x0, y0), str(c), fill='red', font=font)
        y += h
    flush()
    print(f'review sheets: {n}')
