# PSLE archive figures

How `public/psle/fig/*` and `src/data/psle-figs.json` were made. Run everything from a work folder that holds these files.

1. `hi.py` pulls each scan page out of the PDFs at its own resolution into `hi/`.
2. `sel.txt` holds the hand-checked box for every figure, page by page: `q=ids`, where ids are box numbers from
   `assign.json`, `a+b` merges boxes, `a|b` makes separate pieces (picture options come last), `[x0,y0,x1,y1]` is a box
   in 2480-wide page units, and a trailing `!` keeps that box exactly (no padding, growing or trimming).
3. `run.sh` cuts the boxes (`crop.py`: pads, grows over labels touching the edge, drops a stray text line on top),
   traces line art to SVG with potrace (`all.mjs`), and keeps the cleaned scan as PNG where shading or faint marks
   would not trace exactly (`miss.cjs`, `dk.cjs`, `forcepng.txt`). `rev.cjs` makes side-by-side review sheets.
4. The export puts each piece at `public/psle/fig/<uid>-<n>.svg|png` and lists them, with their print size in mm,
   in `src/data/psle-figs.json`; `scripts/psle-build.ts` attaches them to the archive.
