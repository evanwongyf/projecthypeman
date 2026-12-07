import type { Scaffolds } from './teach-scaffold'

/** Find out more for Textbook 3A, chapters 1 to 3. */
export const SC_3A: Scaffolds = {
  'tb3a-c1-count/c-tf': [
    [['4999 is 4 thousands, 9 hundreds, 9 tens, 9 ones.', 'Add 1: each 9 renames into the next place.', 'That makes 5 thousands: 5000. True.']],
    [['10 hundreds make *1000*.', '10 thousands make 10 000.', 'So 10 hundreds make 1000, not 10 000.'], '10 hundreds make *1000*.'],
    [['7800 is 78 hundreds. 7900 is 79 hundreds.', '1 more hundred makes 80 hundreds.', '80 hundreds is 8000. True.']],
    [['6 thousands, 0 hundreds, 3 tens, 2 ones.', 'The hundreds place is empty: write 0.', 'The number is 6032, not 632.'], '6 thousands, 3 tens and 2 ones is *6032*.'],
  ],
  'tb3a-c1-count/c-chk': [
    [['4999 + 1: the ones become 10.', 'Rename: 10 ones → 1 ten, 10 tens → 1 hundred, 10 hundreds → 1 thousand.', 'That gives *5000*.'], ['4000 is 999 less.', '49 910 writes 10 on the end. Rename instead.', 'Yes! 4999 + 1 = 5000.', '4900 is 99 less.'], 'The number just after 4999.'],
    [['Counting in hundreds adds 100.', '7900 + 100: 79 hundreds + 1 hundred = 80 hundreds.', '80 hundreds is *8000*.'], ['7910 adds only 10.', 'Yes! 7900 + 100 = 8000.', '7000 goes back down.', '10 000 adds 2100.'], 'The next number when counting in hundreds.'],
    [['Count in thousands: 1000, 2000, … 10 000.', 'Count the jumps: 10.', '*10* thousands make 10 000.'], ['Yes! 10 × 1000 = 10 000.', '100 thousands is 100 000.', '1000 thousands is a million.', '4 thousands is only 4000.'], 'How many thousands make 10 000.'],
    [['Count each kind of block: 6 thousands, 0 hundreds, 3 tens, 2 ones.', 'There are no hundreds: write a 0 there.', 'The number is *6032*.'], ['632 forgets the empty hundreds place.', '6302 puts 3 in the hundreds place. It has 3 tens.', 'Yes! 6 thousands, 0 hundreds, 3 tens, 2 ones.', '6320 puts 3 hundreds and 2 tens.'], 'The number the blocks show.'],
  ],
  'tb3a-c1-thto/p-tf': [
    [['Find the place of the 2 in 5283.', 'It is in the hundreds place.', '2 hundreds is 200. True.']],
    [['Six thousand: 6 in the thousands place.', 'No hundreds and no tens: write 0 in each.', 'Nine is 9 ones. The number is 6009, not 609.'], 'Six thousand and nine is *6009*.'],
    [['3040: 3 thousands, 0 hundreds, 4 tens, 0 ones.', 'The 4 is in the tens place.', 'So 3040 has 4 tens. True.']],
    [['8000 is 8 thousands. 70 is 7 tens. 1 is 1 one.', 'There are no hundreds: write 0.', 'The number is 8071, not 8701.'], '8000 + 70 + 1 = *8071*'],
  ],
  'tb3a-c1-thto/p-match': ['how: Read each number place by place. Watch for the empty places.', '4 thousands, 0 hundreds, 6 tens, 2 ones: *four thousand and sixty-two*.', '4 thousands, 6 hundreds, 0 tens, 2 ones: *four thousand, six hundred and two*.', '4 thousands, 6 hundreds, 2 tens, 0 ones: *four thousand, six hundred and twenty*.', '4 thousands, no hundreds or tens, 2 ones: *four thousand and two*.'],
  'tb3a-c1-thto/p-chk': [
    [['Find the place of the 8.', 'It is in the hundreds place.', '8 hundreds is worth *800*.'], ['8 is just the digit.', '80 would be the tens place.', 'Yes! 8 hundreds is 800.', '8000 would be the thousands place.'], 'What the 8 is worth.'],
    [['6000 is 6 thousands. 400 is 4 hundreds. 9 is 9 ones.', 'There are no tens: write 0.', 'The number is *6409*.'], ['649 forgets the thousands place.', 'Yes! 6 thousands, 4 hundreds, 0 tens, 9 ones.', '6490 puts the 9 in the tens place.', '64009 has five places. Only four are needed.'], 'The number 6000 + 400 + 9.'],
    [['Three thousand: 3. Five hundred: 5.', 'No tens: write 0. Seven ones: 7.', 'The number is *3507*.'], ['357 forgets the thousands place.', '3570 puts the 7 in the tens place.', 'Yes! 3 thousands, 5 hundreds, 0 tens, 7 ones.', '300507 writes 3000 and 507 side by side.'], 'The numeral for three thousand, five hundred and seven.'],
    [['Count each kind of block: 2 thousands, 0 hundreds, 4 tens, 1 one.', 'There are no hundreds: write a 0.', 'The number is *2041*.'], ['241 forgets the thousands place.', 'Yes! 2 thousands, 0 hundreds, 4 tens, 1 one.', '2401 puts 4 in the hundreds place.', '2410 puts the digits in the wrong places.'], 'The number the blocks show.'],
  ],
  'tb3a-c1-compare/cp-tf': [
    [['Compare the thousands first.', '5 thousands > 4 thousands.', 'So 5001 > 4999. True.']],
    [['Thousands: 6 and 6. Hundreds: 7 and 7.', 'Tens: 0 and 5.', '0 tens < 5 tens, so 6705 is *smaller*.'], '6705 *<* 6750'],
    [['The smallest 4-digit number is 1000.', 'The greatest 3-digit number is 999.', '1000 > 999, so it is true.']],
    [['Compare the thousands first.', '8 thousands < 9 thousands.', 'So 8999 is *smaller* than 9001.'], '8999 *<* 9001'],
  ],
  'tb3a-c1-compare/cp-chk': [
    [['Thousands: 6 and 6. Hundreds: 7 and 7.', 'Tens: 0 and 5.', '5 tens > 0 tens, so *6750* is greater.'], ['6705 has 0 tens.', 'Yes! More tens.'], 'The greater number.'],
    [['Compare the thousands first.', '8 thousands < 9 thousands.', 'So 8999 *<* 9001.'], ['> says 8999 is greater. It has fewer thousands.', 'Yes! 8999 is less than 9001.', '= means they are the same number.'], 'Which sign goes between the numbers.'],
    [['All have 5 thousands.', 'Compare the hundreds: 4, 0, 4, 0.', '5420 and 5402 tie. Tens: 2 > 0, so *5420*.'], ['Yes! 4 hundreds and 2 tens.', '5042 has 0 hundreds.', '5402 has 0 tens. 5420 has 2 tens.', '5024 has 0 hundreds.'], 'The greatest number.'],
    [['All have 3 thousands.', 'Compare the hundreds: 1, 0, 1, 9.', '*3091* has 0 hundreds: the fewest.'], ['3109 has 1 hundred.', 'Yes! 0 hundreds is the fewest.', '3190 has 1 hundred.', '3901 has 9 hundreds.'], 'The smallest number.'],
  ],
  'tb3a-c1-patterns/pt-match': ['how: Find which place changes. Rename if it passes 9.', '6943 + 100: 9 hundreds + 1 = 10 hundreds. Rename: *7043*.', '5208 − 1000: only the thousands change: *4208*.', '3995 + 10: 99 tens + 1 = 100 tens. Rename: *4005*.', '6000 − 1: rename across the zeros: *5999*.'],
  'tb3a-c1-patterns/pt-chk': [
    [['100 more adds 1 to the hundreds.', '9 hundreds + 1 = 10 hundreds. Rename as 1 thousand.', '6943 + 100 = *7043*.'], ['6953 adds 10.', '7943 adds 1000.', 'Yes! The hundreds renamed into a thousand.', '6043 takes 900 away.'], 'The number 100 more than 6943.'],
    [['1000 less takes 1 from the thousands.', '5 thousands − 1 = 4 thousands.', '5208 − 1000 = *4208*.'], ['Yes! Only the thousands digit changes.', '5108 takes away 100.', '5198 takes away 10.', '4108 takes away 1100.'], 'The number 1000 less than 5208.'],
    [['1250 to 1260 is +10. 1260 to 1270 is +10.', 'The rule is add 10.', '1270 + 10 = *1280*.'], ['1271 adds only 1.', '1370 adds 100.', 'Yes! Each number is 10 more.', '2270 adds 1000.'], 'The next number in the pattern.'],
  ],
  'tb3a-c2-sumdiff/sd-tf': [
    [['*Sum* means add.', '300 + 200 = 500.', 'The sum is 500, not 100.'], 'The sum of 300 and 200 is *500*.'],
    [['*Difference* means subtract.', '900 − 400 = 500.', 'True.']],
    [['2450 and 1300 are the parts. 3750 is the whole.', 'Whole − part = the other part.', '3750 − 1300 = 2450. True.']],
    [['The difference is the gap between two numbers.', 'We find a gap by subtracting.', 'Greater − smaller, not add.'], 'To find a difference, we *subtract*.'],
  ],
  'tb3a-c2-sumdiff/sd-chk': [
    [['*Sum* means add.', '3200 + 1450.', '= *4650*.'], ['1750 subtracts. Sum means add.', 'Yes! 3200 + 1450 = 4650.', '4560 swaps the tens and hundreds.', '3345 lines up the places wrongly.'], 'The sum of 3200 and 1450.'],
    [['*Difference*: greater − smaller.', '5000 − 3800.', '= *1200*.'], ['8800 adds.', '2200 is 1000 too many.', 'Yes! Check: 1200 + 3800 = 5000.', '1800 forgets a renamed thousand.'], 'The difference between 5000 and 3800.'],
    [['900 is the whole. 350 is one part.', 'Whole − part = the other part.', '900 − 350 = *550*.'], ['Yes! Check: 350 + 550 = 900.', '1250 adds. The sum is the whole already.', '650 is 100 too many.', '450 is 100 too few.'], 'The other number.'],
  ],
  'tb3a-c2-add/ad-match': ['how: Add the ones first, then the tens, hundreds and thousands. Carry when a place makes 10 or more.', 'No carrying: 5 thousands, 7 hundreds, 8 tens, 4 ones: *5784*.', 'Each place makes 10 and carries: *6000*.', '7 + 5 = 12, carry. Then 0 + 9 + 1 = 10, carry: *6602*.', '5 + 9 = 14, carry. Then 0 + 8 + 1 = 9: *6194*.'],
  'tb3a-c2-add/ad-chk': [
    [['Ones: 3 + 1 = 4. Tens: 6 + 2 = 8.', 'Hundreds: 2 + 5 = 7. Thousands: 1 + 4 = 5.', 'The sum is *5784*.'], ['Yes! No renaming needed.', '5774 has 7 tens. 6 + 2 = 8.', '6784 has 6 thousands. 1 + 4 = 5.', '5742 mixes up the ones and tens.'], 'The sum of 1263 and 4521.'],
    [['Ones: 8 + 2 = 10. Write 0, carry 1.', 'Tens: 6 + 3 + 1 = 10. Hundreds: 5 + 4 + 1 = 10. Carry each time.', 'Thousands: 4 + 1 + 1 = 6. The sum is *6000*.'], ['5990 forgets the carry into the hundreds and thousands.', '5900 forgets the carry into the thousands.', 'Yes! Every place carries.', '5000 forgets all the carries.'], 'The sum of 4568 and 1432.'],
    [['Ones: 7 + 5 = 12. Write 2, carry 1.', 'Tens: 0 + 9 + 1 = 10. Write 0, carry 1. Hundreds: 9 + 6 + 1 = 16. Write 6, carry 1.', 'Thousands: 2 + 3 + 1 = 6. The sum is *6602*.'], ['5602 forgets the carry into the thousands.', 'Yes! 6 thousands, 6 hundreds, 0 tens, 2 ones.', '6502 forgets the carry into the hundreds.', '6692 forgets the carry into the tens.'], 'The sum of 2907 and 3695.'],
  ],
  'tb3a-c2-sub/sb-tf': [
    [['Subtract with renaming: 7205 − 3482.', 'Ones 3, tens 2, hundreds 7, thousands 3: 3723.', 'Check: 3723 + 3482 = 7205. True.']],
    [['In 52 − 18 the ones are 2 on top, 8 below.', 'Always top minus bottom: 2 − 8 is not enough.', 'Rename a ten: 12 − 8 = 4. Never swap to 8 − 2.'], 'In 52 − 18, rename and do *12 − 8* in the ones.'],
    [['Subtraction undoes addition.', 'Answer + bottom number should give the top number.', '1663 + 2950 = 4613. True.']],
    [['8000 has no hundreds, tens or ones.', 'Rename across the zeros: 7 thousands, 9 hundreds, 9 tens, 10 ones.', '10 − 1 = 9: 7999. True.']],
  ],
  'tb3a-c2-sub/sb-chk': [
    [['Ones: 5 − 2 = 3. Tens: 0 − 8? Rename a hundred: 10 − 8 = 2.', 'Hundreds: 1 − 4? Rename a thousand: 11 − 4 = 7.', 'Thousands: 6 − 3 = 3. *3723*.'], ['4283 does bottom minus top in places.', 'Yes! Check: 3723 + 3482 = 7205.', '3823 forgets a renamed hundred.', '4723 forgets a renamed thousand.'], 'What is left when 3482 is taken from 7205.'],
    [['Rename across the zeros: 7 thousands, 9 hundreds, 9 tens, 10 ones.', 'Ones: 10 − 6 = 4. Tens: 9 − 5 = 4. Hundreds: 9 − 2 = 7.', 'Thousands: 7 − 1 = 6. *6744*.'], ['7256 just copies the digits.', '6754 has 5 tens. 9 − 5 = 4.', 'Yes! Check: 6744 + 1256 = 8000.', '7744 forgets the renamed thousand.'], 'What is left when 1256 is taken from 8000.'],
    [['Subtraction undoes addition.', 'Answer + bottom number = top number.', 'So check with *1663 + 2950*.'], ['Yes! It should make 4613.', '4613 + 1663 does not give back a number from the question.', '2950 − 1663 is a different subtraction.', '4613 − 1663 finds 2950, not a check of 1663.'], 'Which sum checks the subtraction.'],
  ],
  'tb3a-c2-mental/mn-match': ['how: Round one number to a ten, work it out, then adjust.', '65 + 30 = 95. Take 1 back: *94*.', '91 − 50 = 41. Give 2 back: *43*.', '57 + 26: 77 + 6 = *83*.', 'Count up from 64: 6 to 70, then 30 to 100: *36*.'],
  'tb3a-c2-mental/mn-chk': [
    [['29 is 1 less than 30.', '65 + 30 = 95.', 'Take 1 back: *94*.'], ['84 adds only 20.', 'Yes! 95 − 1 = 94.', '95 forgets to take the 1 back.', '93 takes 2 back.'], 'The total of 65 and 29.'],
    [['48 is 2 less than 50.', '91 − 50 = 41.', 'We took 2 too many. Give them back: *43*.'], ['Yes! 41 + 2 = 43.', '53 takes away only 38.', '47 is 4 too many. Give back only 2.', '39 takes 2 more instead of giving them back.'], 'What is left when 48 is taken from 91.'],
    [['Count up from 64 to 100.', '64 → 70 is 6. 70 → 100 is 30.', '6 + 30 = *36*.'], ['46 forgets to count up in tens.', '44 counts up wrongly to 70.', 'Yes! Check: 64 + 36 = 100.', '34 is 2 short.'], 'What is left when 64 is taken from 100.'],
  ],
  'tb3a-c3-makeup/mk-match': ['how: Each pair must make 100¢. Count up from the first amount.', '65¢ + 35¢ = 100¢.', '20¢ + 80¢ = 100¢.', '45¢ + 55¢ = 100¢.', '72¢ + 28¢ = 100¢.'],
  'tb3a-c3-makeup/mk-chk': [
    [['Count up from 28¢.', '28¢ → 30¢ is 2¢. 30¢ → $1 is 70¢.', '2¢ + 70¢ = *72¢*.'], ['82¢ makes $1.10.', 'Yes! 28 + 72 = 100.', '78¢ makes $1.06.', '62¢ makes 90¢.'], 'How much more makes $1.'],
    [['Count up from $2.15.', '$2.15 → $3 is 85¢. $3 → $10 is $7.', '85¢ + $7 = *$7.85*.'], ['$8.85 makes $11.', '$7.95 makes $10.10.', 'Yes! $2.15 + $7.85 = $10.', '$8.15 makes $10.30.'], 'How much more makes $10.'],
    [['Count up from $61.50.', '$61.50 → $62 is 50¢. $62 → $70 is $8. $70 → $100 is $30.', '50¢ + $8 + $30 = *$38.50*.'], ['Yes! $61.50 + $38.50 = $100.', '$39.50 makes $101.', '$48.50 makes $110.', '$38.00 makes only $99.50.'], 'How much more makes $100.'],
  ],
  'tb3a-c3-add/ma-tf': [
    [['Dollars: $4 + $2 = $6.', 'Cents: 35¢ + 40¢ = 75¢.', 'Total $6.75. True.']],
    [['$12 means twelve dollars.', 'It has no cents.', 'So $12 = $12.00. True.']],
    [['Dollars: $8 + $3 = $11.', 'Cents: 75¢ + 60¢ = 135¢ = $1.35.', '$11 + $1.35 = $12.35, not $11.35.'], '$8.75 + $3.60 = *$12.35*'],
    [['$1 = 100¢.', 'So 100¢ is $1.', '$10 would be 1000¢.'], '100¢ = *$1*'],
  ],
  'tb3a-c3-add/ma-chk': [
    [['Dollars: $4 + $2 = $6.', 'Cents: 35¢ + 40¢ = 75¢.', 'The total is *$6.75*.'], ['Yes! $6 and 75¢.', '$6.57 swaps the cent digits.', '$7.75 adds a dollar too many.', '$6.70 has the wrong cents. 35 + 40 = 75.'], 'The total of $4.35 and $2.40.'],
    [['Dollars: $8 + $3 = $11.', 'Cents: 75¢ + 60¢ = 135¢ = $1.35.', '$11 + $1.35 = *$12.35*.'], ['$11.35 forgets the dollar from the cents.', 'Yes! 135¢ makes another dollar.', '$11.15 adds the cents wrongly.', '$12.45 has the wrong cents.'], 'The total of $8.75 and $3.60.'],
    [['Dollars: $19 + $0 = $19.', 'Cents: 90¢ + 25¢ = 115¢ = $1.15.', '$19 + $1.15 = *$20.15*.'], ['$19.15 forgets the dollar from the cents.', '$20.05 has the wrong cents.', 'Yes! $20.15.', '$21.15 adds a dollar too many.'], 'The total of $19.90 and $0.25.'],
  ],
  'tb3a-c3-sub/ms-match': ['how: Count up from the smaller amount to the bigger one.', '$7.80 − $2.50: $5 and 30¢ = *$5.30*.', '$6.15 − $3.40: rename $1 as 100¢: *$2.75*.', '$8.45 → $9 is 55¢, $9 → $20 is $11: *$11.55*.', '$3.65 → $4 is 35¢, $4 → $10 is $6: *$6.35*.'],
  'tb3a-c3-sub/ms-chk': [
    [['Dollars: $7 − $2 = $5.', 'Cents: 80¢ − 50¢ = 30¢.', 'The answer is *$5.30*.'], ['Yes! $5 and 30¢.', '$5.80 forgets to take away the cents.', '$4.30 takes a dollar too many.', '$5.03 is only 3 cents.'], 'What is left when $2.50 is taken from $7.80.'],
    [['15¢ − 40¢: not enough cents. Rename $1 as 100¢.', '115¢ − 40¢ = 75¢.', 'Dollars: $5 − $3 = $2. *$2.75*.'], ['$3.75 forgets the renamed dollar.', 'Yes! Check: $2.75 + $3.40 = $6.15.', '$3.25 does 40 − 15 and forgets the renamed dollar.', '$2.25 does 40 − 15. Top minus bottom.'], 'What is left when $3.40 is taken from $6.15.'],
    [['Count up from $8.45.', '$8.45 → $9 is 55¢. $9 → $20 is $11.', '$11 + 55¢ = *$11.55*.'], ['$12.55 counts a dollar too many.', '$11.65 has the wrong cents.', 'Yes! $8.45 + $11.55 = $20.', '$12.45 subtracts the cents wrongly.'], 'What is left when $8.45 is taken from $20.'],
  ],
  'tb3a-c3-word/mw-tf': [
    [['Total cost: add the prices.', 'Dollars: $12 + $3 = $15. Cents: 45¢ + 80¢ = $1.25.', '$15 + $1.25 = $16.25. True.']],
    [['Change is what you get back.', 'You paid more than the cost.', 'Change = money paid − cost.'], 'Change = *money paid − cost*.'],
    [['How much more she needs: greater − smaller.', '$31.50 − $25 = $6.50.', 'True.']],
  ],
  'tb3a-c3-word/mw-chk': [
    [['Change = money paid − cost.', 'Count up: $13.65 → $14 is 35¢. $14 → $20 is $6.', '35¢ + $6 = *$6.35*.'], ['$7.35 counts a dollar too many.', 'Yes! Check: $13.65 + $6.35 = $20.', '$6.45 has the wrong cents.', '$33.65 adds. Change means subtract.'], 'How much change Haziq gets.'],
    [['*Total* means add.', 'Dollars: $12 + $3 = $15. Cents: 45¢ + 80¢ = $1.25.', '$15 + $1.25 = *$16.25*.'], ['$15.25 forgets the dollar from the cents.', 'Yes! $16.25.', '$16.45 adds the cents wrongly.', '$8.65 subtracts.'], 'The total cost.'],
    [['*How much more*: greater − smaller.', '$31.50 − $25.', '= *$6.50*.'], ['Yes! Check: $25 + $6.50 = $31.50.', '$56.50 adds.', '$7.50 is a dollar too much.', '$6.00 forgets the 50¢.'], 'How much more money Elena needs.'],
  ],
}
