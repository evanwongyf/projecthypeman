"""Tidy src/data/tss-archive.json after export: passages caught in instructions, editing marks,
print-only brackets, inline options and answers with their explanation after a dash.

python fix.py <repo root>
"""
import json, re, sys, os

path = os.path.join(sys.argv[1], 'src', 'data', 'tss-archive.json')
secs = json.load(open(path, encoding='utf-8'))
WORD = r"[A-Za-z][A-Za-z'’-]*"


def block_text(s):
    return '\n'.join(b.get('text') or b.get('alt') or '' for b in s['blocks'] if b['t'] in ('p', 'img'))


def sentence_with(text, n):
    flat = text.replace('\n', ' ')
    m = re.search(r'[^.!?]*\(' + n + r'\)[^.!?]*[.!?"”’]*', flat)
    return m.group(0).strip() if m else ''


stats = {}


def bump(k):
    stats[k] = stats.get(k, 0) + 1


for s in secs:
    nums = [q['number'] for q in s['questions']]
    editing = re.search(r'edit|spelling|mistake|error', s['title'] + ' ' + s['chapter'], re.I)

    # A passage set tight under the instructions was read as part of them.
    ins = s['instructions']
    hits = [ins.find(f'({n})') for n in nums if f'({n})' in ins]
    if hits:
        first = min(hits)
        cut = max(ins.rfind('. ', 0, first), ins.rfind('? ', 0, first), ins.rfind('! ', 0, first))
        if cut > 0:
            s['instructions'] = ins[: cut + 1].strip()
            s['blocks'].insert(0, {'t': 'p', 'text': ins[cut + 2:].strip()})
            bump('passage out of instructions')

    for b in s['blocks']:
        key = 'text' if b['t'] == 'p' else 'alt' if b['t'] == 'img' else None
        if not key or not b.get(key):
            continue
        t = b[key].replace(' ', ' ')
        if editing:
            # "(100) picnik" (number before the word, no blank) is an underlined word: [[picnik]](100).
            for n in nums:
                t2 = re.sub(r'\(' + n + r'\)\s*(?!_)(' + WORD + ')', r'[[\1]](' + n + ')', t, count=1)
                if t2 != t:
                    bump('editing mark'); t = t2
        b[key] = t

    # Number options printed large ("1", "5", "7", "12") were read as question numbers: give them back to the question before.
    qs, out = s['questions'], []
    for q in qs:
        if q['uid'].endswith('b') and not q['text'] and not q['options'] and not q.get('imgs') and out and not out[-1]['options']:
            prev = out[-1]
            prev.setdefault('_opts', []).append(q['number'])
            bump('number options folded')
            continue
        out.append(q)
    for q in out:
        if len(q.get('_opts', [])) >= 2:
            q['options'] = [x for x in q.pop('_opts')]
        q.pop('_opts', None)
    s['questions'] = out

    full = block_text(s)
    for q in s['questions']:
        t = q['text'].replace(' ', ' ')
        t2 = re.sub(r'\(\s{3,}\)', '', t)
        t2 = re.sub(r'\s*Answer\s*:\s*_*\s*', ' ', t2)
        t2 = re.sub(r'[ \t]{2,}', ' ', t2).strip()
        if t2 != t:
            bump('print marks removed')
        t = t2
        # Options printed on one line: "(1) squeeze (2) stroll (3) tiptoe (4) crawl".
        if not q['options']:
            m = re.search(r'\(1\)\s*(.+?)\s+\(2\)\s*(.+?)\s+\(3\)\s*(.+?)\s+\(4\)\s*(.+?)\s*$', t)
            if m and re.match(r'^\(?[1-4]\)?', q['answer']):
                q['options'] = [x.strip() for x in m.groups()]
                t = t[: m.start()].strip()
                bump('inline options')
        if not t:
            sent = sentence_with(full, q['number'])
            if sent:
                t = sent
                q['inPassage'] = True
                bump('text from passage')
        q['text'] = t
        # "answer  —  why" in one line.
        if not q.get('explanation') and re.search(r'\s—\s', q['answer']):
            a, e = re.split(r'\s+—\s+', q['answer'], maxsplit=1)
            q['answer'], q['explanation'] = a.strip(), e.strip()
            bump('answer dash split')

json.dump(secs, open(path, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print(stats)
