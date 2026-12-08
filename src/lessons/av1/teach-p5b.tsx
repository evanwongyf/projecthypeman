import { Eq, chk, ex, exReal, exTrick, exWhy, rem, tw, wk, wo } from '../teach'
import { PVChart } from '../p4'
import type { AvTeachDeck } from './build'
import { Grid } from './fig'
import { Col, Lines, Side, Table, Tag, bar, units } from './vis'

/** P5 teaching decks for chapters 2 to 5: fractions, decimals and units, percentage, rate. */

/** n equal parts with the first k shaded, the rest left open. */
const part = (n: number, k: number, text = '', tone = 0): [number, string?, number?, boolean?][] =>
  Array.from({ length: n }, (_, i) => [1, i === Math.floor((k - 1) / 2) ? text : '', tone, i >= k])

const DEC = [3, 2, 1, 0, -1, -2, -3]

export const C2: AvTeachDeck[] = [
  {
    title: 'Adding and subtracting fractions',
    blurb: 'Why the pieces must be the same size, finding a common denominator fast, mixed numbers, and renaming a whole when we subtract.',
    slides: [
      exWhy('f-same', 'Only same-size pieces can be added', [
        ['1/3 of a bar and 1/4 of the same bar are *different-sized* pieces. "1 piece + 1 piece = 2 pieces" means nothing when the pieces differ.', <Col>{bar([['1/3', part(3, 1)], ['1/4', part(4, 1, '', 1)]])}</Col>],
        ['So we cut both bars into pieces of the *same size*. Twelfths fit both: 1/3 = 4/12 and 1/4 = 3/12.', <Col>{bar([['1/3', part(12, 4)], ['1/4', part(12, 3, '', 1)]])}</Col>],
        ['Now the pieces match, and we can count them: 4 twelfths + 3 twelfths = *7 twelfths*.', <Eq>1/3 + 1/4 = 4/12 + 3/12 = 7/12</Eq>],
        ['Fractions with the same denominator are *like* fractions. Different denominators are *unlike*. We must make unlike fractions like before we add or subtract.'],
      ]),
      exTrick('f-lcm', 'Finding the common denominator fast', [
        ['Say the *bigger* denominator’s times table, and stop at the first number the smaller one goes into.', <Lines lines={['4 and 6', '6, 12 ✓', 'common denominator: 12']} hi={1} />],
        ['If the smaller denominator already goes into the bigger one, the bigger one *is* the common denominator.', <Lines lines={['3 and 9', '9 ✓', 'common denominator: 9']} hi={1} />],
        ['If they share no factor at all, just *multiply* them.', <Lines lines={['5 and 7', '5 × 7 = 35', 'common denominator: 35']} hi={1} />],
        ['Whatever we do to the bottom, we do to the top. That keeps the fraction the *same size*.', <Eq>2/5 = (2 × 7)/(5 × 7) = 14/35</Eq>],
      ]),
      wk('f-addwk', 'Adding unlike fractions', 'Find 3/4 + 1/6.', [
        ['Common denominator: 12', '6, 12: and 4 goes into 12.'],
        ['3/4 = 9/12', 'Multiply top and bottom by 3.'],
        ['1/6 = 2/12', 'Multiply top and bottom by 2.'],
        ['9/12 + 2/12 = 11/12', 'Add the tops. The bottom stays 12.'],
      ], '11/12'),
      wk('f-subwk', 'Subtracting unlike fractions', 'Find 7/8 − 1/3.', [
        ['Common denominator: 24', '8, 16, 24: and 3 goes into 24.'],
        ['7/8 = 21/24', 'Multiply top and bottom by 3.'],
        ['1/3 = 8/24', 'Multiply top and bottom by 8.'],
        ['21/24 − 8/24 = 13/24', 'Subtract the tops.'],
      ], '13/24'),
      ex('f-simp', 'Simplest form', [
        ['An answer is in *simplest form* when no number except 1 divides both the top and the bottom.', <Eq>18/24 = 3/4</Eq>],
        ['Divide top and bottom by the *biggest* number that goes into both. For 18 and 24 that is 6.', <Lines lines={['18 ÷ 6 = 3', '24 ÷ 6 = 4']} />],
        ['Cannot see the biggest one? Divide by 2, then by 3, and keep going until nothing more works. You get there in a few steps.', <Lines lines={['18/24', '= 9/12', '= 3/4']} hi={2} />],
      ]),
      exTrick('f-mixed', 'Mixed numbers and improper fractions', [
        ['3 2/5 means 3 wholes and 2 fifths. Each whole is 5 fifths, so 3 wholes are *15 fifths*.', bar([['', [[5, '1'], [5, '1'], [5, '1'], ...part(5, 2, '', 1)]]])],
        ['The trick: *bottom times whole, plus top*. The bottom stays the same.', <Eq>3 2/5 = (5 × 3 + 2)/5 = 17/5</Eq>],
        ['Going back, divide: 17 ÷ 5 = 3 remainder 2. The quotient is the whole number and the remainder is the new top.', <Eq>17/5 = 3 2/5</Eq>],
      ]),
      wk('f-addmix', 'Adding mixed numbers', 'Find 2 3/4 + 1 2/3.', [
        ['2 + 1 = 3', 'Add the wholes first.'],
        ['3/4 + 2/3 = 9/12 + 8/12', 'Common denominator 12.'],
        ['= 17/12', 'Add the tops.'],
        ['= 1 5/12', '17 twelfths is more than a whole.'],
        ['3 + 1 5/12 = 4 5/12', 'Put the wholes back together.'],
      ], '4 5/12'),
      wo('f-borrow', 'Not enough to take away? Rename a whole', ['4 1/6 − 1 1/2 = 3 2/6', 'took 1/6 from 3/6, the wrong way round'], ['4 1/6 = 3 7/6, and 3 7/6 − 1 3/6 = 2 4/6 = 2 2/3', <Eq>4 1/6 = 3 + 6/6 + 1/6 = 3 7/6</Eq>], 'After the common denominator, 1/6 is smaller than 3/6. So break *one whole* into 6 sixths first: 4 1/6 becomes 3 7/6. Now there is enough to take away.'),
      rem('f-rem1', 'Remember', [
        ['Same-size pieces', 'Make the denominators the same before adding or subtracting.'],
        ['Common denominator', 'Count up the bigger times table until the smaller one fits.'],
        ['Top and bottom', 'Multiply or divide both by the same number.'],
        ['Mixed numbers', 'Bottom times whole, plus top.'],
        ['Renaming', 'Not enough to subtract? Turn one whole into a fraction.'],
      ]),
      chk('f-chk1', [
        ['Find 2/3 + 1/5.', '13/15', '10/15 + 3/15'],
        ['Find 5/6 − 3/4.', '1/12', '10/12 − 9/12'],
        ['Write 23/6 as a mixed number.', '3 5/6', '23 ÷ 6 = 3 remainder 5'],
        ['Find 3 1/4 − 1 2/3.', '1 7/12', '3 3/12 − 1 8/12 = 2 15/12 − 1 8/12'],
      ]),
    ],
  },
  {
    title: 'Multiplying fractions and fraction problems',
    blurb: 'A fraction times a whole number, "of" means times, cancelling first, division as a fraction, and remainder problems with bar models.',
    slides: [
      ex('f-xwhole', 'A fraction times a whole number', [
        ['3 × 2/5 means three lots of 2/5. Count the fifths: 2 + 2 + 2 = 6 fifths.', bar([['', [...part(5, 2), ...part(5, 2), ...part(5, 2)]]])],
        ['So we multiply the *top* by the whole number. The size of each piece, the bottom, does not change.', <Eq>3 × 2/5 = 6/5 = 1 1/5</Eq>],
      ]),
      exWhy('f-of', '"Of" means multiply', [
        ['What is 1/2 of 3/4? Shade 3/4 of a square first.', <Grid c={4} r={2} on={[0, 1, 2, 4, 5, 6]} cell={36} />],
        ['Now take half of the shaded part: one row of it. That is 3 small squares out of 8.', <Grid c={4} r={2} on={[0, 1, 2]} cell={36} />],
        ['1/2 of 3/4 = 3/8. Notice 1 × 3 = 3 on top and 2 × 4 = 8 at the bottom. "Of" works like *×*.', <Eq>1/2 × 3/4 = (1 × 3)/(2 × 4) = 3/8</Eq>],
        ['The rule: *top times top, bottom times bottom*. Then simplify.', <Eq>2/3 × 4/5 = 8/15</Eq>],
      ]),
      exTrick('f-cancel', 'Cancel before you multiply', [
        ['6/7 × 14/9 gives big numbers: 84/63. Simplifying that is slow.', <Eq>6/7 × 14/9 = 84/63</Eq>],
        ['Instead, divide *any top* and *any bottom* by the same number first. 6 and 9 share 3. 14 and 7 share 7.', <Lines lines={['6 ÷ 3 = 2, 9 ÷ 3 = 3', '14 ÷ 7 = 2, 7 ÷ 7 = 1']} />],
        ['Now multiply small numbers: 2/1 × 2/3 = 4/3 = 1 1/3. Same answer, much less work.', <Eq>2/1 × 2/3 = 4/3 = 1 1/3</Eq>],
      ]),
      tw('f-mixwhole', 'A mixed number times a whole number', 'Find 1 3/4 × 6.', ['Split it', ['1 × 6 = 6', '3/4 × 6 = 18/4 = 4 1/2', '6 + 4 1/2 = 10 1/2']], ['Improper fraction', ['1 3/4 = 7/4', '7/4 × 6 = 42/4', '= 10 1/2']], 'Splitting is easy in your head. The improper fraction always works, even for harder numbers.'),
      exReal('f-share', 'Division gives a fraction', [
        ['Share 7 pizzas equally among 3 friends. Each gets 2 whole pizzas, and the last pizza is cut into thirds.', <Side><Tag big="7 ÷ 3" small="7 pizzas, 3 friends" /><Tag big="2 1/3" small="each" tone="#7fd3ff" /></Side>],
        ['Any division can be written as a fraction: the number being shared on top, the number of shares underneath.', <Eq>7 ÷ 3 = 7/3 = 2 1/3</Eq>],
      ]),
      ex('f-ofqty', 'A fraction of a quantity', [
        ['3/8 of 40 kg: the bottom tells us to cut 40 into *8 equal units*.', bar([['', units(8, '', 0)]], [{ row: 0, from: 0, to: 8, text: '40 kg', side: 'above' }])],
        ['1 unit = 40 ÷ 8 = 5 kg. We want 3 units, so 3 × 5 = *15 kg*.', <Col>{bar([['', [...part(8, 3, '?', 1)]]], [{ row: 0, from: 0, to: 8, text: '40 kg', side: 'above' }])}<Lines lines={['8 units = 40 kg', '1 unit = 40 ÷ 8 = 5 kg', '3 units = 3 × 5 = 15 kg']} hi={2} /></Col>],
        ['Divide by the bottom, multiply by the top.', <Eq>3/8 × 40 = 15</Eq>],
      ]),
      wk('f-remwk', 'A fraction of the remainder', 'Mei had $96. She spent 3/8 of it on a bag and 1/3 of the remainder on shoes. How much did she have left?', [
        ['Bag = 3/8 × $96 = $36', 'First the bag.'],
        ['Remainder = $96 − $36 = $60', 'What is left after the bag.'],
        ['Shoes = 1/3 × $60 = $20', '1/3 of the *remainder*, not of $96.'],
        ['Left = $60 − $20 = $40', ''],
      ], '$40', bar([['', [[3, 'bag', 1], [5, '', 0]]]], [{ row: 0, from: 3, to: 8, text: 'remainder $60', side: 'above' }])),
      wo('f-remwo', 'Of the whole, or of what is left?', ['3/8 + 1/3 of all the money', 'treats both fractions as parts of $96'], ['1/3 of the 5/8 that was left', <Eq>1/3 × 5/8 = 5/24</Eq>], 'Read the words "of the remainder". The second fraction is a fraction of what was *left*, so it is a smaller piece than it looks.'),
      rem('f-rem2', 'Remember', [
        ['× whole number', 'Multiply the top only.'],
        ['× fraction', 'Top times top, bottom times bottom. "Of" means ×.'],
        ['Cancel first', 'Any top with any bottom, by the same number.'],
        ['Division', 'a ÷ b = a/b.'],
        ['Of a quantity', 'Divide by the bottom, multiply by the top.'],
      ]),
      chk('f-chk2', [
        ['Find 4 × 3/10.', '1 1/5', '12/10 = 1 2/10'],
        ['Find 5/6 × 9/10.', '3/4', 'Cancel 5 with 10 and 9 with 6.'],
        ['Share 11 m of rope among 4 children. How long is each piece?', '2 3/4 m', '11 ÷ 4 = 11/4'],
        ['Find 2/7 of 63.', '18', '63 ÷ 7 × 2'],
      ]),
    ],
  },
]

export const C3: AvTeachDeck[] = [
  {
    title: 'Decimals × and ÷ by 10, 100 and 1000',
    blurb: 'Why the digits move, not the point, how many places they move, and the mistakes that come from "adding a zero".',
    slides: [
      ex('d-pv', 'Decimals on the place value chart', [
        ['Places to the right of the ones are *tenths*, *hundredths* and *thousandths*. 2.465 has 2 ones, 4 tenths, 6 hundredths and 5 thousandths.', <PVChart n="2.465" places={DEC} />],
        ['Each place is still 10 times the place on its right, on both sides of the point.', <Eq>10 thousandths = 1 hundredth</Eq>],
      ]),
      exWhy('d-x10', 'Multiplying by 10 moves every digit one place left', [
        ['3.47 × 10: every part becomes 10 times bigger. 3 ones become 3 tens. 4 tenths become 4 ones. 7 hundredths become 7 tenths.', <PVChart n="3.47" places={DEC} />],
        ['So every digit shifts *one place to the left*. The decimal point stays where it is.', <PVChart n="34.7" places={DEC} />],
        ['× 100 shifts two places, and × 1000 shifts three. Count the zeros: that is how many places.', <Lines lines={['3.47 × 10 = 34.7', '3.47 × 100 = 347', '3.47 × 1000 = 3470']} />],
      ]),
      ex('d-div', 'Dividing moves the digits right', [
        ['÷ 10 makes every part 10 times smaller, so every digit shifts *one place to the right*.', <Lines lines={['56.2 ÷ 10 = 5.62', '56.2 ÷ 100 = 0.562', '56.2 ÷ 1000 = 0.0562']} hi={1} />],
        ['When the digits run out, fill the empty places with zeros, and always write the 0 before the point.', <PVChart n="0.0562" places={DEC} />],
      ]),
      exTrick('d-trick', 'Bigger or smaller?', [
        ['Before moving anything, ask: should the answer be *bigger* or *smaller*? × makes it bigger, so the digits go left. ÷ makes it smaller, so they go right.', <Side><Tag big="× 100" small="bigger: 2 places left" /><Tag big="÷ 100" small="smaller: 2 places right" tone="#7fd3ff" /></Side>],
        ['× 40 is × 4 then × 10. ÷ 300 is ÷ 3 then ÷ 100. Split off the 10, 100 or 1000.', <Lines lines={['0.26 × 40', '= 0.26 × 4 × 10', '= 1.04 × 10 = 10.4']} hi={2} />],
      ]),
      wo('d-zero', '"Just add a zero" does not work for decimals', ['2.5 × 10 = 2.50', 'adds a zero, but 2.50 is still 2.5'], ['2.5 × 10 = 25', <PVChart n="25" places={[1, 0, -1]} />], 'Adding a zero only works for whole numbers. Think of the digits moving one place left and the answer is never wrong.'),
      wk('d-wk', 'Splitting off the 100', 'Find 8.4 ÷ 700.', [
        ['8.4 ÷ 7 = 1.2', 'Divide by 7 first.'],
        ['1.2 ÷ 100 = 0.012', 'Then ÷ 100: two places right.'],
      ], '0.012'),
      rem('d-rem1', 'Remember', [
        ['× 10, 100, 1000', 'Digits move 1, 2, 3 places left.'],
        ['÷ 10, 100, 1000', 'Digits move 1, 2, 3 places right.'],
        ['Check', 'Should the answer be bigger or smaller?'],
        ['× 40, ÷ 300', 'Split off the 10 or 100.'],
      ]),
      chk('d-chk1', [
        ['Find 0.385 × 100.', '38.5'],
        ['Find 4.2 ÷ 1000.', '0.0042'],
        ['Find 1.6 × 30.', '48', '1.6 × 3 × 10'],
      ]),
    ],
  },
  {
    title: 'Converting units',
    blurb: 'The three families of units, the conversion number in each, and decimals in measurements and money.',
    slides: [
      ex('u-families', 'Three families, one idea', [
        ['Length, mass and volume each have a big unit and a small unit. In each family the big unit is *1000* small units.', <Table rows={[['Family', 'Big unit', 'Small unit'], ['Length', '1 km', '1000 m'], ['Mass', '1 kg', '1000 g'], ['Volume', '1 ℓ', '1000 ml']]} />],
        ['Length has one more pair to know: 1 m = 100 cm.', <Eq>1 m = 100 cm</Eq>],
      ]),
      exTrick('u-trick', 'Big to small multiply, small to big divide', [
        ['Changing to a *smaller* unit means *more* of them, so multiply. Changing to a *bigger* unit means *fewer*, so divide.', <Side><Tag big="km → m" small="× 1000" /><Tag big="m → km" small="÷ 1000" tone="#7fd3ff" /></Side>],
        ['3.6 km to metres: smaller unit, so more of them. 3.6 × 1000 = 3600 m.', <Eq>3.6 km = 3600 m</Eq>],
        ['450 g to kilograms: bigger unit, so fewer. 450 ÷ 1000 = 0.45 kg.', <Eq>450 g = 0.45 kg</Eq>],
      ]),
      ex('u-mixed', 'Mixed units to a decimal', [
        ['5 kg 80 g in kilograms: keep the 5 kg and change only the 80 g.', <Lines lines={['80 g = 80 ÷ 1000 kg', '= 0.08 kg', '5 kg 80 g = 5.08 kg']} hi={2} />],
        ['Careful with the zero. 80 g is 0.08 kg, not 0.8 kg. 0.8 kg would be 800 g.', <PVChart n="5.080" places={[0, -1, -2, -3]} highlight={-2} />],
      ]),
      ex('u-split', 'A decimal to mixed units', [
        ['2.35 m in metres and centimetres: the whole number part stays as metres.', <Lines lines={['0.35 m = 0.35 × 100 cm', '= 35 cm', '2.35 m = 2 m 35 cm']} hi={2} />],
        ['Money works the same way: $4.05 is 4 dollars and 5 cents, because 1 dollar = 100 cents.', <Eq>$4.05 = 405 cents</Eq>],
      ]),
      wk('u-wk', 'Converting in a word problem', 'A jug holds 1.8 ℓ of juice. Ahmad pours out 650 ml. How much juice is left, in litres?', [
        ['650 ml = 0.65 ℓ', 'Change to the unit the answer asks for.'],
        ['1.8 − 0.65 = 1.15', 'Line up the decimal points.'],
      ], '1.15 ℓ'),
      rem('u-rem', 'Remember', [
        ['1000', 'km and m, kg and g, ℓ and ml.'],
        ['100', 'm and cm, dollars and cents.'],
        ['Big → small', 'Multiply.'],
        ['Small → big', 'Divide.'],
        ['Same units', 'Change everything to one unit before you add or subtract.'],
      ]),
      chk('u-chk', [
        ['Write 2.07 km in metres.', '2070 m'],
        ['Write 3 ℓ 40 ml in litres.', '3.04 ℓ'],
        ['Write 6.5 kg in kilograms and grams.', '6 kg 500 g'],
      ]),
    ],
  },
]

export const C4: AvTeachDeck[] = [
  {
    title: 'What percentage means',
    blurb: 'Out of 100, linking percentages to fractions and decimals, a percentage of a quantity, and one quantity as a percentage of another.',
    slides: [
      ex('p-what', 'Per cent means out of 100', [
        ['*Per cent* means "out of every hundred". 37% means 37 out of 100.', <Grid c={10} r={10} on={(i, j) => i * 10 + j < 37} cell={14} />],
        ['So a percentage is a fraction with 100 at the bottom, and also a decimal in hundredths.', <Eq>37% = 37/100 = 0.37</Eq>],
        ['100% is the whole thing. 50% is half. 25% is a quarter.', <Side><Tag big="50%" small="1/2" /><Tag big="25%" small="1/4" tone="#7fd3ff" /><Tag big="10%" small="1/10" tone="#9be38a" /></Side>],
      ]),
      ex('p-frac', 'A fraction to a percentage', [
        ['Make the bottom 100 if you can: 7/20 = 35/100 = 35%.', <Eq>7/20 = (7 × 5)/(20 × 5) = 35/100 = 35%</Eq>],
        ['Or multiply the fraction by 100%. This always works.', <Eq>3/8 × 100% = 37.5%</Eq>],
      ]),
      exTrick('p-10', 'Build from 10% and 1%', [
        ['10% is one tenth: divide by 10. 1% is one hundredth: divide by 100.', <Lines lines={['10% of 360 = 36', '1% of 360 = 3.6']} />],
        ['Any percentage can be built from those. 35% = 10% + 10% + 10% + 5%, and 5% is half of 10%.', <Lines lines={['30% of 360 = 3 × 36 = 108', '5% of 360 = 18', '35% of 360 = 108 + 18 = 126']} hi={2} />],
      ]),
      ex('p-ofqty', 'A percentage of a quantity', [
        ['24% of 450: write the percentage as a fraction out of 100, then multiply.', <Eq>24/100 × 450 = 108</Eq>],
        ['Or think in units: 100% is 450, so 1% is 4.5, and 24% is 24 × 4.5 = 108.', <Lines lines={['100% → 450', '1% → 4.5', '24% → 108']} hi={2} />],
      ]),
      ex('p-asof', 'One quantity as a percentage of another', [
        ['18 of the 40 pupils walk to school. What percentage walk? Make a fraction: the *part* over the *whole*.', <Eq>18/40 × 100% = 45%</Eq>],
        ['The whole is the thing after "of" or "out of". Getting part and whole the wrong way round gives answers over 100%.', <Side><Tag big="part" small="18 who walk" /><Tag big="whole" small="40 pupils" tone="#7fd3ff" /></Side>],
      ]),
      wk('p-left', 'What is left as a percentage', 'A baker made 250 buns and sold 70% of them. How many buns were left?', [
        ['100% − 70% = 30%', 'The percentage left.'],
        ['30% of 250 = 30/100 × 250', ''],
        ['= 75', ''],
      ], '75 buns'),
      rem('p-rem1', 'Remember', [
        ['%', 'Out of 100: 37% = 37/100 = 0.37.'],
        ['Fraction to %', 'Multiply by 100%.'],
        ['10% and 1%', 'Divide by 10 and by 100, then build.'],
        ['As a %', 'Part ÷ whole × 100%.'],
      ]),
      chk('p-chk1', [
        ['Write 0.08 as a percentage.', '8%'],
        ['Find 15% of 260.', '39', '10% = 26, 5% = 13'],
        ['12 out of 48 marbles are red. What percentage is red?', '25%', '12/48 = 1/4'],
      ]),
    ],
  },
  {
    title: 'Discount, GST and interest',
    blurb: 'Money in real life: a discount takes a percentage off, GST and interest add a percentage on.',
    slides: [
      exReal('p-disc', 'Discount: a percentage off', [
        ['A $80 bag is on sale at 25% off. The *discount* is 25% of the usual price.', <Lines lines={['Discount = 25% of $80', '= $20']} />],
        ['The *sale price* is what you pay: the usual price minus the discount.', <Lines lines={['Sale price = $80 − $20', '= $60']} hi={1} />],
        ['Shortcut: 25% off means you pay 75%. 75% of $80 = $60 in one step.', bar([['', [[3, 'pay 75%', 0], [1, '25%', 1]]]], [{ row: 0, from: 0, to: 4, text: '$80', side: 'above' }])],
      ]),
      exReal('p-gst', 'GST: a percentage on', [
        ['GST is a tax added to the price. At 9%, a $200 phone costs 9% more.', <Lines lines={['GST = 9% of $200', '= $18', 'Price with GST = $218']} hi={2} />],
        ['Shortcut: with 9% GST you pay 109% of the price.', <Eq>109/100 × 200 = 218</Eq>],
      ]),
      exReal('p-int', 'Interest: the bank pays you', [
        ['Money kept in a bank earns *interest*. At 2% a year, $5000 earns 2% of $5000 in one year.', <Lines lines={['Interest = 2% of $5000', '= $100', 'After 1 year: $5100']} hi={2} />],
      ]),
      exTrick('p-sign', 'Off or on?', [
        ['Discount takes off, so the answer is *less* than the price. GST and interest add on, so the answer is *more*.', <Side><Tag big="discount" small="price − %" /><Tag big="GST, interest" small="price + %" tone="#7fd3ff" /></Side>],
        ['A quick check catches most slips: is my answer smaller or bigger than the price I started with?'],
      ]),
      wk('p-both', 'Discount then GST', 'A fan costs $150. It is sold at 20% off, and then 9% GST is added. How much does it cost?', [
        ['Sale price = 80% of $150 = $120', 'Pay 80% after 20% off.'],
        ['GST = 9% of $120 = $10.80', 'GST is on the price you actually pay.'],
        ['$120 + $10.80 = $130.80', ''],
      ], '$130.80'),
      wo('p-wo', 'The percentage of which amount?', ['GST on $150 = $13.50', 'used the price before the discount'], ['GST on $120 = $10.80', 'the price after the discount'], 'Each percentage is worked out on the amount at *that step*. After the discount the price is $120, so the GST is on $120.'),
      rem('p-rem2', 'Remember', [
        ['Discount', 'Sale price = price − discount.'],
        ['GST', 'Price with GST = price + GST.'],
        ['Interest', 'Amount = money saved + interest.'],
        ['Order', 'Each percentage is on the amount at that step.'],
      ]),
      chk('p-chk2', [
        ['A $60 shirt has 15% off. What is the sale price?', '$51', '85% of $60'],
        ['A $400 bike plus 9% GST costs how much?', '$436'],
        ['$3000 earns 3% interest a year. How much interest after 1 year?', '$90'],
      ]),
    ],
  },
]

export const C5: AvTeachDeck[] = [
  {
    title: 'Rate',
    blurb: 'An amount for each one unit, the three rate questions, money and time rates, and comparing value for money.',
    slides: [
      exReal('r-what', 'A rate is an amount for each one', [
        ['A tap fills 8 litres *per minute*. A printer prints 30 pages *per minute*. Pears cost $2 *per kg*. Each is an amount for *one* of something.', <Side><Tag big="8 ℓ/min" small="litres each minute" /><Tag big="$2/kg" small="dollars each kg" tone="#7fd3ff" /></Side>],
        ['Write the rate with both units, like 8 ℓ/min. The unit tells you what is being counted and what it is "per".'],
      ]),
      exTrick('r-triangle', 'The three rate questions', [
        ['Every rate question links three things: the *rate*, the *number of units*, and the *total*.', <Table rows={[['Find', 'Do'], ['Total', 'rate × number of units'], ['Rate', 'total ÷ number of units'], ['Number of units', 'total ÷ rate']]} />],
        ['Ask "for one, or for all?" Going from one to all, multiply. Going from all to one, divide.', <Lines lines={['1 min → 8 ℓ', '6 min → 6 × 8 = 48 ℓ']} hi={1} />],
      ]),
      ex('r-unitary', 'Find one first', [
        ['5 bags of rice cost $40. How much do 8 bags cost? First find *one* bag.', <Lines lines={['5 bags → $40', '1 bag → $40 ÷ 5 = $8', '8 bags → 8 × $8 = $64']} hi={1} />],
        ['This is the *unitary method*. Line up the matching amounts and go through 1.'],
      ]),
      wk('r-time', 'A rate with time', 'A machine fills 4 bottles in 3 minutes. How many bottles can it fill in 45 minutes?', [
        ['45 ÷ 3 = 15', 'How many lots of 3 minutes are in 45 minutes.'],
        ['15 × 4 = 60', 'Each lot fills 4 bottles.'],
      ], '60 bottles'),
      ex('r-charge', 'Charges in steps', [
        ['Parking: $1.50 for the first hour, then $0.70 for every 30 minutes *or part of it*.', <Table rows={[['Time', 'Charge'], ['First hour', '$1.50'], ['Each extra 30 min or part', '$0.70']]} />],
        ['2 h 10 min: the first hour, then 1 h 10 min more. That is 2 half-hours and a part of one, so 3 charges.', <Lines lines={['First hour: $1.50', '3 × $0.70 = $2.10', 'Total: $1.50 + $2.10 = $3.60']} hi={2} />],
        ['"Or part of it" means any part of a block is charged as a *whole* block.'],
      ]),
      exReal('r-value', 'Which is better value?', [
        ['600 g of cereal for $4.20, or 1 kg for $6.50. Compare the price of the *same amount*.', <Lines lines={['600 g: $4.20 ÷ 6 = $0.70 per 100 g', '1 kg: $6.50 ÷ 10 = $0.65 per 100 g']} />],
        ['The 1 kg box costs less for each 100 g, so it is the *better value*.'],
      ]),
      wo('r-wo', 'Multiply or divide?', ['30 pages per minute, 240 pages: 30 × 240', 'the answer is far too big'], ['240 ÷ 30 = 8 minutes', 'total ÷ rate = number of units'], 'Say the units out loud: pages ÷ pages per minute gives *minutes*. If the units do not make sense, the operation is wrong.'),
      rem('r-rem', 'Remember', [
        ['Rate', 'An amount for one unit: ℓ/min, $/kg.'],
        ['Total', 'Rate × number of units.'],
        ['Rate', 'Total ÷ number of units.'],
        ['Units', 'Total ÷ rate.'],
        ['Part of a block', 'Charged as a whole block.'],
      ]),
      chk('r-chk', [
        ['A tap fills 12 ℓ per minute. How long to fill 180 ℓ?', '15 min'],
        ['3 kg of pears cost $7.50. What do 5 kg cost?', '$12.50', '1 kg costs $2.50'],
        ['A car uses 6 ℓ of petrol for every 100 km. How much for 350 km?', '21 ℓ', '3.5 × 6'],
      ]),
    ],
  },
]
