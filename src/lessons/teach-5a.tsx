import type { SlideDef } from './decks'
import { Col, Eq, Row, chk, ex, rem, wk, wo } from './teach'
import { LDiv, Table, Word } from './teach-vis'
import { BarModel } from './p2'
import { Chain, FracArea, ShareWholes } from './p5'
import { Box, Cubes, Fig, Views, cuboidCubes, triSpec, type Cube, type FigSpec } from './p5g'
import { IsoDraw, isoBox } from './p4b'

/** Teaching slides for Textbook 5A. */

const fig = (spec: FigSpec, size = 14) => <Fig spec={spec} size={size * 1.5} />
const PLACES = ['M', 'HTh', 'TTh', 'Th', 'H', 'T', 'O']
const STEP: Cube[] = [[0, 0, 0], [1, 0, 0], [2, 0, 0], [0, 1, 0], [1, 1, 0], [2, 1, 0], [0, 0, 1], [0, 1, 1], [1, 0, 1]]
const ACUTE = triSpec([[6, 1], [1, 9], [11, 9]], { names: ['C', 'A', 'B'], base: [1, 2], foot: 'D', w: 12, h: 10 })
const RELATED = triSpec([[6, 1], [1, 9], [11, 9]], { names: ['C', 'A', 'B'], base: [1, 2], related: true, grid: true, w: 12, h: 10 })
const OBTUSE = triSpec([[2, 2], [4, 9], [11, 9]], { names: ['C', 'A', 'B'], base: [1, 2], foot: 'D', w: 12, h: 10 })

export const TEACH_5A: Record<string, SlideDef[]> = {
  // ---------------------------------------------------------------- Ch 1: whole numbers
  'tb5a-c1-numbers': [
    ex('n-mil', 'Numbers to 10 million', [
      ['*10 hundred thousands make 1 million*: 1 000 000. A million has *six zeros*.', <Eq key="a">10 × 100 000 = 1 000 000</Eq>],
      ['Count in millions: 1 000 000, 2 000 000 … *10 000 000* (ten million).', <Eq key="b" size={0.8}>10 × 1 000 000 = 10 000 000</Eq>],
      ['A 7-digit number has places up to *millions*: 3 452 160.', <Table key="c" head={PLACES} rows={[[3, 4, 5, 2, 1, 6, 0]]} />],
      ['Values: 3 000 000 + 400 000 + 50 000 + 2000 + 100 + 60.', <Eq key="d" size={0.65}>3 000 000 + 400 000 + 50 000 + 2000 + 100 + 60</Eq>],
      ['In words, read each group of three: *three million, four hundred and fifty-two thousand, one hundred and sixty*.', <Word key="e">three million, four hundred and fifty-two thousand, one hundred and sixty</Word>],
    ]),
    wk('n-wk', 'Words to numerals', 'Write *two million, forty thousand and nine* in numerals.', [
      ['two million → 2 000 000', ''],
      ['forty thousand → 40 000', 'No hundred thousands: 0.'],
      ['nine → 9', 'No thousands, hundreds or tens: zeros.'],
      [<Table key="a" head={PLACES} rows={[[2, 0, 4, 0, 0, 0, 9]]} />, ''],
    ], '2 040 009'),
    wo('n-wo', 'Groups of three digits', ['two million, forty thousand and nine = 240 009', <Eq key="w">240 009?</Eq>], ['= 2 040 009', <Eq key="r">2 040 009</Eq>], 'After the millions there must be 6 more digits: 3 for the thousands and 3 for the ones.'),
    rem('n-rem', 'Big numbers', [['1 million', '1 000 000 = 1000 thousands'], ['groups of three', 'millions · thousands · ones'], ['value', 'in 3 452 160 the 4 is worth 400 000'], ['zeros', 'hold every empty place']]),
    chk('n-chk', [['What is the value of 7 in 6 703 215?', '700 000'], ['Write 5 000 000 + 30 000 + 8 as a number.', '5 030 008'], ['Write 8 090 500 in words.', 'eight million, ninety thousand, five hundred']]),
  ],

  // ---------------------------------------------------------------- Ch 2: whole numbers (2)
  'tb5a-c2-mul10': [
    ex('m10-how', 'Multiplying by 10, 100 and 1000', [
      ['× 10: every digit moves *1 place to the left*. 3 ones become 3 tens: 3 × 10 = *30*.', <Chain key="a" start="3" steps={[['× 10', '30']]} />],
      ['× 100: digits move *2 places* left. × 1000: *3 places*.', <Chain key="b" start="3" steps={[['× 100', '300']]} />],
      ['245 × 10 = 2450, 245 × 100 = 24 500, 245 × 1000 = 245 000.', <Chain key="c" start="245" steps={[['× 10', '2450'], ['× 10', '24 500'], ['× 10', '245 000']]} />],
      ['Zeros fill the empty places on the right. The number becomes 10, 100 or 1000 *times as much*.', <Word key="d">× 10 → 1 place · × 100 → 2 · × 1000 → 3</Word>],
    ]),
    chk('m10-chk', [['67 × 100 = ?', '6700'], ['408 × 1000 = ?', '408 000'], ['? × 10 = 5930', '593']]),
  ],
  'tb5a-c2-multens': [
    ex('mt-how', 'Multiplying by tens, hundreds and thousands', [
      ['Split the multiplier: 400 = 4 × 100. So 36 × 400 = 36 × 4 × 100.', <Eq key="a">36 × 400 = 36 × 4 × 100</Eq>],
      ['36 × 4 = 144, then × 100 = *14 400*.', <Chain key="b" start="36" steps={[['× 4', '144'], ['× 100', '14 400']]} />],
      ['Estimate with these: 487 × 32 ≈ 500 × 30 = *15 000*.', <Eq key="c">500 × 30 = 15 000</Eq>],
    ]),
    chk('mt-chk', [['52 × 30 = ?', '1560'], ['18 × 600 = ?', '10 800'], ['7 × 8000 = ?', '56 000']]),
  ],
  'tb5a-c2-div10': [
    ex('d10-how', 'Dividing by 10, 100 and 1000', [
      ['÷ 10: every digit moves *1 place to the right*. 32 000 ÷ 10 = *3200*.', <Chain key="a" start="32 000" steps={[['÷ 10', '3200']]} />],
      ['÷ 100: 2 places. ÷ 1000: 3 places.', <Chain key="b" start="32 000" steps={[['÷ 10', '3200'], ['÷ 10', '320'], ['÷ 10', '32']]} />],
      ['The number becomes 10, 100 or 1000 *times smaller*. Dividing undoes multiplying.', <Eq key="c">32 × 1000 = 32 000 ↔ 32 000 ÷ 1000 = 32</Eq>],
    ]),
    chk('d10-chk', [['8400 ÷ 100 = ?', '84'], ['750 000 ÷ 1000 = ?', '750'], ['? ÷ 10 = 406', '4060']]),
  ],
  'tb5a-c2-divtens': [
    ex('dt-how', 'Dividing by tens, hundreds and thousands', [
      ['4800 ÷ 60: divide by 10 first, then by 6: 4800 ÷ 10 = 480; 480 ÷ 6 = *80*.', <Chain key="a" start="4800" steps={[['÷ 10', '480'], ['÷ 6', '80']]} />],
      ['72 000 ÷ 900 = 720 ÷ 9 = *80*.', <Chain key="b" start="72 000" steps={[['÷ 100', '720'], ['÷ 9', '80']]} />],
      ['Check by multiplying back: 80 × 900 = 72 000 ✓.', <Eq key="c">80 × 900 = 72 000 ✓</Eq>],
    ]),
    chk('dt-chk', [['5600 ÷ 70 = ?', '80'], ['24 000 ÷ 300 = ?', '80'], ['63 000 ÷ 9000 = ?', '7']]),
  ],
  'tb5a-c2-order': [
    ex('oo-how', 'Order of operations', [
      ['When a line has several operations, we need *one order* so everyone gets the same answer.', <Eq key="a">20 − 12 ÷ 4 × 2</Eq>],
      ['*× and ÷ first*, working *from left to right*: 12 ÷ 4 = 3, then 3 × 2 = 6.', <Eq key="b">20 − 3 × 2 = 20 − 6</Eq>],
      ['*Then + and −*, from left to right: 20 − 6 = *14*.', <Eq key="c">= 14</Eq>],
      ['Only + and −? Work left to right: 50 − 20 + 5 = 30 + 5 = *35* (not 50 − 25).', <Eq key="d">50 − 20 + 5 = 35</Eq>],
    ]),
    wo('oo-wo', 'Multiply and divide before adding and subtracting', ['20 − 12 ÷ 4 × 2 = 8 ÷ 4 × 2 = 4', <Eq key="w">4?</Eq>], ['20 − 12 ÷ 4 × 2 = 20 − 6 = 14', <Eq key="r">14</Eq>], 'Doing 20 − 12 first breaks the rule: ÷ and × come before −.'),
    chk('oo-chk', [['8 + 6 × 5 = ?', '38'], ['36 ÷ 4 − 2 × 3 = ?', '3'], ['45 − 15 + 10 = ?', '40']]),
  ],
  'tb5a-c2-brackets': [
    ex('br-how', 'Brackets first', [
      ['*Brackets* change the order: work out what is inside them *first*.', <Eq key="a">(20 − 12) ÷ 4 × 2</Eq>],
      ['(20 − 12) = 8, then 8 ÷ 4 × 2 = 2 × 2 = *4*.', <Eq key="b">8 ÷ 4 × 2 = 4</Eq>],
      ['The full order: *brackets*, then *× and ÷* (left to right), then *+ and −* (left to right).', <Word key="c">( ) → × ÷ → + −</Word>],
      ['Brackets let us write a two-step problem in one line: 3 pens at $2 and a book at $7: 3 × 2 + 7. Shared by 2: (3 × 2 + 7) ÷ 2.', <Eq key="d">(3 × 2 + 7) ÷ 2 = 6.5</Eq>],
    ]),
    chk('br-chk', [['(8 + 6) × 5 = ?', '70'], ['48 ÷ (4 + 2) = ?', '8'], ['100 − (25 + 15) × 2 = ?', '20']]),
  ],
  'tb5a-c2-word': [
    wk('bw-wk', 'Big numbers in a story', 'A factory made 24 600 toys in 6 days, the same number each day. It packs the toys in boxes of 20. How many boxes does it fill each day?', [
      ['24 600 ÷ 6 = 4100 toys a day', 'Step 1: one day (one unit).'],
      ['4100 ÷ 20 = 410 boxes', 'Step 2: ÷ 10, then ÷ 2.'],
    ], 'It fills 410 boxes each day.'),
    rem('w2-rem', 'Whole numbers', [['× 10, 100, 1000', 'digits move left'], ['÷ 10, 100, 1000', 'digits move right'], ['order', '( ) → × ÷ → + −, left to right'], ['units', 'find 1 unit, then answer']]),
    chk('bw-chk', [['A stadium has 45 rows of 300 seats. How many seats?', '13 500'], ['$84 000 is shared equally among 400 workers. How much does each get?', '$210']]),
  ],

  // ---------------------------------------------------------------- Ch 3: fractions and division
  'tb5a-c3-fracdiv': [
    ex('fd-how', 'Division gives a fraction', [
      ['Share *1* tart among *3* children: each gets *1/3*. So 1 ÷ 3 = 1/3.', <ShareWholes key="a" a={1} b={3} />],
      ['Share *2* pizzas among *3* people. Cut each into thirds: each person gets one third of each pizza: *2/3*.', <ShareWholes key="b" a={2} b={3} />],
      ['So *a ÷ b = a/b*: 2 ÷ 3 = 2/3. The number being divided becomes the numerator.', <Eq key="c">2 ÷ 3 = 2/3</Eq>],
      ['When the answer is more than 1, write a mixed number: 5 ÷ 4 = 5/4 = *1 1/4*.', <ShareWholes key="d" a={5} b={4} size={3.4} />],
    ]),
    wo('fd-wo', 'The divided number goes on top', ['2 ÷ 3 = 3/2', <Eq key="w">3/2?</Eq>], ['2 ÷ 3 = 2/3', <Eq key="r">2/3</Eq>], '2 things shared by 3 gives each less than 1. 3/2 is more than 1.'),
    chk('fd-chk', [['3 ÷ 5 = ?', '3/5'], ['7 ÷ 2 = ?', '3 1/2'], ['4 ℓ of juice is shared among 5 friends. How much does each get?', '4/5 ℓ']]),
  ],
  'tb5a-c3-fracdec': [
    ex('fe-how', 'Fractions as decimals', [
      ['Make the denominator *10, 100 or 1000*: 3/4 = 75/100 = *0.75*.', <Eq key="a">3/4 = 75/100 = 0.75</Eq>],
      ['Or *divide the numerator by the denominator*: 3/8 = 3 ÷ 8. Write 3 as 3.000.', <LDiv key="b" by={8} n="3.000" q="0.   " />],
      ['30 tenths ÷ 8 = 3, 6 left; 60 hundredths ÷ 8 = 7, 4 left; 40 thousandths ÷ 8 = 5. *0.375*.', <LDiv key="c" by={8} n="3.000" q="0.375" lines={['2 4  ', '---  ', '  60 ', '  56 ', '  -- ', '   40', '   40', '   --', '    0']} size={0.65} />],
      ['Some never end: 2/3 = 2 ÷ 3 = 0.666… Round it: *0.67* to 2 decimal places.', <Eq key="d">2/3 ≈ 0.67</Eq>],
    ]),
    chk('fe-chk', [['2/5 as a decimal?', '0.4'], ['7/8 as a decimal?', '0.875'], ['5/6 to 2 decimal places?', '0.83']]),
  ],

  // ---------------------------------------------------------------- Ch 4: four operations of fractions
  'tb5a-c4-addsub': [
    ex('ms-how', 'Adding and subtracting mixed numbers', [
      ['*Add the wholes*, then *add the fractions* with a common denominator: 2 1/2 + 1 2/3 = 3 + 3/6 + 4/6.', <Eq key="a">2 1/2 + 1 2/3 = 3 + 7/6</Eq>],
      ['7/6 = 1 1/6. So the answer is 3 + 1 1/6 = *4 1/6*.', <Eq key="b">= 4 1/6</Eq>],
      ['Subtracting: 4 1/4 − 1 2/3 = 4 3/12 − 1 8/12. 3/12 is less than 8/12: *rename 1 whole*.', <Eq key="c">4 3/12 = 3 15/12</Eq>],
      ['3 15/12 − 1 8/12 = *2 7/12*.', <Eq key="d">3 15/12 − 1 8/12 = 2 7/12</Eq>],
    ]),
    wo('ms-wo', 'Rename a whole, do not swap', ['4 1/4 − 1 2/3: take 1/4 from 2/3 → 3 5/12', <Eq key="w">3 5/12?</Eq>], ['Rename: 3 15/12 − 1 8/12 = 2 7/12', <Eq key="r">2 7/12</Eq>], 'Always take the second fraction from the first. If it is too small, rename one whole.'),
    chk('ms-chk', [['1 3/4 + 2 1/2 = ?', '4 1/4'], ['5 1/3 − 2 5/6 = ?', '2 1/2'], ['3 − 1 3/8 = ?', '1 5/8']]),
  ],
  'tb5a-c4-wordas': [
    wk('wa-wk', 'Mixed numbers in a story', 'Omar’s bag has a mass of 2 3/4 kg. Mira’s bag is 1 5/6 kg lighter. What is the total mass of the two bags?', [
      [<BarModel key="a" unit="kg" rows={[{ name: 'Omar', parts: [{ v: 11, label: '2 3/4 kg' }] }, { name: 'Mira', parts: [{ v: 3.67, label: '?', tone: 1 }, { v: 7.33, label: '1 5/6 kg', tone: 2 }] }]} />, ''],
      ['Mira: 2 3/4 − 1 5/6 = 2 9/12 − 1 10/12 = 1 21/12 − 1 10/12 = 11/12 kg', 'Step 1. Rename 1 whole.'],
      ['Total: 2 3/4 + 11/12 = 2 9/12 + 11/12 = 2 20/12 = 3 2/3 kg', 'Step 2. Simplify 8/12 = 2/3.'],
    ], 'The total mass is 3 2/3 kg.'),
    chk('wa-chk', [['A ribbon is 4 1/2 m. 1 3/4 m is cut off. How much is left?', '2 3/4 m'], ['Felix ran 2 2/5 km and walked 1 1/2 km. How far did he go?', '3 9/10 km']]),
  ],
  'tb5a-c4-fxw': [
    ex('fw-how', 'A fraction times a whole number', [
      ['3/4 × 12 means *3/4 of 12*: 12 ÷ 4 = 3, and 3 × 3 = *9*.', <BarModel key="a" rows={[{ parts: [3, 3, 3, 3].map((v, i) => ({ v, label: '3', tone: (i < 3 ? 1 : 0) as 0 | 1 })) }]} total={{ v: 12 }} />],
      ['Or *multiply the numerator*: 3/4 × 12 = (3 × 12)/4 = 36/4 = *9*.', <Eq key="b">3/4 × 12 = 36/4 = 9</Eq>],
      ['*Cancel first* to keep numbers small: 3/4 × 12 → 12 ÷ 4 = 3 → 3 × 3 = 9.', <Eq key="c">3/1 × 3 = 9</Eq>],
      ['The answer can be a fraction: 2/5 × 7 = 14/5 = *2 4/5*.', <Eq key="d">2/5 × 7 = 2 4/5</Eq>],
    ]),
    chk('fw-chk', [['2/3 × 18 = ?', '12'], ['5/8 × 24 = ?', '15'], ['3/4 × 5 = ?', '3 3/4']]),
  ],
  'tb5a-c4-fxf': [
    ex('ff-how', 'A fraction of a fraction', [
      ['2/3 × 3/4 means *2/3 of 3/4*. Shade 3/4 of a square one way.', <FracArea key="a" a={[2, 3]} b={[3, 4]} show="cols" />],
      ['Then take 2/3 of that the other way. The overlap is 6 of the 12 parts: *6/12 = 1/2*.', <FracArea key="b" a={[2, 3]} b={[3, 4]} />],
      ['*Multiply the numerators, multiply the denominators*: 2 × 3 = 6 on top, 3 × 4 = 12 below. 6/12 = 1/2.', <Eq key="c">2/3 × 3/4 = 6/12 = 1/2</Eq>],
      ['*Cancel first*: a 3 on top and a 3 below cancel; a 2 and a 4 share 2: 1/1 × 1/2 = *1/2*.', <Eq key="d">2/3 × 3/4 = 1/2</Eq>],
    ]),
    wo('ff-wo', 'Multiply across, not cross-add', ['2/3 × 3/4 = 5/7', <Eq key="w">5/7?</Eq>], ['2/3 × 3/4 = 6/12 = 1/2', <Eq key="r">1/2</Eq>], 'A fraction of a fraction is smaller than both. 5/7 is bigger than 2/3.'),
    chk('ff-chk', [['1/2 × 1/3 = ?', '1/6'], ['3/5 × 5/6 = ?', '1/2'], ['4/9 × 3/8 = ?', '1/6']]),
  ],
  'tb5a-c4-mxw': [
    ex('mw-how', 'A mixed number times a whole number', [
      ['2 1/3 × 4: first make it an *improper fraction*: 2 1/3 = 7/3.', <Eq key="a">2 1/3 = 7/3</Eq>],
      ['7/3 × 4 = 28/3 = *9 1/3*.', <Eq key="b">7/3 × 4 = 28/3 = 9 1/3</Eq>],
      ['Check: 2 × 4 = 8 and 1/3 × 4 = 4/3 = 1 1/3; 8 + 1 1/3 = 9 1/3 ✓.', <Eq key="c">8 + 1 1/3 = 9 1/3 ✓</Eq>],
    ]),
    chk('mw-chk', [['1 1/2 × 6 = ?', '9'], ['3 2/5 × 5 = ?', '17'], ['2 3/4 × 3 = ?', '8 1/4']]),
  ],
  'tb5a-c4-word': [
    wk('fwd-rem', 'A fraction of the remainder', 'Faris had $120. He spent 1/3 of it on shoes and 1/4 of the remainder on a book. How much money did he have left?', [
      ['Shoes: 1/3 × $120 = $40', ''],
      ['Remainder: $120 − $40 = $80', 'The rest, after the shoes.'],
      ['Book: 1/4 × $80 = $20', '1/4 of the remainder, not of $120.'],
      ['Left: $80 − $20 = $60', ''],
    ], 'He had $60 left.'),
    wk('fwd-whole', 'Finding the whole from a part', '3/5 of a number is 24. What is the number?', [
      [<BarModel key="a" rows={[{ parts: [8, 8, 8, 8, 8].map((v, i) => ({ v, label: i < 3 ? '' : '?', tone: (i < 3 ? 1 : 0) as 0 | 1 })) }]} total={{ v: '?' }} />, '5 units; 3 of them = 24.'],
      ['3 units = 24 → 1 unit = 8', ''],
      ['5 units = 40', ''],
    ], 'The number is 40.'),
    rem('fo-rem', 'Fractions', [['mixed ±', 'wholes, then fractions; rename a whole'], ['× whole', 'multiply the numerator; cancel first'], ['× fraction', 'tops × tops, bottoms × bottoms'], ['remainder', 'a fraction of what is left']]),
    chk('fwd-chk', [['Hana had 60 beads. She used 2/5 of them, then 1/2 of the remainder. How many are left?', '18'], ['2/7 of the pupils are girls. There are 30 boys. How many pupils are there?', '42']]),
  ],

  // ---------------------------------------------------------------- Ch 5: area of a triangle
  'tb5a-c5-bh': [
    ex('bh-what', 'Base and height of a triangle', [
      ['Any side of a triangle can be the *base*. Here AB is the base.', fig(ACUTE)],
      ['The *height* is the line from the *opposite corner* (C) that meets the base at a *right angle*: CD ⊥ AB.', fig(ACUTE)],
      ['In an *obtuse-angled* triangle, the height may fall *outside*: we extend the base to meet it.', fig(OBTUSE)],
      ['In a right-angled triangle, the two sides at the right angle are a base and its height.', <Word key="d">height ⊥ base, from the opposite corner</Word>],
    ]),
    wo('bh-wo', 'The height is not the slanting side', ['The height of the triangle is AC', fig(ACUTE, 9)], ['The height is CD, perpendicular to AB', fig(ACUTE, 9)], 'The height must meet the base at a right angle. A slanting side is longer than the height.'),
    chk('bh-chk', [['What angle does the height make with the base?', 'a right angle (90°)'], ['Can the height be outside the triangle?', 'yes, in an obtuse-angled triangle']]),
  ],
  'tb5a-c5-area': [
    ex('ta-how', 'Area of a triangle', [
      ['Draw the *related rectangle* around the triangle, on the same base and with the same height.', fig(RELATED)],
      ['The triangle is *half* of that rectangle.', fig(RELATED)],
      ['So *Area of triangle = 1/2 × base × height*.', <Eq key="c">Area = 1/2 × b × h</Eq>],
      ['Base 8 cm, height 5 cm: 1/2 × 8 × 5 = *20 cm²*.', <Eq key="d">1/2 × 8 × 5 = 20 cm²</Eq>],
    ]),
    wk('ta-wk', 'An obtuse-angled triangle', 'A triangle has a base of 6 cm. Its height, outside the triangle, is 7 cm. Find its area.', [
      ['Area = 1/2 × 6 × 7', 'The formula works for every triangle.'],
      ['= 21', ''],
    ], 'The area is 21 cm².', fig(OBTUSE)),
    chk('ta-chk', [['Base 10 m, height 4 m. Area?', '20 m²'], ['Base 9 cm, height 6 cm. Area?', '27 cm²'], ['A triangle has area 30 cm² and base 12 cm. What is its height?', '5 cm']]),
  ],
  'tb5a-c5-composite': [
    ex('tc-how', 'Composite figures', [
      ['*Split* a figure into rectangles and triangles. Find each area, then *add*.', <Word key="a">rectangle + triangle</Word>],
      ['A house shape: a rectangle 8 cm by 5 cm and a roof triangle with base 8 cm and height 3 cm.', <Col key="b"><Eq size={0.85}>8 × 5 = 40</Eq><Eq size={0.85}>1/2 × 8 × 3 = 12</Eq></Col>],
      ['Total: 40 + 12 = *52 cm²*.', <Eq key="c">40 + 12 = 52 cm²</Eq>],
      ['Or *take away*: a shaded triangle inside a rectangle 10 × 6, with two white triangles of 15 cm² each cut out: 60 − 15 − 15 = *30 cm²*.', <Eq key="d">60 − 15 − 15 = 30 cm²</Eq>],
    ]),
    rem('tr-rem', 'Triangles', [['base', 'any side'], ['height', '⊥ to the base, from the opposite corner'], ['area', '1/2 × base × height'], ['composite', 'split and add, or take away']]),
    chk('tc-chk', [['A square of side 6 cm has a triangle of base 6 cm and height 4 cm on top. Total area?', '48 cm²']]),
  ],

  // ---------------------------------------------------------------- Ch 6: volume
  'tb5a-c6-cubic': [
    ex('cu-what', 'Volume in unit cubes', [
      ['*Volume* is the amount of *space* a solid takes up.', <Cubes key="a" cubes={cuboidCubes(3, 2, 2)} size={9} />],
      ['Measure it by counting *unit cubes*. This cuboid is 3 by 2 by 2: *12 unit cubes*.', <Cubes key="b" cubes={cuboidCubes(3, 2, 2)} size={9} />],
      ['Count the *hidden* cubes too. This solid has 9 cubes, though not all can be seen.', <Cubes key="c" cubes={STEP} size={9} />],
      ['Count by layers: 6 in the bottom layer and 6 in the top → 12.', <Row key="d"><Cubes cubes={cuboidCubes(3, 2, 1)} size={6} /><Cubes cubes={cuboidCubes(3, 2, 2)} size={6} /></Row>],
    ]),
    chk('cu-chk', [['How many unit cubes in a 4 by 3 by 2 cuboid?', '24'], ['Two solids are made of 10 and 12 cubes. Which has the greater volume?', 'the one with 12']]),
  ],
  'tb5a-c6-cm3': [
    ex('cm-what', 'Cubic centimetres and cubic metres', [
      ['A cube with 1 cm edges has a volume of *1 cubic centimetre*, *1 cm³*. It is about the size of a sugar cube.', <Box key="a" l={1} b={1} h={1} labels={['1 cm', '1 cm', '1 cm']} size={6} />],
      ['A cube with 1 m edges has a volume of *1 m³*. Use m³ for rooms, tanks and containers.', <Box key="b" l={1} b={1} h={1} labels={['1 m', '1 m', '1 m']} size={7} colour="#a9d8ff" />],
      ['Choose the unit: a dice → cm³. A classroom → m³.', <Table key="c" head={['thing', 'unit']} rows={[['dice', 'cm³'], ['lunch box', 'cm³'], ['room', 'm³'], ['swimming pool', 'm³']]} />],
    ]),
    chk('cm-chk', [['Would you measure a shoebox in cm³ or m³?', 'cm³'], ['What does 5 m³ mean?', 'the space of 5 cubes with 1 m edges']]),
  ],
  'tb5a-c6-iso': [
    ex('is-how', 'Drawing cubes and cuboids', [
      ['On *isometric dot paper*, vertical edges stay *vertical*; the other edges slant along the dots.', <IsoDraw key="a" {...isoBox(1, 1, 1)} size={8} />],
      ['Draw the front face first, then the slanting edges, then the back edges you can see.', <IsoDraw key="b" {...isoBox(2, 2, 2)} size={10} />],
      ['A 4 by 2 by 3 cuboid: count 4 dots along, 2 back and 3 up.', <IsoDraw key="c" {...isoBox(4, 2, 3)} size={12} />],
    ]),
    chk('is-chk', [['On isometric paper, which edges stay straight up and down?', 'the vertical edges']]),
  ],
  'tb5a-c6-views': [
    ex('vw-how', 'Top, front and side views', [
      ['A solid looks different from different sides.', <Cubes key="a" cubes={STEP} size={9} />],
      ['The *top view* is what we see looking *down*; the *front view* looking from the *front*; the *side view* from the *side*.', <Views key="b" cubes={STEP} />],
      ['Each view is drawn on a square grid: one square for each cube face we can see.', <Views key="c" cubes={STEP} which={['top']} />],
    ]),
    chk('vw-chk', [['A cube is seen from the top. What shape is the view?', 'a square'], ['Can two different solids have the same front view?', 'yes']]),
  ],
  'tb5a-c6-cuboid': [
    ex('vc-how', 'Volume of a cuboid', [
      ['5 cubes along, 3 rows back: the bottom layer has 5 × 3 = 15 cubes.', <Box key="a" l={5} b={3} h={1} labels={['5 cm', '3 cm', '1 cm']} grid />],
      ['4 layers high: 15 × 4 = 60 cubes.', <Box key="b" l={5} b={3} h={4} labels={['5 cm', '3 cm', '4 cm']} grid />],
      ['So *Volume = length × breadth × height*: 5 × 3 × 4 = *60 cm³*.', <Eq key="c">V = l × b × h = 60 cm³</Eq>],
      ['A cube has equal edges: *Volume = length × length × length*. 4 × 4 × 4 = *64 cm³*.', <Box key="d" l={4} b={4} h={4} labels={['4 cm', '4 cm', '4 cm']} colour="#ffd23f" />],
    ]),
    wk('vc-wk', 'Finding an edge', 'A cuboid has a volume of 120 cm³. Its length is 6 cm and its breadth is 4 cm. Find its height.', [
      ['6 × 4 × h = 120', ''],
      ['24 × h = 120', ''],
      ['h = 120 ÷ 24 = 5', ''],
    ], 'The height is 5 cm.'),
    chk('vc-chk', [['Volume of a 7 cm by 3 cm by 2 cm cuboid?', '42 cm³'], ['Volume of a cube with 5 m edges?', '125 m³'], ['A cube has a volume of 27 cm³. How long is each edge?', '3 cm']]),
  ],
  'tb5a-c6-liquid': [
    ex('lq-how', 'Volume of liquids', [
      ['*1 ℓ = 1000 ml = 1000 cm³*. A 10 cm cube holds exactly 1 litre.', <Box key="a" l={10} b={10} h={10} labels={['10 cm', '10 cm', '10 cm']} glass water={10} size={8} />],
      ['So *1 ml = 1 cm³*.', <Eq key="b">1 ml = 1 cm³</Eq>],
      ['A tank 30 cm by 20 cm, filled to 15 cm: 30 × 20 × 15 = 9000 cm³ = *9 ℓ*.', <Box key="c" l={30} b={20} h={20} labels={['30 cm', '20 cm', '20 cm']} glass water={15} size={10} />],
    ]),
    wo('lq-wo', '1000 cm³ make 1 litre', ['9000 cm³ = 90 ℓ', <Eq key="w">90 ℓ?</Eq>], ['9000 cm³ = 9000 ml = 9 ℓ', <Eq key="r">9 ℓ</Eq>], 'Divide by 1000, not 100, to change cm³ (ml) to litres.'),
    chk('lq-chk', [['2500 cm³ = ? ℓ', '2.5 ℓ'], ['3.2 ℓ = ? cm³', '3200 cm³']]),
  ],
  'tb5a-c6-word': [
    wk('vw2-wk', 'A tank being filled', 'A tank 40 cm long, 25 cm wide and 30 cm high has water 18 cm deep. (a) How much water is in it, in litres? (b) How much more water is needed to fill it?', [
      [<Box key="a" l={40} b={25} h={30} labels={['40 cm', '25 cm', '30 cm']} glass water={18} size={10} />, ''],
      ['(a) 40 × 25 × 18 = 18 000 cm³ = 18 ℓ', 'Use the water’s height, not the tank’s.'],
      ['(b) Space left: 30 − 18 = 12 cm deep; 40 × 25 × 12 = 12 000 cm³ = 12 ℓ', ''],
    ], '(a) 18 ℓ  (b) 12 ℓ'),
    rem('vo-rem', 'Volume', [['volume', 'space a solid takes up'], ['cuboid', 'l × b × h'], ['cube', 'edge × edge × edge'], ['liquid', '1 ℓ = 1000 cm³; 1 ml = 1 cm³']]),
    chk('vw2-chk', [['A tank 50 cm by 20 cm by 30 cm is half full. How many litres of water?', '15 ℓ'], ['Water fills a 20 cm by 10 cm by 10 cm box. How many ml is that?', '2000 ml']]),
  ],
}
