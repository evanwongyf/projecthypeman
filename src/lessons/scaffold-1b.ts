import type { Scaffolds } from './teach-scaffold'

/** Find out more for Textbook 1B, chapters 10 to 15. */
export const SC_1B: Scaffolds = {
  'tb1b-c10-add/ad-chk': [
    [['Write the numbers in columns: ones under ones.', '4 + 3 = 7 || add the ones', '5 + 0 = 5 || add the tens: 3 has no tens', '54 + 3 = *57*'], ['84 adds the 3 to the tens. The 3 is 3 ones.', '5 tens and 7 ones make 57.', '58 is 1 too many. 4 + 3 = 7, not 8.'], 'The answer to 54 + 3.'],
    [['Write the numbers in columns: ones under ones, tens under tens.', '1 + 6 = 7 || add the ones', '2 + 3 = 5 || add the tens', '21 + 36 = *57*'], ['5 tens and 7 ones make 57.', '47 has 4 tens. 2 tens + 3 tens = 5 tens.', '56 has 6 ones. 1 + 6 = 7 ones.'], 'The answer to 21 + 36.'],
    [['70 is 7 tens. 20 is 2 tens.', '7 tens + 2 tens = 9 tens || add the tens', '9 tens = *90*'], ['72 puts the 2 in the ones. 20 has 2 tens and no ones.', '7 tens + 2 tens = 9 tens, which is 90.', '9 is 9 ones. We have 9 tens.'], 'The answer to 70 + 20.'],
  ],
  'tb1b-c10-addr/ar-tf': [
    [['6 + 8 = 14 || add the ones: write 4, carry 1 ten', '2 + 1 + 1 = 4 || add the tens, with the 1 ten carried', '26 + 18 = *44*']],
    [['5 + 5 = 10 || add the ones: write 0, carry 1 ten', '4 + 3 + 1 = 8 || add the tens, with the 1 ten carried', '45 + 35 = *80*, not 70. The carried ten was missed.'], '45 + 35 = *80*'],
    [['10 ones make 1 ten.', '12 ones = 10 ones + 2 ones || split 12 ones', '10 ones + 2 ones = *1 ten and 2 ones*']],
  ],
  'tb1b-c10-addr/ar-chk': [
    [['8 + 5 = 13 || add the ones: write 3, carry 1 ten', '4 + 2 + 1 = 7 || add the tens, with the 1 ten carried', '48 + 25 = *73*'], ['63 forgets the 1 ten carried from the ones.', '7 tens and 3 ones make 73.', '613 writes all of 13 in the ones place. Carry the 1 ten to the tens.'], 'The answer to 48 + 25.'],
    [['6 + 6 = 12 || add the ones: write 2, carry 1 ten', '3 + 3 + 1 = 7 || add the tens, with the 1 ten carried', '36 + 36 = *72*'], ['7 tens and 2 ones make 72.', '62 forgets the 1 ten carried from the ones.', '612 writes all of 12 in the ones place. Carry the 1 ten to the tens.'], 'The answer to 36 + 36.'],
    [['9 + 1 = 10 || add the ones: write 0, carry 1 ten', '1 + 4 + 1 = 6 || add the tens, with the 1 ten carried', '19 + 41 = *60*'], ['50 forgets the 1 ten carried from the ones.', '6 tens and 0 ones make 60.', '510 writes all of 10 in the ones place. Carry the 1 ten to the tens.'], 'The answer to 19 + 41.'],
  ],
  'tb1b-c10-three/th-chk': [
    [['Look for two numbers that make 10.', '4 + 6 = 10 || 4 and 6 make 10', '10 + 9 = *19* || add the number left'], ['4 and 6 make 10, and 10 + 9 = 19.', '29 is 10 too many. 10 + 9 = 19.', '18 is 1 short. 10 + 9 = 19.'], 'The answer to 4 + 9 + 6.'],
    [['Look for two numbers that make 10.', '5 + 5 = 10 || 5 and 5 make 10', '10 + 7 = *17* || add the number left'], ['5 and 5 make 10, and 10 + 7 = 17.', '12 is 5 + 7. One of the 5s is missing.', '15 is 5 + 5 + 5. The middle number is 7, not 5.'], 'The answer to 5 + 7 + 5.'],
    [['Look for two numbers that make 10.', '2 + 8 = 10 || 2 and 8 make 10', '10 + 3 = *13* || add the number left'], ['11 is 10 + 1. The number left is 3, not 1.', '2 and 8 make 10, and 10 + 3 = 13.', '12 is 1 short. 10 + 3 = 13.'], 'The answer to 2 + 3 + 8.'],
  ],
  'tb1b-c10-sub/sb-chk': [
    [['Write the numbers in columns: 5 under the 8 ones.', '8 − 5 = 3 || subtract the ones', '6 − 0 = 6 || subtract the tens: 5 has no tens', '68 − 5 = *63*'], ['6 tens and 3 ones make 63.', '18 takes 5 from the tens. The 5 is 5 ones.', '13 subtracts the 5 from the 6 tens and keeps the 3. Only the ones change.'], 'The answer to 68 − 5.'],
    [['Write the numbers in columns: ones under ones, tens under tens.', '7 − 2 = 5 || subtract the ones', '9 − 4 = 5 || subtract the tens', '97 − 42 = *55*'], ['5 tens and 5 ones make 55.', '45 has 4 tens. 9 tens − 4 tens = 5 tens.', '65 has 6 tens. 9 tens − 4 tens = 5 tens.'], 'The answer to 97 − 42.'],
    [['80 is 8 tens. 30 is 3 tens.', '8 tens − 3 tens = 5 tens || subtract the tens', '5 tens = *50*'], ['8 tens − 3 tens = 5 tens, which is 50.', '5 is 5 ones. We have 5 tens.', '77 takes 3 from the ones. 30 has 3 tens and no ones.'], 'The answer to 80 − 30.'],
  ],
  'tb1b-c10-subr/sr-tf': [
    [['We cannot take 8 ones from 3 ones. Rename 1 ten as 10 ones: 43 is 3 tens and 13 ones.', '13 − 8 = 5 || subtract the ones', '3 − 1 = 2 || subtract the tens', '43 − 18 = *25*']],
    [['We cannot take 5 ones from 0 ones. Rename 1 ten as 10 ones: 70 is 6 tens and 10 ones.', '10 − 5 = 5 || subtract the ones', '6 − 2 = 4 || subtract the tens', '70 − 25 = *45*, not 55.'], '70 − 25 = *45*'],
    [['1 ten is a stick of 10 cubes.', 'Break the stick up and we get 10 single cubes.', 'So *1 ten = 10 ones*. This is why we can rename a ten.']],
  ],
  'tb1b-c10-subr/sr-chk': [
    [['We cannot take 6 ones from 1 one. Rename 1 ten as 10 ones: 41 is 3 tens and 11 ones.', '11 − 6 = 5 || subtract the ones', '3 − 1 = 2 || subtract the tens', '41 − 16 = *25*'], ['35 forgets that 1 ten was renamed. Only 3 tens are left after renaming.', 'Check: 25 + 16 = 41.', '33 is not the answer. Check: 33 + 16 = 49, not 41.'], 'The answer to 41 − 16.'],
    [['We cannot take 7 ones from 0 ones. Rename 1 ten as 10 ones: 80 is 7 tens and 10 ones.', '10 − 7 = 3 || subtract the ones', '7 − 4 = 3 || subtract the tens', '80 − 47 = *33*'], ['Check: 33 + 47 = 80.', '43 forgets that 1 ten was renamed. Only 7 tens are left.', '47 is the number we take away, not the number left.'], 'The answer to 80 − 47.'],
    [['We cannot take 8 ones from 2 ones. Rename 1 ten as 10 ones: 62 is 5 tens and 12 ones.', '12 − 8 = 4 || subtract the ones', '5 − 3 = 2 || subtract the tens', '62 − 38 = *24*'], ['36 takes 2 from 8 instead of 8 from 2. Rename first.', 'Check: 24 + 38 = 62.', '34 forgets that 1 ten was renamed. Only 5 tens are left.'], 'The answer to 62 − 38.'],
  ],
  'tb1b-c10-word/wp-chk': [
    [['*Altogether* means put the two groups together, so we add.', '46 + 29 || red balloons + blue balloons', '6 + 9 = 15 || add the ones: write 5, carry 1 ten', '4 + 2 + 1 = 7 || add the tens, with the 1 ten carried', 'There are *75* balloons altogether.'], ['46 + 29 = 75 balloons.', '65 forgets the 1 ten carried from the ones.', '17 comes from subtracting. Altogether means add.'], 'How many balloons there are altogether.'],
    [['She gives some away, so we subtract.', '64 − 25 || stickers she had − stickers she gave away', 'Rename 1 ten as 10 ones: 64 is 5 tens and 14 ones.', '14 − 5 = 9 || subtract the ones', '5 − 2 = 3 || subtract the tens', '*39* stickers are left.'], ['64 − 25 = 39. Check: 39 + 25 = 64.', '49 forgets that 1 ten was renamed.', '89 comes from adding. Giving away means subtract.'], 'How many stickers Mia has left.'],
    [['*How many more* means compare the two numbers, so we subtract.', '50 − 32 || marbles Ali has − marbles Ben has', 'Rename 1 ten as 10 ones: 50 is 4 tens and 10 ones.', '10 − 2 = 8 || subtract the ones', '4 − 3 = 1 || subtract the tens', 'Ali has *18* more marbles.'], ['82 comes from adding. How many more means compare, so we subtract.', '50 − 32 = 18. Check: 18 + 32 = 50.', '28 forgets that 1 ten was renamed.'], 'How many more marbles Ali has than Ben.'],
  ],
  'tb1b-c11-measure/ln-chk': [
    [['One end of the strip is at 0 on the ruler.', 'The other end is at 5.', 'The strip is *5 cm* long.'], ['The strip starts at 0 and ends at 5, so it is 5 cm long.', '6 cm counts one mark too many.', '4 cm stops one mark too soon.'], 'How long the strip is.'],
    [['The strip does not start at 0, so we find the gap between the two ends.', '10 − 3 = 7 || end − start', 'The strip is *7 cm* long.'], ['10 cm is where the strip ends, not how long it is.', '13 cm comes from adding. Take the start away from the end.', '10 − 3 = 7, so the strip is 7 cm long.'], 'How long the strip is.'],
    [['Centimetre has a short form.', 'We write it with two letters, c and m.', 'Centimetre is written *cm*.'], ['c alone does not stand for centimetre.', 'cm is the short form of centimetre.', 'm is the short form of metre, which is much longer.'], 'The short form of centimetre.'],
  ],
  'tb1b-c11-compare/lc-tf': [
    [['Both lengths are in cm, so compare the numbers.', '14 is greater than 9.', 'So 14 cm is *longer* than 9 cm.']],
    [['Both lengths are in cm, so compare the numbers.', '12 is greater than 8.', 'So 12 cm is *longer* than 8 cm, not shorter.'], '12 cm is *longer* than 8 cm.'],
    [['We say tall, taller, tallest.', 'Taller compares two things. Tallest compares three or more.', 'The *tallest* is the one that is the most tall of all.']],
  ],
  'tb1b-c11-compare/lc-chk': [
    [['The shortest is the smallest length.', 'All the lengths are in cm. Compare 11, 6 and 13.', '6 is the smallest number, so *6 cm* is the shortest.'], ['11 cm is longer than 6 cm.', '6 is the smallest number, so 6 cm is the shortest.', '13 cm is the longest, not the shortest.'], 'The shortest length.'],
    [['*How much longer* means compare the two lengths, so we subtract.', '14 cm − 9 cm = *5 cm* || longer − shorter', 'Check: 9 + 5 = 14.'], ['14 − 9 = 5, so 14 cm is 5 cm longer.', '23 cm comes from adding. How much longer means compare, so we subtract.', '6 cm is 1 too many. 9 + 6 = 15, not 14.'], 'How much longer 14 cm is than 9 cm.'],
  ],
  'tb1b-c11-curves/cv-chk': [
    [['Trace the line with your finger.', 'The line bends as you trace it.', 'A line that bends is *curved*.'], ['A straight line does not bend. This line bends.', 'The line bends, so it is curved.'], 'Whether the line is straight or curved.'],
    [['To draw a straight line, we need a straight edge.', 'A cup and a coin are round. A ruler has a straight edge.', 'We use *a ruler* to draw a straight line.'], ['A ruler has a straight edge.', 'A cup is round, so it draws a curve.', 'A coin is round, so it draws a curve.'], 'Which tool helps us draw a straight line.'],
    [['A half circle has one curved side.', 'It also has one flat side, where the circle was cut.', 'So a half circle has *1* straight line.'], ['0 forgets the flat side where the circle was cut.', 'A half circle has 1 straight side and 1 curved side.', 'A quarter circle has 2 straight sides. A half circle has only 1.'], 'How many straight lines a half circle has.'],
  ],
  'tb1b-c12-ready/rd-chk': [
    [['Counting in twos adds 2 each time.', '6 + 2 = *8* || add 2 to the last number'], ['7 is only 1 more than 6. In twos, we add 2.', '2, 4, 6, 8: each number is 2 more.', '10 is 4 more than 6. It skips 8.'], 'The next number when counting in twos.'],
    [['Counting in fives adds 5 each time.', '25 + 5 = *30* || add 5 to the last number'], ['26 is only 1 more than 25. In fives, we add 5.', '15, 20, 25, 30: each number is 5 more.', '35 is 10 more than 25. It skips 30.'], 'The next number when counting in fives.'],
    [['Counting in tens adds 10 each time.', '60 + 10 = *70* || add 10 to the last number'], ['61 is only 1 more than 60. In tens, we add 10.', '40, 50, 60, 70: each number is 10 more.', '80 is 20 more than 60. It skips 70.'], 'The next number when counting in tens.'],
  ],
  'tb1b-c12-groups/eg-chk': [
    [['There are 4 groups with 2 in each group.', '2, 4, 6, 8 || count in twos, once for each group', 'There are *8* altogether.'], ['4 groups of 2 make 8.', '6 is only 3 groups of 2. There are 4 groups.', '9 is 1 too many. Count in twos: 2, 4, 6, 8.'], 'How many there are altogether.'],
    [['Count how many there are in each group.', 'The groups do not all have the same number.', 'Equal groups must all have the same number, so these are *not* equal groups.'], ['Equal groups all have the same number. These groups do not.', 'The groups are different sizes, so they are not equal groups.'], 'Whether every group has the same number.'],
    [['There are 2 groups with 5 in each group.', '5, 10 || count in fives, once for each group', '2 groups of 5 make *10*.'], ['7 adds 2 and 5. We need 2 groups of 5.', '5 + 5 = 10, so 2 groups of 5 make 10.', '25 is 5 groups of 5, not 2 groups of 5.'], 'How many there are in 2 groups of 5.'],
  ],
  'tb1b-c12-stories/ml-match': ['how: Count the groups first. Then count how many there are in each group.', '2 groups with 5 in each: *2 × 5 = 10*.', '5 groups with 2 in each: *5 × 2 = 10*.', '3 groups with 3 in each: *3 × 3 = 9*.', '4 groups with 1 in each: *4 × 1 = 4*.'],
  'tb1b-c12-stories/ml-chk': [
    [['There are 2 groups with 6 in each group.', '6 + 6 = 12 || add one 6 for each group', '2 groups of 6 make *12*.'], ['8 adds 2 and 6. We need 2 groups of 6.', '6 + 6 = 12, so 2 groups of 6 make 12.', '26 writes the 2 and the 6 side by side. We must find the total.'], 'How many there are in 2 groups of 6.'],
    [['Here we add 5 three times.', 'That is 3 groups of 5.', '3 groups of 5 is written *3 × 5*.'], ['5 × 3 means 5 groups of 3. The total is the same, but the groups are different.', '5 + 5 + 5 is 3 groups of 5, written 3 × 5.', '5 + 3 is 8, not 15.'], 'How to write 5 + 5 + 5 with ×.'],
    [['4 × 2 means 4 groups of 2.', '2, 4, 6, 8 || count in twos, once for each group', '4 × 2 = *8*'], ['6 adds 4 and 2. The sign × means groups.', '4 groups of 2 make 8.', '42 writes the 4 and the 2 side by side. We must find the total.'], 'The answer to 4 × 2.'],
  ],
  'tb1b-c12-word/mw-chk': [
    [['Each spider has 8 legs. 2 spiders make 2 groups of 8.', '2 × 8 = 8 + 8 || 2 groups of 8', '8 + 8 = 16', '2 spiders have *16* legs.'], ['10 adds 8 and 2. We need 2 groups of 8.', '2 × 8 = 16 legs.', '6 takes 2 away from 8. We need 2 groups of 8.'], 'How many legs 2 spiders have.'],
    [['There are 4 boxes with 5 crayons in each box: 4 groups of 5.', '5, 10, 15, 20 || count in fives, once for each box', '4 × 5 = 20', 'There are *20* crayons.'], ['9 adds 4 and 5. We need 4 groups of 5.', '4 groups of 5 make 20.', '45 writes the 4 and the 5 side by side. We must find the total.'], 'How many crayons there are.'],
  ],
  'tb1b-c13-share/sh-chk': [
    [['Share 10 cookies equally between 2 people.', 'Give 1 cookie to each person, again and again, until none are left.', '10 ÷ 2 = 5', 'Each person gets *5* cookies.'], ['5 and 5 make 10, so each person gets 5.', '8 each would need 16 cookies. There are only 10.', '12 is more than the 10 cookies there are.'], 'How many cookies each person gets.'],
    [['Count how many there are in each group.', 'The groups do not have the same number.', 'Equal shares must have the same number, so it is *not* shared equally.'], ['In equal shares every group has the same number. These groups do not.', 'One group has more than the other, so it is not shared equally.'], 'Whether every share is the same.'],
  ],
  'tb1b-c13-group/gp-chk': [
    [['Put 5 apples in each bag.', '5, 10, 15 || count in fives up to 15', 'That is 3 fives, so we need *3* bags.'], ['3 bags of 5 apples make 15 apples.', '5 is the number of apples in each bag, not the number of bags.', '10 bags of 5 would need 50 apples.'], 'How many bags we need.'],
    [['A pair is 2 socks.', '2, 4, 6, 8 || count in twos up to 8', 'That is 4 twos, so there are *4* pairs.'], ['2 pairs is only 4 socks.', '4 pairs of 2 socks make 8 socks.', '6 pairs would be 12 socks.'], 'How many pairs there are.'],
  ],
  'tb1b-c13-stories/ds-chk': [
    [['Share 20 stickers equally between 4 children.', 'Give 1 sticker to each child, again and again, until none are left.', '20 ÷ 4 = 5', 'Each child gets *5* stickers.'], ['4 is the number of children, not the number each child gets.', '4 groups of 5 make 20, so each child gets 5.', '16 is 20 − 4. We share, so we divide.'], 'How many stickers each child gets.'],
    [['Share 6 equally into 2 groups.', 'Give 1 to each group, again and again: 3 and 3.', '6 ÷ 2 = *3*'], ['3 and 3 make 6, so each group has 3.', '4 and 2 are not equal groups.', '8 is 6 + 2. The sign ÷ means share.'], 'The answer to 6 ÷ 2.'],
  ],
  'tb1b-c13-word/dw-chk': [
    [['Rows of 2 are groups of 2.', '2, 4, 6, 8, 10, 12, 14, 16, 18 || count in twos up to 18', '18 ÷ 2 = 9', 'There are *9* rows.'], ['9 rows of 2 chairs make 18 chairs.', '16 is 18 − 2. We make groups of 2, so we divide.', '20 is 18 + 2. We make groups of 2, so we divide.'], 'How many rows there are.'],
    [['Boxes of 10 are groups of 10.', '10, 20, 30, 40 || count in tens up to 40', '40 ÷ 10 = 4', 'There are *4* boxes.'], ['4 boxes of 10 pencils make 40 pencils.', '30 is 40 − 10. We make groups of 10, so we divide.', '50 is 40 + 10. We make groups of 10, so we divide.'], 'How many boxes there are.'],
  ],
  'tb1b-c14-hour/ck-chk': [
    [['The long hand points to 12, so the time is an o’clock time.', 'The short hand points to 8.', 'The time is *8 o’clock*.'], ['The long hand is on 12 and the short hand is on 8.', 'At 12 o’clock both hands point to 12.', 'At half past, the long hand points to 6.'], 'The time on the clock.'],
    [['The long hand points to 6, so the time is half past.', 'The short hand is between 5 and 6. It has passed 5.', 'The time is *half past 5*.'], ['The short hand has not reached 6 yet. It has just passed 5.', 'The long hand is on 6 and the short hand has passed 5.', 'At 6 o’clock the long hand points to 12.'], 'The time on the clock.'],
  ],
  'tb1b-c14-five/fv-chk': [
    [['The short hand has passed 10, so the hour is 10.', '5, 10, 15 || the long hand points to 3: count in fives', 'The time is *10.15*.'], ['When the long hand points to 3, it is 15 minutes, not 3 minutes.', 'The hour is 10 and the long hand shows 15 minutes.', '3.10 swaps the hour and the minutes.'], 'The time on the clock.'],
    [['Each number on the clock is 5 minutes for the long hand.', '5, 10, 15, 20, 25, 30, 35, 40, 45 || count in fives up to 45', 'That is 9 fives, so the long hand points to *9*.'], ['When the long hand points to 6, it is 30 minutes.', '9 fives is 45, so the long hand points to 9.', 'When the long hand points to 4, it is 20 minutes.'], 'Where the long hand points at 6.45.'],
    [['In 1 hour, the long hand goes once round the clock.', 'It passes 12 numbers, and each number is 5 minutes.', '12 × 5 = 60 || 12 fives', '1 hour = *60* minutes.'], ['10 minutes is only 2 numbers on the clock.', 'The long hand goes round 12 numbers of 5 minutes: 1 hour = 60 minutes.', 'There are 60 minutes in an hour, not 100.'], 'How many minutes there are in 1 hour.'],
  ],
  'tb1b-c14-ampm/ap-tf': [
    [['Breakfast is in the morning.', 'Times in the morning, before noon, are a.m.', 'Breakfast at 7.00 is *7.00 a.m.*']],
    [['12.30 is just after noon.', 'Times after noon are p.m.', 'Lunch at 12.30 is *12.30 p.m.*'], 'Lunch at 12.30 is *12.30 p.m.*'],
    [['9.00 at night is after noon.', 'Times after noon are p.m.', 'Bedtime at 9.00 at night is *9.00 p.m.*']],
  ],
  'tb1b-c14-ampm/ap-chk': [
    [['In the morning means before noon.', 'Times before noon are a.m.', 'We write *7.30 a.m.*'], ['Times in the morning are a.m.', 'p.m. is for times after noon, in the afternoon or at night.'], 'How to write 7.30 in the morning.'],
    [['The evening is after noon.', 'Times after noon are p.m.', 'We write *7.00 p.m.*'], ['a.m. is for times in the morning, before noon.', 'Times in the evening are p.m.'], 'How to write 7.00 in the evening.'],
  ],
  'tb1b-c15-count/my-chk': [
    [['Start with the coin worth the most: 50¢.', '50¢, 70¢, 80¢ || count on 20¢, then 10¢', 'There is *80¢*.'], ['50¢ + 20¢ + 10¢ = 80¢.', '30¢ forgets the 50¢ coin.', '70¢ forgets the 10¢ coin.'], 'How much money there is.'],
    [['Start with the note worth the most: $10.', '$10, $15, $17 || count on $5, then $2', 'There is *$17*.'], ['$10 + $5 + $2 = $17.', '$8 forgets the $10 note.', '$15 forgets the $2 note.'], 'How much money there is.'],
    [['The sign ¢ stands for cents.', '100¢ = $1 || 1 dollar is 100 cents', 'So *100* cents make $1.'], ['10¢ is only one 10-cent coin.', '100 cents make 1 dollar.', '50¢ is half of $1.'], 'How many cents make $1.'],
  ],
  'tb1b-c15-exchange/xc-chk': [
    [['Count in tens up to 50, one coin at a time.', '10¢, 20¢, 30¢, 40¢, 50¢ || one 10¢ coin each time', 'That is 5 coins, so *5* coins of 10¢ make 50¢.'], ['5 tens make 50, so 5 coins of 10¢ make 50¢.', '10 coins of 10¢ make 100¢, which is $1.', '2 coins of 10¢ make only 20¢.'], 'How many 10¢ coins make 50¢.'],
    [['Count in twos up to 10, one note at a time.', '$2, $4, $6, $8, $10 || one $2 note each time', 'That is 5 notes, so *5* notes of $2 make $10.'], ['2 notes of $2 make only $4.', '5 twos make 10, so 5 notes of $2 make $10.', '8 notes of $2 make $16.'], 'How many $2 notes make $10.'],
  ],
  'tb1b-c15-compare/mc-chk': [
    [['Write both amounts in cents. $1 is 100¢.', '$2 = 200¢ || 2 × 100¢', '200¢ is more than 90¢, so *$2* is more.'], ['$2 is 200¢, which is more than 90¢.', '90¢ is less than $1, so it is less than $2.'], 'Which amount is more.'],
    [['*Cheaper* means it costs less.', 'Compare $6 and $9. 6 is less than 9.', 'So *the book* is cheaper.'], ['$6 is less than $9, so the book is cheaper.', 'The game costs more, so it is not cheaper.'], 'Which item is cheaper.'],
  ],
  'tb1b-c15-addsub/ms-chk': [
    [['Add dollars the way we add numbers.', '15 + 4 = 19 || add the ones: 5 + 4 = 9', '$15 + $4 = *$19*'], ['15 + 4 = 19, so the total is $19.', '$11 comes from subtracting. The sign + means add.', '$55 writes the numbers side by side. We must add.'], 'The answer to $15 + $4.'],
    [['He spends some money, so we subtract.', '90¢ − 40¢ = 50¢ || money he had − money he spent', 'Owen has *50¢* left.'], ['90¢ − 40¢ = 50¢.', '130¢ comes from adding. Spending means subtract.', '40¢ is what he spent, not what he has left.'], 'How much money Owen has left.'],
    [['*Change* is the money she gets back.', '$10 − $8 = $2 || amount paid − cost', 'Her change is *$2*.'], ['$18 comes from adding. Change means subtract.', '$10 − $8 = $2.', '$3 is $1 too much. $8 + $3 = $11, not $10.'], 'How much change Nora gets.'],
  ],
}
