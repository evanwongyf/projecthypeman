"""Read one printed glyph by matching it against Arial / Arial Italic renders."""
import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont

CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz0123456789?"
FONTS = {"": "C:/Windows/Fonts/arial.ttf", "i": "C:/Windows/Fonts/ariali.ttf", "b": "C:/Windows/Fonts/arialbd.ttf"}
N = 40
_bank = None

def norm(mask):
    ys, xs = np.nonzero(mask)
    if len(ys) == 0: return None, 0
    m = mask[ys.min():ys.max() + 1, xs.min():xs.max() + 1].astype(np.uint8) * 255
    h, w = m.shape
    s = N / max(h, w)
    m = cv2.resize(m, (max(1, round(w * s)), max(1, round(h * s))), interpolation=cv2.INTER_AREA)
    out = np.zeros((N, N), np.float32)
    y0 = (N - m.shape[0]) // 2; x0 = (N - m.shape[1]) // 2
    out[y0:y0 + m.shape[0], x0:x0 + m.shape[1]] = m / 255.0
    return out, w / h

def bank():
    global _bank
    if _bank is None:
        _bank = []
        for style, path in FONTS.items():
            font = ImageFont.truetype(path, 120)
            for c in CHARS:
                im = Image.new("L", (200, 200), 0)
                ImageDraw.Draw(im).text((30, 20), c, font=font, fill=255)
                a = np.array(im) > 127
                g, asp = norm(a)
                if g is None: continue
                ys = np.nonzero(a)[0]
                _bank.append((c, style, cv2.GaussianBlur(g, (0, 0), 1.2), asp, (ys.max() - ys.min() + 1) / 120))
    return _bank

def read(mask, cap_px=None):
    """mask: bool image of one glyph. Returns (char, style, score)."""
    g, asp = norm(mask)
    if g is None: return None
    g = cv2.GaussianBlur(g, (0, 0), 1.2)
    best = None
    for c, style, t, tasp, th in bank():
        if abs(np.log(asp / tasp)) > 0.35: continue
        num = float((g * t).sum()); den = float(np.sqrt((g * g).sum() * (t * t).sum())) or 1
        s = num / den
        if best is None or s > best[2]: best = (c, style, s)
    return best
