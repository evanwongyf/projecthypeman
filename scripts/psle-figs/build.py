"""Batch: crops -> scene specs.
  python build.py vec [ids]     vector spec -> scenes/, hybrid spec -> hyb/, text-free mask -> masks/
  python build.py score DIR      compare rast/DIR renders with the crops -> score-DIR.json
"""
import sys, json, os, glob
from multiprocessing import Pool
import numpy as np, cv2

def ids_all():
    m = json.load(open('crops.json'))
    return [f"{k}-{i+1}" for k, v in m.items() for i in range(len(v))]

def piece(id):
    m = json.load(open('crops.json'))
    k, i = id.rsplit('-', 1); p = m[k][int(i) - 1]
    import vec
    try:
        v = vec.V(p['png'], p['w'])
        spec = v.run()
        json.dump(spec, open(f'scenes/{id}.json', 'w', encoding='utf8'), ensure_ascii=False)
        json.dump(v.hybrid(f'psle-{id}', f'masks/{id}.png'), open(f'hyb/{id}.json', 'w', encoding='utf8'), ensure_ascii=False)
        return id, 'ok'
    except Exception as e:
        import traceback
        return id, 'FAIL ' + traceback.format_exc().strip().splitlines()[-1]

def clean(m):
    n, lab, st, _ = cv2.connectedComponentsWithStats(m.astype(np.uint8), 8)
    m = m.copy(); m[np.isin(lab, [i for i in range(1, n) if st[i][4] < 6])] = False
    return m

def f1(A, B, ker):
    Ad = cv2.dilate(A.astype(np.uint8), ker).astype(bool); Bd = cv2.dilate(B.astype(np.uint8), ker).astype(bool)
    prec = (B & Ad).sum() / max(1, B.sum()); rec = (A & Bd).sum() / max(1, A.sum())
    return prec, rec, 2 * prec * rec / max(1e-9, prec + rec)

def score(id, d, tol=0.3):
    m = json.load(open('crops.json'))
    k, i = id.rsplit('-', 1); p = m[k][int(i) - 1]
    a = cv2.imread(f'crops/{id}.png', 0); b = cv2.imread(f'rast/{d}/{id}.png', 0)
    if b is None: return None
    px = a.shape[1] / p['w']
    t = max(1, int(round(tol * px)))
    ker = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * t + 1, 2 * t + 1))
    ab = cv2.GaussianBlur(a, (0, 0), 1.2); bb = cv2.GaussianBlur(b, (0, 0), 1.2)
    dark = f1(clean((a < 110) & (ab < 125)), clean(bb < 125), ker)
    anyk = f1(clean(ab < 215), clean(bb < 215), ker)
    return [round(float(x), 3) for x in (dark[2], anyk[0], anyk[1], anyk[2])]

if __name__ == '__main__':
    cmd = sys.argv[1]
    if cmd == 'vec':
        for d in ('scenes', 'hyb', 'masks'): os.makedirs(d, exist_ok=True)
        ids = sys.argv[2:] or ids_all()
        with Pool(int(os.environ.get('JOBS', '6'))) as pool:
            for id, r in pool.imap_unordered(piece, ids):
                if r != 'ok': print(id, r, flush=True)
        print('done', len(ids))
    elif cmd == 'choose':
        vec_s = json.load(open('score-scenes.json')); hyb_s = json.load(open('score-hyb.json'))
        out, why = {}, {}
        for id in ids_all():
            v = (vec_s.get(id) or [0])[-1]; h = (hyb_s.get(id) or [0])[-1]
            spec = json.load(open(f'scenes/{id}.json', encoding='utf8'))
            table = any(it['type'] == 'table' for it in spec['items'])
            if os.path.exists(f'hand/{id}.json'): out[id] = 'hand'
            elif (table and v >= 0.93) or (v >= 0.975 and h - v < 0.015) or v >= h: out[id] = 'vec'
            else: out[id] = 'hyb'
        # decisions from reviewing the sheets by eye win over the scores
        if os.path.exists('overrides.json'):
            for id, how in json.load(open('overrides.json')).items():
                if id in out: out[id] = how
        json.dump(out, open('choice.json', 'w'), indent=0)
        from collections import Counter
        print(Counter(out.values()))
    elif cmd == 'score':
        d = sys.argv[2]
        out = {}
        for f in sorted(glob.glob(f'rast/{d}/*.png')):
            id = os.path.basename(f)[:-4]
            out[id] = score(id, d)
        json.dump(out, open(f'score-{d}.json', 'w'), indent=0)
        f1 = [v[-1] for v in out.values() if v]
        print(d, len(f1), 'mean F1', round(float(np.mean(f1)), 3), '<0.9:', sum(x < 0.9 for x in f1), '<0.8:', sum(x < 0.8 for x in f1))
