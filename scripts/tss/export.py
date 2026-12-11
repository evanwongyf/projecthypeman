"""Build src/data/tss-archive.json and public/tss/fig/*.webp from the six TSS English books.

python export.py <repo root>
"""
import fitz, io, json, os, re, sys
from PIL import Image
from rapidocr_onnxruntime import RapidOCR
import parse
from parse import build, paragraphs, norm, split_answer, join_lines

ROOT = sys.argv[1]
FIG = os.path.join(ROOT, 'public', 'tss', 'fig')
os.makedirs(FIG, exist_ok=True)
ocr = RapidOCR()


def crop(d, e, name):
    """Save an image element as webp; returns (src, w_mm, h_mm, png bytes for OCR)."""
    p = d[e['pn'] - 1]
    r = fitz.Rect(e['x'], e['y'], e['x1'], e['y1'])
    pix = p.get_pixmap(clip=r, dpi=144)
    img = Image.frombytes('RGB', (pix.width, pix.height), pix.samples)
    img.save(os.path.join(FIG, name + '.webp'), 'WEBP', quality=80, method=6)
    big = p.get_pixmap(clip=r, dpi=200).tobytes('png')
    mm = 25.4 / 72
    return f'/tss/fig/{name}.webp', round(r.width * mm, 1), round(r.height * mm, 1), big


def ocr_lines(png):
    res, _ = ocr(png)
    toks = []
    for box, text, score in res or []:
        xs = [p[0] for p in box]; ys = [p[1] for p in box]
        toks.append({'x': min(xs), 'y': min(ys), 'x1': max(xs), 'y1': max(ys), 't': text.strip()})
    return toks


def fix_text(t):
    t = re.sub(r'\((\d)[oO]\)', r'(\g<1>0)', t)
    t = re.sub(r'\(([0-9]+)\)', r' (\1)', t)
    t = re.sub(r'\s+\(', ' (', t)
    t = re.sub(r'\)(?=[A-Za-z])', ') ', t)
    return re.sub(r'\s{2,}', ' ', t).strip()


BOX_ITEM = re.compile(r'^\(([A-Z])\)\s*(.+)$')


def as_box(toks):
    """A word box: most tokens look like "(A) word"."""
    items = [t for t in toks if BOX_ITEM.match(t['t'])]
    if len(items) < 3 or len(items) < 0.6 * len(toks):
        return None
    out = []
    for t in sorted(items, key=lambda t: BOX_ITEM.match(t['t'])[1]):
        m = BOX_ITEM.match(t['t'])
        w = m[2].strip()
        if w != w.lower() and w[1:] != w[1:].lower():
            w = w.lower()  # OCR case slips like "sO"
        out.append(f'({m[1]}) {w}')
    return out


def as_text(toks, width):
    """OCR tokens back into paragraphs; lone numbers in the right margin (answer boxes) dropped."""
    toks = [t for t in toks if not (re.fullmatch(r'\d{1,3}', t['t']) and t['x'] > width * 0.7)]
    if not toks:
        return ''
    toks.sort(key=lambda t: (t['y'], t['x']))
    rows = []
    for t in toks:
        if rows and abs(t['y'] - rows[-1][0]['y']) < 12:
            rows[-1].append(t)
        else:
            rows.append([t])
    gaps = [rows[i + 1][0]['y'] - rows[i][0]['y'] for i in range(len(rows) - 1)]
    med = sorted(gaps)[len(gaps) // 2] if gaps else 0
    paras, cur = [], []
    for i, r in enumerate(rows):
        line = ' '.join(x['t'] for x in sorted(r, key=lambda x: x['x']))
        if cur and med and r[0]['y'] - rows[i - 1][0]['y'] > med * 1.35:
            paras.append(join_lines(cur)); cur = []
        cur.append(line)
    if cur:
        paras.append(join_lines(cur))
    return '\n'.join(fix_text(p) for p in paras)


def mark_errors(text, numbers):
    """In an editing passage, the word before "(n)" is the underlined one: write it [[word]](n)."""
    for n in numbers:
        text = re.sub(r"([A-Za-z'’-]+)\s*\(" + n + r"\)", r'[[\1]](' + n + ')', text, count=1)
    return text


def sentence_with(text, n):
    """The sentence of a passage that holds blank (n)."""
    flat = text.replace('\n', ' ')
    for m in re.finditer(r'[^.!?]*\(' + n + r'\)[^.!?]*[.!?"”’]*', flat):
        return m.group(0).strip()
    return ''


def slug(s):
    return re.sub(r'[^A-Za-z0-9]+', '', s)


def section_letter(title, i):
    m = re.match(r'(?:Section|Practice|Passage|Part)\s+([A-Z0-9]+)', title)
    return m[1] if m else str(i + 1)


def export(level):
    d, secs = build(level)
    lv = level[1]
    # Join "(continued)" sections onto the one before.
    merged = []
    for s in secs:
        if merged and 'continued' in s['title'].lower() and merged[-1]['unit'] is s['unit']:
            m = merged[-1]
            m['stim'] += s['stim']; m['qs'] += s['qs']; m['pages'] += [p for p in s['pages'] if p not in m['pages']]
            continue
        merged.append(s)
    out = []
    used = set()
    exam_idx = {}
    for si, s in enumerate(merged):
        u = s['unit']
        if u['kind'] == 'exam':
            ex = exam_idx.setdefault(u['paper'], len(exam_idx) + 1)
            base = f'T{lv}-X{ex}'
        else:
            base = f'T{lv}-{u["chapterNo"]:02d}'
        sid = f'{base}-{si:02d}'
        answers = parse.parse_answers(d, *u['answers'])
        # Image-only sections (editing passages printed as a picture): questions come from the key.
        if not s['qs']:
            key = next((k for k in answers if norm(k).startswith(norm(s['title'])[:24])), None)
            if not key and not s['stim']:
                continue
            for n, a in (answers.get(key) or {}).items():
                s['qs'].append({'number': n, 'pn': s['pages'][0], 'text_lines': [], 'options': [], 'marks': a['marks'], 'imgs': [], 'tail': [],
                                'answer': split_answer(a['lines'])[0], 'explanation': split_answer(a['lines'])[1]})
            if not s['qs'] and re.fullmatch(r'[A-Z ]+', s['title']):
                continue
        numbers = [q['number'] for q in s['qs']]
        blocks, passage_text = [], []
        txt = []

        def flush():
            if txt:
                for ptxt in paragraphs(txt):
                    blocks.append({'t': 'p', 'text': ptxt}); passage_text.append(ptxt)
                txt.clear()

        ii = 0
        for e in s['stim']:
            if e['k'] == 'txt':
                if parse.junk(e['t']) or parse.is_marks(e):
                    continue
                txt.append(e)
                continue
            flush()
            ii += 1
            src, w, h, png = crop(d, e, f'{sid}-s{ii}')
            toks = ocr_lines(png)
            box = as_box(toks)
            if box:
                blocks.append({'t': 'box', 'items': box})
                os.remove(os.path.join(FIG, f'{sid}-s{ii}.webp'))
                continue
            alt = as_text(toks, max((t['x1'] for t in toks), default=1))
            if any(f'({n})' in alt for n in numbers):
                if 'edit' in (s['title'] + u['chapter']).lower():
                    alt = mark_errors(alt, [n for n in numbers if f'({n})' in alt])
                else:
                    # Underlined words asked about as 'word' (synonyms in context): mark them too.
                    for q in s['qs']:
                        qt = ' '.join(l['t'] for l in q['text_lines'])
                        m = re.match(r"^\s*['‘](.+?)['’]\s*$", qt)
                        if m:
                            alt = re.sub(re.escape(m[1]) + r'\s*\(' + q['number'] + r'\)', '[[' + m[1] + ']](' + q['number'] + ')', alt, count=1)
                passage_text.append(alt)
            blocks.append({'t': 'img', 'src': src, 'w': w, 'h': h, 'alt': alt})
        flush()
        full = '\n'.join(passage_text)
        qs = []
        for q in s['qs']:
            text = '\n'.join(paragraphs(q['text_lines'])) if q['text_lines'] else ''
            in_passage = False
            if not text:
                sent = sentence_with(full, q['number'])
                if sent:
                    text, in_passage = sent, True
            imgs = []
            for k, e in enumerate(q['imgs']):
                src, w, h, png = crop(d, e, f'{sid}-q{q["number"]}-{k + 1}')
                toks = ocr_lines(png)
                box = as_box(toks)
                imgs.append({'src': src, 'w': w, 'h': h, 'alt': '; '.join(box) if box else as_text(toks, max((t['x1'] for t in toks), default=1))})
            opts = [o for o in q['options']]
            if opts and not any(opts):
                opts = []
            uid = f'{base}-{int(q["number"]):02d}' if q['number'].isdigit() else f'{base}-{q["number"]}'
            while uid in used:
                uid += 'b'
            used.add(uid)
            qs.append({k: v for k, v in {
                'uid': uid, 'number': q['number'], 'text': text, 'options': opts, 'marks': q['marks'],
                'answer': q.get('answer', ''), 'explanation': q.get('explanation', ''),
                'imgs': imgs or None, 'inPassage': in_passage or None,
            }.items() if v is not None})
        out.append({
            'id': sid, 'level': level, 'chapterNo': u['chapterNo'], 'chapter': u['chapter'],
            'source': u['kind'], 'paper': u.get('paper'), 'title': s['title'],
            'instructions': ' '.join(paragraphs(s['instr'])), 'blocks': blocks, 'questions': qs, 'pages': s['pages'],
        })
    return out


if __name__ == '__main__':
    allsecs = []
    for lv in (sys.argv[2:] or ['P1', 'P2', 'P3', 'P4', 'P5', 'P6']):
        secs = export(lv)
        print(lv, len(secs), 'sections', sum(len(s['questions']) for s in secs), 'questions', flush=True)
        allsecs += secs
    with open(os.path.join(ROOT, 'src', 'data', 'tss-archive.json'), 'w', encoding='utf-8') as f:
        json.dump(allsecs, f, ensure_ascii=False, separators=(',', ':'))
