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
    wo: ['A circle has no corners', ['A circle has 1 side!', '1 side', 'it is curved'], ['A curved edge is not a side.', 'circle: 0 sides, 0 corners'], 'Sides are *straight*.'],
  },
  'tb1a-c4-group': {
    ex: ['Sort two ways', 'A red circle, a blue circle and a red triangle. Sort them.', [
      ['kai', 'By shape: circles together.', '⚪⚪ | △'],
      ['jessie', 'By colour: red ones together.', 'red: ⚪△ | blue: ⚪'],
    ], 'The same shapes can be sorted in *more than one way*.'],
    wo: ['One rule at a time', ['Red ones here, circles there!', 'red + circles', 'two rules mixed'], ['Pick one rule. Shape or colour.', 'sort by colour → red | blue'], 'Use *one* rule to sort.'],
  },
  'tb1a-c4-halfq': {
    ex: ['Halves make a whole', 'How many half circles make a whole circle?', [
      ['kai', 'A whole cut into 2 equal parts.', '1 whole = 2 halves'],
      ['jessie', 'Put the 2 halves back together.', '½ + ½ = 1 whole'],
    ], '*2 halves* or *4 quarters* make a whole circle.'],
    wo: ['The parts must be equal', ['I cut it in 2. Halves!', 'big part + small part', 'not equal'], ['Halves are *equal* parts.', '2 equal parts → halves'], 'Halves are the *same size*.'],
  },
  'tb1a-c4-form': {
    ex: ['Build a rectangle', 'Make a rectangle from triangles.', [
      ['kai', '2 triangles make a square.', '△ + △ = ■'],
      ['jessie', '2 squares side by side.', '■ + ■ = ▬'],
    ], '4 triangles can make a *rectangle*.'],
    wo: ['Turn the pieces to fit', ['These two triangles do not fit!', '△ △', 'not turned'], ['Turn one around. Now they fit.', '△ + ▽ = ■'], 'Flip or turn shapes to make new ones.'],
  },
  'tb1a-c4-copy': {
    ex: ['Copy a square', 'Copy a square with sides 2 dots across and 2 dots up.', [
      ['kai', 'Start at a dot. Count 2 across.', 'across: 2'],
      ['jessie', 'Count 2 up. Then 2 back.', 'up: 2, back: 2'],
      ['pip', 'Join to the start.', '4 sides, all 2 dots long'],
    ]],
    wo: ['Count the gaps, not the dots', ['3 dots in a row, so 3 long!', '3', 'counted dots'], ['Count the *jumps* between dots.', '3 dots → 2 jumps'], 'Each jump is one unit long.'],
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
    wo: ['Start at the same line', ['The crayon sticks out more. Longer!', 'crayon', 'ends not lined up'], ['Line up the ends first.', 'pencil 12 cm > crayon 7 cm'], 'Compare from the *same starting line*.'],
  },
  'tb1b-c11-curves': {
    ex: ['Straight or curved?', 'Does the letter D have straight lines, curves or both?', [
      ['kai', 'The left side does not bend.', '| straight'],
      ['jessie', 'The right side bends round.', ') curved'],
    ], 'D has *both*.'],
    wo: ['A slanting line is still straight', ['It leans, so it is curved!', '/ curved', 'it does not bend'], ['It does not bend. Straight!', '/ straight'], 'Curved lines *bend*.'],
  },
  'tb1b-c12-ready': {
    ex: ['Count the hands', '6 children. Each has 2 hands. How many hands?', [
      ['kai', 'Count in twos, 6 times.', '2, 4, 6, 8, 10, 12'],
      ['jessie', 'There are 12 hands.', '6 twos = 12'],
    ]],
    wo: ['Count in twos, not ones', ['2, 3, 4, 5…', '2, 3, 4', 'added 1'], ['Each jump adds 2.', '2, 4, 6, 8'], 'Counting in twos *skips* a number.'],
  },
  'tb1b-c13-share': {
    ex: ['Share the stickers', 'Share 8 stickers equally between 2 friends.', [
      ['kai', 'Give one each, round and round.', '1, 1 → 2, 2 → 3, 3 → 4, 4'],
      ['jessie', 'Each friend gets 4.', '8 ÷ 2 = 4'],
    ]],
    wo: ['Equal means the same', ['5 for you, 3 for me. Shared!', '5 and 3', 'not equal'], ['Each must get the same number.', '4 and 4'], '*Equally* means each gets the same.'],
  },
  'tb1b-c13-group': {
    ex: ['How many plates?', '10 buns. 2 buns on each plate. How many plates?', [
      ['kai', 'Make groups of 2.', '2, 4, 6, 8, 10'],
      ['jessie', 'Count the groups: 5.', '10 ÷ 2 = 5'],
    ], 'We need *5* plates.'],
    wo: ['Count the groups, not the buns', ['2 on each plate. The answer is 2!', '2', 'that is each plate'], ['Count how many plates.', '5 plates'], 'The answer is the number of *groups*.'],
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
    wo: ['Noon splits the day', ['Bedtime at 9 is 9 a.m.!', '9 a.m.', 'that is morning'], ['Night is after noon.', '9 p.m.'], 'a.m. is *morning*. p.m. is *afternoon and night*.'],
  },
  'tb1b-c15-exchange': {
    ex: ['Coins for a dollar', 'How many 20¢ coins make $1?', [
      ['kai', '$1 is 100¢.', '$1 = 100¢'],
      ['jessie', 'Count in twenties to 100.', '20, 40, 60, 80, 100'],
    ], '*5* coins of 20¢ make $1.'],
    wo: ['Count the value, not the coins', ['3 coins is more than 1 coin!', '3 × 10¢ > 50¢', 'counted coins'], ['30¢ is less than 50¢.', '30¢ < 50¢'], 'Add up what the coins are *worth*.'],
  },
  'tb1b-c15-compare': {
    ex: ['Which costs more?', 'A toy costs $3. A book costs 80¢. Which costs more?', [
      ['kai', 'Change $3 to cents.', '$3 = 300¢'],
      ['jessie', '300¢ is more than 80¢.', '300¢ > 80¢'],
    ], 'The *toy* costs more.'],
  },
}
