set -e
python crop.py && node trace/all.mjs && python - <<'P'
import json,os
from PIL import Image
m=json.load(open('crops.json'))
for k,v in m.items():
  for i,p in enumerate(v):
    Image.open(p['png']).quantize(colors=8,dither=Image.Dither.NONE).save(f'pngq/{k}-{i+1}.png',optimize=True)
    b=os.path.getsize(f'svgs/{k}-{i+1}.svg'); p['use']='png' if p['grey'] or b>120000 else 'svg'
json.dump(m,open('crops.json','w'),indent=0)
P
node trace/miss.cjs > /dev/null
python -c "
import json
m=json.load(open('crops.json'));x=json.load(open('miss.json'))
for k,v in m.items():
  for i,p in enumerate(v):
    if x.get(f'{k}-{i+1}',0)>0.05: p['use']='png'
json.dump(m,open('crops.json','w'),indent=0)"
node trace/dk.cjs > /dev/null
python -c "
import json
m=json.load(open('crops.json'));x=json.load(open('dk.json'))
for k,v in m.items():
  for i,p in enumerate(v):
    d=x.get(f'{k}-{i+1}')
    if d and d[0]>3000 and d[1]>=28: p['use']='png'
    if f'{k}-{i+1}' in open('forcepng.txt').read().split(): p['use']='png'
json.dump(m,open('crops.json','w'),indent=0)"
rm -f rev/*.png; node trace/rev.cjs
