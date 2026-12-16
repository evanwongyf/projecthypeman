# Personal Archive — Navigation content: reference captures

Status: **collecting references.** Nothing designed or built yet. More batches
coming from Evan before any component is specced.

Idea on the table: a new **archive content component** under Personal mode's
Archive, for navigation / topographic-map material, built in the same spirit as
the existing Lessons and CCE assets (interactive, one step at a time, drawn
rather than screenshotted) rather than as flat pages.

## Batch 1 — iLEARN (ilearn.learnsaf.gov.sg), captured 2026-12-14

20 phone screenshots, `01-…png` to `20-…png` in this folder. They are source
material for the subject matter *and* for the interaction patterns — both are
worth taking from, and both are worth improving on.

### Subject matter covered in this batch

**Types of North** (`01`, `05`, `10`–`13`)
- True north — direction of the North Pole; identifiable by the north star in
  night navigation.
- Grid north — northwards along the grid lines of a map projection; about 10°
  off true north.
- Magnetic north — where the compass needle points; about 14° off true north.
- Framing panel: a navigator needs all three to use a prismatic compass well.

**Prismatic compass — holding and reading** (`03`, `02`, `08`, `09`)
- Compass-to-cheek method, 6 steps: thumb in the ring with index finger round
  the side, lid to 90°, prism parallel to the glass cover, left palm bracing
  the right hand, compass to the face with prism at eye level and thumb against
  the cheek, read through the prism and focus until the azimuth is clear.
- Centre-hold method, 6 steps shown (named "10-step" on the takeaway slide, so
  the source is inconsistent — worth checking against the real drill): thumb in
  the ring, lid to 180°, prism NOT up, loosen the tightening screw and turn the
  glass cover, look down to align the azimuth and tighten, then adjust your own
  position — the lubber line gives the direction.

**Compass calibration with error correction** (`19`)
- Lid open and parallel to the black line on the calibration stone; lubber line
  and hairline aligned to the stone's North marking; set the prism and read.
  Reads 6350 mils → error −50 mils; reads 0050 mils → error +50 mils. Label the
  error on the back of the compass with masking tape.

**Setting map orientation with a prismatic compass** (`04`, `06`)
- Used day and night, to align the map's orientation with the direction faced.
- Pointer to a follow-on "Setting the Map Using a Prismatic Compass" playbook.

**Map scale** (`16`–`18`, `20`)
- Grid scale: the numeric ratio of map distance to ground distance, a.k.a. map
  scale or representative fraction. (The source's worked examples have the two
  ratios swapped against their labels — 1:50,000 and 1:25,000 — so re-derive
  rather than copy.)
- Bar scale: rulers printed on the map, usually three or more, in different
  units.

**Measuring straight-line map distance** (`15`)
- Lay a straight edge so it touches both points, tick each point on the
  protractor edge, move the protractor to the graphic scale and read the ground
  distance.

### Interaction patterns seen (what to take, what to beat)

Worth taking:
- **Matching** definitions to terms, with a correct/incorrect state (`01` vs `05`).
- **Sequencing** — drill steps shuffled and dragged into order (`02`, `03`, `15`, `19`).
  The right form for anything procedural.
- **Comic-panel explainers** with a recurring character, a cold-open problem
  ("does he mean magnetic north?") and a takeaway card (`12`, `07`, `06`).
  Close to how the CCE episodes already work here.
- **Self-rated confidence** after each card: I knew / Got it now / Think I got
  it / I don't get it (`04`, `12`). Cheap signal, no scoring.
- Read-aloud on every screen; "Learn more here" link out to a video or PDF.

Worth beating:
- Dead space — a phone screen showing a third of a slide and two thirds white.
- Failure state is a flat red "Not there yet…" that lists everything with a
  cross, including the answer tiles, and teaches nothing (`05`).
- Scale and distance are taught as static PDF pages with a "fit by width"
  toggle (`16`–`18`, `20`); these are exactly the two that want a real
  interactive tool — drag a line on a map, read the scale off.
- Typos and the inconsistencies noted above; the content isn't proofread.

## Batch 2 — iLEARN, captured 2026-12-14 (earlier in the same sitting)

16 screenshots, `21-…png` to `36-…png`. Same source, same series ("Military
Topography Map"); this batch is grid references, distance measurement, map
preparation, and the colour-code / overlay system.

### Subject matter

**Map grid reference** (`34`)
- Grid lines drawn vertically and horizontally, numerically labelled.
- Eastings — readings running towards the East, on the horizontal axis.
- Northings — readings running towards the North, on the vertical axis.
- Each grid square is 1000 m × 1000 m (one kilometre square).
- Read eastings first, then northings — "E comes before N". Worked example:
  point X is 6733.

**Measuring map distance** (`36`, `23`, `22`, `35`, `33`)
- Straight line, 3 steps: lay the straight edge so it touches both points, tick
  the edge at each point (that is the map distance), move it to the graphic
  scale and read the ground distance.
- Curved line, 5 steps: tick near one end of the string and set it at the start
  point; align the string along a straight portion and tick both map and string
  at the end of it; pivot the string to the next roughly straight portion and
  tick again; repeat to the end; lay the string on the graphic scale and read
  the ground distance.
- Both are taught as a flat page, then drilled as a sequencing question.
- The source wobbles between "string" and "protractor" inside the same steps —
  pick one instrument and stay with it.

**Preparing a topographic map** (`32`, `31`, `30`)
- Cold open: a torn map in the field — "why didn't you fold and secure your map?"
- Four steps for a single area of operations, in order: folding to the area of
  operations, waterproofing, placing overlays, securing. Shown as four buttons
  to click, then drilled as a ranking question.

**Colour code in navigation** (`29`, `25`)
- Blue — route of advancement.
- Green — out of bound area.
- Black — checkpoints, control points, anchor points and boundaries.
- Legend marks: dotted line = route of advancement, outlined blob = out of
  bound area, solid line = boundaries.
- Drilled as a three-blank fill-in ("Route of Advancement is indicated by the
  colour code ___").

**Overlays** (`28`, `27`, `21`, `24`, `26`)
A stack over one base map, each sheet carrying one layer of the plan:
- Base map — at least 2 anchor points, each with an easting and a northing.
- 1st overlay — anchor points, control points, out of bound area.
- 2nd overlay — anchor points, route of advancement, checkpoints (CP 1–3).
- 3rd overlay — anchor points only; used for plotting during the exercise.
- 4th overlay — cover sheet, deliberately empty, protecting the stack.
- Every overlay repeats the anchor points: that is what lets a sheet be lifted
  off and put back in register. Worth making explicit — the source shows it on
  every slide but never says why.

### Patterns, added to the batch 1 list

Worth taking:
- **Identify-the-details on a real map image** (`21`, `24`) — labelled callouts
  over a topo extract. The closest thing in the source to a real map exercise.
- **Fill-in-the-blank** for the colour code (`25`), with a **WHY?** link beside
  each answer. That link is the one good idea in their failure state.

Worth beating:
- The same failure state as batch 1, worse here: three blanks left empty show
  as "You Wrote —" against the right answer (`25`). The WHY? is there but the
  screen still reads as a scolding.
- The whole overlay system — the most interesting thing in the series — is
  delivered as scrolled PDF pages inside a "fit by width" viewer. It wants to
  be a stack you can toggle sheet by sheet: base map, then each overlay on and
  off, anchor points staying put underneath. That is the component.

## Batch 3 — iLEARN, captured 2026-12-14 (earliest in the sitting)

20 screenshots, `37-…png` to `56-…png`. Two things here: the **marginal
information** of a topographic map, item by item, and more of the map-scale /
grid-reference playbook that batch 2 covered.

### Marginal information on a topographic map (`44`–`56`)

One slide, a map sheet with lettered hotspots round its margin, each opening a
card. The letters seen in these captures run d to p (a–c were not captured):

- **d. Grid note** — the metric grid system the sheet is plotted on; here
  R.S.O. (Rectified Skew Orthomorphic).
- **e. Series and edition number** — the series says which group of similar
  maps the sheet belongs to; editions are numbered consecutively, so edition 2
  is newer than edition 1 of the same map. Example: series SMU 075, sheet 1,
  edition 9.
- **f. Logo** — the map originator's mark (SAF Mapping Unit, "pride and
  precision").
- **g. Abbreviations** — the short forms used on the sheet: BT. Bukit (hill),
  Kg. kampong, S. sungai (river/stream), Tg. tanjong (cape/headland), TK. telok
  (bay), P. pulau (island), Pdg. padang, and the rest.
- **h. Contour interval note** — the vertical distance between adjacent
  contours, and the supplementary interval where one is used. Example: 20 m,
  supplementary at 5 and 10 m, vertical datum MSL at Keppel Harbour.
- **i. Projection note** — datum, projection, spheroid, origin, false
  co-ordinates. Military maps use a conformal projection: small areas keep
  their true shape, measured angles are close to true, and the scale factor is
  the same in every direction from a point. Example: SVY 21, Transverse
  Mercator, WGS84, origin 1°22'N 103°50'E.
- **j. Legend** — the symbols on the sheet, grouped as cultural features,
  relief and control, water features, vegetation.
- **k. Disclaimer** — what the sheet was compiled from, with the source series,
  editions and dates, and where to report errors.
- **l. Publisher information** — who published it and the copyright line.
- **m. Bar scale** — usually centre of the lower margin; three or more rulers,
  each in a different unit, so the unit has to be chosen with care.
- **n. Declination diagram** — the angular relationship between grid north,
  true north and magnetic north, with the grid magnetic angle and the rule:
  **magnetic bearing to grid, ADD the grid magnetic angle; grid bearing to
  magnetic, SUBTRACT it.**
- **o. Adjoining sheets diagram** — every other sheet published in the same
  series, identified by sheet number.
- **p. Additional note** — what the border ticks mean: blue ticks are the SVY21
  (WGS 84 Transverse Mercator) grid, red ticks are geographic lat/long in WGS84
  datum.

This is the single most useful screen in the whole series and the one that most
obviously wants rebuilding: a real sheet with hotspots is exactly the form, and
it is already most of the way there. The improvement is to make it a map that
can be zoomed and panned rather than a fixed image, and to let the margin items
be searched by name.

Note `n` closes the loop with batch 1: the declination diagram is where the
three norths stop being trivia and become arithmetic you do before you walk.

### Map scale and grid reference, continued (`38`–`43`, `37`)

- Cold open: "no mobile signal? no sweat, there's always topographic map."
- Two features assist with distance: grid scale and bar scale.
- Grid scale — the numeric scale, a ratio of map distance to the corresponding
  distance on the Earth's surface, a.k.a. representative fraction. Worked
  example here reads correctly: 2 cm on a 1:25,000 map = 2 cm × 25,000 =
  50,000 cm = 0.5 km. (So batch 2's swapped examples are the odd ones out —
  this slide is the one to trust.)
- Bar scale — rulers printed on the map, usually more than three, in different
  units of measurement.
- Map grid reference as a click-each-button slide over the same 66–68 / 32–35
  extract from batch 2.
- Takeaway card gathers grid scale, bar scale, measuring distance (three steps
  straight-line, five curved) and map grid reference.
- Closing panel: "now that I'm a topographic map pro, who needs a phone?",
  pointing on to the *Preparation of Map* playbook.

### Series shape, now visible

Across the three batches the source is one series — **Military Topography
Map** — of playbooks that each run: comic cold open → taught slides → drill
questions → takeaway card → pointer to the next playbook. The ones seen so far:

1. Distance measurement (scale, measuring, grid reference)
2. Preparation of map (folding, waterproofing, overlays, securing)
3. Navigation colour code and overlays
4. Types of north and the prismatic compass
5. Setting the map using a prismatic compass (referenced, not captured)

Marginal information sits under the topographic-map fundamentals rather than in
any one of those. Worth keeping that spine in mind: whatever gets built can
follow the same order without inheriting the delivery.

## Open questions for when the specs start

- Does this live under Personal → Archive as its own module, or does it want to
  be a strand inside Lessons alongside TB/TLG and Non-academic?
- Interactive map/compass instruments: drawn in the retro/cartoon asset style
  like the existing toolkits, or a real rendered topo tile?
- Is this reference-and-revision (lookup) or a taught path (decks with a
  sequence)? The two want different navigation.
