import type { Scaffolds } from './teach-scaffold'

/** Find out more for Textbook 4A, chapters 1 to 8. */
export const SC_4A: Scaffolds = {
  'tb4a-c1-count/c-chk': [
    [['Count in ten thousands: 10 000, 20 000, … 100 000.', 'That is 10 jumps of ten thousand.', '10 × 10 000 = 100 000', '*10* ten thousands make 100 000.'], ['10 × 10 000 = 100 000.', '100 ten thousands is 1 000 000.', '1000 ten thousands is 10 000 000.'], 'How many ten thousands make 100 000.'],
    [['Ten thousands: 6. Thousands: 2.', 'There are no hundreds and no tens, so write 0 in each place. Ones: 9.', '60 000 + 2000 + 9 = *62 009*'], ['629 leaves out the empty places, so the digits are in the wrong places.', '6 ten thousands, 2 thousands, 0 hundreds, 0 tens and 9 ones make 62 009.', '60 209 puts the 2 in the hundreds place. There are 2 thousands.'], 'The number with 6 ten thousands, 2 thousands and 9 ones.'],
    [['Each number is 1000 more than the one before.', '49 000 + 1000 = 50 000 || 49 thousands + 1 thousand = 50 thousands', 'The next number is *50 000*.'], ['49 000 + 1000 = 50 000.', '410 000 writes 10 thousands on the end. Rename 10 thousands as 1 ten thousand.', '49 100 is only 100 more than 49 000.'], 'The next number in the pattern.'],
  ],
  'tb4a-c1-tth/p-chk': [
    [['29 614: ten thousands 2, thousands 9, hundreds 6, tens 1, ones 4.', 'The 9 is in the thousands place.', '9 thousands = *9000*'], ['9 is the digit. In the thousands place it stands for 9 thousands.', '900 would be the value of a 9 in the hundreds place.', 'The 9 is in the thousands place, so its value is 9000.'], 'The value of the digit 9 in 29 614.'],
    [['50 000 is 5 ten thousands. 300 is 3 hundreds. 7 is 7 ones.', 'There are no thousands and no tens, so write 0 in each place.', '50 000 + 300 + 7 = *50 307*'], ['5037 has no ten thousands place. 50 000 is 5 ten thousands.', '5 ten thousands, 0 thousands, 3 hundreds, 0 tens and 7 ones make 50 307.', '53 007 puts the 3 in the thousands place. 300 is 3 hundreds.'], 'The answer to 50 000 + 300 + 7.'],
    [['A 5-digit number has five places.', 'From the left: ten thousands, thousands, hundreds, tens, ones.', 'In 81 436, the ten thousands digit is *8*.'], ['8 is the first digit from the left, in the ten thousands place.', '1 is in the thousands place.', '4 is in the hundreds place.'], 'The digit in the ten thousands place in 81 436.'],
  ],
  'tb4a-c1-compare/cp-chk': [
    [['The ten thousands and thousands are the same: 70 thousands.', 'Compare the hundreds: 70 199 has 1 hundred. 70 911 has 9 hundreds.', '9 hundreds is more than 1 hundred, so *70 911* is greater.'], ['70 199 has only 1 hundred. 70 911 has 9 hundreds.', 'The thousands are the same, and 9 hundreds is more than 1 hundred.'], 'The greater number.'],
    [['Compare the thousands: 40, 40 and 49. 49 005 is the greatest.', 'Compare the hundreds of 40 950 and 40 509: 9 and 5. 40 509 is smaller.', 'From the smallest: *40 509, 40 950, 49 005*.'], ['40 509 is the smallest and 49 005 is the greatest.', 'This order starts with the greatest. We want the smallest first.', '40 950 is not smaller than 40 509. 9 hundreds is more than 5 hundreds.'], 'The numbers in order, starting with the smallest.'],
  ],
  'tb4a-c1-patterns/pt-chk': [
    [['10 000 more adds 1 ten thousand. Only the ten thousands digit changes.', '8 ten thousands + 1 ten thousand = 9 ten thousands', '87 309 + 10 000 = *97 309*'], ['Only the ten thousands digit changes: 87 309 + 10 000 = 97 309.', '88 309 is only 1000 more than 87 309.', '187 309 is 100 000 more than 87 309.'], 'The number that is 10 000 more than 87 309.'],
    [['1000 less takes away 1 thousand. 40 200 has 0 thousands.', '40 200 = 3 ten thousands 10 thousands 2 hundreds || rename 1 ten thousand as 10 thousands', '10 thousands − 1 thousand = 9 thousands', '40 200 − 1000 = *39 200*'], ['30 200 is 10 000 less than 40 200, not 1000 less.', 'Rename 1 ten thousand as 10 thousands, then take away 1 thousand: 39 200.', '40 100 is only 100 less than 40 200.'], 'The number that is 1000 less than 40 200.'],
    [['Each number is 250 more than the one before.', '15 750 + 250 = 16 000 || 750 + 250 = 1000, which renames as 1 thousand', 'The next number is *16 000*.'], ['15 750 + 250 = 16 000.', '15 1000 is not a number. Rename 1000 as 1 thousand: 16 000.', '15 900 is only 150 more than 15 750.'], 'The next number in the pattern.'],
  ],
  'tb4a-c1-r10/r10-chk': [
    [['63 is between 60 and 70.', 'Look at the ones digit: 3. It is less than 5.', '63 ≈ *60* || round down'], ['63 is nearer to 60 than to 70.', '70 rounds up, but the ones digit, 3, is less than 5.', '63 is the number before rounding.'], '63 rounded to the nearest ten.'],
    [['2085 is between 2080 and 2090.', 'Look at the ones digit: 5. It is exactly halfway, and 5 rounds up.', '2085 ≈ *2090* || round up'], ['2080 rounds down, but a ones digit of 5 rounds up.', 'A ones digit of 5 rounds up: 2090.', '2100 is 2085 rounded to the nearest hundred, not ten.'], '2085 rounded to the nearest ten.'],
    [['6998 is between 6990 and 7000.', 'Look at the ones digit: 8. It is 5 or more.', '6998 ≈ *7000* || round up to the next ten'], ['6990 rounds down, but the ones digit, 8, rounds up.', 'Rounding up from 6990 to the next ten gives 7000.', '6900 rounds down to a hundred. Round to the nearest ten.'], '6998 rounded to the nearest ten.'],
  ],
  'tb4a-c1-r100/r100-chk': [
    [['5730 is between 5700 and 5800.', 'Look at the tens digit: 3. It is less than 5.', '5730 ≈ *5700* || round down'], ['5730 is nearer to 5700 than to 5800.', '5800 rounds up, but the tens digit, 3, is less than 5.', '6000 is 5730 rounded to the nearest thousand.'], '5730 rounded to the nearest hundred.'],
    [['28 950 is between 28 900 and 29 000.', 'Look at the tens digit: 5. It is exactly halfway, and 5 rounds up.', '28 950 ≈ *29 000* || round up'], ['28 900 rounds down, but a tens digit of 5 rounds up.', 'A tens digit of 5 rounds up to the next hundred: 29 000.', '28 000 rounds down to a thousand. Round to the nearest hundred.'], '28 950 rounded to the nearest hundred.'],
  ],
  'tb4a-c1-r1000/r1k-chk': [
    [['43 610 is between 43 000 and 44 000.', 'Look at the hundreds digit: 6. It is 5 or more.', '43 610 ≈ *44 000* || round up'], ['43 000 rounds down, but the hundreds digit, 6, rounds up.', 'A hundreds digit of 6 rounds up: 44 000.', '40 000 is 43 610 rounded to the nearest ten thousand.'], '43 610 rounded to the nearest thousand.'],
    [['9499 is between 9000 and 10 000.', 'Look at the hundreds digit: 4. It is less than 5.', '9499 ≈ *9000* || round down'], ['Only the hundreds digit decides: 4 rounds down to 9000.', '10 000 rounds up, but the hundreds digit, 4, is less than 5.', '9500 is not a whole thousand.'], '9499 rounded to the nearest thousand.'],
    [['Round each number to the nearest thousand.', '6120 ≈ 6000 || hundreds digit 1: round down', '2890 ≈ 3000 || hundreds digit 8: round up', '6000 − 3000 = *3000*'], ['6000 − 3000 = 3000 is a quick estimate.', '4000 rounds 2890 down to 2000, but its hundreds digit, 8, rounds up.', '9000 comes from adding. The question subtracts.'], 'An estimate of 6120 − 2890.'],
  ],
  'tb4a-c2-factors/f-chk': [
    [['A factor of a number divides it exactly, with no remainder.', '54 ÷ 6 = 9 || no remainder', 'So *yes*, 6 is a factor of 54.'], ['6 × 9 = 54, so 6 divides 54 exactly.', '54 ÷ 6 = 9 with no remainder, so 6 is a factor.'], 'Whether 6 is a factor of 54.'],
    [['A factor of a number divides it exactly, with no remainder.', '30 ÷ 4 = 7 R 2 || there is a remainder', 'So *no*, 4 is not a factor of 30.'], ['4 × 7 = 28 and 4 × 8 = 32. Neither is 30.', '30 ÷ 4 leaves a remainder of 2, so 4 is not a factor.'], 'Whether 4 is a factor of 30.'],
    [['Test each number by dividing 20 by it.', '20 ÷ 4 = 5 and 20 ÷ 5 = 4 || no remainders', '20 ÷ 8 = 2 R 4 || there is a remainder', 'So *8* is not a factor of 20.'], ['4 × 5 = 20, so 4 is a factor of 20.', '5 × 4 = 20, so 5 is a factor of 20.', '20 ÷ 8 leaves a remainder, so 8 is not a factor.'], 'The number that is not a factor of 20.'],
  ],
  'tb4a-c2-cfactors/cf-chk': [
    [['Factors of 8: 1, 2, 4, 8.', 'Factors of 20: 1, 2, 4, 5, 10, 20.', 'The factors in both lists are *1, 2, 4*.'], ['1, 2 and 4 divide both 8 and 20 exactly.', '8 is not a factor of 20: 20 ÷ 8 = 2 R 4.', '5 is not a factor of 8.'], 'The common factors of 8 and 20.'],
    [['15 ÷ 5 = 3 || no remainder', '40 ÷ 5 = 8 || no remainder', '5 divides both numbers exactly, so *yes*.'], ['5 divides both 15 and 40 exactly.', '5 divides both numbers exactly, so it is a common factor.'], 'Whether 5 is a common factor of 15 and 40.'],
    [['Factors of 16: 1, 2, 4, 8, 16.', 'Factors of 24: 1, 2, 3, 4, 6, 8, 12, 24.', 'The common factors are 1, 2, 4 and 8. The greatest is *8*.'], ['4 is a common factor, but 8 is greater.', '8 is the greatest number that divides both 16 and 24.', '16 is not a factor of 24: 24 ÷ 16 = 1 R 8.'], 'The greatest common factor of 16 and 24.'],
  ],
  'tb4a-c2-multiples/m-chk': [
    [['The multiples of 7 are in the 7 times table: 7, 14, 21, 28, 35.', '5 × 7 = 35 || 35 is in the list', 'So *35* is a multiple of 7.'], ['17 ÷ 7 = 2 R 3, so 17 is not a multiple of 7.', '27 ÷ 7 = 3 R 6, so 27 is not a multiple of 7.', '5 × 7 = 35, so 35 is a multiple of 7.'], 'The multiple of 7.'],
    [['8 × 7 = 56 || 56 is in the 8 times table', 'So *yes*, 56 is a multiple of 8.'], ['8 × 7 = 56.', '56 is in the 8 times table, so it is a multiple of 8.'], 'Whether 56 is a multiple of 8.'],
    [['The 10th multiple of 9 is 10 × 9.', '10 × 9 = *90*'], ['19 adds 10 and 9. The 10th multiple means 10 × 9.', '10 × 9 = 90.', '99 is 11 × 9, the 11th multiple.'], 'The 10th multiple of 9.'],
  ],
  'tb4a-c2-cmultiples/cm-tf': [
    [['15 ÷ 3 = 5 and 15 ÷ 5 = 3 || no remainders', '30 ÷ 3 = 10 and 30 ÷ 5 = 6 || no remainders', 'So 15 and 30 are both *common multiples* of 3 and 5.']],
    [['40 = 8 × 5 || a multiple of 8', '40 = 10 × 4 || a multiple of 10', 'So 40 is a *common multiple* of 8 and 10.']],
    [['Multiples of 6: 6, 12, 18, 24, …', 'Multiples of 9: 9, 18, 27, …', 'The first number in both lists is *18*. 54 is a common multiple, but not the first.'], 'The first common multiple of 6 and 9 is *18*.'],
  ],
  'tb4a-c2-cmultiples/cm-chk': [
    [['Multiples of 3: 3, 6, 9, 12, 15, 18, 21, 24, 27, 30, …', 'Multiples of 5: 5, 10, 15, 20, 25, 30, …', 'The first two numbers in both lists are *15, 30*.'], ['15 and 30 are the first two numbers in both lists.', '8 is not a multiple of 3 or of 5.', '3 and 5 are the numbers themselves, and 3 is not a multiple of 5.'], 'The first two common multiples of 3 and 5.'],
    [['Multiples of 6: 6, 12, 18, …', 'Multiples of 9: 9, 18, …', 'The first number in both lists is *18*.'], ['6 × 3 = 18 and 9 × 2 = 18.', '36 is a common multiple, but not the first.', '54 is a common multiple, but not the first.'], 'The first common multiple of 6 and 9.'],
  ],
  'tb4a-c3-mul1/m1-chk': [
    [['5 × 6 = 30 || multiply the ones: write 0, carry 3 tens', '0 × 6 + 3 = 3 || multiply the tens and add the 3 carried', '3 × 6 = 18 || multiply the hundreds: write 8, carry 1 thousand', '1 × 6 + 1 = 7 || multiply the thousands and add the 1 carried', '1305 × 6 = *7830*'], ['1305 × 6 = 7830.', '6830 forgets the 1 thousand carried from the hundreds.', '7810 is not the product. The tens digit is 0 × 6 + 3 = 3.'], 'The answer to 1305 × 6.'],
    [['8 × 3 = 24 || multiply the ones: write 4, carry 2 tens', '1 × 3 + 2 = 5 || multiply the tens and add the 2 carried', '2 × 3 = 6 || multiply the hundreds', '4 × 3 = 12 || multiply the thousands', '4218 × 3 = *12 654*'], ['4218 × 3 = 12 654.', '12 554 is not the product. The hundreds digit is 2 × 3 = 6.', '1254 is far too small. Estimate: 4000 × 3 = 12 000.'], 'The answer to 4218 × 3.'],
    [['Round 5892 to the nearest thousand.', '5892 ≈ 6000 || hundreds digit 8: round up', '6000 × 7 = *42 000* || 6 thousands × 7 = 42 thousands'], ['6 thousands × 7 = 42 thousands = 42 000.', '35 000 rounds 5892 down to 5000. Its hundreds digit, 8, rounds up.', '4200 is 10 times too small. 6000 × 7 = 42 000.'], 'An estimate of 5892 × 7.'],
  ],
  'tb4a-c3-mul2/m2-chk': [
    [['30 = 3 × 10', '37 × 3 = 111 || multiply by 3', '111 × 10 = *1110* || then multiply by 10'], ['111 forgets to multiply by 10.', '37 × 30 = 37 × 3 × 10 = 1110.', '1100 is a rounded value, not the exact product.'], 'The answer to 37 × 30.'],
    [['54 × 6 = 324 || multiply by the ones', '54 × 20 = 1080 || multiply by the tens', '324 + 1080 = *1404* || add the two rows'], ['54 × 6 + 54 × 20 = 324 + 1080 = 1404.', '432 is 54 × 8. The 2 in 26 is 2 tens, not 2 ones.', '1304 is not the product. Check: 324 + 1080 = 1404.'], 'The answer to 54 × 26.'],
  ],
  'tb4a-c3-div/dv-chk': [
    [['36 hundreds ÷ 8 = 4 hundreds remainder 4 hundreds || divide the hundreds', '47 tens ÷ 8 = 5 tens remainder 7 tens || rename: 40 + 7 = 47 tens', '72 ones ÷ 8 = 9 ones || rename: 70 + 2 = 72 ones', '3672 ÷ 8 = *459*'], ['Check: 459 × 8 = 3672.', '449 is not the answer. Check: 449 × 8 = 3592.', '4590 is 10 times too big.'], 'The answer to 3672 ÷ 8.'],
    [['19 hundreds ÷ 4 = 4 hundreds remainder 3 hundreds || divide the hundreds', '35 tens ÷ 4 = 8 tens remainder 3 tens || rename: 30 + 5 = 35 tens', '30 ones ÷ 4 = 7 ones remainder 2 || rename: 30 + 0 = 30 ones', '1950 ÷ 4 = *487 R 2*'], ['Check: 487 × 4 + 2 = 1950.', '48 R 2 leaves out a digit. Check: 48 × 4 + 2 = 194.', '487 forgets the remainder. 487 × 4 = 1948, not 1950.'], 'The answer to 1950 ÷ 4.'],
    [['7 thousands ÷ 6 = 1 thousand remainder 1 thousand || divide the thousands', '12 hundreds ÷ 6 = 2 hundreds || rename: 10 + 2 = 12 hundreds', '1 ten ÷ 6 = 0 tens remainder 1 ten || write 0 in the tens place', '12 ones ÷ 6 = 2 ones || rename: 10 + 2 = 12 ones', '7212 ÷ 6 = *1202*'], ['Check: 1202 × 6 = 7212.', '122 leaves out the 0 in the tens place.', '1220 puts the 0 in the ones place. Check: 1220 × 6 = 7320.'], 'The answer to 7212 ÷ 6.'],
  ],
  'tb4a-c3-word/wd-chk': [
    [['Elena has 1 unit. Hana has 4 units. Together they have 5 units.', '5 units = 350', '1 unit = 350 ÷ 5 = 70', '4 units = 4 × 70 = *280* || Hana’s beads'], ['Hana has 4 units: 4 × 70 = 280.', '70 is 1 unit, Elena’s beads.', '87 divides 350 by 4. Together they have 5 units.'], 'How many beads Hana has.'],
    [['26 boxes of 48 pencils: multiply.', '48 × 6 = 288 || multiply by the ones', '48 × 20 = 960 || multiply by the tens', '288 + 960 = 1248 || add the two rows', 'There are *1248* pencils.'], ['48 × 26 = 1248 pencils.', '1148 is not the product. Check: 288 + 960 = 1248.', '74 adds 48 and 26. 26 boxes of 48 means multiply.'], 'How many pencils there are.'],
  ],
  'tb4a-c4-tables/tb-chk': [
    [['Read down the Girls column of the table.', 'Compare the numbers for 4A, 4B and 4C.', '*4C* has the greatest number of girls.'], ['4A has fewer girls than 4C.', '4B has fewer girls than 4C.', '4C has the greatest number in the Girls column.'], 'Which class has the most girls.'],
    [['Read down the Boys column: 18, 21 and 16.', '18 + 21 = 39 || 4A + 4B', '39 + 16 = *55* || + 4C', 'There are 55 boys altogether.'], ['18 + 21 + 16 = 55 boys.', '59 is not the total. 18 + 21 + 16 = 55.', '114 is the number of boys and girls. We want only the boys.'], 'How many boys there are altogether.'],
  ],
  'tb4a-c4-line/lg-chk': [
    [['Find 1 pm on the horizontal axis.', 'Go up to the line, then across to the vertical axis.', 'The line graph reads *29 °C* at 1 pm.'], ['Reading up from 1 pm and across gives 29 °C.', '32 °C is the temperature at a different time.', '26 °C is the temperature at a different time.'], 'The temperature at 1 pm.'],
    [['The warmest time is the highest point on the line.', 'Find the highest point and read down to the time.', 'It was warmest at *11 am*.'], ['At 10 am the line is lower than at 11 am.', 'The highest point of the line is at 11 am.', 'At 12 pm the line has come down from its highest point.'], 'When it was warmest.'],
  ],
  'tb4a-c5-mixed/mx-chk': [
    [['A mixed number is a whole number and a proper fraction.', 'Write the wholes first, then the fraction.', '3 wholes and 1/5 = *3 1/5*'], ['3 wholes and 1/5 make 3 1/5.', '1/5 forgets the 3 wholes.', '4/5 adds the 3 to the numerator. The 3 is wholes, not fifths.'], 'How to write 3 wholes and 1/5.'],
    [['4 2/3 is 4 wholes and 2/3 more.', '2/3 is less than 1 whole, so 4 2/3 is less than 5.', 'So 4 2/3 is between *4 and 5*.'], ['4 2/3 is more than 4, so it is not between 3 and 4.', '4 2/3 is more than 4 and less than 5.', '2 and 3 are far too small. 4 2/3 has 4 wholes.'], 'Which two whole numbers 4 2/3 is between.'],
    [['Keep the whole number: 2.', '6/8 = (6 ÷ 2)/(8 ÷ 2) = 3/4 || simplify the fraction: divide by 2', '2 6/8 = *2 3/4*'], ['6/8 = 3/4, so 2 6/8 = 2 3/4.', '2 1/2 = 2 4/8, not 2 6/8.', '1 6/8 changes the whole number. Simplify only the fraction.'], 'The simplest form of 2 6/8.'],
  ],
  'tb4a-c5-improper/im-chk': [
    [['In a proper fraction, the numerator is smaller than the denominator.', 'In 9/8, the numerator, 9, is greater than the denominator, 8.', 'So 9/8 is *improper*. It is more than 1 whole.'], ['A proper fraction is less than 1 whole. 9/8 is more than 1.', '9/8 has a numerator greater than its denominator, so it is improper.'], 'Whether 9/8 is a proper or an improper fraction.'],
    [['5/5 is 5 fifths.', '5 fifths make 1 whole.', '5/5 = 1, so it is *equal to 1*.'], ['A fraction less than 1 has fewer than 5 fifths here.', '5 fifths make exactly 1 whole.', 'A fraction more than 1 has more than 5 fifths here.'], 'How 5/5 compares with 1.'],
    [['Each whole has 3 thirds.', '2 × 3 = 6 || 2 wholes of 3 thirds each', '2 wholes = *6/3*'], ['6/3 = 6 ÷ 3 = 2 wholes.', '2/3 is less than 1 whole.', '3/2 is 3 halves, not thirds.'], 'How many thirds make 2 wholes.'],
  ],
  'tb4a-c5-convert/cv-match': ['how: Multiply the whole number by the denominator, add the numerator, and keep the denominator.', '3 1/3: 3 × 3 + 1 = 10, so *10/3*.', '3 5/6: 3 × 6 + 5 = 23, so *23/6*.', '1 3/4: 1 × 4 + 3 = 7, so *7/4*.', '2 1/2: 2 × 2 + 1 = 5, so *5/2*.'],
  'tb4a-c5-convert/cv-chk': [
    [['3 × 3 = 9 || each whole is 3 thirds: 3 wholes = 9 thirds', '9 + 1 = 10 || add the 1 third', '3 1/3 = *10/3*'], ['3 wholes are 9 thirds, and 1 more third makes 10/3.', '4/3 adds 3 + 1. Multiply the whole number by 3 first.', '7/3 = 2 1/3, not 3 1/3.'], 'The improper fraction equal to 3 1/3.'],
    [['23 ÷ 6 = 3 R 5 || 3 wholes, with 5 sixths left over', '23/6 = *3 5/6*'], ['3 × 6 + 5 = 23, so 23/6 = 3 5/6.', '4 1/6 = 25/6, not 23/6.', '2 11/6 still has an improper fraction part. Take out another whole.'], 'The mixed number equal to 23/6.'],
  ],
  'tb4a-c5-compare/fcp-chk': [
    [['Compare each fraction with 1 whole.', '9/10 is less than 1, because 9 is less than 10.', '11/10 is more than 1, because 11 is more than 10.', 'So *11/10* is greater.'], ['9/10 is less than 1 whole.', '11/10 is more than 1 whole, so it is greater.'], 'The greater fraction.'],
    [['Change 7/3 to a mixed number.', '7 ÷ 3 = 2 R 1 || 2 wholes, with 1 third left over', '7/3 = 2 1/3', 'The two numbers are equal: 2 1/3 *=* 7/3.'], ['> says 2 1/3 is greater, but the two numbers are equal.', '< says 2 1/3 is smaller, but the two numbers are equal.', '7/3 = 2 1/3, so the sign is =.'], 'Which sign goes between 2 1/3 and 7/3.'],
  ],
  'tb4a-c6-addsub/as-chk': [
    [['Change both fractions to twelfths, since 12 is a common multiple of 4 and 3.', '1/4 = 3/12 and 2/3 = 8/12', '3/12 + 8/12 = *11/12* || add the numerators'], ['3/7 adds the numerators and the denominators.', '3 twelfths + 8 twelfths = 11 twelfths.', '3/12 is only 1/4. Add 8/12 for the 2/3.'], 'The answer to 1/4 + 2/3.'],
    [['Change 1/2 to sixths.', '1/2 = 3/6', '5/6 − 3/6 = 2/6 || subtract the numerators', '2/6 = *1/3* || simplify: divide by 2'], ['2/6 = 1/3 in simplest form.', '4/4 subtracts the numerators and the denominators.', '2/3 = 4/6. That takes away only 1/6.'], 'The answer to 5/6 − 1/2.'],
    [['Change 1/4 to eighths: 1/4 = 2/8.', '2 + 1 = 3 || add the wholes', '2/8 + 3/8 = 5/8 || add the fractions', '2 1/4 + 1 3/8 = *3 5/8*'], ['3 wholes and 5 eighths make 3 5/8.', '3 4/12 adds the numerators and the denominators.', '3 1/2 = 3 4/8. Check the eighths: 2/8 + 3/8 = 5/8.'], 'The answer to 2 1/4 + 1 3/8.'],
  ],
  'tb4a-c6-word1/fw-chk': [
    [['*How far* altogether means add the two distances.', '2/3 = 4/6 || change to sixths', '4/6 km + 1/6 km = *5/6 km* || add the numerators'], ['2/3 km + 1/6 km = 5/6 km.', '3/9 km adds the numerators and the denominators.', '1/2 km comes from subtracting. Altogether means add.'], 'How far it is altogether.'],
    [['1 h = 60 min', '1/3 of 60 min = 60 min ÷ 3 || find 1 third', '= *20 min*'], ['60 ÷ 3 = 20, so 1/3 h = 20 min.', '30 min is 1/2 h.', '33 min takes 1 h as 100 min. 1 h = 60 min.'], 'How many minutes are in 1/3 h.'],
  ],
  'tb4a-c6-set/st-chk': [
    [['1/4 of 28 means 1 of 4 equal parts of 28.', '28 ÷ 4 = *7* || 1 unit'], ['28 ÷ 4 = 7, so 1/4 of 28 is 7.', '4 is the number of equal parts, not the size of one part.', '21 is 3/4 of 28.'], 'The value of 1/4 of 28.'],
    [['1/4 of 28 is 1 unit.', '28 ÷ 4 = 7 || 1 unit', '3/4 of 28 = 3 × 7 = *21* || 3 units'], ['3 units of 7 make 21.', '7 is only 1/4 of 28.', '24 is 28 − 4. Find 3 units of 7.'], 'The value of 3/4 of 28.'],
    [['1/6 of 42 is 1 unit.', '42 ÷ 6 = 7 || 1 unit', '5/6 of 42 = 5 × 7 = *35* || 5 units'], ['5 units of 7 make 35.', '7 is only 1/6 of 42.', '36 is 42 − 6. Find 5 units of 7.'], 'The value of 5/6 of 42.'],
  ],
  'tb4a-c6-word2/sw-chk': [
    [['1 − 5/9 = 4/9 || 5/9 are girls, so the rest, 4/9, are boys', '36 ÷ 9 = 4 || 1 unit', '4 × 4 = 16 || 4 units are boys', 'There are *16* boys.'], ['4 units of 4 make 16 boys.', '20 is the number of girls: 5 units of 4.', '4 is only 1 unit.'], 'How many boys there are.'],
    [['1 − 2/3 = 1/3 || 2/3 were sold, so 1/3 was left', '1/3 of 48 = 48 ÷ 3 = 16 || 1 unit', '*16* cakes were left.'], ['1/3 of 48 = 16 cakes were left.', '32 is the number of cakes sold: 2/3 of 48.', '24 is half of 48. One third was left.'], 'How many cakes were left.'],
  ],
  'tb4a-c7-naming/nm-chk': [
    [['An angle can be named with three letters.', 'The vertex is always the middle letter.', 'In ∠PQR, the vertex is *Q*.'], ['P is a point on one arm, not the vertex.', 'Q is the middle letter, so it is the vertex.', 'R is a point on the other arm, not the vertex.'], 'The vertex of ∠PQR.'],
    [['A right angle is a quarter turn.', '360° ÷ 4 = 90° || a full turn is 360°', 'A right angle is *90°*.'], ['45° is half of a right angle.', 'A quarter of a full turn is 90°.', '180° is a half turn, the angle on a straight line.'], 'How many degrees are in a right angle.'],
  ],
  'tb4a-c7-measure/ms-chk': [
    [['A right angle is 90°.', '140° > 90°', 'So 140° is *bigger* than a right angle. It is an obtuse angle.'], ['An angle smaller than a right angle is less than 90°.', '140° is more than 90°, so it is bigger than a right angle.'], 'How 140° compares with a right angle.'],
    [['An acute angle is less than 90°.', '35° < 90° and 145° > 90°', 'So the reading is *35°*.'], ['35° is less than 90°, so it is acute.', '145° is obtuse. It was read from the other scale of the protractor.'], 'Which reading is the acute angle.'],
  ],
  'tb4a-c8-properties/pr-chk': [
    [['A rectangle has 4 corners.', 'Every angle of a rectangle is a right angle.', 'So a rectangle has *4* right angles.'], ['2 misses two of the corners.', 'A rectangle has a right angle at each of its 4 corners.', 'A rectangle has a right angle at every corner.'], 'How many right angles a rectangle has.'],
    [['∠x = 90° − 47° || ∠x and 47° make a right angle, 90°', '= *43°*'], ['Check: 43° + 47° = 90°.', '53° is not the answer. Check: 53° + 47° = 100°.', '133° is 180° − 47°. The two angles make a right angle, 90°.'], 'The size of ∠x.'],
  ],
}
