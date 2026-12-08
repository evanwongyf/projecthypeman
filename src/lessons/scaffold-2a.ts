import type { Scaffolds } from './teach-scaffold'

/** Find out more for Textbook 2A, chapters 1 to 4. */
export const SC_2A: Scaffolds = {
  'tb2a-c1-count/k-chk': [
    [['599 is 5 hundreds, 9 tens and 9 ones.', '599 + 1 || 1 more', '9 ones + 1 one = 10 ones = 1 ten || the ones make a new ten', '9 tens + 1 ten = 10 tens = 1 hundred || the tens make a new hundred', '5 hundreds + 1 hundred = 6 hundreds = *600*'], ['5100 writes 100 after the 5. 10 tens are renamed as 1 hundred, not written side by side.', '599 + 1 = 600.', '590 is 9 less than 599, not 1 more.'], 'The number that comes just after 599.'],
    [['Counting in tens adds 10 each time.', '390 + 10 = 400 || 39 tens + 1 ten = 40 tens', '40 tens = *400* || 10 tens make 1 hundred'], ['390 + 10 = 400.', '391 is only 1 more than 390. In tens, we add 10.', '3100 writes 10 tens on the end. Rename 10 tens as 1 hundred.'], 'The next number when counting in tens.'],
    [['Count in hundreds: 100, 200, 300, … 1000.', 'That is 10 jumps of a hundred.', '10 × 100 = 1000', '*10* hundreds make 1000.'], ['10 × 100 = 1000.', '100 hundreds is 10 000.', '1000 hundreds is 100 000, far too many.'], 'How many hundreds make 1000.'],
  ],
  'tb2a-c1-hto/p-match': ['how: Read the hundreds first, then the tens and ones. A 0 means that place is empty.', '4 hundreds, 0 tens, 6 ones: *four hundred and six*.', '4 hundreds, 6 tens, 0 ones: *four hundred and sixty*.', '6 hundreds, 4 tens, 0 ones: *six hundred and forty*.', '6 hundreds, 0 tens, 4 ones: *six hundred and four*.'],
  'tb2a-c1-hto/p-chk': [
    [['Write one digit in each place.', 'Hundreds: 5. Tens: 1. Ones: 8.', 'The number is *518*.'], ['5 hundreds, 1 ten and 8 ones make 518.', '581 puts the 8 in the tens place and the 1 in the ones place.', '5018 has four digits. A number with hundreds, tens and ones has three.'], 'The number with 5 hundreds, 1 ten and 8 ones.'],
    [['900 is 9 hundreds. 60 is 6 tens. 2 is 2 ones.', '900 + 60 + 2 = *962* || one digit in each place: 9, 6, 2'], ['9602 has too many digits. 60 is 6 tens, so only the 6 goes in the tens place.', '9 hundreds, 6 tens and 2 ones make 962.', '926 swaps the tens and the ones.'], 'The answer to 900 + 60 + 2.'],
    [['Find the place of the 4.', 'The 4 is in the hundreds place.', '4 hundreds = *400*'], ['4 is the digit. In the hundreds place it stands for 4 hundreds.', '40 would be the value of a 4 in the tens place.', 'The 4 is in the hundreds place, so its value is 400.'], 'The value of the digit 4.'],
    [['Seven hundred: 7 in the hundreds place.', 'And twelve: 1 ten and 2 ones.', '700 + 10 + 2 = *712*'], ['70012 writes 700 and 12 side by side.', '7 hundreds, 1 ten and 2 ones make 712.', '7012 has four digits. The number needs only three places.'], 'The numeral for seven hundred and twelve.'],
  ],
  'tb2a-c1-compare/c-tf': [
    [['Compare the hundreds first.', '512 has 5 hundreds. 498 has 4 hundreds.', '*512 > 498* || 5 hundreds is more than 4 hundreds']],
    [['Compare the hundreds first.', '670 has 6 hundreds. 706 has 7 hundreds.', '6 hundreds is less than 7 hundreds, so 670 is *smaller* than 706.'], '670 *<* 706'],
    [['Compare the hundreds first. 139 and 193 have 1 hundred. 319 and 391 have 3 hundreds.', 'Compare the tens of 139 and 193. 3 tens is less than 9 tens, so 139 is smaller.', 'Compare the tens of 319 and 391. 1 ten is less than 9 tens, so 319 is smaller.', 'From the smallest: *139, 193, 319, 391*.']],
  ],
  'tb2a-c1-compare/c-chk': [
    [['Both numbers have 6 hundreds, so compare the tens.', '638 has 3 tens. 683 has 8 tens.', '8 tens is more than 3 tens, so *683* is greater.'], ['638 has only 3 tens. 683 has 8 tens.', 'The hundreds are the same, and 8 tens is more than 3 tens.'], 'The greater number.'],
    [['Compare the hundreds first.', '299 has 2 hundreds. 301 has 3 hundreds.', '299 *<* 301 || 2 hundreds is less than 3 hundreds'], ['> says 299 is greater. 299 has fewer hundreds than 301.', '299 is less than 301, so the sign is <.', '= means the two numbers are the same. They are not.'], 'Which sign goes between 299 and 301.'],
    [['Compare the hundreds first.', '540 and 504 have 5 hundreds. 450 has 4 hundreds.', '4 hundreds is the fewest, so *450* is the smallest.'], ['540 has 5 hundreds. 450 has only 4.', '504 has 5 hundreds. 450 has only 4.', '450 has the fewest hundreds, so it is the smallest.'], 'The smallest number.'],
  ],
  'tb2a-c1-patterns/n-chk': [
    [['From 450 to 550 is 100 more. From 550 to 650 is 100 more.', 'The rule is *add 100*.', '650 + 100 = *750* || add 100 to the last number'], ['660 is only 10 more than 650. The rule is add 100.', 'The hundreds digit goes up by 1 each time: 650 + 100 = 750.', '700 is only 50 more than 650. The rule is add 100.'], 'The next number in the pattern.'],
    [['From 285 to 280 is 5 less. From 280 to 275 is 5 less.', 'The rule is *take away 5*.', '275 − 5 = *270* || take 5 from the last number'], ['Each number is 5 less: 275 − 5 = 270.', '265 is 10 less than 275. The rule is take away 5.', '280 goes back up. The numbers are getting smaller.'], 'The next number in the pattern.'],
  ],
  'tb2a-c1-oddeven/oe-tf': [
    [['Only the ones digit tells us if a number is odd or even.', 'The ones digit of 14 is 4.', 'Numbers ending in 0, 2, 4, 6 or 8 are even, so 14 is *even*.']],
    [['Only the ones digit tells us if a number is odd or even.', 'The ones digit of 571 is 1.', 'Numbers ending in 1, 3, 5, 7 or 9 are odd, so 571 is *odd*.'], '571 is *odd*.'],
    [['Only the ones digit tells us if a number is odd or even.', 'The ones digit of 900 is 0.', 'Numbers ending in 0 are even, so 900 is *even*.']],
  ],
  'tb2a-c1-oddeven/oe-chk': [
    [['Only the ones digit tells us if a number is odd or even.', '248 ends in 8. 357 ends in 7. 600 ends in 0.', '7 is odd, so *357* is odd.'], ['248 ends in 8, so it is even.', '357 ends in 7, so it is odd.', '600 ends in 0, so it is even.'], 'The odd number.'],
    [['Even numbers end in 0, 2, 4, 6 or 8.', '91 ends in 1. 113 ends in 3. 426 ends in 6.', '6 is even, so *426* is even.'], ['91 ends in 1, so it is odd.', '113 ends in 3, so it is odd.', '426 ends in 6, so it is even.'], 'The even number.'],
  ],
  'tb2a-c2-steps/st-chk': [
    [['30 is 3 tens. Only the tens digit changes.', '5 tens + 3 tens = 8 tens || add the tens', '450 + 30 = *480*'], ['Add 3 tens to the 5 tens: 450 + 30 = 480.', '750 adds 3 hundreds, not 3 tens.', '453 adds 3 ones, not 3 tens.'], 'The answer to 450 + 30.'],
    [['400 is 4 hundreds. Only the hundreds digit changes.', '6 hundreds − 4 hundreds = 2 hundreds || subtract the hundreds', '620 − 400 = *220*'], ['Take 4 hundreds from the 6 hundreds: 620 − 400 = 220.', '580 takes away 4 tens, not 4 hundreds.', '616 takes away 4 ones, not 4 hundreds.'], 'The answer to 620 − 400.'],
  ],
  'tb2a-c2-add/ad-chk': [
    [['Write the numbers in columns: ones under ones, tens under tens, hundreds under hundreds.', '3 + 5 = 8 || add the ones', '1 + 6 = 7 || add the tens', '2 + 4 = 6 || add the hundreds', '213 + 465 = *678*'], ['6 hundreds, 7 tens and 8 ones make 678.', '668 has 6 tens. 1 ten + 6 tens = 7 tens.', '687 swaps the tens and the ones.'], 'The answer to 213 + 465.'],
    [['Write the numbers in columns: ones under ones, tens under tens, hundreds under hundreds.', '2 + 0 = 2 || add the ones', '0 + 4 = 4 || add the tens', '5 + 3 = 8 || add the hundreds', '502 + 340 = *842*'], ['8 hundreds, 4 tens and 2 ones make 842.', '852 has 5 tens. 0 tens + 4 tens = 4 tens.', '542 forgets to add the 3 hundreds.'], 'The answer to 502 + 340.'],
  ],
  'tb2a-c2-addr/ar-tf': [
    [['6 + 8 = 14 || add the ones: write 4, carry 1 ten', '5 + 7 + 1 = 13 || add the tens: write 3, carry 1 hundred', '2 + 1 + 1 = 4 || add the hundreds, with the 1 hundred carried', '256 + 178 = *434*']],
    [['5 + 5 = 10 || add the ones: write 0, carry 1 ten', '4 + 6 + 1 = 11 || add the tens: write 1, carry 1 hundred', '3 + 2 + 1 = 6 || add the hundreds, with the 1 hundred carried', '345 + 265 = *610*, not 500.'], '345 + 265 = *610*'],
    [['10 ones make 1 ten.', 'In the same way, 10 tens make 1 hundred.', '10 tens = 100 = *1 hundred*. This is why we carry.']],
  ],
  'tb2a-c2-addr/ar-chk': [
    [['8 + 4 = 12 || add the ones: write 2, carry 1 ten', '6 + 5 + 1 = 12 || add the tens: write 2, carry 1 hundred', '3 + 1 + 1 = 5 || add the hundreds, with the 1 hundred carried', '368 + 154 = *522*'], ['412 forgets both carries: the ten carried from the ones and the hundred carried from the tens.', 'Carry twice: 368 + 154 = 522.', '512 forgets the 1 ten carried from the ones, so the tens digit is 1, not 2.'], 'The answer to 368 + 154.'],
    [['5 + 5 = 10 || add the ones: write 0, carry 1 ten', '7 + 2 + 1 = 10 || add the tens: write 0, carry 1 hundred', '2 + 1 + 1 = 4 || add the hundreds, with the 1 hundred carried', '275 + 125 = *400*'], ['390 forgets the 1 ten carried from the ones.', 'Carry twice: 275 + 125 = 400.', '3910 writes all of 10 in the tens column. Only one digit goes in each place.'], 'The answer to 275 + 125.'],
    [['Write 82 under 649, with ones under ones and tens under tens.', '9 + 2 = 11 || add the ones: write 1, carry 1 ten', '4 + 8 + 1 = 13 || add the tens: write 3, carry 1 hundred', '6 + 1 = 7 || add the hundreds, with the 1 hundred carried', '649 + 82 = *731*'], ['7 hundreds, 3 tens and 1 one make 731.', '721 forgets the 1 ten carried from the ones.', '6131 writes all of 13 in the tens column. Carry the 1 hundred instead.'], 'The answer to 649 + 82.'],
  ],
  'tb2a-c2-sub/sb-chk': [
    [['Write the numbers in columns: ones under ones, tens under tens, hundreds under hundreds.', '9 − 2 = 7 || subtract the ones', '7 − 5 = 2 || subtract the tens', '8 − 4 = 4 || subtract the hundreds', '879 − 452 = *427*'], ['Check: 427 + 452 = 879.', '437 has 3 tens. 7 tens − 5 tens = 2 tens.', '1331 comes from adding. The sign − means subtract.'], 'The answer to 879 − 452.'],
    [['60 is 6 tens and 0 ones. Only the tens digit changes.', '9 tens − 6 tens = 3 tens || subtract the tens', '695 − 60 = *635*'], ['Take 6 tens from the 9 tens: 695 − 60 = 635.', '95 takes away 6 hundreds, not 6 tens.', '689 takes away 6 ones, not 6 tens.'], 'The answer to 695 − 60.'],
  ],
  'tb2a-c2-subr/sr-chk': [
    [['We cannot take 7 ones from 3 ones. Rename 1 ten as 10 ones: 5 tens 3 ones becomes 4 tens 13 ones.', '13 − 7 = 6 || subtract the ones', '4 − 2 = 2 || subtract the tens', '4 − 1 = 3 || subtract the hundreds', '453 − 127 = *326*'], ['334 takes 3 from 7 in the ones. Always take the bottom digit from the top digit, renaming when needed.', 'Check: 326 + 127 = 453.', '336 forgets that 1 ten was renamed. Only 4 tens are left.'], 'The answer to 453 − 127.'],
    [['There are no ones and no tens to take from. Rename 1 hundred as 10 tens, then 1 ten as 10 ones.', '600 = 5 hundreds 9 tens 10 ones || after renaming', '10 − 8 = 2 || subtract the ones', '9 − 4 = 5 || subtract the tens', '5 − 2 = 3 || subtract the hundreds', '600 − 248 = *352*'], ['Check: 352 + 248 = 600.', '448 takes the top digits from the bottom digits: 8 − 0 and 4 − 0. Rename first.', '462 writes 10 − 4 and 10 − 8 but forgets to take 1 from the hundreds and the tens.'], 'The answer to 600 − 248.'],
    [['5 − 2 = 3 || subtract the ones', 'We cannot take 8 tens from 1 ten. Rename 1 hundred as 10 tens: 7 hundreds 1 ten becomes 6 hundreds 11 tens.', '11 − 8 = 3 || subtract the tens', '6 − 3 = 3 || subtract the hundreds', '715 − 382 = *333*'], ['Check: 333 + 382 = 715.', '473 takes 1 from 8 in the tens. Rename 1 hundred instead.', '433 forgets that 1 hundred was renamed. Only 6 hundreds are left.'], 'The answer to 715 − 382.'],
  ],
  'tb2a-c2-word/wb-chk': [
    [['Bo has 75 *more* than Ann, so his bar is longer than Ann’s.', '250 + 75 = 325 || Ann’s stamps + the extra 75', 'Bo has *325* stamps.'], ['175 comes from subtracting. Bo has more, so we add.', '250 + 75 = 325 stamps.', '300 adds only 50. Bo has 75 more.'], 'How many stamps Bo has.'],
    [['Some eggs were sold, so we subtract.', '600 − 235 = 365 || eggs at first − eggs sold: rename 1 hundred and 1 ten', 'Check: 365 + 235 = 600.', '*365* eggs are left.'], ['600 − 235 = 365. Check: 365 + 235 = 600.', '435 is not the answer. Check: 435 + 235 = 670, not 600.', '835 comes from adding. Sold means subtract.'], 'How many eggs are left.'],
  ],
  'tb2a-c3-metres/me-chk': [
    [['A classroom is long. It takes many big steps to walk across.', 'We measure long things in metres.', 'Use *m*.'], ['cm is for short things, like a pencil.', 'A classroom is many metres long, so we use m.'], 'Which unit is best for a classroom.'],
    [['An eraser is short. It fits in your hand.', 'We measure short things in centimetres.', 'Use *cm*.'], ['An eraser is a few centimetres long, so we use cm.', 'm is for long things. An eraser is much shorter than 1 m.'], 'Which unit is best for an eraser.'],
  ],
  'tb2a-c3-compare/mc-chk': [
    [['The longest is the greatest length.', 'All the lengths are in m. Compare 15, 9 and 21.', '21 is the greatest number, so *21 m* is the longest.'], ['15 m is shorter than 21 m.', '9 m is the shortest length.', '21 is the greatest number, so 21 m is the longest.'], 'The longest length.'],
    [['*How much longer* means compare the two lengths, so we subtract.', '30 m − 18 m = *12 m* || longer − shorter', 'Check: 18 + 12 = 30.'], ['30 − 18 = 12. Check: 18 + 12 = 30.', '48 m comes from adding. How much longer means compare, so we subtract.', '18 m is the shorter length, not the difference.'], 'How much longer 30 m is than 18 m.'],
  ],
  'tb2a-c3-word/lw-chk': [
    [['*Total* means add.', '25 m + 18 m = 43 m || 5 + 8 = 13: write 3, carry 1 ten', 'The total length is *43 m*.'], ['25 + 18 = 43.', '7 m comes from subtracting. Total means add.', '33 m forgets the 1 ten carried from the ones.'], 'The total length of the two ropes.'],
    [['Part of the path has been walked, so we subtract to find the part left.', '50 m − 32 m = 18 m || whole path − part walked', '*18 m* is left.'], ['50 − 32 = 18. Check: 18 + 32 = 50.', '82 m comes from adding. How far is left means subtract.', '28 m forgets that 1 ten was renamed.'], 'How far Ali has left to walk.'],
  ],
  'tb2a-c4-mult/mu-chk': [
    [['There are 5 groups with 2 in each group.', '2, 4, 6, 8, 10 || count in twos, once for each group', '5 × 2 = *10*'], ['7 adds 5 and 2. We need 5 groups of 2.', '5 groups of 2 make 10.', '25 is 5 groups of 5, not 5 groups of 2.'], 'How many there are in 5 groups of 2.'],
    [['Here we add 4 three times.', 'That is 3 groups of 4.', '4 + 4 + 4 = *3 × 4* || 3 groups of 4'], ['4 + 4 + 4 is 3 groups of 4, written 3 × 4.', '4 × 4 is 4 groups of 4. That is one group too many.', '4 + 3 is 7, not 12.'], 'How to write 4 + 4 + 4 with ×.'],
  ],
  'tb2a-c4-div/dv-chk': [
    [['Share 10 equally into 2 groups.', '2 × 5 = 10 || 2 groups of 5 make 10', '10 ÷ 2 = *5*'], ['2 groups of 5 make 10.', '8 is 10 − 2. The sign ÷ means share equally.', '12 is 10 + 2. The sign ÷ means share equally.'], 'The answer to 10 ÷ 2.'],
    [['Share 15 equally into 5 groups.', '5 × 3 = 15 || 5 groups of 3 make 15', '15 ÷ 5 = *3*'], ['5 groups of 3 make 15.', '10 is 15 − 5. The sign ÷ means share equally.', '20 is 15 + 5. The sign ÷ means share equally.'], 'The answer to 15 ÷ 5.'],
  ],
  'tb2a-c4-share/sh-chk': [
    [['Share 20 sweets equally among 4 children.', '4 × 5 = 20 || think: 4 times what makes 20?', '20 ÷ 4 = 5', 'Each child gets *5* sweets.'], ['4 is the number of children, not the number each child gets.', '4 × 5 = 20, so each child gets 5.', '16 is 20 − 4. We share, so we divide.'], 'How many sweets each child gets.'],
    [['Share 18 stickers equally between 2 children.', '2 × 9 = 18 || think: 2 times what makes 18?', '18 ÷ 2 = 9', 'Each child gets *9* stickers.'], ['9 + 9 = 18, so each child gets 9.', '8 each makes only 16.', '16 is 18 − 2. We share, so we divide.'], 'How many stickers each child gets.'],
  ],
  'tb2a-c4-group/gr-chk': [
    [['Put 2 eggs in each cup.', '2, 4, 6, 8, 10, 12 || count in twos up to 12', '12 ÷ 2 = 6', 'We need *6* cups.'], ['6 cups of 2 eggs make 12 eggs.', '10 is 12 − 2. We make groups of 2, so we divide.', '14 is 12 + 2. We make groups of 2, so we divide.'], 'How many cups we need.'],
    [['Put 10 pencils in each box.', '10, 20, 30 || count in tens up to 30', '30 ÷ 10 = 3', 'We need *3* boxes.'], ['3 boxes of 10 pencils make 30 pencils.', '20 is 30 − 10. We make groups of 10, so we divide.', '40 is 30 + 10. We make groups of 10, so we divide.'], 'How many boxes we need.'],
  ],
  'tb2a-c4-muldiv/fm-tf': [
    [['The family is 2, 6 and 12. 12 is the total.', '2 × 6 = 12 || multiply the two numbers to get the total', '12 ÷ 2 = *6* || divide the total by one number to get the other']],
    [['Draw an array of 4 rows of 5 dots. Turn it around: it becomes 5 rows of 4 dots.', 'The dots are the same, so the total is the same.', '4 × 5 = 20 and 5 × 4 = 20, so *4 × 5 = 5 × 4*.']],
    [['In division, the total comes first.', '10 ÷ 5 = 2 || share 10 into 5 equal groups', '5 ÷ 10 is not 2. We cannot swap the numbers in a division.'], '10 ÷ 5 = *2*, and the total comes first.'],
  ],
  'tb2a-c4-muldiv/fm-chk': [
    [['The family is 4, 5 and 20. 20 is the total.', '5 × 4 = 20 || 5 groups of 4', '20 ÷ 4 = *5* || divide the total by 4 to get the other number'], ['5 × 4 = 20, so 20 ÷ 4 = 5.', '16 is 20 − 4. The sign ÷ means divide.', '24 is 20 + 4. The sign ÷ means divide.'], 'The answer to 20 ÷ 4.'],
    [['The family of 2, 7 and 14 uses × and ÷.', '2 × 7 = 14 and 14 ÷ 2 = 7 || both are in the family', '7 − 2 = 5 || uses − and the number 5, so it is *not* in the family'], ['2 × 7 = 14 uses 2, 7 and 14, so it is in the family.', '14 ÷ 2 = 7 uses 2, 7 and 14, so it is in the family.', '7 − 2 = 5 uses − and the number 5, so it is not in the family.'], 'The fact that is not in the family.'],
  ],
}
