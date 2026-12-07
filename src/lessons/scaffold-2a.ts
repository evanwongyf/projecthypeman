import type { Scaffolds } from './teach-scaffold'

/** Find out more for Textbook 2A, chapters 1 to 4. */
export const SC_2A: Scaffolds = {
  'tb2a-c1-count/k-chk': [
    [['599 is 5 hundreds, 9 tens and 9 ones.', 'Add 1: the ones make a ten, the tens make a hundred.', 'That is 6 hundreds: *600*.'], ['5100 writes 100 after the 5. Hundreds are renamed, not written side by side.', 'Yes! 599 + 1 = 600.', '590 is 9 less, not 1 more.'], 'The number just after 599.'],
    [['Counting in tens adds 10 each time.', '390 + 10: 39 tens and 1 more ten is 40 tens.', '40 tens is *400*.'], ['Yes! 390 + 10 = 400.', '391 is only 1 more.', '3100 writes 10 tens on the end. Rename them as 1 hundred.'], 'The next number when counting in tens.'],
    [['Count in hundreds: 100, 200, … 1000.', 'Count the jumps: there are 10.', '*10* hundreds make 1000.'], ['Yes! 10 × 100 = 1000.', '100 hundreds is 10 000.', '1000 hundreds is far too many.'], 'How many hundreds make 1000.'],
  ],
  'tb2a-c1-hto/p-match': ['how: Read the hundreds first, then the tens and ones. A 0 means that place is empty.', '4 hundreds, 0 tens, 6 ones: *four hundred and six*.', '4 hundreds, 6 tens, 0 ones: *four hundred and sixty*.', '6 hundreds, 4 tens, 0 ones: *six hundred and forty*.', '6 hundreds, 0 tens, 4 ones: *six hundred and four*.'],
  'tb2a-c1-hto/p-chk': [
    [['Write one digit for each place.', 'Hundreds 5, tens 1, ones 8.', 'The number is *518*.'], ['Yes! 5 hundreds, 1 ten, 8 ones.', '581 puts 8 in the tens place.', '5018 has four digits. 3-digit numbers have three places.'], 'The number with 5 hundreds, 1 ten and 8 ones.'],
    [['900 is 9 hundreds. 60 is 6 tens. 2 is 2 ones.', 'One digit in each place: 9, 6, 2.', 'The number is *962*.'], ['9602 has too many digits. 60 is just 6 tens.', 'Yes! 9 hundreds, 6 tens, 2 ones.', '926 swaps the tens and ones.'], 'The number 900 + 60 + 2.'],
    [['Find the place the 4 is in.', 'It is in the *hundreds* place.', '4 hundreds is worth *400*.'], ['4 is the digit. Its place makes it worth more.', '40 would be the tens place.', 'Yes! 4 hundreds is 400.'], 'What the 4 is worth.'],
    [['Seven hundred: 7 in the hundreds place.', 'And twelve: 1 ten and 2 ones.', 'The number is *712*.'], ['70012 writes 700 and 12 side by side.', 'Yes! 7 hundreds, 1 ten, 2 ones.', '7012 has four digits. Only three places are needed.'], 'The numeral for seven hundred and twelve.'],
  ],
  'tb2a-c1-compare/c-tf': [
    [['Compare the hundreds first.', '512 has 5 hundreds. 498 has 4 hundreds.', '5 > 4, so 512 > 498. True.']],
    [['Compare the hundreds first.', '670 has 6 hundreds. 706 has 7 hundreds.', '6 < 7, so 670 is *smaller*.'], '670 *<* 706'],
    [['Hundreds: 1, 1, 3, 3.', '139 and 193: tens 3 < 9. 319 and 391: tens 1 < 9.', 'So 139, 193, 319, 391 is smallest first. True.']],
  ],
  'tb2a-c1-compare/c-chk': [
    [['Both have *6* hundreds.', 'Compare the tens: 3 and 8.', '8 tens > 3 tens, so *683* is greater.'], ['638 has only 3 tens.', 'Yes! Same hundreds, more tens.'], 'The greater number.'],
    [['Compare the hundreds: 2 and 3.', '2 hundreds < 3 hundreds.', 'So 299 *<* 301.'], ['> would say 299 is greater. It has fewer hundreds.', 'Yes! 299 is less than 301.', '= would mean they are the same number.'], 'Which sign goes between 299 and 301.'],
    [['Compare the hundreds: 5, 5 and 4.', '450 has only 4 hundreds.', 'So *450* is the smallest.'], ['540 has 5 hundreds.', '504 has 5 hundreds too.', 'Yes! 4 hundreds is the fewest.'], 'The smallest number.'],
  ],
  'tb2a-c1-patterns/n-chk': [
    [['450 to 550 is +100. 550 to 650 is +100.', 'The rule is *add 100*.', '650 + 100 = *750*.'], ['660 adds only 10.', 'Yes! The hundreds digit goes up by 1.', '700 adds 50.'], 'The next number in the pattern.'],
    [['285 to 280 is −5. 280 to 275 is −5.', 'The rule is *take away 5*.', '275 − 5 = *270*.'], ['Yes! Each number is 5 less.', '265 takes away 10.', '280 goes back up.'], 'The next number in the pattern.'],
  ],
  'tb2a-c1-oddeven/oe-tf': [
    [['Look at the ones digit: 4.', 'Numbers ending in 0, 2, 4, 6 or 8 are *even*.', '14 is even. True.']],
    [['Look at the ones digit: 1.', '1 is odd: one is left without a pair.', 'So 571 is *odd*.'], '571 is *odd*.'],
    [['Look at the ones digit: 0.', '0 is even.', '900 is even. True.']],
  ],
  'tb2a-c1-oddeven/oe-chk': [
    [['Only the ones digit tells odd or even.', '248 ends in 8. 357 ends in 7. 600 ends in 0.', '7 is odd, so *357* is odd.'], ['248 ends in 8: even.', 'Yes! It ends in 7.', '600 ends in 0: even.'], 'The odd number.'],
    [['Even numbers end in 0, 2, 4, 6 or 8.', '91 ends in 1. 113 ends in 3. 426 ends in 6.', '*426* is even.'], ['91 ends in 1: odd.', '113 ends in 3: odd.', 'Yes! It ends in 6.'], 'The even number.'],
  ],
  'tb2a-c2-steps/st-chk': [
    [['30 is 3 *tens*.', 'Add 3 tens: 5 tens + 3 tens = 8 tens.', '450 + 30 = *480*.'], ['Yes! Only the tens digit changes.', '750 adds 3 hundreds, not 3 tens.', '453 adds 3 ones, not 3 tens.'], 'The total of 450 and 30.'],
    [['400 is 4 *hundreds*.', 'Take 4 hundreds: 6 − 4 = 2 hundreds.', '620 − 400 = *220*.'], ['Yes! Only the hundreds digit changes.', '580 takes away 4 tens.', '616 takes away 4 ones.'], 'What is left when 400 is taken from 620.'],
  ],
  'tb2a-c2-add/ad-chk': [
    [['Ones: 3 + 5 = 8.', 'Tens: 1 + 6 = 7.', 'Hundreds: 2 + 4 = 6. *678*.'], ['Yes! 6 hundreds, 7 tens, 8 ones.', '668 has 6 tens. 1 + 6 = 7.', '687 swaps the tens and ones.'], 'The total of 213 and 465.'],
    [['Ones: 2 + 0 = 2.', 'Tens: 0 + 4 = 4.', 'Hundreds: 5 + 3 = 8. *842*.'], ['Yes! 8 hundreds, 4 tens, 2 ones.', '852 has 5 tens. 0 + 4 = 4.', '542 forgets the 3 hundreds.'], 'The total of 502 and 340.'],
  ],
  'tb2a-c2-addr/ar-tf': [
    [['Ones: 6 + 8 = 14. Write 4, carry 1.', 'Tens: 5 + 7 + 1 = 13. Write 3, carry 1.', 'Hundreds: 2 + 1 + 1 = 4. 434. True.']],
    [['Ones: 5 + 5 = 10. Write 0, carry 1.', 'Tens: 4 + 6 + 1 = 11. Write 1, carry 1.', 'Hundreds: 3 + 2 + 1 = 6. The answer is 610.'], '345 + 265 = *610*'],
    [['10 ones make 1 ten.', 'In the same way, 10 tens make 1 hundred.', 'True. That is why we carry.']],
  ],
  'tb2a-c2-addr/ar-chk': [
    [['Ones: 8 + 4 = 12. Write 2, carry 1.', 'Tens: 6 + 5 + 1 = 12. Write 2, carry 1.', 'Hundreds: 3 + 1 + 1 = 5. *522*.'], ['412 forgets the carry into the hundreds and the tens.', 'Yes! Two carries.', '512 forgets the carry into the hundreds.'], 'The total of 368 and 154.'],
    [['Ones: 5 + 5 = 10. Write 0, carry 1.', 'Tens: 7 + 2 + 1 = 10. Write 0, carry 1.', 'Hundreds: 2 + 1 + 1 = 4. *400*.'], ['390 forgets to carry from the tens.', 'Yes! Two carries make 400.', '3910 writes 10 in a column. One digit per place.'], 'The total of 275 and 125.'],
    [['Line up the ones: 2 under 9, 8 under 4.', 'Ones: 9 + 2 = 11. Write 1, carry 1. Tens: 4 + 8 + 1 = 13. Write 3, carry 1.', 'Hundreds: 6 + 1 = 7. *731*.'], ['Yes! 7 hundreds, 3 tens, 1 one.', '721 forgets the carried ten.', '6131 writes 13 in a column. Carry instead.'], 'The total of 649 and 82.'],
  ],
  'tb2a-c2-sub/sb-chk': [
    [['Ones: 9 − 2 = 7.', 'Tens: 7 − 5 = 2.', 'Hundreds: 8 − 4 = 4. *427*.'], ['Yes! Check: 427 + 452 = 879.', '437 has 3 tens. 7 − 5 = 2.', '1331 adds. − means take away.'], 'What is left when 452 is taken from 879.'],
    [['60 is 6 tens and 0 ones.', 'Tens: 9 − 6 = 3. Ones and hundreds stay.', '695 − 60 = *635*.'], ['Yes! Only the tens change.', '95 takes away 6 hundreds.', '689 takes away 6 ones.'], 'What is left when 60 is taken from 695.'],
  ],
  'tb2a-c2-subr/sr-chk': [
    [['3 ones − 7? Rename 1 ten: 4 tens, 13 ones.', 'Ones: 13 − 7 = 6. Tens: 4 − 2 = 2.', 'Hundreds: 4 − 1 = 3. *326*.'], ['334 does 7 − 3. Always top minus bottom.', 'Yes! Check: 326 + 127 = 453.', '336 forgets the renamed ten.'], 'What is left when 127 is taken from 453.'],
    [['0 ones and 0 tens. Rename 1 hundred: 5 hundreds, 9 tens, 10 ones.', 'Ones: 10 − 8 = 2. Tens: 9 − 4 = 5.', 'Hundreds: 5 − 2 = 3. *352*.'], ['Yes! Check: 352 + 248 = 600.', '448 forgets the renamed hundred.', '462 does bottom minus top in some places.'], 'What is left when 248 is taken from 600.'],
    [['Ones: 5 − 2 = 3.', 'Tens: 1 − 8? Rename 1 hundred: 6 hundreds, 11 tens. 11 − 8 = 3.', 'Hundreds: 6 − 3 = 3. *333*.'], ['Yes! Check: 333 + 382 = 715.', '473 does 8 − 1. Rename instead.', '433 forgets the renamed hundred.'], 'What is left when 382 is taken from 715.'],
  ],
  'tb2a-c2-word/wb-chk': [
    [['Bo has *more*: his bar is longer.', 'Add the extra to Ann’s: 250 + 75.', '250 + 75 = *325*.'], ['175 subtracts. More means Bo has extra.', 'Yes! 250 + 75 = 325.', '300 adds only 50.'], 'How many stamps Bo has.'],
    [['Some were sold: *subtract*.', '600 − 235: rename across the zeros.', '600 − 235 = *365*.'], ['Yes! Check: 365 + 235 = 600.', '435 forgets a renamed hundred.', '835 adds. Sold means subtract.'], 'How many eggs are left.'],
  ],
  'tb2a-c3-metres/me-chk': [
    [['A classroom is long: many big steps.', 'Long things are measured in *metres*.', 'Use *m*.'], ['cm is for short things, like a pencil.', 'Yes! A classroom is many metres long.'], 'Which unit suits a classroom.'],
    [['An eraser is short: it fits in your hand.', 'Short things are measured in *centimetres*.', 'Use *cm*.'], ['Yes! An eraser is a few cm long.', 'm is for long things. An eraser is much shorter than 1 m.'], 'Which unit suits an eraser.'],
  ],
  'tb2a-c3-compare/mc-chk': [
    [['*Longest* means the greatest length.', 'Compare 15, 9 and 21.', '*21 m* is the greatest.'], ['15 m is shorter than 21 m.', '9 m is the shortest.', 'Yes! 21 is the greatest.'], 'The longest length.'],
    [['*How much longer* means subtract.', '30 − 18 = 12.', '30 m is *12 m* longer.'], ['Yes! Check: 18 + 12 = 30.', '48 m adds. We compare, so subtract.', '18 m is the shorter length.'], 'How much longer 30 m is than 18 m.'],
  ],
  'tb2a-c3-word/lw-chk': [
    [['*Total* means add.', '25 + 18 = 43.', 'The total is *43 m*.'], ['Yes! 25 + 18 = 43.', '7 m subtracts. Total means add.', '33 m forgets the carried ten.'], 'The total length of the ropes.'],
    [['Part of the path is walked: *subtract*.', '50 − 32 = 18.', '*18 m* is left.'], ['Yes! Check: 18 + 32 = 50.', '82 m adds. Left means subtract.', '28 m forgets the renamed ten.'], 'How far is left to walk.'],
  ],
  'tb2a-c4-mult/mu-chk': [
    [['5 groups of 2.', 'Count in twos 5 times: 2, 4, 6, 8, 10.', '5 × 2 = *10*.'], ['7 adds 5 and 2.', 'Yes! 5 groups of 2 make 10.', '25 is 5 groups of 5.'], 'How many there are in 5 groups of 2.'],
    [['4 + 4 + 4 adds 4 *three* times.', 'That is 3 groups of 4.', 'We write *3 × 4*.'], ['Yes! 3 groups of 4.', '4 × 4 is 4 groups of 4. That is one group too many.', '4 + 3 is 7, not 12.'], 'How to write 4 + 4 + 4 with ×.'],
  ],
  'tb2a-c4-div/dv-chk': [
    [['Split 10 into *2* equal groups.', 'One each, round and round: 5 and 5.', '10 ÷ 2 = *5*.'], ['Yes! 2 groups of 5 make 10.', '8 takes 2 away. ÷ means split.', '12 adds 2.'], 'How many are in each group.'],
    [['Split 15 into *5* equal groups.', '5 × 3 = 15, so each group has 3.', '15 ÷ 5 = *3*.'], ['Yes! 5 groups of 3 make 15.', '10 takes 5 away.', '20 adds 5.'], 'How many are in each group.'],
  ],
  'tb2a-c4-share/sh-chk': [
    [['Share 20 equally among 4.', 'Think: 4 × ? = 20. 4 × 5 = 20.', 'Each child gets *5*.'], ['4 is the number of children.', 'Yes! 4 × 5 = 20.', '16 takes 4 away.'], 'How many sweets each child gets.'],
    [['Share 18 equally between 2.', 'Think: 2 × ? = 18. 2 × 9 = 18.', 'Each gets *9*.'], ['Yes! 9 + 9 = 18.', '8 each makes only 16.', '16 takes 2 away.'], 'How many stickers each person gets.'],
  ],
  'tb2a-c4-group/gr-chk': [
    [['Put 2 eggs in each cup.', 'Count in twos to 12: 2, 4, 6, 8, 10, 12.', 'That is *6* cups.'], ['Yes! 6 cups of 2 make 12.', '10 takes 2 away.', '14 adds 2.'], 'How many cups we need.'],
    [['Put 10 pencils in each box.', 'Count in tens to 30: 10, 20, 30.', 'That is *3* boxes.'], ['Yes! 3 boxes of 10 make 30.', '20 takes 10 away.', '40 adds 10.'], 'How many boxes we need.'],
  ],
  'tb2a-c4-muldiv/fm-tf': [
    [['The family is 2, 6 and 12.', '2 × 6 = 12.', 'Divide the total by one number: 12 ÷ 2 = 6. True.']],
    [['Turn a 4 by 5 array around.', 'It becomes 5 by 4, with the same dots.', 'Both make 20. True.']],
    [['In ÷ the *total* comes first.', '10 ÷ 5 = 2. But 5 ÷ 10 is not 2.', 'So the order matters in ÷.'], '10 ÷ 5 = *2*, and the total comes first.'],
  ],
  'tb2a-c4-muldiv/fm-chk': [
    [['The family is 4, 5 and 20.', '5 × 4 = 20.', 'So 20 ÷ 4 = *5*.'], ['Yes! 4 groups of 5 make 20.', '16 takes 4 away.', '24 adds 4.'], 'The answer to 20 ÷ 4.'],
    [['The family of 2, 7 and 14 uses × and ÷.', 'Check: 2 × 7 = 14 and 14 ÷ 2 = 7 are in it.', '7 − 2 = 5 uses − and brings in 5.'], ['2 × 7 = 14 is in the family.', '14 ÷ 2 = 7 is in the family.', 'Yes! It uses − and the number 5.'], 'The fact that is not in the family.'],
  ],
}
