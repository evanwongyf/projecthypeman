# Project Hypeman

A teaching terminal: classes, student records and homework collection in one
dark panel.

## Stack

- [Vite](https://vitejs.dev) + React + [react-router-dom](https://reactrouter.com)
- [Tailwind CSS v4](https://tailwindcss.com)
- [Netlify Functions](https://docs.netlify.com/functions/overview/) for the API (bcrypt-hashed passwords, JWT session cookie)
- [Cloudflare R2](https://developers.cloudflare.com/r2/) as the data store

## Getting started

```bash
npm install
cp .env.example .env   # fill it in — see "Data" below
npm run dev            # runs `netlify dev` — Vite and the functions together
npm run seed           # creates the teacher login from ADMIN_* in .env
```

Other scripts:

```bash
npm run dev:vite   # frontend only, no functions (no /api/* will work)
npm run build      # typecheck + production build
npm run lint       # oxlint
```

## Data

Everything lives in the same `projects1` R2 bucket as the other apps on this
account, using **the same R2 access key** — `R2_ENDPOINT_URL`,
`R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY` and `R2_BUCKET_NAME` are copied
verbatim from studytubby / onesecstudio. Isolation is by folder prefix:

```
projects1/
  projecthypeman/
    auth/users.json          # this app's own login list
    data/<username>.json     # classes, students, homework
    photos/<username>/<id>   # student profile photos
  studytubby/…
  onesecstudio/…
```

Set `R2_PROJECT_FOLDER=projecthypeman` and nothing here can see another app's
data. The login list is this app's own, so seed it once with `npm run seed`.

`R2_FORCE_PATH_STYLE` is only for pointing the app at a local S3 stand-in
(MinIO, moto) during development; leave it unset against real R2.

## Model

- **Class** — name, school, subject. Holds a roster and its homework.
- **Student** — **full name is the only mandatory field**. Optionally a
  preferred name, birthday, photo, CCAs, interests, characteristics, parent and
  guardian contacts, and relationships. A student either belongs to a class or
  sits in the unassigned pool, which is a first-class place to be, not an error
  state. Deleting a class releases its students into that pool rather than
  deleting them.
- **Relationship** — friend, close friend, conflict, romance, sibling or other,
  with the other person named. **It is stored once**, on whichever profile it
  was added from, and the other side is derived at read time, so it shows on
  both profiles and can never end up half-deleted. A relationship starts with
  one note and collects more; the first note cannot be deleted, since a
  relationship with no notes says nothing.
- **Note / incident** — each one is its own entry, stamped with the date and
  time it was logged. Kept as two separate logs on the profile.
- **Homework** — title, description, due date, set on a class. Everyone on the
  roster starts **assigned**.

## When something is missing

Every API route checks its configuration before doing anything. A missing
environment variable returns **503 with the names of what is unset**, and the
login screen shows it, instead of the uncaught throw deep inside the S3 client
that Netlify would otherwise surface as a bare 502 with nothing to go on. Only
names are reported, never values.

`SESSION_SECRET` is in that required set on purpose: a deployed site that fell
back to a built-in signing key would let anyone mint a valid session cookie.

## Sign-in

**Claiming a new install.** `/signup` creates the first account and signs you
in. It is **bootstrap-only**: the route reports itself open while the user list
is empty and returns 403 the moment an account exists, re-checking immediately
before writing so two requests racing an empty install cannot both succeed.
The login screen offers it only while it would actually work. This is the whole
security model — the route exists to claim an empty terminal and nothing more,
which is why there is no way to reopen it. Later accounts are added with
`npm run seed`.

Sign-in is by **email**; the username stays the key for the account's data in
R2, so changing one never moves the other. A wrong email and a wrong password
return the same message, so the form does not confirm which accounts exist.

```bash
ADMIN_USERNAME=…   ADMIN_EMAIL=…   ADMIN_NAME=…   ADMIN_PASSWORD=…
npm run seed
```

## Seating

Classes → a class → **Seating**. A grid of seats (7 × 7 by default, 1–12 each
way); tap a seat and a panel emerges with the class — not seated yet first,
then those sitting elsewhere, searchable. A class can hold any number of named
plans (Term 2, Exam layout, Group work), each with its own independent
arrangement.

**The server owns one invariant: a student occupies exactly one seat.** The
browser only ever says "put this student here"; lifting them out of their old
seat, or swapping them with whoever was already there, is resolved in a single
write. A dropped response can never leave someone sitting in two places.
Shrinking a grid unseats anyone left outside it rather than stranding them in a
seat that no longer renders.

Seating is also where recorded **conflicts** finally pay off. The picker warns
before you place someone next to a student they are in conflict with, the seats
are outlined in red afterwards, and the pairs are listed under the grid. It
reads relationships from both directions, so it does not matter which profile
the conflict was recorded on.

## Points

A ClassDojo-style board per class: Classes → a class → **Points**. Tap a
student (or **Whole class**) to open the effect picker, choose an effect, and
an intermediate modal states what is about to happen — the effect, the
magnitude, and each student's total before and after — with **Cancel** or
**Activate**. Nothing is written until Activate.

Effects are split by a **Reward / Penalty** toggle and can be sorted by name,
points or recently added. They come in two tones, on purpose:

- **Positive** names are meant to be earned and said out loud — Big Brain,
  Clutch, Trailblazer, Ice Cold, Momentum.
- **Needs work** names are plain and factual, about the behaviour and not the
  child — Off task, Phone out, Homework not done, Unkind remark.

Eighteen are seeded on first use and all of them are editable in
Settings → Effects.

Three things the implementation guarantees:

- **The sign lives in one place.** The catalogue stores a magnitude; the sign
  comes from the effect's kind when the award is written. Nothing else has to
  remember that a deduction is negative.
- **A total is never stored.** It is the sum of its ledger entries, so it
  cannot drift out of step with the history behind it.
- **Awards snapshot the effect's name and value.** Renaming, re-pointing or
  retiring an effect leaves awarded points exactly as they were.

A whole-class award writes one entry per student, so it can be undone for a
single child without unpicking the rest. Deleting a student or a class clears
the matching entries; moving a student to another class leaves their old points
behind with the old board.

### Homework states

Only `assigned` and `collected` are stored. **Overdue is derived**, never
written down, so it is always true relative to now:

| State | Colour | Meaning |
| --- | --- | --- |
| Assigned | yellow | Set, not in yet, due date hasn't passed |
| Overdue | red | Set, not in yet, due date has passed |
| Collected | green | Marked in — stamped with when |

A student added to a class after homework was set inherits it as assigned.
The board sorts by **name** (surname first) or by **completion**, which floats
overdue to the top, then assigned, then collected.

## Layout

- `src/pages` — routed pages
- `src/components` — shared UI
- `src/lib` — client-safe logic: `status.ts` (state derivation and sorting),
  `format.ts` (names, dates, stamps), `data-context.tsx` (one bootstrap read)
- `src/lib/documents` — the Document Lab: `layout.ts` (the typesetter),
  `fonts.ts` (metrics), `pdf.ts` (display list to file), `templates/` (the
  catalogue)
- `netlify/functions` — the API; `_shared/` holds the R2 + auth code that must
  never reach the browser bundle

## Tabs

The terminal works like a browser. Each mode (Teaching, Running, Personal) has
its own row of tabs; the mode badge under the wordmark is a dropdown that
switches mode and brings that mode's tabs back as they were.

- Clicking a link navigates the tab in front. **+** opens a new tab;
  Ctrl/Cmd-click or middle-click on a rail link opens it in one; × or a
  middle-click closes a tab.
- Every tab opened in a visit stays mounted, hidden when not in front, so a
  half-filled form, an open dialog or the scroll position survive switching
  tabs or modes. `src/routes.tsx` holds the page routes, and each tab renders
  them against its own address (`<Routes location={tab.path}>`).
- The tab list is saved in `localStorage` (`hypeman.tabs.v1`), so a reload or a
  later visit lands back on the same pages. Anything typed into a field is
  kept as a draft per tab (`hypeman.drafts.v1`, `src/lib/drafts.ts`) and
  written back into the empty field when the page appears again; a dot on the
  tab marks unsaved changes. Submitting a form or pressing the page's primary
  button clears the draft, as does closing the tab. Drafts expire after two
  weeks. Add `data-no-draft` to a field or container to opt it out.

## Lessons

Teaching → Lessons is a library of interactive teaching assets, organised as
a path: Lessons → level (P1, P2, P3, P4, P5 or P6) → **TB-based** or **TLG-based** (a toggle on the
level page) → chapter → deck. The address follows it, e.g.
`/lessons/p1/tb/1a-c1/tb1a-c1`; old `/lessons/<deck>` links redirect.

- **TB-based** follows Primary Mathematics Textbooks 1A and 1B, all fifteen
  chapters: 1A (Numbers to 10, Addition, Subtraction, Shapes, Ordinal
  Numbers, Numbers to 20, Addition and Subtraction, Picture Graphs, Numbers to
  100) and 1B (Addition and Subtraction Within 100, Length, Multiplication,
  Division, Time, Money), split the way the book is. The 1B activities live in
  `src/lessons/b1b.tsx`: the column method with renaming, bar models, a
  ruler, curves and routes, skip counting and equal groups, sharing and
  grouping, a clock, and coins, notes and a shop. Each
  chapter has a deck per section (Chapter Opener, then Counting to 10,
  Comparing Numbers, … What Have I Learnt?), with the worked examples and
  extra "more" slides in new settings; a separate deck for every Let's Try
  (the book's questions, then "try more" questions with other things and
  places, all scored with stars); and a toolkit of one-screen tools with
  random sets and several pictures. Each slide names its textbook page. A
  slide can set its own `scene` (farm, garden, kitchen, toy shop, …) over its
  activity's.

- **P2, TB-based** follows Primary Mathematics Textbooks 2A and 2B, all
  fourteen chapters: 2A (Numbers to 1000, Addition and Subtraction Within
  1000, Length, Multiplication and Division, Multiplication Tables of 2, 5
  and 10, Mass, Time) and 2B (Addition and Subtraction, Multiplication
  Tables of 3 and 4, Money, Fractions, Volume, Picture Graphs, Shapes), built
  the same way: a deck per section, a deck per Let's Try, and a toolkit. The
  P2 activities live in `src/lessons/p2.tsx`: base-ten blocks and a place-value
  chart to 1000, the column method with renaming across zeros, bar models for
  one- and two-step word problems, metre charts, times tables built row by
  row with a quiz, a balance and a scale dial, durations, fraction shapes to
  read, shade and compare, containers and measuring beakers in litres, picture
  graphs with a key and tally charts, shape patterns and 3-D solids.

- **P3, TB-based** follows Primary Mathematics Textbooks 3A and 3B, all
  thirteen chapters: 3A (Numbers to 10 000, Addition and Subtraction, Money,
  Multiplication Tables of 6, 7, 8 and 9, Multiplication and Division, More
  Word Problems, Bar Graphs) and 3B (Angles, Perpendicular and Parallel Lines,
  Fractions, Length, Mass and Volume, Area and Perimeter, Time), built the
  same way: 200 decks, with a deck per section, a deck per Let's Try (the
  book's numbers, then "try more"), and a toolkit. The P3 activities live in
  `src/lessons/p3.tsx` and `p3.css`: number discs and a thousands chart,
  comparing on number lines, the column method to 10 000 and in dollars and
  cents (renaming across zeros, every step in the book's words, answers typed
  on a keypad), counting on to make $1, $10 and $100, multiplying in columns
  and long division with remainders laid out the book's way, sharing with
  some left over, bar graphs (standing, lying, double, with a dotted reading
  line), angles to sort and an angle maker, perpendicular and parallel lines
  on a grid (worked out from the coordinates, not typed in), fraction bars for
  equivalence, simplest form, ordering and adding, a tape, a kilogram dial
  and beakers, part-whole bars for converting units, figures on a grid whose
  area and perimeter count themselves, an area builder, a clock with a second
  hand, a stopwatch, the 24-hour clock and timelines for durations.

- **P4, TB-based** follows Primary Mathematics Textbooks 4A and 4B, all
  fourteen chapters: 4A (Numbers to 100 000, Factors and Multiples, Four
  Operations of Whole Numbers, Tables and Line Graphs, Fractions (I) and (II),
  Angles, Rectangles and Squares) and 4B (Decimals, Four Operations of
  Decimals, Pie Charts, Area and Perimeter, Nets, Symmetry), built the same
  way: 199 decks, with a deck per section (every chapter has a Mathematics
  Around Us deck of real-life problems: stadium seats, bus timetables, ticket
  prices, unit prices, sale discounts, recipes, ramps, flooring budgets, food
  waste, packaging), a deck per Let's Try, and a toolkit. The P4 activities
  live in `src/lessons/p4.tsx` (place value, rounding on number lines, factor
  finders with rows of dots, a multiples chart, long multiplication, an area
  model, unit and before-and-after models, tables, line graphs to read and
  plot, mixed numbers with pies, fraction strips and lines, fractions of a
  set), `src/lessons/p4b.tsx` (naming angles, a protractor to measure and
  draw with, squares and rectangles on a grid, hundred grids and decimal
  place value, decimal columns, multiplying and dividing decimals past the
  decimal point, pie charts, composite figures with split-and-add and
  take-away, solids, isometric drawings, nets that fold in 3D, a fold test
  and symmetric figures to complete) and `p4.css`.

- **P5, TB-based** follows Primary Mathematics Textbooks 5A and 5B, all
  twelve chapters: 5A (Numbers to 10 Million, Four Operations of Whole
  Numbers, Fraction and Division, Four Operations of Fractions, Area of
  Triangle, Volume) and 5B (Decimals, Rate, Percentage, Angles, Properties of
  Triangles, Properties of Parallelogram, Rhombus and Trapezium): 172 decks,
  with a deck per section, a deck per Let's Try and a toolkit. Every chapter's
  Mathematics Around Us deck is built on realistic artefacts drawn in code
  (`src/lessons/around5.tsx`): phone apps (a shopping cart, a spin-and-win
  wheel, a fitness tracker, an exchange-rate app, phone storage, data plans),
  a petrol pump and fuel gauge, a utility bill, a car-park sign, a money
  changer's board, a wet-market scale, sale tags, a café bill with service
  charge and GST, a bank book, water-efficiency labels and refill packs, and
  drawings of scissors, a ceiling fan, a yellow box junction, an ironing
  board, a sailboat, a gable roof, a kite, a hanger, a railing, a truss bridge,
  a give-way sign and a wind turbine. The activities live in
  `src/lessons/p5.tsx` (words to 10 million, a broken calculator, digits that
  slide across place values, order of operations, fractions as division, the
  fraction-of-a-fraction area model, rate arrows, car-park charges in
  half-hour blocks, percentage bars, grids and a percentage machine),
  `src/lessons/p5g.tsx` (figures drawn to scale from the book's angles:
  triangles with their base, height and related rectangle, a sliding top
  corner, a triangle to drag, torn-off corners, angle labs for straight lines,
  crossing lines and points, a four-sided-figure lab; unit cubes on an
  isometric grid, cuboids, tanks of water and top, front and side views) and
  `p5.css`. The P5 decks keep to the same rule: none of the books' names.

- **P6, TB-based** follows Primary Mathematics Textbook 6, all eight
  chapters (Fractions, Ratio, Percentage, Angles in Geometrical Figures,
  Circles, Volume of Cube and Cuboid, Average, Algebra): 104 decks, with a
  deck per section, a deck per Let's Try and a toolkit. The Mathematics Around
  Us decks are built on realistic artefacts drawn in code
  (`src/lessons/around6.tsx`): a detergent bottle and capfuls, pizzas and a
  pizza menu priced by diameter, cordial labels, a map with a scale bar,
  screen shapes, bicycle gears, a sale poster, a phone battery and a download
  bar, a newspaper clipping, a hawker stall's price notice, signs shaped like
  regular polygons, a ladder against a wall, a running track, a bike computer,
  an observation wheel, courier parcel rates, a seven-day forecast, a
  step-counter week, a taxi meter, a spreadsheet formula, a cash register and
  matchstick patterns. The activities live in `src/lessons/p6.tsx` (fraction
  division bars, unit bars and ratio tables, a mixing tool, before-and-after
  percentage bars, circles that roll out their circumference, sectors that
  rearrange into a near-rectangle, quarter circles on a grid, a tank that fills
  minute by minute, a cube resizer for square and cube roots, towers to level
  for the average, algebra tiles, a balance scale for solving equations, an
  expression evaluator and a magic square in x) and `p6.css`. The P6 decks
  keep to the same rule: none of the book's names.

  The maths and the numbers are the book's, but the people, things and
  stories are our own: no character name or object from Textbook 1A or 1B appears
  (Nora, Owen, Aisha, Yuna, Faris, Arjun, Zhiwei, Nurul…; lemons, plums,
  dumplings, gems, marbles, owls, pandas, a tram, a number caterpillar…), and
  the P2 decks avoid the names and objects of all four books (Maya, Theo, Hana,
  Felix, Mrs Koh and Uncle Jun with starfruits, pretzels, lanterns, kueh,
  prata, teapots and go-karts). The P3 decks keep to the same rule for 3A and
  3B: none of the books' names, and their objects (rulers, marbles, muffins,
  mugs, table lamps, ribbons, glasses, a dental clinic, a Swiss roll) are
  swapped for our own (yo-yos, stickers, paper kites, teacups, streamers, a
  choir, a cake roll). The P4 decks do the same for 4A and 4B.
  `FRESH` in `pixel.tsx` is the book-free pool the random activities draw
  from, and the shared activities take props (things, names, wording) so the
  TB decks can pass their own while the TLG decks keep the defaults.

Generated stories always match their picture: a textbook question keeps its
own wording and colours, but after "new story" the sentence is built from
the picture on screen (part-whole stories turn the other part grey and say
"grey"). Pale sprites get a dark pixel outline, words drawn straight onto a
setting get a light backing, and pictures on the dark night and space
settings get a light edge, so nothing disappears into its background.
- **TLG-based** holds the Teaching and Learning Guide lessons: Chapter 1,
  Numbers to 10 (C1.1–C1.5), Chapter 2, Addition within 10, and Chapter 3,
  Subtraction within 10.

Everything is
drawn in code: the characters (Pip, Bolt, Jessie, Kai) and every object come
in **two asset sets**, and the 8-bit sounds are generated with WebAudio
(`src/lessons/sfx.ts`).

### Teaching slides

Every TB section deck teaches before the class practises. After the title
slide come teaching slides, then a "Now let's practise" slide, then the
activities. Each teaching slide builds up one step at a time on the arrow keys,
so the teacher can talk through each idea as it appears. There are eight kinds:

- **Learn** explains an idea beat by beat, with a picture that changes at each beat.
- **Why it works** gives the reason behind a rule, so it is not just a recipe:
  why only the ones digit decides parity, why adding fractions cannot make them
  smaller, why dividing by a fraction makes the answer bigger.
- **Where we see it** puts the idea somewhere real: money, recipes, maps,
  timetables, race times.
- **Worked example** shows the question, each line of working with the reason
  for it, and then the answer.
- **Two ways** sets two sound methods side by side — columns against
  round-and-adjust, split-and-add against take-away, equivalent fractions
  against division — and says when to reach for each.
- **Watch out** sets a common mistake beside the right way, then says why.
- **Remember** lists the key ideas and words.
- **Your turn** asks the class questions, and each answer is revealed only after
  they try.

`src/lessons/teach.tsx` holds the slide kinds and short builders (`ex`, `exWhy`,
`exReal`, `wk`, `tw`, `wo`, `rem`, `chk`), and `teach.css` styles them.

Every builder takes an optional last argument, either a list of teacher notes or
`{ notes, ask, scene }`:

- **`notes`** are for the teacher, not the class: what the misconception is,
  what to demonstrate with real objects, what to say instead.
- **`ask`** are discussion questions to put to the class while the slide is up.
- **`scene`** overrides the background for that one slide. Otherwise
  `teachScene` rotates a deck's slides deterministically through the sixteen
  scenes, so a long chapter does not sit on one backdrop.

The notes and questions do not show on the slide: they appear in the Player's
notes panel, which the teacher opens with **N**.

Most sections now teach with **comic strips** (`teach-comic.tsx` and the
`teach-1a.tsx` … `teach-6.tsx` files): Let's learn, Try this with me (worked
example), Oops! (a common mistake), a reminder card, then tap-to-answer quizzes,
true or false and matching. Around them:

- **Why it works, Where we see it and Two ways** slides are in `deep-*.tsx`,
  with their character lines in `remarks-deep.ts`.
- **Extra worked examples and mistakes**, for sections that had none, are short
  data in `extra-1.ts` … `extra-6.ts`.
- **Teacher notes and questions** for each section are in `teach-talk.ts`, by
  the kind of slide they go with.

`teach-extra.tsx` puts all of these into each section, after the learn slides
and before the practice.

**Find out more.** Every quiz, true-or-false and matching slide has a *Find out
more* button. It opens a walkthrough (`teach-scaffold.tsx`) that reads the
question, works it out step by step, and then explains why each option is right
or wrong. A false statement also gets a line on how to make it true. The steps
are data in `scaffold-*.ts`, keyed by `"deck/slide"`.

After the first page, the question stays on screen beside every page, with its
picture if it has one. Each line of working shows its reason beside it in
brackets, for example `26 − 20 = 6 cm (increase)`. `workLines()` splits the
written steps into working and reasons. To set a line by hand, write it as
`"working || reason"`.

A question with a picture, graph or chart also gets a *Look at the picture* page.
It goes through what the picture shows, one line at a time, before any working.
Those lines are in `scaffold-pics.ts`, keyed `"deck/slide#question"`.

Every activity has a *Find out more* button as well, in the top corner of its frame.
Pass it to `Act` as `more={<ActMore at={key} pages={() => ...} />}` (`act-more.tsx`).
The walkthrough uses the numbers the activity is showing right now, so each
activity writes its own steps. There is no general guide. Three builders in
`teach-scaffold.tsx` make the pages:

- `actPages()` for multiple-choice questions (`AskAbout` and the activities built on
  it). It works the question out, brings in answers found in earlier parts, and
  explains each wrong option: a slip in place value, a fraction turned upside down,
  a fraction not in simplest form, a ratio the wrong way round, and so on.
- `claimPages()` for "who is right?" votes.
- `taskPages()` for hands-on activities. The activity gives its own
  `"working || reason"` lines, an answer and checks.

Every walkthrough looks the same. It opens over the whole slide, whatever opened
it: it is rendered into `.lx-slide` through a portal. The question sits in a plain
strip or card. Every option, true/false or claim is one card: its name, a white
round tick or cross badge, a *Right* or *Not this one* pill, and one or two plain
sentences. Wrong numbers also say how far off they are ("295° is 180° too much").

`act-work.ts` builds the working that several activities share: column sums,
long multiplication and division, decimals, ordering, sequences and number bonds.
`opSteps()` in `p5.tsx` does order of operations one step at a time.

**Maths text.** `math-text.tsx` sets maths in text. `withFracs()` stacks every
fraction, the numerator above the denominator, including bracketed ones such as
`(2+2)/3`. The teacher notes under each slide get the same treatment. Operators
and brackets get their own spacing and colour. True and False options are neutral
buttons, each with a white round badge (`TfBadge`): a green tick for True, a red
cross for False.

The pictures are in `teach-vis.tsx`: ten-frames, number bonds, number lines, base-ten blocks,
place-value charts, column sums with carrying and renaming, long division,
arrays, fraction bars and circles, grids, rulers, picture graphs and tables.
`teach-tables.tsx` builds the teaching slides for any times table from 2 to 10:
how the table is built, its patterns and tricks, and the matching division facts.

The content for each textbook is in its own file: `teach-1a.tsx`, `teach-1b.tsx`,
`teach-2a.tsx`, `teach-2b.tsx`, `teach-3a.tsx`, `teach-3b.tsx`, `teach-4a.tsx`,
`teach-4b.tsx`, `teach-5a.tsx`, `teach-5b.tsx` and `teach-6.tsx`. Each file
is keyed by section deck id. `teach-all.ts` merges them, and `withTeaching` in
`decks.tsx` puts the slides into each deck and adds their time to its minutes.
P1 to P6 are complete, every section of every textbook. P4 to P6 reuse their own pictures: place-value charts,
rounding lines, protractors, line graphs, pie charts, nets, fraction areas,
rate arrows, percentage grids and bars, cubes and cuboids, unit bars and
ratio chains, circles and sectors, balances and boxes of unknowns, and angle and
triangle figures drawn to scale (the triangle helpers `tri` and `trapPts` live
in `p5g.tsx` so the decks and the teaching slides share them).

Decimals always keep their leading zero: write $0.80 and 0.5, never .80 or .5.

#### The retro look, characters and callouts

Teaching slides use the same retro style as the activities. Each one sits
on its deck's own scene (`TeachFrame` in `teach.tsx`, added by `withTeaching`).
It has a pixel title plaque with the slide kind, and the picture sits in a
retro window with a "step k of n" bar. Lines of working appear as numbered
cards with a pointer on the current one. Answers slam in as stamps, wrong
and right ways get ✗ and ✓ stamps, and Remember cards flip over.

A character from the cast stands at the bottom and says a remark for each step
in a speech bubble that types itself out: Pip, Bolt, Jessie or Kai. The
remarks live apart from the maths, in `teach-remarks.ts`, which merges
`remarks-p1.ts` to `remarks-p6.ts`.

- **Keys:** each entry is keyed `'deckId/slideId'` and has one item per beat.
- **Speaker:** start a remark with `pip:`, `bolt:`, `jessie:` or `kai:` to
  choose who says it.
- **Callouts:** an item can be `[remark, ...callouts]`, which pins callouts
  round the picture. Start a callout with `<`, `>`, `^` or `_` to put it on the
  left, right, top or bottom. Then add `!` to make it pink, or `+` to make it
  green.
- **Defaults:** Worked example, Two ways, Watch out, Remember and Your turn
  slides get sensible lines from the cast when the registry has none. Learn,
  Why it works and Where we see it show no character at all unless at least one
  beat has a remark.

Inside an `Eq` picture, `[[part|note]]` draws an arrow and a note under that
part, and `[[part^note]]` puts them above it.

### Asset sets: Retro and Cartoon

The Lessons landing page carries an **Assets** toggle, and it re-draws every
deck, cover and tool in the textbook lessons (P1 1A and 1B, P2 2A and 2B) at once:

- **Retro** — the original: pixel art built from text grids and rendered as
  SVG (`src/lessons/pixel.tsx`), typeset in Press Start 2P and Pixelify Sans.
- **Cartoon** — the same 150 things drawn as smooth vector shapes with one
  bold outline each (`cartoon-life.ts` for the cast, animals and plants,
  `cartoon-things.ts` for the food and objects, both written in the small
  shape vocabulary in `cartoon-kit.tsx`), typeset in Inter. Clearer on a
  projector and from the back of a room.

Two things make the toggle cost nothing per deck:

- **One choke point.** Every slide draws objects through `Sprite`, which picks
  the set (`src/lessons/art.ts` holds the choice, outside React, so a cover on
  a list page and a slide in a player always agree). No deck, activity or tool
  mentions a set, and a name the cartoon set has not been drawn for falls back
  to its pixel art rather than disappearing.
- **The skin is CSS.** The choice is written to `data-lx-art` on `<html>`, and
  `lessons.css` takes it from there: type, corners, shadows and scenery. The
  two typefaces are loaded on demand, the way the design axes load theirs.

Activities recolour sprites to carry meaning — comparing draws one set red and
another blue, and a part-whole story greys out the part it is not talking
about and then says "grey". The pixel set does that by overriding palette
letters; the cartoon set reads which letter covers most of the pixel sprite,
takes the colour the override asked for, and shifts its own fills by that much
in hue, saturation and lightness. Shading stays shading, white stays white,
and a target with no colour in it fades the whole sprite. So a recolour means
the same thing in both sets.

The choice is remembered per device (`hypeman.lessons.art.v1`).

- **Class slides**: three decks to present on the board (counting all;
  order, 1 more / 1 less and number words; comparing). They mix story beats,
  concept cards revealed one press at a time, and drag-and-drop activities.
  Each slide carries teacher notes, questions to ask and its curriculum
  reference.
- **Story run-through**: *Bolt Loses Count* tells the whole chapter as one
  adventure, with a few activities along the way.
- **Student packages**: self-paced quests with an on-screen number pad,
  instant feedback and up to three stars per challenge, ending in a summary.
- **Toolkit**: one-screen manipulatives (ten-frame, flash dots, number tape,
  number train, counter cup, flip and compare, play money, memory pairs).

The player (`src/lessons/Player.tsx`) scales a 16:9 stage to any screen.
Keys: → / Space / PageDown for next (presentation clickers work), ← for back,
F fullscreen, G slide overview, N teacher notes, R restart the slide. A slide
with parts (story lines, concept cards, gallery counts, a set of questions)
steps through them with the same next and back presses before the slide
changes; back from the first part opens the previous slide on its last part.
The current slide's segment on the progress bar splits into one pip per part,
and any pip can be clicked. All of these use `useSteps` in `kit.tsx`. In a
student package, next only moves past questions already answered. The
last slide per deck and student stars are kept in `localStorage`
(`hypeman.lessons.pos.v1`, `hypeman.lessons.scores.v1`).

Decks are plain data: `src/lessons/decks.tsx` (TLG Chapter 1, and the
`LEVELS`, `SOURCES` and `CHAPTERS` lists), `decks-c2.tsx` and `decks-c3.tsx`
(TLG Chapters 2 and 3), `decks-tb.tsx` (TB 1A Chapters 1–3 and the deck
helpers), `decks-tb2.tsx` (TB 1A Chapters 4–6) and `decks-tb3.tsx` (TB 1A
Chapters 7–9); for P2, `decks-p2a.tsx` (2A Chapters 1–4), `decks-p2a2.tsx`
(2A Chapters 5–7, and the `tableSections` helper every times table uses),
`decks-p2b.tsx` (2B Chapters 8–11) and `decks-p2b2.tsx` (2B Chapters 12–14);
for P3, `decks-p3a.tsx` (3A Chapters 1–4), `decks-p3a2.tsx` (3A Chapters
5–7), `decks-p3b.tsx` (3B Chapters 8–10) and `decks-p3b2.tsx` (3B Chapters
11–13); for P4, `decks-p4a.tsx` (4A Chapters 1–4), `decks-p4a2.tsx` (4A
Chapters 5–8), `decks-p4b.tsx` (4B Chapters 9–11) and `decks-p4b2.tsx` (4B
Chapters 12–14); for P5, `decks-p5a.tsx` (5A Chapters 1–3), `decks-p5a2.tsx`
(5A Chapters 4–6), `decks-p5b.tsx` (5B Chapters 7–9) and `decks-p5b2.tsx` (5B
Chapters 10–12); for P6, `decks-p6a.tsx` (Chapters 1–3), `decks-p6b.tsx`
(Chapters 4–5) and `decks-p6c.tsx` (Chapters 6–8). A deck belongs to a chapter and is a
list of slides, each a title, an optional reference, notes, and a `render`
returning an activity from `counting.tsx`, `comparing.tsx`, `addition.tsx`,
`subtraction.tsx`, `tb.tsx`, `shapes.tsx` (Chapter 4), `twenty.tsx`
(Chapters 5 and 6), `methods.tsx` (Chapter 7), `graphs.tsx` (Chapter 8),
`hundred.tsx` (Chapter 9) or `scenes.tsx`. Add a deck to its chapter's file (a new chapter
goes in `CHAPTERS`), and add its short name, and any new chapter's name, to
`src/lessons/titles.ts`, which the tab strip and path bar read.

## Character and citizenship: the non-academic strand

Lessons → **Non-academic** is a second kind of lesson asset: comic episodes
for character education, financial literacy, cyber wellness, honesty and
inclusion. The navigation is a strand toggle, then topic chips, then lessons
(`/lessons/cce/<topic>/<lesson>`). Five topics of five lessons; the written
episodes are playable and the rest show as planned.

An episode is a sequence of **beats**, each drawn as a comic page:

- **Panels fill in one press at a time.** The live frame is in colour and
  lifted, the frames already read go grey, and the ones still to come sit as
  empty outlines, so the shape of the page is visible from the start.
- **Point of view is the method.** A panel carries whose view it is drawn
  from, and the same moment is replayed from the other side — the thing a
  worksheet cannot do.
- **A choice stops the episode.** Nobody can press past it. Options are
  written so that each one **gains something and costs something**, and the
  gains and costs are shown only *after* choosing, so the class cannot
  optimise for the one the teacher wanted.
- **The consequence plays frame by frame**, then as a row of faces showing who
  else it landed on, then as a ledger of what it gained and cost.
- **It ends on the debrief.** What the class chose, then questions one at a
  time, with what to listen for in the teacher notes. There is no score,
  because scoring moral choices teaches the wrong thing.

Everything is drawn, not photographed. `cce/Face.tsx` builds a portrait from
parameters — skin, hair style, top, and an expression table of fourteen
emotions — so any character can hold any feeling in any panel without a
library of images, and the cast stays visually consistent. `cce/Backdrop.tsx`
holds twelve flat vector settings (classroom, void deck, canteen, bus stop,
phone and the rest), and panels can place objects from the cartoon sprite set.
Episodes are plain data in `cce/episodes/`, loaded on demand; `cce/types.ts`
is the shape, and it is the shape that enforces the two rules above — an
option must list gains as well as costs, and an episode must have a debrief.

## Path bar

Under the tab strip, the path bar names each step of the page in front, such
as `Lessons / P1 / TB-based / 1A · Ch 1 Numbers to 10`. Each earlier step is a
link; the current page is last, bold and highlighted.
(`src/components/tabs/PathBar.tsx`.)

## Document Lab

Documents → a template → the lab: the form on the left, the A4 page on the
right, filling in as you type. **Download PDF** produces a real file, not a
print dialog.

Thirty-one templates across Behaviour, Communication, Academic, Classroom and
Admin: incident reports, letters home, progress reports, lesson plans, consent
forms, risk assessments, testimonials and the rest. Choose one or more students
(or a class, or nobody) and the fields the terminal already knows the answer to
arrive filled in: name, class, school, contacts, points, homework record,
logged notes and incidents. Several templates go further and *are* the record,
the way Item Analysis is written from the marks already entered and Seating
Plan Record prints a saved plan with its conflicts.

**The preview is the document.** Blocks are measured and flowed into pages once,
in PostScript points, against pdf-lib's own font metrics; the resulting display
list is drawn twice, as SVG on screen and with pdf-lib into the file. An SVG
baseline is the number the layout computed rather than something the browser
infers, so a line cannot land in one place on screen and another on the page.
Helvetica and Arial are metric-compatible, as are Times-Roman and Times New
Roman, which is why the CSS font stacks name both.

Two things the flow does that separate a generated form from a professional
one: a heading is never left at the foot of a page, and a table that splits
repeats its headings on the next one. Text is drawn as text, so the PDF is
selectable and searchable. **Print** is also there, rendering the same pages
into `#print-root` with `@page { size: A4; margin: 0 }`.

### Projects and versions

A document is a project: the template id, who it is about, the values typed in,
and its history. Templates are code and only the id is stored, so improving a
template improves every document already written from it. That makes the ids
part of the data format, so they are never renamed.

The draft **saves itself** a second after you stop typing. A version is a
marker you choose to drop, which is what makes the history worth reading, and
**restoring appends**: an old version comes back as a new, higher-numbered one
and nothing is rewritten. Beyond forty versions the oldest is dropped, except
version 1, which is the document as it was first written.

Projects live in their own R2 objects rather than in the terminal blob, since
`/api/data` is read on every page load and a history of versions has no
business arriving with it:

```
projecthypeman/
  documents/<username>.json        # index of summaries
  documents-proj/<username>/<id>.json   # one project, with its versions
```

An unknown field id is kept rather than dropped on save, so editing a template
never silently discards what a teacher typed.

## Worlds

Personal → **Worlds** is the one page in the terminal with no records in it:
six hand-lit 3D places to sit in and look at.

| World | What is in it | What a tap does |
| --- | --- | --- |
| **Still Lake** | Open water, reeds, a jetty, paper lanterns, fireflies after dark | Sets a lantern adrift |
| **Snow Pines** | A clearing, a fire, falling snow, aurora once the stars are out | Plants a pine |
| **Drift Ice** | Black water, turning floes, bergs, polar night | Breaks out a new floe |
| **Raked Garden** | Sand, standing stones, a maple, a stone basin, a lit lantern | Rakes a ring, or ripples the basin |
| **Open Country** | Fields in the wind, a farmhouse, a barn, a mill that turns | Puts up a flock of birds |
| **Marina Bay** | The bay at night: towers, supertrees, the wheel, bumboats | Sets off fireworks |

Drag to look, scroll to move closer, and the camera drifts on its own when you
leave it alone. Everything is procedural — there are no models, textures or
audio files to download; the geometry, the surfaces, the lit windows and the
glow sprites are all built in the browser at load.

### The light slider

Each world keys three or four `Mood` palettes (sky, fog, sun angle and colour,
hemisphere light, stars, exposure, bloom) and the slider walks continuously
between them, so every position is a hand-picked look rather than a physical
sun model that happens to go muddy at 4pm. `moodAt` blends the pair you are
between, `resolveEnv` turns that into colours and a sun vector, and the viewer
pushes it to the sky shader, the lights, the fog and the world itself.

### Surfaces and light

Nothing here is a flat colour on a faceted shape, because that is what makes
real-time 3D read as a toy. Every solid surface gets three maps, generated at
load from the same noise the geometry uses and cached across the worlds
(`textures.ts`): a mottled colour, a normal map so the light catches the
roughness, and a roughness map so a surface is not uniformly matte. Mountains
and icebergs are not cones — `ridge()` in `util.ts` carves a cone with noise at
three scales (gullies down the flanks, ridges, grain) and shades it smoothly,
so the shape comes from the light rather than from the triangles.

Above that sits an image-based lighting and post-processing chain
(`envmap.ts`, `engine.ts`): the sky is painted to an equirectangular canvas and
PMREM-filtered into a real environment map, so every material picks up sky
colour from the direction it faces; then ambient occlusion, bloom and edge
smoothing, under ACES filmic tone mapping. **Fine detail** in the toolbar turns
the heavier half of that off (AO, 4× MSAA, anti-aliasing, the bigger shadow
map) for a weaker machine; the choice is remembered.

Two traps worth knowing if you touch `textures.ts`. `new THREE.Color('#hex')`
converts to the renderer's **linear** working space, so writing `color.r * 255`
straight into a canvas comes out far too dark — convert back with
`convertLinearToSRGB()` first. And plain fbm does not tile; sampling it round a
torus turns two independent walks into a plaid. The fix is the four-shifted-
copies cross-fade in `heightField`.

Where a material has a `map`, its `color` stays white. A mid-grey map times a
mid-grey colour lands near black, which is exactly the bug it looks like.

### Gates

Every world has two **gates** standing in it, and tapping one travels. The disc
inside a gate's frame is not a picture: it is the destination's own sky, lit by
the destination's own palette **at whatever time of day the slider is set to**,
with that world's horizon drawn into it from its `skyline` function and its
stars if it has any. Move the slider and every gate in sight changes with it.

A world never imports another. It declares its gates by id —
`portals: [{ to: 'arctic', at: [-11, 2, 5] }]` — and the viewer resolves them
against the registry in `index.ts` when the world is built, so the graph can be
rewired in one file. The gates make a loop: lake → pines → ice → bay →
country → garden → lake, with a few crossings.

### The code

`src/personal/lib/worlds/`:

| File | What it holds |
| --- | --- |
| `engine.ts` | The viewer: renderer, camera rig, bloom, render loop, world and gate lifecycle |
| `mood.ts` | The `Mood` palette type, blending, and the resolved `Env` |
| `sky.ts`, `aurora.ts` | Sky dome with sun halo and stars; the polar curtains |
| `water.ts` | Crossing swells, per-pixel ripple detail, taps that spread rings |
| `portal.ts` | The gates: the window shader, the horizon strip, the frame and the label |
| `textures.ts` | Colour, normal and roughness maps built from noise; the seamless tile |
| `envmap.ts` | The sky painted to an equirect canvas and PMREM-filtered for IBL |
| `sway.ts`, `util.ts` | Wind injected into standard materials; noise, seeded random, `ridge()`, glow sprites |
| `lake.ts` … `singapore.ts` | The six worlds |

Three things to keep in mind when adding a world. **Small ripples belong in the
fragment shader, not the mesh** — at the water plane's vertex spacing they
alias into stripes as geometry, but tilt the normal per pixel and they read as
texture and glitter. **A reflection on water has to lie on the surface**, not
hang from a billboard, or the water plane hides it. And **the page renders only
while its tab is the visible one** (`useTabVisible`) and the window is awake, so
a world left open in a background tab costs nothing; three.js and the
post-processing passes are loaded on demand the first time the page opens.

## Design

Settings → Design. Eight adjustable axes, each a `data-*` attribute on `<html>`
that `src/index.css` reacts to, so the whole UI re-skins without React
re-rendering anything:

| Axis | Values |
| --- | --- |
| Mode | Light, Dark, System (follows the device, live) |
| Palette | Graphite, Studytubby, Bone, Blueprint, Phosphor, Ink, Dusk, Retro, Sage — each with its own light **and** dark face |
| Accent | Theme default, plus 8 swatches; overrides the palette's own accent |
| Typeface | Grotesk, Arcade, Neue, Editorial, Humanist, Terminal, Pixel — loaded on demand |
| Corners | Square, Soft, Round, Pill |
| Borders | Hairline, Medium, Bold |
| Shadow | Flat, Soft, Hard offset |
| Texture | None, Grid, Dots, Rule lines, Dither |

Density is fixed at Compact (still written as `data-density`, so older saved
looks read cleanly). Nine **presets** set every axis at once — "Studytubby" is
the sibling app's cream paper, 2px ink borders and hard offset shadows; "Green
screen" is a phosphor terminal in mono throughout; "Retro terminal" is a 70s to
80s workstation: grey bevelled chrome, a blue rail, page headers drawn as CRT
screens with scanlines and static, and VT323 pixel type — and every axis stays
editable afterwards.

Two implementation notes worth knowing before editing:

- **Accent and line use a base/override pair** (`--accent-base` /
  `--accent-override`), not cascade order. A theme block is more specific than
  an axis block, so a plain override would lose; the indirection makes the axis
  win regardless.
- **The Pixel typeface adjusts its x-height** (`font-size-adjust`) so VT323
  reads at the same size as the other faces; KaTeX opts out and keeps its own.

Choices are saved to the account (`settings.design` in the user's blob) **and**
mirrored to `localStorage`. An inline script in `index.html` applies the local
copy before first paint so there is no flash of the wrong theme; the server
copy is merged in once it arrives, so the look follows you to another device
without a partial or older blob resetting axes it does not mention. Keep that
script's defaults and font URLs in step with `src/lib/design.ts`.
