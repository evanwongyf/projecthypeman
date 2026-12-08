import type { Scaffolds } from './teach-scaffold'

/** Find out more for Textbook 1A, chapters 1 to 5. */
export const SC_1A: Scaffolds = {
  'tb1a-c1-count/n-tf': [
    [['Count the apples, one number for each apple.', '1, 2, 3, 4 || touch each apple once as you say a number', 'The last number we say is 4, so there are *4* apples.']],
    [['Look at the empty plate. There is nothing on it.', 'When there is nothing at all, we write *0*.', 'So 0 means there is nothing.']],
    [['The top row of the ten frame is full. A full row is 5.', '5, 6, 7 || start at 5 and count on the 2 in the bottom row', 'The ten frame shows *7*, not 6.'], 'This ten frame shows *7*.'],
    [['Count the apples: 1, 2, 3, 4, 5. There are 5.', 'Move them around and count again: 1, 2, 3, 4, 5.', 'There are still *5*. Moving things does not change how many there are.'], 'Moving the apples does *not* change how many there are.'],
  ],
  'tb1a-c1-count/n-match': ['how: Say each numeral out loud. Then find the word that sounds the same.', '3 is read as *three*.', '8 is read as *eight*.', '6 is read as *six*.', '10 is read as *ten*. It has 2 digits: a 1 and a 0.'],
  'tb1a-c1-count/n-chk': [
    [['Touch each fish once. Say one number for each fish.', '1, 2, 3, 4, 5, 6 || one number for each fish', 'The last number we say is 6, so there are *6* fish.'], ['5 is 1 fish short. One fish was missed. Touch each fish as you count.', 'The last number said is 6, so there are 6 fish.', '7 is 1 too many. A fish was counted twice.', '8 is 2 too many. Count each fish only once.'], 'How many fish there are.'],
    [['The top row is full. A full row of a ten frame is 5.', '5, 6, 7 || start at 5 and count on the 2 in the bottom row', 'There are *7* counters.'], ['5 and 2 more make 7.', '5 is only the full top row. Count on the bottom row too.', '8 is 1 too many. There are only 2 counters in the bottom row.', '2 is only the bottom row. Count the full top row as well.'], 'How many counters are in the ten frame.'],
    [['Say the number words in order: five, six, seven, eight.', 'Eight comes just after seven.', 'The numeral for eight is *8*.'], ['6 is read as six, not eight.', '3 is read as three, not eight.', '8 is read as eight.', '9 is read as nine. It is 1 more than eight.'], 'The numeral for the word *eight*.'],
    [['An empty plate has nothing on it.', 'Nothing at all is zero.', 'We write zero as *0*.'], ['1 means one cupcake. The plate is empty.', 'An empty plate has 0 cupcakes.', '10 is a full ten frame. The plate is empty.'], 'How many cupcakes are on an empty plate.'],
  ],
  'tb1a-c1-compare/cm-tf': [
    [['Count on from 6: 6, 7, 8, 9.', '9 comes after 6 when we count.', 'A number that comes later is greater. So *9 is greater than 6*.']],
    [['1 more than a number is the number that comes next.', '7, 8 || count on 1 from 7', '1 more than 7 is *8*. 6 is 1 less than 7.'], '1 more than 7 is *8*.'],
    [['Match each pear with one banana.', '2 bananas have no pear to match. They are left over.', 'So there are *fewer* pears than bananas.']],
    [['1 less than a number is the number that comes just before it.', '4, 3 || count back 1 from 4', '1 less than 4 is *3*.']],
  ],
  'tb1a-c1-compare/cm-chk': [
    [['Count on from 6: 6, 7, 8, 9.', '9 comes after 6 when we count.', 'A number that comes later is greater. *9* is greater.'], ['9 comes after 6, so 9 is greater than 6.', '6 comes before 9, so 6 is smaller than 9.'], 'The greater number.'],
    [['1 more than a number is the number that comes next.', '7, 8 || count on 1 from 7', '1 more than 7 is *8*.'], ['6 is 1 less than 7. We want 1 more.', '8 comes just after 7.', '9 is 2 more than 7. Count on only 1.'], 'The number that is 1 more than 7.'],
    [['1 less than a number is the number that comes just before it.', '4, 3 || count back 1 from 4', '1 less than 4 is *3*.'], ['5 is 1 more than 4. We want 1 less.', '2 is 2 less than 4. Count back only 1.', '3 comes just before 4.'], 'The number that is 1 less than 4.'],
    [['Match each owl with one kite.', 'Some kites have no owl to match. They are left over.', 'The group with some left over has more. There are more *kites*.'], ['Every owl has a kite to match, but some kites are left over. There are fewer owls.', 'Some kites are left over, so there are more kites.', 'They are not the same. Some kites have no owl to match.'], 'Which group has more.'],
  ],
  'tb1a-c2-bonds/b-match': ['how: Each pair makes *10*. Put one number in a ten frame, then count the empty boxes.', '2 and *8* make 10.', '7 and *3* make 10.', '4 and *6* make 10.', '9 and *1* make 10.'],
  'tb1a-c2-bonds/b-chk': [
    [['8 is the whole. 5 is one part. We need the other part.', '6, 7, 8 || count on from 5 to 8', 'That is 3 jumps. 5 and *3* make 8.'], ['5 and 2 make 7, not 8.', '5 and 3 make 8.', '13 is greater than the whole. A part is never greater than the whole.'], 'The missing part.'],
    [['10 is the whole. 4 is one part.', 'Put 4 counters in a ten frame. Count the empty boxes: 6.', '4 and *6* make 10.'], ['4 and 6 make 10.', '4 and 5 make 9, not 10.', '4 and 4 make 8, not 10.'], 'The other part of 10.'],
    [['The parts are 2 and 5. Put the parts together to find the whole.', '5, 6, 7 || start at 5 and count on 2', '2 and 5 make *7*. The whole is 7.'], ['3 is less than 5, one of the parts. The whole is greater than each part.', '2 and 5 make 7.', '2 and 5 make 7, not 10.'], 'The whole.'],
    [['A number bond of 6 has two parts that make 6.', '2 and 4 make 6. 3 and 3 make 6.', '5 and 2 make 7, not 6. So *5 and 2* is not a bond of 6.'], ['2 and 4 make 6, so it is a bond of 6.', '3 and 3 make 6, so it is a bond of 6.', '5 and 2 make 7, not 6.'], 'The pair that does *not* make 6.'],
  ],
  'tb1a-c2-stories/a-tf': [
    [['Start at the greater number, 4.', '5, 6, 7 || count on 3 from 4', '3 + 4 = *7*.']],
    [['Adding 0 means adding nothing.', '6 + 0 = *6* || we start with 6 and add nothing', 'Adding 0 does not change the number.'], '6 + 0 = *6*'],
    [['2 + 7 = 9 || start at 7 and count on 2: 8, 9', '7 + 2 = 9 || start at 7 and count on 2: 8, 9', 'Both make *9*. We can add the parts in any order.']],
    [['Start at 5.', '6, 7 || count on 2 from 5', '5 + 2 = *7*, not 8.'], '5 + 2 = *7*'],
  ],
  'tb1a-c2-stories/a-chk': [
    [['Start at the greater number, 4.', '5, 6, 7 || count on 3 from 4', '3 + 4 = *7*'], ['6 is 1 short. Make all 3 jumps: 5, 6, 7.', '4 and 3 more make 7.', '8 is 1 too many. Do not count the 4 again when you start.'], 'The answer to 3 + 4.'],
    [['Start at the greater number, 6.', '7, 8 || count on 2 from 6', '6 + 2 = *8*'], ['6 and 2 more make 8.', '4 is 6 take away 2. The sign is +, so we add.', '9 is 1 too many. Count on only 2.'], 'The answer to 6 + 2.'],
    [['*Altogether* means put the two groups together, so we add.', '2 + 7 = 9 || start at 7 and count on 2: 8, 9', 'Hana has *9* beads altogether.'], ['5 is 7 take away 2. Altogether means add.', '2 red beads and 7 blue beads make 9 beads.', '10 is 1 too many. Count on only 2 from 7.'], 'How many beads Hana has altogether.'],
    [['0 means nothing. Adding 0 adds nothing.', '0 + 8 = *8* || 8 and nothing more is still 8'], ['0 + 8 is not 0. The 8 is still there.', '9 is 8 + 1. Here we add 0, not 1.', 'Adding 0 changes nothing, so 0 + 8 = 8.'], 'The answer to 0 + 8.'],
  ],
  'tb1a-c3-bonds/sb-tf': [
    [['The whole is 9. The parts are 2 and 7.', 'Take away the part 2. The other part is left.', '9 − 2 = *7*.']],
    [['7 is the whole. 3 is one part.', '3 and 4 make 7.', 'So 7 − 3 = *4*, not 5.'], '7 − 3 = *4*'],
    [['10 is the whole. 8 is one part.', '8 and 2 make 10.', 'So 10 − 8 = *2*.']],
  ],
  'tb1a-c3-bonds/sb-chk': [
    [['7 is the whole. 3 is the part we take away.', '3 and 4 make 7.', '7 − 3 = *4*'], ['3 and 4 make 7, so 7 − 3 = 4.', '3 is the part taken away, not the part left.', '10 is 7 + 3. The sign is −, so we take away.'], 'What is left when 3 is taken from 7.'],
    [['10 is the whole. 8 is one part.', '9, 10 || count on from 8 to 10: 2 jumps', '10 − 8 = *2* || 8 and 2 make 10'], ['8 and 3 make 11, not 10.', '8 and 2 make 10, so 10 − 8 = 2.', '18 is 10 + 8. The sign is −, so we take away.'], 'What is left when 8 is taken from 10.'],
    [['9 is the whole. 5 is one part.', '6, 7, 8, 9 || count on from 5 to 9: 4 jumps', '9 − 5 = *4* || 5 and 4 make 9'], ['5 is the part taken away, not the part left.', '14 is 9 + 5. The sign is −, so we take away.', '5 and 4 make 9, so 9 − 5 = 4.'], 'What is left when 5 is taken from 9.'],
  ],
  'tb1a-c3-stories/s-tf': [
    [['Start at 9.', '8, 7, 6 || count back 3 from 9', '9 − 3 = *6*.']],
    [['Start with 6. Take away all 6.', '6 − 6 = *0* || nothing is left', 'Taking away all of a number leaves 0, not the number itself.'], '6 − 6 = *0*'],
    [['Start with 6. Take away nothing.', '6 − 0 = *6* || all 6 are still there']],
    [['9 and 10 are close, so count on from 9 to 10.', '10 − 9 = *1* || from 9 to 10 is 1 jump'], '10 − 9 = *1*'],
  ],
  'tb1a-c3-stories/s-chk': [
    [['Start at 9.', '8, 7, 6 || count back 3 from 9', '9 − 3 = *6*'], ['Counting back 3 from 9 lands on 6.', '5 is 1 too far back. Count back only 3: 8, 7, 6.', '12 is 9 + 3. The sign is −, so we take away.'], 'What is left when 3 is taken from 9.'],
    [['9 and 10 are close, so count on from 9 to 10.', '10 − 9 = *1* || from 9 to 10 is 1 jump'], ['9 is the number taken away, not the number left.', 'From 9 to 10 is just 1 jump.', '19 is 10 + 9. The sign is −, so we take away.'], 'The answer to 10 − 9.'],
    [['*How many more* means compare the two groups, so we subtract.', 'Match each of Zhiwei’s 2 pears with one of Arjun’s pears. 4 of Arjun’s pears are left over.', '6 − 2 = 4 || the pears Arjun has − the pears Zhiwei has', 'Arjun has *4* more pears.'], ['8 is 6 + 2. How many more means compare, so we subtract.', '3 is 1 short. Count the pears with no match again.', '6 − 2 = 4, so Arjun has 4 more pears.'], 'How many more pears Arjun has than Zhiwei.'],
    [['Start with 5. Take away all 5.', '5 − 5 = *0* || nothing is left'], ['Taking all 5 away leaves nothing, so 5 − 5 = 0.', '5 would be left only if we took away nothing.', '10 is 5 + 5. The sign is −, so we take away.'], 'What is left when all 5 are taken away.'],
  ],
  'tb1a-c3-family/f-tf': [
    [['The family is 4, 6 and 10. The whole is 10.', '4 + 6 = 10 || the two parts make the whole', '10 − 6 = *4* || take one part from the whole, the other part is left', 'Both facts use 4, 6 and 10.']],
    [['The family of 3, 4 and 7 uses only these three numbers.', '4 − 3 = 1 || this uses 1, which is not in the family', '7 − 3 = 4 and 7 − 4 = 3 || the two subtraction facts of the family'], '*7 − 3 = 4* is in the family of 3, 4 and 7.'],
    [['Both facts use the numbers 2, 5 and 7.', 'The parts 5 and 2 swap places. The whole is still 7.', 'So they are in the *same family*.']],
  ],
  'tb1a-c3-family/f-chk': [
    [['4, 6 and 10 are one family. 10 is the whole.', '4 + 6 = 10 || the two parts make the whole', '10 − 6 = *4* || take the part 6 from the whole, the part 4 is left'], ['4 and 6 make 10, so 10 − 6 = 4.', '6 is the part taken away, not the part left.', '16 is 10 + 6. The sign is −, so we take away.'], 'The answer to 10 − 6.'],
    [['The family uses only 1, 9 and 10. The whole is 10.', '9 − 1 = 8 || uses 8, which is not in the family', '1 + 10 = 11 || uses 11, which is not in the family', '*10 − 9 = 1* || uses only 1, 9 and 10'], ['9 − 1 = 8 uses the number 8, which is not in the family.', '10 − 9 = 1 uses only 1, 9 and 10.', '1 + 10 = 11 uses the number 11, which is not in the family.'], 'The fact that uses only 1, 9 and 10.'],
    [['The whole is made of the two parts.', '3 + 4 = 7 || the parts are 3 and 4', 'The whole is *7*. It is the greatest number in the family.'], ['3 is a part. 3 and 4 make the whole.', '4 is a part. 3 and 4 make the whole.', '3 and 4 make 7, so 7 is the whole.'], 'Which number is the whole.'],
  ],
  'tb1a-c4-common/sh-match': ['how: Count the straight sides and the corners of each shape.', '3 sides and 3 corners: a *triangle*.', 'A curved edge, no straight sides and no corners: a *circle*.', '4 sides and 4 corners, 2 long sides and 2 short sides: a *rectangle*.', '4 sides and 4 corners, all 4 sides the same length: a *square*.'],
  'tb1a-c4-common/sh-chk': [
    [['Put a finger on one straight side.', '1, 2, 3 || move round the shape, counting each side once', 'The shape has *3* sides. It is a triangle.'], ['2 is too few. Keep going round the shape.', 'The shape has 3 sides, so it is a triangle.', '4 is too many. Count each side only once.'], 'How many straight sides the shape has.'],
    [['The shape has 4 sides and 4 corners.', 'The sides are not all the same length. 2 are long and 2 are short.', 'A shape with 2 long sides and 2 short sides is a *rectangle*.'], ['A square has 4 sides of the same length. These sides are not the same.', 'It has 2 long sides and 2 short sides, so it is a rectangle.', 'A triangle has 3 sides. This shape has 4.'], 'The name of the shape.'],
    [['A corner is where two straight sides meet.', 'A circle has a curved edge. It has no straight sides.', 'So a *circle* has no corners.'], ['A circle is curved all the way round, so it has no corners.', 'A square has 4 corners.', 'A triangle has 3 corners.'], 'The shape with no corners.'],
  ],
  'tb1a-c4-know/k-tf': [
    [['A rectangle has 4 sides.', 'Each side meets the next side at a corner.', 'So a rectangle has *4* corners.']],
    [['A side is a straight edge.', 'The edge of a circle is curved all the way round.', 'So a circle has *0* sides.'], 'A circle has *0* sides.'],
    [['A square has 4 sides.', 'Measure the sides: all 4 are the same length.', 'This is what makes it a *square*.']],
  ],
  'tb1a-c4-know/k-chk': [
    [['Count the sides of each shape.', 'A square has 4 sides. A circle has 0 sides. A triangle has 3 sides.', 'The shape with 3 sides and 3 corners is a *triangle*.'], ['A square has 4 sides and 4 corners.', '“Tri” means three. A triangle has 3 sides and 3 corners.', 'A circle has no sides and no corners.'], 'Which shape has 3 sides and 3 corners.'],
    [['A corner is where two sides meet.', 'A rectangle has 4 sides. They meet in 4 places.', 'So a rectangle has *4* corners.'], ['A shape with 3 corners is a triangle.', 'A rectangle has a corner where each side meets the next, so it has 4 corners.', 'A shape with 0 corners is a circle.'], 'How many corners a rectangle has.'],
    [['Find each place where two sides meet.', '1, 2, 3, 4 || point to each corner once as you count', 'The shape has *4* corners.'], ['5 is too many. Count each corner only once.', 'The shape has 4 corners.', '3 is too few. Look all the way round the shape.'], 'How many corners the shape has.'],
  ],
  'tb1a-c4-group/g-tf': [
    [['Look for what is the same about every shape.', 'The colours and sizes are different, but they are all triangles.', 'So they are sorted by *shape*.']],
    [['Look at the colours. They are different.', 'Look at the shapes. They are all circles.', 'So they are sorted by *shape*, not by colour.'], 'These are sorted by *shape*.'],
  ],
  'tb1a-c4-group/g-chk': [
    [['Look for what is the same about every shape.', 'The shapes are different, but they are all the same colour.', 'So they were sorted by *colour*.'], ['They cannot be sorted by shape. The shapes are different.', 'They are all the same colour, so they were sorted by colour.', 'They cannot be sorted by size. The sizes are different.'], 'What all the shapes have in common.'],
    [['Look for what is the same about every shape.', 'The shapes and colours are different, but they are all the same size.', 'So they were sorted by *size*.'], ['They cannot be sorted by colour. The colours are different.', 'They are all the same size, so they were sorted by size.', 'They cannot be sorted by shape. The shapes are different.'], 'What all the shapes have in common.'],
  ],
  'tb1a-c4-halfq/hq-tf': [
    [['Cut a circle into 4 equal parts.', 'Each part is a quarter circle.', 'Put all 4 parts back together and we get a *whole circle*.']],
    [['A half circle has one straight edge, where the circle was cut.', 'The rest of its edge is curved.', 'So a half circle has *1* straight side and 1 curved side.'], 'A half circle has *1* straight side.'],
    [['A quarter circle comes from cutting a circle twice.', 'Each cut makes a straight side, so it has 2 straight sides.', 'Its outside edge is curved.']],
  ],
  'tb1a-c4-halfq/hq-chk': [
    [['A half is 1 of 2 equal parts.', 'Cut a circle once, through the middle. We get 2 half circles.', 'So *2* half circles make a circle.'], ['A circle cut into halves has 2 equal parts, so 2 halves make a circle.', '4 equal parts are quarters, not halves.', '1 half circle is only part of the circle.'], 'How many half circles make a whole circle.'],
    [['The shape has 2 straight sides and 1 curved side.', 'It is 1 of 4 equal parts of a circle.', '1 of 4 equal parts of a circle is a *quarter circle*.'], ['A half circle has only 1 straight side. This shape has 2.', 'It is 1 of 4 equal parts of a circle, so it is a quarter circle.', 'A triangle has 3 straight sides and no curved side.'], 'The name of the shape.'],
  ],
  'tb1a-c4-form/fm-chk': [
    [['Put two squares side by side.', 'The new shape has 4 sides: 2 long sides and 2 short sides.', 'So it is a *rectangle*.'], ['A triangle has 3 sides. The new shape has 4.', 'Two squares side by side make a rectangle with 2 long sides and 2 short sides.', 'A circle has a curved edge. Squares have only straight sides.'], 'The new shape.'],
    [['Each half circle has 1 straight side and 1 curved side.', 'Put the 2 straight sides together, with the curves on the outside.', 'The new shape is curved all the way round. It is a *circle*.'], ['2 half circles make 1 whole circle.', 'A square has 4 straight sides and 4 corners. There is no curve.', 'A quarter circle is smaller than a half circle, so 2 halves cannot make one.'], 'The new shape.'],
    [['The roof has 3 sides. It is a triangle.', 'The walls have 4 sides, all the same length. They are a square.', 'The house is made of a *triangle and a square*.'], ['There is no circle in the house. The walls are a square.', 'The roof is a triangle and the walls are a square.', 'Only the roof is a triangle. The walls have 4 sides.'], 'Which shapes make the house.'],
  ],
  'tb1a-c4-copy/cp-chk': [
    [['Find the two corners at the ends of the bottom side.', '1, 2, 3 || count the jumps from dot to dot, not the dots', 'The bottom side is *3* dots across.'], ['2 is too few. Count every jump from one corner to the other.', 'There are 3 jumps from one corner to the other.', '4 counts the dots, not the jumps between them.'], 'How long the bottom side is.'],
  ],
  'tb1a-c5-naming/o-match': ['how: Say the numbers in order. Then say the position words in order.', '1st is read as *first*.', '2nd is read as *second*.', '3rd is read as *third*.', '8th is read as *eighth*.'],
  'tb1a-c5-naming/o-chk': [
    [['Start counting from the left.', '1st, 2nd, 3rd || point to each one in turn', 'The one in 3rd place from the left is *Jessie*.'], ['Pip is 1st from the left, not 3rd.', 'Jessie is in 3rd place from the left.', 'Ravi is not in 3rd place. Count from the left again.'], 'Who is 3rd from the left.'],
    [['The red car is 2nd from the left.', '1st, 2nd, 3rd, 4th || count from the other end, the right', 'The red car is *4th* from the right.'], ['2nd is its place from the left. Now count from the right.', '3rd is 1 short. Count every car from the right, starting at 1st.', 'With 5 cars, 2nd from the left is 4th from the right.'], 'The place of the red car from the right.'],
    [['Eight tells us how many.', 'Eighth tells us the place in a line, like 1st, 2nd and 3rd.', 'The word for 8th is *eighth*.'], ['Eight tells how many. It does not tell a place.', 'Eighth is the word for the 8th place.', 'Eighteen is the number 18.'], 'The word for 8th.'],
  ],
}
