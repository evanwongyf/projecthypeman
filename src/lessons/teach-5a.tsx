import type { SlideDef } from './decks'
import { Eq, Row } from './teach'
import { LDiv, Table } from './teach-vis'
import { FracArea, ShareWholes } from './p5'
import { Box, Cubes, Fig, Views, cuboidCubes, triSpec, type Cube, type FigSpec } from './p5g'
import { IsoDraw, isoBox } from './p4b'
import { Scrawl, Stack, cheat, example, learn, match, oops, quiz, truefalse } from './teach-comic'
import { BarBox, FracSteps, NumSteps } from './teach-comic-pics'

/**
 * Teaching slides for Textbook 5A as comic strips: big numbers, the order of
 * operations, fractions and division, the four operations of fractions, the
 * area of a triangle and volume.
 */

const fig = (k: string, spec: FigSpec, size = 14) => <Fig key={k} spec={{ ...spec, text: 1.45 }} size={size * 1.5} />
const PLACES = ['M', 'HTh', 'TTh', 'Th', 'H', 'T', 'O']
const STEP: Cube[] = [[0, 0, 0], [1, 0, 0], [2, 0, 0], [0, 1, 0], [1, 1, 0], [2, 1, 0], [0, 0, 1], [0, 1, 1], [1, 0, 1]]
const ACUTE = triSpec([[6, 1], [1, 9], [11, 9]], { names: ['C', 'A', 'B'], base: [1, 2], foot: 'D', w: 12, h: 10 })
const RELATED = triSpec([[6, 1], [1, 9], [11, 9]], { names: ['C', 'A', 'B'], base: [1, 2], related: true, grid: true, w: 12, h: 10 })
const OBTUSE = triSpec([[2, 2], [4, 9], [11, 9]], { names: ['C', 'A', 'B'], base: [1, 2], foot: 'D', w: 12, h: 10 })

export const TEACH_5A: Record<string, SlideDef[]> = {
  // ---------------------------------------------------------------- Ch 1: whole numbers
  'tb5a-c1-numbers': [
    learn('n-mil', 'Numbers to 10 million', [
      ['kai', '10 hundred thousands make *1 million*.', <Eq key="a" size={0.8}>10 × 100 000 = 1 000 000</Eq>, null, { top: true }],
      ['jessie', 'A 7-digit number goes up to the *millions*.', <Table key="b" head={PLACES} rows={[[3, 4, 5, 2, 1, 6, 0]]} />, null, { top: true, left: true, wide: true }],
      ['pip', 'Read it in *groups of three*.', <Eq key="c" size={0.8}>3 | 452 | 160</Eq>, null, { top: true }],
    ], { intro: 'A million has *six zeros*: 1 000 000.', payoff: <span>three million, four hundred and fifty-two thousand, one hundred and sixty</span> }),
    example('n-wk', 'Words to numerals', 'Write *two million, forty thousand and nine* in numerals.', [
      ['kai', 'Two million: 2 in the millions place.', <Table key="a" head={PLACES} rows={[[2, '', '', '', '', '', '']]} />, null, { top: true, wide: true }],
      ['bolt', 'Forty thousand: 4 ten thousands.', <Table key="b" head={PLACES} rows={[[2, 0, 4, 0, '', '', '']]} />, null, { top: true, left: true, wide: true }],
      ['pip', 'Nine ones. Zeros fill the rest.', <Table key="c" head={PLACES} rows={[[2, 0, 4, 0, 0, 0, 9]]} />, null, { top: true, wide: true }],
    ], { payoff: <span><b>2 040 009</b></span> }),
    oops('n-wo', 'Groups of three digits', [
      ['bolt', 'Two million, forty thousand and nine = 240 009', <Scrawl key="a" note="only 6 digits">240 009</Scrawl>, 'wrong'],
      ['pip', 'After the millions, *6 more digits*: 2 040 009.', <Eq key="b">2 | 040 | 009</Eq>, 'right', { left: true }],
    ], { intro: 'Millions, then 3 thousands digits, then 3 ones digits.' }),
    quiz('n-chk', [
      ['Value of the 7 in 6 703 215?', ['7000', '700 000', '70 000'], 1, 'Hundred thousands place.'],
      ['5 000 000 + 30 000 + 8 = ?', ['5 030 008', '5 300 008', '530 008'], 0, 'Zeros fill the empty places.'],
      ['How many thousands make 1 million?', ['100', '1000', '10 000'], 1, '1000 × 1000.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 2: whole numbers (2)
  'tb5a-c2-mul10': [
    learn('m10-how', 'Multiplying by 10, 100 and 1000', [
      ['kai', '× 10: every digit moves *1 place left*.', <NumSteps key="a" steps={['3', '× 10', '30']} />, null, { top: true }],
      ['jessie', '× 100: two places. × 1000: three.', <NumSteps key="b" steps={['3', '× 100', '300']} />, null, { top: true, left: true }],
      ['pip', 'Zeros fill the empty places.', <NumSteps key="c" steps={['245', '× 10', '2450', '× 100', '245 000']} />, null, { top: true, wide: true }],
    ], { intro: 'The number becomes 10, 100 or 1000 *times as much*.' }),
    quiz('m10-chk', [
      ['67 × 100 = ?', ['670', '6700', '67 000'], 1, 'Two places left.'],
      ['408 × 1000 = ?', ['408 000', '40 800', '4 080 000'], 0, 'Three zeros.'],
      ['? × 10 = 5930', ['593', '59 300', '5930'], 0, 'Undo: ÷ 10.'],
    ]),
  ],
  'tb5a-c2-multens': [
    learn('mt-how', 'Multiplying by tens, hundreds and thousands', [
      ['kai', 'Split it: 400 = 4 × 100.', <Eq key="a" size={0.8}>36 × 400 = 36 × 4 × 100</Eq>, null, { top: true }],
      ['jessie', '36 × 4 = 144, then × 100.', <NumSteps key="b" steps={['36', '× 4', '144', '× 100', '14 400']} />, null, { top: true, left: true, wide: true }],
      ['pip', 'Great for estimating: 487 × 32 ≈ *15 000*.', <Eq key="c">500 × 30 = 15 000</Eq>, null, { top: true }],
    ], { intro: '× the digit first, then × 10, 100 or 1000.' }),
    quiz('mt-chk', [
      ['52 × 30 = ?', ['1560', '156', '15 600'], 0, '52 × 3, then × 10.'],
      ['18 × 600 = ?', ['10 800', '1080', '108 000'], 0, '18 × 6 = 108.'],
      ['7 × 8000 = ?', ['56 000', '5600', '560 000'], 0, '7 × 8 = 56.'],
    ]),
  ],
  'tb5a-c2-div10': [
    learn('d10-how', 'Dividing by 10, 100 and 1000', [
      ['kai', '÷ 10: every digit moves *1 place right*.', <NumSteps key="a" steps={['32 000', '÷ 10', '3200']} />, null, { top: true }],
      ['jessie', '÷ 1000: three places.', <NumSteps key="b" steps={['32 000', '÷ 10', '3200', '÷ 10', '320', '÷ 10', '32']} />, null, { top: true, left: true, wide: true }],
      ['pip', 'Dividing *undoes* multiplying.', <Eq key="c" size={0.8}>32 × 1000 = 32 000</Eq>],
    ], { intro: 'The number becomes 10, 100 or 1000 *times smaller*.' }),
    quiz('d10-chk', [
      ['8400 ÷ 100 = ?', ['84', '840', '8.4'], 0, 'Two places right.'],
      ['750 000 ÷ 1000 = ?', ['750', '7500', '75'], 0, 'Drop three zeros.'],
      ['? ÷ 10 = 406', ['4060', '40.6', '40 600'], 0, 'Undo: × 10.'],
    ]),
  ],
  'tb5a-c2-divtens': [
    learn('dt-how', 'Dividing by tens, hundreds and thousands', [
      ['kai', '4800 ÷ 60: ÷ 10 first, then ÷ 6.', <NumSteps key="a" steps={['4800', '÷ 10', '480', '÷ 6', '80']} />, null, { top: true, wide: true }],
      ['jessie', '72 000 ÷ 900: ÷ 100, then ÷ 9.', <NumSteps key="b" steps={['72 000', '÷ 100', '720', '÷ 9', '80']} />, null, { top: true, left: true, wide: true }],
      ['pip', 'Check by multiplying back ✓', <Eq key="c">80 × 900 = 72 000</Eq>],
    ], { intro: 'Split the divisor: 60 = 10 × 6.' }),
    quiz('dt-chk', [
      ['5600 ÷ 70 = ?', ['80', '8', '800'], 0, '560 ÷ 7.'],
      ['24 000 ÷ 300 = ?', ['80', '800', '8'], 0, '240 ÷ 3.'],
      ['63 000 ÷ 9000 = ?', ['7', '70', '700'], 0, '63 ÷ 9.'],
    ]),
  ],
  'tb5a-c2-order': [
    learn('oo-how', 'Order of operations', [
      ['kai', 'Many operations in one line. Which first?', <Eq key="a">20 − 12 ÷ 4 × 2</Eq>, null, { top: true }],
      ['jessie', '*× and ÷ first*, left to right: 6.', <Eq key="b">20 − 6</Eq>, null, { top: true, left: true }],
      ['pip', '*Then + and −*: 20 − 6 = *14*.', <Eq key="c">= 14</Eq>],
    ], { intro: 'One order, so everyone gets the *same answer*.', payoff: <span>Only + and −? Left to right: 50 − 20 + 5 = 35</span> }),
    oops('oo-wo', 'Multiply and divide before subtracting', [
      ['bolt', 'I did 20 − 12 first. It is 4!', <Scrawl key="a" note="− went first">4</Scrawl>, 'wrong'],
      ['pip', '÷ and × come before −. It is *14*.', <Eq key="b">20 − 6 = 14</Eq>, 'right', { left: true }],
    ], { intro: '× ÷ beat + −.' }),
    quiz('oo-chk', [
      ['8 + 6 × 5 = ?', ['70', '38', '19'], 1, '6 × 5 first.'],
      ['36 ÷ 4 − 2 × 3 = ?', ['3', '21', '15'], 0, '9 − 6.'],
      ['45 − 15 + 10 = ?', ['20', '40', '30'], 1, 'Left to right.'],
    ]),
  ],
  'tb5a-c2-brackets': [
    learn('br-how', 'Brackets first', [
      ['kai', '*Brackets* go first.', <Eq key="a">(20 − 12) ÷ 4 × 2</Eq>, null, { top: true }],
      ['jessie', 'Inside first: 8. Then 8 ÷ 4 × 2 = *4*.', <Eq key="b">8 ÷ 4 × 2 = 4</Eq>, null, { left: true }],
      ['pip', 'Brackets turn two steps into one line.', <Eq key="c" size={0.8}>(3 × 2 + 7) ÷ 2 = 6.5</Eq>, null, { top: true }],
    ], { intro: '*( )* → *× ÷* → *+ −*, each left to right.' }),
    match('br-match', 'Match the answer', [
      ['(8 + 6) × 5', '70'],
      ['8 + 6 × 5', '38'],
      ['48 ÷ (4 + 2)', '8'],
      ['48 ÷ 4 + 2', '14'],
    ], [3, 0, 2, 1], 'Brackets change the answer!', 'Brackets first, then × ÷.'),
    quiz('br-chk', [
      ['100 − (25 + 15) × 2 = ?', ['20', '150', '120'], 0, '40 × 2 = 80.'],
      ['(9 − 3) × (2 + 5) = ?', ['42', '20', '13'], 0, '6 × 7.'],
    ]),
  ],
  'tb5a-c2-word': [
    example('bw-wk', 'Big numbers in a story', 'A factory made 24 600 toys in 6 days, the same number each day. It packs them in boxes of 20. How many boxes does it fill each day?', [
      ['kai', 'One day first: 24 600 ÷ 6.', <Eq key="a">24 600 ÷ 6 = 4100</Eq>, null, { top: true }],
      ['pip', 'Boxes: 4100 ÷ 20 = *205*.', <NumSteps key="b" steps={['4100', '÷ 10', '410', '÷ 2', '205']} />, null, { left: true, wide: true }],
    ], { payoff: <span>It fills <b>205</b> boxes each day.</span> }),
    cheat('w2-rem', 'Whole numbers', [
      [<Eq key="a" size={0.7}>245 × 100 = 24 500</Eq>, '× 10, 100, 1000: digits move *left*'],
      [<Eq key="b" size={0.7}>32 000 ÷ 1000 = 32</Eq>, '÷ 10, 100, 1000: digits move *right*'],
      [<Eq key="c" size={0.7}>( ) → × ÷ → + −</Eq>, 'Order of operations'],
    ], 'Brackets first!'),
    quiz('bw-chk', [
      ['45 rows of 300 seats. How many seats?', ['13 500', '1350', '135 000'], 0, '45 × 3 × 100.'],
      ['$84 000 shared by 400 workers. Each gets?', ['$210', '$21', '$2100'], 0, '840 ÷ 4.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 3: fractions and division
  'tb5a-c3-fracdiv': [
    learn('fd-how', 'Division gives a fraction', [
      ['kai', '1 tart shared by 3: each gets *1/3*.', <ShareWholes key="a" a={1} b={3} label={false} />, null, { top: true }],
      ['jessie', '2 pizzas shared by 3: each gets *2/3*.', <ShareWholes key="b" a={2} b={3} label={false} />, null, { top: true, left: true }],
      ['pip', '5 shared by 4: *1 1/4* each.', <ShareWholes key="c" a={5} b={4} size={3.4} label={false} />, null, { top: true }],
    ], { intro: '*a ÷ b = a/b*. The number being divided goes on top.', payoff: <span>2 ÷ 3 = 2/3 · 5 ÷ 4 = 5/4 = 1 1/4</span> }),
    oops('fd-wo', 'The divided number goes on top', [
      ['bolt', '2 ÷ 3 = 3/2', <Scrawl key="a" note="that is more than 1">3/2</Scrawl>, 'wrong'],
      ['pip', '2 shared by 3: less than 1 each. *2/3*.', <ShareWholes key="b" a={2} b={3} label={false} />, 'right', { left: true }],
    ], { intro: 'Sharing a small amount by many gives *less than 1*.' }),
    quiz('fd-chk', [
      ['3 ÷ 5 = ?', ['3/5', '5/3', '1 2/3'], 0, 'Divided number on top.'],
      ['7 ÷ 2 = ?', ['2/7', '3 1/2', '3 1/7'], 1, '7/2 as a mixed number.'],
      ['4 ℓ shared by 5 friends. Each gets?', ['4/5 ℓ', '5/4 ℓ', '1 ℓ'], 0, '4 ÷ 5.'],
    ]),
  ],
  'tb5a-c3-fracdec': [
    learn('fe-how', 'Fractions as decimals', [
      ['kai', 'Rename to hundredths: 3/4 = 75/100 = *0.75*.', <FracSteps key="a" steps={['3/4', '×25', '75/100']} />, null, { top: true }],
      ['jessie', 'Or divide: 3/8 = 3 ÷ 8. Write 3.000.', <LDiv key="b" by={8} n="3.000" q="0.   " />, null, { left: true }],
      ['pip', 'Keep going: *0.375*.', <LDiv key="c" by={8} n="3.000" q="0.375" lines={['2 4  ', '---  ', '  60 ', '  56 ', '  -- ', '   40', '   40', '   --', '    0']} size={0.65} />, null, { top: true }],
    ], { intro: 'A fraction is a division: *numerator ÷ denominator*.', payoff: <span>2/3 = 0.666… ≈ 0.67</span> }),
    quiz('fe-chk', [
      ['2/5 as a decimal?', ['0.25', '0.4', '2.5'], 1, '2/5 = 4/10.'],
      ['7/8 as a decimal?', ['0.875', '0.78', '0.87'], 0, '7 ÷ 8.'],
      ['5/6 to 2 decimal places?', ['0.83', '0.56', '0.86'], 0, '0.833…'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 4: four operations of fractions
  'tb5a-c4-addsub': [
    learn('ms-how', 'Adding mixed numbers', [
      ['kai', 'Add the *wholes*: 2 + 1 = 3.', <Eq key="a">2 1/2 + 1 2/3</Eq>, null, { top: true }],
      ['jessie', 'Rename the fractions as sixths.', <Stack key="b" gap={0.4}><FracSteps steps={['1/2', '×3', '3/6']} /><FracSteps steps={['2/3', '×2', '4/6']} /></Stack>, null, { left: true }],
      ['pip', '3 + 7/6 = 3 + 1 1/6 = *4 1/6*.', <Eq key="c">3 + 7/6 = 4 1/6</Eq>, null, { top: true }],
    ], { intro: 'Wholes, then fractions with a *common denominator*.' }),
    example('ms-wk', 'Subtracting with renaming', '4 1/4 − 1 2/3 = ?', [
      ['kai', 'Twelfths: 4 3/12 − 1 8/12. 3 < 8!', <Eq key="a">4 3/12 − 1 8/12</Eq>, null, { top: true }],
      ['bolt', 'Rename 1 whole: 4 3/12 = 3 15/12.', <Eq key="b">4 3/12 = 3 15/12</Eq>, null, { top: true, left: true }],
      ['pip', '3 15/12 − 1 8/12 = *2 7/12*.', <Eq key="c">3 15/12 − 1 8/12 = 2 7/12</Eq>],
    ], { payoff: <span>4 1/4 − 1 2/3 = <b>2 7/12</b></span> }),
    oops('ms-wo', 'Rename a whole, do not swap', [
      ['bolt', '3/12 − 8/12 is too small. Do 8/12 − 3/12!', <Scrawl key="a" note="swapped the fractions">3 5/12</Scrawl>, 'wrong'],
      ['pip', 'Rename 1 whole as 12/12: *2 7/12*.', <Eq key="b">3 15/12 − 1 8/12 = 2 7/12</Eq>, 'right', { left: true }],
    ], { intro: 'Always take the *second* fraction from the first.' }),
    quiz('ms-chk', [
      ['1 3/4 + 2 1/2 = ?', ['4 1/4', '3 4/6', '3 1/4'], 0, '3 + 5/4.'],
      ['5 1/3 − 2 5/6 = ?', ['2 1/2', '3 1/2', '2 2/3'], 0, 'Rename: 4 8/6.'],
      ['3 − 1 3/8 = ?', ['1 5/8', '2 3/8', '2 5/8'], 0, '3 = 2 8/8.'],
    ]),
  ],
  'tb5a-c4-wordas': [
    example('wa-wk', 'Mixed numbers in a story', 'Omar’s bag is 2 3/4 kg. Mira’s bag is 1 5/6 kg lighter. What is the total mass of the two bags?', [
      ['kai', 'Mira’s bag is shorter by 1 5/6 kg.', <BarBox key="a" unit="kg" rows={[{ name: 'Omar', parts: [{ v: 11, label: '2 3/4 kg' }] }, { name: 'Mira', parts: [{ v: 3.67, label: '?', tone: 1 }, { v: 7.33, label: '1 5/6 kg', tone: 3 }] }]} />, null, { top: true, wide: true }],
      ['bolt', 'Mira: 2 9/12 − 1 10/12 = *11/12 kg*.', <Eq key="b" size={0.8}>1 21/12 − 1 10/12 = 11/12</Eq>, null, { left: true }],
      ['pip', 'Total: 2 9/12 + 11/12 = *3 2/3 kg*.', <Eq key="c" size={0.8}>2 20/12 = 3 8/12 = 3 2/3</Eq>, null, { top: true }],
    ], { payoff: <span>The total mass is <b>3 2/3 kg</b>.</span> }),
    quiz('wa-chk', [
      ['A 4 1/2 m ribbon. 1 3/4 m cut off. Left?', ['2 3/4 m', '3 1/4 m', '2 1/4 m'], 0, '3 6/4 − 1 3/4.'],
      ['Ran 2 2/5 km, walked 1 1/2 km. Total?', ['3 9/10 km', '3 3/7 km', '4 1/10 km'], 0, 'Tenths: 4/10 + 5/10.'],
    ]),
  ],
  'tb5a-c4-fxw': [
    learn('fw-how', 'A fraction times a whole number', [
      ['kai', '3/4 × 12 is *3/4 of 12*. 1 unit = 3.', <BarBox key="a" rows={[{ parts: [3, 3, 3, 3].map((v, i) => ({ v, label: '3', tone: (i < 3 ? 1 : 0) as 0 | 1 })) }]} total={{ v: 12 }} />, null, { top: true, wide: true }],
      ['jessie', '3 units = *9*. Or (3 × 12)/4 = 36/4.', <Eq key="b">3/4 × 12 = 36/4 = 9</Eq>, null, { left: true }],
      ['pip', 'The answer can be a fraction.', <Eq key="c">2/5 × 7 = 14/5 = 2 4/5</Eq>, null, { top: true }],
    ], { intro: 'Multiply the *numerator*. Cancel first to keep it small.' }),
    quiz('fw-chk', [
      ['2/3 × 18 = ?', ['12', '6', '27'], 0, '18 ÷ 3 × 2.'],
      ['5/8 × 24 = ?', ['15', '3', '40'], 0, '24 ÷ 8 × 5.'],
      ['3/4 × 5 = ?', ['3 3/4', '15', '3/20'], 0, '15/4.'],
    ]),
  ],
  'tb5a-c4-fxf': [
    learn('ff-how', 'A fraction of a fraction', [
      ['kai', '2/3 × 3/4: shade *3/4* one way.', <FracArea key="a" a={[2, 3]} b={[3, 4]} show="cols" size={15} />, null, { top: true }],
      ['jessie', 'Take *2/3* of it the other way. 6 of 12 parts.', <FracArea key="b" a={[2, 3]} b={[3, 4]} size={15} />, null, { top: true, left: true }],
      ['pip', 'Tops × tops, bottoms × bottoms: *1/2*.', <FracSteps key="c" steps={['6/12', '÷6', '1/2']} />, null, { top: true }],
    ], { intro: 'Multiply the *numerators*. Multiply the *denominators*.', payoff: <span>2/3 × 3/4 = 6/12 = 1/2</span> }),
    oops('ff-wo', 'Multiply across, do not add', [
      ['bolt', '2/3 × 3/4 = 5/7', <Scrawl key="a" note="added tops and bottoms">5/7</Scrawl>, 'wrong'],
      ['pip', 'A fraction *of* a fraction is smaller: *1/2*.', <FracArea key="b" a={[2, 3]} b={[3, 4]} size={15} />, 'right', { left: true }],
    ], { intro: '5/7 is bigger than 2/3. That cannot be right!' }),
    quiz('ff-chk', [
      ['1/2 × 1/3 = ?', ['1/6', '2/5', '1/5'], 0, '1 × 1 over 2 × 3.'],
      ['3/5 × 5/6 = ?', ['1/2', '8/11', '15/11'], 0, 'Cancel the 5s.'],
      ['4/9 × 3/8 = ?', ['1/6', '7/17', '12/9'], 0, '12/72.'],
    ]),
  ],
  'tb5a-c4-mxw': [
    learn('mw-how', 'A mixed number times a whole number', [
      ['kai', 'Make it improper first: 2 1/3 = *7/3*.', <Eq key="a">2 1/3 = 7/3</Eq>, null, { top: true }],
      ['jessie', '7/3 × 4 = 28/3 = *9 1/3*.', <Eq key="b">7/3 × 4 = 28/3 = 9 1/3</Eq>, null, { left: true }],
      ['pip', 'Check: wholes and thirds separately ✓', <Eq key="c" size={0.8}>8 + 1 1/3 = 9 1/3</Eq>, null, { top: true }],
    ], { intro: '*Improper fraction* first, then multiply.' }),
    quiz('mw-chk', [
      ['1 1/2 × 6 = ?', ['9', '6 1/2', '7'], 0, '3/2 × 6.'],
      ['3 2/5 × 5 = ?', ['17', '15 2/5', '15'], 0, '17/5 × 5.'],
      ['2 3/4 × 3 = ?', ['8 1/4', '6 3/4', '6 9/4'], 0, '11/4 × 3 = 33/4.'],
    ]),
  ],
  'tb5a-c4-word': [
    example('fwd-rem', 'A fraction of the remainder', 'Faris had $120. He spent 1/3 of it on shoes and 1/4 of the remainder on a book. How much did he have left?', [
      ['kai', 'Shoes: 1/3 × $120 = $40. Left: $80.', <BarBox key="a" unit="$" rows={[{ parts: [{ v: 40, label: '$40 shoes', tone: 3 }, { v: 80, label: '$80', tone: 1 }] }]} total={{ v: '$120' }} />, null, { top: true, wide: true }],
      ['bolt', 'Book: 1/4 of *$80*, not $120 = $20.', <BarBox key="b" unit="$" rows={[{ parts: [{ v: 20, label: '$20', tone: 2 }, { v: 20, label: '$20', tone: 1 }, { v: 20, label: '$20', tone: 1 }, { v: 20, label: '$20', tone: 1 }] }]} total={{ v: '$80' }} />, null, { top: true, left: true, wide: true }],
      ['pip', 'Left: $80 − $20 = *$60*.', <Eq key="c">$80 − $20 = $60</Eq>],
    ], { payoff: <span>He had <b>$60</b> left.</span> }),
    example('fwd-whole', 'Finding the whole from a part', '3/5 of a number is 24. What is the number?', [
      ['kai', '3 units = 24, so 1 unit = 8.', <BarBox key="a" rows={[{ parts: [8, 8, 8, 8, 8].map((v, i) => ({ v, label: i < 3 ? '8' : '?', tone: (i < 3 ? 1 : 0) as 0 | 1 })) }]} total={{ v: '?' }} />, null, { top: true, wide: true }],
      ['pip', '5 units = 5 × 8 = *40*.', <Eq key="b">5 × 8 = 40</Eq>, null, { left: true }],
    ], { payoff: <span>The number is <b>40</b>.</span> }),
    cheat('fo-rem', 'Fractions', [
      [<Eq key="a" size={0.7}>4 3/12 = 3 15/12</Eq>, 'Mixed ±: rename a whole'],
      [<Eq key="b" size={0.7}>3/4 × 12 = 9</Eq>, '× whole: cancel first'],
      [<Eq key="c" size={0.7}>2/3 × 3/4 = 1/2</Eq>, 'Tops × tops, bottoms × bottoms'],
    ], 'A fraction of the *remainder*!'),
    quiz('fwd-chk', [
      ['60 beads. Used 2/5, then 1/2 of the rest. Left?', ['18', '24', '12'], 0, 'Rest: 36. Half of 36.'],
      ['2/7 of the pupils are girls. 30 boys. Total pupils?', ['42', '35', '105'], 0, '5 units = 30.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 5: area of a triangle
  'tb5a-c5-bh': [
    learn('bh-what', 'Base and height of a triangle', [
      ['kai', 'Any side can be the *base*. Here it is AB.', fig('a', ACUTE), null, { top: true }],
      ['jessie', 'The *height* CD meets the base at *90°*.', fig('b', ACUTE), null, { top: true, left: true }],
      ['pip', 'Obtuse? The height can be *outside*.', fig('c', OBTUSE)],
    ], { intro: 'Height ⊥ base, from the *opposite corner*.', payoff: <span>In a right-angled triangle, the two short sides are base and height.</span> }),
    oops('bh-wo', 'The height is not the slanting side', [
      ['bolt', 'The height is AC.', fig('a', ACUTE, 10), 'wrong'],
      ['pip', 'The height is *CD*: it meets AB at 90°.', fig('b', ACUTE, 10), 'right', { left: true }],
    ], { intro: 'A slanting side is *longer* than the height.' }),
    truefalse('bh-tf', 'Is it true?', [
      ['The height meets the base at a right angle.', true, 'Height ⊥ base.'],
      ['The height is always inside the triangle.', false, 'In an obtuse-angled triangle it can be outside.'],
      ['Any side of a triangle can be the base.', true, 'Pick the side; its height comes from the opposite corner.'],
    ]),
  ],
  'tb5a-c5-area': [
    learn('ta-how', 'Area of a triangle', [
      ['kai', 'Draw the *related rectangle* around it.', fig('a', RELATED), null, { top: true }],
      ['jessie', 'The triangle is *half* the rectangle.', fig('b', RELATED), null, { top: true, left: true }],
      ['pip', 'Base 8 cm, height 5 cm: *20 cm²*.', <Eq key="c">1/2 × 8 × 5 = 20</Eq>],
    ], { intro: 'Area of triangle = *1/2 × base × height*.' }),
    example('ta-wk', 'An obtuse-angled triangle', 'Base 6 cm. Its height, outside the triangle, is 7 cm. Find the area.', [
      ['kai', 'Same formula for every triangle.', fig('a', OBTUSE), null, { top: true }],
      ['pip', '1/2 × 6 × 7 = *21 cm²*.', <Eq key="b">1/2 × 6 × 7 = 21</Eq>, null, { left: true }],
    ], { payoff: <span>The area is <b>21 cm²</b>.</span> }),
    quiz('ta-chk', [
      ['Base 10 m, height 4 m. Area?', ['20 m²', '40 m²', '14 m²'], 0, 'Half of 40.'],
      ['Base 9 cm, height 6 cm. Area?', ['27 cm²', '54 cm²', '15 cm²'], 0, 'Half of 54.'],
      ['Area 30 cm², base 12 cm. Height?', ['5 cm', '2.5 cm', '18 cm'], 0, '1/2 × 12 × ? = 30.'],
    ]),
  ],
  'tb5a-c5-composite': [
    example('tc-how', 'Composite figures', 'A house shape: a rectangle 8 cm by 5 cm with a roof triangle of base 8 cm and height 3 cm. Find its area.', [
      ['kai', 'Rectangle: 8 × 5 = 40.', <Eq key="a">8 × 5 = 40</Eq>, null, { top: true }],
      ['bolt', 'Roof: 1/2 × 8 × 3 = 12.', <Eq key="b">1/2 × 8 × 3 = 12</Eq>, null, { top: true, left: true }],
      ['pip', 'Add: 40 + 12 = *52 cm²*.', <Eq key="c">40 + 12 = 52</Eq>],
    ], { payoff: <span>The area is <b>52 cm²</b>.</span> }),
    cheat('tr-rem', 'Triangles', [
      [fig('a', ACUTE, 8), 'Height ⊥ base'],
      [<Eq key="b" size={0.7}>1/2 × b × h</Eq>, 'Area of a triangle'],
      [<Eq key="c" size={0.7}>60 − 15 − 15</Eq>, 'Split and add, or take away'],
    ], 'Half the rectangle!'),
    quiz('tc-chk', [
      ['A 6 cm square with a triangle (base 6 cm, height 4 cm) on top. Area?', ['48 cm²', '60 cm²', '40 cm²'], 0, '36 + 12.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 6: volume
  'tb5a-c6-cubic': [
    learn('cu-what', 'Volume in unit cubes', [
      ['kai', '*Volume* is the space a solid takes up.', <Cubes key="a" cubes={cuboidCubes(3, 2, 2)} size={9} />, null, { top: true }],
      ['jessie', 'Count by layers: 6 + 6 = *12 cubes*.', <Row key="b"><Cubes cubes={cuboidCubes(3, 2, 1)} size={6} /><Cubes cubes={cuboidCubes(3, 2, 2)} size={6} /></Row>, null, { top: true, left: true, wide: true }],
      ['pip', 'Count the *hidden* cubes too: 9 here.', <Cubes key="c" cubes={STEP} size={9} />],
    ], { intro: 'Measure volume by counting *unit cubes*.' }),
    quiz('cu-chk', [
      ['Unit cubes in a 4 × 3 × 2 cuboid?', ['24', '9', '12'], 0, '12 in a layer, 2 layers.'],
      ['10 cubes or 12 cubes: which has more volume?', ['10 cubes', '12 cubes'], 1, 'More cubes, more space.'],
    ]),
  ],
  'tb5a-c6-cm3': [
    learn('cm-what', 'Cubic centimetres and cubic metres', [
      ['kai', 'A 1 cm cube: *1 cm³*. About a sugar cube.', <Box key="a" l={1} b={1} h={1} labels={['1 cm', '1 cm', '1 cm']} size={6} />, null, { top: true }],
      ['jessie', 'A 1 m cube: *1 m³*. For rooms and tanks.', <Box key="b" l={1} b={1} h={1} labels={['1 m', '1 m', '1 m']} size={7} colour="#a9d8ff" />, null, { top: true, left: true }],
    ], { intro: 'Volume is measured in *cubic units*.' }),
    truefalse('cm-tf', 'Right unit?', [
      ['A dice is measured in cm³.', true, 'It is small: cm³.'],
      ['A classroom is measured in cm³.', false, 'Big spaces use m³.'],
      ['A swimming pool is measured in m³.', true, 'It holds many 1 m cubes.'],
    ]),
    quiz('cm-chk', [
      ['A shoebox is measured in …', ['cm³', 'm³'], 0, 'It is small.'],
      ['5 m³ is the space of …', ['5 cubes with 1 m edges', '5 cubes with 1 cm edges'], 0, 'm³ uses metres.'],
    ]),
  ],
  'tb5a-c6-iso': [
    learn('is-how', 'Drawing cubes and cuboids', [
      ['kai', 'Vertical edges stay *vertical*.', <IsoDraw key="a" {...isoBox(1, 1, 1)} size={8} />, null, { top: true }],
      ['jessie', 'Front face first, then the slanting edges.', <IsoDraw key="b" {...isoBox(2, 2, 2)} size={10} />, null, { top: true, left: true }],
      ['pip', '4 by 2 by 3: count 4 along, 2 back, 3 up.', <IsoDraw key="c" {...isoBox(4, 2, 3)} size={12} />],
    ], { intro: 'Use *isometric dot paper* and a ruler.' }),
    quiz('is-chk', [
      ['On isometric paper, which edges stay straight up?', ['vertical edges', 'slanting edges', 'none'], 0, 'Up stays up.'],
    ]),
  ],
  'tb5a-c6-views': [
    learn('vw-how', 'Top, front and side views', [
      ['kai', 'A solid looks different from each side.', <Cubes key="a" cubes={STEP} size={9} />, null, { top: true }],
      ['jessie', 'Look *down*, from the *front*, from the *side*.', <Views key="b" cubes={STEP} />, null, { top: true, left: true, wide: true }],
      ['pip', 'One square for each cube face we can see.', <Views key="c" cubes={STEP} which={['top']} />],
    ], { intro: 'Each view is drawn on a *square grid*.' }),
    quiz('vw-chk', [
      ['A cube seen from the top looks like a …', ['square', 'cube', 'triangle'], 0, 'One flat face.'],
      ['Can two different solids have the same front view?', ['yes', 'no'], 0, 'Hidden cubes do not show.'],
    ]),
  ],
  'tb5a-c6-cuboid': [
    learn('vc-how', 'Volume of a cuboid', [
      ['kai', 'Bottom layer: 5 × 3 = 15 cubes.', <Box key="a" l={5} b={3} h={1} labels={['5 cm', '3 cm', '1 cm']} grid />, null, { top: true }],
      ['jessie', '4 layers: 15 × 4 = *60 cm³*.', <Box key="b" l={5} b={3} h={4} labels={['5 cm', '3 cm', '4 cm']} grid />, null, { top: true, left: true }],
      ['pip', 'A cube: 4 × 4 × 4 = *64 cm³*.', <Box key="c" l={4} b={4} h={4} labels={['4 cm', '4 cm', '4 cm']} colour="#ffd23f" />],
    ], { intro: 'Volume = *length × breadth × height*.' }),
    example('vc-wk', 'Finding an edge', 'A cuboid has a volume of 120 cm³, length 6 cm and breadth 4 cm. Find its height.', [
      ['kai', '6 × 4 × height = 120.', <Eq key="a">24 × h = 120</Eq>, null, { top: true }],
      ['pip', 'Height = 120 ÷ 24 = *5 cm*.', <Eq key="b">120 ÷ 24 = 5</Eq>, null, { left: true }],
    ], { payoff: <span>The height is <b>5 cm</b>.</span> }),
    quiz('vc-chk', [
      ['7 cm × 3 cm × 2 cm cuboid. Volume?', ['42 cm³', '12 cm³', '21 cm³'], 0, '7 × 3 × 2.'],
      ['Cube with 5 m edges. Volume?', ['125 m³', '15 m³', '25 m³'], 0, '5 × 5 × 5.'],
      ['A cube of 27 cm³. Each edge?', ['3 cm', '9 cm', '7 cm'], 0, '? × ? × ? = 27.'],
    ]),
  ],
  'tb5a-c6-liquid': [
    learn('lq-how', 'Volume of liquids', [
      ['kai', 'A 10 cm cube holds exactly *1 litre*.', <Box key="a" l={10} b={10} h={10} labels={['10 cm', '10 cm', '10 cm']} glass water={10} size={8} />, null, { top: true }],
      ['jessie', '1 ℓ = 1000 cm³, so *1 ml = 1 cm³*.', <Eq key="b">1 ml = 1 cm³</Eq>, null, { left: true }],
      ['pip', 'Water 15 cm deep: 30 × 20 × 15 = *9 ℓ*.', <Box key="c" l={30} b={20} h={20} labels={['30 cm', '20 cm', '20 cm']} glass water={15} size={10} />, null, { top: true }],
    ], { intro: 'Use the *water’s height*, not the tank’s.', payoff: <span>9000 cm³ = 9000 ml = 9 ℓ</span> }),
    oops('lq-wo', '1000 cm³ make 1 litre', [
      ['bolt', '9000 cm³ = 90 ℓ', <Scrawl key="a" note="divided by 100">90 ℓ</Scrawl>, 'wrong'],
      ['pip', '÷ 1000: *9 ℓ*.', <Eq key="b">9000 ÷ 1000 = 9</Eq>, 'right', { left: true }],
    ], { intro: 'cm³ to litres: divide by *1000*.' }),
    quiz('lq-chk', [
      ['2500 cm³ = ?', ['2.5 ℓ', '25 ℓ', '250 ℓ'], 0, '÷ 1000.'],
      ['3.2 ℓ = ?', ['3200 cm³', '320 cm³', '32 cm³'], 0, '× 1000.'],
    ]),
  ],
  'tb5a-c6-word': [
    example('vw2-wk', 'A tank being filled', 'A tank is 40 cm by 25 cm by 30 cm. Water is 18 cm deep. (a) How much water, in litres? (b) How much more fills it?', [
      ['kai', '(a) Water: 18 000 cm³ = *18 ℓ*.', <Box key="a" l={40} b={25} h={30} labels={['40 cm', '25 cm', '30 cm']} glass water={18} size={10} />, null, { top: true }],
      ['bolt', '(b) Empty part: 30 − 18 = 12 cm deep.', <Eq key="b">30 − 18 = 12</Eq>, null, { left: true }],
      ['pip', '40 × 25 × 12 = 12 000 cm³ = *12 ℓ*.', <Eq key="c" size={0.8}>40 × 25 × 12 = 12 000</Eq>, null, { top: true }],
    ], { payoff: <span>(a) <b>18 ℓ</b> (b) <b>12 ℓ</b></span> }),
    cheat('vo-rem', 'Volume', [
      [<Eq key="a" size={0.7}>l × b × h</Eq>, 'Volume of a cuboid'],
      [<Eq key="b" size={0.7}>4 × 4 × 4</Eq>, 'Cube: edge × edge × edge'],
      [<Eq key="c" size={0.7}>1 ℓ = 1000 cm³</Eq>, '1 ml = 1 cm³'],
    ], 'Use the water’s height!'),
    quiz('vw2-chk', [
      ['A 50 × 20 × 30 cm tank is half full. Litres?', ['15 ℓ', '30 ℓ', '1.5 ℓ'], 0, '30 000 cm³ ÷ 2.'],
      ['Water fills a 20 × 10 × 10 cm box. How many ml?', ['2000 ml', '200 ml', '20 ml'], 0, '1 cm³ = 1 ml.'],
    ]),
  ],
}
