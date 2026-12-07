import type { Extras } from './teach-extra'

/** Extra worked examples and common mistakes for Textbooks 2A and 2B. */
export const EXTRA_2: Extras = {
  'tb2a-c1-hto': {
    ex: ['Expanded form', 'Write 608 in expanded form.', [
      ['kai', '6 hundreds, 0 tens, 8 ones.', '6 | 0 | 8'],
      ['jessie', 'Add the values. No tens to write.', '608 = 600 + 8'],
    ], 'Six hundred and eight = *600 + 8*'],
  },
  'tb2a-c1-compare': {
    ex: ['Order from the smallest', 'Order 371, 317, 713.', [
      ['kai', 'Hundreds first: 713 is greatest.', '7 > 3'],
      ['jessie', '371 and 317: compare the tens.', '1 ten < 7 tens'],
      ['pip', 'Smallest first.', '317, 371, 713'],
    ]],
  },
  'tb2a-c1-oddeven': {
    ex: ['Odd or even?', 'Is 47 odd or even?', [
      ['kai', 'Look at the ones digit only.', '47 → 7'],
      ['jessie', '7 is odd: one left over in pairs.', '47 is odd'],
    ], 'Even numbers end in *0, 2, 4, 6 or 8*.'],
  },
  'tb2a-c2-steps': {
    ex: ['Add hundreds, then tens', '426 + 230 = ?', [
      ['kai', 'Add 2 hundreds first.', '426 + 200 = 626'],
      ['jessie', 'Then add 3 tens.', '626 + 30 = 656'],
    ]],
    wo: ['Add to the right place', ['450 + 30 = 750!', '750', 'added 3 hundreds'], ['30 is 3 *tens*.', '450 + 30 = 480'], 'Check which place changes.'],
  },
  'tb2a-c2-add': {
    ex: ['Adding with renaming', '258 + 136 = ?', [
      ['kai', 'Ones: 8 + 6 = 14. Write 4, carry 1.', '8 + 6 = 14'],
      ['jessie', 'Tens: 5 + 3 + 1 = 9.', '9 tens'],
      ['pip', 'Hundreds: 2 + 1 = 3.', '258 + 136 = 394'],
    ]],
    wo: ['Carry the ten', ['8 + 6 = 14. I wrote 14!', '3814', 'no carrying'], ['Write 4. Carry 1 ten.', '258 + 136 = 394'], 'Only *one digit* goes in each place.'],
  },
  'tb2a-c2-sub': {
    ex: ['Subtract each place', '769 − 325 = ?', [
      ['kai', 'Ones: 9 − 5 = 4.', '4 ones'],
      ['jessie', 'Tens: 6 − 2 = 4. Hundreds: 7 − 3 = 4.', '769 − 325 = 444'],
    ], 'Check: 444 + 325 = *769* ✓'],
    wo: ['Top number minus bottom', ['3 − 5? I did 5 − 3!', '462', 'swapped'], ['Not enough ones? Rename a ten.', '843 − 385 = 458'], 'Always take the *bottom* from the *top*.'],
  },
  'tb2a-c2-subr': {
    ex: ['Rename twice', '615 − 278 = ?', [
      ['kai', 'Ones: 5 − 8? Rename a ten.', '15 − 8 = 7'],
      ['jessie', 'Tens: 0 − 7? Rename a hundred.', '10 − 7 = 3'],
      ['pip', 'Hundreds: 5 − 2 = 3.', '615 − 278 = 337'],
    ]],
  },
  'tb2a-c3-metres': {
    ex: ['m or cm?', 'Would you measure a bus in m or cm?', [
      ['kai', 'A bus is very long.', 'long → m'],
      ['jessie', 'A pencil is short.', 'short → cm'],
    ], 'A bus is about *12 m* long.'],
    wo: ['Pick a sensible unit', ['The door is 2 cm tall!', '2 cm', 'smaller than a finger'], ['A door is about 2 *metres*.', '2 m'], 'Check if the answer makes sense.'],
  },
  'tb2a-c3-compare': {
    ex: ['Order the lengths', 'Order 14 m, 41 m, 19 m from the *shortest*.', [
      ['kai', 'Compare the tens first.', '1 ten, 4 tens, 1 ten'],
      ['jessie', '14 and 19: compare the ones.', '14, 19, 41'],
    ]],
    wo: ['Longest is the greatest number', ['21 m has a small 1. Shortest!', '21 m', 'looked at one digit'], ['Compare tens first: 2 tens.', '21 > 15 > 9'], 'Compare the *whole number*.'],
  },
  'tb2a-c4-mult': {
    ex: ['Write it as ×', '3 bags with 5 oranges each. How many oranges?', [
      ['kai', '3 groups of 5.', '3 × 5'],
      ['jessie', 'Count in fives: 5, 10, 15.', '3 × 5 = 15'],
    ]],
  },
  'tb2a-c4-div': {
    ex: ['Split into groups', 'Split 18 into 3 equal groups.', [
      ['kai', 'Give one to each group, round and round.', '6 in each group'],
      ['jessie', 'Write the division.', '18 ÷ 3 = 6'],
    ], 'Check: 3 × 6 = *18* ✓'],
    wo: ['Divide, do not subtract', ['10 ÷ 2 = 8!', '8', 'took away 2'], ['Split 10 into 2 equal groups.', '10 ÷ 2 = 5'], '÷ means *split equally*.'],
  },
  'tb2a-c4-share': {
    ex: ['Share the pencils', '24 pencils shared equally by 4 children.', [
      ['kai', 'Share round and round.', '4 children'],
      ['jessie', 'Each child gets 6.', '24 ÷ 4 = 6'],
    ], 'Check: 4 × 6 = *24* ✓'],
    wo: ['The answer is how many each', ['4 children, so 4 each!', '4', 'that is the children'], ['Count what each one gets.', '20 ÷ 4 = 5'], 'Sharing tells *how many in each group*.'],
  },
  'tb2a-c4-group': {
    ex: ['How many teams?', '20 children. 5 in each team. How many teams?', [
      ['kai', 'Make teams of 5.', '5, 10, 15, 20'],
      ['jessie', 'Count the teams: 4.', '20 ÷ 5 = 4'],
    ]],
    wo: ['Count the groups', ['2 in each cup, so 2 cups!', '2', 'size of a group'], ['Count the cups we fill.', '12 ÷ 2 = 6 cups'], 'Grouping tells *how many groups*.'],
  },
  'tb2a-c4-muldiv': {
    ex: ['A fact family', 'Write 4 facts for 4, 5 and 20.', [
      ['kai', 'Two multiplications.', '4 × 5 = 20, 5 × 4 = 20'],
      ['jessie', 'Two divisions.', '20 ÷ 4 = 5, 20 ÷ 5 = 4'],
    ], 'One array, *four facts*.'],
    wo: ['The biggest number comes first in ÷', ['4 ÷ 20 = 5!', '4 ÷ 20', 'back to front'], ['Start with the total: 20.', '20 ÷ 4 = 5'], 'Divide the *total*.'],
  },
  'tb2a-c5-count': {
    ex: ['Count in tens', '7 × 10 = ?', [
      ['kai', 'Count seven 10s.', '10, 20, 30, 40, 50, 60, 70'],
      ['jessie', 'So 7 × 10 = 70.', '7 × 10 = 70'],
    ]],
    wo: ['Count the right number of jumps', ['4 × 5: 5, 10, 15, 20, 25!', '25', '5 jumps'], ['Stop after 4 jumps.', '5, 10, 15, 20'], 'Count *how many* groups as you go.'],
  },
  'tb2a-c5-double': {
    ex: ['Double a big number', 'Double 45.', [
      ['kai', 'Double the tens: 40 + 40.', '40 + 40 = 80'],
      ['jessie', 'Double the ones: 5 + 5.', '5 + 5 = 10'],
      ['pip', 'Add them.', '80 + 10 = 90'],
    ]],
    wo: ['Double is two times', ['Double 7 is 77!', '77', 'wrote it twice'], ['Add 7 and 7.', '7 + 7 = 14'], 'Double means *add it to itself*.'],
  },
  'tb2a-c6-mass': {
    ex: ['Read the balance', 'A book goes down. A ball goes up. Which is lighter?', [
      ['kai', 'The heavier side goes down.', 'book ↓'],
      ['jessie', 'The side that goes up is lighter.', 'ball is lighter'],
    ]],
  },
  'tb2a-c6-kg': {
    ex: ['Find the difference', 'A bag of rice is 5 kg. A bag of flour is 2 kg. How much heavier is the rice?', [
      ['kai', 'Subtract the masses.', '5 − 2 = 3'],
      ['jessie', 'Keep the unit.', '3 kg heavier'],
    ]],
    wo: ['Read where the pointer is', ['The pointer is near 4. It says 5!', '5 kg', 'rounded up'], ['Read the exact mark.', '4 kg'], 'Look at the mark the pointer *touches*.'],
  },
  'tb2a-c6-g': {
    ex: ['Read the scale', 'Each small mark is 10 g. The pointer is 3 marks after 200 g.', [
      ['kai', '3 marks of 10 g.', '3 × 10 = 30'],
      ['jessie', 'Add to 200 g.', '200 + 30 = 230 g'],
    ]],
  },
  'tb2a-c6-compare': {
    ex: ['Order the masses', 'Order 450 g, 540 g and 405 g from the *heaviest*.', [
      ['kai', 'Hundreds first: 540 is heaviest.', '5 > 4'],
      ['jessie', '450 and 405: compare the tens.', '540 g, 450 g, 405 g'],
    ]],
    wo: ['Bigger is not always heavier', ['The box is big. It is heaviest!', 'box', 'judged by size'], ['Use the scale reading.', '2 kg < 5 kg'], 'Compare the *numbers*, not the size.'],
  },
  'tb2a-c7-minute': {
    ex: ['Minutes to the hour', 'The time is 6.40. How many minutes to 7?', [
      ['kai', 'An hour has 60 minutes.', '60 − 40 = 20'],
      ['jessie', 'So it is 20 minutes to 7.', '6.40 = 20 min to 7'],
    ]],
  },
  'tb2a-c7-convert': {
    ex: ['Minutes to hours', 'Write 135 min in hours and minutes.', [
      ['kai', 'Take out 60s: 60 + 60 = 120.', '120 min = 2 h'],
      ['jessie', '15 minutes are left.', '135 min = 2 h 15 min'],
    ]],
  },
  'tb2b-c10-compare': {
    ex: ['Order the prices', 'Order $6.50, $6.05 and $5.60 from the *cheapest*.', [
      ['kai', 'Dollars first: $5.60 is cheapest.', '5 < 6'],
      ['jessie', 'Same dollars: compare cents.', '5¢ < 50¢'],
      ['pip', 'Cheapest first.', '$5.60, $6.05, $6.50'],
    ]],
  },
  'tb2b-c11-hq': {
    ex: ['Name the fraction', 'A cake is cut into 4 equal parts. Tom eats 1. What fraction did he eat?', [
      ['kai', '4 equal parts: quarters.', '1 part of 4'],
      ['jessie', 'Write it as a fraction.', '1/4'],
    ], 'He ate *one quarter*.'],
  },
  'tb2b-c11-compare': {
    ex: ['Same numerator', 'Which is greater: 1/3 or 1/5?', [
      ['kai', 'Thirds: 3 big parts.', '1/3'],
      ['jessie', 'Fifths: 5 smaller parts.', '1/5'],
      ['pip', 'Fewer parts, bigger parts.', '1/3 > 1/5'],
    ]],
  },
  'tb2b-c12-volume': {
    ex: ['Count the cups', 'Jug A fills 6 cups. Jug B fills 9 cups. How many more cups does B hold?', [
      ['kai', 'B holds more.', '9 > 6'],
      ['jessie', 'Subtract to compare.', '9 − 6 = 3 cups'],
    ]],
  },
  'tb2b-c12-litres': {
    ex: ['Pour it together', 'A bucket has 3 ℓ. Ali pours in 4 ℓ more. How much now?', [
      ['kai', 'Add the volumes.', '3 + 4 = 7'],
      ['jessie', 'Keep the unit.', '7 ℓ'],
    ]],
  },
  'tb2b-c12-compare': {
    ex: ['Order the volumes', 'Order 15 ℓ, 5 ℓ and 50 ℓ from the *least*.', [
      ['kai', 'Compare the numbers.', '5 < 15 < 50'],
      ['jessie', 'Least first.', '5 ℓ, 15 ℓ, 50 ℓ'],
    ]],
    wo: ['A tall bottle may hold less', ['The tallest bottle holds the most!', 'tallest', 'judged by height'], ['Read the litres.', '12 ℓ > 8 ℓ'], 'Compare the *litres*.'],
  },
  'tb2b-c13-making': {
    ex: ['Use the key', 'Each 🍩 stands for 2. There are 5 🍩. How many donuts?', [
      ['kai', 'Count in twos, 5 times.', '2, 4, 6, 8, 10'],
      ['jessie', '5 pictures stand for 10.', '5 × 2 = 10'],
    ]],
  },
  'tb2b-c13-tally': {
    ex: ['Read a tally', 'Two bundles of 5 and 4 more marks. What number?', [
      ['kai', 'Count the bundles in fives.', '5, 10'],
      ['jessie', 'Then the 4 single marks.', '10 + 4 = 14'],
    ]],
  },
  'tb2b-c14-solids': {
    ex: ['Name the solid', 'It has 2 flat circle faces and 1 curved face. What is it?', [
      ['kai', 'Circles on the ends.', '2 flat faces'],
      ['jessie', 'It rolls on its side.', 'cylinder'],
    ]],
  },
  'tb2b-c14-know': {
    ex: ['Stack or roll?', 'Can a cone stack, roll, or both?', [
      ['kai', 'It has a flat circle face.', 'stands on its base'],
      ['jessie', 'It has a curved face too.', 'rolls on its side'],
    ], 'A cone can do *both*, but it stacks only on its base.'],
    wo: ['A cube cannot roll', ['A cube can roll like a ball!', 'cube rolls', 'no curved face'], ['Only curved faces roll.', 'sphere, cylinder, cone'], 'Flat faces *slide* or *stack*.'],
  },
  'tb2b-c14-build': {
    ex: ['Count each solid', 'A tower: 2 cubes, a cylinder on top, then a cone.', [
      ['kai', 'Count cubes first.', '2 cubes'],
      ['jessie', 'Then the others.', '1 cylinder, 1 cone'],
    ], '*4* solids in all.'],
    wo: ['Count one shape at a time', ['I see 3 cylinders… or 4?', '4', 'counted twice'], ['Tick each one as you count.', '2 cylinders'], 'Mark each solid once.'],
  },
}
