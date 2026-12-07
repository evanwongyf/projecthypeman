import type { ReactNode } from 'react'
import type { Chapter, Deck } from './decks'
import { Story, Teach } from './scenes'
import { Quiz } from './comparing'
import { chapter, letsTry, s, section, tool } from './decks-tb'
import { ClaimVote } from './shapes'
import { AskAbout, type AskQ } from './b1b'
import { BarModel, BarProblem } from './p2'
import { opts } from './p3'
import { DataTable, NLine, PVChart, RoundLine, RoundIt } from './p4'
import { DecColumn, DecCompare, DecDiv, DecLineRead, DecMul, DecOrder, DecPV, DecToFrac, FracToDec, HundredGrid, PieChart, PlaceFacts, ReadPie, SeqAsk } from './p4b'

/**
 * Primary Mathematics Textbook 4B, chapters 9 to 11: Decimals, Four
 * Operations of Decimals, and Pie Charts. The book's maths and numbers; our
 * own people, things and stories.
 */

const row = (children: ReactNode) => <div style={{ display: 'flex', gap: '1em', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>{children}</div>
const eq = (text: ReactNode) => <div className="lx-eq">{text}</div>
const w = (ask: ReactNode, answer: string | number, ...wrong: (string | number)[]): AskQ => ({ ask, options: opts(answer, ...wrong), answer })

export const P4_CHAPTERS_B: Chapter[] = [
  chapter(9, 'Decimals', 'pp. 1–32', [
    ['opener', 'Chapter Opener', 'p. 1'],
    ['tenths', 'Tenths', 'pp. 2–6'],
    ['hundredths', 'Hundredths', 'pp. 7–11'],
    ['thousandths', 'Thousandths', 'pp. 12–16'],
    ['compare', 'Comparing and Ordering Decimals', 'pp. 17–19'],
    ['patterns', 'Number Patterns', 'pp. 20–22'],
    ['rounding', 'Rounding Decimals', 'pp. 23–26'],
    ['f2d', 'Converting Fractions to Decimals', 'pp. 27–28'],
    ['d2f', 'Converting Decimals to Fractions', 'p. 29'],
    ['around', 'Mathematics Around Us', 'p. 30'],
    ['think', 'Thinking Aloud', 'p. 30'],
    ['learnt', 'What Have I Learnt?', 'pp. 31–32'],
  ], '4B'),
  chapter(10, 'Four Operations of Decimals', 'pp. 33–56', [
    ['opener', 'Chapter Opener', 'p. 33'],
    ['add', 'Addition', 'pp. 34–36'],
    ['sub', 'Subtraction', 'pp. 37–39'],
    ['word1', 'Word Problems', 'pp. 40–42'],
    ['mul', 'Multiplication', 'pp. 43–44'],
    ['div', 'Division', 'pp. 45–51'],
    ['word2', 'Word Problems', 'p. 52'],
    ['around', 'Mathematics Around Us', 'p. 53'],
    ['think', 'Thinking Aloud', 'p. 54'],
    ['learnt', 'What Have I Learnt?', 'pp. 55–56'],
  ], '4B'),
  chapter(11, 'Pie Charts', 'pp. 57–70', [
    ['opener', 'Chapter Opener', 'p. 57'],
    ['pie', 'Pie Charts', 'pp. 58–66'],
    ['around', 'Mathematics Around Us', 'p. 67'],
    ['think', 'Thinking Aloud', 'p. 68'],
    ['learnt', 'What Have I Learnt?', 'pp. 69–70'],
  ], '4B'),
]

const [C9, C10, C11] = P4_CHAPTERS_B

// ===========================================================================
// Chapter 9: Decimals
// ===========================================================================

const c9: Deck[] = [
  section(C9, 'opener', 'A 100 m race timed to hundredths of a second, a fever of 37.8 °C, a bag of rice at 2.5 kg: decimals measure the in-between.', { scene: 'park', sprites: ['trophy', 'star'] }, [
    s('race', 'Photo finish', 'TB 4B p. 1', () => (
      <Story
        scene="park"
        cast={[{ who: 'ravi', x: 16 }, { who: 'jessie', x: 80, flip: true }]}
        lines={[
          { who: 'ravi', text: 'Two runners both finished in *12 seconds* and a bit. Who won?', show: eq('12.47 s · 12.42 s') },
          { who: 'jessie', text: 'The stopwatch shows *hundredths* of a second. 12.42 is less than 12.47, so the 12.42 runner was faster.', show: <NLine from={12.4} to={12.5} step={0.01} dp={2} labelEvery={5} points={[{ v: 12.42, label: '12.42' }, { v: 12.47, label: '12.47', colour: '#3f81e8' }]} /> },
          { who: 'ravi', text: 'A decimal point separates the *whole number* from the *parts* of one.', show: <PVChart n="12.42" /> },
        ]}
      />
    ), ['Where do we see decimals? Prices, fuel pumps, weighing scales, thermometers, race times.']),
  ], 10),
  section(C9, 'tenths', 'One whole cut into 10 equal parts: each part is 1 tenth, 0.1. Tenths on a number line, in a place-value chart, and in measures.', { scene: 'paper', sprites: ['melon'] }, [
    s('teach', '1 tenth = 0.1', 'TB 4B pp. 2–3', () => (
      <Teach
        title="Tenths"
        scene="sky"
        guide={{ who: 'pip', text: 'Read 0.5 as “zero point five”.' }}
        cards={[
          { head: '1/10 = 0.1', body: '1 whole is divided into 10 equal parts. 1 part is 1 tenth.', visual: <HundredGrid shaded={10} tenths /> },
          { head: '5 tenths', body: '5/10 = 0.5', visual: <HundredGrid shaded={50} tenths /> },
          { head: '2.6', body: '2 ones and 6 tenths. “Two point six.”', visual: eq('2 + 0.6 = 2.6') },
          { head: '34.7', body: '3 tens, 4 ones, 7 tenths: 30 + 4 + 0.7.', visual: eq('30 + 4 + 0.7 = 34.7') },
        ]}
      />
    )),
    s('pv', 'Place value', 'TB 4B p. 4', () => <DecPV n="42.8" />),
    s('line', 'On a number line', 'TB 4B p. 5', () => <DecLineRead from={0} to={2} step={0.1} dp={1} marks={[1.4, 0.7]} letters={['K', 'L']} intro="Each small step is 0.1." />),
    s('measures', 'Tenths in measures', 'TB 4B p. 6', () => <AskAbout tag="measures" scene="kitchen" intro="Rulers, scales and jugs show tenths." visual={<NLine from={0} to={2} step={0.1} dp={1} labelEvery={10} points={[{ v: 1.5, label: '1.5 ℓ' }]} />} qs={[w('A paper clip is 9 tenths of 1 cm. Write it as a decimal.', '0.9 cm', '9 cm', '0.09 cm'), w('A pencil is 6 cm and 2 tenths. How long is it?', '6.2 cm', '62 cm', '6.02 cm'), w('A bag of beans: 7 tenths of 1 kg.', '0.7 kg', '7.0 kg', '0.07 kg'), w('A bottle has 1 ℓ and 5 tenths. How much is that?', '1.5 ℓ', '15 ℓ', '1.05 ℓ')]} />),
  ]),
  section(C9, 'hundredths', '1 whole in 100 equal parts: 1 hundredth, 0.01. 10 hundredths make 1 tenth.', { scene: 'paper', sprites: ['coin'] }, [
    s('teach', '1 hundredth = 0.01', 'TB 4B pp. 7–8', () => (
      <Teach
        title="Hundredths"
        scene="sky"
        guide={{ who: 'bolt', text: '1 cent is a hundredth of a dollar!' }}
        cards={[
          { head: '1/100 = 0.01', body: '1 square out of 100.', visual: <HundredGrid shaded={1} /> },
          { head: '0.08', body: '8 hundredths.', visual: <HundredGrid shaded={8} /> },
          { head: '0.10 = 0.1', body: '10 hundredths = 1 tenth.', visual: <HundredGrid shaded={10} /> },
          { head: '0.27', body: '2 tenths and 7 hundredths = 27 hundredths.', visual: <HundredGrid shaded={27} /> },
        ]}
      />
    )),
    s('pv', 'Place value', 'TB 4B p. 9', () => <DecPV n="3.45" />),
    s('pv2', '25.03', 'TB 4B p. 9', () => <DecPV n="25.03" />, ['The 0 in the tenths place holds the place.']),
    s('line', 'On a number line', 'TB 4B p. 10', () => <DecLineRead from={0.1} to={0.3} step={0.01} dp={2} marks={[0.16, 0.23]} letters={['P', 'Q']} />),
    s('money', 'Money and measures', 'TB 4B p. 11', () => <AskAbout tag="hundredths" scene="market" visual={row(<><HundredGrid shaded={85} size={6} /><HundredGrid shaded={41} size={6} /></>)} qs={[w('$1.85 is 1 dollar and how many cents?', '85 cents', '8 cents', '185 cents'), w('A suitcase is 36 kg and 85 hundredths of 1 kg.', '36.85 kg', '36.085 kg', '3685 kg'), w('Kai is 1 m 41 cm tall. In metres that is …', '1.41 m', '14.1 m', '1.041 m')]} />, ['1 cm = 0.01 m, so 41 cm = 0.41 m.']),
  ]),
  section(C9, 'thousandths', '1 whole in 1000 equal parts: 1 thousandth, 0.001. Grams in kilograms, millilitres in litres, metres in kilometres.', { scene: 'paper', sprites: ['gem'] }, [
    s('teach', '1 thousandth = 0.001', 'TB 4B pp. 12–13', () => (
      <Teach
        title="Thousandths"
        scene="sky"
        guide={{ who: 'jessie', text: '10 thousandths make 1 hundredth.' }}
        cards={[
          { head: '1/1000 = 0.001', body: 'One hundredth cut into 10 more pieces.', visual: <NLine from={0} to={0.01} step={0.001} dp={3} labelEvery={5} points={[{ v: 0.005, label: '0.005' }]} /> },
          { head: '0.056', body: '5 hundredths and 6 thousandths = 56 thousandths.', visual: eq('0.05 + 0.006 = 0.056') },
          { head: '6.542', body: '6 + 0.5 + 0.04 + 0.002', visual: eq('6 + 0.5 + 0.04 + 0.002') },
          { head: 'in measures', body: '1 g = 0.001 kg · 1 mℓ = 0.001 ℓ · 1 m = 0.001 km', visual: eq('1235 g = 1.235 kg') },
        ]}
      />
    )),
    s('pv', 'Place value', 'TB 4B p. 14', () => <DecPV n="45.079" />),
    s('line', 'On a number line', 'TB 4B p. 15', () => <DecLineRead from={0.01} to={0.02} step={0.001} dp={3} marks={[0.014, 0.018]} letters={['R', 'S']} labelEvery={5} />),
    s('line2', 'Zoom in', 'TB 4B p. 15', () => <DecLineRead from={5.65} to={5.66} step={0.001} dp={3} marks={[5.657]} letters={['T']} labelEvery={5} />),
  ]),
  section(C9, 'compare', 'Compare decimals place by place from the left. Line up the decimal points.', { scene: 'paper', sprites: ['trophy'] }, [
    s('pairs', 'Compare', 'TB 4B pp. 17–18', () => <DecCompare pairs={[['2.4', '2.7'], ['3.24', '3.29'], ['5.312', '5.315'], ['4.23', '4.5']]} />, ['4.23 vs 4.5: compare tenths first. 2 tenths < 5 tenths, so 4.23 < 4.5, even though 23 > 5.']),
    s('order', 'Order', 'TB 4B p. 18', () => <DecOrder nums={['1.506', '1.625', '1.5']} />),
    s('order2', 'Order', 'TB 4B p. 19', () => <DecOrder nums={['9.036', '9.36', '9.063']} begin="greatest" />),
  ]),
  section(C9, 'patterns', '0.1, 0.01 or 0.001 more or less; continue patterns of decimals.', { scene: 'rail', sprites: ['tram'] }, [
    s('more', 'More or less', 'TB 4B p. 20', () => <AskAbout tag="decimal patterns" scene="paper" visual={<PVChart n="0.7" />} qs={[w('0.1 more than 0.7', '0.8', '0.71', '1.7'), w('0.01 more than 0.7', '0.71', '0.8', '0.701'), w('0.001 less than 0.7', '0.699', '0.69', '0.6'), w('0.01 more than 2.63', '2.64', '2.73', '2.631'), w('0.1 less than 67.2', '67.1', '67.19', '66.2')]} />),
    s('seq', 'Continue the pattern', 'TB 4B pp. 21–22', () => <SeqAsk items={[{ seq: ['0.4', '0.6', '0.8', '1.0', '1.2'], blank: 3, wrong: ['0.10', '0.9'], rule: '+0.2' }, { seq: ['1.40', '1.42', '1.44', '1.46', '1.48'], blank: 3, wrong: ['1.56', '1.406'], rule: '+0.02' }, { seq: ['91.568', '91.566', '91.564', '91.562'], blank: 2, wrong: ['91.546', '91.664'], rule: '−0.002' }, { seq: ['3.752', '4.752', '5.752', '6.752'], blank: 2, wrong: ['3.952', '5.762'], rule: '+1' }]} />),
  ]),
  section(C9, 'rounding', 'Round decimals to the nearest whole number, 1 decimal place or 2 decimal places.', { scene: 'paper', sprites: ['star'] }, [
    s('whole', 'To the nearest whole number', 'TB 4B pp. 23–24', () => (
      <Teach
        title="Look at the tenths"
        scene="sky"
        guide={{ who: 'ravi', text: 'Same rule as before: 5 or more, round up.' }}
        cards={[
          { head: '42.6 → 43', body: '42.6 is nearer to 43.', visual: <RoundLine x={42.6} to={1} /> },
          { head: '35.2 → 35', body: '35.2 is nearer to 35.', visual: <RoundLine x={35.2} to={1} /> },
          { head: '27.5 → 28', body: 'Halfway: round up.', visual: <RoundLine x={27.5} to={1} /> },
          { head: '56.28 → 56', body: 'Look only at the tenths digit: 2.', visual: <RoundLine x={56.28} to={1} /> },
        ]}
      />
    )),
    s('1dp', 'To 1 decimal place', 'TB 4B p. 25', () => <RoundIt intro="Look at the hundredths digit." items={[{ x: 9.57, to: 0.1 }, { x: 87.13, to: 0.1 }, { x: 3.76, to: 0.1 }, { x: 0.61, to: 0.1 }]} />),
    s('2dp', 'To 2 decimal places', 'TB 4B p. 26', () => <RoundIt intro="Look at the thousandths digit." items={[{ x: 3.495, to: 0.01 }, { x: 15.832, to: 0.01 }, { x: 8.142, to: 0.01 }]} />, ['3.495 → 3.50: keep the 0 to show it is correct to 2 decimal places.']),
  ]),
  section(C9, 'f2d', 'Change a fraction to a decimal: make the denominator 10, 100 or 1000.', { scene: 'paper', sprites: ['tart'] }, [
    s('teach', 'Fractions to decimals', 'TB 4B pp. 27–28', () => (
      <Teach
        title="Make it tenths or hundredths"
        scene="sky"
        guide={{ who: 'pip', text: 'Multiply top and bottom by the same number.' }}
        cards={[
          { head: '1/2 = 5/10 = 0.5', body: '× 5', visual: <HundredGrid shaded={50} tenths /> },
          { head: '4/5 = 8/10 = 0.8', body: '× 2', visual: <HundredGrid shaded={80} tenths /> },
          { head: '3/4 = 75/100 = 0.75', body: '× 25', visual: <HundredGrid shaded={75} /> },
          { head: 'improper and mixed', body: '7 4/20 = 7 2/10 = 7.2 · 27/25 = 108/100 = 1.08', visual: eq('27/25 = 1.08') },
        ]}
      />
    )),
    s('try', 'Convert', 'TB 4B p. 28', () => <FracToDec items={[{ f: [2, 5] }, { f: [39, 100] }, { f: [13, 25], whole: 2 }, { f: [9, 4] }]} />),
  ]),
  section(C9, 'd2f', 'Change a decimal to a fraction in its simplest form.', { scene: 'paper', sprites: ['tart'] }, [
    s('teach', 'Decimals to fractions', 'TB 4B p. 29', () => (
      <Teach
        title="Read the place, then simplify"
        scene="sky"
        guide={{ who: 'jessie', text: '0.12 is twelve hundredths.' }}
        cards={[
          { head: '0.4 = 4/10 = 2/5', body: 'Divide by 2.', visual: <HundredGrid shaded={40} tenths /> },
          { head: '0.12 = 12/100 = 3/25', body: 'Divide by 4.', visual: <HundredGrid shaded={12} /> },
          { head: '5.75 = 5 75/100 = 5 3/4', body: 'Keep the whole number.', visual: eq('5.75 = 5 3/4') },
        ]}
      />
    )),
    s('try', 'Convert', 'TB 4B p. 29', () => <DecToFrac items={['0.8', '0.55', '3.2', '9.05']} />),
  ]),
  section(C9, 'around', 'Fuel pumps, supermarket scales, rainfall and race times: decimals measure our world.', { scene: 'market', sprites: ['coin', 'bag'] }, [
    s('scale', 'At the supermarket', 'TB 4B p. 30', () => <AskAbout tag="mathematics around us" scene="market" intro="Fruit is weighed in kilograms to 3 decimal places." visual={<DataTable head={['Bag', 'Mass (kg)']} rows={[['grapes', '0.875'], ['apples', '1.205'], ['mangoes', '1.25'], ['bananas', '0.9']]} />} qs={[w('Which bag is the heaviest?', 'mangoes', 'apples', 'grapes'), w('Which is the lightest?', 'grapes', 'bananas', 'apples'), w('The apples rounded to 1 decimal place?', '1.2 kg', '1.3 kg', '1.21 kg'), w('How many grams do the grapes weigh?', '875 g', '87.5 g', '8750 g')]} />),
    s('rain', 'Rainfall', 'TB 4B p. 30 · more', () => <AskAbout tag="mathematics around us" scene="class" intro="The weather station recorded rainfall in centimetres: Monday 2.35, Tuesday 0.8, Wednesday 2.4, Thursday 0.08." visual={<NLine from={0} to={3} step={0.1} dp={1} labelEvery={10} points={[{ v: 2.35, label: 'Mon' }, { v: 0.8, label: 'Tue', colour: '#3f81e8' }, { v: 2.4, label: 'Wed', colour: '#2e8a3c' }, { v: 0.08, label: 'Thu', colour: '#a565f0' }]} />} qs={[w('Which day had the most rain?', 'Wednesday', 'Monday', 'Tuesday'), w('Which day had the least?', 'Thursday', 'Tuesday', 'Monday'), w('Tuesday’s rainfall was how many times Thursday’s?', 10, 100, 8)]} />),
    s('race', 'Race results', 'TB 4B p. 30 · more', () => <DecOrder nums={['12.05', '11.98', '12.5', '12.009']} />, ['In a race the smallest time wins.']),
  ]),
  section(C9, 'think', 'Is 2.10 bigger than 2.5 because 10 is bigger than 5?', { scene: 'paper', sprites: ['dice'] }, [
    s('claim', 'Who is right?', 'TB 4B p. 30', () => <ClaimVote prompt={<>Which is greater, 2.10 or 2.5?</>} visual={<NLine from={2} to={3} step={0.1} dp={1} labelEvery={5} points={[{ v: 2.1, label: '2.10' }, { v: 2.5, label: '2.5', colour: '#3f81e8' }]} />} claims={[{ who: 'bolt', text: '2.10, because 10 is more than 5.', right: false }, { who: 'pip', text: '2.5, because 5 tenths is more than 1 tenth.', right: true }]} why="2.10 is 2 and 10 hundredths = 2 and 1 tenth. 2.5 is 2 and 5 tenths. Compare place by place, not the digits after the point as a whole number." />),
  ]),
  section(C9, 'learnt', 'Tenths, hundredths, thousandths, comparing, rounding and converting: a summary and a review.', { scene: 'space', sprites: ['trophy', 'star'] }, [
    s('learnt', 'What Have I Learnt?', 'TB 4B pp. 31–32', () => (
      <Teach
        title="What have I learnt?"
        scene="sky"
        guide={{ who: 'bolt', text: 'Every place is 10 times the next.' }}
        cards={[
          { head: 'place value', body: '4.683 = 4 + 0.6 + 0.08 + 0.003', visual: eq('4 | 6 | 8 | 3') },
          { head: 'rounding', body: '5.609 ≈ 6 (whole) ≈ 5.6 (1 d.p.) ≈ 5.61 (2 d.p.)', visual: <RoundLine x={5.609} to={0.01} /> },
          { head: 'fractions ↔ decimals', body: '2 3/5 = 2.6 · 13/2 = 6.5 · 0.7 = 7/10 · 4.05 = 4 1/20', visual: eq('13/2 = 6.5') },
        ]}
      />
    )),
    s('review', 'Review', 'TB 4B p. 32 · review', () => <Quiz title="review" qs={[{ prompt: 'What is the value of the digit 8 in 4.683?', visual: <PVChart n="4.683" />, options: ['0.08', '0.8', '8'], answer: '0.08' }, { prompt: 'Which is the greatest?', visual: eq('5.5 · 5.05 · 5.55'), options: ['5.55', '5.5', '5.05'], answer: '5.55' }, { prompt: 'Round 4.675 to 2 decimal places.', visual: eq('4.675'), options: ['4.68', '4.67', '4.7'], answer: '4.68' }, { prompt: 'Express 0.55 as a fraction in its simplest form.', visual: <HundredGrid shaded={55} size={6} />, options: ['11/20', '55/10', '5/11'], answer: '11/20' }]} />),
  ]),
]

const c9Tries: Deck[] = [
  letsTry(C9, 1, 'tenths', '4', 'Tenths', { scene: 'paper', sprites: ['melon'] },
    [s('a', 'Let’s Try 1–2', 'TB 4B p. 4', () => <AskAbout tag="tenths" scene="paper" visual={(qi) => <PVChart n={['16.2', '73.5', '54.8'][Math.min(qi, 2)]} />} qs={[w('What is the value of the digit 2 in 16.2?', '0.2', '2', '20'), w('Which digit is in the tenths place of 73.5?', 5, 3, 7), w('50 + 4 + 0.8 = ?', '54.8', '50.48', '5.48')]} />)],
    [s('m1', 'line', 'more', () => <DecLineRead from={3} to={5} step={0.1} dp={1} marks={[3.6, 4.3]} />)]),
  letsTry(C9, 2, 'hundredths', '11', 'Hundredths', { scene: 'paper', sprites: ['coin'] },
    [s('a', 'Let’s Try 5', 'TB 4B p. 11', () => <AskAbout tag="hundredths" scene="paper" visual={(qi) => <PVChart n={['2.86', '603.04', '75.81'][Math.min(qi, 2)]} />} qs={[w('What is the value of the digit 6 in 2.86?', '0.06', '0.6', '6'), w('600 + 3 + 0.04 = ?', '603.04', '603.4', '630.04'), w('70 + 5 + 0.8 + 0.01 = ?', '75.81', '75.18', '7.581')]} />)],
    [s('m1', 'line', 'more', () => <DecLineRead from={1.2} to={1.4} step={0.01} dp={2} marks={[1.27, 1.33]} />)]),
  letsTry(C9, 3, 'thousandths', '16', 'Thousandths', { scene: 'paper', sprites: ['gem'] },
    [s('a', 'Let’s Try 8', 'TB 4B p. 16', () => <AskAbout tag="thousandths" scene="paper" visual={(qi) => <PVChart n={['2.386', '45.079', '50.136'][Math.min(qi, 2)]} />} qs={[w('What is the value of the digit 6 in 2.386?', '0.006', '0.06', '0.6'), w('Which digit is in the thousandths place of 45.079?', 9, 7, 0), w('50 + 0.1 + 0.03 + 0.006 = ?', '50.136', '50.1036', '53.16')]} />)],
    [s('m1', 'grams', 'more', () => <AskAbout tag="thousandths" scene="kitchen" visual={eq('1 g = 0.001 kg')} qs={[w('450 g = ? kg', '0.45 kg', '4.5 kg', '0.045 kg'), w('2 kg 5 g = ? kg', '2.005 kg', '2.5 kg', '2.05 kg')]} />)]),
  letsTry(C9, 4, 'compare', '19', 'Compare and order', { scene: 'paper', sprites: ['trophy'] },
    [s('a', 'Let’s Try 10', 'TB 4B p. 19', () => <DecCompare pairs={[['4.23', '4.5'], ['1.632', '1.627']]} />), s('b', 'Let’s Try 11', 'TB 4B p. 19', () => <DecOrder nums={['5.5', '5.05', '5.55']} />)],
    [s('m1', 'more', 'more', () => <DecOrder nums={['0.7', '0.075', '0.71', '0.17']} begin="greatest" />)]),
  letsTry(C9, 5, 'patterns', '22', 'Patterns', { scene: 'rail', sprites: ['tram'] },
    [s('a', 'Let’s Try 12', 'TB 4B p. 22', () => <SeqAsk items={[{ seq: ['2.6', '2.3', '2.0', '1.7', '1.4'], blank: 3, wrong: ['1.9', '1.8'], rule: '−0.3' }, { seq: ['4.08', '4.12', '4.16', '4.20', '4.24'], blank: 3, wrong: ['4.02', '4.18'], rule: '+0.04' }, { seq: ['2.328', '2.338', '2.348', '2.358'], blank: 3, wrong: ['2.368', '2.359'], rule: '+0.01' }]} />)],
    [s('m1', 'more', 'more', () => <SeqAsk items={[{ seq: ['6.49', '6.39', '6.29', '6.19'], blank: 2, wrong: ['6.28', '6.30'] }, { seq: ['3.72', '3.82', '3.92', '4.02'], blank: 3, wrong: ['3.102', '4.92'] }]} />)]),
  letsTry(C9, 6, 'rounding', '26', 'Rounding', { scene: 'paper', sprites: ['star'] },
    [s('a', 'Let’s Try 13', 'TB 4B p. 24', () => <RoundIt items={[{ x: 10.3, to: 1 }, { x: 42.85, to: 1 }]} />), s('b', 'Let’s Try 14', 'TB 4B p. 26', () => <RoundIt items={[{ x: 3.76, to: 0.1 }, { x: 0.61, to: 1 }, { x: 3.47, to: 0.1 }, { x: 8.142, to: 0.01 }, { x: 4.675, to: 0.01 }, { x: 8.413, to: 0.1 }]} />)],
    [s('m1', 'more', 'more', () => <RoundIt items={[{ x: 9.96, to: 0.1 }, { x: 0.995, to: 0.01 }]} />)]),
  letsTry(C9, 7, 'f2d', '28', 'Fractions to decimals', { scene: 'paper', sprites: ['tart'] },
    [s('a', 'Let’s Try 15', 'TB 4B p. 28', () => <FracToDec items={[{ f: [2, 5] }, { f: [39, 100] }, { f: [13, 25], whole: 2 }, { f: [9, 4] }]} />)],
    [s('m1', 'more', 'more', () => <FracToDec items={[{ f: [7, 20] }, { f: [3, 8] }]} />)]),
  letsTry(C9, 8, 'd2f', '29', 'Decimals to fractions', { scene: 'paper', sprites: ['tart'] },
    [s('a', 'Let’s Try 16', 'TB 4B p. 29', () => <DecToFrac items={['0.8', '0.55', '3.2', '9.05']} />)],
    [s('m1', 'more', 'more', () => <DecToFrac items={['0.25', '1.125']} />)]),
]

const c9Tools: Deck[] = [
  tool(C9, 'p4-decpv', 'Decimal place value', 'Tenths, hundredths and thousandths in a chart.', 'thousandths', 'paper', ['gem'], () => <DecPV n="27.346" />),
  tool(C9, 'p4-decline', 'Decimal number line', 'Read decimals on a number line.', 'hundredths', 'paper', ['coin'], () => <DecLineRead from={4.5} to={4.7} step={0.01} dp={2} marks={[4.53, 4.61, 4.68]} />),
]

// ===========================================================================
// Chapter 10: Four Operations of Decimals
// ===========================================================================

const c10: Deck[] = [
  section(C10, 'opener', 'Cycling the park connectors: 6.93 km, 4.3 km, 10.9 km. How far is a whole route? Adding, subtracting, multiplying and dividing decimals.', { scene: 'park', sprites: ['tree', 'bus'] }, [
    s('ride', 'A cycling route', 'TB 4B p. 33', () => (
      <Story
        scene="park"
        cast={[{ who: 'jessie', x: 16 }, { who: 'ravi', x: 80, flip: true }]}
        lines={[
          { who: 'jessie', text: 'Park connector A is *6.93 km*. Connector B is *4.3 km*.', show: <DataTable head={['Connector', 'A', 'B', 'C', 'D', 'E']} rows={[['Length (km)', '6.93', '4.3', '10.9', '7.85', '5.9']]} /> },
          { who: 'ravi', text: 'Line up the *decimal points*, then add like whole numbers: *6.93 + 4.30 = 11.23 km*.', show: eq('6.93 + 4.30 = 11.23') },
          { who: 'jessie', text: 'How much longer is C than A? *10.9 − 6.93 = 3.97 km*.', show: eq('10.90 − 6.93 = 3.97') },
        ]}
      />
    )),
  ], 10),
  section(C10, 'add', 'Add decimals: line up the decimal points and add place by place, regrouping as with whole numbers.', { scene: 'paper', sprites: ['coin'] }, [
    s('1.8', '1.8 + 0.6', 'TB 4B p. 34', () => <DecColumn a="1.8" b="0.6" op="+" />, ['14 tenths = 1 one 4 tenths.']),
    s('2.15', '2.15 + 1.07', 'TB 4B p. 35', () => <DecColumn a="2.15" b="1.07" op="+" />),
    s('8.07', '8.07 + 43.6', 'TB 4B p. 35', () => <DecColumn a="8.07" b="43.60" op="+" />, ['Write 43.6 as 43.60 so both have 2 decimal places.']),
    s('bags', 'Two bags', 'TB 4B p. 36', () => <DecColumn a="23.45" b="12.58" op="+" story={<>A bag of rice has a mass of <b>23.45 kg</b>. A bag of flour has a mass of <b>12.58 kg</b>. Find the total mass.</>} />),
  ]),
  section(C10, 'sub', 'Subtract decimals: line up the decimal points; regroup across places, and across the decimal point.', { scene: 'paper', sprites: ['coin'] }, [
    s('3.4', '3.4 − 1.9', 'TB 4B p. 37', () => <DecColumn a="3.4" b="1.9" op="-" />),
    s('6.08', '6.08 − 2.53', 'TB 4B p. 37', () => <DecColumn a="6.08" b="2.53" op="-" />),
    s('38.2', '38.2 − 15.74', 'TB 4B p. 38', () => <DecColumn a="38.20" b="15.74" op="-" />),
    s('50', '50 − 6.03', 'TB 4B p. 39', () => <DecColumn a="50.00" b="6.03" op="-" story={<>Ms Wong paid <b>$50</b> for a meal that cost <b>$6.03</b>. How much change did she get?</>} />, ['50 = 50.00: regroup 5 tens all the way down to hundredths.']),
  ]),
  section(C10, 'word1', 'Word problems with adding and subtracting decimals.', { scene: 'market', sprites: ['coin', 'bag'] }, [
    s('ribbon', 'Two ribbons', 'TB 4B p. 40', () => <BarProblem text="A red ribbon is 3.9 m long. It is 1.02 m longer than a blue ribbon. What is the total length of both ribbons?" model={<BarModel rows={[{ name: 'red ribbon', parts: [{ v: '?', w: 2.88 }, { v: '1.02 m', w: 1.02, tone: 3 }] }, { name: 'blue ribbon', parts: [{ v: '?', w: 2.88, tone: 1 }] }]} total={{ v: '?' }} />} qs={[w('How long is the blue ribbon?', '2.88 m', '4.92 m', '2.98 m'), w('Total length?', '6.78 m', '8.82 m', '6.88 m')]} />),
    s('change', 'Change from $50', 'TB 4B p. 41', () => <BarProblem text="Mrs Rao bought fish for $5.25 and meat for $11.80. She paid with a $50 note. How much change did she get?" model={<BarModel rows={[{ parts: [{ v: '$5.25', w: 5.25, label: 'fish' }, { v: '$11.80', w: 11.8, tone: 1, label: 'meat' }, { v: '?', w: 32.95, tone: 3, label: 'change' }] }]} total={{ v: '$50' }} />} qs={[w('How much did she spend?', '$17.05', '$16.05', '$17.15'), w('How much change?', '$32.95', '$33.95', '$32.05')]} />),
  ]),
  section(C10, 'mul', 'Multiply decimals by a 1-digit whole number: multiply as whole numbers, then place the decimal point.', { scene: 'paper', sprites: ['juice'] }, [
    s('facts', 'Tenths and hundredths', 'TB 4B p. 43', () => <PlaceFacts items={[{ k: 4, e: -1, b: 2, op: '×' }, { k: 4, e: -2, b: 2, op: '×' }, { k: 6, e: -1, b: 3, op: '×' }, { k: 7, e: -2, b: 5, op: '×' }]} />, ['4 tenths × 2 = 8 tenths = 0.8. 4 hundredths × 2 = 8 hundredths = 0.08.']),
    s('1.3', '1.3 × 6', 'TB 4B p. 44', () => <DecMul a="1.3" b={6} story={<>A bottle holds <b>1.3 ℓ</b> of juice. How much do <b>6</b> bottles hold?</>} />),
    s('try', 'Your turn', 'TB 4B p. 44 · more', () => <DecMul />),
  ]),
  section(C10, 'div', 'Divide decimals by a 1-digit whole number; keep dividing past the decimal point; round the quotient.', { scene: 'paper', sprites: ['gem'] }, [
    s('facts', 'Tenths and hundredths', 'TB 4B p. 45', () => <PlaceFacts items={[{ k: 6, e: -1, b: 3, op: '÷' }, { k: 16, e: -2, b: 8, op: '÷' }, { k: 36, e: -1, b: 3, op: '÷' }]} />),
    s('3.6', '3.6 ÷ 3', 'TB 4B p. 46', () => <DecDiv a="3.6" b={3} />),
    s('5.6', '5.6 ÷ 2', 'TB 4B p. 47', () => <DecDiv a="5.6" b={2} />, ['1 one left over = 10 tenths. 10 + 6 = 16 tenths.']),
    s('2÷4', 'Whole numbers: 2 ÷ 4', 'TB 4B p. 48', () => <DecDiv a="2" b={4} story={<>Share <b>2 ℓ</b> of soup equally among <b>4</b> bowls.</>} />, ['2 = 2.0 = 20 tenths. 20 tenths ÷ 4 = 5 tenths = 0.5.']),
    s('6÷5', '6 ÷ 5', 'TB 4B p. 49', () => <DecDiv a="6" b={5} />),
    s('8÷3', 'Rounding the quotient', 'TB 4B pp. 50–51', () => <DecDiv a="8" b={3} round={1} story={<>8 ÷ 3 never ends: 2.666… Give it correct to <b>1 decimal place</b>. Divide to 2 decimal places, then round.</>} />),
  ]),
  section(C10, 'word2', 'Word problems with multiplying and dividing decimals.', { scene: 'market', sprites: ['book', 'coin'] }, [
    s('books', 'Six books', 'TB 4B p. 52', () => <DecMul a="3.95" b={6} story={<>A storybook costs <b>$3.95</b>. How much do <b>6</b> storybooks cost?</>} />),
    s('rope', 'Two ropes', 'TB 4B p. 52', () => <BarProblem text="Rope A is 7 times as long as Rope B. Rope A is 173.6 m long. What is the total length of both ropes?" model={<BarModel rows={[{ name: 'Rope A', parts: [...Array(7).keys()].map(() => ({ v: '', w: 1 })) }, { name: 'Rope B', parts: [{ v: '', w: 1, tone: 1 }] }]} braces={[{ row: 0, from: 0, to: 6, v: '173.6 m' }]} total={{ v: '?' }} />} qs={[w('7 units = 173.6 m. 1 unit = ?', '24.8 m', '24.08 m', '1215.2 m'), w('8 units = ?', '198.4 m', '173.6 m', '148.8 m')]} />),
  ]),
  section(C10, 'around', 'Unit prices: is the bigger pack really cheaper? Bills, bus fares and fuel.', { scene: 'market', sprites: ['juice', 'coin'] }, [
    s('packs', 'Which is the better buy?', 'TB 4B p. 53', () => <AskAbout tag="mathematics around us" scene="market" intro="Pack A: 12 cans for $7.55. Pack B: 24 cans for $16.90." visual={row(<>{eq('12 cans · $7.55')}{eq('24 cans · $16.90')}</>)} qs={[w('How much would 24 cans cost using Pack A twice?', '$15.10', '$14.10', '$16.90'), w('Which is cheaper for 24 cans?', 'two of Pack A', 'one Pack B'), w('How much is saved?', '$1.80', '$1.20', '$2.80')]} />, ['Bigger packs are not always cheaper. Compare the cost for the same number.']),
    s('bill', 'A café bill', 'TB 4B p. 53 · more', () => <AskAbout tag="mathematics around us" scene="kitchen" intro="Lunch for 4: chicken rice $4.50 each, iced tea $1.80 each." visual={<DataTable head={['Item', 'Price', 'Quantity']} rows={[['Chicken rice', '$4.50', 4], ['Iced tea', '$1.80', 4]]} />} qs={[w('Cost of 4 chicken rice?', '$18.00', '$16.50', '$18.50'), w('Total bill?', '$25.20', '$24.20', '$6.30'), w('Shared equally, how much does each person pay?', '$6.30', '$6.20', '$25.20')]} />),
    s('fuel', 'Taxi fare', 'TB 4B p. 53 · more', () => <AskAbout tag="mathematics around us" scene="rail" intro="A taxi charges $4.10 to start and $0.25 for every 400 m after that." visual={eq('$4.10 + 6 × $0.25')} qs={[w('After 6 lots of 400 m, how much is added?', '$1.50', '$1.25', '$2.50'), w('What is the fare?', '$5.60', '$4.35', '$6.10')]} />),
  ]),
  section(C10, 'think', 'Check by estimating; solve two unknowns with a model.', { scene: 'paper', sprites: ['dice'] }, [
    s('estimate', 'Who is right?', 'TB 4B p. 54', () => <ClaimVote prompt={<>2.03 × 2 = ?</>} visual={eq('2.03 × 2')} claims={[{ who: 'bolt', text: '4.6: 2 × 2 = 4 and 3 × 2 = 6.', right: false }, { who: 'jessie', text: '4.06: 3 hundredths × 2 = 6 hundredths.', right: true }]} why="The 3 is in the hundredths place, so 2.03 × 2 = 4 ones and 6 hundredths = 4.06." />),
    s('cups', 'Cups and plates', 'TB 4B p. 54', () => <AskAbout tag="thinking aloud" scene="kitchen" intro="5 cups and 6 plates cost $58. 2 cups and 2 plates cost $20.60." visual={row(<>{eq('5 C + 6 P = $58')}{eq('2 C + 2 P = $20.60')}</>)} qs={[w('1 cup and 1 plate cost …', '$10.30', '$20.60', '$5.15'), w('So 5 cups and 5 plates cost …', '$51.50', '$58', '$41.20'), w('Then 1 plate costs …', '$6.50', '$3.80', '$10.30'), w('And 1 cup costs …', '$3.80', '$6.50', '$4.30')]} />),
  ]),
  section(C10, 'learnt', 'The four operations with decimals: a summary and a review.', { scene: 'space', sprites: ['trophy', 'star'] }, [
    s('learnt', 'What Have I Learnt?', 'TB 4B pp. 55–56', () => (
      <Teach
        title="What have I learnt?"
        scene="sky"
        guide={{ who: 'ravi', text: 'Line up the points!' }}
        cards={[
          { head: 'add and subtract', body: '23.07 + 5.29 = 28.36 · 3.6 − 2.45 = 1.15', visual: eq('23.07 + 5.29 = 28.36') },
          { head: 'multiply', body: '3.24 × 7 = 22.68', visual: eq('3.24 × 7 = 22.68') },
          { head: 'divide', body: '6.9 ÷ 3 = 2.3 · 4 ÷ 5 = 0.8 · 5 ÷ 4 = 1.25', visual: eq('5 ÷ 4 = 1.25') },
          { head: 'round the quotient', body: '7 ÷ 9 ≈ 0.8 · 22 ÷ 7 ≈ 3.14', visual: eq('22 ÷ 7 ≈ 3.14') },
        ]}
      />
    )),
    s('review', 'Review', 'TB 4B p. 56 · review', () => <Quiz title="review" qs={[{ prompt: '52.61 + 3.84 = ?', visual: eq('52.61 + 3.84'), options: ['56.45', '55.45', '91.01'], answer: '56.45' }, { prompt: '40 − 2.34 = ?', visual: eq('40.00 − 2.34'), options: ['37.66', '38.66', '37.76'], answer: '37.66' }, { prompt: '0.85 × 9 = ?', visual: eq('0.85 × 9'), options: ['7.65', '76.5', '7.25'], answer: '7.65' }, { prompt: '0.51 ÷ 3 = ?', visual: eq('0.51 ÷ 3'), options: ['0.17', '1.7', '0.017'], answer: '0.17' }, { prompt: '9 ÷ 4 correct to 1 decimal place', visual: eq('9 ÷ 4 = 2.25'), options: ['2.3', '2.2', '2.25'], answer: '2.3' }]} />),
  ]),
]

const c10Tries: Deck[] = [
  letsTry(C10, 1, 'add', '36', 'Add', { scene: 'paper', sprites: ['coin'] },
    [s('a', 'Let’s Try 1(a)', 'TB 4B p. 36', () => <DecColumn a="52.61" b="3.84" op="+" />), s('b', 'Let’s Try 1(b)', 'TB 4B p. 36', () => <DecColumn a="25.06" b="0.85" op="+" />), s('c', 'Let’s Try 1(c)', 'TB 4B p. 36', () => <DecColumn a="7.06" b="2.90" op="+" />), s('d', 'Let’s Try 1(d)', 'TB 4B p. 36', () => <DecColumn a="20.56" b="0.74" op="+" />)],
    [s('m1', 'your turn', 'more', () => <DecColumn op="+" />)]),
  letsTry(C10, 2, 'sub', '39', 'Subtract', { scene: 'paper', sprites: ['coin'] },
    [s('a', 'Let’s Try 2(a)', 'TB 4B p. 39', () => <DecColumn a="52.61" b="3.84" op="-" />), s('b', 'Let’s Try 2(b)', 'TB 4B p. 39', () => <DecColumn a="25.06" b="12.70" op="-" />), s('c', 'Let’s Try 2(c)', 'TB 4B p. 39', () => <DecColumn a="1.50" b="0.68" op="-" />), s('d', 'Let’s Try 2(d)', 'TB 4B p. 39', () => <DecColumn a="40.00" b="2.34" op="-" />)],
    [s('m1', 'your turn', 'more', () => <DecColumn op="-" />)]),
  letsTry(C10, 3, 'word1', '42', 'Word problems', { scene: 'park', sprites: ['trophy'] },
    [s('a', 'Let’s Try 3(a)', 'TB 4B p. 42', () => <BarProblem text="In a week Mr Chua ran 24.3 km and swam 14.18 km. How much farther did he run than swim?" model={<BarModel rows={[{ name: 'ran', parts: [{ v: '24.3 km', w: 24.3 }] }, { name: 'swam', parts: [{ v: '14.18 km', w: 14.18, tone: 1 }, { v: '?', w: 10.12, tone: 3 }] }]} />} qs={[w('24.3 − 14.18 = ?', '10.12 km', '10.22 km', '38.48 km')]} />), s('b', 'Let’s Try 3(b)', 'TB 4B p. 42', () => <BarProblem text="Two bottles of water hold 3.55 ℓ and 5.68 ℓ. The water is poured into a 10 ℓ tank. How much more water is needed to fill the tank?" model={<BarModel rows={[{ parts: [{ v: '3.55 ℓ', w: 3.55, label: 'first bottle' }, { v: '5.68 ℓ', w: 5.68, tone: 1, label: 'second bottle' }, { v: '?', w: 0.77, tone: 3 }] }]} total={{ v: '10 ℓ' }} />} qs={[w('How much water is in the bottles?', '9.23 ℓ', '8.23 ℓ', '9.13 ℓ'), w('How much more is needed?', '0.77 ℓ', '1.77 ℓ', '0.87 ℓ')]} />), s('c', 'Let’s Try 3(c)', 'TB 4B p. 42', () => <BarProblem text="A belt costs $48.50. A watch costs $36.80 more than the belt. How much do both cost?" model={<BarModel unit="$" rows={[{ name: 'belt', parts: [{ v: '$48.50', w: 48.5 }] }, { name: 'watch', parts: [{ v: '$48.50', w: 48.5, tone: 1 }, { v: '$36.80', w: 36.8, tone: 3 }] }]} total={{ v: '?' }} />} qs={[w('How much is the watch?', '$85.30', '$11.70', '$84.30'), w('How much do both cost?', '$133.80', '$85.30', '$132.80')]} />)],
    [s('m1', 'shopping', 'more', () => <DecColumn a="100.00" b="67.45" op="-" story={<>A pair of shoes costs <b>$67.45</b>. How much change from <b>$100</b>?</>} />)]),
  letsTry(C10, 4, 'mul', '44', 'Multiply', { scene: 'paper', sprites: ['juice'] },
    [s('a', 'Let’s Try 5(a)', 'TB 4B p. 44', () => <DecMul a="1.7" b={8} />), s('b', 'Let’s Try 5(b)', 'TB 4B p. 44', () => <DecMul a="20.5" b={4} />), s('c', 'Let’s Try 5(c)', 'TB 4B p. 44', () => <DecMul a="0.85" b={9} />), s('d', 'Let’s Try 5(d)', 'TB 4B p. 44', () => <DecMul a="52.61" b={2} />)],
    [s('m1', 'more', 'more', () => <DecMul />)]),
  letsTry(C10, 5, 'div', '51', 'Divide', { scene: 'paper', sprites: ['gem'] },
    [s('a', 'Let’s Try 7(a)', 'TB 4B p. 51', () => <DecDiv a="7.8" b={6} />), s('b', 'Let’s Try 7(b)', 'TB 4B p. 51', () => <DecDiv a="0.51" b={3} />), s('c', 'Let’s Try 7(c)', 'TB 4B p. 51', () => <DecDiv a="26.8" b={4} />), s('d', 'Let’s Try 7(d)', 'TB 4B p. 51', () => <DecDiv a="3" b={4} />), s('e', 'Let’s Try 7(e)', 'TB 4B p. 51', () => <DecDiv a="32" b={5} />), s('f', 'Let’s Try 7(f)', 'TB 4B p. 51', () => <DecDiv a="9" b={4} round={1} />), s('g', 'Let’s Try 7(g)', 'TB 4B p. 51', () => <DecDiv a="2" b={3} round={1} />), s('h', 'Let’s Try 7(h)', 'TB 4B p. 51', () => <DecDiv a="15" b={7} round={2} />), s('i', 'Let’s Try 7(i)', 'TB 4B p. 51', () => <DecDiv a="20" b={9} round={2} />)],
    [s('m1', 'your turn', 'more', () => <DecDiv />)]),
  letsTry(C10, 6, 'word2', '52', 'Word problems', { scene: 'market', sprites: ['bag'] },
    [s('a', 'Let’s Try 8(a)', 'TB 4B p. 52', () => <BarProblem text="Mrs Low bought 8 bags of sweets at $3.60 each. She paid with $30. How much change did she get?" model={<BarModel rows={[{ parts: [{ v: '8 × $3.60', w: 28.8 }, { v: '?', w: 1.2, tone: 3, label: 'change' }] }]} total={{ v: '$30' }} />} qs={[w('Cost of 8 bags?', '$28.80', '$24.80', '$28.60'), w('Change?', '$1.20', '$1.80', '$2.20')]} />), s('b', 'Let’s Try 8(b)', 'TB 4B p. 52', () => <BarProblem text="A small bag holds 1.2 kg of rice. A big bag holds 3 times as much. How much rice is in both bags?" model={<BarModel rows={[{ name: 'small bag', parts: [{ v: '1.2 kg', w: 1 }] }, { name: 'big bag', parts: [1, 2, 3].map(() => ({ v: '1.2 kg', w: 1, tone: 1 as const })) }]} total={{ v: '?' }} />} qs={[w('How much is in the big bag?', '3.6 kg', '4.2 kg', '0.4 kg'), w('How much in both?', '4.8 kg', '3.6 kg', '4.6 kg')]} />)],
    [s('m1', 'sharing', 'more', () => <DecDiv a="45.6" b={8} story={<>8 friends share a bill of <b>$45.60</b> equally. How much does each pay?</>} />)]),
]

const c10Tools: Deck[] = [
  tool(C10, 'p4-deccol', 'Add and subtract decimals', 'Line up the decimal points.', 'add', 'paper', ['coin'], () => <DecColumn op="+" />),
  tool(C10, 'p4-decmul', 'Multiply a decimal', 'A decimal times a 1-digit number.', 'mul', 'paper', ['juice'], () => <DecMul />),
  tool(C10, 'p4-decdiv', 'Divide a decimal', 'Keep dividing past the decimal point.', 'div', 'paper', ['gem'], () => <DecDiv />),
]

// ===========================================================================
// Chapter 11: Pie Charts
// ===========================================================================

const FRUIT = { title: 'Favourite fruits of 20 pupils', slices: [{ name: 'apples', v: 12, colour: '#e8423f' }, { name: 'oranges', v: 5, colour: '#ff9a2e' }, { name: 'pears', v: 3, colour: '#8bd05a' }] }
const BOOKS = { title: 'Books on a class shelf', slices: [{ name: 'adventure', v: 25, colour: '#3f81e8' }, { name: 'mystery', v: 9, colour: '#a565f0' }, { name: 'comic', v: 6, colour: '#ffd23f' }, { name: 'fantasy', v: 20, colour: '#2e8a3c' }] }
const FISH = { title: 'Fish in an aquarium', slices: [{ name: 'angelfish', v: 15, colour: '#78c8ff' }, { name: 'swordtails', v: 10, colour: '#ff8cb6' }, { name: 'guppies', v: 25, colour: '#ffb36b' }] }

const c11: Deck[] = [
  section(C11, 'opener', 'How does a family spend its money each month? A pie chart shows how a whole is shared out.', { scene: 'class', sprites: ['coin', 'star'] }, [
    s('budget', 'A family budget', 'TB 4B p. 57', () => (
      <Story
        scene="class"
        cast={[{ who: 'ravi', x: 16 }, { who: 'pip', x: 80, flip: true }]}
        lines={[
          { who: 'ravi', text: 'My family spends money on food, rent, transport and savings. Here it is as a *pie chart*.', show: <PieChart title="How a family uses its money" slices={[{ name: 'rent', v: 2 }, { name: 'food', v: 1 }, { name: 'transport', v: 0.5 }, { name: 'savings', v: 0.5 }]} label="name" /> },
          { who: 'pip', text: 'The whole circle is *all* the money. Rent takes *half* of the circle.', show: <PieChart title="How a family uses its money" slices={[{ name: 'rent', v: 2 }, { name: 'food', v: 1 }, { name: 'transport', v: 0.5 }, { name: 'savings', v: 0.5 }]} label="fraction" hi={0} /> },
          { who: 'ravi', text: 'Food is a *quarter*. Transport and savings are *one-eighth* each.', show: eq('1/2 + 1/4 + 1/8 + 1/8 = 1') },
        ]}
      />
    )),
  ], 10),
  section(C11, 'pie', 'Read pie charts: each sector is a part of the whole. Use fractions of the whole to find how many.', { scene: 'class', sprites: ['apple', 'orange'] }, [
    s('table', 'From a table to a pie', 'TB 4B p. 58', () => (
      <Teach
        title="The whole circle is everyone"
        scene="sky"
        guide={{ who: 'jessie', text: 'The bigger the slice, the more it stands for.' }}
        cards={[
          { head: 'a table', body: 'Favourite fruits of 20 pupils.', visual: <DataTable head={['Fruit', 'apples', 'oranges', 'pears', 'Total']} rows={[['Pupils', 12, 5, 3, 20]]} /> },
          { head: 'a pie chart', body: 'The circle is cut into 20 equal parts; apples take 12 of them.', visual: <PieChart {...FRUIT} parts={20} label="value" /> },
          { head: 'as fractions', body: 'apples 12/20 = 3/5 · oranges 5/20 = 1/4 · pears 3/20', visual: <PieChart {...FRUIT} label="fraction" /> },
        ]}
      />
    )),
    s('fruit', 'Read it', 'TB 4B p. 59', () => <ReadPie chart={{ ...FRUIT, label: 'name' }} hi={[0, 1, undefined]} qs={[w('Which fruit is the most popular?', 'apples', 'oranges', 'pears'), w('What fraction of the pupils like oranges?', '1/4', '1/5', '5/12'), w('How many more pupils like apples than pears?', 9, 15, 7)]} />),
    s('ice', 'Ice cream flavours', 'TB 4B p. 60', () => <ReadPie chart={{ title: 'Ice cream sold (100 cups)', slices: [{ name: 'vanilla', v: 30, colour: '#fff1c2' }, { name: 'chocolate', v: 60, colour: '#8a5a3b' }, { name: 'mango', v: 10, colour: '#ffb84d' }], label: 'name' }} qs={[w('Which flavour sold the most?', 'chocolate', 'vanilla', 'mango'), w('What fraction of the cups were chocolate?', '3/5', '1/2', '6/100'), w('Chocolate sold how many times as much as mango?', 6, 2, 3)]} />),
    s('books', 'Books on a shelf', 'TB 4B pp. 61–62', () => <ReadPie chart={{ ...BOOKS, label: 'name' }} qs={[w('There are 60 books. How many are adventure books?', 25, 20, 9), w('What fraction of the books are fantasy?', '1/3', '1/4', '2/5'), w('What fraction are comics?', '1/10', '1/6', '6/10'), w('How many more adventure books than mystery?', 16, 14, 34)]} />),
    s('fish', 'Fractions to numbers', 'TB 4B p. 63', () => <ReadPie chart={{ ...FISH, label: 'fraction' }} intro="There are 50 fish in the aquarium." qs={[w('3/10 are angelfish. How many angelfish?', 15, 30, 10), w('1/5 are swordtails. How many swordtails?', 10, 5, 20), w('The rest are guppies. How many?', 25, 20, 35)]} />),
    s('sports', 'Working backwards', 'TB 4B pp. 64–65', () => <ReadPie chart={{ title: 'Favourite sports', slices: [{ name: 'badminton', v: 120, colour: '#3f81e8' }, { name: 'swimming', v: 75, colour: '#78c8ff' }, { name: 'football', v: 45, colour: '#2e8a3c' }, { name: 'volleyball', v: 30, colour: '#ffd23f' }], label: 'name' }} intro="120 pupils chose badminton: that is 4/9 of all the pupils surveyed." qs={[w('4 units = 120. 1 unit = ?', 30, 40, 480), w('How many pupils were surveyed (9 units)?', 270, 240, 360), w('Volleyball is 1/9. How many?', 30, 45, 15)]} />),
  ]),
  section(C11, 'around', 'Food waste, screen time and a class budget: pie charts in news and reports.', { scene: 'market', sprites: ['apple', 'bag'] }, [
    s('waste', 'Food waste', 'TB 4B p. 67', () => <ReadPie scene="kitchen" chart={{ title: 'Food thrown away at a school canteen in a week (200 kg)', slices: [{ name: 'rice and noodles', v: 100, colour: '#fff1c2' }, { name: 'vegetables', v: 50, colour: '#8bd05a' }, { name: 'meat', v: 25, colour: '#e8423f' }, { name: 'fruit', v: 25, colour: '#ff9a2e' }], label: 'name' }} qs={[w('What fraction of the waste is rice and noodles?', '1/2', '1/4', '1/3'), w('How many kilograms of vegetables were thrown away?', '50 kg', '25 kg', '100 kg'), w('Which is a good way to cut the most waste?', 'serve smaller portions of rice and noodles', 'throw away more fruit', 'cook more meat')]} />),
    s('screen', 'A day in my life', 'TB 4B p. 67 · more', () => <ReadPie chart={{ title: 'How Mei spends 24 hours', slices: [{ name: 'sleep', v: 9, colour: '#3f4a8a' }, { name: 'school', v: 7, colour: '#3f81e8' }, { name: 'homework', v: 2, colour: '#a565f0' }, { name: 'play', v: 3, colour: '#2e8a3c' }, { name: 'meals', v: 2, colour: '#ff9a2e' }, { name: 'screen', v: 1, colour: '#ff8cb6' }], label: 'name' }} qs={[w('What fraction of the day does Mei sleep?', '3/8', '9/12', '1/3'), w('What fraction of the day is school?', '7/24', '1/7', '7/12'), w('Is play time more than 1/8 of the day?', 'No: 3/24 is exactly 1/8', 'Yes: 3 is more than 1', 'Yes: it is the biggest slice')]} />, ['3 out of 24 hours is exactly 1/8.']),
  ]),
  section(C11, 'think', 'Same fraction, different totals.', { scene: 'paper', sprites: ['dice'] }, [
    s('burgers', 'Who sold more?', 'TB 4B p. 68', () => <ClaimVote prompt={<>Shop P sold 200 burgers; 1/2 were chicken. Shop Q sold 500 burgers; 1/4 were chicken.</>} visual={row(<><PieChart title="Shop P" slices={[{ name: 'chicken', v: 1, colour: '#ffb36b' }, { name: 'other', v: 1, colour: '#e3e7f0' }]} label="fraction" size={12} /><PieChart title="Shop Q" slices={[{ name: 'chicken', v: 1, colour: '#ffb36b' }, { name: 'other', v: 3, colour: '#e3e7f0' }]} label="fraction" size={12} /></>)} claims={[{ who: 'bolt', text: 'Shop P sold more chicken burgers: its slice is bigger.', right: false }, { who: 'pip', text: 'Shop Q sold more: 125 is more than 100.', right: true }]} why="1/2 of 200 = 100; 1/4 of 500 = 125. A pie chart shows fractions of its own whole; we need the totals to compare numbers." />),
  ]),
  section(C11, 'learnt', 'Reading pie charts: fractions of the whole and how many in each part.', { scene: 'space', sprites: ['trophy', 'star'] }, [
    s('learnt', 'What Have I Learnt?', 'TB 4B pp. 69–70', () => <ReadPie chart={{ title: 'Cakes sold (40 cakes)', slices: [{ name: 'pandan', v: 20, colour: '#8bd05a' }, { name: 'butter', v: 6, colour: '#ffe28a' }, { name: 'chocolate', v: 10, colour: '#8a5a3b' }, { name: 'orange', v: 4, colour: '#ff9a2e' }], label: 'name' }} qs={[w('What fraction of the cakes were pandan?', '1/2', '1/4', '1/20'), w('What fraction were chocolate?', '1/4', '1/10', '1/3'), w('How many more pandan than butter cakes?', 14, 10, 16)]} />),
    s('review', 'Review', 'TB 4B p. 70 · review', () => <Quiz title="review" qs={[{ prompt: '135 pupils were asked their favourite place. 1/9 chose the beach. How many?', visual: <PieChart slices={[{ name: 'zoo', v: 3 }, { name: 'beach', v: 1 }, { name: 'bird park', v: 5 }]} label="fraction" size={12} />, options: [15, 45, 9], answer: 15 }, { prompt: 'How many chose the zoo (3/9)?', visual: eq('3/9 of 135'), options: [45, 15, 75], answer: 45 }, { prompt: 'How many chose the bird park (5/9)?', visual: eq('5/9 of 135'), options: [75, 45, 60], answer: 75 }]} />),
  ]),
]

const c11Tries: Deck[] = [
  letsTry(C11, 1, 'pie', '60', 'Read pie charts', { scene: 'class', sprites: ['shirt'] },
    [s('a', 'Let’s Try 1', 'TB 4B p. 60', () => <ReadPie chart={{ title: 'T-shirts sold (80)', slices: [{ name: 'S', v: 15, colour: '#ffd23f' }, { name: 'M', v: 40, colour: '#3f81e8' }, { name: 'L', v: 20, colour: '#2e8a3c' }, { name: 'XL', v: 5, colour: '#e8423f' }], label: 'name' }} qs={[w('Which size sold the most?', 'M', 'L', 'S'), w('What fraction were size L?', '1/4', '1/5', '1/2'), w('What fraction were size XL?', '1/16', '1/5', '1/8'), w('How many more size M than size S?', 25, 15, 35)]} />)],
    [s('m1', 'flowers', 'more', () => <ReadPie chart={{ title: 'Flowers in a garden (48)', slices: [{ name: 'roses', v: 24, colour: '#e8423f' }, { name: 'lilies', v: 12, colour: '#fff1c2' }, { name: 'orchids', v: 12, colour: '#a565f0' }], label: 'name' }} qs={[w('What fraction are roses?', '1/2', '1/4', '1/3'), w('How many lilies?', 12, 24, 16)]} />)]),
  letsTry(C11, 2, 'pie', '66', 'Fractions and numbers', { scene: 'farm', sprites: ['cow', 'sheep'] },
    [s('a', 'Let’s Try 2(a)', 'TB 4B p. 66', () => <ReadPie chart={{ title: 'Animals on a farm (400)', slices: [{ name: 'cows', v: 3, colour: '#8a5a3b' }, { name: 'sheep', v: 2, colour: '#e3e7f0' }, { name: 'goats', v: 1, colour: '#ffd23f' }, { name: 'hens', v: 2, colour: '#ff9a2e' }], label: 'fraction' }} qs={[w('3/8 are cows. How many cows?', 150, 120, 50), w('How many sheep (1/4)?', 100, 200, 50), w('How many goats (1/8)?', 50, 25, 100)]} />), s('b', 'Let’s Try 2(b)', 'TB 4B p. 66', () => <ReadPie chart={{ title: 'Pocket money in a month', slices: [{ name: 'savings', v: 20, colour: '#2e8a3c' }, { name: 'transport', v: 30, colour: '#3f81e8' }, { name: 'food', v: 40, colour: '#ff9a2e' }, { name: 'books', v: 10, colour: '#a565f0' }], label: 'name' }} intro="Savings are $20, which is 1/5 of the pocket money." qs={[w('How much is the pocket money altogether?', '$100', '$80', '$120'), w('What fraction is spent on transport?', '3/10', '1/3', '3/5'), w('How much is spent on food?', '$40', '$30', '$4')]} />)],
    [s('m1', 'backwards', 'more', () => <ReadPie chart={{ title: 'Drinks sold', slices: [{ name: 'water', v: 2, colour: '#78c8ff' }, { name: 'juice', v: 1, colour: '#ff9a2e' }, { name: 'milk', v: 1, colour: '#fff1c2' }], label: 'fraction' }} intro="60 bottles of water were sold: half of all the drinks." qs={[w('How many drinks were sold?', 120, 90, 30), w('How many juices?', 30, 60, 15)]} />)]),
]

const c11Tools: Deck[] = [
  tool(C11, 'p4-pie', 'Pie chart reader', 'Read fractions and amounts from a pie chart.', 'pie', 'class', ['apple'], () => <ReadPie chart={{ ...BOOKS, label: 'fraction' }} qs={[w('What fraction are adventure books?', '5/12', '1/4', '25/100'), w('What fraction are mystery books?', '3/20', '9/50', '1/9')]} />),
]

export const P4_DECKS_B: Deck[] = [...c9, ...c9Tries, ...c9Tools, ...c10, ...c10Tries, ...c10Tools, ...c11, ...c11Tries, ...c11Tools]
