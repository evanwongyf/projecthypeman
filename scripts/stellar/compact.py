"""Turn hand-written compact sheet notes into the reader's JSON (<workDir>/out/<book>-<firstPage>.json).

  python scripts/stellar/compact.py <workDir> <notes.txt>…

Format (one directive per line; "\\n" inside a value is a newline):
  @@ P5SA 3                        a page group: book and its first page (as in manifest.json)
  # pages=3,4 kind=learning-sheet unit=1 skill=Grammar code=LS1.2
  title: …        unitTitle: …     walt: … (repeatable)     instr: …
  notes[Title]: …  passage[Title]: …  pic[Title]: …  box[Title]: a | b | c
  table[Title]: h1 | h2 ;; c1 | c2     (rows split by ;;)
  ## (A) part instructions            starts a part (label, then instructions; "## - text" for no label)
  q 1: question text                  o: a | b | c | d   a: answer   w: why   k: exact|model|reader|activity
Material lines before the first ## belong to the sheet, after it to the part.
"""
import json, os, re, sys

WORK = sys.argv[1]
KINDS = {'notes': 'notes', 'passage': 'passage', 'pic': 'picture', 'box': 'box', 'table': 'table'}


def val(s):
    return s.replace('\\n', '\n').strip()


def block(kind, title, v):
    b = {'kind': KINDS[kind], 'title': title or '', 'text': '', 'items': [], 'rows': []}
    if kind == 'box':
        b['items'] = [x.strip() for x in v.split('|') if x.strip()]
    elif kind == 'table':
        b['rows'] = [[c.strip() for c in r.split('|')] for r in v.split(';;')]
    else:
        b['text'] = val(v)
    return b


groups = {}
cur = sheet = part = q = None
for f in sys.argv[2:]:
    for raw in open(f, encoding='utf8'):
        line = raw.rstrip('\n')
        if not line.strip() or line.startswith('//'):
            continue
        if line.startswith('@@'):
            book, first = line[2:].split()
            cur = groups.setdefault((book, int(first)), [])
            sheet = part = q = None
            continue
        if line.startswith('# '):
            attrs = dict(re.findall(r'(\w+)=(\S+)', line))
            sheet = {'pages': [int(x) for x in attrs['pages'].split(',')], 'kind': attrs.get('kind', 'learning-sheet'),
                     'unit': int(attrs['unit']) if attrs.get('unit', '-') != '-' else None, 'unitTitle': '',
                     'skill': attrs.get('skill', '').replace('_', ' '), 'code': attrs.get('code', ''), 'title': '', 'walt': [],
                     'instructions': '', 'material': [], 'parts': []}
            cur.append(sheet)
            part = q = None
            continue
        if line.startswith('##'):
            rest = line[2:].strip()
            m = re.match(r'^(\([A-Z]\)|Part \d+:?|Section [A-Z0-9]+:?|-)\s*(.*)$', rest)
            label, ins = (m[1], m[2]) if m else ('', rest)
            part = {'label': '' if label == '-' else label.rstrip(':'), 'instructions': val(ins), 'material': [], 'questions': []}
            sheet['parts'].append(part)
            q = None
            continue
        m = re.match(r'^q\s*([^:]*):\s?(.*)$', line)
        if m:
            if part is None:
                part = {'label': '', 'instructions': '', 'material': [], 'questions': []}
                sheet['parts'].append(part)
            q = {'number': m[1].strip(), 'text': val(m[2]), 'options': [], 'answer': '', 'explanation': '', 'answerKind': 'exact'}
            part['questions'].append(q)
            continue
        m = re.match(r'^(o|a|w|k):\s?(.*)$', line)
        if m and q is not None:
            k, v = m[1], m[2]
            if k == 'o': q['options'] = [x.strip() for x in v.split('|')]
            elif k == 'a': q['answer'] = val(v)
            elif k == 'w': q['explanation'] = val(v)
            else: q['answerKind'] = v.strip()
            continue
        m = re.match(r'^(notes|passage|pic|box|table)(?:\[(.*?)\])?:\s?(.*)$', line)
        if m:
            # Material after a part's questions opens a new unlabelled part, so it stays where it is printed.
            if part and part['questions']:
                part = {'label': '', 'instructions': '', 'material': [], 'questions': []}
                sheet['parts'].append(part)
                q = None
            (part['material'] if part else sheet['material']).append(block(m[1], m[2], m[3]))
            continue
        m = re.match(r'^(title|unitTitle|walt|instr):\s?(.*)$', line)
        if m:
            k, v = m[1], val(m[2])
            if k == 'walt': sheet['walt'].append(v)
            elif k == 'instr':
                if part: part['instructions'] = (part['instructions'] + '\n' + v).strip()
                else: sheet['instructions'] = v
            else: sheet[k] = v
            continue
        raise SystemExit(f'{f}: cannot read line: {line[:80]}')

os.makedirs(os.path.join(WORK, 'out'), exist_ok=True)
for (book, first), sheets in groups.items():
    with open(os.path.join(WORK, 'out', f'{book}-{first}.json'), 'w', encoding='utf8') as fh:
        json.dump({'sheets': sheets}, fh, ensure_ascii=False, indent=1)
    print(book, first, len(sheets), 'sheets', sum(len(p['questions']) for s in sheets for p in s['parts']), 'questions')
