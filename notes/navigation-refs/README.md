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

### Open questions for when the specs start

- Does this live under Personal → Archive as its own module, or does it want to
  be a strand inside Lessons alongside TB/TLG and Non-academic?
- Interactive map/compass instruments: drawn in the retro/cartoon asset style
  like the existing toolkits, or a real rendered topo tile?
- Is this reference-and-revision (lookup) or a taught path (decks with a
  sequence)? The two want different navigation.
