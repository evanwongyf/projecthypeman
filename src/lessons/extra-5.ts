import type { Extras } from './teach-extra'

/** Extra worked examples and common mistakes for Textbooks 5A and 5B. */
export const EXTRA_5: Extras = {
  'tb5a-c2-mul10': {
    ex: ['A box of 1000', 'A pack holds 1000 sheets. How many sheets in 36 packs?', [
      ['kai', '36 × 1000: three places left.', '36 → 36 000'],
      ['jessie', 'Three zeros fill the places.', '36 × 1000 = 36 000'],
    ]],
    wo: ['The zeros fill places', ['250 × 10 = 2500? No, 25 000!', '25 000', 'added 2 zeros'], ['× 10 moves digits 1 place.', '250 × 10 = 2500'], 'Count the zeros in 10, 100 or 1000.'],
  },
  'tb5a-c2-multens': {
    ex: ['Estimate a product', 'Estimate 694 × 38.', [
      ['kai', 'Round each number.', '694 ≈ 700, 38 ≈ 40'],
      ['jessie', '7 × 4 = 28, then × 1000.', '700 × 40 = 28 000'],
    ]],
    wo: ['Count every zero', ['300 × 40 = 1200!', '1200', 'lost a zero'], ['3 × 4 = 12. Three zeros.', '300 × 40 = 12 000'], 'Bring back *all* the zeros.'],
  },
  'tb5a-c2-div10': {
    ex: ['Share in thousands', '$45 000 shared by 1000 people. How much each?', [
      ['kai', '÷ 1000: three places right.', '45 000 → 45'],
      ['jessie', 'Each gets $45.', '45 000 ÷ 1000 = 45'],
    ]],
    wo: ['Move the right way', ['6000 ÷ 100 = 600 000!', '600 000', 'multiplied'], ['÷ moves digits right.', '6000 ÷ 100 = 60'], 'Dividing makes it *smaller*.'],
  },
  'tb5a-c2-divtens': {
    ex: ['Divide by tens', '3500 ÷ 50 = ?', [
      ['kai', '÷ 10 first.', '3500 ÷ 10 = 350'],
      ['jessie', 'Then ÷ 5.', '350 ÷ 5 = 70'],
    ], 'Check: 70 × 50 = *3500* ✓'],
    wo: ['Divide both steps', ['4800 ÷ 60: 4800 ÷ 6 = 800!', '800', 'forgot ÷ 10'], ['÷ 6, then ÷ 10.', '800 ÷ 10 = 80'], '60 is *6 × 10*: divide by both.'],
  },
  'tb5a-c2-order': {
    ex: ['Three operations', '30 − 12 ÷ 3 + 4 = ?', [
      ['kai', '÷ first.', '12 ÷ 3 = 4'],
      ['jessie', 'Then left to right.', '30 − 4 + 4 = 30'],
    ]],
  },
  'tb5a-c2-brackets': {
    ex: ['Write one line', 'Each pen costs $3. Ali buys 4 pens and 2 more pens. Write one line.', [
      ['kai', 'Pens first: 4 + 2.', '(4 + 2) × 3'],
      ['jessie', 'Brackets first.', '6 × 3 = 18'],
    ], 'Ali pays *$18*.'],
    wo: ['Brackets change the answer', ['(8 + 6) × 5 = 8 + 30 = 38!', '38', 'ignored brackets'], ['Brackets first: 14.', '14 × 5 = 70'], 'Do the *brackets* before anything else.'],
  },
  'tb5a-c3-fracdiv': {
    ex: ['Share the cake', '7 cakes shared by 3 children. How much each?', [
      ['kai', '7 ÷ 3 = 7/3.', '7 ÷ 3 = 7/3'],
      ['jessie', 'As a mixed number.', '7/3 = 2 1/3'],
    ], 'Each gets *2 1/3* cakes.'],
  },
  'tb5a-c3-fracdec': {
    ex: ['Divide to convert', 'Write 5/8 as a decimal.', [
      ['kai', '5 ÷ 8. Write 5.000.', '5 ÷ 8'],
      ['jessie', 'Divide place by place.', '= 0.625'],
    ]],
    wo: ['Fraction bar means divide', ['3/8 = 3.8!', '3.8', 'copied digits'], ['3/8 = 3 ÷ 8.', '0.375'], 'Divide the *top* by the *bottom*.'],
  },
  'tb5a-c4-fxw': {
    ex: ['A fraction of an amount', 'Find 4/5 of 35 kg.', [
      ['kai', '1 unit = 35 ÷ 5.', '35 ÷ 5 = 7'],
      ['jessie', '4 units.', '4 × 7 = 28 kg'],
    ]],
    wo: ['Multiply the top only', ['3/4 × 8 = 24/32!', '24/32', 'multiplied the bottom too'], ['A whole number is 8/1.', '3/4 × 8 = 24/4 = 6'], 'Multiply the *numerator* by the whole number.'],
  },
  'tb5a-c4-fxf': {
    ex: ['Cancel first', '5/6 × 3/10 = ?', [
      ['kai', 'Cancel 5 and 10, 3 and 6.', '1/2 × 1/2'],
      ['jessie', 'Multiply across.', '= 1/4'],
    ]],
  },
  'tb5a-c4-mxw': {
    ex: ['Mixed times whole', '3 1/4 × 6 = ?', [
      ['kai', 'Make it improper.', '3 1/4 = 13/4'],
      ['jessie', 'Multiply, then simplify.', '13/4 × 6 = 78/4 = 19 1/2'],
    ]],
    wo: ['Multiply the fraction too', ['2 1/3 × 3 = 6 1/3!', '6 1/3', 'only × wholes'], ['Make it improper first.', '7/3 × 3 = 7'], 'Both the wholes *and* the fraction get multiplied.'],
  },
  'tb5a-c5-bh': {
    ex: ['Find the height', 'In triangle ABC, base BC. Which line is the height?', [
      ['kai', 'Start at A, opposite BC.', 'from A'],
      ['jessie', 'Drop straight down to BC at 90°.', 'AD ⊥ BC'],
    ], 'The height is *AD*.'],
  },
  'tb5a-c6-cubic': {
    ex: ['Count the layers', 'A stack has 3 layers. Each layer is 4 by 2. How many cubes?', [
      ['kai', 'One layer.', '4 × 2 = 8'],
      ['jessie', '3 layers.', '8 × 3 = 24 cubes'],
    ]],
    wo: ['Count the hidden cubes', ['I can see 7 cubes. Volume 7!', '7', 'missed hidden ones'], ['Some cubes hold up others.', '9 cubes'], 'Count cubes *behind and underneath* too.'],
  },
  'tb5a-c6-cm3': {
    ex: ['Choose the unit', 'A water tank or an eraser: which is in m³?', [
      ['kai', 'An eraser is tiny.', 'eraser → cm³'],
      ['jessie', 'A tank is huge.', 'tank → m³'],
    ]],
    wo: ['cm³ is not cm', ['The box is 60 cm.', '60 cm', 'that is a length'], ['Volume uses cubic units.', '60 cm³'], 'Volume is in *cm³* or *m³*.'],
  },
  'tb5a-c6-iso': {
    ex: ['Draw a cube', 'Draw a 2 cm cube on isometric dot paper.', [
      ['kai', 'Front edges: 2 dots each.', 'front 2 by 2'],
      ['jessie', 'Slope back 2 dots.', '2 back'],
    ]],
    wo: ['Vertical edges stay up', ['I sloped every edge.', 'all sloped', 'not vertical'], ['Upright edges stay upright.', 'vertical stays vertical'], 'Only edges going *back* slope.'],
  },
  'tb5a-c6-views': {
    ex: ['Draw the top view', 'Three cubes in a row, one on top of the middle. Top view?', [
      ['kai', 'Looking down, see 3 squares.', '■■■'],
      ['jessie', 'The top cube hides the middle.', 'top view: 3 squares'],
    ]],
    wo: ['A view is flat', ['The top view shows 4 cubes!', '4', 'counted hidden cubes'], ['Draw only the faces we see.', '3 squares'], 'Each view shows *one face* per column.'],
  },
  'tb5a-c6-liquid': {
    ex: ['Water in a tank', 'A tank 20 cm by 10 cm has water 8 cm deep. How much water?', [
      ['kai', 'Volume of the water.', '20 × 10 × 8 = 1600'],
      ['jessie', '1000 cm³ = 1 ℓ.', '1600 cm³ = 1.6 ℓ'],
    ]],
  },
  'tb5b-c7-mul10': {
    ex: ['Metres to centimetres', 'Write 3.45 m in cm.', [
      ['kai', '1 m = 100 cm. × 100.', '3.45 × 100'],
      ['jessie', 'Two places left.', '= 345 cm'],
    ]],
  },
  'tb5b-c7-div10': {
    ex: ['Grams to kilograms', 'Write 65 g in kg.', [
      ['kai', '1000 g = 1 kg. ÷ 1000.', '65 ÷ 1000'],
      ['jessie', 'Three places right.', '= 0.065 kg'],
    ]],
  },
  'tb5b-c9-percent': {
    ex: ['Write a percentage', '17 out of 100 pupils wear glasses. What percentage?', [
      ['kai', 'Out of 100: per cent.', '17/100'],
      ['jessie', 'Write it with %.', '17%'],
    ], 'And *83%* do not wear glasses.'],
  },
  'tb5b-c9-pie': {
    ex: ['Read a pie chart', '400 people. Swimming is 30% of the pie. How many people?', [
      ['kai', '10% of 400 is 40.', '400 ÷ 10 = 40'],
      ['jessie', '30% is 3 × 40.', '3 × 40 = 120'],
    ]],
    wo: ['The whole is 100%', ['Slices: 50%, 30%, 30%.', '110%', 'more than the whole'], ['The slices add to 100%.', '50% + 30% + 20% = 100%'], 'Check the slices add to *100%*.'],
  },
  'tb5b-c10-line': {
    ex: ['Three angles on a line', 'On a straight line: 55°, x, 70°. Find x.', [
      ['kai', 'Add the known angles.', '55 + 70 = 125'],
      ['jessie', 'A line is 180°.', 'x = 180 − 125 = 55°'],
    ]],
  },
  'tb5b-c10-vert': {
    ex: ['Find all four', 'Two lines cross. One angle is 35°. Find the other three.', [
      ['kai', 'The opposite angle is equal.', '35°'],
      ['jessie', 'The next angle is on a line.', '180 − 35 = 145°'],
    ], '*35°, 145°, 35°, 145°*'],
    wo: ['Opposite, not next to', ['The angle next to 35° is also 35°!', '35°', 'that is adjacent'], ['Next-door angles add to 180°.', '145°'], 'Only angles *across* are equal.'],
  },
  'tb5b-c10-point': {
    ex: ['Angles at a point', 'At a point: 90°, 110°, x. Find x.', [
      ['kai', 'Add the known angles.', '90 + 110 = 200'],
      ['jessie', 'A whole turn is 360°.', 'x = 360 − 200 = 160°'],
    ]],
    wo: ['A point is 360°', ['x = 180° − 200°!', '−20°', 'used 180°'], ['Around a point: 360°.', '360 − 200 = 160°'], '*180°* on a line, *360°* at a point.'],
  },
  'tb5b-c11-types': {
    ex: ['Name it two ways', 'A triangle has angles 90°, 45°, 45°. Name it.', [
      ['kai', 'One angle is 90°.', 'right-angled'],
      ['jessie', 'Two equal angles.', 'isosceles'],
    ], 'A *right-angled isosceles* triangle.'],
    wo: ['Equilateral needs 3 equal sides', ['Two equal sides: equilateral!', 'equilateral', 'only 2 equal'], ['Two equal sides is isosceles.', 'isosceles'], 'Equilateral: *all three* sides equal.'],
  },
  'tb5b-c11-sum': {
    ex: ['Missing angle', 'A triangle has angles 62° and 75°. Find the third.', [
      ['kai', 'Add the two angles.', '62 + 75 = 137'],
      ['jessie', 'Angle sum is 180°.', '180 − 137 = 43°'],
    ]],
    wo: ['Triangle sum is 180°', ['360° − 62° − 75° = 223°!', '223°', 'used 360°'], ['A triangle adds to 180°.', '180 − 137 = 43°'], 'The angles of a triangle add to *180°*.'],
  },
  'tb5b-c12-para': {
    ex: ['Parallelogram angles', 'A parallelogram has a 125° angle. Find the others.', [
      ['kai', 'Next angle: 180° − 125°.', '55°'],
      ['jessie', 'Opposite angles are equal.', '125°, 55°, 125°, 55°'],
    ]],
    wo: ['Next angles add to 180°', ['All angles are 125°!', '125° × 4', '500° total'], ['Next-door angles add to 180°.', '125° + 55° = 180°'], 'Angles add to *360°* in all.'],
  },
  'tb5b-c12-rhombus': {
    ex: ['Rhombus perimeter', 'A rhombus has a perimeter of 36 cm. Find one side.', [
      ['kai', '4 equal sides.', '36 ÷ 4'],
      ['jessie', 'Each side.', '= 9 cm'],
    ]],
    wo: ['A rhombus is not a square', ['4 equal sides, so all angles are 90°!', '90°', 'not always'], ['Angles can be 60° and 120°.', 'opposite angles equal'], 'A square is a rhombus, but not *every* rhombus is a square.'],
  },
  'tb5b-c12-trap': {
    ex: ['Trapezium angles', 'PQ // SR. ∠Q = 64°. Find ∠R.', [
      ['kai', '∠Q and ∠R are between the parallel sides.', '∠Q + ∠R = 180°'],
      ['jessie', 'Subtract.', '180 − 64 = 116°'],
    ]],
    wo: ['Pick the right pair', ['∠P + ∠Q = 180°!', '∠P + ∠Q', 'PQ is a parallel side'], ['Pair angles *between* the parallel sides.', '∠P + ∠S = 180°'], 'The pair shares a *slanted* side.'],
  },
}
