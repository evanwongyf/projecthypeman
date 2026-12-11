"""The STELLAR picture library the English generator picks from.

  python scripts/stellar/library.py

Run after pictures.py for every year. Reads the crops each year's run marked as
printed pictures (scripts/stellar/pictures-<year>.json) and the picture blocks
that hold them, and writes netlify/functions/_shared/stellar-pictures.json:
one entry per picture with its description, level, size on the page and style.
A picture printed in more than one year is listed once (the latest year's).
"""
import glob, json, re
from PIL import Image

OUT = 'netlify/functions/_shared/stellar-pictures.json'


def items(text, n):
    """The block's description of each of its n pictures, when it lists them as 1. 2. 3."""
    if n < 2:
        return None
    for pat, key in ((r'(?:^|[\s;(])(\d)[.)]\s+', int), (r'(?:^|[\s;:,])\(([a-h])\)\s+', lambda c: ord(c) - 96)):
        parts = re.split(pat, text)
        found = {}
        for i in range(1, len(parts) - 1, 2):
            found.setdefault(key(parts[i]), parts[i + 1].strip(' ;,.'))
        if sorted(found) == list(range(1, n + 1)):
            return [found[k] for k in range(1, n + 1)]
    return None


def style(path):
    """'colour' or 'line art', from how saturated the picture is."""
    im = Image.open(path).convert('HSV').resize((64, 64))
    sat = [s for _, s, v in im.getdata() if v > 40]
    colourful = sum(1 for s in sat if s > 60) / max(len(sat), 1)
    return 'colour' if colourful > 0.08 else 'line art'


# Captions written by hand for pictures a block describes only as a set; "" leaves a picture out.
CAPTIONS = json.load(open('scripts/stellar/picture-captions.json', encoding='utf8'))
entries, seen = [], {}
for f in sorted(glob.glob('scripts/stellar/pictures-*.json'), reverse=True):  # latest year first
    year = int(re.search(r'(\d{4})', f)[1])
    raster = set(json.load(open(f, encoding='utf8')))
    sheets = json.load(open(f'src/data/stellar-{year}.json', encoding='utf8'))
    for s in sheets:
        blocks = [b for b in s['blocks'] if b['t'] == 'pic'] + [b for p in s['parts'] for b in p['blocks'] if b['t'] == 'pic']
        for b in blocks:
            imgs = [p for p in b.get('images', []) if p in raster]
            if not imgs:
                continue
            each = items(b['text'], len(imgs))
            for k, src in enumerate(imgs):
                key = (s['id'].split('-', 1)[1], b['text'], k)
                if key in seen:
                    continue
                seen[key] = True
                if CAPTIONS.get(src) == '':
                    continue
                if CAPTIONS.get(src):
                    desc = CAPTIONS[src]
                elif each:
                    desc = each[k]
                else:
                    desc = b['text'] if len(imgs) == 1 else f"{b['text']} (picture {k + 1} of {len(imgs)})"
                im = Image.open('public' + src)
                w, h = im.size  # cropped at 150 dpi
                entries.append({
                    'src': src,
                    'desc': re.sub(r'\s+', ' ', desc)[:400],
                    'level': s['level'],
                    'sheet': s['id'],
                    'style': style('public' + src),
                    'w': round(w / 150 * 25.4),
                    'h': round(h / 150 * 25.4),
                })

for i, e in enumerate(entries):
    e['id'] = f'L{i + 1}'
json.dump(entries, open(OUT, 'w', encoding='utf8'), ensure_ascii=False, separators=(',', ':'))
print(f'{len(entries)} pictures in the library')
