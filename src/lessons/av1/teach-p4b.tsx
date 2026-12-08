import { Eq, chk, ex, exReal, exTrick, exWhy, rem, tw, wk, wo } from '../teach'
import type { AvTeachDeck } from './build'
import { type Pt } from './fig'
import { numLine, sq } from './figs-p4'
import { G, SH } from './figs-p5'
import { Col, Lines, Side, Table, Tag, bar, units } from './vis'

/** P4 teaching decks for chapters 5 to 8: fraction of a set, decimals, operations on decimals, area and perimeter. */

const W = 'none'
const part = (n: number, k: number, text = '', tone = 0): [number, string?, number?, boolean?][] =>
  Array.from({ length: n }, (_, i) => [1, i === Math.floor((k - 1) / 2) ? text : '', tone, i >= k])
/** Dots in rows of `per`, the first k filled. */
const dots = (n: number, per: number, k: number) => G({ w: per * 2, h: Math.ceil(n / per) * 2, paths: Array.from({ length: n }, (_, i) => { const x = (i % per) * 2 + 1, y = Math.floor(i / per) * 2 + 1; return { d: `M ${x - 0.7} ${y} A 0.7 0.7 0 1 0 ${x + 0.7} ${y} A 0.7 0.7 0 1 0 ${x - 0.7} ${y} Z`, fill: i < k ? SH : '#fff' } }) }, per * 1.6)
/** A tenths strip of 10 cells, k shaded. */
const tenths = (k: number) => G({ w: 10, h: 1.4, polys: Array.from({ length: 10 }, (_, i) => ({ pts: sq(i, 0, 1, 1.4), fill: i < k ? SH : '#fff' })) }, 14)

export const C5: AvTeachDeck[] = [
  {
    title: 'Fraction of a set',
    blurb: 'What a fraction of a group means, grouping, using units to find a part, and the rest of the set.',
    slides: [
      exReal('s-what', 'A fraction of a group', [
        ['12 cupcakes, 4 have cherries. 4 out of 12 is *4/12* of the set.', dots(12, 6, 4)],
        ['Put them in equal groups of 4: 3 groups, 1 group has cherries. So 4/12 = *1/3*.', <Eq>4/12 = 1/3</Eq>],
        ['The bottom is the number of equal groups. The top is how many of those groups we mean.'],
      ]),
      exWhy('s-units', 'Finding 3/8 of 40', [
        ['The bottom, 8, says cut 40 into *8 equal units*.', bar([['', units(8)]], [{ row: 0, from: 0, to: 8, text: '40', side: 'above' }])],
        ['1 unit = 40 ÷ 8 = 5. We want 3 units: 3 × 5 = 15.', <Lines lines={['8 units = 40', '1 unit = 5', '3 units = 15']} hi={2} />],
        ['Divide by the bottom, multiply by the top. Do it in that order and the numbers stay whole.'],
      ]),
      ex('s-rest', 'The rest of the set', [
        ['If 3/8 are red, the rest are 1 − 3/8 = 5/8. You can find the rest directly.', bar([['', [...part(3, 3, 'red 3/8', 1), ...part(5, 5, 'rest 5/8', 0)]]])],
        ['5/8 of 40 = 5 × 5 = 25. Check: 15 + 25 = 40.'],
      ]),
      ex('s-more', 'How many more?', [
        ['2/5 of the class are boys. Then 3/5 are girls. The girls are 1 unit more than the boys.', bar([['Boys', units(2, '', 1)], ['Girls', units(3, '', 0)]])],
        ['If the class has 35 pupils, 1 unit = 7, so there are *7 more girls*.'],
      ]),
      wk('s-wk', 'Fraction of a number', 'Mr Tan had 56 oranges. He sold 3/7 of them. How many did he have left?', [
        ['7 units = 56', ''],
        ['1 unit = 8', ''],
        ['Left = 4 units', '1 − 3/7 = 4/7.'],
        ['= 4 × 8 = 32', ''],
      ], '32 oranges', bar([['', [...part(3, 3, 'sold', 1), ...part(4, 4, 'left', 0)]]])),
      wo('s-wo', 'Divide by the bottom first', ['2/3 of 24 = 24 ÷ 2 × 3 = 36', 'more than the whole set'], ['2/3 of 24 = 24 ÷ 3 × 2 = 16'], 'A fraction smaller than 1 of a set must be smaller than the set. The bottom tells how many groups to cut into.'),
      rem('s-rem', 'Remember', [
        ['Bottom', 'Number of equal groups (units).'],
        ['Top', 'How many groups we want.'],
        ['Method', '÷ bottom, × top.'],
        ['The rest', '1 − the fraction.'],
      ]),
      chk('s-chk', [
        ['Find 5/6 of 42.', '35'],
        ['What fraction of 20 is 15? Give it in its simplest form.', '3/4'],
        ['3/5 of the 30 pens are blue. How many are not blue?', '12'],
      ]),
    ],
  },
  {
    title: 'Finding the whole',
    blurb: 'Working back from a part, a remainder or a difference, two fractions of one set, and a fraction with a fixed amount.',
    slides: [
      exWhy('w-part', 'From a part back to the whole', [
        ['3/4 of the pupils walk. That is 27 pupils. The 27 is *3 units*.', bar([['', [...part(3, 3, '27', 0), ...part(1, 0, '', 0)]]])],
        ['Find 1 unit, then all 4 units.', <Lines lines={['3 units = 27', '1 unit = 9', '4 units = 36']} hi={2} />],
      ]),
      ex('w-rem', 'From the remainder', [
        ['After spending 2/5 of her money, Mei had $36 left. What she has left is the rest: 3/5.', bar([['', [...part(2, 2, 'spent', 1), ...part(3, 3, '$36', 0)]]])],
        ['3 units = $36, so 1 unit = $12 and she had 5 units = $60 at first.'],
      ]),
      ex('w-diff', 'From a difference', [
        ['There are 3/7 as many boys as pupils. Girls are 4/7. There are 6 more girls than boys: the difference is *1 unit*.', bar([['Boys', units(3, '', 1)], ['Girls', units(4, '', 0)]])],
        ['1 unit = 6, so the whole class is 7 units = 42.'],
      ]),
      exTrick('w-two', 'Two fractions of one set', [
        ['1/4 are red and 1/3 are blue. Use a bottom both fit into: 12 units.', bar([['', [...part(3, 3, 'red', 1), ...part(4, 4, 'blue', 2), ...part(5, 5, 'rest', 0)]]])],
        ['Red = 3 units, blue = 4 units, the rest = 5 units. Now any number in the story matches some units.'],
      ]),
      wk('w-wk', 'A fraction and a fixed amount', 'Kumar gave 1/4 of his beads to his brother and 17 beads to his friend. He had 28 beads left. How many did he give his brother?', [
        ['After his brother, 3/4 of the beads were left', ''],
        ['3 units = 17 + 28 = 45', ''],
        ['1 unit = 15', ''],
        ['Brother got 1 unit = 15', ''],
      ], '15 beads', bar([['', [[1, 'brother', 1], [1.13, '17', 2], [1.87, '28', 0]]]])),
      tw('w-tw', 'Two ways: units or work back', 'Ann spent 1/3 of her money and then $20. She had $40 left. How much did she have at first?', ['Units', ['2 units = $20 + $40 = $60', '1 unit = $30', '3 units = $90']], ['Work backwards', ['Before the $20: $40 + $20 = $60', '$60 is 2/3 of her money', '1/3 = $30, whole = $90']], 'Both are the same steps. The bar shows which numbers go together.'),
      rem('w-rem2', 'Remember', [
        ['Part known', 'Match it to its units, find 1 unit.'],
        ['Left known', 'It is the rest: 1 − the fraction.'],
        ['Difference known', 'Count the units between the two bars.'],
        ['Two fractions', 'Use a common bottom for the units.'],
      ]),
      chk('w-chk', [
        ['2/3 of a number is 18. Find the number.', '27'],
        ['After selling 3/7 of her curry puffs, Mdm Rohana had 56 left. How many did she make?', '98', '4 units = 56'],
      ]),
    ],
  },
]

export const C6: AvTeachDeck[] = [
  {
    title: 'Decimals to 3 places',
    blurb: 'Tenths, hundredths and thousandths, the place value table, number lines, and comparing and ordering.',
    slides: [
      exWhy('d-tenths', 'Cutting the whole into tenths', [
        ['Cut 1 whole into 10 equal parts. Each part is 1 tenth, written *0.1*. Three parts are 0.3.', tenths(3)],
        ['Cut each tenth into 10 again: a *hundredth*, 0.01. Once more: a *thousandth*, 0.001.', <Lines lines={['1 ÷ 10 = 0.1', '0.1 ÷ 10 = 0.01', '0.01 ÷ 10 = 0.001']} hi={2} />],
        ['Every place to the right is worth a tenth of the place before, the same pattern as whole numbers.'],
      ]),
      ex('d-table', 'The place value table', [
        ['The decimal point sits just after the ones. Read 2.476 place by place.', <Table rows={[['Ones', '.', 'Tenths', 'Hundredths', 'Thousandths'], ['2', '.', '4', '7', '6']]} hi={[1]} />],
        ['The 7 is worth 7 hundredths, 0.07. Expanded form: 2.476 = 2 + 0.4 + 0.07 + 0.006.'],
        ['When there are no ones, write a 0 before the point: *0.4*, not .4. The zero shows where the point is.'],
      ]),
      ex('d-line', 'Decimals on a number line', [
        ['Count the steps between two labels and divide to find each step.', numLine(10, [[0, '3.2'], [10, '3.3']], [[7, 'P']], [5])],
        ['From 3.2 to 3.3 is 0.1, in 10 steps: each step is 0.01. P is 7 steps past 3.2, so P = 3.27.'],
      ]),
      exTrick('d-compare', 'Compare by lining up the points', [
        ['Write the numbers one under the other with the points lined up. Fill gaps with zeros so they have the same length.', <Lines lines={['4.506', '4.560', '4.065']} />],
        ['Then compare from the left, just like whole numbers: 4.560 > 4.506 > 4.065.'],
      ]),
      wo('d-wo', 'Longer is not bigger', ['0.125 > 0.5', 'it has more digits'], ['0.5 = 0.500 > 0.125'], 'Five tenths is half of the whole. 0.125 is only one eighth. Fill with zeros, then compare.'),
      rem('d-rem', 'Remember', [
        ['Places', 'Tenths 0.1, hundredths 0.01, thousandths 0.001.'],
        ['Leading zero', 'Write 0.4, not .4.'],
        ['Number line', 'Gap ÷ number of steps = each step.'],
        ['Compare', 'Line up the points, fill with zeros.'],
      ]),
      chk('d-chk', [
        ['What is the value of the 8 in 3.584?', '0.08'],
        ['Write 58 thousandths as a decimal.', '0.058'],
        ['Order from smallest: 0.7, 0.07, 0.707', '0.07, 0.7, 0.707'],
      ]),
    ],
  },
  {
    title: 'Decimals, fractions and rounding',
    blurb: 'Changing between decimals and fractions, and rounding to a whole number, 1 place and 2 places.',
    slides: [
      exWhy('df-toF', 'Decimals are fractions with 10, 100 or 1000 at the bottom', [
        ['Read the decimal in words and write what you say.', <Lines lines={['0.3 = 3 tenths = 3/10', '0.45 = 45 hundredths = 45/100', '0.045 = 45 thousandths = 45/1000']} />],
        ['Then simplify: 45/100 = 9/20.'],
      ]),
      exTrick('df-toD', 'Fractions to decimals', [
        ['Make the bottom 10, 100 or 1000 by multiplying top and bottom.', <Lines lines={['3/5 = 6/10 = 0.6', '9/20 = 45/100 = 0.45', '3/8 = 375/1000 = 0.375']} hi={1} />],
        ['Worth knowing by heart: 1/2 = 0.5, 1/4 = 0.25, 3/4 = 0.75, 1/5 = 0.2.', <Side><Tag big="1/2 = 0.5" /><Tag big="1/4 = 0.25" tone="#9fd3ff" /><Tag big="1/5 = 0.2" tone="#b7f0a0" /></Side>],
      ]),
      ex('df-round', 'Rounding decimals: look next door again', [
        ['Same rule as whole numbers. Find the place, look at the digit to its right.', <Table rows={[['Round 6.374 to', 'Look at', 'Answer'], ['the nearest whole number', '3', '6'], ['1 decimal place', '7', '6.4'], ['2 decimal places', '4', '6.37']]} />],
        ['Drop the digits after the rounding place. Do not replace them with zeros after the point.'],
      ]),
      ex('df-keep', 'Keep the zero you round to', [
        ['5.96 to 1 decimal place: the 9 rounds up and carries.', <Lines lines={['5.96 ≈ 6.0']} hi={0} />],
        ['Write *6.0*, not 6. The 0 shows the answer is correct to 1 decimal place.'],
      ]),
      wk('df-wk', 'Which numbers round to it?', 'A number with 2 decimal places rounds to 4.3. What is the smallest it can be?', [
        ['Numbers from 4.25 to 4.34 round to 4.3', ''],
        ['4.24 rounds down to 4.2', ''],
        ['Smallest = 4.25', ''],
      ], '4.25', numLine(10, [[0, '4.25'], [5, '4.3'], [10, '4.35']], [], [5])),
      rem('df-rem', 'Remember', [
        ['To a fraction', 'Say it: 0.45 = 45 hundredths = 45/100.'],
        ['To a decimal', 'Make the bottom 10, 100 or 1000.'],
        ['Round', 'Next door 5 or more: up.'],
        ['1 d.p.', 'Keep 1 digit after the point, even a 0.'],
      ]),
      chk('df-chk', [
        ['Write 0.36 as a fraction in its simplest form.', '9/25'],
        ['Write 3 9/20 as a decimal.', '3.45'],
        ['Round 12.951 to 1 decimal place.', '13.0'],
      ]),
    ],
  },
]

export const C7: AvTeachDeck[] = [
  {
    title: 'Adding, subtracting, multiplying and dividing decimals',
    blurb: 'Lining up the points, renaming, multiplying and dividing by a 1-digit number, and rounding answers.',
    slides: [
      exWhy('o-line', 'Line up the points', [
        ['Add tenths to tenths and hundredths to hundredths. Lining up the decimal points lines up the places.', <Table rows={[['', '1', '2', '.', '4', '0'], ['−', '', '5', '.', '8', '6'], ['', '', '6', '.', '5', '4']]} hi={[2]} />],
        ['Fill missing places with zeros first: 12.4 becomes 12.40. Then rename exactly as with whole numbers.'],
      ]),
      ex('o-mul', 'Multiplying by a 1-digit number', [
        ['Multiply as if there were no point, then put the point back: the answer has the same number of decimal places.', <Lines lines={['586 × 7 = 4102', '5.86 has 2 decimal places', '5.86 × 7 = 41.02']} hi={2} />],
        ['Estimate to check: 5.86 is about 6, and 6 × 7 = 42. 41.02 is close.'],
      ]),
      ex('o-div', 'Dividing by a 1-digit number', [
        ['Divide as usual. The point in the answer goes straight above the point in the number.', <Lines lines={['7.32 ÷ 6', '7 ÷ 6 = 1 r 1', '13 tenths ÷ 6 = 2 r 1', '12 hundredths ÷ 6 = 2', '= 1.22']} hi={4} />],
        ['If there is a remainder at the end, write extra zeros and keep going: 7 ÷ 4 = 7.00 ÷ 4 = 1.75.'],
      ]),
      exTrick('o-round', 'Rounding an answer', [
        ['To give an answer to 2 decimal places, divide to *3* places, then round.', <Lines lines={['20 ÷ 7 = 2.857…', '2.857 ≈ 2.86']} hi={1} />],
        ['One extra place is all you need: it is the "next door" digit that decides.'],
      ]),
      wo('o-wo', 'Point in the wrong place', ['3.4 + 2.15 = 2.49', 'lined up the last digits'], ['3.40 + 2.15 = 5.55'], 'Line up the points, not the right-hand ends. A quick estimate, 3 + 2 = 5, catches the slip.'),
      rem('o-rem', 'Remember', [
        ['+ and −', 'Line up the points, fill with zeros.'],
        ['×', 'Same number of decimal places as the decimal.'],
        ['÷', 'Point straight above the point. Add zeros to keep dividing.'],
        ['Rounding', 'Work one place further, then round.'],
      ]),
      chk('o-chk', [
        ['Find 15.6 − 8.47.', '7.13'],
        ['Find 3.08 × 9.', '27.72'],
        ['Find 5 ÷ 3 to 1 decimal place.', '1.7', '1.66… ≈ 1.7'],
      ]),
    ],
  },
  {
    title: 'Decimal word problems',
    blurb: 'Money and measures, spending then sharing, two kinds of items, before and after, and buying in packs.',
    slides: [
      exReal('p-money', 'Money is a 2-place decimal', [
        ['$14.35 is 14 dollars and 35 cents. Cents are hundredths of a dollar.', <Side><Tag big="$14.35" small="14 dollars 35 cents" /><Tag big="$0.05" small="5 cents" tone="#9fd3ff" /></Side>],
        ['Always write money answers with 2 decimal places: $25.90, not $25.9.'],
      ]),
      ex('p-share', 'Spend first, then share', [
        ['Do the steps in the order the story happens. Work out what is left, then share it.', <Lines lines={['$36.40 − $5.80 = $30.60', '$30.60 ÷ 4 = $7.65']} hi={1} />],
      ]),
      ex('p-two', 'Two kinds of items', [
        ['3 pens at $1.25 and 2 files at $2.40. Find each kind’s cost, then add.', <Lines lines={['3 × $1.25 = $3.75', '2 × $2.40 = $4.80', '$3.75 + $4.80 = $8.55']} hi={2} />],
      ]),
      exTrick('p-packs', 'Buying in packs', [
        ['A pack of 4 juice boxes costs $3.60. One box costs $1.15. What is the cheapest way to buy 9?', <Lines lines={['2 packs + 1 single', '= 2 × $3.60 + $1.15', '= $8.35']} hi={2} />],
        ['Buy as many packs as you can, then singles for the rest. Check: 1 box in a pack costs $0.90, cheaper than $1.15.'],
      ]),
      wk('p-wk', 'Times as long', 'A pail holds 5 times as much water as a jug. The pail and 4 jugs hold 10.35 ℓ altogether. How much does the pail hold?', [
        ['Jug = 1 unit, pail = 5 units', ''],
        ['5 + 4 = 9 units = 10.35 ℓ', ''],
        ['1 unit = 10.35 ÷ 9 = 1.15 ℓ', ''],
        ['Pail = 5 × 1.15 = 5.75 ℓ', ''],
      ], '5.75 ℓ'),
      rem('p-rem', 'Remember', [
        ['Money', 'Always 2 decimal places.'],
        ['Order', 'Follow the story: spend, then share.'],
        ['Two kinds', 'Each kind’s cost, then add.'],
        ['Packs', 'Packs first, singles for the rest.'],
      ]),
      chk('p-chk', [
        ['Jun Kai spent $14.35. That was $2.80 more than Amira. How much did they spend altogether?', '$25.90'],
        ['5 erasers cost $3.75. How much is 1 eraser?', '$0.75'],
      ]),
    ],
  },
]

export const C8: AvTeachDeck[] = [
  {
    title: 'Area and perimeter of rectangles',
    blurb: 'What perimeter and area measure, the formulas, finding a missing side, and the same wire bent two ways.',
    slides: [
      exReal('a-what', 'Fence or carpet?', [
        ['*Perimeter* is the distance round the edge: the fence. *Area* is the space inside: the carpet.', G({ w: 12, h: 7, polys: [{ pts: sq(0, 0, 12, 7), fill: SH }], dims: [{ a: [0, 0], b: [12, 0], text: '12 m', off: 1 }, { a: [12, 0], b: [12, 7], text: '7 m', off: 1 }] }, 14)],
        ['Perimeter is in m or cm. Area counts squares, so it is in *m²* or *cm²*.', <Lines lines={['Perimeter = 12 + 7 + 12 + 7 = 38 m', 'Area = 12 × 7 = 84 m²']} hi={1} />],
      ]),
      exWhy('a-why', 'Why area is length × breadth', [
        ['A rectangle 5 cm by 3 cm holds 3 rows of 5 one-centimetre squares.', G({ w: 5, h: 3, polys: Array.from({ length: 15 }, (_, k) => ({ pts: sq(k % 5, Math.floor(k / 5), 1, 1), fill: k % 2 ? '#fff' : SH })) }, 12)],
        ['3 rows of 5 is 3 × 5 = 15 squares, so the area is 15 cm².', <Eq>Area = length × breadth</Eq>],
      ]),
      ex('a-back', 'Working backwards', [
        ['Area 52 m², length 13 m: breadth = area ÷ length.', <Lines lines={['Breadth = 52 ÷ 13', '= 4 m']} hi={1} />],
        ['Perimeter 360 cm, breadth 70 cm: half the perimeter is one length + one breadth.', <Lines lines={['Length + breadth = 360 ÷ 2 = 180', 'Length = 180 − 70 = 110 cm']} hi={1} />],
        ['Square: side = perimeter ÷ 4. From the area, find the number that times itself gives it: 36 = 6 × 6.'],
      ]),
      exTrick('a-wire', 'Same wire, new shape', [
        ['When a wire is bent into a new shape, its *length* stays the same, so the perimeter stays the same.', <Lines lines={['Square side 15 cm: wire = 60 cm', 'Rectangle: length + breadth = 30 cm', 'Length = 2 units, breadth = 1 unit']} hi={1} />],
        ['3 units = 30, 1 unit = 10. The rectangle is 20 cm by 10 cm. Its area changes, its perimeter does not.'],
      ]),
      wo('a-wo', 'Perimeter is not area', ['Perimeter of 6 cm by 4 cm = 24 cm', 'that is 6 × 4, the area'], ['Perimeter = 6 + 4 + 6 + 4 = 20 cm', 'Area = 6 × 4 = 24 cm²'], 'Perimeter adds all 4 sides. Area multiplies. The unit tells you which: cm or cm².'),
      rem('a-rem', 'Remember', [
        ['Perimeter', 'Add all the sides. Rectangle: 2 × (length + breadth).'],
        ['Area', 'Length × breadth, in square units.'],
        ['Back', 'Breadth = area ÷ length, or half perimeter − length.'],
        ['Wire', 'Bent again: same perimeter.'],
      ]),
      chk('a-chk', [
        ['A square has a perimeter of 84 cm. Find its side.', '21 cm'],
        ['A rectangle has a perimeter of 34 cm and a length of 11 cm. Find its area.', '66 cm²', 'Breadth = 17 − 11 = 6'],
        ['A square has an area of 81 cm². Find its perimeter.', '36 cm'],
      ]),
    ],
  },
  {
    title: 'Composite figures',
    blurb: 'Cutting figures into rectangles, missing sides, perimeter shortcuts, cut-outs, identical pieces and borders.',
    slides: [
      ex('cf-cut', 'Cut into rectangles', [
        ['An L-shape is two rectangles. Draw one line to split it, find each area, then add.', G({ w: 15, h: 13, polys: [{ pts: [[0, 0], [15, 0], [15, 6], [7, 6], [7, 13], [0, 13]], fill: SH }], segs: [{ a: [0, 6], b: [7, 6], dash: true }], dims: [{ a: [0, 0], b: [15, 0], text: '15 cm', off: 1 }, { a: [15, 0], b: [15, 6], text: '6 cm', off: 1 }, { a: [7, 13], b: [0, 13], text: '7 cm', off: 1 }, { a: [0, 13], b: [0, 0], text: '13 cm', off: 1 }] }, 14)],
        ['Top: 15 × 6 = 90. Bottom: 7 × 7 = 49. Total = 139 cm².', <Lines lines={['15 × 6 = 90', '7 × (13 − 6) = 49', '90 + 49 = 139 cm²']} hi={2} />],
      ]),
      exTrick('cf-sides', 'Missing sides: opposite edges match', [
        ['In a figure with only right angles, all the *across* edges at the top match all the across edges at the bottom. The same for the up-and-down edges.', <Lines lines={['Top: 15', 'Bottom: 7 + 8 = 15']} />],
        ['So the missing piece is the big side minus the small one: 15 − 7 = 8.'],
      ]),
      exWhy('cf-push', 'Push the corners out', [
        ['For an L-shape, push the inside corner out to make a full rectangle. The edges move but their lengths stay the same.', G({ w: 15, h: 13, polys: [{ pts: [[0, 0], [15, 0], [15, 6], [7, 6], [7, 13], [0, 13]], fill: W }, { pts: [[7, 6], [15, 6], [15, 13], [7, 13]], fill: W, dash: true }] }, 13)],
        ['So the perimeter of the L equals the perimeter of the full rectangle: 2 × (15 + 13) = 56 cm. A notch cut *into* a side adds its two inside edges.'],
      ]),
      ex('cf-same', 'Figures from identical pieces', [
        ['6 identical squares of area 81 cm²: each side is 9 cm. Count the sides round the outside.', G({ w: 12, h: 6, polys: [[0, 0], [3, 0], [6, 0], [3, 3], [6, 3], [9, 3]].map(([x, y]) => ({ pts: sq(x, y, 3, 3), fill: SH })) }, 14)],
        ['12 sides round the outside: 12 × 9 = 108 cm.'],
        ['For identical rectangles, look for where lengths line up with breadths: 1 length = 3 breadths is a units model.'],
      ]),
      ex('cf-border', 'Paths and borders: take away', [
        ['Card 22 cm by 17 cm with a photo 16 cm by 11 cm in the middle. The border is what is left.', G({ w: 22, h: 17, polys: [{ pts: sq(0, 0, 22, 17), fill: SH }, { pts: sq(3, 3, 16, 11), fill: '#fff' }] }, 14)],
        ['Big area − small area: 22 × 17 − 16 × 11 = 374 − 176 = 198 cm².'],
        ['A path 2 m wide inside the edge takes 2 m off *each* end: the inner rectangle is 4 m shorter each way.'],
      ]),
      wk('cf-wk', 'Four rectangles round a square', '4 identical tiles 10 cm long are placed round a grey square of side 6 cm to make a big square. Find the breadth of a tile.', [
        ['Each side of the big square = 1 length + 1 breadth', ''],
        ['The grey side = length − breadth', ''],
        ['Breadth = 10 − 6 = 4 cm', ''],
      ], '4 cm'),
      rem('cf-rem', 'Remember', [
        ['Area', 'Cut into rectangles, add. Or big − cut-out.'],
        ['Missing side', 'Opposite edges add up to the same.'],
        ['Perimeter', 'Push corners out; notches add their inside edges.'],
        ['Border', 'Width comes off both ends.'],
      ]),
      chk('cf-chk', [
        ['A rectangle 20 cm by 13 cm has a 4 cm square cut from one corner. Find the area left.', '244 cm²'],
        ['A garden 30 m by 18 m has a 2 m path inside its edge. Find the area of the grass.', '364 m²', '26 × 14'],
      ]),
    ],
  },
]

