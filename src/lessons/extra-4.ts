import type { Extras } from './teach-extra'

/** Extra worked examples and common mistakes for Textbooks 4A and 4B. */
export const EXTRA_4: Extras = {
  'tb4a-c1-count': {
    ex: ['Count on in thousands', 'Count on in thousands from 46 000. What comes after 49 000?', [
      ['kai', '47 000, 48 000, 49 000 …', '+1000 each time'],
      ['jessie', '49 thousands + 1 thousand.', '50 thousands = 50 000'],
    ]],
    wo: ['Rename 10 thousands', ['After 49 000 comes 410 000!', '410 000', 'wrote 10 on the end'], ['10 thousands make 1 ten thousand.', '49 000 + 1000 = 50 000'], 'Rename *10 of a place* into the next place.'],
  },
  'tb4a-c1-compare': {
    ex: ['Order four numbers', 'Order 36 901, 39 610, 36 190 from the *greatest*.', [
      ['kai', 'Thousands: 39 is greatest.', '39 610'],
      ['jessie', '36 901 and 36 190: hundreds 9 > 1.', '36 901 > 36 190'],
      ['pip', 'Greatest first.', '39 610, 36 901, 36 190'],
    ]],
  },
  'tb4a-c1-r10': {
    ex: ['Round a money amount', 'A bike costs $1347. Round it to the nearest $10.', [
      ['kai', 'Between 1340 and 1350.', '1340 | 1347 | 1350'],
      ['jessie', 'Ones digit 7: round up.', '1347 ≈ 1350'],
    ]],
  },
  'tb4a-c1-r100': {
    ex: ['Round to estimate', 'Estimate 4382 + 2519 by rounding to the nearest hundred.', [
      ['kai', 'Round each number.', '4382 ≈ 4400, 2519 ≈ 2500'],
      ['jessie', 'Add the rounded numbers.', '4400 + 2500 = 6900'],
    ], 'The real answer, 6901, is close ✓'],
  },
  'tb4a-c1-r1000': {
    ex: ['Which numbers round to 8000?', 'Does 7549 round to 8000 to the nearest thousand?', [
      ['kai', 'Look at the hundreds digit: 5.', '7549 → 5'],
      ['jessie', '5 rounds up.', '7549 ≈ 8000'],
    ]],
    wo: ['Look at one place only', ['7449: the 4 rounds up to 5, so 8000!', '8000', 'rounded in a chain'], ['Hundreds digit 4: round down.', '7449 ≈ 7000'], 'Look at the *hundreds digit* only.'],
  },
  'tb4a-c2-cfactors': {
    ex: ['Common factors of 12 and 30', 'Find the common factors of 12 and 30.', [
      ['kai', 'Factors of 12.', '1, 2, 3, 4, 6, 12'],
      ['jessie', 'Factors of 30.', '1, 2, 3, 5, 6, 10, 15, 30'],
      ['pip', 'In both lists.', '1, 2, 3, 6'],
    ]],
    wo: ['Check both numbers', ['4 is a factor of 8, so it is common!', '4', 'only checked 8'], ['4 does not divide 30.', '30 ÷ 4 = 7 R 2'], 'A common factor divides *both*.'],
  },
  'tb4a-c2-multiples': {
    ex: ['Is it a multiple?', 'Is 72 a multiple of 8?', [
      ['kai', 'Say the 8 times table.', '8, 16, 24, … 64, 72'],
      ['jessie', '72 is on the list.', '9 × 8 = 72'],
    ], 'Yes: *72 is the 9th multiple of 8*.'],
  },
  'tb4a-c2-cmultiples': {
    ex: ['First common multiple', 'Find the first common multiple of 4 and 10.', [
      ['kai', 'Multiples of 10.', '10, 20, 30, 40'],
      ['jessie', 'Which is also a multiple of 4?', '20 ÷ 4 = 5'],
    ], 'The first common multiple is *20*.'],
    wo: ['Multiples are big, factors are small', ['A common multiple of 4 and 6 is 2!', '2', 'that is a factor'], ['Multiples are in both tables.', '12, 24, 36'], 'Multiples are *equal or greater* than the number.'],
  },
  'tb4a-c3-mul1': {
    ex: ['Multiply with carrying', '3426 × 5 = ?', [
      ['kai', 'Ones: 6 × 5 = 30. Carry 3.', '0 ones'],
      ['jessie', 'Tens: 10 + 3 = 13. Hundreds: 20 + 1 = 21.', '3 tens, 1 hundred'],
      ['pip', 'Thousands: 15 + 2 = 17.', '3426 × 5 = 17 130'],
    ]],
    wo: ['Add the carried digit', ['Tens: 2 × 5 = 10. Write 0!', '17 100', 'forgot the carry'], ['Add the carried 3.', '10 + 3 = 13'], 'Add carries *after* multiplying.'],
  },
  'tb4a-c3-div': {
    ex: ['Divide with a remainder', '2458 ÷ 3 = ?', [
      ['kai', '24 hundreds ÷ 3 = 8.', '8 hundreds'],
      ['jessie', '5 tens ÷ 3 = 1 R 2. Rename: 28 ones.', '28 ÷ 3 = 9 R 1'],
    ], '2458 ÷ 3 = *819 R 1*'],
  },
  'tb4a-c4-tables': {
    ex: ['Find a total', 'Boys 4A: 18. Boys 4B: 21. Boys 4C: 16. Find the total.', [
      ['kai', 'Add down the column.', '18 + 21 + 16'],
      ['jessie', 'Add in steps.', '39 + 16 = 55'],
    ]],
    wo: ['Read the right row and column', ['Girls in 4B? I read 21.', '21', 'that is boys'], ['Row 4B, column Girls.', '17'], 'Put one finger on the *row*, one on the *column*.'],
  },
  'tb4a-c5-mixed': {
    ex: ['Read a number line', 'A mark is 3 steps past 2. Each step is 1/4. What number is it?', [
      ['kai', '3 steps of 1/4.', '3/4'],
      ['jessie', 'After 2 wholes.', '2 3/4'],
    ]],
    wo: ['Wholes and parts', ['2 wholes and 3/4 is 5/4!', '5/4', 'added 2 to the top'], ['Write the wholes in front.', '2 3/4'], 'A mixed number = *wholes + a fraction*.'],
  },
  'tb4a-c5-improper': {
    ex: ['Proper or improper?', 'Sort: 5/6, 6/6, 7/6.', [
      ['kai', 'Top less than bottom: proper.', '5/6 < 1'],
      ['jessie', 'Top equal or more: improper.', '6/6 = 1, 7/6 > 1'],
    ]],
    wo: ['Equal to 1 counts as improper', ['4/4 is proper. It is not more than 1!', 'proper', 'top = bottom'], ['Numerator ≥ denominator: improper.', '4/4 = 1 → improper'], 'Improper means *1 or more*.'],
  },
  'tb4a-c5-convert': {
    ex: ['Improper to mixed', 'Write 19/4 as a mixed number.', [
      ['kai', 'How many 4s in 19?', '19 ÷ 4 = 4 R 3'],
      ['jessie', '4 wholes, 3 quarters left.', '19/4 = 4 3/4'],
    ]],
  },
  'tb4a-c5-compare': {
    ex: ['Rename to compare', 'Which is greater: 2/3 or 3/4?', [
      ['kai', 'Rename as twelfths.', '2/3 = 8/12, 3/4 = 9/12'],
      ['jessie', '9 twelfths > 8 twelfths.', '3/4 > 2/3'],
    ]],
    wo: ['Bigger digits are not bigger fractions', ['5/8 has bigger digits, so 5/8 > 3/4!', '5/8', 'compared digits'], ['Rename: 3/4 = 6/8.', '6/8 > 5/8'], 'Make the denominators *the same* first.'],
  },
  'tb4a-c6-set': {
    ex: ['Fraction of money', 'Find 3/4 of $36.', [
      ['kai', '4 units = $36. 1 unit = $9.', '36 ÷ 4 = 9'],
      ['jessie', '3 units.', '3 × 9 = $27'],
    ]],
    wo: ['Divide by the bottom, times the top', ['3/4 of 36: 36 ÷ 3 × 4 = 48!', '48', 'upside down'], ['÷ denominator, × numerator.', '36 ÷ 4 × 3 = 27'], 'A fraction of a set is *less* than the set.'],
  },
  'tb4a-c7-naming': {
    ex: ['Name the angle', 'Arms go from Q to P and from Q to R. Name the angle.', [
      ['kai', 'The vertex is Q.', 'Q in the middle'],
      ['jessie', 'Write ∠PQR or ∠RQP.', '∠PQR'],
    ]],
  },
  'tb4a-c7-measure': {
    ex: ['Which scale?', 'One arm is on the left 0°. The other passes 60 and 120. What is the angle?', [
      ['kai', 'Start at the 0° on that arm.', 'inner or outer: start at 0'],
      ['jessie', 'The angle is acute.', '60°'],
    ], 'Check: acute angles are *less than 90°*.'],
  },
  'tb4b-c9-tenths': {
    ex: ['Tenths on a number line', 'A point is 4 steps after 2. Each step is 0.1.', [
      ['kai', '4 tenths.', '4 × 0.1 = 0.4'],
      ['jessie', 'After 2.', '2 + 0.4 = 2.4'],
    ]],
  },
  'tb4b-c9-hundredths': {
    ex: ['Place value', 'Write 5 ones, 3 hundredths as a decimal.', [
      ['kai', 'No tenths: write 0.', '5 . 0 3'],
      ['jessie', 'The decimal is 5.03.', '5 + 0.03 = 5.03'],
    ]],
    wo: ['Fill the empty tenths', ['5 ones, 3 hundredths = 5.3!', '5.3', 'that is 3 tenths'], ['Write 0 in the tenths.', '5.03'], 'Hundredths are *two places* after the point.'],
  },
  'tb4b-c9-thousandths': {
    ex: ['Grams to kilograms', 'Write 2 kg 75 g in kg.', [
      ['kai', '75 g = 75 thousandths of a kg.', '75 g = 0.075 kg'],
      ['jessie', 'Add the 2 kg.', '2.075 kg'],
    ]],
  },
  'tb4b-c9-compare': {
    ex: ['Order decimals', 'Order 0.3, 0.29, 0.305 from the *smallest*.', [
      ['kai', 'Write 3 places each.', '0.300, 0.290, 0.305'],
      ['jessie', 'Compare.', '0.29, 0.3, 0.305'],
    ]],
  },
  'tb4b-c9-patterns': {
    ex: ['Continue the pattern', '2.7, 2.8, 2.9, ?', [
      ['kai', 'Each is 0.1 more.', '+0.1'],
      ['jessie', '9 tenths + 1 tenth = 1 one.', '2.9 + 0.1 = 3'],
    ]],
    wo: ['Rename 10 tenths', ['After 2.9 comes 2.10!', '2.10', '2.10 = 2.1'], ['10 tenths make 1 whole.', '2.9 + 0.1 = 3'], 'Rename past 9.'],
  },
  'tb4b-c9-rounding': {
    ex: ['Round money', 'Round $12.68 to the nearest dollar.', [
      ['kai', 'Look at the tenths: 6.', '12.68 → 6'],
      ['jessie', '6 rounds up.', '$12.68 ≈ $13'],
    ]],
  },
  'tb4b-c9-f2d': {
    ex: ['Fraction to decimal', 'Write 3/20 as a decimal.', [
      ['kai', '× 5 to make 100.', '3/20 = 15/100'],
      ['jessie', '15 hundredths.', '0.15'],
    ]],
    wo: ['Do not copy the digits', ['3/20 = 3.20!', '3.20', 'copied digits'], ['Make the denominator 100.', '3/20 = 15/100 = 0.15'], 'Rename to tenths, hundredths or thousandths.'],
  },
  'tb4b-c9-d2f': {
    ex: ['Decimal to fraction', 'Write 0.24 as a fraction in its simplest form.', [
      ['kai', '24 hundredths.', '0.24 = 24/100'],
      ['jessie', 'Divide both by 4.', '24/100 = 6/25'],
    ]],
    wo: ['Simplify fully', ['0.24 = 12/50. Done!', '12/50', 'can still ÷ 2'], ['Keep dividing.', '12/50 = 6/25'], 'Stop when only 1 divides both.'],
  },
  'tb4b-c10-add': {
    ex: ['Add money', '$4.75 + $3.60 = ?', [
      ['kai', 'Hundredths: 5 + 0 = 5.', '5'],
      ['jessie', 'Tenths: 7 + 6 = 13. Carry 1.', '3 tenths'],
      ['pip', 'Ones: 4 + 3 + 1 = 8.', '$8.35'],
    ]],
  },
  'tb4b-c10-sub': {
    ex: ['Subtract with renaming', '8.3 − 4.76 = ?', [
      ['kai', 'Write 8.3 as 8.30.', '8.30 − 4.76'],
      ['jessie', 'Rename and subtract.', '= 3.54'],
    ], 'Check: 3.54 + 4.76 = *8.30* ✓'],
    wo: ['Fill in the zero', ['8.3 − 4.76: 6 − nothing = 6!', '4.46', 'empty place'], ['Write 8.30, then rename.', '8.30 − 4.76 = 3.54'], 'Give both numbers the *same places*.'],
  },
  'tb4b-c10-mul': {
    ex: ['Multiply money', '$2.45 × 4 = ?', [
      ['kai', 'Multiply as whole numbers.', '245 × 4 = 980'],
      ['jessie', '2 decimal places.', '$9.80'],
    ], 'Check: $2.50 × 4 = $10, close ✓'],
  },
  'tb4b-c10-div': {
    ex: ['Divide money', '$9.60 ÷ 4 = ?', [
      ['kai', '9 ÷ 4 = 2 R 1. Rename: 16 tenths.', '16 ÷ 4 = 4'],
      ['jessie', '0 hundredths ÷ 4 = 0.', '$2.40'],
    ]],
  },
  'tb4b-c12-squares': {
    ex: ['Area to perimeter', 'A square has an area of 81 cm². Find its perimeter.', [
      ['kai', 'Which number times itself is 81?', '9 × 9 = 81'],
      ['jessie', '4 sides of 9 cm.', '4 × 9 = 36 cm'],
    ]],
    wo: ['Side from area: square root', ['Area 64 cm², so side = 64 ÷ 4 = 16!', '16 cm', 'used perimeter rule'], ['Side × side = 64.', '8 × 8 = 64 → 8 cm'], '*Area*: side × side. *Perimeter*: 4 × side.'],
  },
  'tb4b-c12-rects': {
    ex: ['Area to perimeter', 'A rectangle has an area of 54 cm² and a length of 9 cm. Find its perimeter.', [
      ['kai', 'Breadth = area ÷ length.', '54 ÷ 9 = 6'],
      ['jessie', 'Go all the way round.', '2 × (9 + 6) = 30 cm'],
    ]],
  },
  'tb4b-c12-perimeter': {
    ex: ['An L-shape', 'An L-shape fits in a 10 cm by 7 cm rectangle. Find its perimeter.', [
      ['kai', 'The steps move sides out to the rectangle.', 'same as 10 by 7'],
      ['jessie', 'Perimeter of the rectangle.', '2 × (10 + 7) = 34 cm'],
    ]],
    wo: ['Find the missing sides', ['I added the 4 labelled sides.', '22 cm', 'missed 2 sides'], ['An L-shape has 6 sides.', 'add all 6 sides'], 'Count every side before adding.'],
  },
  'tb4b-c12-area': {
    ex: ['Split an L-shape', 'An L-shape: a 6 × 4 rectangle and a 3 × 2 rectangle. Find its area.', [
      ['kai', 'Area A.', '6 × 4 = 24'],
      ['jessie', 'Area B.', '3 × 2 = 6'],
      ['pip', 'Add the parts.', '24 + 6 = 30 cm²'],
    ]],
    wo: ['Do not multiply all the sides', ['Area = 6 × 4 × 3 × 2!', '144 cm²', 'not a rectangle'], ['Split into rectangles, then add.', '24 + 6 = 30 cm²'], 'Area of each rectangle, *then add*.'],
  },
  'tb4b-c13-solids': {
    ex: ['Count a pyramid', 'A square pyramid: faces, edges, vertices?', [
      ['kai', '1 square base + 4 triangles.', '5 faces'],
      ['jessie', '4 base edges + 4 sloping edges.', '8 edges'],
      ['pip', '4 base corners + the apex.', '5 vertices'],
    ]],
    wo: ['Prism or pyramid?', ['It has a triangle face, so it is a pyramid!', 'pyramid', 'two triangle bases'], ['Two identical bases: a prism.', 'triangular prism'], 'A pyramid has *one* base and meets at a point.'],
  },
  'tb4b-c13-drawing': {
    ex: ['Draw a cuboid', 'Draw a 3 × 2 × 2 cuboid on isometric dot paper.', [
      ['kai', 'Draw the front face: 3 across, 2 up.', 'front 3 × 2'],
      ['jessie', 'Slope back 2 dots for the depth.', 'depth 2'],
    ]],
    wo: ['Keep upright edges upright', ['I made every edge slant.', 'all slanted', 'not vertical'], ['Vertical edges go straight up.', 'vertical stays vertical'], 'Only the *other* edges slope.'],
  },
  'tb4b-c13-nets': {
    ex: ['Which solid?', 'A net has 1 square and 4 triangles. What solid does it make?', [
      ['kai', 'One base: a square.', 'square base'],
      ['jessie', 'Triangles meet at a point.', 'square pyramid'],
    ]],
  },
  'tb4b-c14-lines': {
    ex: ['Count the lines', 'How many lines of symmetry has the letter H?', [
      ['kai', 'Fold up and down: halves match.', 'vertical line'],
      ['jessie', 'Fold across: halves match.', 'horizontal line'],
    ], 'H has *2* lines of symmetry.'],
  },
  'tb4b-c14-complete': {
    ex: ['Complete the shape', 'A shaded square is 3 squares left of the line, 1 down. Where is its partner?', [
      ['kai', 'Same distance, other side.', '3 squares right'],
      ['jessie', 'Same row.', '1 down'],
    ]],
    wo: ['Mirror, do not copy', ['I copied the half next to it.', 'same way round', 'not flipped'], ['Flip it over the line.', 'mirror image'], 'Each point is the *same distance* from the line.'],
  },
}
