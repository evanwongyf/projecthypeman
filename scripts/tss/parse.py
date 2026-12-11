"""Parse a TSS English assessment book into sections of questions with answers.

Usage: python parse.py P6 [out.json]
Layout facts (all books share them): page 595x842; question numbers are 11.5pt at
the left margin; section headings 14pt "Section X: ..."; option and mark labels
are 9pt bold in the accent colour 0x607892; body text 11pt.
"""
import fitz, glob, json, re, sys, os

ACCENT = 0x607892
# Folder holding the six 'TSS Primary N English Assessment Book' PDFs.
UP = os.environ.get('TSS_PDFS', '.').rstrip('/') + '/'


def book(level):
    return fitz.open(glob.glob(UP + f'*Primary {level[1]} English*.pdf')[0])


def contents(d):
    """Chapters and exam papers from the contents page."""
    lines = [l.strip() for l in d[1].get_text().split('\n') if l.strip()]
    chapters, exams = [], []
    i = 0
    while i < len(lines):
        m = re.match(r'Notes p\. (\d+)\s+·\s+Practice p\. (\d+)\s+·\s+Answers p\. (\d+)', lines[i])
        if m:
            # lines before: number, start page, title (title sits right before Notes)
            title = lines[i - 1]
            num, start = lines[i - 3], lines[i - 2]
            chapters.append({'no': int(num), 'title': title, 'start': int(start), 'notes': int(m[1]), 'practice': int(m[2]), 'answers': int(m[3])})
        m2 = re.match(r'Answers and mark scheme p\. (\d+)', lines[i])
        if m2:
            # back up to the paper label: "P1"/"P2"/"End-of-Year..." then page, then title
            j = i - 1
            title = lines[j]
            page = lines[j - 1]
            label = lines[j - 2]
            if not page.isdigit():  # P1/P2 books: "End-of-Year Practice Paper" style
                page, label = lines[j - 1], lines[j - 2]
            exams.append({'label': label, 'title': title, 'start': int(page) if page.isdigit() else None, 'answers': int(m2[1])})
        i += 1
    return chapters, exams


def page_elems(p, pn):
    """Text lines and images on a page, minus headers and footers."""
    out = []
    H = p.rect.height
    for bl in p.get_text('dict')['blocks']:
        x0, y0, x1, y1 = bl['bbox']
        if bl['type'] == 1:
            if y1 < 60 or (abs(x0 - 209) < 3 and abs(y0 - 333) < 3):
                continue  # logo, chapter cover art
            out.append({'k': 'img', 'pn': pn, 'x': x0, 'y': y0, 'x1': x1, 'y1': y1})
            continue
        for ln in bl['lines']:
            t = ''.join(s['text'] for s in ln['spans']).rstrip()
            if not t.strip():
                continue
            s = ln['spans'][0]
            lx, ly = ln['bbox'][0], ln['bbox'][1]
            if ly > 780 or ly < 30:
                continue  # running footers / headers
            if ly < 60 and s['size'] < 10:
                continue
            if t.strip() in ('Name:', 'Class:', 'Date:') or 'The Singapore Syllabus' in t or re.match(r'^PRIMARY \d\s+·', t) or t.startswith('Primary ') and '|' in t:
                continue
            if s['size'] >= 20:
                continue  # page title
            sp0 = ln['spans'][0]
            if len(ln['spans']) > 1 and NUM_SIZE[0] - 3.5 <= sp0['size'] <= NUM_SIZE[1] and re.fullmatch(r'\s*\d{1,3}\s*', sp0['text']):
                # "36 Ben waited ..." printed as one line: split the number off.
                out.append({'k': 'txt', 'pn': pn, 'x': lx, 'y': ly, 'x1': sp0['bbox'][2], 'y1': ln['bbox'][3], 't': sp0['text'].strip(), 'size': round(sp0['size'], 1), 'bold': False, 'color': sp0['color'], 'spans': []})
                rest = ln['spans'][1:]
                rt = ''.join(x['text'] for x in rest).strip()
                if rt:
                    out.append({'k': 'txt', 'pn': pn, 'x': rest[0]['bbox'][0] + 0.5, 'y': ly + 0.4, 'x1': ln['bbox'][2], 'y1': ln['bbox'][3], 't': rt, 'size': round(rest[0]['size'], 1), 'bold': bool(rest[0]['flags'] & 16), 'color': rest[0]['color'], 'spans': [(x['text'], bool(x['flags'] & 16), bool(x['flags'] & 2)) for x in rest]})
                continue
            out.append({'k': 'txt', 'pn': pn, 'x': lx, 'y': ly, 'x1': ln['bbox'][2], 'y1': ln['bbox'][3], 't': t,
                        'size': round(s['size'], 1), 'bold': bool(s['flags'] & 16), 'color': s['color'],
                        'spans': [(sp['text'], bool(sp['flags'] & 16), bool(sp['flags'] & 2)) for sp in ln['spans']]})
    # Reading order: rows (within 4pt) top to bottom, then left to right.
    out.sort(key=lambda e: e['y'])
    row, start = 0, None
    for e in out:
        if start is None or e['y'] - start > 4:
            row += 1; start = e['y']
        e['row'] = row
    out.sort(key=lambda e: (e['row'], e['x']))
    return out


def is_cover(p):
    return any(abs(b['bbox'][0] - 209) < 3 and abs(b['bbox'][1] - 333) < 3 for b in p.get_text('dict')['blocks'] if b['type'] == 1) or 'Practice Questions' in p.get_text()[:400]


def paragraphs(lines):
    """Join consecutive lines into paragraphs by vertical gaps."""
    paras, cur, last = [], [], None
    for e in lines:
        if last and (e['pn'] != last['pn'] and False or (e['pn'] == last['pn'] and e['y'] - last['y'] > LINE_GAP) or (e['pn'] != last['pn'] and cur and cur[-1]['t'].rstrip()[-1:] in '.!?"\'”’')):
            paras.append(cur); cur = []
        cur.append(e); last = e
    if cur:
        paras.append(cur)
    return [join_lines([l['t'] for l in p]) for p in paras]


def join_lines(ts):
    s = ''
    for t in ts:
        t = t.strip()
        if not s:
            s = t
        elif s.endswith('-') and not s.endswith(' -'):
            s = s + t
        else:
            s = s + ' ' + t
    return s


NUM_SIZE = (11.3, 11.7)
HEAD_SIZE = (13.5, 14.5)
OPT_MAX = 9.6
LINE_GAP = 20


def profile(level):
    global NUM_SIZE, HEAD_SIZE, OPT_MAX, LINE_GAP
    if level in ('P1', 'P2'):
        NUM_SIZE, HEAD_SIZE, OPT_MAX, LINE_GAP = (14.3, 14.7), (15.5, 16.5), 11.0, 26
    else:
        NUM_SIZE, HEAD_SIZE, OPT_MAX, LINE_GAP = (11.3, 11.7), (13.5, 14.5), 9.6, 20


def is_qnum(e):
    return e['k'] == 'txt' and NUM_SIZE[0] - 3.5 <= e['size'] <= NUM_SIZE[1] and not e['bold'] and e['color'] != ACCENT and re.fullmatch(r'\d{1,3}', e['t'].strip())


def is_opt(e):
    return e['k'] == 'txt' and e['bold'] and e['color'] == ACCENT and e['size'] < OPT_MAX and re.fullmatch(r'[1-4A-D]', e['t'].strip())


def is_marks(e):
    return e['k'] == 'txt' and e['color'] == ACCENT and re.fullmatch(r'\[\d+\]', e['t'].strip())


def is_heading(e):
    return e['k'] == 'txt' and HEAD_SIZE[0] <= e['size'] <= HEAD_SIZE[1]


def junk(t):
    t = t.strip()
    return (re.fullmatch(r'\(\s*\)', t) or re.fullmatch(r'[_.\s]{6,}', t) or t in ('Answer:', 'Ans:', 'Answer :'))


def split_sections(elems):
    """Cut a run of elements at 14pt headings."""
    secs, cur = [], None
    i = 0
    while i < len(elems):
        e = elems[i]
        if is_heading(e):
            title = [e['t'].strip()]
            j = i + 1
            while j < len(elems) and is_heading(elems[j]) and elems[j]['pn'] == e['pn'] and elems[j]['y'] - elems[j - 1]['y'] < 25:
                title.append(elems[j]['t'].strip()); j += 1
            cur = {'title': join_lines(title), 'elems': [], 'pages': [e['pn']]}
            secs.append(cur)
            i = j
            continue
        if cur is None:
            cur = {'title': '', 'elems': [], 'pages': [e['pn']]}
            secs.append(cur)
        cur['elems'].append(e)
        if e['pn'] not in cur['pages']:
            cur['pages'].append(e['pn'])
        i += 1
    return secs


def parse_section(sec):
    el = sec['elems']
    # Question numbers in reading order, counting up.
    qidx = [i for i, e in enumerate(el) if is_qnum(e)]
    pre = el[: qidx[0]] if qidx else el
    # Instructions: the first paragraph of plain text before anything else.
    instr, stim = [], []
    seen_gap = False
    for e in pre:
        if not seen_gap and e['k'] == 'txt' and (not instr or (e['pn'] == instr[-1]['pn'] and e['y'] - instr[-1]['y'] < LINE_GAP)) and not is_marks(e):
            instr.append(e)
        else:
            seen_gap = True
            stim.append(e)
    questions = []
    for n, i in enumerate(qidx):
        end = qidx[n + 1] if n + 1 < len(qidx) else len(el)
        body = el[i + 1: end]
        q = {'number': el[i]['t'].strip(), 'pn': el[i]['pn'], 'text_lines': [], 'options': [], 'marks': None, 'imgs': [], 'tail': []}
        k = 0
        while k < len(body):
            e = body[k]
            if is_marks(e):
                q['marks'] = int(e['t'].strip()[1:-1])
            elif is_opt(e):
                # option text: following text elements until the next option label or something on a new row far below
                txt = []
                k2 = k + 1
                while k2 < len(body) and body[k2]['k'] == 'txt' and not is_opt(body[k2]) and not is_marks(body[k2]) and not is_qnum(body[k2]) and abs(body[k2]['y'] - e['y']) < 14 + 14 * len(txt) and body[k2]['x'] > e['x']:
                    txt.append(body[k2]['t'].strip()); k2 += 1
                q['options'].append(join_lines(txt))
                k = k2
                continue
            elif e['k'] == 'img':
                q['imgs'].append(e)
            elif junk(e['t']):
                pass
            else:
                # Text left of the question column after options are done belongs to the section (e.g. a new passage)
                q['text_lines'].append(e)
            k += 1
        questions.append(q)
    return instr, stim, questions


def parse_answers(d, a, b):
    """Answer key pages [a, b): {section title -> {number: {marks, text}}} plus a flat dict."""
    lines = []
    for pn in range(a, b):
        for l in d[pn - 1].get_text().split('\n'):
            l = l.rstrip()
            if not l.strip():
                continue
            if 'The Singapore Syllabus' in l or re.fullmatch(r'Page \d+', l.strip()) or re.match(r'^Chapter \d+: .*\(Answer Key\)', l) or re.match(r'^PRIMARY \d\s+·', l):
                continue
            lines.append(l)
    flat, cur = {}, None
    section = ''
    i = 0
    while i < len(lines):
        l = lines[i].strip()
        m = re.fullmatch(r'(\d{1,3})\.', l)
        if m and i + 1 < len(lines) and re.fullmatch(r'\[\d+\]', lines[i + 1].strip()):
            cur = {'number': m[1], 'marks': int(lines[i + 1].strip()[1:-1]), 'lines': [], 'section': section}
            flat.setdefault(section, {})[m[1]] = cur
            i += 2
            continue
        if re.match(r'^(Section [A-Z]\b.*|Booklet [AB]\b.*|Paper \d\b.*)$', l) and len(l) < 120:
            section = l
            cur = None
            i += 1
            continue
        if cur is not None:
            cur['lines'].append(l)
        i += 1
    return flat


EXPL = re.compile(r'^(Clue:|Why:|Why\b|\d+ marks?\b|\d+ m\b|Also accept|Accept\b|Do not accept|Spelling:|Grammar:|Note:|Marking|Mark scheme|Tip:|Check:|Award\b)')


def split_answer(ls):
    ans, ex = [], []
    for l in ls:
        if ex or EXPL.match(l):
            ex.append(l)
        else:
            ans.append(l)
    return join_lines(ans), '\n'.join(ex_join(ex))


def ex_join(ls):
    """Re-flow explanation lines, starting a new line at each marker."""
    out = []
    for l in ls:
        if not out or EXPL.match(l):
            out.append(l)
        else:
            out[-1] = join_lines([out[-1], l])
    return out


def run(level):
    d = book(level)
    chapters, exams = contents(d)
    return d, chapters, exams


if __name__ == '__main__':
    d, ch, ex = run(sys.argv[1])
    print(json.dumps(ch, indent=0)[:1500]); print(ex)


def norm(s):
    return re.sub(r'\s+', ' ', s.replace(' ', ' ')).strip()


def build(level):
    profile(level)
    d = book(level)
    chapters, exams = contents(d)
    for c in chapters:
        c['title'] = norm(c['title'])
    first_exam = exams[0]['start'] if exams else chapters[-1]['answers']
    first_ans = chapters[0]['answers']
    units = []
    for i, c in enumerate(chapters):
        end = chapters[i + 1]['start'] if i + 1 < len(chapters) else first_exam
        aend = chapters[i + 1]['answers'] if i + 1 < len(chapters) else (exams[0]['answers'] if exams else len(d) + 1)
        units.append({'kind': 'practice', 'chapterNo': c['no'], 'chapter': c['title'], 'pages': (c['practice'], end), 'answers': (c['answers'], aend)})
    for i, e in enumerate(exams):
        end = exams[i + 1]['start'] if i + 1 < len(exams) else first_ans
        aend = exams[i + 1]['answers'] if i + 1 < len(exams) else len(d) + 1
        units.append({'kind': 'exam', 'chapterNo': 0, 'chapter': 'Examination', 'paper': norm(e['label'] + ': ' + e['title']), 'pages': (e['start'], end), 'answers': (e['answers'], aend)})
    out = []
    for u in units:
        elems = []
        for pn in range(u['pages'][0], u['pages'][1]):
            p = d[pn - 1]
            if u['kind'] == 'practice' and is_cover(p):
                continue
            elems += page_elems(p, pn)
        secs = split_sections(elems)
        answers = parse_answers(d, *u['answers'])
        byno = {}
        for st, m in answers.items():
            for k, v in m.items():
                byno.setdefault(k, []).append(v)
        for s in secs:
            instr, stim, qs = parse_section(s)
            if not qs and not stim:
                continue
            for q in qs:
                cands = byno.get(q['number'], [])
                a = next((c for c in cands if norm(c['section']).startswith(norm(s['title'])[:20])), cands[0] if cands else None)
                if a:
                    q['answer'], q['explanation'] = split_answer(a['lines'])
                    q['marks'] = q['marks'] or a['marks']
            out.append({'unit': u, 'title': norm(s['title']), 'pages': s['pages'], 'instr': instr, 'stim': stim, 'qs': qs})
    return d, out


def summary(level):
    d, secs = build(level)
    for s in secs:
        u = s['unit']
        nq = len(s['qs']); na = sum(1 for q in s['qs'] if q.get('answer'))
        imgs = sum(1 for e in s['stim'] if e['k'] == 'img') + sum(len(q['imgs']) for q in s['qs'])
        print(f"{u['chapterNo']:>2} {u['chapter'][:22]:22} | {s['title'][:60]:60} | q={nq:3} ans={na:3} img={imgs} p{s['pages'][0]}")


def show(level, *idx):
    d, secs = build(level)
    for i in idx:
        s = secs[i]
        print('######', s['title'], s['pages'])
        print('INSTR:', paragraphs(s['instr']))
        print('STIM:', [('IMG' if e['k'] == 'img' else e['t'][:60]) for e in s['stim']][:12])
        for q in s['qs'][:4]:
            print(' Q', q['number'], '|', paragraphs(q['text_lines']), '| opts', q['options'], '| m', q['marks'], '| imgs', len(q['imgs']))
            print('   A:', q.get('answer', '')[:150], '|| E:', q.get('explanation', '')[:100].replace('\n', ' / '))


def audit(level):
    d, secs = build(level)
    bad = 0
    for s in secs:
        for q in s['qs']:
            if q['options'] and any(not o for o in q['options']):
                bad += 1
                if bad < 4: print('EMPTY OPT', s['title'][:40], q['number'], q['options'])
            if not q.get('answer'):
                print('NO ANSWER', s['title'][:50], q['number'])
    print(level, 'sections', len(secs), 'questions', sum(len(s['qs']) for s in secs), 'empty-option qs', bad)
