import type { Extras } from './teach-extra'

/** Extra worked examples and common mistakes for Textbooks 1A and 1B. */
export const EXTRA_1: Extras = {
  'tb1a-c1-compare': {
    ex: ['Which group has more?', '5 apples and 3 pears. Which group has *more*? How many more?', [
      ['kai', 'Match each pear with an apple.', '🍎🍎🍎🍎🍎 → 🍐🍐🍐'],
      ['jessie', '2 apples have no partner.', '5 is more than 3'],
      ['pip', 'There are *2 more* apples.', '5 − 3 = 2'],
    ], 'Match one to one. The leftovers show *how many more*.'],
  },
  'tb1a-c4-common': {
    ex: ['Name the shape', 'A shape has 4 sides. All 4 sides are the *same length*. What is it?', [
      ['kai', 'Count the sides: 4.', '4 sides → square or rectangle'],
      ['jessie', 'All sides are the same length.', 'equal sides → square'],
    ], 'It is a *square*.'],
  },
  'tb1a-c4-know': {
    ex: ['Count sides and corners', 'How many sides and corners does a triangle have?', [
      ['kai', 'Trace each straight edge: 1, 2, 3.', '3 sides'],
      ['jessie', 'Touch each point where sides meet.', '3 corners'],
    ], 'A triangle: *3 sides, 3 corners*.'],
  },
  'tb1a-c4-group': {
    ex: ['Sort two ways', 'A red circle, a blue circle and a red triangle. Sort them.', [
      ['kai', 'By shape: circles together.', '⚪⚪ | △'],
      ['jessie', 'By colour: red ones together.', 'red: ⚪△ | blue: ⚪'],
    ], 'The same shapes can be sorted in *more than one way*.'],
  },
  'tb1a-c4-halfq': {
    ex: ['Halves make a whole', 'How many half circles make a whole circle?', [
      ['kai', 'A whole cut into 2 equal parts.', '1 whole = 2 halves'],
      ['jessie', 'Put the 2 halves back together.', '½ + ½ = 1 whole'],
    ], '*2 halves* or *4 quarters* make a whole circle.'],
  },
  'tb1a-c4-form': {
    ex: ['Build a rectangle', 'Make a rectangle from triangles.', [
      ['kai', '2 triangles make a square.', '△ + △ = ■'],
      ['jessie', '2 squares side by side.', '■ + ■ = ▬'],
    ], '4 triangles can make a *rectangle*.'],
  },
  'tb1a-c4-copy': {
    ex: ['Copy a square', 'Copy a square with sides 2 dots across and 2 dots up.', [
      ['kai', 'Start at a dot. Count 2 across.', 'across: 2'],
      ['jessie', 'Count 2 up. Then 2 back.', 'up: 2, back: 2'],
      ['pip', 'Join to the start.', '4 sides, all 2 dots long'],
    ]],
  },
  'tb1a-c5-naming': {
    ex: ['From the left or the right?', '5 cars in a row. Which car is *2nd from the right*?', [
      ['kai', 'Start counting from the right end.', '5th 4th 3rd 2nd 1st'],
      ['jessie', 'From the left, it is the 4th.', '2nd from right = 4th from left'],
    ], 'Always check *where to start*.'],
  },
  'tb1a-c6-compare': {
    ex: ['Order from the greatest', 'Order 15, 19, 12 from the *greatest*.', [
      ['kai', 'All have 1 ten. Look at the ones.', '9 > 5 > 2'],
      ['jessie', 'Greatest first.', '19, 15, 12'],
    ]],
  },
  'tb1a-c9-compare': {
    ex: ['Order three numbers', 'Order 63, 36, 60 from the *smallest*.', [
      ['kai', 'Tens first: 3 tens is smallest.', '36'],
      ['jessie', '63 and 60 both have 6 tens.', '0 ones < 3 ones'],
      ['pip', 'Smallest first.', '36, 60, 63'],
    ]],
  },
  'tb1b-c11-compare': {
    ex: ['How much longer?', 'A pencil is 12 cm. A crayon is 7 cm. Which is longer? By how much?', [
      ['kai', '12 is greater than 7.', 'pencil is longer'],
      ['jessie', 'Subtract to find the difference.', '12 − 7 = 5 cm'],
    ], 'The pencil is *5 cm* longer.'],
  },
  'tb1b-c11-curves': {
    ex: ['Straight or curved?', 'Does the letter D have straight lines, curves or both?', [
      ['kai', 'The left side does not bend.', '| straight'],
      ['jessie', 'The right side bends round.', ') curved'],
    ], 'D has *both*.'],
  },
  'tb1b-c12-ready': {
    ex: ['Count the hands', '6 children. Each has 2 hands. How many hands?', [
      ['kai', 'Count in twos, 6 times.', '2, 4, 6, 8, 10, 12'],
      ['jessie', 'There are 12 hands.', '6 twos = 12'],
    ]],
  },
  'tb1b-c13-share': {
    ex: ['Share the stickers', 'Share 8 stickers equally between 2 friends.', [
      ['kai', 'Give one each, round and round.', '1, 1 → 2, 2 → 3, 3 → 4, 4'],
      ['jessie', 'Each friend gets 4.', '8 ÷ 2 = 4'],
    ]],
  },
  'tb1b-c13-group': {
    ex: ['How many plates?', '10 buns. 2 buns on each plate. How many plates?', [
      ['kai', 'Make groups of 2.', '2, 4, 6, 8, 10'],
      ['jessie', 'Count the groups: 5.', '10 ÷ 2 = 5'],
    ], 'We need *5* plates.'],
  },
  'tb1b-c14-hour': {
    ex: ['Half past', 'The short hand is between 4 and 5. The long hand is on 6. What time is it?', [
      ['kai', 'Long hand on 6: half past.', 'half past'],
      ['jessie', 'Short hand has passed 4.', 'half past 4'],
    ]],
  },
  'tb1b-c14-ampm': {
    ex: ['a.m. or p.m.?', 'Dinner is at 7 o’clock. Is it 7 a.m. or 7 p.m.?', [
      ['kai', 'Dinner is in the evening.', 'after noon'],
      ['jessie', 'After noon is p.m.', '7 p.m.'],
    ]],
  },
  'tb1b-c15-exchange': {
    ex: ['Coins for a dollar', 'How many 20¢ coins make $1?', [
      ['kai', '$1 is 100¢.', '$1 = 100¢'],
      ['jessie', 'Count in twenties to 100.', '20, 40, 60, 80, 100'],
    ], '*5* coins of 20¢ make $1.'],
  },
  'tb1b-c15-compare': {
    ex: ['Which costs more?', 'A toy costs $3. A book costs 80¢. Which costs more?', [
      ['kai', 'Change $3 to cents.', '$3 = 300¢'],
      ['jessie', '300¢ is more than 80¢.', '300¢ > 80¢'],
    ], 'The *toy* costs more.'],
  },
}
