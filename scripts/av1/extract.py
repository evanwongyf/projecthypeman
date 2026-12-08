"""Turn one assessment book into structured JSON: chapters, notes ideas, practice
questions with answer keys, and the exam papers. Figures are cropped to PNG.
usage: python extract.py <pdf> <level> <outdir>
"""
import sys, re, json, os
import pymupdf

pdf, level, outdir = sys.argv[1], sys.argv[2], sys.argv[3]
doc = pymupdf.open(pdf)
figdir = os.path.join(outdir, 'figs', level)
os.makedirs(figdir, exist_ok=True)

# ---------------------------------------------------------------- contents
toc_text = doc[1].get_text()
chapters = []
for m in re.finditer(r'\n(\d+)\n(\d+)\n([^\n]+)\nNotes p\. (\d+)\s*·\s*Practice p\. (\d+)\s*·\s*Answers p\. (\d+)', toc_text):
    chapters.append(dict(n=int(m[1]), start=int(m[2]), title=m[3].strip(), notes=int(m[4]), practice=int(m[5]), answers=int(m[6])))
exams = []
for m in re.finditer(r'\n([A-Z]\d?)\n(\d+)\n([^\n]+)\nAnswers and mark scheme p\. (\d+)', toc_text):
    exams.append(dict(code=m[1], start=int(m[2]), title=m[3].strip(), answers=int(m[4])))
ans_start = int(re.search(r'\n(\d+)\nChapters 1 to', toc_text)[1])

# ---------------------------------------------------------------- page items
SKIP = re.compile(r'^(The Singapore Syllabus|Primary \d Mathematics|Name:|Class:|Date:|PRIMARY \d|Aligned to|thesingaporesyllabus|Chapter \d+\s+\|)')



def page_lines(p):
    """All text on a page as visual lines. Stacked fractions (a small number over
    a small number at the same x) become n/d tokens, centred on their line."""
    spans = []
    imgs = []
    for b in p.get_text('dict')['blocks']:
        if b['type'] == 1:
            imgs.append(b['bbox'])
            continue
        for l in b['lines']:
            for s in l['spans']:
                if not s['text'].strip():
                    continue
                x0, y0, x1, y1 = s['bbox']
                spans.append(dict(t=s['text'], size=round(s['size'], 1), x0=x0, x1=x1, y0=y0, y1=y1, bold=('Bold' in s['font'] or bool(s['flags'] & 16)), used=False, frac=None))
    num = lambda s: s['size'] < 10.3 and len(s['t'].strip()) <= 7 and s['t'].strip() != '' and all(c.isdigit() or c in '?□ ' for c in s['t'].strip())
    small = [s for s in spans if num(s)]
    small.sort(key=lambda s: (s['y0'], s['x0']))
    for a in small:
        if a['used'] or a['frac']:
            continue
        best = None
        for c in small:
            if c is a or c['used'] or c['frac']:
                continue
            ca, cc = (a['x0'] + a['x1']) / 2, (c['x0'] + c['x1']) / 2
            if (abs(c['x0'] - a['x0']) < 3.5 or abs(ca - cc) < 3) and 6 < c['y0'] - a['y0'] < 12.5 and abs(c['size'] - a['size']) < 0.8:
                if best is None or c['y0'] < best['y0']:
                    best = c
        if best:
            a['frac'] = f"{a['t'].strip()}/{best['t'].strip()}"
            a['y1'] = best['y1']
            best['used'] = True
    toks = [s for s in spans if not s['used']]
    for t in toks:
        t['yc'] = (t['y0'] + t['y1']) / 2
    toks.sort(key=lambda t: (t['yc'], t['x0']))
    rows = []
    for t in toks:
        for r in rows:
            if abs(r['yc'] - t['yc']) < 4.5:
                r['toks'].append(t)
                break
        else:
            rows.append(dict(yc=t['yc'], toks=[t]))
    lines = []
    for r in rows:
        ts = sorted(r['toks'], key=lambda t: t['x0'])
        txt = ''
        prev = None
        for t in ts:
            piece = t['frac'] if t['frac'] else t['t']
            if prev is not None:
                gap = t['x0'] - prev['x1']
                if t['frac'] or prev['frac'] or gap > 1.5:
                    txt += ' '
            txt += piece
            prev = t
        txt = ' '.join(txt.replace('\xa0', ' ').split())
        sizes = {}
        for t in ts:
            if not t['frac']:
                sizes[t['size']] = sizes.get(t['size'], 0) + len(t['t'].strip())
        size = max(sizes, key=sizes.get) if sizes else 10.5
        lines.append(dict(t=txt, size=size, y=min(t['y0'] for t in ts), x=ts[0]['x0'], bold=any(t['bold'] for t in ts), toks=[dict(t=(t['frac'] or t['t']).strip(), size=t['size'], x=round(t['x0']), frac=bool(t['frac'])) for t in ts]))
    return lines, imgs


def items(pno):
    """Text lines and images on a page (1-based), in reading order, headers dropped."""
    p = doc[pno - 1]
    out = []
    lines, imgs = page_lines(p)
    for (x0, y0, x1, y1) in imgs:
        if y0 < 60 and x1 < 110:
            continue  # logo
        if (x1 - x0) < 12 or (y1 - y0) < 8:
            continue
        out.append(dict(k='img', y=y0, x=x0, bbox=[x0, y0, x1, y1], page=pno))
    for l in lines:
        t = l['t']
        if l['y'] < 30 or l['y'] > 790 or SKIP.match(t):
            continue
        out.append(dict(k='t', t=t, size=l['size'], y=l['y'], x=l['x'], bold=l['bold'], toks=l['toks'], page=pno))
    out.sort(key=lambda it: (round(it['y']), it['x']))
    dr = p.get_drawings()
    return out, dr


figcount = {}


def crop(it, tag):
    figcount[tag] = figcount.get(tag, 0) + 1
    name = f"{tag}-{figcount[tag]}.png"
    p = doc[it['page'] - 1]
    r = pymupdf.Rect(*it['bbox'])
    r = r + (-6, -6, 6, 6)
    p.get_pixmap(dpi=110, clip=r).save(os.path.join(figdir, name))
    return name


def crop_region(page, y0, y1, tag):
    figcount[tag] = figcount.get(tag, 0) + 1
    name = f"{tag}-{figcount[tag]}.png"
    p = doc[page - 1]
    r = pymupdf.Rect(40, y0, 556, y1)
    p.get_pixmap(dpi=90, clip=r).save(os.path.join(figdir, name))
    return name


def stream(a, b):
    """Items for pages a..b-1 with a flag for dense vector drawings per region."""
    res = []
    for pno in range(a, b):
        its, dr = items(pno)
        # record drawing clusters (tables, number lines drawn as vectors)
        rects = [d['rect'] for d in dr if d['rect'].width < 520 and d['rect'].height < 700]
        for it in its:
            res.append(it)
        if len(rects) > 6:
            ys = sorted(r.y0 for r in rects)
            res.append(dict(k='vec', page=pno, y=min(ys), y1=max(r.y1 for r in rects), n=len(rects)))
    return res


# ---------------------------------------------------------------- notes
LABELS = {'KEY IDEA', 'WORDS TO KNOW', 'WORKED EXAMPLE', 'TRY THIS', 'REMEMBER', 'TIP', 'NOTE', 'COMMON MISTAKE', 'WATCH OUT', 'DID YOU KNOW', 'FORMULA', 'HINT', 'THINK', 'LOOK'}


def parse_notes(ch, a, b):
    ideas = []
    cur = None
    mode = 'body'
    for it in sorted_stream(a, b):
        if it['k'] == 'vec':
            if cur is not None:
                cur.setdefault('vec', []).append([it['page'], round(it['y']), round(it['y1'])])
            continue
        if it['k'] == 'img':
            if cur is None:
                continue
            name = crop(it, f"c{ch}-n{len(ideas)}")
            if mode == 'ex' and cur['examples']:
                cur['examples'][-1].setdefault('figs', []).append(name)
            elif mode == 'try' and cur['tries']:
                cur['tries'][-1].setdefault('figs', []).append(name)
            else:
                cur.setdefault('figs', []).append(name)
            continue
        t, size = it['t'], it['size']
        if size >= 20 or t in ('Theory and worked examples',):
            continue
        if size == 12.5:
            if cur and mode == 'body' and not cur['body'] and not cur['examples']:
                cur['title'] += ' ' + t  # wrapped title
                continue
            cur = dict(title=t, body=[], key=[], words=[], examples=[], tries=[], other=[], table=[])
            ideas.append(cur)
            mode = 'body'
            continue
        if cur is None:
            continue
        if size == 9.0 and t.upper() == t and len(t) < 30 and not t.startswith('Answer'):
            mode = {'KEY IDEA': 'key', 'WORDS TO KNOW': 'words', 'WORKED EXAMPLE': 'ex', 'TRY THIS': 'try'}.get(t, 'other')
            if mode == 'ex':
                cur['examples'].append(dict(q=[], steps=[], ans=[]))
            elif mode == 'try':
                cur['tries'].append(dict(q=[], a=''))
            elif mode == 'other':
                cur['other'].append(dict(label=t, lines=[]))
            continue
        if mode == 'body':
            if size == 10.5 or size == 10.0:
                cur['table'].append([it['y'], it['x'], t])
            else:
                cur['body'].append(t)
        elif mode == 'key':
            cur['key'].append(t)
        elif mode == 'words':
            cur['words'].append(t)
        elif mode == 'other':
            cur['other'][-1]['lines'].append(t)
        elif mode == 'ex':
            e = cur['examples'][-1]
            if re.match(r'^\d+\.\s', t):
                e['steps'].append(re.sub(r'^\d+\.\s*', '', t))
            elif e['steps'] or (e['q'] and size != 11.0):
                if size == 10.5 and not e['ans']:
                    e.setdefault('table', []).append([it['y'], it['x'], t])
                elif e['steps'] and not e['ans'] and it['y'] - e.get('_y', 0) < 20 and not e.get('_gap'):
                    e['steps'][-1] += ' ' + t  # wrapped step
                else:
                    e['ans'].append(t)
            else:
                if size == 10.5:
                    e.setdefault('table', []).append([it['y'], it['x'], t])
                else:
                    e['q'].append(t)
            e['_y'] = it['y']
        elif mode == 'try':
            tr = cur['tries'][-1]
            if t.startswith('Answer:'):
                tr['a'] = t[7:].strip()
            elif tr['a']:
                tr['a'] += ' ' + t
            else:
                tr['q'].append(t)
    for i in ideas:
        for e in i['examples']:
            e.pop('_y', None)
            e.pop('_gap', None)
    return ideas


def sorted_stream(a, b):
    return stream(a, b)


# ---------------------------------------------------------------- practice
def parse_practice(ch, a, b, tag=None):
    tag = tag or f"c{ch}"
    qs = []
    cur = None
    section = ''
    for it in stream(a, b):
        if it['k'] == 'vec':
            if cur is not None:
                cur.setdefault('vec', []).append([it['page'], round(it['y']), round(it['y1'])])
            continue
        if it['k'] == 'img':
            if cur is None:
                continue
            cur['_imgs'].append(dict(it=it, after=len(cur['q']), sub=cur['subs'][-1]['l'] if cur['subs'] else None))
            continue
        t, size, toks = it['t'], it['size'], list(it['toks'])
        m = re.match(r'^Section ([A-C])\b', t)
        if m:
            section = m[1]
            continue
        if toks and toks[0]['size'] == 11.5 and re.fullmatch(r'\d+', toks[0]['t']):
            cur = dict(n=int(toks[0]['t']), section=section, q=[], subs=[], choices=None, marks=0, page=it['page'], _imgs=[])
            qs.append(cur)
            toks = toks[1:]
            if not toks:
                continue
        if cur is None:
            continue
        if t in ('INSTRUCTIONS',) or t.startswith('Answer all questions') or t.startswith('Show your working') or re.match(r'^\d+ questions, \d+ marks', t):
            continue
        keep = []
        for k in toks:
            mm = re.fullmatch(r'\[(\d+)\]', k['t'])
            if mm:
                cur['marks'] += int(mm[1])
                continue
            if k['t'].startswith('(') and k['t'].replace(' ', '') == '()':
                continue
            keep.append(k)
        toks = keep
        if not toks:
            continue
        if toks[0]['t'].startswith('Ans:'):
            rest = ' '.join([toks[0]['t'][4:].strip()] + [k['t'] for k in toks[1:]]).strip()
            if rest:
                (cur['subs'][-1] if cur['subs'] else cur).setdefault('unit', rest)
            continue
        letters = [i for i, k in enumerate(toks) if k['size'] <= 9.2 and k['t'] in ('A', 'B', 'C', 'D')]
        if letters and letters[0] == 0:
            if cur['choices'] is None:
                cur['choices'] = []
            for j, li in enumerate(letters):
                end = letters[j + 1] if j + 1 < len(letters) else len(toks)
                text = ' '.join(k['t'] for k in toks[li + 1:end]).strip()
                cur['choices'].append(dict(l=toks[li]['t'], t=text, x=toks[li]['x'], y=round(it['y']), page=it['page']))
            continue
        ms = re.fullmatch(r'\(([a-e])\)', toks[0]['t'])
        if ms:
            cur['subs'].append(dict(l=ms[1], q=[]))
            toks = toks[1:]
            if not toks:
                continue
        text = ' '.join(k['t'] for k in toks)
        if cur['subs']:
            cur['subs'][-1]['q'].append(text)
        else:
            cur['q'].append(text)
    # images: picture choices first, the rest are the question's figures
    for q in qs:
        imgs = q.pop('_imgs')
        ch_ = q['choices'] or []
        empty = [c for c in ch_ if not c['t']]
        used = set()
        for c in empty:
            best, bd = None, 1e9
            for i, im in enumerate(imgs):
                if i in used or im['it']['page'] != c['page']:
                    continue
                x0, y0, x1, y1 = im['it']['bbox']
                if x0 < c['x'] - 25:
                    continue
                d = abs(x0 - c['x']) + 2 * min(abs(y0 - c['y']), abs(y1 - c['y']))
                if d < bd:
                    best, bd = i, d
            if best is not None:
                used.add(best)
                c['fig'] = crop(imgs[best]['it'], f"{tag}-q{q['n']}{c['l']}")
        for c in ch_:
            for k in ('x', 'y', 'page'):
                c.pop(k, None)
        figs = []
        for i, im in enumerate(imgs):
            if i in used:
                continue
            figs.append(dict(f=crop(im['it'], f"{tag}-q{q['n']}"), after=im['after'], sub=im['sub']))
        if figs:
            q['figs'] = figs
    return qs


# ---------------------------------------------------------------- answers
def parse_answers(a, b):
    """Answer key groups, one per chapter heading: questions with marks, answer and working lines."""
    groups = []
    cur = None
    q = None
    last_big = -1
    for pno in range(a, b):
        its, _ = items(pno)
        for it in its:
            if it['k'] != 't':
                continue
            t, size = it['t'], it['size']
            if size >= 30:
                continue
            if size >= 20:
                if cur is not None and last_big == pno and not cur['qs']:
                    cur['title'] += ' ' + t
                else:
                    cur = dict(title=t, qs=[])
                    groups.append(cur)
                last_big = pno
                continue
            if cur is None:
                continue
            m = re.match(r'^(\d+)\.\s*(.*?)\s*\[(\d+)\]$', t)
            if m and size == 11.0:
                q = dict(n=int(m[1]), marks=int(m[3]), ans=m[2].strip(), work=[])
                cur['qs'].append(q)
                continue
            m = re.fullmatch(r'(\d+)\.', t)
            if m and size == 11.0:
                q = dict(n=int(m[1]), marks=0, ans='', work=[])
                cur['qs'].append(q)
                continue
            if q is None:
                continue
            if size <= 9.6 and not re.match(r'^\d+ questions', t):
                q['work'].append(t)
            elif size >= 10.5:
                if not q['ans']:
                    q['ans'] = t
                elif re.match(r'^\([a-e]\)', t):
                    q['work'].append('§' + re.sub(r'\s*\[\d+\]$', '', t))
                else:
                    q['work'].append('+' + t)
    return groups


# ---------------------------------------------------------------- run
out = dict(level=level, chapters=[], exams=[])
starts = [c['start'] for c in chapters] + [e['start'] for e in exams] + [ans_start]
answers = parse_answers(ans_start, len(doc) + 1)
for i, c in enumerate(chapters):
    end = min(s for s in starts if s > c['start'])
    ideas = parse_notes(c['n'], c['notes'], c['practice'])
    qs = parse_practice(c['n'], c['practice'], end)
    ak = answers[i]['qs'] if i < len(answers) else []
    akm = {a['n']: a for a in ak}
    for q in qs:
        a = akm.get(q['n'])
        if a:
            q['ans'] = a['ans']
            q['work'] = a['work']
            q['marks'] = q['marks'] or a['marks']
    out['chapters'].append(dict(n=c['n'], title=c['title'], pages=[c['start'], end], ideas=ideas, practice=qs, akTitle=answers[i]['title'] if i < len(answers) else ''))
for j, e in enumerate(exams):
    later = [s for s in starts if s > e['start']]
    end = min(later) if later else ans_start
    qs = parse_practice(0, e['start'], end, tag=f"x{j+1}")
    gi = len(chapters) + j
    ak = answers[gi]['qs'] if gi < len(answers) else []
    akm = {a['n']: a for a in ak}
    for q in qs:
        a = akm.get(q['n'])
        if a:
            q['ans'] = a['ans']
            q['work'] = a['work']
            q['marks'] = q['marks'] or a['marks']
    out['exams'].append(dict(code=e['code'], title=e['title'], practice=qs, akTitle=answers[gi]['title'] if gi < len(answers) else ''))

json.dump(out, open(os.path.join(outdir, f'{level}.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(level, 'chapters', len(out['chapters']), 'exams', len(out['exams']), 'answer groups', len(answers))
for c in out['chapters']:
    nq = len(c['practice'])
    na = sum(1 for q in c['practice'] if q.get('ans'))
    nf = sum(1 for q in c['practice'] if q.get('figs') or any('fig' in x for x in (q.get('choices') or [])))
    print(f" c{c['n']:<2} {c['title'][:40]:40} ideas {len(c['ideas']):3} ex {sum(len(i['examples']) for i in c['ideas']):3} q {nq:3} ans {na:3} figQ {nf:3} | {c['akTitle'][:40]}")
for e in out['exams']:
    print(' exam', e['code'], len(e['practice']), sum(1 for q in e['practice'] if q.get('ans')), e['akTitle'][:50])
