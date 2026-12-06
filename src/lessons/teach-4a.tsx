import type { SlideDef } from './decks'
import { Cap, Col, Eq, Row, chk, ex, rem, wk, wo } from './teach'
import { LDiv, Table, Vert, Word } from './teach-vis'
import { BarModel } from './p2'
import { DataTable, DotRows, DotSet, FracLine, FracStrip, LineGraph, MultChart, PVChart, PVDiscs, Pies, RoundLine } from './p4'
import { AngleOnProtractor, CornerSplit, NamedAngle, Quad } from './p4b'

/** Teaching slides for Textbook 4A. */

const BLUE = '#3d7be0'
const GREEN = '#45b864'
const RED = '#e8423f'
const TEMP = { title: 'Temperature on a school day', cats: ['8 am', '9 am', '10 am', '11 am', '12 pm', '1 pm'], values: [26, 28, 31, 33, 32, 29], step: 2, min: 24, max: 34, axis: 'Temperature (°C)', catAxis: 'Time' }

export const TEACH_4A: Record<string, SlideDef[]> = {
  // ---------------------------------------------------------------- Ch 1: numbers to 100 000
  'tb4a-c1-count': [
    ex('c-tth', 'Counting in ten thousands', [
      ['*10 thousands make 1 ten thousand*: 10 000. The disc for it says 10 000.', <PVDiscs key="a" n="10000" />],
      ['Count in ten thousands: 10 000, 20 000, 30 000 … 90 000, *100 000*. Ten ten-thousands make one hundred thousand.', <Eq key="b" size={0.8}>10 × 10 000 = 100 000</Eq>],
      ['To count a big set, start with the *biggest discs*: 3 ten thousands, 4 thousands, 2 hundreds, 5 tens, 6 ones.', <PVDiscs key="c" n="34256" size={0.8} />],
      ['10 000, 20 000, 30 000, 31 000 … 34 000, 34 100, 34 200, 34 210 … 34 250, 34 251 … *34 256*.', <Eq key="d" size={0.8}>34 256</Eq>],
      ['We leave a *space* between the thousands and the hundreds so big numbers are easy to read: 34 256, not 34256.', <Word key="e">34 256 · 80 040 · 100 000</Word>],
    ]),
    chk('c-chk', [['How many ten thousands make 100 000?', '10'], ['What number is 6 ten thousands, 2 thousands and 9 ones?', '62 009'], ['Count on in thousands: 47 000, 48 000, 49 000, ?', '50 000']]),
  ],
  'tb4a-c1-tth': [
    ex('p-pv', 'Place value to 100 000', [
      ['A 5-digit number has *ten thousands, thousands, hundreds, tens and ones*.', <PVChart key="a" n="47305" />],
      ['The value of each digit depends on its place. In 47 305, the 4 is worth *40 000* and the 7 is worth *7000*.', <PVChart key="b" n="47305" highlight={[4, 3]} />],
      ['The 0 holds the tens place: there are *no tens*. 47 305 = 40 000 + 7000 + 300 + 5.', <Eq key="c" size={0.7}>47 305 = 40 000 + 7000 + 300 + 5</Eq>],
      ['In words: *forty-seven thousand, three hundred and five*. Read the thousands as one number, then the rest.', <Word key="d">forty-seven thousand, three hundred and five</Word>],
    ]),
    wk('p-wk', 'Words to numerals', 'Write *sixty thousand and eighty-two* in numerals.', [
      ['sixty thousand → 60 000', 'Ten thousands: 6. Thousands: 0.'],
      ['no hundreds → 0 in the hundreds place', ''],
      ['eighty-two → 82', 'Tens 8, ones 2.'],
    ], '60 082', <PVChart n="60082" />),
    wo('p-wo', 'Every place needs a digit', ['sixty thousand and eighty-two = 6082', <Eq key="w">6082?</Eq>], ['sixty thousand and eighty-two = 60 082', <Eq key="r">60 082</Eq>], 'Sixty thousand has 5 digits. Write 0 in each empty place.'),
    rem('p-rem', 'Place value', [['5 places', 'ten thousands, thousands, hundreds, tens, ones'], ['value', 'in 47 305 the 7 is worth 7000'], ['zero', 'holds an empty place'], ['spaces', 'between thousands and hundreds']]),
    chk('p-chk', [['What is the value of 9 in 29 614?', '9000'], ['Write 50 000 + 300 + 7 as a number.', '50 307'], ['Which digit is in the ten thousands place in 81 436?', '8']]),
  ],
  'tb4a-c1-compare': [
    ex('cp-how', 'Comparing and ordering', [
      ['Compare 58 432 and 58 324 from the *left*: ten thousands 5 = 5, thousands 8 = 8.', <Table key="a" head={['', 'TTh', 'Th', 'H', 'T', 'O']} rows={[['58 432', 5, 8, 4, 3, 2], ['58 324', 5, 8, 3, 2, 4]]} />],
      ['Hundreds: 4 > 3. So *58 432 > 58 324*. We stop at the first place that differs.', <Eq key="b">58 432 &gt; 58 324</Eq>],
      ['To order many numbers, line them up by place and compare from the left.', <Table key="c" head={['', 'TTh', 'Th', 'H', 'T', 'O']} rows={[['40 950', 4, 0, 9, 5, 0], ['40 509', 4, 0, 5, 0, 9], ['49 005', 4, 9, 0, 0, 5]]} />],
      ['From the smallest: *40 509, 40 950, 49 005*.', <Eq key="d" size={0.8}>40 509 &lt; 40 950 &lt; 49 005</Eq>],
    ]),
    chk('cp-chk', [['Which is greater: 70 199 or 70 911?', '70 911'], ['Fill in > or <: 99 999 ? 100 000', '<'], ['Order from the greatest: 36 036, 36 360, 33 660', '36 360, 36 036, 33 660']]),
  ],
  'tb4a-c1-patterns': [
    ex('pt-how', 'Patterns with big numbers', [
      ['Adding *10 000* changes the ten thousands digit: 35 600 → 45 600 → 55 600.', <Eq key="a" size={0.8}>35 600 → 45 600 → 55 600</Eq>],
      ['A *mixed* rule changes two places: + 1100 adds 1 thousand and 1 hundred: 23 400 → 24 500 → 25 600.', <Eq key="b" size={0.8}>23 400 → 24 500 → 25 600</Eq>],
      ['Watch for *renaming*: 29 800 + 1000 = 30 800. 9 thousands + 1 thousand = 1 ten thousand.', <Eq key="c">29 800 + 1000 = 30 800</Eq>],
      ['To find a rule, subtract one number from the next, and check it works for every step.', <Word key="d">next − this = the rule</Word>],
    ]),
    wk('pt-wk', 'Find the rule', '62 450, 61 350, 60 250, ?, 58 050', [
      ['62 450 − 61 350 = 1100', 'The numbers get smaller.'],
      ['Rule: subtract 1100.', 'Check: 60 250 − 1100 = 59 150; 59 150 − 1100 = 58 050 ✓'],
    ], 'The missing number is 59 150.'),
    chk('pt-chk', [['10 000 more than 87 309?', '97 309'], ['1000 less than 40 200?', '39 200'], ['What comes next: 15 250, 15 500, 15 750, ?', '16 000']]),
  ],
  'tb4a-c1-r10': [
    ex('r10-how', 'Rounding to the nearest ten', [
      ['*Rounding* gives a simpler number that is close. 74 lies between the tens *70* and *80*.', <RoundLine key="a" x={74} to={10} />],
      ['74 is *nearer to 70*. So 74 rounded to the nearest ten is 70. We write *74 ≈ 70* (≈ means "is about").', <Eq key="b">74 ≈ 70</Eq>],
      ['75 is *exactly halfway*. At the midpoint we *round up*: 75 ≈ 80.', <RoundLine key="c" x={75} to={10} />],
      ['A quick check: look at the *ones digit*. 0–4: round down. 5–9: round up.', <Table key="d" head={['ones digit', 'round']} rows={[['0, 1, 2, 3, 4', 'down'], ['5, 6, 7, 8, 9', 'up']]} />],
      ['Big numbers too: 4846 lies between 4840 and 4850. Ones digit 6 → *4850*.', <RoundLine key="e" x={4846} to={10} />],
    ]),
    wo('r10-wo', 'Rounding up across a hundred', ['397 ≈ 3910', <Eq key="w">3910?</Eq>], ['397 ≈ 400', <RoundLine key="r" x={397} to={10} />], 'The ten after 390 is 400. 39 tens + 1 ten = 40 tens.'),
    chk('r10-chk', [['Round 63 to the nearest ten.', '60'], ['Round 2085 to the nearest ten.', '2090'], ['Round 6998 to the nearest ten.', '7000']]),
  ],
  'tb4a-c1-r100': [
    ex('r100-how', 'Rounding to the nearest hundred', [
      ['3462 lies between the hundreds *3400* and *3500*. The midpoint is 3450.', <RoundLine key="a" x={3462} to={100} />],
      ['3462 is past the midpoint, nearer to *3500*. 3462 ≈ 3500.', <Eq key="b">3462 ≈ 3500</Eq>],
      ['The shortcut: look at the *tens digit*. 0–4: round down. 5–9: round up.', <Word key="c">to the nearest 100 → look at the tens</Word>],
    ]),
    wo('r100-wo', 'Look only at the next place', ['3449: 9 rounds the 4 up to 5, so 3500', <Eq key="w">3500?</Eq>], ['3449: the tens digit is 4, so round down: 3400', <RoundLine key="r" x={3449} to={100} />], 'Do not round in a chain. 3449 is below the midpoint 3450.'),
    chk('r100-chk', [['Round 5730 to the nearest hundred.', '5700'], ['Round 28 950 to the nearest hundred.', '29 000'], ['Round 650 to the nearest hundred.', '700', 'At the midpoint, round up.']]),
  ],
  'tb4a-c1-r1000': [
    ex('r1k-how', 'Rounding to the nearest thousand', [
      ['27 499 lies between 27 000 and 28 000. The midpoint is 27 500.', <RoundLine key="a" x={27499} to={1000} />],
      ['Look at the *hundreds digit*: 4 → round down. 27 499 ≈ *27 000*.', <Eq key="b">27 499 ≈ 27 000</Eq>],
      ['27 500 is the midpoint → round up: *28 000*.', <RoundLine key="c" x={27500} to={1000} />],
      ['Rounding helps us *estimate*: 4879 + 3214 ≈ 5000 + 3000 = *8000*. The exact answer, 8093, is close.', <Eq key="d" size={0.8}>4879 + 3214 ≈ 8000</Eq>],
    ]),
    rem('r-rem', 'Rounding', [['nearest 10', 'look at the ones'], ['nearest 100', 'look at the tens'], ['nearest 1000', 'look at the hundreds'], ['midpoint', 'round up'], ['≈', 'is approximately'], ['estimate', 'round, then work it out']]),
    chk('r1k-chk', [['Round 43 610 to the nearest thousand.', '44 000'], ['Round 9 499 to the nearest thousand.', '9000'], ['Estimate 6120 − 2890 to the nearest thousand.', '6000 − 3000 = 3000']]),
  ],

  // ---------------------------------------------------------------- Ch 2: factors and multiples
  'tb4a-c2-factors': [
    ex('f-what', 'Factors', [
      ['12 counters can be put in equal rows in different ways: 1 row of 12, 2 rows of 6, 3 rows of 4.', <Col key="a"><DotRows n={12} k={6} /><DotRows n={12} k={4} colour={GREEN} /></Col>],
      ['1 × 12 = 12, 2 × 6 = 12, 3 × 4 = 12. The numbers we multiply are *factors* of 12.', <Eq key="b" size={0.8}>1 × 12 · 2 × 6 · 3 × 4</Eq>],
      ['So the factors of 12 are *1, 2, 3, 4, 6 and 12*. Find them *in pairs*, from both ends.', <Table key="c" head={['factor', 'pair']} rows={[[1, 12], [2, 6], [3, 4]]} />],
      ['A factor *divides the number exactly*: 84 ÷ 7 = 12, no remainder, so *7 is a factor of 84*. 84 ÷ 5 = 16 R 4, so 5 is not.', <Col key="d"><Eq size={0.8}>84 ÷ 7 = 12 ✓</Eq><Eq size={0.8}>84 ÷ 5 = 16 R 4 ✗</Eq></Col>],
      ['Every number has *1* and *itself* as factors.', <Word key="e">1 and the number itself</Word>],
    ]),
    wk('f-wk', 'Find all the factors', 'Find all the factors of 36.', [
      ['1 × 36, 2 × 18, 3 × 12, 4 × 9, 6 × 6', 'Try 1, 2, 3 … in order; 5 does not divide 36.'],
      ['Stop when the pairs meet: 6 × 6.', 'After that, the pairs repeat.'],
    ], 'Factors of 36: 1, 2, 3, 4, 6, 9, 12, 18, 36'),
    wo('f-wo', 'List the factors in pairs', ['Factors of 18: 2, 3, 6, 9', <Eq key="w">2, 3, 6, 9?</Eq>], ['Factors of 18: 1, 2, 3, 6, 9, 18', <Eq key="r">1, 2, 3, 6, 9, 18</Eq>], '1 × 18 is a pair too. Do not forget 1 and the number itself.'),
    chk('f-chk', [['Is 6 a factor of 54?', 'yes', '54 ÷ 6 = 9.'], ['Is 4 a factor of 30?', 'no', '30 ÷ 4 = 7 R 2.'], ['List the factors of 20.', '1, 2, 4, 5, 10, 20']]),
  ],
  'tb4a-c2-cfactors': [
    ex('cf-how', 'Common factors', [
      ['Factors of 12: *1, 2, 3, 4, 6, 12*. Factors of 18: *1, 2, 3, 6, 9, 18*.', <Table key="a" head={['number', 'factors']} rows={[['12', '1, 2, 3, 4, 6, 12'], ['18', '1, 2, 3, 6, 9, 18']]} />],
      ['A *common factor* is in *both* lists: 1, 2, 3 and 6.', <Eq key="b">1, 2, 3, 6</Eq>],
      ['1 is a common factor of every pair of numbers.', <Word key="c">1 is always common</Word>],
      ['To test a number, check that it divides *both*: is 4 a common factor of 24 and 30? 30 ÷ 4 has a remainder, so *no*.', <Col key="d"><Eq size={0.8}>24 ÷ 4 = 6 ✓</Eq><Eq size={0.8}>30 ÷ 4 = 7 R 2 ✗</Eq></Col>],
    ]),
    chk('cf-chk', [['Find the common factors of 8 and 20.', '1, 2, 4'], ['Is 5 a common factor of 15 and 40?', 'yes'], ['What is the greatest common factor of 16 and 24?', '8']]),
  ],
  'tb4a-c2-multiples': [
    ex('m-what', 'Multiples', [
      ['Multiply 6 by 1, 2, 3, 4, 5 …: 6, 12, 18, 24, 30 … These are the *multiples of 6*.', <MultChart key="a" marks={[{ of: 6, colour: BLUE }]} upto={60} />],
      ['The first multiple of a number is the *number itself*. The list *never ends*.', <Eq key="b">6, 12, 18, 24, 30, …</Eq>],
      ['Is 42 a multiple of 6? 42 ÷ 6 = 7, no remainder: *yes*. Is 45? 45 ÷ 6 = 7 R 3: *no*.', <Col key="c"><Eq size={0.8}>42 ÷ 6 = 7 ✓</Eq><Eq size={0.8}>45 ÷ 6 = 7 R 3 ✗</Eq></Col>],
      ['Factors and multiples go together: *6 is a factor of 42* and *42 is a multiple of 6*.', <Word key="d">6 × 7 = 42</Word>],
    ]),
    wo('m-wo', 'Factor or multiple?', ['The multiples of 8 are 1, 2, 4, 8', <Eq key="w">1, 2, 4, 8?</Eq>], ['Factors of 8: 1, 2, 4, 8. Multiples of 8: 8, 16, 24, 32 …', <Eq key="r">8, 16, 24 …</Eq>], 'Factors are small and go into the number. Multiples are the number times 1, 2, 3 … and get bigger.'),
    chk('m-chk', [['List the first 5 multiples of 7.', '7, 14, 21, 28, 35'], ['Is 56 a multiple of 8?', 'yes'], ['What is the 10th multiple of 9?', '90']]),
  ],
  'tb4a-c2-cmultiples': [
    ex('cm-how', 'Common multiples', [
      ['Multiples of 4: 4, 8, *12*, 16, 20, *24* … Multiples of 6: 6, *12*, 18, *24*, 30 …', <MultChart key="a" marks={[{ of: 4, colour: BLUE }, { of: 6, colour: RED }]} upto={40} />],
      ['Numbers in *both* lists are *common multiples*: 12, 24, 36 …', <Eq key="b">12, 24, 36, …</Eq>],
      ['The smallest one is the *first common multiple*: 12. The others are multiples of it.', <Word key="c">first common multiple of 4 and 6: 12</Word>],
      ['Real life: buns in packs of 4, juice in packs of 6. Buy the same number of each: 12, 24, 36 …', <Table key="d" head={['packs of 4', 'packs of 6']} rows={[['3 packs = 12', '2 packs = 12'], ['6 packs = 24', '4 packs = 24']]} />],
    ]),
    chk('cm-chk', [['Find the first two common multiples of 3 and 5.', '15, 30'], ['Is 40 a common multiple of 8 and 10?', 'yes'], ['What is the first common multiple of 6 and 9?', '18']]),
    rem('fm-rem', 'Factors and multiples', [['factor', 'divides the number exactly'], ['multiple', 'the number × 1, 2, 3, …'], ['common', 'in both lists'], ['test', 'divide: no remainder?']]),
  ],

  // ---------------------------------------------------------------- Ch 3: multiplication and division
  'tb4a-c3-mul1': [
    ex('m1-how', 'Multiplying by a 1-digit number', [
      ['2637 × 4. Multiply each place, *starting with the ones*: 7 × 4 = 28. Write 8, carry 2.', <Vert key="a" rows={['2637', '4']} op="×" carry="   2 " ans="    8" size={0.85} />],
      ['Tens: 3 × 4 = 12, + 2 = 14. Write 4, carry 1.', <Vert key="b" rows={['2637', '4']} op="×" carry="  12 " ans="   48" size={0.85} />],
      ['Hundreds: 6 × 4 = 24, + 1 = 25. Write 5, carry 2.', <Vert key="c" rows={['2637', '4']} op="×" carry=" 212 " ans="  548" size={0.85} />],
      ['Thousands: 2 × 4 = 8, + 2 = 10. *10 548*.', <Vert key="d" rows={['2637', '4']} op="×" carry=" 212 " ans="10548" size={0.85} />],
      ['*Estimate*: 2637 ≈ 3000; 3000 × 4 = 12 000. 10 548 is reasonable.', <Eq key="e">3000 × 4 = 12 000</Eq>],
    ]),
    chk('m1-chk', [['1305 × 6 = ?', '7830'], ['4218 × 3 = ?', '12 654'], ['Estimate 5892 × 7.', '6000 × 7 = 42 000']]),
  ],
  'tb4a-c3-mul2': [
    ex('m2-tens', 'Multiplying by tens', [
      ['× 10 moves every digit *one place to the left*: 23 × 10 = 230.', <Eq key="a">23 × 10 = 230</Eq>],
      ['× 40 = × 4 × 10: 23 × 40 = 23 × 4 × 10 = 92 × 10 = *920*.', <Eq key="b">23 × 40 = 920</Eq>],
    ]),
    ex('m2-col', 'Multiplying by a 2-digit number', [
      ['46 × 23 = 46 × 3 + 46 × 20. Do the *ones row* first: 46 × 3 = *138*.', <Vert key="a" rows={['46', '23']} op="×" ans="138" size={0.9} />],
      ['Then the *tens row*: 46 × 20 = *920*. Write the 0 first, because we are multiplying tens.', <Vert key="b" rows={['46', '20']} op="×" ans="920" size={0.9} />],
      ['Add the two rows: 138 + 920 = *1058*.', <Vert key="c" rows={['138', '920']} op="+" ans="1058" size={0.9} />],
      ['Check with an estimate: 50 × 20 = 1000. 1058 is close.', <Eq key="d">50 × 20 = 1000</Eq>],
    ]),
    wk('m2-wk', 'A 3-digit number by a 2-digit number', '326 × 15 = ?', [
      ['326 × 5 = 1630', 'The ones row.'],
      ['326 × 10 = 3260', 'The tens row.'],
      [<Vert key="a" rows={['1630', '3260']} op="+" carry="1   " ans="4890" size={0.85} />, 'Add the rows.'],
    ], '326 × 15 = 4890'),
    wo('m2-wo', 'The tens row needs its zero', ['46 × 23: 138 + 92 = 230', <Vert key="w" rows={['138', '92']} op="+" ans="230" size={0.8} />], ['46 × 23: 138 + 920 = 1058', <Vert key="r" rows={['138', '920']} op="+" ans="1058" size={0.8} />], 'The 2 in 23 is 2 tens. 46 × 2 tens = 92 tens = 920.'),
    chk('m2-chk', [['37 × 30 = ?', '1110'], ['54 × 26 = ?', '1404', '324 + 1080.'], ['208 × 41 = ?', '8528']]),
  ],
  'tb4a-c3-div': [
    ex('dv-how', 'Dividing by a 1-digit number', [
      ['5736 ÷ 4. Thousands: 5 ÷ 4 = 1, 1 left. Rename as 10 hundreds: 17 hundreds.', <LDiv key="a" by={4} n="5736" q="1   " lines={['4   ', '-   ', '17  ']} size={0.8} />],
      ['17 hundreds ÷ 4 = 4, 1 left → 13 tens. 13 tens ÷ 4 = 3, 1 left → 16 ones. 16 ÷ 4 = 4.', <LDiv key="b" by={4} n="5736" q="1434" lines={['4   ', '-   ', '17  ', '16  ', '--  ', ' 13 ', ' 12 ', ' -- ', '  16', '  16', '  --', '   0']} size={0.65} />],
      ['5736 ÷ 4 = *1434*. Check: 1434 × 4 = 5736. ✓', <Eq key="c">1434 × 4 = 5736 ✓</Eq>],
      ['When the first digit is too small, start with two: 2045 ÷ 6 → 20 hundreds ÷ 6 = 3, 2 left → 24 tens ÷ 6 = 4 → 5 ones ÷ 6 = 0, *5 left*.', <LDiv key="d" by={6} n="2045" q=" 340" lines={['18  ', '--  ', ' 24 ', ' 24 ', ' -- ', '   5', '   0', '   -', '   5']} size={0.65} />],
      ['2045 ÷ 6 = *340 R 5*. Check: 340 × 6 + 5 = 2045. ✓', <Eq key="e" size={0.85}>340 × 6 + 5 = 2045 ✓</Eq>],
    ]),
    wo('dv-wo', 'Write a 0 when a place cannot be shared', ['2045 ÷ 6 = 34 R 5', <Eq key="w">34 R 5?</Eq>], ['2045 ÷ 6 = 340 R 5', <Eq key="r">340 R 5</Eq>], '5 ones cannot make a group of 6, so the ones digit of the answer is 0. Check: 34 × 6 = 204, far from 2045.'),
    rem('md-rem', 'Multiplying and dividing', [['estimate', 'round first to check'], ['2-digit ×', 'ones row + tens row'], ['÷', 'left to right; rename what is left'], ['check ÷', 'quotient × divisor + remainder']]),
    chk('dv-chk', [['3672 ÷ 8 = ?', '459'], ['1950 ÷ 4 = ?', '487 R 2'], ['7212 ÷ 6 = ?', '1202']]),
  ],
  'tb4a-c3-word': [
    ex('wd-ba', 'Before-and-after models', [
      ['Some problems tell us how things *change*. Draw the bars *before* and *after*.', <Word key="a">before → change → after</Word>],
      ['Nora had 3 times as many cards as Owen. After Nora gave away 120 cards, they had the *same number*.', <BarModel key="b" rows={[{ name: 'Nora', parts: [{ v: 1, label: '1 unit' }, { v: 1, label: '1 unit', tone: 2 }, { v: 1, label: '1 unit', tone: 2 }] }, { name: 'Owen', parts: [{ v: 1, label: '1 unit', tone: 1 }] }]} />],
      ['Nora gave away 2 units, and *2 units = 120*. So 1 unit = 120 ÷ 2 = *60*.', <Eq key="c">2 units = 120 → 1 unit = 60</Eq>],
      ['Owen has 1 unit: *60 cards*. Nora had 3 units: 180. Check: 180 − 120 = 60 ✓.', <Eq key="d">Owen: 60 · Nora: 180</Eq>],
    ]),
    wk('wd-wk', 'A three-step problem', 'A farm packs 1248 eggs into trays of 6. It sells each tray for $4. It spends $150 on the trays. How much money does it make after paying for the trays?', [
      ['1248 ÷ 6 = 208 trays', 'Step 1: how many trays.'],
      ['208 × $4 = $832', 'Step 2: money from selling.'],
      ['$832 − $150 = $682', 'Step 3: take away the cost.'],
    ], 'It makes $682.'),
    chk('wd-chk', [['Hana has 4 times as many beads as Elena. Together they have 350. How many does Hana have?', '280', '5 units = 350; 1 unit = 70.'], ['A school buys 26 boxes of 48 pencils. How many pencils?', '1248']]),
  ],

  // ---------------------------------------------------------------- Ch 4: tables and line graphs
  'tb4a-c4-tables': [
    ex('tb-read', 'Reading tables', [
      ['A *table* shows data in *rows* and *columns*. Read across a row and down a column to find a value.', <DataTable key="a" head={['Class', 'Boys', 'Girls']} rows={[['4A', 18, 20], ['4B', 21, 17], ['4C', 16, 22]]} />],
      ['How many girls in 4B? Row *4B*, column *Girls*: *17*.', <DataTable key="b" head={['Class', 'Boys', 'Girls']} rows={[['4A', 18, 20], ['4B', 21, 17], ['4C', 16, 22]]} hi={[[1, 2]]} />],
      ['Add a *Total column* for each row, and a *Total row* for each column.', <DataTable key="c" head={['Class', 'Boys', 'Girls', 'Total']} rows={[['4A', 18, 20, 38], ['4B', 21, 17, 38], ['4C', 16, 22, 38], ['Total', 55, 59, 114]]} />],
      ['The *grand total* is in the corner: 114. Check: 55 + 59 = 114, and 38 + 38 + 38 = 114.', <Eq key="d">55 + 59 = 114 ✓</Eq>],
    ]),
    chk('tb-chk', [['Which class has the most girls?', '4C'], ['How many boys are there altogether?', '55'], ['How many more girls than boys are there in 4C?', '6']]),
  ],
  'tb4a-c4-line': [
    ex('lg-read', 'Line graphs', [
      ['A *line graph* shows how something *changes over time*. Each point is a reading; straight lines join them.', <LineGraph key="a" {...TEMP} />],
      ['Read a point: go up from the time, across to the scale. At 10 am the temperature was *31 °C*.', <LineGraph key="b" {...TEMP} focus={2} />],
      ['A line going *up* shows an *increase*. From 8 am to 11 am the temperature went up.', <LineGraph key="c" {...TEMP} focus={[0, 3]} />],
      ['A line going *down* shows a *decrease*. The *steepest* line shows the biggest change in one step.', <LineGraph key="d" {...TEMP} focus={[4, 5]} />],
    ]),
    wk('lg-wk', 'Answering questions from a line graph', 'Between which two times did the temperature increase the most? By how much?', [
      [<LineGraph key="a" {...TEMP} focus={[1, 2]} />, 'Look for the steepest line going up.'],
      ['8 → 9 am: +2. 9 → 10 am: +3. 10 → 11 am: +2.', 'Work out each change.'],
      ['The biggest increase is 3 °C.', ''],
    ], 'Between 9 am and 10 am, by 3 °C.'),
    wo('lg-wo', 'Read the scale, not the gridlines', ['Each gridline is 1, so 11 am shows 29 °C', <Eq key="w">29 °C?</Eq>], ['Each gridline is 2 and the scale starts at 24: 11 am shows 33 °C', <Eq key="r">33 °C</Eq>], 'Check where the scale starts and how much each line stands for.'),
    rem('tl-rem', 'Tables and line graphs', [['table', 'rows and columns; totals'], ['line graph', 'change over time'], ['up / down', 'increase / decrease'], ['steepest', 'the biggest change']]),
    chk('lg-chk', [['What was the temperature at 1 pm?', '29 °C'], ['By how much did it fall from 12 pm to 1 pm?', '3 °C'], ['When was it warmest?', '11 am']]),
  ],

  // ---------------------------------------------------------------- Ch 5: fractions
  'tb4a-c5-mixed': [
    ex('mx-what', 'Mixed numbers', [
      ['2 whole pies and 3/4 of a pie make *2 3/4* pies: *two and three-quarters*.', <Pies key="a" f={[11, 4]} />],
      ['A *mixed number* is a whole number and a proper fraction together.', <Eq key="b">2 3/4 = 2 + 3/4</Eq>],
      ['On a number line, 2 3/4 is *3 quarters past 2*.', <FracLine key="c" to={3} d={4} points={[{ f: [11, 4], label: '2 3/4' }]} />],
      ['Write the fraction part in simplest form: 1 2/4 = *1 1/2*.', <Eq key="d">1 2/4 = 1 1/2</Eq>],
    ]),
    chk('mx-chk', [['Write the mixed number for 3 wholes and 1/5.', '3 1/5'], ['Between which two whole numbers is 4 2/3?', '4 and 5'], ['Simplify 2 6/8.', '2 3/4']]),
  ],
  'tb4a-c5-improper': [
    ex('im-what', 'Improper fractions', [
      ['A *proper fraction* is less than 1: the numerator is smaller than the denominator. 3/4 < 1.', <FracStrip key="a" f={[3, 4]} />],
      ['4/4 is *one whole*.', <FracStrip key="b" f={[4, 4]} />],
      ['An *improper fraction* has a numerator *equal to or greater than* its denominator: 7/4 is *more than 1*.', <Pies key="c" f={[7, 4]} />],
      ['Count the quarters on a number line: 1/4, 2/4, 3/4, 4/4, 5/4, 6/4, 7/4 …', <FracLine key="d" to={2} d={4} tickLabels="improper" points={[{ f: [7, 4], label: '7/4' }]} />],
    ]),
    chk('im-chk', [['Is 9/8 proper or improper?', 'improper'], ['Is 5/5 more than, equal to, or less than 1?', 'equal to 1'], ['How many thirds make 2 wholes?', '6/3']]),
  ],
  'tb4a-c5-convert': [
    ex('cv-how', 'Mixed numbers ↔ improper fractions', [
      ['2 3/4 → *count the quarters*: each whole is 4 quarters, so 2 wholes = 8 quarters. 8 + 3 = *11/4*.', <Pies key="a" f={[11, 4]} />],
      ['The shortcut: *whole × denominator + numerator*: 2 × 4 + 3 = 11. 2 3/4 = 11/4.', <Eq key="b">2 3/4 = (2 × 4 + 3)/4 = 11/4</Eq>],
      ['17/5 → *make wholes*: 5 fifths make 1. 17 ÷ 5 = 3 R 2 → 3 wholes and 2 fifths = *3 2/5*.', <Pies key="c" f={[17, 5]} size={3.4} />],
      ['Simplify if you can: 10/4 = 2 2/4 = *2 1/2*.', <Eq key="d">10/4 = 2 1/2</Eq>],
    ]),
    wo('cv-wo', 'Multiply the whole by the denominator', ['2 3/4 = (2 + 3)/4 = 5/4', <Eq key="w">5/4?</Eq>], ['2 3/4 = (2 × 4 + 3)/4 = 11/4', <Eq key="r">11/4</Eq>], 'Each whole is 4 quarters, not 1 quarter.'),
    chk('cv-chk', [['Write 3 1/3 as an improper fraction.', '10/3'], ['Write 23/6 as a mixed number.', '3 5/6'], ['Write 14/4 as a mixed number in simplest form.', '3 1/2']]),
  ],
  'tb4a-c5-compare': [
    ex('fcp-how', 'Comparing fractions', [
      ['*Compare with 1 first*: 3/4 < 1 and 5/4 > 1, so 3/4 < 5/4.', <Col key="a"><FracStrip f={[3, 4]} /><FracStrip f={[5, 4]} colour={BLUE} /></Col>],
      ['*Mixed numbers*: compare the wholes first. 2 1/8 > 1 7/8, because 2 > 1.', <Eq key="b">2 1/8 &gt; 1 7/8</Eq>],
      ['*Different denominators*: rename to the same denominator. 7/4 and 5/3 → 21/12 and 20/12.', <Eq key="c">7/4 = 21/12, 5/3 = 20/12</Eq>],
      ['21/12 > 20/12, so *7/4 > 5/3*.', <Eq key="d">7/4 &gt; 5/3</Eq>],
    ]),
    chk('fcp-chk', [['Which is greater: 9/10 or 11/10?', '11/10'], ['Which is greater: 2 1/3 or 7/3?', 'They are equal: 7/3 = 2 1/3.'], ['Order from the smallest: 3/2, 5/6, 1 1/3', '5/6, 1 1/3, 3/2']]),
    rem('fr-rem', 'Fractions', [['proper', 'less than 1'], ['improper', 'equal to or more than 1'], ['mixed → improper', 'whole × denominator + numerator'], ['improper → mixed', 'divide: wholes and what is left']]),
  ],

  // ---------------------------------------------------------------- Ch 6: fractions (2)
  'tb4a-c6-addsub': [
    ex('as-how', 'Adding and subtracting unlike fractions', [
      ['1/2 + 1/3: halves and thirds are *different-sized* parts. We cannot add them yet.', <Col key="a"><FracStrip f={[1, 2]} /><FracStrip f={[1, 3]} colour={BLUE} /></Col>],
      ['Rename both as *sixths*: 1/2 = 3/6 and 1/3 = 2/6. 6 is a common multiple of 2 and 3.', <Col key="b"><FracStrip f={[3, 6]} /><FracStrip f={[2, 6]} colour={BLUE} /></Col>],
      ['Now add: 3/6 + 2/6 = *5/6*.', <FracStrip key="c" f={[5, 6]} colour={GREEN} />],
      ['Subtract the same way: 3/4 − 1/6 → 9/12 − 2/12 = *7/12*.', <Eq key="d">3/4 − 1/6 = 9/12 − 2/12 = 7/12</Eq>],
      ['With mixed numbers: 1 1/2 + 2/3 = 1 3/6 + 4/6 = 1 7/6 = *2 1/6*.', <Eq key="e" size={0.85}>1 1/2 + 2/3 = 2 1/6</Eq>],
    ]),
    wk('as-wk', 'Subtracting from a whole number', '3 − 1 2/5 = ?', [
      ['3 = 2 5/5', 'Rename 1 whole as 5/5.'],
      ['2 5/5 − 1 2/5 = 1 3/5', 'Wholes: 2 − 1. Fifths: 5 − 2.'],
    ], '1 3/5'),
    wo('as-wo', 'Rename before adding', ['1/2 + 1/3 = 2/5', <Eq key="w">2/5?</Eq>], ['1/2 + 1/3 = 3/6 + 2/6 = 5/6', <Eq key="r">5/6</Eq>], '2/5 is less than 1/2. Adding must give more than either part.'),
    chk('as-chk', [['1/4 + 2/3 = ?', '11/12'], ['5/6 − 1/2 = ?', '1/3', '5/6 − 3/6 = 2/6.'], ['2 1/4 + 1 3/8 = ?', '3 5/8']]),
  ],
  'tb4a-c6-word1': [
    wk('fw-wk', 'Fractions of a measure', 'Joel bought 3/4 kg of flour. He used 1/3 kg for a cake. How much flour was left?', [
      ['3/4 − 1/3', 'Left = bought − used.'],
      ['= 9/12 − 4/12', 'Common denominator: 12.'],
      ['= 5/12', ''],
    ], '5/12 kg of flour was left.'),
    ex('fw-time', 'Fractions of an hour, a metre, a litre', [
      ['1 hour = 60 minutes, so 3/4 h = 3 × 15 = *45 min*.', <Eq key="a">3/4 h = 45 min</Eq>],
      ['1 m = 100 cm, so 2/5 m = 2 × 20 = *40 cm*.', <Eq key="b">2/5 m = 40 cm</Eq>],
      ['1 ℓ = 1000 ml, so 1/4 ℓ = *250 ml*.', <Eq key="c">1/4 ℓ = 250 ml</Eq>],
    ]),
    chk('fw-chk', [['Ivy walked 2/3 km and then 1/6 km. How far did she walk?', '5/6 km'], ['How many minutes is 1/3 h?', '20 min']]),
  ],
  'tb4a-c6-set': [
    ex('st-how', 'A fraction of a set', [
      ['What is 2/3 of 12? Put the 12 into *3 equal groups* (the denominator).', <DotSet key="a" total={12} marked={0} groups={3} />],
      ['Each group has 12 ÷ 3 = *4*. Take *2 groups* (the numerator): 2 × 4 = *8*.', <DotSet key="b" total={12} marked={8} groups={3} />],
      ['With units: 3/5 of 40. 5 units = 40, so 1 unit = 8, and 3 units = *24*.', <BarModel key="c" rows={[{ parts: [8, 8, 8, 8, 8].map((v, i) => ({ v, label: i < 3 ? '?' : '', tone: (i < 3 ? 1 : 0) as 0 | 1 })) }]} total={{ v: 40 }} />],
      ['Or multiply: 3/5 × 40 = (3 × 40)/5 = 120/5 = *24*.', <Eq key="d">3/5 × 40 = 24</Eq>],
    ]),
    chk('st-chk', [['1/4 of 28 = ?', '7'], ['3/4 of 28 = ?', '21'], ['5/6 of 42 = ?', '35']]),
  ],
  'tb4a-c6-word2': [
    wk('sw-wk', 'Spent and left', 'Yuna had $60. She spent 2/5 of it on a book. How much money did she have left?', [
      [<BarModel key="a" unit="$" rows={[{ parts: [{ v: 12, label: '$12' }, { v: 12, label: '$12' }, { v: 12, label: '', tone: 1 }, { v: 12, label: '', tone: 1 }, { v: 12, label: '', tone: 1 }] }]} total={{ v: '$60' }} />, '5 units = $60.'],
      ['1 unit = $60 ÷ 5 = $12', ''],
      ['Left: 3 units = 3 × $12 = $36', 'She spent 2 units, so 3 units are left.'],
    ], 'She had $36 left.'),
    wk('sw-back', 'Working backwards', 'After spending 3/4 of his money, Isaac had $15 left. How much money did he have at first?', [
      ['Left: 1 − 3/4 = 1/4', 'What fraction is left?'],
      ['1 unit = $15', '1/4 is 1 unit of 4.'],
      ['4 units = 4 × $15 = $60', ''],
    ], 'He had $60 at first.'),
    rem('sw-rem', 'Fractions of a set', [['denominator', 'how many equal groups (units)'], ['numerator', 'how many groups we take'], ['1 unit first', 'then multiply'], ['the rest', '1 − the fraction used']]),
    chk('sw-chk', [['A class of 36 pupils: 5/9 are girls. How many boys?', '16', '4/9 of 36.'], ['A shop sold 2/3 of its 48 cakes. How many were left?', '16']]),
  ],

  // ---------------------------------------------------------------- Ch 7: angles
  'tb4a-c7-naming': [
    ex('nm-how', 'Naming angles', [
      ['An angle is made by two *arms* meeting at a *vertex*. Here the arms are BA and BC, and the vertex is B.', <NamedAngle key="a" deg={55} letters={['A', 'B', 'C']} />],
      ['Name it with *three letters*, the *vertex in the middle*: *∠ABC* or ∠CBA.', <NamedAngle key="b" deg={55} letters={['A', 'B', 'C']} mark="∠ABC" />],
      ['Or with *one letter* written inside the angle: ∠x.', <NamedAngle key="c" deg={55} letters={['A', 'B', 'C']} mark="x" />],
      ['Angles are measured in *degrees* (°). A right angle is *90°*. A full turn is *360°*.', <Table key="d" head={['turn', 'degrees']} rows={[['quarter (right angle)', '90°'], ['half (straight line)', '180°'], ['full', '360°']]} />],
    ]),
    wo('nm-wo', 'The vertex goes in the middle', ['∠BAC', <NamedAngle key="w" deg={55} letters={['A', 'B', 'C']} />], ['∠ABC', <NamedAngle key="r" deg={55} letters={['A', 'B', 'C']} mark="✓" />], '∠BAC would be the angle at A. The middle letter is always the vertex.'),
    chk('nm-chk', [['In ∠PQR, which point is the vertex?', 'Q'], ['How many degrees in a right angle?', '90°'], ['An angle is smaller than a right angle. Is it more or less than 90°?', 'less']]),
  ],
  'tb4a-c7-measure': [
    ex('ms-how', 'Measuring with a protractor', [
      ['A *protractor* measures angles in degrees. It has *two scales*, one from each side, 0° to 180°.', <AngleOnProtractor key="a" deg={50} protractor />],
      ['Place the *centre* of the protractor on the *vertex*.', <AngleOnProtractor key="b" deg={50} />],
      ['Line up the *base line* with one arm.', <AngleOnProtractor key="c" deg={50} />],
      ['Read the scale that starts at *0° on that arm*. Here: *50°*.', <AngleOnProtractor key="d" deg={50} />],
      ['*Estimate first*: is it smaller or bigger than a right angle? 50° is smaller, so the answer cannot be 130°.', <Row key="e"><AngleOnProtractor deg={50} size={12} /><Cap>about half a right angle</Cap></Row>],
    ]),
    wo('ms-wo', 'Use the scale that starts at 0', ['The angle is 130°', <AngleOnProtractor key="w" deg={50} size={14} />], ['The angle is 50°', <AngleOnProtractor key="r" deg={50} size={14} />], 'The arm lies on 0° of the inner scale. The outer scale starts at 180° there.'),
    chk('ms-chk', [['Is an angle of 140° smaller or bigger than a right angle?', 'bigger'], ['Where do you put the centre of the protractor?', 'on the vertex'], ['An acute angle reads 35° or 145°. Which is right?', '35°']]),
  ],
  'tb4a-c7-drawing': [
    wk('dr-wk', 'Drawing an angle', 'Draw ∠PQR = 70°.', [
      ['Draw one arm, QR, with a ruler. Mark the vertex Q.', ''],
      ['Put the protractor’s centre on Q and its base line on QR.', ''],
      ['Find 0° on QR’s side; count up to 70° and make a dot. Call it P.', 'Use the scale that starts at 0° on QR.'],
      ['Remove the protractor and join Q to P.', 'Check: 70° is less than a right angle. ✓'],
    ], '∠PQR = 70°', <AngleOnProtractor deg={70} />),
    rem('an-rem', 'Angles', [['∠ABC', 'vertex in the middle'], ['degrees', 'a right angle is 90°'], ['protractor', 'centre on vertex, base on an arm'], ['estimate', 'acute or obtuse? then read']]),
    chk('dr-chk', [['What do you do first when drawing an angle?', 'draw one arm and mark the vertex'], ['To draw 120°, which scale do you read?', 'the one that starts at 0° on the arm you drew']]),
  ],

  // ---------------------------------------------------------------- Ch 8: squares and rectangles
  'tb4a-c8-properties': [
    ex('pr-what', 'Properties of squares and rectangles', [
      ['A *rectangle* has *4 right angles*, and its *opposite sides are equal* and *parallel*.', <Quad key="a" kind="rectangle" />],
      ['A *square* has 4 right angles and *all 4 sides equal*. A square is a special rectangle.', <Quad key="b" kind="square" />],
      ['In both, *neighbouring sides are perpendicular*: AB ⊥ BC.', <Quad key="c" kind="rectangle" marks={['angles']} />],
      ['Use the right angles to find *unknown angles*: if one part of a corner is 35°, the other part is 90° − 35° = *55°*.', <CornerSplit key="d" kind="rectangle" given={35} />],
    ]),
    wk('pr-wk', 'An unknown angle', 'ABCD is a square. At one corner, ∠y and 28° together make the whole angle. Find ∠y.', [
      ['The whole corner is 90°.', 'Every angle of a square is a right angle.'],
      ['∠y = 90° − 28° = 62°', ''],
    ], '∠y = 62°', <CornerSplit kind="square" given={28} />),
    chk('pr-chk', [['How many right angles does a rectangle have?', '4'], ['A rectangle is 9 cm long. How long is the opposite side?', '9 cm'], ['∠x and 47° make a right angle. Find ∠x.', '43°']]),
  ],
  'tb4a-c8-drawing': [
    wk('sq-wk', 'Drawing a rectangle', 'Draw a rectangle ABCD, 6 cm by 4 cm.', [
      ['Draw AB = 6 cm with a ruler.', ''],
      ['At B, draw a right angle with a set square; mark C 4 cm up.', ''],
      ['At A, draw a right angle and mark D 4 cm up.', ''],
      ['Join D to C. Check DC = 6 cm and all angles are 90°.', ''],
    ], 'Rectangle ABCD, 6 cm by 4 cm.', <Quad kind="rectangle" />),
    rem('sq-rem', 'Squares and rectangles', [['rectangle', '4 right angles; opposite sides equal and parallel'], ['square', '4 right angles; 4 equal sides'], ['unknown angle', '90° − the part you know']]),
    chk('sq-chk', [['On square grid paper, a square has a side of 3 squares. How many squares long is each other side?', '3'], ['Which tool helps you draw a right angle?', 'a set square or a protractor']]),
  ],
}
