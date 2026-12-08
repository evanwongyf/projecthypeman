import type { Scaffolds } from './teach-scaffold'

/** Find out more for Textbook 3A, chapters 1 to 3. */
export const SC_3A: Scaffolds = {
  'tb3a-c1-count/c-tf': [
    [['4999 is 4 thousands, 9 hundreds, 9 tens and 9 ones.', '4999 + 1 || 1 more', '10 ones = 1 ten, 10 tens = 1 hundred, 10 hundreds = 1 thousand || each 9 renames into the next place', '4 thousands + 1 thousand = *5000*']],
    [['10 hundreds = 1000 || 10 × 100', '10 thousands = 10 000 || 10 × 1000', 'So 10 hundreds make *1000*, not 10 000.'], '10 hundreds make *1000*.'],
    [['7800 is 78 hundreds. 7900 is 79 hundreds.', '79 hundreds + 1 hundred = 80 hundreds || count on 1 hundred', '80 hundreds = *8000*']],
    [['The number has 6 thousands, 0 hundreds, 3 tens and 2 ones.', 'There are no hundreds, so write 0 in the hundreds place.', '6000 + 30 + 2 = *6032*, not 632.'], '6 thousands, 3 tens and 2 ones is *6032*.'],
  ],
  'tb3a-c1-count/c-chk': [
    [['4999 + 1 || 1 more', '10 ones = 1 ten, 10 tens = 1 hundred, 10 hundreds = 1 thousand || each 9 renames into the next place', '4 thousands + 1 thousand = *5000*'], ['4000 is 999 less than 4999, not 1 more.', '49 910 writes 10 on the end. Rename 10 ones as 1 ten, and so on.', '4999 + 1 = 5000.', '4900 is 99 less than 4999, not 1 more.'], 'The number that comes just after 4999.'],
    [['Counting in hundreds adds 100 each time.', '7900 + 100 = 8000 || 79 hundreds + 1 hundred = 80 hundreds', 'The next number is *8000*.'], ['7910 is only 10 more than 7900. The rule is add 100.', '7900 + 100 = 8000.', '7000 is less than 7900. The numbers are going up.', '10 000 is 2100 more than 7900. The rule is add 100.'], 'The next number when counting in hundreds.'],
    [['Count in thousands: 1000, 2000, 3000, … 10 000.', 'That is 10 jumps of a thousand.', '10 × 1000 = 10 000', '*10* thousands make 10 000.'], ['10 × 1000 = 10 000.', '100 thousands is 100 000.', '1000 thousands is 1 000 000.', '4 thousands is only 4000.'], 'How many thousands make 10 000.'],
    [['Count each kind of block: 6 thousands, 0 hundreds, 3 tens, 2 ones.', 'There are no hundreds, so write 0 in the hundreds place.', '6000 + 30 + 2 = *6032*'], ['632 leaves out the 0 in the hundreds place, so the 6 becomes hundreds.', '6302 puts the 3 in the hundreds place. There are 3 tens.', '6 thousands, 0 hundreds, 3 tens and 2 ones make 6032.', '6320 puts the 3 in the hundreds place and the 2 in the tens place.'], 'The number the blocks show.'],
  ],
  'tb3a-c1-thto/p-tf': [
    [['Find the place of the digit 2 in 5283.', 'The 2 is in the hundreds place.', '2 hundreds = *200*']],
    [['Six thousand: 6 in the thousands place.', 'There are no hundreds and no tens, so write 0 in each place.', 'Nine: 9 in the ones place.', '6000 + 9 = *6009*, not 609.'], 'Six thousand and nine is *6009*.'],
    [['3040 is 3 thousands, 0 hundreds, 4 tens and 0 ones.', 'The 4 is in the tens place.', 'So 3040 has *4 tens*.']],
    [['8000 is 8 thousands. 70 is 7 tens. 1 is 1 one.', 'There are no hundreds, so write 0 in the hundreds place.', '8000 + 70 + 1 = *8071*, not 8701.'], '8000 + 70 + 1 = *8071*'],
  ],
  'tb3a-c1-thto/p-match': ['how: Read each number place by place. Watch for the empty places.', '4 thousands, 0 hundreds, 6 tens, 2 ones: *four thousand and sixty-two*.', '4 thousands, 6 hundreds, 0 tens, 2 ones: *four thousand, six hundred and two*.', '4 thousands, 6 hundreds, 2 tens, 0 ones: *four thousand, six hundred and twenty*.', '4 thousands, 0 hundreds, 0 tens, 2 ones: *four thousand and two*.'],
  'tb3a-c1-thto/p-chk': [
    [['Find the place of the digit 8.', 'The 8 is in the hundreds place.', '8 hundreds = *800*'], ['8 is the digit. In the hundreds place it stands for 8 hundreds.', '80 would be the value of an 8 in the tens place.', 'The 8 is in the hundreds place, so its value is 800.', '8000 would be the value of an 8 in the thousands place.'], 'The value of the digit 8.'],
    [['6000 is 6 thousands. 400 is 4 hundreds. 9 is 9 ones.', 'There are no tens, so write 0 in the tens place.', '6000 + 400 + 9 = *6409*'], ['649 has no thousands place. 6000 is 6 thousands.', '6 thousands, 4 hundreds, 0 tens and 9 ones make 6409.', '6490 puts the 9 in the tens place. 9 is 9 ones.', '64009 has five digits. The number needs only four places.'], 'The answer to 6000 + 400 + 9.'],
    [['Three thousand: 3 in the thousands place. Five hundred: 5 in the hundreds place.', 'There are no tens, so write 0. Seven: 7 in the ones place.', '3000 + 500 + 7 = *3507*'], ['357 has no thousands place. Three thousand is 3 thousands.', '3570 puts the 7 in the tens place. Seven is 7 ones.', '3 thousands, 5 hundreds, 0 tens and 7 ones make 3507.', '300507 writes 3000 and 507 side by side.'], 'The numeral for three thousand, five hundred and seven.'],
    [['Count each kind of block: 2 thousands, 0 hundreds, 4 tens, 1 one.', 'There are no hundreds, so write 0 in the hundreds place.', '2000 + 40 + 1 = *2041*'], ['241 leaves out the 0 in the hundreds place, so the 2 becomes hundreds.', '2 thousands, 0 hundreds, 4 tens and 1 one make 2041.', '2401 puts the 4 in the hundreds place. There are 4 tens.', '2410 puts the 4 in the hundreds place and the 1 in the tens place.'], 'The number the blocks show.'],
  ],
  'tb3a-c1-compare/cp-tf': [
    [['Compare the thousands first.', '5001 has 5 thousands. 4999 has 4 thousands.', '*5001 > 4999* || 5 thousands is more than 4 thousands']],
    [['The thousands are the same: 6 and 6. The hundreds are the same: 7 and 7.', 'Compare the tens: 6705 has 0 tens. 6750 has 5 tens.', '6705 *<* 6750 || 0 tens is less than 5 tens'], '6705 *<* 6750'],
    [['The smallest 4-digit number is 1000.', 'The greatest 3-digit number is 999.', '1000 > 999 || even the smallest 4-digit number is greater', 'So *any 4-digit number is greater* than any 3-digit number.']],
    [['Compare the thousands first.', '8999 has 8 thousands. 9001 has 9 thousands.', '8999 *<* 9001 || 8 thousands is less than 9 thousands'], '8999 *<* 9001'],
  ],
  'tb3a-c1-compare/cp-chk': [
    [['The thousands are the same: 6 and 6. The hundreds are the same: 7 and 7.', 'Compare the tens: 6705 has 0 tens. 6750 has 5 tens.', '5 tens is more than 0 tens, so *6750* is greater.'], ['6705 has 0 tens. 6750 has 5 tens.', 'The thousands and hundreds are the same, and 5 tens is more than 0 tens.'], 'The greater number.'],
    [['Compare the thousands first.', '8999 has 8 thousands. 9001 has 9 thousands.', '8999 *<* 9001 || 8 thousands is less than 9 thousands'], ['> says 8999 is greater. 8999 has fewer thousands than 9001.', '8999 is less than 9001, so the sign is <.', '= means the two numbers are the same. They are not.'], 'Which sign goes between 8999 and 9001.'],
    [['All four numbers have 5 thousands, so compare the hundreds.', '5420 and 5402 have 4 hundreds. 5042 and 5024 have 0 hundreds.', 'Compare the tens of 5420 and 5402. 2 tens is more than 0 tens.', 'The greatest number is *5420*.'], ['5420 has the most hundreds, and more tens than 5402.', '5042 has 0 hundreds. 5420 has 4 hundreds.', '5402 has 0 tens. 5420 has 2 tens.', '5024 has 0 hundreds. 5420 has 4 hundreds.'], 'The greatest number.'],
    [['All four numbers have 3 thousands, so compare the hundreds.', '3109 has 1 hundred. 3091 has 0 hundreds. 3190 has 1 hundred. 3901 has 9 hundreds.', '0 hundreds is the fewest, so *3091* is the smallest.'], ['3109 has 1 hundred. 3091 has 0 hundreds.', '3091 has the fewest hundreds, so it is the smallest.', '3190 has 1 hundred. 3091 has 0 hundreds.', '3901 has 9 hundreds, the most of all.'], 'The smallest number.'],
  ],
  'tb3a-c1-patterns/pt-match': ['how: Find which place changes. If that place passes 9, rename it into the next place.', '6943 + 100: 9 hundreds + 1 hundred = 10 hundreds = 1 thousand, so *7043*.', '5208 − 1000: only the thousands change, so *4208*.', '3995 + 10: 99 tens + 1 ten = 100 tens = 4 thousands, so *4005*.', '6000 − 1: rename 1 thousand across the zeros, so *5999*.'],
  'tb3a-c1-patterns/pt-chk': [
    [['100 more adds 1 hundred.', '9 hundreds + 1 hundred = 10 hundreds = 1 thousand || rename 10 hundreds as 1 thousand', '6943 + 100 = *7043*'], ['6953 is only 10 more than 6943.', '7943 is 1000 more than 6943.', '10 hundreds are renamed as 1 thousand, so 6943 + 100 = 7043.', '6043 is 900 less than 6943.'], 'The number that is 100 more than 6943.'],
    [['1000 less takes away 1 thousand. Only the thousands digit changes.', '5 thousands − 1 thousand = 4 thousands || subtract the thousands', '5208 − 1000 = *4208*'], ['Only the thousands digit changes: 5208 − 1000 = 4208.', '5108 is only 100 less than 5208.', '5198 is only 10 less than 5208.', '4108 is 1100 less than 5208.'], 'The number that is 1000 less than 5208.'],
    [['From 1250 to 1260 is 10 more. From 1260 to 1270 is 10 more.', 'The rule is *add 10*.', '1270 + 10 = *1280* || add 10 to the last number'], ['1271 is only 1 more than 1270. The rule is add 10.', '1370 is 100 more than 1270. The rule is add 10.', 'Each number is 10 more: 1270 + 10 = 1280.', '2270 is 1000 more than 1270. The rule is add 10.'], 'The next number in the pattern.'],
  ],
  'tb3a-c2-sumdiff/sd-tf': [
    [['*Sum* means the answer when we add.', '300 + 200 = *500* || the sum of 300 and 200', 'The sum is 500, not 100. 100 is the difference.'], 'The sum of 300 and 200 is *500*.'],
    [['*Difference* means the answer when we subtract the smaller number from the greater number.', '900 − 400 = *500* || greater − smaller']],
    [['2450 and 1300 are the parts. 3750 is the whole.', '2450 + 1300 = 3750 || part + part = whole', '3750 − 1300 = *2450* || whole − part = the other part']],
    [['The difference is the gap between two numbers.', 'We find the gap by subtracting: greater − smaller.', 'So to find a difference, we *subtract*, not add.'], 'To find a difference, we *subtract*.'],
  ],
  'tb3a-c2-sumdiff/sd-chk': [
    [['*Sum* means add.', '3200 + 1450 = *4650* || 2 hundreds + 4 hundreds = 6 hundreds, 3 thousands + 1 thousand = 4 thousands'], ['1750 is the difference, 3200 − 1450. Sum means add.', '3200 + 1450 = 4650.', '4560 swaps the hundreds and tens digits.', '3345 does not line up the places. Write the numbers in columns.'], 'The sum of 3200 and 1450.'],
    [['*Difference* means greater − smaller.', '5000 − 3800 = *1200* || rename 1 thousand as 10 hundreds: 10 − 8 = 2 hundreds, 4 − 3 = 1 thousand', 'Check: 1200 + 3800 = 5000.'], ['8800 is the sum. Difference means subtract.', '2200 is 1000 too many. Check: 2200 + 3800 = 6000.', '5000 − 3800 = 1200. Check: 1200 + 3800 = 5000.', '1800 is not the answer. Check: 1800 + 3800 = 5600.'], 'The difference between 5000 and 3800.'],
    [['The sum, 900, is the whole. 350 is one part.', '900 − 350 = *550* || whole − part = the other part', 'Check: 350 + 550 = 900.'], ['Check: 350 + 550 = 900.', '1250 is 900 + 350. The sum 900 is already the whole, so we subtract.', '650 is 100 too many. Check: 350 + 650 = 1000.', '450 is 100 too few. Check: 350 + 450 = 800.'], 'The other number.'],
  ],
  'tb3a-c2-add/ad-match': ['how: Add the ones first, then the tens, hundreds and thousands. Carry when a place makes 10 or more.', '1263 + 4521: no carrying, so *5784*.', '4568 + 1432: every place makes 10 and carries, so *6000*.', '2907 + 3695: 7 + 5 = 12, carry 1; 0 + 9 + 1 = 10, carry 1; 9 + 6 + 1 = 16, carry 1; so *6602*.', '3405 + 2789: 5 + 9 = 14, carry 1; 0 + 8 + 1 = 9; 4 + 7 = 11, carry 1; so *6194*.'],
  'tb3a-c2-add/ad-chk': [
    [['3 + 1 = 4 || add the ones', '6 + 2 = 8 || add the tens', '2 + 5 = 7 || add the hundreds', '1 + 4 = 5 || add the thousands', '1263 + 4521 = *5784*'], ['No place makes 10, so there is no carrying: 5784.', '5774 has 7 tens. 6 tens + 2 tens = 8 tens.', '6784 has 6 thousands. 1 thousand + 4 thousands = 5 thousands.', '5742 mixes up the tens and the ones.'], 'The answer to 1263 + 4521.'],
    [['8 + 2 = 10 || add the ones: write 0, carry 1 ten', '6 + 3 + 1 = 10 || add the tens: write 0, carry 1 hundred', '5 + 4 + 1 = 10 || add the hundreds: write 0, carry 1 thousand', '4 + 1 + 1 = 6 || add the thousands', '4568 + 1432 = *6000*'], ['5990 writes 0 in the ones but never carries the 1 ten.', '5900 forgets the 1 hundred carried from the tens.', 'Every place makes 10 and carries: 6000.', '5000 forgets the 1 thousand carried from the hundreds.'], 'The answer to 4568 + 1432.'],
    [['7 + 5 = 12 || add the ones: write 2, carry 1 ten', '0 + 9 + 1 = 10 || add the tens: write 0, carry 1 hundred', '9 + 6 + 1 = 16 || add the hundreds: write 6, carry 1 thousand', '2 + 3 + 1 = 6 || add the thousands', '2907 + 3695 = *6602*'], ['5602 forgets the 1 thousand carried from the hundreds.', '6 thousands, 6 hundreds, 0 tens and 2 ones make 6602.', '6502 forgets the 1 hundred carried from the tens.', '6692 is not the sum. In the tens, 0 + 9 + 1 = 10: write 0 and carry 1.'], 'The answer to 2907 + 3695.'],
  ],
  'tb3a-c2-sub/sb-tf': [
    [['5 − 2 = 3 || subtract the ones', '10 − 8 = 2 || rename 1 hundred as 10 tens, then subtract the tens', '11 − 4 = 7 || rename 1 thousand as 10 hundreds, then subtract the hundreds', '6 − 3 = 3 || subtract the thousands', '7205 − 3482 = *3723* || check: 3723 + 3482 = 7205']],
    [['Look at the ones: 2 is on top and 8 is below.', 'We always take the bottom digit from the top digit. We cannot take 8 from 2.', '12 − 8 = *4* || rename 1 ten as 10 ones', 'We never swap the digits round.'], 'In 52 − 18, rename and do *12 − 8* in the ones.'],
    [['Subtraction undoes addition.', 'Answer + number taken away = number we started with.', '1663 + 2950 = *4613* || this gives back the starting number']],
    [['8000 has no hundreds, tens or ones to take from.', '8000 = 7 thousands 9 hundreds 9 tens 10 ones || rename across the zeros', '10 − 1 = 9 || subtract the ones', '8000 − 1 = *7999*']],
  ],
  'tb3a-c2-sub/sb-chk': [
    [['5 − 2 = 3 || subtract the ones', '10 − 8 = 2 || rename 1 hundred as 10 tens, then subtract the tens', '11 − 4 = 7 || rename 1 thousand as 10 hundreds, then subtract the hundreds', '6 − 3 = 3 || subtract the thousands', '7205 − 3482 = *3723*'], ['4283 takes the top digit from the bottom digit in the tens and hundreds: 8 − 0 and 4 − 2. Rename instead.', 'Check: 3723 + 3482 = 7205.', '3823 forgets that 1 hundred was renamed. Only 1 hundred is left.', '4723 forgets that 1 thousand was renamed. Only 6 thousands are left.'], 'The answer to 7205 − 3482.'],
    [['8000 = 7 thousands 9 hundreds 9 tens 10 ones || rename across the zeros', '10 − 6 = 4 || subtract the ones', '9 − 5 = 4 || subtract the tens', '9 − 2 = 7 || subtract the hundreds', '7 − 1 = 6 || subtract the thousands', '8000 − 1256 = *6744*'], ['7256 copies the digits of 1256 and changes only the thousands.', '6754 is not the answer. Check: 6754 + 1256 = 8010.', 'Check: 6744 + 1256 = 8000.', '7744 forgets that 1 thousand was renamed. Only 7 thousands are left.'], 'The answer to 8000 − 1256.'],
    [['Subtraction undoes addition.', 'Answer + number taken away = number we started with.', '1663 + 2950 = 4613 || this checks the subtraction', 'Use *1663 + 2950*.'], ['1663 + 2950 should give back 4613.', '4613 + 1663 does not undo the subtraction.', '2950 − 1663 is a different subtraction.', '4613 − 1663 finds 2950. It does not check the answer 1663.'], 'Which addition checks the subtraction.'],
  ],
  'tb3a-c2-mental/mn-match': ['how: Round one number to a ten, work it out, then adjust.', '65 + 29: 65 + 30 = 95, then take back 1: *94*.', '91 − 48: 91 − 50 = 41, then give back 2: *43*.', '57 + 26: 57 + 20 = 77, then 77 + 6 = *83*.', '100 − 64: count up 6 to 70, then 30 to 100: 6 + 30 = *36*.'],
  'tb3a-c2-mental/mn-chk': [
    [['29 is 1 less than 30, so add 30 and take back 1.', '65 + 30 = 95 || add the round number', '95 − 1 = *94* || take back the extra 1'], ['84 is 10 too few. 65 + 30 = 95, then take back 1.', '65 + 30 = 95, and 95 − 1 = 94.', '95 forgets to take back the extra 1.', '93 takes back 2. We added only 1 too many.'], 'The answer to 65 + 29.'],
    [['48 is 2 less than 50, so take away 50 and give back 2.', '91 − 50 = 41 || take away the round number', '41 + 2 = *43* || give back the extra 2'], ['91 − 50 = 41, and 41 + 2 = 43.', '53 is 91 − 38. We must take away 48.', '47 gives back 6. We took away only 2 too many.', '39 takes away 2 more instead of giving 2 back.'], 'The answer to 91 − 48.'],
    [['Count up from 64 to 100.', '64 + 6 = 70 || count up to the next ten', '70 + 30 = 100 || count up to 100', '6 + 30 = *36* || add the two jumps'], ['46 forgets that a ten was renamed. Check: 64 + 46 = 110.', '44 is not the answer. Check: 64 + 44 = 108.', 'Check: 64 + 36 = 100.', '34 is 2 short. Check: 64 + 34 = 98.'], 'The answer to 100 − 64.'],
  ],
  'tb3a-c3-makeup/mk-match': ['how: Each pair must make 100¢. Count up from the first amount to 100¢.', '65¢ + *35¢* = 100¢', '20¢ + *80¢* = 100¢', '45¢ + *55¢* = 100¢', '72¢ + *28¢* = 100¢'],
  'tb3a-c3-makeup/mk-chk': [
    [['Count up from 28¢ to $1.', '28¢ + 2¢ = 30¢ || count up to the next ten', '30¢ + 70¢ = 100¢ || count up to $1', '2¢ + 70¢ = *72¢* || add the two jumps'], ['28¢ + 82¢ = 110¢, which is $1.10.', '28¢ + 72¢ = 100¢ = $1.', '28¢ + 78¢ = 106¢, which is $1.06.', '28¢ + 62¢ = 90¢, not $1.'], 'How much more makes $1.'],
    [['Count up from $2.15 to $10.', '$2.15 + 85¢ = $3 || count up to the next dollar', '$3 + $7 = $10 || count up to $10', '85¢ + $7 = *$7.85* || add the two jumps'], ['$2.15 + $8.85 = $11.', '$2.15 + $7.95 = $10.10.', '$2.15 + $7.85 = $10.', '$2.15 + $8.15 = $10.30.'], 'How much more makes $10.'],
    [['Count up from $61.50 to $100.', '$61.50 + 50¢ = $62 || count up to the next dollar', '$62 + $8 = $70 || count up to the next ten dollars', '$70 + $30 = $100 || count up to $100', '50¢ + $8 + $30 = *$38.50* || add the three jumps'], ['$61.50 + $38.50 = $100.', '$61.50 + $39.50 = $101.', '$61.50 + $48.50 = $110.', '$61.50 + $38.00 = $99.50, not $100.'], 'How much more makes $100.'],
  ],
  'tb3a-c3-add/ma-tf': [
    [['$4 + $2 = $6 || add the dollars', '35¢ + 40¢ = 75¢ || add the cents', '$4.35 + $2.40 = *$6.75*']],
    [['$12 means twelve dollars.', 'It has no cents, so the cents are written as 00.', '$12 = *$12.00*']],
    [['$8 + $3 = $11 || add the dollars', '75¢ + 60¢ = 135¢ = $1.35 || add the cents: 100¢ make another dollar', '$11 + $1.35 = *$12.35*, not $11.35'], '$8.75 + $3.60 = *$12.35*'],
    [['$1 = 100¢', 'So 100¢ is *$1*, not $10.', '$10 = 1000¢ || 10 × 100¢'], '100¢ = *$1*'],
  ],
  'tb3a-c3-add/ma-chk': [
    [['$4 + $2 = $6 || add the dollars', '35¢ + 40¢ = 75¢ || add the cents', '$4.35 + $2.40 = *$6.75*'], ['$6 and 75¢ make $6.75.', '$6.57 swaps the two digits of the cents.', '$7.75 adds 1 dollar too many. $4 + $2 = $6.', '$6.70 has the wrong cents. 35¢ + 40¢ = 75¢.'], 'The answer to $4.35 + $2.40.'],
    [['$8 + $3 = $11 || add the dollars', '75¢ + 60¢ = 135¢ = $1.35 || add the cents: 100¢ make another dollar', '$11 + $1.35 = *$12.35*'], ['$11.35 forgets the dollar made by the 135¢.', '135¢ is $1.35, so the total is $12.35.', '$11.15 is not the total. 75¢ + 60¢ = 135¢.', '$12.45 has the wrong cents. 135¢ is $1 and 35¢.'], 'The answer to $8.75 + $3.60.'],
    [['$19 + $0 = $19 || add the dollars', '90¢ + 25¢ = 115¢ = $1.15 || add the cents: 100¢ make another dollar', '$19 + $1.15 = *$20.15*'], ['$19.15 forgets the dollar made by the 115¢.', '$20.05 has the wrong cents. 115¢ is $1 and 15¢.', '115¢ is $1.15, so the total is $20.15.', '$21.15 adds 1 dollar too many.'], 'The answer to $19.90 + $0.25.'],
  ],
  'tb3a-c3-sub/ms-match': ['how: Subtract the dollars and the cents, or count up from the smaller amount.', '$7.80 − $2.50: $7 − $2 = $5 and 80¢ − 50¢ = 30¢, so *$5.30*.', '$6.15 − $3.40: rename $1 as 100¢: 115¢ − 40¢ = 75¢ and $5 − $3 = $2, so *$2.75*.', '$20 − $8.45: $8.45 + 55¢ = $9, $9 + $11 = $20, so *$11.55*.', '$10 − $3.65: $3.65 + 35¢ = $4, $4 + $6 = $10, so *$6.35*.'],
  'tb3a-c3-sub/ms-chk': [
    [['$7 − $2 = $5 || subtract the dollars', '80¢ − 50¢ = 30¢ || subtract the cents', '$7.80 − $2.50 = *$5.30*'], ['$5 and 30¢ make $5.30.', '$5.80 forgets to take away the 50¢.', '$4.30 takes away 1 dollar too many.', '$5.03 is $5 and only 3 cents.'], 'The answer to $7.80 − $2.50.'],
    [['We cannot take 40¢ from 15¢, so rename $1 as 100¢.', '$6.15 = $5 + 115¢ || after renaming', '115¢ − 40¢ = 75¢ || subtract the cents', '$5 − $3 = $2 || subtract the dollars', '$6.15 − $3.40 = *$2.75*'], ['$3.75 forgets that $1 was renamed. Only $5 is left.', 'Check: $2.75 + $3.40 = $6.15.', '$3.25 takes 15¢ from 40¢ and forgets the renamed dollar.', '$2.25 takes 15¢ from 40¢. Take the bottom amount from the top amount.'], 'The answer to $6.15 − $3.40.'],
    [['Count up from $8.45 to $20.', '$8.45 + 55¢ = $9 || count up to the next dollar', '$9 + $11 = $20 || count up to $20', '55¢ + $11 = *$11.55* || add the two jumps'], ['$12.55 counts 1 dollar too many. $9 + $11 = $20.', '$11.65 is not the answer. Check: $8.45 + $11.65 = $20.10.', 'Check: $8.45 + $11.55 = $20.', '$12.45 is not the answer. Check: $8.45 + $12.45 = $20.90.'], 'The answer to $20 − $8.45.'],
  ],
  'tb3a-c3-word/mw-tf': [
    [['To find the total cost, add the prices.', '$12 + $3 = $15 || add the dollars', '45¢ + 80¢ = 125¢ = $1.25 || add the cents', '$15 + $1.25 = *$16.25*']],
    [['Change is the money we get back.', 'We pay more than the cost, so the change is the money paid minus the cost.', 'Change = *money paid − cost*, not cost − money paid.'], 'Change = *money paid − cost*.'],
    [['To find how much more she needs, subtract: cost − money she has.', '$31.50 − $25 = *$6.50* || cost of the game − money Elena has']],
  ],
  'tb3a-c3-word/mw-chk': [
    [['Change = money paid − cost.', '$13.65 + 35¢ = $14 || count up to the next dollar', '$14 + $6 = $20 || count up to $20', '35¢ + $6 = *$6.35* || add the two jumps', 'His change is $6.35.'], ['$7.35 counts 1 dollar too many. $14 + $6 = $20.', 'Check: $13.65 + $6.35 = $20.', '$6.45 is not the change. Check: $13.65 + $6.45 = $20.10.', '$33.65 comes from adding. Change means subtract.'], 'How much change Haziq gets.'],
    [['*Total* means add.', '$12 + $3 = $15 || add the dollars', '45¢ + 80¢ = 125¢ = $1.25 || add the cents', '$15 + $1.25 = *$16.25*', 'The total cost is $16.25.'], ['$15.25 forgets the dollar made by the 125¢.', '$12.45 + $3.80 = $16.25.', '$16.45 has the wrong cents. 125¢ is $1 and 25¢.', '$8.65 comes from subtracting. Total means add.'], 'The total cost of the book and the pen.'],
    [['*How much more* means cost − money she has.', '$31.50 − $25 = *$6.50* || cost of the game − money Elena has', 'Check: $25 + $6.50 = $31.50.'], ['Check: $25 + $6.50 = $31.50.', '$56.50 comes from adding. How much more means subtract.', '$7.50 is 1 dollar too much.', '$6.00 forgets the 50¢.'], 'How much more money Elena needs.'],
  ],
}
