import type { SlideDef } from './decks'
import { Cap, Eq, Row } from './teach'
import { LDiv, Table, Vert } from './teach-vis'
import { DataTable, DotRows, DotSet, FracStrip, MultChart, Pies } from './p4'
import { CornerSplit, NamedAngle, Quad } from './p4b'
import { PlaceChart, Scrawl, Stack, cheat, example, learn, match, oops, quiz, truefalse } from './teach-comic'
import { BarBox, FracSteps, LineChart, NumLine, Protractor } from './teach-comic-pics'

/**
 * Teaching slides for Textbook 4A as comic strips: numbers to 100 000 and
 * rounding, factors and multiples, multiplying and dividing, tables and line
 * graphs, fractions, angles, squares and rectangles.
 */

const BLUE = '#3d7be0'
const GREEN = '#45b864'
const RED = '#e8423f'
const TEMP = { title: 'Temperature (°C)', cats: ['8 am', '9 am', '10 am', '11 am', '12 pm', '1 pm'], values: [26, 28, 31, 33, 32, 29], step: 2, min: 24, max: 34 }
/** x on a number line from lo to hi, hopping to the value it rounds to. */
const hop = (k: string, x: number, lo: number, hi: number, step: number, to: number, mid: number) => (
  <NumLine key={k} from={lo} to={hi} step={step} marks={[{ v: x, colour: RED }]} labels={[x, lo, hi, mid]} jumps={[{ from: x, to, colour: RED }]} />
)
const CLASSES = { head: ['Class', 'Boys', 'Girls'], rows: [['4A', 18, 20], ['4B', 21, 17], ['4C', 16, 22]] as (string | number)[][] }

export const TEACH_4A: Record<string, SlideDef[]> = {
  // ---------------------------------------------------------------- Ch 1: numbers to 100 000
  'tb4a-c1-count': [
    learn('c-tth', 'Counting in ten thousands', [
      ['kai', '10 thousands make *1 ten thousand*.', <Eq key="a">10 × 1000 = 10 000</Eq>, null, { top: true }],
      ['jessie', 'Start with the ten thousands, then count on.', <PlaceChart key="b" digits={[3, 4, 2, 5, 6]} values abbr />, null, { top: true, left: true, wide: true }],
      ['pip', 'It is *34 256*. Note the space after the thousands.', <Eq key="c">34 256</Eq>],
    ], { intro: 'Ten *ten-thousands* make *100 000*.', payoff: <span>10 × 10 000 = 100 000</span> }),
    quiz('c-chk', [
      ['How many ten thousands make 100 000?', ['10', '100', '1000'], 0, 'Count in ten thousands.'],
      ['6 ten thousands, 2 thousands and 9 ones = ?', ['629', '62 009', '60 209'], 1, 'Write 0 in the empty places.'],
      ['47 000, 48 000, 49 000, ?', ['50 000', '410 000', '49 100'], 0, '1000 more than 49 000.'],
    ]),
  ],
  'tb4a-c1-tth': [
    learn('p-pv', 'Place value to 100 000', [
      ['kai', 'A 5-digit number has *five places*.', <PlaceChart key="a" digits={[4, 7, 3, 0, 5]} abbr />, null, { top: true, wide: true }],
      ['jessie', 'The 4 is worth *40 000*. The 7 is worth *7000*.', <PlaceChart key="b" digits={[4, 7, 3, 0, 5]} glow={[0, 1]} values abbr />, null, { left: true, wide: true }],
    ], { intro: 'The value of a digit depends on its *place*.', payoff: <span>47 305 = 40 000 + 7000 + 300 + 5</span> }),
    example('p-wk', 'Words to numerals', 'Write *sixty thousand and eighty-two* in numerals.', [
      ['kai', 'Sixty thousand: 6 ten thousands, 0 thousands.', <PlaceChart key="a" digits={[6, 0, '', '', '']} glow={[0]} abbr />, null, { top: true, wide: true }],
      ['pip', 'No hundreds. Eighty-two: 8 tens, 2 ones.', <PlaceChart key="b" digits={[6, 0, 0, 8, 2]} glow={[2]} abbr />, null, { left: true, wide: true }],
    ], { payoff: <span>sixty thousand and eighty-two = <b>60 082</b></span> }),
    oops('p-wo', 'Every place needs a digit', [
      ['bolt', 'Sixty thousand and eighty-two is 6082!', <Scrawl key="a" note="only 4 digits">6082</Scrawl>, 'wrong'],
      ['pip', 'Sixty thousand has 5 digits: *60 082*.', <PlaceChart key="b" digits={[6, 0, 0, 8, 2]} glow={[1, 2]} abbr />, 'right', { left: true, wide: true }],
    ], { intro: 'Write *0* in every empty place.' }),
    quiz('p-chk', [
      ['What is the value of the 9 in 29 614?', ['9', '900', '9000'], 2, 'Which place is the 9 in?'],
      ['50 000 + 300 + 7 = ?', ['5037', '50 307', '53 007'], 1, 'No thousands, no tens.'],
      ['Which digit is in the ten thousands place in 81 436?', ['8', '1', '4'], 0, 'The first of five places.'],
    ]),
  ],
  'tb4a-c1-compare': [
    learn('cp-how', 'Comparing and ordering', [
      ['kai', '58 432 or 58 324? Start at the left.', <Table key="a" head={['', 'TTh', 'Th', 'H', 'T', 'O']} rows={[['58 432', 5, 8, 4, 3, 2], ['58 324', 5, 8, 3, 2, 4]]} />, null, { top: true, wide: true }],
      ['pip', 'Hundreds: 4 > 3. *58 432 > 58 324*.', <Eq key="b">58 432 &gt; 58 324</Eq>, null, { left: true }],
    ], { intro: 'Compare place by place from the *left*. Stop at the first difference.' }),
    oops('cp-wo', 'Compare from the left', [
      ['bolt', '99 999 has more nines, so it is bigger than 100 000!', <Scrawl key="a" note="count the digits">99 999 &gt; 100 000</Scrawl>, 'wrong'],
      ['pip', '100 000 has 6 digits. *99 999 < 100 000*.', <Eq key="b">99 999 &lt; 100 000</Eq>, 'right', { left: true }],
    ], { intro: 'More digits (with no zeros in front) means a *greater* number.' }),
    quiz('cp-chk', [
      ['Which is greater?', ['70 199', '70 911'], 1, 'Compare the hundreds.'],
      ['Order from the smallest: 40 950, 40 509, 49 005', ['40 509, 40 950, 49 005', '49 005, 40 950, 40 509', '40 950, 40 509, 49 005'], 0, 'Thousands first, then hundreds.'],
    ]),
  ],
  'tb4a-c1-patterns': [
    learn('pt-how', 'Patterns with big numbers', [
      ['kai', '+10 000 changes the ten thousands digit.', <Eq key="a" size={0.8}>35 600 → 45 600 → 55 600</Eq>, null, { top: true }],
      ['jessie', 'Watch for renaming: 9 thousands + 1 thousand.', <Eq key="b" size={0.8}>29 800 + 1000 = 30 800</Eq>, null, { left: true }],
    ], { intro: 'To find the rule, subtract one number from the *next*.' }),
    example('pt-wk', 'Find the rule', '62 450, 61 350, 60 250, ?, 58 050', [
      ['kai', '62 450 − 61 350 = 1100. Getting smaller.', <Eq key="a" size={0.8}>62 450 − 61 350 = 1100</Eq>, null, { top: true }],
      ['pip', 'Subtract 1100: *59 150*. It checks with 58 050!', <Eq key="b" size={0.8}>60 250 − 1100 = 59 150</Eq>, null, { left: true }],
    ], { payoff: <span>The missing number is <b>59 150</b>.</span> }),
    quiz('pt-chk', [
      ['10 000 more than 87 309?', ['97 309', '88 309', '187 309'], 0, 'Change the ten thousands digit.'],
      ['1000 less than 40 200?', ['30 200', '39 200', '40 100'], 1, 'Rename a ten thousand.'],
      ['15 250, 15 500, 15 750, ?', ['16 000', '15 1000', '15 900'], 0, 'Add 250.'],
    ]),
  ],
  'tb4a-c1-r10': [
    learn('r10-how', 'Rounding to the nearest ten', [
      ['kai', '74 lies between 70 and 80.', hop('a', 74, 70, 80, 1, 70, 75), null, { top: true }],
      ['jessie', 'It is nearer to 70. *74 ≈ 70*.', <Eq key="b">74 ≈ 70</Eq>, null, { left: true }],
      ['pip', 'Exactly halfway? *Round up*: 75 ≈ 80.', hop('c', 75, 70, 80, 1, 80, 75), null, { top: true }],
    ], { intro: 'To the nearest ten, look at the *ones digit*: 0–4 down, 5–9 up.', payoff: <span>≈ means “is approximately”</span> }),
    oops('r10-wo', 'Rounding up across a hundred', [
      ['bolt', '397 rounds up to 3910!', <Scrawl key="a" note="not a ten">3910</Scrawl>, 'wrong'],
      ['pip', 'The ten after 390 is *400*.', hop('b', 397, 390, 400, 1, 400, 395), 'right', { left: true }],
    ], { intro: '39 tens + 1 ten = *40 tens*.' }),
    quiz('r10-chk', [
      ['Round 63 to the nearest ten.', ['60', '70', '63'], 0, 'Ones digit 3: round down.'],
      ['Round 2085 to the nearest ten.', ['2080', '2090', '2100'], 1, 'Ones digit 5: round up.'],
      ['Round 6998 to the nearest ten.', ['6990', '7000', '6900'], 1, 'Round up across the hundreds.'],
    ]),
  ],
  'tb4a-c1-r100': [
    learn('r100-how', 'Rounding to the nearest hundred', [
      ['kai', '3462: between 3400 and 3500.', hop('a', 3462, 3400, 3500, 10, 3500, 3450), null, { top: true }],
      ['pip', 'Past the midpoint 3450. *3462 ≈ 3500*.', <Eq key="b">3462 ≈ 3500</Eq>, null, { left: true }],
    ], { intro: 'To the nearest hundred, look at the *tens digit*.' }),
    oops('r100-wo', 'Look only at the next place', [
      ['bolt', '3449: the 9 rounds the 4 up, so 3500!', <Scrawl key="a" note="rounded in a chain">3500</Scrawl>, 'wrong'],
      ['pip', 'Tens digit 4: round down. *3400*.', hop('b', 3449, 3400, 3500, 10, 3400, 3450), 'right', { left: true }],
    ], { intro: 'Do not round in a chain. Look at *one* place only.' }),
    quiz('r100-chk', [
      ['Round 5730 to the nearest hundred.', ['5700', '5800', '6000'], 0, 'Tens digit 3.'],
      ['Round 28 950 to the nearest hundred.', ['28 900', '29 000', '28 000'], 1, 'Tens digit 5: round up.'],
    ]),
  ],
  'tb4a-c1-r1000': [
    learn('r1k-how', 'Rounding to the nearest thousand', [
      ['kai', '27 499: hundreds digit 4. Round down.', hop('a', 27499, 27000, 28000, 100, 27000, 27500), null, { top: true }],
      ['jessie', '27 500 is the midpoint. Round up: *28 000*.', hop('b', 27500, 27000, 28000, 100, 28000, 27500), null, { top: true, left: true }],
      ['pip', 'Round first to *estimate* an answer.', <Eq key="c" size={0.8}>4879 + 3214 ≈ 5000 + 3000</Eq>],
    ], { intro: 'To the nearest thousand, look at the *hundreds digit*.', payoff: <span>4879 + 3214 ≈ 8000 (exactly 8093)</span> }),
    cheat('r-rem', 'Rounding', [
      [<Eq key="a" size={0.8}>74 ≈ 70</Eq>, 'Nearest 10: look at the *ones*'],
      [<Eq key="b" size={0.8}>3462 ≈ 3500</Eq>, 'Nearest 100: look at the *tens*'],
      [<Eq key="c" size={0.8}>27 499 ≈ 27 000</Eq>, 'Nearest 1000: look at the *hundreds*'],
      [<Eq key="d" size={0.8}>75 ≈ 80</Eq>, 'Halfway? *Round up*'],
    ], 'One place decides!'),
    quiz('r1k-chk', [
      ['Round 43 610 to the nearest thousand.', ['43 000', '44 000', '40 000'], 1, 'Hundreds digit 6.'],
      ['Round 9499 to the nearest thousand.', ['9000', '10 000', '9500'], 0, 'Hundreds digit 4.'],
      ['Estimate 6120 − 2890.', ['3000', '4000', '9000'], 0, '6000 − 3000.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 2: factors and multiples
  'tb4a-c2-factors': [
    learn('f-what', 'Factors', [
      ['kai', '12 counters in equal rows. How many ways?', <Stack key="a" gap={0.6}><DotRows n={12} k={6} /><DotRows n={12} k={4} colour={GREEN} /></Stack>, null, { top: true }],
      ['jessie', '1 × 12, 2 × 6, 3 × 4. These are *factors*.', <Table key="b" head={['factor', 'pair']} rows={[[1, 12], [2, 6], [3, 4]]} />, null, { left: true }],
      ['pip', 'A factor divides *exactly*: no remainder.', <Stack key="c" gap={0.3}><Eq size={0.8}>84 ÷ 7 = 12 ✓</Eq><Eq size={0.8}>84 ÷ 5 = 16 R 4 ✗</Eq></Stack>, null, { top: true }],
    ], { intro: 'Find factors *in pairs*, from both ends.', payoff: <span>factors of 12: 1, 2, 3, 4, 6, 12</span> }),
    example('f-wk', 'Find all the factors', 'Find all the factors of 36.', [
      ['kai', 'Try 1, 2, 3 … in order. 5 does not work.', <Table key="a" head={['factor', 'pair']} rows={[[1, 36], [2, 18], [3, 12], [4, 9], [6, 6]]} />, null, { top: true }],
      ['pip', 'Stop when the pairs meet: 6 × 6.', <Eq key="b" size={0.7}>1, 2, 3, 4, 6, 9, 12, 18, 36</Eq>, null, { left: true }],
    ], { payoff: <span>36 has <b>9</b> factors.</span> }),
    oops('f-wo', 'Remember 1 and the number', [
      ['bolt', 'Factors of 18: 2, 3, 6, 9.', <Scrawl key="a" note="two are missing">2, 3, 6, 9</Scrawl>, 'wrong'],
      ['pip', '1 × 18 is a pair too! Six factors.', <Eq key="b" size={0.8}>1, 2, 3, 6, 9, 18</Eq>, 'right', { left: true }],
    ], { intro: 'Every number has *1* and *itself* as factors.' }),
    quiz('f-chk', [
      ['Is 6 a factor of 54?', ['yes', 'no'], 0, '54 ÷ 6 = ?'],
      ['Is 4 a factor of 30?', ['yes', 'no'], 1, '30 ÷ 4 has a remainder.'],
      ['Which is *not* a factor of 20?', ['4', '5', '8'], 2, '20 ÷ 8 has a remainder.'],
    ]),
  ],
  'tb4a-c2-cfactors': [
    learn('cf-how', 'Common factors', [
      ['kai', 'List the factors of 12 and of 18.', <Table key="a" head={['number', 'factors']} rows={[['12', '1, 2, 3, 4, 6, 12'], ['18', '1, 2, 3, 6, 9, 18']]} />, null, { top: true, wide: true }],
      ['pip', 'In *both* lists: 1, 2, 3, 6.', <Eq key="b">1, 2, 3, 6</Eq>, null, { left: true }],
    ], { intro: 'A *common factor* divides *both* numbers exactly.', payoff: <span>1 is a common factor of every pair of numbers</span> }),
    quiz('cf-chk', [
      ['Common factors of 8 and 20?', ['1, 2, 4', '1, 2, 4, 8', '2, 4, 5'], 0, 'Which divide both?'],
      ['Is 5 a common factor of 15 and 40?', ['yes', 'no'], 0, 'Does 5 divide both?'],
      ['Greatest common factor of 16 and 24?', ['4', '8', '16'], 1, 'The biggest in both lists.'],
    ]),
  ],
  'tb4a-c2-multiples': [
    learn('m-what', 'Multiples', [
      ['kai', 'Count in sixes: the *multiples of 6*.', <MultChart key="a" marks={[{ of: 6, colour: BLUE }]} upto={60} />, null, { top: true, wide: true }],
      ['pip', 'The list *never ends*. 42 is on it.', <Eq key="b">6, 12, 18, 24, 30, …</Eq>, null, { left: true }],
    ], { intro: 'A *multiple* is the number times 1, 2, 3 …', payoff: <span>6 is a factor of 42 · 42 is a multiple of 6</span> }),
    oops('m-wo', 'Factor or multiple?', [
      ['bolt', 'The multiples of 8 are 1, 2, 4, 8.', <Scrawl key="a" note="those are factors">1, 2, 4, 8</Scrawl>, 'wrong'],
      ['pip', 'Multiples get *bigger*: 8, 16, 24, 32 …', <Eq key="b">8, 16, 24, 32, …</Eq>, 'right', { left: true }],
    ], { intro: 'Factors go *into* a number. Multiples come *out of* it.' }),
    quiz('m-chk', [
      ['Which is a multiple of 7?', ['17', '27', '35'], 2, 'Say the 7 times table.'],
      ['Is 56 a multiple of 8?', ['yes', 'no'], 0, '8 × 7 = ?'],
      ['The 10th multiple of 9?', ['19', '90', '99'], 1, '10 × 9.'],
    ]),
  ],
  'tb4a-c2-cmultiples': [
    learn('cm-how', 'Common multiples', [
      ['kai', 'Mark the multiples of 4 and of 6.', <MultChart key="a" marks={[{ of: 4, colour: BLUE }, { of: 6, colour: RED }]} upto={40} />, null, { top: true, wide: true }],
      ['pip', 'In both: 12, 24, 36 … The first is *12*.', <Eq key="b">12, 24, 36, …</Eq>, null, { left: true }],
    ], { intro: 'A *common multiple* is in *both* lists.' }),
    cheat('fm-rem', 'Factors and multiples', [
      [<Eq key="a" size={0.7}>12: 1, 2, 3, 4, 6, 12</Eq>, '*Factors* divide exactly'],
      [<Eq key="b" size={0.7}>6, 12, 18, 24 …</Eq>, '*Multiples*: × 1, 2, 3 …'],
      [<Eq key="c" size={0.7}>12, 24, 36</Eq>, '*Common*: in both lists'],
    ], 'Divide to test: no remainder?'),
    truefalse('cm-tf', 'Is it true?', [
      ['15 and 30 are common multiples of 3 and 5.', true, 'Both divide 15 and 30 exactly.'],
      ['40 is a common multiple of 8 and 10.', true, '8 × 5 and 10 × 4.'],
      ['The first common multiple of 6 and 9 is 54.', false, 'It is 18: 6 × 3 and 9 × 2.'],
    ]),
    quiz('cm-chk', [
      ['First two common multiples of 3 and 5?', ['15, 30', '8, 15', '3, 5'], 0, 'List the multiples of each.'],
      ['First common multiple of 6 and 9?', ['18', '36', '54'], 0, 'The smallest in both lists.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 3: multiplication and division
  'tb4a-c3-mul1': [
    learn('m1-how', 'Multiplying by a 1-digit number', [
      ['kai', '2637 × 4. Ones: 7 × 4 = 28. Carry 2.', <Vert key="a" rows={['2637', '4']} op="×" carry="   2 " ans="    8" hi={0} />, null, { top: true }],
      ['jessie', 'Tens: 12 + 2 = 14. Hundreds: 24 + 1 = 25.', <Vert key="b" rows={['2637', '4']} op="×" carry=" 212 " ans="  548" hi={2} />, null, { top: true, left: true }],
      ['pip', 'Thousands: 8 + 2 = 10. *10 548*!', <Vert key="c" rows={['2637', '4']} op="×" carry=" 212 " ans="10548" />],
    ], { intro: 'Multiply each place from the *ones*. Add what you carried.', payoff: <span>Estimate: 3000 × 4 = 12 000. 10 548 is reasonable.</span> }),
    quiz('m1-chk', [
      ['1305 × 6 = ?', ['7830', '6830', '7810'], 0, 'Carry from ones and tens.'],
      ['4218 × 3 = ?', ['12 654', '12 554', '1254'], 0, 'Ones: 8 × 3 = 24.'],
      ['Estimate 5892 × 7.', ['42 000', '35 000', '4200'], 0, '6000 × 7.'],
    ]),
  ],
  'tb4a-c3-mul2': [
    learn('m2-col', 'Multiplying by a 2-digit number', [
      ['kai', '46 × 23. Ones row: 46 × 3 = *138*.', <Vert key="a" rows={['46', '23']} op="×" ans="138" />, null, { top: true }],
      ['jessie', 'Tens row: 46 × 20 = *920*. Write the 0 first!', <Vert key="b" rows={['46', '20']} op="×" ans="920" />, null, { top: true, left: true }],
      ['pip', 'Add the rows: *1058*.', <Vert key="c" rows={['138', '920']} op="+" ans="1058" />],
    ], { intro: '× a 2-digit number = *ones row* + *tens row*.', payoff: <span>46 × 23 = 1058 (estimate 50 × 20 = 1000)</span> }),
    example('m2-wk', 'A 3-digit number by a 2-digit number', '326 × 15 = ?', [
      ['kai', 'Ones row: 326 × 5 = 1630.', <Vert key="a" rows={['326', '5']} op="×" ans="1630" />, null, { top: true }],
      ['bolt', 'Tens row: 326 × 10 = 3260.', <Vert key="b" rows={['326', '10']} op="×" ans="3260" />, null, { top: true, left: true }],
      ['pip', 'Add: *4890*.', <Vert key="c" rows={['1630', '3260']} op="+" carry="1   " ans="4890" />],
    ], { payoff: <span>326 × 15 = 4890</span> }),
    oops('m2-wo', 'The tens row needs its zero', [
      ['bolt', '46 × 23: 138 + 92 = 230.', <Vert key="a" rows={['138', '92']} op="+" ans="230" />, 'wrong'],
      ['pip', '2 tens × 46 = 92 tens = *920*.', <Vert key="b" rows={['138', '920']} op="+" ans="1058" />, 'right', { left: true }],
    ], { intro: 'The 2 in 23 means *2 tens*.' }),
    quiz('m2-chk', [
      ['37 × 30 = ?', ['111', '1110', '1100'], 1, '37 × 3, then × 10.'],
      ['54 × 26 = ?', ['1404', '432', '1304'], 0, '324 + 1080.'],
    ]),
  ],
  'tb4a-c3-div': [
    learn('dv-how', 'Dividing by a 1-digit number', [
      ['kai', '5736 ÷ 4. Thousands: 5 ÷ 4 = 1, 1 left.', <LDiv key="a" by={4} n="5736" q="1   " lines={['4   ', '-   ', '17  ']} />, null, { top: true }],
      ['jessie', 'Rename what is left. Carry on, place by place.', <LDiv key="b" by={4} n="5736" q="1434" lines={['4   ', '-   ', '17  ', '16  ', '--  ', ' 13 ', ' 12 ', ' -- ', '  16', '  16', '  --', '   0']} size={0.8} />, null, { left: true }],
      ['pip', 'Check: 1434 × 4 = 5736 ✓', <Eq key="c">1434 × 4 = 5736</Eq>, null, { top: true }],
    ], { intro: 'Divide from the *left*. Rename what is left into the next place.' }),
    oops('dv-wo', 'Write a 0 when a place cannot be shared', [
      ['bolt', '2045 ÷ 6 = 34 R 5', <Scrawl key="a" note="34 × 6 = 204, not 2045">34 R 5</Scrawl>, 'wrong'],
      ['pip', '5 ones ÷ 6 = 0. The answer is *340 R 5*.', <LDiv key="b" by={6} n="2045" q=" 340" lines={['18  ', '--  ', ' 24 ', ' 24 ', ' -- ', '   5', '   0', '   -', '   5']} size={0.8} />, 'right', { left: true }],
    ], { intro: 'A place that cannot be shared still gets a *0*.' }),
    cheat('md-rem', 'Multiplying and dividing', [
      [<Eq key="a" size={0.7}>3000 × 4 = 12 000</Eq>, '*Estimate* first'],
      [<Eq key="b" size={0.7}>138 + 920</Eq>, 'Ones row + *tens row*'],
      [<Eq key="c" size={0.7}>340 × 6 + 5 = 2045</Eq>, 'Check ÷ by multiplying'],
    ], 'Estimate, work, check!'),
    quiz('dv-chk', [
      ['3672 ÷ 8 = ?', ['459', '449', '4590'], 0, '36 ÷ 8 = 4 R 4.'],
      ['1950 ÷ 4 = ?', ['487 R 2', '48 R 2', '487'], 0, '19 ÷ 4 = 4 R 3.'],
      ['7212 ÷ 6 = ?', ['1202', '122', '1220'], 0, '0 tens ÷ 6 gives 0.'],
    ]),
  ],
  'tb4a-c3-word': [
    learn('wd-ba', 'Before-and-after models', [
      ['kai', 'Nora has 3 times as many cards as Owen.', <BarBox key="a" rows={[{ name: 'Nora', parts: [{ v: 1, label: '1 u' }, { v: 1, label: '1 u' }, { v: 1, label: '1 u' }] }, { name: 'Owen', parts: [{ v: 1, label: '1 u', tone: 1 }] }]} />, null, { top: true, wide: true }],
      ['jessie', 'She gives away 120. Now they are the same.', <BarBox key="b" rows={[{ name: 'Nora', parts: [{ v: 1, label: '1 u' }, { v: 2, label: '120', tone: 3, gap: true }] }, { name: 'Owen', parts: [{ v: 1, label: '1 u', tone: 1 }] }]} />, null, { top: true, left: true, wide: true }],
      ['pip', '2 units = 120, so 1 unit = *60*.', <Eq key="c">2 units = 120</Eq>],
    ], { intro: 'Draw the bars *before* and *after* the change.', payoff: <span>Owen: 60 cards · Nora: 180 cards at first</span> }),
    example('wd-wk', 'A three-step problem', 'A farm packs 1248 eggs into trays of 6. Each tray sells for $4. The trays cost $150. How much does the farm make?', [
      ['kai', 'Trays: 1248 ÷ 6 = 208.', <Eq key="a">1248 ÷ 6 = 208</Eq>, null, { top: true }],
      ['bolt', 'Sales: 208 × $4 = $832.', <Eq key="b">208 × $4 = $832</Eq>, null, { top: true, left: true }],
      ['pip', 'Take the cost: $832 − $150 = *$682*.', <Eq key="c">$832 − $150 = $682</Eq>, null, { top: true }],
    ], { payoff: <span>The farm makes <b>$682</b>.</span> }),
    quiz('wd-chk', [
      ['Hana has 4 times as many beads as Elena. Together: 350. Hana has?', ['280', '70', '87'], 0, '5 units = 350.'],
      ['26 boxes of 48 pencils. How many pencils?', ['1248', '1148', '74'], 0, '48 × 26.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 4: tables and line graphs
  'tb4a-c4-tables': [
    learn('tb-read', 'Reading tables', [
      ['kai', 'Girls in 4B? Row 4B, column Girls.', <DataTable key="a" {...CLASSES} hi={[[1, 2]]} />, null, { top: true, wide: true }],
      ['pip', 'It is *17*. Totals go in a row and a column.', <DataTable key="b" head={['Class', 'Boys', 'Girls', 'Total']} rows={[['4A', 18, 20, 38], ['4B', 21, 17, 38], ['4C', 16, 22, 38], ['Total', 55, 59, 114]]} />, null, { left: true, wide: true }],
    ], { intro: 'Read *across a row* and *down a column*.', payoff: <span>Check the grand total: 55 + 59 = 114 ✓</span> }),
    quiz('tb-chk', [
      ['Which class has the most girls?', ['4A', '4B', '4C'], 2, 'Read down the Girls column.', <DataTable key="a" {...CLASSES} />],
      ['How many boys altogether?', ['55', '59', '114'], 0, '18 + 21 + 16.'],
    ]),
  ],
  'tb4a-c4-line': [
    learn('lg-read', 'Line graphs', [
      ['kai', 'A *line graph* shows change over time.', <LineChart key="a" {...TEMP} />, null, { top: true, wide: true }],
      ['pip', 'Up from 10 am, across: *31 °C*.', <LineChart key="b" {...TEMP} focus={2} />, null, { left: true, wide: true }],
    ], { intro: 'A line going *up* is an increase. *Down* is a decrease.', payoff: <span>The steepest line is the biggest change.</span> }),
    example('lg-wk', 'Questions from a line graph', 'Between which two times did the temperature rise the most?', [
      ['kai', 'Find the steepest line going up.', <LineChart key="a" {...TEMP} focus={[1, 2]} />, null, { top: true, wide: true }],
      ['pip', '9 am to 10 am: *+3 °C*.', <Eq key="b">31 − 28 = 3</Eq>, null, { left: true }],
    ], { payoff: <span>Between 9 am and 10 am, by <b>3 °C</b>.</span> }),
    oops('lg-wo', 'Read the scale', [
      ['bolt', 'Each line is 1, from 0. 11 am is 29 °C!', <Scrawl key="a" note="check the scale">29 °C</Scrawl>, 'wrong'],
      ['pip', 'Steps of 2, from 24. It is *33 °C*.', <LineChart key="b" {...TEMP} focus={3} />, 'right', { left: true, wide: true }],
    ], { intro: 'Check where the scale *starts* and what each line is *worth*.' }),
    quiz('lg-chk', [
      ['Temperature at 1 pm?', ['29 °C', '32 °C', '26 °C'], 0, 'Read across from 1 pm.', <LineChart key="a" {...TEMP} />],
      ['When was it warmest?', ['10 am', '11 am', '12 pm'], 1, 'The highest point.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 5: fractions
  'tb4a-c5-mixed': [
    learn('mx-what', 'Mixed numbers', [
      ['kai', '2 whole pies and 3/4 of a pie.', <Pies key="a" f={[11, 4]} />, null, { top: true, wide: true }],
      ['pip', 'That is *2 3/4*: a whole number and a fraction.', <Eq key="b">2 + 3/4 = 2 3/4</Eq>, null, { left: true, wide: true }],
    ], { intro: 'A *mixed number* = a whole number + a proper fraction.', payoff: <span>2 3/4 = 2 + 3/4</span> }),
    quiz('mx-chk', [
      ['3 wholes and 1/5 = ?', ['3 1/5', '1/5', '4/5'], 0, 'Wholes, then the fraction.'],
      ['4 2/3 is between …', ['3 and 4', '4 and 5', '2 and 3'], 1, 'More than 4 wholes.'],
      ['Simplify 2 6/8.', ['2 3/4', '2 1/2', '1 6/8'], 0, 'Divide 6 and 8 by 2.'],
    ]),
  ],
  'tb4a-c5-improper': [
    learn('im-what', 'Improper fractions', [
      ['kai', '3/4 is *proper*: less than 1.', <FracStrip key="a" f={[3, 4]} />, null, { top: true }],
      ['jessie', '4/4 is *one whole*.', <FracStrip key="b" f={[4, 4]} />, null, { top: true, left: true }],
      ['pip', '7/4 is *improper*: more than 1.', <Pies key="c" f={[7, 4]} />],
    ], { intro: 'In an *improper fraction*, the numerator ≥ the denominator.' }),
    quiz('im-chk', [
      ['Is 9/8 proper or improper?', ['proper', 'improper'], 1, '9 ≥ 8.'],
      ['5/5 is …', ['less than 1', 'equal to 1', 'more than 1'], 1, '5 fifths make a whole.'],
      ['How many thirds make 2 wholes?', ['6/3', '2/3', '3/2'], 0, '3 thirds in each whole.'],
    ]),
  ],
  'tb4a-c5-convert': [
    learn('cv-how', 'Mixed numbers ↔ improper fractions', [
      ['kai', '2 3/4: each whole is 4 quarters.', <Pies key="a" f={[11, 4]} />, null, { top: true, wide: true }],
      ['jessie', 'Whole × denominator + numerator: 2 × 4 + 3.', <Eq key="b">2 3/4 = 11/4</Eq>, null, { left: true }],
      ['pip', '17/5: 17 ÷ 5 = 3 R 2. So *3 2/5*.', <Eq key="c">17/5 = 3 2/5</Eq>, null, { top: true }],
    ], { intro: 'Count the parts, or *make wholes*.' }),
    oops('cv-wo', 'Multiply the whole by the denominator', [
      ['bolt', '2 3/4 = (2 + 3)/4 = 5/4', <Scrawl key="a" note="each whole is 4 quarters">5/4</Scrawl>, 'wrong'],
      ['pip', '2 × 4 + 3 = 11. *11/4*.', <Eq key="b">2 3/4 = 11/4</Eq>, 'right', { left: true }],
    ], { intro: 'Each whole is *4 quarters*, not 1.' }),
    match('cv-match', 'Same amount', [
      ['3 1/3', '10/3'],
      ['3 5/6', '23/6'],
      ['1 3/4', '7/4'],
      ['2 1/2', '5/2'],
    ], [2, 0, 3, 1], 'Match each mixed number to its improper fraction.', 'Whole × denominator + numerator.'),
    quiz('cv-chk', [
      ['3 1/3 = ?', ['10/3', '4/3', '7/3'], 0, '3 × 3 + 1.'],
      ['23/6 = ?', ['3 5/6', '4 1/6', '2 11/6'], 0, '23 ÷ 6 = 3 R 5.'],
    ]),
  ],
  'tb4a-c5-compare': [
    learn('fcp-how', 'Comparing fractions', [
      ['kai', 'Compare with 1 first: 3/4 < 1 < 5/4.', <Stack key="a" gap={0.4}><FracStrip f={[3, 4]} /><FracStrip f={[5, 4]} colour={BLUE} /></Stack>, null, { top: true }],
      ['jessie', 'Mixed numbers: wholes first. 2 1/8 > 1 7/8.', <Eq key="b">2 1/8 &gt; 1 7/8</Eq>, null, { left: true }],
      ['pip', 'Different denominators? Rename them.', <Eq key="c" size={0.8}>7/4 = 21/12 &gt; 20/12 = 5/3</Eq>, null, { top: true }],
    ], { intro: 'Compare with *1*, compare *wholes*, or use a *common denominator*.' }),
    cheat('fr-rem', 'Fractions', [
      [<Eq key="a" size={0.8}>3/4 &lt; 1</Eq>, '*Proper*: less than 1'],
      [<Eq key="b" size={0.8}>7/4 &gt; 1</Eq>, '*Improper*: 1 or more'],
      [<Eq key="c" size={0.8}>2 3/4 = 11/4</Eq>, 'Whole × denominator + numerator'],
      [<Eq key="d" size={0.8}>17/5 = 3 2/5</Eq>, 'Divide to make wholes'],
    ], 'Wholes first!'),
    quiz('fcp-chk', [
      ['Which is greater?', ['9/10', '11/10'], 1, 'Which is more than 1?'],
      ['2 1/3 ? 7/3', ['>', '<', '='], 2, '7/3 = 2 1/3.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 6: fractions (2)
  'tb4a-c6-addsub': [
    learn('as-how', 'Adding unlike fractions', [
      ['kai', '1/2 + 1/3: the parts are different sizes.', <Stack key="a" gap={0.4}><FracStrip f={[1, 2]} /><FracStrip f={[1, 3]} colour={BLUE} /></Stack>, null, { top: true }],
      ['jessie', 'Rename both as *sixths*.', <Stack key="b" gap={0.4}><FracSteps steps={['1/2', '×3', '3/6']} /><FracSteps steps={['1/3', '×2', '2/6']} /></Stack>, null, { left: true }],
      ['pip', '3/6 + 2/6 = *5/6*.', <FracStrip key="c" f={[5, 6]} colour={GREEN} />, null, { top: true }],
    ], { intro: 'Rename to a *common denominator*, then add or subtract.', payoff: <span>3/4 − 1/6 = 9/12 − 2/12 = 7/12</span> }),
    example('as-wk', 'Subtracting from a whole number', '3 − 1 2/5 = ?', [
      ['kai', 'Rename 1 whole as 5/5: 3 = 2 5/5.', <Eq key="a">3 = 2 5/5</Eq>, null, { top: true }],
      ['pip', 'Wholes 2 − 1, fifths 5 − 2: *1 3/5*.', <Eq key="b">2 5/5 − 1 2/5 = 1 3/5</Eq>, null, { left: true }],
    ], { payoff: <span>3 − 1 2/5 = 1 3/5</span> }),
    oops('as-wo', 'Rename before adding', [
      ['bolt', '1/2 + 1/3 = 2/5', <Scrawl key="a" note="added tops and bottoms">2/5</Scrawl>, 'wrong'],
      ['pip', '2/5 is less than 1/2! It is *5/6*.', <Eq key="b">3/6 + 2/6 = 5/6</Eq>, 'right', { left: true }],
    ], { intro: 'Adding must give *more* than either part.' }),
    quiz('as-chk', [
      ['1/4 + 2/3 = ?', ['3/7', '11/12', '3/12'], 1, 'Rename as twelfths.'],
      ['5/6 − 1/2 = ?', ['1/3', '4/4', '2/3'], 0, '5/6 − 3/6.'],
      ['2 1/4 + 1 3/8 = ?', ['3 5/8', '3 4/12', '3 1/2'], 0, '1/4 = 2/8.'],
    ]),
  ],
  'tb4a-c6-word1': [
    example('fw-wk', 'Fractions of a measure', 'Joel bought 3/4 kg of flour. He used 1/3 kg. How much was left?', [
      ['kai', 'Left = bought − used.', <Eq key="a">3/4 − 1/3</Eq>, null, { top: true }],
      ['pip', 'Twelfths: 9/12 − 4/12 = *5/12*.', <Eq key="b">9/12 − 4/12 = 5/12</Eq>, null, { left: true }],
    ], { payoff: <span><b>5/12 kg</b> of flour was left.</span> }),
    learn('fw-time', 'Fractions of an hour, a metre, a litre', [
      ['kai', '1 h = 60 min, so 3/4 h = *45 min*.', <Eq key="a">3/4 h = 45 min</Eq>, null, { top: true }],
      ['jessie', '1 m = 100 cm. 2/5 m = *40 cm*.', <Eq key="b">2/5 m = 40 cm</Eq>, null, { top: true, left: true }],
      ['pip', '1 ℓ = 1000 ml. 1/4 ℓ = *250 ml*.', <Eq key="c">1/4 ℓ = 250 ml</Eq>, null, { top: true }],
    ], { intro: 'Find *1 part* of the measure, then take the parts you need.' }),
    quiz('fw-chk', [
      ['2/3 km and then 1/6 km. How far?', ['5/6 km', '3/9 km', '1/2 km'], 0, '4/6 + 1/6.'],
      ['How many minutes is 1/3 h?', ['20 min', '30 min', '33 min'], 0, '60 ÷ 3.'],
    ]),
  ],
  'tb4a-c6-set': [
    learn('st-how', 'A fraction of a set', [
      ['kai', '2/3 of 12: make *3 equal groups*.', <DotSet key="a" total={12} marked={0} groups={3} />, null, { top: true }],
      ['jessie', 'Each group has 4. Take *2 groups*: 8.', <DotSet key="b" total={12} marked={8} groups={3} />, null, { top: true, left: true }],
      ['pip', 'Or: 3/5 of 40. 1 unit = 8, 3 units = *24*.', <BarBox key="c" rows={[{ parts: [8, 8, 8, 8, 8].map((v, i) => ({ v, label: i < 3 ? '8' : '', tone: (i < 3 ? 1 : 0) as 0 | 1 })) }]} total={{ v: 40 }} />, null, { top: true, wide: true }],
    ], { intro: 'The *denominator* makes the groups. The *numerator* takes some.', payoff: <span>3/5 × 40 = 24</span> }),
    quiz('st-chk', [
      ['1/4 of 28 = ?', ['7', '4', '21'], 0, '28 ÷ 4.'],
      ['3/4 of 28 = ?', ['21', '7', '24'], 0, '3 groups of 7.'],
      ['5/6 of 42 = ?', ['35', '7', '36'], 0, '42 ÷ 6 = 7.'],
    ]),
  ],
  'tb4a-c6-word2': [
    example('sw-wk', 'Spent and left', 'Yuna had $60. She spent 2/5 of it on a book. How much money did she have left?', [
      ['kai', '5 units = $60, so 1 unit = $12.', <BarBox key="a" unit="$" rows={[{ parts: [12, 12, 12, 12, 12].map((v, i) => ({ v, label: '$12', tone: (i < 2 ? 0 : 1) as 0 | 1 })) }]} total={{ v: '$60' }} />, null, { top: true, wide: true }],
      ['pip', 'She spent 2 units. 3 units left: *$36*.', <Eq key="b">3 × $12 = $36</Eq>, null, { left: true }],
    ], { payoff: <span>She had <b>$36</b> left.</span> }),
    example('sw-back', 'Working backwards', 'After spending 3/4 of his money, Isaac had $15 left. How much did he have at first?', [
      ['kai', 'Left: 1 − 3/4 = 1/4. So 1 unit = $15.', <BarBox key="a" unit="$" rows={[{ parts: [1, 1, 1, 1].map((v, i) => ({ v, label: i === 3 ? '$15' : '', tone: (i === 3 ? 1 : 0) as 0 | 1 })) }]} />, null, { top: true, wide: true }],
      ['pip', '4 units = 4 × $15 = *$60*.', <Eq key="b">4 × $15 = $60</Eq>, null, { left: true }],
    ], { payoff: <span>He had <b>$60</b> at first.</span> }),
    quiz('sw-chk', [
      ['36 pupils: 5/9 are girls. How many boys?', ['16', '20', '4'], 0, '4/9 of 36.'],
      ['A shop sold 2/3 of 48 cakes. How many were left?', ['16', '32', '24'], 0, '1/3 of 48.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 7: angles
  'tb4a-c7-naming': [
    learn('nm-how', 'Naming angles', [
      ['kai', 'Two *arms* meet at a *vertex*, B.', <NamedAngle key="a" deg={55} letters={['A', 'B', 'C']} />, null, { top: true }],
      ['jessie', 'Name it *∠ABC*: the vertex in the middle.', <NamedAngle key="b" deg={55} letters={['A', 'B', 'C']} mark="∠ABC" />, null, { top: true, left: true }],
      ['pip', 'Or one letter inside: *∠x*.', <NamedAngle key="c" deg={55} letters={['A', 'B', 'C']} mark="x" />],
    ], { intro: 'Angles are measured in *degrees (°)*. A right angle is *90°*.', payoff: <span>right angle 90° · straight line 180° · full turn 360°</span> }),
    oops('nm-wo', 'The vertex goes in the middle', [
      ['bolt', 'This angle is ∠BAC.', <NamedAngle key="a" deg={55} letters={['A', 'B', 'C']} />, 'wrong'],
      ['pip', '∠BAC is the angle at A. This is *∠ABC*.', <NamedAngle key="b" deg={55} letters={['A', 'B', 'C']} mark="∠ABC" />, 'right', { left: true }],
    ], { intro: 'The *middle letter* is always the vertex.' }),
    quiz('nm-chk', [
      ['In ∠PQR, which point is the vertex?', ['P', 'Q', 'R'], 1, 'The middle letter.'],
      ['How many degrees in a right angle?', ['45°', '90°', '180°'], 1, 'A quarter turn.'],
    ]),
  ],
  'tb4a-c7-measure': [
    learn('ms-how', 'Measuring with a protractor', [
      ['kai', 'Put the *centre* on the vertex.', <Protractor key="a" deg={50} show="centre" />, null, { top: true }],
      ['jessie', 'Line up the base line with one arm.', <Protractor key="b" deg={50} show="base" />, null, { top: true, left: true }],
      ['pip', 'Read the scale from *0°* on that arm: *50°*.', <Protractor key="c" deg={50} show="read" />],
    ], { intro: 'A *protractor* has two scales. Use the one that starts at 0°.', payoff: <span>Estimate first: 50° is less than a right angle.</span> }),
    oops('ms-wo', 'Use the scale that starts at 0', [
      ['bolt', 'The angle is 130°!', <Protractor key="a" deg={50} show="outer" />, 'wrong'],
      ['pip', 'It is smaller than a right angle: *50°*.', <Protractor key="b" deg={50} show="read" />, 'right', { left: true }],
    ], { intro: 'Estimate: *acute* (less than 90°) or *obtuse*?' }),
    quiz('ms-chk', [
      ['Is 140° smaller or bigger than a right angle?', ['smaller', 'bigger'], 1, 'A right angle is 90°.'],
      ['An acute angle reads 35° or 145°. Which?', ['35°', '145°'], 0, 'Acute is less than 90°.'],
    ]),
  ],
  'tb4a-c7-drawing': [
    example('dr-wk', 'Drawing an angle', 'Draw ∠PQR = 70°.', [
      ['kai', 'Draw arm QR. Centre on Q, base on QR.', <Protractor key="a" deg={70} show="base" arm={false} />, null, { top: true }],
      ['bolt', 'From 0° on QR, count to 70°. Dot P.', <Protractor key="b" deg={70} show="read" arm={false} />, null, { top: true, left: true }],
      ['pip', 'Join Q to P. Less than 90° ✓', <Protractor key="c" deg={70} show="read" />],
    ], { payoff: <span>∠PQR = 70°</span> }),
    cheat('an-rem', 'Angles', [
      [<NamedAngle key="a" deg={55} letters={['A', 'B', 'C']} mark="∠ABC" size={12} />, 'Vertex in the *middle*'],
      [<Protractor key="b" deg={50} show="read" />, 'Centre on vertex, base on an arm'],
      [<Eq key="c" size={0.8}>90°</Eq>, 'A right angle'],
    ], 'Estimate, then read!'),
  ],

  // ---------------------------------------------------------------- Ch 8: squares and rectangles
  'tb4a-c8-properties': [
    learn('pr-what', 'Squares and rectangles', [
      ['kai', 'A *rectangle*: 4 right angles, opposite sides equal.', <Quad key="a" kind="rectangle" />, null, { top: true }],
      ['jessie', 'A *square*: 4 right angles, *all sides equal*.', <Quad key="b" kind="square" />, null, { top: true, left: true }],
      ['pip', 'Part of a corner is 35°? The rest is *55°*.', <CornerSplit key="c" kind="rectangle" given={35} />],
    ], { intro: 'Every corner of a square or rectangle is *90°*.', payoff: <span>90° − 35° = 55°</span> }),
    example('pr-wk', 'An unknown angle', 'ABCD is a square. ∠y and 28° make a corner. Find ∠y.', [
      ['kai', 'The whole corner is 90°.', <CornerSplit key="a" kind="square" given={28} />, null, { top: true }],
      ['pip', '∠y = 90° − 28° = *62°*.', <Eq key="b">90° − 28° = 62°</Eq>, null, { left: true }],
    ], { payoff: <span>∠y = 62°</span> }),
    quiz('pr-chk', [
      ['How many right angles does a rectangle have?', ['2', '4', '0'], 1, 'One at each corner.'],
      ['∠x and 47° make a right angle. ∠x = ?', ['43°', '53°', '133°'], 0, '90° − 47°.'],
    ]),
  ],
  'tb4a-c8-drawing': [
    example('sq-wk', 'Drawing a rectangle', 'Draw a rectangle ABCD, 6 cm by 4 cm.', [
      ['kai', 'Draw AB = 6 cm with a ruler.', <Row key="a"><Cap>A ———— 6 cm ———— B</Cap></Row>, null, { top: true }],
      ['bolt', 'Right angles at A and B. Mark 4 cm up.', <Quad key="b" kind="rectangle" marks={['angles']} />, null, { top: true, left: true }],
      ['pip', 'Join D to C. Check every side and angle.', <Quad key="c" kind="rectangle" />],
    ], { payoff: <span>Rectangle ABCD, 6 cm by 4 cm</span> }),
    cheat('sq-rem', 'Squares and rectangles', [
      [<Quad key="a" kind="rectangle" size={9} />, '*Rectangle*: opposite sides equal'],
      [<Quad key="b" kind="square" size={9} />, '*Square*: 4 equal sides'],
      [<Eq key="c" size={0.8}>90° − 35° = 55°</Eq>, 'Unknown part of a corner'],
    ], 'Every corner is 90°!'),
  ],
}

