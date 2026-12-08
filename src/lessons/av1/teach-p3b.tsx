import { Eq, chk, ex, exReal, exTrick, exWhy, rem, tw, wk, wo } from '../teach'
import type { AvTeachDeck } from './build'
import { beaker, cellShape, clock, coins, dial, digital, fig, notes, ruler } from './figs-p3'
import { Lines, Side, Table, Tag, bar } from './vis'

/** P3 teaching decks for chapters 5 to 8: money, length, mass and volume, time, area and perimeter. */

export const C5: AvTeachDeck[] = [
  {
    title: 'Dollars and cents',
    blurb: 'Writing money in decimal notation, changing between dollars and cents, comparing amounts and counting coins and notes.',
    slides: [
      exWhy('mo-100', '100 cents make 1 dollar', [
        ['The dot in $9.08 splits whole dollars from cents. On the left: 9 dollars. On the right: always *two* digits of cents.', <Side><Tag big="$9" small="dollars" /><Tag big=".08" small="8 cents" tone="#9fd3ff" /></Side>],
        ['Two digits because cents only go up to 99. 8 cents is written .08, not .8.'],
      ]),
      exTrick('mo-move', 'Dollars to cents: × 100', [
        ['$7.05 in cents: 7 dollars is 700 cents, plus 5 cents.', <Lines lines={['$7.05 = 700¢ + 5¢', '= 705¢']} hi={1} />],
        ['Cents to dollars: the last two digits are the cents. 3090¢ = $30.90, 260¢ = $2.60, 44¢ = $0.44.'],
      ]),
      ex('mo-count', 'Counting coins and notes', [
        ['Count the notes first, biggest first, then the coins.', <Side>{notes([10, 2, 2])}{coins([20, 20, 20])}</Side>],
        ['$10 + $2 + $2 = $14 and 20¢ + 20¢ + 20¢ = 60¢. Altogether $14.60.'],
      ]),
      ex('mo-cmp', 'Comparing amounts', [
        ['Compare the dollars first. If they match, compare the cents.', <Table rows={[['Amount', 'Dollars', 'Cents'], ['$4.40', '4', '40'], ['$4.04', '4', '04'], ['$0.44', '0', '44']]} hi={[2]} />],
        ['Order from smallest: $0.44, $4.04, $4.40.'],
      ]),
      wo('mo-wo', 'One cent digit is not enough', ['$3 and 5 cents = $3.5'], ['$3 and 5 cents = $3.05'], '$3.5 would mean $3 and 50 cents. Cents always take two places.'),
      rem('mo-rem', 'Remember', [
        ['Dot', 'Dollars on the left, two digits of cents on the right.'],
        ['Convert', '$1 = 100¢.'],
        ['Compare', 'Dollars first, then cents.'],
      ]),
      chk('mo-chk', [
        ['Write $6.30 in cents.', '630¢'],
        ['Write 1205¢ in dollars and cents.', '$12.05'],
        ['Which is greater, $5.09 or $5.90?', '$5.90'],
      ]),
    ],
  },
  {
    title: 'Money word problems',
    blurb: 'Adding and subtracting money, change from a note, and two-step problems with a model.',
    slides: [
      ex('mw-add', 'Adding money: line up the dots', [
        ['Write the amounts with the dots in a column, then add as usual. Cents carry into dollars at 100.', <Lines lines={['  $14.25', '+ $ 6.80', '= $21.05']} hi={2} />],
        ['Or add dollars and cents apart: $20 and 105¢, which is $21.05.'],
      ]),
      exTrick('mw-change', 'Change: count up from the price', [
        ['Paid $10 for $5.80. Count up: $5.80 → $6 is 20¢, $6 → $10 is $4. Change: $4.20.', <Lines lines={['$5.80 + $0.20 = $6', '$6 + $4 = $10', 'Change = $4.20']} hi={2} />],
        ['This is how a cashier counts change into your hand.'],
      ]),
      exReal('mw-real', 'Money at the hawker centre', [
        ['A plate of chicken rice is $4.50 and soya bean milk is $1.30. Paying with $10 is a two-step problem: first the cost, then the change.', <Lines lines={['Cost: $4.50 + $1.30 = $5.80', 'Change: $10 − $5.80 = $4.20']} hi={1} />],
      ]),
      wk('mw-wk', 'What is left', 'Nadia had $35. She bought a dress for $18.90 and a hairclip for $4.65. How much was left?', [
        ['', '', bar([['$35', [[5, '$18.90', 0], [1.4, '$4.65', 1], [2.6, '?', 2, true]]]])],
        ['Spent: $18.90 + $4.65 = $23.55', ''],
        ['Left: $35 − $23.55 = $11.45', ''],
      ], '$11.45'),
      tw('mw-tw', 'Two ways to subtract $12.35 from $30', 'Find $30 − $12.35.', ['Columns', ['$30.00 − $12.35', '= $17.65']], ['Count up', ['$12.35 → $13: 65¢', '$13 → $30: $17', '$17 + 65¢ = $17.65']], 'Counting up avoids regrouping across the zeros in $30.00.'),
      rem('mw-rem', 'Remember', [
        ['Line up', 'Dots in one column.'],
        ['Change', 'Count up from the price to the note.'],
        ['Two steps', 'Cost first, then what is left.'],
      ]),
      chk('mw-chk', [
        ['$6.75 + $1.80', '$8.55'],
        ['A fan costs $56.30. Mrs Ng has $40. How much more does she need?', '$16.30'],
      ]),
    ],
  },
]

export const C6: AvTeachDeck[] = [
  {
    title: 'Units of length, mass and volume',
    blurb: 'km and m, m and cm, kg and g, ℓ and ml; changing between units and choosing the right one.',
    slides: [
      exWhy('un-1000', 'Big unit = 1000 small units', [
        ['Three pairs work the same way: 1 km = 1000 m, 1 kg = 1000 g, 1 ℓ = 1000 ml. Only m and cm use 100.', <Table rows={[['Big', 'Small', ''], ['1 km', '1000 m', 'length'], ['1 m', '100 cm', 'length'], ['1 kg', '1000 g', 'mass'], ['1 ℓ', '1000 ml', 'volume']]} hi={[1]} />],
        ['"Kilo" means a thousand, which is why kilometre and kilogram both have 1000.'],
      ]),
      ex('un-to', 'Compound units to one unit', [
        ['3 ℓ 75 ml: change the ℓ to ml, then add the ml.', <Lines lines={['3 ℓ = 3000 ml', '3000 ml + 75 ml = 3075 ml']} hi={1} />],
        ['4 m 6 cm = 400 cm + 6 cm = 406 cm. Watch the zero: 6 cm is not 60 cm.'],
      ]),
      ex('un-from', 'One unit to compound units', [
        ['6250 g: every 1000 g is 1 kg. 6250 g = 6000 g + 250 g = 6 kg 250 g.'],
        ['3040 m = 3 km 40 m. The leftover is 40 m, not 400 m.'],
      ]),
      exReal('un-choose', 'Which unit fits?', [
        ['Long distances in km (Singapore to Johor). A room in m. A pencil in cm.'],
        ['Heavy things in kg (a bag of rice), light things in g (an apple). Big containers in ℓ, a cup in ml.'],
      ]),
      wo('un-wo', 'Dropping the zero', ['5 km 8 m = 580 m'], ['5 km 8 m = 5008 m'], '5 km is 5000 m. Add 8 m to that: the 8 stays in the ones place.'),
      rem('un-rem', 'Remember', [
        ['1000', 'km–m, kg–g, ℓ–ml.'],
        ['100', 'm–cm.'],
        ['Check', 'Count the zeros: 7 kg 40 g = 7040 g.'],
      ]),
      chk('un-chk', [
        ['2 km 85 m = ___ m', '2085 m'],
        ['4008 ml = ___ ℓ ___ ml', '4 ℓ 8 ml'],
        ['8 m 40 cm = ___ cm', '840 cm'],
      ]),
    ],
  },
  {
    title: 'Scales, rulers and measurement problems',
    blurb: 'Reading rulers, scales and beakers; finding the value of each mark; word problems with measurements.',
    slides: [
      exWhy('sc-mark', 'First find what one small mark is worth', [
        ['Between 0 and 1 kg there are 5 spaces. Each space is 1000 g ÷ 5 = 200 g.', dial(3600, 5000, 1000, 200, 'kg', (v) => String(v / 1000), 15)],
        ['Then count marks from the last number: 3 kg and 3 marks = 3 kg 600 g.'],
      ]),
      ex('sc-beaker', 'Reading a beaker', [
        ['Read where the top of the water is flat, at eye level. Here each mark is 20 ml, and the water is at 360 ml.', beaker(360, 500, 100, 20, 'ml')],
      ]),
      exTrick('sc-ruler', 'An object not at 0', [
        ['If the object starts at 3 cm and ends at 17 cm, its length is the *difference*: 17 − 3 = 14 cm.', ruler(20, [[3, 17, '']])],
        ['Like sliding the object back to 0 in your head.'],
      ]),
      wk('sc-wk', 'Rice in a bowl', 'An empty bowl has a mass of 240 g. With rice the scale shows 1600 g. What is the mass of the rice?', [
        ['Bowl + rice = 1600 g', ''],
        ['Rice = 1600 g − 240 g = 1360 g', ''],
        ['1360 g = 1 kg 360 g', ''],
      ], '1 kg 360 g'),
      ex('sc-model', 'Measurements in a model', [
        ['Bottles A and B hold 1200 ml together and A has 400 ml more. Take away the extra, then the bars are equal.', bar([['A', [[3, '', 0], [2, '400 ml', 1]]], ['B', [[3, '?', 0]]]], [], { text: '1200 ml' })],
        ['1200 − 400 = 800 ml for 2 equal bars, so B = 400 ml.'],
      ]),
      rem('sc-rem', 'Remember', [
        ['Mark value', 'Gap between numbers ÷ number of spaces.'],
        ['Ruler', 'End − start.'],
        ['Same unit', 'Change to one unit before you add or take away.'],
      ]),
      chk('sc-chk', [
        ['A pail had 5 ℓ 200 ml. 2 ℓ 650 ml was used. How much is left, in ml?', '2550 ml'],
        ['A pencil lies from 1 cm to 7 cm. How long is it?', '6 cm'],
      ]),
    ],
  },
]

export const C7: AvTeachDeck[] = [
  {
    title: 'Clocks, seconds and the 24-hour clock',
    blurb: 'Telling the time, seconds and minutes, a.m. and p.m., and the 24-hour clock.',
    slides: [
      ex('tm-read', 'Reading a clock', [
        ['The short hand gives the hour it has passed. The long hand counts minutes: each number is 5 minutes.', clock(4, 50, 15)],
        ['The long hand is on 10: 10 × 5 = 50 minutes. The short hand is just before 5, so it is still 4 o’clock: *4.50*.'],
      ]),
      exWhy('tm-sec', '60 seconds, 60 minutes', [
        ['1 minute = 60 seconds and 1 hour = 60 minutes. Time does not use tens, so 100 seconds is *not* 1 minute.', <Lines lines={['4 min = 4 × 60 s = 240 s', '250 s = 240 s + 10 s', '= 4 min 10 s']} hi={2} />],
      ]),
      exWhy('tm-24', 'The 24-hour clock counts on after noon', [
        ['After 12 noon, instead of starting again at 1, keep counting: 1 p.m. is 13, 6 p.m. is 18.', digital('18 05')],
        ['To read it in 12-hour time, take away 12: 18 05 is 6.05 p.m. Midnight is 00, so 00 50 is 12.50 a.m.'],
        ['Morning times just get a 0 in front: 6.40 a.m. is 06 40.'],
      ]),
      exTrick('tm-ampm', 'a.m. or p.m.?', [
        ['a.m. runs from midnight to noon: the morning. p.m. runs from noon to midnight: afternoon and night.'],
        ['In 24-hour time, any hour of 12 or more is p.m.'],
      ]),
      wo('tm-wo', '24-hour clock with a dot', ['7.15 p.m. = 7 15'], ['7.15 p.m. = 19 15'], 'Add 12 to the hours after noon. The 24-hour clock has no a.m. or p.m. to tell them apart.'),
      rem('tm-rem', 'Remember', [
        ['Minute hand', 'Each number is 5 min.'],
        ['60', '60 s = 1 min, 60 min = 1 h.'],
        ['24-hour', 'p.m. hours + 12.'],
      ]),
      chk('tm-chk', [
        ['How many seconds are in 2 min 35 s?', '155 s'],
        ['Write 7.15 p.m. in 24-hour time.', '19 15'],
        ['Write 00 45 in 12-hour time.', '12.45 a.m.'],
      ]),
    ],
  },
  {
    title: 'How long? Timelines',
    blurb: 'Finding durations, start times and end times with a timeline that hops through whole hours and noon.',
    slides: [
      exTrick('tl-hop', 'Hop to the next o’clock', [
        ['A timeline breaks the time into easy hops. From 3.40 p.m.: 20 min hops to 4.00 p.m., then the rest.', <Lines lines={['3.40 p.m. → 4.00 p.m.: 20 min', '4.00 p.m. → 4.35 p.m.: 35 min', '20 min + 35 min = 55 min']} hi={2} />],
        ['Landing on the o’clock makes every hop easy to add.'],
      ]),
      ex('tl-noon', 'Crossing noon or midnight', [
        ['11.25 a.m. to 12.10 p.m.: hop to 12 noon first (35 min), then 10 min more. 45 min.'],
        ['22 50 to 01 15: hop to 23 00 (10 min), then 1 h to 00 00, then 1 h 15 min. Total 2 h 25 min.'],
      ]),
      ex('tl-back', 'Counting back for a start time', [
        ['A concert ended at 9.05 p.m. after 1 h 50 min. Hop backwards.', <Lines lines={['9.05 p.m. → 9.00 p.m.: 5 min', '9.00 p.m. → 8.00 p.m.: 1 h', '45 min more: 8.00 p.m. → 7.15 p.m.']} hi={2} />],
        ['Check by going forwards: 7.15 p.m. + 1 h 50 min = 9.05 p.m.'],
      ]),
      exReal('tl-fast', 'A watch that is fast or slow', [
        ['A watch 10 min *fast* shows a time later than the real one, so the real time is 10 min *earlier*.'],
        ['A watch 10 min *slow* is behind, so the real time is 10 min *later*.'],
      ]),
      wk('tl-wk', 'Homework time', 'Arvind started at 3.50 p.m. He spent 45 min on Mathematics and 1 h 20 min on English. When did he finish?', [
        ['45 min + 1 h 20 min = 1 h 65 min = 2 h 5 min', '65 min is 1 h 5 min.'],
        ['3.50 p.m. + 2 h = 5.50 p.m.', ''],
        ['5.50 p.m. + 5 min = 5.55 p.m.', ''],
      ], '5.55 p.m.'),
      wo('tl-wo', 'Treating time like ordinary numbers', ['45 min + 1 h 20 min = 1 h 65 min', 'left as the answer'], ['1 h 65 min = 2 h 5 min', '60 min make 1 h'], 'There are 60 minutes in an hour, not 100. Number columns do not work for time.'),
      rem('tl-rem', 'Remember', [
        ['Hop', 'To the next o’clock, then whole hours, then the rest.'],
        ['Back', 'Hop backwards for a start time.'],
        ['Fast watch', 'Real time is earlier.'],
      ]),
      chk('tl-chk', [
        ['10.45 a.m. to 3.20 p.m. is how long?', '4 h 35 min'],
        ['A ferry left at 08 35. The trip took 2 h 40 min. When did it arrive?', '11 15'],
      ]),
    ],
  },
]

export const C8: AvTeachDeck[] = [
  {
    title: 'Area and perimeter',
    blurb: 'Perimeter as the distance round, area as the squares inside, square units, and rectangles and squares.',
    slides: [
      exWhy('ap-diff', 'Round the edge, or the space inside', [
        ['*Perimeter* is the distance all the way round: walk the edge. *Area* is how much flat space is inside: count the squares.', cellShape(6, 4, [[1, 1], [5, 1], [5, 3], [1, 3]], [], 15)],
        ['This rectangle has perimeter 4 + 2 + 4 + 2 = 12 units and area 8 squares.'],
        ['Perimeter is a length (cm, m). Area is in square units (cm², m²).'],
      ]),
      exTrick('ap-rows', 'Area of a rectangle: rows × columns', [
        ['Instead of counting every square, count one row and multiply by the number of rows.', <Eq>area = length × breadth</Eq>],
        ['A square has equal sides: area = side × side. A 9 m square is 81 m².'],
      ]),
      ex('ap-half', 'Half squares', [
        ['A square cut corner to corner makes 2 halves. Two half squares make 1 whole square.', cellShape(7, 5, [[1, 1], [4, 1], [5, 2], [5, 4], [2, 4], [1, 3]], [], 16)],
        ['Count the whole squares, then pair up the halves.'],
      ]),
      ex('ap-back', 'Working backwards', [
        ['Perimeter 26 cm, length 8 cm. Half the perimeter is one length and one breadth.', <Lines lines={['Length + breadth = 26 ÷ 2 = 13 cm', 'Breadth = 13 − 8 = 5 cm']} hi={1} />],
        ['Area 56 cm², length 8 cm: breadth = 56 ÷ 8 = 7 cm.'],
      ]),
      wk('ap-wk', 'Same area, different perimeter', 'Draw a rectangle with area 12 cm² and perimeter 14 cm.', [
        ['Area 12: 12 by 1, 6 by 2, 4 by 3', 'List the pairs that multiply to 12.'],
        ['Perimeters: 26 cm, 16 cm, 14 cm', ''],
        ['4 by 3 has perimeter 14 cm', ''],
      ], 'A rectangle 4 cm by 3 cm'),
      wo('ap-wo', 'Mixing up the units', ['A 7 cm square has area 28 cm²'], ['Perimeter = 28 cm, area = 7 × 7 = 49 cm²'], '4 × 7 walks round the edge. Area multiplies the two sides.'),
      rem('ap-rem', 'Remember', [
        ['Perimeter', 'Add all the sides.'],
        ['Area', 'Length × breadth, in square units.'],
        ['Halves', 'Two half squares = 1 square.'],
      ]),
      chk('ap-chk', [
        ['Area of a rectangle 8 cm by 3 cm?', '24 cm²'],
        ['A square has perimeter 32 cm. What is its area?', '64 cm²', 'side 8 cm'],
      ]),
    ],
  },
  {
    title: 'Figures made of rectangles',
    blurb: 'Finding missing sides, perimeter of composite figures, cutting figures into rectangles, and areas left over.',
    slides: [
      exTrick('cf-missing', 'Missing sides: opposite sides match', [
        ['In an L-shape, the sides going across at the top add up to the side going across at the bottom.', fig([[0, 0], [5, 0], [5, 3], [8, 3], [8, 6], [0, 6]], [[[0, 0], [5, 0], '5 cm'], [[0, 6], [0, 0], '6 cm'], [[8, 6], [0, 6], '8 cm'], [[8, 3], [8, 6], '3 cm']], 17)],
        ['Short top side = 8 − 5 = 3 cm. Short upright side = 6 − 3 = 3 cm.'],
        ['Then add all six sides: 8 + 3 + 3 + 3 + 5 + 6 = 28 cm.'],
      ]),
      ex('cf-cut', 'Area: cut into rectangles', [
        ['Cut the L-shape across into two rectangles, find each area, and add.', fig([[0, 0], [4, 0], [4, 3], [9, 3], [9, 8], [0, 8]], [[[0, 0], [4, 0], '4 cm'], [[0, 8], [0, 0], '8 cm'], [[9, 8], [0, 8], '9 cm'], [[9, 3], [9, 8], '5 cm']], 17, { segs: [{ a: [0, 3], b: [4, 3], dash: true }] })],
        ['Bottom: 9 × 5 = 45 cm². Top: 4 × 3 = 12 cm². Total 57 cm².'],
      ]),
      ex('cf-left', 'Area left over: big take away small', [
        ['A carpet 5 m by 4 m on a floor 8 m by 6 m. Floor area − carpet area = area not covered.', <Lines lines={['Floor = 8 × 6 = 48 m²', 'Carpet = 5 × 4 = 20 m²', '48 − 20 = 28 m²']} hi={2} />],
      ]),
      exWhy('cf-cut-corner', 'Cutting a corner keeps the perimeter', [
        ['Cut a 3 cm square from the corner of a 12 cm by 8 cm card. The two new sides replace the two that were cut, so the perimeter is still 40 cm.', fig([[0, 0], [9, 0], [9, 3], [12, 3], [12, 8], [0, 8]], [[[12, 8], [0, 8], '12 cm'], [[0, 8], [0, 0], '8 cm']], 17)],
        ['The area does drop: 96 − 9 = 87 cm².'],
      ]),
      wk('cf-wk', 'Fencing a garden', 'A garden is 12 m by 7 m. Fencing costs $8 a metre. How much for a fence all round?', [
        ['Fence goes round the edge: perimeter', ''],
        ['12 + 7 + 12 + 7 = 38 m', ''],
        ['38 × $8 = $304', ''],
      ], '$304'),
      rem('cf-rem', 'Remember', [
        ['Missing side', 'Across sides add up; upright sides add up.'],
        ['Area', 'Cut into rectangles, or big take away small.'],
        ['Perimeter', 'Trace the whole edge once; tick each side.'],
      ]),
      chk('cf-chk', [
        ['A figure is a 10 cm by 4 cm rectangle with a 4 cm square on top. Area?', '56 cm²'],
      ]),
    ],
  },
]
