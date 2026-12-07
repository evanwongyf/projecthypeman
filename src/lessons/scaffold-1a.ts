import type { Scaffolds } from './teach-scaffold'

/** Find out more for Textbook 1A, chapters 1 to 5. */
export const SC_1A: Scaffolds = {
  'tb1a-c1-count/n-tf': [
    [['Count some apples: 1, 2, 3, 4.', 'We stop at *4*. The last number we say is 4.', 'So there are 4 apples. The last number tells how many.']],
    [['Look at an empty plate.', 'There is nothing on it.', 'Nothing at all is *0*.']],
    [['A full row of a ten frame is *5*.', 'Count on the second row: 6, 7.', 'The frame shows *7*, not 6.'], 'This ten frame shows *7*.'],
    [['Count the apples: there are 5.', 'Move them around. Count again: still *5*.', 'Moving things does not change how many.'], 'Moving the apples does *not* change how many there are.'],
  ],
  'tb1a-c1-count/n-match': ['how: Say each numeral out loud, then find the word that sounds the same.', '3 is said *three*.', '8 is said *eight*.', '6 is said *six*.', '10 is said *ten*: a 1 and a 0.'],
  'tb1a-c1-count/n-chk': [
    [['Touch each fish once.', 'Say one number for each fish: 1, 2, 3, 4, 5, 6.', 'The last number is *6*.'], ['We stopped too soon. One fish was missed.', 'Yes! The last number we said was 6.', 'Too many. A fish was counted twice.', 'Too many. Count each fish only once.'], 'How many fish there are.'],
    [['The top row is full: that is *5*.', 'Count on the bottom row: 6, 7.', 'There are *7* counters.'], ['Yes! 5 and 2 more make 7.', '5 is only the full row. Count the rest too.', '8 is 1 too many. Count the bottom row again.', '2 is only the bottom row. Add the full row.'], 'How many counters are in the frame.'],
    [['Say the number words in order: six, seven, *eight*.', 'Eight comes after seven.', 'The numeral for eight is *8*.'], ['6 is six.', '3 is three.', 'Yes! 8 is eight.', '9 is nine, one more than eight.'], 'The numeral for the word *eight*.'],
    [['An empty plate has nothing on it.', 'Nothing at all is *zero*.', 'We write zero as *0*.'], ['1 would mean one cupcake. The plate is empty.', 'Yes! Nothing at all is 0.', '10 is a full ten frame. The plate is empty.'], 'How many cupcakes are on an empty plate.'],
  ],
  'tb1a-c1-compare/cm-tf': [
    [['Count: …5, 6, 7, 8, 9.', '9 comes *after* 6.', 'Numbers that come later are greater. So 9 > 6.']],
    [['1 more is the *next* number.', 'After 7 comes *8*.', '6 comes before 7, so 6 is 1 *less*.'], '1 more than 7 is *8*.'],
    [['Match each pear with a banana.', 'Some bananas have no pear: 2 are left over.', 'So there are *fewer* pears than bananas.']],
    [['1 less is the number *just before*.', 'Count: 1, 2, *3*, 4.', '3 comes just before 4.']],
  ],
  'tb1a-c1-compare/cm-chk': [
    [['Count: 6, 7, 8, 9.', '9 comes *after* 6.', 'The number that comes later is *greater*.'], ['Yes! 9 comes after 6, so 9 is greater.', '6 comes before 9, so 6 is *smaller*.'], 'The greater number.'],
    [['1 more means the *next* number.', 'Count: 7, *8*.', '1 more than 7 is 8.'], ['6 is 1 *less* than 7.', 'Yes! 8 comes just after 7.', '9 is 2 more than 7.'], 'The number 1 more than 7.'],
    [['1 less means the number *just before*.', 'Count back: 4, *3*.', '1 less than 4 is 3.'], ['5 is 1 *more* than 4.', '2 is 2 less than 4.', 'Yes! 3 comes just before 4.'], 'The number 1 less than 4.'],
    [['Match each owl to a kite, one to one.', 'Some kites have no owl. They are left over.', 'The group with things left over has *more*.'], ['The owls all got a partner. Kites were left over.', 'Yes! Kites were left over, so there are more kites.', 'Not the same: some kites have no partner.'], 'Which group has more.'],
  ],
  'tb1a-c2-bonds/b-match': ['how: Each pair makes *10*. Fill a ten frame with one number. Count the empty squares.', '2 full, *8* empty. 2 and 8 make 10.', '7 full, *3* empty. 7 and 3 make 10.', '4 full, *6* empty. 4 and 6 make 10.', '9 full, *1* empty. 9 and 1 make 10.'],
  'tb1a-c2-bonds/b-chk': [
    [['8 is the whole. 5 is one part.', 'Count on from 5 to 8: 6, 7, 8.', 'That is *3* jumps. The missing part is 3.'], ['5 and 2 make 7, not 8.', 'Yes! 5 and 3 make 8.', '13 is bigger than the whole. A part is never bigger than the whole.'], 'The missing part.'],
    [['10 is the whole. Put 4 in a ten frame.', 'Count the empty squares: *6*.', '4 and 6 make 10.'], ['Yes! 4 and 6 make 10.', '4 and 5 make 9, not 10.', '4 and 4 make 8, not 10.'], 'The other part of 10.'],
    [['The parts are 2 and 5.', 'Put them together: 5, then 6, 7.', 'The whole is *7*.'], ['3 is a part-sized number. The whole is bigger than both parts.', 'Yes! 2 and 5 make 7.', '10 is too many. 2 and 5 do not make 10.'], 'The whole.'],
    [['A bond of 6 has two parts that make *6*.', 'Check each: 2 + 4 = 6. 3 + 3 = 6. 5 + 2 = 7.', 'So *5 and 2* is not a bond of 6.'], ['2 and 4 make 6. It *is* a bond of 6.', '3 and 3 make 6. It *is* a bond of 6.', 'Yes! 5 and 2 make 7, not 6.'], 'The pair that does *not* make 6.'],
  ],
  'tb1a-c2-stories/a-tf': [
    [['Start at the bigger number, *4*.', 'Count on 3: 5, 6, 7.', 'So 3 + 4 = 7. It is true.']],
    [['Adding 0 means adding nothing.', 'Start with 6. Add nothing. Still *6*.', 'So 6 + 0 = 6, not 0.'], '6 + 0 = *6*'],
    [['2 + 7: start at 7, count on 2: 8, 9.', '7 + 2: start at 7, count on 2: 8, 9.', 'Both make 9. The parts can swap.']],
    [['Start at *5*.', 'Count on 2: 6, 7.', 'So 5 + 2 = 7, not 8.'], '5 + 2 = *7*'],
  ],
  'tb1a-c2-stories/a-chk': [
    [['Start at the bigger number, *4*.', 'Count on 3: 5, 6, 7.', '3 + 4 = 7.'], ['6 is 1 short. Count all 3 jumps.', 'Yes! 4, then 5, 6, 7.', '8 is 1 too many. Do not count 4 again.'], 'The total of 3 and 4.'],
    [['Start at *6*.', 'Count on 2: 7, 8.', '6 + 2 = 8.'], ['Yes! 6, then 7, 8.', '4 is 6 take away 2. We are adding.', '9 is 1 too many. Count only 2 jumps.'], 'The total of 6 and 2.'],
    [['*Altogether* means put them together: add.', 'Start at the bigger number, 7. Count on 2: 8, 9.', '2 + 7 = 9 beads.'], ['5 is 7 take away 2. Altogether means add.', 'Yes! 7 and 2 more make 9.', '10 is 1 too many. Count on just 2.'], 'How many beads Hana has altogether.'],
    [['0 means nothing.', 'Adding nothing to 8 leaves *8*.', '0 + 8 = 8.'], ['0 + 8 is not 0. There are still 8.', '9 would mean adding 1. We added 0.', 'Yes! Adding 0 changes nothing.'], 'The total of 0 and 8.'],
  ],
  'tb1a-c3-bonds/sb-tf': [
    [['The whole is 9. The parts are 2 and 7.', 'Take away the part 2.', 'The other part, *7*, is left. So 9 − 2 = 7.']],
    [['7 is the whole. 3 is a part.', '3 and *4* make 7.', 'So 7 − 3 = 4, not 5.'], '7 − 3 = *4*'],
    [['10 is the whole. 8 is a part.', '8 and *2* make 10.', 'So 10 − 8 = 2.']],
  ],
  'tb1a-c3-bonds/sb-chk': [
    [['7 is the whole. 3 is the part we take away.', '3 and what make 7? 3 and *4*.', 'So 7 − 3 = 4.'], ['Yes! 3 and 4 make 7.', '3 is the part we take away, not what is left.', '10 is 7 + 3. We are taking away.'], 'What is left when 3 is taken from 7.'],
    [['10 is the whole. 8 is a part.', '8 and what make 10? Count on: 9, 10. That is *2*.', 'So 10 − 8 = 2.'], ['8 and 3 make 11, not 10.', 'Yes! 8 and 2 make 10.', '18 is 10 + 8. We are taking away.'], 'What is left when 8 is taken from 10.'],
    [['9 is the whole. 5 is a part.', '5 and what make 9? Count on: 6, 7, 8, 9. That is *4*.', 'So 9 − 5 = 4.'], ['5 is the part taken away, not what is left.', '14 is 9 + 5. We are taking away.', 'Yes! 5 and 4 make 9.'], 'What is left when 5 is taken from 9.'],
  ],
  'tb1a-c3-stories/s-tf': [
    [['Start at 9.', 'Count back 3: 8, 7, 6.', 'So 9 − 3 = 6. It is true.']],
    [['Start with 6. Take away all 6.', 'Nothing is left.', 'So 6 − 6 = 0, not 6.'], '6 − 6 = *0*'],
    [['Start with 6.', 'Take away nothing.', 'All 6 are still there. 6 − 0 = 6.']],
    [['9 and 10 are close. Count on from 9 to 10.', 'That is just *1* jump.', 'So 10 − 9 = 1. 19 would be adding.'], '10 − 9 = *1*'],
  ],
  'tb1a-c3-stories/s-chk': [
    [['Start at 9.', 'Count back 3: 8, 7, 6.', '9 − 3 = 6.'], ['Yes! Back 3 from 9 lands on 6.', '5 is 1 too far back. Count only 3 jumps.', '12 is 9 + 3. We are taking away.'], 'What is left when 3 is taken from 9.'],
    [['The numbers are close. Count on from 9 to 10.', 'That is *1* jump.', '10 − 9 = 1.'], ['9 is the part taken away.', 'Yes! Just 1 jump from 9 to 10.', '19 is 10 + 9. We are taking away.'], 'The difference between 10 and 9.'],
    [['*How many more* means compare.', 'Match each of Zhiwei’s pears with one of Arjun’s.', '4 of Arjun’s pears have no partner. 6 − 2 = 4.'], ['8 is 6 + 2. We compare, not add.', '3 is 1 short. Count the leftover pears again.', 'Yes! 4 pears are left over.'], 'How many more pears Arjun has.'],
    [['Start with 5. Take away all 5.', 'Nothing is left.', '5 − 5 = 0.'], ['Yes! Taking them all leaves nothing.', '5 would mean taking nothing away.', '10 is 5 + 5. We are taking away.'], 'What is left when all 5 are taken.'],
  ],
  'tb1a-c3-family/f-tf': [
    [['The family is 4, 6 and 10. The whole is 10.', '4 + 6 = 10.', 'Take a part from the whole: 10 − 6 = *4*. Same family.']],
    [['The family of 3, 4 and 7 uses only those numbers.', '4 − 3 = 1 brings in *1*, which is not in the family.', 'The subtracting facts are 7 − 3 = 4 and 7 − 4 = 3.'], '*7 − 3 = 4* is in the family of 3, 4 and 7.'],
    [['Both facts use 2, 5 and 7.', 'The parts 5 and 2 just swap places.', 'Both make 7, so they are in the same family.']],
  ],
  'tb1a-c3-family/f-chk': [
    [['4, 6 and 10 are one family. 10 is the whole.', 'Take the part 6 from the whole 10.', 'The other part is left: *4*.'], ['Yes! 4 and 6 make 10.', '6 is the part we took away.', '16 is 10 + 6. We are taking away.'], 'What is left when 6 is taken from 10.'],
    [['The family uses only 1, 9 and 10. The whole is 10.', 'Check each fact for those three numbers.', '10 − 9 = 1 uses just 1, 9 and 10.'], ['9 − 1 = 8 uses 8. 8 is not in the family.', 'Yes! It uses only 1, 9 and 10.', '1 + 10 = 11 uses 11. 11 is not in the family.'], 'A fact that uses only 1, 9 and 10.'],
    [['The whole is made of the two parts.', '3 and 4 make 7.', 'The biggest number, *7*, is the whole.'], ['3 is a part.', '4 is a part.', 'Yes! 3 and 4 make 7.'], 'Which number is the whole.'],
  ],
  'tb1a-c4-common/sh-match': ['how: Count the straight sides and the corners of each shape.', '3 sides and 3 corners: a *triangle*.', 'Round, no sides, no corners: a *circle*.', '4 sides, opposite sides match, 2 long and 2 short: a *rectangle*.', '4 sides, all the same length: a *square*.'],
  'tb1a-c4-common/sh-chk': [
    [['Put a finger on one straight side.', 'Move round and count each side: 1, 2, 3.', 'The shape has *3* sides.'], ['2 is too few. Keep going round.', 'Yes! It has 3 sides. It is a triangle.', '4 is too many. Count each side once.'], 'How many straight sides it has.'],
    [['It has 4 sides and 4 corners.', 'Are all 4 sides the same length? No. Two are long, two are short.', '4 sides with opposite sides matching is a *rectangle*.'], ['A square has 4 sides all the same length. These are not.', 'Yes! 2 long sides and 2 short sides.', 'A triangle has 3 sides. This one has 4.'], 'The name of the shape.'],
    [['A corner is where two straight sides meet.', 'A circle is round. It has no straight sides.', 'So a circle has *no* corners.'], ['Yes! A circle is round all the way.', 'A square has 4 corners.', 'A triangle has 3 corners.'], 'The shape with no corners.'],
  ],
  'tb1a-c4-know/k-tf': [
    [['A rectangle has 4 sides.', 'Each pair of sides meets at a corner.', 'So it has *4* corners.']],
    [['A side is a *straight* edge.', 'A circle’s edge is curved all the way round.', 'So a circle has 0 sides.'], 'A circle has *0* sides.'],
    [['A square has 4 sides.', 'Measure them: all 4 are the same length.', 'That is what makes it a square.']],
  ],
  'tb1a-c4-know/k-chk': [
    [['Count the sides on each shape.', 'Square: 4. Circle: 0. Triangle: *3*.', 'The shape with 3 sides and 3 corners is a triangle.'], ['A square has 4 sides.', 'Yes! Tri- means three.', 'A circle has no sides or corners.'], 'Which shape has 3 sides and 3 corners.'],
    [['A corner is where two sides meet.', 'A rectangle has 4 sides. They meet in 4 places.', 'So a rectangle has *4* corners.'], ['3 corners is a triangle.', 'Yes! One corner at each end of every side.', '0 corners is a circle.'], 'How many corners a rectangle has.'],
    [['Find where two sides meet.', 'Point to each one and count: 1, 2, 3, 4.', 'The shape has *4* corners.'], ['5 is too many. Count each corner once.', 'Yes! 4 corners.', '3 is too few. Look all the way round.'], 'How many corners the shape has.'],
  ],
  'tb1a-c4-group/g-tf': [
    [['Look at what is the same about every shape.', 'They are all *triangles*.', 'So they are sorted by shape.']],
    [['Look at the colours. They are different.', 'Look at the shapes. They are all *circles*.', 'So they are sorted by shape, not by colour.'], 'These are sorted by *shape*.'],
  ],
  'tb1a-c4-group/g-chk': [
    [['What is the same about all of them?', 'The shapes are different, but the *colour* is the same.', 'So they were sorted by colour.'], ['The shapes are not all the same.', 'Yes! They are all one colour.', 'The sizes are not all the same.'], 'What the shapes have in common.'],
    [['What is the same about all of them?', 'Different shapes and colours, but all the same *size*.', 'So they were sorted by size.'], ['The colours are not all the same.', 'Yes! They are all the same size.', 'The shapes are not all the same.'], 'What the shapes have in common.'],
  ],
  'tb1a-c4-halfq/hq-tf': [
    [['Cut a circle into 4 equal parts.', 'Each part is a quarter circle.', 'Put all 4 back together: a *whole* circle.']],
    [['A half circle has a straight edge where it was cut.', 'The rest of its edge is curved.', 'So it has *1* straight side and 1 curved side.'], 'A half circle has *1* straight side.'],
    [['A quarter circle is cut twice.', 'Each cut leaves a straight side: that is *2*.', 'The outside edge is curved.']],
  ],
  'tb1a-c4-halfq/hq-chk': [
    [['A half is 1 of *2* equal parts.', 'Cut a circle once, through the middle: 2 halves.', 'So *2* half circles make a circle.'], ['Yes! 2 halves make a whole.', '4 parts are quarters, not halves.', '1 half is only part of the circle.'], 'How many half circles make a whole circle.'],
    [['Look at the shape: 2 straight sides and 1 curved side.', 'It is 1 of *4* equal parts of a circle.', '1 of 4 equal parts is a *quarter circle*.'], ['A half circle has only 1 straight side.', 'Yes! It is 1 of 4 parts of a circle.', 'A triangle has 3 straight sides and no curve.'], 'The name of the shape.'],
  ],
  'tb1a-c4-form/fm-chk': [
    [['Put two squares side by side.', 'The new shape is long, with 4 sides.', 'Opposite sides match: it is a *rectangle*.'], ['A triangle has 3 sides. This has 4.', 'Yes! 2 squares make a long rectangle.', 'A circle is round. Squares have straight sides.'], 'The new shape.'],
    [['Each half circle has a straight side and a curved side.', 'Put the straight sides together, curves outside.', 'The shape is round all the way: a *circle*.'], ['Yes! 2 halves make a whole circle.', 'A square has straight sides and corners.', 'A quarter circle is smaller than a half.'], 'The new shape.'],
    [['Look at the roof: 3 sides. It is a *triangle*.', 'Look at the walls: 4 equal sides. It is a *square*.', 'So the house is a triangle and a square.'], ['There is no circle in the house.', 'Yes! A triangle roof on square walls.', 'The walls are not a triangle.'], 'Which shapes make the house.'],
  ],
  'tb1a-c4-copy/cp-chk': [
    [['Find the two corners at the ends of the bottom side.', 'Count the jumps between dots, not the dots: 1, 2, 3.', 'The bottom side is *3* dots across.'], ['2 is too few. Count every jump.', 'Yes! 3 jumps across.', '4 counts the dots, not the jumps.'], 'How long the bottom side is.'],
  ],
  'tb1a-c5-naming/o-match': ['how: Say the numbers in order, then say the position words in order.', '1st is said *first*.', '2nd is said *second*.', '3rd is said *third*.', '8th is said *eighth*: eight and -th.'],
  'tb1a-c5-naming/o-chk': [
    [['Start counting from the *left*.', 'Say 1st, 2nd, 3rd as you point.', 'The one in 3rd place is *Jessie*.'], ['Pip is 1st from the left.', 'Yes! Jessie is 3rd from the left.', 'Ravi is not in 3rd place from the left.'], 'Who is 3rd from the left.'],
    [['The red car is 2nd from the left.', 'Now count from the other end, the *right*: 1st, 2nd, 3rd, 4th.', 'The red car is *4th* from the right.'], ['2nd is from the left. We count from the right now.', '3rd is 1 short. Count every car from the right.', 'Yes! 5 cars, 2nd from the left is 4th from the right.'], 'The red car’s place from the right.'],
    [['Eight tells how many.', '*Eighth* tells the place in a line.', 'Position words end in -th.'], ['Eight is how many, not a place.', 'Yes! Eighth is the 8th place.', 'Eighteen is the number 18.'], 'The word for the 8th place.'],
  ],
}
