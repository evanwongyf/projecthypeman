import type { ReactNode } from 'react'
import type { Chapter, Deck } from './decks'
import { Sprite } from './pixel'
import { Story, Teach } from './scenes'
import { Quiz } from './comparing'
import { chapter, letsTry, s, section, tool } from './decks-tb'
import { ClaimVote } from './shapes'
import { AskAbout, type AskQ } from './b1b'
import { BarModel, BarProblem } from './p2'
import { BarGraph, LongDiv, MulColumn, opts } from './p3'
import {
  AreaMul,
  BeforeAfter,
  CommonPick,
  Compare5,
  CountDiscs5,
  DataTable,
  DotRows,
  Estimate,
  FactorFinder,
  IsFactor,
  LineGraph,
  LongMul,
  MultChart,
  MultExplore,
  NLine,
  OrderBig,
  PVChart,
  PVDiscs,
  PlaceValue5,
  PlotLine,
  ReadLineGraph,
  ReadTable,
  RoundIt,
  RoundLine,
  TimesTens,
  UnitSteps,
  factorsOf,
  multiplesOf,
  sp,
  words5,
} from './p4'
import { SeqAsk } from './p4b'

/**
 * Primary Mathematics Textbook 4A, chapters 1 to 4: Numbers to 100 000,
 * Factors and Multiples, Four Operations of Whole Numbers, and Tables and
 * Line Graphs. The book's maths, in the book's order, with the book's
 * numbers in the Let's Try decks; our own people, things, places and stories.
 */

/** Two pictures kept side by side, so a pair of graphs never stacks taller than the stage. */
const side = (children: ReactNode) => <div style={{ display: 'flex', gap: '1em', alignItems: 'center', justifyContent: 'center' }}>{children}</div>
const row = (children: ReactNode) => <div style={{ display: 'flex', gap: '1em', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>{children}</div>
const eq = (text: ReactNode) => <div className="lx-eq">{text}</div>

/** A question whose options are the answer and some likely mistakes, shuffled. */
const w = (ask: ReactNode, answer: string | number, ...wrong: (string | number)[]): AskQ => ({ ask, options: opts(answer, ...wrong), answer })

export const P4_CHAPTERS_A: Chapter[] = [
  chapter(1, 'Numbers to 100 000', 'pp. 1–26', [
    ['opener', 'Chapter Opener', 'p. 1'],
    ['count', 'Counting', 'pp. 2–3'],
    ['tth', 'Ten Thousands, Thousands, Hundreds, Tens and Ones', 'pp. 4–5'],
    ['compare', 'Comparing and Ordering Numbers', 'pp. 6–9'],
    ['patterns', 'Number Patterns', 'pp. 10–11'],
    ['r10', 'Rounding Numbers to the Nearest 10', 'pp. 12–17'],
    ['r100', 'Rounding Numbers to the Nearest 100', 'pp. 18–20'],
    ['r1000', 'Rounding Numbers to the Nearest 1000', 'pp. 21–22'],
    ['around', 'Mathematics Around Us', 'p. 23'],
    ['think', 'Thinking Aloud', 'p. 24'],
    ['learnt', 'What Have I Learnt?', 'pp. 25–26'],
  ], '4A'),
  chapter(2, 'Factors and Multiples', 'pp. 27–42', [
    ['opener', 'Chapter Opener', 'p. 27'],
    ['factors', 'Factors', 'pp. 28–32'],
    ['cfactors', 'Common Factors', 'pp. 33–34'],
    ['multiples', 'Multiples', 'pp. 35–36'],
    ['cmultiples', 'Common Multiples', 'pp. 37–38'],
    ['around', 'Mathematics Around Us', 'p. 39'],
    ['think', 'Thinking Aloud', 'pp. 40–41'],
    ['learnt', 'What Have I Learnt?', 'p. 42'],
  ], '4A'),
  chapter(3, 'Four Operations of Whole Numbers', 'pp. 43–70', [
    ['opener', 'Chapter Opener', 'p. 43'],
    ['mul1', 'Multiplication by 1-Digit Number', 'pp. 44–50'],
    ['mul2', 'Multiplication by 2-Digit Number', 'pp. 51–53'],
    ['div', 'Division by 1-Digit Number', 'pp. 54–58'],
    ['word', 'Word Problems', 'pp. 59–67'],
    ['around', 'Mathematics Around Us', 'p. 68'],
    ['think', 'Thinking Aloud', 'p. 68'],
    ['learnt', 'What Have I Learnt?', 'pp. 69–70'],
  ], '4A'),
  chapter(4, 'Tables and Line Graphs', 'pp. 71–82', [
    ['opener', 'Chapter Opener', 'p. 71'],
    ['tables', 'Tables', 'pp. 72–75'],
    ['line', 'Line Graphs', 'pp. 76–80'],
    ['around', 'Mathematics Around Us', 'p. 81'],
    ['think', 'Thinking Aloud', 'p. 81'],
    ['learnt', 'What Have I Learnt?', 'p. 82'],
  ], '4A'),
]

const [C1, C2, C3, C4] = P4_CHAPTERS_A

// ===========================================================================
// Chapter 1: Numbers to 100 000
// ===========================================================================

const c1: Deck[] = [
  section(C1, 'opener', 'A sports carnival at the stadium: 55 000 seats, nearly 5000 performers. How do we read, compare and round numbers this big?', { scene: 'park', sprites: ['trophy', 'balloon'] }, [
    s('stadium', 'Carnival day', 'TB 4A p. 1', () => (
      <Story
        scene="park"
        cast={[{ who: 'jessie', x: 16 }, { who: 'ravi', x: 80, flip: true }]}
        lines={[
          { who: 'jessie', text: 'The stadium has *55 000* seats. That is fifty-five thousand!', show: <PVChart n={55000} places={[4, 3, 2, 1, 0]} /> },
          { who: 'ravi', text: 'And *4857* performers. Is that nearer to *4000* or to *5000*?', show: <RoundLine x={4857} to={1000} /> },
          { who: 'jessie', text: 'Nearer to 5000. So we say there are *about 5000* performers.', show: eq('4857 ≈ 5000') },
          { who: 'ravi', text: 'If every seat is full and every performer comes, how many people is that? *55 000 + 4857 = 59 857*. Nearly sixty thousand!', show: <PVDiscs n={59857} places={[4, 3, 2, 1, 0]} size={0.7} /> },
        ]}
      />
    ), ['Ask: where do we see numbers in the tens of thousands? Stadiums, marathons, the price of a car, the people living in a town.']),
    s('where', 'Big numbers around us', 'TB 4A p. 1', () => <AskAbout tag="numbers around us" scene="park" intro="Read each number aloud first." visual={row(<><Sprite name="trophy" size={4} /><Sprite name="bus" size={4} /><Sprite name="book" size={4} /></>)} qs={[w('A marathon has 42 195 metres. How do we read 42 195?', 'forty-two thousand, one hundred and ninety-five', 'four thousand, two hundred and nineteen', 'forty-two thousand and nineteen'), w('A town library has 68 040 books. What is the digit in the ten thousands place?', 6, 8, 4), w('Which is the greatest?', sp(99999), sp(10000), sp(9999))]} />),
  ], 10),
  section(C1, 'count', 'Count in ten thousands to 100 000, and in ten thousands, thousands, hundreds, tens and ones.', { scene: 'paper', sprites: ['coin', 'coin'] }, [
    s('recap', 'Recap: thousands', 'TB 4A p. 2', () => <AskAbout tag="recap" scene="paper" intro="There are 4857 performers at the carnival." visual={<PVDiscs n={4857} places={[3, 2, 1, 0]} size={0.8} />} qs={[w('4000 + ? + 50 + 7 = 4857', 800, 80, 8000), w('Which digit is in the hundreds place?', 8, 5, 4), w('What is the value of the digit 4?', 4000, 400, 4)]} />, ['Recap from P3: thousands, hundreds, tens and ones.']),
    s('discs', 'The ten thousands disc', 'TB 4A p. 2', () => (
      <Teach
        title="10 thousands make ten thousand"
        scene="sky"
        guide={{ who: 'pip', text: 'Ten of one disc make one of the next. Always!' }}
        cards={[
          { head: '10 ones = 1 ten', body: 'We know this from P1.', visual: <PVDiscs n={10} places={[1, 0]} size={0.7} /> },
          { head: '10 hundreds = 1 thousand', body: 'We used this in P3.', visual: <PVDiscs n={1000} places={[3, 2]} size={0.7} /> },
          { head: '10 thousands = 1 ten thousand', body: 'We write ten thousand as 10 000.', visual: <PVDiscs n={10000} places={[4, 3]} size={0.7} /> },
          { head: '10 ten thousands = 100 000', body: 'One hundred thousand. The gap between the thousands and the hundreds helps us read it.', visual: eq('100 000') },
        ]}
      />
    )),
    s('tenk', 'Count in ten thousands', 'TB 4A p. 3', () => <SeqAsk tag="count in ten thousands" intro="Count on in ten thousands." items={[{ seq: ['10 000', '20 000', '30 000', '40 000', '50 000', '60 000'], blank: 3, wrong: ['41 000', '400 000'] }, { seq: ['60 000', '70 000', '80 000', '90 000', '100 000'], blank: 4, wrong: ['10 000', '91 000'] }]} />),
    s('32141', 'Count to 32 141', 'TB 4A p. 3', () => <SeqAsk tag="count on" intro="Count in ten thousands, then thousands, hundreds, tens and ones." items={[{ seq: ['10 000', '20 000', '30 000', '31 000', '32 000', '32 100', '32 110', '32 120', '32 130', '32 140', '32 141'], blank: 4, wrong: ['33 000', '40 000'], rule: '3 ten thousands, 2 thousands, 1 hundred, 4 tens and 1 one' }, { seq: ['1000', '2000', '2100', '2110', '2120', '2130', '2140', '2141'], blank: 2, wrong: ['3000', '2200'], rule: 'two thousand, one hundred and forty-one' }]} />, ['Thirty-two thousand, one hundred and forty-one.']),
    s('words', 'Words and numerals', 'TB 4A p. 3', () => <AskAbout tag="numbers in words" scene="paper" visual={<PVDiscs n={47205} places={[4, 3, 2, 1, 0]} size={0.7} />} qs={[w('What number do the discs show?', sp(47205), sp(47250), sp(4725)), w('How do we write it in words?', words5(47205), words5(47250), words5(40725)), w('Which is “sixty thousand and eight”?', sp(60008), sp(60080), sp(6008))]} />, ['A zero holds the place: 47 205 has no tens.']),
    s('runners', 'How many runners?', 'TB 4A p. 3', () => <CountDiscs5 n={36214} things="runners" sprite="trophy" />),
  ]),
  section(C1, 'tth', 'A 5-digit number has ten thousands, thousands, hundreds, tens and ones. The place of a digit gives its value.', { scene: 'paper', sprites: ['gem', 'gem'] }, [
    s('12563', 'Steps on a fitness watch', 'TB 4A p. 4', () => (
      <Teach
        title="12 563 = 10 000 + 2000 + 500 + 60 + 3"
        scene="sky"
        guide={{ who: 'bolt', text: 'My step counter says 12 563. Let us take it apart!' }}
        cards={[
          { head: '1 ten thousand', body: 'The digit 1 stands for 1 ten thousand. Its value is 10 000.', visual: eq('1 ten thousand = 10 000') },
          { head: '2 thousands', body: 'The digit 2 stands for 2 thousands. Its value is 2000.', visual: eq('2 thousands = 2000') },
          { head: '5 hundreds', body: 'The digit 5 stands for 5 hundreds. Its value is 500.', visual: eq('5 hundreds = 500') },
          { head: '6 tens and 3 ones', body: 'The digit 6 stands for 60; the digit 3 stands for 3.', visual: eq('6 tens = 60 · 3 ones = 3') },
          { head: 'in words', body: 'twelve thousand, five hundred and sixty-three', visual: eq('(1 × 10 000) + (2 × 1000) + (5 × 100) + (6 × 10) + (3 × 1)') },
        ]}
      />
    )),
    s('pv', 'What does each digit stand for?', 'TB 4A p. 5', () => <PlaceValue5 n={74958} />),
    s('zero', 'Zeros hold places', 'TB 4A p. 5', () => <AskAbout tag="place value" scene="paper" visual={<PVChart n={30407} />} qs={[w('What is the value of the digit 0 in the thousands place?', 0, 1000, 10), w('30 407 = 30 000 + ? + 7', 400, 4000, 40), w('How do we write 30 407 in words?', words5(30407), words5(34007), words5(30470))]} />, ['Without the zeros, 30 407 would read 347.']),
    s('more', 'More: place value', 'TB 4A pp. 4–5 · more', () => <PlaceValue5 n={86321} />),
  ]),
  section(C1, 'compare', 'Compare from the ten thousands down. Use > and <, and number lines to check.', { scene: 'paper', sprites: ['trophy', 'heart'] }, [
    s('recap', 'Recap: 4-digit numbers', 'TB 4A p. 6', () => <Compare5 pairs={[[3961, 3196]]} places={[3, 2, 1, 0]} />, ['3 thousands each; 9 hundreds > 1 hundred.']),
    s('three', 'Compare and order three', 'TB 4A p. 6', () => <OrderBig nums={[8583, 8538, 8600]} begin="smallest" places={[3, 2, 1, 0]} />),
    s('13210', 'Same ten thousands, same thousands', 'TB 4A p. 7', () => <Compare5 pairs={[[13210, 13300]]} />, ['Step 1: ten thousands the same. Step 2: thousands the same. Step 3: 200 < 300.']),
    s('line', 'On a number line', 'TB 4A p. 7', () => <AskAbout tag="number line" scene="paper" intro="Numbers increase from left to right." visual={<NLine from={13200} to={13300} step={10} labelEvery={5} points={[{ v: 13210 }, { v: 13300, colour: '#3f81e8' }]} />} qs={[w('Which is smaller, 13 210 or 13 300?', sp(13210), sp(13300)), w('How far apart are they?', 90, 100, 10)]} />),
    s('order', 'Order 5-digit numbers', 'TB 4A p. 7', () => <OrderBig nums={[12411, 12141, 21041]} begin="greatest" />, ['21 041 has 2 ten thousands. 12 411 and 12 141 differ in the hundreds.']),
    s('75500', 'Order and check on a line', 'TB 4A p. 8', () => <AskAbout tag="order on a number line" scene="paper" intro="75 500, 78 900 and 78 200 on a number line." visual={<NLine from={75000} to={80000} step={500} labelEvery={2} points={[{ v: 75500 }, { v: 78200, colour: '#3f81e8' }, { v: 78900, colour: '#2e8a3c' }]} />} qs={[w('Which is the smallest?', sp(75500), sp(78200), sp(78900)), w('Arrange them in increasing order.', '75 500, 78 200, 78 900', '78 900, 78 200, 75 500', '78 200, 75 500, 78 900'), w('78 900 is nearer to which thousand?', sp(79000), sp(78000), sp(80000))]} />),
    s('more', 'More: compare', 'TB 4A pp. 6–9 · more', () => <Compare5 pairs={[[45210, 45120], [99999, 100000], [60008, 60080], [27350, 27305]]} />),
  ]),
  section(C1, 'patterns', 'Add or take away 10, 100, 1000 or 10 000, or a mix: find the rule and continue the pattern.', { scene: 'rail', sprites: ['tram', 'tram'] }, [
    s('more-less', '10, 100 and 1000 more or less', 'TB 4A pp. 10–11', () => (
      <Teach
        title="Only one digit changes"
        scene="sky"
        guide={{ who: 'jessie', text: 'Which place am I adding to? That digit changes.' }}
        cards={[
          { head: '10 more, 10 less', body: '43 231 + 10 = 43 241 · 43 231 − 10 = 43 221', visual: <NLine from={43201} to={43271} step={10} points={[{ v: 43231 }]} /> },
          { head: '100 more, 100 less', body: '65 720 + 100 = 65 820 · 65 720 − 100 = 65 620', visual: <NLine from={65220} to={65920} step={100} points={[{ v: 65720 }]} /> },
          { head: '1000 more', body: '74 432 + 1000 = 75 432', visual: <NLine from={70432} to={77432} step={1000} points={[{ v: 74432 }]} /> },
          { head: 'other steps', body: '30 410, 30 414, 30 418 …: 4 more each time', visual: eq('+4 +4 +4') },
        ]}
      />
    )),
    s('two', 'Two rules taking turns', 'TB 4A p. 11', () => <SeqAsk intro="80 200, 80 204, 81 204, 81 208, 82 208 …" items={[{ seq: ['80 200', '80 204', '81 204', '81 208', '82 208', '82 212', '83 212'], blank: 5, wrong: ['83 208', '82 216'], rule: '+4, then +1000, again and again' }, { seq: ['80 200', '80 204', '81 204', '81 208', '82 208', '82 212', '83 212', '83 216'], blank: 6, wrong: ['82 216', '84 212'], rule: '+4, +1000' }]} />, ['What is 1000 less than 80 200? 79 200.']),
    s('mental', 'Quick more or less', 'TB 4A p. 10', () => <AskAbout tag="more and less" scene="paper" visual={<PVChart n={56709} />} qs={[w('What is 10 more than 56 709?', sp(56719), sp(56809), sp(56710)), w('What is 100 less than 56 709?', sp(56609), sp(56699), sp(55709)), w('What is 1000 more than 56 709?', sp(57709), sp(56809), sp(66709)), w('What is 10 000 less than 56 709?', sp(46709), sp(55709), sp(56609))]} />),
  ]),
  section(C1, 'r10', 'Rounding to the nearest ten: find the lower and higher tens, then which is nearer. At the midpoint, round up.', { scene: 'paper', sprites: ['star'] }, [
    s('24', 'Round 24', 'TB 4A p. 12', () => (
      <Teach
        title="Rounding to the nearest 10"
        scene="sky"
        guide={{ who: 'ravi', text: 'Rounding is a way of estimating: “about 20”.' }}
        cards={[
          { head: '24 → 20', body: '24 is between 20 and 30. It is nearer to 20. 24 ≈ 20.', visual: <RoundLine x={24} to={10} /> },
          { head: '79 → 80', body: '79 is nearer to 80 than to 70. The ones digit becomes 0.', visual: <RoundLine x={79} to={10} /> },
          { head: '35 → 40', body: '35 is exactly halfway: the midpoint. We round it up to the higher ten.', visual: <RoundLine x={35} to={10} /> },
          { head: 'the rule', body: 'Ones digit 1, 2, 3 or 4: round down. Ones digit 5, 6, 7, 8 or 9: round up.', visual: eq('≈ means “is approximately equal to”') },
        ]}
      />
    )),
    s('measures', 'Measurements rounded', 'TB 4A pp. 13–15', () => <RoundIt items={[{ x: 97, to: 10, unit: ' cm', what: 'the length of a stick' }, { x: 246, to: 10, unit: ' g', what: 'the mass of a phone' }, { x: 3915, to: 10, unit: ' m', what: 'a bike ride' }, { x: 12563, to: 10, what: 'steps on a watch' }]} />, ['246 is between 24 tens and 25 tens. 3915 is the midpoint of 3910 and 3920: round up.']),
    s('possible', 'What could it be?', 'TB 4A p. 17', () => <AskAbout tag="thinking backwards" scene="paper" intro="A number is 60 when rounded to the nearest ten." visual={<NLine from={50} to={70} step={1} labelEvery={5} points={[{ v: 55, label: '55' }, { v: 64, label: '64', colour: '#3f81e8' }]} />} qs={[w('What is the smallest whole number it could be?', 55, 50, 56), w('What is the greatest whole number it could be?', 64, 65, 69), w('Could it be 65?', 'No, 65 rounds to 70', 'Yes', 'No, 65 rounds to 60')]} />, ['55, 56, …, 64: ten possible whole numbers.']),
  ]),
  section(C1, 'r100', 'Rounding to the nearest hundred: look at the tens digit.', { scene: 'paper', sprites: ['star'] }, [
    s('teach', 'Round to the nearest 100', 'TB 4A pp. 18–19', () => (
      <Teach
        title="Rounding to the nearest 100"
        scene="sky"
        guide={{ who: 'bolt', text: 'Now the tens digit decides!' }}
        cards={[
          { head: '129 → 100', body: '129 is between 1 hundred and 2 hundreds, nearer to 100.', visual: <RoundLine x={129} to={100} /> },
          { head: '4873 → 4900', body: '4873 is between 48 hundreds and 49 hundreds, nearer to 4900.', visual: <RoundLine x={4873} to={100} /> },
          { head: '12 750 → 12 800', body: 'The midpoint of 12 700 and 12 800: round up.', visual: <RoundLine x={12750} to={100} /> },
          { head: 'the rule', body: 'Tens digit 4 or less: round down. Tens digit 5 or more: round up. The tens and ones become 0.', visual: eq('140 → 100 · 150 → 200') },
        ]}
      />
    )),
    s('practice', 'Round to the nearest 100', 'TB 4A p. 20', () => <RoundIt items={[{ x: 650, to: 100 }, { x: 4049, to: 100 }, { x: 31962, to: 100 }, { x: 99950, to: 100 }]} />, ['99 950 rounds up to 100 000.']),
  ]),
  section(C1, 'r1000', 'Rounding to the nearest thousand: look at the hundreds digit.', { scene: 'paper', sprites: ['star'] }, [
    s('teach', 'Round to the nearest 1000', 'TB 4A pp. 21–22', () => (
      <Teach
        title="Rounding to the nearest 1000"
        scene="sky"
        guide={{ who: 'jessie', text: 'The hundreds digit decides now.' }}
        cards={[
          { head: '3258 g → 3000 g', body: 'A crate of bottles: 3258 g is nearer to 3000 g than to 4000 g.', visual: <RoundLine x={3258} to={1000} unit=" g" /> },
          { head: '48 612 → 49 000', body: '48 612 is between 48 thousands and 49 thousands, nearer to 49 000.', visual: <RoundLine x={48612} to={1000} /> },
          { head: '99 500 → 100 000', body: 'The midpoint of 99 000 and 100 000: round up.', visual: <RoundLine x={99500} to={1000} /> },
          { head: 'the rule', body: 'Hundreds digit 4 or less: round down. 5 or more: round up.', visual: eq('46 192 → 46 000 · 25 829 → 26 000') },
        ]}
      />
    )),
    s('which', 'Nearest 10, 100 or 1000?', 'TB 4A p. 22 · more', () => <AskAbout tag="rounding" scene="paper" intro="Round 47 386 three ways." visual={<PVChart n={47386} />} qs={[w('47 386 to the nearest 10', sp(47390), sp(47380), sp(47400)), w('47 386 to the nearest 100', sp(47400), sp(47300), sp(47390)), w('47 386 to the nearest 1000', sp(47000), sp(48000), sp(47400))]} />),
  ]),
  section(C1, 'around', 'Stadiums, towns and races: big numbers compared and rounded, the way news reports use them.', { scene: 'park', sprites: ['trophy', 'bus'] }, [
    s('stadiums', 'Stadiums of the world', 'TB 4A p. 23', () => (
      <AskAbout
        tag="mathematics around us"
        scene="park"
        intro="Seats in some stadiums."
        visual={<DataTable head={['Stadium', 'Seats']} rows={[['National Stadium, Singapore', sp(55000)], ['Stadium P', sp(69143)], ['Stadium Q', sp(74475)], ['Stadium R', sp(94736)], ['Stadium S', sp(81044)], ['Stadium T', sp(78840)]]} />}
        qs={[w('Which stadium has the most seats?', 'Stadium R', 'Stadium S', 'Stadium T'), w('How many more seats does Stadium S have than Stadium T?', sp(2204), sp(2804), sp(3204)), w('Round 69 143 to the nearest thousand.', sp(69000), sp(70000), sp(69100)), w('Which stadium has about 75 000 seats?', 'Stadium Q', 'Stadium T', 'Stadium P')]}
      />
    ), ['Real stadium sizes vary from about 50 000 to over 100 000 seats.']),
    s('news', 'Numbers in the news', 'TB 4A p. 23 · more', () => <AskAbout tag="mathematics around us" scene="class" intro="Headlines round numbers so they are easy to read." visual={row(<>{eq('“About 50 000 runners”')}{eq('“Nearly 70 000 fans”')}</>)} qs={[w('48 916 runners took part. Rounded to the nearest thousand, the headline says …', 'about 49 000 runners', 'about 48 000 runners', 'about 50 000 runners'), w('A concert had 69 512 fans. Which headline is true?', 'Nearly 70 000 fans', 'Over 70 000 fans', 'About 69 000 fans'), w('A car costs $84 950. To the nearest $100 it is …', '$85 000', '$84 900', '$84 000')]} />),
    s('budget', 'Saving up', 'TB 4A p. 23 · more', () => <AskAbout tag="mathematics around us" scene="market" intro="A school wants to raise $25 000 for a new playground. So far it has $18 650." visual={<NLine from={18000} to={26000} step={1000} points={[{ v: 18650 }, { v: 25000, colour: '#2e8a3c' }]} />} qs={[w('About how much has been raised, to the nearest $1000?', '$19 000', '$18 000', '$20 000'), w('How much more is needed?', '$6350', '$7350', '$6650'), w('If $1000 more is raised each week, how many more weeks until the goal?', 7, 6, 8)]} />),
  ]),
  section(C1, 'think', 'Numbers before rounding, and numbers that stay the same when rounded.', { scene: 'paper', sprites: ['dice'] }, [
    s('towns', 'Before rounding', 'TB 4A p. 24', () => <AskAbout tag="thinking aloud" scene="paper" intro="The number of people living in some towns, rounded to the nearest 1000: Town A 91 000, Town B 68 000, Town C 57 000." visual={<RoundLine x={68000} to={1000} />} qs={[w('Town B: which of these could the real number be?', sp(67502), sp(67400), sp(68600)), w('What is the smallest whole number that rounds to 91 000?', sp(90500), sp(90000), sp(90501)), w('What is the greatest whole number that rounds to 57 000?', sp(57499), sp(57500), sp(57999))]} />),
    s('same', 'The same both ways', 'TB 4A p. 24', () => <ClaimVote prompt={<>Can a number have the <b>same value</b> when rounded to the nearest ten <b>and</b> to the nearest hundred?</>} visual={row(<><RoundLine x={2003} to={10} /></>)} claims={[{ who: 'pip', text: 'Yes: 2003 is 2000 both ways.', right: true }, { who: 'bolt', text: 'No: rounding to 10 and to 100 always gives different answers.', right: false }]} why="2003 rounds to 2000 to the nearest ten and to 2000 to the nearest hundred. So do 4998, 12 001 and many more." />),
    s('cards', 'Digit cards', 'TB 4A p. 24 · more', () => <AskAbout tag="thinking aloud" scene="paper" intro="Use each card once: 5, 0, 8, 3, 1." visual={row(<>{eq('5')}{eq('0')}{eq('8')}{eq('3')}{eq('1')}</>)} qs={[w('What is the greatest 5-digit number?', sp(85310), sp(85301), sp(58310)), w('What is the smallest 5-digit number?', sp(10358), sp(1358), sp(13058)), w('The greatest odd number?', sp(85301), sp(85310), sp(85103))]} />),
  ]),
  section(C1, 'learnt', 'Place value, comparing, patterns and rounding to 100 000: a summary and a review.', { scene: 'space', sprites: ['trophy', 'star'] }, [
    s('learnt', 'What Have I Learnt?', 'TB 4A pp. 25–26', () => (
      <Teach
        title="What have I learnt?"
        scene="sky"
        guide={{ who: 'jessie', text: 'Ten thousands first, then down the places!' }}
        cards={[
          { head: 'place value', body: '74 958 = 70 000 + 4000 + 900 + 50 + 8', visual: eq('7 | 4 | 9 | 5 | 8') },
          { head: 'compare and order', body: '32 567 < 40 672 < 40 678', visual: eq('32 567, 40 672, 40 678') },
          { head: 'patterns', body: '77 654, 78 654, 79 654: +1000 · 50 100, 51 100, 51 200: +1000, +100', visual: eq('+1000 +1000') },
          { head: 'rounding', body: '1354 ≈ 1350 · 4539 ≈ 4500 · 25 829 ≈ 26 000', visual: <RoundLine x={25829} to={1000} /> },
        ]}
      />
    )),
    s('review', 'Review', 'TB 4A p. 26 · review', () => <Quiz title="review" qs={[{ prompt: 'What is 60 000 + 3000 + 40 + 2?', visual: <PVDiscs n={63042} places={[4, 3, 2, 1, 0]} size={0.6} />, options: [sp(63042), sp(63420), sp(6342)], answer: sp(63042) }, { prompt: 'Which is greater?', visual: eq('40 678 ? 40 672'), options: [sp(40678), sp(40672)], answer: sp(40678) }, { prompt: 'Round 7153 to the nearest hundred.', visual: <RoundLine x={7153} to={100} />, options: [sp(7200), sp(7100), sp(7150)], answer: sp(7200) }, { prompt: 'What comes next? 12 987, 12 887, 12 787, …', visual: eq('−100'), options: [sp(12687), sp(12777), sp(11787)], answer: sp(12687) }, { prompt: 'Round 46 192 to the nearest thousand.', visual: <RoundLine x={46192} to={1000} />, options: [sp(46000), sp(47000), sp(46200)], answer: sp(46000) }]} />),
  ]),
]

const c1Tries: Deck[] = [
  letsTry(C1, 1, 'count', '3', 'Numbers in words and in numerals', { scene: 'paper', sprites: ['coin'] },
    [s('a', 'Let’s Try 1(a)', 'TB 4A p. 3', () => <CountDiscs5 n={43215} things="people at a fair" />), s('b', 'Let’s Try 1(b)', 'TB 4A p. 3', () => <CountDiscs5 n={70408} things="paper cranes" />)],
    [s('m1', 'tickets sold', 'more', () => <CountDiscs5 n={25930} things="tickets" />), s('m2', 'write it', 'more', () => <AskAbout tag="numerals" scene="paper" visual={eq('ninety thousand, nine hundred and nine')} qs={[w('Write it in numerals.', sp(90909), sp(99009), sp(90099))]} />)]),
  letsTry(C1, 2, 'tth', '5', 'The value of each digit', { scene: 'paper', sprites: ['gem'] },
    [s('a', 'Let’s Try 2(a)–(b)', 'TB 4A p. 5', () => <AskAbout tag="place value" scene="paper" visual={<PVChart n={38507} />} qs={[w('Which digit is in the ten thousands place?', 3, 8, 5), w('The digit 8 stands for …', 8000, 800, 80000), w('Which digit is in the hundreds place?', 5, 0, 8), w('The value of the digit 0 is …', 0, 10, 100)]} />), s('c', 'Let’s Try 2(c)', 'TB 4A p. 5', () => <AskAbout tag="place value" scene="paper" visual={<PVChart n={63142} />} qs={[w('In 63 142, the digit 6 stands for …', sp(60000), sp(6000), 6), w('Which digit is in the thousands place?', 3, 6, 1), w('The digit 2 stands for how many ones?', 2, 20, 200), w('Which digit stands for 40?', 4, 1, 2), w('The value of the digit 3 is …', 3000, 300, sp(30000))]} />)],
    [s('m1', 'another number', 'more', () => <PlaceValue5 n={59026} />)]),
  letsTry(C1, 3, 'compare', '9', 'Compare and order', { scene: 'paper', sprites: ['trophy'] },
    [s('a', 'Let’s Try 3(a)–(b)', 'TB 4A p. 9', () => <Compare5 pairs={[[90760, 91750], [29716, 26617]]} />), s('c', 'Let’s Try 3(c)', 'TB 4A p. 9', () => <OrderBig nums={[34766, 34667, 43667]} begin="greatest" />), s('d', 'Let’s Try 3(d)', 'TB 4A p. 9', () => <AskAbout tag="number line" scene="paper" visual={<NLine from={65000} to={70000} step={500} labelEvery={2} points={[{ v: 68500 }, { v: 65300, colour: '#3f81e8' }, { v: 66800, colour: '#2e8a3c' }]} />} qs={[w('Arrange 68 500, 65 300, 66 800 in increasing order.', '65 300, 66 800, 68 500', '68 500, 66 800, 65 300', '66 800, 65 300, 68 500')]} />)],
    [s('m1', 'more pairs', 'more', () => <Compare5 pairs={[[50505, 50550], [72000, 70200], [11111, 11111]]} />)]),
  letsTry(C1, 4, 'patterns', '11', 'What are the missing numbers?', { scene: 'rail', sprites: ['tram'] },
    [s('a', 'Let’s Try 4', 'TB 4A p. 11', () => <SeqAsk items={[{ seq: ['13 800', '13 700', '13 600', '13 500', '13 400', '13 300', '13 200', '13 100'], blank: 3, wrong: ['13 400', '12 600'] }, { seq: ['13 800', '13 700', '13 600', '13 500', '13 400', '13 300', '13 200', '13 100'], blank: 6, wrong: ['13 100', '12 300'] }, { seq: ['86 123', '87 123', '88 123', '89 123', '90 123', '91 123', '92 123', '93 123'], blank: 2, wrong: ['87 223', '98 123'] }, { seq: ['86 123', '87 123', '88 123', '89 123', '90 123', '91 123', '92 123', '93 123'], blank: 6, wrong: ['91 223', '102 123'] }, { seq: ['23 245', '23 345', '23 350', '23 450', '23 455', '23 555', '23 560', '23 660', '23 665', '23 765', '23 770', '23 870', '23 875'], blank: 4, wrong: ['23 550', '23 460'], rule: '+100, then +5' }, { seq: ['23 245', '23 345', '23 350', '23 450', '23 455', '23 555', '23 560', '23 660', '23 665', '23 765', '23 770', '23 870', '23 875'], blank: 11, wrong: ['23 775', '23 970'], rule: '+100, then +5' }]} />)],
    [s('m1', 'count back', 'more', () => <SeqAsk items={[{ seq: ['40 500', '40 000', '39 500', '39 000', '38 500'], blank: 2, wrong: ['39 000', '40 500'] }, { seq: ['10 990', '10 995', '11 000', '11 005'], blank: 2, wrong: ['10 100', '10 000'] }]} />)]),
  letsTry(C1, 5, 'r10', '16', 'Round to the nearest ten', { scene: 'paper', sprites: ['star'] },
    [s('a', 'Let’s Try 5(a)–(b)', 'TB 4A p. 16', () => <RoundIt items={[{ x: 31, to: 10 }, { x: 38, to: 10 }, { x: 674, to: 10 }, { x: 675, to: 10 }]} />), s('c', 'Let’s Try 5(c)–(d)', 'TB 4A p. 17', () => <RoundIt items={[{ x: 682, to: 10, unit: ' ml', what: 'juice in a jug' }, { x: 57, to: 10 }, { x: 183, to: 10 }, { x: 7189, to: 10 }, { x: 97132, to: 10 }]} />)],
    [s('m1', 'on the road', 'more', () => <RoundIt items={[{ x: 1995, to: 10, what: 'a car’s mileage' }, { x: 8004, to: 10 }]} />)]),
  letsTry(C1, 6, 'r100', '20', 'Round to the nearest hundred', { scene: 'paper', sprites: ['star'] },
    [s('a', 'Let’s Try 6', 'TB 4A p. 20', () => <RoundIt items={[{ x: 316, to: 100 }, { x: 350, to: 100 }, { x: 374, to: 100 }, { x: 760, to: 100 }, { x: 2671, to: 100 }, { x: 52748, to: 100 }]} />, ['After rounding to the nearest hundred, the tens and ones digits are both 0.'])],
    [s('m1', 'more', 'more', () => <RoundIt items={[{ x: 9960, to: 100 }, { x: 40449, to: 100 }]} />)]),
  letsTry(C1, 7, 'r1000', '22', 'Round to the nearest thousand', { scene: 'paper', sprites: ['star'] },
    [s('a', 'Let’s Try 7', 'TB 4A p. 22', () => <RoundIt items={[{ x: 2980, to: 1000 }, { x: 71850, to: 1000 }, { x: 3498, to: 1000 }, { x: 24351, to: 1000 }, { x: 800, to: 1000 }]} />, ['Yes: 800 rounds to 1000.'])],
    [s('m1', 'crowds', 'more', () => <RoundIt items={[{ x: 58500, to: 1000, what: 'fans at a match' }, { x: 9499, to: 1000 }]} />)]),
]

const c1Tools: Deck[] = [
  tool(C1, 'p4-pv5', 'Place value to 100 000', 'Number discs and a chart for 5-digit numbers.', 'tth', 'paper', ['coin'], () => <PlaceValue5 n={47183} />),
  tool(C1, 'p4-round', 'Rounding lines', 'Round to the nearest 10, 100 or 1000 on a number line.', 'r10', 'paper', ['star'], () => <RoundIt items={[{ x: 4865, to: 10 }, { x: 4865, to: 100 }, { x: 4865, to: 1000 }, { x: 65050, to: 100 }]} />),
]

// ===========================================================================
// Chapter 2: Factors and Multiples
// ===========================================================================

const c2: Deck[] = [
  section(C2, 'opener', 'Packing 36 egg tarts into boxes of 4: how many ways can things be packed equally?', { scene: 'kitchen', sprites: ['tart', 'tart'] }, [
    s('tarts', 'Boxes of tarts', 'TB 4A p. 27', () => (
      <Story
        scene="kitchen"
        cast={[{ who: 'ravi', x: 18 }, { who: 'jessie', x: 80, flip: true }]}
        lines={[
          { who: 'ravi', text: 'I need *36* egg tarts for the class party. The baker packs them in boxes of *4*.', show: <DotRows n={36} k={4} colour="#ffb36b" /> },
          { who: 'jessie', text: '*36 ÷ 4 = 9* boxes, nothing left over. So *4* is a *factor* of 36.', show: eq('9 × 4 = 36') },
          { who: 'ravi', text: 'Could she pack them in boxes of *5*?', show: <DotRows n={36} k={5} colour="#ffb36b" /> },
          { who: 'jessie', text: '*36 ÷ 5 = 7 R 1*. One tart would be left over! 5 is *not* a factor of 36.', show: eq('36 ÷ 5 = 7 R 1') },
        ]}
      />
    ), ['Ask: in what other equal groups could 36 tarts be packed? (1, 2, 3, 4, 6, 9, 12, 18, 36)']),
  ], 10),
  section(C2, 'factors', 'Factors multiply to give a number. A factor divides the number exactly, with no remainder.', { scene: 'paper', sprites: ['donut', 'cupcake'] }, [
    s('recap', 'Recap: product and quotient', 'TB 4A p. 28', () => <AskAbout tag="recap" scene="kitchen" intro="Priya packed 14 cupcakes equally into 4 boxes." visual={<DotRows n={14} k={4} colour="#ff8cb6" />} qs={[w('What is the product of 6 and 5?', 30, 11, 65), w('14 ÷ 4 = ? R ?', '3 R 2', '4 R 2', '3 R 1'), w('How many cupcakes were left unpacked?', 2, 3, 1)]} />),
    s('teach', 'What is a factor?', 'TB 4A pp. 28–29', () => (
      <Teach
        title="1, 2, 3 and 6 are the factors of 6"
        scene="sky"
        guide={{ who: 'pip', text: 'Arrange the things in equal rows!' }}
        cards={[
          { head: '5 doughnuts', body: '1 × 5 = 5. The factors of 5 are 1 and 5.', visual: <DotRows n={5} k={5} colour="#ffb36b" /> },
          { head: '6 on a tray', body: '1 × 6 = 6 and 2 × 3 = 6. The factors of 6 are 1, 2, 3 and 6.', visual: row(<><DotRows n={6} k={6} colour="#ffb36b" /><DotRows n={6} k={3} colour="#ffb36b" /></>) },
          { head: '9 on a tray', body: '1 × 9 = 9 and 3 × 3 = 9. The factors of 9 are 1, 3 and 9. Write each factor only once.', visual: <DotRows n={9} k={3} colour="#ff8cb6" /> },
          { head: 'every number', body: 'A whole number greater than 1 has at least 2 factors: 1 and itself.', visual: eq('1 × n = n') },
        ]}
      />
    )),
    s('find12', 'Find all the factors of 12', 'TB 4A p. 30', () => <FactorFinder n={12} things="counters" />, ['Pairs: 1 × 12, 2 × 6, 3 × 4. Once the pairs meet in the middle, we have them all.']),
    s('test', 'Is it a factor?', 'TB 4A p. 31', () => <IsFactor items={[{ n: 20, k: 4 }, { n: 20, k: 3 }, { n: 36, k: 3 }, { n: 49, k: 4 }]} />, ['20 ÷ 3 = 6 R 2: not exact, so 3 is not a factor of 20.']),
    s('even', 'Even numbers', 'TB 4A p. 33', () => <AskAbout tag="factors" scene="paper" intro="Even numbers can be divided exactly by 2." visual={<MultChart marks={[{ of: 2, colour: '#9fd0ff' }]} upto={30} />} qs={[w('Which number has 2 as a factor?', 34, 25, 49), w('Is 2 a factor of every even number?', 'Yes', 'No'), w('Is 2 a factor of 27?', 'No', 'Yes')]} />),
  ]),
  section(C2, 'cfactors', 'A common factor is a factor of both numbers.', { scene: 'paper', sprites: ['gem'] }, [
    s('9and12', 'Common factors of 9 and 12', 'TB 4A p. 33', () => <CommonPick a={9} b={12} kind="factors" />, ['1 and 3 are factors of both 9 and 12.']),
    s('14and28', 'Is 4 a common factor?', 'TB 4A p. 33', () => <IsFactor intro="A common factor must divide BOTH numbers exactly." items={[{ n: 14, k: 4 }, { n: 28, k: 4 }, { n: 14, k: 2 }, { n: 28, k: 2 }]} />, ['4 divides 28 but not 14, so 4 is not a common factor. 2 divides both: it is.']),
    s('share', 'Sharing two kinds', 'TB 4A p. 34 · more', () => <AskAbout tag="common factors" scene="kitchen" intro="Mrs Chandran has 12 apples and 18 oranges. She puts them into bags, with the same number of apples in each bag and the same number of oranges in each bag, and nothing left over." visual={row(<><DotRows n={12} k={6} colour="#e8423f" /><DotRows n={18} k={6} colour="#ff9a2e" /></>)} qs={[w('Could she use 6 bags?', 'Yes: 6 is a factor of 12 and of 18', 'No'), w('Could she use 4 bags?', 'No: 4 is not a factor of 18', 'Yes'), w('What is the greatest number of bags she can use?', 6, 3, 12)]} />, ['The greatest common factor helps with sharing two kinds of things equally.']),
  ]),
  section(C2, 'multiples', 'Multiply a number by 1, 2, 3, … to get its multiples.', { scene: 'paper', sprites: ['star'] }, [
    s('three', 'Multiples of 3', 'TB 4A p. 35', () => <AskAbout tag="multiples" scene="paper" intro={`The first 12 multiples of 3: ${multiplesOf(3).join(', ')}.`} visual={<MultChart marks={[{ of: 3, colour: '#ffc48a' }]} upto={40} />} qs={[w('What is the 7th multiple of 3?', 21, 18, 24), w('Is 14 a multiple of 2?', 'Yes: 14 ÷ 2 = 7', 'No'), w('Is 21 a multiple of 2?', 'No: 21 ÷ 2 = 10 R 1', 'Yes')]} />),
    s('vs', 'Factor or multiple?', 'TB 4A p. 36 · more', () => <AskAbout tag="factors and multiples" scene="paper" intro="3 × 5 = 15" visual={eq('3 × 5 = 15')} qs={[w('3 and 5 are … of 15.', 'factors', 'multiples'), w('15 is a … of 3 and of 5.', 'multiple', 'factor'), w('Which is a multiple of 6?', 42, 16, 26)]} />, ['Factors go into a number; multiples come out of it.']),
  ]),
  section(C2, 'cmultiples', 'A common multiple is a multiple of both numbers.', { scene: 'paper', sprites: ['star', 'heart'] }, [
    s('3and5', 'Common multiples of 3 and 5', 'TB 4A p. 37', () => <CommonPick a={3} b={5} kind="multiples" />, ['15 and 30 appear in both lists.']),
    s('6and9', 'Common multiples of 6 and 9', 'TB 4A p. 37', () => <CommonPick a={6} b={9} kind="multiples" />, ['18, 36, 54 and 72.']),
    s('64', 'Is 64 a common multiple?', 'TB 4A p. 37', () => <IsFactor intro="Divide by each number." items={[{ n: 64, k: 8, ask: 'multiple' }, { n: 64, k: 10, ask: 'multiple' }]} />, ['So 64 is not a common multiple of 8 and 10.']),
    s('explore', 'Explore on a chart', 'TB 4A p. 38 · more', () => <MultExplore />),
  ]),
  section(C2, 'around', 'Buses that leave together, seats in rows, packs at the shops: factors and multiples help us plan.', { scene: 'rail', sprites: ['bus', 'bus'] }, [
    s('buses', 'When do the buses meet?', 'TB 4A p. 39', () => <AskAbout tag="mathematics around us" scene="rail" intro="Bus 61 leaves the interchange every 6 minutes. Bus 90 leaves every 9 minutes. Both leave at 7.00 am." visual={<DataTable head={['Bus', 'Leaves at (minutes after 7.00)']} rows={[['Bus 61', multiplesOf(6, 6).join(', ')], ['Bus 90', multiplesOf(9, 4).join(', ')]]} />} qs={[w('After how many minutes do they leave together again?', 18, 54, 15), w('At what time is that?', '7.18 am', '7.54 am', '7.15 am'), w('When is the next time after that?', '7.36 am', '7.27 am', '7.24 am')]} />, ['The first common multiple of 6 and 9 is 18.']),
    s('rows', 'Chairs in rows', 'TB 4A p. 39 · more', () => <AskAbout tag="mathematics around us" scene="class" intro="48 chairs are set out for a concert in equal rows, with no chairs left over." visual={<DotRows n={48} k={8} colour="#a565f0" />} qs={[w('Which number of rows is possible?', 6, 5, 7), w('How many ways are there to arrange them (1 × 48, 2 × 24 …)?', `${factorsOf(48).length / 2} pairs`, '4 pairs', '6 pairs'), w('Rows of 8: how many rows?', 6, 8, 40)]} />),
    s('gifts', 'Gift packs on a budget', 'TB 4A p. 39 · more', () => <AskAbout tag="mathematics around us" scene="market" intro="Mrs Tan is buying gifts for 10 residents of a home for the elderly. Biscuits come in packs of 4 and nut bars in packs of 5. She wants the same number of biscuits and nut bars, and none left over." visual={row(<><Sprite name="biscuit" size={4} /><Sprite name="choc" size={4} /></>)} qs={[w('What is the smallest number of each she could buy?', 20, 9, 40), w('Then how many packs of biscuits is that?', 5, 4, 20), w('Can she share 20 biscuits equally among the 10 residents?', 'Yes, 2 each', 'No')]} />),
  ]),
  section(C2, 'think', 'Patterns on the hundred chart, and a short cut that does not always work.', { scene: 'paper', sprites: ['dice'] }, [
    s('chart', 'Who is right?', 'TB 4A p. 40', () => <ClaimVote prompt={<>Look at the hundred chart. Multiples of 2 are blue; multiples of 5 are orange.</>} visual={<MultChart marks={[{ of: 2, colour: '#9fd0ff' }, { of: 5, colour: '#ffc48a' }]} upto={50} />} claims={[{ who: 'pip', text: 'Multiples of 2 only have 2, 4, 6 or 8 in the ones place.', right: false }, { who: 'bolt', text: '5 is odd, so the multiples of 5 are all odd.', right: false }, { who: 'jessie', text: 'Common multiples of 5 and 10 always have 0 in the ones place.', right: true }]} why="10, 20, 30 are multiples of 2 with 0 in the ones place. 10 is a multiple of 5 and it is even. Every common multiple of 5 and 10 is a multiple of 10, so it ends in 0." />),
    s('shortcut', 'Just multiply?', 'TB 4A p. 41', () => <ClaimVote prompt={<>To find the first common multiple of two numbers, just multiply them?</>} visual={row(<>{eq('3 × 6 = 18 ?')}{eq('4 × 9 = 36 ?')}</>)} claims={[{ who: 'ravi', text: 'Yes, always: multiply the two numbers.', right: false }, { who: 'jessie', text: 'Not always. For 3 and 6 the first common multiple is 6.', right: true }]} why="6 is a multiple of 3 and of 6, and it comes before 18. Multiplying works for 4 and 9 (36), but not when one number is a factor of the other, or they share a factor." />),
  ]),
  section(C2, 'learnt', 'Factors, common factors, multiples and common multiples: a summary and a review.', { scene: 'space', sprites: ['trophy', 'star'] }, [
    s('learnt', 'What Have I Learnt?', 'TB 4A p. 42', () => (
      <Teach
        title="What have I learnt?"
        scene="sky"
        guide={{ who: 'bolt', text: 'Factors go in; multiples come out!' }}
        cards={[
          { head: 'factors and multiples', body: '3 × 5 = 15: 3 and 5 are factors of 15; 15 is a multiple of 3 and of 5.', visual: eq('15 ÷ 5 = 3 · 15 ÷ 3 = 5') },
          { head: 'common factors', body: 'The common factors of 21 and 28 are 1 and 7.', visual: eq('21: 1, 3, 7, 21 · 28: 1, 2, 4, 7, 14, 28') },
          { head: 'common multiples', body: '10 and 20 are common multiples of 2 and 5.', visual: <MultChart marks={[{ of: 2, colour: '#9fd0ff' }, { of: 5, colour: '#ffc48a' }]} upto={20} /> },
        ]}
      />
    )),
    s('review', 'Review', 'TB 4A p. 42 · review', () => <Quiz title="review" qs={[{ prompt: 'Which is NOT a factor of 24?', visual: eq('24'), options: [5, 6, 8, 12], answer: 5 }, { prompt: 'What are the common factors of 8 and 12?', visual: eq('8 and 12'), options: ['1, 2, 4', '1, 2, 4, 8', '2, 4'], answer: '1, 2, 4' }, { prompt: 'What is the 5th multiple of 7?', visual: eq('7, 14, 21, …'), options: [35, 28, 42], answer: 35 }, { prompt: 'What is the first common multiple of 4 and 6?', visual: eq('4, 8, 12 … · 6, 12 …'), options: [12, 24, 10], answer: 12 }]} />),
  ]),
]

const c2Tries: Deck[] = [
  letsTry(C2, 1, 'factors', '30', 'Find the factors', { scene: 'paper', sprites: ['counterRed'] },
    [s('a', 'Let’s Try 1(a)', 'TB 4A p. 30', () => <FactorFinder n={12} />), s('b', 'Let’s Try 1(b)', 'TB 4A p. 30', () => <FactorFinder n={25} />), s('c', 'Let’s Try 1(c)', 'TB 4A p. 30', () => <FactorFinder n={32} />), s('d', 'Let’s Try 1(d)', 'TB 4A p. 30', () => <FactorFinder n={42} />)],
    [s('m1', 'a prime one', 'more', () => <FactorFinder n={17} />), s('m2', 'a square one', 'more', () => <FactorFinder n={36} />)]),
  letsTry(C2, 2, 'factors', '32', 'Is it a factor?', { scene: 'paper', sprites: ['gem'] },
    [s('a', 'Let’s Try 2(a)', 'TB 4A p. 32', () => <IsFactor items={[{ n: 14, k: 7 }, { n: 14, k: 5 }]} />), s('b', 'Let’s Try 2(b)–(c)', 'TB 4A p. 32', () => <IsFactor items={[{ n: 6, k: 2 }, { n: 25, k: 2 }, { n: 34, k: 2 }, { n: 49, k: 2 }, { n: 9, k: 6 }, { n: 15, k: 6 }, { n: 30, k: 6 }, { n: 48, k: 6 }]} />)],
    [s('m1', 'bigger numbers', 'more', () => <IsFactor items={[{ n: 91, k: 7 }, { n: 75, k: 4 }, { n: 96, k: 8 }]} />)]),
  letsTry(C2, 3, 'cfactors', '34', 'Common factors', { scene: 'paper', sprites: ['gem'] },
    [s('a', 'Let’s Try 3(a)', 'TB 4A p. 34', () => <CommonPick a={15} b={30} kind="factors" />), s('b', 'Let’s Try 3(b)', 'TB 4A p. 34', () => <CommonPick a={16} b={20} kind="factors" />), s('c', 'Let’s Try 3(c)–(d)', 'TB 4A p. 34', () => <AskAbout tag="common factors" scene="paper" visual={eq('36 ÷ 9 = 4 · 81 ÷ 9 = 9 · 12 ÷ 8 = 1 R 4')} qs={[w('Is 9 a common factor of 36 and 81?', 'Yes', 'No'), w('Is 8 a common factor of 12 and 40?', 'No', 'Yes')]} />)],
    [s('m1', 'more', 'more', () => <CommonPick a={18} b={24} kind="factors" />)]),
  letsTry(C2, 4, 'multiples', '36', 'Multiples', { scene: 'paper', sprites: ['star'] },
    [s('a', 'Let’s Try 4(a)–(c)', 'TB 4A p. 36', () => <AskAbout tag="multiples" scene="paper" visual={<MultChart marks={[{ of: 6, colour: '#9fd0ff' }, { of: 5, colour: '#ffc48a' }]} upto={60} />} qs={[w('The first 12 multiples of 6 end with …', '66, 72', '60, 66', '72, 78'), w('4, 8, 12, … 32, 36: what are the next 3 multiples of 4?', '40, 44, 48', '38, 40, 42', '40, 42, 44'), w('What is the 12th multiple of 5?', 60, 55, 65)]} />), s('d', 'Let’s Try 4(d)–(e)', 'TB 4A p. 36', () => <IsFactor items={[{ n: 36, k: 3, ask: 'multiple' }, { n: 45, k: 8, ask: 'multiple' }]} />)],
    [s('m1', '4th multiple', 'more', () => <AskAbout tag="multiples" scene="paper" visual={eq('5, 10, 15, 20, …')} qs={[w('What is the 4th multiple of 5?', 20, 15, 25), w('What is the 10th multiple of 9?', 90, 99, 81)]} />)]),
  letsTry(C2, 5, 'cmultiples', '38', 'Common multiples', { scene: 'paper', sprites: ['heart'] },
    [s('a', 'Let’s Try 5(a)', 'TB 4A p. 38', () => <CommonPick a={2} b={4} kind="multiples" />), s('b', 'Let’s Try 5(b)', 'TB 4A p. 38', () => <CommonPick a={8} b={10} kind="multiples" />), s('c', 'Let’s Try 5(c)–(d)', 'TB 4A p. 38', () => <IsFactor items={[{ n: 30, k: 3, ask: 'multiple' }, { n: 30, k: 9, ask: 'multiple' }, { n: 54, k: 6, ask: 'multiple' }, { n: 54, k: 8, ask: 'multiple' }]} intro="A common multiple is a multiple of both numbers." />)],
    [s('m1', 'first common multiple', 'more', () => <AskAbout tag="common multiples" scene="paper" visual={eq('8, 16, 24, 32, 40 · 10, 20, 30, 40')} qs={[w('What is the first common multiple of 8 and 10?', 40, 80, 18)]} />)]),
]

const c2Tools: Deck[] = [
  tool(C2, 'p4-factors', 'Factor finder', 'Tap numbers to find every factor, with rows of dots.', 'factors', 'paper', ['counterRed'], () => <FactorFinder n={24} />),
  tool(C2, 'p4-multchart', 'Multiples chart', 'Pick two numbers; see their common multiples.', 'cmultiples', 'paper', ['star'], () => <MultExplore />),
]

// ===========================================================================
// Chapter 3: Four Operations of Whole Numbers
// ===========================================================================

const c3: Deck[] = [
  section(C3, 'opener', 'Can you estimate the total cost of what is on display, before working it out?', { scene: 'market', sprites: ['bag', 'coin'] }, [
    s('shop', 'At the electronics shop', 'TB 4A p. 43', () => (
      <Story
        scene="market"
        cast={[{ who: 'ravi', x: 16 }, { who: 'bolt', x: 80, flip: true }]}
        lines={[
          { who: 'ravi', text: 'A bicycle costs *$241*. The school buys *4*. About how much is that?', show: eq('$241 × 4 ≈ $200 × 4 = $800') },
          { who: 'bolt', text: 'More than $800, because $241 is more than $200. Exactly: *$241 × 4 = $964*.', show: eq('241 × 4 = 964') },
          { who: 'ravi', text: 'And a whole class set of *32* helmets at *$19* each?', show: <AreaMul a={19} b={32} /> },
          { who: 'bolt', text: '*19 × 32 = 608*. Estimate first, then check the answer is reasonable.', show: eq('20 × 30 = 600 ≈ 608 ✓') },
        ]}
      />
    )),
  ], 10),
  section(C3, 'mul1', 'Multiply up to 4 digits by a 1-digit number in columns; estimate to check.', { scene: 'paper', sprites: ['coin'] }, [
    s('241', 'Recap: 241 × 4', 'TB 4A pp. 44–45', () => <MulColumn a={241} b={4} story={<>A bicycle costs <b>$241</b>. How much do <b>4</b> bicycles cost?</>} />, ['16 tens = 1 hundred 6 tens.']),
    s('1104', '1104 × 2', 'TB 4A pp. 46–47', () => <MulColumn a={1104} b={2} story={<>An air-conditioner costs <b>$1104</b>. How much do <b>2</b> cost? Estimate: more than $2000.</>} />, ['1104 × 2 = 2000 + 200 + 0 + 8 = 2208. It is close to the estimate 2000.']),
    s('1432', '1432 × 3', 'TB 4A pp. 48–49', () => <MulColumn a={1432} b={3} />, ['12 hundreds = 1 thousand 2 hundreds.']),
    s('2857', '2857 × 5', 'TB 4A p. 50', () => <MulColumn a={2857} b={5} />, ['14 thousands = 1 ten thousand 4 thousands: the answer has 5 digits.']),
    s('estimate', 'Is it reasonable?', 'TB 4A pp. 46–49', () => <Estimate items={[{ ask: '3108 × 3', exact: '9324', estimate: '3000 × 3 = 9000', wrong: ['300 × 3 = 900', '4000 × 3 = 12 000', '93 240', '932'] }, { ask: '4920 × 2', exact: '9840', estimate: '5000 × 2 = 10 000', wrong: ['500 × 2 = 1000', '4000 × 2 = 8000', '98 400', '8840'] }]} />),
  ]),
  section(C3, 'mul2', 'Multiply by tens, then by a 2-digit number: a ones row and a tens row, added.', { scene: 'paper', sprites: ['star'] }, [
    s('tens', 'Multiply by 10, 20, 30…', 'TB 4A pp. 51–52', () => <TimesTens items={[{ a: 3, b: 10 }, { a: 13, b: 10 }, { a: 213, b: 10 }, { a: 13, b: 20 }, { a: 321, b: 30 }]} />, ['13 × 20 = 13 × 2 × 10 = 260. Which method do you prefer: × 2 then × 10, or × 10 then × 2?']),
    s('area', '15 × 13 as an area', 'TB 4A p. 52', () => (
      <Teach
        title="15 × 13 = 15 × 10 + 15 × 3"
        scene="sky"
        guide={{ who: 'jessie', text: 'Split 13 into 10 and 3!' }}
        cards={[
          { head: 'split', body: '13 = 10 + 3', visual: <AreaMul a={15} b={13} /> },
          { head: 'ones row', body: '15 × 3 = 45', visual: eq('15 × 3 = 45') },
          { head: 'tens row', body: '15 × 10 = 150', visual: eq('15 × 10 = 150') },
          { head: 'add', body: '45 + 150 = 195', visual: eq('15 × 13 = 195') },
        ]}
      />
    )),
    s('15x13', '15 × 13 in columns', 'TB 4A p. 52', () => <LongMul a={15} b={13} />),
    s('268x79', '268 × 79', 'TB 4A p. 53', () => <LongMul a={268} b={79} />, ['268 × 9 = 2412 · 268 × 70 = 18 760 · 2412 + 18 760 = 21 172']),
    s('try', 'Your turn', 'TB 4A p. 53 · more', () => <LongMul />),
  ]),
  section(C3, 'div', 'Divide up to 4 digits by a 1-digit number, place by place; a remainder when it is not exact.', { scene: 'paper', sprites: ['gem'] }, [
    s('372', 'Recap: 372 ÷ 3', 'TB 4A pp. 54–55', () => <LongDiv a={372} b={3} story={<>3 tablets cost <b>$372</b>. How much does each one cost?</>} />),
    s('4840', '4840 ÷ 4', 'TB 4A pp. 56–57', () => <LongDiv a={4840} b={4} story={<>A company bought 4 identical laptops for <b>$4840</b>. What did each one cost?</>} />, ['Divide the thousands, then the hundreds, the tens and the ones.']),
    s('6325', '6325 ÷ 2', 'TB 4A p. 58', () => <LongDiv a={6325} b={2} />, ['When an odd number is divided by 2, the remainder is 1.']),
    s('try', 'Your turn', 'TB 4A p. 58 · more', () => <LongDiv digits={4} />),
  ]),
  section(C3, 'word', 'Two-step and three-step word problems with bar models, units, and before-and-after models.', { scene: 'paper', sprites: ['bag', 'coin'] }, [
    s('earn', 'Earn, then share', 'TB 4A p. 59', () => <BarProblem text="Mr Lim earned $85 a day for 52 days. He gave half of his earnings to his mother. (a) How much did he earn? (b) How much did he give his mother?" model={<BarModel rows={[{ name: 'earnings', parts: [{ v: '?', w: 1, label: 'gave his mother' }, { v: '', w: 1, tone: 1 }] }]} total={{ v: '$4420' }} />} qs={[w('(a) $85 × 52 = ?', '$4420', '$4240', '$595'), w('(b) $4420 ÷ 2 = ?', '$2210', '$2220', '$8840')]} />),
    s('chairs', 'Table and chairs', 'TB 4A p. 59', () => <BarProblem text="A dining table costs $799. A chair costs $720 less than the dining table. How much do 12 identical chairs cost?" model={<BarModel unit="$" rows={[{ name: 'table', parts: [{ v: 799 }] }, { name: 'chair', parts: [{ v: '?', w: 79, tone: 1 }, { v: 720, tone: 3 }] }]} />} qs={[w('How much is one chair?', '$79', '$1519', '$720'), w('How much are 12 chairs?', '$948', '$9588', '$858')]} />),
    s('save', 'Saving together', 'TB 4A p. 61', () => <BarProblem text="Mei saves $132 each month. She saves $101 more than Arjun. How much do they save in 11 months altogether?" model={<BarModel unit="$" rows={[{ name: 'Mei', parts: [{ v: 132 }] }, { name: 'Arjun', parts: [{ v: '?', w: 31, tone: 1 }, { v: 101, tone: 3 }] }]} />} qs={[w('How much does Arjun save each month?', '$31', '$233', '$101'), w('How much do they save each month together?', '$163', '$265', '$31'), w('How much in 11 months?', '$1793', '$1630', '$1783')]} />, ['163 × 11 = 163 × 10 + 163 × 1 = 1630 + 163 = 1793. Is there another way?']),
    s('walk', 'Units: walking', 'TB 4A p. 62', () => <UnitSteps text="On Monday Mr Rajan walked twice as far as on Sunday. On Tuesday he walked 245 m more than on Monday. He walked 3450 m in all. How far did he walk on Monday?" model={<BarModel rows={[{ name: 'Sunday', parts: [{ v: '1 unit', w: 1 }] }, { name: 'Monday', parts: [{ v: '1 unit', w: 1 }, { v: '1 unit', w: 1 }] }, { name: 'Tuesday', parts: [{ v: '1 unit', w: 1 }, { v: '1 unit', w: 1 }, { v: '245 m', w: 0.6, tone: 3 }] }]} />} steps={[{ ask: 'Take away the extra 245 m: 3450 − 245 = ?', answer: 3205, wrong: [3695, 3105] }, { ask: '5 units = 3205 m. 1 unit = ?', answer: '641 m', wrong: ['3205 m', '614 m'] }, { ask: 'Monday is 2 units. How far is that?', answer: '1282 m', wrong: ['641 m', '1527 m'] }]} />),
    s('stickers', 'Before and after', 'TB 4A p. 65', () => <UnitSteps text="Nadia had as many stickers as Hui Min at first. After Hui Min gave 2460 stickers to her brother, Nadia had 3 times as many stickers as Hui Min. How many stickers did Hui Min have at first?" model={<BeforeAfter before={<BarModel rows={[{ name: 'Nadia', parts: [{ v: '', w: 3 }] }, { name: 'Hui Min', parts: [{ v: '', w: 3, tone: 1 }] }]} />} after={<BarModel rows={[{ name: 'Nadia', parts: [{ v: '1 unit', w: 1 }, { v: '1 unit', w: 1 }, { v: '1 unit', w: 1 }] }, { name: 'Hui Min', parts: [{ v: '1 unit', w: 1, tone: 1 }, { v: 'gave 2460', w: 2, tone: 3 }] }]} />} note="Nadia did not change: 3 units. Hui Min gave away 2 units." />} steps={[{ ask: '2 units = 2460. 1 unit = ?', answer: 1230, wrong: [4920, 820] }, { ask: 'Hui Min had 3 units at first. How many stickers?', answer: 3690, wrong: [2460, 1230] }]} />),
    s('coins', 'Make them equal', 'TB 4A p. 66', () => <UnitSteps text="Farah has 4 times as many coins as Ben. They have 1370 coins altogether. How many coins must Farah give Ben so that they have the same number?" model={<BeforeAfter before={<BarModel rows={[{ name: 'Farah', parts: [1, 2, 3, 4].map(() => ({ v: '1 unit', w: 1 })) }, { name: 'Ben', parts: [{ v: '1 unit', w: 1, tone: 1 }] }]} />} after={<BarModel rows={[{ name: 'Farah', parts: [{ v: '2.5 units', w: 2.5 }] }, { name: 'Ben', parts: [{ v: '2.5 units', w: 2.5, tone: 1 }] }]} />} note="The total does not change: 5 units." />} steps={[{ ask: '5 units = 1370. 1 unit = ?', answer: 274, wrong: [342, 685] }, { ask: 'Each should have half of 1370. How many is that?', answer: 685, wrong: [274, 1096] }, { ask: 'Ben has 274. How many must Farah give him?', answer: 411, wrong: [685, 1096] }]} />),
  ]),
  section(C3, 'around', 'Ticket prices, family outings and the shopping bill: the four operations at work.', { scene: 'park', sprites: ['giraffe', 'lion'] }, [
    s('zoo', 'A family day out', 'TB 4A p. 68', () => <AskAbout tag="mathematics around us" scene="park" intro="Wildlife park tickets: adult $48, child $33, senior $20. The Lee family: 2 adults, 1 senior, 2 children. The Rahman family: 2 adults, 3 children." visual={<DataTable head={['Ticket', 'Price']} rows={[['Adult', '$48'], ['Child (3–12)', '$33'], ['Senior (60+)', '$20']]} />} qs={[w('How much do the Lee family pay?', '$182', '$162', '$202'), w('How much do the Rahman family pay?', '$195', '$185', '$162'), w('A family pass for 2 adults and 3 children is $180. How much does it save the Rahmans?', '$15', '$5', '$25')]} />, ['2 × 48 + 20 + 2 × 33 = 96 + 20 + 66 = 182']),
    s('bulk', 'Buying in bulk', 'TB 4A p. 68 · more', () => <AskAbout tag="mathematics around us" scene="market" intro="A school buys 36 water bottles at $14 each and 36 caps at $9 each." visual={<AreaMul a={36} b={23} />} qs={[w('How much is one bottle and one cap?', '$23', '$5', '$126'), w('How much is the whole order?', '$828', '$504', '$788'), w('Estimate first: 40 × 20 = 800. Is $828 reasonable?', 'Yes, it is close to 800', 'No')]} />),
    s('share', 'Sharing a bill', 'TB 4A p. 68 · more', () => <LongDiv a={1245} b={5} story={<>Five families share a chalet for a holiday. It costs <b>$1245</b>. How much does each family pay?</>} />),
  ]),
  section(C3, 'think', 'What can the remainder be?', { scene: 'paper', sprites: ['dice'] }, [
    s('remainder', 'Who is right?', 'TB 4A p. 68', () => <ClaimVote prompt={<>Can the remainder be bigger than the number you divide by?</>} visual={row(<>{eq('23 ÷ 4 = 5 R 3')}{eq('… ÷ 3 = ? R 4 ?')}</>)} claims={[{ who: 'jessie', text: 'When I divide a number by 4, the remainder is 3.', right: true }, { who: 'ravi', text: 'When I divide my number by 3, the remainder is 4.', right: false }]} why="The remainder is always less than the number we divide by. A remainder of 4 when dividing by 3 means another group of 3 could still be made." />),
  ]),
  section(C3, 'learnt', 'Multiplying by 1- and 2-digit numbers, dividing by a 1-digit number, and word problems: a summary and a review.', { scene: 'space', sprites: ['trophy', 'star'] }, [
    s('learnt', 'What Have I Learnt?', 'TB 4A pp. 69–70', () => (
      <Teach
        title="What have I learnt?"
        scene="sky"
        guide={{ who: 'ravi', text: 'Estimate first, then work it out.' }}
        cards={[
          { head: '× 1-digit', body: '8675 × 9 = 78 075', visual: eq('8675 × 9 = 78 075') },
          { head: '× tens', body: '476 × 20 = 476 × 2 × 10 = 9520', visual: eq('476 × 20 = 9520') },
          { head: '× 2-digit', body: '624 × 92: 624 × 2 = 1248; 624 × 90 = 56 160; total 57 408', visual: <AreaMul a={624} b={92} /> },
          { head: '÷ 1-digit', body: '8204 ÷ 4 = 2051 · 7153 ÷ 2 = 3576 R 1', visual: eq('7153 ÷ 2 = 3576 R 1') },
        ]}
      />
    )),
    s('review', 'Review', 'TB 4A p. 70 · review', () => <Quiz title="review" qs={[{ prompt: '3214 × 2 = ?', visual: eq('3214 × 2'), options: [6428, 6418, 3216], answer: 6428 }, { prompt: '35 × 40 = ?', visual: eq('35 × 4 × 10'), options: [1400, 140, 14000], answer: 1400 }, { prompt: '6126 ÷ 6 = ?', visual: eq('6126 ÷ 6'), options: [1021, 121, 1201], answer: 1021 }, { prompt: '5537 ÷ 7 = ?', visual: eq('5537 ÷ 7'), options: ['791', '790 R 7', '781'], answer: '791' }, { prompt: '351 × 29 = ?', visual: <AreaMul a={351} b={29} />, options: [sp(10179), sp(10079), sp(9179)], answer: sp(10179) }]} />),
  ]),
]

const c3Tries: Deck[] = [
  letsTry(C3, 1, 'mul1', '50', 'Multiply', { scene: 'paper', sprites: ['coin'] },
    [s('a', 'Let’s Try 1(a)', 'TB 4A p. 50', () => <MulColumn a={4000} b={2} />), s('b', 'Let’s Try 1(b)', 'TB 4A p. 50', () => <MulColumn a={3214} b={2} />), s('c', 'Let’s Try 1(c)', 'TB 4A p. 50', () => <MulColumn a={2305} b={5} />), s('d', 'Let’s Try 1(d)', 'TB 4A p. 50', () => <MulColumn a={5423} b={7} />)],
    [s('m1', 'school shoes', 'more', () => <MulColumn a={1275} b={8} story={<>A shop sells <b>1275</b> pairs of school shoes a month. How many in <b>8</b> months?</>} />)]),
  letsTry(C3, 2, 'mul2', '53', 'Find the product', { scene: 'paper', sprites: ['star'] },
    [s('a', 'Let’s Try 2(a)', 'TB 4A p. 53', () => <TimesTens items={[{ a: 14, b: 20 }, { a: 309, b: 10 }]} />), s('b', 'Let’s Try 2(b)', 'TB 4A p. 53', () => <LongMul a={12} b={62} />), s('d', 'Let’s Try 2(d)', 'TB 4A p. 53', () => <LongMul a={351} b={29} />)],
    [s('m1', 'seats', 'more', () => <LongMul a={48} b={36} story={<>A hall has <b>48</b> rows of <b>36</b> seats. How many seats?</>} />)]),
  letsTry(C3, 3, 'div', '58', 'Divide', { scene: 'paper', sprites: ['gem'] },
    [s('a', 'Let’s Try 3(a)', 'TB 4A p. 58', () => <LongDiv a={6000} b={3} />), s('b', 'Let’s Try 3(b)', 'TB 4A p. 58', () => <LongDiv a={6126} b={6} />), s('c', 'Let’s Try 3(c)', 'TB 4A p. 58', () => <LongDiv a={1000} b={4} />), s('d', 'Let’s Try 3(d)', 'TB 4A p. 58', () => <LongDiv a={5537} b={7} />)],
    [s('m1', 'packing', 'more', () => <LongDiv a={2350} b={8} story={<>2350 eggs are packed in trays of 8. How many full trays, and how many eggs left?</>} />)]),
  letsTry(C3, 4, 'word', '60', 'Two-step problems', { scene: 'kitchen', sprites: ['juice'] },
    [s('a', 'Let’s Try 4(a)', 'TB 4A p. 60', () => <BarProblem text="An empty box has a mass of 200 g. One can of soup has a mass of 330 g. 10 cans fit into the box. What is the total mass of the box with 10 cans?" model={<BarModel rows={[{ parts: [...[...Array(10)].map(() => ({ v: '', w: 330 })), { v: '200 g', w: 400, tone: 3, label: 'box' }] }]} braces={[{ from: 0, to: 0, v: '330 g' }]} total={{ v: '?' }} />} qs={[w('What is the mass of 10 cans?', '3300 g', '330 g', '3500 g'), w('What is the total mass with the box?', '3500 g', '3300 g', '5300 g')]} />), s('b', 'Let’s Try 4(b)', 'TB 4A p. 60', () => <BarProblem text="Mdm Goh spent $2019 on a washing machine and 6 identical fans. The washing machine cost $1299. How much did each fan cost?" model={<BarModel rows={[{ parts: [{ v: '$1299', w: 1299, label: 'washing machine' }, ...[...Array(6)].map(() => ({ v: '?', w: 120, tone: 1 as const, label: 'fan' }))] }]} total={{ v: '$2019' }} />} qs={[w('How much did the 6 fans cost?', '$720', '$3318', '$620'), w('How much was each fan?', '$120', '$12', '$720')]} />)],
    [s('m1', 'tickets', 'more', () => <BarProblem text="A theatre sold 1850 tickets at $15 each on Friday, and 2400 tickets at $12 each on Saturday. How much more did it collect on Saturday?" model={<BarModel unit="$" rows={[{ name: 'Friday', parts: [{ v: '$27 750', w: 27750 }] }, { name: 'Saturday', parts: [{ v: '$27 750', w: 27750, tone: 1 }, { v: '?', w: 1050, tone: 3 }] }]} />} qs={[w('How much on Friday?', '$27 750', '$27 500', '$2775'), w('How much more on Saturday?', '$1050', '$550', '$28 800')]} />)]),
  letsTry(C3, 5, 'word', '63', 'Units and models', { scene: 'market', sprites: ['pencil'] },
    [s('a', 'Let’s Try 5(a)', 'TB 4A p. 63', () => <BarProblem text="Star Stationers orders 150 pens each month. Moon Books orders 29 fewer pens each month. How many pens do both shops order in 14 months?" model={<BarModel rows={[{ name: 'Star Stationers', parts: [{ v: 150 }] }, { name: 'Moon Books', parts: [{ v: '?', w: 121, tone: 1 }, { v: 29, tone: 3 }] }]} />} qs={[w('Moon Books orders how many pens each month?', 121, 179, 29), w('Both shops each month?', 271, 300, 242), w('Both shops in 14 months?', 3794, 4200, 3694)]} />), s('b', 'Let’s Try 5(b)', 'TB 4A p. 64', () => <UnitSteps text="A florist sold 3 times as many flowers on Monday as on Tuesday. She sold 15 more on Wednesday than on Monday. She sold 841 flowers on the 3 days. How many did she sell on Monday?" model={<BarModel rows={[{ name: 'Monday', parts: [1, 2, 3].map(() => ({ v: '1 unit', w: 1 })) }, { name: 'Tuesday', parts: [{ v: '1 unit', w: 1, tone: 1 }] }, { name: 'Wednesday', parts: [...[1, 2, 3].map(() => ({ v: '1 unit', w: 1, tone: 2 as const })), { v: '15', w: 0.4, tone: 3 as const }] }]} />} steps={[{ ask: '7 units = 841 − 15 = ?', answer: 826, wrong: [856, 841] }, { ask: '1 unit = ?', answer: 118, wrong: [120, 826] }, { ask: 'Monday = 3 units = ?', answer: 354, wrong: [118, 369] }]} />)],
    [s('m1', 'more units', 'more', () => <UnitSteps text="A bakery made twice as many buns as loaves. It made 1428 buns and loaves altogether. How many buns did it make?" model={<BarModel rows={[{ name: 'buns', parts: [{ v: '1 unit', w: 1 }, { v: '1 unit', w: 1 }] }, { name: 'loaves', parts: [{ v: '1 unit', w: 1, tone: 1 }] }]} />} steps={[{ ask: '3 units = 1428. 1 unit = ?', answer: 476, wrong: [714, 428] }, { ask: 'Buns = 2 units = ?', answer: 952, wrong: [476, 1428] }]} />)]),
  letsTry(C3, 6, 'word', '67', 'Before and after', { scene: 'class', sprites: ['bag'] },
    [s('a', 'Let’s Try 6', 'TB 4A p. 67', () => <UnitSteps text="Volunteers from Helping Hands and Care Club made food packs. Helping Hands made 2750 packs. After giving 430 packs to Care Club, Helping Hands had 4 times as many packs as Care Club. How many packs did Care Club make?" model={<BeforeAfter before={<BarModel rows={[{ name: 'Helping Hands', parts: [{ v: '2750', w: 2750 }] }, { name: 'Care Club', parts: [{ v: '?', w: 150, tone: 1 }] }]} />} after={<BarModel rows={[{ name: 'Helping Hands', parts: [1, 2, 3, 4].map(() => ({ v: '1 unit', w: 580 })) }, { name: 'Care Club', parts: [{ v: '1 unit', w: 580, tone: 1 }] }]} />} />} steps={[{ ask: 'Helping Hands had 2750 − 430 = ? left', answer: 2320, wrong: [3180, 2420] }, { ask: '4 units = 2320. 1 unit = ?', answer: 580, wrong: [464, 2320] }, { ask: 'Care Club had 580 in the end. How many did it make?', answer: 150, wrong: [1010, 580] }]} />)],
    [s('m1', 'more before and after', 'more', () => <UnitSteps text="Jar A had 3 times as many marbles as Jar B. After 120 marbles were moved from Jar A to Jar B, both jars had the same number. How many marbles were in Jar B at first?" model={<BeforeAfter before={<BarModel rows={[{ name: 'Jar A', parts: [1, 2, 3].map(() => ({ v: '1 unit', w: 1 })) }, { name: 'Jar B', parts: [{ v: '1 unit', w: 1, tone: 1 }] }]} />} after={<BarModel rows={[{ name: 'Jar A', parts: [{ v: '2 units', w: 2 }] }, { name: 'Jar B', parts: [{ v: '2 units', w: 2, tone: 1 }] }]} />} />} steps={[{ ask: 'Jar A gave away 1 unit. 1 unit = ?', answer: 120, wrong: [240, 60] }, { ask: 'Jar B at first = 1 unit = ?', answer: 120, wrong: [360, 240] }]} />)]),
]

const c3Tools: Deck[] = [
  tool(C3, 'p4-longmul', 'Long multiplication', 'Multiply by a 2-digit number: ones row, tens row, add.', 'mul2', 'paper', ['star'], () => <LongMul />),
  tool(C3, 'p4-longdiv', 'Long division to 4 digits', 'Divide a 4-digit number by a 1-digit number.', 'div', 'paper', ['gem'], () => <LongDiv digits={4} />),
  tool(C3, 'p4-mul1', 'Multiply by 1 digit', 'Up to 4 digits times a 1-digit number.', 'mul1', 'paper', ['coin'], () => <MulColumn digits={3} />),
]

// ===========================================================================
// Chapter 4: Tables and Line Graphs
// ===========================================================================

const SWIM = { title: 'Swimmers in Primary 4', cats: ['4A', '4B', '4C', '4D'], series: [{ name: 'swimmers', colour: '#3f81e8', values: [18, 23, 16, 26] }], step: 5, max: 30, axis: 'Number of students', catAxis: 'Class' }
const RECYCLE = { title: 'Recyclables collected from an estate', cats: ['Aug', 'Sep', 'Oct', 'Nov', 'Dec'], values: [75, 90, 90, 105, 150], step: 10, max: 160, axis: 'Mass (kg)', catAxis: 'Month' }
const TANK = { title: 'Water in a tank', cats: ['10 00', '10 30', '11 00', '11 30', '12 00'], values: [110, 90, 80, 40, 30], step: 10, max: 120, axis: 'Volume (ℓ)', catAxis: 'Time' }

const c4: Deck[] = [
  section(C4, 'opener', 'Nurses check charts of a patient’s temperature through the day. What do tables and line graphs tell us?', { scene: 'class', sprites: ['heart', 'star'] }, [
    s('ward', 'A temperature chart', 'TB 4A p. 71', () => (
      <Story
        scene="class"
        cast={[{ who: 'jessie', x: 16 }, { who: 'bolt', x: 80, flip: true }]}
        lines={[
          { who: 'jessie', text: 'At the clinic the nurse writes my temperature every 2 hours in a *table*.', show: <DataTable head={['Time', '8 am', '10 am', '12 pm', '2 pm', '4 pm']} rows={[['Temperature (°C)', 38, 39, 38, 37, 37]]} /> },
          { who: 'bolt', text: 'A *line graph* shows how it changes over time. Up, up, then down, down!', show: <LineGraph title="Temperature through the day" cats={['8 am', '10 am', '12 pm', '2 pm', '4 pm']} values={[38, 39, 38, 37, 37]} min={35} step={1} max={40} axis="°C" catAxis="Time" colour="#e8423f" /> },
          { who: 'jessie', text: 'The fever was highest at *10 am* and went down after that. The graph shows the *trend* at a glance.', show: eq('39 °C at 10 am') },
        ]}
      />
    ), ['Line graphs show change over time: temperatures, heights, savings, visitors.']),
  ], 10),
  section(C4, 'tables', 'A table shows the same data as a bar graph. Add a row for totals; add a column for totals.', { scene: 'class', sprites: ['book'] }, [
    s('swim', 'From bar graph to table', 'TB 4A p. 72', () => <AskAbout tag="tables" scene="class" visual={row(<><BarGraph {...SWIM} /><DataTable head={['', '4A', '4B', '4C', '4D', 'Total']} rows={[['Swimmers', 18, 23, 16, 26, 83]]} /></>)} qs={[w('Which class has the most swimmers?', '4D', '4B', '4A'), w('How many more swimmers in 4D than in 4A?', 8, 10, 44), w('How many swimmers altogether?', 83, 73, 85)]} />),
    s('glasses', 'Rows and columns', 'TB 4A p. 73', () => <ReadTable intro="Each Primary 5 class has 40 students." table={{ head: ['', '5A', '5B', '5C', '5D', 'Total'], rows: [['Wear glasses', 22, 16, 18, 20, null], ['Do not wear glasses', null, 24, 22, 20, 84], ['Total', 40, 40, 40, 40, 160]] }} qs={[{ ask: 'How many students wear glasses altogether?', options: opts(76, 84, 66), answer: 76, fill: [0, 5, 76] }, { ask: 'How many in 5A do not wear glasses?', options: opts(18, 22, 40), answer: 18, fill: [1, 1, 18] }, w('Which class has as many who wear glasses as those who do not?', '5D', '5B', '5A'), w('How many more in 5B do not wear glasses than wear them?', 8, 4, 24)]} />, ['Add along a row for the total of a category; down a column for each class.']),
    s('library', 'Books borrowed', 'TB 4A p. 75', () => <ReadTable table={{ head: ['', 'Fiction', 'Picture books', 'Total'], rows: [['Children', 226, 104, null], ['Adults', 190, null, 220]] }} qs={[{ ask: 'How many books did the children borrow?', options: opts(330, 122, 430), answer: 330, fill: [0, 3, 330] }, { ask: 'How many picture books did the adults borrow?', options: opts(30, 116, 410), answer: 30, fill: [1, 2, 30] }, w('How many more fiction books did the children borrow than the adults?', 36, 46, 74)]} />),
  ]),
  section(C4, 'line', 'A line graph joins points with straight lines so we can see changes over time: increases, decreases and the trend.', { scene: 'class', sprites: ['star'] }, [
    s('why', 'Bar graph or line graph?', 'TB 4A p. 76', () => (
      <Teach
        title="The same data, two graphs"
        scene="sky"
        guide={{ who: 'ravi', text: 'The line shows the ups and downs over time.' }}
        cards={[
          { head: 'bar graph', body: 'Rainy days at our school weather station each month.', visual: <BarGraph title="Rainy days" cats={['Jan', 'Feb', 'Mar', 'Apr', 'May']} series={[{ name: 'days', colour: '#78c8ff', values: [20, 10, 15, 18, 13] }]} step={5} max={25} axis="Number of days" catAxis="Month" /> },
          { head: 'line graph', body: 'The same months as a line. The horizontal axis tells us the months; the vertical axis is in steps of 5 days.', visual: <LineGraph title="Rainy days" cats={['Jan', 'Feb', 'Mar', 'Apr', 'May']} values={[20, 10, 15, 18, 13]} step={5} max={25} axis="Number of days" catAxis="Month" /> },
          { head: 'reading it', body: 'January had the most rainy days. From January to February it fell by 20 − 10 = 10 days.', visual: <LineGraph title="Rainy days" cats={['Jan', 'Feb', 'Mar', 'Apr', 'May']} values={[20, 10, 15, 18, 13]} step={5} max={25} axis="Number of days" catAxis="Month" focus={[0, 1]} /> },
        ]}
      />
    )),
    s('recycle', 'Recyclables collected', 'TB 4A p. 77', () => <ReadLineGraph graph={RECYCLE} focus={[3, undefined, [1, 2], [3, 4]]} qs={[w('How much was collected in November?', '105 kg', '100 kg', '110 kg'), w('How much from August to December altogether?', '510 kg', '500 kg', '410 kg'), w('Which two months collected the same mass?', 'September and October', 'August and September', 'November and December'), w('Between which months did it increase the most?', 'November to December', 'August to September', 'October to November')]} />, ['Why might more be recycled in December? Festive season, spring cleaning…']),
    s('tank', 'Water in a tank', 'TB 4A p. 78', () => <ReadLineGraph graph={TANK} focus={[0, 4, [0, 2], [2, 3]]} qs={[w('How much water was in the tank at 10 00?', '110 ℓ', '100 ℓ', '120 ℓ'), w('How much was left at 12 00?', '30 ℓ', '40 ℓ', '20 ℓ'), w('How much was used from 10 00 to 11 00?', '30 ℓ', '80 ℓ', '20 ℓ'), w('When did the volume decrease the most?', '11 00 to 11 30', '10 00 to 10 30', '11 30 to 12 00')]} />, ['A steeper line means a faster change.']),
    s('plot', 'Draw a line graph', 'TB 4A p. 79 · more', () => <PlotLine title="Plant height" cats={['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5']} values={[4, 6, 10, 15, 17]} step={2} max={20} axis="Height (cm)" catAxis="Week" />),
  ]),
  section(C4, 'around', 'Customers at a drink stall, votes for a canteen stall: which graph suits which data?', { scene: 'market', sprites: ['juice', 'icecream'] }, [
    s('stall', 'The busiest time', 'TB 4A p. 81', () => <ReadLineGraph scene="market" graph={{ title: 'Customers at a drink stall', cats: ['10 am', '11 am', '12 pm', '1 pm', '2 pm', '3 pm', '4 pm', '5 pm'], values: [8, 14, 32, 40, 22, 12, 18, 26], step: 5, max: 45, axis: 'Number of customers', catAxis: 'Time' }} focus={[3, undefined, undefined]} qs={[w('What is the busiest time?', '1 pm', '12 pm', '5 pm'), w('Why might it be busy at 12 pm and 1 pm?', 'It is lunchtime', 'It is morning', 'The stall is closed'), w('Who would find this graph useful?', 'the stall owner, to plan staff and stock', 'nobody', 'only the customers')]} />),
    s('choose', 'Which graph?', 'TB 4A p. 81', () => <AskAbout tag="choosing a graph" scene="class" intro="Votes for a favourite canteen stall: A 11, B 7, C 13, D 9." visual={side(<><BarGraph title="Favourite canteen stall" cats={['A', 'B', 'C', 'D']} series={[{ name: 'votes', colour: '#ff9a2e', values: [11, 7, 13, 9] }]} step={5} max={15} axis="Number of votes" catAxis="Stall" /><LineGraph title="Favourite canteen stall" cats={['A', 'B', 'C', 'D']} values={[11, 7, 13, 9]} step={5} max={15} axis="Number of votes" catAxis="Stall" colour="#9aa3b5" /></>)} qs={[w('Which graph better shows the votes?', 'the bar graph', 'the line graph'), w('Why?', 'The stalls are separate things, not changes over time', 'Lines look nicer', 'Bar graphs are always better'), w('Which data suits a line graph?', 'a child’s height every year', 'favourite fruits in a class', 'pets owned by pupils')]} />),
    s('weather', 'A hot week', 'TB 4A p. 81 · more', () => <ReadLineGraph scene="beach" graph={{ title: 'Highest temperature each day', cats: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], values: [31, 32, 34, 33, 30, 29, 32], min: 26, step: 1, max: 35, axis: '°C', catAxis: 'Day', colour: '#e8423f' }} qs={[w('Which day was the hottest?', 'Wednesday', 'Tuesday', 'Sunday'), w('By how much did it fall from Thursday to Saturday?', '4 °C', '3 °C', '2 °C'), w('On which day did it rise the most?', 'Sunday', 'Tuesday', 'Wednesday')]} />, ['Sunday rose by 3 °C from 29 °C to 32 °C.']),
  ]),
  section(C4, 'think', 'Reading the trend: increase, decrease, or no change?', { scene: 'paper', sprites: ['dice'] }, [
    s('trend', 'Describe the change', 'TB 4A p. 81', () => <ReadLineGraph graph={{ title: 'Swimming club members', cats: ['2020', '2021', '2022', '2023'], values: [120, 200, 100, 160], step: 50, max: 250, axis: 'Number of members', catAxis: 'Year' }} qs={[w('Which best describes 2020 to 2021, 2021 to 2022, 2022 to 2023?', 'increase, decrease, increase', 'increase, increase, decrease', 'decrease, increase, decrease'), w('Which year had twice as many members as 2022?', '2021', '2023', '2020'), w('How many more members in 2023 than in 2020?', 40, 60, 160)]} />),
  ]),
  section(C4, 'learnt', 'Tables and line graphs: reading, totals and changes over time.', { scene: 'space', sprites: ['trophy', 'star'] }, [
    s('learnt', 'What Have I Learnt?', 'TB 4A p. 82', () => <ReadTable intro="Bicycles sold over 4 months in a shop." table={{ head: ['Type', 'Mar', 'Apr', 'May', 'Jun', 'Total'], rows: [['Children', 42, 60, 35, 100, 237], ['Adult', 18, 45, 35, 20, null], ['Total', 60, 105, 70, 120, 355]] }} qs={[w('How many bicycles were sold in April?', 105, 60, 45), w('In which month were twice as many sold as in March?', 'June', 'April', 'May'), { ask: 'How many adult bicycles from March to June?', options: opts(118, 128, 237), answer: 118, fill: [1, 5, 118] }, w('In June, children’s bicycles were how many times the adult ones?', 5, 4, 80)]} />),
    s('review', 'Review', 'TB 4A p. 82 · review', () => <Quiz title="review" qs={[{ prompt: 'How many bicycles were sold in May?', visual: <LineGraph title="Bicycles sold" cats={['Mar', 'Apr', 'May', 'Jun']} values={[60, 105, 70, 120]} step={20} max={140} axis="Number" catAxis="Month" />, options: [70, 80, 60], answer: 70 }, { prompt: 'Between which months was the greatest increase?', visual: <LineGraph title="Bicycles sold" cats={['Mar', 'Apr', 'May', 'Jun']} values={[60, 105, 70, 120]} step={20} max={140} axis="Number" catAxis="Month" />, options: ['May to June', 'March to April', 'April to May'], answer: 'May to June' }, { prompt: 'A table total row is found by adding …', visual: eq('↓ down each column'), options: ['down each column', 'along each row'], answer: 'down each column' }]} />),
  ]),
]

const c4Tries: Deck[] = [
  letsTry(C4, 1, 'tables', '74', 'Rainy days', { scene: 'class', sprites: ['umbrella'] },
    [s('a', 'Let’s Try 1', 'TB 4A p. 74', () => <ReadTable intro="Rainy days at the school weather station, January to April." table={{ head: ['', 'Jan', 'Feb', 'Mar', 'Apr', 'Total'], rows: [['Days with rain', 20, 10, null, 18, 63], ['Days without rain', 11, 19, 16, null, null], ['Total', 31, 29, 31, 30, 121]] }} qs={[{ ask: 'How many days with rain were there in March?', options: opts(15, 16, 31), answer: 15, fill: [0, 3, 15] }, w('Which month had twice as many rainy days as February?', 'January', 'April', 'March'), w('Which month had the most rainy days?', 'January', 'April', 'March'), { ask: 'How many dry days in April?', options: opts(12, 18, 30), answer: 12, fill: [1, 4, 12] }]} />, ['Which months would be good for an outdoor sports carnival?'])],
    [s('m1', 'fruit votes', 'more', () => <ReadTable table={{ head: ['Fruit', 'Boys', 'Girls', 'Total'], rows: [['Apple', 18, null, 32], ['Orange', 20, 30, null], ['Mango', 6, 13, 19]] }} qs={[{ ask: 'How many girls like apples?', options: opts(14, 50, 12), answer: 14, fill: [0, 2, 14] }, { ask: 'How many children like oranges?', options: opts(50, 10, 40), answer: 50, fill: [1, 3, 50] }, w('How many more girls than boys like mango?', 7, 19, 6), w('How many children are there?', 101, 91, 100)]} />)]),
  letsTry(C4, 2, 'tables', '75', 'Favourite fruits', { scene: 'kitchen', sprites: ['mango'] },
    [s('a', 'Let’s Try 2', 'TB 4A p. 75', () => <ReadTable table={{ head: ['Fruit', 'Boys', 'Girls', 'Total'], rows: [['Apple', 18, null, 32], ['Orange', 20, 30, null], ['Mango', 6, 13, 19]] }} qs={[{ ask: 'How many girls like apples?', options: opts(14, 50, 12), answer: 14, fill: [0, 2, 14] }, { ask: 'How many children like oranges?', options: opts(50, 10, 40), answer: 50, fill: [1, 3, 50] }, w('How many more girls than boys like mango?', 7, 19, 6), w('How many children are there in the school?', 101, 91, 100)]} />)],
    [s('m1', 'canteen', 'more', () => <ReadTable table={{ head: ['Drink', 'Mon', 'Tue', 'Total'], rows: [['Milo', 45, null, 92], ['Soya milk', 38, 41, null]] }} qs={[{ ask: 'How many Milo on Tuesday?', options: opts(47, 137, 45), answer: 47, fill: [0, 2, 47] }, { ask: 'How many soya milk altogether?', options: opts(79, 3, 89), answer: 79, fill: [1, 3, 79] }]} />)]),
  letsTry(C4, 3, 'line', '79', 'Read line graphs', { scene: 'class', sprites: ['star'] },
    [s('a', 'Let’s Try 3(1)', 'TB 4A p. 79', () => <ReadLineGraph graph={{ title: 'Swimming club members', cats: ['2020', '2021', '2022', '2023'], values: [120, 200, 100, 160], step: 50, max: 250, axis: 'Number of members', catAxis: 'Year' }} focus={[1, undefined, undefined, undefined]} qs={[w('How many members were there in 2021?', 200, 150, 250), w('Which year had the fewest members?', '2022', '2020', '2023'), w('How many more members in 2023 than in 2020?', 40, 60, 280), w('Which year had twice as many members as 2022?', '2021', '2023', '2020')]} />), s('b', 'Let’s Try 3(2)', 'TB 4A p. 80', () => <ReadLineGraph graph={{ title: 'Flour in a bakery', cats: ['1 pm', '2 pm', '3 pm', '4 pm', '5 pm'], values: [120, 110, 90, 40, 30], step: 20, max: 140, axis: 'Flour (kg)', catAxis: 'Time' }} focus={[0, [1, 3], 4, undefined]} qs={[w('How much flour was there at 1 pm?', '120 kg', '110 kg', '140 kg'), w('How much was used from 2 pm to 4 pm?', '70 kg', '50 kg', '20 kg'), w('How much was left at 5 pm?', '30 kg', '40 kg', '20 kg'), w('During which hour did it decrease by 20 kg?', '2 pm to 3 pm', '1 pm to 2 pm', '4 pm to 5 pm')]} />, ['What might the bakers have been doing from 3 pm to 4 pm? Baking a big order!'])],
    [s('m1', 'plot it', 'more', () => <PlotLine title="Savings in a jar" cats={['Jan', 'Feb', 'Mar', 'Apr']} values={[10, 25, 30, 45]} step={10} max={50} axis="Savings ($)" catAxis="Month" />)]),
]

const c4Tools: Deck[] = [
  tool(C4, 'p4-plotline', 'Plot a line graph', 'Tap to plot points from a table.', 'line', 'paper', ['star'], () => <PlotLine title="Visitors to a museum (hundreds)" cats={['Mon', 'Tue', 'Wed', 'Thu', 'Fri']} values={[12, 8, 10, 14, 20]} step={4} max={20} axis="Visitors (hundreds)" catAxis="Day" />),
]

export const P4_DECKS_A: Deck[] = [...c1, ...c1Tries, ...c1Tools, ...c2, ...c2Tries, ...c2Tools, ...c3, ...c3Tries, ...c3Tools, ...c4, ...c4Tries, ...c4Tools]
