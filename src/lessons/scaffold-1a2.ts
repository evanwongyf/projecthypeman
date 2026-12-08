import type { Scaffolds } from './teach-scaffold'

/** Find out more for Textbook 1A, chapters 6 to 9. */
export const SC_1A2: Scaffolds = {
  'tb1a-c6-count/t-match': ['how: Read the number out loud. The numbers from 13 to 19 end in “teen”.', '1 ten and 2 ones is *twelve*.', '1 ten and 5 ones is *fifteen*.', '1 ten and 9 ones is *nineteen*.', '2 tens and 0 ones is *twenty*.'],
  'tb1a-c6-count/t-chk': [
    [['Fill one ten frame. A full ten frame is 10.', '11, 12, 13, 14, 15, 16, 17, 18 || count on the rest from 10', '1 ten and 8 ones is *18*.'], ['17 is 1 short. Count the ones outside the ten frame again.', '1 ten and 8 ones make 18.', '8 is only the ones. Count the full ten frame too.'], 'How many there are.'],
    [['15 has two digits, 1 and 5.', 'The digit on the left is the tens: 1 ten.', 'The digit on the right is the ones: 5 ones.', 'So 15 is *1 ten and 5 ones*.'], ['1 ten and 5 ones make 15.', '5 tens and 1 one is 51, not 15. The digits are swapped.', '15 tens is 150, far more than 15.'], 'How many tens and ones make 15.'],
    [['Nineteen is 1 ten and 9 ones.', 'Write the tens digit first: 1. Then write the ones digit: 9.', 'Nineteen is written *19*.'], ['91 is ninety-one. The 9 is in the tens place.', '1 ten and 9 ones is written 19.', '9 is only the ones. The ten is missing.'], 'The numeral for nineteen.'],
  ],
  'tb1a-c6-compare/c-tf': [
    [['Both numbers have 1 ten, so compare the ones.', '13 has 3 ones. 18 has 8 ones.', '3 ones is fewer than 8 ones, so *13 is smaller than 18*.']],
    [['12 has 1 ten and 2 ones.', '9 has no tens. It has only 9 ones.', 'A number with a ten is greater, so 9 is *smaller* than 12.'], '9 is *smaller* than 12.'],
    [['From 11 to 13 is 2 more. From 13 to 15 is 2 more.', 'The rule is *add 2*.', '15 + 2 = *17* || add 2 to the last number']],
    [['1 more than 19 is the number that comes next.', '19 is 1 ten and 9 ones. 1 more one makes another ten.', '2 tens and 0 ones is *20*, not 110.'], '1 more than 19 is *20*.'],
  ],
  'tb1a-c6-compare/c-chk': [
    [['Both numbers have 1 ten, so compare the ones.', '18 has 8 ones. 13 has 3 ones.', '3 ones is fewer than 8 ones, so *13* is smaller.'], ['18 has 8 ones, which is more than 3 ones. 18 is greater.', 'Both have 1 ten, and 3 ones is fewer than 8 ones.'], 'The smaller number.'],
    [['Compare the tens first. 15 and 17 have 1 ten. 20 has 2 tens, so 20 is the greatest.', 'Compare 15 and 17. 5 ones is fewer than 7 ones, so 15 is the smallest.', 'From the smallest: *15, 17, 20*.'], ['The order goes from the smallest, 15, to the greatest, 20.', 'This order starts with the greatest number. We want the smallest first.', '17 is not the smallest. 15 is smaller than 17.'], 'The numbers in order, starting with the smallest.'],
    [['From 11 to 13 is 2 more. From 13 to 15 is 2 more.', 'The rule is *add 2*.', '15 + 2 = *17* || add 2 to the last number'], ['16 is only 1 more than 15. The rule is add 2.', 'Each number is 2 more, and 15 + 2 = 17.', '18 is 3 more than 15. The rule is add 2.'], 'The next number in the pattern.'],
  ],
  'tb1a-c7-add/ad-tf': [
    [['9 needs 1 more to make 10. Split 4 into 1 and 3.', '9 + 1 = 10 || make 10 first', '10 + 3 = 13 || add the 3 that is left', '9 + 4 = *13*.']],
    [['Both numbers are 8, so this is a double.', '8 + 2 = 10 || split 8 into 2 and 6, and make 10', '10 + 6 = 16 || add the 6 that is left', '8 + 8 = *16*, not 15.'], '8 + 8 = *16*'],
    [['14 is 1 ten and 4 ones.', '4 + 5 = 9 || add the ones', '14 + 5 = *19* || 1 ten and 9 ones']],
  ],
  'tb1a-c7-add/ad-chk': [
    [['9 needs 1 more to make 10. Split 4 into 1 and 3.', '9 + 1 = 10 || make 10 first', '10 + 3 = *13* || add the 3 that is left'], ['12 is 1 short. After making 10, add all 3 that are left.', 'Make 10, then add the 3 that is left: 10 + 3 = 13.', '14 is 1 too many. Check: 9 + 5 = 14.'], 'The answer to 9 + 4.'],
    [['14 is 1 ten and 4 ones.', '4 + 5 = 9 || add the ones', '1 ten and 9 ones is *19*.'], ['Add the ones and keep the ten: 1 ten and 9 ones is 19.', '18 is 1 short. 4 + 5 = 9, not 8.', '91 has the digits swapped. The 1 ten stays in the tens place.'], 'The answer to 14 + 5.'],
    [['Both numbers are 8, so this is a double. Split the second 8 into 2 and 6.', '8 + 2 = 10 || make 10 first', '10 + 6 = *16* || add the 6 that is left'], ['Double 8 is 16.', '18 is double 9, not double 8.', '88 writes the two 8s side by side. We must add them.'], 'The answer to 8 + 8.'],
    [['7 is 1 more than 6, so start from double 6.', '6 + 6 = 12 || double 6', '12 + 1 = *13* || add 1 more'], ['12 is 6 + 6. 7 is 1 more than 6, so add 1 more.', 'Double 6 is 12, and 1 more is 13.', '14 is double 7. That is 1 too many.'], 'The answer to 6 + 7.'],
  ],
  'tb1a-c7-sub/su-tf': [
    [['12 has only 2 ones. We cannot take 5 from 2.', '10 − 5 = 5 || take 5 from the ten', '5 + 2 = 7 || add back the 2 ones', '12 − 5 = *7*.']],
    [['18 has 8 ones. We can take 4 from the ones.', '8 − 4 = 4 || take away from the ones', '18 − 4 = *14* || the ten stays: 1 ten and 4 ones'], '18 − 4 = *14*'],
    [['16 has only 6 ones. We cannot take 9 from 6.', '10 − 9 = 1 || take 9 from the ten', '1 + 6 = 7 || add back the 6 ones', '16 − 9 = *7*.']],
  ],
  'tb1a-c7-sub/su-chk': [
    [['12 has only 2 ones. We cannot take 5 from 2.', '10 − 5 = 5 || take 5 from the ten', '5 + 2 = *7* || add back the 2 ones'], ['10 − 5 = 5, and 5 + 2 = 7.', '8 is 1 too many. Check: 8 + 5 = 13, not 12.', '3 is 5 − 2. Take 5 away from 12, not 2 away from 5.'], 'The answer to 12 − 5.'],
    [['18 has 8 ones. We can take 4 from the ones.', '8 − 4 = 4 || take away from the ones', 'The ten stays. 1 ten and 4 ones is *14*.'], ['12 is 4 too few. Take the 4 from the ones only.', 'Take 4 from the 8 ones and keep the ten: 14.', '22 is 18 + 4. The sign is −, so we take away.'], 'The answer to 18 − 4.'],
    [['16 has only 6 ones. We cannot take 9 from 6.', '10 − 9 = 1 || take 9 from the ten', '1 + 6 = *7* || add back the 6 ones'], ['6 forgets the 1 that is left from the ten.', '10 − 9 = 1, and 1 + 6 = 7. Check: 7 + 9 = 16.', '13 is too many. Check: 13 + 9 = 22, not 16.'], 'The answer to 16 − 9.'],
    [['20 is 2 tens. 10 is 1 ten.', '2 tens − 1 ten = 1 ten || take away the tens', '20 − 10 = *10* || 1 ten is 10'], ['0 is left only if we take away all 20.', '2 tens − 1 ten = 1 ten, which is 10.', '30 is 20 + 10. The sign is −, so we take away.'], 'The answer to 20 − 10.'],
  ],
  'tb1a-c8-graphs/pg-tf': [
    [['Find the row for apples.', '1, 2, 3, 4, 5 || each picture stands for 1 child', '*5* children like apples.']],
    [['The fruit liked the most has the longest row.', 'The banana row is the shortest, so banana is liked the *least*.', 'The pear row is the longest. Pear is liked the most.'], '*Pear* is liked the most.'],
    [['Count each row: apples 5, bananas 3, pears 6.', '5 + 3 = 8 || apples and bananas', '8 + 6 = *14* || add the pears', 'There are 14 children altogether.']],
  ],
  'tb1a-c8-graphs/pg-chk': [
    [['The fewest is the smallest number.', 'On the picture graph, the smallest number has the shortest row.', 'The fish row is the shortest, so there are the fewest *fish*.'], ['The cat row is the longest. There are the most cats.', 'The dog row is longer than the fish row. There are more dogs than fish.', 'The fish row is the shortest.'], 'Which pet there are the fewest of.'],
    [['*Altogether* means add the number in every row.', 'Cats 7, dogs 4, fish 2.', '7 + 4 = 11 || cats and dogs', '11 + 2 = *13* || add the fish'], ['11 forgets the fish. Add the 2 fish too.', '7 + 4 + 2 = 13 pets.', '7 is only the cats. Add all the rows.'], 'How many pets there are altogether.'],
    [['*How many fewer* means compare the two rows, so we subtract.', 'There are 4 dogs and 2 fish.', '4 − 2 = *2* || dogs − fish'], ['4 − 2 = 2, so there are 2 fewer fish than dogs.', '6 is 4 + 2. How many fewer means compare, so we subtract.', '4 is the number of dogs, not the difference.'], 'How many fewer fish there are than dogs.'],
  ],
  'tb1a-c9-count/h-match': ['how: Read the tens digit as a tens word, then read the ones digit.', '6 tens and 4 ones is *sixty-four*.', '4 tens and 6 ones is *forty-six*.', '6 tens and 0 ones is *sixty*.', '1 ten and 4 ones is *fourteen*.'],
  'tb1a-c9-count/h-chk': [
    [['The tens digit goes on the left. The ones digit goes on the right.', 'Tens: 7. Ones: 6.', '7 tens and 6 ones is *76*.'], ['67 has the digits swapped. It is 6 tens and 7 ones.', '7 tens and 6 ones is written 76.', '13 adds 7 and 6. The 7 is tens and the 6 is ones, so we do not add them.'], 'The number with 7 tens and 6 ones.'],
    [['Sixty-nine is 6 tens and 9 ones.', 'Tens digit: 6. Ones digit: 9.', 'Sixty-nine is written *69*.'], ['96 is ninety-six. The digits are swapped.', '609 is six hundred and nine. It has too many digits.', '6 tens and 9 ones is written 69.'], 'The numeral for sixty-nine.'],
    [['The 9 is in the tens place.', '9 tens = 90 || each ten is worth 10', 'The value of the 9 is *90*.'], ['9 is the digit. In the tens place it stands for 9 tens.', 'The 9 is in the tens place, so its value is 90.', '94 is the whole number, not the value of the digit 9.'], 'The value of the digit 9.'],
    [['Count in tens: 10, 20, 30, 40, 50, 60, 70, 80, 90, 100.', 'That is 10 jumps of ten.', '*10* tens make 100.'], ['Counting in tens from 10 to 100 takes 10 jumps.', '100 tens is 1000, far more than 100.', '1 ten is only 10.'], 'How many tens make 100.'],
  ],
  'tb1a-c9-patterns/np-tf': [
    [['From 15 to 20 is 5 more. From 20 to 25 is 5 more.', 'The rule is *add 5*.', '30 + 5 = *35* || add 5 to the last number']],
    [['From 90 to 80 is 10 less. From 80 to 70 is 10 less.', 'The rule is *take away 10*.', '70 − 10 = *60* || take 10 from the last number', 'The next number is 60, not 80.'], 'The next number in 90, 80, 70 is *60*.'],
    [['From 52 to 54 is 2 more. From 54 to 56 is 2 more.', 'From 56 to 58 is 2 more too.', 'The rule is *add 2*.']],
  ],
  'tb1a-c9-patterns/np-chk': [
    [['From 15 to 20 is 5 more. From 20 to 25 is 5 more.', 'The rule is *add 5*.', '30 + 5 = *35* || add 5 to the last number'], ['31 is only 1 more than 30. The rule is add 5.', 'Each number is 5 more, and 30 + 5 = 35.', '40 is 10 more than 30. The rule is add 5.'], 'The next number in the pattern.'],
    [['From 90 to 80 is 10 less. From 80 to 70 is 10 less.', 'The rule is *take away 10*.', '70 − 10 = *60* || take 10 from the last number'], ['Each number is 10 less, and 70 − 10 = 60.', '69 is only 1 less than 70. The rule is take away 10.', '80 goes back up. The numbers are getting smaller.'], 'The next number in the pattern.'],
    [['From 52 to 54 is 2 more. From 54 to 56 is 2 more.', 'From 56 to 58 is 2 more.', 'The rule is *add 2*.'], ['Adding 1 to 52 gives 53, not 54.', 'Each number is 2 more than the one before.', 'The numbers are going up, so the rule is not take away.'], 'The rule of the pattern.'],
  ],
  'tb1a-c9-compare/hc-tf': [
    [['Compare the tens first.', '72 has 7 tens. 68 has 6 tens.', '7 tens is more than 6 tens, so *72 is greater than 68*.']],
    [['10 more adds 1 ten. The tens digit goes up by 1.', '8 tens + 1 ten = 9 tens || 85 has 8 tens', '9 tens and 5 ones is *95*. 86 is only 1 more than 85.'], '10 more than 85 is *95*.'],
    [['1 less than a number is the number that comes just before it.', '60, 59 || count back 1 from 60', '1 less than 60 is *59*.']],
  ],
  'tb1a-c9-compare/hc-chk': [
    [['Compare the tens first.', '72 has 7 tens. 68 has 6 tens.', '7 tens is more than 6 tens, so *72* is greater.'], ['72 has 7 tens and 68 has only 6 tens.', '68 has more ones, but we compare the tens first. 6 tens is less than 7 tens.'], 'The greater number.'],
    [['10 more adds 1 ten. The tens digit goes up by 1.', '8 tens + 1 ten = 9 tens || 85 has 8 tens', '9 tens and 5 ones is *95*.'], ['86 is 1 more than 85, not 10 more.', 'The tens digit goes up by 1: 85 becomes 95.', '185 is 100 more than 85.'], 'The number that is 10 more than 85.'],
    [['Compare the tens first. 41 and 44 have 4 tens. 14 has only 1 ten, so 14 is the smallest.', 'Compare 41 and 44. 4 ones is more than 1 one, so 44 is the greatest.', 'From the greatest: *44, 41, 14*.'], ['44 is the greatest, then 41, then 14.', 'This order starts with the smallest. We want the greatest first.', '41 is not the greatest. 44 has more ones.'], 'The numbers in order, starting with the greatest.'],
  ],
}
