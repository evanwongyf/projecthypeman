import type { SlideDef } from './decks'
import { Cap, Eq, Row } from './teach'
import { LDiv, Table, Vert } from './teach-vis'
import { PVChart } from './p4'
import { CellFig, HundredGrid, IsoDraw, NetFlat, RectiFig, Solid, isoBox, mirror, rectFig, type Fig, type SCell } from './p4b'
import { Scrawl, Stack, cheat, example, learn, match, oops, quiz, truefalse } from './teach-comic'
import { BarBox, FracSteps, NumLine, Pie } from './teach-comic-pics'

/**
 * Teaching slides for Textbook 4B as comic strips: decimals and their four
 * operations, pie charts, area and perimeter, solids and nets, symmetry.
 */

const BLUE = '#3d7be0'
const GREEN = '#45b864'
const L_FIG: Fig = { pts: [[0, 0], [8, 0], [8, 3], [5, 3], [5, 6], [0, 6]], labels: ['8 cm', '3 cm', '3 cm', '3 cm', '5 cm', '6 cm'], grid: true }
const HALF_TREE: SCell[] = [[3, 0], [2, 1], [3, 1], [1, 2], [2, 2], [3, 2], [2, 3], [3, 3], [3, 4], [3, 5]]
const TREE: SCell[] = [...HALF_TREE, ...mirror(HALF_TREE, 'v', 4)]
const PIE = { slices: [{ name: 'bus', v: 20 }, { name: 'car', v: 10 }, { name: 'walk', v: 5 }, { name: 'MRT', v: 5 }] }
const RED = '#e8423f'
/** x on a number line from lo to hi, hopping to the value it rounds to. */
const hop = (k: string, x: number, lo: number, hi: number, step: number, to: number, mid: number) => (
  <NumLine key={k} from={lo} to={hi} step={step} marks={[{ v: x, colour: RED }]} labels={[x, lo, hi, mid]} jumps={[{ from: x, to, colour: RED }]} />
)
const RECT6: SCell[] = [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]]

export const TEACH_4B: Record<string, SlideDef[]> = {
  // ---------------------------------------------------------------- Ch 9: decimals
  'tb4b-c9-tenths': [
    learn('t-what', 'Tenths', [
      ['kai', 'Cut 1 whole into *10 equal parts*. One part is *0.1*.', <HundredGrid key="a" shaded={1} tenths />, null, { top: true }],
      ['jessie', '3 tenths = 3/10 = *0.3*.', <HundredGrid key="b" shaded={3} tenths />, null, { top: true, left: true }],
      ['pip', 'On a number line: steps of 0.1.', <NumLine key="c" from={0} to={1} step={0.1} marks={[{ v: 0.3 }, { v: 0.7, colour: BLUE }]} labels={[0, 0.3, 0.7, 1]} />, null, { top: true, wide: true }],
    ], { intro: 'The *decimal point* separates the ones from the tenths.', payoff: <span>10 tenths = 1 whole: 10 × 0.1 = 1</span> }),
    oops('t-wo', 'Write the zero before the point', [
      ['bolt', '3 tenths = .3', <Scrawl key="a" note="no ones digit">.3</Scrawl>, 'wrong'],
      ['pip', 'The 0 shows no ones: *0.3*.', <PVChart key="b" n="0.3" />, 'right', { left: true }],
    ], { intro: 'Always write the zero: 0.3, 0.75, 0.125.' }),
    quiz('t-chk', [
      ['Write 7 tenths as a decimal.', ['7.0', '0.7', '0.07'], 1, '7 tenths: 7 in the tenths place.'],
      ['2 ones and 9 tenths = ?', ['2.9', '29', '0.29'], 0, 'Ones, point, tenths.'],
      ['How many tenths are in 1.6?', ['6', '16', '160'], 1, '1 whole = 10 tenths.'],
    ]),
  ],
  'tb4b-c9-hundredths': [
    learn('h-what', 'Hundredths', [
      ['kai', '100 equal parts. One part is *0.01*.', <HundredGrid key="a" shaded={1} />, null, { top: true }],
      ['jessie', '37 hundredths = *0.37*: 3 columns and 7 squares.', <HundredGrid key="b" shaded={37} />, null, { top: true, left: true }],
      ['pip', '2.45 = 2 ones, 4 tenths, 5 hundredths.', <PVChart key="c" n="2.45" />, null, { top: true, wide: true }],
    ], { intro: '*10 hundredths make 1 tenth*: one column is 0.1.', payoff: <span>$3.45 = $3 + $0.45</span> }),
    quiz('h-chk', [
      ['Write 6 hundredths as a decimal.', ['0.6', '0.06', '6.00'], 1, 'Hundredths: two places.'],
      ['Value of the 8 in 4.58?', ['8', '0.8', '0.08'], 2, 'It is in the hundredths place.'],
      ['3 + 0.2 + 0.07 = ?', ['3.27', '3.207', '32.7'], 0, 'Ones, tenths, hundredths.'],
    ]),
  ],
  'tb4b-c9-thousandths': [
    learn('th-what', 'Thousandths', [
      ['kai', '1000 equal parts. One part is *0.001*.', <Eq key="a">1/1000 = 0.001</Eq>, null, { top: true }],
      ['jessie', 'Tenths, hundredths, *thousandths*.', <PVChart key="b" n="2.345" />, null, { left: true, wide: true }],
    ], { intro: '1 g = *0.001 kg* · 1 ml = 0.001 ℓ · 1 m = 0.001 km', payoff: <span>2 kg 345 g = 2.345 kg · 1 ℓ 50 ml = 1.05 ℓ</span> }),
    oops('th-wo', 'Thousandths take three places', [
      ['bolt', '3 kg 8 g = 3.8 kg', <Scrawl key="a" note="that is 3 kg 800 g">3.8 kg</Scrawl>, 'wrong'],
      ['pip', '8 g = 8 thousandths: *3.008 kg*.', <PVChart key="b" n="3.008" />, 'right', { left: true, wide: true }],
    ], { intro: 'Grams are *thousandths* of a kilogram.' }),
    quiz('th-chk', [
      ['Write 45 thousandths as a decimal.', ['0.45', '0.045', '4.5'], 1, 'Three places after the point.'],
      ['Value of the 7 in 1.247?', ['0.7', '0.07', '0.007'], 2, 'The third place.'],
      ['5 kg 60 g = ?', ['5.6 kg', '5.06 kg', '5.006 kg'], 1, '60 g = 0.060 kg.'],
    ]),
  ],
  'tb4b-c9-compare': [
    learn('dc-how', 'Comparing decimals', [
      ['kai', 'Line up the *decimal points*.', <Table key="a" head={['', 'O', '.', 't', 'h']} rows={[['0.7', 0, '.', 7, 0], ['0.65', 0, '.', 6, 5]]} />, null, { top: true }],
      ['pip', 'Tenths: 7 > 6. So *0.7 > 0.65*.', <Eq key="b">0.7 &gt; 0.65</Eq>, null, { left: true }],
    ], { intro: 'Compare place by place *from the left*.', payoff: <span>0.7 = 0.70 = 0.700: zeros at the end change nothing</span> }),
    oops('dc-wo', 'More digits is not bigger', [
      ['bolt', '0.65 > 0.7, because 65 > 7!', <Scrawl key="a" note="compare tenths first">0.65 &gt; 0.7</Scrawl>, 'wrong'],
      ['pip', '0.7 = 0.70. *0.70 > 0.65*.', <Stack key="b" gap={0.4}><HundredGrid shaded={70} size={0.6} /><HundredGrid shaded={65} size={0.6} /></Stack>, 'right', { left: true }],
    ], { intro: '7 tenths beat 6 tenths.' }),
    quiz('dc-chk', [
      ['Which is greater?', ['0.5', '0.48'], 0, '0.50 vs 0.48.'],
      ['3.09 ? 3.1', ['>', '<', '='], 1, '0 tenths < 1 tenth.'],
      ['Order from the greatest: 1.05, 1.5, 1.055', ['1.5, 1.055, 1.05', '1.055, 1.05, 1.5', '1.05, 1.055, 1.5'], 0, 'Write as 1.050, 1.500, 1.055.'],
    ]),
  ],
  'tb4b-c9-patterns': [
    learn('dp-how', 'Decimal patterns', [
      ['kai', '+0.1 changes the tenths. +0.01, the hundredths.', <Table key="a" head={['', '+ 0.1', '+ 0.01', '+ 0.001']} rows={[['2.38', '2.48', '2.39', '2.381']]} />, null, { top: true, wide: true }],
      ['jessie', 'Rename past 9: 10 hundredths = 1 tenth.', <Eq key="b">2.39 + 0.01 = 2.4</Eq>, null, { left: true }],
      ['pip', '1.25, 1.5, 1.75: add 0.25. Next is *2*.', <NumLine key="c" from={1} to={2} step={0.25} marks={[{ v: 1.25 }, { v: 1.5 }, { v: 1.75 }, { v: 2, colour: BLUE }]} labels={[1.25, 1.5, 1.75, 2]} jumps={[{ from: 1.25, to: 1.5, text: '+0.25' }, { from: 1.5, to: 1.75, text: '+0.25' }, { from: 1.75, to: 2, text: '+0.25', colour: BLUE }]} />, null, { top: true, wide: true }],
    ], { intro: 'Find the rule: take one number from the *next*.' }),
    quiz('dp-chk', [
      ['0.1 less than 4.05?', ['3.95', '4.04', '4.95'], 0, 'Rename 1 one as 10 tenths.'],
      ['0.01 more than 6.99?', ['6.100', '7', '6.910'], 1, '99 + 1 hundredths.'],
      ['0.9, 0.8, 0.7, ?', ['0.6', '0.06', '0.5'], 0, 'Subtract 0.1.'],
    ]),
  ],
  'tb4b-c9-rounding': [
    learn('dr-how', 'Rounding decimals', [
      ['kai', 'Nearest whole number: tenths digit 4. *3.46 ≈ 3*.', hop('a', 3.46, 3, 4, 0.1, 3, 3.5), null, { top: true }],
      ['jessie', '1 decimal place: hundredths digit 6. *3.46 ≈ 3.5*.', hop('b', 3.46, 3.4, 3.5, 0.01, 3.5, 3.45), null, { top: true, left: true }],
      ['pip', '2 decimal places: look at the thousandths.', hop('c', 1.274, 1.27, 1.28, 0.001, 1.27, 1.275), null, { top: true }],
    ], { intro: 'Look at the *next place*: 0–4 down, 5–9 up.' }),
    oops('dr-wo', 'Keep the places you were asked for', [
      ['bolt', '2.996 to 2 decimal places is 3.', <Scrawl key="a" note="no decimal places">3</Scrawl>, 'wrong'],
      ['pip', 'Show two places: *3.00*.', <Eq key="b">2.996 ≈ 3.00</Eq>, 'right', { left: true }],
    ], { intro: '2 decimal places means *two digits* after the point.' }),
    quiz('dr-chk', [
      ['Round 7.52 to the nearest whole number.', ['7', '8', '7.5'], 1, 'Tenths digit 5.'],
      ['Round 0.648 to 1 decimal place.', ['0.6', '0.7', '0.65'], 0, 'Hundredths digit 4.'],
      ['Round 4.705 to 2 decimal places.', ['4.70', '4.71', '4.7'], 1, 'Thousandths digit 5.'],
    ]),
  ],
  'tb4b-c9-f2d': [
    learn('fd-how', 'Fractions to decimals', [
      ['kai', 'Make the denominator *10*: 3/5 = 6/10 = 0.6.', <FracSteps key="a" steps={['3/5', '×2', '6/10']} />, null, { top: true }],
      ['jessie', 'Or *100*: 7/25 = 28/100 = 0.28.', <FracSteps key="b" steps={['7/25', '×4', '28/100']} />, null, { top: true, left: true }],
      ['pip', 'Or *1000*: 3/8 = 375/1000 = 0.375.', <FracSteps key="c" steps={['3/8', '×125', '375/1000']} />, null, { top: true }],
    ], { intro: 'Rename to tenths, hundredths or thousandths.', payoff: <span>2 1/4 = 2 + 25/100 = 2.25</span> }),
    quiz('fd-chk', [
      ['1/2 = ?', ['0.2', '0.5', '1.2'], 1, '1/2 = 5/10.'],
      ['3/4 = ?', ['0.34', '0.75', '0.43'], 1, '3/4 = 75/100.'],
      ['9/20 = ?', ['0.45', '0.92', '0.09'], 0, '× 5 to make 100.'],
    ]),
  ],
  'tb4b-c9-d2f': [
    learn('df-how', 'Decimals to fractions', [
      ['kai', 'Read it: 0.6 is *6 tenths*.', <HundredGrid key="a" shaded={6} tenths />, null, { top: true }],
      ['pip', 'Then simplify: 6/10 = *3/5*.', <FracSteps key="b" steps={['6/10', '÷2', '3/5']} />, null, { left: true }],
      ['jessie', '0.45 = 45/100 = *9/20*.', <FracSteps key="c" steps={['45/100', '÷5', '9/20']} />, null, { top: true }],
    ], { intro: 'Write as tenths, hundredths or thousandths, then *simplify*.', payoff: <span>1.2 = 1 2/10 = 1 1/5</span> }),
    cheat('dec-rem', 'Decimals', [
      [<Eq key="a" size={0.8}>0.1 = 1/10</Eq>, '10 tenths = 1'],
      [<Eq key="b" size={0.8}>0.01 = 1/100</Eq>, '10 hundredths = 0.1'],
      [<Eq key="c" size={0.8}>0.7 &gt; 0.65</Eq>, 'Line up the points'],
      [<Eq key="d" size={0.8}>0.5</Eq>, 'Never .5'],
    ], 'Look at the next place to round!'),
    match('df-match', 'Same value', [
      ['0.8', '4/5'],
      ['0.35', '7/20'],
      ['0.125', '1/8'],
      ['2.75', '2 3/4'],
    ], [2, 0, 3, 1], 'Match each decimal to its fraction.', 'Write it over 10, 100 or 1000.'),
    quiz('df-chk', [
      ['0.8 in simplest form?', ['8/10', '4/5', '1/8'], 1, '÷ 2.'],
      ['2.75 = ?', ['2 3/4', '2 7/5', '27/5'], 0, '0.75 = 3/4.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 10: the four operations of decimals
  'tb4b-c10-add': [
    learn('da-how', 'Adding decimals', [
      ['kai', 'Line up the points. Write 2.8 as *2.80*.', <Vert key="a" rows={['3.65', '2.80']} op="+" />, null, { top: true }],
      ['jessie', 'Tenths: 6 + 8 = 14. Rename 10 tenths as 1 one.', <Vert key="b" rows={['3.65', '2.80']} op="+" carry="1   " ans=" .45" />, null, { top: true, left: true }],
      ['pip', 'Bring the point down: *6.45*.', <Vert key="c" rows={['3.65', '2.80']} op="+" carry="1   " ans="6.45" />],
    ], { intro: 'Tenths under tenths, hundredths under hundredths.', payoff: <span>Estimate: 4 + 3 = 7. 6.45 is close ✓</span> }),
    oops('da-wo', 'Line up the points, not the last digits', [
      ['bolt', '3.65 + 2.8 = 3.93', <Vert key="a" rows={['3.65', ' 2.8']} op="+" ans="3.93" />, 'wrong'],
      ['pip', 'The 8 is tenths: *6.45*.', <Vert key="b" rows={['3.65', '2.80']} op="+" carry="1   " ans="6.45" />, 'right', { left: true }],
    ], { intro: '2.8 is 2 ones and 8 *tenths*.' }),
    quiz('da-chk', [
      ['4.72 + 1.15 = ?', ['5.87', '5.77', '6.87'], 0, 'No renaming needed.'],
      ['0.68 + 0.57 = ?', ['1.25', '0.115', '1.15'], 0, '15 hundredths: rename.'],
      ['12.4 + 3.86 = ?', ['16.26', '12.79', '15.26'], 0, 'Write 12.40.'],
    ]),
  ],
  'tb4b-c10-sub': [
    learn('ds-how', 'Subtracting decimals', [
      ['kai', '5 − 2.36: write 5 as *5.00*.', <Vert key="a" rows={['5.00', '2.36']} op="−" />, null, { top: true }],
      ['jessie', '0 − 6? Rename across the zeros.', <Vert key="b" rows={['5.00', '2.36']} op="−" over={['4', ' ', '9', '10']} strike="x xx" />, null, { top: true, left: true }],
      ['pip', '10 − 6, 9 − 3, 4 − 2: *2.64*.', <Vert key="c" rows={['5.00', '2.36']} op="−" over={['4', ' ', '9', '10']} strike="x xx" ans="2.64" />],
    ], { intro: 'Fill empty places with *zeros* so every column has a digit.', payoff: <span>Check: 2.64 + 2.36 = 5 ✓</span> }),
    quiz('ds-chk', [
      ['6.8 − 2.5 = ?', ['4.3', '4.03', '3.3'], 0, 'Tenths, then ones.'],
      ['7.2 − 3.45 = ?', ['3.75', '4.25', '3.85'], 0, 'Write 7.20.'],
      ['10 − 0.65 = ?', ['9.35', '9.45', '10.35'], 0, 'Write 10.00.'],
    ]),
  ],
  'tb4b-c10-word1': [
    example('dw1-wk', 'Adding and subtracting in a story', 'Maya bought 1.25 kg of grapes and 0.8 kg of cherries. (a) What was the total mass? (b) How much more grapes than cherries?', [
      ['kai', 'Draw a bar for each fruit.', <BarBox key="a" unit="kg" rows={[{ name: 'grapes', parts: [{ v: 1.25, label: '1.25 kg' }] }, { name: 'cherries', parts: [{ v: 0.8, label: '0.8 kg', tone: 1 }] }]} />, null, { top: true, wide: true }],
      ['bolt', '(a) Total: 1.25 + 0.80 = *2.05*.', <Eq key="b">1.25 + 0.80 = 2.05</Eq>, null, { left: true }],
      ['pip', '(b) Difference: 1.25 − 0.80 = *0.45*.', <Eq key="c">1.25 − 0.80 = 0.45</Eq>, null, { top: true }],
    ], { payoff: <span>(a) <b>2.05 kg</b> (b) <b>0.45 kg</b></span> }),
    quiz('dw1-chk', [
      ['A 3 m ribbon. 1.35 m cut off. How much left?', ['1.65 m', '2.35 m', '1.75 m'], 0, '3.00 − 1.35.'],
      ['4.6 ℓ of water, then 2.75 ℓ more. How much now?', ['7.35 ℓ', '6.35 ℓ', '7.21 ℓ'], 0, '4.60 + 2.75.'],
    ]),
  ],
  'tb4b-c10-mul': [
    learn('dm-how', 'Multiplying decimals', [
      ['kai', '2.34 × 3: first do 234 × 3 = *702*.', <Vert key="a" rows={['234', '3']} op="×" carry="11 " ans="702" />, null, { top: true }],
      ['jessie', '2.34 has 2 decimal places. So does the answer.', <Vert key="b" rows={['2.34', '3']} op="×" carry="1 1 " ans="7.02" />, null, { top: true, left: true }],
      ['pip', 'Check: 2 × 3 = 6. 7.02 is close ✓', <Eq key="c">2 × 3 = 6 → 7.02</Eq>],
    ], { intro: 'Multiply as whole numbers, then *count the decimal places*.' }),
    oops('dm-wo', 'Put the point back', [
      ['bolt', '2.34 × 3 = 702', <Scrawl key="a" note="about 2 × 3 = 6">702</Scrawl>, 'wrong'],
      ['pip', 'Two decimal places: *7.02*.', <Eq key="b">2.34 × 3 = 7.02</Eq>, 'right', { left: true }],
    ], { intro: '*Estimate* to see where the point goes.' }),
    quiz('dm-chk', [
      ['1.6 × 4 = ?', ['6.4', '64', '0.64'], 0, '16 × 4 = 64.'],
      ['0.25 × 8 = ?', ['2', '20', '0.2'], 0, '25 × 8 = 200.'],
      ['3.07 × 6 = ?', ['18.42', '18.042', '184.2'], 0, '307 × 6 = 1842.'],
    ]),
  ],
  'tb4b-c10-div': [
    learn('dd-how', 'Dividing decimals', [
      ['kai', '7.56 ÷ 3. Put the point *straight above*.', <LDiv key="a" by={3} n="7.56" q=" .  " />, null, { top: true }],
      ['jessie', '2 ones, 1 left. 15 tenths ÷ 3 = 5.', <LDiv key="b" by={3} n="7.56" q="2.5 " lines={['6   ', '-   ', '1 5 ', '1 5 ', '--- ', '  0 ']} size={0.8} />, null, { left: true }],
      ['pip', '6 hundredths ÷ 3 = 2. *2.52*.', <LDiv key="c" by={3} n="7.56" q="2.52" lines={['6   ', '-   ', '1 5 ', '1 5 ', '--- ', '   6', '   6', '   -', '   0']} size={0.75} />, null, { top: true }],
    ], { intro: 'Divide as usual. Keep the point *lined up*.', payoff: <span>Something left? Add a zero: 4.2 ÷ 5 = 4.20 ÷ 5 = 0.84</span> }),
    oops('dd-wo', 'The answer needs its zero too', [
      ['bolt', '4.2 ÷ 5 = .84', <Scrawl key="a" note="no ones digit">.84</Scrawl>, 'wrong'],
      ['pip', '4 ÷ 5 = 0 ones. *0.84*.', <Eq key="b">4.2 ÷ 5 = 0.84</Eq>, 'right', { left: true }],
    ], { intro: '4 ones cannot be shared by 5: write *0*.' }),
    quiz('dd-chk', [
      ['8.4 ÷ 4 = ?', ['2.1', '21', '2.01'], 0, '8 ÷ 4, then 4 ÷ 4.'],
      ['3.6 ÷ 8 = ?', ['0.45', '4.5', '0.405'], 0, 'Add a zero: 3.60.'],
      ['10 ÷ 3 to 2 decimal places?', ['3.33', '3.3', '3.34'], 0, '3.333… rounds down.'],
    ]),
  ],
  'tb4b-c10-word2': [
    example('dw2-wk', 'Multiply, then divide', 'Kavya bought 4 bottles of juice, 1.25 ℓ each. She poured it all equally into 8 jugs. How much juice was in each jug?', [
      ['kai', 'Total juice: 4 × 1.25 = 5 ℓ.', <Eq key="a">4 × 1.25 ℓ = 5 ℓ</Eq>, null, { top: true }],
      ['pip', 'Share: 5.000 ÷ 8 = *0.625*.', <Eq key="b">5 ℓ ÷ 8 = 0.625 ℓ</Eq>, null, { left: true }],
    ], { payoff: <span>Each jug had <b>0.625 ℓ</b>.</span> }),
    cheat('do-rem', 'Operations with decimals', [
      [<Eq key="a" size={0.7}>3.65 + 2.80</Eq>, '+ −: line up the points'],
      [<Eq key="b" size={0.7}>2.34 × 3 = 7.02</Eq>, '×: count decimal places'],
      [<Eq key="c" size={0.7}>4.20 ÷ 5 = 0.84</Eq>, '÷: point straight up'],
    ], 'Estimate to check!'),
    quiz('dw2-chk', [
      ['A book costs $7.85. 3 books cost?', ['$23.55', '$21.55', '$23.45'], 0, '$7.85 × 3.'],
      ['$14.70 shared by 6. Each gets?', ['$2.45', '$2.40', '$2.54'], 0, '$14.70 ÷ 6.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 11: pie charts
  'tb4b-c11-pie': [
    learn('pc-read', 'Reading pie charts', [
      ['kai', 'The whole circle is the *whole group*: 40 pupils.', <Pie key="a" {...PIE} />, null, { top: true }],
      ['jessie', 'Bus is half the circle: *1/2* of the pupils.', <Pie key="b" {...PIE} show="frac" hi={0} />, null, { top: true, left: true }],
      ['pip', '1/2 of 40 = *20* by bus.', <Pie key="c" {...PIE} show="value" hi={0} />],
    ], { intro: 'A *pie chart* is a circle cut into *sectors*. Each is a fraction of the whole.', payoff: <span>number = fraction × total</span> }),
    example('pc-wk', 'How many more?', 'How many more pupils come by bus than walk?', [
      ['kai', 'Walk: 1/8 of 40 = 5.', <Pie key="a" {...PIE} show="frac" hi={2} />, null, { top: true }],
      ['pip', 'Bus: 20. 20 − 5 = *15*.', <Eq key="b">20 − 5 = 15</Eq>, null, { left: true }],
    ], { payoff: <span><b>15</b> more pupils come by bus.</span> }),
    truefalse('pc-tf', 'Is it true?', [
      ['Car is 1/4 of the pupils.', true, '10 out of 40 = 1/4.', <Pie key="a" {...PIE} />],
      ['More pupils walk than take the MRT.', false, 'Both are 5: the sectors are equal.'],
      ['The sectors add up to 1 whole.', true, '1/2 + 1/4 + 1/8 + 1/8 = 1.'],
    ]),
    quiz('pc-chk', [
      ['A sector is 1/4 of a pie chart of 200 people. How many?', ['50', '25', '100'], 0, '200 ÷ 4.'],
      ['Sectors of 1/2 and 1/4. What fraction is the rest?', ['1/4', '1/3', '3/4'], 0, '1 − 1/2 − 1/4.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 12: area and perimeter
  'tb4b-c12-squares': [
    learn('sq-how', 'Finding the side of a square', [
      ['kai', 'Perimeter 36 cm. 4 equal sides: 36 ÷ 4 = *9 cm*.', <RectiFig textScale={1.5} key="a" fig={rectFig(4, 4, ['? cm', null, null, null], { grid: true })} size={10} />, null, { top: true }],
      ['jessie', 'Area 49 cm². Which number times itself? *7*.', <Eq key="b">7 × 7 = 49</Eq>, null, { left: true }],
      ['pip', 'Learn the *square numbers*.', <Table key="c" head={['side', 'area']} rows={[[5, 25], [6, 36], [8, 64], [9, 81], [10, 100]]} />, null, { top: true }],
    ], { intro: 'From the *perimeter*: ÷ 4. From the *area*: side × side.' }),
    quiz('sq-chk', [
      ['Perimeter 28 m. Each side?', ['7 m', '14 m', '4 m'], 0, '28 ÷ 4.'],
      ['Area 64 cm². Each side?', ['8 cm', '16 cm', '32 cm'], 0, '? × ? = 64.'],
      ['Area 100 m². Perimeter?', ['40 m', '25 m', '10 m'], 0, 'Side 10 m, × 4.'],
    ]),
  ],
  'tb4b-c12-rects': [
    learn('rs-how', 'Finding a side of a rectangle', [
      ['kai', 'Area 48 cm², length 8 cm. 48 ÷ 8 = *6 cm*.', <RectiFig textScale={1.5} key="a" fig={rectFig(8, 6, ['8 cm', '? cm', null, null], { grid: true })} size={14} />, null, { top: true }],
      ['jessie', 'Perimeter 30 cm: length + breadth = *15 cm*.', <RectiFig textScale={1.5} key="b" fig={rectFig(9, 6, ['9 cm', '? cm', null, null])} size={14} />, null, { top: true, left: true }],
      ['pip', 'Breadth = 15 − 9 = *6 cm*.', <Eq key="c">30 ÷ 2 − 9 = 6</Eq>],
    ], { intro: 'From the area: *divide*. From the perimeter: *halve, then subtract*.' }),
    oops('rs-wo', 'Half the perimeter is length + breadth', [
      ['bolt', 'Breadth = 30 − 9 = 21 cm', <Scrawl key="a" note="2 lengths, 2 breadths">21 cm</Scrawl>, 'wrong'],
      ['pip', '30 ÷ 2 = 15. 15 − 9 = *6 cm*.', <RectiFig textScale={1.5} key="b" fig={rectFig(9, 6, ['9 cm', '6 cm', '9 cm', '6 cm'])} size={12} />, 'right', { left: true }],
    ], { intro: 'The perimeter goes round *two* lengths and *two* breadths.' }),
    quiz('rs-chk', [
      ['Area 72 m², breadth 6 m. Length?', ['12 m', '66 m', '30 m'], 0, '72 ÷ 6.'],
      ['Perimeter 40 cm, length 12 cm. Breadth?', ['8 cm', '28 cm', '16 cm'], 0, '20 − 12.'],
    ]),
  ],
  'tb4b-c12-perimeter': [
    learn('cp-how', 'Perimeter of a composite figure', [
      ['kai', 'Go *all the way round*. Find missing sides first.', <RectiFig textScale={1.5} key="a" fig={L_FIG} size={16} />, null, { top: true }],
      ['jessie', 'Add every side: *28 cm*.', <Eq key="b" size={0.8}>8 + 3 + 3 + 3 + 5 + 6 = 28</Eq>, null, { left: true }],
      ['pip', 'Same as the rectangle around it: 2 × (8 + 6).', <RectiFig textScale={1.5} key="c" fig={{ ...L_FIG, ghost: [0, 0, 8, 6] }} size={16} />, null, { top: true }],
    ], { intro: 'Opposite sides help find *missing lengths*.', payoff: <span>The steps just move sides around.</span> }),
    quiz('cp-chk', [
      ['A 5 cm square has a 2 cm × 2 cm corner cut off. Perimeter?', ['20 cm', '16 cm', '24 cm'], 0, 'The steps move sides; nothing is lost.'],
    ]),
  ],
  'tb4b-c12-area': [
    learn('ca-how', 'Area of a composite figure', [
      ['kai', '*Split* into rectangles A and B.', <RectiFig textScale={1.5} key="a" fig={{ ...L_FIG, cuts: [[0, 3, 5, 3]], tags: [{ at: [4, 1.5], text: 'A' }, { at: [2.5, 4.5], text: 'B' }] }} size={16} />, null, { top: true }],
      ['jessie', '24 + 15 = *39 cm²*.', <Eq key="b">24 + 15 = 39 cm²</Eq>, null, { left: true }],
      ['pip', '*Take away*: 8 × 6 − 3 × 3 = 39 too!', <RectiFig textScale={1.5} key="c" fig={{ ...L_FIG, ghost: [0, 0, 8, 6] }} size={16} />, null, { top: true }],
    ], { intro: 'Split into rectangles, or take away the missing part.', payoff: <span>48 − 9 = 39 cm²</span> }),
    quiz('ca-chk', [
      ['A 10 cm × 4 cm rectangle with a 3 cm × 2 cm piece cut out. Area?', ['34 cm²', '40 cm²', '46 cm²'], 0, '40 − 6.'],
    ]),
  ],
  'tb4b-c12-word': [
    example('aw-wk', 'A pond in a garden', 'A garden is 10 m by 8 m. A pond inside is 6 m by 4 m. What area is not covered by the pond?', [
      ['kai', 'Garden: 10 × 8 = 80 m².', <RectiFig textScale={1.8} key="a" fig={{ ...rectFig(10, 8, ['10 m', '8 m', null, null]), holes: [{ r: [2, 2, 6, 4], fill: '#9fd0ff', text: 'pond' }] }} size={14} />, null, { top: true }],
      ['bolt', 'Pond: 6 × 4 = 24 m².', <Eq key="b">6 × 4 = 24</Eq>, null, { left: true }],
      ['pip', 'Take away: 80 − 24 = *56 m²*.', <Eq key="c">80 − 24 = 56</Eq>, null, { top: true }],
    ], { payoff: <span><b>56 m²</b> is not covered.</span> }),
    cheat('ap-rem', 'Area and perimeter', [
      [<Eq key="a" size={0.7}>36 ÷ 4 = 9</Eq>, 'Square side from perimeter'],
      [<Eq key="b" size={0.7}>48 ÷ 8 = 6</Eq>, 'Rectangle side from area'],
      [<Eq key="c" size={0.7}>24 + 15 = 39</Eq>, 'Split and add'],
      [<Eq key="d" size={0.7}>48 − 9 = 39</Eq>, 'Or take away'],
    ], 'Area in cm², perimeter in cm!'),
    quiz('aw-chk', [
      ['A 6 m × 5 m room. A 3 m × 2 m rug. Area not covered?', ['24 m²', '36 m²', '22 m²'], 0, '30 − 6.'],
      ['Cloth 2 m × 3 m. Lace round its edge?', ['10 m', '6 m', '5 m'], 0, '2 × (2 + 3).'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 13: solids
  'tb4b-c13-solids': [
    learn('so-what', 'Prisms and pyramids', [
      ['kai', 'A *prism*: two identical bases, joined by rectangles.', <Row key="a"><Solid kind="triPrism" size={7} /><Solid kind="cuboid" size={7} colour="#ffe08a" /></Row>, null, { top: true }],
      ['jessie', 'A *pyramid*: one base, triangles to a point.', <Row key="b"><Solid kind="sqPyramid" size={7} /><Solid kind="triPyramid" size={7} colour="#ffc0d0" /></Row>, null, { top: true, left: true }],
      ['pip', 'Count *faces*, *edges* and *vertices*.', <Table key="c" head={['solid', 'faces', 'edges', 'vertices']} rows={[['cuboid', 6, 12, 8], ['tri. prism', 5, 9, 6], ['sq. pyramid', 5, 8, 5]]} />, null, { top: true, wide: true }],
    ], { intro: 'A prism or pyramid is named after its *base*.', payoff: <span>A cube is a prism with all square faces.</span> }),
    quiz('so-chk', [
      ['Faces on a triangular prism?', ['5', '6', '9'], 0, '2 triangles + 3 rectangles.'],
      ['The side faces of a pyramid are …', ['rectangles', 'triangles', 'squares'], 1, 'They meet at the apex.'],
      ['A prism with a hexagon base is a …', ['hexagonal pyramid', 'hexagonal prism', 'cube'], 1, 'Named after the base.'],
    ]),
  ],
  'tb4b-c13-drawing': [
    learn('iso-how', 'Drawing on isometric dot paper', [
      ['kai', 'Dots in a *triangle pattern* make solids look 3-D.', <IsoDraw key="a" {...isoBox(1, 1, 1)} size={8} />, null, { top: true }],
      ['jessie', '*Vertical edges stay vertical*. Others slope.', <IsoDraw key="b" {...isoBox(2, 2, 2)} size={10} />, null, { top: true, left: true }],
      ['pip', 'A 3 × 2 × 1 cuboid: count dots on each edge.', <IsoDraw key="c" {...isoBox(3, 2, 1)} size={12} />],
    ], { intro: 'Join the dots with a *ruler*.' }),
    quiz('iso-chk', [
      ['On isometric paper, which edges stay straight up and down?', ['vertical edges', 'all edges', 'no edges'], 0, 'Look at the cube.'],
      ['Unit cubes in a 2 × 2 × 2 cube?', ['6', '8', '4'], 1, '2 layers of 4.'],
    ]),
  ],
  'tb4b-c13-nets': [
    learn('nt-what', 'Nets', [
      ['kai', 'A *net* folds up to make a solid.', <Row key="a"><NetFlat net="cuboid" size={1.1} /><Solid kind="cuboid" size={6} colour="#ffe08a" /></Row>, null, { top: true, wide: true }],
      ['jessie', 'A cube’s net has *6 squares*.', <NetFlat key="b" net="cross" size={1.5} />, null, { left: true }],
      ['pip', 'Pyramid: 1 square, 4 triangles. Prism: 2 triangles, 3 rectangles.', <Row key="c"><NetFlat net="pyramid" size={1.2} /><NetFlat net="prism" size={1.2} /></Row>, null, { top: true, wide: true }],
    ], { intro: 'Fold it in your head: no two faces may *overlap*.' }),
    oops('nt-wo', 'Not every 6 squares is a net', [
      ['bolt', '6 squares in a row makes a cube!', <NetFlat key="a" net="row" size={1} />, 'wrong'],
      ['pip', 'It folds round and *overlaps*. Try the cross.', <NetFlat key="b" net="cross" size={1.3} />, 'right', { left: true }],
    ], { intro: 'A cube has 4 faces round the middle and *1 top, 1 bottom*.' }),
    cheat('so-rem', 'Solids', [
      [<Solid key="a" kind="triPrism" size={5} />, '*Prism*: two identical bases'],
      [<Solid key="b" kind="sqPyramid" size={5} />, '*Pyramid*: triangles to a point'],
      [<NetFlat key="c" net="cross" size={0.8} />, '*Net*: folds into the solid'],
    ], 'Vertical edges stay vertical!'),
    quiz('nt-chk', [
      ['How many faces in the net of a cube?', ['4', '6', '8'], 1, 'A cube has 6 faces.'],
      ['2 triangles and 3 rectangles make a …', ['triangular prism', 'square pyramid', 'cuboid'], 0, 'Triangle bases.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 14: symmetry
  'tb4b-c14-lines': [
    learn('sy-what', 'Line symmetry', [
      ['kai', 'Fold it: do the halves *match exactly*?', <CellFig key="a" cells={TREE} cols={8} rows={6} colour={GREEN} />, null, { top: true }],
      ['jessie', 'The fold is the *line of symmetry*.', <CellFig key="b" cells={TREE} cols={8} rows={6} colour={GREEN} lines={[{ axis: 'v', at: 4 }]} />, null, { top: true, left: true }],
      ['pip', 'A square has *4* lines of symmetry.', <CellFig key="c" cells={[[0, 0], [1, 0], [0, 1], [1, 1]]} cols={2} rows={2} lines={[{ axis: 'v', at: 1 }, { axis: 'h', at: 1 }, { axis: 'd' }, { axis: 'a' }]} size={1.4} />],
    ], { intro: 'A line of symmetry can be *vertical*, *horizontal* or *slanting*.' }),
    oops('sy-wo', 'Equal halves are not always mirror halves', [
      ['bolt', 'A rectangle’s diagonal is a line of symmetry.', <CellFig key="a" cells={RECT6} cols={3} rows={2} lines={[{ axis: 'd' }]} size={0.9} />, 'wrong'],
      ['pip', 'The corners do not match. It has *2* lines.', <CellFig key="b" cells={RECT6} cols={3} rows={2} lines={[{ axis: 'v', at: 1.5 }, { axis: 'h', at: 1 }]} size={0.9} />, 'right', { left: true }],
    ], { intro: 'Test by *folding*, not by cutting in half.' }),
    truefalse('sy-tf', 'Is it a line of symmetry?', [
      ['The letter A has a vertical line of symmetry.', true, 'Its left and right halves match.'],
      ['The letter F has a line of symmetry.', false, 'No fold makes its halves match.'],
      ['A rectangle has 4 lines of symmetry.', false, 'Only 2: across and up-down.'],
    ]),
  ],
  'tb4b-c14-complete': [
    learn('sc-how', 'Completing a symmetric figure', [
      ['kai', 'Half is drawn. Draw the *mirror half*.', <CellFig key="a" cells={HALF_TREE} cols={8} rows={6} colour={GREEN} lines={[{ axis: 'v', at: 4 }]} />, null, { top: true }],
      ['jessie', 'Same distance from the line, *other side*.', <CellFig key="b" cells={HALF_TREE} cols={8} rows={6} colour={GREEN} lines={[{ axis: 'v', at: 4 }]} faded={mirror(HALF_TREE, 'v', 4)} />, null, { top: true, left: true }],
      ['pip', 'One square at a time. Done!', <CellFig key="c" cells={TREE} cols={8} rows={6} colour={GREEN} lines={[{ axis: 'v', at: 4 }]} />],
    ], { intro: 'Count squares *from the line*.', payoff: <span>same distance · other side · flipped</span> }),
    cheat('sym-rem', 'Symmetry', [
      [<CellFig key="a" cells={TREE} cols={8} rows={6} colour={GREEN} lines={[{ axis: 'v', at: 4 }]} size={0.5} />, 'Fold: halves *match exactly*'],
      [<Cap key="b">│ ─ ╲</Cap>, 'Vertical, horizontal or slanting'],
    ], 'Same distance, other side!'),
    quiz('sc-chk', [
      ['A square is 2 squares left of the line. Its partner?', ['2 squares right', '2 squares left', 'on the line'], 0, 'Same distance, other side.'],
      ['Lines of symmetry in an equilateral triangle?', ['1', '3', '0'], 1, 'One from each corner.'],
    ]),
  ],
}
