"""Assemble the PSLE figures as code: src/data/psle-scenes.json and public/fig-assets/.

    python scripts/psle-figs/scenes.py <work dir>

The work dir is where build.py ran (see README):
  choice.json             {piece id: "vec" | "hyb" | "hand"}, one per piece cut from the scans
  scenes/<id>.json        the vectorised scene
  hyb/<id>.json           the picture fallback: a traced asset with the labels as text on top
  hand/<id>.json          a scene written by hand (cube stacks and the like)
  assets/psle-<id>.svg    traced pictures, copied for every asset a chosen scene uses
  fixes.json              optional {piece id: {"misread": "correct"}}: OCR slips corrected by hand after review
                          ("=x" as the key matches a whole text exactly)

A question with one piece gets that scene; with several, a "group" of them in the order they were cut.
"""
import json, os, shutil, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
work = sys.argv[1]
qfigs = json.load(open(os.path.join(ROOT, 'scripts/psle-figs/qfigs.json'), encoding='utf8'))
FIGS = json.load(open(os.path.join(ROOT, 'src/data/psle-figs.json'), encoding='utf8'))  # the live scan pieces
choice = json.load(open(os.path.join(work, 'choice.json'), encoding='utf8'))
DIRS = {'vec': 'scenes', 'hyb': 'hyb', 'hand': 'hand'}
fixes_path = os.path.join(work, 'fixes.json')
FIXES = json.load(open(fixes_path, encoding='utf8')) if os.path.exists(fixes_path) else {}


def fix_text(spec, fx):
    """Apply hand corrections to every text item and table cell."""
    if isinstance(spec, dict):
        for key in ('text',):
            if isinstance(spec.get(key), str) and spec.get('type') in ('text', None):
                for bad, good in fx.items():
                    if bad.startswith('='):                   # "=x": the whole text is exactly x
                        if spec[key] == bad[1:]: spec[key] = good
                    else:
                        spec[key] = spec[key].replace(bad, good)
        for v in spec.values():
            fix_text(v, fx)
    elif isinstance(spec, list):
        for v in spec:
            fix_text(v, fx)


def assets_in(spec):
    if isinstance(spec, dict):
        if spec.get('type') == 'asset' and isinstance(spec.get('name'), str):
            yield spec['name']
        for v in spec.values():
            yield from assets_in(v)
    elif isinstance(spec, list):
        for v in spec:
            yield from assets_in(v)


out, used, missing, counts = {}, set(), [], {}
for q in qfigs:
    specs = []
    for n in range(1, len(FIGS.get(q['uid'], [])) + 1):
        pid = f"{q['id']}-{n}"
        how = choice.get(pid)
        path = os.path.join(work, DIRS.get(how, ''), f'{pid}.json') if how else ''
        if not how or not os.path.exists(path):
            missing.append(pid)
            continue
        counts[how] = counts.get(how, 0) + 1
        spec = json.load(open(path, encoding='utf8'))
        if pid in FIXES:
            fix_text(spec, FIXES[pid])
        used.update(assets_in(spec))
        specs.append(spec)
    if not specs:
        continue
    out[q['uid']] = specs[0] if len(specs) == 1 else {'kind': 'group', 'direction': 'row', 'items': [{'figure': s} for s in specs]}

dest = os.path.join(ROOT, 'public/fig-assets')
os.makedirs(dest, exist_ok=True)
for name in sorted(used):
    shutil.copyfile(os.path.join(work, 'assets', f'{name}.svg'), os.path.join(dest, f'{name}.svg'))
for f in os.listdir(dest):
    if f.startswith('psle-') and f[:-4] not in used:
        os.remove(os.path.join(dest, f))

with open(os.path.join(ROOT, 'src/data/psle-scenes.json'), 'w', encoding='utf8') as fh:
    json.dump(out, fh, ensure_ascii=False, separators=(',', ':'))
print(f'{len(out)} questions, pieces {counts}, {len(used)} assets', f'missing {missing}' if missing else '')
