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

## Figures as code

Each piece also has an editable twin: a `scene` figure (see `src/lib/figure-scene.ts`) the generator copies and
changes to draw a figure for new numbers. They are in `src/data/psle-scenes.json` by UID (a question with several
pieces gets a `group`), with any traced pictures in `public/fig-assets/`. The page keeps showing the scan cut; the
archive's "Figure code" button shows the code beside it and redraws it as you edit. Made from the same work folder:

1. `python build.py vec` runs `vec.py` on every piece (in parallel) and writes two candidates:
   - `scenes/<id>.json`, fully vectorised. Words are read with RapidOCR, single letters and labels by matching against
     Arial glyphs (`glyph.py`), with spaces put back from the printed gaps and labels on grey read against their local
     background. Then tables (ruled grids, merged cells), shading (halftone or stipple, filled with its measured grey,
     holes kept, labels and lines left on top), dots, arrowheads, junctions, and strokes as lines, dashed lines, arcs,
     circles and curves.
   - `hyb/<id>.json`, the fallback for pictures: everything but the text traced into one asset (`trace/asset.mts`,
     two layers where it is shaded), with the labels as editable text on top.
2. `trace/rast.mts` renders both with the real `scene()` renderer, and `python build.py score <dir>` compares each with
   its scan (F1 of ink within 0.3 mm, grey-aware).
3. `python hand.py` writes the scenes coded by hand: cube stacks as parametric `cubes` with the drawing's own
   projection, so a solid is changed by editing its list of cubes.
4. `python build.py choose` keeps, per piece: the hand scene if there is one, else the vector scene when it scores
   at least 0.97 (0.93 for a table) or beats the fallback, else the fallback. `trace/scmp.mts` makes review sheets.
5. `python scripts/psle-figs/scenes.py <work folder>` writes `src/data/psle-scenes.json` and copies the assets used.

Tool setup (dev only, not app dependencies): `pip install opencv-python numpy scikit-image rapidocr-onnxruntime`,
and `npm i --no-save potrace sharp` for `trace/asset.mts` (picture fallbacks) and `trace/rast.mts` / `trace/scmp.mts`
(render and score). `build.py vec|score|choose` drives them; `scenes.py <work dir>` writes the app data.
