import type { Scaffolds } from './teach-scaffold'

/** Find out more for Textbook 4A, chapters 1 to 8. */
export const SC_4A: Scaffolds = {
  'tb4a-c1-count/c-chk': [
    [['Count in ten thousands: 10 000, 20 000, … 100 000.', 'Count the jumps: 10.', '*10* ten thousands make 100 000.'], ['Yes! 10 × 10 000 = 100 000.', '100 ten thousands is 1 000 000.', '1000 ten thousands is far too many.'], 'How many ten thousands make 100 000.'],
    [['Ten thousands 6, thousands 2.', 'No hundreds, no tens: write 0 in each. Ones 9.', 'The number is *62 009*.'], ['629 forgets the empty places.', 'Yes! 6, 2, 0, 0, 9.', '60 209 puts the 2 in the hundreds place.'], 'The number with 6 ten thousands, 2 thousands and 9 ones.'],
    [['Each number is 1000 more.', '49 000 + 1000: 49 thousands + 1 = 50 thousands.', 'The next number is *50 000*.'], ['Yes! The thousands renamed into a ten thousand.', '410 000 writes 10 on the end. Rename instead.', '49 100 adds only 100.'], 'The next number in the pattern.'],
  ],
  'tb4a-c1-tth/p-chk': [
    [['29 614: ten thousands 2, thousands 9.', 'The 9 is in the *thousands* place.', '9 thousands is worth *9000*.'], ['9 is just the digit.', '900 would be the hundreds place.', 'Yes! 9 thousands.'], 'What the 9 is worth.'],
    [['50 000 is 5 ten thousands. 300 is 3 hundreds. 7 is 7 ones.', 'No thousands and no tens: write 0 in each.', 'The number is *50 307*.'], ['5037 forgets the ten thousands place.', 'Yes! 5, 0, 3, 0, 7.', '53 007 puts the 3 in the thousands place.'], 'The number 50 000 + 300 + 7.'],
    [['A 5-digit number has five places.', 'The first, on the left, is the ten thousands.', 'In 81 436 that digit is *8*.'], ['Yes! 8 is in the ten thousands place.', '1 is in the thousands place.', '4 is in the hundreds place.'], 'The ten thousands digit of 81 436.'],
  ],
  'tb4a-c1-compare/cp-chk': [
    [['Ten thousands and thousands are the same: 70.', 'Compare the hundreds: 1 and 9.', '9 hundreds > 1 hundred, so *70 911* is greater.'], ['70 199 has only 1 hundred.', 'Yes! More hundreds.'], 'The greater number.'],
    [['Compare the thousands: 40, 40, 49. 49 005 is greatest.', 'Of 40 950 and 40 509, compare hundreds: 5 < 9.', 'Smallest first: *40 509, 40 950, 49 005*.'], ['Yes! Smallest to greatest.', 'This is greatest first.', '40 950 is not smaller than 40 509.'], 'The numbers in order from the smallest.'],
  ],
  'tb4a-c1-patterns/pt-chk': [
    [['10 000 more changes the ten thousands digit.', '8 ten thousands + 1 = 9 ten thousands.', '87 309 + 10 000 = *97 309*.'], ['Yes! Only the ten thousands digit changes.', '88 309 adds 1000.', '187 309 adds 100 000.'], 'The number 10 000 more than 87 309.'],
    [['1000 less: take 1 from the thousands.', '40 200 has 0 thousands. Rename 1 ten thousand as 10 thousands.', '10 − 1 = 9 thousands: *39 200*.'], ['30 200 takes away 10 000.', 'Yes! Rename, then subtract.', '40 100 takes away 100.'], 'The number 1000 less than 40 200.'],
    [['Each number is 250 more.', '15 750 + 250: 750 + 250 = 1000.', '15 000 + 1000 = *16 000*.'], ['Yes! 15 750 + 250 = 16 000.', '15 1000 is not a number. Rename 1000 as 1 thousand.', '15 900 adds only 150.'], 'The next number in the pattern.'],
  ],
  'tb4a-c1-r10/r10-chk': [
    [['63 is between 60 and 70.', 'The ones digit is 3: less than 5.', 'Round down: *60*.'], ['Yes! 63 is nearer to 60.', '70 rounds up. 3 is less than 5.', '63 is not rounded.'], '63 to the nearest ten.'],
    [['2085 is between 2080 and 2090.', 'The ones digit is 5: halfway.', 'Halfway rounds up: *2090*.'], ['2080 rounds down. 5 rounds up.', 'Yes! 5 rounds up.', '2100 rounds to the nearest hundred.'], '2085 to the nearest ten.'],
    [['6998 is between 6990 and 7000.', 'The ones digit is 8: round up.', 'The ten after 6990 is *7000*.'], ['6990 rounds down. 8 rounds up.', 'Yes! Rounding up crosses into 7000.', '6900 rounds to the hundred, the wrong way.'], '6998 to the nearest ten.'],
  ],
  'tb4a-c1-r100/r100-chk': [
    [['5730 is between 5700 and 5800.', 'Look at the tens digit: 3.', '3 < 5, so round down: *5700*.'], ['Yes! 5730 is nearer to 5700.', '5800 rounds up. 3 tens rounds down.', '6000 rounds to the nearest thousand.'], '5730 to the nearest hundred.'],
    [['28 950 is between 28 900 and 29 000.', 'The tens digit is 5: halfway.', 'Round up: *29 000*.'], ['28 900 rounds down. 5 rounds up.', 'Yes! 5 rounds up.', '28 000 rounds to the thousand, the wrong way.'], '28 950 to the nearest hundred.'],
  ],
  'tb4a-c1-r1000/r1k-chk': [
    [['43 610 is between 43 000 and 44 000.', 'Look at the hundreds digit: 6.', '6 ≥ 5, so round up: *44 000*.'], ['43 000 rounds down. 6 rounds up.', 'Yes! 6 hundreds rounds up.', '40 000 rounds to the ten thousand.'], '43 610 to the nearest thousand.'],
    [['9499 is between 9000 and 10 000.', 'The hundreds digit is 4.', '4 < 5, so round down: *9000*.'], ['Yes! Only the hundreds digit decides.', '10 000 rounds up. 4 rounds down.', '9500 is not a thousand.'], '9499 to the nearest thousand.'],
    [['Round each to the nearest thousand.', '6120 ≈ 6000. 2890 ≈ 3000.', '6000 − 3000 = *3000*.'], ['Yes! A quick estimate.', '4000 rounds 2890 down to 2000. Its hundreds digit is 8.', '9000 adds.'], 'An estimate of 6120 − 2890.'],
  ],
  'tb4a-c2-factors/f-chk': [
    [['A factor divides exactly.', '54 ÷ 6 = 9, no remainder.', 'So *yes*, 6 is a factor.'], ['Yes! 6 × 9 = 54.', '54 ÷ 6 has no remainder, so it is a factor.'], 'Whether 6 divides 54 exactly.'],
    [['30 ÷ 4 = 7 R 2.', 'There is a remainder.', 'So *no*, 4 is not a factor.'], ['4 × 7 = 28 and 4 × 8 = 32. Neither is 30.', 'Yes! 30 ÷ 4 has a remainder.'], 'Whether 4 divides 30 exactly.'],
    [['Test each: 20 ÷ 4 = 5. 20 ÷ 5 = 4.', '20 ÷ 8 = 2 R 4.', '*8* is not a factor.'], ['4 × 5 = 20, so 4 is a factor.', '5 × 4 = 20, so 5 is a factor.', 'Yes! 20 ÷ 8 has a remainder.'], 'The number that is not a factor of 20.'],
  ],
  'tb4a-c2-cfactors/cf-chk': [
    [['Factors of 8: 1, 2, 4, 8.', 'Factors of 20: 1, 2, 4, 5, 10, 20.', 'In both: *1, 2, 4*.'], ['Yes! They divide both.', '8 does not divide 20.', '5 does not divide 8.'], 'The common factors of 8 and 20.'],
    [['15 ÷ 5 = 3.', '40 ÷ 5 = 8.', '5 divides both, so *yes*.'], ['Yes! It divides 15 and 40.', '5 divides both exactly, so it is a common factor.'], 'Whether 5 divides both numbers.'],
    [['Factors of 16: 1, 2, 4, 8, 16.', 'Factors of 24: 1, 2, 3, 4, 6, 8, 12, 24.', 'The biggest in both: *8*.'], ['4 is common, but 8 is bigger.', 'Yes! 8 divides 16 and 24.', '16 does not divide 24.'], 'The greatest common factor of 16 and 24.'],
  ],
  'tb4a-c2-multiples/m-chk': [
    [['Say the 7 times table: 7, 14, 21, 28, 35.', '35 is on the list.', '*35* is a multiple of 7.'], ['17 ÷ 7 has a remainder.', '27 ÷ 7 has a remainder.', 'Yes! 5 × 7 = 35.'], 'Which number is a multiple of 7.'],
    [['8 × 7 = 56.', '56 is in the 8 times table.', 'So *yes*.'], ['Yes! 8 × 7 = 56.', '56 is in the table of 8, so it is a multiple.'], 'Whether 56 is in the table of 8.'],
    [['The 10th multiple is 10 × 9.', '10 × 9 = 90.', 'The 10th multiple is *90*.'], ['19 adds 10 and 9.', 'Yes! 10 × 9 = 90.', '99 is the 11th multiple.'], 'The 10th multiple of 9.'],
  ],
  'tb4a-c2-cmultiples/cm-tf': [
    [['15 ÷ 3 = 5, 15 ÷ 5 = 3.', '30 ÷ 3 = 10, 30 ÷ 5 = 6.', 'Both are common multiples. True.']],
    [['40 = 8 × 5.', '40 = 10 × 4.', 'So 40 is a common multiple. True.']],
    [['Multiples of 6: 6, 12, *18*, 24 …', 'Multiples of 9: 9, *18*, 27 …', 'The first in both is 18. 54 is a later one.'], 'The first common multiple of 6 and 9 is *18*.'],
  ],
  'tb4a-c2-cmultiples/cm-chk': [
    [['Multiples of 3: 3, 6, 9, 12, 15, 18, … 30.', 'Multiples of 5: 5, 10, 15, 20, 25, 30.', 'In both: *15, 30*.'], ['Yes! The first two in both lists.', '8 is not a multiple of either.', '3 and 5 are the numbers, not their multiples.'], 'The first two common multiples.'],
    [['Multiples of 6: 6, 12, 18 …', 'Multiples of 9: 9, 18 …', 'The smallest in both: *18*.'], ['Yes! 6 × 3 = 9 × 2 = 18.', '36 is common but not the first.', '54 is common but not the first.'], 'The first common multiple of 6 and 9.'],
  ],
  'tb4a-c3-mul1/m1-chk': [
    [['Ones: 5 × 6 = 30. Write 0, carry 3.', 'Tens: 0 × 6 + 3 = 3. Hundreds: 3 × 6 = 18. Write 8, carry 1.', 'Thousands: 1 × 6 + 1 = 7. *7830*.'], ['Yes! 7830.', '6830 forgets the carried thousand.', '7810 forgets the carried 3 tens.'], 'The answer to 1305 × 6.'],
    [['Ones: 8 × 3 = 24. Write 4, carry 2.', 'Tens: 1 × 3 + 2 = 5. Hundreds: 2 × 3 = 6.', 'Thousands: 4 × 3 = 12. *12 654*.'], ['Yes! 12 654.', '12 554 forgets the carried 2.', '1254 drops a digit.'], 'The answer to 4218 × 3.'],
    [['Round 5892 to 6000.', '6000 × 7 = 42 000.', 'The estimate is *42 000*.'], ['Yes! 6 × 7 = 42 thousands.', '35 000 rounds 5892 down to 5000. Round up.', '4200 is ten times too small.'], 'An estimate of 5892 × 7.'],
  ],
  'tb4a-c3-mul2/m2-chk': [
    [['30 = 3 × 10.', '37 × 3 = 111.', '111 × 10 = *1110*.'], ['111 forgets the × 10.', 'Yes! 111 tens.', '1100 rounds the answer.'], 'The answer to 37 × 30.'],
    [['Ones row: 54 × 6 = 324.', 'Tens row: 54 × 20 = 1080.', '324 + 1080 = *1404*.'], ['Yes! Add the two rows.', '432 forgets the 0 in the tens row.', '1304 adds the rows wrongly.'], 'The answer to 54 × 26.'],
  ],
  'tb4a-c3-div/dv-chk': [
    [['36 ÷ 8 = 4 R 4. Rename: 47 tens.', '47 ÷ 8 = 5 R 7. Rename: 72 ones.', '72 ÷ 8 = 9. *459*.'], ['Yes! Check: 459 × 8 = 3672.', '449 forgets a remainder.', '4590 adds a zero.'], 'The answer to 3672 ÷ 8.'],
    [['19 ÷ 4 = 4 R 3. Rename: 35 tens. 35 ÷ 4 = 8 R 3.', 'Rename: 30 ones. 30 ÷ 4 = 7 R 2.', 'The answer is *487 R 2*.'], ['Yes! Check: 487 × 4 + 2 = 1950.', '48 R 2 drops a digit.', '487 forgets the remainder.'], 'The answer to 1950 ÷ 4.'],
    [['7 ÷ 6 = 1 R 1. Rename: 12 hundreds ÷ 6 = 2.', 'Tens: 1 ÷ 6 = 0. Write 0. Rename: 12 ones.', '12 ÷ 6 = 2. *1202*.'], ['Yes! Check: 1202 × 6 = 7212.', '122 forgets the 0 in the tens.', '1220 puts the 0 in the wrong place.'], 'The answer to 7212 ÷ 6.'],
  ],
  'tb4a-c3-word/wd-chk': [
    [['Elena: 1 unit. Hana: 4 units. Together: 5 units.', '5 units = 350, so 1 unit = 70.', 'Hana: 4 × 70 = *280*.'], ['Yes! 4 units of 70.', '70 is Elena’s, 1 unit.', '87 divides 350 by 4. Count all 5 units.'], 'How many beads Hana has.'],
    [['26 boxes of 48: 48 × 26.', '48 × 6 = 288. 48 × 20 = 960.', '288 + 960 = *1248*.'], ['Yes! 1248 pencils.', '1148 adds the rows wrongly.', '74 adds 48 and 26.'], 'How many pencils there are.'],
  ],
  'tb4a-c4-tables/tb-chk': [
    [['Read down the Girls column.', 'Compare the numbers for 4A, 4B and 4C.', '*4C* has the biggest number.'], ['4A has fewer girls than 4C.', '4B has fewer girls than 4C.', 'Yes! 4C has the most girls.'], 'Which class has the most girls.'],
    [['Read down the Boys column: 18, 21, 16.', 'Add them: 18 + 21 = 39. 39 + 16 = 55.', 'There are *55* boys.'], ['Yes! 18 + 21 + 16 = 55.', '59 adds wrongly.', '114 is everyone: boys and girls.'], 'How many boys there are altogether.'],
  ],
  'tb4a-c4-line/lg-chk': [
    [['Find 1 pm on the bottom axis.', 'Go up to the line, then across to the scale.', 'It reads *29 °C*.'], ['Yes! Read across from 1 pm.', '32 °C is a different time.', '26 °C is a different time.'], 'The temperature at 1 pm.'],
    [['Warmest is the highest point on the line.', 'Find the peak and read down to the time.', 'It is *11 am*.'], ['10 am is lower than 11 am.', 'Yes! The highest point.', 'At 12 pm the line has come down.'], 'When it was warmest.'],
  ],
  'tb4a-c5-mixed/mx-chk': [
    [['A mixed number: the wholes, then the fraction.', '3 wholes and 1/5.', 'We write *3 1/5*.'], ['Yes! 3 and 1/5.', '1/5 forgets the 3 wholes.', '4/5 adds 3 to the numerator.'], 'How to write 3 wholes and 1/5.'],
    [['4 2/3 is 4 wholes and a bit more.', 'It is less than 5 wholes.', 'So it is between *4 and 5*.'], ['3 and 4 is too small. It has 4 wholes.', 'Yes! More than 4, less than 5.', '2 and 3 is far too small.'], 'Which whole numbers 4 2/3 is between.'],
    [['Keep the whole number: 2.', 'Simplify 6/8: divide both by 2 = 3/4.', '2 6/8 = *2 3/4*.'], ['Yes! 6/8 = 3/4.', '2 1/2 = 2 4/8, not 2 6/8.', '1 6/8 changes the whole number.'], 'The simplest form of 2 6/8.'],
  ],
  'tb4a-c5-improper/im-chk': [
    [['Proper: numerator smaller than denominator.', '9/8: 9 is bigger than 8.', 'So it is *improper*.'], ['Proper fractions are less than 1. 9/8 is more.', 'Yes! 9/8 is more than 1 whole.'], 'Whether 9/8 is proper or improper.'],
    [['5/5 is 5 fifths.', '5 fifths make 1 whole.', 'So 5/5 is *equal to 1*.'], ['Less than 1 needs fewer than 5 fifths.', 'Yes! 5/5 = 1.', 'More than 1 needs more than 5 fifths.'], 'How 5/5 compares with 1.'],
    [['Each whole has 3 thirds.', '2 wholes: 2 × 3 = 6 thirds.', 'That is *6/3*.'], ['Yes! 6/3 = 2.', '2/3 is less than 1.', '3/2 is halves, not thirds.'], 'How many thirds make 2 wholes.'],
  ],
  'tb4a-c5-convert/cv-match': ['how: Whole × denominator + numerator, over the same denominator.', '3 × 3 + 1 = 10: *10/3*.', '3 × 6 + 5 = 23: *23/6*.', '1 × 4 + 3 = 7: *7/4*.', '2 × 2 + 1 = 5: *5/2*.'],
  'tb4a-c5-convert/cv-chk': [
    [['Each whole is 3 thirds: 3 × 3 = 9.', 'Add the 1 third: 9 + 1 = 10.', '3 1/3 = *10/3*.'], ['Yes! 10 thirds.', '4/3 adds 3 + 1. Multiply first.', '7/3 is 2 1/3.'], 'The improper fraction for 3 1/3.'],
    [['23 ÷ 6 = 3 R 5.', '3 wholes and 5 sixths left.', '23/6 = *3 5/6*.'], ['Yes! 3 × 6 + 5 = 23.', '4 1/6 = 25/6.', '2 11/6 has an improper part. Take out another whole.'], 'The mixed number for 23/6.'],
  ],
  'tb4a-c5-compare/fcp-chk': [
    [['Compare each with 1.', '9/10 < 1. 11/10 > 1.', 'So *11/10* is greater.'], ['9/10 is less than 1 whole.', 'Yes! It is more than 1.'], 'The greater fraction.'],
    [['Change 7/3 to a mixed number.', '7 ÷ 3 = 2 R 1, so 7/3 = 2 1/3.', 'They are equal: *=*.'], ['> says 2 1/3 is greater. They are the same.', '< says 2 1/3 is smaller. They are the same.', 'Yes! 7/3 = 2 1/3.'], 'Which sign goes between them.'],
  ],
  'tb4a-c6-addsub/as-chk': [
    [['Rename as twelfths: 1/4 = 3/12, 2/3 = 8/12.', '3/12 + 8/12 = 11/12.', 'The answer is *11/12*.'], ['3/7 adds the tops and the bottoms.', 'Yes! 11 twelfths.', '3/12 adds wrongly.'], 'The total of 1/4 and 2/3.'],
    [['Rename 1/2 as 3/6.', '5/6 − 3/6 = 2/6.', 'Simplify: 2/6 = *1/3*.'], ['Yes! 2/6 = 1/3.', '4/4 subtracts the tops and the bottoms.', '2/3 is 4/6. Check the subtraction.'], 'What is left when 1/2 is taken from 5/6.'],
    [['Rename 1/4 as 2/8.', 'Wholes: 2 + 1 = 3. Eighths: 2/8 + 3/8 = 5/8.', 'The answer is *3 5/8*.'], ['Yes! 3 and 5 eighths.', '3 4/12 adds the denominators.', '3 1/2 = 3 4/8. Check the eighths.'], 'The total of 2 1/4 and 1 3/8.'],
  ],
  'tb4a-c6-word1/fw-chk': [
    [['Rename 2/3 as 4/6.', '4/6 + 1/6 = 5/6.', 'The distance is *5/6 km*.'], ['Yes! 5 sixths of a km.', '3/9 adds the denominators.', '1/2 subtracts.'], 'How far it is altogether.'],
    [['1 h = 60 min.', '1/3 of 60 = 60 ÷ 3.', '= *20 min*.'], ['Yes! 60 ÷ 3 = 20.', '30 min is half an hour.', '33 min treats an hour as 100 min.'], 'How many minutes are in 1/3 h.'],
  ],
  'tb4a-c6-set/st-chk': [
    [['1/4 of 28: share 28 into 4 groups.', '28 ÷ 4 = 7.', 'The answer is *7*.'], ['Yes! 4 groups of 7.', '4 is the number of groups.', '21 is 3/4 of 28.'], '1/4 of 28.'],
    [['1/4 of 28 = 7.', '3/4 is 3 groups of 7.', '3 × 7 = *21*.'], ['Yes! 3 units of 7.', '7 is only 1/4.', '24 subtracts 4 from 28.'], '3/4 of 28.'],
    [['42 ÷ 6 = 7: 1 unit.', '5/6 is 5 units.', '5 × 7 = *35*.'], ['Yes! 5 units of 7.', '7 is only 1/6.', '36 subtracts 6 from 42.'], '5/6 of 42.'],
  ],
  'tb4a-c6-word2/sw-chk': [
    [['Girls are 5/9, so boys are 4/9.', '36 ÷ 9 = 4: 1 unit.', 'Boys: 4 × 4 = *16*.'], ['Yes! 4 units of 4.', '20 is the number of girls.', '4 is only 1 unit.'], 'How many boys there are.'],
    [['Sold 2/3, so 1/3 is left.', '1/3 of 48 = 48 ÷ 3.', '= *16* cakes.'], ['Yes! 1 unit of 16.', '32 is the number sold.', '24 is half of 48.'], 'How many cakes were left.'],
  ],
  'tb4a-c7-naming/nm-chk': [
    [['An angle is named with three letters.', 'The vertex is always the *middle* letter.', 'In ∠PQR the vertex is *Q*.'], ['P is the end of one arm.', 'Yes! The middle letter.', 'R is the end of the other arm.'], 'The vertex of ∠PQR.'],
    [['A right angle is a quarter turn.', 'A full turn is 360°. 360 ÷ 4 = 90.', 'A right angle is *90°*.'], ['45° is half a right angle.', 'Yes! A quarter turn.', '180° is a straight line.'], 'How many degrees are in a right angle.'],
  ],
  'tb4a-c7-measure/ms-chk': [
    [['A right angle is 90°.', 'Compare: 140° > 90°.', 'So 140° is *bigger*.'], ['Smaller would be less than 90°.', 'Yes! 140 is more than 90.'], 'How 140° compares with a right angle.'],
    [['Acute means less than 90°.', '35° < 90°. 145° > 90°.', 'So the reading is *35°*.'], ['Yes! It is less than 90°.', '145° is obtuse. It is read from the wrong scale.'], 'Which reading is the acute angle.'],
  ],
  'tb4a-c8-properties/pr-chk': [
    [['A rectangle has 4 corners.', 'Every corner is a right angle.', 'So it has *4* right angles.'], ['2 forgets two corners.', 'Yes! One at each corner.', 'A rectangle has right angles at every corner.'], 'How many right angles a rectangle has.'],
    [['∠x and 47° make a right angle: 90°.', '∠x = 90° − 47°.', '= *43°*.'], ['Yes! Check: 43 + 47 = 90.', '53° subtracts wrongly.', '133° uses 180° instead of 90°.'], 'The size of ∠x.'],
  ],
}
