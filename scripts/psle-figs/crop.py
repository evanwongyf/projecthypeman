import json, re
from PIL import Image
import numpy as np
A = json.load(open('assign.json'))
meta = {}
for L in open('sel.txt'):
    L = L.strip()
    if not L or L[0] == '#': continue
    pg, rest = L.split(':', 1); pg = pg.strip()
    y, p, _ = pg.split('-')
    im = Image.open(f'hi/{pg}.png').convert('L'); W, H = im.size; s = W / 2480
    boxes = A[pg + '.png']['boxes']
    for part in rest.split(';'):
        part = part.strip()
        if not part: continue
        n, ids = part.split('=', 1); qid = f'{y}-{p}-{n.strip()}'
        out = []
        for k, piece in enumerate(re.split(r'\|(?![^\[]*\])', ids)):
            piece = piece.strip(); exact = piece.endswith('!'); piece = piece.rstrip('!')
            if piece.startswith('['):
                x0, y0, x1, y1 = [int(v * s) for v in json.loads(piece)]; pad = int(8 * s)
            else:
                bs = [boxes[int(i)] for i in piece.split('+')]
                x0 = min(b[0] for b in bs); y0 = min(b[1] for b in bs); x1 = max(b[2] for b in bs); y1 = max(b[3] for b in bs)
                pad = int(25 * s)
            x0 = max(0, x0 - pad); y0 = max(0, y0 - pad); x1 = min(W, x1 + pad); y1 = min(H, y1 + pad)
            if exact: pad = 0
            G = np.array(im); lim = 0 if exact else int(90 * s); st = max(2, int(4 * s))
            def inked(a): return (a < 140).sum() >= 3
            ytop = y0 - int(20 * s)
            for _ in range(lim // st):
                ch = False
                if y1 < H and inked(G[y1 - st:y1, x0:x1]): y1 = min(H, y1 + st); ch = True
                if y0 > max(0, ytop) and inked(G[y0:y0 + st, x0:x1]): y0 = max(0, y0 - st); ch = True
                if x1 < W and inked(G[y0:y1, x1 - st:x1]): x1 = min(W, x1 + st); ch = True
                if x0 > 0 and inked(G[y0:y1, x0:x0 + st]): x0 = max(0, x0 - st); ch = True
                if not ch: break
            # drop a wide text line stuck to the top edge
            sub = G[y0:y1, x0:x1] < 140
            rows = sub.sum(1) > 0
            st0 = int(np.argmax(rows)) if rows.any() else 99999
            if st0 < 40 * s and not exact:
                r = st0
                while r < len(rows) and rows[r]: r += 1
                g = r
                while g < len(rows) and not rows[g]: g += 1
                band = sub[:r]
                cols = np.where(band.any(0))[0]
                if r < 60 * s and g - r >= 8 * s and len(cols) and (cols[-1] - cols[0]) > 0.25 * (x1 - x0):
                    y0 = y0 + g - int(10 * s)
            c = np.array(im.crop((x0, y0, x1, y1))).astype(np.float32)
            # normalise: page background -> white
            bg = np.percentile(c, 90)
            c = np.clip((c / max(bg, 1)) * 255, 0, 255)
            c[c > 225] = 255
            ink = (c < 215).sum(); mid = ((c > 70) & (c < 200)).sum()
            grey = bool(mid > 0.02 * c.size and mid > 0.45 * ink)
            fn = f'crops/{qid}-{k+1}.png'
            Image.fromarray(c.astype(np.uint8)).save(fn)
            out.append({'png': fn, 'w': round((x1 - x0) * 210 / W, 1), 'h': round((y1 - y0) * 210 / W, 1), 'grey': grey, 'px': [x0, y0, x1, y1], 'page': pg})
        meta[qid] = out
json.dump(meta, open('crops.json', 'w'), indent=0)
print(len(meta), sum(len(v) for v in meta.values()), 'grey', sum(p['grey'] for v in meta.values() for p in v))
