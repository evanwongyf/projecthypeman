"""Book JSON -> Additional V1 TypeScript data.
Names and everyday things are swapped, numbers kept, and the working is
rewritten one step per line. Manual fixes come from overrides/<level>.json.
usage: python build_av1.py <dir with extract.py json> <src/lessons/av1> <review dir> <level>...
"""
import sys, re, json, os

src, dst, review, levels = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4:]
here = os.path.dirname(os.path.abspath(__file__))

# ------------------------------------------------------------------ swaps
NAMES = {
    # girls
    'Mei Ling': 'Xin Yi', 'Siti': 'Nadia', 'Aisha': 'Zara', 'Nurul': 'Huda', 'Hui Min': 'Pei Shan', 'Jia Hui': 'Yu Xuan',
    'Priya': 'Kavya', 'Farah': 'Amira', 'Chloe': 'Grace', 'Hana': 'Elena', 'Sara': 'Mira', 'Rani': 'Devi', 'Mei': 'Lin',
    'Joy': 'Faith', 'Li Ting': 'Shu Fen', 'Rui En': 'Kai Xin', 'Rosnah': 'Rohana', 'Amy': 'Ivy', 'Nora': 'Lena', 'Pat': 'Gwen',
    'Cara': 'Tessa', 'Mary': 'Ruth', 'Aisyah': 'Safiya', 'Sarah': 'Leah', 'Aminah': 'Mariam', 'Hannah': 'Esther', 'Beth': 'Jade',
    'Mia': 'Ava', 'Lina': 'Rina', 'Dina': 'Nisha', 'Lily': 'Rose', 'Gia': 'Ana', 'Fay': 'Bea', 'Eva': 'Ida', 'Lisa': 'Wen',
    'Aishah': 'Insyirah', 'Hui Ling': 'Jing Wen', 'Dion': 'Fiona', 'Mdm Lee': 'Mdm Yeo', 'Aunty May': 'Aunty Rose', 'Aunt Mary': 'Aunt Ruth',
    # boys
    'Ben': 'Leo', 'Ravi': 'Arvind', 'Wei Ming': 'Jun Kai', 'Ali': 'Irfan', 'Farid': 'Haziq', 'Raj': 'Varun', 'Daniel': 'Marcus',
    'Ahmad': 'Danish', 'Jun Hao': 'Yong Jie', 'Bala': 'Suresh', 'Ethan': 'Ryan', 'Ken': 'Sam', 'Omar': 'Yusof', 'Arjun': 'Rohan',
    'Hassan': 'Idris', 'Jun Wei': 'Jia Le', 'Kai': 'Noah', 'Hafiz': 'Aqil', 'Gopal': 'Siva', 'Joe': 'Jay', 'Zul': 'Aiman', 'Dan': 'Ian',
    'Hakim': 'Fikri', 'Arif': 'Rizal', 'Tom': 'Owen', 'Chandra': 'Prakash', 'Wei Jie': 'Kang Wei', 'Farhan': 'Imran', 'Abel': 'Adam',
    'Bernard': 'Brandon', 'Carl': 'Calvin', 'Arun': 'Kiran', 'Dinesh': 'Rajesh', 'Aziz': 'Hadi', 'Rajan': 'Vikram', 'Ray': 'Rex',
    'Raju': 'Mani', 'Wei': 'Hong', 'Faisal': 'Hamid', 'Melvin': 'Ivan', 'Cassandra': 'Natalie',
    # surnames after a title
    'Mr Tan': 'Mr Ng', 'Mrs Tan': 'Mrs Ng', 'Mr Lim': 'Mr Teo', 'Mrs Lim': 'Mrs Teo', 'Uncle Lim': 'Uncle Teo', 'Mr Lee': 'Mr Yeo',
    'Mrs Goh': 'Mrs Ho', 'Mrs Wong': 'Mrs Sim', 'Mrs Koh': 'Mrs Low', 'Mr Kumar': 'Mr Pillai', 'Mrs Raju': 'Mrs Menon',
    'Mr Ravi': 'Mr Arvind', 'Mr Ong': 'Mr Seah', 'Mr Chen': 'Mr Lau', 'Mr Wong': 'Mr Sim', 'Mr Goh': 'Mr Ho', 'Mrs Lee': 'Mrs Yeo',
    'Mr Koh': 'Mr Low', 'Mrs Chen': 'Mrs Lau', 'Mr Rahman': 'Mr Ismail', 'Mrs Rahman': 'Mrs Ismail', 'Mdm Tan': 'Mdm Ng',
    'Mdm Lim': 'Mdm Teo', 'Mrs Ong': 'Mrs Seah', 'Mr Chong': 'Mr Foo', 'Ms Lim': 'Ms Teo', 'Ms Tan': 'Ms Ng', 'Miss Tan': 'Miss Ng',
    'Miss Lim': 'Miss Teo', 'Mr Wang': 'Mr Quek', 'Mrs Kumar': 'Mrs Pillai', 'Mr Rao': 'Mr Nair', 'Mr Chua': 'Mr Toh',
    'Mdm Wong': 'Mdm Sim', 'Mdm Goh': 'Mdm Ho', 'Ms Lee': 'Ms Yeo', 'Miss Lee': 'Miss Yeo', 'Mr Bala': 'Mr Suresh',
    # places and teams
    'Team Red': 'Team Orange', 'Team Blue': 'Team Green', 'Malacca': 'Penang', 'Jurong East': 'Tampines', 'Changi Airport': 'Sentosa',
    'Palm Road': 'Cedar Road', 'Park Road': 'Lake Road', 'Hill Road': 'River Road',
}
SURNAMES = {'Tan': 'Ng', 'Lim': 'Teo', 'Lee': 'Yeo', 'Goh': 'Ho', 'Wong': 'Sim', 'Koh': 'Low', 'Ong': 'Seah', 'Kumar': 'Pillai',
            'Chen': 'Lau', 'Chong': 'Foo', 'Wang': 'Quek', 'Chua': 'Toh', 'Rao': 'Nair', 'Rahman': 'Ismail'}
TITLE = r'(?:Mr|Mrs|Ms|Miss|Mdm|Dr|Uncle|Auntie|Aunty|Aunt|Madam)'

THINGS = {
    'marble': 'bead', 'bead': 'button', 'button': 'marble', 'sticker': 'badge', 'bun': 'scone', 'stamp': 'postcard',
    'cupcake': 'muffin', 'muffin': 'tart', 'tart': 'cupcake', 'cookie': 'biscuit', 'biscuit': 'cracker', 'pencil': 'crayon',
    'crayon': 'pencil', 'storybook': 'comic', 'comic': 'storybook', 'durian': 'jackfruit', 'balloon': 'kite', 'kite': 'balloon',
    'eraser': 'sharpener', 'strawberry': 'blueberry', 'cherry': 'plum', 'seashell': 'pebble', 'file': 'folder',
    'earphone': 'headphone', 'doughnut': 'waffle', 'donut': 'waffle', 'lollipop': 'popsicle', 'keychain': 'bookmark',
    'notebook': 'sketchbook', 'umbrella': 'raincoat', 'prawn': 'shrimp', 'mango': 'papaya', 'papaya': 'mango',
    'apple': 'pear', 'pear': 'apple', 'sweet': 'candy', 'magazine': 'newspaper', 'bracelet': 'necklace', 'doll': 'puppet',
}
PLURAL = {'strawberry': 'strawberries', 'blueberry': 'blueberries', 'cherry': 'cherries', 'mango': 'mangoes', 'papaya': 'papayas',
          'candy': 'candies', 'puppet': 'puppets'}


def plural(w):
    return PLURAL.get(w, w + 's')


THING_RE = {}
for a, b in THINGS.items():
    THING_RE[a] = b
    THING_RE[plural(a)] = plural(b)
# "sweet" as an adjective (sweet potato) is rare in these books; "file" only as stationery.
THING_PAT = re.compile(r'\b(' + '|'.join(sorted(map(re.escape, THING_RE), key=len, reverse=True)) + r')\b', re.I)

names_sorted = sorted(NAMES, key=len, reverse=True)
NAME_PAT = re.compile(r'\b(' + '|'.join(map(re.escape, names_sorted)) + r')\b')
SUR_PAT = re.compile(r'\b(' + TITLE + r') (' + '|'.join(SURNAMES) + r')\b')


def swap(s):
    if not s:
        return s
    s = NAME_PAT.sub(lambda m: NAMES[m[1]], s)
    s = SUR_PAT.sub(lambda m: f"{m[1]} {SURNAMES[m[2]]}", s)

    def th(m):
        w = m[1]
        r = THING_RE[w.lower()]
        return r[0].upper() + r[1:] if w[0].isupper() else r
    s = THING_PAT.sub(th, s)
    return s


# ------------------------------------------------------------------ text tidy
def tidy(s):
    s = s.replace('\xa0', ' ')
    s = re.sub(r'\(\s+', '(', s)
    s = re.sub(r'\s+\)', ')', s)
    s = re.sub(r'\s+([.,;:?!])', r'\1', s)
    s = re.sub(r'\s{2,}', ' ', s)
    s = s.replace(' - ', ' − ')
    return s.strip()


def join_lines(lines):
    out = ''
    for l in lines:
        if out.endswith('-') and not out.endswith(' -'):
            out = out + l
        else:
            out = (out + ' ' + l) if out else l
    return tidy(out)


# ------------------------------------------------------------------ working
def strip_mark(l):
    return re.sub(r'^[MAB]\d\s*', '', l).strip()


def split_steps(text):
    """Prose working -> one step per line. Splits at sentence ends, semicolons and ', so'."""
    t = tidy(text)
    t = re.sub(r',\s*so\s+', '. ', t)
    t = re.sub(r';\s*', '\n', t)
    t = re.sub(r'(=\s*[^=\n]+?)\s+and\s+(?=[^=\n]+=)', lambda m: m[1] + '\n', t)
    t = re.sub(r'\s+so\s+(?=[A-Za-z0-9$(])', '. ', t)
    parts = [x for seg in t.split('\n') for x in re.split(r'(?<=[^\s.])\.\s+(?=[A-Z0-9$(])', seg)]
    out = []
    for p in parts:
        p = p.strip().rstrip('.').strip()
        if not p:
            continue
        p = p[0].upper() + p[1:] if p[0].islower() and not re.match(r'^[a-z]\s*[=+−×÷]', p) else p
        out.append(p)
    return out


def chain(line):
    """A long chain a = b = c = d becomes a first line and '= ...' lines."""
    if line.count(' = ') < 3 or len(line) < 44:
        return [line]
    bits = line.split(' = ')
    return [bits[0] + ' = ' + bits[1]] + ['= ' + b for b in bits[2:]]


def is_statement(s):
    return '=' not in s and bool(re.match(r'^[A-Z]', s)) and len(s.split()) >= 3


def answer_value(stmt):
    return stmt


def build_working(q):
    ans = (q.get('ans') or '').strip()
    work = q.get('work') or []
    prose = [ans] + [w[1:] for w in work if w.startswith('+')]
    marks = [strip_mark(w) for w in work if re.match(r'^[MAB]\d', w)]
    parts = [w for w in work if w.startswith('§')]
    res = dict()
    # multiple choice
    m = re.match(r'^([A-D])\.\s*(.*)$', ans)
    if q.get('choices') and m:
        res['r'] = 'ABCD'.index(m[1])
        res['a'] = tidy(m[2])
        steps = []
        for l in marks:
            steps += split_steps(l)
        res['w'] = [x for x in steps if x and x != res['a']]
        return res
    if parts:
        # sub-parts: "§(a) 13" then its mark lines
        subs = []
        cur = None
        # P4 style: "(a) 25 790 (b) 9725" gives every answer; each "§(a) ..." line is then the explanation
        many = re.findall(r'\(([a-e])\)\s*(.*?)\s*(?=\([a-e]\)|$)', ans)
        if len(many) >= 2 and len({l for l, _ in many}) == len(many):
            subs = [dict(l=l, a=tidy(re.sub(r'\s*\[\d+\]$', '', a)), w=[]) for l, a in many]
            by = {s['l']: s for s in subs}
            for w in work:
                if w.startswith('§'):
                    mm = re.match(r'^§\(([a-e])\)\s*(.*)$', w)
                    cur = by.get(mm[1]) if mm else cur
                    if cur is not None and mm and mm[2].strip():
                        cur['w'].append(mm[2].strip())
                elif cur is not None and w.startswith('+'):
                    if cur['w']:
                        cur['w'][-1] = cur['w'][-1].rstrip() + ' ' + w[1:].strip()
                    else:
                        cur['w'].append(w[1:].strip())
            for s in subs:
                steps = []
                for l in s['w']:
                    steps += split_steps(l)
                steps = [x for x in steps if x and not re.match(r'^(the answer is|so the answer is)\b', x, re.I) and tidy(x) != s['a']]
                out = []
                for x in steps:
                    for y in chain(x):
                        out += [p[:1].upper() + p[1:] for p in re.split(r'\.\s+', y.rstrip('.')) if p.strip()]
                s['w'] = out
            res['subs'] = subs
            res['a'] = join_lines([f"({s['l']}) {s['a']}" for s in subs])
            res['w'] = []
            return res
        # the answer line itself is usually part (a): "(a) $25 500 [1]"
        ma = re.match(r'^\(([a-e])\)\s*(.*?)\s*(\[\d+\])?$', ans)
        if ma:
            cur = dict(l=ma[1], a=tidy(ma[2]), w=[])
            subs.append(cur)
        for w in work:
            if w.startswith('§'):
                mm = re.match(r'^§\(([a-e])\)\s*(.*)$', w)
                cur = dict(l=mm[1], a=tidy(mm[2]), w=[])
                subs.append(cur)
            elif cur is not None and re.match(r'^[MAB]\d', w):
                cur['w'].append(strip_mark(w))
            elif cur is not None and w.startswith('+'):
                cur['a'] = tidy(cur['a'] + ' ' + w[1:])
            elif cur is not None and w.strip():
                # a plain line: either a wrapped piece of the line before, or a step of its own
                if cur['w'] and (re.search(r'[=,;:(−+×÷]$', cur['w'][-1].strip()) or re.match(r'^[a-z]', w)):
                    cur['w'][-1] = cur['w'][-1].rstrip() + ' ' + w.strip()
                else:
                    cur['w'].append(w.strip())
        for s in subs:
            # P3 style: the answer is a whole explanation ("48 + 12 = 60. Amira has 60 postcards.")
            # and the mark lines are the scheme. Explanation sentences become the steps.
            sents = [x.strip() for x in re.split(r'(?<![ap]\.m)(?<!e\.g)(?<!i\.e)\.\s+', s['a'].rstrip('.')) if x.strip()]
            sents = [x for x in sents if not re.match(r'^(so )?the answer is\b', x, re.I)]
            short = [tidy(x) for x in s['w'] if len(x) <= 30 and '=' not in x and not re.search(r'\b(any|accept|correct)\b', x, re.I)]
            if sents and (len(sents) >= 2 or ('=' in s['a'] and (short or len(s['a']) > 45)) or (short and len(s['a']) > 40)):
                out = []
                for x in sents:
                    for y in chain(x):
                        out.append(y[:1].upper() + y[1:])
                if short:
                    s['a'] = short[-1].rstrip('.')
                else:
                    s['a'] = out.pop() if len(out) >= 2 else s['a']
                s['w'] = [x for x in out if x.rstrip('.') != s['a']]
                continue
            steps = []
            for l in s['w']:
                steps += split_steps(l)
            # drop a final line that only repeats the answer
            s['w'] = [x for x in steps if tidy(x) != s['a'] and not re.fullmatch(re.escape(s['a']) + r'(\s*\(.*\))?', x)]
            if len(s['w']) == 1 and s['w'][0].lower().startswith(s['a'].lower()):
                s['w'] = []
        res['subs'] = subs
        res['a'] = join_lines([f"({s['l']}) {s['a']}" for s in subs])
        res['w'] = []
        return res
    full = join_lines(prose)
    steps = split_steps(full)
    if len(steps) >= 2 or (steps and '=' in steps[0]):
        # prose working; the last statement without '=' is the answer sentence
        if is_statement(steps[-1]):
            res['a'] = steps[-1]
            steps = steps[:-1]
        else:
            last_a = [l for l in marks if l and not re.match(r'^[MB]', l)]
            res['a'] = re.sub(r'^.*=\s*', '', steps[-1])
        out = []
        for s in steps:
            out += chain(s)
        res['w'] = out
        return res
    # bare answer; working from the mark lines
    res['a'] = tidy(full)
    steps = []
    for l in marks:
        steps += split_steps(l)
    if steps and tidy(steps[-1]) in (res['a'], res['a'].rstrip('.')):
        steps = steps[:-1]
    out = []
    for s in steps:
        out += chain(s)
    res['w'] = out
    return res


# ------------------------------------------------------------------ assemble
def qclean(s):
    """Drop answer blanks and page headings the PDF text ran into the question."""
    s = re.sub(r'\s+EXAMINATION +End-of-Year.*$', '', s, flags=re.S)
    s = re.sub(r'(\s*(\([a-e]\)\s*)?Ans:)+\s*$', '', s)
    # section instructions that run on after the last question of a section
    s = re.sub(r'\s+(Booklet [AB]:[A-Za-z ]*?\s)?Questions \d+[\d ,toand]*carry \d+ marks? each\..*$', '', s, flags=re.S)
    s = re.sub(r'\s+The number of marks is shown for each question\.?$', '', s)
    s = re.sub(r'\s+Write your answers in the spaces provided\.(\s*For questions which require units, give your answers in the units stated\.)?\s*$', '', s)
    s = re.sub(r'\s+(Write )?your answers? on the answer lines?\.?\s*$', '', s)
    # P1 section instructions
    s = re.sub(r'\s+Write your answers in the (blanks, circles or )?spaces given\.\s*$', '', s)
    s = re.sub(r'\s+Show your working in the space below each question\.\s*$', '', s)
    s = re.sub(r'\s+Read each question carefully\.[^?]*?(answer sentences|with its unit)\.\s*$', '', s)
    s = re.sub(r'\s+Write a number sentence (for each question\. Then write your answer|and your answer) with its unit( for each question)?\.\s*$', '', s)
    return s.strip()


def fix_lines(ws):
    """A step that runs two sentences together ("ends in 3. the number is ...") becomes two steps."""
    out = []
    for x in ws:
        for i, p in enumerate(re.split(r'(?<![ap]\.m)(?<!e\.g)(?<!i\.e)\.\s+(?=[a-z])', x)):
            p = p.strip()
            if p and not re.match(r'^(so )?the answer is\b', p, re.I) and not re.fullmatch(r'\[\d\]', p):
                out.append(ampm(p[:1].upper() + p[1:] if i else p))
    return out


def ampm(x):
    """'4.35 p.m' lost its last full stop when the sentence was split: put it back."""
    return x + '.' if re.search(r'\b[ap]\.m$', x) else x


def fix_answer(a):
    """'9000 + 30 + 5. the missing number is 30' -> 'The missing number is 30'; 'The answer is 7650' -> '7650'."""
    if re.match(r'^\(a\)', a):
        return a
    parts = [p.strip() for p in re.split(r'(?<![ap]\.m)(?<!e\.g)(?<!i\.e)\.\s+(?=[a-z])', a) if p.strip()]
    if len(parts) >= 2:
        a = parts[-1][:1].upper() + parts[-1][1:]
    m = re.match(r'^(?:so )?the answer is:?\s+(.*?)\.?$', a, re.I)
    a = m[1] if m else a
    return re.sub(r'\b([ap])\.m(?=\s*(\(|$))', r'\1.m.', a)


def qrec(q, tag):
    qid = f"{tag}-q{q['n']}"
    figs = q.get('figs') or []
    rec = dict(id=qid, n=q['n'], s=q.get('section') or '', m=q.get('marks') or 1)
    rec['q'] = qclean(swap(join_lines(q['q'])))
    if q.get('unit'):
        rec['u'] = q['unit']
    w = build_working(q)
    if q.get('choices'):
        rec['c'] = [swap(tidy(c.get('t') or '')) for c in q['choices']]
        if any(c.get('fig') for c in q['choices']):
            rec['cf'] = True
    if q.get('subs'):
        subs = []
        wsubs = {s['l']: s for s in w.get('subs', [])}
        for s in q['subs']:
            ws = wsubs.get(s['l'], {})
            subs.append(dict(l=s['l'], q=qclean(swap(join_lines(s['q']))), a=swap(ws.get('a', '')), w=[swap(x) for x in ws.get('w', [])], **({'u': s['unit']} if s.get('unit') else {})))
        rec['subs'] = subs
    if 'r' in w:
        rec['r'] = w['r']
    rec['a'] = fix_answer(swap(w.get('a', '')))
    rec['w'] = fix_lines([swap(tidy(x)) for x in w.get('w', [])])
    for s in rec.get('subs', []):
        s['a'] = fix_answer(s['a'])
        s['w'] = fix_lines(s['w'])
    if rec.get('subs') and all(s['a'] for s in rec['subs']):
        rec['a'] = join_lines([f"({s['l']}) {s['a']}" for s in rec['subs']])
    if figs:
        rec['f'] = len(figs)
    return rec


KEY = re.compile(r'^(q|c|r|a|u|w|f|n|skip|[a-e]\.(?:q|a|w|u))\s*:\s?(.*)$')


def read_overrides(path):
    """Corrections, one block per question:
    == c1-q17
    q: question text        c: A | B | C | D      r: 2 (index of the right option)
    a: answer               u: unit               f: 0 (no figure needed)
    w:                      (then the working, one step per line)
    a.q: / a.a: / a.w:      a sub-part's question, answer, working
    skip                    leave the question out
    """
    out = {}
    if not os.path.exists(path):
        return out
    cur = None
    field = None
    for raw in open(path, encoding='utf-8').read().split('\n'):
        line = raw.rstrip()
        if line.startswith('#'):
            continue
        if line.startswith('== '):
            cur = out.setdefault(line[3:].strip(), {})
            field = None
            continue
        if cur is None:
            continue
        if line.strip() == 'skip':
            cur['skip'] = True
            continue
        m = KEY.match(line)
        if m:
            field = m[1]
            val = m[2].strip()
            if field == 'w' or field.endswith('.w'):
                cur[field] = [val] if val else []
            elif field == 'c':
                cur['c'] = [x.strip() for x in val.split(' | ')]
            elif field in ('r', 'f', 'n'):
                cur[field] = int(val)
            else:
                cur[field] = val
            continue
        if field and (field == 'w' or field.endswith('.w')) and line.strip():
            cur[field].append(line.strip())
        elif field and line.strip() and isinstance(cur.get(field), str):
            cur[field] += ' ' + line.strip()
    return out


def apply_override(q, v):
    for k, val in v.items():
        if '.' in k:
            l, f = k.split('.')
            subs = q.setdefault('subs', [])
            s = next((x for x in subs if x['l'] == l), None)
            if s is None:
                s = dict(l=l, q='', a='', w=[])
                subs.append(s)
            s[f] = val
        elif k == 'f' and val == 0:
            q.pop('f', None)
        else:
            q[k] = val


def build(level):
    d = json.load(open(os.path.join(src, f'{level}.json'), encoding='utf-8'))
    ov = read_overrides(os.path.join(here, 'overrides', f'{level}.txt'))
    out = dict(level=level, chapters=[], exams=[])
    for c in d['chapters']:
        tag = f"c{c['n']}"
        qs = [qrec(q, tag) for q in c['practice']]
        exs = []
        for i, idea in enumerate(c['ideas']):
            for j, e in enumerate(idea['examples']):
                if not e['q'] or not e['steps']:
                    continue
                exs.append(dict(id=f"{tag}-i{i}-e{j}", idea=idea['title'], q=swap(join_lines(e['q'])), w=[swap(tidy(s.rstrip('.'))) for s in e['steps']], a=swap(join_lines(e['ans'])), **({'f': len(e['figs'])} if e.get('figs') else {})))
        ideas = [dict(t=i['title'], tries=[dict(q=swap(join_lines(t['q'])), a=swap(tidy(t['a']))) for t in i['tries'] if t['q']]) for i in c['ideas']]
        out['chapters'].append(dict(n=c['n'], title=c['title'], qs=qs, ex=exs, ideas=ideas))
    for j, e in enumerate(d['exams']):
        tag = f"x{j+1}"
        out['exams'].append(dict(code=e['code'], title=e['title'], qs=[qrec(q, tag) for q in e['practice']]))
    # overrides: {"c2-q13": {...fields} | {"skip": true}}
    allq = {q['id']: q for c in out['chapters'] for q in c['qs']}
    allq.update({q['id']: q for e in out['exams'] for q in e['qs']})
    for k, v in ov.items():
        if k in allq:
            apply_override(allq[k], v)
            q = allq[k]
            if q.get('subs') and 'a' not in v and any('.' in f for f in v):
                q['a'] = join_lines([f"({s['l']}) {s['a']}" for s in q['subs']])
        else:
            hit = False
            for c in out['chapters']:
                for x in c['ex']:
                    if x['id'] == k:
                        apply_override(x, v)
                        hit = True
            if not hit:
                print('  override for unknown id', k)
    # ratios read "3 : 5", spaced on both sides, in questions about ratio
    def ratio_space(x):
        if isinstance(x, str):
            return re.sub(r'(\d)\s?:\s?(?=\d)', r'\1 : ', x)
        if isinstance(x, list):
            return [ratio_space(y) for y in x]
        if isinstance(x, dict):
            return {k: (ratio_space(v) if k in ('q', 'a', 'w', 'c', 'subs') else v) for k, v in x.items()}
        return x
    for q in allq.values():
        if 'ratio' in (q.get('q') or '').lower() or any('ratio' in (s.get('q') or '').lower() for s in q.get('subs', [])):
            q.update(ratio_space(q))
    for c in out['chapters']:
        c['qs'] = [q for q in c['qs'] if not q.get('skip')]
        c['ex'] = [x for x in c['ex'] if not x.get('skip')]
    for e in out['exams']:
        e['qs'] = [q for q in e['qs'] if not q.get('skip')]
    os.makedirs(dst, exist_ok=True)
    body = json.dumps(out, ensure_ascii=False, indent=None, separators=(',', ':'))
    body = body.replace('},{"id"', '},\n{"id"')
    with open(os.path.join(dst, f'data-{level}.ts'), 'w', encoding='utf-8', newline='\n') as f:
        f.write('// Generated by build_av1.py from the P' + level[1] + ' assessment book: names and things changed, numbers kept.\n')
        f.write("import type { AvLevel } from './types'\n\n")
        f.write('export const DATA: AvLevel = ' + body + '\n')
    # a review file for reading the result
    with open(os.path.join(review, f'{level}.txt'), 'w', encoding='utf-8') as f:
        for c in out['chapters'] + [dict(n='X' + e['code'], title=e['title'], qs=e['qs']) for e in out['exams']]:
            f.write(f"\n######## {c['n']} {c['title']}\n")
            for q in c['qs']:
                f.write(f"\n[{q['id']}] ({q['s']}, {q['m']}m){' FIG' * bool(q.get('f'))}{' CFIG' * bool(q.get('cf'))} {q['q']}\n")
                if q.get('c'):
                    f.write('   ' + ' | '.join(('*' if i == q.get('r') else '') + x for i, x in enumerate(q['c'])) + '\n')
                for s in q.get('subs', []):
                    f.write(f"   ({s['l']}) {s['q']}  => {s['a']}\n")
                    for w in s['w']:
                        f.write(f"        - {w}\n")
                for w in q['w']:
                    flag = '  <<' if re.search(r'[,.](\s|$)', re.sub(r'\d[.,]\d', '', w)) else ''
                    f.write(f"   - {w}{flag}\n")
                f.write(f"   = {q['a']}\n")
    n = sum(len(c['qs']) for c in out['chapters']) + sum(len(e['qs']) for e in out['exams'])
    print(level, 'questions', n)


os.makedirs(review, exist_ok=True)
for lv in levels:
    build(lv)
