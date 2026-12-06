/**
 * Primary 6 remarks: what the characters say at each beat of the explaining
 * slides, and the callouts round the pictures. See teach-remarks.ts.
 */
export const P6: Record<string, (string | null | (string | null)[])[]> = {
  'tb6-c1-fxw/fw-how': [
    'pip: Half a pie, shared by two.',
    ['kai: ÷ 2 is the same as half of it.', '>!÷ 2 = × 1/2'],
    'bolt: ÷ 4 is × 1/4.',
    'jessie: Simplify at the end!',
  ],
  'tb6-c1-wxf/wf-how': [
    'pip: How many quarters fit into 2?',
    ['kai: 4 in each whole. 8!', '>!4 per whole'],
    'bolt: Count the thirds, then group them in twos.',
    ['jessie: Flip the fraction you divide by, then multiply!', '>!2/3 → 3/2'],
  ],
  'tb6-c1-fxf/ff-how': [
    'pip: How many sixths in two-thirds?',
    'kai: Flip and multiply. Same answer!',
    'bolt: Cancel first to keep numbers small.',
    ['jessie: Not whole? That is fine: one and a bit.', '>!1 1/4'],
  ],
  'tb6-c2-ratio/ra-what': [
    'pip: For every cup of sugar, two of flour.',
    ['kai: Say it “1 to 2”.', '>1 : 2'],
    ['jessie: Order matters! Flour first means 2 : 1.', '>!order'],
    'bolt: Same units first: 50 cm and 200 cm.',
    'pip: Three things? Three terms.',
  ],
  'tb6-c2-equiv/re-how': [
    'pip: Double the recipe. Same taste!',
    ['kai: Same number to every term.', '>×2'],
    ['bolt: Simplest: divide by the HCF.', '>!÷ 6'],
    'jessie: Three terms? Divide all three.',
  ],
  'tb6-c2-findeq/rf-how': [
    ['pip: What turns 2 into 8?', '>!× 4'],
    'kai: Do the same to the 5.',
    'bolt: A table keeps it tidy.',
  ],
  'tb6-c2-fracr/rr-how': [
    ['pip: Add the parts: 5 units.', '>5 units'],
    'kai: Boys are 2 of the 5.',
    ['jessie: Comparing with the girls? Out of 3, not 5!', '>!2/3 of the girls'],
    'bolt: 3/4 becomes 3 : 4.',
  ],
  'tb6-c3-whole/pw-how': [
    'pip: We know a part. Find the whole.',
    ['kai: Find 1% first.', '>!÷ 30'],
    'bolt: Then × 100.',
    'jessie: 10% steps can be easier.',
  ],
  'tb6-c3-change/pc-how': [
    'pip: How much did it change?',
    ['kai: Change ÷ first amount × 100%.', '>!÷ first'],
    'bolt: Decreases work the same way.',
    ['jessie: Always divide by the amount BEFORE the change!', '>!before'],
  ],
  'tb6-c4-unknown/au-rules': [
    'pip: Lines, points, crossing lines.',
    'kai: Triangles: 180°.',
    'bolt: Four-sided shapes have their own rules.',
    'jessie: Say which fact you used, every step!',
  ],
  'tb6-c5-parts/cp-how': [
    ['pip: Every point the same distance from the centre.', '>centre O'],
    ['kai: Centre to edge: radius.', '>radius'],
    ['bolt: Edge to edge through the centre: diameter.', '>!2 × radius'],
    'jessie: All the way round: circumference.',
    'pip: Halves and quarters.',
  ],
  'tb6-c5-circum/cc-how': [
    ['pip: Roll it once. A bit more than 3 diameters!', '>!≈ 3.14 × d'],
    'kai: That number is π.',
    'bolt: π × d, or 2 × π × r.',
    'jessie: 14 works nicely with 22/7.',
    'kai: Radius? Double it!',
  ],
  'tb6-c5-semiper/cs-how': [
    'pip: Half the curve, plus the straight edge.',
    ['jessie: Do not forget the diameter!', '>!+ 14'],
    'kai: Quarter curve plus two radii.',
    'bolt: Add both radii.',
  ],
  'tb6-c5-area/ca-how': [
    'pip: Count squares to estimate.',
    'kai: Cut it into thin slices.',
    ['bolt: A rectangle: π × r long, r tall.', '_π × r', '>r'],
    'jessie: π × r × r.',
    ['kai: Given the diameter? Halve it first!', '>!r = 10'],
  ],
  'tb6-c5-semiarea/sa-how': [
    'pip: Half the circle.',
    'kai: Radius first!',
    'bolt: A quarter circle: a quarter of the area.',
  ],
  'tb6-c5-comp/co-how': [
    ['pip: Add the pieces.', '>98', '<19.25'],
    'kai: Rectangle plus half a circle.',
    'bolt: Or take away.',
    'jessie: Square minus quarter circle.',
    'pip: Move a piece into a gap.',
  ],
  'tb6-c6-side/vs-how': [
    'pip: Know two edges? Divide.',
    ['kai: Divide by length × breadth.', '>!÷ 60'],
    ['bolt: Cube root: what times itself, three times?', '>!5 × 5 × 5'],
    'jessie: Square root: what times itself?',
  ],
  'tb6-c6-face/vf-how': [
    'pip: Face area × the edge at right angles.',
    'kai: Volume ÷ height = base area.',
    'bolt: Check with real sides.',
  ],
  'tb6-c7-find/av-how': [
    'pip: Move cubes until the towers are level.',
    ['kai: Level at 5. That is the average!', '>!level'],
    'bolt: Total ÷ number of things.',
  ],
  'tb6-c7-total/at-how': [
    'pip: Average × number = total.',
    'kai: 4.2 × 5.',
  ],
  'tb6-c7-number/an-how': [
    'pip: Total ÷ average = how many.',
    'kai: 96 ÷ 12.',
  ],
  'tb6-c8-expr/ae-how': [
    ['pip: A letter for a number we do not know.', '>n = ?'],
    'kai: 3 more: n + 3.',
    'bolt: 8 × m is written 8m.',
    'jessie: Put a number in to evaluate.',
  ],
  'tb6-c8-simp/as-how': [
    'pip: 3 boxes and 2 boxes: 5 boxes.',
    'kai: Same letter: collect them.',
    'bolt: Numbers with numbers.',
    ['jessie: Boxes and loose ones do not mix!', '>!not 5y'],
  ],
  'tb6-c8-solve/aq-how': [
    ['pip: Equal sides, like a balance.', '>!level'],
    'kai: Same to both sides. Still level!',
    'bolt: Divide both sides by 3.',
    'jessie: Put it back in to check.',
  ],
}
