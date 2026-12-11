"""Put a year of read STELLAR sheets together into src/data/stellar-<year>.json.

  python scripts/stellar/build.py <year> <workDir>

Sheets keep book order (P1A … P6F) and page order; each gets an id S<yy>-<book>-<nn>
(S27-P4A-03) and each question a UID S<yy>-<book>-<nn>-<qq>.
"""
import glob, json, os, re, sys

YEAR, WORK = int(sys.argv[1]), sys.argv[2]
manifest = json.load(open(os.path.join(WORK, 'manifest.json'), encoding='utf8'))
ORDER = ['P1A', 'P1B', 'P1C', 'P1D', 'P2A', 'P2B', 'P2C', 'P2D', 'P3A', 'P3B', 'P3C', 'P3D', 'P4A', 'P4B', 'P5SA', 'P5SB', 'P5FA', 'P5FB', 'P6S', 'P6F']


def clean(s):
    s = (s or '').replace('\r', '').replace(' ', ' ')
    s = re.sub(r'[ \t]+', ' ', s)
    s = re.sub(r'_{3,}', '______', s)
    return re.sub(r' *\n *', '\n', s).strip()


def block(b):
    k, title = b['kind'], clean(b['title'])
    if k == 'box':
        return {'t': 'box', 'items': [clean(x) for x in b['items'] if clean(x)], 'title': title} if b['items'] else None
    if k == 'table':
        rows = [[clean(c) for c in r] for r in b['rows']]
        return {'t': 'table', 'rows': rows, 'title': title} if rows else None
    if k == 'notes':
        return {'t': 'notice', 'text': clean(b['text']), 'title': title} if clean(b['text']) else None
    if k == 'picture':
        return {'t': 'pic', 'text': clean(b['text']), 'title': title} if clean(b['text']) else None
    return {'t': 'p', 'text': clean(b['text']), 'title': title} if clean(b['text']) else None


def blocks(bs):
    out = []
    for b in bs:
        x = block(b)
        if x:
            if not x.get('title'):
                x.pop('title', None)
            out.append(x)
    return out


sheets, missing = [], []
for bid in ORDER:
    m = manifest[bid]
    n = 0
    for g in m['groups']:
        f = os.path.join(WORK, 'out', f'{bid}-{g[0]}.json')
        if not os.path.exists(f):
            missing.append(f'{bid} p{g}')
            continue
        for s in json.load(open(f, encoding='utf8'))['sheets']:
            n += 1
            sid = f'S{YEAR % 100}-{bid}-{n:02d}'
            parts, q = [], 0
            for p in s['parts']:
                qs = []
                for x in p['questions']:
                    q += 1
                    num, text, opts = clean(x['number']), clean(x['text']), [clean(o) for o in x['options']]
                    # "4a" whose text starts "a) …": the letter once is enough.
                    sub = re.match(r'^\d+([a-z])$', num)
                    if sub:
                        text = re.sub(rf'^\(?{sub[1]}\)\s*', '', text)
                    # Choices to circle are already in the text as "(calm / energetic)".
                    if opts and all(o.lower() in text.lower() for o in opts) and re.search(r'\([^()]*/[^()]*\)', text):
                        opts = []
                    qs.append({
                        'uid': f'{sid}-{q:02d}', 'number': num, 'text': text,
                        'options': opts, 'answer': clean(x['answer']),
                        'explanation': clean(x['explanation']), 'kind': x['answerKind'],
                    })
                parts.append({'label': clean(p['label']), 'instructions': clean(p['instructions']), 'blocks': blocks(p['material']), 'questions': qs})
            pages = sorted(set(s['pages']) & set(g)) or g
            sheets.append({
                'id': sid, 'year': YEAR, 'level': m['level'], 'stream': m['stream'], 'book': m['book'], 'bookId': bid,
                'kind': s['kind'], 'unit': s['unit'], 'unitTitle': clean(s['unitTitle']), 'skill': clean(s['skill']),
                'code': re.sub(r'\s+', '', s['code']), 'title': clean(s['title']), 'walt': [clean(w) for w in s['walt'] if clean(w)],
                'instructions': clean(s['instructions']), 'blocks': blocks(s['material']), 'parts': parts, 'pages': pages,
            })

# A unit title read on one sheet fills in its siblings that came out blank.
titles = {}
for s in sheets:
    if s['unit'] and s['unitTitle']:
        titles.setdefault((re.sub(r'[A-D]$', '', s['bookId']), s['unit']), s['unitTitle'])
for s in sheets:
    if s['unit'] and not s['unitTitle']:
        s['unitTitle'] = titles.get((re.sub(r'[A-D]$', '', s['bookId']), s['unit']), '')

with open(f'src/data/stellar-{YEAR}.json', 'w', encoding='utf8') as fh:
    json.dump(sheets, fh, ensure_ascii=False, separators=(',', ':'))
nq = sum(len(p['questions']) for s in sheets for p in s['parts'])
print(f'{len(sheets)} sheets, {nq} questions')
if missing:
    print('missing:', ', '.join(missing))
