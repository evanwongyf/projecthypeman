import type { Scaffolds } from './teach-scaffold'

/** Find out more for Textbook 4B, chapters 9 to 14. */
export const SC_4B: Scaffolds = {
  'tb4b-c9-tenths/t-chk': [
    [['Tenths go in the first place after the decimal point.', 'There are no ones, so write 0 before the point.', '7 tenths = *0.7*'], ['7.0 is 7 ones, not 7 tenths.', 'The 7 goes in the tenths place: 0.7.', '0.07 is 7 hundredths.'], '7 tenths as a decimal.'],
    [['Write the ones first: 2.', 'Then write the decimal point, then the tenths: 9.', '2 ones and 9 tenths = *2.9*'], ['2 ones and 9 tenths make 2.9.', '29 has no decimal point. It is 29 ones.', '0.29 puts the 2 in the tenths place. 2 is ones.'], '2 ones and 9 tenths as a decimal.'],
    [['1.6 is 1 one and 6 tenths.', '1 one = 10 tenths', '10 tenths + 6 tenths = *16 tenths*'], ['6 forgets the 10 tenths in the 1 whole.', '10 tenths + 6 tenths = 16 tenths.', '160 is the number of hundredths in 1.6.'], 'How many tenths are in 1.6.'],
  ],
  'tb4b-c9-hundredths/h-chk': [
    [['Hundredths go in the second place after the decimal point.', 'There are no ones and no tenths, so write 0 in each place.', '6 hundredths = *0.06*'], ['0.6 is 6 tenths, not 6 hundredths.', 'The 6 goes in the second place after the point: 0.06.', '6.00 is 6 ones.'], '6 hundredths as a decimal.'],
    [['4.58: ones 4, tenths 5, hundredths 8.', 'The 8 is in the hundredths place.', '8 hundredths = *0.08*'], ['8 is the digit. In the hundredths place it stands for 8 hundredths.', '0.8 would be the value of an 8 in the tenths place.', 'The 8 is in the hundredths place, so its value is 0.08.'], 'The value of the digit 8 in 4.58.'],
    [['3 is 3 ones. 0.2 is 2 tenths. 0.07 is 7 hundredths.', '3 + 0.2 + 0.07 = *3.27* || write each digit in its place'], ['3 ones, 2 tenths and 7 hundredths make 3.27.', '3.207 puts the 7 in the thousandths place. 0.07 is 7 hundredths.', '32.7 puts the 3 in the tens place. 3 is 3 ones.'], 'The answer to 3 + 0.2 + 0.07.'],
  ],
  'tb4b-c9-thousandths/th-chk': [
    [['Thousandths take three places after the decimal point.', '45 thousandths is written 045 after the point.', '45 thousandths = *0.045*'], ['0.45 is 45 hundredths.', 'Three places after the point: 0.045.', '4.5 is 4 ones and 5 tenths.'], '45 thousandths as a decimal.'],
    [['1.247: ones 1, tenths 2, hundredths 4, thousandths 7.', 'The 7 is in the thousandths place.', '7 thousandths = *0.007*'], ['0.7 would be the value of a 7 in the tenths place.', '0.07 would be the value of a 7 in the hundredths place.', 'The 7 is in the thousandths place, so its value is 0.007.'], 'The value of the digit 7 in 1.247.'],
    [['1 kg = 1000 g, so 1 g = 0.001 kg.', '60 g = 60/1000 kg = 0.060 kg || 60 thousandths of a kg', '5 kg + 0.06 kg = *5.06 kg*'], ['5.6 kg is 5 kg 600 g.', '5 kg 60 g = 5.060 kg = 5.06 kg.', '5.006 kg is 5 kg 6 g.'], '5 kg 60 g in kilograms.'],
  ],
  'tb4b-c9-compare/dc-chk': [
    [['Line up the decimal points. Write 0.5 as 0.50.', 'Compare the tenths: 0.50 has 5 tenths. 0.48 has 4 tenths.', '5 tenths is more than 4 tenths, so *0.5* is greater.'], ['0.5 has 5 tenths and 0.48 has only 4 tenths.', '0.48 has more digits, but fewer tenths. Compare place by place.'], 'The greater decimal.'],
    [['The ones are the same: 3.', 'Compare the tenths: 3.09 has 0 tenths. 3.1 has 1 tenth.', '3.09 *<* 3.1 || 0 tenths is less than 1 tenth'], ['> says 3.09 is greater, but its tenths digit is smaller.', '3.09 is less than 3.10, so the sign is <.', '3.09 is not equal to 3.10.'], 'Which sign goes between 3.09 and 3.1.'],
    [['Write each decimal with 3 decimal places: 1.050, 1.500, 1.055.', '1.500 > 1.055 > 1.050 || compare the tenths, then the hundredths and thousandths', 'From the greatest: *1.5, 1.055, 1.05*.'], ['1.5 is the greatest, then 1.055, then 1.05.', '1.055 is not greater than 1.5. Compare the tenths: 0 is less than 5.', 'This order starts with the smallest. We want the greatest first.'], 'The decimals in order, starting with the greatest.'],
  ],
  'tb4b-c9-patterns/dp-chk': [
    [['0.1 less takes away 1 tenth. 4.05 has 0 tenths.', '4.05 = 3 ones 10 tenths 5 hundredths || rename 1 one as 10 tenths', '10 tenths − 1 tenth = 9 tenths', '4.05 − 0.1 = *3.95*'], ['Rename 1 one as 10 tenths, then take away 1 tenth: 3.95.', '4.04 is only 0.01 less than 4.05.', '4.95 is 0.9 more than 4.05.'], 'The number that is 0.1 less than 4.05.'],
    [['0.01 more adds 1 hundredth.', '99 hundredths + 1 hundredth = 100 hundredths = 1 || rename 100 hundredths as 1 one', '6.99 + 0.01 = *7*'], ['6.100 writes 100 in the hundredths. Rename 100 hundredths as 1 one.', '6.99 + 0.01 = 7.00 = 7.', '6.910 is not 0.01 more than 6.99.'], 'The number that is 0.01 more than 6.99.'],
    [['Each number is 0.1 less than the one before.', '0.7 − 0.1 = *0.6* || take 0.1 from the last number'], ['0.7 − 0.1 = 0.6.', '0.06 is 6 hundredths. The pattern goes down in tenths.', '0.5 is 0.2 less than 0.7. It skips 0.6.'], 'The next number in the pattern.'],
  ],
  'tb4b-c9-rounding/dr-chk': [
    [['To round to the nearest whole number, look at the tenths digit.', 'The tenths digit of 7.52 is 5. It rounds up.', '7.52 ≈ *8*'], ['7 rounds down, but a tenths digit of 5 rounds up.', 'A tenths digit of 5 rounds up: 8.', '7.5 is rounded to 1 decimal place, not to a whole number.'], '7.52 rounded to the nearest whole number.'],
    [['To round to 1 decimal place, look at the hundredths digit.', 'The hundredths digit of 0.648 is 4. It is less than 5.', '0.648 ≈ *0.6* || round down'], ['0.648 is nearer to 0.6 than to 0.7.', '0.7 rounds up, but the hundredths digit, 4, is less than 5.', '0.65 has 2 decimal places.'], '0.648 rounded to 1 decimal place.'],
    [['To round to 2 decimal places, look at the thousandths digit.', 'The thousandths digit of 4.705 is 5. It rounds up.', '4.705 ≈ *4.71*'], ['4.70 rounds down, but a thousandths digit of 5 rounds up.', 'A thousandths digit of 5 rounds up: 4.71.', '4.7 has only 1 decimal place.'], '4.705 rounded to 2 decimal places.'],
  ],
  'tb4b-c9-f2d/fd-chk': [
    [['Make the denominator 10.', '1/2 = (1 × 5)/(2 × 5) = 5/10', '5/10 = *0.5* || 5 tenths'], ['0.2 copies the denominator. It is not equal to 1/2.', '1/2 = 5/10 = 0.5.', '1.2 copies both digits.'], '1/2 as a decimal.'],
    [['Make the denominator 100.', '3/4 = (3 × 25)/(4 × 25) = 75/100', '75/100 = *0.75* || 75 hundredths'], ['0.34 copies the digits. It is not equal to 3/4.', '3/4 = 75/100 = 0.75.', '0.43 copies the digits the other way round.'], '3/4 as a decimal.'],
    [['Make the denominator 100: 20 × 5 = 100.', '9/20 = (9 × 5)/(20 × 5) = 45/100', '45/100 = *0.45* || 45 hundredths'], ['9/20 = 45/100 = 0.45.', '0.92 copies the digits. It is not equal to 9/20.', '0.09 forgets to multiply the numerator by 5.'], '9/20 as a decimal.'],
  ],
  'tb4b-c9-d2f/df-match': ['how: Read the decimal as tenths, hundredths or thousandths. Then simplify.', '0.8 = 8/10 = *4/5* (divide by 2)', '0.35 = 35/100 = *7/20* (divide by 5)', '0.125 = 125/1000 = *1/8* (divide by 125)', '2.75 = 2 75/100 = *2 3/4* (divide by 25)'],
  'tb4b-c9-d2f/df-chk': [
    [['0.8 = 8/10 || 8 tenths', '8/10 = (8 ÷ 2)/(10 ÷ 2) = *4/5* || simplify: divide by 2'], ['8/10 is equal to 0.8, but it is not in simplest form.', '8/10 = 4/5 in simplest form.', '1/8 turns the digits round. It is not equal to 0.8.'], '0.8 as a fraction in simplest form.'],
    [['Keep the 2 wholes.', '0.75 = 75/100 = 3/4 || simplify: divide by 25', '2.75 = *2 3/4*'], ['2 wholes and 3/4 make 2 3/4.', '2 7/5 copies the digits. 7/5 is more than 1.', '27/5 = 5 2/5, not 2.75.'], '2.75 as a mixed number.'],
  ],
  'tb4b-c10-add/da-chk': [
    [['Line up the decimal points.', '2 + 5 = 7 || add the hundredths', '7 + 1 = 8 || add the tenths', '4 + 1 = 5 || add the ones', '4.72 + 1.15 = *5.87*'], ['No place makes 10, so there is no renaming: 5.87.', '5.77 has the wrong tenths. 7 tenths + 1 tenth = 8 tenths.', '6.87 adds 1 one too many. 4 + 1 = 5.'], 'The answer to 4.72 + 1.15.'],
    [['8 + 7 = 15 || add the hundredths: write 5, carry 1 tenth', '6 + 5 + 1 = 12 || add the tenths: write 2, carry 1 one', '0 + 0 + 1 = 1 || add the ones', '0.68 + 0.57 = *1.25*'], ['Rename twice: 0.68 + 0.57 = 1.25.', '0.115 writes 11 in the tenths. Rename 10 tenths as 1 one.', '1.15 forgets the 1 tenth carried from the hundredths.'], 'The answer to 0.68 + 0.57.'],
    [['Write 12.4 as 12.40 so both numbers have 2 decimal places.', '12.40 + 3.86 || line up the decimal points', '0 + 6 = 6 || add the hundredths', '4 + 8 = 12 || add the tenths: write 2, carry 1 one', '2 + 3 + 1 = 6 || add the ones', '12.4 + 3.86 = *16.26*'], ['With the points lined up: 12.40 + 3.86 = 16.26.', '12.79 lines up the last digits instead of the decimal points.', '15.26 forgets the 1 one carried from the tenths.'], 'The answer to 12.4 + 3.86.'],
  ],
  'tb4b-c10-sub/ds-chk': [
    [['8 − 5 = 3 || subtract the tenths', '6 − 2 = 4 || subtract the ones', '6.8 − 2.5 = *4.3*'], ['6.8 − 2.5 = 4.3.', '4.03 puts the 3 in the hundredths place. It is 3 tenths.', '3.3 has the wrong ones. 6 − 2 = 4.'], 'The answer to 6.8 − 2.5.'],
    [['Write 7.2 as 7.20 so both numbers have 2 decimal places.', '10 − 5 = 5 || rename 1 tenth as 10 hundredths, then subtract the hundredths', '11 − 4 = 7 || rename 1 one as 10 tenths, then subtract the tenths', '6 − 3 = 3 || subtract the ones', '7.2 − 3.45 = *3.75*'], ['Check: 3.75 + 3.45 = 7.20.', '4.25 takes the smaller digit from the bigger one in each place. Rename instead.', '3.85 forgets that 1 tenth was renamed. Check: 3.85 + 3.45 = 7.30.'], 'The answer to 7.2 − 3.45.'],
    [['Write 10 as 10.00.', '10.00 = 9 ones 9 tenths 10 hundredths || rename across the zeros', '10 − 5 = 5 || subtract the hundredths', '9 − 6 = 3 || subtract the tenths', '9 − 0 = 9 || subtract the ones', '10 − 0.65 = *9.35*'], ['Check: 9.35 + 0.65 = 10.', '9.45 forgets that 1 tenth was renamed. Check: 9.45 + 0.65 = 10.10.', '10.35 is more than 10. Taking away must give less than 10.'], 'The answer to 10 − 0.65.'],
  ],
  'tb4b-c10-word1/dw1-chk': [
    [['Length left = whole ribbon − piece cut off.', 'Write 3 as 3.00.', '3.00 m − 1.35 m = *1.65 m* || rename across the zeros'], ['3.00 − 1.35 = 1.65. Check: 1.65 + 1.35 = 3.', '2.35 m takes away only 1 m and then adds back 0.35 m.', '1.75 m forgets a renaming. Check: 1.75 + 1.35 = 3.10.'], 'How much ribbon is left.'],
    [['More water is poured in, so we add.', 'Write 4.6 as 4.60.', '4.60 ℓ + 2.75 ℓ = *7.35 ℓ* || 6 + 7 = 13 tenths: write 3, carry 1 one'], ['4.60 + 2.75 = 7.35.', '6.35 ℓ forgets the 1 one carried from the tenths.', '7.21 ℓ is not the total. Line up the points: 4.60 + 2.75 = 7.35.'], 'How much water there is now.'],
  ],
  'tb4b-c10-mul/dm-chk': [
    [['Multiply without the decimal point first.', '16 × 4 = 64', '1.6 has 1 decimal place, so the answer has 1 decimal place.', '1.6 × 4 = *6.4*'], ['1.6 × 4 = 6.4. Check: 1.6 ≈ 2, and 2 × 4 = 8.', '64 forgets the decimal point.', '0.64 has 2 decimal places. 1.6 has only 1.'], 'The answer to 1.6 × 4.'],
    [['Multiply without the decimal point first.', '25 × 8 = 200', '0.25 has 2 decimal places, so the answer has 2 decimal places: 2.00.', '0.25 × 8 = *2*'], ['2.00 = 2.', '20 puts the decimal point one place too far right.', '0.2 puts the decimal point one place too far left.'], 'The answer to 0.25 × 8.'],
    [['Multiply without the decimal point first.', '307 × 6 = 1842', '3.07 has 2 decimal places, so the answer has 2 decimal places.', '3.07 × 6 = *18.42*'], ['3.07 × 6 = 18.42. Check: 3 × 6 = 18.', '18.042 has 3 decimal places. 3.07 has only 2.', '184.2 has only 1 decimal place.'], 'The answer to 3.07 × 6.'],
  ],
  'tb4b-c10-div/dd-chk': [
    [['8 ones ÷ 4 = 2 ones || divide the ones', '4 tenths ÷ 4 = 1 tenth || divide the tenths', '8.4 ÷ 4 = *2.1*'], ['Check: 2.1 × 4 = 8.4.', '21 forgets the decimal point.', '2.01 puts the 1 in the hundredths place. It is 1 tenth.'], 'The answer to 8.4 ÷ 4.'],
    [['3 ones ÷ 8 = 0 ones remainder 3 ones || rename 3 ones as 30 tenths', '36 tenths ÷ 8 = 4 tenths remainder 4 tenths || 30 + 6 = 36 tenths', '40 hundredths ÷ 8 = 5 hundredths || rename 4 tenths as 40 hundredths', '3.6 ÷ 8 = *0.45*'], ['Check: 0.45 × 8 = 3.6.', '4.5 puts the decimal point in the wrong place. 3.6 ÷ 8 is less than 1.', '0.405 puts an extra 0 in the hundredths place.'], 'The answer to 3.6 ÷ 8.'],
    [['10 ÷ 3 = 3.333… || the 3s go on and on', 'To round to 2 decimal places, look at the third decimal place: 3.', '3.333… ≈ *3.33* || 3 is less than 5: round down'], ['3.333… rounds down to 3.33.', '3.3 has only 1 decimal place.', '3.34 rounds up, but the third decimal place, 3, rounds down.'], '10 ÷ 3 correct to 2 decimal places.'],
  ],
  'tb4b-c10-word2/dw2-chk': [
    [['Multiply the price of 1 book by 3.', '785 × 3 = 2355 || multiply without the decimal point', '$7.85 × 3 = $23.55 || 2 decimal places', '3 books cost *$23.55*.'], ['$7.85 × 3 = $23.55.', '$21.55 forgets the 2 carried into the ones.', '$23.45 forgets the 1 carried into the tenths.'], 'How much 3 books cost.'],
    [['Share $14.70 equally among 6 people: divide by 6.', '14 ÷ 6 = 2 R 2 || divide the ones', '27 tenths ÷ 6 = 4 R 3 || rename 2 ones as 20 tenths: 20 + 7 = 27', '30 hundredths ÷ 6 = 5 || rename 3 tenths as 30 hundredths', 'Each person gets *$2.45*.'], ['Check: $2.45 × 6 = $14.70.', '$2.40 stops before dividing the last 30 hundredths.', '$2.54 swaps the tenths and hundredths digits.'], 'How much each person gets.'],
  ],
  'tb4b-c11-pie/pc-tf': [
    [['The car sector is a quarter of the circle.', '1/4 × 40 = 10 || 1/4 of the 40 pupils', '10 out of 40 = *1/4* of the pupils.']],
    [['The walk sector and the MRT sector are each 1/8 of the circle.', '1/8 × 40 = 5 || pupils in each sector', 'The sectors are the same size, so *5 pupils* walk and *5 pupils* take the MRT.'], 'As many pupils walk as take the MRT: *5 each*.'],
    [['Bus 1/2, car 1/4, walk 1/8, MRT 1/8.', '1/2 + 1/4 = 3/4', '1/8 + 1/8 = 2/8 = 1/4', '3/4 + 1/4 = *1* || the sectors make the whole circle']],
  ],
  'tb4b-c11-pie/pc-chk': [
    [['The whole circle stands for 200 people.', '1/4 × 200 = 200 ÷ 4 || 1/4 of the whole', '= *50* people'], ['1/4 of 200 = 200 ÷ 4 = 50.', '25 is 1/8 of 200.', '100 is 1/2 of 200.'], 'How many people the sector stands for.'],
    [['The whole circle is 1.', '1 − 1/2 − 1/4 || take away the two sectors', '= 4/4 − 2/4 − 1/4 = *1/4*'], ['1 − 1/2 − 1/4 = 1/4.', '1/3 does not fit with halves and quarters. 1 − 1/2 − 1/4 = 1/4.', '3/4 is the part already used: 1/2 + 1/4.'], 'The fraction of the circle that is left.'],
  ],
  'tb4b-c12-squares/sq-chk': [
    [['A square has 4 equal sides.', '28 m ÷ 4 = *7 m* || perimeter ÷ 4'], ['Check: 4 × 7 m = 28 m.', '14 m halves the perimeter. A square has 4 sides.', '4 is the number of sides, not the length of a side.'], 'The length of each side.'],
    [['Area of a square = side × side', '8 × 8 = 64 || find the number that times itself is 64', 'Each side is *8 cm*.'], ['8 × 8 = 64.', '16 × 16 = 256, not 64.', '32 cm halves the area. Area = side × side.'], 'The length of each side.'],
    [['10 × 10 = 100 || side × side = area', 'Each side is 10 m.', '4 × 10 m = *40 m* || perimeter = 4 sides'], ['4 × 10 m = 40 m.', '25 m divides the area by 4. Find the side first.', '10 m is the length of only one side.'], 'The perimeter of the square.'],
  ],
  'tb4b-c12-rects/rs-chk': [
    [['Area of a rectangle = length × breadth', 'Length = area ÷ breadth', '72 m² ÷ 6 m = *12 m*'], ['Check: 12 m × 6 m = 72 m².', '66 m is 72 − 6. Divide the area by the breadth.', '30 m is not the length. Check: 30 × 6 = 180, not 72.'], 'The length of the rectangle.'],
    [['Perimeter = 2 × (length + breadth)', '40 cm ÷ 2 = 20 cm || length + breadth is half the perimeter', '20 cm − 12 cm = *8 cm* || breadth = 20 cm − length'], ['Check: 2 × (12 + 8) = 40 cm.', '28 cm takes 12 cm from the whole perimeter. Halve the perimeter first.', '16 cm is 40 − 2 × 12, the two breadths together. Divide by 2.'], 'The breadth of the rectangle.'],
  ],
  'tb4b-c12-perimeter/cp-chk': [
    [['Cutting a square out of a corner moves two sides inwards.', 'The new inner sides, 2 cm and 2 cm, replace the 2 cm and 2 cm that were cut off.', '4 × 5 cm = *20 cm* || the perimeter is the same as the full square'], ['Going round the figure covers the same lengths as the full square: 20 cm.', '16 cm takes away the cut sides but forgets the new inner sides.', '24 cm counts the 2 cm sides twice.'], 'The perimeter of the figure.'],
  ],
  'tb4b-c12-area/ca-chk': [
    [['10 cm × 4 cm = 40 cm² || area of the whole rectangle', '3 cm × 2 cm = 6 cm² || area of the piece cut out', '40 cm² − 6 cm² = *34 cm²* || take away the piece'], ['40 − 6 = 34 cm².', '40 cm² forgets to take away the piece cut out.', '46 cm² adds the piece cut out. Take it away.'], 'The area of the figure.'],
  ],
  'tb4b-c12-word/aw-chk': [
    [['6 m × 5 m = 30 m² || area of the room', '3 m × 2 m = 6 m² || area of the rug', '30 m² − 6 m² = *24 m²* || area not covered'], ['30 − 6 = 24 m² is not covered.', '36 m² adds the two areas. Take the rug away.', '22 m² is not the answer. Check: 30 − 6 = 24.'], 'The area of the floor not covered by the rug.'],
    [['Lace goes round the edge, so we find the perimeter.', '2 × (2 m + 3 m) = *10 m* || perimeter = 2 × (length + breadth)'], ['2 + 3 + 2 + 3 = 10 m.', '6 is the area, 2 × 3 m². Lace goes round the edge.', '5 m goes round only half of the edge.'], 'How much lace is needed.'],
  ],
  'tb4b-c13-solids/so-chk': [
    [['A triangular prism has 2 triangle bases.', 'The bases are joined by 3 rectangles.', '2 + 3 = *5* faces'], ['2 triangles + 3 rectangles = 5 faces.', '6 faces belong to a cuboid.', '9 is the number of edges, not faces.'], 'How many faces a triangular prism has.'],
    [['A pyramid has one base.', 'Its side faces all meet at one point, the apex.', 'So the side faces are *triangles*.'], ['Rectangles join the two bases of a prism, not a pyramid.', 'The side faces meet at the apex, so they are triangles.', 'A square can be the base of a pyramid, but not a side face.'], 'The shape of the side faces of a pyramid.'],
    [['A prism has two identical bases joined by rectangles.', 'A prism is named after its base. The base is a hexagon.', 'So the solid is a *hexagonal prism*.'], ['A pyramid has only one base.', 'Two hexagon bases joined by rectangles make a hexagonal prism.', 'A cube has 6 square faces.'], 'The name of the solid.'],
  ],
  'tb4b-c13-drawing/iso-chk': [
    [['On isometric paper, the dots make triangles.', 'Edges going left and right are drawn sloping.', 'Only the *vertical edges* stay straight up and down.'], ['Vertical edges are drawn straight up and down.', 'The other edges are drawn sloping, not upright.', 'The vertical edges stay straight up and down.'], 'Which edges stay straight up and down.'],
    [['2 × 2 = 4 || one layer of cubes', '2 × 4 = *8* || 2 layers'], ['6 is the number of faces of a cube.', '2 layers of 4 cubes make 8 cubes.', '4 is only one layer.'], 'How many unit cubes are in the 2 × 2 × 2 cube.'],
  ],
  'tb4b-c13-nets/nt-chk': [
    [['A net folds up into the solid.', 'Each face of the solid is one shape in the net.', 'A cube has 6 faces, so its net has *6* squares.'], ['4 squares cannot close up a cube.', 'There is one square for each of the 6 faces.', '8 is the number of vertices of a cube.'], 'How many faces the net of a cube has.'],
    [['The 2 triangles are the two bases.', 'The 3 rectangles join the two bases.', 'The net makes a *triangular prism*.'], ['2 triangle bases and 3 rectangle faces make a triangular prism.', 'A square pyramid has 1 square and 4 triangles.', 'A cuboid has 6 rectangles.'], 'Which solid the net makes.'],
  ],
  'tb4b-c14-lines/sy-tf': [
    [['Draw a line straight down the middle of the letter A.', 'Fold along the line.', 'The left half and the right half match, so A has a *vertical line of symmetry*.']],
    [['Fold F along a vertical line: both arms are on one side, so the halves do not match.', 'Fold F along a horizontal line: the top and the bottom are different.', 'No fold makes the halves match, so F has *no* line of symmetry.'], 'The letter F has *no* line of symmetry.'],
    [['Fold a rectangle along a vertical line: the halves match.', 'Fold it along a horizontal line: the halves match.', 'Fold it along a diagonal: the corners do not meet.', 'So a rectangle has *2* lines of symmetry, not 4.'], 'A rectangle has *2* lines of symmetry.'],
  ],
  'tb4b-c14-complete/sc-chk': [
    [['The mirror image is the same distance from the line of symmetry.', 'It is on the other side of the line.', 'The partner square is *2 squares right* of the line.'], ['Same distance from the line, on the other side: 2 squares right.', '2 squares left is where the square already is.', 'On the line would be 0 squares from the line.'], 'Where the matching square goes.'],
    [['All 3 sides of an equilateral triangle are equal.', 'A line from each vertex to the middle of the opposite side folds the triangle exactly in half.', 'There is one such line from each vertex, so it has *3* lines of symmetry.'], ['1 line of symmetry belongs to an isosceles triangle.', 'There is one line of symmetry from each of the 3 vertices.', 'An equilateral triangle does have lines of symmetry.'], 'How many lines of symmetry an equilateral triangle has.'],
  ],
}
