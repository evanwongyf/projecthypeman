import type { Scaffolds } from './teach-scaffold'

/** Find out more for Textbook 5A, chapters 1 to 6. */
export const SC_5A: Scaffolds = {
  'tb5a-c1-numbers/n-chk': [
    [['6 703 215: millions 6, hundred thousands 7.', 'The 7 is in the *hundred thousands* place.', 'It is worth *700 000*.'], ['7000 is the thousands place.', 'Yes! 7 hundred thousands.', '70 000 is the ten thousands place.'], 'What the 7 is worth.'],
    [['5 millions, 3 ten thousands, 8 ones.', 'Zeros fill the hundred thousands, thousands, hundreds and tens.', '= *5 030 008*.'], ['Yes! 5 | 030 | 008.', '5 300 008 puts the 3 in the hundred thousands.', '530 008 loses the millions.'], 'The number 5 000 000 + 30 000 + 8.'],
    [['1 million = 1 000 000.', '1000 thousands = 1000 × 1000.', '= 1 000 000, so *1000*.'], ['100 thousands is 100 000.', 'Yes! 1000 × 1000 = 1 000 000.', '10 000 thousands is 10 million.'], 'How many thousands make 1 million.'],
  ],
  'tb5a-c2-mul10/m10-chk': [
    [['× 100: every digit moves 2 places left.', '67 becomes 6700.', 'The answer is *6700*.'], ['670 is × 10.', 'Yes! Two zeros.', '67 000 is × 1000.'], 'The answer to 67 × 100.'],
    [['× 1000: three places left.', '408 → 408 000.', 'The answer is *408 000*.'], ['Yes! Three zeros.', '40 800 is × 100.', '4 080 000 is × 10 000.'], 'The answer to 408 × 1000.'],
    [['Undo × 10 with ÷ 10.', '5930 ÷ 10: every digit moves 1 place right.', '= *593*.'], ['Yes! 593 × 10 = 5930.', '59 300 multiplies again.', '5930 × 10 = 59 300, not 5930.'], 'The missing number.'],
  ],
  'tb5a-c2-multens/mt-chk': [
    [['30 = 3 × 10.', '52 × 3 = 156.', '156 × 10 = *1560*.'], ['Yes! 156 tens.', '156 forgets the × 10.', '15 600 is × 100.'], 'The answer to 52 × 30.'],
    [['600 = 6 × 100.', '18 × 6 = 108.', '108 × 100 = *10 800*.'], ['Yes! 108 hundreds.', '1080 is × 10.', '108 000 is × 1000.'], 'The answer to 18 × 600.'],
    [['8000 = 8 × 1000.', '7 × 8 = 56.', '56 × 1000 = *56 000*.'], ['Yes! 56 thousands.', '5600 is × 100.', '560 000 is × 10 000.'], 'The answer to 7 × 8000.'],
  ],
  'tb5a-c2-div10/d10-chk': [
    [['÷ 100: every digit moves 2 places right.', '8400 → 84.', 'The answer is *84*.'], ['Yes! Two places right.', '840 is ÷ 10.', '8.4 is ÷ 1000.'], 'The answer to 8400 ÷ 100.'],
    [['÷ 1000: three places right.', '750 000 → 750.', 'The answer is *750*.'], ['Yes! Drop three zeros.', '7500 is ÷ 100.', '75 is ÷ 10 000.'], 'The answer to 750 000 ÷ 1000.'],
    [['Undo ÷ 10 with × 10.', '406 × 10 = 4060.', 'The missing number is *4060*.'], ['Yes! 4060 ÷ 10 = 406.', '40.6 divides again.', '40 600 is × 100.'], 'The missing number.'],
  ],
  'tb5a-c2-divtens/dt-chk': [
    [['÷ 70 = ÷ 10, then ÷ 7.', '5600 ÷ 10 = 560.', '560 ÷ 7 = *80*.'], ['Yes! 80 × 70 = 5600.', '8 forgets a ÷ 10 step.', '800 forgets the ÷ 10.'], 'The answer to 5600 ÷ 70.'],
    [['÷ 300 = ÷ 100, then ÷ 3.', '24 000 ÷ 100 = 240.', '240 ÷ 3 = *80*.'], ['Yes! 80 × 300 = 24 000.', '800 only ÷ 10.', '8 divides too much.'], 'The answer to 24 000 ÷ 300.'],
    [['÷ 9000 = ÷ 1000, then ÷ 9.', '63 000 ÷ 1000 = 63.', '63 ÷ 9 = *7*.'], ['Yes! 7 × 9000 = 63 000.', '70 only ÷ 100.', '700 only ÷ 10.'], 'The answer to 63 000 ÷ 9000.'],
  ],
  'tb5a-c2-order/oo-chk': [
    [['× before +.', '6 × 5 = 30.', '8 + 30 = *38*.'], ['70 adds first. × goes first.', 'Yes! 8 + 30.', '19 adds all three numbers.'], 'The answer to 8 + 6 × 5.'],
    [['÷ and × first: 36 ÷ 4 = 9, 2 × 3 = 6.', 'Then −.', '9 − 6 = *3*.'], ['Yes! 9 − 6.', '21 works left to right without the rule.', '15 subtracts too early.'], 'The answer to 36 ÷ 4 − 2 × 3.'],
    [['Only + and −: work left to right.', '45 − 15 = 30.', '30 + 10 = *40*.'], ['20 adds 15 + 10 first.', 'Yes! Left to right.', '30 forgets the + 10.'], 'The answer to 45 − 15 + 10.'],
  ],
  'tb5a-c2-brackets/br-match': ['how: Brackets first, then × and ÷, then + and −.', 'Brackets: 14. 14 × 5 = *70*.', '× first: 30. 8 + 30 = *38*.', 'Brackets: 6. 48 ÷ 6 = *8*.', '÷ first: 12. 12 + 2 = *14*.'],
  'tb5a-c2-brackets/br-chk': [
    [['Brackets: 25 + 15 = 40.', '× next: 40 × 2 = 80.', '100 − 80 = *20*.'], ['Yes! 100 − 80.', '150 adds instead of taking away.', '120 forgets the × 2.'], 'The answer to 100 − (25 + 15) × 2.'],
    [['Both brackets: 9 − 3 = 6, 2 + 5 = 7.', 'Then multiply.', '6 × 7 = *42*.'], ['Yes! 6 × 7.', '20 ignores the brackets.', '13 adds 6 and 7.'], 'The answer to (9 − 3) × (2 + 5).'],
  ],
  'tb5a-c2-word/bw-chk': [
    [['45 rows of 300: 45 × 300.', '45 × 3 = 135.', '135 × 100 = *13 500*.'], ['Yes! 13 500 seats.', '1350 is × 30.', '135 000 is × 3000.'], 'How many seats there are.'],
    [['$84 000 ÷ 400.', '÷ 100: 840. ÷ 4: 210.', 'Each gets *$210*.'], ['Yes! 210 × 400 = 84 000.', '$21 divides by 10 too many.', '$2100 forgets a ÷ 10.'], 'How much each worker gets.'],
  ],
  'tb5a-c3-fracdiv/fd-chk': [
    [['The divided number goes on top.', '3 ÷ 5 = 3 over 5.', '= *3/5*.'], ['Yes! 3 shared by 5.', '5/3 flips it.', '1 2/3 is 5 ÷ 3.'], 'The answer to 3 ÷ 5.'],
    [['7 ÷ 2 = 7/2.', '7 ÷ 2 = 3 R 1.', '7/2 = *3 1/2*.'], ['2/7 flips it.', 'Yes! 3 wholes and 1 half.', '3 1/7 puts the wrong number underneath.'], 'The answer to 7 ÷ 2.'],
    [['4 ℓ shared by 5 is 4 ÷ 5.', 'The divided number goes on top.', 'Each gets *4/5 ℓ*.'], ['Yes! Less than 1 ℓ each.', '5/4 ℓ is more than 1 ℓ. There is not enough.', '1 ℓ each would need 5 ℓ.'], 'How much each friend gets.'],
  ],
  'tb5a-c3-fracdec/fe-chk': [
    [['Make tenths: 2/5 = 4/10.', '4 tenths = 0.4.', 'The answer is *0.4*.'], ['0.25 is 1/4.', 'Yes! 2/5 = 0.4.', '2.5 is 5 ÷ 2.'], '2/5 as a decimal.'],
    [['7 ÷ 8: write 7.000.', '70 ÷ 8 = 8 R 6. 60 ÷ 8 = 7 R 4. 40 ÷ 8 = 5.', '= *0.875*.'], ['Yes! 7/8 = 0.875.', '0.78 copies the digits.', '0.87 stops too early.'], '7/8 as a decimal.'],
    [['5 ÷ 6 = 0.833…', 'To 2 decimal places: the third digit is 3.', '3 < 5, round down: *0.83*.'], ['Yes! 0.833 rounds down.', '0.56 copies the digits.', '0.86 rounds wrongly.'], '5/6 to 2 decimal places.'],
  ],
  'tb5a-c4-addsub/ms-chk': [
    [['Wholes: 1 + 2 = 3.', 'Fractions: 3/4 + 2/4 = 5/4 = 1 1/4.', '3 + 1 1/4 = *4 1/4*.'], ['Yes! Rename 5/4.', '3 4/6 adds the denominators.', '3 1/4 forgets the extra whole.'], 'The answer to 1 3/4 + 2 1/2.'],
    [['Sixths: 5 2/6 − 2 5/6. 2 < 5!', 'Rename 1 whole: 4 8/6 − 2 5/6.', '= 2 3/6 = *2 1/2*.'], ['Yes! Rename, then simplify.', '3 1/2 forgets the renamed whole.', '2 2/3 = 2 4/6. Check the sixths.'], 'The answer to 5 1/3 − 2 5/6.'],
    [['Rename 3 as 2 8/8.', '2 8/8 − 1 3/8.', '= *1 5/8*.'], ['Yes! 1 and 5 eighths.', '2 3/8 forgets to take the fraction.', '2 5/8 forgets the renamed whole.'], 'The answer to 3 − 1 3/8.'],
  ],
  'tb5a-c4-wordas/wa-chk': [
    [['Left = 4 1/2 − 1 3/4.', 'Quarters: 4 2/4. Rename: 3 6/4.', '3 6/4 − 1 3/4 = *2 3/4 m*.'], ['Yes! Rename a whole.', '3 1/4 m swaps the quarters.', '2 1/4 m subtracts the quarters wrongly.'], 'How much ribbon is left.'],
    [['Total = 2 2/5 + 1 1/2.', 'Tenths: 2 4/10 + 1 5/10.', '= *3 9/10 km*.'], ['Yes! 3 and 9 tenths.', '3 3/7 adds the denominators.', '4 1/10 adds too much.'], 'How far it is altogether.'],
  ],
  'tb5a-c4-fxw/fw-chk': [
    [['2/3 of 18: 1 unit = 18 ÷ 3 = 6.', '2 units = 2 × 6.', '= *12*.'], ['Yes! 2 units of 6.', '6 is only 1/3.', '27 multiplies by 3 and divides by 2.'], 'The answer to 2/3 × 18.'],
    [['5/8 of 24: 1 unit = 24 ÷ 8 = 3.', '5 units = 5 × 3.', '= *15*.'], ['Yes! 5 units of 3.', '3 is only 1/8.', '40 multiplies by 5 and divides by 3.'], 'The answer to 5/8 × 24.'],
    [['3/4 × 5 = (3 × 5)/4.', '= 15/4.', '15 ÷ 4 = 3 R 3: *3 3/4*.'], ['Yes! 15/4 = 3 3/4.', '15 forgets to divide by 4.', '3/20 multiplies the denominator.'], 'The answer to 3/4 × 5.'],
  ],
  'tb5a-c4-fxf/ff-chk': [
    [['Tops: 1 × 1 = 1.', 'Bottoms: 2 × 3 = 6.', '= *1/6*.'], ['Yes! Half of a third.', '2/5 adds across.', '1/5 adds the bottoms.'], 'The answer to 1/2 × 1/3.'],
    [['Cancel the 5s: 3/1 × 1/6.', '= 3/6.', 'Simplify: *1/2*.'], ['Yes! 15/30 = 1/2.', '8/11 adds across.', '15/11 adds the bottoms.'], 'The answer to 3/5 × 5/6.'],
    [['Tops: 4 × 3 = 12. Bottoms: 9 × 8 = 72.', '12/72.', 'Divide by 12: *1/6*.'], ['Yes! 12/72 = 1/6.', '7/17 adds across.', '12/9 forgets to multiply the bottoms.'], 'The answer to 4/9 × 3/8.'],
  ],
  'tb5a-c4-mxw/mw-chk': [
    [['1 1/2 = 3/2.', '3/2 × 6 = 18/2.', '= *9*.'], ['Yes! 18/2 = 9.', '6 1/2 adds the 6.', '7 multiplies only the whole.'], 'The answer to 1 1/2 × 6.'],
    [['3 2/5 = 17/5.', '17/5 × 5 = 85/5.', '= *17*.'], ['Yes! The 5s cancel.', '15 2/5 multiplies only the whole.', '15 forgets the fraction.'], 'The answer to 3 2/5 × 5.'],
    [['2 3/4 = 11/4.', '11/4 × 3 = 33/4.', '33 ÷ 4 = 8 R 1: *8 1/4*.'], ['Yes! 33/4 = 8 1/4.', '6 3/4 multiplies only the whole.', '6 9/4 is not simplified: = 8 1/4. Take out the wholes.'], 'The answer to 2 3/4 × 3.'],
  ],
  'tb5a-c4-word/fwd-chk': [
    [['Used 2/5 of 60 = 24. Rest: 36.', 'Then 1/2 of the *rest*: 18.', 'Left: 36 − 18 = *18*.'], ['Yes! Half of the rest.', '24 is the number used first.', '12 takes 1/2 of 60 − 2/5 wrongly.'], 'How many beads are left.'],
    [['Girls 2/7, so boys 5/7.', '5 units = 30, so 1 unit = 6.', 'Total: 7 × 6 = *42*.'], ['Yes! 7 units of 6.', '35 adds 30 and 5.', '105 treats 30 as 2 units.'], 'How many pupils there are.'],
  ],
  'tb5a-c5-bh/bh-tf': [
    [['The height goes straight from the corner to the base.', 'It meets the base at 90°.', 'True: the height is perpendicular to the base.']],
    [['In an acute triangle the height is inside.', 'In an obtuse triangle, extend the base.', 'The height falls outside. False.'], 'The height can be *outside* an obtuse-angled triangle.'],
    [['Pick any side as the base.', 'Its height comes from the opposite corner.', 'True: every side can be a base.']],
  ],
  'tb5a-c5-area/ta-chk': [
    [['Area = 1/2 × base × height.', '10 × 4 = 40.', 'Half of 40 = *20 m²*.'], ['Yes! Half the rectangle.', '40 m² forgets the half.', '14 m² adds.'], 'The area of the triangle.'],
    [['Area = 1/2 × 9 × 6.', '9 × 6 = 54.', 'Half of 54 = *27 cm²*.'], ['Yes! 1/2 × 54.', '54 cm² forgets the half.', '15 cm² adds.'], 'The area of the triangle.'],
    [['1/2 × 12 × height = 30.', '6 × height = 30.', 'Height = 30 ÷ 6 = *5 cm*.'], ['Yes! Check: 1/2 × 12 × 5 = 30.', '2.5 cm forgets the half.', '18 cm adds 12 + 6.'], 'The height of the triangle.'],
  ],
  'tb5a-c5-composite/tc-chk': [
    [['Square: 6 × 6 = 36 cm².', 'Triangle: 1/2 × 6 × 4 = 12 cm².', '36 + 12 = *48 cm²*.'], ['Yes! Add the parts.', '60 cm² forgets the half for the triangle.', '40 cm² adds the lengths.'], 'The area of the figure.'],
  ],
  'tb5a-c6-cubic/cu-chk': [
    [['One layer: 4 × 3 = 12 cubes.', 'There are 2 layers.', '12 × 2 = *24*.'], ['Yes! 4 × 3 × 2.', '9 adds the edges.', '12 is only one layer.'], 'How many unit cubes there are.'],
    [['Volume is the space taken up.', 'Each cube is the same size.', 'More cubes take more space: *12 cubes*.'], ['10 cubes is less.', 'Yes! 12 > 10.'], 'Which has more volume.'],
  ],
  'tb5a-c6-cm3/cm-tf': [
    [['A dice is small enough to hold.', 'Small things use cm³.', 'True.']],
    [['A classroom is huge.', 'In cm³ the number would be enormous.', 'Big spaces use m³. False.'], 'A classroom is measured in *m³*.'],
    [['A pool holds many 1 m cubes of water.', 'Big spaces use m³.', 'True.']],
  ],
  'tb5a-c6-cm3/cm-chk': [
    [['A shoebox fits in your arms.', 'Small things use cm³.', 'So *cm³*.'], ['Yes! Small: cm³.', 'm³ is for rooms and tanks.'], 'Which unit fits a shoebox.'],
    [['1 m³ is a cube with 1 m edges.', '5 m³ is 5 of them.', 'So *5 cubes with 1 m edges*.'], ['Yes! m³ uses metres.', 'That is 5 cm³.'], 'What 5 m³ means.'],
  ],
  'tb5a-c6-iso/is-chk': [
    [['Isometric dots form triangles.', 'Edges going back slope.', 'Only *vertical edges* stay upright.'], ['Yes! Up stays up.', 'Slanting edges slope.', 'Vertical edges stay upright.'], 'Which edges stay upright.'],
  ],
  'tb5a-c6-views/vw-chk': [
    [['Look straight down on a cube.', 'You see only its top face.', 'That is a *square*.'], ['Yes! One flat face.', 'A view is flat, not a solid.', 'A cube has no triangle faces.'], 'What a cube looks like from the top.'],
    [['A front view hides the cubes behind.', 'Two solids can differ at the back.', 'So *yes*, they can look the same.'], ['Yes! Hidden cubes do not show.', 'Cubes at the back are hidden, so they can.'], 'Whether two solids can share a front view.'],
  ],
  'tb5a-c6-cuboid/vc-chk': [
    [['Volume = length × breadth × height.', '7 × 3 = 21.', '21 × 2 = *42 cm³*.'], ['Yes! 7 × 3 × 2.', '12 cm³ adds the edges.', '21 cm³ forgets the height.'], 'The volume of the cuboid.'],
    [['Cube: edge × edge × edge.', '5 × 5 = 25.', '25 × 5 = *125 m³*.'], ['Yes! 5 × 5 × 5.', '15 m³ adds.', '25 m³ is the area of a face.'], 'The volume of the cube.'],
    [['Which number × itself × itself = 27?', '3 × 3 × 3 = 27.', 'Each edge is *3 cm*.'], ['Yes! 3 × 3 × 3 = 27.', '9 × 9 × 9 = 729.', '7 × 7 × 7 = 343.'], 'The length of each edge.'],
  ],
  'tb5a-c6-liquid/lq-chk': [
    [['1 ℓ = 1000 cm³.', 'cm³ to ℓ: ÷ 1000.', '2500 ÷ 1000 = *2.5 ℓ*.'], ['Yes! 2.5 ℓ.', '25 ℓ is ÷ 100.', '250 ℓ is ÷ 10.'], '2500 cm³ in litres.'],
    [['ℓ to cm³: × 1000.', '3.2 × 1000.', '= *3200 cm³*.'], ['Yes! 3200 cm³.', '320 cm³ is × 100.', '32 cm³ is × 10.'], '3.2 ℓ in cm³.'],
  ],
  'tb5a-c6-word/vw2-chk': [
    [['Full: 50 × 20 × 30 = 30 000 cm³.', 'Half full: 15 000 cm³.', '÷ 1000 = *15 ℓ*.'], ['Yes! 15 ℓ.', '30 ℓ is the full tank.', '1.5 ℓ divides by 10 000.'], 'How many litres are in the tank.'],
    [['Volume: 20 × 10 × 10 = 2000 cm³.', '1 cm³ = 1 ml.', 'So *2000 ml*.'], ['Yes! 2000 cm³ = 2000 ml.', '200 ml forgets a × 10.', '20 ml multiplies only two edges wrongly.'], 'How many ml fill the box.'],
  ],
}
