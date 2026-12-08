import type { Scaffolds } from './teach-scaffold'

/** Find out more for Textbook 3B, chapters 8 to 10. */
export const SC_3B: Scaffolds = {
  'tb3b-c8-concept/an-tf': [
    [['Draw two straight lines that meet at a point.', 'The two lines are the arms. The point where they meet is the vertex, the corner.', 'The turn between the arms is an *angle*.']],
    [['A rectangle has 4 corners.', 'At each corner, two sides meet and make an angle.', 'So a rectangle has *4* angles.']],
    [['The size of an angle is how far one arm turns from the other.', 'Make the arms longer: the turn between them stays the same.', 'So longer arms do *not* make a bigger angle.'], 'The size of an angle is the *turn* between its arms, not the length of the arms.'],
  ],
  'tb3b-c8-concept/an-chk': [
    [['There is an angle at each corner of a shape.', 'Count the corners of a triangle: 1, 2, 3.', 'A triangle has *3* angles.'], ['2 misses one of the corners.', 'A triangle has 3 corners, so it has 3 angles.', '4 angles belong to a four-sided shape, like a square.', '6 counts each corner twice.'], 'How many angles a triangle has.'],
    [['Look at how far apart the arms are turned. The length of the arms does not matter.', 'The arms of the red angle are turned further apart.', 'So *the red angle* is bigger.'], ['The arms of the blue angle are closer together, so it is smaller.', 'The arms of the red angle are turned further apart.'], 'Which angle is bigger.'],
    [['Each arm of an angle is a straight line.', 'The two arms meet at one point.', 'That point is *the corner*, the vertex of the angle.'], ['The arms of an angle meet at the corner.', 'The ends are where the arms stop. They do not meet there.', 'The arms of an angle always meet at the corner.'], 'Where the two arms of an angle meet.'],
  ],
  'tb3b-c8-kinds/ak-match': ['how: Hold a right-angle checker in the corner. Is the angle smaller, the same, or bigger?', 'Smaller than a right angle: *acute*.', 'Fits the checker exactly: *right angle*.', 'Bigger than a right angle: *obtuse*.'],
  'tb3b-c8-kinds/ak-chk': [
    [['Put a right-angle checker in the corner.', 'The arms of the angle stay inside the checker, so the angle is smaller than a right angle.', 'An angle smaller than a right angle is *acute*.'], ['The angle is smaller than a right angle, so it is acute.', 'A right angle fits the checker exactly. This angle is smaller.', 'An obtuse angle is bigger than a right angle. This angle is smaller.'], 'The kind of angle.'],
    [['Put a right-angle checker in the corner.', 'One arm opens past the checker, so the angle is bigger than a right angle.', 'An angle bigger than a right angle is *obtuse*.'], ['An acute angle is smaller than a right angle. This angle is bigger.', 'A right angle fits the checker exactly. This angle is bigger.', 'The angle is bigger than a right angle, so it is obtuse.'], 'The kind of angle.'],
    [['A door has square corners.', 'A square corner fits a right-angle checker exactly.', 'So *yes*, the corner of a door is a right angle.'], ['The corner of a door fits a right-angle checker exactly.', 'The corner of a door is a square corner, so it is a right angle.'], 'Whether the corner of a door is a right angle.'],
  ],
  'tb3b-c9-perp/pp-tf': [
    [['Perpendicular lines meet or cross each other.', 'The angle between them is a right angle.', 'This is what *perpendicular* means.']],
    [['⊥ is the sign for perpendicular.', '// is the sign for parallel.', 'So PQ ⊥ RS means PQ and RS meet at a right angle. They are *perpendicular*, not parallel.'], 'PQ ⊥ RS means PQ is *perpendicular* to RS.'],
    [['Two edges of a door meet at each corner.', 'The corners of a door are right angles.', 'So the edges are *perpendicular*.']],
  ],
  'tb3b-c9-perp/pp-chk': [
    [['Perpendicular lines meet at a square corner.', 'A square corner is a right angle.', 'Perpendicular lines make *a right angle*.'], ['An acute angle is smaller than a right angle.', 'Perpendicular lines always meet at a right angle.', 'An obtuse angle is bigger than a right angle.'], 'The angle that perpendicular lines make.'],
    [['Find where AB and CD meet.', 'Test the angle with a right-angle checker. It fits exactly.', 'So *yes*, AB and CD are perpendicular.'], ['AB and CD meet at a right angle, so they are perpendicular.', 'AB and CD do meet at a right angle, so they are perpendicular.'], 'Whether AB and CD are perpendicular.'],
  ],
  'tb3b-c9-drawperp/dp-chk': [
    [['A right angle is a square corner.', 'A set square has a square corner.', 'Use *a set square* to draw a right angle.'], ['The corner of a set square is a right angle.', 'A protractor cap does not have a square corner.', 'An eraser does not draw lines.'], 'Which tool helps us draw a right angle.'],
    [['To draw a perpendicular line on a grid, swap the two steps: 3 and 1 become 1 and 3.', 'Then turn one step the other way: up becomes down.', 'The perpendicular line goes *1 right, 3 down*.'], ['3 right, 1 up is the same slope, so that line is parallel, not perpendicular.', 'Swap the steps and turn one of them round: 1 right, 3 down.', '3 left, 1 up does not swap the steps, so it is not perpendicular.'], 'The steps for a line perpendicular to the first line.'],
  ],
  'tb3b-c9-parallel/pl-tf': [
    [['Parallel lines stay the same distance apart.', 'However far we extend them, the gap between them never closes.', 'So parallel lines *never meet*.']],
    [['A rectangle has a top and a bottom, a left side and a right side.', 'Each pair of opposite sides stays the same distance apart.', 'So the opposite sides of a rectangle are *parallel*.']],
    [['// is the sign for parallel.', '⊥ is the sign for perpendicular.', 'So EF // GH means EF and GH are *parallel*. They never meet.'], 'EF // GH means EF is *parallel* to GH.'],
  ],
  'tb3b-c9-parallel/pl-chk': [
    [['Parallel lines stay the same distance apart and never meet.', 'The two rails of a railway track must stay the same distance apart for the train.', 'So *railway tracks* are parallel.'], ['The two rails stay the same distance apart and never meet.', 'The hands of a clock at 3 o’clock meet at the centre.', 'The two lines of a plus sign cross each other.'], 'Which lines are parallel.'],
    [['Parallel sides never meet.', 'In a rectangle, the sides that meet make right angles. They are perpendicular.', '*The opposite sides* never meet, so they are parallel.'], ['The top and bottom are parallel, and so are the left and right sides.', 'Sides that meet are perpendicular, not parallel.', 'A rectangle has two pairs of parallel sides.'], 'Which sides of a rectangle are parallel.'],
  ],
  'tb3b-c9-drawpar/dpl-chk': [
    [['Put one edge of a set square along the line.', 'Hold a ruler against the set square, and slide the set square along the ruler.', 'Draw along the same edge. We need a *set square and a ruler*.'], ['The set square slides along the ruler, so the new line keeps the same direction.', 'An eraser cannot guide a line.', 'Crossed rulers make lines that meet, not parallel lines.'], 'Which two tools help us draw a parallel line.'],
    [['A parallel line on a grid uses the same steps in the same direction.', 'The first line goes 2 right and 3 up.', 'The parallel line also goes *2 right, 3 up*.'], ['3 right, 2 up swaps the steps, so the slope changes.', 'The same steps in the same direction give a parallel line.', '2 right, 3 down slopes the other way.'], 'The steps for a line parallel to the first line.'],
  ],
  'tb3b-c9-hv/hv-match': ['how: Picture each line. Do the two lines meet? Which way does one line go?', 'Lines that *meet at a right angle* are perpendicular.', 'Lines that *never meet* are parallel.', 'A line that goes *straight across*, like the horizon, is horizontal.', 'A line that goes *straight up and down*, like a flagpole, is vertical.'],
  'tb3b-c9-hv/hv-chk': [
    [['A table top is flat.', 'It goes straight across, like the horizon.', 'So a table top is *horizontal*.'], ['A table top goes straight across, so it is horizontal.', 'A vertical line goes straight up and down.'], 'Whether a table top is horizontal or vertical.'],
    [['A lamp post stands upright.', 'It goes straight up and down.', 'So a lamp post is *vertical*.'], ['A horizontal line goes straight across.', 'A lamp post goes straight up and down, so it is vertical.'], 'Whether a lamp post is horizontal or vertical.'],
    [['Two vertical lines both go straight up and down.', 'They stay the same distance apart.', 'They never meet, so they are *parallel*.'], ['Two vertical lines never meet, so they are parallel.', 'Perpendicular lines meet at a right angle. Two vertical lines never meet.'], 'Whether two vertical lines are parallel or perpendicular.'],
  ],
  'tb3b-c10-equiv/eq-match': ['how: Multiply the numerator and the denominator by the same number.', '1/2 = (1 × 4)/(2 × 4) = *4/8*', '1/3 = (1 × 2)/(3 × 2) = *2/6*', '3/4 = (3 × 3)/(4 × 3) = *9/12*', '2/5 = (2 × 2)/(5 × 2) = *4/10*'],
  'tb3b-c10-equiv/eq-chk': [
    [['The denominator changes from 3 to 6: 3 × 2 = 6.', '1/3 = (1 × 2)/(3 × 2) || multiply the numerator by the same number', '= *2/6*'], ['1/6 is smaller than 1/3. Multiply the numerator by 2 as well.', 'Multiply the numerator and denominator by 2: 1/3 = 2/6.', '3/6 is a half, which is more than 1/3.', '6/6 is one whole.'], 'The missing numerator.'],
    [['The denominator changes from 4 to 12: 4 × 3 = 12.', '3/4 = (3 × 3)/(4 × 3) || multiply the numerator by the same number', '= *9/12*'], ['3/12 changes only the denominator. Multiply the numerator by 3 as well.', '6/12 is a half, which is less than 3/4.', 'Multiply the numerator and denominator by 3: 3/4 = 9/12.', '12/12 is one whole.'], 'The missing numerator.'],
    [['The numerator changes from 10 to 2: 10 ÷ 5 = 2.', '10/15 = (10 ÷ 5)/(15 ÷ 5) || divide the denominator by the same number', '= *2/3*'], ['Divide the numerator and denominator by 5: 10/15 = 2/3.', '2/5 divides the denominator by 3 but the numerator by 5.', '13 is 15 − 2. Divide, do not subtract.', '2/10 is much smaller than 10/15.'], 'The missing denominator.'],
  ],
  'tb3b-c10-simplify/sm-tf': [
    [['2 is a common factor of 4 and 10.', '4/10 = (4 ÷ 2)/(10 ÷ 2) = 2/5 || divide the numerator and denominator by 2', 'Only 1 divides both 2 and 5, so *2/5* is the simplest form.']],
    [['The factors of 5 are 1 and 5. The factors of 7 are 1 and 7.', 'The only common factor is 1.', 'So *5/7 is in simplest form*.']],
    [['8/12 = (8 ÷ 2)/(12 ÷ 2) = 4/6 || divide by 2', 'But 2 still divides both 4 and 6, so 4/6 is not in simplest form.', '4/6 = (4 ÷ 2)/(6 ÷ 2) = *2/3* || divide by 2 again', 'Or divide by 4 at once: 8/12 = 2/3.'], '8/12 in simplest form is *2/3*.'],
  ],
  'tb3b-c10-simplify/sm-chk': [
    [['2 is a common factor of 4 and 10.', '4/10 = (4 ÷ 2)/(10 ÷ 2) || divide the numerator and denominator by 2', '= *2/5*', 'Only 1 divides both 2 and 5, so 2/5 is the simplest form.'], ['4/10 = 2/5, and 2/5 cannot be simplified further.', '1/5 divides the numerator by 4 but the denominator by 2.', '4/5 divides only the denominator.', '2/10 divides only the numerator.'], 'The simplest form of 4/10.'],
    [['4 is the greatest common factor of 8 and 12.', '8/12 = (8 ÷ 4)/(12 ÷ 4) || divide the numerator and denominator by 4', '= *2/3*'], ['4/6 is not in simplest form. 2 still divides 4 and 6.', 'Divide both by 4: 8/12 = 2/3.', '3/4 = 9/12, which is not equal to 8/12.', '1/2 = 6/12, which is not equal to 8/12.'], 'The simplest form of 8/12.'],
    [['3 is a common factor of 9 and 12.', '9/12 = (9 ÷ 3)/(12 ÷ 3) || divide the numerator and denominator by 3', '= *3/4*'], ['Divide both by 3: 9/12 = 3/4.', '3/6 divides the numerator by 3 but the denominator by 2.', '1/3 = 4/12, which is not equal to 9/12.', '9/4 is more than 1 whole. 9/12 is less than 1.'], 'The simplest form of 9/12.'],
  ],
  'tb3b-c10-compare/fcm-tf': [
    [['Make the denominators the same. 8 is a multiple of 4.', '3/4 = (3 × 2)/(4 × 2) = 6/8 || change to eighths', '6/8 > 5/8 || compare the numerators', 'So *3/4 is greater* than 5/8.']],
    [['Both fractions have the same numerator: 2 parts.', 'Sevenths are smaller parts than fifths.', '2 small parts are less than 2 bigger parts, so 2/7 is *smaller* than 2/5.'], '2/7 is *smaller* than 2/5.'],
    [['Change 1/3 into ninths.', '1/3 = (1 × 3)/(3 × 3) = 3/9 || change to ninths', '3/9 > 2/9 || compare the numerators', 'So 1/3 is *greater* than 2/9.'], '1/3 is *greater* than 2/9.'],
  ],
  'tb3b-c10-compare/fcm-chk': [
    [['Change 3/4 into eighths so the denominators are the same.', '3/4 = (3 × 2)/(4 × 2) = 6/8 || change to eighths', '6/8 > 5/8 || compare the numerators', 'So *3/4* is greater.'], ['3/4 = 6/8, which is greater than 5/8.', '5/8 is 1 eighth less than 6/8, which equals 3/4.'], 'The greater fraction.'],
    [['Change 1/3 into ninths so the denominators are the same.', '1/3 = (1 × 3)/(3 × 3) = 3/9 || change to ninths', '2/9 < 3/9 || compare the numerators', 'So *2/9* is smaller.'], ['1/3 = 3/9, which is greater than 2/9.', '2 ninths is less than 3 ninths.'], 'The smaller fraction.'],
    [['Change all three fractions to twelfths.', '1/2 = (1 × 6)/(2 × 6) = 6/12', '2/3 = (2 × 4)/(3 × 4) = 8/12', '8/12 > 6/12 > 5/12 || compare the numerators', 'The greatest is *2/3*.'], ['1/2 = 6/12, which is less than 8/12.', '5/12 is the smallest of the three.', '2/3 = 8/12, the greatest of the three.'], 'The greatest fraction.'],
  ],
  'tb3b-c10-addsub/fa-chk': [
    [['Make the denominators the same: change 1/3 into sixths.', '1/3 = 2/6 || multiply the numerator and denominator by 2', '2/6 + 1/6 = 3/6 || add the numerators', '3/6 = *1/2* || simplify: divide by 3'], ['2/9 adds the denominators. Change to the same denominator, then add the numerators.', '3/6 = 1/2 in simplest form.', '2/6 adds 1/3 as if it were 1/6.', '1/9 is less than 1/3 alone. Adding cannot give a smaller answer.'], 'The answer to 1/3 + 1/6.'],
    [['Make the denominators the same: change 1/4 into eighths.', '1/4 = 2/8 || multiply the numerator and denominator by 2', '7/8 − 2/8 = *5/8* || subtract the numerators'], ['6/4 subtracts the numerators and the denominators.', '7 eighths − 2 eighths = 5 eighths.', '6/8 takes away 1/8, not 1/4 = 2/8.', '3/4 = 6/8. That takes away only 1/8.'], 'The answer to 7/8 − 1/4.'],
    [['1 whole = 5/5 || write the whole as fifths', '5/5 − 2/5 = *3/5* || subtract the numerators'], ['5 fifths − 2 fifths = 3 fifths.', '1/5 takes away 4/5, not 2/5.', '2/5 is the part taken away, not the part left.', '4/5 takes away only 1/5.'], 'The answer to 1 − 2/5.'],
  ],
}
