import pymupdf,os,re,json
S=r'C:\Users\evanw\.claude\uploads\b50f43b5-b244-480a-b62c-665abf3fe379'
OUT='hi'; seen=set()
for name in sorted(os.listdir(S)):
    if not name.lower().endswith('.pdf'): continue
    base=name.split('-',1)[1]; y=re.search(r'(20\d\d)',base).group(1)
    if 'Answer' in base: paper='ANS'
    elif re.search(r'Booklet A|1\(A\)',base): paper='1A'
    elif re.search(r'Booklet B|1\(B\)',base): paper='1B'
    else: paper='2'
    if (y,paper) in seen: continue
    seen.add((y,paper))
    d=pymupdf.open(os.path.join(S,name))
    for i,p in enumerate(d):
        imgs=p.get_images()
        fn=f"{OUT}/{y}-{paper}-p{i+1:02d}.png"
        if len(imgs)==1:
            pix=pymupdf.Pixmap(d,imgs[0][0])
            if pix.n>1: pix=pymupdf.Pixmap(pymupdf.csGRAY,pix)
            # make sure orientation matches page: compare aspect
            pix.save(fn)
        else:
            z=300/72; p.get_pixmap(matrix=pymupdf.Matrix(z,z),colorspace=pymupdf.csGRAY).save(fn)
print(len(os.listdir(OUT)))
