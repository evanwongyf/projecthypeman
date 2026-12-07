import type { Scaffolds } from './teach-scaffold'

/** Find out more for Textbook 1A, chapters 6 to 9. */
export const SC_1A2: Scaffolds = {
  'tb1a-c6-count/t-match': ['how: Read the number out loud. Numbers from 13 to 19 end in -teen.', '1 ten and 2 ones is *twelve*.', '1 ten and 5 ones is *fifteen*.', '1 ten and 9 ones is *nineteen*.', '2 tens and 0 ones is *twenty*.'],
  'tb1a-c6-count/t-chk': [
    [['Fill one ten frame: that is *10*.', 'Count on the rest: 11, 12, … 18.', '1 ten and 8 ones is *18*.'], ['17 is 1 short. Count the extra ones again.', 'Yes! 1 ten and 8 ones.', '8 forgets the full ten frame.'], 'How many there are.'],
    [['15 has two digits: 1 and 5.', 'The left digit is the *tens*: 1 ten.', 'The right digit is the *ones*: 5 ones.'], ['Yes! 1 ten and 5 ones make 15.', '5 tens and 1 one is 51, not 15.', '15 tens is 150. Far too many.'], 'How many tens and ones make 15.'],
    [['Nineteen is *1 ten and 9 ones*.', 'Write the tens first: 1.', 'Then the ones: 9. That gives *19*.'], ['91 is ninety-one. The 9 went in the tens place.', 'Yes! 1 ten, then 9 ones.', '9 is only the ones. The ten is missing.'], 'The numeral for nineteen.'],
  ],
  'tb1a-c6-compare/c-tf': [
    [['Both numbers have *1 ten*.', 'Compare the ones: 3 and 8.', '3 < 8, so 13 is smaller than 18.']],
    [['12 has *1 ten* and 2 ones.', '9 has *no tens*, just 9 ones.', 'A number with a ten is greater. So 9 < 12.'], '9 is *smaller* than 12.'],
    [['From 11 to 13 is 2 more. From 13 to 15 is 2 more.', 'The rule is *add 2*.', '15 + 2 = 17.']],
    [['1 more than 19 is the next number.', '19 ones and 1 more fill a second ten.', '2 tens and 0 ones is *20*, not 110.'], '1 more than 19 is *20*.'],
  ],
  'tb1a-c6-compare/c-chk': [
    [['Both numbers have *1 ten*.', 'Compare the ones: 8 and 3.', '3 < 8, so *13* is smaller.'], ['18 has 8 ones. That is more than 3.', 'Yes! Same tens, and 3 ones is fewer.'], 'The smaller number.'],
    [['Find the smallest first: 15 has the fewest ones with 1 ten.', 'Next is 17, then 20 with 2 tens.', 'Smallest to greatest: *15, 17, 20*.'], ['Yes! It goes from smallest to greatest.', 'This starts with the greatest. It is the wrong way round.', '17 is not the smallest. 15 is smaller.'], 'The numbers in order from the smallest.'],
    [['11 to 13 is +2. 13 to 15 is +2.', 'The rule is *add 2*.', '15 + 2 = *17*.'], ['16 is only 1 more. The rule is 2 more.', 'Yes! 15, then 16, 17.', '18 is 3 more. The rule is 2 more.'], 'The next number in the pattern.'],
  ],
  'tb1a-c7-add/ad-tf': [
    [['9 needs *1* more to make 10.', 'Split 4 into 1 and 3.', '9 + 1 = 10, then 10 + 3 = 13. True.']],
    [['8 + 8 is a *double*.', 'Double 8 is 16. Count on 8 from 8 to check: 9 … 16.', 'So 8 + 8 = 16, not 15.'], '8 + 8 = *16*'],
    [['Add the ones: 4 + 5 = 9.', 'The ten stays the same: 1 ten.', '1 ten and 9 ones is 19. True.']],
  ],
  'tb1a-c7-add/ad-chk': [
    [['9 needs *1* more to make 10.', 'Split 4 into 1 and 3.', '9 + 1 = 10. 10 + 3 = *13*.'], ['12 is 1 short. 10 + 3 is 13.', 'Yes! Make 10, then add the 3 left.', '14 is 1 too many.'], 'The total of 9 and 4.'],
    [['14 is 1 ten and 4 ones.', 'Add the ones: 4 + 5 = 9.', '1 ten and 9 ones is *19*.'], ['Yes! Add the ones, keep the ten.', '18 is 1 short. 4 + 5 = 9, not 8.', '91 swaps the digits. The ten stays on the left.'], 'The total of 14 and 5.'],
    [['8 + 8 is a *double*.', '8 + 2 = 10, and 6 more makes 16.', 'Double 8 is *16*.'], ['Yes! Double 8 is 16.', '18 is double 9.', '88 just writes the two 8s side by side. We must add.'], 'The total of 8 and 8.'],
    [['6 + 6 is a double: 12.', '6 + 7 is *one more* than 6 + 6.', '12 + 1 = *13*.'], ['12 is 6 + 6. We need one more.', 'Yes! Double 6, and one more.', '14 is double 7. That is one too many.'], 'The total of 6 and 7.'],
  ],
  'tb1a-c7-sub/su-tf': [
    [['Only 2 ones in 12. Not enough to take 5.', 'Take 5 from the ten: 10 − 5 = 5.', 'Add back the 2 ones: 5 + 2 = 7. True.']],
    [['18 has 8 ones. That is enough to take 4.', 'Take from the ones: 8 − 4 = 4.', 'The ten stays: 1 ten and 4 ones is *14*.'], '18 − 4 = *14*'],
    [['Only 6 ones in 16. Not enough to take 9.', 'Take 9 from the ten: 10 − 9 = 1.', 'Add back the 6 ones: 1 + 6 = 7. True.']],
  ],
  'tb1a-c7-sub/su-chk': [
    [['12 has only 2 ones. We need to take 5.', 'Take 5 from the ten: 10 − 5 = 5.', 'Add back the 2 ones: 5 + 2 = *7*.'], ['Yes! 10 − 5 = 5, and 5 + 2 = 7.', '8 is 1 too many. Check: 8 + 5 = 13.', '3 comes from 5 − 2. The numbers were swapped.'], 'What is left when 5 is taken from 12.'],
    [['18 has 8 ones. Enough to take 4.', 'Take from the ones: 8 − 4 = 4.', 'Keep the ten: *14*.'], ['12 takes 4 from the ten and the ones. Only take from the ones.', 'Yes! 1 ten and 4 ones.', '22 is 18 + 4. We are taking away.'], 'What is left when 4 is taken from 18.'],
    [['16 has only 6 ones. We need to take 9.', 'Take 9 from the ten: 10 − 9 = 1.', 'Add back the 6 ones: 1 + 6 = *7*.'], ['6 forgets the 1 left from the ten.', 'Yes! Check: 7 + 9 = 16.', '13 is far too many. Check: 13 + 9 = 22.'], 'What is left when 9 is taken from 16.'],
    [['20 is 2 tens.', 'Take away 1 ten.', '1 ten is left: *10*.'], ['0 would mean taking away 20.', 'Yes! 2 tens − 1 ten = 1 ten.', '30 is 20 + 10. We are taking away.'], 'What is left when 10 is taken from 20.'],
  ],
  'tb1a-c8-graphs/pg-tf': [
    [['Find the apple row.', 'Each picture is 1 child. Count: 1, 2, 3, 4, 5.', '5 children like apples. True.']],
    [['The *most* is the longest row.', 'The banana row is the shortest: it is the fewest.', 'The longest row is pear.'], '*Pear* is liked the most.'],
    [['Count each row: apples 5, bananas 3, pears 6.', 'Add them: 5 + 3 = 8, then 8 + 6 = 14.', '14 children altogether. True.']],
  ],
  'tb1a-c8-graphs/pg-chk': [
    [['*Fewest* means the smallest number.', 'Find the shortest row on the graph.', 'The fish row is shortest.'], ['The cat row is the longest. Cats are the most.', 'The dog row is longer than the fish row.', 'Yes! The fish row is shortest.'], 'Which pet has the fewest.'],
    [['*Altogether* means add every row.', 'Cats 7, dogs 4, fish 2.', '7 + 4 = 11. 11 + 2 = *13*.'], ['11 forgets the fish.', 'Yes! 7 + 4 + 2 = 13.', '7 is only the cats.'], 'How many pets there are altogether.'],
    [['*How many fewer* means compare: subtract.', 'Dogs 4, fish 2.', '4 − 2 = *2*.'], ['Yes! There are 2 fewer fish.', '6 is 4 + 2. We compare, not add.', '4 is the number of dogs.'], 'How many fewer fish there are than dogs.'],
  ],
  'tb1a-c9-count/h-match': ['how: Read the tens digit as a tens word, then the ones word.', '6 tens and 4 ones: *sixty-four*.', '4 tens and 6 ones: *forty-six*.', '6 tens and no ones: *sixty*.', '1 ten and 4 ones: *fourteen*.'],
  'tb1a-c9-count/h-chk': [
    [['Tens go on the *left*: 7.', 'Ones go on the right: 6.', '7 tens and 6 ones is *76*.'], ['67 swaps the digits. Tens go on the left.', 'Yes! 7 tens and 6 ones.', '13 adds 7 and 6. They are tens and ones, not two numbers to add.'], 'The number with 7 tens and 6 ones.'],
    [['Sixty-nine is *6 tens* and 9 ones.', 'Tens digit 6, ones digit 9.', 'We write *69*.'], ['96 is ninety-six. The digits are swapped.', '609 is six hundred and nine. Too many digits.', 'Yes! 6 tens and 9 ones.'], 'The numeral for sixty-nine.'],
    [['The 9 is on the *left*: the tens place.', '9 tens is worth *90*.', 'The value is 90.'], ['9 is only the digit. In the tens place it is worth more.', 'Yes! 9 tens is 90.', '94 is the whole number, not the value of one digit.'], 'What the 9 is worth.'],
    [['Count in tens: 10, 20, 30, … 100.', 'Count the jumps: there are *10*.', '10 tens make 100.'], ['Yes! 10 tens make 100.', '100 tens is 1000. Far too many.', '1 ten is only 10.'], 'How many tens make 100.'],
  ],
  'tb1a-c9-patterns/np-tf': [
    [['15 to 20 is +5. 20 to 25 is +5.', 'The rule is *add 5*.', '30 + 5 = 35. True.']],
    [['90 to 80 is 10 less. 80 to 70 is 10 less.', 'The rule is *take away 10*.', '70 − 10 = *60*, not 80.'], 'The next number in 90, 80, 70 is *60*.'],
    [['52 to 54 is +2. 54 to 56 is +2.', '56 to 58 is +2 too.', 'The rule is add 2. True.']],
  ],
  'tb1a-c9-patterns/np-chk': [
    [['15 to 20 is +5. 20 to 25 is +5.', 'The rule is *add 5*.', '30 + 5 = *35*.'], ['31 is only 1 more.', 'Yes! Each number is 5 more.', '40 is 10 more.'], 'The next number in the pattern.'],
    [['Each number is *10 less*.', '70 − 10 = 60.', 'The next number is *60*.'], ['Yes! 90, 80, 70, 60.', '69 is only 1 less.', '80 goes back up. The numbers are getting smaller.'], 'The next number in the pattern.'],
    [['52 to 54: up 2. 54 to 56: up 2.', '56 to 58: up 2.', 'The rule is *add 2*.'], ['Add 1 would give 53 after 52.', 'Yes! Each number is 2 more.', 'The numbers go up, so it is not take away.'], 'The rule of the pattern.'],
  ],
  'tb1a-c9-compare/hc-tf': [
    [['Compare the *tens* first.', '72 has 7 tens. 68 has 6 tens.', '7 tens > 6 tens, so 72 > 68. True.']],
    [['10 more changes the *tens* digit.', '85 has 8 tens. Add 1 ten: 9 tens.', '10 more than 85 is *95*. 86 is only 1 more.'], '10 more than 85 is *95*.'],
    [['1 less is the number just before.', 'Count back from 60: 59.', 'So 1 less than 60 is 59. True.']],
  ],
  'tb1a-c9-compare/hc-chk': [
    [['Compare the tens first.', '72 has 7 tens, 68 has 6 tens.', '7 tens is more, so *72* is greater.'], ['Yes! 7 tens beat 6 tens.', '68 has more ones, but tens come first. 6 tens < 7 tens.'], 'The greater number.'],
    [['10 more adds *1 ten*.', '85 has 8 tens. 8 + 1 = 9 tens.', '9 tens and 5 ones is *95*.'], ['86 is 1 more, not 10 more.', 'Yes! The tens digit goes up by 1.', '185 is 100 more.'], 'The number 10 more than 85.'],
    [['Compare the tens: 41 and 44 have 4 tens, 14 has 1 ten.', '14 is the smallest. Of 41 and 44, 44 has more ones.', 'Greatest first: *44, 41, 14*.'], ['Yes! 44, then 41, then 14.', 'That is smallest first. The question wants greatest first.', '41 is not the greatest. 44 has more ones.'], 'The numbers in order from the greatest.'],
  ],
}
