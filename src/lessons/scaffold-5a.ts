import type { Scaffolds } from './teach-scaffold'

/** Find out more for Textbook 5A, chapters 1 to 6. */
export const SC_5A: Scaffolds = {
  'tb5a-c1-numbers/n-chk': [
    [['6 703 215: millions 6, hundred thousands 7, ten thousands 0, thousands 3.', 'The 7 is in the hundred thousands place.', '7 hundred thousands = *700 000*'], ['7000 would be the value of a 7 in the thousands place.', 'The 7 is in the hundred thousands place, so its value is 700 000.', '70 000 would be the value of a 7 in the ten thousands place.'], 'The value of the digit 7 in 6 703 215.'],
    [['5 000 000 is 5 millions. 30 000 is 3 ten thousands. 8 is 8 ones.', 'Write 0 in every other place: hundred thousands, thousands, hundreds and tens.', '5 000 000 + 30 000 + 8 = *5 030 008*'], ['5 millions, 0 hundred thousands, 3 ten thousands, 0 thousands, 0 hundreds, 0 tens and 8 ones make 5 030 008.', '5 300 008 puts the 3 in the hundred thousands place. 30 000 is 3 ten thousands.', '530 008 has no millions place. 5 000 000 is 5 millions.'], 'The answer to 5 000 000 + 30 000 + 8.'],
    [['1 million = 1 000 000', '1000 × 1000 = 1 000 000 || 1000 thousands', 'So *1000* thousands make 1 million.'], ['100 thousands is 100 000.', '1000 × 1000 = 1 000 000.', '10 000 thousands is 10 000 000, which is 10 million.'], 'How many thousands make 1 million.'],
  ],
  'tb5a-c2-mul10/m10-chk': [
    [['Multiplying by 100 moves every digit 2 places to the left.', '67 × 100 = *6700*'], ['670 is 67 × 10.', 'Each digit moves 2 places left: 67 × 100 = 6700.', '67 000 is 67 × 1000.'], 'The answer to 67 × 100.'],
    [['Multiplying by 1000 moves every digit 3 places to the left.', '408 × 1000 = *408 000*'], ['Each digit moves 3 places left: 408 × 1000 = 408 000.', '40 800 is 408 × 100.', '4 080 000 is 408 × 10 000.'], 'The answer to 408 × 1000.'],
    [['To undo × 10, divide by 10.', '5930 ÷ 10 = *593* || every digit moves 1 place to the right', 'Check: 593 × 10 = 5930.'], ['Check: 593 × 10 = 5930.', '59 300 multiplies by 10 again instead of undoing it.', '5930 × 10 = 59 300, not 5930.'], 'The missing number.'],
  ],
  'tb5a-c2-multens/mt-chk': [
    [['30 = 3 × 10', '52 × 3 = 156 || multiply by 3', '156 × 10 = *1560* || then multiply by 10'], ['52 × 30 = 52 × 3 × 10 = 1560.', '156 forgets to multiply by 10.', '15 600 multiplies by 100, not 10.'], 'The answer to 52 × 30.'],
    [['600 = 6 × 100', '18 × 6 = 108 || multiply by 6', '108 × 100 = *10 800* || then multiply by 100'], ['18 × 600 = 18 × 6 × 100 = 10 800.', '1080 multiplies by 10, not 100.', '108 000 multiplies by 1000, not 100.'], 'The answer to 18 × 600.'],
    [['8000 = 8 × 1000', '7 × 8 = 56 || multiply by 8', '56 × 1000 = *56 000* || then multiply by 1000'], ['7 × 8000 = 7 × 8 × 1000 = 56 000.', '5600 multiplies by 100, not 1000.', '560 000 multiplies by 10 000, not 1000.'], 'The answer to 7 × 8000.'],
  ],
  'tb5a-c2-div10/d10-chk': [
    [['Dividing by 100 moves every digit 2 places to the right.', '8400 ÷ 100 = *84*'], ['Each digit moves 2 places right: 8400 ÷ 100 = 84.', '840 is 8400 ÷ 10.', '8.4 is 8400 ÷ 1000.'], 'The answer to 8400 ÷ 100.'],
    [['Dividing by 1000 moves every digit 3 places to the right.', '750 000 ÷ 1000 = *750*'], ['Each digit moves 3 places right: 750 000 ÷ 1000 = 750.', '7500 is 750 000 ÷ 100.', '75 is 750 000 ÷ 10 000.'], 'The answer to 750 000 ÷ 1000.'],
    [['To undo ÷ 10, multiply by 10.', '406 × 10 = *4060* || every digit moves 1 place to the left', 'Check: 4060 ÷ 10 = 406.'], ['Check: 4060 ÷ 10 = 406.', '40.6 divides by 10 again instead of undoing it.', '40 600 is 406 × 100.'], 'The missing number.'],
  ],
  'tb5a-c2-divtens/dt-chk': [
    [['Dividing by 70 is the same as dividing by 10, then by 7.', '5600 ÷ 10 = 560', '560 ÷ 7 = *80*'], ['Check: 80 × 70 = 5600.', '8 is 5600 ÷ 700, not ÷ 70.', '800 is 5600 ÷ 7. Divide by 10 as well.'], 'The answer to 5600 ÷ 70.'],
    [['Dividing by 300 is the same as dividing by 100, then by 3.', '24 000 ÷ 100 = 240', '240 ÷ 3 = *80*'], ['Check: 80 × 300 = 24 000.', '800 is 24 000 ÷ 30, not ÷ 300.', '8 is 24 000 ÷ 3000, not ÷ 300.'], 'The answer to 24 000 ÷ 300.'],
    [['Dividing by 9000 is the same as dividing by 1000, then by 9.', '63 000 ÷ 1000 = 63', '63 ÷ 9 = *7*'], ['Check: 7 × 9000 = 63 000.', '70 is 63 000 ÷ 900, not ÷ 9000.', '700 is 63 000 ÷ 90, not ÷ 9000.'], 'The answer to 63 000 ÷ 9000.'],
  ],
  'tb5a-c2-order/oo-chk': [
    [['8 + 6 × 5', '= 8 + 30 || multiply before adding', '= *38*'], ['70 adds first: (8 + 6) × 5. Multiply before adding.', 'Multiply first: 8 + 30 = 38.', '19 adds all three numbers. 6 × 5 means multiply.'], 'The answer to 8 + 6 × 5.'],
    [['36 ÷ 4 − 2 × 3', '= 9 − 6 || divide and multiply before subtracting', '= *3*'], ['Divide and multiply first: 9 − 6 = 3.', '21 works from left to right without the rule: 36 ÷ 4 = 9, 9 − 2 = 7, 7 × 3 = 21.', '15 adds 9 and 6. The sign between them is −.'], 'The answer to 36 ÷ 4 − 2 × 3.'],
    [['45 − 15 + 10', '= 30 + 10 || only + and −: work from left to right', '= *40*'], ['20 adds 15 + 10 first. With only + and −, work from left to right.', 'From left to right: 30 + 10 = 40.', '30 forgets to add the 10.'], 'The answer to 45 − 15 + 10.'],
  ],
  'tb5a-c2-brackets/br-match': ['how: Work out the brackets first, then × and ÷, then + and −.', '(8 + 6) × 5 = 14 × 5 = *70*', '8 + 6 × 5 = 8 + 30 = *38*', '48 ÷ (4 + 2) = 48 ÷ 6 = *8*', '48 ÷ 4 + 2 = 12 + 2 = *14*'],
  'tb5a-c2-brackets/br-chk': [
    [['100 − (25 + 15) × 2', '= 100 − 40 × 2 || brackets first', '= 100 − 80 || then multiply', '= *20*'], ['Brackets, then ×, then −: 100 − 80 = 20.', '150 is not the answer. Brackets first: 40, then 40 × 2 = 80, then 100 − 80 = 20.', '120 subtracts before multiplying: (100 − 40) × 2. Multiply first.'], 'The answer to 100 − (25 + 15) × 2.'],
    [['(9 − 3) × (2 + 5)', '= 6 × 7 || work out both brackets first', '= *42*'], ['Both brackets first: 6 × 7 = 42.', '20 is not the answer. Work out both brackets first: 6 × 7 = 42.', '13 adds 6 and 7. The sign between the brackets is ×.'], 'The answer to (9 − 3) × (2 + 5).'],
  ],
  'tb5a-c2-word/bw-chk': [
    [['45 rows of 300 seats: multiply.', '45 × 300 = 45 × 3 × 100 || 300 = 3 × 100', '= 135 × 100', '= *13 500*', 'There are 13 500 seats.'], ['45 × 300 = 13 500 seats.', '1350 is 45 × 30.', '135 000 is 45 × 3000.'], 'How many seats there are.'],
    [['Share $84 000 equally among 400 workers: divide by 400.', '$84 000 ÷ 100 = $840 || divide by 100', '$840 ÷ 4 = $210 || then divide by 4', 'Each worker gets *$210*.'], ['Check: $210 × 400 = $84 000.', '$21 divides by 4000, not 400.', '$2100 divides by 40, not 400.'], 'How much each worker gets.'],
  ],
  'tb5a-c3-fracdiv/fd-chk': [
    [['A division can be written as a fraction: the number being divided goes on top.', '3 ÷ 5 = *3/5*'], ['3 shared equally by 5 gives 3/5 each.', '5/3 turns the fraction upside down. That is 5 ÷ 3.', '1 2/3 is 5 ÷ 3, not 3 ÷ 5.'], 'The answer to 3 ÷ 5.'],
    [['7 ÷ 2 = 7/2 || the number being divided goes on top', '7 ÷ 2 = 3 R 1 || 3 wholes, with 1 half left over', '7/2 = *3 1/2*'], ['2/7 turns the fraction upside down. That is 2 ÷ 7.', '3 wholes and 1 half make 3 1/2.', '3 1/7 puts 7 as the denominator. The remainder is out of 2.'], 'The answer to 7 ÷ 2.'],
    [['Share 4 ℓ equally among 5 friends: 4 ÷ 5.', '4 ℓ ÷ 5 = *4/5 ℓ* || the number being divided goes on top'], ['Each friend gets 4/5 ℓ, less than 1 ℓ.', '5/4 ℓ is more than 1 ℓ each. There is not enough water.', '1 ℓ each would need 5 ℓ. There are only 4 ℓ.'], 'How much each friend gets.'],
  ],
  'tb5a-c3-fracdec/fe-chk': [
    [['Make the denominator 10.', '2/5 = (2 × 2)/(5 × 2) = 4/10', '4/10 = *0.4* || 4 tenths'], ['0.25 is 1/4, not 2/5.', '2/5 = 4/10 = 0.4.', '2.5 is 5 ÷ 2, not 2 ÷ 5.'], '2/5 as a decimal.'],
    [['7/8 = 7 ÷ 8. Write 7 as 7.000.', '70 tenths ÷ 8 = 8 R 6 || 8 tenths', '60 hundredths ÷ 8 = 7 R 4 || 7 hundredths', '40 thousandths ÷ 8 = 5 || 5 thousandths', '7/8 = *0.875*'], ['7 ÷ 8 = 0.875.', '0.78 copies the digits. It is not 7 ÷ 8.', '0.87 stops too early. There is still a remainder of 4.'], '7/8 as a decimal.'],
    [['5/6 = 5 ÷ 6 = 0.833… || the 3s go on and on', 'To round to 2 decimal places, look at the third decimal place: 3.', '0.833… ≈ *0.83* || 3 is less than 5: round down'], ['0.833… rounds down to 0.83.', '0.56 copies the digits. It is not 5 ÷ 6.', '0.86 is not 5 ÷ 6 rounded. 5 ÷ 6 = 0.833….'], '5/6 correct to 2 decimal places.'],
  ],
  'tb5a-c4-addsub/ms-chk': [
    [['1 + 2 = 3 || add the wholes', '3/4 + 2/4 = 5/4 = 1 1/4 || add the fractions: 1/2 = 2/4', '3 + 1 1/4 = *4 1/4*'], ['5/4 = 1 1/4, so the total is 4 1/4.', '3 4/6 adds the numerators and the denominators.', '3 1/4 forgets the whole in 5/4 = 1 1/4.'], 'The answer to 1 3/4 + 2 1/2.'],
    [['Change to sixths: 5 1/3 − 2 5/6 = 5 2/6 − 2 5/6.', 'We cannot take 5/6 from 2/6. Rename 1 whole as 6/6.', '5 2/6 = 4 8/6 || 6/6 + 2/6 = 8/6', '4 8/6 − 2 5/6 = 2 3/6 || subtract the wholes and the sixths', '2 3/6 = *2 1/2* || simplify'], ['Rename 1 whole, subtract, then simplify: 2 1/2.', '3 1/2 forgets that 1 whole was renamed.', '2 2/3 = 2 4/6. Check the sixths: 8/6 − 5/6 = 3/6.'], 'The answer to 5 1/3 − 2 5/6.'],
    [['Rename 1 whole as 8/8.', '3 = 2 8/8', '2 8/8 − 1 3/8 = *1 5/8* || subtract the wholes and the eighths'], ['1 whole and 5 eighths make 1 5/8.', '2 3/8 is not the answer. Check: 2 3/8 + 1 3/8 = 3 6/8, not 3.', '2 5/8 forgets that 1 whole was renamed.'], 'The answer to 3 − 1 3/8.'],
  ],
  'tb5a-c4-wordas/wa-chk': [
    [['Length left = 4 1/2 m − 1 3/4 m.', '4 1/2 = 4 2/4 || change to quarters', 'We cannot take 3/4 from 2/4. Rename 1 whole as 4/4.', '4 2/4 = 3 6/4', '3 6/4 − 1 3/4 = *2 3/4* || subtract the wholes and the quarters', '*2 3/4 m* of ribbon is left.'], ['Rename 1 whole, then subtract: 2 3/4 m.', '3 1/4 m takes 2/4 from 3/4. Take 3/4 from 2/4 by renaming.', '2 1/4 m is not the answer. Check: 2 1/4 + 1 3/4 = 4, not 4 1/2.'], 'How much ribbon is left.'],
    [['*Altogether* means add the two distances.', '2 2/5 km + 1 1/2 km = 2 4/10 km + 1 5/10 km || change to tenths', '= *3 9/10 km*'], ['2 4/10 + 1 5/10 = 3 9/10 km.', '3 3/7 adds the numerators and the denominators.', '4 1/10 km is 1/5 km too much. 4/10 + 5/10 = 9/10.'], 'How far it is altogether.'],
  ],
  'tb5a-c4-fxw/fw-chk': [
    [['2/3 × 18 means 2/3 of 18.', '18 ÷ 3 = 6 || 1 unit', '2 × 6 = *12* || 2 units'], ['2 units of 6 make 12.', '6 is only 1/3 of 18.', '27 is 18 × 3/2. The fraction is 2/3: divide by 3, then multiply by 2.'], 'The answer to 2/3 × 18.'],
    [['5/8 × 24 means 5/8 of 24.', '24 ÷ 8 = 3 || 1 unit', '5 × 3 = *15* || 5 units'], ['5 units of 3 make 15.', '3 is only 1/8 of 24.', '40 is not the answer. Divide by 8, not by 3: 24 ÷ 8 × 5 = 15.'], 'The answer to 5/8 × 24.'],
    [['3/4 × 5 = (3 × 5)/4 || multiply the numerator by the whole number', '= 15/4', '= *3 3/4* || 15 ÷ 4 = 3 R 3'], ['15/4 = 3 3/4.', '15 forgets to divide by 4.', '3/20 multiplies the denominator by 5. Multiply the numerator.'], 'The answer to 3/4 × 5.'],
  ],
  'tb5a-c4-fxf/ff-chk': [
    [['1/2 × 1/3 = (1 × 1)/(2 × 3) || multiply the numerators and the denominators', '= *1/6*'], ['Half of a third is a sixth.', '2/5 adds the numerators and the denominators. Multiply them.', '1/5 adds the denominators. Multiply them.'], 'The answer to 1/2 × 1/3.'],
    [['3/5 × 5/6 = (3 × 5)/(5 × 6) || multiply the numerators and the denominators', '= 15/30', '= *1/2* || simplify: divide by 15'], ['15/30 = 1/2.', '8/11 adds the numerators and the denominators. Multiply them.', '15/11 adds the denominators. Multiply them.'], 'The answer to 3/5 × 5/6.'],
    [['4/9 × 3/8 = (4 × 3)/(9 × 8) || multiply the numerators and the denominators', '= 12/72', '= *1/6* || simplify: divide by 12'], ['12/72 = 1/6.', '7/17 adds the numerators and the denominators. Multiply them.', '12/9 forgets to multiply the denominators.'], 'The answer to 4/9 × 3/8.'],
  ],
  'tb5a-c4-mxw/mw-chk': [
    [['1 1/2 = 3/2 || change to an improper fraction', '3/2 × 6 = 18/2', '= *9*'], ['18/2 = 9.', '6 1/2 multiplies only the whole number and keeps the 1/2.', '7 is not the answer. 1 1/2 × 6 = 6 + 3 = 9.'], 'The answer to 1 1/2 × 6.'],
    [['3 2/5 = 17/5 || change to an improper fraction', '17/5 × 5 = 85/5', '= *17*'], ['85/5 = 17.', '15 2/5 multiplies only the whole number and keeps the 2/5.', '15 forgets the fraction: 2/5 × 5 = 2.'], 'The answer to 3 2/5 × 5.'],
    [['2 3/4 = 11/4 || change to an improper fraction', '11/4 × 3 = 33/4', '= *8 1/4* || 33 ÷ 4 = 8 R 1'], ['33/4 = 8 1/4.', '6 3/4 multiplies only the whole number and keeps the 3/4.', '6 9/4 has the right value, but 9/4 is improper. Take out the wholes: 8 1/4.'], 'The answer to 2 3/4 × 3.'],
  ],
  'tb5a-c4-word/fwd-chk': [
    [['2/5 × 60 = 24 || beads used first', '60 − 24 = 36 || beads left after that', '1/2 × 36 = 18 || half of the rest is used', '36 − 18 = *18* || beads left at the end'], ['Half of the rest, 36, is 18, so 18 beads are left.', '24 is the number of beads used first.', '12 is not the answer. Half of the rest, 36, is used, which leaves 18.'], 'How many beads are left.'],
    [['2/7 are girls, so 1 − 2/7 = 5/7 are boys.', '5 units = 30', '1 unit = 30 ÷ 5 = 6', '7 units = 7 × 6 = *42* || all the pupils'], ['7 units of 6 make 42 pupils.', '35 adds 30 and 5. The 5 is the number of units.', '105 takes 30 as 2 units. The boys are 5 units.'], 'How many pupils there are.'],
  ],
  'tb5a-c5-bh/bh-tf': [
    [['The height goes from a vertex straight to the base, or the base extended.', 'It meets the base at 90°.', 'So the height is *perpendicular* to the base.']],
    [['In an acute-angled triangle, the height is inside the triangle.', 'In an obtuse-angled triangle, we may need to extend the base.', 'Then the height falls *outside* the triangle.'], 'The height can be *outside* an obtuse-angled triangle.'],
    [['Choose any side as the base.', 'Its height is the perpendicular line from the opposite vertex.', 'So *every side* can be a base.']],
  ],
  'tb5a-c5-area/ta-chk': [
    [['Area = 1/2 × 10 m × 4 m || area of a triangle = 1/2 × base × height', '= *20 m²*'], ['1/2 × 10 × 4 = 20 m².', '40 m² forgets the 1/2. That is the area of the rectangle.', '14 m² adds the base and the height.'], 'The area of the triangle.'],
    [['Area = 1/2 × 9 cm × 6 cm || area of a triangle = 1/2 × base × height', '= *27 cm²*'], ['1/2 × 54 = 27 cm².', '54 cm² forgets the 1/2.', '15 cm² adds the base and the height.'], 'The area of the triangle.'],
    [['1/2 × 12 cm × height = 30 cm² || area of a triangle', '6 cm × height = 30 cm²', 'Height = 30 ÷ 6 = *5 cm*'], ['Check: 1/2 × 12 × 5 = 30.', '2.5 cm forgets the 1/2: 30 ÷ 12 = 2.5.', '18 cm adds 12 and 6.'], 'The height of the triangle.'],
  ],
  'tb5a-c5-composite/tc-chk': [
    [['6 cm × 6 cm = 36 cm² || area of the square', '1/2 × 6 cm × 4 cm = 12 cm² || area of the triangle', '36 cm² + 12 cm² = *48 cm²* || add the two parts'], ['36 + 12 = 48 cm².', '60 cm² forgets the 1/2 for the triangle: 36 + 24.', '40 cm² adds the height, 4 cm, instead of the area of the triangle.'], 'The area of the figure.'],
  ],
  'tb5a-c6-cubic/cu-chk': [
    [['4 × 3 = 12 || one layer of cubes', '12 × 2 = *24* || 2 layers'], ['4 × 3 × 2 = 24 unit cubes.', '9 adds the edges: 4 + 3 + 2.', '12 is only one layer.'], 'How many unit cubes there are.'],
    [['Volume is the amount of space a solid takes up.', 'All the cubes are the same size.', 'More cubes take up more space, so *12 cubes* have more volume.'], ['10 cubes take up less space than 12 cubes.', '12 cubes take up more space than 10 cubes.'], 'Which has the greater volume.'],
  ],
  'tb5a-c6-cm3/cm-tf': [
    [['A dice is small enough to hold.', 'We measure the volume of small things in cubic centimetres.', 'So a dice is measured in *cm³*.']],
    [['A classroom is a very big space.', 'In cm³, the number would be enormous.', 'We measure big spaces in *m³*.'], 'A classroom is measured in *m³*.'],
    [['A swimming pool holds many cubes of water with 1 m edges.', 'We measure big spaces in cubic metres.', 'So a swimming pool is measured in *m³*.']],
  ],
  'tb5a-c6-cm3/cm-chk': [
    [['A shoebox fits in your arms.', 'We measure the volume of small things in cubic centimetres.', 'Use *cm³*.'], ['A shoebox is small, so we use cm³.', 'm³ is for big spaces, like rooms and tanks.'], 'Which unit is best for a shoebox.'],
    [['1 m³ is the space taken up by a cube with 1 m edges.', '5 m³ = 5 × 1 m³', 'So 5 m³ is the space of *5 cubes with 1 m edges*.'], ['m³ uses cubes with 1 m edges.', '5 cubes with 1 cm edges make 5 cm³, not 5 m³.'], 'What 5 m³ means.'],
  ],
  'tb5a-c6-iso/is-chk': [
    [['On isometric paper, the dots make triangles.', 'Edges going backwards are drawn sloping.', 'Only the *vertical edges* stay straight up and down.'], ['Vertical edges are drawn straight up and down.', 'Slanting edges are drawn sloping, not upright.', 'The vertical edges stay straight up and down.'], 'Which edges stay straight up and down.'],
  ],
  'tb5a-c6-views/vw-chk': [
    [['Look straight down on a cube.', 'We see only its top face.', 'The top face is a *square*.'], ['From the top we see one flat face: a square.', 'A view is a flat drawing, not a solid.', 'A cube has no triangle faces.'], 'What a cube looks like from the top.'],
    [['A front view hides the cubes behind the front cubes.', 'Two solids can have different cubes at the back.', 'So *yes*, two different solids can have the same front view.'], ['Hidden cubes at the back do not show in the front view.', 'Cubes at the back are hidden, so two different solids can look the same from the front.'], 'Whether two different solids can have the same front view.'],
  ],
  'tb5a-c6-cuboid/vc-chk': [
    [['Volume = 7 cm × 3 cm × 2 cm || volume of a cuboid = length × breadth × height', '= *42 cm³*'], ['7 × 3 × 2 = 42 cm³.', '12 cm³ adds the edges: 7 + 3 + 2.', '21 cm³ forgets to multiply by the height.'], 'The volume of the cuboid.'],
    [['Volume = 5 m × 5 m × 5 m || volume of a cube = edge × edge × edge', '= *125 m³*'], ['5 × 5 × 5 = 125 m³.', '15 m³ adds the edges: 5 + 5 + 5.', '25 m² is the area of one face, not the volume.'], 'The volume of the cube.'],
    [['Volume of a cube = edge × edge × edge', '3 × 3 × 3 = 27 || find the number that, used 3 times, gives 27', 'Each edge is *3 cm*.'], ['3 × 3 × 3 = 27.', '9 × 9 × 9 = 729, not 27.', '7 × 7 × 7 = 343, not 27.'], 'The length of each edge.'],
  ],
  'tb5a-c6-liquid/lq-chk': [
    [['1 ℓ = 1000 cm³', '2500 cm³ ÷ 1000 = *2.5 ℓ* || cm³ to ℓ: divide by 1000'], ['2500 ÷ 1000 = 2.5.', '25 ℓ is 2500 ÷ 100.', '250 ℓ is 2500 ÷ 10.'], '2500 cm³ in litres.'],
    [['1 ℓ = 1000 cm³', '3.2 × 1000 = *3200 cm³* || ℓ to cm³: multiply by 1000'], ['3.2 × 1000 = 3200.', '320 cm³ is 3.2 × 100.', '32 cm³ is 3.2 × 10.'], '3.2 ℓ in cubic centimetres.'],
  ],
  'tb5a-c6-word/vw2-chk': [
    [['50 cm × 20 cm × 30 cm = 30 000 cm³ || volume of the full tank', '30 000 cm³ ÷ 2 = 15 000 cm³ || half full', '15 000 ÷ 1000 = *15 ℓ* || 1 ℓ = 1000 cm³'], ['15 000 cm³ = 15 ℓ.', '30 ℓ is the full tank. The tank is half full.', '1.5 ℓ divides by 10 000. 1 ℓ = 1000 cm³.'], 'How many litres of water are in the tank.'],
    [['20 cm × 10 cm × 10 cm = 2000 cm³ || volume of the box', '1 cm³ = 1 ml', 'So the water is *2000 ml*.'], ['2000 cm³ = 2000 ml.', '200 ml forgets to multiply by one of the 10s.', '20 ml is far too little. 20 × 10 × 10 = 2000.'], 'How many millilitres of water fill the box.'],
  ],
}
