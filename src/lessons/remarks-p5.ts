/**
 * Primary 5 remarks: what the characters say at each beat of the explaining
 * slides, and the callouts round the pictures. See teach-remarks.ts.
 */
export const P5: Record<string, (string | null | (string | null)[])[]> = {
  // ---------------------------------------------------------------- 5A
  'tb5a-c1-numbers/n-mil': [
    ['pip: Ten hundred thousands make a million!', '>!six zeros'],
    'kai: Count in millions with me.',
    ['bolt: Seven places now.', '<millions', '>ones'],
    'jessie: Each digit worth its place.',
    ['kai: Read it in groups of three.', '>!millions | thousands | ones'],
  ],
  'tb5a-c2-mul10/m10-how': [
    ['pip: × 10: every digit jumps one place left.', '>!1 place left'],
    'kai: × 100: two jumps. × 1000: three.',
    'bolt: Count the zeros, count the jumps.',
    'jessie: The digits move. We do not just “add a zero”!',
  ],
  'tb5a-c2-multens/mt-how': [
    ['pip: 400 is 4 × 100.', '>!× 4 then × 100'],
    'kai: Multiply by 4, then shift two places.',
    'bolt: Round both numbers to estimate.',
  ],
  'tb5a-c2-div10/d10-how': [
    ['pip: ÷ 10: every digit jumps one place right.', '>!1 place right'],
    'kai: ÷ 100: two jumps. ÷ 1000: three.',
    'bolt: Dividing undoes multiplying.',
  ],
  'tb5a-c2-divtens/dt-how': [
    ['pip: ÷ 60 is ÷ 10, then ÷ 6.', '>÷10 then ÷6'],
    'kai: Knock the same zeros off both.',
    'bolt: Multiply back to check.',
  ],
  'tb5a-c2-order/oo-how': [
    'pip: One rule, so everyone gets the same answer.',
    ['kai: × and ÷ first, left to right.', '>!first'],
    'bolt: Then + and −, left to right.',
    ['jessie: Only + and −? Left to right. No skipping ahead!', '>!not 50 − 25'],
  ],
  'tb5a-c2-brackets/br-how': [
    ['pip: Brackets jump the queue!', '>!first'],
    'kai: Inside the brackets first.',
    'bolt: Brackets, × ÷, then + −.',
    'jessie: Brackets turn a story into one line.',
  ],
  'tb5a-c3-fracdiv/fd-how': [
    'pip: 1 tart, 3 children: a third each.',
    ['kai: Each person gets a third of each pizza.', '>!1/3 + 1/3'],
    ['bolt: a ÷ b = a/b.', '^top: divided', '_bottom: divider'],
    'jessie: More than 1? Mixed number!',
  ],
  'tb5a-c3-fracdec/fe-how': [
    'pip: Make the bottom 100.',
    ['kai: Or just divide: top ÷ bottom.', '>!3 ÷ 8'],
    'bolt: Keep renaming what is left.',
    'jessie: Never ends? Round it.',
  ],
  'tb5a-c4-addsub/ms-how': [
    'pip: Wholes, then fractions.',
    ['kai: 7/6 is more than 1. Rename!', '>!1 1/6'],
    ['jessie: Not enough to take away! Rename a whole.', '>!1 = 12/12'],
    'bolt: Then subtract each part.',
  ],
  'tb5a-c4-fxw/fw-how': [
    'pip: 3/4 × 12 means 3/4 of 12.',
    'kai: Or multiply the top.',
    ['bolt: Cancel first. Smaller numbers!', '>!12 ÷ 4'],
    'jessie: Improper answer? Make it mixed.',
  ],
  'tb5a-c4-fxf/ff-how': [
    'pip: Shade 3/4 one way.',
    ['kai: Take 2/3 the other way. Look at the overlap!', '>!overlap'],
    'bolt: Top × top, bottom × bottom.',
    'jessie: Cancel first and it is quicker.',
  ],
  'tb5a-c4-mxw/mw-how': [
    ['pip: Make it improper first.', '>!7/3'],
    'kai: Then multiply the top.',
    'bolt: Wholes and fractions separately: same answer!',
  ],
  'tb5a-c5-bh/bh-what': [
    ['pip: Any side can be the base.', '_base'],
    ['kai: Height meets the base at a right angle.', '>!height ⊥ base'],
    ['jessie: Sometimes the height is outside!', '>!outside'],
    'bolt: Right-angled: the two short sides do the job.',
  ],
  'tb5a-c5-area/ta-how': [
    'pip: Draw the rectangle around it.',
    ['kai: The triangle is exactly half.', '>!half'],
    'bolt: ½ × base × height.',
    'jessie: Do not forget the half!',
  ],
  'tb5a-c5-composite/tc-how': [
    'pip: Split into pieces you know.',
    ['kai: Rectangle and roof.', '>40', '^12'],
    'bolt: Add the pieces.',
    'jessie: Or take away the white parts.',
  ],
  'tb5a-c6-cubic/cu-what': [
    'pip: Volume is the space it takes up.',
    'kai: Count the unit cubes.',
    ['jessie: Do not forget the hidden ones!', '>!hidden'],
    'bolt: Count by layers.',
  ],
  'tb5a-c6-cm3/cm-what': [
    ['pip: A sugar cube: about 1 cm³.', '>1 cm³'],
    'kai: 1 m³: big enough to sit in!',
    'bolt: Small things cm³, big things m³.',
  ],
  'tb5a-c6-iso/is-how': [
    'pip: Up-down edges stay up and down.',
    'kai: Front face first.',
    'bolt: Count dots along, back and up.',
  ],
  'tb5a-c6-views/vw-how': [
    'pip: Walk round the solid.',
    ['kai: Top, front, side.', '>top', '<front'],
    'bolt: One square for each face you can see.',
  ],
  'tb5a-c6-cuboid/vc-how': [
    ['pip: Bottom layer: 5 × 3.', '>15 in a layer'],
    'kai: 4 layers: × 4.',
    'bolt: Length × breadth × height.',
    'jessie: A cube: the same edge three times.',
  ],
  'tb5a-c6-liquid/lq-how': [
    ['pip: A 10 cm cube holds 1 litre!', '>!1000 cm³ = 1 ℓ'],
    'kai: 1 ml is 1 cm³.',
    ['bolt: Use the water height, not the tank height.', '>!filled to 15'],
  ],

  // ---------------------------------------------------------------- 5B
  'tb5b-c7-mul10/dm-how': [
    ['pip: × 10: digits jump one place left.', '>!1 place left'],
    'kai: × 100: two places.',
    ['jessie: An empty place? Fill it with a zero!', '>!0 fills it'],
    'bolt: Count the zeros, count the jumps.',
  ],
  'tb5b-c7-multens/dt-how': [
    'pip: × 40 is × 4, then × 10.',
    'kai: × 300 is × 3, then × 100.',
    'bolt: × 7000 is × 7, then × 1000.',
    'jessie: Either order works.',
  ],
  'tb5b-c7-div10/dd-how': [
    ['pip: ÷ 10: digits jump one place right.', '>!1 place right'],
    ['kai: Leading zero in the ones place!', '>!0.356'],
    'jessie: Empty tenths need a zero too.',
  ],
  'tb5b-c7-divtens/dv-how': [
    'pip: ÷ 30 is ÷ 3, then ÷ 10.',
    'kai: ÷ 700 is ÷ 7, then ÷ 100.',
    'bolt: ÷ 9000 is ÷ 9, then ÷ 1000.',
    'jessie: Multiply back to check.',
  ],
  'tb5b-c7-convert/cv-how': [
    'pip: Know your links.',
    ['kai: Big to small: multiply. More of them!', '>!× 1000'],
    ['bolt: Small to big: divide. Fewer of them!', '>!÷ 1000'],
    'jessie: Split the whole and the decimal part.',
    'kai: 3 cm is 0.03 m. Mind the zero!',
  ],
  'tb5b-c8-rate/rt-what': [
    ['pip: A rate is for each one.', '>!per minute'],
    'kai: More minutes, more copies.',
    'bolt: Divide to find the rate for one.',
    'jessie: Same thing to both sides!',
  ],
  'tb5b-c8-word/rw-steps': [
    'pip: Not one rate. Read carefully!',
    'kai: First hour, then the rest.',
    ['jessie: Part of a half hour counts as a whole one!', '>!round up'],
    'bolt: Add the parts.',
  ],
  'tb5b-c9-percent/pc-what': [
    'pip: 100 parts. Count the shaded ones.',
    ['kai: % means out of 100.', '>!35 out of 100'],
    'bolt: Fraction, decimal, per cent: same amount.',
    'jessie: The whole is 100%.',
  ],
  'tb5b-c9-convert/pv-how': [
    ['pip: Make the bottom 100.', '>!×25'],
    'kai: Find what makes 100.',
    'bolt: Or × 100%.',
    'jessie: 0.07 is 7%, not 70%!',
    'pip: % over 100, then simplify.',
  ],
  'tb5b-c9-part/pp-how': [
    'pip: Part over whole, then out of 100.',
    'kai: The rest: 100% minus.',
    'bolt: Percentage of an amount: multiply.',
    ['jessie: 10% first: just ÷ 10!', '>!10% = $8'],
  ],
  'tb5b-c9-pie/pi-how': [
    'pip: Whole circle: 100%.',
    ['kai: Half: 50%. Quarter: 25%.', '>50%', '<25%'],
    'bolt: Percentage of the total.',
    'jessie: Missing slice? 100% minus the rest.',
  ],
  'tb5b-c9-gst/gs-how': [
    ['pip: GST is added on.', '>!+ 9%'],
    'kai: Price + GST.',
    ['jessie: Discount comes off!', '>!− 15%'],
    'bolt: Interest is added to savings.',
  ],
  'tb5b-c10-line/al-how': [
    ['pip: A straight line is a half turn.', '>!180°'],
    'kai: 180° take away what we know.',
    'bolt: Three angles: take both away.',
  ],
  'tb5b-c10-vert/av-how': [
    'pip: Two lines cross. Four angles.',
    ['kai: Opposite angles are equal!', '>!c = 58°, same as ∠BOC'],
    'bolt: Both come from straight lines.',
    'jessie: All four make 360°.',
  ],
  'tb5b-c10-point/ap-how': [
    ['pip: All the way round: 360°.', '>!360°'],
    'kai: Check they add up.',
    ['jessie: The little square means 90°!', '>!90°'],
    'bolt: Reflex angles count too.',
  ],
  'tb5b-c11-types/tt-sides': [
    ['pip: Equilateral: all sides equal, all 60°.', '>60°'],
    ['kai: Isosceles: two equal sides, two equal base angles.', '>!base angles equal'],
    'bolt: Matching ticks mean equal sides.',
  ],
  'tb5b-c11-types/tt-angles': [
    'pip: All angles small: acute-angled.',
    ['kai: One right angle: right-angled.', '>90°'],
    ['jessie: One big angle: obtuse-angled.', '>!more than 90°'],
    'bolt: Some triangles get two names.',
  ],
  'tb5b-c11-sum/ts-how': [
    ['pip: Tear off the corners. A straight line!', '>!180°'],
    'kai: Three angles make 180°.',
    'bolt: 180° minus the two we know.',
    'jessie: Right-angled: the other two make 90°.',
  ],
  'tb5b-c11-draw/td-how': [
    'pip: Base line first, with a ruler.',
    ['kai: Protractor at B. Mark 50°.', '>50°'],
    ['bolt: Protractor at C. Where they meet is A.', '>!A'],
    'jessie: Measure the third angle to check.',
    'pip: Set square for right angles.',
  ],
  'tb5b-c12-para/pg-how': [
    ['pip: Two pairs of parallel sides.', '>!arrows match'],
    'kai: Opposite sides equal.',
    'bolt: Opposite angles equal.',
    ['jessie: Between parallel sides: 180°.', '>!115° + 65°'],
    'pip: Rectangles are parallelograms too!',
  ],
  'tb5b-c12-rhombus/rh-how': [
    ['pip: A parallelogram with 4 equal sides.', '>!all equal'],
    'kai: Everything a parallelogram has.',
    'bolt: A diagonal makes two isosceles triangles.',
    'jessie: A square is a rhombus too!',
  ],
  'tb5b-c12-trap/tz-how': [
    ['pip: Just one pair of parallel sides.', '>!one pair'],
    'kai: Between them: 180°.',
    ['jessie: Not those two! They are not between parallel sides.', '>!not 180°'],
    'bolt: Many shapes, one rule.',
  ],
  'tb5b-c12-draw/qd-how': [
    'pip: Base line first.',
    ['kai: Mark 65° at D.', '>65°'],
    'bolt: Slide the set square along the ruler.',
    'jessie: Check the last side and angle.',
    'pip: On a grid, copy the steps.',
  ],
}
