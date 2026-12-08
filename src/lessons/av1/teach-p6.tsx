import { Eq, chk, ex, exReal, exTrick, exWhy, rem, tw, wk, wo } from '../teach'
import type { AvTeachDeck } from './build'
import { C5, C6, C7, C8 } from './teach-p6b'
import { Col, Lines, Side, Table, Tag, bar, units } from './vis'

/** P6 teaching decks for chapters 1 to 4: dividing fractions, percentage, ratio, algebra. */

/** n equal parts with the first k shaded, the rest left open. */
const part = (n: number, k: number, text = '', tone = 0): [number, string?, number?, boolean?][] =>
  Array.from({ length: n }, (_, i) => [1, i === Math.floor((k - 1) / 2) ? text : '', tone, i >= k])

const C1: AvTeachDeck[] = [
  {
    title: 'Dividing fractions',
    blurb: 'Sharing a fraction, asking "how many fit?", why we flip and multiply, and word problems with a remainder.',
    slides: [
      exReal('d-share', 'Sharing a fraction equally', [
        ['3/4 of a pizza is shared equally by 3 friends. Each friend gets *one* of the quarters.', bar([['', part(4, 3)]])],
        ['Sharing by 3 is the same as taking *1/3* of it.', <Lines lines={['3/4 ÷ 3', '= 3/4 × 1/3', '= 1/4']} hi={2} />],
        ['When the top does not share evenly, cut every piece smaller. 2/5 ÷ 4 means 1/4 of 2/5.', <Lines lines={['2/5 ÷ 4', '= 2/5 × 1/4', '= 2/20', '= 1/10']} hi={3} />],
      ]),
      exWhy('d-fit', 'Dividing by a fraction asks "how many fit?"', [
        ['6 ÷ 2 asks how many 2s fit into 6. In the same way, 3 ÷ 1/4 asks *how many quarters fit into 3*.', bar([['', [...part(4, 4, ''), ...part(4, 4, '', 1), ...part(4, 4, '', 2)]]])],
        ['Each whole holds 4 quarters, so 3 wholes hold 3 × 4 = 12 quarters.', <Lines lines={['3 ÷ 1/4', '= 3 × 4', '= 12']} hi={2} />],
        ['The answer is *bigger* than 3. Dividing by a number smaller than 1 always gives a bigger answer, because many small pieces fit.'],
      ]),
      exWhy('d-flip', 'Why we flip and multiply', [
        ['3 ÷ 3/4: first count the quarters in 3. That is 3 × 4 = 12 quarters.', <Lines lines={['3 × 4 = 12 quarters']} />],
        ['Each group needs *3* quarters, so the number of groups is 12 ÷ 3 = 4.', <Lines lines={['12 ÷ 3 = 4']} />],
        ['Multiplying by 4 then dividing by 3 is the same as multiplying by *4/3*. That is the flip.', <Eq>3 ÷ 3/4 = 3 × 4/3 = 4</Eq>],
      ]),
      exTrick('d-kcf', 'Keep, change, flip', [
        ['Keep the first fraction. Change ÷ to ×. Flip the second fraction upside down.', <Lines lines={['5/6 ÷ 2/3', '= 5/6 × 3/2', '= 15/12', '= 1 1/4']} hi={1} />],
        ['Only the fraction *after* the ÷ sign is flipped. The first one never moves.'],
        ['Simplify before you multiply when a top and a bottom share a factor. 6 and 3 share 3.', <Lines lines={['5/6 × 3/2', '= 5/2 × 1/2', '= 5/4']} hi={2} />],
      ]),
      wk('d-wk1', 'A whole number divided by a fraction', 'Find 8 ÷ 2/5.', [
        ['8 ÷ 2/5 = 8 × 5/2', 'Keep, change, flip.'],
        ['= 40/2', ''],
        ['= 20', 'Check: 20 lots of 2/5 make 8.'],
      ], '20'),
      tw('d-two', 'Two ways to divide fractions', 'Find 3/4 ÷ 3/8.', ['Same denominator', ['3/4 = 6/8', '6/8 ÷ 3/8 = 6 ÷ 3', '= 2']], ['Flip and multiply', ['3/4 ÷ 3/8 = 3/4 × 8/3', '= 24/12', '= 2']], 'Once the bottoms match, just divide the tops: 6 eighths ÷ 3 eighths = 2. Flip and multiply works every time.'),
      wk('d-wk2', 'How many glasses?', 'A jug holds 4 ℓ of juice. Each glass holds 2/7 ℓ. How many glasses can be filled?', [
        ['4 ÷ 2/7 = 4 × 7/2', 'How many 2/7 fit into 4.'],
        ['= 28/2', ''],
        ['= 14', ''],
      ], '14 glasses'),
      wk('d-wk3', 'A remainder in a fraction problem', 'A ribbon is 5 m long. It is cut into pieces of 3/4 m. How many pieces can be cut, and how much ribbon is left?', [
        ['5 ÷ 3/4 = 5 × 4/3', ''],
        ['= 20/3', ''],
        ['= 6 2/3', 'Only whole pieces count.'],
        ['6 pieces use 6 × 3/4 = 4 1/2 m', ''],
        ['Left = 5 − 4 1/2 = 1/2 m', 'Not 2/3 m: the 2/3 is 2/3 of a piece.'],
      ], '6 pieces, 1/2 m left'),
      wo('d-wo', 'Flip the right fraction', ['2/3 ÷ 4/5 = 3/2 × 4/5', 'flipped the first fraction'], ['2/3 ÷ 4/5 = 2/3 × 5/4', 'flip the one you divide by'], 'You are asking how many 4/5 fit into 2/3, so it is 4/5 that turns over.'),
      rem('d-rem', 'Remember', [
        ['Fraction ÷ whole', 'Share it: multiply by 1 over the whole number.'],
        ['÷ a fraction', 'How many of these fit? Keep, change, flip.'],
        ['Bigger answer', 'Dividing by less than 1 gives more than you started with.'],
        ['Remainders', 'Turn the leftover part of a group back into the real amount.'],
      ]),
      chk('d-chk', [
        ['Find 4/5 ÷ 2.', '2/5', '4/5 × 1/2'],
        ['Find 6 ÷ 3/8.', '16', '6 × 8/3'],
        ['Find 5/9 ÷ 5/6.', '2/3', '5/9 × 6/5 = 30/45'],
      ]),
    ],
  },
]

const C2: AvTeachDeck[] = [
  {
    title: 'Percentage: finding the whole',
    blurb: 'Working back from a part to 100%, the 1% step, and remainder problems in percentage.',
    slides: [
      ex('p-one', 'Go through 1%', [
        ['If you know any percentage, find *1%* first. Then any other percentage is easy.', <Lines lines={['30% = 120', '1% = 120 ÷ 30 = 4', '100% = 4 × 100 = 400']} hi={2} />],
        ['When the numbers are friendly, jump to 10% instead. 30% is 3 lots of 10%.', <Lines lines={['30% = 120', '10% = 40', '100% = 400']} hi={2} />],
      ]),
      exWhy('p-bar', 'A percentage bar', [
        ['Draw the whole as 100%, cut into ten 10% blocks. 40% of the pupils are boys and there are 36 boys.', bar([['Pupils', [[4, '40% = 36', 0], [6, '60%', 1]]]])],
        ['4 blocks = 36, so 1 block = 9, and the whole bar of 10 blocks is 90 pupils.', <Lines lines={['40% = 36', '10% = 9', '100% = 90']} hi={2} />],
      ]),
      wk('p-wk1', 'Finding the whole', 'Mei spent 35% of her money and had $78 left. How much did she have at first?', [
        ['Left = 100% − 35% = 65%', 'Match the money to the right percentage.'],
        ['65% = $78', ''],
        ['1% = $78 ÷ 65 = $1.20', ''],
        ['100% = $120', ''],
      ], '$120'),
      ex('p-rem', 'Percentage of the remainder', [
        ['"25% of the remainder" is 25% of what is *left*, not of the whole.', bar([['Money', [[4, 'spent 40%', 0], [6, 'left 60%', 1, true]]]])],
        ['25% of the 60% left is 1/4 × 60% = *15%* of the whole.', <Lines lines={['25% of 60%', '= 1/4 × 60%', '= 15% of the whole']} hi={2} />],
      ]),
      wk('p-wk2', 'Spending in two steps', 'Raj spent 40% of his money on a game and 25% of the remainder on a book. He had $72 left. How much did he have at first?', [
        ['Remainder = 60%', ''],
        ['Book = 25% × 60% = 15%', '25% of the remainder.'],
        ['Left = 60% − 15% = 45%', ''],
        ['45% = $72', ''],
        ['1% = $1.60', ''],
        ['100% = $160', ''],
      ], '$160'),
      exTrick('p-flip', 'Swap the order when it helps', [
        ['8% of 50 is the same as 50% of 8. Percent is a multiplication, so the numbers can swap.', <Eq>8% of 50 = 50% of 8 = 4</Eq>],
        ['Use whichever way is easier to work out in your head.'],
      ]),
      wo('p-wo', 'Percentage of what?', ['25% of $200 = $50 left', 'used the whole instead of the remainder'], ['25% of the remainder', 'find the remainder first'], 'Read every "of". The amount after "of" is the 100% for that step.'),
      rem('p-rem2', 'Remember', [
        ['1% step', 'Divide by the percentage, then multiply by 100.'],
        ['Match', 'Put the amount beside the percentage it really is.'],
        ['Remainder', 'Work out what is left before taking a percentage of it.'],
      ]),
      chk('p-chk', [
        ['20% of a number is 46. Find the number.', '230', '46 ÷ 20 × 100'],
        ['She spent 30% and had $56 left. How much at first?', '$80', '70% = $56'],
      ]),
    ],
  },
  {
    title: 'Percentage change, discount and GST',
    blurb: 'Increase and decrease, why we always divide by the starting value, and discount followed by GST.',
    slides: [
      exWhy('c-start', 'Change is compared with the start', [
        ['A price goes from $40 to $50. The change is $10. As a percentage, we compare it with the *starting* price.', <Lines lines={['Change = $50 − $40 = $10', 'Change ÷ start = 10/40', '= 25%']} hi={2} />],
        ['Going back from $50 to $40 is also a $10 change, but now the start is $50, so it is *20%*. Same change, different starting point.', <Lines lines={['10/50 = 20%']} />],
      ]),
      ex('c-new', 'After an increase or a decrease', [
        ['Up by 20%: the new amount is 100% + 20% = *120%* of the old.', bar([['Old', [[5, '100%', 0]]], ['New', [[5, '100%', 0], [1, '20%', 1]]]])],
        ['Down by 20%: the new amount is 100% − 20% = *80%* of the old.', bar([['Old', [[5, '100%', 0]]], ['New', [[4, '80%', 0], [1, '', 0, true]]]])],
      ]),
      wk('c-wk1', 'Finding the usual price', 'After a 15% discount, a bag costs $68. What was its usual price?', [
        ['Paid = 100% − 15% = 85%', ''],
        ['85% = $68', ''],
        ['1% = $0.80', ''],
        ['100% = $80', ''],
      ], '$80'),
      ex('c-gst', 'Discount first, then GST', [
        ['GST of 9% is added to the price you actually pay, which is the price *after* the discount.', <Lines lines={['Usual price $200', 'After 10% discount: 90% × $200 = $180', 'With 9% GST: 109% × $180 = $196.20']} hi={2} />],
        ['Two separate steps, each with its own 100%. Never add or subtract the percentages directly.'],
      ]),
      wk('c-wk2', 'Working back through GST', 'Mrs Lee paid $163.50 for a fan, including 9% GST. The price before GST was after a 25% discount. Find the usual price.', [
        ['109% = $163.50', 'Undo the GST first.'],
        ['1% = $1.50', ''],
        ['Discounted price = 100% = $150', ''],
        ['75% of usual price = $150', 'Then undo the discount.'],
        ['1% = $2', ''],
        ['Usual price = $200', ''],
      ], '$200'),
      wo('c-wo', 'Percentages on different wholes', ['20% off then 20% back on = same price', 'the 100% changed'], ['$100 → $80 → $96', '20% of $80 is only $16'], 'After the first change, the new amount is the 100% for the next step.'),
      rem('c-rem', 'Remember', [
        ['Change', 'Percentage change = change ÷ starting value × 100%.'],
        ['Increase', 'New = (100% + increase) of the old.'],
        ['Decrease', 'New = (100% − decrease) of the old.'],
        ['Discount then GST', 'Two steps, each on its own whole.'],
      ]),
      chk('c-chk', [
        ['A price rises from $25 to $30. Find the percentage increase.', '20%', '5/25'],
        ['After a 40% discount a toy costs $27. Find the usual price.', '$45', '60% = $27'],
      ]),
    ],
  },
]

const C3: AvTeachDeck[] = [
  {
    title: 'Ratio, fractions and changing ratios',
    blurb: 'Units in a ratio, ratio as a fraction, and the three kinds of change: one side stays, the total stays, or the difference stays.',
    slides: [
      ex('r-units', 'A ratio counts units', [
        ['Boys : girls = 3 : 5 means for every 3 units of boys there are 5 units of girls, all the same size.', bar([['Boys', units(3)], ['Girls', units(5, '', 1)]])],
        ['Then the fractions follow straight from the units: boys are 3/8 of the children and girls are 5/8.', <Lines lines={['Total = 3 + 5 = 8 units', 'Boys = 3/8 of all']} hi={1} />],
      ]),
      wk('r-wk1', 'From a ratio to an amount', 'The ratio of red beads to blue beads is 4 : 7. There are 132 beads. How many blue beads are there?', [
        ['11 units = 132', '4 + 7 = 11 units.'],
        ['1 unit = 12', ''],
        ['Blue = 7 × 12 = 84', ''],
      ], '84'),
      exTrick('r-stay', 'Find what does not change', [
        ['In a changing-ratio problem, first ask: *what stays the same?* That quantity gets the same number of units before and after.', <Table rows={[['What happens', 'What stays'], ['Only one person gives or gets', 'The other one'], ['A gives to B', 'The total'], ['Both get the same amount', 'The difference']]} />],
      ]),
      wk('r-wk2', 'One side stays the same', 'Ali and Ben had stickers in the ratio 2 : 3. Ali bought 30 more and the ratio became 4 : 3. How many did Ben have?', [
        ['Ben did not change', 'His units are 3 both times.'],
        ['Before 2 : 3 and after 4 : 3', 'Already the same for Ben.'],
        ['Ali grew 4 − 2 = 2 units', ''],
        ['2 units = 30', ''],
        ['1 unit = 15', ''],
        ['Ben = 3 × 15 = 45', ''],
      ], '45'),
      wk('r-wk3', 'The total stays the same', 'Kim and Lin had money in the ratio 5 : 3. Kim gave Lin $20 and the ratio became 1 : 1. How much did Kim have at first?', [
        ['Total stays: 5 + 3 = 8 and 1 + 1 = 2', ''],
        ['Make the totals equal: 1 : 1 = 4 : 4', '2 × 4 = 8.'],
        ['Kim went from 5 units to 4 units', ''],
        ['1 unit = $20', ''],
        ['Kim at first = 5 × $20 = $100', ''],
      ], '$100'),
      wk('r-wk4', 'The difference stays the same', 'Sam is 4 years old and his father is 32. In how many years will the father be 3 times as old as Sam?', [
        ['Difference = 32 − 4 = 28 years', 'It never changes.'],
        ['Later Sam : father = 1 : 3', 'Difference 2 units.'],
        ['2 units = 28', ''],
        ['1 unit = 14 (Sam then)', ''],
        ['Years from now = 14 − 4 = 10', ''],
      ], '10 years'),
      exWhy('r-why', 'Why the units must match', [
        ['A unit in "2 : 3" and a unit in "4 : 3" are only the same size if the unchanged part has the *same number of units* in both.', bar([['Before', [[2, 'Ali'], [3, 'Ben', 1]]], ['After', [[4, 'Ali'], [3, 'Ben', 1]]]])],
        ['If they do not match, multiply one ratio to make them match. Then the units can be compared.'],
      ]),
      wo('r-wo', 'Equal units first', ['5 : 3 → 1 : 1, so 4 units = $20', 'compared units of different sizes'], ['1 : 1 = 4 : 4 first', 'then 5 − 4 = 1 unit = $20'], 'Make the unchanged quantity the same number of units before you compare.'),
      rem('r-rem', 'Remember', [
        ['Ratio', 'Units of the same size. Total units give the fractions.'],
        ['One side changes', 'The other side keeps its units.'],
        ['Giving between two', 'The total keeps its units.'],
        ['Both change equally', 'The difference keeps its units.'],
      ]),
      chk('r-chk', [
        ['Cats : dogs = 2 : 5. There are 28 animals. How many dogs?', '20', '7 units = 28'],
        ['A : B = 3 : 1. A gives B 10 and it becomes 1 : 1. How much did A have?', '30', '3 : 1 and 2 : 2'],
      ]),
    ],
  },
]

const C4: AvTeachDeck[] = [
  {
    title: 'Algebra: letters for numbers',
    blurb: 'Expressions, collecting like terms, putting in a value, and writing an expression from a story.',
    slides: [
      ex('a-letter', 'A letter stands for a number', [
        ['A box holds *n* pencils. We do not know n yet, but we can still write about it.', <Table rows={[['Words', 'Expression'], ['3 more than n', 'n + 3'], ['5 fewer than n', 'n − 5'], ['4 times n', '4n'], ['n shared by 2', 'n/2']]} />],
        ['4n means 4 × n. We leave out the × sign and write the number first.'],
      ]),
      ex('a-like', 'Collecting like terms', [
        ['3k + 2k is 3 boxes of k and 2 more boxes of k: *5k* altogether.', bar([['', [...units(3, 'k'), ...units(2, 'k', 1)]]])],
        ['Letters and plain numbers cannot be mixed. Collect each kind on its own.', <Lines lines={['7m + 5 − 2m + 3', '= 7m − 2m + 5 + 3', '= 5m + 8']} hi={2} />],
      ]),
      exTrick('a-fruit', 'Treat letters like fruit', [
        ['Think of m as mangoes. 7 mangoes and 5 pears, take away 2 mangoes, add 3 pears: 5 mangoes and 8 pears.', <Lines lines={['7m + 5p − 2m + 3p', '= 5m + 8p']} hi={1} />],
        ['You never add mangoes to pears. The same goes for m and a plain number.'],
      ]),
      wk('a-wk1', 'Putting in a value', 'Find the value of 3y − 4 when y = 9.', [
        ['3y − 4 = 3 × 9 − 4', 'Replace y with 9.'],
        ['= 27 − 4', 'Multiply first.'],
        ['= 23', ''],
      ], '23'),
      wk('a-wk2', 'A fraction with a letter', 'Find the value of (2p)/3 + 5 when p = 12.', [
        ['(2 × 12)/3 + 5 = 24 ÷ 3 + 5', ''],
        ['= 8 + 5', ''],
        ['= 13', ''],
      ], '13'),
      wk('a-wk3', 'Writing an expression', 'Ken has x stamps. Ann has 3 times as many as Ken. Ben has 7 fewer than Ann. How many stamps do the three have altogether?', [
        ['Ann = 3x', ''],
        ['Ben = 3x − 7', ''],
        ['Total = x + 3x + 3x − 7', ''],
        ['= (7x − 7) stamps', ''],
      ], '(7x − 7) stamps'),
      exReal('a-solve', 'Finding the letter', [
        ['A perimeter of 9k + 6 is 60 cm. What is k? Undo the steps in reverse order.', <Lines lines={['9k + 6 = 60', '9k = 54', 'k = 6']} hi={2} />],
        ['Check by putting it back: 9 × 6 + 6 = 60. ✓'],
      ]),
      wo('a-wo', 'Multiply before adding', ['2 + 3n when n = 4 → 5 × 4 = 20', 'added first'], ['2 + 3 × 4 = 2 + 12 = 14', '3n means 3 × n'], 'The number stuck to the letter multiplies it. Do that before any adding.'),
      rem('a-rem', 'Remember', [
        ['4n', '4 × n. Number first, no × sign.'],
        ['Like terms', 'Collect letters with letters, numbers with numbers.'],
        ['Value', 'Replace the letter, then follow the order of operations.'],
      ]),
      chk('a-chk', [
        ['Simplify 8w + 3 − 5w.', '3w + 3'],
        ['Find 4h + 7 when h = 6.', '31', '24 + 7'],
        ['n/5 − 2 when n = 35.', '5', '7 − 2'],
      ]),
    ],
  },
]

export const TEACH: Record<number, AvTeachDeck[]> = { 1: C1, 2: C2, 3: C3, 4: C4, 5: C5, 6: C6, 7: C7, 8: C8 }
void [Col, Side, Tag]
