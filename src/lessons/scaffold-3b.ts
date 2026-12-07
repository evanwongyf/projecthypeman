import type { Scaffolds } from './teach-scaffold'

/** Find out more for Textbook 3B, chapters 8 to 10. */
export const SC_3B: Scaffolds = {
  'tb3b-c8-concept/an-tf': [
    [['Draw two straight lines that meet at a point.', 'The space they turn between is an angle.', 'The point where they meet is the corner. True.']],
    [['A rectangle has 4 corners.', 'Each corner is where two sides meet: an angle.', 'So it has 4 angles. True.']],
    [['The size of an angle is how far the arms *turn* apart.', 'Make the arms longer: the turn stays the same.', 'So arm length does not change the size.'], 'The size of an angle is the *turn* between its arms, not the length of the arms.'],
  ],
  'tb3b-c8-concept/an-chk': [
    [['An angle sits at each corner.', 'Count the corners of a triangle: 1, 2, 3.', 'A triangle has *3* angles.'], ['2 misses a corner.', 'Yes! 3 corners, 3 angles.', '4 is a square or rectangle.', '6 counts each corner twice.'], 'How many angles a triangle has.'],
    [['Look at how far apart the arms turn.', 'The red arms open wider.', 'So *the red one* is bigger.'], ['The blue arms are closer together.', 'Yes! Its arms turn further apart.'], 'Which angle is bigger.'],
    [['Each arm is a straight line.', 'The two arms meet at one point.', 'That point is *the corner*.'], ['Yes! The arms meet at the corner.', 'The ends are where the arms stop. They do not meet there.', 'The arms of an angle always meet.'], 'Where the two arms meet.'],
  ],
  'tb3b-c8-kinds/ak-match': ['how: Hold a right-angle checker in the corner. Is the angle smaller, the same, or bigger?', 'Smaller than the checker: *acute*.', 'Fits the checker exactly: *right angle*.', 'Bigger than the checker: *obtuse*.'],
  'tb3b-c8-kinds/ak-chk': [
    [['Put a right-angle checker in the corner.', 'The angle is smaller: its arms are inside the checker.', 'Smaller than a right angle is *acute*.'], ['Yes! It is smaller than a square corner.', 'A right angle fits the checker exactly.', 'Obtuse is bigger than a square corner.'], 'The kind of angle.'],
    [['Put a right-angle checker in the corner.', 'The angle is bigger: its arms open past the checker.', 'Bigger than a right angle is *obtuse*.'], ['Acute is smaller than a square corner.', 'A right angle fits the checker exactly.', 'Yes! It is bigger than a square corner.'], 'The kind of angle.'],
    [['A door has square corners.', 'A square corner is a *right angle*.', 'So yes, it is a right angle.'], ['Yes! It fits a right-angle checker.', 'The corner of a door is square, so it is a right angle.'], 'Whether a door corner is a right angle.'],
  ],
  'tb3b-c9-perp/pp-tf': [
    [['Perpendicular lines cross or meet.', 'The angle between them is a right angle.', 'True: that is what perpendicular means.']],
    [['⊥ is the sign for *perpendicular*.', '// is the sign for parallel.', 'So PQ ⊥ RS means they meet at a right angle.'], 'PQ ⊥ RS means PQ is *perpendicular* to RS.'],
    [['The edges of a door meet at its corners.', 'The corners are square: right angles.', 'So the edges are perpendicular. True.']],
  ],
  'tb3b-c9-perp/pp-chk': [
    [['Perpendicular lines meet at a square corner.', 'A square corner is a right angle.', 'They make *a right angle*.'], ['Acute is smaller than a right angle.', 'Yes! Always a right angle.', 'Obtuse is bigger than a right angle.'], 'The angle perpendicular lines make.'],
    [['Find where AB and CD meet.', 'Test the angle with a right-angle checker. It fits.', 'So *yes*, they are perpendicular.'], ['Yes! They meet at a right angle.', 'They do meet at a right angle, so they are perpendicular.'], 'Whether AB and CD meet at a right angle.'],
  ],
  'tb3b-c9-drawperp/dp-chk': [
    [['A right angle is a square corner.', 'A set square has a square corner.', 'Use *a set square*.'], ['Yes! Its corner is a right angle.', 'A protractor cap does not have a square corner.', 'An eraser does not draw lines.'], 'Which tool helps draw a right angle.'],
    [['Swap the steps: 3 right, 1 up becomes 1 and 3.', 'Turn one step around: up becomes down.', 'So *1 right, 3 down*.'], ['3 right, 1 up is the same line: parallel, not perpendicular.', 'Yes! Swap the steps and turn one round.', '3 left, 1 up does not swap the steps.'], 'The steps for a perpendicular line.'],
  ],
  'tb3b-c9-parallel/pl-tf': [
    [['Parallel lines stay the same distance apart.', 'However far you extend them, the gap never closes.', 'So they never meet. True.']],
    [['A rectangle has a top and a bottom, a left and a right.', 'Opposite sides stay the same distance apart.', 'So they are parallel. True.']],
    [['// is the sign for *parallel*.', '⊥ is the sign for perpendicular.', 'So EF // GH means they never meet.'], 'EF // GH means EF is *parallel* to GH.'],
  ],
  'tb3b-c9-parallel/pl-chk': [
    [['Parallel lines stay the same distance apart.', 'Railway tracks must stay the same distance apart for the train.', 'So *railway tracks* are parallel.'], ['Yes! The rails never meet.', 'The hands at 3 o’clock meet at the centre.', 'A plus sign’s lines cross.'], 'Which lines are parallel.'],
    [['Parallel sides never meet.', 'In a rectangle, the sides that meet make corners.', '*The opposite sides* never meet, so they are parallel.'], ['Yes! Top and bottom, left and right.', 'Sides that meet are perpendicular, not parallel.', 'A rectangle has two pairs of parallel sides.'], 'Which sides of a rectangle are parallel.'],
  ],
  'tb3b-c9-drawpar/dpl-chk': [
    [['Put a set square along the line.', 'Hold a ruler against it, and slide the set square along the ruler.', 'You need a *set square and ruler*.'], ['Yes! One slides along the other.', 'An eraser cannot guide a line.', 'Crossed rulers make lines that meet.'], 'Which tools draw a parallel line.'],
    [['A parallel line uses the *same* steps.', 'Same direction too: 2 right, 3 up.', 'So *2 right, 3 up*.'], ['3 right, 2 up swaps the steps. That changes the slope.', 'Yes! Same steps, same direction.', '2 right, 3 down slopes the other way.'], 'The steps for a parallel line.'],
  ],
  'tb3b-c9-hv/hv-match': ['how: Picture each line. Do the two lines meet? Which way does one line go?', 'Lines that *meet at a right angle* are perpendicular.', 'Lines that *never meet* are parallel.', 'A line *straight across*, like the horizon, is horizontal.', 'A line *straight up and down*, like a flagpole, is vertical.'],
  'tb3b-c9-hv/hv-chk': [
    [['A table top is flat.', 'It goes straight across, like the horizon.', 'It is *horizontal*.'], ['Yes! Straight across.', 'Vertical goes straight up and down.'], 'Whether a table top is horizontal or vertical.'],
    [['A lamp post stands upright.', 'It goes straight up and down.', 'It is *vertical*.'], ['Horizontal goes straight across.', 'Yes! Straight up and down.'], 'Whether a lamp post is horizontal or vertical.'],
    [['Two vertical lines both go straight up.', 'They stay the same distance apart.', 'They never meet: *parallel*.'], ['Yes! They never meet.', 'Perpendicular lines meet at a right angle. These never meet.'], 'Whether two vertical lines are parallel or perpendicular.'],
  ],
  'tb3b-c10-equiv/eq-match': ['how: Multiply the top and the bottom by the same number.', '1/2: × 4 top and bottom = *4/8*.', '1/3: × 2 top and bottom = *2/6*.', '3/4: × 3 top and bottom = *9/12*.', '2/5: × 2 top and bottom = *4/10*.'],
  'tb3b-c10-equiv/eq-chk': [
    [['Bottom: 3 → 6 is × 2.', 'Do the same to the top: 1 × 2 = 2.', '1/3 = *2/6*.'], ['1/6 is smaller than 1/3.', 'Yes! × 2 top and bottom.', '3/6 is a half.', '6/6 is one whole.'], 'The missing numerator.'],
    [['Bottom: 4 → 12 is × 3.', 'Do the same to the top: 3 × 3 = 9.', '3/4 = *9/12*.'], ['3/12 only changes the bottom.', '6/12 is a half.', 'Yes! × 3 top and bottom.', '12/12 is one whole.'], 'The missing numerator.'],
    [['Top: 10 → 2 is ÷ 5.', 'Do the same to the bottom: 15 ÷ 5 = 3.', '10/15 = *2/3*.'], ['Yes! ÷ 5 top and bottom.', '2/5 divides the bottom by 3, not 5.', '13 subtracts 2. Divide instead.', '2/10 is much smaller.'], 'The missing denominator.'],
  ],
  'tb3b-c10-simplify/sm-tf': [
    [['2 divides 4 and 10.', '4 ÷ 2 = 2. 10 ÷ 2 = 5.', 'Only 1 divides 2 and 5. So 2/5. True.']],
    [['Which numbers divide 5? 1 and 5.', 'Which divide 7? 1 and 7.', 'Only 1 divides both. True.']],
    [['8/12 ÷ 2 = 4/6. But 2 still divides 4 and 6.', 'Divide again: 4/6 ÷ 2 = 2/3.', 'Or divide by 4 at once: *2/3*.'], '8/12 in simplest form is *2/3*.'],
  ],
  'tb3b-c10-simplify/sm-chk': [
    [['2 divides 4 and 10.', '4 ÷ 2 = 2. 10 ÷ 2 = 5.', 'Only 1 divides 2 and 5: *2/5*.'], ['Yes! Simplest form.', '1/5 divides the top by 4 and the bottom by 2.', '4/5 divides only the bottom.', '2/10 divides only the top.'], 'The simplest form of 4/10.'],
    [['4 divides 8 and 12.', '8 ÷ 4 = 2. 12 ÷ 4 = 3.', 'The answer is *2/3*.'], ['4/6 can still be divided by 2.', 'Yes! Divide both by 4.', '3/4 is not equal to 8/12.', '1/2 is not equal to 8/12.'], 'The simplest form of 8/12.'],
    [['3 divides 9 and 12.', '9 ÷ 3 = 3. 12 ÷ 3 = 4.', 'The answer is *3/4*.'], ['Yes! Divide both by 3.', '3/6 divides the bottom by 2 only.', '1/3 is not equal to 9/12.', '9/4 is more than 1 whole.'], 'The simplest form of 9/12.'],
  ],
  'tb3b-c10-compare/fcm-tf': [
    [['Make the denominators the same: 3/4 = 6/8.', 'Compare 6/8 and 5/8.', '6 > 5, so 3/4 is greater. True.']],
    [['Both have 2 parts.', 'Sevenths are smaller than fifths.', 'So 2/7 is *smaller* than 2/5.'], '2/7 is *smaller* than 2/5.'],
    [['Change 1/3 into ninths: 3/9.', 'Compare 3/9 and 2/9.', '3/9 > 2/9, so 1/3 is *greater*.'], '1/3 is *greater* than 2/9.'],
  ],
  'tb3b-c10-compare/fcm-chk': [
    [['Change 3/4 into eighths: × 2 top and bottom = 6/8.', 'Compare 6/8 and 5/8.', '6/8 is greater, so *3/4*.'], ['Yes! 3/4 = 6/8.', '5/8 is 1 eighth less.'], 'The greater fraction.'],
    [['Change 1/3 into ninths: × 3 = 3/9.', 'Compare 3/9 and 2/9.', '2/9 is smaller.'], ['1/3 = 3/9, which is bigger than 2/9.', 'Yes! 2 ninths is less than 3 ninths.'], 'The smaller fraction.'],
    [['Change all to twelfths.', '1/2 = 6/12. 5/12 stays. 2/3 = 8/12.', '8/12 is greatest: *2/3*.'], ['1/2 = 6/12, less than 8/12.', '5/12 is the smallest.', 'Yes! 2/3 = 8/12.'], 'The greatest fraction.'],
  ],
  'tb3b-c10-addsub/fa-chk': [
    [['Change 1/3 into sixths: 2/6.', '2/6 + 1/6 = 3/6.', 'Simplify: 3/6 = *1/2*.'], ['2/9 adds the denominators.', 'Yes! 3/6 = 1/2.', '2/6 adds 1/3 as if it were 1/6.', '1/9 multiplies the bottoms.'], 'The total of 1/3 and 1/6.'],
    [['Change 1/4 into eighths: 2/8.', '7/8 − 2/8 = 5/8.', 'The answer is *5/8*.'], ['6/4 subtracts the denominators wrongly.', 'Yes! 5 eighths are left.', '6/8 subtracts 1/8, not 2/8.', '3/4 = 6/8. That subtracts only 1/8.'], 'What is left when 1/4 is taken from 7/8.'],
    [['1 whole = 5/5.', '5/5 − 2/5 = 3/5.', 'The answer is *3/5*.'], ['Yes! 3 fifths are left.', '1/5 takes away too much.', '2/5 is what we took away.', '4/5 takes away only 1/5.'], 'What is left when 2/5 is taken from 1 whole.'],
  ],
}
