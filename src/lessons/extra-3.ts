import type { Extras } from './teach-extra'

/** Extra worked examples and common mistakes for Textbooks 3A and 3B. */
export const EXTRA_3: Extras = {
  'tb3a-c1-compare': {
    ex: ['Find the greatest', 'Which is greatest: 6081, 6810 or 6108?', [
      ['kai', 'Thousands are all 6.', '6 = 6 = 6'],
      ['jessie', 'Compare the hundreds: 0, 8, 1.', '8 hundreds is most'],
    ], '*6810* is the greatest.'],
  },
  'tb3a-c2-sumdiff': {
    ex: ['Sum and difference', 'A shop sold 1250 red pens and 840 blue pens. Find the sum and the difference.', [
      ['kai', 'Sum: put them together.', '1250 + 840 = 2090'],
      ['jessie', 'Difference: how many more red pens.', '1250 − 840 = 410'],
    ], 'Sum *2090*, difference *410*.'],
    wo: ['Difference means subtract', ['The difference of 50 and 30 is 80!', '80', 'added'], ['Difference is the gap.', '50 − 30 = 20'], '*Sum* adds. *Difference* subtracts.'],
  },
  'tb3a-c2-mental': {
    ex: ['Add 99 the quick way', '256 + 99 = ?', [
      ['kai', '99 is 1 less than 100.', '256 + 100 = 356'],
      ['jessie', 'Take the 1 back.', '356 − 1 = 355'],
    ]],
  },
  'tb3a-c3-makeup': {
    ex: ['Change from $5', 'A drink costs $2.35. How much change from $5?', [
      ['kai', 'Count on to $3.', '$2.35 → $3 = 65¢'],
      ['jessie', 'Then $3 to $5.', '$3 → $5 = $2'],
      ['pip', 'Add the jumps.', '65¢ + $2 = $2.65'],
    ]],
  },
  'tb3b-c8-concept': {
    ex: ['Count the angles', 'How many angles are inside a square?', [
      ['kai', 'An angle sits at each corner.', '4 corners'],
      ['jessie', 'So a square has 4 angles.', '4 angles'],
    ]],
  },
  'tb3b-c8-kinds': {
    ex: ['Use the checker', 'An angle is wider than the right-angle checker. What kind is it?', [
      ['kai', 'Wider than a right angle.', '> right angle'],
      ['jessie', 'That is obtuse.', 'obtuse'],
    ], 'Narrower than the checker: *acute*.'],
  },
  'tb3b-c9-perp': {
    ex: ['Find perpendicular sides', 'Which sides of a rectangle are perpendicular?', [
      ['kai', 'Every corner is a right angle.', '4 right angles'],
      ['jessie', 'So sides that meet are perpendicular.', 'AB ⊥ BC'],
    ]],
  },
  'tb3b-c9-parallel': {
    ex: ['Find parallel sides', 'Which sides of a rectangle are parallel?', [
      ['kai', 'Opposite sides never meet.', 'AB // DC'],
      ['jessie', 'The other pair too.', 'AD // BC'],
    ], 'A rectangle has *2 pairs* of parallel sides.'],
  },
  'tb3b-c9-hv': {
    ex: ['Spot them in a window', 'A window frame has lines across and up and down. Name them.', [
      ['kai', 'Across, like the horizon.', 'horizontal'],
      ['jessie', 'Up and down, like a flagpole.', 'vertical'],
    ], 'They meet at right angles: *perpendicular*.'],
    wo: ['Slanted is neither', ['This slope is horizontal!', 'horizontal', 'it is tilted'], ['Horizontal lies flat. This slants.', 'slanted'], 'Horizontal is *flat*. Vertical is *straight up*.'],
  },
  'tb3b-c10-equiv': {
    ex: ['Fill the missing number', '2/3 = ?/12', [
      ['kai', '3 becomes 12: × 4.', '3 × 4 = 12'],
      ['jessie', 'Do the same to the top.', '2 × 4 = 8'],
    ], '2/3 = *8/12*'],
  },
  'tb3b-c11-mcm': {
    ex: ['Into centimetres', 'Change 3 m 6 cm into centimetres.', [
      ['kai', '3 m = 300 cm.', '3 × 100 = 300'],
      ['jessie', 'Add the 6 cm.', '300 + 6 = 306 cm'],
    ], 'Not 360! *3 m 6 cm = 306 cm*.'],
  },
  'tb3b-c11-kmm': {
    ex: ['Into kilometres and metres', 'Change 5070 m into km and m.', [
      ['kai', '5000 m = 5 km.', '5000 m = 5 km'],
      ['jessie', '70 m are left.', '5070 m = 5 km 70 m'],
    ]],
  },
  'tb3b-c11-kgg': {
    ex: ['Into grams', 'Change 2 kg 45 g into grams.', [
      ['kai', '2 kg = 2000 g.', '2 × 1000 = 2000'],
      ['jessie', 'Add the 45 g.', '2000 + 45 = 2045 g'],
    ]],
  },
  'tb3b-c11-ml': {
    ex: ['Read the beaker', 'Each small mark is 50 ml. The water is 3 marks above 200 ml.', [
      ['kai', '3 marks of 50 ml.', '3 × 50 = 150'],
      ['jessie', 'Add to 200 ml.', '200 + 150 = 350 ml'],
    ]],
    wo: ['Read the top of the water', ['I read the bottom: 0 ml!', '0 ml', 'wrong line'], ['Read where the water stops.', '350 ml'], 'Look at the *top* of the water, at eye level.'],
  },
  'tb3b-c11-lml': {
    ex: ['Into litres and millilitres', 'Change 2600 ml into ℓ and ml.', [
      ['kai', '2000 ml = 2 ℓ.', '2000 ml = 2 ℓ'],
      ['jessie', '600 ml are left.', '2600 ml = 2 ℓ 600 ml'],
    ]],
  },
  'tb3b-c12-units': {
    ex: ['Count with halves', 'A shape has 6 whole squares and 4 half squares. Find its area.', [
      ['kai', '4 halves make 2 wholes.', '4 halves = 2'],
      ['jessie', 'Add the whole squares.', '6 + 2 = 8 square units'],
    ]],
    wo: ['A half is not a whole', ['6 wholes + 4 halves = 10!', '10', 'halves counted as wholes'], ['Pair the halves first.', '6 + 2 = 8'], '*2 halves* make 1 square.'],
  },
  'tb3b-c12-cm2': {
    ex: ['Area of a rectangle', 'A rectangle is 4 cm long and 3 cm wide. Find its area.', [
      ['kai', '3 rows of 4 squares.', '3 × 4'],
      ['jessie', 'Each square is 1 cm².', '3 × 4 = 12 cm²'],
    ]],
  },
  'tb3b-c12-m2': {
    ex: ['Area of a floor', 'A floor is 5 m long and 4 m wide. Find its area.', [
      ['kai', 'Length × breadth.', '5 × 4 = 20'],
      ['jessie', 'Big surface: m².', '20 m²'],
    ]],
    wo: ['Area uses square units', ['The area is 20 m.', '20 m', 'that is a length'], ['Area needs square units.', '20 m²'], 'Area is in *m²* or *cm²*.'],
  },
  'tb3b-c12-pm': {
    ex: ['Fence a square pen', 'A square pen has sides of 9 m. How much fence goes round it?', [
      ['kai', '4 equal sides.', '9 + 9 + 9 + 9'],
      ['jessie', 'Or 4 × 9.', '4 × 9 = 36 m'],
    ]],
    wo: ['Go all the way round', ['40 m + 25 m = 65 m!', '65 m', 'only 2 sides'], ['A rectangle has 4 sides.', '40 + 25 + 40 + 25 = 130 m'], 'Add *every* side.'],
  },
  'tb3b-c13-h24': {
    ex: ['Into 24-hour time', 'Write 7.45 p.m. in 24-hour time.', [
      ['kai', 'p.m.: add 12 to the hours.', '7 + 12 = 19'],
      ['jessie', 'Write 4 digits.', '7.45 p.m. = 1945'],
    ], 'And 7.45 a.m. is *0745*.'],
  },
}
