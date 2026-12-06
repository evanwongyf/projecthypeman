import type { SlideDef } from './decks'
import { Cap, Col, Eq, Row, chk, ex, rem, wk, wo } from './teach'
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
      ['3 tenths = 3/10 = *0.3*. We read it "zero point three". The *0* shows there are no ones.', <HundredGrid key="b" shaded={3} tenths />],
      ['The *decimal point* separates the ones from the tenths. 1.4 = 1 one and 4 tenths.', <PVChart key="c" n="1.4" />],
      ['On a number line, 0 to 1 is cut into 10 equal steps of 0.1.', <NLine key="d" from={0} to={1} step={0.1} dp={1} points={[{ v: 0.3, label: '0.3' }, { v: 0.7, label: '0.7', colour: BLUE }]} />],
      ['*10 tenths make 1 whole*: 0.9 + 0.1 = 1.0 = 1.', <Eq key="e">10 × 0.1 = 1</Eq>],
    ]),
    wo('t-wo', 'Write the zero before the point', ['3 tenths = .3', <Eq key="w">.3?</Eq>], ['3 tenths = 0.3', <Eq key="r">0.3</Eq>], 'The 0 shows the ones place is empty. Always write it: 0.3, 0.75, 0.125.'),
    chk('t-chk', [['Write 7 tenths as a decimal.', '0.7'], ['Write 2 and 9 tenths as a decimal.', '2.9'], ['How many tenths are in 1.6?', '16']]),
  ],
  'tb4b-c9-hundredths': [
    ex('h-what', 'Hundredths', [
      ['Cut 1 whole into *100 equal parts*. Each part is *one hundredth*: 1/100 = *0.01*.', <HundredGrid key="a" shaded={1} />],
      ['37 hundredths = *0.37*: 3 tenths and 7 hundredths.', <HundredGrid key="b" shaded={37} />],
      ['*10 hundredths make 1 tenth*: one column of the grid is 0.1 = 0.10.', <HundredGrid key="c" shaded={10} />],
      ['In a place-value chart: 2.45 = 2 ones, 4 tenths, 5 hundredths = 2 + 0.4 + 0.05.', <PVChart key="d" n="2.45" />],
      ['Money uses hundredths: $3.45 = 3 dollars and 45 hundredths of a dollar (45¢).', <Eq key="e">$3.45 = $3 + $0.45</Eq>],
    ]),
    chk('h-chk', [['Write 6 hundredths as a decimal.', '0.06'], ['What is the value of the digit 8 in 4.58?', '0.08'], ['Write 3 + 0.2 + 0.07 as a decimal.', '3.27']]),
  ],
  'tb4b-c9-thousandths': [
    ex('th-what', 'Thousandths', [
      ['Cut 1 whole into *1000 equal parts*: each is *one thousandth*, 1/1000 = *0.001*.', <Eq key="a">1/1000 = 0.001</Eq>],
      ['10 thousandths make 1 hundredth: 0.010 = 0.01. Place value goes on: tenths, hundredths, *thousandths*.', <PVChart key="b" n="2.345" />],
      ['Measures use thousandths: *1 g = 0.001 kg*. 2 kg 345 g = *2.345 kg*.', <Eq key="c">2 kg 345 g = 2.345 kg</Eq>],
      ['*1 ml = 0.001 ℓ* and *1 m = 0.001 km*: 1 ℓ 50 ml = *1.050 ℓ* = 1.05 ℓ.', <Col key="d"><Eq size={0.85}>1 ℓ 50 ml = 1.05 ℓ</Eq><Eq size={0.85}>3 km 8 m = 3.008 km</Eq></Col>],
    ]),
    wo('th-wo', 'Thousandths take three places', ['3 kg 8 g = 3.8 kg', <Eq key="w">3.8 kg?</Eq>], ['3 kg 8 g = 3.008 kg', <Eq key="r">3.008 kg</Eq>], '8 g is 8 thousandths of a kilogram: 0.008. 3.8 kg would be 3 kg 800 g.'),
    chk('th-chk', [['Write 45 thousandths as a decimal.', '0.045'], ['What is the value of 7 in 1.247?', '0.007'], ['Write 5 kg 60 g in kilograms.', '5.06 kg']]),
  ],
  'tb4b-c9-compare': [
    ex('dc-how', 'Comparing decimals', [
      ['*Line up the decimal points*, then compare place by place from the left.', <Table key="a" head={['', 'O', '.', 't', 'h']} rows={[['0.7', 0, '.', 7, 0], ['0.65', 0, '.', 6, 5]]} />],
      ['Ones: 0 = 0. Tenths: *7 > 6*. So *0.7 > 0.65*.', <Eq key="b">0.7 &gt; 0.65</Eq>],
      ['Adding zeros at the end does not change the value: 0.7 = 0.70 = 0.700. It can make comparing easier.', <Eq key="c">0.7 = 0.70</Eq>],
      ['To order: 2.4, 2.38, 2.405 → 2.400, 2.380, 2.405 → smallest first: *2.38, 2.4, 2.405*.', <Eq key="d" size={0.85}>2.38 &lt; 2.4 &lt; 2.405</Eq>],
    ]),
    wo('dc-wo', 'More digits is not bigger', ['0.65 > 0.7 because 65 > 7', <Eq key="w">0.65 &gt; 0.7?</Eq>], ['0.7 = 0.70 > 0.65', <Eq key="r">0.70 &gt; 0.65</Eq>], 'Compare the tenths first: 7 tenths beat 6 tenths.'),
    chk('dc-chk', [['Which is greater: 0.5 or 0.48?', '0.5'], ['Fill in > or <: 3.09 ? 3.1', '<'], ['Order from greatest: 1.05, 1.5, 1.055', '1.5, 1.055, 1.05']]),
  ],
  'tb4b-c9-patterns': [
    ex('dp-how', 'Decimal patterns', [
      ['0.1 more changes the *tenths*: 2.38 → *2.48*. 0.01 more changes the hundredths: 2.38 → *2.39*.', <Table key="a" head={['', '+ 0.1', '+ 0.01', '+ 0.001']} rows={[['2.38', '2.48', '2.39', '2.381']]} />],
      ['Rename past 9: 2.39 + 0.01 = 2.40 = *2.4*. 10 hundredths make 1 tenth.', <Eq key="b">2.39 + 0.01 = 2.4</Eq>],
      ['Find the rule from two terms: 1.25, 1.5, 1.75 → each is *0.25 more*. Next: *2*.', <NLine key="c" from={1} to={2} step={0.25} dp={2} points={[{ v: 1.25 }, { v: 1.5 }, { v: 1.75 }, { v: 2, colour: BLUE }]} />],
    ]),
    chk('dp-chk', [['0.1 less than 4.05?', '3.95'], ['0.01 more than 6.99?', '7'], ['Continue: 0.9, 0.8, 0.7, ?', '0.6']]),
  ],
  'tb4b-c9-rounding': [
    ex('dr-how', 'Rounding decimals', [
      ['To the *nearest whole number*: 3.46 lies between 3 and 4. The tenths digit is 4 → round down: *3*.', <RoundLine key="a" x={3.46} to={1} />],
      ['To *1 decimal place* (nearest tenth): 3.46 lies between 3.4 and 3.5. Hundredths digit 6 → round up: *3.5*.', <RoundLine key="b" x={3.46} to={0.1} />],
      ['To *2 decimal places*: look at the thousandths. 1.274 → *1.27*.', <RoundLine key="c" x={1.274} to={0.01} />],
      ['Keep the zero that shows the place: 2.996 to 2 decimal places is *3.00*, not 3.', <Eq key="d">2.996 ≈ 3.00</Eq>],
    ]),
    chk('dr-chk', [['Round 7.52 to the nearest whole number.', '8'], ['Round 0.648 to 1 decimal place.', '0.6'], ['Round 4.705 to 2 decimal places.', '4.71']]),
  ],
  'tb4b-c9-f2d': [
    ex('fd-how', 'Fractions to decimals', [
      ['Make the denominator *10, 100 or 1000*: 3/5 = 6/10 = *0.6*.', <Eq key="a">3/5 = 6/10 = 0.6</Eq>],
      ['7/25 = 28/100 = *0.28* (multiply both by 4).', <Eq key="b">7/25 = 28/100 = 0.28</Eq>],
      ['3/8 = 375/1000 = *0.375* (multiply both by 125).', <Eq key="c">3/8 = 375/1000 = 0.375</Eq>],
      ['Mixed numbers: the whole part goes before the point: 2 1/4 = 2 + 25/100 = *2.25*.', <Eq key="d">2 1/4 = 2.25</Eq>],
    ]),
    chk('fd-chk', [['1/2 = ?', '0.5'], ['3/4 = ?', '0.75'], ['9/20 = ?', '0.45'], ['1 1/8 = ?', '1.125']]),
  ],
  'tb4b-c9-d2f': [
    ex('df-how', 'Decimals to fractions', [
      ['Read the decimal as tenths, hundredths or thousandths: 0.6 = 6/10.', <Eq key="a">0.6 = 6/10</Eq>],
      ['Then *simplify*: 6/10 = *3/5*.', <Eq key="b">6/10 = 3/5</Eq>],
      ['0.45 = 45/100 = *9/20* (divide both by 5). 0.125 = 125/1000 = *1/8*.', <Col key="c"><Eq size={0.85}>0.45 = 9/20</Eq><Eq size={0.85}>0.125 = 1/8</Eq></Col>],
      ['With ones: 1.2 = 1 2/10 = *1 1/5*.', <Eq key="d">1.2 = 1 1/5</Eq>],
    ]),
    rem('dec-rem', 'Decimals', [['0.1 = 1/10', '10 tenths = 1'], ['0.01 = 1/100', '10 hundredths = 0.1'], ['0.001 = 1/1000', '1 g = 0.001 kg'], ['compare', 'line up the points'], ['round', 'look at the next place'], ['leading zero', '0.5, never .5']]),
    chk('df-chk', [['0.8 = ? (simplest form)', '4/5'], ['0.35 = ?', '7/20'], ['2.75 = ?', '2 3/4']]),
  ],

  // ---------------------------------------------------------------- Ch 10: the four operations of decimals
  'tb4b-c10-add': [
    ex('da-how', 'Adding decimals', [
      ['*Line up the decimal points*, so tenths are under tenths. Write 2.8 as 2.80 to fill the column.', <Vert key="a" rows={['3.65', '2.80']} op="+" size={0.9} />],
      ['Hundredths: 5 + 0 = 5. Tenths: 6 + 8 = 14 tenths: write 4, *rename 10 tenths as 1 one*.', <Vert key="b" rows={['3.65', '2.80']} op="+" carry="1   " ans=" .45" size={0.9} />],
      ['Ones: 3 + 2 + 1 = 6. Bring the point straight down: *6.45*.', <Vert key="c" rows={['3.65', '2.80']} op="+" carry="1   " ans="6.45" size={0.9} />],
      ['*Estimate*: 4 + 3 = 7. 6.45 is close. ✓', <Eq key="d">3.65 + 2.8 ≈ 4 + 3 = 7</Eq>],
    ]),
    wo('da-wo', 'Line up the points, not the last digits', [<Vert key="w" rows={['3.65', '2.8']} op="+" ans="3.93" size={0.8} />, '3.65 + 2.8 = 3.93'], [<Vert key="r" rows={['3.65', '2.80']} op="+" carry="1   " ans="6.45" size={0.8} />, '3.65 + 2.80 = 6.45'], '2.8 is 2 ones and 8 tenths. Its 8 must go under the tenths.'),
    chk('da-chk', [['4.72 + 1.15 = ?', '5.87'], ['0.68 + 0.57 = ?', '1.25'], ['12.4 + 3.86 = ?', '16.26']]),
  ],
  'tb4b-c10-sub': [
    ex('ds-how', 'Subtracting decimals', [
      ['5 − 2.36: write 5 as *5.00*, so every column has a digit.', <Vert key="a" rows={['5.00', '2.36']} op="−" size={0.9} />],
      ['0 − 6? Rename across: 5 ones → 4 ones, 9 tenths, 10 hundredths.', <Vert key="b" rows={['5.00', '2.36']} op="−" over={['4', ' ', '9', '10']} strike="x xx" size={0.9} />],
      ['10 − 6 = 4, 9 − 3 = 6, 4 − 2 = 2. *2.64*.', <Vert key="c" rows={['5.00', '2.36']} op="−" over={['4', ' ', '9', '10']} strike="x xx" ans="2.64" size={0.9} />],
      ['*Check*: 2.64 + 2.36 = 5. ✓', <Eq key="d">2.64 + 2.36 = 5 ✓</Eq>],
    ]),
    chk('ds-chk', [['6.8 − 2.5 = ?', '4.3'], ['7.2 − 3.45 = ?', '3.75'], ['10 − 0.65 = ?', '9.35']]),
  ],
  'tb4b-c10-word1': [
    wk('dw1-wk', 'Adding and subtracting in a story', 'Maya bought 1.25 kg of grapes and 0.8 kg of cherries. (a) What was the total mass? (b) How much more grapes than cherries did she buy?', [
      [<BarModel key="a" unit="kg" rows={[{ name: 'grapes', parts: [{ v: 1.25, label: '1.25 kg' }] }, { name: 'cherries', parts: [{ v: 0.8, label: '0.8 kg', tone: 1 }] }]} />, ''],
      ['(a) 1.25 + 0.80 = 2.05', 'Line up the points.'],
      ['(b) 1.25 − 0.80 = 0.45', ''],
    ], '(a) 2.05 kg  (b) 0.45 kg'),
    chk('dw1-chk', [['A ribbon was 3 m long. Theo cut off 1.35 m. How much was left?', '1.65 m'], ['A pail had 4.6 ℓ of water. 2.75 ℓ more was poured in. How much now?', '7.35 ℓ']]),
  ],
  'tb4b-c10-mul': [
    ex('dm-how', 'Multiplying decimals', [
      ['2.34 × 3: multiply as if they were whole numbers: 234 × 3 = *702*.', <Vert key="a" rows={['234', '3']} op="×" carry="11 " ans="702" size={0.9} />],
      ['2.34 has *2 decimal places*, so the answer has 2 decimal places too: *7.02*.', <Vert key="b" rows={['2.34', '3']} op="×" carry="1 1 " ans="7.02" size={0.9} />],
      ['*Estimate* to check where the point goes: 2.34 ≈ 2, and 2 × 3 = 6. So 7.02 makes sense; 70.2 does not.', <Eq key="c">2 × 3 = 6 → 7.02 ✓</Eq>],
    ]),
    wo('dm-wo', 'Put the point back', ['2.34 × 3 = 702', <Eq key="w">702?</Eq>], ['2.34 × 3 = 7.02', <Eq key="r">7.02</Eq>], 'About 2 × 3 = 6, so the answer must be close to 6.'),
    chk('dm-chk', [['1.6 × 4 = ?', '6.4'], ['0.25 × 8 = ?', '2'], ['3.07 × 6 = ?', '18.42']]),
  ],
  'tb4b-c10-div': [
    ex('dd-how', 'Dividing decimals', [
      ['7.56 ÷ 3. Put the decimal point in the answer *straight above* the point in 7.56.', <LDiv key="a" by={3} n="7.56" q=" .  " />],
      ['Ones: 7 ÷ 3 = 2, 1 left. Rename 1 one as 10 tenths: 15 tenths ÷ 3 = 5.', <LDiv key="b" by={3} n="7.56" q="2.5 " lines={['6   ', '-   ', '1 5 ', '1 5 ', '--- ', '  0 ']} size={0.8} />],
      ['Hundredths: 6 ÷ 3 = 2. *7.56 ÷ 3 = 2.52*.', <LDiv key="c" by={3} n="7.56" q="2.52" lines={['6   ', '-   ', '1 5 ', '1 5 ', '--- ', '   6', '   6', '   -', '   0']} size={0.75} />],
      ['If something is left, *add a zero* and keep dividing: 4.2 ÷ 5 = 4.20 ÷ 5 = *0.84*.', <Eq key="d">4.2 ÷ 5 = 0.84</Eq>],
      ['Some never end: 10 ÷ 3 = 3.333… Round as asked: to 2 decimal places, *3.33*.', <Eq key="e">10 ÷ 3 ≈ 3.33</Eq>],
    ]),
    wo('dd-wo', 'The answer needs its zero too', ['4.2 ÷ 5 = .84', <Eq key="w">.84?</Eq>], ['4.2 ÷ 5 = 0.84', <Eq key="r">0.84</Eq>], '4 ones cannot be shared by 5, so the answer has 0 ones. Write the 0.'),
    chk('dd-chk', [['8.4 ÷ 4 = ?', '2.1'], ['3.6 ÷ 8 = ?', '0.45'], ['5 ÷ 6 to 2 decimal places?', '0.83']]),
  ],
  'tb4b-c10-word2': [
    wk('dw2-wk', 'Multiply, then divide', 'Kavya bought 4 bottles of juice. Each held 1.25 ℓ. She poured all the juice equally into 8 jugs. How much juice was in each jug?', [
      ['4 × 1.25 ℓ = 5 ℓ', 'Step 1: the total.'],
      ['5 ℓ ÷ 8 = 0.625 ℓ', 'Step 2: share equally. 5.000 ÷ 8.'],
    ], 'Each jug had 0.625 ℓ.'),
    rem('do-rem', 'Operations with decimals', [['+ and −', 'line up the points; fill with zeros'], ['×', 'multiply, then count decimal places'], ['÷', 'point straight up; add zeros to go on'], ['estimate', 'round to whole numbers to check']]),
    chk('dw2-chk', [['A book costs $7.85. How much do 3 books cost?', '$23.55'], ['$14.70 is shared equally by 6 friends. How much does each get?', '$2.45']]),
  ],

  // ---------------------------------------------------------------- Ch 11: pie charts
  'tb4b-c11-pie': [
    ex('pc-read', 'Reading pie charts', [
      ['A *pie chart* is a circle cut into *sectors*. The whole circle is the *whole* group.', <PieChart key="a" {...PIE} />],
      ['Each sector is a *fraction* of the whole. Bus is half the circle: *1/2* of the pupils.', <PieChart key="b" {...PIE} label="fraction" hi={0} />],
      ['There are 40 pupils. 1/2 of 40 = *20* come by bus. Car is 1/4: 1/4 of 40 = *10*.', <PieChart key="c" {...PIE} label="value" hi={1} />],
      ['Compare sectors by size: the biggest sector is the most popular. Walk and MRT are equal.', <PieChart key="d" {...PIE} label="name" />],
    ]),
    wk('pc-wk', 'How many?', '1/8 of the 40 pupils walk to school. How many more pupils come by bus than walk?', [
      ['Walk: 1/8 of 40 = 5', '40 ÷ 8 = 5.'],
      ['Bus: 1/2 of 40 = 20', ''],
      ['20 − 5 = 15', ''],
    ], '15 more pupils come by bus.', <PieChart {...PIE} label="fraction" />),
    rem('pc-rem', 'Pie charts', [['whole', 'the whole circle'], ['sector', 'a fraction of the whole'], ['how many', 'fraction × the total']]),
    chk('pc-chk', [['A sector is 1/4 of a pie chart of 200 people. How many people?', '50'], ['What fraction is a sector that is a quarter of the circle?', '1/4'], ['Sectors of 1/2 and 1/4 are given. What fraction is the rest?', '1/4']]),
  ],

  // ---------------------------------------------------------------- Ch 12: area and perimeter
  'tb4b-c12-squares': [
    ex('sq-how', 'Finding the side of a square', [
      ['A square has *4 equal sides*. Perimeter 36 cm → each side = 36 ÷ 4 = *9 cm*.', <RectiFig key="a" fig={rectFig(4, 4, ['? cm', null, null, null], { grid: true })} size={10} />],
      ['Area 49 cm² → which number times itself is 49? 7 × 7 = 49, so each side is *7 cm*.', <Eq key="b">7 × 7 = 49</Eq>],
      ['Know your *square numbers*: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100.', <Table key="c" head={['side', 'area']} rows={[[5, 25], [6, 36], [8, 64], [9, 81], [10, 100]]} />],
    ]),
    chk('sq-chk', [['A square has a perimeter of 28 m. How long is each side?', '7 m'], ['A square has an area of 64 cm². How long is each side?', '8 cm'], ['A square has an area of 100 m². What is its perimeter?', '40 m']]),
  ],
  'tb4b-c12-rects': [
    ex('rs-how', 'Finding a side of a rectangle', [
      ['*From the area*: area 48 cm², length 8 cm. 8 × ? = 48 → breadth = 48 ÷ 8 = *6 cm*.', <RectiFig key="a" fig={rectFig(8, 6, ['8 cm', '? cm', null, null], { grid: true })} size={14} />],
      ['*From the perimeter*: perimeter 30 cm, length 9 cm. Length + breadth is *half* the perimeter: 15 cm.', <RectiFig key="b" fig={rectFig(9, 6, ['9 cm', '? cm', null, null])} size={14} />],
      ['So breadth = 15 − 9 = *6 cm*.', <Eq key="c">30 ÷ 2 − 9 = 6</Eq>],
    ]),
    wo('rs-wo', 'Half the perimeter is length + breadth', ['30 − 9 = 21 cm', <Eq key="w">21 cm?</Eq>], ['30 ÷ 2 = 15; 15 − 9 = 6 cm', <Eq key="r">6 cm</Eq>], 'The perimeter goes round two lengths and two breadths.'),
    chk('rs-chk', [['Area 72 m², breadth 6 m. Length?', '12 m'], ['Perimeter 40 cm, length 12 cm. Breadth?', '8 cm']]),
  ],
  'tb4b-c12-perimeter': [
    ex('cp-how', 'Perimeter of a composite figure', [
      ['A *composite figure* is made of rectangles. Its perimeter is still *all the way round*.', <RectiFig key="a" fig={L_FIG} size={16} />],
      ['Find any *missing sides* first, using opposite sides. Here 3 + 3 = 6 and 5 + 3 = 8.', <RectiFig key="b" fig={L_FIG} size={16} />],
      ['Add every side: 8 + 3 + 3 + 3 + 5 + 6 = *28 cm*.', <Eq key="c" size={0.85}>8 + 3 + 3 + 3 + 5 + 6 = 28</Eq>],
      ['Notice: this is the same as the whole rectangle around it, 2 × (8 + 6) = 28. The steps just move sides around.', <RectiFig key="d" fig={{ ...L_FIG, ghost: [0, 0, 8, 6] }} size={16} />],
    ]),
    chk('cp-chk', [['A square of side 5 cm has a 2 cm by 2 cm corner cut off. What is the perimeter?', '20 cm', 'The steps move sides; the perimeter does not change.']]),
  ],
  'tb4b-c12-area': [
    ex('ca-how', 'Area of a composite figure', [
      ['*Split and add*: cut the figure into rectangles. 8 × 3 = 24 and 5 × 3 = 15.', <RectiFig key="a" fig={{ ...L_FIG, cuts: [[0, 3, 5, 3]], tags: [{ at: [4, 1.5], text: 'A' }, { at: [2.5, 4.5], text: 'B' }] }} size={16} />],
      ['Area = 24 + 15 = *39 cm²*.', <Eq key="b">24 + 15 = 39 cm²</Eq>],
      ['*Take away*: the big rectangle 8 × 6 = 48, minus the missing corner 3 × 3 = 9: 48 − 9 = *39 cm²*.', <RectiFig key="c" fig={{ ...L_FIG, ghost: [0, 0, 8, 6] }} size={16} />],
      ['Both ways give the same answer. Choose the easier one.', <Word key="d">split and add · or · take away</Word>],
    ]),
    chk('ca-chk', [['A figure is a 10 cm by 4 cm rectangle with a 3 cm by 2 cm rectangle cut out. What is its area?', '34 cm²']]),
  ],
  'tb4b-c12-word': [
    wk('aw-wk', 'A path round a pond', 'A rectangular garden is 10 m by 8 m. A rectangular pond inside it is 6 m by 4 m. What area of the garden is not covered by the pond?', [
      ['Garden: 10 × 8 = 80 m²', ''],
      ['Pond: 6 × 4 = 24 m²', ''],
      ['80 − 24 = 56 m²', 'Take away the pond.'],
    ], '56 m² is not covered.', <RectiFig fig={{ ...rectFig(10, 8, ['10 m', '8 m', null, null]), holes: [{ r: [2, 2, 6, 4], fill: '#9fd0ff', text: 'pond' }] }} size={14} />),
    rem('ap-rem', 'Area and perimeter', [['square side', 'perimeter ÷ 4, or which number × itself'], ['rectangle side', 'area ÷ the other side'], ['composite perimeter', 'find missing sides, add all'], ['composite area', 'split and add, or take away']]),
    chk('aw-chk', [['A room is 6 m by 5 m. A rug 3 m by 2 m lies on the floor. What area is not covered?', '24 m²'], ['Cloth is 2 m by 3 m. How much lace goes round its edge?', '10 m']]),
  ],

  // ---------------------------------------------------------------- Ch 13: solids
  'tb4b-c13-solids': [
    ex('so-what', 'Prisms and pyramids', [
      ['A *prism* has two identical *bases* joined by *rectangles*. It is named after its base.', <Row key="a"><Solid kind="triPrism" size={7} /><Solid kind="cuboid" size={7} colour="#ffe08a" /></Row>],
      ['A cuboid is a rectangular prism; a cube is a prism with all square faces.', <Solid key="b" kind="cube" size={7} colour="#a9d8ff" />],
      ['A *pyramid* has *one base* and *triangles* that meet at a point (the apex).', <Row key="c"><Solid kind="sqPyramid" size={7} /><Solid kind="triPyramid" size={7} colour="#ffc0d0" /></Row>],
      ['Count *faces*, *edges* and *vertices*:', <Table key="d" head={['solid', 'faces', 'edges', 'vertices']} rows={[['cuboid', 6, 12, 8], ['triangular prism', 5, 9, 6], ['square pyramid', 5, 8, 5]]} />],
    ]),
    chk('so-chk', [['How many faces does a triangular prism have?', '5'], ['What shape are the side faces of a pyramid?', 'triangles'], ['A prism has a hexagon as its base. What is it called?', 'a hexagonal prism']]),
  ],
  'tb4b-c13-drawing': [
    ex('iso-how', 'Drawing on isometric dot paper', [
      ['*Isometric dot paper* has dots in a triangle pattern, so we can draw solids that look 3-D.', <IsoDraw key="a" {...isoBox(1, 1, 1)} size={8} />],
      ['*Vertical edges stay vertical*. The other edges slope along the dots.', <IsoDraw key="b" {...isoBox(2, 2, 2)} size={10} />],
      ['A cuboid 3 by 2 by 1: count the dots along each edge.', <IsoDraw key="c" {...isoBox(3, 2, 1)} size={12} />],
    ]),
    chk('iso-chk', [['On isometric paper, which edges stay straight up and down?', 'the vertical edges'], ['How many unit cubes make a 2 by 2 by 2 cube?', '8']]),
  ],
  'tb4b-c13-nets': [
    ex('nt-what', 'Nets', [
      ['A *net* is a flat shape that *folds up* to make a solid.', <Row key="a"><NetFlat net="cuboid" size={1.1} /><Solid kind="cuboid" size={6} colour="#ffe08a" /></Row>],
      ['A cube has 6 square faces, so its net has *6 squares*.', <NetFlat key="b" net="cross" size={1.5} />],
      ['*Not every* set of 6 squares is a net: 6 in a row folds round and overlaps.', <Row key="c"><NetFlat net="row" size={1} /><Cap>✗ not a net</Cap></Row>],
      ['A square pyramid’s net: 1 square and 4 triangles. A triangular prism: 2 triangles and 3 rectangles.', <Row key="d"><NetFlat net="pyramid" size={1.2} /><NetFlat net="prism" size={1.2} /></Row>],
      ['To test a net, imagine folding it: no two faces may land in the same place.', <Word key="e">fold in your head: do faces overlap?</Word>],
    ]),
    rem('so-rem', 'Solids', [['prism', 'two identical bases, rectangles between'], ['pyramid', 'one base, triangles to a point'], ['net', 'folds into the solid'], ['isometric', 'vertical edges stay vertical']]),
    chk('nt-chk', [['How many faces will the net of a cube have?', '6'], ['A net has 2 triangles and 3 rectangles. What solid does it make?', 'a triangular prism']]),
  ],

  // ---------------------------------------------------------------- Ch 14: symmetry
  'tb4b-c14-lines': [
    ex('sy-what', 'Line symmetry', [
      ['A figure has *line symmetry* if it can be folded along a line so the two halves *match exactly*.', <CellFig key="a" cells={TREE} cols={8} rows={6} colour={GREEN} />],
      ['The fold line is the *line of symmetry*.', <CellFig key="b" cells={TREE} cols={8} rows={6} colour={GREEN} lines={[{ axis: 'v', at: 4 }]} />],
      ['A line of symmetry can be *vertical*, *horizontal* or *slanting*.', <Row key="c"><CellFig cells={[[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]]} cols={3} rows={2} lines={[{ axis: 'h', at: 1 }]} size={0.7} /><CellFig cells={[[0, 0], [1, 1], [2, 2], [1, 0], [0, 1]]} cols={3} rows={3} lines={[{ axis: 'd' }]} size={0.7} colour={BLUE} /></Row>],
      ['Some figures have *more than one* line of symmetry. A square has *4*.', <CellFig key="d" cells={[[0, 0], [1, 0], [0, 1], [1, 1]]} cols={2} rows={2} lines={[{ axis: 'v', at: 1 }, { axis: 'h', at: 1 }, { axis: 'd' }, { axis: 'a' }]} size={1.4} />],
    ]),
    wo('sy-wo', 'Equal halves are not always mirror halves', ['A rectangle’s diagonal is a line of symmetry', <CellFig key="w" cells={[[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]]} cols={3} rows={2} lines={[{ axis: 'd' }]} size={0.8} />], ['A rectangle has 2 lines of symmetry: across and up-down', <CellFig key="r" cells={[[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]]} cols={3} rows={2} lines={[{ axis: 'v', at: 1.5 }, { axis: 'h', at: 1 }]} size={0.8} />], 'Folding along the diagonal, the corners do not match. Test by folding.'),
    chk('sy-chk', [['How many lines of symmetry does a square have?', '4'], ['Does the letter A have a line of symmetry?', 'yes, a vertical one'], ['Does the letter F have a line of symmetry?', 'no']]),
  ],
  'tb4b-c14-complete': [
    ex('sc-how', 'Completing a symmetric figure', [
      ['Half a figure is drawn beside the line of symmetry. We draw the *mirror half*.', <CellFig key="a" cells={HALF_TREE} cols={8} rows={6} colour={GREEN} lines={[{ axis: 'v', at: 4 }]} />],
      ['Each square is matched *the same distance* from the line, on the *other side*.', <CellFig key="b" cells={HALF_TREE} cols={8} rows={6} colour={GREEN} lines={[{ axis: 'v', at: 4 }]} faded={mirror(HALF_TREE, 'v', 4)} />],
      ['Work *one square at a time*, counting squares from the line.', <CellFig key="c" cells={TREE} cols={8} rows={6} colour={GREEN} lines={[{ axis: 'v', at: 4 }]} />],
      ['Half squares flip too: a triangle pointing *towards* the line still points towards it on the other side.', <Word key="d">same distance · other side · flipped</Word>],
    ]),
    rem('sym-rem', 'Symmetry', [['line of symmetry', 'fold: halves match exactly'], ['direction', 'vertical, horizontal or slanting'], ['complete', 'same distance on the other side']]),
    chk('sc-chk', [['A square is 2 squares to the left of a vertical line of symmetry. Where is its partner?', '2 squares to the right'], ['How many lines of symmetry does an equilateral triangle have?', '3']]),
  ],
}
