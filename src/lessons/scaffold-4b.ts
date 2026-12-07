import type { Scaffolds } from './teach-scaffold'

/** Find out more for Textbook 4B, chapters 9 to 14. */
export const SC_4B: Scaffolds = {
  'tb4b-c9-tenths/t-chk': [
    [['Tenths go just after the point.', 'There are no ones: write 0 before the point.', '7 tenths = *0.7*.'], ['7.0 is 7 ones.', 'Yes! 7 in the tenths place.', '0.07 is 7 hundredths.'], '7 tenths as a decimal.'],
    [['Ones first: 2.', 'Then the point, then the tenths: 9.', '2 ones 9 tenths = *2.9*.'], ['Yes! 2 point 9.', '29 has no point. That is 29 ones.', '0.29 puts the 2 in the tenths.'], '2 ones and 9 tenths as a decimal.'],
    [['1 whole = 10 tenths.', '1.6 = 1 one and 6 tenths.', '10 + 6 = *16* tenths.'], ['6 forgets the tenths in the 1 whole.', 'Yes! 10 + 6 = 16.', '160 is the number of hundredths.'], 'How many tenths are in 1.6.'],
  ],
  'tb4b-c9-hundredths/h-chk': [
    [['Hundredths are the second place after the point.', 'No ones, no tenths: write 0.0.', '6 hundredths = *0.06*.'], ['0.6 is 6 tenths.', 'Yes! The 6 is in the second place.', '6.00 is 6 ones.'], '6 hundredths as a decimal.'],
    [['4.58: ones 4, tenths 5, hundredths 8.', 'The 8 is in the hundredths place.', 'It is worth *0.08*.'], ['8 is just the digit.', '0.8 would be the tenths place.', 'Yes! 8 hundredths.'], 'What the 8 in 4.58 is worth.'],
    [['3 ones, 2 tenths, 7 hundredths.', 'Write them in order after the point.', '= *3.27*.'], ['Yes! 3 point 2 7.', '3.207 puts the 7 in the thousandths.', '32.7 moves the 3 into the tens.'], 'The total of 3 + 0.2 + 0.07.'],
  ],
  'tb4b-c9-thousandths/th-chk': [
    [['Thousandths take three places after the point.', '45 thousandths: write it as 045.', '= *0.045*.'], ['0.45 is 45 hundredths.', 'Yes! Three places: 0.045.', '4.5 is 4 and a half.'], '45 thousandths as a decimal.'],
    [['1.247: tenths 2, hundredths 4, thousandths 7.', 'The 7 is in the third place.', 'It is worth *0.007*.'], ['0.7 would be the tenths place.', '0.07 would be the hundredths place.', 'Yes! 7 thousandths.'], 'What the 7 in 1.247 is worth.'],
    [['1 kg = 1000 g.', '60 g = 60 thousandths = 0.060 kg.', '5 kg 60 g = *5.06 kg*.'], ['5.6 kg is 5 kg 600 g.', 'Yes! 5.060 = 5.06.', '5.006 kg is 5 kg 6 g.'], '5 kg 60 g in kg.'],
  ],
  'tb4b-c9-compare/dc-chk': [
    [['Line up the points. Write 0.5 as 0.50.', 'Compare tenths: 5 > 4.', 'So *0.5* is greater.'], ['Yes! 5 tenths beats 4 tenths.', '0.48 has more digits, but fewer tenths.'], 'The greater decimal.'],
    [['Ones are equal: 3.', 'Tenths: 0 and 1.', '0 < 1, so 3.09 *<* 3.1.'], ['> says 3.09 is greater. Its tenths digit is smaller.', 'Yes! 3.09 is less than 3.10.', 'They are not equal: 3.09 ≠ 3.10.'], 'Which sign goes between 3.09 and 3.1.'],
    [['Write each with 3 places: 1.050, 1.500, 1.055.', 'Compare: 1.500 > 1.055 > 1.050.', 'Greatest first: *1.5, 1.055, 1.05*.'], ['Yes! Greatest first.', '1.055 is not greater than 1.5.', 'This is smallest first.'], 'The decimals in order from the greatest.'],
  ],
  'tb4b-c9-patterns/dp-chk': [
    [['0.1 less: take 1 from the tenths.', '4.05 has 0 tenths. Rename 1 one as 10 tenths.', '10 − 1 = 9 tenths: *3.95*.'], ['Yes! Rename, then subtract.', '4.04 takes 0.01.', '4.95 adds 0.9.'], '0.1 less than 4.05.'],
    [['0.01 more: add 1 to the hundredths.', '99 + 1 = 100 hundredths = 1 whole.', '6.99 + 0.01 = *7*.'], ['6.100 writes 100 in the hundredths. Rename instead.', 'Yes! It renames all the way to 7.', '6.910 is not 0.01 more.'], '0.01 more than 6.99.'],
    [['Each number is 0.1 less.', '0.7 − 0.1 = 0.6.', 'The next number is *0.6*.'], ['Yes! Subtract 0.1.', '0.06 is 6 hundredths.', '0.5 skips a step.'], 'The next number in the pattern.'],
  ],
  'tb4b-c9-rounding/dr-chk': [
    [['Nearest whole: look at the tenths digit.', '7.52 has tenths digit 5.', '5 rounds up: *8*.'], ['7 rounds down. 5 rounds up.', 'Yes! 5 rounds up.', '7.5 is rounded to 1 decimal place, not a whole number.'], '7.52 to the nearest whole number.'],
    [['1 decimal place: look at the hundredths.', '0.648 has hundredths digit 4.', '4 < 5, round down: *0.6*.'], ['Yes! 0.648 is nearer 0.6.', '0.7 rounds up. 4 rounds down.', '0.65 is 2 decimal places.'], '0.648 to 1 decimal place.'],
    [['2 decimal places: look at the thousandths.', '4.705 has thousandths digit 5.', 'Round up: 4.70 → *4.71*.'], ['4.70 rounds down. 5 rounds up.', 'Yes! 5 rounds up.', '4.7 has only 1 decimal place.'], '4.705 to 2 decimal places.'],
  ],
  'tb4b-c9-f2d/fd-chk': [
    [['Make the denominator 10.', '1/2 = 5/10.', '5 tenths = *0.5*.'], ['0.2 just copies the 2.', 'Yes! 1/2 = 0.5.', '1.2 copies both digits.'], '1/2 as a decimal.'],
    [['Make the denominator 100: × 25.', '3/4 = 75/100.', '75 hundredths = *0.75*.'], ['0.34 just copies the digits.', 'Yes! 3/4 = 0.75.', '0.43 copies the digits the other way.'], '3/4 as a decimal.'],
    [['20 × 5 = 100.', '9/20 = 45/100.', '= *0.45*.'], ['Yes! 45 hundredths.', '0.92 just copies the digits.', '0.09 forgets to multiply the numerator.'], '9/20 as a decimal.'],
  ],
  'tb4b-c9-d2f/df-match': ['how: Read the decimal as tenths, hundredths or thousandths, then simplify.', '0.8 = 8/10. ÷ 2: *4/5*.', '0.35 = 35/100. ÷ 5: *7/20*.', '0.125 = 125/1000. ÷ 125: *1/8*.', '2.75 = 2 and 75/100. ÷ 25: *2 3/4*.'],
  'tb4b-c9-d2f/df-chk': [
    [['0.8 = 8 tenths = 8/10.', 'Divide top and bottom by 2.', '8/10 = *4/5*.'], ['8/10 is right but not simplest.', 'Yes! 4/5.', '1/8 flips the digits.'], '0.8 as a fraction in simplest form.'],
    [['Keep the 2 wholes.', '0.75 = 75/100 = 3/4.', '2.75 = *2 3/4*.'], ['Yes! 2 and 3/4.', '2 7/5 copies the digits.', '27/5 = 5 2/5.'], '2.75 as a mixed number.'],
  ],
  'tb4b-c10-add/da-chk': [
    [['Line up the points.', 'Hundredths 2 + 5 = 7. Tenths 7 + 1 = 8. Ones 4 + 1 = 5.', 'The answer is *5.87*.'], ['Yes! No renaming needed.', '5.77 adds the tenths wrongly.', '6.87 adds an extra one.'], 'The answer to 4.72 + 1.15.'],
    [['Hundredths: 8 + 7 = 15. Write 5, carry 1 tenth.', 'Tenths: 6 + 5 + 1 = 12. Write 2, carry 1 one.', 'The answer is *1.25*.'], ['Yes! Rename twice.', '0.115 writes 11 in the tenths. Rename.', '1.15 forgets the carried tenth.'], 'The answer to 0.68 + 0.57.'],
    [['Write 12.4 as 12.40.', 'Line up: 12.40 + 3.86.', '= *16.26*.'], ['Yes! The points line up.', '12.79 lines up the last digits.', '15.26 forgets the carried one.'], 'The answer to 12.4 + 3.86.'],
  ],
  'tb4b-c10-sub/ds-chk': [
    [['Tenths: 8 − 5 = 3.', 'Ones: 6 − 2 = 4.', 'The answer is *4.3*.'], ['Yes! 4.3.', '4.03 puts the 3 in the hundredths.', '3.3 subtracts the ones wrongly.'], 'The answer to 6.8 − 2.5.'],
    [['Write 7.2 as 7.20.', 'Hundredths: rename, 10 − 5 = 5. Tenths: rename, 11 − 4 = 7. Ones: 6 − 3 = 3.', 'The answer is *3.75*.'], ['Yes! Check: 3.75 + 3.45 = 7.20.', '4.25 subtracts the smaller digit from the bigger.', '3.85 forgets one renaming.'], 'The answer to 7.2 − 3.45.'],
    [['Write 10 as 10.00.', 'Rename across the zeros: 9 ones, 9 tenths, 10 hundredths.', '10.00 − 0.65 = *9.35*.'], ['Yes! Check: 9.35 + 0.65 = 10.', '9.45 forgets a renaming.', '10.35 adds the digits.'], 'The answer to 10 − 0.65.'],
  ],
  'tb4b-c10-word1/dw1-chk': [
    [['Left = 3 m − the piece cut off.', 'Write 3 as 3.00.', '3.00 − 1.35 = *1.65 m*.'], ['Yes! 1.65 m left.', '2.35 m subtracts 1 and 0.35 wrongly.', '1.75 m forgets a renaming.'], 'How much ribbon is left.'],
    [['More water: add.', 'Write 4.6 as 4.60.', '4.60 + 2.75 = *7.35 ℓ*.'], ['Yes! 7.35 ℓ.', '6.35 ℓ forgets the carried one.', '7.21 ℓ lines up the last digits.'], 'How much water there is now.'],
  ],
  'tb4b-c10-mul/dm-chk': [
    [['16 × 4 = 64.', '1.6 has 1 decimal place.', 'So the answer is *6.4*.'], ['Yes! 1 decimal place.', '64 forgets the point.', '0.64 has 2 decimal places.'], 'The answer to 1.6 × 4.'],
    [['25 × 8 = 200.', '0.25 has 2 decimal places: 2.00.', 'The answer is *2*.'], ['Yes! 2.00 = 2.', '20 puts the point one place wrong.', '0.2 puts the point one place wrong.'], 'The answer to 0.25 × 8.'],
    [['307 × 6 = 1842.', '3.07 has 2 decimal places.', 'The answer is *18.42*.'], ['Yes! Check: 3 × 6 = 18.', '18.042 adds a place.', '184.2 has only 1 decimal place.'], 'The answer to 3.07 × 6.'],
  ],
  'tb4b-c10-div/dd-chk': [
    [['8 ones ÷ 4 = 2.', '4 tenths ÷ 4 = 1 tenth.', 'The answer is *2.1*.'], ['Yes! Check: 2.1 × 4 = 8.4.', '21 forgets the point.', '2.01 puts the 1 in the hundredths.'], 'The answer to 8.4 ÷ 4.'],
    [['3 ÷ 8 = 0 ones. 36 tenths ÷ 8 = 4 R 4.', 'Add a zero: 40 hundredths ÷ 8 = 5.', 'The answer is *0.45*.'], ['Yes! Check: 0.45 × 8 = 3.6.', '4.5 puts the point in the wrong place.', '0.405 adds an extra 0.'], 'The answer to 3.6 ÷ 8.'],
    [['10 ÷ 3 = 3.333…', 'To 2 decimal places, look at the third: 3.', '3 < 5, round down: *3.33*.'], ['Yes! 3.333 rounds down.', '3.3 has only 1 decimal place.', '3.34 rounds up. 3 rounds down.'], '10 ÷ 3 to 2 decimal places.'],
  ],
  'tb4b-c10-word2/dw2-chk': [
    [['3 books: $7.85 × 3.', '785 × 3 = 2355.', '2 decimal places: *$23.55*.'], ['Yes! $23.55.', '$21.55 forgets a carried 2.', '$23.45 multiplies the tenths wrongly.'], 'How much 3 books cost.'],
    [['Each gets $14.70 ÷ 6.', '14 ÷ 6 = 2 R 2. 27 tenths ÷ 6 = 4 R 3. 30 hundredths ÷ 6 = 5.', 'Each gets *$2.45*.'], ['Yes! Check: 2.45 × 6 = 14.70.', '$2.40 stops before the last step.', '$2.54 swaps the digits.'], 'How much each person gets.'],
  ],
  'tb4b-c11-pie/pc-tf': [
    [['Car takes a quarter of the circle.', '1/4 of 40 = 10 pupils.', '10 out of 40 = 1/4. True.']],
    [['Walk: 1/8 of the circle. MRT: 1/8 of the circle.', 'The sectors are the same size.', 'Both are 5 pupils. False.'], 'As many pupils walk as take the MRT: *5 each*.'],
    [['Bus 1/2, car 1/4, walk 1/8, MRT 1/8.', '1/2 + 1/4 = 3/4. 1/8 + 1/8 = 1/4.', '3/4 + 1/4 = 1. True.']],
  ],
  'tb4b-c11-pie/pc-chk': [
    [['The whole circle is 200 people.', '1/4 of 200 = 200 ÷ 4.', '= *50* people.'], ['Yes! 200 ÷ 4 = 50.', '25 is 1/8 of 200.', '100 is 1/2 of 200.'], 'How many people the sector shows.'],
    [['The whole circle is 1.', '1 − 1/2 = 1/2. 1/2 − 1/4 = 1/4.', 'The rest is *1/4*.'], ['Yes! 1/4 is left.', '1/3 does not fit with halves and quarters.', '3/4 is the part already used.'], 'What fraction of the circle is left.'],
  ],
  'tb4b-c12-squares/sq-chk': [
    [['A square has 4 equal sides.', 'Perimeter 28 m: 28 ÷ 4.', 'Each side is *7 m*.'], ['Yes! 4 × 7 = 28.', '14 m halves the perimeter. A square has 4 sides.', '4 m is the number of sides.'], 'The length of each side.'],
    [['Area = side × side.', 'Which number times itself is 64? 8 × 8.', 'Each side is *8 cm*.'], ['Yes! 8 × 8 = 64.', '16 cm: 16 × 16 = 256.', '32 cm halves the area.'], 'The length of each side.'],
    [['10 × 10 = 100, so each side is 10 m.', 'Perimeter: 4 sides of 10 m.', '4 × 10 = *40 m*.'], ['Yes! 4 × 10 = 40.', '25 m divides the area by 4.', '10 m is just one side.'], 'The perimeter of the square.'],
  ],
  'tb4b-c12-rects/rs-chk': [
    [['Area = length × breadth.', 'Length = area ÷ breadth.', '72 ÷ 6 = *12 m*.'], ['Yes! 12 × 6 = 72.', '66 m subtracts.', '30 m is not a factor pair with 6.'], 'The length of the rectangle.'],
    [['Half the perimeter: 40 ÷ 2 = 20 cm.', 'That is length + breadth.', 'Breadth = 20 − 12 = *8 cm*.'], ['Yes! Check: 2 × (12 + 8) = 40.', '28 cm takes 12 from the whole perimeter.', '16 cm takes 2 lengths from 40 and stops.'], 'The breadth of the rectangle.'],
  ],
  'tb4b-c12-perimeter/cp-chk': [
    [['Cutting a corner moves two sides inwards.', 'The steps add up to the same lengths as before.', 'Perimeter = 4 × 5 = *20 cm*.'], ['Yes! Nothing is lost going round.', '16 cm takes away the cut sides.', '24 cm adds the cut sides twice.'], 'The perimeter of the cut square.'],
  ],
  'tb4b-c12-area/ca-chk': [
    [['Whole rectangle: 10 × 4 = 40 cm².', 'Piece cut out: 3 × 2 = 6 cm².', '40 − 6 = *34 cm²*.'], ['Yes! Take away the cut piece.', '40 cm² forgets the cut piece.', '46 cm² adds the cut piece.'], 'The area of the figure.'],
  ],
  'tb4b-c12-word/aw-chk': [
    [['Room: 6 × 5 = 30 m².', 'Rug: 3 × 2 = 6 m².', 'Not covered: 30 − 6 = *24 m²*.'], ['Yes! Take the rug away.', '36 m² adds.', '22 m² adds the sides, not the areas.'], 'The area not covered by the rug.'],
    [['Lace goes round the edge: perimeter.', '2 × (2 + 3).', '= *10 m*.'], ['Yes! 2 + 3 + 2 + 3 = 10.', '6 m is the area, in m².', '5 m goes round only half the edge.'], 'How much lace goes round the cloth.'],
  ],
  'tb4b-c13-solids/so-chk': [
    [['A triangular prism has 2 triangle bases.', 'They are joined by 3 rectangles.', '2 + 3 = *5* faces.'], ['Yes! 2 triangles + 3 rectangles.', '6 is a cuboid.', '9 is the number of edges.'], 'How many faces a triangular prism has.'],
    [['A pyramid has one base.', 'The side faces meet at the apex.', 'So they are *triangles*.'], ['Rectangles join the two bases of a prism.', 'Yes! They meet at a point.', 'Squares can be a base, but not the side faces.'], 'The shape of a pyramid’s side faces.'],
    [['Two identical bases joined by rectangles: a prism.', 'It is named after its base: a hexagon.', 'So it is a *hexagonal prism*.'], ['A pyramid has only one base.', 'Yes! A prism with hexagon bases.', 'A cube has square faces.'], 'The name of the solid.'],
  ],
  'tb4b-c13-drawing/iso-chk': [
    [['On isometric paper, the dots make triangles.', 'Some edges slope left and right.', 'Only the *vertical edges* stay straight up and down.'], ['Yes! Vertical edges stay vertical.', 'The other edges slope.', 'Vertical edges stay straight.'], 'Which edges stay upright.'],
    [['One layer: 2 × 2 = 4 cubes.', 'There are 2 layers.', '2 × 4 = *8* cubes.'], ['6 is the number of faces.', 'Yes! 2 layers of 4.', '4 is just one layer.'], 'How many unit cubes are in the big cube.'],
  ],
  'tb4b-c13-nets/nt-chk': [
    [['A net folds into the solid.', 'Each face of the solid is one shape in the net.', 'A cube has 6 faces, so *6*.'], ['4 squares cannot close a cube.', 'Yes! One square for each face.', '8 is the number of vertices.'], 'How many faces the net of a cube has.'],
    [['2 triangles are the bases.', '3 rectangles join them.', 'That is a *triangular prism*.'], ['Yes! Triangle bases and rectangle sides.', 'A square pyramid has 1 square and 4 triangles.', 'A cuboid has 6 rectangles.'], 'Which solid this net makes.'],
  ],
  'tb4b-c14-lines/sy-tf': [
    [['Draw a line straight down the middle of A.', 'Fold along it.', 'The two halves match. True.']],
    [['Try folding F up and down: the arms are on one side.', 'Try folding it across: the top and bottom differ.', 'No fold matches. False.'], 'The letter F has *no* line of symmetry.'],
    [['Fold a rectangle up and down: the halves match.', 'Fold it across: they match.', 'Fold along a diagonal: the corners do not meet. False.'], 'A rectangle has *2* lines of symmetry.'],
  ],
  'tb4b-c14-complete/sc-chk': [
    [['The mirror half is the same distance away.', 'It is on the other side of the line.', 'So its partner is *2 squares right*.'], ['Yes! Same distance, other side.', '2 squares left is the square itself.', 'On the line would be 0 squares away.'], 'Where the partner square goes.'],
    [['All 3 sides of an equilateral triangle are equal.', 'A line from each corner to the middle of the opposite side folds it exactly.', 'So it has *3* lines.'], ['1 is an isosceles triangle.', 'Yes! One from each corner.', 'It does have lines of symmetry.'], 'How many lines of symmetry an equilateral triangle has.'],
  ],
}
