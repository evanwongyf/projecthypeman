"""Prepare a year of STELLAR learning sheets for reading.

  python scripts/stellar/prep.py <year> <pdfDir> <workDir>

<pdfDir> holds the books exported from Word to PDF (P1_Book_A_Learning_Sheets.pdf …).
For every page it writes
  public/stellar/<year>/<book>/p<n>.webp   the page as printed, shown beside the parsed sheet
  <workDir>/pages/<book>-<n>.png          a sharper copy for the reader
and <workDir>/manifest.json: per book its level, stream, contents text and the
pages grouped into sheets (a sheet starts at a page with a Name: line, an LS
code, a 'Term n: Unit' heading or a tuning-in song; the reader may split a group further).
"""
import fitz, glob, io, json, os, re, sys
from PIL import Image

YEAR, PDFS, WORK = int(sys.argv[1]), sys.argv[2], sys.argv[3]
OUT = f'public/stellar/{YEAR}'
os.makedirs(os.path.join(WORK, 'pages'), exist_ok=True)


def book_id(name):
    m = re.match(r'P(\d)_(?:(Std|Fdn)_)?(?:Book_([A-D])_)?Learning_Sheets', name)
    lvl, stream, letter = m[1], m[2], m[3]
    bid = f'P{lvl}{(stream or "")[:1]}{letter or ""}'  # P1A, P5SA, P6F
    return bid, f'P{lvl}', stream, letter


NEW = re.compile(r'Name\s*:?\s*_{3}|\bLS\s?\d+\.\d+|Term\s*\d\s*:\s*Unit\s*\d|Song for Tuning|Content(s)? Page', re.I)

manifest = {}
for f in sorted(glob.glob(os.path.join(PDFS, '*.pdf'))):
    bid, level, stream, letter = book_id(os.path.basename(f)[:-4])
    d = fitz.open(f)
    os.makedirs(os.path.join(OUT, bid), exist_ok=True)
    groups, contents, texts = [], [], {}
    for i, page in enumerate(d):
        n = i + 1
        text = page.get_text()
        texts[n] = re.sub(r'[ \t]+\n', '\n', re.sub(r'\n{3,}', '\n\n', text)).strip()
        blank = not text.strip() and not page.get_images()
        # Page images: a small webp to show, a sharper png to read.
        pub = os.path.join(OUT, bid, f'p{n}.webp')
        if not os.path.exists(pub):
            pix = page.get_pixmap(dpi=100)
            Image.frombytes('RGB', (pix.width, pix.height), pix.samples).save(pub, 'WEBP', quality=60, method=6)
        png = os.path.join(WORK, 'pages', f'{bid}-{n}.png')
        if not os.path.exists(png):
            page.get_pixmap(dpi=120).save(png)
        if blank:
            continue
        head = text[:700]
        if re.search(r'Content(s)?\s+Page', head, re.I):
            contents.append(texts[n])
            continue
        if not groups or NEW.search(head):
            groups.append([n])
        else:
            groups[-1].append(n)
    manifest[bid] = {'level': level, 'stream': stream, 'book': letter, 'pages': len(d), 'contents': '\n\n'.join(contents), 'groups': groups, 'texts': texts}
    print(bid, len(d), 'pages', len(groups), 'groups')

with open(os.path.join(WORK, 'manifest.json'), 'w', encoding='utf8') as fh:
    json.dump(manifest, fh, ensure_ascii=False)
