import type { Scaffolds } from './teach-scaffold'

/** Find out more for Textbook 1B, chapters 10 to 15. */
export const SC_1B: Scaffolds = {
  'tb1b-c10-add/ad-chk': [
    [['Line up the ones: 3 goes under 4.', 'Ones: 4 + 3 = 7.', 'Tens: 5 stays 5. The answer is *57*.'], ['84 adds the 3 to the tens. 3 is only 3 ones.', 'Yes! 5 tens and 7 ones.', '58 is 1 too many. 4 + 3 = 7.'], 'The total of 54 and 3.'],
    [['Ones under ones, tens under tens.', 'Ones: 1 + 6 = 7.', 'Tens: 2 + 3 = 5. The answer is *57*.'], ['Yes! 5 tens and 7 ones.', '47 has 4 tens. 2 + 3 = 5 tens.', '56 has 6 ones. 1 + 6 = 7 ones.'], 'The total of 21 and 36.'],
    [['70 is 7 tens. 20 is 2 tens.', '7 tens + 2 tens = 9 tens.', '9 tens is *90*.'], ['72 adds a 2 to the ones. 20 has no ones.', 'Yes! 9 tens.', '9 is 9 ones. We have 9 tens.'], 'The total of 70 and 20.'],
  ],
  'tb1b-c10-addr/ar-tf': [
    [['Ones: 6 + 8 = 14. Write 4, carry 1 ten.', 'Tens: 2 + 1 + 1 = 4.', 'The answer is 44. True.']],
    [['Ones: 5 + 5 = 10. Write 0, carry 1 ten.', 'Tens: 4 + 3 + *1* = 8.', 'The answer is 80, not 70.'], '45 + 35 = *80*'],
    [['10 ones make 1 ten.', '12 ones is 10 ones and 2 more.', 'So 12 ones = 1 ten and 2 ones. True.']],
  ],
  'tb1b-c10-addr/ar-chk': [
    [['Ones: 8 + 5 = 13. Write 3, carry 1.', 'Tens: 4 + 2 + 1 = 7.', 'The answer is *73*.'], ['63 forgets the carried ten.', 'Yes! 7 tens and 3 ones.', '613 writes 13 in the ones. Carry the ten instead.'], 'The total of 48 and 25.'],
    [['Ones: 6 + 6 = 12. Write 2, carry 1.', 'Tens: 3 + 3 + 1 = 7.', 'The answer is *72*.'], ['Yes! 7 tens and 2 ones.', '62 forgets the carried ten.', '612 writes 12 in the ones. Carry the ten.'], 'The total of 36 and 36.'],
    [['Ones: 9 + 1 = 10. Write 0, carry 1.', 'Tens: 1 + 4 + 1 = 6.', 'The answer is *60*.'], ['50 forgets the carried ten.', 'Yes! 6 tens and 0 ones.', '510 writes 10 in the ones. Carry the ten.'], 'The total of 19 and 41.'],
  ],
  'tb1b-c10-three/th-chk': [
    [['Look for two numbers that make 10: *4 + 6*.', '4 + 6 = 10.', '10 + 9 = *19*.'], ['Yes! 10 and 9 make 19.', '29 is 10 too many.', '18 is 1 short. Check 10 + 9.'], 'The total of 4, 9 and 6.'],
    [['Look for a 10: *5 + 5*.', '5 + 5 = 10.', '10 + 7 = *17*.'], ['Yes! 10 and 7 make 17.', '12 forgets one of the 5s.', '15 forgets the 7 and adds 5 three times.'], 'The total of 5, 7 and 5.'],
    [['Look for a 10: *2 + 8*.', '2 + 8 = 10.', '10 + 3 = *13*.'], ['11 forgets the 3 and adds only 1.', 'Yes! 10 and 3 make 13.', '12 is 1 short. Check 10 + 3.'], 'The total of 2, 3 and 8.'],
  ],
  'tb1b-c10-sub/sb-chk': [
    [['Line up the ones: 5 under 8.', 'Ones: 8 − 5 = 3.', 'Tens: 6 stays 6. The answer is *63*.'], ['Yes! 6 tens and 3 ones.', '18 takes 5 from the tens. 5 is only 5 ones.', '13 takes from the tens and adds the 3. Only the ones change.'], 'What is left when 5 is taken from 68.'],
    [['Ones: 7 − 2 = 5.', 'Tens: 9 − 4 = 5.', 'The answer is *55*.'], ['Yes! 5 tens and 5 ones.', '45 has 4 tens. 9 − 4 = 5 tens.', '65 has 6 tens. 9 − 4 = 5 tens.'], 'What is left when 42 is taken from 97.'],
    [['80 is 8 tens. 30 is 3 tens.', '8 tens − 3 tens = 5 tens.', '5 tens is *50*.'], ['Yes! 5 tens.', '5 is 5 ones. We have 5 tens.', '77 takes 3 from the ones. 30 has no ones.'], 'What is left when 30 is taken from 80.'],
  ],
  'tb1b-c10-subr/sr-tf': [
    [['3 ones − 8 ones? Not enough. Rename 1 ten.', 'Ones: 13 − 8 = 5.', 'Tens: 3 − 1 = 2. The answer is 25. True.']],
    [['0 ones − 5? Not enough. Rename 1 ten: 6 tens, 10 ones.', 'Ones: 10 − 5 = 5.', 'Tens: 6 − 2 = 4. The answer is 45, not 55.'], '70 − 25 = *45*'],
    [['1 ten is a stick of 10 cubes.', 'Break it up: 10 single cubes.', 'So 1 ten = 10 ones. True.']],
  ],
  'tb1b-c10-subr/sr-chk': [
    [['1 one − 6 ones? Not enough. Rename: 3 tens, 11 ones.', 'Ones: 11 − 6 = 5.', 'Tens: 3 − 1 = 2. The answer is *25*.'], ['35 forgets that a ten was renamed.', 'Yes! Check: 25 + 16 = 41.', '33 does not rename. 6 − 1 swaps the digits.'], 'What is left when 16 is taken from 41.'],
    [['0 ones − 7? Rename: 7 tens, 10 ones.', 'Ones: 10 − 7 = 3.', 'Tens: 7 − 4 = 3. The answer is *33*.'], ['Yes! Check: 33 + 47 = 80.', '43 forgets the renamed ten.', '47 is the number we take away.'], 'What is left when 47 is taken from 80.'],
    [['2 ones − 8? Rename: 5 tens, 12 ones.', 'Ones: 12 − 8 = 4.', 'Tens: 5 − 3 = 2. The answer is *24*.'], ['36 swaps the digits: 8 − 2. Rename first.', 'Yes! Check: 24 + 38 = 62.', '34 forgets the renamed ten.'], 'What is left when 38 is taken from 62.'],
  ],
  'tb1b-c10-word/wp-chk': [
    [['*Altogether* means add.', 'Ones: 6 + 9 = 15. Write 5, carry 1.', 'Tens: 4 + 2 + 1 = 7. *75* balloons.'], ['Yes! 46 + 29 = 75.', '65 forgets the carried ten.', '17 subtracts. Altogether means add.'], 'How many balloons there are altogether.'],
    [['She gives some away: *subtract*.', '64 − 25: rename, 14 − 5 = 9.', 'Tens: 5 − 2 = 3. *39* are left.'], ['Yes! Check: 39 + 25 = 64.', '49 forgets the renamed ten.', '89 adds. Giving away means subtract.'], 'How many stickers are left.'],
    [['*How many more* means compare: subtract.', '50 − 32: rename, 10 − 2 = 8.', 'Tens: 4 − 3 = 1. Ali has *18* more.'], ['82 adds. We compare, so subtract.', 'Yes! Check: 18 + 32 = 50.', '28 forgets the renamed ten.'], 'How many more marbles Ali has.'],
  ],
  'tb1b-c11-measure/ln-chk': [
    [['One end of the strip is at *0*.', 'Read where the other end is: 5.', 'The strip is *5 cm* long.'], ['Yes! It ends at 5.', '6 cm counts one mark too many.', '4 cm stops one mark too soon.'], 'How long the strip is.'],
    [['The strip does not start at 0.', 'Find the gap: 10 − 3 = 7.', 'It is *7 cm* long.'], ['10 cm is where it ends, not how long it is.', '13 cm adds. Take the start away.', 'Yes! 10 − 3 = 7.'], 'How long the strip is.'],
    [['Centimetre has a short form.', 'We write two letters: *cm*.', 'c is not enough. m is metre.'], ['c is only one letter.', 'Yes! cm is centimetre.', 'm is short for metre, which is much longer.'], 'How to write centimetre.'],
  ],
  'tb1b-c11-compare/lc-tf': [
    [['Both lengths are in cm.', 'Compare the numbers: 14 and 9.', '14 > 9, so 14 cm is longer. True.']],
    [['Compare 12 and 8.', '12 is greater than 8.', 'So 12 cm is *longer*, not shorter.'], '12 cm is *longer* than 8 cm.'],
    [['Tall, taller, tallest.', 'Tallest is the most tall of all.', 'True.']],
  ],
  'tb1b-c11-compare/lc-chk': [
    [['*Shortest* means the smallest length.', 'Compare 11, 6 and 13.', '*6 cm* is the smallest.'], ['11 cm is longer than 6 cm.', 'Yes! 6 is the smallest number.', '13 cm is the longest.'], 'The shortest length.'],
    [['*How much longer* means compare: subtract.', '14 − 9 = 5.', '14 cm is *5 cm* longer.'], ['Yes! 14 − 9 = 5.', '23 cm adds. We compare, so subtract.', '6 cm is 1 too many. 9 + 5 = 14.'], 'How much longer 14 cm is than 9 cm.'],
  ],
  'tb1b-c11-curves/cv-chk': [
    [['Trace the line with your finger.', 'Does it bend? Yes, it does.', 'A line that bends is a *curve*.'], ['A straight line does not bend. This one does.', 'Yes! It bends, so it is curved.'], 'Whether the line is straight or curved.'],
    [['A straight line needs a straight edge.', 'A cup and a coin are round.', 'A *ruler* has a straight edge.'], ['Yes! A ruler has a straight edge.', 'A cup is round. It draws a circle.', 'A coin is round. It draws a circle.'], 'Which tool draws a straight line.'],
    [['A half circle has a curved side.', 'It also has a flat side where it was cut.', 'The flat side is *1* straight line.'], ['0 forgets the flat side.', 'Yes! 1 straight side and 1 curve.', '2 is a quarter circle.'], 'How many straight lines a half circle has.'],
  ],
  'tb1b-c12-ready/rd-chk': [
    [['Counting in twos adds 2 each time.', '6 + 2 = 8.', 'The next number is *8*.'], ['7 is only 1 more.', 'Yes! 2, 4, 6, 8.', '10 skips 8.'], 'The next number when counting in twos.'],
    [['Counting in fives adds 5 each time.', '25 + 5 = 30.', 'The next number is *30*.'], ['26 is only 1 more.', 'Yes! 15, 20, 25, 30.', '35 skips 30.'], 'The next number when counting in fives.'],
    [['Counting in tens adds 10 each time.', '60 + 10 = 70.', 'The next number is *70*.'], ['61 is only 1 more.', 'Yes! 40, 50, 60, 70.', '80 skips 70.'], 'The next number when counting in tens.'],
  ],
  'tb1b-c12-groups/eg-chk': [
    [['There are 4 groups with 2 in each.', 'Count in twos: 2, 4, 6, 8.', 'There are *8* altogether.'], ['Yes! 4 groups of 2 make 8.', '6 is only 3 groups.', '9 is 1 too many.'], 'How many there are altogether.'],
    [['Count each group.', 'The groups do not all have the same number.', 'So they are *not* equal groups.'], ['Equal groups all have the same number. These do not.', 'Yes! The groups are different sizes.'], 'Whether every group has the same number.'],
    [['2 groups of 5.', 'Count in fives: 5, 10.', '2 groups of 5 is *10*.'], ['7 adds 2 and 5. We need 2 groups of 5.', 'Yes! 5 + 5 = 10.', '25 is 5 groups of 5.'], 'How many there are in 2 groups of 5.'],
  ],
  'tb1b-c12-stories/ml-match': ['how: Count the groups first. Then count how many are in each group.', '2 groups with 5 in each: *2 × 5 = 10*.', '5 groups with 2 in each: *5 × 2 = 10*.', '3 groups with 3 in each: *3 × 3 = 9*.', '4 groups with 1 in each: *4 × 1 = 4*.'],
  'tb1b-c12-stories/ml-chk': [
    [['2 groups of 6.', '6 + 6 = 12.', '2 groups of 6 is *12*.'], ['8 adds 2 and 6.', 'Yes! 6 + 6 = 12.', '26 writes the numbers side by side.'], 'How many there are in 2 groups of 6.'],
    [['5 + 5 + 5 is 5 added *3 times*.', 'That is 3 groups of 5.', 'We write *3 × 5*.'], ['5 × 3 means 5 groups of 3: 3 + 3 + 3 + 3 + 3. The total is the same, but the groups are not.', 'Yes! 3 groups of 5.', '5 + 3 is 8, not 15.'], 'How to write 5 + 5 + 5 with ×.'],
    [['4 × 2 means 4 groups of 2.', 'Count in twos: 2, 4, 6, 8.', '4 × 2 = *8*.'], ['6 adds 4 and 2. × means groups.', 'Yes! 4 groups of 2 make 8.', '42 writes the digits side by side.'], 'How many there are in 4 groups of 2.'],
  ],
  'tb1b-c12-word/mw-chk': [
    [['Each spider has 8 legs: equal groups of 8.', '2 spiders is 2 groups of 8.', '8 + 8 = *16* legs.'], ['10 adds 8 and 2.', 'Yes! 2 × 8 = 16.', '6 takes 2 from 8.'], 'How many legs 2 spiders have.'],
    [['4 boxes with 5 in each: 4 groups of 5.', 'Count in fives: 5, 10, 15, 20.', '4 × 5 = *20* crayons.'], ['9 adds 4 and 5.', 'Yes! 4 groups of 5 make 20.', '45 writes the digits side by side.'], 'How many crayons there are.'],
  ],
  'tb1b-c13-share/sh-chk': [
    [['Share 10 cookies between 2 people.', 'Give one each, again and again.', 'Each gets *5*. 10 ÷ 2 = 5.'], ['Yes! 5 and 5 make 10.', '8 each would need 16 cookies.', '12 is more than there are.'], 'How many cookies each person gets.'],
    [['Count each group.', 'The groups are not the same size.', 'So it is *not* shared equally.'], ['Equal shares have the same number. These do not.', 'Yes! One group has more.'], 'Whether every share is the same.'],
  ],
  'tb1b-c13-group/gp-chk': [
    [['Put 5 apples in each bag.', 'Count in fives to 15: 5, 10, 15.', 'That is 3 fives: *3* bags.'], ['Yes! 3 bags of 5 make 15.', '5 is how many go in each bag.', '10 is far too many bags.'], 'How many bags we need.'],
    [['A pair is *2* socks.', 'Count in twos to 8: 2, 4, 6, 8.', 'That is *4* pairs.'], ['2 pairs is only 4 socks.', 'Yes! 4 pairs of 2 make 8.', '6 pairs would be 12 socks.'], 'How many pairs there are.'],
  ],
  'tb1b-c13-stories/ds-chk': [
    [['Share 20 stickers equally between 4 children.', 'Give one each, round and round.', 'Each gets *5*. 20 ÷ 4 = 5.'], ['4 is how many children there are.', 'Yes! 4 groups of 5 make 20.', '16 takes 4 away. We share.'], 'How many stickers each child gets.'],
    [['Share 6 into *2* equal groups.', 'One each, round and round: 3 and 3.', '6 ÷ 2 = *3*.'], ['Yes! 3 + 3 = 6.', '4 and 2 are not equal groups.', '8 adds. ÷ means share.'], 'How many are in each group.'],
  ],
  'tb1b-c13-word/dw-chk': [
    [['Rows of 2: groups of 2.', 'Count in twos to 18: 2, 4, … 18.', 'That is *9* rows.'], ['Yes! 9 rows of 2 make 18.', '16 takes 2 away. We make groups.', '20 adds 2. We make groups.'], 'How many rows there are.'],
    [['Boxes of 10: groups of 10.', 'Count in tens to 40: 10, 20, 30, 40.', 'That is *4* boxes.'], ['Yes! 4 boxes of 10 make 40.', '30 takes 10 away. We make groups.', '50 adds 10. We make groups.'], 'How many boxes there are.'],
  ],
  'tb1b-c14-hour/ck-chk': [
    [['The long hand points to *12*: it is o’clock.', 'The short hand points to 8.', 'It is *8 o’clock*.'], ['Yes! Long hand on 12, short hand on 8.', '12 o’clock would have both hands on 12.', 'Half past needs the long hand on 6.'], 'The time on the clock.'],
    [['The long hand points to *6*: half past.', 'The short hand is between 5 and 6. It has passed 5.', 'It is *half past 5*.'], ['The short hand has not passed 6 yet.', 'Yes! It has passed 5.', 'For 6 o’clock the long hand would point to 12.'], 'The time on the clock.'],
  ],
  'tb1b-c14-five/fv-chk': [
    [['The short hand has passed *10*.', 'The long hand points to 3. Count in fives: 5, 10, 15.', 'It is *10.15*.'], ['The long hand at 3 means 15 minutes, not 3.', 'Yes! Past 10, and 15 minutes.', '3.10 swaps the hour and the minutes.'], 'The time on the clock.'],
    [['45 minutes. Count fives: 5, 10, … 45.', 'That is *9* fives.', 'The long hand points to 9.'], ['At 6 the long hand shows 30 minutes.', 'Yes! 9 fives is 45.', 'At 4 the long hand shows 20 minutes.'], 'Where the long hand points at 6.45.'],
    [['The long hand goes once round the clock in 1 hour.', '12 numbers, 5 minutes each: 12 fives.', '12 fives is *60* minutes.'], ['10 minutes is only 2 numbers.', 'Yes! 1 hour = 60 minutes.', '100 is not the number of minutes in an hour.'], 'How many minutes are in 1 hour.'],
  ],
  'tb1b-c14-ampm/ap-tf': [
    [['Breakfast is in the morning.', 'Morning is before noon: *a.m.*', 'So 7.00 a.m. True.']],
    [['12.30 is just after noon.', 'After noon is *p.m.*', 'Lunch at 12.30 is 12.30 p.m.'], 'Lunch at 12.30 is *12.30 p.m.*'],
    [['9.00 at night is after noon.', 'After noon is *p.m.*', 'So 9.00 p.m. True.']],
  ],
  'tb1b-c14-ampm/ap-chk': [
    [['In the morning means before noon.', 'Before noon is *a.m.*', 'Write *7.30 a.m.*'], ['Yes! The morning is a.m.', 'p.m. is after noon: afternoon or night.'], 'How to write 7.30 in the morning.'],
    [['In the evening is after noon.', 'After noon is *p.m.*', 'Write *7.00 p.m.*'], ['a.m. is the morning.', 'Yes! The evening is p.m.'], 'How to write 7.00 in the evening.'],
  ],
  'tb1b-c15-count/my-chk': [
    [['Start with the coin worth the most: 50¢.', 'Count on: 50¢, 70¢, 80¢.', 'There is *80¢*.'], ['Yes! 50 + 20 + 10 = 80.', '30¢ forgets the 50¢ coin.', '70¢ forgets the 10¢ coin.'], 'How much money there is.'],
    [['Start with the note worth the most: $10.', 'Count on: $10, $15, $17.', 'There is *$17*.'], ['Yes! 10 + 5 + 2 = 17.', '$8 forgets the $10 note.', '$15 forgets the $2 note.'], 'How much money there is.'],
    [['¢ means cents.', '*100 cents = $1*.', 'So 100 cents make $1.'], ['10¢ is just one coin.', 'Yes! 100¢ = $1.', '50¢ is half a dollar.'], 'How many cents make $1.'],
  ],
  'tb1b-c15-exchange/xc-chk': [
    [['Count in tens to 50: 10, 20, 30, 40, 50.', 'Count the coins: 1, 2, 3, 4, 5.', '*5* coins of 10¢ make 50¢.'], ['Yes! 5 tens make 50.', '10 coins would make $1.', '2 coins make only 20¢.'], 'How many 10¢ coins make 50¢.'],
    [['Count in twos to 10: 2, 4, 6, 8, 10.', 'Count the notes: 1, 2, 3, 4, 5.', '*5* notes of $2 make $10.'], ['2 notes make only $4.', 'Yes! 5 twos make 10.', '8 notes would make $16.'], 'How many $2 notes make $10.'],
  ],
  'tb1b-c15-compare/mc-chk': [
    [['Change $2 into cents: $1 is 100¢.', '$2 is *200¢*.', '200¢ > 90¢, so $2 is more.'], ['Yes! $2 is 200¢.', '90¢ is less than $1.'], 'Which amount is more.'],
    [['*Cheaper* means it costs less.', 'Compare $6 and $9.', '$6 < $9, so the book is cheaper.'], ['Yes! $6 is less than $9.', 'The game costs more. It is dearer.'], 'Which item is cheaper.'],
  ],
  'tb1b-c15-addsub/ms-chk': [
    [['Add dollars like numbers.', '15 + 4 = 19.', 'So $15 + $4 = *$19*.'], ['Yes! 15 + 4 = 19.', '$11 subtracts. + means add.', '$55 writes the numbers side by side.'], 'The total of $15 and $4.'],
    [['He spends some: *subtract*.', '90 − 40 = 50.', 'He has *50¢* left.'], ['Yes! 90 − 40 = 50.', '130¢ adds. Spending means subtract.', '40¢ is what he spent.'], 'How much Owen has left.'],
    [['*Change* is what she gets back.', '$10 − $8 = $2.', 'Her change is *$2*.'], ['$18 adds. Change means subtract.', 'Yes! $10 − $8 = $2.', '$3 is $1 too much.'], 'How much change Nora gets.'],
  ],
}
