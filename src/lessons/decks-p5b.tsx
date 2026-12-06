import type { ReactNode } from 'react'
import type { Chapter, Deck } from './decks'
import { Story, Teach } from './scenes'
import { Quiz } from './comparing'
import { chapter, letsTry, s, section, tool } from './decks-tb'
import { ClaimVote } from './shapes'
import { AskAbout, type AskQ } from './b1b'
import { BarModel, BarProblem } from './p2'
import { opts } from './p3'
import { ReadLineGraph } from './p4'
import { DecDiv, DecMul, HundredGrid, PieChart, ReadPie } from './p4b'
import { Chain, MultiLine, ParkStrip, ParkingTool, PercentBar, PercentGrid, PercentTool, RateArrows, ShiftChart, type Tariff } from './p5'
import { DataBoard, Receipt } from './around'
import { CafeBill, FitApp, FxApp, FxBoard, Meter, Passbook, ParkingSign, Phone, PlanCards, Pump, SaleTag, ScaleLCD, SpinWin, StorageBar, UtilityBill } from './around5'

/**
 * Primary Mathematics Textbook 5B, chapters 7 to 9: Decimals, Rate and
 * Percentage. The book's maths in the book's order; the book's numbers in
 * the Let's Try decks; our own people, shops and prices everywhere else.
 */

const row = (children: ReactNode) => <div style={{ display: 'flex', gap: '1em', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>{children}</div>
const eq = (text: ReactNode) => <div className="lx-eq">{text}</div>
const w = (ask: ReactNode, answer: string | number, ...wrong: (string | number)[]): AskQ => ({ ask, options: opts(answer, ...wrong), answer })

export const P5_CHAPTERS_B: Chapter[] = [
  chapter(7, 'Decimals', 'pp. 1–28', [
    ['opener', 'Chapter Opener', 'p. 1'],
    ['mul10', 'Multiplying by 10, 100 and 1000', 'pp. 2–6'],
    ['multens', 'Multiplying by Tens, Hundreds and Thousands', 'pp. 7–8'],
    ['div10', 'Dividing by 10, 100 and 1000', 'pp. 9–13'],
    ['divtens', 'Dividing by Tens, Hundreds and Thousands', 'pp. 14–15'],
    ['convert', 'Converting Measurements', 'pp. 16–20'],
    ['word', 'Word Problems', 'pp. 21–26'],
    ['around', 'Mathematics Around Us', 'p. 27'],
    ['think', 'Thinking Aloud', 'p. 27'],
    ['learnt', 'What Have I Learnt?', 'p. 28'],
  ], '5B'),
  chapter(8, 'Rate', 'pp. 29–46', [
    ['opener', 'Chapter Opener', 'p. 29'],
    ['rate', 'Rate', 'pp. 30–38'],
    ['word', 'Word Problems', 'pp. 39–43'],
    ['around', 'Mathematics Around Us', 'pp. 44–45'],
    ['think', 'Thinking Aloud', 'p. 45'],
    ['learnt', 'What Have I Learnt?', 'p. 46'],
  ], '5B'),
  chapter(9, 'Percentage', 'pp. 47–68', [
    ['opener', 'Chapter Opener', 'p. 47'],
    ['percent', 'Per Cent', 'pp. 48–51'],
    ['convert', 'Conversions between Fractions, Decimals and Percentages', 'pp. 52–54'],
    ['part', 'Percentage Part of a Whole', 'pp. 55–58'],
    ['pie', 'Percentage in Pie Charts', 'pp. 59–61'],
    ['gst', 'GST, Discount and Annual Interest', 'pp. 62–65'],
    ['around', 'Mathematics Around Us', 'p. 66'],
    ['think', 'Thinking Aloud', 'p. 66'],
    ['learnt', 'What Have I Learnt?', 'pp. 67–68'],
  ], '5B'),
]

const [C7, C8, C9] = P5_CHAPTERS_B

// ===========================================================================
// Chapter 7: Decimals
// ===========================================================================

const KM_M = <MultiLine width={30} n={7} hi={[4, 6]} rows={[{ name: 'km', labels: ['0', '1', '2', '3', '4', '5', '6'] }, { name: 'm', labels: ['0', '1000', '2000', '3000', 'A', '5000', 'B'] }]} />
const L_ML = <MultiLine width={30} n={7} hi={[3, 5]} rows={[{ name: 'ℓ', labels: ['0', '0.5', '1', '1.5', '2', '2.5', '3'] }, { name: 'ml', labels: ['0', '500', '1000', 'C', '2000', 'D', '3000'] }]} />

const c7: Deck[] = [
  section(C7, 'opener', 'Ten exercise books cost $8. How much is one? Packs of 10, 100 and 1000 make us multiply and divide decimals.', { scene: 'market', sprites: ['book', 'coin'] }, [
    s('packs', 'Packs of 10, 100 and 1000', 'TB 5B p. 1', () => (
      <Story
        scene="market"
        cast={[{ who: 'ravi', x: 14 }, { who: 'jessie', x: 82, flip: true }]}
        lines={[
          { who: 'ravi', text: 'One exercise book costs *$0.80*. Ten of them cost *$8*.', show: <Chain start="$0.80" steps={[['× 10', '$8']]} /> },
          { who: 'jessie', text: 'A pack of *100* paper cups is *$3.90*. How much is one cup?', show: <Chain start="$3.90" steps={[['÷ 100', '$0.039']]} /> },
          { who: 'ravi', text: 'Less than 4 cents! And 1000 sheets of paper, each *0.1 mm* thick, make a stack *100 mm* tall.', show: <Chain start="0.1 mm" steps={[['× 1000', '100 mm']]} /> },
          { who: 'jessie', text: 'So we need to *multiply and divide decimals* by 10, 100 and 1000, and by tens, hundreds and thousands.', show: <ShiftChart start="1.25" presets={['1.25', '0.8', '3.9']} /> },
        ]}
      />
    )),
  ], 10),
  section(C7, 'mul10', 'Multiplying a decimal by 10, 100 or 1000 makes it 10, 100 or 1000 times as big: the digits move 1, 2 or 3 places to the left.', { scene: 'paper', sprites: ['star'] }, [
    s('recap', 'Recap: tenths and hundredths', 'TB 5B p. 2', () => <DecMul a="0.4" b={4} story="Multiply 0.4 by 4. 4 tenths × 4 = 16 tenths = 1 one and 6 tenths." />, ['0.3 × 3 = 0.9 and 0.03 × 3 = 0.09: tenths stay tenths; hundredths stay hundredths.']),
    s('teach', 'Times 10, 100 and 1000', 'TB 5B pp. 3–4', () => (
      <Teach
        title="Each digit moves to a place 10 times bigger"
        scene="sky"
        guide={{ who: 'bolt', text: '× 10: one place. × 100: two places. × 1000: three places.' }}
        cards={[
          { head: '0.3 × 10', body: '3 tenths × 10 = 3 ones', visual: <Chain start="0.3" steps={[['× 10', '3']]} /> },
          { head: '0.3 × 100 and × 1000', body: '3 tenths × 100 = 3 tens; 3 tenths × 1000 = 3 hundreds', visual: <Chain start="0.3" steps={[['× 100', '30'], ['× 10', '300']]} /> },
          { head: '1.25', body: '× 10 = 12.5 · × 100 = 125 · × 1000 = 1250', visual: <Chain start="1.25" steps={[['× 10', '12.5'], ['× 10', '125'], ['× 10', '1250']]} /> },
          { head: '2.002', body: '× 10 = 20.02 · × 100 = 200.2 · × 1000 = 2002', visual: <Chain start="2.002" steps={[['× 10', '20.02'], ['× 10', '200.2'], ['× 10', '2002']]} /> },
        ]}
      />
    )),
    s('shift', 'Watch the digits move', 'TB 5B pp. 4–5', () => <ShiftChart start="1.25" presets={['1.25', '0.3', '2.002', '0.41', '5.73']} intro={<>Multiply by 10, 100 and 1000. Where do the digits go?</>} />, ['The decimal point seems to move to the right. Really, the digits move to bigger places.']),
    s('talk', 'Patterns', 'TB 5B p. 5', () => <AskAbout tag="math talk" scene="paper" intro="0.3 × 10 = 3 · 1.25 × 100 = 125 · 2.002 × 1000 = 2002" visual={eq('0.41 × 10 · 0.41 × 100 · 0.41 × 1000')} qs={[w('0.41 × 10 = ?', '4.1', '0.410', '41'), w('0.41 × 100 = ?', '41', '4.1', '410'), w('0.41 × 1000 = ?', '410', '41', '4100'), w('When we multiply by 1000, the decimal point moves …', '3 places to the right', '3 places to the left', '1 place to the right')]} />),
  ]),
  section(C7, 'multens', 'Multiply by 20, 300 or 5000: multiply by 2, 3 or 5 first, then by 10, 100 or 1000.', { scene: 'paper', sprites: ['star'] }, [
    s('teach', 'Split the tens', 'TB 5B pp. 7–8', () => (
      <Teach
        title="20 = 2 × 10"
        scene="sky"
        guide={{ who: 'jessie', text: 'Multiply by the digit, then move the digits.' }}
        cards={[
          { head: '2.3 × 20', body: '= 2.3 × 2 × 10 = 4.6 × 10 = 46', visual: <Chain start="2.3" steps={[['× 2', '4.6'], ['× 10', '46']]} /> },
          { head: '3.12 × 30', body: '= 3.12 × 3 × 10 = 9.36 × 10 = 93.6. Or × 10 first: 31.2 × 3.', visual: <Chain start="3.12" steps={[['× 10', '31.2'], ['× 3', '93.6']]} /> },
          { head: '4.15 × 600', body: '= 4.15 × 6 × 100 = 24.9 × 100 = 2490', visual: <Chain start="4.15" steps={[['× 6', '24.9'], ['× 100', '2490']]} /> },
          { head: '8.25 × 5000', body: '= 8.25 × 5 × 1000 = 41.25 × 1000 = 41 250', visual: <Chain start="8.25" steps={[['× 5', '41.25'], ['× 1000', '41 250']]} /> },
        ]}
      />
    )),
    s('try', 'Find the product', 'TB 5B p. 8', () => <AskAbout tag="multiply by tens" scene="paper" intro="Split the tens, hundreds or thousands." visual={<Chain start="1.9" steps={[['× 2', '3.8'], ['× 100', '380']]} />} qs={[w('1.9 × 200 = ?', '380', '38', '3800'), w('3000 × 5.7 = ?', '17 100', '1710', '171 000'), w('0.25 × 40 = ?', '10', '1', '100'), w('A dozen eggs cost $3.85. What do 30 trays of a dozen cost?', '$115.50', '$11.55', '$1155')]} />),
  ]),
  section(C7, 'div10', 'Dividing by 10, 100 or 1000 makes a number 10, 100 or 1000 times smaller: the digits move 1, 2 or 3 places to the right.', { scene: 'paper', sprites: ['star'] }, [
    s('recap', 'Recap: share the tenths', 'TB 5B p. 9', () => <DecDiv a="1.5" b={3} story="Divide 1.5 by 3. 1 one = 10 tenths, so 1.5 = 15 tenths; 15 tenths ÷ 3 = 5 tenths." />),
    s('teach', 'Divided by 10, 100 and 1000', 'TB 5B pp. 10–12', () => (
      <Teach
        title="Each digit moves to a place 10 times smaller"
        scene="sky"
        guide={{ who: 'pip', text: 'Fill empty places after the point with zeros: 0.013.' }}
        cards={[
          { head: '6 ÷ 10, 100, 1000', body: '6 ones become 6 tenths, 6 hundredths, 6 thousandths.', visual: <Chain start="6" steps={[['÷ 10', '0.6'], ['÷ 10', '0.06'], ['÷ 10', '0.006']]} /> },
          { head: '12.4', body: '÷ 10 = 1.24 · ÷ 100 = 0.124', visual: <Chain start="12.4" steps={[['÷ 10', '1.24'], ['÷ 10', '0.124']]} /> },
          { head: '1.3', body: '÷ 10 = 0.13 · ÷ 100 = 0.013', visual: <Chain start="1.3" steps={[['÷ 10', '0.13'], ['÷ 10', '0.013']]} /> },
          { head: '25 ÷ 1000', body: 'Three places to the left: 0.025', visual: <Chain start="25" steps={[['÷ 1000', '0.025']]} /> },
        ]}
      />
    )),
    s('shift', 'Watch the digits move back', 'TB 5B p. 12', () => <ShiftChart start="12.4" presets={['6', '12.4', '1.3', '25', '146']} intro={<>Divide by 10, 100 and 1000. Which way do the digits go?</>} />),
    s('talk', 'Patterns', 'TB 5B p. 13', () => <AskAbout tag="math talk" scene="paper" intro="6 ÷ 1000 = 0.006 · 25 ÷ 1000 = 0.025 · 146 ÷ 1000 = 0.146" visual={eq('the decimal point moves to the left')} qs={[w('146 ÷ 100 = ?', '1.46', '14.6', '0.146'), w('0.9 ÷ 10 = ?', '0.09', '0.9', '9'), w('A pack of 100 paper cups costs $3.90. What is one cup?', '$0.039', '$0.39', '$0.0039')]} />),
  ]),
  section(C7, 'divtens', 'Divide by 30, 400 or 8000: divide by 3, 4 or 8, then by 10, 100 or 1000.', { scene: 'paper', sprites: ['star'] }, [
    s('teach', 'Split the divisor', 'TB 5B pp. 14–15', () => (
      <Teach
        title="30 = 3 × 10"
        scene="sky"
        guide={{ who: 'bolt', text: 'Either order works. Choose the easier one.' }}
        cards={[
          { head: '6.3 ÷ 30', body: '= 6.3 ÷ 3 ÷ 10 = 2.1 ÷ 10 = 0.21', visual: <Chain start="6.3" steps={[['÷ 3', '2.1'], ['÷ 10', '0.21']]} /> },
          { head: '8.16 ÷ 20', body: '÷ 10 first: 0.816 ÷ 2 = 0.408', visual: <Chain start="8.16" steps={[['÷ 10', '0.816'], ['÷ 2', '0.408']]} /> },
          { head: '72 ÷ 600', body: '= 72 ÷ 6 ÷ 100 = 12 ÷ 100 = 0.12', visual: <Chain start="72" steps={[['÷ 6', '12'], ['÷ 100', '0.12']]} /> },
          { head: '208 ÷ 8000', body: '= 208 ÷ 8 ÷ 1000 = 26 ÷ 1000 = 0.026', visual: <Chain start="208" steps={[['÷ 8', '26'], ['÷ 1000', '0.026']]} /> },
        ]}
      />
    )),
    s('try', 'Find the quotient', 'TB 5B p. 15', () => <AskAbout tag="divide by tens" scene="paper" intro="Split the divisor." visual={<Chain start="100.4" steps={[['÷ 4', '25.1'], ['÷ 100', '0.251']]} />} qs={[w('100.4 ÷ 400 = ?', '0.251', '2.51', '0.0251'), w('5.6 ÷ 70 = ?', '0.08', '0.8', '0.008'), w('A 5-cm stack of 500 sheets of paper. How thick is one sheet?', '0.01 cm', '0.1 cm', '0.001 cm'), w('0.01 cm = ? mm', '0.1 mm', '1 mm', '0.001 mm')]} />),
  ]),
  section(C7, 'convert', 'Converting measurements: × 100 or × 1000 to the smaller unit, ÷ 100 or ÷ 1000 to the bigger one.', { scene: 'market', sprites: ['pencil'] }, [
    s('recap', 'Recap: compound units', 'TB 5B p. 16', () => <AskAbout tag="recap" scene="paper" intro="1 m = 100 cm · 1 km = 1000 m · 1 kg = 1000 g · 1 ℓ = 1000 ml" visual={eq('3 m 28 cm = 300 cm + 28 cm')} qs={[w('3 m 28 cm = ? cm', '328 cm', '3028 cm', '32.8 cm'), w('4008 m = ?', '4 km 8 m', '4 km 80 m', '40 km 8 m'), w('5 kg 82 g = ? g', '5082 g', '5820 g', '582 g'), w('4625 ml = ?', '4 ℓ 625 ml', '46 ℓ 25 ml', '4 ℓ 62 ml')]} />),
    s('down', 'To the smaller unit', 'TB 5B pp. 17–18', () => (
      <Teach
        title="Bigger unit → smaller unit: multiply"
        scene="sky"
        guide={{ who: 'jessie', text: 'More of the small units: the number gets bigger.' }}
        cards={[
          { head: 'm → cm', body: '0.9 m = 0.9 × 100 cm = 90 cm', visual: <Chain start="0.9 m" steps={[['× 100', '90 cm']]} /> },
          { head: 'km → m', body: '5.64 km = 5.64 × 1000 m = 5640 m', visual: <Chain start="5.64 km" steps={[['× 1000', '5640 m']]} /> },
          { head: 'kg → g, ℓ → ml', body: '19.3 kg = 19 300 g · 8.314 ℓ = 8314 ml', visual: <Chain start="8.314 ℓ" steps={[['× 1000', '8314 ml']]} /> },
          { head: 'into two units', body: '14.085 km = 14 km + 0.085 km = 14 km 85 m', visual: eq('14.085 km = 14 km 85 m') },
        ]}
      />
    )),
    s('line', 'On a number line', 'TB 5B p. 18', () => <AskAbout tag="number line" scene="paper" intro="Two scales on one line." visual={(qi) => (qi < 2 ? KM_M : L_ML)} qs={[w('What is A?', '4000 m', '400 m', '4 m'), w('What is B?', '6000 m', '5100 m', '600 m'), w('What is C?', '1500 ml', '1050 ml', '150 ml'), w('What is D?', '2500 ml', '2050 ml', '3500 ml')]} />),
    s('up', 'To the bigger unit', 'TB 5B pp. 19–20', () => (
      <Teach
        title="Smaller unit → bigger unit: divide"
        scene="sky"
        guide={{ who: 'bolt', text: 'Fewer of the big units: the number gets smaller.' }}
        cards={[
          { head: 'cm → m', body: '78 cm = (78 ÷ 100) m = 0.78 m · 5 cm = 0.05 m', visual: <Chain start="78 cm" steps={[['÷ 100', '0.78 m']]} /> },
          { head: 'm → km', body: '60 m = 0.06 km · 1132 m = 1.132 km', visual: <Chain start="1132 m" steps={[['÷ 1000', '1.132 km']]} /> },
          { head: 'g → kg, ml → ℓ', body: '64 g = 0.064 kg · 509 ml = 0.509 ℓ', visual: <Chain start="64 g" steps={[['÷ 1000', '0.064 kg']]} /> },
          { head: 'from two units', body: '39 km 548 m = 39 km + 0.548 km = 39.548 km · 1 ℓ 7 ml = 1.007 ℓ', visual: eq('1 ℓ 7 ml = 1.007 ℓ') },
        ]}
      />
    )),
    s('quiz', 'Convert', 'TB 5B p. 20', () => <AskAbout tag="converting measurements" scene="market" intro="Multiply or divide?" visual={eq('× to the small unit · ÷ to the big unit')} qs={[w('630 cm = ? m', '6.3 m', '63 m', '0.63 m'), w('A marathon is 42.195 km. How many metres?', '42 195 m', '4219.5 m', '421 950 m'), w('A bag of rice is 2 kg 50 g. In kilograms?', '2.05 kg', '2.5 kg', '2.005 kg'), w('A bottle of water is 1.5 ℓ. How many 250-ml cups does it fill?', 6, 4, 60)]} />),
  ], 25),
  section(C7, 'word', 'Word problems with decimals and measures: put both quantities in the same unit first.', { scene: 'market', sprites: ['bag', 'coin'] }, [
    s('rice', 'Rice and flour', 'TB 5B p. 21', () => <AskAbout tag="word problem" scene="market" intro="A packet of rice is 2.5 kg. A packet of flour is 820 g. Find the mass of 3 packets of rice and 5 packets of flour, in kilograms." visual={row(<><Chain start="2.5 kg" steps={[['× 3', '7.5 kg']]} /><Chain start="820 g" steps={[['× 5', '4100 g'], ['÷ 1000', '4.1 kg']]} /></>)} qs={[w('What do 3 packets of rice weigh?', '7.5 kg', '75 kg', '5.5 kg'), w('What do 5 packets of flour weigh, in kilograms?', '4.1 kg', '41 kg', '0.41 kg'), w('What is the total mass?', '11.6 kg', '4107.5 kg', '8.32 kg')]} />, ['Same units before adding: 7.5 kg + 4100 g makes no sense until 4100 g becomes 4.1 kg.']),
    s('cable', 'Cable cut into pieces', 'TB 5B p. 21', () => <AskAbout tag="word problem" scene="field" intro="An electrician had 150 m of cable. She used 73.6 m and cut the rest into 40 equal pieces. How long was each piece, in centimetres?" visual={<BarModel rows={[{ name: 'cable', parts: [{ v: 'used 73.6 m', w: 49 }, { v: '40 pieces', w: 51, tone: 1 }] }]} total={{ v: '150 m' }} />} qs={[w('How much cable was left?', '76.4 m', '86.4 m', '223.6 m'), w('Estimate: 80 m ÷ 40 ≈ ?', '2 m', '20 m', '0.2 m'), w('76.4 m ÷ 40 = ?', '1.91 m', '19.1 m', '0.191 m'), w('In centimetres?', '191 cm', '19.1 cm', '1910 cm')]} />),
    s('field', 'Perimeter from area', 'TB 5B p. 22', () => <AskAbout tag="word problem" scene="field" intro="A rectangular field has an area of 112.8 m² and a length of 16 m." visual={<BarModel rows={[{ name: 'field', parts: [{ v: '112.8 m²', w: 16 }] }]} />} qs={[w('Breadth = 112.8 ÷ 16 = ?', '7.05 m', '70.5 m', '7.5 m'), w('Length + breadth = ?', '23.05 m', '23.5 m', '128.8 m'), w('What is the perimeter?', '46.1 m', '23.05 m', '46.01 m')]} />),
    s('dispenser', 'The water dispenser', 'TB 5B p. 22', () => <AskAbout tag="word problem" scene="class" intro="A water dispenser had 5 ℓ of water. Yusuf filled 11 cups with 150 ml each. How much was left, in litres?" visual={<Chain start="150 ml" steps={[['× 11', '1650 ml']]} />} qs={[w('5 ℓ = ? ml', '5000 ml', '500 ml', '50 ml'), w('How much was left in millilitres?', '3350 ml', '3500 ml', '4850 ml'), w('In litres?', '3.35 ℓ', '33.5 ℓ', '3.035 ℓ')]} />),
    s('pens', 'Pens and storybooks', 'TB 5B p. 23', () => <BarProblem scene="market" text="3 identical pens and 3 identical storybooks cost $46.80. Each pen costs $3.10 less than each storybook. How much does a storybook cost?" model={<BarModel unit="$" rows={[{ name: 'pens', parts: [{ v: 'pen', w: 2 }, { v: 'pen', w: 2 }, { v: 'pen', w: 2 }] }, { name: 'books', parts: [{ v: 'book', w: 2 }, { v: 'book', w: 2 }, { v: 'book', w: 2 }] }]} total={{ v: '$46.80' }} />} qs={[w('Add $3.10 to each pen: 3 × $3.10 = ?', '$9.30', '$3.10', '$6.20'), w('6 storybooks would cost $46.80 + $9.30 = ?', '$56.10', '$37.50', '$55.10'), w('How much does a storybook cost?', '$9.35', '$6.25', '$7.80')]} />, ['Or take away: 6 pens cost $46.80 − $9.30 = $37.50, so a pen costs $6.25 and a book $6.25 + $3.10 = $9.35.']),
    s('fish', 'Fish and prawns', 'TB 5B p. 24', () => <AskAbout tag="word problem" scene="market" intro="At the wet market, fish is $1.20 per 100 g and prawns are $9 per kilogram. Mdm Halimah buys 2.4 kg of fish and 3 kg of prawns." visual={<ScaleLCD item="fish" weight="2.400" per="12.00" total="?" />} qs={[w('100 g × 10 = 1 kg, so 1 kg of fish costs …', '$12', '$1.20', '$120'), w('2.4 kg of fish = $12 × 2.4 = ?', '$28.80', '$2.88', '$14.40'), w('Another way: 2400 g is 24 × 100 g. $1.20 × 24 = ?', '$28.80', '$24.20', '$2.88'), w('How much does she pay altogether?', '$55.80', '$37.80', '$28.80')]} />),
    s('beans', 'Beans and sugar', 'TB 5B p. 25', () => <BarProblem scene="kitchen" text="3 bags of beans and 4 bags of sugar weigh 6.95 kg. A bag of beans and a bag of sugar weigh 2.05 kg. What do 2 bags of beans weigh?" model={<BarModel rows={[{ name: 'beans', parts: [{ v: 'beans' }, { v: 'beans' }, { v: 'beans' }] }, { name: 'sugar', parts: [{ v: 'sugar' }, { v: 'sugar' }, { v: 'sugar' }, { v: 'sugar', tone: 1 }] }]} total={{ v: '6.95 kg' }} />} qs={[w('3 pairs (beans + sugar) weigh 3 × 2.05 kg = ?', '6.15 kg', '6.05 kg', '4.1 kg'), w('So 1 bag of sugar weighs …', '0.8 kg', '0.9 kg', '1.25 kg'), w('1 bag of beans weighs …', '1.25 kg', '0.8 kg', '1.05 kg'), w('2 bags of beans weigh …', '2.5 kg', '1.6 kg', '2.05 kg')]} />),
  ], 30),
  section(C7, 'around', 'Spin-and-win coins, a petrol pump, a bag of coins and a marathon: × and ÷ by 10, 100 and 1000 everywhere.', { scene: 'market', sprites: ['coin'] }, [
    s('spin', 'Spin and win', 'TB 5B p. 27', () => <AskAbout tag="mathematics around us" scene="market" intro="A shopping app lets you spin a wheel after you pay. You win that many coins for each dollar spent." visual={<SpinWin spent={8.45} multiplier="× 200" />} qs={[w('Kai spent $8.45 and won × 200. How many coins? (8.45 × 200)', '1690', '169', '16 900'), w('If he had landed on × 1000?', '8450', '845', '84 500'), w('100 coins are worth $1. What are 1690 coins worth?', '$16.90', '$1.69', '$169'), w('Is the app giving back more than he spent?', 'Yes: $16.90 back on $8.45', 'No')]} />, ['Real apps give far less: often 1 coin per dollar. Read the fine print!']),
    s('pump', 'At the petrol kiosk', 'TB 5B p. 27', () => <AskAbout tag="mathematics around us" scene="rail" intro="The pump shows the price for each litre of petrol." visual={<Pump litres="40.00" price={2.85} amount="?" grade="95" />} qs={[w('What do 40 litres cost? (2.85 × 40)', '$114', '$11.40', '$1140'), w('And 20 litres?', '$57', '$5.70', '$114'), w('A taxi company buys 1000 litres. What does it pay?', '$2850', '$285', '$28 500'), w('$28.50 buys how many litres?', '10 litres', '100 litres', '1 litre')]} />),
    s('coins', 'A bag of 50-cent coins', 'TB 5B p. 27', () => <AskAbout tag="mathematics around us" scene="market" intro="A 50-cent coin has a mass of about 6.56 g. A shop takes its coins to the bank." visual={<DataBoard title="Coin deposit slip" sub="50-cent coins" head={['bag', 'coins', 'mass']} rows={[['small', '100', '?'], ['large', '1000', '?']]} foot="coins are counted by weighing" />} qs={[w('What is the mass of 100 coins?', '656 g', '65.6 g', '6560 g'), w('What is the mass of 1000 coins, in kilograms?', '6.56 kg', '65.6 kg', '0.656 kg'), w('How much money is in the large bag?', '$500', '$50', '$5000'), w('A bag of coins weighs 3.28 kg. How many coins? (3280 g ÷ 6.56 g)', '500', '50', '5000')]} />, ['Banks really do count coins by weighing them.']),
    s('run', 'Kilometres and metres', 'TB 5B p. 27', () => <AskAbout tag="mathematics around us" scene="park" intro="A running app records Jessie’s evening run." visual={<FitApp bpm={142} steps={4200} km="3.42" mins={24} kcal={210} />} qs={[w('How many metres did she run?', '3420 m', '342 m', '34 200 m'), w('One lap of the track is 400 m. About how many laps?', '8.55', '85.5', '0.855'), w('The marathon is 42.195 km. How many metres is that?', '42 195 m', '4219.5 m', '421 950 m')]} />),
  ]),
  section(C7, 'think', 'Many ways to make the same number.', { scene: 'class', sprites: ['dice'] }, [
    s('which', 'Which give 4.3?', 'TB 5B p. 27', () => <AskAbout tag="thinking aloud" scene="class" intro="Four friends try to make 4.3." visual={eq('430 ÷ 10 · 0.43 × 10 · 4300 ÷ 1000 · 0.043 × 100')} qs={[w('430 ÷ 10 = ?', '43', '4.3', '0.43'), w('0.43 × 10 = ?', '4.3', '43', '0.043'), w('4300 ÷ 1000 = ?', '4.3', '43', '0.43'), w('Which one does NOT make 4.3?', '430 ÷ 10', '0.043 × 100', '4300 ÷ 1000')]} />),
    s('vote', 'Do you agree?', 'TB 5B p. 27', () => <ClaimVote prompt={<>To find <b>2.5 × 100</b>, Kai adds two zeros.</>} visual={eq('2.5 × 100 = ?')} claims={[{ who: 'ravi', text: '× 100 means add two zeros: 2.500.', right: false }, { who: 'jessie', text: 'Each digit moves two places to the left: 250.', right: true }]} why="Adding zeros after a decimal does not change it: 2.500 = 2.5. Multiplying by 100 moves each digit 2 places: 250." />),
  ]),
  section(C7, 'learnt', 'Multiplying and dividing decimals by 10, 100, 1000 and their multiples; converting measurements.', { scene: 'space', sprites: ['trophy'] }, [
    s('learnt', 'What Have I Learnt?', 'TB 5B p. 28', () => (
      <Teach
        title="What have I learnt?"
        scene="space"
        guide={{ who: 'pip', text: 'Right to multiply, left to divide.' }}
        cards={[
          { head: '× 10, 100, 1000', body: '1.234 → 12.34 → 123.4 → 1234', visual: <Chain start="1.234" steps={[['× 10', '12.34'], ['× 10', '123.4'], ['× 10', '1234']]} /> },
          { head: '÷ 10, 100, 1000', body: '5678 → 567.8 → 56.78 → 5.678', visual: <Chain start="5678" steps={[['÷ 10', '567.8'], ['÷ 10', '56.78'], ['÷ 10', '5.678']]} /> },
          { head: 'to smaller units', body: '6.1 m = 610 cm · 8.2 km = 8200 m · 4.32 kg = 4320 g', visual: eq('× 100 or × 1000') },
          { head: 'to bigger units', body: '17 cm = 0.17 m · 945 g = 0.945 kg · 2 km 561 m = 2.561 km', visual: eq('÷ 100 or ÷ 1000') },
        ]}
      />
    )),
    s('review', 'Review', 'TB 5B p. 28 · review', () => (
      <Quiz
        title="review"
        qs={[
          { prompt: '0.076 × 1000 = ?', visual: eq('three places'), options: ['76', '7.6', '760'], answer: '76' },
          { prompt: '9.6 ÷ 30 = ?', visual: eq('÷ 3, then ÷ 10'), options: ['0.32', '3.2', '0.032'], answer: '0.32' },
          { prompt: '7503 ml = ? ℓ', visual: eq('÷ 1000'), options: ['7.503 ℓ', '75.03 ℓ', '7.53 ℓ'], answer: '7.503 ℓ' },
          { prompt: '3 kg 40 g = ? kg', visual: eq('40 g = 0.04 kg'), options: ['3.04 kg', '3.4 kg', '3.004 kg'], answer: '3.04 kg' },
        ]}
      />
    )),
  ]),
]

const c7Tries: Deck[] = [
  letsTry(C7, 1, 'mul10', '6', 'Multiply by 10, 100, 1000', { scene: 'paper', sprites: ['star'] },
    [s('a', 'Let’s Try 1', 'TB 5B p. 6', () => <AskAbout tag="multiply" scene="paper" intro="Multiply." visual={eq('move the digits to the left')} qs={[w('1.64 × 10', '16.4', '164', '1.640'), w('0.518 × 10', '5.18', '51.8', '0.5180'), w('1.8 × 100', '180', '18', '1.800'), w('40.94 × 100', '4094', '409.4', '40 940'), w('5.73 × 1000', '5730', '573', '57 300'), w('24.012 × 1000', '24 012', '2401.2', '240 120')]} />)],
    [s('m1', 'shift', 'more', () => <ShiftChart start="0.518" presets={['0.518', '40.94', '24.012']} />)]),
  letsTry(C7, 2, 'multens', '8', 'Multiply by tens', { scene: 'paper', sprites: ['star'] },
    [s('a', 'Let’s Try 2', 'TB 5B p. 8', () => <AskAbout tag="multiply by tens" scene="paper" intro="Multiply." visual={eq('× digit, then × 10, 100 or 1000')} qs={[w('0.63 × 20', '12.6', '1.26', '126'), w('5.1 × 40', '204', '20.4', '2040'), w('50 × 1.028', '51.4', '5.14', '514'), w('0.732 × 300', '219.6', '21.96', '2196'), w('2.9 × 400', '1160', '116', '11 600'), w('800 × 67.08', '53 664', '5366.4', '536 640'), w('0.054 × 6000', '324', '32.4', '3240'), w('12.52 × 7000', '87 640', '8764', '876 400')]} />)],
    [s('m1', 'more', 'more', () => <AskAbout tag="multiply by tens" scene="market" intro="Prices from a wholesale shop." visual={eq('$0.45 each · $1.25 each')} qs={[w('60 pencils at $0.45 each', '$27', '$2.70', '$270'), w('300 erasers at $1.25 each', '$375', '$37.50', '$3750')]} />)]),
  letsTry(C7, 3, 'div10', '13', 'Divide by 10, 100, 1000', { scene: 'paper', sprites: ['star'] },
    [s('a', 'Let’s Try 3', 'TB 5B p. 13', () => <AskAbout tag="divide" scene="paper" intro="Divide." visual={eq('move the digits to the right')} qs={[w('45 ÷ 10', '4.5', '0.45', '450'), w('14.8 ÷ 10', '1.48', '148', '0.148'), w('0.9 ÷ 10', '0.09', '0.9', '9'), w('24 ÷ 100', '0.24', '2.4', '0.024'), w('54.3 ÷ 100', '0.543', '5.43', '0.0543'), w('4 ÷ 1000', '0.004', '0.04', '0.4'), w('567 ÷ 1000', '0.567', '5.67', '0.0567')]} />)],
    [s('m1', 'shift', 'more', () => <ShiftChart start="54.3" presets={['54.3', '0.9', '567']} />)]),
  letsTry(C7, 4, 'divtens', '15', 'Divide by tens', { scene: 'paper', sprites: ['star'] },
    [s('a', 'Let’s Try 4', 'TB 5B p. 15', () => <AskAbout tag="divide by tens" scene="paper" intro="Divide." visual={eq('÷ digit, then ÷ 10, 100 or 1000')} qs={[w('188 ÷ 40', '4.7', '47', '0.47'), w('6 ÷ 200', '0.03', '0.3', '0.003'), w('3264 ÷ 600', '5.44', '54.4', '0.544'), w('0.64 ÷ 20', '0.032', '0.32', '0.0032'), w('4.32 ÷ 60', '0.072', '0.72', '0.0072'), w('1.5 ÷ 300', '0.005', '0.05', '0.5'), w('84 ÷ 2000', '0.042', '0.42', '0.0042'), w('9084 ÷ 3000', '3.028', '30.28', '0.3028')]} />)],
    [s('m1', 'more', 'more', () => <AskAbout tag="divide by tens" scene="market" intro="Unit prices." visual={eq('total ÷ how many')} qs={[w('A carton of 40 boxes of tissue costs $58. One box?', '$1.45', '$14.50', '$0.145'), w('A pack of 200 drinking straws costs $3. One straw?', '$0.015', '$0.15', '$0.0015')]} />)]),
  letsTry(C7, 5, 'convert', '18', 'To the smaller unit', { scene: 'market', sprites: ['pencil'] },
    [s('a', 'Let’s Try 5', 'TB 5B p. 18', () => <AskAbout tag="converting" scene="market" intro="Convert." visual={eq('× 100 or × 1000')} qs={[w('0.54 m', '54 cm', '5.4 cm', '540 cm'), w('12.06 km', '12 060 m', '12 600 m', '1206 m'), w('6.9 ℓ', '6900 ml', '690 ml', '6090 ml'), w('30.85 kg', '30 850 g', '30 085 g', '3085 g'), w('1.35 m', '1 m 35 cm', '1 m 3 cm', '13 m 5 cm'), w('30.08 km', '30 km 80 m', '30 km 8 m', '30 km 800 m'), w('2.14 kg', '2 kg 140 g', '2 kg 14 g', '21 kg 4 g'), w('48.729 ℓ', '48 ℓ 729 ml', '48 ℓ 72 ml', '487 ℓ 29 ml')]} />)],
    [s('m1', 'line', 'more', () => <AskAbout tag="number line" scene="paper" intro="Read the line." visual={KM_M} qs={[w('A', '4000 m', '400 m', '4500 m'), w('B', '6000 m', '5100 m', '600 m')]} />)]),
  letsTry(C7, 6, 'convert', '20', 'To the bigger unit', { scene: 'market', sprites: ['pencil'] },
    [s('a', 'Let’s Try 6', 'TB 5B p. 20', () => <AskAbout tag="converting" scene="market" intro="Convert." visual={eq('÷ 100 or ÷ 1000')} qs={[w('65 m = ? km', '0.065 km', '0.65 km', '6.5 km'), w('476 cm = ? m', '4.76 m', '47.6 m', '0.476 m'), w('7098 ml = ? ℓ', '7.098 ℓ', '70.98 ℓ', '7.98 ℓ'), w('901 g = ? kg', '0.901 kg', '9.01 kg', '0.91 kg'), w('2 m 3 cm = ? m', '2.03 m', '2.3 m', '2.003 m'), w('18 ℓ 25 ml = ? ℓ', '18.025 ℓ', '18.25 ℓ', '18.0025 ℓ'), w('7 kg 472 g = ? kg', '7.472 kg', '74.72 kg', '7.0472 kg'), w('9 km 6 m = ? km', '9.006 km', '9.06 km', '9.6 km')]} />)],
    [s('m1', 'line', 'more', () => <AskAbout tag="number line" scene="paper" intro="Read the line." visual={L_ML} qs={[w('C', '1500 ml', '1050 ml', '150 ml'), w('D', '2500 ml', '2050 ml', '250 ml')]} />)]),
  letsTry(C7, 7, 'word', '26', 'Word problems', { scene: 'market', sprites: ['coin'] },
    [
      s('a', 'Let’s Try 7(a)–(c)', 'TB 5B p. 26', () => <AskAbout tag="word problems" scene="market" intro="Solve." visual={<BarModel rows={[{ name: 'photo', parts: [{ v: 'length', w: 3 }, { v: 'breadth', w: 1, tone: 1 }] }]} />} qs={[w('5.1 kg of beads and 2.34 kg more, packed equally into 8 packets. Grams in each?', '930 g', '93 g', '9300 g'), w('9 pencils cost $13.05 and 6 glue sticks cost $12.90. What do 2 pencils and 3 glue sticks cost?', '$9.35', '$8.75', '$7.25'), w('A rectangular photo has a perimeter of 56.8 cm. Its length is 3 times its breadth. What is the length?', '21.3 cm', '7.1 cm', '42.6 cm')]} />),
      s('b', 'Let’s Try 7(d)–(f)', 'TB 5B p. 26', () => <AskAbout tag="word problems" scene="market" intro="Solve." visual={<BarModel rows={[{ name: 'at first', parts: [{ v: '1 unit' }] }, { name: 'end', parts: [{ v: '1 unit' }, { v: '1 unit' }, { v: '1 unit' }, { v: '1 unit' }, { v: '1 unit' }] }]} />} qs={[w('A suitcase, a school bag and a haversack cost $189.30. The suitcase costs $105.90 more than the school bag and 4 times as much as the haversack. What does the school bag cost?', '$25.30', '$32.80', '$131.20'), w('4 cups of juice and 5 glasses of water: 3440 ml. 2 cups and 2 glasses: 1530 ml. What is 1 cup and 2 glasses, in litres?', '1.145 ℓ', '0.765 ℓ', '1.53 ℓ'), w('Two friends had the same length of ribbon. One bought 90 cm more; the other gave away 24 cm. Then the first had 5 times as much as the second. How long was each ribbon at first?', '52.5 cm', '28.5 cm', '142.5 cm')]} />),
    ],
    [s('m1', 'more', 'more', () => <BarProblem scene="kitchen" text="A jug holds 1.8 ℓ of soya milk. 6 cups of 175 ml are poured out. How much is left, in litres?" model={<BarModel rows={[{ name: 'jug', parts: [{ v: '6 cups', w: 6, tone: 1 }, { v: 'left', w: 4 }] }]} total={{ v: '1.8 ℓ' }} />} qs={[w('How much is poured out?', '1050 ml', '1.05 ml', '105 ml'), w('How much is left?', '0.75 ℓ', '7.5 ℓ', '0.075 ℓ')]} />)]),
]

const c7Tools: Deck[] = [
  tool(C7, 'p5-shift-dec', 'Move the digits', 'Multiply or divide a decimal by 10, 100 and 1000 and watch the digits slide.', 'mul10', 'paper', ['star'], () => <ShiftChart start="1.25" />),
]

// ===========================================================================
// Chapter 8: Rate
// ===========================================================================

const CARPARK: Tariff = { first: 2.2, next: 1.2, block: 30 }
const MALL: Tariff = { first: 2.3, next: 1, block: 30 }

const c8: Deck[] = [
  section(C8, 'opener', 'A photocopier that prints 50 copies a minute; typing 80 words a minute: rate tells us how much happens in each unit of time.', { scene: 'class', sprites: ['rocket', 'book'] }, [
    s('copier', 'Per minute', 'TB 5B p. 29', () => (
      <Story
        scene="class"
        cast={[{ who: 'pip', x: 14 }, { who: 'bolt', x: 82, flip: true }]}
        lines={[
          { who: 'pip', text: 'The school photocopier prints *50 copies per minute*.', show: <RateArrows heads={['time', 'copies']} rows={[['1 min', '50']]} ops={[]} /> },
          { who: 'bolt', text: 'So in *5 minutes* it prints 5 × 50 = *250 copies*.', show: <RateArrows heads={['time', 'copies']} rows={[['1 min', '50'], ['5 min', '250']]} ops={['× 5']} ask={1} /> },
          { who: 'pip', text: 'I type about *80 words per minute*. My essay of 400 words takes …', show: <RateArrows heads={['words', 'time']} rows={[['80 words', '1 min'], ['400 words', '? min']]} ops={['× 5']} ask={1} /> },
          { who: 'bolt', text: '*5 minutes*! “Per” means “for every”. That is a *rate*.', show: eq('50 copies per minute · 80 words per minute') },
        ]}
      />
    )),
  ], 10),
  section(C8, 'rate', 'Rate is an amount for each unit: pages per minute, dollars per hour, litres per minute. Find the rate first, then scale up or down.', { scene: 'class', sprites: ['rocket'] }, [
    s('find', 'Finding the rate', 'TB 5B pp. 30–31', () => (
      <Teach
        title="Divide both sides by the same number"
        scene="sky"
        guide={{ who: 'jessie', text: 'Bring it down to 1 minute, 1 hour or 1 of anything.' }}
        cards={[
          { head: 'photocopier', body: '300 pages in 5 min → 60 pages per minute', visual: <RateArrows rows={[['5 min', '300 pages'], ['1 min', '60 pages']]} ops={['÷ 5']} ask={1} /> },
          { head: 'robot', body: '20 m in 4 min → 5 m per minute', visual: <RateArrows rows={[['4 min', '20 m'], ['1 min', '5 m']]} ops={['÷ 4']} ask={1} /> },
          { head: 'pay', body: '$75 for 5 hours → $15 per hour', visual: <RateArrows rows={[['5 h', '$75'], ['1 h', '$15']]} ops={['÷ 5']} ask={1} /> },
          { head: 'dripping tap', body: '12 ℓ in 6 hours → 2 ℓ per hour', visual: <RateArrows rows={[['6 h', '12 ℓ'], ['1 h', '2 ℓ']]} ops={['÷ 6']} ask={1} /> },
        ]}
      />
    )),
    s('graph', 'A rate on a line graph', 'TB 5B p. 32', () => <ReadLineGraph scene="class" intro="Water collected from a dripping tap." graph={{ title: 'Water collected from a dripping tap', cats: ['0', '1', '2', '3', '4', '5', '6'], values: [0, 2, 4, 6, 8, 10, 12], step: 2, axis: 'Volume of water (ℓ)', catAxis: 'Time (h)' }} qs={[w('How much water was collected in 1 hour?', '2 ℓ', '1 ℓ', '12 ℓ'), w('How much in 4 hours?', '8 ℓ', '4 ℓ', '6 ℓ'), w('At this rate, how much in a whole day of 24 hours?', '48 ℓ', '24 ℓ', '12 ℓ'), w('Why is the graph a straight line?', 'The same amount drips every hour', 'The tap is dripping faster and faster', 'It is not a rate')]} />, ['A leaking tap really can waste over 40 litres a day. Report leaks!']),
    s('scale', 'From one to many', 'TB 5B pp. 33–34', () => (
      <Teach
        title="Find 1, then multiply"
        scene="sky"
        guide={{ who: 'bolt', text: 'Sometimes you can jump straight there.' }}
        cards={[
          { head: '$11 per hour', body: '10 hours: $11 × 10 = $110', visual: <RateArrows rows={[['1 h', '$11'], ['10 h', '$110']]} ops={['× 10']} ask={1} /> },
          { head: 'wheel', body: '42 turns in 3 min → 14 per minute → 98 in 7 min', visual: <RateArrows rows={[['3 min', '42'], ['1 min', '14'], ['7 min', '98']]} ops={['÷ 3', '× 7']} ask={2} /> },
          { head: 'cycling', body: '58 km in 2 h. 6 h = 2 h × 3, so 58 × 3 = 174 km', visual: <RateArrows rows={[['2 h', '58 km'], ['6 h', '174 km']]} ops={['× 3']} ask={1} /> },
          { head: 'tiling', body: '8 m² every 30 min. 2 h = 120 min = 30 min × 4 → 32 m²', visual: <RateArrows rows={[['30 min', '8 m²'], ['120 min', '32 m²']]} ops={['× 4']} ask={1} /> },
        ]}
      />
    )),
    s('savings', 'Saving money', 'TB 5B p. 34', () => <ReadLineGraph scene="class" intro="Kai’s savings over 10 days." graph={{ title: 'Money saved', cats: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'], values: [0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5], step: 1, max: 6, axis: 'Money saved ($)', catAxis: 'Number of days' }} qs={[w('How long does he take to save $1?', '2 days', '1 day', '10 days'), w('How much does he save in 10 days?', '$5', '$10', '$1'), w('How long to save $45?', '90 days', '45 days', '9 days'), w('Another way: $5 in 10 days, × 9 → ?', '$45 in 90 days', '$45 in 19 days', '$14 in 19 days')]} />),
    s('time', 'How long?', 'TB 5B pp. 37–38', () => (
      <Teach
        title="Finding the time"
        scene="sky"
        guide={{ who: 'pip', text: 'Match the units: if the rate is in litres, change cm³ to litres.' }}
        cards={[
          { head: 'typing', body: '50 words per minute. 150 words = 50 × 3, so 3 minutes.', visual: <RateArrows rows={[['50 words', '1 min'], ['150 words', '3 min']]} ops={['× 3']} ask={1} /> },
          { head: 'scanner', body: '15 pages in 3 min. 60 pages = 15 × 4, so 12 min.', visual: <RateArrows rows={[['15 pages', '3 min'], ['60 pages', '12 min']]} ops={['× 4']} ask={1} /> },
          { head: 'filling a tank', body: '90 cm × 30 cm × 20 cm = 54 000 cm³ = 54 ℓ', visual: eq('54 000 cm³ = 54 ℓ') },
          { head: 'at 6 ℓ per minute', body: '54 ℓ = 6 ℓ × 9, so 9 minutes.', visual: <RateArrows rows={[['6 ℓ', '1 min'], ['54 ℓ', '9 min']]} ops={['× 9']} ask={1} /> },
        ]}
      />
    )),
    s('mix', 'Rate problems', 'TB 5B p. 38', () => <AskAbout tag="rate" scene="class" intro="Find the rate first if you need to." visual={<RateArrows rows={[['48 muffins', '4 h'], ['12 muffins', '1 h'], ['108 muffins', '? h']]} ops={['÷ 4', '× 9']} ask={2} />} qs={[w('A bakery bakes 48 muffins in 4 hours. How long for 108 muffins?', '9 h', '27 h', '12 h'), w('A robot vacuum cleans 20 m² every 4 minutes. How long for 150 m²?', '30 min', '37.5 min', '7.5 min'), w('Kai downloads a 2000 MB game at 50 MB per second. How long does it take?', '40 s', '400 s', '100 000 s')]} />),
  ], 30),
  section(C8, 'word', 'Charges that come in steps: postage by mass, parking by the half hour, water in two tiers, rentals and printing.', { scene: 'rail', sprites: ['car', 'stamp'] }, [
    s('postage', 'Postage', 'TB 5B p. 39', () => <AskAbout tag="charges" scene="class" intro="Postage for letters to another country." visual={<DataBoard title="Airmail letters" sub="mass up to" head={['mass up to', 'charge']} rows={[['20 g', '$2.55'], ['50 g', '$2.65'], ['100 g', '$2.85'], ['250 g', '$3.15'], ['400 g', '$5.00']]} foot="a letter of 21 g to 50 g is charged $2.65" />} qs={[w('A letter weighs 400 g. What is the postage?', '$5.00', '$3.15', '$2.55'), w('A letter weighs 80 g. What is the postage?', '$2.85', '$2.65', '$3.15'), w('Send 100 g and 110 g separately: what do you pay?', '$6.00', '$3.15', '$5.70'), w('Send them as one bundle of 210 g?', '$3.15', '$6.00', '$5.00')]} />, ['Bundling is cheaper: the steps are not in proportion to the mass.']),
    s('park', 'Parking by the half hour', 'TB 5B pp. 40–41', () => (
      <AskAbout
        tag="parking charges"
        scene="rail"
        intro={<>$2.20 for the first hour, then $1.20 for every additional ½ hour or part of it. “Part of it” means even 1 minute counts as a whole ½ hour.</>}
        visual={(qi) => [<ParkStrip key={0} start={600} end={675} t={CARPARK} />, <ParkStrip key={1} start={600} end={750} t={CARPARK} />, <ParkStrip key={2} start={795} end={965} t={CARPARK} />][Math.min(qi, 2)]}
        qs={[w('Parked for 1 1/4 hours. How much?', '$3.40', '$2.20', '$4.60'), w('Parked from 10:00 am to 12:30 pm. How much?', '$5.80', '$4.60', '$7.00'), w('Parked from 1:15 pm to 4:05 pm. How much?', '$7.00', '$5.80', '$6.40')]}
      />
    ), ['1:15 to 2:15 is the first hour. 2:15 to 4:05 is 1 h 50 min: three whole ½ hours and 20 minutes, so four blocks.']),
    s('water', 'Water in two tiers', 'TB 5B p. 42', () => <AskAbout tag="charges" scene="kitchen" intro="Water is charged in two tiers." visual={<DataBoard title="Water tariff" sub="per cubic metre" head={['volume', 'charge']} rows={[['first 40 m³', '$1.43 per m³'], ['above 40 m³', '$1.81 per m³']]} foot="1 m³ = 1000 ℓ" />} qs={[w('A shop uses 35 m³. What is the charge?', '$50.05', '$63.35', '$57.20'), w('A café uses 46 m³. What do the first 40 m³ cost?', '$57.20', '$72.40', '$65.78'), w('And the other 6 m³?', '$10.86', '$8.58', '$7.24'), w('What is the café charged?', '$68.06', '$65.78', '$83.26')]} />, ['Higher use costs more per cubic metre: a nudge to save water.']),
    s('tool', 'Try the car park', 'TB 5B p. 41', () => <ParkingTool t={CARPARK} start={600} />),
  ], 25),
  section(C8, 'around', 'Rates all around: a fitness app, money changers, a utility bill, taxi fares and a car-park sign.', { scene: 'market', sprites: ['gem', 'coin'] }, [
    s('fit', 'A fitness app', 'TB 5B p. 44', () => <AskAbout tag="mathematics around us" scene="park" intro="Mr Ong’s fitness app after a brisk walk." visual={<FitApp bpm={84} steps={5400} km="4.2" mins={40} kcal={240} />} qs={[w('How many steps per minute?', '135', '540', '13.5'), w('How many kilocalories per minute?', '6', '60', '0.6'), w('His heart beats 84 times per minute. How many beats in 10 minutes?', '840', '94', '8400'), w('At the same speed, how far in 80 minutes?', '8.4 km', '4.2 km', '16.8 km')]} />),
    s('fx', 'Exchange rates', 'TB 5B p. 44', () => <AskAbout tag="mathematics around us" scene="market" intro="An exchange-rate app and a money changer’s board." visual={(qi) => (qi < 2 ? <FxApp to="USD" rate={0.74} amount={1} /> : <FxBoard title="Golden Mile Exchange" rows={[{ code: 'USD', name: 'US dollar', per: 1, buy: '1.330', sell: '1.350', flag: ['#b22234', '#ffffff', '#3c3b6e'] }, { code: 'MYR', name: 'ringgit', per: 1, buy: '0.300', sell: '0.310', flag: ['#cc0001', '#ffffff', '#010066'] }, { code: 'JPY', name: 'yen', per: 100, buy: '0.880', sell: '0.900', flag: ['#ffffff', '#bc002d', '#ffffff'] }, { code: 'THB', name: 'baht', per: 100, buy: '3.900', sell: '4.000', flag: ['#a51931', '#f4f5f8', '#2d2a4a', '#f4f5f8', '#a51931'] }]} />)} qs={[w('S$1 = US$0.74. How much is S$100 in US dollars?', 'US$74', 'US$7.40', 'US$740'), w('How much is S$1000?', 'US$740', 'US$74', 'US$7400'), w('The board sells 100 yen for S$0.90. What do 10 000 yen cost?', 'S$90', 'S$9', 'S$900'), w('What do 300 ringgit cost? (S$0.31 each)', 'S$93', 'S$9.30', 'S$930')]} />, ['“We sell” is what you pay for foreign money; “we buy” is what you get back for it.']),
    s('bill', 'A utility bill', 'TB 5B p. 45', () => <AskAbout tag="mathematics around us" scene="kitchen" intro="The amount for each service = units used × rate." visual={<UtilityBill name="Nur Aisyah" acct="80-4471-2290" period="1 Mar – 31 Mar" rows={[{ item: 'Electricity', usage: '350 kWh', rate: '$0.30 / kWh', amount: 105 }, { item: 'Water', usage: '15 m³', rate: '$1.43 / m³', amount: 21.45 }, { item: 'Refuse removal', usage: '1', rate: '$9.00', amount: 9 }]} />} qs={[w('What is the rate for electricity?', '$0.30 per kWh', '$105 per kWh', '$350 per kWh'), w('Next month the family uses 400 kWh. What is the electricity charge?', '$120', '$105', '$400'), w('What would 20 m³ of water cost?', '$28.60', '$21.45', '$1.43'), w('Which charge does NOT depend on how much you use?', 'Refuse removal', 'Water', 'Electricity')]} />),
    s('taxi', 'Taxi fares', 'TB 5B p. 45', () => <AskAbout tag="mathematics around us" scene="rail" intro="A taxi fare is a flag-down charge plus a charge for every 400 m or part of it." visual={<DataBoard title="Taxi fares" sub="standard taxi · day time" head={['', 'charge']} rows={[['flag-down (first 1 km)', '$4.40'], ['every 400 m or part of it, after 1 km', '$0.26']]} foot="extra charges for peak hours and midnight not shown" />} qs={[w('A 5 km ride: how many metres after the first 1 km?', '4000 m', '5000 m', '400 m'), w('How many blocks of 400 m is that?', '10', '4', '100'), w('What is the fare?', '$7.00', '$6.74', '$2.60'), w('A 3.3 km ride: 2300 m after the first km. How many blocks?', '6', '5', '23')]} />, ['2300 ÷ 400 = 5 remainder 300; the part block counts: 6 blocks, fare $4.40 + $1.56 = $5.96.']),
    s('sign', 'The car-park sign', 'TB 5B p. 46', () => <AskAbout tag="mathematics around us" scene="rail" intro="A mall car park." visual={<ParkingSign name="Bayfront Mall · car" rows={[{ when: 'Mon – Fri, 7 am – 6 pm', rate: '$2.30 for the first hour, then $1.00 for every ½ hour or part of it' }, { when: 'after 6 pm, weekends and public holidays', rate: '$3.00 per entry' }]} note="charges include GST" />} qs={[w('Parked for 2 hours on a Tuesday afternoon. How much?', '$4.30', '$3.30', '$5.30'), w('Parked for 2 hours on a Saturday?', '$3.00', '$4.30', '$6.00'), w('Parked from 9:00 am to 9:50 am on a Monday?', '$2.30', '$1.00', '$3.30'), w('Parked 9:00 am to 11:10 am on a Monday?', '$5.30', '$4.30', '$4.80')]} />, ['9:00 to 10:00: $2.30. 10:00 to 11:10 is 70 min: two ½ hours and 10 minutes, three blocks: $3.00. Total $5.30.']),
  ]),
  section(C8, 'think', 'Which data plan is better value?', { scene: 'class', sprites: ['gem'] }, [
    s('vote', 'Who is correct?', 'TB 5B p. 45', () => <ClaimVote prompt={<>Two prepaid plans. Which gives better value?</>} visual={<PlanCards plans={[{ name: 'Orbit', gb: 10, price: 13, days: 30, tone: '#e8423f' }, { name: 'Pulse', gb: 15, price: 20, days: 30, tone: '#3f81e8' }]} />} claims={[{ who: 'pip', text: 'Pulse: you get more gigabytes.', right: false }, { who: 'jessie', text: 'Orbit: $1.30 for each GB, but Pulse is about $1.33 for each GB.', right: true }]} why="Compare the rate, not the totals. For $260 Orbit gives 200 GB but Pulse gives 195 GB. Orbit is better value, if you can use the data." />),
  ]),
  section(C8, 'learnt', 'Rate, finding the rate, and using it; charges in steps.', { scene: 'space', sprites: ['trophy'] }, [
    s('learnt', 'What Have I Learnt?', 'TB 5B p. 46', () => (
      <Teach
        title="What have I learnt?"
        scene="space"
        guide={{ who: 'bolt', text: 'Do the same to both sides!' }}
        cards={[
          { head: 'rate', body: '20 ℓ drained in 4 min: 5 ℓ per minute.', visual: <RateArrows rows={[['4 min', '20 ℓ'], ['1 min', '5 ℓ']]} ops={['÷ 4']} ask={1} /> },
          { head: 'using a rate', body: '50 turns per minute: 500 turns in 10 minutes.', visual: <RateArrows rows={[['1 min', '50'], ['10 min', '500']]} ops={['× 10']} ask={1} /> },
          { head: 'finding the time', body: '40 m in 2 min → 20 m per min → 140 m in 7 min.', visual: <RateArrows rows={[['40 m', '2 min'], ['20 m', '1 min'], ['140 m', '7 min']]} ops={['÷ 2', '× 7']} ask={2} /> },
          { head: 'charges in steps', body: 'First hour $2.30, then $1.00 every ½ hour: 2 hours is $4.30.', visual: <ParkStrip start={600} end={720} t={MALL} /> },
        ]}
      />
    )),
    s('review', 'Review', 'TB 5B p. 46 · review', () => (
      <Quiz
        title="review"
        qs={[
          { prompt: 'A pump fills 360 ℓ in 6 min. Rate?', visual: eq('÷ 6'), options: ['60 ℓ per min', '6 ℓ per min', '2160 ℓ per min'], answer: '60 ℓ per min' },
          { prompt: 'A cook earns $14 per hour. Pay for 8 hours?', visual: eq('× 8'), options: ['$112', '$22', '$102'], answer: '$112' },
          { prompt: 'A printer prints 25 pages per min. Time for 400 pages?', visual: eq('400 ÷ 25'), options: ['16 min', '10 min', '375 min'], answer: '16 min' },
          { prompt: 'Parked 1 h 40 min at $2.20 then $1.20 per ½ h. Charge?', visual: <ParkStrip start={600} end={700} t={CARPARK} />, options: ['$4.60', '$3.40', '$5.80'], answer: '$4.60' },
        ]}
      />
    )),
  ]),
]

const c8Tries: Deck[] = [
  letsTry(C8, 1, 'rate', '32', 'Find the rate', { scene: 'class', sprites: ['rocket'] },
    [s('a', 'Let’s Try 1', 'TB 5B p. 32', () => <AskAbout tag="rate" scene="class" intro="Solve." visual={<RateArrows rows={[['4 min', '36 pages'], ['1 min', '? pages']]} ops={['÷ 4']} ask={1} />} qs={[w('A printer prints 36 pages in 4 minutes. Pages per minute?', '9', '32', '144'), w('A machine packs 9600 bottles every 5 hours. Bottles per hour?', '1920', '48 000', '9595'), w('A motorcyclist travelled 140 km in 4 hours at a steady speed. How far in 1 hour?', '35 km', '560 km', '136 km')]} />)],
    [s('m1', 'more', 'more', () => <AskAbout tag="rate" scene="kitchen" intro="Find the rate." visual={eq('÷ to get 1')} qs={[w('A rice cooker uses 0.6 kWh in 2 hours. Per hour?', '0.3 kWh', '1.2 kWh', '3 kWh'), w('A hawker sells 270 bowls of noodles in 9 hours. Per hour?', '30', '261', '2430')]} />)]),
  letsTry(C8, 2, 'rate', '36', 'Use the rate', { scene: 'class', sprites: ['rocket'] },
    [s('a', 'Let’s Try 2', 'TB 5B p. 36', () => <AskAbout tag="rate" scene="market" intro="Solve." visual={(qi) => (qi < 3 ? <RateArrows rows={[['5 h', '450 km'], ['1 h', '90 km'], ['8 h', '? km']]} ops={['÷ 5', '× 8']} ask={2} /> : eq('rate × time'))} qs={[w('Cloth costs $9 per metre. What do 15 m cost?', '$135', '$24', '$150'), w('A car travels 450 km in 5 hours. How far in 8 hours?', '720 km', '90 km', '3600 km'), w('A vacuum cleaner cleans 10 m² every 4 minutes. How much in 30 minutes?', '75 m²', '120 m²', '300 m²'), w('A machine fills 300 jars in 10 minutes. How many in 1 hour?', '1800', '30', '3000')]} />)],
    [s('m1', 'graph', 'more', () => <ReadLineGraph scene="class" intro="Jars of peanut butter filled by a machine." graph={{ title: 'Jars filled', cats: ['0', '2', '4', '6', '8', '10'], values: [0, 60, 120, 180, 240, 300], step: 50, max: 350, axis: 'Number of jars', catAxis: 'Time (min)' }} qs={[w('How many jars in 1 minute?', '30', '60', '300'), w('How many in 1 hour?', '1800', '300', '3600')]} />)]),
  letsTry(C8, 3, 'rate', '38', 'How long?', { scene: 'class', sprites: ['rocket'] },
    [s('a', 'Let’s Try 3', 'TB 5B p. 38', () => <AskAbout tag="rate" scene="class" intro="Solve." visual={<RateArrows rows={[['20 m²', '4 min'], ['150 m²', '? min']]} ops={['× 7.5']} ask={1} />} qs={[w('48 muffins in 4 hours. How long for 108 muffins?', '9 h', '27 h', '12 h'), w('A robot vacuum cleans 20 m² every 4 minutes. How long for 150 m²?', '30 min', '37.5 min', '600 min'), w('A full tank 40 cm × 30 cm × 25 cm drains at 5 ℓ per minute. How long to empty?', '6 min', '60 min', '150 min')]} />)],
    [s('m1', 'more', 'more', () => <AskAbout tag="rate" scene="kitchen" intro="Solve." visual={eq('change units first')} qs={[w('A 1.5 ℓ bottle is filled at 250 ml per second. How long?', '6 s', '60 s', '0.6 s'), w('A cyclist rides 18 km per hour. How long for 63 km?', '3.5 h', '45 h', '1134 h')]} />)]),
  letsTry(C8, 4, 'word', '42', 'Charges', { scene: 'market', sprites: ['stamp'] },
    [
      s('a', 'Let’s Try 4(a)', 'TB 5B p. 42', () => <AskAbout tag="charges" scene="market" intro="Postal charges for parcels to Country A." visual={<DataBoard title="Parcels to Country A" head={['mass up to', 'charge']} rows={[['2 kg', '$25'], ['4 kg', '$32'], ['6 kg', '$46'], ['8 kg', '$55']]} />} qs={[w('A parcel of 2 kg 800 g. How much?', '$32', '$25', '$46'), w('Two parcels of 3 kg and 5 kg 500 g, sent separately. How much altogether?', '$78', '$55', '$71')]} />),
      s('b', 'Let’s Try 4(b)–(c)', 'TB 5B p. 43', () => <AskAbout tag="charges" scene="park" intro="Bicycle rental and T-shirt printing." visual={(qi) => (qi < 2 ? <DataBoard title="Bicycle rental" head={['', 'rate']} rows={[['first hour', '$4'], ['every additional hour or part of it', '$2']]} /> : <DataBoard title="T-shirt printing, per colour" head={['number of T-shirts', 'cost per T-shirt']} rows={[['1 to 20', '$2.50'], ['21 to 50', '$2.30'], ['more than 50', '$2.00']]} />)} qs={[w('A bicycle is rented for 4 hours. How much?', '$10', '$16', '$8'), w('Someone paid $14. For how many hours?', '6 h', '7 h', '5 h'), w('A football club prints 40 black T-shirts. Cost?', '$92', '$100', '$80'), w('A company prints 35 red and 60 blue T-shirts. Cost altogether?', '$200.50', '$218.50', '$190')]} />),
    ],
    [s('m1', 'park', 'more', () => <ParkingTool t={MALL} start={540} />)]),
]

const c8Tools: Deck[] = [
  tool(C8, 'p5-parking', 'Car-park charges', 'Choose when you arrive and leave; see the first hour and every half hour.', 'word', 'rail', ['car'], () => <ParkingTool />),
]

// ===========================================================================
// Chapter 9: Percentage
// ===========================================================================

const PCT_LINE = <MultiLine width={32} n={11} rows={[{ name: 'decimal', labels: ['0', '0.1', '0.2', '0.3', '0.4', '0.5', '0.6', '0.7', '0.8', '0.9', '1.0'] }, { name: 'fraction', labels: ['0', '1/10', '2/10', '3/10', '4/10', '5/10', '6/10', '7/10', '8/10', '9/10', '10/10'] }, { name: 'per cent', labels: ['0%', '10%', '20%', '30%', '40%', '50%', '60%', '70%', '80%', '90%', '100%'] }]} />

const c9: Deck[] = [
  section(C9, 'opener', 'Sale signs everywhere: 10% off, 12% off, 15% off. What do they mean, and how much do we pay?', { scene: 'market', sprites: ['shirt', 'bag'] }, [
    s('sale', 'The big sale', 'TB 5B p. 47', () => (
      <Story
        scene="market"
        cast={[{ who: 'jessie', x: 14 }, { who: 'ravi', x: 82, flip: true }]}
        lines={[
          { who: 'jessie', text: 'Look: fans are *10% off*. The usual price is $110.', show: <SaleTag item="standing fan" was="$110" off="10% off" /> },
          { who: 'ravi', text: '10% means 10 out of every 100. $110 has 1.1 hundreds, so we save *$11*: we pay $99.', show: <PercentBar whole="$110" segs={[{ pct: 90, label: 'pay', value: '$99' }, { pct: 10, label: 'off', value: '$11', colour: '#e8423f' }]} /> },
          { who: 'jessie', text: 'This washing machine is *12% off*: usual $500, now *$440*.', show: <SaleTag item="washing machine" was="$500" off="12% off" now="$440" /> },
          { who: 'ravi', text: 'And the oven: *15% off $600* means $90 less. We need *percentages*!', show: <SaleTag item="oven" was="$600" off="15% off" now="$510" tone="#1f6fd0" /> },
        ]}
      />
    )),
  ], 10),
  section(C9, 'percent', 'Per cent means “out of 100”: 35 out of 100 equal parts is 35%. The whole is 100%.', { scene: 'class', sprites: ['star'] }, [
    s('recap', 'Recap: hundredths', 'TB 5B p. 48', () => <AskAbout tag="recap" scene="paper" intro="25 out of 100 equal parts are shaded." visual={<HundredGrid shaded={25} />} qs={[w('What fraction is shaded?', '25/100', '25/75', '1/25'), w('9/20 = ?/100', '45', '29', '180'), w('0.06 = ?/100', '6', '60', '0.6'), w('3/4 × 16 = ?', '12', '4', '48')]} />),
    s('teach', 'Out of 100', 'TB 5B pp. 49–50', () => (
      <Teach
        title="Per cent"
        scene="sky"
        guide={{ who: 'pip', text: '% is read as “per cent”: “for every hundred”.' }}
        cards={[
          { head: '1%', body: '1 out of 100 equal parts: 1/100 = 1%', visual: <PercentGrid shaded={1} size={6} /> },
          { head: '35%', body: '35 out of 100: 35/100 = 35%', visual: <PercentGrid shaded={35} size={6} /> },
          { head: '100%', body: 'all 100 parts: the whole is 100%', visual: <PercentGrid shaded={100} size={6} /> },
          { head: 'the rest', body: '12% shaded, so 100% − 12% = 88% not shaded.', visual: <PercentGrid shaded={12} size={6} colour="#e8423f" /> },
        ]}
      />
    )),
    s('people', 'Out of 100 people', 'TB 5B p. 50', () => <AskAbout tag="per cent" scene="night" intro="100 people attended a concert: 62 adults and 38 children." visual={<PercentBar whole="100 people" segs={[{ pct: 62, label: 'adults' }, { pct: 38, label: 'children' }]} />} qs={[w('What percentage were adults?', '62%', '38%', '0.62%'), w('What percentage were children?', '38%', '62%', '100%'), w('100 books; 20 are picture books, the rest storybooks. What percentage are storybooks?', '80%', '20%', '120%')]} />),
    s('grid200', '30% on a 200-square grid', 'TB 5B p. 51', () => <AskAbout tag="math talk" scene="paper" intro="Show 30% on a 100-square grid and on a 200-square grid." visual={(qi) => (qi === 0 ? <PercentGrid shaded={30} size={8} /> : <PercentGrid shaded={60} total={200} cols={20} size={7} />)} qs={[w('How many squares out of 100 for 30%?', '30', '60', '3'), w('How many out of 200 for 30%?', '60', '30', '230'), w('Why?', '30 out of every 100, and there are two hundreds', 'Just add 30', 'It is always 30')]} />),
  ]),
  section(C9, 'convert', 'A fraction or a decimal as a percentage, and back: make it out of 100, or multiply by 100%.', { scene: 'paper', sprites: ['star'] }, [
    s('teach', 'Fractions to percentages', 'TB 5B p. 52', () => (
      <Teach
        title="Make it out of 100"
        scene="sky"
        guide={{ who: 'jessie', text: 'Or multiply by 100%.' }}
        cards={[
          { head: '3/5', body: '3/5 = 60/100 = 60%', visual: <PercentBar width={14} segs={[{ pct: 60, label: '3/5' }, { pct: 40, label: '' }]} /> },
          { head: '× 100%', body: '3/5 × 100% = 300/5 % = 60%', visual: eq('3/5 × 100% = 60%') },
          { head: '16/200', body: 'Divide both by 2: 8/100 = 8%', visual: eq('16/200 = 8/100 = 8%') },
          { head: 'decimals', body: '0.05 = 5% · 0.15 = 15% · 0.3 = 30/100 = 30%', visual: eq('0.3 = 30%') },
        ]}
      />
    )),
    s('back', 'Percentages to fractions and decimals', 'TB 5B p. 53', () => <AskAbout tag="conversions" scene="paper" intro="A percentage is a fraction out of 100." visual={eq('99% = 99/100 = 0.99')} qs={[w('7% as a decimal', '0.07', '0.7', '7.0'), w('75% as a fraction in simplest form', '3/4', '75/10', '7/5'), w('80% as a fraction in simplest form', '4/5', '8/100', '1/80'), w('6% as a fraction in simplest form', '3/50', '6/10', '3/5')]} />),
    s('scale', 'One line, three names', 'TB 5B p. 54', () => <AskAbout tag="math talk" scene="paper" intro="The same points on one line." visual={PCT_LINE} qs={[w('0.7 = ?%', '70%', '7%', '0.7%'), w('50% = ? as a fraction', '1/2', '5/100', '1/50'), w('Which is greatest: 0.45, 2/5 or 42%?', '0.45', '2/5', '42%'), w('Which is smallest: 1/4, 0.3 or 28%?', '1/4', '0.3', '28%')]} />),
  ]),
  section(C9, 'part', 'What percentage one amount is of another, and how much a percentage of an amount is.', { scene: 'class', sprites: ['star'] }, [
    s('whatpct', 'What percentage?', 'TB 5B p. 55', () => (
      <Teach
        title="part ÷ whole × 100%"
        scene="sky"
        guide={{ who: 'bolt', text: 'The whole goes at the bottom. Same units first!' }}
        cards={[
          { head: '60 out of 80', body: '60/80 × 100% = 3/4 × 100% = 75%', visual: <PercentBar width={14} segs={[{ pct: 75, label: '60' }, { pct: 25, label: '20' }]} whole="80" /> },
          { head: '180 ml of 400 ml', body: '180/400 = 45/100 = 45%', visual: <PercentBar width={14} segs={[{ pct: 45, label: '180 ml' }, { pct: 55, label: '' }]} whole="400 ml" /> },
          { head: '500 g of 2 kg', body: '2 kg = 2000 g; 500/2000 = 1/4 = 25%', visual: <PercentBar width={14} segs={[{ pct: 25, label: '500 g' }, { pct: 75, label: '' }]} whole="2000 g" /> },
          { head: 'a test', body: '34 marks out of 40: 34/40 = 85/100 = 85%', visual: eq('34/40 = 85%') },
        ]}
      />
    )),
    s('of', 'A percentage of an amount', 'TB 5B pp. 56–57', () => <AskAbout tag="percentage of a whole" scene="class" intro="A school has 600 pupils. 55% are girls." visual={<PercentBar whole="600 pupils" segs={[{ pct: 55, label: 'girls' }, { pct: 45, label: 'boys' }]} />} qs={[w('55% of 600 = 55/100 × 600 = ?', '330', '270', '545'), w('Unitary way: 1% of 600 = ?', '6', '60', '0.6'), w('How many boys?', '270', '330', '45'), w('200 cookies; 80% were eaten. How many were left?', '40', '160', '120')]} />, ['100% → 1% → 55%: divide by 100, then multiply by 55.']),
    s('tool', 'Try any percentage', 'TB 5B p. 57', () => <PercentTool />),
    s('classes', 'Four classes', 'TB 5B p. 57', () => <AskAbout tag="percentage" scene="class" intro="160 pupils are in four Primary 5 classes." visual={<DataBoard title="Primary 5 classes" head={['class', 'pupils']} rows={[['5 Hibiscus', '42'], ['5 Orchid', '38'], ['5 Jasmine', '40'], ['5 Lotus', '?']]} foot="total: 160 pupils" />} qs={[w('How many pupils are in 5 Lotus?', '40', '38', '120'), w('What percentage of the pupils are in 5 Lotus?', '25%', '40%', '75%'), w('What percentage are in 5 Hibiscus?', '26.25%', '42%', '26%')]} />),
  ], 25),
  section(C9, 'pie', 'Reading pie charts as percentages: the whole circle is 100%.', { scene: 'class', sprites: ['star'] }, [
    s('books', 'Books borrowed', 'TB 5B p. 59', () => <ReadPie scene="class" intro="200 books were borrowed by 4 classes." chart={{ title: 'Books borrowed', slices: [{ name: 'Class A', v: 60, show: '60' }, { name: 'Class B', v: 20, show: '20' }, { name: 'Class C', v: 70, show: '70' }, { name: 'Class D', v: 50, show: '?' }], label: 'custom' }} qs={[w('How many books did Class D borrow?', '50', '40', '70'), w('Which class borrowed the most?', 'Class C', 'Class A', 'Class D'), w('What fraction did Class A borrow?', '3/10', '6/10', '1/4'), w('What percentage did Class A borrow?', '30%', '60%', '25%')]} />),
    s('shirts', 'From a table to a pie chart', 'TB 5B p. 60', () => (
      <Teach
        title="Fractions and percentages of 50 pupils"
        scene="sky"
        guide={{ who: 'pip', text: 'Each slice is part ÷ whole × 100%.' }}
        cards={[
          { head: 'the table', body: 'blue 10, green 25, yellow 15', visual: <DataBoard title="T-shirt colours" head={['colour', 'pupils']} rows={[['blue', '10'], ['green', '25'], ['yellow', '15']]} /> },
          { head: 'fractions', body: '10/50, 25/50, 15/50', visual: <PieChart size={8} label="custom" slices={[{ name: 'blue', v: 10, colour: '#3f81e8', show: '10/50' }, { name: 'green', v: 25, colour: '#4fc35a', show: '25/50' }, { name: 'yellow', v: 15, colour: '#ffd23f', show: '15/50' }]} /> },
          { head: 'percentages', body: '20%, 50%, 30%', visual: <PieChart size={8} label="custom" slices={[{ name: 'blue', v: 10, colour: '#3f81e8', show: '20%' }, { name: 'green', v: 25, colour: '#4fc35a', show: '50%' }, { name: 'yellow', v: 15, colour: '#ffd23f', show: '30%' }]} /> },
          { head: 'check', body: '20% + 50% + 30% = 100%', visual: eq('the whole is 100%') },
        ]}
      />
    )),
    s('pets', 'Favourite pets', 'TB 5B p. 61', () => <ReadPie scene="class" intro="Favourite pets of a class." chart={{ title: 'Favourite pets', slices: [{ name: 'hamster', v: 5, show: '1/4' }, { name: 'rabbit', v: 4, show: '1/5' }, { name: 'cat', v: 11, show: '?' }], label: 'custom' }} qs={[w('What fraction chose cat? (1 − 1/4 − 1/5)', '11/20', '9/20', '2/9'), w('What percentage chose cat?', '55%', '11%', '45%'), w('What percentage chose hamster?', '25%', '4%', '14%')]} />),
  ]),
  section(C9, 'gst', 'GST is added on, a discount is taken off, and interest is added to savings: all percentages of an amount.', { scene: 'market', sprites: ['shirt', 'coin'] }, [
    s('gst', 'Goods and Services Tax', 'TB 5B pp. 62–63', () => (
      <Teach
        title="GST is 9% in Singapore"
        scene="sky"
        guide={{ who: 'jessie', text: 'GST is added to the price.' }}
        cards={[
          { head: 'a fan at $80', body: 'GST = 9% of $80 = $7.20', visual: <PercentBar width={14} whole="$80" segs={[{ pct: 100, label: 'price' }]} /> },
          { head: 'price with GST', body: '$80 + $7.20 = $87.20', visual: eq('$80 + $7.20 = $87.20') },
          { head: 'unitary way', body: '1% of $500 = $5, so 9% = $45', visual: <RateArrows rows={[['100%', '$500'], ['1%', '$5'], ['9%', '$45']]} ops={['÷ 100', '× 9']} ask={2} /> },
          { head: 'or: 109%', body: 'With GST you pay 109% of the price: $500 + $45 = $545', visual: eq('$545') },
        ]}
      />
    )),
    s('discount', 'Discounts', 'TB 5B pp. 62–64', () => (
      <Teach
        title="A discount is taken off"
        scene="sky"
        guide={{ who: 'bolt', text: '15% off means you pay 85%.' }}
        cards={[
          { head: 'T-shirt $36, 25% off', body: 'Discount = 25% of $36 = $9. Pay $36 − $9 = $27.', visual: <PercentBar width={14} whole="$36" segs={[{ pct: 75, label: 'pay', value: '$27' }, { pct: 25, label: 'off', value: '$9', colour: '#e8423f' }]} /> },
          { head: 'or pay 75%', body: '75% of $36 = $27', visual: eq('75% of $36 = $27') },
          { head: 'oven $400, 15% off', body: '15% of $400 = $60. Pay $340.', visual: <PercentBar width={14} whole="$400" segs={[{ pct: 85, label: 'pay', value: '$340' }, { pct: 15, label: 'off', value: '$60', colour: '#e8423f' }]} /> },
          { head: 'unitary way', body: '1% = $4, so 85% = $340.', visual: <RateArrows rows={[['100%', '$400'], ['1%', '$4'], ['85%', '$340']]} ops={['÷ 100', '× 85']} ask={2} /> },
        ]}
      />
    )),
    s('interest', 'Annual interest', 'TB 5B p. 65', () => <AskAbout tag="interest" scene="market" intro="A bank pays interest: a percentage of your savings, once a year." visual={<Passbook bank="Harbour Savings Bank" name="Lim Yi Xuan" rows={[{ date: '02 JAN', what: 'balance brought forward', bal: '12,000.00' }, { date: '31 DEC', what: 'interest 1% p.a.', in: '?', bal: '?' }]} />} qs={[w('1% of $12 000 = ?', '$120', '$1200', '$12'), w('What is the balance after the interest?', '$12 120', '$13 200', '$12 012'), w('$26 000 at 3% a year: how much interest?', '$780', '$78', '$7800'), w('How much after one year?', '$26 780', '$26 078', '$26 300')]} />, ['p.a. on a bank book means per annum: each year.']),
    s('mix', 'Add on or take off?', 'TB 5B p. 65', () => <AskAbout tag="GST, discount and interest" scene="market" intro="Think: does the amount go up or down?" visual={<PercentTool wholes={[1650, 12, 2986]} pcts={[20, 9, 2]} />} qs={[w('A $1650 camera at 20% off. What is the discount?', '$330', '$33', '$1320'), w('What is paid?', '$1320', '$1630', '$330'), w('A $12 wallet plus 9% GST?', '$13.08', '$12.09', '$10.92'), w('$2986 earning 2% a year: total after a year?', '$3045.72', '$3045', '$2926.28')]} />),
  ], 30),
  section(C9, 'around', 'A café bill with service charge and GST, stacked discounts, a nutrition label, phone storage and LED bulbs.', { scene: 'market', sprites: ['cup', 'shirt'] }, [
    s('cafe', 'The café bill', 'TB 5B p. 66', () => <AskAbout tag="mathematics around us" scene="kitchen" intro="Many restaurants add a 10% service charge, then 9% GST on top." visual={<CafeBill shop="Kopi & Toast · Tiong Bahru" table="12" items={[{ qty: 2, name: 'chicken rice set', price: 8.5 }, { qty: 1, name: 'laksa', price: 9.5 }, { qty: 2, name: 'iced lemon tea', price: 3.5 }, { qty: 1, name: 'kaya toast set', price: 6.5 }]} hide={['svc', 'gst', 'total']} />} qs={[w('What is the subtotal?', '$40.00', '$28.00', '$36.50'), w('What is the 10% service charge?', '$4.00', '$0.40', '$40'), w('GST is 9% of $44. How much?', '$3.96', '$3.60', '$4.40'), w('What is the total?', '$47.96', '$47.60', '$48.00'), w('Is that the same as adding 19% of $40?', 'No: 19% of $40 is $7.60, but they added $7.96', 'Yes')]} />, ['GST is charged on the service charge too. That is why 10% + 9% is more than 19% of the food.']),
    s('stack', 'An extra 10% off', 'TB 5B p. 66', () => <AskAbout tag="mathematics around us" scene="market" intro="Shoes are 25% off, and there is an extra 10% off at the cashier." visual={row(<><SaleTag item="running shoes" was="$80" off="25% off" /><SaleTag item="at the cashier" was="sale price" off="extra 10% off" tone="#1f6fd0" /></>)} qs={[w('What is the sale price?', '$60', '$55', '$20'), w('10% off the sale price is how much?', '$6', '$8', '$2'), w('What do you pay?', '$54', '$52', '$60'), w('Is that the same as 35% off $80?', 'No: 35% off would be $52', 'Yes')]} />, ['The extra 10% is of the sale price, not the usual price.']),
    s('label', 'A nutrition label', 'TB 5B p. 66', () => <AskAbout tag="mathematics around us" scene="kitchen" intro="Food labels give amounts per 100 g: that is a percentage!" visual={<DataBoard title="Nutrition information" sub="crispy cereal · packet 250 g" head={['', 'per 100 g']} rows={[['energy', '380 kcal'], ['protein', '8 g'], ['total fat', '5 g'], ['carbohydrate', '80 g'], ['  of which sugars', '12 g']]} foot="a 30 g bowl is one serving" />} qs={[w('What percentage of the cereal is sugar?', '12%', '30%', '1.2%'), w('How much sugar is in the whole 250 g packet?', '30 g', '12 g', '300 g'), w('What percentage is carbohydrate?', '80%', '8%', '20%'), w('A school tuck shop only sells cereal with 10% sugar or less. Can it sell this one?', 'No: 12% is more than 10%', 'Yes')]} />),
    s('gem', 'Phone storage', 'TB 5B p. 66', () => <AskAbout tag="mathematics around us" scene="class" intro="A phone has 128 GB of storage." visual={<Phone app="Settings" sub="Storage" tone="#6b7285"><StorageBar total={128} parts={[{ name: 'photos', gb: 48, colour: '#ff9a2e' }, { name: 'apps', gb: 32, colour: '#3f81e8' }, { name: 'videos', gb: 16, colour: '#4fc35a' }]} /></Phone>} qs={[w('How much storage is used?', '96 GB', '80 GB', '32 GB'), w('What percentage is used?', '75%', '96%', '25%'), w('What percentage are photos?', '37.5%', '48%', '40%'), w('The battery shows 20%. Its capacity is 5000 mAh. How much is left?', '1000 mAh', '4000 mAh', '250 mAh')]} />),
    s('led', 'LED bulbs', 'TB 5B p. 66', () => <AskAbout tag="mathematics around us" scene="kitchen" intro="LED bulbs use about 80% less electricity than old bulbs." visual={row(<><Meter pct={100} label="old bulbs" tone="#e8423f" /><Meter pct={20} label="LED bulbs" /></>)} qs={[w('A family pays $100 a month for lighting with old bulbs. How much do they save with LEDs?', '$80', '$20', '$8'), w('What do they pay with LEDs?', '$20', '$80', '$100'), w('How much is saved in a year?', '$960', '$1200', '$240')]} />),
  ]),
  section(C9, 'think', 'Which phone is cheaper?', { scene: 'class', sprites: ['gem'] }, [
    s('vote', 'Who is correct?', 'TB 5B p. 66', () => <ClaimVote prompt={<>The same phone in two stores. Store A: usual $680, 12% off. Store B: usual $800, 25% off.</>} visual={row(<><SaleTag item="Store A" was="$680" off="12% off" /><SaleTag item="Store B" was="$800" off="25% off" tone="#1f6fd0" /></>)} claims={[{ who: 'ravi', text: 'Store B, because 25% off is a bigger discount.', right: false }, { who: 'pip', text: 'Store A: $680 − $81.60 = $598.40, but Store B is $800 − $200 = $600.', right: true }]} why="Different prices and different percentages: work out each selling price before comparing. Store A is cheaper by $1.60." />),
  ]),
  section(C9, 'learnt', 'Per cent, conversions, percentage of a whole, pie charts, GST, discount and interest.', { scene: 'space', sprites: ['trophy'] }, [
    s('learnt', 'What Have I Learnt?', 'TB 5B pp. 67–68', () => (
      <Teach
        title="What have I learnt?"
        scene="space"
        guide={{ who: 'jessie', text: 'Per cent: out of 100.' }}
        cards={[
          { head: 'per cent', body: '15 out of 100 = 15/100 = 15%', visual: <PercentGrid shaded={15} size={6} /> },
          { head: 'conversions', body: '3/4 = 75% · 0.8 = 80% · 6% = 3/50 = 0.06', visual: eq('3/4 = 0.75 = 75%') },
          { head: 'percentage of', body: '30% of 120 = 36 · 15 is 20% of 75', visual: <PercentBar width={14} whole="120" segs={[{ pct: 30, label: '36' }, { pct: 70, label: '' }]} /> },
          { head: 'money', body: 'GST + 9% · discount − · interest +', visual: eq('$80 → $87.20 with GST') },
        ]}
      />
    )),
    s('review', 'Review', 'TB 5B p. 68 · review', () => (
      <Quiz
        title="review"
        qs={[
          { prompt: '9/25 as a percentage?', visual: eq('× 4 / × 4'), options: ['36%', '9%', '25%'], answer: '36%' },
          { prompt: '62% of 75 = ?', visual: eq('62/100 × 75'), options: ['46.5', '13', '4.65'], answer: '46.5' },
          { prompt: 'What percentage of $75 is $15?', visual: eq('15/75 × 100%'), options: ['20%', '15%', '5%'], answer: '20%' },
          { prompt: 'A $250 bag at 20% off. You pay?', visual: <PercentBar width={14} whole="$250" segs={[{ pct: 80, label: 'pay' }, { pct: 20, label: 'off', colour: '#e8423f' }]} />, options: ['$200', '$50', '$230'], answer: '$200' },
        ]}
      />
    )),
  ]),
]

const c9Tries: Deck[] = [
  letsTry(C9, 1, 'percent', '51', 'Per cent', { scene: 'class', sprites: ['star'] },
    [s('a', 'Let’s Try 1', 'TB 5B p. 51', () => <AskAbout tag="per cent" scene="class" intro="Each figure is a 100-square grid." visual={(qi) => <PercentGrid shaded={[30, 55, 67][Math.min(qi, 2)]} size={8} />} qs={[w('What percentage is shaded?', '30%', '70%', '3%'), w('And here?', '55%', '45%', '5.5%'), w('67/100 = ?', '67%', '0.67%', '33%'), w('2/100 = ?', '2%', '20%', '0.2%'), w('100 marbles: 15 red, 85 blue. What percentage are red?', '15%', '85%', '1.5%'), w('What percentage are blue?', '85%', '15%', '8.5%')]} />)],
    [s('m1', 'more', 'more', () => <AskAbout tag="per cent" scene="class" intro="Out of 100." visual={<PercentGrid shaded={42} size={8} colour="#4fc35a" />} qs={[w('What percentage is shaded?', '42%', '58%', '4.2%'), w('What percentage is not shaded?', '58%', '42%', '68%')]} />)]),
  letsTry(C9, 2, 'convert', '54', 'Conversions', { scene: 'paper', sprites: ['star'] },
    [s('a', 'Let’s Try 2', 'TB 5B p. 54', () => <AskAbout tag="conversions" scene="paper" intro="Convert." visual={PCT_LINE} qs={[w('1/2 = ?%', '50%', '12%', '20%'), w('75/500 = ?%', '15%', '75%', '7.5%'), w('0.39 = ?%', '39%', '3.9%', '0.39%'), w('0.9 = ?%', '90%', '9%', '0.9%'), w('2% as a fraction in simplest form', '1/50', '2/10', '1/20'), w('18% as a fraction in simplest form', '9/50', '18/10', '9/5'), w('34% as a decimal', '0.34', '3.4', '0.034'), w('6% as a decimal', '0.06', '0.6', '6.0')]} />)],
    [s('m1', 'more', 'more', () => <AskAbout tag="conversions" scene="paper" intro="Convert." visual={eq('fraction ↔ decimal ↔ percentage')} qs={[w('7/20 = ?%', '35%', '72%', '14%'), w('0.625 = ?%', '62.5%', '6.25%', '625%')]} />)]),
  letsTry(C9, 3, 'part', '58', 'Percentage of a whole', { scene: 'class', sprites: ['star'] },
    [
      s('a', 'Let’s Try 3(a)–(b)', 'TB 5B p. 58', () => <AskAbout tag="percentage" scene="class" intro="Find the value." visual={<PercentTool wholes={[120, 600, 75, 45]} pcts={[30, 90, 62, 78]} />} qs={[w('30% of 120', '36', '40', '90'), w('90% of 600', '540', '60', '510'), w('62% of 75', '46.5', '13', '4.65'), w('78% of 45', '35.1', '33', '3.51'), w('What percentage of $75 is $15?', '20%', '15%', '5%'), w('What percentage of 25 is 10?', '40%', '10%', '25%')]} />),
      s('b', 'Let’s Try 3(c)–(e)', 'TB 5B p. 58', () => <AskAbout tag="percentage" scene="class" intro="Solve." visual={<DataBoard title="Concert tickets" sub="4000 tickets on sale" head={['where', 'sold']} rows={[['concert venue', '600'], ['online', '?'], ['organiser’s office', '120']]} />} qs={[w('A test is out of 120 marks. Someone scored 80%. How many marks?', '96', '80', '24'), w('A 42-km race: 75% run, the rest walked. How far was walked?', '10.5 km', '31.5 km', '25 km'), w('What percentage of the tickets were sold online?', '82%', '18%', '3280%')]} />),
    ],
    [s('m1', 'tool', 'more', () => <PercentTool />)]),
  letsTry(C9, 4, 'pie', '61', 'Pie charts', { scene: 'class', sprites: ['star'] },
    [s('a', 'Let’s Try 4', 'TB 5B p. 61', () => <ReadPie scene="market" intro="Stationery sold in a shop." chart={{ title: 'Stationery sold', slices: [{ name: 'pens', v: 6, show: '3/5' }, { name: 'rulers', v: 1, show: '1/10' }, { name: 'erasers', v: 3, show: '?' }], label: 'custom' }} qs={[w('What percentage were pens?', '60%', '35%', '3%'), w('What percentage were erasers?', '30%', '10%', '40%')]} />)],
    [s('m1', 'more', 'more', () => <ReadPie scene="class" intro="How 40 pupils travel to school." chart={{ title: 'Travel to school', slices: [{ name: 'bus', v: 18, show: '18' }, { name: 'walk', v: 10, show: '10' }, { name: 'car', v: 8, show: '8' }, { name: 'MRT', v: 4, show: '4' }], label: 'custom' }} qs={[w('What percentage take the bus?', '45%', '18%', '36%'), w('What percentage walk?', '25%', '10%', '40%')]} />)]),
  letsTry(C9, 5, 'gst', '65', 'GST, discount and interest', { scene: 'market', sprites: ['shirt'] },
    [s('a', 'Let’s Try 5', 'TB 5B p. 65', () => <AskAbout tag="money" scene="market" intro="Solve." visual={row(<><SaleTag item="camera" was="$1650" off="20% off" /><SaleTag item="wallet" was="$12 before GST" tone="#1f6fd0" /></>)} qs={[w('The camera is $1650 with 20% off. What is the discount?', '$330', '$1320', '$165'), w('What is paid for the camera?', '$1320', '$1630', '$1980'), w('The wallet is $12 before 9% GST. What is paid?', '$13.08', '$12.09', '$10.92'), w('$2986 saved at 2% a year. What is there after one year?', '$3045.72', '$2986.02', '$3046.72')]} />)],
    [s('m1', 'receipt', 'more', () => <AskAbout tag="money" scene="market" intro="A receipt from an electronics shop." visual={<Receipt shop="Circuit Electronics" addr="Funan · level 2" lines={[{ item: 'air fryer', amount: '$120.00' }, { item: 'member discount 10%', amount: '−$12.00' }]} total="?" note="prices include GST" />} qs={[w('What is paid?', '$108.00', '$110.00', '$132.00'), w('What percentage of the usual price is paid?', '90%', '10%', '110%')]} />)]),
]

const c9Tools: Deck[] = [
  tool(C9, 'p5-percent', 'Percentage machine', 'Pick a price and a percentage: find the part, the discount or the GST.', 'part', 'paper', ['shirt'], () => <PercentTool />),
]

export const P5_DECKS_B: Deck[] = [...c7, ...c7Tries, ...c7Tools, ...c8, ...c8Tries, ...c8Tools, ...c9, ...c9Tries, ...c9Tools]
