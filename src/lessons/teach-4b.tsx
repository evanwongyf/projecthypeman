import type { SlideDef } from './decks'
import { Cap, Col, Eq, Row, chk, ex, exReal, exWhy, rem, tw, wk, wo } from './teach'
import { LDiv, Table, Vert, Word } from './teach-vis'
import { BarModel } from './p2'
import { NLine, PVChart, RoundLine } from './p4'
import { CellFig, HundredGrid, IsoDraw, NetFlat, PieChart, RectiFig, Solid, isoBox, mirror, rectFig, type Fig, type SCell } from './p4b'

/** Teaching slides for Textbook 4B. */

const BLUE = '#3d7be0'
const GREEN = '#45b864'
const L_FIG: Fig = { pts: [[0, 0], [8, 0], [8, 3], [5, 3], [5, 6], [0, 6]], labels: ['8 cm', '3 cm', '3 cm', '3 cm', '5 cm', '6 cm'], grid: true }
const HALF_TREE: SCell[] = [[3, 0], [2, 1], [3, 1], [1, 2], [2, 2], [3, 2], [2, 3], [3, 3], [3, 4], [3, 5]]
const TREE: SCell[] = [...HALF_TREE, ...mirror(HALF_TREE, 'v', 4)]
const PIE = { title: 'How 40 pupils come to school', slices: [{ name: 'bus', v: 20 }, { name: 'car', v: 10 }, { name: 'walk', v: 5 }, { name: 'MRT', v: 5 }] }

export const TEACH_4B: Record<string, SlideDef[]> = {
  // ---------------------------------------------------------------- Ch 9: decimals
  'tb4b-c9-tenths': [
    ex('t-what', 'Tenths', [
      ['Cut 1 whole into *10 equal parts*. Each part is *one tenth*: 1/10, written *0.1*.', <HundredGrid key="a" shaded={1} tenths />],
      ['3 tenths = 3/10 = *0.3*, read “zero point three”. The *0* shows there are no ones.', <HundredGrid key="b" shaded={3} tenths />],
      ['The *decimal point* separates the ones from the tenths, so 1.4 is 1 one and 4 tenths.', <PVChart key="c" n="1.4" />],
      ['This is place value carrying on past the ones: each place is *a tenth of* the place on its left.', <Word key="d" colour="#3d7be0">ones, then tenths</Word>],
      ['On a number line, 0 to 1 is cut into 10 equal steps of 0.1.', <NLine key="e" from={0} to={1} step={0.1} dp={1} points={[{ v: 0.3, label: '0.3' }, { v: 0.7, label: '0.7', colour: BLUE }]} />],
      ['*10 tenths make 1 whole*: 0.9 + 0.1 = 1.0 = 1. The same exchange as ever, going the other way.', <Eq key="f">10 × 0.1 = 1</Eq>],
    ], {
      notes: [
        'Decimals are not a new number system. They are the place-value table extended rightwards, and saying so saves a great deal of confusion.',
        'Read decimals as “zero point three”, not “point three”, and as “3 tenths” when the meaning matters. Never “nought point three oh”.',
      ],
      ask: ['How many tenths make a whole?', 'What is 0.3 as a fraction?', 'What does the 4 in 1.4 stand for?'],
    }),
    exReal('t-real', 'Decimals you already use', [
      ['Money is decimals: $2.50 is 2 dollars and 5 tenths of a dollar.', <Eq key="a">$2.50 = 2 1/2 dollars</Eq>],
      ['So is measuring: 1.5 m is 1 metre and 5 tenths of a metre, which is 1 m 50 cm.', <Eq key="b">1.5 m = 1 m 50 cm</Eq>],
      ['Race times, body temperature, rainfall and petrol are all written with a point.', <Word key="c">11.4 s · 37.2 °C · 1.5 ℓ</Word>],
      ['A decimal is just a fraction written to fit the place-value table, which makes it easy to calculate with.', <HundredGrid key="d" shaded={25} />],
      ['That is why decimals are everywhere: they add and subtract in columns, as whole numbers do.', <Word key="e" colour="#3d7be0">fractions that fit the columns</Word>],
    ], { scene: 'market', ask: ['Where have you used a decimal today without calling it one?'] }),
    wo('t-wo', 'Write the zero before the point', ['3 tenths = .3', <Eq key="w">.3?</Eq>], ['3 tenths = 0.3', <Eq key="r">0.3</Eq>], 'The 0 shows the ones place is empty, and it stops the point being missed altogether. Always write it: 0.3, 0.75, 0.125.'),
    rem('t-rem', 'Tenths', [
      ['0.1', 'one tenth: 1/10'],
      ['the point', 'separates ones from tenths'],
      ['10 tenths', 'make 1 whole'],
      ['leading zero', 'write 0.3, never .3'],
      ['place value', 'each place is a tenth of the one on its left'],
    ]),
    chk('t-chk', [
      ['Write 7 tenths as a decimal.', '0.7'],
      ['Write 2 and 9 tenths as a decimal.', '2.9'],
      ['How many tenths are in 1.6?', '16'],
      ['What is 0.1 more than 0.9?', '1', '10 tenths make a whole.'],
      ['Write 3/10 and 13/10 as decimals.', '0.3 and 1.3'],
    ]),
  ],
  'tb4b-c9-hundredths': [
    ex('h-what', 'Hundredths', [
      ['Cut 1 whole into *100 equal parts*. Each part is *one hundredth*: 1/100 = *0.01*.', <HundredGrid key="a" shaded={1} />],
      ['37 hundredths = *0.37*, which is 3 tenths and 7 hundredths.', <HundredGrid key="b" shaded={37} />],
      ['*10 hundredths make 1 tenth*: one whole column of the grid is 0.1 = 0.10.', <HundredGrid key="c" shaded={10} />],
      ['So 0.1 and 0.10 are the same amount. Extra zeros at the end change nothing.', <Eq key="d">0.1 = 0.10</Eq>],
      ['In a place-value chart: 2.45 = 2 ones, 4 tenths, 5 hundredths = 2 + 0.4 + 0.05.', <PVChart key="e" n="2.45" />],
      ['Money is hundredths all day: $3.45 is 3 dollars and 45 hundredths of a dollar, which is 45¢.', <Eq key="f">$3.45 = $3 + $0.45</Eq>],
    ], {
      notes: ['The hundred grid is the one picture to keep returning to: a column is a tenth, a cell is a hundredth, and 0.1 = 0.10 is obvious on it.'],
      ask: ['How many hundredths in a tenth?', 'What is the value of the 8 in 4.58?', 'Is 0.5 the same as 0.50? Show me on the grid.'],
    }),
    chk('h-chk', [
      ['Write 6 hundredths as a decimal.', '0.06'],
      ['What is the value of the digit 8 in 4.58?', '0.08'],
      ['Write 3 + 0.2 + 0.07 as a decimal.', '3.27'],
      ['How many hundredths in 0.4?', '40'],
      ['Which is more: 0.3 or 0.25?', '0.3', '0.30 against 0.25.'],
    ]),
  ],
  'tb4b-c9-thousandths': [
    ex('th-what', 'Thousandths', [
      ['Cut 1 whole into *1000 equal parts*: each is *one thousandth*, 1/1000 = *0.001*.', <Eq key="a">1/1000 = 0.001</Eq>],
      ['10 thousandths make 1 hundredth, so the places go on: tenths, hundredths, *thousandths*.', <PVChart key="b" n="2.345" />],
      ['Each new place is ten times smaller, for ever. The pattern never stops.', <Table key="c" head={['place', 'worth']} rows={[['tenths', '0.1'], ['hundredths', '0.01'], ['thousandths', '0.001']]} />],
      ['Measures use thousandths because *1 g = 0.001 kg*: so 2 kg 345 g = *2.345 kg*.', <Eq key="d">2 kg 345 g = 2.345 kg</Eq>],
      ['Also *1 ml = 0.001 ℓ* and *1 m = 0.001 km*: 1 ℓ 50 ml = *1.050 ℓ*, which is 1.05 ℓ.', <Col key="e"><Eq size={0.85}>1 ℓ 50 ml = 1.05 ℓ</Eq><Eq size={0.85}>3 km 8 m = 3.008 km</Eq></Col>],
      ['So the three-place writing of grams and metres in P3 was a decimal all along.', <Word key="f" colour="#3d7be0">2 kg 345 g = 2.345 kg</Word>],
    ], {
      notes: ['This section ties the measures work of P3 to decimals. 2045 g as 2.045 kg is the same number written two ways, and seeing that is the lesson.'],
      ask: ['How many thousandths in a hundredth?', 'Write 3 kg 8 g in kilograms.', 'Why does 8 g need two zeros?'],
    }),
    wo('th-wo', 'Thousandths take three places', ['3 kg 8 g = 3.8 kg', <Eq key="w">3.8 kg?</Eq>], ['3 kg 8 g = 3.008 kg', <Eq key="r">3.008 kg</Eq>], '8 g is 8 *thousandths* of a kilogram: 0.008. Writing 3.8 kg would mean 3 kg 800 g, a hundred times too much.'),
    chk('th-chk', [
      ['Write 45 thousandths as a decimal.', '0.045'],
      ['What is the value of 7 in 1.247?', '0.007'],
      ['Write 5 kg 60 g in kilograms.', '5.06 kg'],
      ['Write 2 km 5 m in kilometres.', '2.005 km'],
      ['Which is heavier: 1.2 kg or 1200 g?', 'They are equal.'],
    ]),
  ],
  'tb4b-c9-compare': [
    ex('dc-how', 'Comparing decimals', [
      ['*Line up the decimal points*, then compare place by place from the left.', <Table key="a" head={['', 'O', '.', 't', 'h']} rows={[['0.7', 0, '.', 7, 0], ['0.65', 0, '.', 6, 5]]} />],
      ['Ones: 0 = 0. Tenths: *7 > 6*. So *0.7 > 0.65*, and we may stop there.', <Eq key="b">0.7 &gt; 0.65</Eq>],
      ['Why stop? Because the hundredths can never add up to a whole tenth.', <Word key="c" colour="#3d7be0">the left decides</Word>],
      ['Adding zeros at the end changes nothing: 0.7 = 0.70 = 0.700, and it makes the columns match.', <Eq key="d">0.7 = 0.70</Eq>],
      ['To order 2.4, 2.38, 2.405, write them as 2.400, 2.380, 2.405 and compare.', <Eq key="e" size={0.85}>2.400 · 2.380 · 2.405</Eq>],
      ['Smallest first: *2.38, 2.4, 2.405*. Answer in the form the question used.', <Eq key="f" size={0.85}>2.38 &lt; 2.4 &lt; 2.405</Eq>],
    ], {
      notes: ['Filling in trailing zeros is the practical trick that makes decimal comparison safe. Teach it as a tidying-up step, and explain why it changes nothing.'],
      ask: ['Which is greater, 0.5 or 0.48? How do you know?', 'Why may we add zeros at the end?', 'Order 1.05, 1.5 and 1.055.'],
    }),
    wo('dc-wo', 'More digits is not bigger', ['0.65 > 0.7 because 65 > 7', <Eq key="w">0.65 &gt; 0.7?</Eq>], ['0.7 = 0.70 > 0.65', <Eq key="r">0.70 &gt; 0.65</Eq>], 'Decimals are not compared by how long they look. Compare the tenths first: 7 tenths beat 6 tenths, whatever follows.'),
    rem('dc-rem', 'Comparing decimals', [
      ['line up', 'the decimal points, not the last digits'],
      ['from the left', 'ones, then tenths, then hundredths'],
      ['trailing zeros', '0.7 = 0.70: free, and they help'],
      ['longer ≠ bigger', '0.65 is less than 0.7'],
    ]),
    chk('dc-chk', [
      ['Which is greater: 0.5 or 0.48?', '0.5'],
      ['Fill in > or <: 3.09 ? 3.1', '<'],
      ['Order from greatest: 1.05, 1.5, 1.055', '1.5, 1.055, 1.05'],
      ['Which is greater: 0.9 or 0.899?', '0.9'],
      ['Write a decimal between 0.4 and 0.5.', 'e.g. 0.45'],
    ]),
  ],
  'tb4b-c9-patterns': [
    ex('dp-how', 'Decimal patterns', [
      ['0.1 more changes the *tenths*: 2.38 → *2.48*. 0.01 more changes the hundredths: 2.38 → *2.39*.', <Table key="a" head={['', '+ 0.1', '+ 0.01', '+ 0.001']} rows={[['2.38', '2.48', '2.39', '2.381']]} />],
      ['So the rule is the same as with whole numbers: find the right place and change that digit.', <Word key="b" colour="#3d7be0">one place, one digit</Word>],
      ['Unless it passes 9. Then *rename*: 2.39 + 0.01 = 2.40 = *2.4*, because 10 hundredths make 1 tenth.', <Eq key="c">2.39 + 0.01 = 2.4</Eq>],
      ['Find a rule from two terms: 1.25, 1.5, 1.75 → each is *0.25 more*.', <NLine key="d" from={1} to={2} step={0.25} dp={2} points={[{ v: 1.25 }, { v: 1.5 }, { v: 1.75 }, { v: 2, colour: BLUE }]} />],
      ['Then check it on another pair, and continue: the next term is *2*.', <Eq key="e">1.75 + 0.25 = 2</Eq>],
    ], { ask: ['What is 0.01 more than 6.99?', 'Why did more than one digit change?'] }),
    chk('dp-chk', [
      ['0.1 less than 4.05?', '3.95'],
      ['0.01 more than 6.99?', '7'],
      ['Continue: 0.9, 0.8, 0.7, ?', '0.6'],
      ['Continue: 2.5, 2.75, 3, ?', '3.25'],
      ['0.1 more than 0.95?', '1.05'],
    ]),
  ],
  'tb4b-c9-rounding': [
    ex('dr-how', 'Rounding decimals', [
      ['To the *nearest whole number*: 3.46 lies between 3 and 4, and the tenths digit is 4, so round down to *3*.', <RoundLine key="a" x={3.46} to={1} />],
      ['It is the same rule as before: look at the place *just to the right* of the one you are rounding to.', <Word key="b" colour="#3d7be0">look one place right</Word>],
      ['To *1 decimal place*: 3.46 lies between 3.4 and 3.5, and the hundredths digit is 6, so round up to *3.5*.', <RoundLine key="c" x={3.46} to={0.1} />],
      ['To *2 decimal places*, look at the thousandths: 1.274 → *1.27*.', <RoundLine key="d" x={1.274} to={0.01} />],
      ['Keep the zeros that show the place: 2.996 to 2 decimal places is *3.00*, not 3.', <Eq key="e">2.996 ≈ 3.00</Eq>],
      ['Those zeros say “correct to 2 decimal places”, so they carry real information.', <Word key="f">3.00 means two places</Word>],
    ], {
      notes: ['Writing 3.00 rather than 3 feels odd to children. Explain that the zeros record how accurately the answer was given, which is why they are kept.'],
      ask: ['Which digit do you look at for 1 decimal place?', 'Round 0.648 to 1 decimal place.', 'Why write 3.00 and not 3?'],
    }),
    chk('dr-chk', [
      ['Round 7.52 to the nearest whole number.', '8'],
      ['Round 0.648 to 1 decimal place.', '0.6'],
      ['Round 4.705 to 2 decimal places.', '4.71'],
      ['Round 9.96 to 1 decimal place.', '10.0'],
      ['Round 2.5 to the nearest whole number.', '3', 'At the midpoint, round up.'],
    ]),
  ],
  'tb4b-c9-f2d': [
    ex('fd-how', 'Fractions to decimals', [
      ['A decimal only has tenths, hundredths and thousandths places, so make the denominator *10, 100 or 1000*.', <Word key="a" colour="#3d7be0">10, 100 or 1000</Word>],
      ['3/5 = 6/10 = *0.6*, by multiplying both numbers by 2.', <Eq key="b">3/5 = 6/10 = 0.6</Eq>],
      ['7/25 = 28/100 = *0.28*, by multiplying both by 4.', <Eq key="c">7/25 = 28/100 = 0.28</Eq>],
      ['3/8 = 375/1000 = *0.375*, by multiplying both by 125.', <Eq key="d">3/8 = 375/1000 = 0.375</Eq>],
      ['Mixed numbers: the whole part goes before the point. 2 1/4 = 2 + 25/100 = *2.25*.', <Eq key="e">2 1/4 = 2.25</Eq>],
      ['Worth knowing by heart: 1/2 = 0.5, 1/4 = 0.25, 3/4 = 0.75, 1/5 = 0.2, 1/8 = 0.125.', <Table key="f" head={['fraction', 'decimal']} rows={[['1/2', '0.5'], ['1/4', '0.25'], ['3/4', '0.75'], ['1/5', '0.2'], ['1/8', '0.125']]} />],
    ], {
      notes: ['Learn the common conversions by heart. They turn up constantly in percentage and ratio work later, and recall is faster than renaming every time.'],
      ask: ['What must the denominator become?', 'What do you multiply 3/5 by?', 'What is 3/4 as a decimal?'],
    }),
    chk('fd-chk', [
      ['1/2 = ?', '0.5'],
      ['3/4 = ?', '0.75'],
      ['9/20 = ?', '0.45'],
      ['1 1/8 = ?', '1.125'],
      ['2/5 = ?', '0.4'],
    ]),
  ],
  'tb4b-c9-d2f': [
    ex('df-how', 'Decimals to fractions', [
      ['Read the decimal as tenths, hundredths or thousandths: 0.6 is 6 tenths, so 6/10.', <Eq key="a">0.6 = 6/10</Eq>],
      ['The number of decimal places tells you the denominator: one place is tenths, two is hundredths.', <Table key="b" head={['places', 'denominator']} rows={[['0.6', '10'], ['0.45', '100'], ['0.125', '1000']]} />],
      ['Then *simplify*: 6/10 = *3/5*.', <Eq key="c">6/10 = 3/5</Eq>],
      ['0.45 = 45/100 = *9/20*, dividing both by 5. And 0.125 = 125/1000 = *1/8*.', <Col key="d"><Eq size={0.85}>0.45 = 9/20</Eq><Eq size={0.85}>0.125 = 1/8</Eq></Col>],
      ['With whole ones: 1.2 = 1 and 2/10 = *1 1/5*.', <Eq key="e">1.2 = 1 1/5</Eq>],
      ['Check by going back: 1/5 = 0.2, so 1 1/5 = 1.2 ✓', <Eq key="f">1 1/5 = 1.2 ✓</Eq>],
    ], { ask: ['How many decimal places, so which denominator?', 'Can it be simplified?', 'Check your answer by converting back.'] }),
    rem('dec-rem', 'Decimals', [
      ['0.1 = 1/10', '10 tenths = 1'],
      ['0.01 = 1/100', '10 hundredths = 0.1'],
      ['0.001 = 1/1000', '1 g = 0.001 kg'],
      ['compare', 'line up the points; trailing zeros are free'],
      ['round', 'look one place to the right'],
      ['leading zero', '0.5, never .5'],
    ]),
    chk('df-chk', [
      ['0.8 = ? (simplest form)', '4/5'],
      ['0.35 = ?', '7/20'],
      ['2.75 = ?', '2 3/4'],
      ['0.05 = ?', '1/20'],
      ['0.375 = ?', '3/8'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 10: the four operations of decimals
  'tb4b-c10-add': [
    ex('da-how', 'Adding decimals', [
      ['*Line up the decimal points*, so tenths sit under tenths. Write 2.8 as 2.80 to fill the column.', <Vert key="a" rows={['3.65', '2.80']} op="+" size={0.9} />],
      ['Hundredths: 5 + 0 = 5. Tenths: 6 + 8 = 14 tenths, so write 4 and *rename 10 tenths as 1 one*.', <Vert key="b" rows={['3.65', '2.80']} op="+" carry="1   " ans=" .45" size={0.9} />],
      ['Ones: 3 + 2 + 1 = 6. Bring the point straight down: *6.45*.', <Vert key="c" rows={['3.65', '2.80']} op="+" carry="1   " ans="6.45" size={0.9} />],
      ['Renaming works exactly as with whole numbers, because the places are the same kind of thing.', <Word key="d" colour="#3d7be0">10 tenths → 1 one</Word>],
      ['*Estimate* first: 4 + 3 = 7, so expect about 7.', <Eq key="e">3.65 + 2.8 ≈ 4 + 3 = 7</Eq>],
      ['6.45 is close to 7, so the answer is believable ✓', <Eq key="f">6.45 ≈ 7 ✓</Eq>],
    ], {
      notes: ['Filling short decimals with zeros before adding removes most errors. Make it the first written step.'],
      ask: ['Why write 2.8 as 2.80?', 'Estimate before we add.', 'Where does the point go in the answer?'],
    }),
    wo('da-wo', 'Line up the points, not the last digits', [<Vert key="w" rows={['3.65', '2.8']} op="+" ans="3.93" size={0.8} />, '3.65 + 2.8 = 3.93'], [<Vert key="r" rows={['3.65', '2.80']} op="+" carry="1   " ans="6.45" size={0.8} />, '3.65 + 2.80 = 6.45'], '2.8 is 2 ones and 8 *tenths*, so the 8 goes under the tenths. The estimate, about 7, also shows 3.93 cannot be right.'),
    chk('da-chk', [
      ['4.72 + 1.15 = ?', '5.87'],
      ['0.68 + 0.57 = ?', '1.25'],
      ['12.4 + 3.86 = ?', '16.26'],
      ['2.5 + 0.75 = ?', '3.25'],
      ['Estimate 8.92 + 4.15, then work it out.', 'about 13; 13.07'],
    ]),
  ],
  'tb4b-c10-sub': [
    ex('ds-how', 'Subtracting decimals', [
      ['5 − 2.36: write 5 as *5.00*, so that every column has a digit.', <Vert key="a" rows={['5.00', '2.36']} op="−" size={0.9} />],
      ['0 − 6 is not possible, so *rename across*: 5 ones becomes 4 ones, 9 tenths and 10 hundredths.', <Vert key="b" rows={['5.00', '2.36']} op="−" over={['4', ' ', '9', '10']} strike="x xx" size={0.9} />],
      ['Nothing has been lost: 4 + 0.9 + 0.10 is still 5.', <Eq key="c">4 + 0.9 + 0.1 = 5</Eq>],
      ['Then 10 − 6 = 4, 9 − 3 = 6, 4 − 2 = 2, giving *2.64*.', <Vert key="d" rows={['5.00', '2.36']} op="−" over={['4', ' ', '9', '10']} strike="x xx" ans="2.64" size={0.9} />],
      ['*Check by adding*: 2.64 + 2.36 = 5 ✓', <Eq key="e">2.64 + 2.36 = 5 ✓</Eq>],
      ['Or count up, as with money: 2.36 → 2.40 is 0.04, 2.40 → 3 is 0.60, 3 → 5 is 2.', <Eq key="f">0.04 + 0.6 + 2 = 2.64</Eq>],
    ], {
      notes: ['Writing 5 as 5.00 before starting is the single most useful habit here, exactly as writing $5 as $5.00 was in P3.'],
      ask: ['Why write 5 as 5.00?', 'Is the number still worth the same after renaming?', 'How could you check this?'],
    }),
    chk('ds-chk', [
      ['6.8 − 2.5 = ?', '4.3'],
      ['7.2 − 3.45 = ?', '3.75'],
      ['10 − 0.65 = ?', '9.35'],
      ['4 − 1.08 = ?', '2.92'],
      ['Check: is 8.3 − 2.47 = 6.93? ', 'No: 5.83 + 2.47 = 8.30, so the answer is 5.83.'],
    ]),
  ],
  'tb4b-c10-word1': [
    wk('dw1-wk', 'Adding and subtracting in a story', 'Maya bought 1.25 kg of grapes and 0.8 kg of cherries. (a) What was the total mass? (b) How much more grapes than cherries?', [
      [<BarModel key="a" unit="kg" rows={[{ name: 'grapes', parts: [{ v: 1.25, label: '1.25 kg' }] }, { name: 'cherries', parts: [{ v: 0.8, label: '0.8 kg', tone: 1 }] }]} />, 'Draw the two bars first.'],
      ['(a) 1.25 + 0.80 = 2.05', 'Line up the points and fill with a zero.'],
      ['(b) 1.25 − 0.80 = 0.45', 'The gap between the bars.'],
      ['Check: 0.80 + 0.45 = 1.25 ✓', ''],
    ], '(a) 2.05 kg  (b) 0.45 kg'),
    chk('dw1-chk', [
      ['A ribbon was 3 m long. Theo cut off 1.35 m. How much was left?', '1.65 m'],
      ['A pail had 4.6 ℓ of water. 2.75 ℓ more was poured in. How much now?', '7.35 ℓ'],
      ['A parcel weighs 2.4 kg and another 1.85 kg. What is the difference?', '0.55 kg'],
      ['Sara ran 1.2 km, then 0.95 km. How far in all?', '2.15 km'],
    ]),
  ],
  'tb4b-c10-mul': [
    ex('dm-how', 'Multiplying decimals', [
      ['2.34 × 3: first multiply as if they were whole numbers: 234 × 3 = *702*.', <Vert key="a" rows={['234', '3']} op="×" carry="11 " ans="702" size={0.9} />],
      ['2.34 has *2 decimal places*, so the answer has 2 decimal places too: *7.02*.', <Vert key="b" rows={['2.34', '3']} op="×" carry="1 1 " ans="7.02" size={0.9} />],
      ['Why? Because 2.34 is 234 hundredths, so 2.34 × 3 is 702 hundredths.', <Eq key="c">702 hundredths = 7.02</Eq>],
      ['*Estimate* to place the point safely: 2.34 ≈ 2 and 2 × 3 = 6.', <Eq key="d">2 × 3 = 6</Eq>],
      ['So 7.02 makes sense, while 70.2 or 0.702 clearly do not.', <Eq key="e">7.02 ✓ · 70.2 ✗</Eq>],
    ], {
      notes: ['Counting decimal places works, but the estimate is the safety net. Ask for both every time and the point never ends up in the wrong place.'],
      ask: ['Estimate this before we multiply.', 'How many decimal places should the answer have, and why?'],
    }),
    wo('dm-wo', 'Put the point back', ['2.34 × 3 = 702', <Eq key="w">702?</Eq>], ['2.34 × 3 = 7.02', <Eq key="r">7.02</Eq>], 'Multiplying as whole numbers is only the first step. About 2 × 3 = 6, so the answer must be close to 6, not to 700.'),
    chk('dm-chk', [
      ['1.6 × 4 = ?', '6.4'],
      ['0.25 × 8 = ?', '2'],
      ['3.07 × 6 = ?', '18.42'],
      ['0.45 × 5 = ?', '2.25'],
      ['Estimate 4.85 × 7, then work it out.', 'about 35; 33.95'],
    ]),
  ],
  'tb4b-c10-div': [
    ex('dd-how', 'Dividing decimals', [
      ['7.56 ÷ 3. Put the decimal point in the answer *straight above* the point in 7.56.', <LDiv key="a" by={3} n="7.56" q=" .  " />],
      ['Ones: 7 ÷ 3 = 2 with 1 left. Rename that one as 10 tenths, so 15 tenths ÷ 3 = 5.', <LDiv key="b" by={3} n="7.56" q="2.5 " lines={['6   ', '-   ', '1 5 ', '1 5 ', '--- ', '  0 ']} size={0.8} />],
      ['Hundredths: 6 ÷ 3 = 2, so 7.56 ÷ 3 = *2.52*.', <LDiv key="c" by={3} n="7.56" q="2.52" lines={['6   ', '-   ', '1 5 ', '1 5 ', '--- ', '   6', '   6', '   -', '   0']} size={0.75} />],
      ['It is the same renaming as always, carried on past the point.', <Word key="d" colour="#3d7be0">1 one = 10 tenths</Word>],
      ['If something is still left, *add a zero* and keep going: 4.2 ÷ 5 = 4.20 ÷ 5 = *0.84*.', <Eq key="e">4.2 ÷ 5 = 0.84</Eq>],
      ['Some divisions never end: 10 ÷ 3 = 3.333… so we *round as asked*: to 2 decimal places, *3.33*.', <Eq key="f">10 ÷ 3 ≈ 3.33</Eq>],
    ], {
      notes: ['Adding zeros after the point is new and feels like cheating. Show on the hundred grid that 4.2 and 4.20 are the same amount, so nothing has been added.'],
      ask: ['Where does the point go in the answer?', 'Why may we write 4.2 as 4.20?', 'What do we do when the division does not end?'],
    }),
    wo('dd-wo', 'The answer needs its zero too', ['4.2 ÷ 5 = .84', <Eq key="w">.84?</Eq>], ['4.2 ÷ 5 = 0.84', <Eq key="r">0.84</Eq>], '4 ones cannot be shared among 5, so the answer has 0 ones. Write the 0, or the point may be missed altogether.'),
    rem('dd-rem', 'Dividing decimals', [
      ['the point', 'straight above the one in the number'],
      ['rename', '1 one becomes 10 tenths'],
      ['add zeros', '4.2 = 4.20: keep dividing'],
      ['never ends', 'round as the question asks'],
      ['check', 'answer × divisor'],
    ]),
    chk('dd-chk', [
      ['8.4 ÷ 4 = ?', '2.1'],
      ['3.6 ÷ 8 = ?', '0.45'],
      ['5 ÷ 6 to 2 decimal places?', '0.83'],
      ['7.2 ÷ 5 = ?', '1.44'],
      ['2 ÷ 8 = ?', '0.25'],
    ]),
  ],
  'tb4b-c10-word2': [
    wk('dw2-wk', 'Multiply, then divide', 'Kavya bought 4 bottles of juice, each holding 1.25 ℓ. She poured it all equally into 8 jugs. How much was in each jug?', [
      ['4 × 1.25 ℓ = 5 ℓ', 'Step 1: the total.'],
      ['5 ℓ ÷ 8 = 0.625 ℓ', 'Step 2: share equally, dividing 5.000 by 8.'],
      ['Check: 8 × 0.625 = 5 ✓', ''],
    ], 'Each jug had 0.625 ℓ.'),
    tw('dw2-tw', 'Two ways to work in money or metres', '3 books cost $7.85 each. What is the total?',
      ['Work in dollars', [<Eq key="a1">$7.85 × 3</Eq>, <Eq key="a2">= $23.55</Eq>, <Cap key="a3">Multiply, then place the point.</Cap>]],
      ['Work in cents', [<Eq key="b1">785¢ × 3 = 2355¢</Eq>, <Eq key="b2">2355¢ = $23.55</Eq>, <Cap key="b3">Whole numbers all the way.</Cap>]],
      'Working in the decimal is quicker and is what you will be asked for. Changing to the smaller unit uses only whole numbers, so it is a good check, and it shows why counting decimal places works.'),
    rem('do-rem', 'Operations with decimals', [
      ['+ and −', 'line up the points; fill with zeros'],
      ['×', 'multiply, then count decimal places'],
      ['÷', 'point straight up; add zeros to go on'],
      ['estimate', 'round to whole numbers to place the point'],
      ['check', 'add back, or multiply back'],
    ]),
    chk('dw2-chk', [
      ['A book costs $7.85. How much do 3 books cost?', '$23.55'],
      ['$14.70 is shared equally by 6 friends. How much does each get?', '$2.45'],
      ['A plank 4.8 m long is cut into 4 equal pieces. How long is each?', '1.2 m'],
      ['5 tins each hold 0.75 ℓ. How much altogether?', '3.75 ℓ'],
      ['A 2.5 kg bag of rice is shared into 4 equal packets. How heavy is each?', '0.625 kg'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 11: pie charts
  'tb4b-c11-pie': [
    ex('pc-read', 'Reading pie charts', [
      ['A *pie chart* is a circle cut into *sectors*, and the whole circle is the whole group.', <PieChart key="a" {...PIE} />],
      ['Each sector is a *fraction* of the whole. Bus is half the circle, so *1/2* of the pupils.', <PieChart key="b" {...PIE} label="fraction" hi={0} />],
      ['A pie chart shows *shares of a whole*, which is what it is for. A bar graph shows amounts.', <Word key="c" colour="#3d7be0">shares, not amounts</Word>],
      ['There are 40 pupils, so 1/2 of 40 = *20* come by bus. Car is 1/4, and 1/4 of 40 = *10*.', <PieChart key="d" {...PIE} label="value" hi={1} />],
      ['Compare sectors by size: the biggest sector is the most popular, and walk and MRT are equal.', <PieChart key="e" {...PIE} label="name" />],
      ['All the fractions must add to *1*: 1/2 + 1/4 + 1/8 + 1/8 = 1 ✓', <Eq key="f">1/2 + 1/4 + 1/8 + 1/8 = 1</Eq>],
    ], {
      notes: [
        'The fractions adding to 1 is both a check and the reason a pie chart works. Use it every time, and use it to find a missing sector.',
        'A pie chart cannot show how many unless the total is given. Point that out: it is the chart’s main limitation.',
      ],
      ask: ['What fraction of the circle is this sector?', 'How many pupils is that?', 'Do the fractions add up to 1?'],
    }),
    exWhy('pc-why', 'Why the total must be given', [
      ['Two pie charts can look identical and stand for very different numbers.', <PieChart key="a" {...PIE} label="fraction" />],
      ['A half is a half whether the class has 40 pupils or 400.', <Eq key="b">1/2 of 40 = 20 · 1/2 of 400 = 200</Eq>],
      ['So a pie chart alone tells you the *shares*, never the amounts.', <Word key="c" colour="#e8423f">shares only</Word>],
      ['To find how many, you need the total, and then it is “fraction of the total”.', <Eq key="d">fraction × total</Eq>],
      ['That is why every pie-chart question tells you the total somewhere. Look for it first.', <Word key="e">find the total first</Word>],
    ], { ask: ['Could this chart describe a school of 400? What would change?'] }),
    wk('pc-wk', 'How many?', '1/8 of the 40 pupils walk to school. How many more come by bus than walk?', [
      ['Walk: 1/8 of 40 = 5', '40 ÷ 8 = 5.'],
      ['Bus: 1/2 of 40 = 20', ''],
      ['20 − 5 = 15', ''],
      ['Check: the four sectors give 20 + 10 + 5 + 5 = 40 ✓', ''],
    ], '15 more pupils come by bus.', <PieChart {...PIE} label="fraction" />),
    rem('pc-rem', 'Pie charts', [
      ['whole', 'the whole circle is the whole group'],
      ['sector', 'a fraction of the whole'],
      ['how many', 'fraction × the total'],
      ['total needed', 'the chart alone shows only shares'],
      ['check', 'the fractions add up to 1'],
    ]),
    chk('pc-chk', [
      ['A sector is 1/4 of a pie chart of 200 people. How many people?', '50'],
      ['What fraction is a sector that is a quarter of the circle?', '1/4'],
      ['Sectors of 1/2 and 1/4 are given. What fraction is the rest?', '1/4'],
      ['Why can a pie chart not tell you how many on its own?', 'It shows shares; you need the total.'],
      ['A pie chart of 60 pupils has a 1/3 sector for cycling. How many cycle?', '20'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 12: area and perimeter
  'tb4b-c12-squares': [
    ex('sq-how', 'Finding the side of a square', [
      ['A square has *4 equal sides*, so from the perimeter we divide by 4: 36 ÷ 4 = *9 cm*.', <RectiFig key="a" fig={rectFig(4, 4, ['? cm', null, null, null], { grid: true })} size={10} />],
      ['From the *area* it is different: we need the number that multiplies by *itself*.', <Word key="b" colour="#3d7be0">which number × itself?</Word>],
      ['Area 49 cm²: since 7 × 7 = 49, each side is *7 cm*.', <Eq key="c">7 × 7 = 49</Eq>],
      ['Know your *square numbers*, and these questions become instant.', <Table key="d" head={['side', 'area']} rows={[[5, 25], [6, 36], [8, 64], [9, 81], [10, 100]]} />],
      ['Be careful which you are given: perimeter 36 gives a side of 9, but area 36 gives a side of 6.', <Eq key="e">36 cm → 9 cm · 36 cm² → 6 cm</Eq>],
    ], {
      notes: ['The same number, 36, as perimeter and as area gives different sides. Set that pair deliberately; it forces children to read the units.'],
      ask: ['Which are you given, the perimeter or the area?', 'Which number times itself is 64?', 'Why does the unit matter here?'],
    }),
    chk('sq-chk', [
      ['A square has a perimeter of 28 m. How long is each side?', '7 m'],
      ['A square has an area of 64 cm². How long is each side?', '8 cm'],
      ['A square has an area of 100 m². What is its perimeter?', '40 m'],
      ['A square has a perimeter of 36 cm. What is its area?', '81 cm²', 'Side 9 cm.'],
      ['A square has an area of 36 cm². What is its perimeter?', '24 cm', 'Side 6 cm.'],
    ]),
  ],
  'tb4b-c12-rects': [
    ex('rs-how', 'Finding a side of a rectangle', [
      ['*From the area*: area 48 cm² and length 8 cm. Since 8 × ? = 48, the breadth is 48 ÷ 8 = *6 cm*.', <RectiFig key="a" fig={rectFig(8, 6, ['8 cm', '? cm', null, null], { grid: true })} size={14} />],
      ['Division undoes multiplication, so area ÷ one side gives the other side.', <Eq key="b">breadth = area ÷ length</Eq>],
      ['*From the perimeter*: perimeter 30 cm and length 9 cm. The perimeter is two lengths *and* two breadths.', <RectiFig key="c" fig={rectFig(9, 6, ['9 cm', '? cm', null, null])} size={14} />],
      ['So *half* the perimeter is one length and one breadth: 30 ÷ 2 = 15 cm.', <Eq key="d">30 ÷ 2 = 15</Eq>],
      ['Then the breadth is 15 − 9 = *6 cm*.', <Eq key="e">15 − 9 = 6</Eq>],
      ['Halve the perimeter first. That one step is what the whole method rests on.', <Word key="f" colour="#e8423f">halve the perimeter first</Word>],
    ], {
      notes: ['Children subtract the length straight from the perimeter. Draw the four sides and count them: there are two of each, which is why we halve first.'],
      ask: ['How many lengths and breadths make the perimeter?', 'So what is half the perimeter?', 'Area 72 and breadth 6: what is the length?'],
    }),
    wo('rs-wo', 'Half the perimeter is length + breadth', ['30 − 9 = 21 cm', <Eq key="w">21 cm?</Eq>], ['30 ÷ 2 = 15; 15 − 9 = 6 cm', <Eq key="r">6 cm</Eq>], 'The perimeter goes round *two* lengths and *two* breadths, so halve it first. A breadth of 21 cm with a length of 9 cm would give a perimeter of 60 cm.'),
    chk('rs-chk', [
      ['Area 72 m², breadth 6 m. Length?', '12 m'],
      ['Perimeter 40 cm, length 12 cm. Breadth?', '8 cm'],
      ['Area 56 cm², length 7 cm. Breadth?', '8 cm'],
      ['Perimeter 26 m, breadth 5 m. Length?', '8 m'],
      ['A rectangle has perimeter 24 cm and length 8 cm. What is its area?', '32 cm²', 'Breadth 4 cm.'],
    ]),
  ],
  'tb4b-c12-perimeter': [
    ex('cp-how', 'Perimeter of a composite figure', [
      ['A *composite figure* is made of rectangles, and its perimeter is still *all the way round*.', <RectiFig key="a" fig={L_FIG} size={16} />],
      ['Find any *missing sides* first, using the fact that opposite sides must match.', <Word key="b" colour="#3d7be0">the two ways across must agree</Word>],
      ['Here 3 + 3 = 6 across, and 5 + 3 = 8 along, so both missing sides are 3 cm.', <RectiFig key="c" fig={L_FIG} size={16} />],
      ['Then add every side: 8 + 3 + 3 + 3 + 5 + 6 = *28 cm*.', <Eq key="d" size={0.85}>8 + 3 + 3 + 3 + 5 + 6 = 28</Eq>],
      ['Notice something: the whole rectangle around it has perimeter 2 × (8 + 6) = *28 cm* as well.', <RectiFig key="e" fig={{ ...L_FIG, ghost: [0, 0, 8, 6] }} size={16} />],
      ['Cutting a step out of a corner *moves* sides but does not add any length, so the perimeter is unchanged.', <Word key="f">steps move sides, not length</Word>],
    ], {
      notes: [
        'The surrounding-rectangle insight is worth real time. It makes many composite perimeter questions a one-line answer and explains why.',
        'It only works for steps, not for notches cut into the middle of a side. Try one of each and let the class find the difference.',
      ],
      ask: ['Which sides are missing, and how can we find them?', 'What is the perimeter of the rectangle around it?', 'Why are the two answers the same?'],
    }),
    chk('cp-chk', [
      ['A square of side 5 cm has a 2 cm by 2 cm corner cut off. What is the perimeter?', '20 cm', 'The steps move sides; the perimeter does not change.'],
      ['An L-shape fits inside a 10 cm by 6 cm rectangle, cut at a corner. What is its perimeter?', '32 cm', '2 × (10 + 6).'],
      ['Two sides of an L-shape are 7 cm and 4 cm along one direction. What is the full side opposite?', '11 cm'],
    ]),
  ],
  'tb4b-c12-area': [
    ex('ca-how', 'Area of a composite figure', [
      ['Unlike perimeter, area *does* change when a piece is cut out. So there are two methods.', <Word key="a" colour="#3d7be0">split and add, or take away</Word>],
      ['*Split and add*: cut the figure into rectangles. 8 × 3 = 24 and 5 × 3 = 15.', <RectiFig key="b" fig={{ ...L_FIG, cuts: [[0, 3, 5, 3]], tags: [{ at: [4, 1.5], text: 'A' }, { at: [2.5, 4.5], text: 'B' }] }} size={16} />],
      ['Area = 24 + 15 = *39 cm²*.', <Eq key="c">24 + 15 = 39 cm²</Eq>],
      ['*Take away*: the whole rectangle is 8 × 6 = 48, and the missing corner is 3 × 3 = 9.', <RectiFig key="d" fig={{ ...L_FIG, ghost: [0, 0, 8, 6] }} size={16} />],
      ['48 − 9 = *39 cm²*: the same answer, reached the other way round.', <Eq key="e">48 − 9 = 39 cm²</Eq>],
      ['Choose whichever gives the easier rectangles, and use the other to check.', <Word key="f">use the other to check</Word>],
    ], {
      notes: ['Having two methods is a gift: one works the answer out and the other checks it. Ask for both on at least one question.'],
      ask: ['Where would you cut it?', 'What rectangle surrounds it, and what is missing?', 'Do the two methods agree?'],
    }),
    chk('ca-chk', [
      ['A figure is a 10 cm by 4 cm rectangle with a 3 cm by 2 cm rectangle cut out. What is its area?', '34 cm²'],
      ['An L-shape splits into 6 × 2 and 4 × 3. What is its area?', '24 cm²'],
      ['A 9 m by 5 m room has a 2 m by 2 m cupboard taken out of a corner. What floor area is left?', '41 m²'],
    ]),
  ],
  'tb4b-c12-word': [
    wk('aw-wk', 'A path round a pond', 'A rectangular garden is 10 m by 8 m. A rectangular pond inside it is 6 m by 4 m. What area of the garden is not covered by the pond?', [
      ['Garden: 10 × 8 = 80 m²', ''],
      ['Pond: 6 × 4 = 24 m²', ''],
      ['80 − 24 = 56 m²', 'Take away the pond.'],
      ['Check the units: an area, so m² ✓', ''],
    ], '56 m² is not covered.', <RectiFig fig={{ ...rectFig(10, 8, ['10 m', '8 m', null, null]), holes: [{ r: [2, 2, 6, 4], fill: '#9fd0ff', text: 'pond' }] }} size={14} />),
    rem('ap-rem', 'Area and perimeter', [
      ['square side', 'perimeter ÷ 4, or which number × itself'],
      ['rectangle side', 'area ÷ the other side'],
      ['from a perimeter', 'halve it first'],
      ['composite perimeter', 'find missing sides, then add all'],
      ['composite area', 'split and add, or take away'],
    ]),
    chk('aw-chk', [
      ['A room is 6 m by 5 m. A rug 3 m by 2 m lies on the floor. What area is not covered?', '24 m²'],
      ['Cloth is 2 m by 3 m. How much lace goes round its edge?', '10 m'],
      ['A 12 m by 9 m lawn has a 4 m by 3 m flower bed. What area is grass?', '96 m²'],
      ['A square tile has area 25 cm². How many fit along a 1 m edge?', '20', 'Each side is 5 cm.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 13: solids
  'tb4b-c13-solids': [
    ex('so-what', 'Prisms and pyramids', [
      ['A *prism* has two identical *bases* joined by *rectangles*, and it is named after its base.', <Row key="a"><Solid kind="triPrism" size={7} /><Solid kind="cuboid" size={7} colour="#ffe08a" /></Row>],
      ['A prism has the same cross-section all the way along, like a loaf before it is sliced.', <Word key="b" colour="#3d7be0">same all the way along</Word>],
      ['So a cuboid is a rectangular prism, and a cube is a prism whose faces are all squares.', <Solid key="c" kind="cube" size={7} colour="#a9d8ff" />],
      ['A *pyramid* has *one base* and *triangles* that meet at a point, the apex, so it tapers.', <Row key="d"><Solid kind="sqPyramid" size={7} /><Solid kind="triPyramid" size={7} colour="#ffc0d0" /></Row>],
      ['Count *faces*, *edges* and *vertices* carefully, including the ones you cannot see.', <Table key="e" head={['solid', 'faces', 'edges', 'vertices']} rows={[['cuboid', 6, 12, 8], ['triangular prism', 5, 9, 6], ['square pyramid', 5, 8, 5]]} />],
      ['A pattern worth noticing: faces + vertices is always 2 more than edges.', <Eq key="f">6 + 8 = 12 + 2</Eq>],
    ], {
      notes: [
        'Have the solids in hand. Counting hidden edges from a flat drawing is unreasonably hard, and counting them on a model is easy.',
        'The faces + vertices = edges + 2 pattern is Euler’s formula. Do not name it; just let the class check it on each solid in the table.',
      ],
      ask: ['Is this a prism or a pyramid? How can you tell?', 'How many faces has a triangular prism?', 'Does the pattern in the last row work for all three solids?'],
    }),
    chk('so-chk', [
      ['How many faces does a triangular prism have?', '5'],
      ['What shape are the side faces of a pyramid?', 'triangles'],
      ['A prism has a hexagon as its base. What is it called?', 'a hexagonal prism'],
      ['How many edges has a square pyramid?', '8'],
      ['A solid has 7 faces and 10 vertices. How many edges, by the pattern?', '15'],
    ]),
  ],
  'tb4b-c13-drawing': [
    ex('iso-how', 'Drawing on isometric dot paper', [
      ['*Isometric dot paper* has its dots in a triangle pattern, so solids can be drawn to look 3-D.', <IsoDraw key="a" {...isoBox(1, 1, 1)} size={8} />],
      ['*Vertical edges stay vertical*. The other edges slope along the lines of dots.', <IsoDraw key="b" {...isoBox(2, 2, 2)} size={10} />],
      ['Turn the paper so the dots run in columns. The drawing will not work the other way round.', <Word key="c" colour="#e8423f">dots in columns</Word>],
      ['A cuboid 3 by 2 by 1: count dots along each edge, and keep the parallel edges parallel.', <IsoDraw key="d" {...isoBox(3, 2, 1)} size={12} />],
      ['The picture is flat, but it shows three directions at once, which is why it looks solid.', <Word key="e">three directions, one picture</Word>],
    ], { notes: ['Give each child a solid to copy, not just a drawing. Drawing from a model is the activity; drawing from another drawing is tracing.'], ask: ['Which edges stay vertical?', 'How many unit cubes make a 2 by 2 by 2 cube?'] }),
    chk('iso-chk', [
      ['On isometric paper, which edges stay straight up and down?', 'the vertical edges'],
      ['How many unit cubes make a 2 by 2 by 2 cube?', '8'],
      ['How many unit cubes make a 3 by 2 by 1 cuboid?', '6'],
    ]),
  ],
  'tb4b-c13-nets': [
    ex('nt-what', 'Nets', [
      ['A *net* is a flat shape that *folds up* to make a solid.', <Row key="a"><NetFlat net="cuboid" size={1.1} /><Solid kind="cuboid" size={6} colour="#ffe08a" /></Row>],
      ['A cube has 6 square faces, so its net must have *6 squares*.', <NetFlat key="b" net="cross" size={1.5} />],
      ['But *not every* set of 6 squares is a net: 6 in a row folds round and overlaps.', <Row key="c"><NetFlat net="row" size={1} /><Cap>✗ not a net</Cap></Row>],
      ['So the right *number* of faces is necessary but not enough. The arrangement matters too.', <Word key="d" colour="#3d7be0">number and arrangement</Word>],
      ['A square pyramid’s net has 1 square and 4 triangles; a triangular prism has 2 triangles and 3 rectangles.', <Row key="e"><NetFlat net="pyramid" size={1.2} /><NetFlat net="prism" size={1.2} /></Row>],
      ['To test a net, fold it in your head: no two faces may land in the same place, and none may be missing.', <Word key="f">fold it in your head</Word>],
    ], {
      notes: ['Cut out the doubtful nets and fold them. Mental folding is a skill, and it is built by doing the real folding first.'],
      ask: ['How many faces will the net of a cube have?', 'Will this one fold up? Where would it overlap?', 'What solid does a net of 2 triangles and 3 rectangles make?'],
    }),
    rem('so-rem', 'Solids', [
      ['prism', 'two identical bases, rectangles between'],
      ['pyramid', 'one base, triangles meeting at a point'],
      ['faces, edges, vertices', 'count the hidden ones too'],
      ['net', 'folds up into the solid'],
      ['isometric', 'vertical edges stay vertical'],
    ]),
    chk('nt-chk', [
      ['How many faces will the net of a cube have?', '6'],
      ['A net has 2 triangles and 3 rectangles. What solid does it make?', 'a triangular prism'],
      ['Six squares in a row: is it a net of a cube?', 'no: the faces overlap'],
      ['How many triangles in the net of a square pyramid?', '4'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 14: symmetry
  'tb4b-c14-lines': [
    ex('sy-what', 'Line symmetry', [
      ['A figure has *line symmetry* if it can be folded along a line so that the two halves *match exactly*.', <CellFig key="a" cells={TREE} cols={8} rows={6} colour={GREEN} />],
      ['The fold line is the *line of symmetry*. Folding, not just looking, is the test.', <CellFig key="b" cells={TREE} cols={8} rows={6} colour={GREEN} lines={[{ axis: 'v', at: 4 }]} />],
      ['Matching exactly means every point lands on its partner, not merely that the halves are the same size.', <Word key="c" colour="#e8423f">match, not just equal</Word>],
      ['A line of symmetry can be *vertical*, *horizontal* or *slanting*.', <Row key="d"><CellFig cells={[[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]]} cols={3} rows={2} lines={[{ axis: 'h', at: 1 }]} size={0.7} /><CellFig cells={[[0, 0], [1, 1], [2, 2], [1, 0], [0, 1]]} cols={3} rows={3} lines={[{ axis: 'd' }]} size={0.7} colour={BLUE} /></Row>],
      ['Some figures have *more than one*: a square has *4*.', <CellFig key="e" cells={[[0, 0], [1, 0], [0, 1], [1, 1]]} cols={2} rows={2} lines={[{ axis: 'v', at: 1 }, { axis: 'h', at: 1 }, { axis: 'd' }, { axis: 'a' }]} size={1.4} />],
      ['And some have none at all, which is just as much an answer.', <Word key="f">a figure may have none</Word>],
    ], {
      notes: [
        'Fold tracing paper or cut-out shapes. The rectangle-diagonal case cannot be settled by argument, only by folding.',
        'Letters of the alphabet make the best quick practice, and they produce all three kinds of line.',
      ],
      ask: ['Fold it: do the halves match?', 'How many lines of symmetry has a square? And a rectangle?', 'Does the letter F have one?'],
    }),
    wo('sy-wo', 'Equal halves are not always mirror halves', ['A rectangle’s diagonal is a line of symmetry', <CellFig key="w" cells={[[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]]} cols={3} rows={2} lines={[{ axis: 'd' }]} size={0.8} />], ['A rectangle has 2 lines of symmetry: across and up and down', <CellFig key="r" cells={[[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]]} cols={3} rows={2} lines={[{ axis: 'v', at: 1.5 }, { axis: 'h', at: 1 }]} size={0.8} />], 'The diagonal cuts a rectangle into two equal halves, but folded along it the corners do not land on each other. Equal area is not the test; folding is.'),
    chk('sy-chk', [
      ['How many lines of symmetry does a square have?', '4'],
      ['Does the letter A have a line of symmetry?', 'yes, a vertical one'],
      ['Does the letter F have a line of symmetry?', 'no'],
      ['How many lines of symmetry does a rectangle have?', '2'],
      ['Why is a rectangle’s diagonal not a line of symmetry?', 'Folded along it, the corners do not match.'],
    ]),
  ],
  'tb4b-c14-complete': [
    ex('sc-how', 'Completing a symmetric figure', [
      ['Half a figure is drawn beside the line of symmetry, and we draw the *mirror half*.', <CellFig key="a" cells={HALF_TREE} cols={8} rows={6} colour={GREEN} lines={[{ axis: 'v', at: 4 }]} />],
      ['Each square is matched *the same distance* from the line, on the *other side*.', <CellFig key="b" cells={HALF_TREE} cols={8} rows={6} colour={GREEN} lines={[{ axis: 'v', at: 4 }]} faded={mirror(HALF_TREE, 'v', 4)} />],
      ['So count squares from the line, not from the edge of the paper.', <Word key="c" colour="#e8423f">count from the line</Word>],
      ['Work *one square at a time*. Guessing the shape as a whole is where mistakes come from.', <CellFig key="d" cells={TREE} cols={8} rows={6} colour={GREEN} lines={[{ axis: 'v', at: 4 }]} />],
      ['Half squares flip too: a triangle pointing *towards* the line still points towards it on the other side.', <Word key="e">same distance · other side · flipped</Word>],
      ['Check at the end by folding, or by picking a square at random and measuring both sides.', <Word key="f">check by folding</Word>],
    ], {
      notes: ['Squared paper and one square at a time. Children who sketch the mirror half freehand produce something symmetrical-looking but wrong.'],
      ask: ['How far is this square from the line?', 'So where does its partner go?', 'How can we check the finished figure?'],
    }),
    rem('sym-rem', 'Symmetry', [
      ['line of symmetry', 'fold: the halves match exactly'],
      ['direction', 'vertical, horizontal or slanting'],
      ['how many', 'a square 4, a rectangle 2, some none'],
      ['complete', 'same distance, other side, flipped'],
      ['check', 'fold it, or measure both sides'],
    ]),
    chk('sc-chk', [
      ['A square is 2 squares to the left of a vertical line of symmetry. Where is its partner?', '2 squares to the right'],
      ['How many lines of symmetry does an equilateral triangle have?', '3'],
      ['A triangle points towards the line of symmetry. Which way does its partner point?', 'towards the line as well'],
      ['How can you check a completed symmetric figure?', 'Fold along the line, or measure both sides.'],
    ]),
  ],
}
