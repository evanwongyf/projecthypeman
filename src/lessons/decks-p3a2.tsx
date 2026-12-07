import type { ReactNode } from 'react'
import type { Chapter, Deck } from './decks'
import { Sprite } from './pixel'
import { Story, Teach } from './scenes'
import { Quiz } from './comparing'
import { chapter, letsTry, s, section, tool } from './decks-tb'
import { ClaimVote } from './shapes'
import { AskAbout, type AskQ } from './b1b'
import { BarModel, BarProblem, ScaledGraph } from './p2'
import { BarGraph, Discs, LongDiv, MulColumn, ReadBarGraph, ShareLeft, opts, type BarSeries } from './p3'
import { DataBoard, DepartureBoard, InfoSign, LiftPanel, Snap } from './around'

/**
 * Primary Mathematics Textbook 3A, chapters 5 to 7: Multiplication and
 * Division (by a 1-digit number, with and without remainder), More Word
 * Problems (two steps, all four operations, working backwards) and Bar
 * Graphs. The book's maths and numbers; our own people and stories.
 */

const row = (children: ReactNode) => <div style={{ display: 'flex', gap: '1em', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>{children}</div>
const eq = (text: string) => <div className="lx-eq">{text}</div>
const w = (ask: ReactNode, answer: string | number, ...wrong: (string | number)[]): AskQ => ({ ask, options: opts(answer, ...wrong), answer })
const units = (n: number, v: string, w0 = 4, tone: 0 | 1 | 2 | 3 = 0) => [...Array(n)].map(() => ({ v, w: w0, tone }))

export const P3_CHAPTERS_A2: Chapter[] = [
  chapter(5, 'Multiplication and Division', 'pp. 94–121', [
    ['opener', 'Chapter Opener', 'pp. 94–95'],
    ['mult', 'Multiplication', 'pp. 96–104'],
    ['div', 'Division Without Remainder', 'pp. 105–113'],
    ['rem', 'Division With Remainder', 'pp. 114–118'],
    ['around', 'Mathematics Around Us', 'p. 119'],
    ['think', 'Thinking Aloud', 'p. 120'],
    ['learnt', 'What Have I Learnt?', 'pp. 120–121'],
  ], '3A'),
  chapter(6, 'More Word Problems', 'pp. 122–139', [
    ['opener', 'Chapter Opener', 'pp. 122–123'],
    ['addsub', 'Addition and Subtraction', 'pp. 124–133'],
    ['four', 'Four Operations', 'pp. 134–139'],
  ], '3A'),
  chapter(7, 'Bar Graphs', 'pp. 140–152', [
    ['opener', 'Chapter Opener', 'pp. 140–142'],
    ['bars', 'Bar Graphs', 'pp. 143–148'],
    ['around', 'Mathematics Around Us', 'p. 149'],
    ['think', 'Thinking Aloud', 'pp. 150–151'],
    ['learnt', 'What Have I Learnt?', 'p. 152'],
  ], '3A'),
]

const [C5, C6, C7] = P3_CHAPTERS_A2

// ===========================================================================
// Chapter 5: Multiplication and Division
// ===========================================================================

const c5: Deck[] = [
  section(C5, 'opener', 'Plant pots in rows, seats in a hall: multiply bigger numbers, and share them out.', { scene: 'garden', sprites: ['tulip', 'tulip', 'tulip'] }, [
    s('garden', 'The school garden', 'TB 3A pp. 94–95', () => (
      <Story
        scene="garden"
        cast={[{ who: 'ravi', x: 16 }, { who: 'jessie', x: 78, flip: true }]}
        lines={[
          { who: 'ravi', text: 'There are *4* rows of *12* pots. How many pots? We know 4 × 10 and 4 × 2…', show: eq('4 × 12 = 40 + 8 = 48') },
          { who: 'jessie', text: 'We have *96* seeds to share among *8* pots. How many in each pot?', show: eq('96 ÷ 8 = ?') },
          { who: 'ravi', text: 'And if it does not share out equally, some are *left over*: the *remainder*.', show: eq('97 ÷ 8 = 12 R 1') },
        ]}
      />
    )),
  ], 10),
  section(C5, 'mult', 'Multiply ones, tens and hundreds, then 2- and 3-digit numbers, renaming as you go.', { scene: 'paper', sprites: ['coin', 'coin'] }, [
    s('places', 'Multiply ones, tens, hundreds', 'TB 3A p. 96', () => (
      <Teach
        title="2 ones, 2 tens, 2 hundreds × 3"
        scene="sky"
        guide={{ who: 'pip', text: 'Same facts, bigger places!' }}
        cards={[
          { head: '2 ones × 3', body: '6 ones = 6', visual: <Discs n={6} cols={false} size={0.8} /> },
          { head: '2 tens × 3', body: '6 tens = 60', visual: <Discs n={60} cols={false} size={0.8} /> },
          { head: '2 hundreds × 3', body: '6 hundreds = 600', visual: <Discs n={600} cols={false} size={0.8} /> },
        ]}
      />
    )),
    s('places-q', 'Use facts you know', 'TB 3A p. 96', () => <AskAbout tag="multiply" scene="paper" visual={eq('8 × 4 = 32')} qs={[w('80 × 4 = ?', 320, 32, 3200), w('800 × 4 = ?', 3200, 320, 32000), w('7 tens × 6 = ? tens', 42, 13, 420)]} />),
    s('12x4', 'Without renaming', 'TB 3A p. 97', () => <MulColumn a={12} b={4} story={<>There are 4 rows of 12 pots. <b>How many pots are there?</b></>} />),
    s('13x5', 'Rename the ones', 'TB 3A p. 98', () => <MulColumn a={13} b={5} />, ['15 ones = 1 ten 5 ones.']),
    s('32x3', 'Rename the tens', 'TB 3A p. 99', () => <MulColumn a={32} b={3} />),
    s('324x3', '3-digit numbers', 'TB 3A pp. 101–102', () => <MulColumn a={324} b={3} />),
    s('453x4', 'Rename every place', 'TB 3A p. 103', () => <MulColumn a={453} b={4} />, ['12 ones, 21 tens, 18 hundreds: 1812.']),
    s('more', 'More: multiply', 'TB 3A pp. 96–104 · more', () => <MulColumn />),
  ]),
  section(C5, 'div', 'Divide tens and ones, then hundreds, tens and ones. Rename what is left.', { scene: 'kitchen', sprites: ['dumpling', 'dumpling'] }, [
    s('36', 'Divide tens, then ones', 'TB 3A p. 105', () => <LongDiv a={36} b={3} story={<>36 dumplings are shared equally among 3 plates. <b>How many on each plate?</b></>} />, ['3 tens ÷ 3 = 1 ten, 6 ones ÷ 3 = 2 ones.']),
    s('246', '3 digits, no renaming', 'TB 3A p. 106', () => <LongDiv a={246} b={2} />),
    s('48', 'Divide by 2', 'TB 3A p. 107', () => <LongDiv a={48} b={2} />),
    s('72', 'Rename a ten', 'TB 3A pp. 108–109', () => <LongDiv a={72} b={4} />, ['1 ten left over = 10 ones. 10 + 2 = 12 ones.']),
    s('186', 'Rename a hundred', 'TB 3A pp. 110–111', () => <LongDiv a={186} b={3} />, ['1 hundred is not enough for 3: rename it as 10 tens.']),
    s('936', 'Divide by 8', 'TB 3A p. 112', () => <LongDiv a={936} b={8} />),
    s('check', 'Check with multiplication', 'TB 3A p. 112', () => <AskAbout tag="check" scene="paper" visual={eq('936 ÷ 8 = 117')} qs={[w('How can we check 936 ÷ 8 = 117?', '117 × 8', '117 + 8', '936 × 8'), w('117 × 8 = ?', 936, 926, 816)]} />),
    s('more', 'More: divide', 'TB 3A pp. 105–113 · more', () => <LongDiv remainder="no" />),
  ]),
  section(C5, 'rem', 'When things cannot be shared equally, some are left: the remainder.', { scene: 'kitchen', sprites: ['cupcake', 'cupcake'] }, [
    s('8by5', 'Some left over', 'TB 3A p. 114', () => <ShareLeft total={8} by={5} sprite="cupcake" things="cupcakes" holder="friend" mode="group" />, ['8 ÷ 5 = 1 R 3. The remainder is smaller than the divisor.']),
    s('words', 'Quotient and remainder', 'TB 3A p. 115', () => (
      <Teach
        title="17 ÷ 6 = 2 R 5"
        scene="sky"
        guide={{ who: 'jessie', text: 'The remainder must be smaller than 6.' }}
        cards={[
          { head: 'quotient', body: 'How many in each group (or how many groups): 2.', visual: eq('2') },
          { head: 'remainder', body: 'How many are left over: 5.', visual: eq('R 5') },
          { head: 'check', body: '2 × 6 + 5 = 17', visual: eq('12 + 5 = 17') },
        ]}
      />
    )),
    s('17by6', 'Share 17 among 6', 'TB 3A p. 115', () => <ShareLeft total={17} by={6} sprite="pencil" things="pencils" holder="child" />),
    s('70', '2 digits with remainder', 'TB 3A p. 116', () => <LongDiv a={70} b={6} />, ['70 ÷ 6 = 11 R 4.']),
    s('515', '3 digits with remainder', 'TB 3A p. 117', () => <LongDiv a={515} b={4} />, ['515 ÷ 4 = 128 R 3.']),
    s('more', 'More: remainders', 'TB 3A pp. 114–118 · more', () => <LongDiv remainder="yes" />),
  ]),
  section(C5, 'around', 'Multiplying and dividing in the places we pass every day: a block of flats, a food centre, a bus and a car park.', { scene: 'rail', sprites: ['bus', 'tram'] }, [
    s('block', 'How many flats in the block?', 'TB 3A p. 119', () => (
      <AskAbout
        tag="mathematics around us"
        scene="rail"
        intro="The notice in the lift lobby tells you how the block is built."
        visual={
          <div style={{ display: 'flex', gap: '1.2em', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>
            <InfoSign
              title="Blk 1024 Mango Road"
              sub="lift lobby notice"
              tone="blue"
              rows={[
                { label: 'storeys', value: '12' },
                { label: 'flats on each storey', value: '8' },
                { label: 'lifts', value: '2' },
                { label: 'bicycle bays', value: '96' },
              ]}
              note="Town council office: #01-04"
              posts={false}
            />
            <LiftPanel floors={[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]} at={5} />
          </div>
        }
        qs={[
          w('How many flats are there in the block?', 96, 20, 86),
          w('How many flats are on the bottom 5 storeys?', 40, 48, 35),
          w('There is one bicycle bay for each flat. Is that right?', 'yes, 96 of each', 'no, too few bays', 'no, too many bays'),
          w('If a third lift were added, each lift would serve how many flats?', 32, 48, 24),
        ]}
      />
    )),
    s('food', 'Tables at the food centre', 'TB 3A p. 119', () => (
      <AskAbout
        tag="mathematics around us"
        scene="market"
        intro="The food centre has 135 seats, and every table seats 4."
        visual={
          <DataBoard
            title="Rise Food Centre"
            sub="seating, counted by the cleaner"
            head={['', 'number']}
            rows={[['seats', '135'], ['seats at each table', '4'], ['full tables', '?'], ['seats left over', '?']]}
            foot="135 ÷ 4 = ? remainder ?"
          />
        }
        qs={[
          w('How many full tables of 4 are there?', 33, 34, 31),
          w('How many seats are left at the table that is not full?', 3, 1, 4),
          w('How many tables does the centre need altogether?', 34, 33, 35),
          w('If every table seated 6 instead, how many full tables would there be?', 22, 23, 21),
          w('And how many seats would be left over then?', 3, 1, 5),
        ]}
      />
    ), ['135 ÷ 4 = 33 R 3: 33 full tables and one table with only 3 people at it.']),
    s('bus', 'Buses for the trip', 'TB 3A p. 119', () => (
      <AskAbout
        tag="mathematics around us"
        scene="rail"
        intro="Primary 3 is going to the bird park. The coach company sends its timetable."
        visual={
          <DepartureBoard
            title="Coaches · school trip"
            now="07:50"
            cols={['coach', 'seats', 'leaves']}
            rows={[
              ['Coach A', 45, '08:00'],
              ['Coach B', 45, '08:05'],
              ['Coach C', 45, '08:10 now'],
            ]}
            foot="152 pupils and 8 teachers are going"
          />
        }
        qs={[
          w('How many seats do the three coaches have altogether?', 135, 125, 145),
          w('152 pupils and 8 teachers: how many people are going?', 160, 158, 152),
          w('Are three coaches enough?', 'no, 25 people would have no seat', 'yes, with 25 seats to spare', 'yes, exactly'),
          w('How many coaches of 45 seats are needed for 160 people?', 4, 3, 5),
          w('With 4 coaches, how many seats would be empty?', 20, 25, 15),
        ]}
      />
    ), ['The remainder still has to travel: round the number of coaches up, never down.']),
  ]),
  section(C5, 'think', 'Seats in cars: is the answer the quotient, or one more?', { scene: 'class', sprites: ['car'] }, [
    s('cars', 'How many cars?', 'TB 3A p. 120', () => <ClaimVote prompt={<>26 children go on a trip. Each car takes 4 children. <b>How many cars are needed?</b></>} visual={eq('26 ÷ 4 = 6 R 2')} claims={[{ who: 'pip', text: '6 cars.', right: false }, { who: 'ravi', text: '7 cars: 6 full cars and 1 more for the 2 left.', right: true }]} why="6 cars take 24 children. The 2 left over still need a car: 7 cars." />),
  ]),
  section(C5, 'learnt', 'Multiplying and dividing by a 1-digit number: a summary and a review.', { scene: 'space', sprites: ['trophy'] }, [
    s('learnt', 'What Have I Learnt?', 'TB 3A pp. 120–121', () => (
      <Teach
        title="What have I learnt?"
        scene="sky"
        guide={{ who: 'bolt', text: 'Multiply from the ones. Divide from the biggest place.' }}
        cards={[
          { head: 'multiply', body: '143 × 4 = 572', visual: eq('143 × 4 = 572') },
          { head: 'divide', body: '538 ÷ 2 = 269', visual: eq('538 ÷ 2 = 269') },
          { head: 'remainder', body: '51 ÷ 4 = 12 R 3', visual: eq('51 ÷ 4 = 12 R 3') },
        ]}
      />
    )),
    s('review', 'Review', 'TB 3A p. 121 · review', () => <Quiz title="review" qs={[{ prompt: '143 × 4 = ?', visual: eq('143 × 4'), options: [572, 562, 4412], answer: 572 }, { prompt: '538 ÷ 2 = ?', visual: eq('538 ÷ 2'), options: [269, 259, 1076], answer: 269 }, { prompt: '51 ÷ 4 = ?', visual: eq('51 ÷ 4'), options: ['12 R 3', '12 R 1', '13'], answer: '12 R 3' }, { prompt: 'Which remainder is impossible when dividing by 5?', visual: eq('÷ 5'), options: [5, 4, 0], answer: 5 }]} />),
  ]),
]

const c5Tries: Deck[] = [
  letsTry(C5, 1, 'mult', '96', 'Ones, tens, hundreds', { scene: 'paper', sprites: ['coin'] },
    [s('a', 'Let’s Try 1', 'TB 3A p. 96', () => <AskAbout tag="multiply" scene="paper" visual={eq('8 × 4')} qs={[w('8 × 4 = ?', 32, 12, 36), w('8 tens × 4 = ? tens', 32, 12, 320), w('80 × 4 = ?', 320, 32, 3200), w('800 × 4 = ?', 3200, 320, 32)]} />)],
    [s('m1', 'more', 'more', () => <AskAbout tag="multiply" scene="paper" visual={eq('6 × 7 = 42')} qs={[w('60 × 7 = ?', 420, 42, 4200), w('600 × 7 = ?', 4200, 420, 42000)]} />)]),
  letsTry(C5, 2, 'mult', '100', '2-digit numbers', { scene: 'paper', sprites: ['coin'] },
    [s('a', 'Let’s Try 2(a)', 'TB 3A p. 100', () => <MulColumn a={11} b={5} />), s('b', 'Let’s Try 2(b)', 'TB 3A p. 100', () => <MulColumn a={16} b={6} />), s('c', 'Let’s Try 2(c)', 'TB 3A p. 100', () => <MulColumn a={24} b={3} />)],
    [s('m1', 'any', 'more', () => <MulColumn digits={2} />)]),
  letsTry(C5, 3, 'mult', '104', '3-digit numbers', { scene: 'paper', sprites: ['coin'] },
    [
      s('a', 'Let’s Try 3(a)', 'TB 3A p. 104', () => <MulColumn a={113} b={2} />),
      s('b', 'Let’s Try 3(b)', 'TB 3A p. 104', () => <MulColumn a={205} b={4} />),
      s('c', 'Let’s Try 3(c)', 'TB 3A p. 104', () => <MulColumn a={227} b={3} />),
      s('d', 'Let’s Try 3(d)', 'TB 3A p. 104', () => <MulColumn a={194} b={2} />),
      s('e', 'Let’s Try 3(e)', 'TB 3A p. 104', () => <MulColumn a={221} b={8} />),
      s('f', 'Let’s Try 3(f)', 'TB 3A p. 104', () => <MulColumn a={326} b={5} />),
      s('g', 'Let’s Try 3(g)', 'TB 3A p. 104', () => <MulColumn a={538} b={6} />),
    ],
    [s('m1', 'tiles', 'more', () => <MulColumn a={175} b={4} story={<>A box holds 175 tiles. <b>How many tiles are in 4 boxes?</b></>} />)]),
  letsTry(C5, 4, 'div', '113', 'Divide', { scene: 'kitchen', sprites: ['dumpling'] },
    [
      s('a', 'Let’s Try 4(a)', 'TB 3A p. 113', () => <LongDiv a={64} b={4} />),
      s('b', 'Let’s Try 4(b)', 'TB 3A p. 113', () => <LongDiv a={186} b={3} />),
      s('c', 'Let’s Try 4(c)', 'TB 3A p. 113', () => <LongDiv a={675} b={5} />),
      s('d', 'Let’s Try 4(d)', 'TB 3A p. 113', () => <LongDiv a={98} b={7} />),
      s('e', 'Let’s Try 4(e)', 'TB 3A p. 113', () => <LongDiv a={205} b={5} />),
      s('f', 'Let’s Try 4(f)', 'TB 3A p. 113', () => <LongDiv a={936} b={8} />),
    ],
    [s('m1', 'any', 'more', () => <LongDiv remainder="no" />)]),
  letsTry(C5, 5, 'rem', '115', 'Quotient and remainder', { scene: 'kitchen', sprites: ['cupcake'] },
    [s('a', 'Let’s Try 5(a)', 'TB 3A p. 115', () => <ShareLeft total={10} by={2} sprite="cupcake" things="cupcakes" holder="plate" />), s('b', 'Let’s Try 5(b)', 'TB 3A p. 115', () => <ShareLeft total={17} by={6} sprite="sticker" things="stickers" holder="child" />)],
    [s('m1', 'apples', 'more', () => <ShareLeft total={23} by={5} sprite="apple" things="apples" mode="group" />)]),
  letsTry(C5, 6, 'rem', '118', 'Divide with remainder', { scene: 'kitchen', sprites: ['cupcake'] },
    [s('a', 'Let’s Try 6(a)', 'TB 3A p. 118', () => <LongDiv a={77} b={6} />), s('b', 'Let’s Try 6(b)', 'TB 3A p. 118', () => <LongDiv a={94} b={7} />), s('c', 'Let’s Try 6(c)', 'TB 3A p. 118', () => <LongDiv a={148} b={9} />), s('d', 'Let’s Try 6(d)', 'TB 3A p. 118', () => <LongDiv a={594} b={5} />)],
    [s('m1', 'any', 'more', () => <LongDiv remainder="yes" />)]),
]

const c5Tools: Deck[] = [
  tool(C5, 'p3-mul', 'Multiply in columns', '2- and 3-digit by 1-digit.', 'mult', 'paper', ['coin'], () => <MulColumn />),
  tool(C5, 'p3-div', 'Long division', 'Step by step, with or without remainder.', 'div', 'kitchen', ['dumpling'], () => <LongDiv />),
  tool(C5, 'p3-share', 'Share with remainder', 'How many each, how many left?', 'rem', 'kitchen', ['cupcake'], () => <ShareLeft total={29} by={4} sprite="cupcake" things="cupcakes" holder="friend" />),
]

// ===========================================================================
// Chapter 6: More Word Problems
// ===========================================================================

const c6: Deck[] = [
  section(C6, 'opener', 'Two steps to the answer: draw the model, plan, then work it out.', { scene: 'class', sprites: ['book', 'pencil'] }, [
    s('masks', 'Draw it first', 'TB 3A pp. 122–123', () => <BarProblem text="Kavya has 140 badges. Iskandar has 255 badges. (a) How many altogether? (b) How many more does Iskandar have?" model={<BarModel rows={[{ name: 'Kavya', parts: [{ v: 140 }] }, { name: 'Iskandar', parts: [{ v: 140, tone: 1 }, { v: '?', w: 115, tone: 3 }] }]} />} qs={[w('How many badges altogether?', 395, 385, 115), w('How many more does Iskandar have?', 115, 125, 395)]} />, ['The longer bar stands for the greater number.']),
  ], 10),
  section(C6, 'addsub', 'Two-step word problems with addition and subtraction, and working backwards.', { scene: 'paper', sprites: ['coin', 'book'] }, [
    s('money', 'Two steps', 'TB 3A pp. 124–125', () => <BarProblem text="Marcus had $180. He spent $70, then his grandmother gave him $230. How much does he have now?" model={<BarModel rows={[{ parts: [{ v: '$70', w: 70, label: 'money spent' }, { v: '$110', w: 110, tone: 1, label: 'money left' }] }, { parts: [{ v: '$110', w: 110, tone: 1 }, { v: '$230', w: 230, tone: 2, label: 'money given' }] }]} />} qs={[w('Step 1: how much was left after spending?', '$110', '$250', '$100'), w('Step 2: how much does he have now?', '$340', '$320', '$480')]} />),
    s('price', 'More than', 'TB 3A pp. 126–127', () => <BarProblem text="A puzzle book costs $17.15. A board game costs $5.75 more than the puzzle book. How much do they cost altogether?" model={<BarModel rows={[{ name: 'puzzle book', parts: [{ v: '$17.15', w: 17 }] }, { name: 'board game', parts: [{ v: '$17.15', w: 17, tone: 1 }, { v: '$5.75', w: 6, tone: 3 }] }]} total={{ v: '?' }} />} qs={[w('How much does the game cost?', '$22.90', '$11.40', '$23.90'), w('How much altogether?', '$40.05', '$39.05', '$22.90')]} />),
    s('change', 'Spent, then change', 'TB 3A pp. 128–129', () => <BarProblem text="Rui En bought a book for $7.70 and a game for $16.90. She paid with $50. How much change did she get?" model={<BarModel rows={[{ parts: [{ v: '$7.70', w: 8, label: 'book' }, { v: '$16.90', w: 17, tone: 1, label: 'game' }, { v: '?', w: 25, tone: 3, label: 'change' }] }]} total={{ v: '$50' }} />} qs={[w('How much did she spend?', '$24.60', '$23.60', '$9.20'), w('How much change?', '$25.40', '$26.40', '$74.60')]} />),
    s('less', 'Less than', 'TB 3A p. 130', () => <BarProblem text="Zara spent $5.40 on lunch. Dev spent $1.20 less than Zara. How much did they spend altogether?" model={<BarModel rows={[{ name: 'Zara', parts: [{ v: '$5.40', w: 54 }] }, { name: 'Dev', parts: [{ v: '?', w: 42, tone: 1 }, { v: '$1.20', w: 12, tone: 3 }] }]} />} qs={[w('How much did Dev spend?', '$4.20', '$6.60', '$4.40'), w('How much altogether?', '$9.60', '$12.00', '$10.60')]} />),
    s('backwards', 'Working backwards', 'TB 3A pp. 131–132', () => (
      <Teach
        title="Working backwards"
        scene="sky"
        guide={{ who: 'jessie', text: 'Start at the end and undo each step.' }}
        cards={[
          { head: 'the story', body: 'A shop had some kites. It sold 170 and then bought 120. It had 350 at the end.', visual: eq('? − 170 + 120 = 350') },
          { head: 'undo “bought 120”', body: '350 − 120 = 230', visual: eq('350 − 120 = 230') },
          { head: 'undo “sold 170”', body: '230 + 170 = 400. The shop had 400 kites at first.', visual: eq('230 + 170 = 400') },
        ]}
      />
    )),
    s('back-q', 'Work backwards', 'TB 3A p. 133', () => <AskAbout tag="working backwards" scene="paper" visual={eq('68 − ? + 20 = 58')} qs={[w('Nadia had 68 shells. She gave some away, then found 20 more. She had 58. How many did she give away?', 30, 10, 50), w('A bus had some people. 78 got off and 142 got on. Now 180 are on. How many were on at first?', 116, 244, 38)]} />),
  ]),
  section(C6, 'four', 'Word problems that use +, −, × and ÷, often with units.', { scene: 'paper', sprites: ['marble', 'kite'] }, [
    s('twice', 'Twice as many, then the total', 'TB 3A p. 134', () => <BarProblem text="Farah has 53 stickers. Dev has twice as many. How many stickers do they have altogether?" model={<BarModel rows={[{ name: 'Farah', parts: [{ v: 53 }] }, { name: 'Dev', parts: [{ v: 53, tone: 1 }, { v: 53, tone: 1 }] }]} total={{ v: '?' }} />} qs={[w('How many does Dev have?', 106, 55, 53), w('How many altogether?', 159, 106, 108)]} />, ['Or: 3 units = 3 × 53 = 159.']),
    s('units', 'Units of a total', 'TB 3A p. 135', () => <BarProblem text="Wei Jie has 14 stickers. Hui Min has 3 times as many. How many stickers do they have altogether?" model={<BarModel rows={[{ name: 'Wei Jie', parts: [{ v: 14 }] }, { name: 'Hui Min', parts: units(3, '14', 14, 1) }]} total={{ v: '?' }} />} qs={[w('How many units altogether?', 4, 3, 14), w('How many stickers altogether?', 56, 42, 17)]} />),
    s('half', 'Half as many', 'TB 3A p. 136', () => <BarProblem text="A blue box holds 40 crayons. A red box holds half as many. How many crayons are there in both boxes?" model={<BarModel rows={[{ name: 'blue box', parts: [{ v: 20, nobrace: true }, { v: 20, nobrace: true }] }, { name: 'red box', parts: [{ v: '?', w: 20, tone: 1 }] }]} braces={[{ row: 0, from: 0, to: 1, v: '40' }]} total={{ v: '?' }} />} qs={[w('How many in the red box?', 20, 80, 10), w('How many in both?', 60, 80, 120)]} />),
    s('share', 'Take away, then share', 'TB 3A p. 137', () => <BarProblem text="Mr Pereira had 400 paper cups. He used 28 and shared the rest equally among 3 classes. How many cups did each class get?" model={<BarModel rows={[{ parts: [{ v: 28, w: 28, tone: 3, label: 'used' }, ...units(3, '?', 124)] }]} total={{ v: 400 }} />} qs={[w('How many cups were shared?', 372, 428, 400), w('How many did each class get?', 124, 134, 133)]} />),
    s('unit', 'Find a unit, then many', 'TB 3A p. 138', () => <BarProblem text="98 beads are shared equally into 7 bags. How many beads are in 5 bags?" model={<BarModel rows={[{ parts: [...units(5, '?', 14, 1), ...units(2, '', 14)] }]} total={{ v: 98 }} />} qs={[w('How many beads in 1 bag?', 14, 12, 91), w('How many in 5 bags?', 70, 60, 19)]} />),
    s('more', 'Remove the extra first', 'TB 3A p. 139', () => <BarProblem text="Coach Rosli has 348 cones. 40 are broken. He puts the rest equally into 4 bags. How many cones are in each bag?" model={<BarModel rows={[{ parts: [{ v: 40, w: 40, tone: 3, label: 'broken' }, ...units(4, '?', 77)] }]} total={{ v: 348 }} />} qs={[w('Which working is correct?', '(348 − 40) ÷ 4', '348 − 40 ÷ 4', '(348 + 40) ÷ 4'), w('How many in each bag?', 77, 87, 97)]} />),
  ]),
]

const c6Tries: Deck[] = [
  letsTry(C6, 1, 'addsub', '123', 'Two questions, one model', { scene: 'paper', sprites: ['coin'] },
    [s('a', 'Let’s Try 1', 'TB 3A p. 123', () => <BarProblem text="Shu Qi has 140 cards. Marcus has 255 cards." model={<BarModel rows={[{ name: 'Shu Qi', parts: [{ v: 140 }] }, { name: 'Marcus', parts: [{ v: 255, tone: 1 }] }]} />} qs={[w('How many cards altogether?', 395, 115, 385), w('How many more does Marcus have?', 115, 395, 125)]} />)],
    [s('m1', 'buttons', 'more', () => <BarProblem text="A jar has 326 red buttons and 198 blue buttons." model={<BarModel rows={[{ name: 'red buttons', parts: [{ v: 326 }] }, { name: 'blue buttons', parts: [{ v: 198, tone: 1 }] }]} />} qs={[w('How many buttons altogether?', 524, 514, 128), w('How many more red buttons?', 128, 138, 524)]} />)]),
  letsTry(C6, 2, 'addsub', '127', 'Two steps with money', { scene: 'market', sprites: ['coin'] },
    [s('a', 'Let’s Try 2(a)', 'TB 3A p. 127', () => <BarProblem text="Mdm Goh had $60. She spent $15.30 on fruit and $24.85 on fish. How much did she have left?" model={<BarModel rows={[{ parts: [{ v: '$15.30', w: 15, label: 'fruit' }, { v: '$24.85', w: 25, tone: 1, label: 'fish' }, { v: '?', w: 20, tone: 3, label: 'left' }] }]} total={{ v: '$60' }} />} qs={[w('How much did she spend?', '$40.15', '$39.15', '$9.55'), w('How much was left?', '$19.85', '$20.85', '$29.85')]} />), s('b', 'Let’s Try 2(b)', 'TB 3A p. 127', () => <BarProblem text="Iskandar spent $5.20 on a meal and $0.55 on a drink. He paid with $10. What was his change?" model={<BarModel rows={[{ parts: [{ v: '$5.20', w: 52, label: 'meal' }, { v: '$0.55', w: 10, tone: 1, label: 'drink' }, { v: '?', w: 38, tone: 3, label: 'change' }] }]} total={{ v: '$10' }} />} qs={[w('What was his change?', '$4.25', '$5.25', '$4.75')]} />)],
    [s('m1', 'more', 'more', () => <BarProblem text="A puzzle costs $12.80. A kite costs $4.50 more than the puzzle. How much do both cost?" model={<BarModel rows={[{ name: 'puzzle', parts: [{ v: '$12.80', w: 13 }] }, { name: 'kite', parts: [{ v: '$12.80', w: 13, tone: 1 }, { v: '$4.50', w: 5, tone: 3 }] }]} total={{ v: '?' }} />} qs={[w('How much do both cost?', '$30.10', '$17.30', '$29.10')]} />)]),
  letsTry(C6, 3, 'addsub', '133', 'Working backwards', { scene: 'paper', sprites: ['book'] },
    [s('a', 'Let’s Try 3(a)', 'TB 3A p. 133', () => <AskAbout tag="working backwards" scene="paper" visual={eq('? − 142 + 78 = 180')} qs={[w('A library had some books. It lent out 142 and got 78 back. Now it has 180 on the shelf. How many were there at first?', 244, 116, 400)]} />), s('b', 'Let’s Try 3(b)', 'TB 3A p. 133', () => <AskAbout tag="working backwards" scene="paper" visual={eq('? + 35 − 80 = 100')} qs={[w('Dev had some stickers. He was given 35, then gave away 80. He has 100 left. How many did he have at first?', 145, 55, 215)]} />)],
    [s('m1', 'more', 'more', () => <AskAbout tag="working backwards" scene="paper" visual={eq('? − 25 + 60 = 150')} qs={[w('A tank had some fish. 25 were taken out and 60 put in. Now there are 150. How many at first?', 115, 185, 65)]} />)]),
  letsTry(C6, 4, 'four', '139', 'Four operations', { scene: 'paper', sprites: ['marble'] },
    [
      s('a', 'Let’s Try 4(a)', 'TB 3A p. 139', () => <BarProblem text="A shelf has 60 storybooks. It has 4 times as many comics as storybooks, and 12 more magazines than storybooks. How many comics are there?" model={<BarModel rows={[{ name: 'storybooks', parts: [{ v: 60 }] }, { name: 'comics', parts: units(4, '', 60, 1) }]} total={{ v: '?', row: 1 }} />} qs={[w('How many comics are there?', 240, 64, 72)]} />),
      s('b', 'Let’s Try 4(b)', 'TB 3A p. 139', () => <BarProblem text="595 beads are put into 5 equal boxes. How many beads are in 2 boxes?" model={<BarModel rows={[{ parts: [...units(2, '?', 119, 1), ...units(3, '', 119)] }]} total={{ v: 595 }} />} qs={[w('How many in 1 box?', 119, 109, 590), w('How many in 2 boxes?', 238, 218, 1190)]} />),
      s('c', 'Let’s Try 4(c)', 'TB 3A p. 139', () => <BarProblem text="A farm has 495 eggs. They are packed equally into 5 crates. 2 crates are sold. How many eggs were sold?" model={<BarModel rows={[{ parts: [...units(2, '?', 99, 1), ...units(3, '', 99)] }]} total={{ v: 495 }} />} qs={[w('How many eggs were sold?', 198, 99, 297)]} />),
    ],
    [s('m1', 'more', 'more', () => <BarProblem text="Kavya has 36 pens. Shu Qi has 3 times as many. How many pens do they have altogether?" model={<BarModel rows={[{ name: 'Kavya', parts: [{ v: 36 }] }, { name: 'Shu Qi', parts: units(3, '36', 36, 1) }]} total={{ v: '?' }} />} qs={[w('How many altogether?', 144, 108, 39)]} />)]),
]

// ===========================================================================
// Chapter 7: Bar Graphs
// ===========================================================================

const FAV = { title: 'Our favourite fruit', cats: ['mango', 'banana', 'apple', 'grapes'], series: [{ name: 'pupils', colour: '#ff9a2e', values: [9, 3, 12, 9] }], step: 3, axis: 'Number of pupils', catAxis: 'Fruit' }
const CLINIC = { title: 'Visits to the school library', cats: ['P1', 'P2', 'P3', 'P4', 'P5', 'P6'], series: [{ name: 'pupils', colour: '#78c8ff', values: [35, 15, 40, 25, 30, 10] }], step: 5, horizontal: true, axis: 'Number of pupils', catAxis: 'Level' }
const CHOIR: { title: string; cats: string[]; series: BarSeries[]; step: number; axis: string; catAxis: string } = { title: 'Pupils in the choir', cats: ['5A', '5B', '5C', '5D'], series: [{ name: 'boys', colour: '#3f81e8', values: [8, 6, 10, 4] }, { name: 'girls', colour: '#ff8cb6', values: [6, 9, 7, 8] }], step: 2, axis: 'Number of pupils', catAxis: 'Class' }

const c7: Deck[] = [
  section(C7, 'opener', 'Graphs show data at a glance. Read a picture graph, then meet the bar graph.', { scene: 'class', sprites: ['mango', 'banana', 'apple'] }, [
    s('where', 'Where have you seen graphs?', 'TB 3A pp. 140–141', () => (
      <Story
        scene="class"
        cast={[{ who: 'jessie', x: 16 }, { who: 'ravi', x: 78, flip: true }]}
        lines={[
          { who: 'jessie', text: 'We asked our class: *what is your favourite fruit?* We drew a picture graph.', show: <ScaledGraph title="Our favourite fruit" icon="smiley" per={3} unit="pupils" rows={[{ label: 'mango', n: 9 }, { label: 'banana', n: 3 }, { label: 'apple', n: 12 }, { label: 'grapes', n: 9 }]} /> },
          { who: 'ravi', text: 'A *bar graph* shows the same data with bars. The *scale* tells us what each line stands for.', show: <BarGraph {...FAV} /> },
          { who: 'jessie', text: 'Where else do we see bar graphs? In the news, at the clinic, in sports results…', show: row(<><Sprite name="book" size={3} /><Sprite name="trophy" size={3} /></>) },
        ]}
      />
    )),
  ], 10),
  section(C7, 'bars', 'Read and make bar graphs with a scale, standing up or lying down, single or double.', { scene: 'class', sprites: ['star', 'star'] }, [
    s('read', 'Read a bar graph', 'TB 3A pp. 143–144', () => <ReadBarGraph graph={FAV} intro="Each line on the scale is 3 more pupils." focus={[{ cat: 2 }, { cat: 1 }, undefined, undefined]} qs={[w('How many pupils like apples best?', 12, 4, 9), w('How many like bananas best?', 3, 1, 6), w('Which two fruits are liked by the same number?', 'mango and grapes', 'mango and apple', 'banana and grapes'), w('How many more like apples than bananas?', 9, 15, 3)]} />, ['Follow the top of the bar across to the scale.']),
    s('scale', 'Choosing a scale', 'TB 3A p. 145', () => (
      <Teach
        title="The scale"
        scene="sky"
        guide={{ who: 'bolt', text: 'Count in steps: 0, 5, 10, 15 …' }}
        cards={[
          { head: 'steps of 5', body: 'Each line is 5 more. Halfway between 10 and 20 is 15.', visual: eq('0  5  10  15  20') },
          { head: 'between lines', body: 'A bar halfway between 30 and 35 stands for about 32 or 33.', visual: eq('30 … 35') },
          { head: 'start at 0', body: 'Every bar starts at 0 so lengths compare fairly.', visual: eq('0') },
        ]}
      />
    )),
    s('clinic', 'A bar graph lying down', 'TB 3A p. 146', () => <ReadBarGraph graph={CLINIC} intro="Read across to the scale at the bottom." focus={[{ cat: 2 }, { cat: 1 }, undefined, { cat: 0 }]} qs={[w('How many P3 pupils visited?', 40, 35, 8), w('How many P2 pupils visited?', 15, 3, 20), w('Which level had the fewest visits?', 'P6', 'P2', 'P4'), w('How many more P1 pupils than P4 pupils?', 10, 5, 60)]} />),
    s('double', 'Two bars for each class', 'TB 3A pp. 147–148', () => <ReadBarGraph graph={CHOIR} intro="Blue bars are boys, pink bars are girls." focus={[{ cat: 2, series: 0 }, { cat: 1, series: 1 }]} qs={[w('How many boys from 5C are in the choir?', 10, 7, 5), w('How many girls from 5B are in the choir?', 9, 6, 8), w('How many pupils from 5A are in the choir?', 14, 8, 2), w('Which classes have more girls than boys in the choir?', '5B and 5D', '5A and 5C', '5C only')]} />, ['Read the key: which colour is which?']),
    s('make', 'Draw the bars', 'TB 3A p. 148', () => <AskAbout tag="make a bar graph" scene="class" intro="Hours spent on activities at home in a week: reading 6, games 10, chores 4, music 8." visual={(_, done) => <BarGraph title="My week at home" cats={['reading', 'games', 'chores', 'music']} series={[{ name: 'hours', colour: '#b7e86a', values: done ? [6, 10, 4, 8] : [6, 0, 0, 0] }]} step={2} max={12} axis="Hours" catAxis="Activity" />} qs={[w('The scale goes up in 2s. Which line does the games bar reach?', 10, 5, 12), w('Which bar is the shortest?', 'chores', 'reading', 'music'), w('How many hours altogether?', 28, 26, 24)]} />),
  ]),
  section(C7, 'around', 'Graphs start life as a tally sheet: how we travel, what the canteen sells, how hot the week was.', { scene: 'rail', sprites: ['bus', 'car', 'tram'] }, [
    s('tally', 'Before the graph: the tally sheet', 'TB 3A p. 149', () => (
      <AskAbout
        tag="mathematics around us"
        scene="class"
        intro="3B counted hands up, one way at a time. This is the sheet the monitor filled in."
        visual={
          <DataBoard
            title="How we get to school"
            sub="3B · counted on Monday morning"
            head={['way', 'tally', 'pupils']}
            rows={[
              ['walk', '|||| |||', '8'],
              ['bus', '|||| |||| ||', '12'],
              ['MRT', '|||| |', '6'],
              ['car', '|||| ||||', '10'],
              ['cycle', '||', '2'],
            ]}
            foot="every fifth stroke goes across the other four"
          />
        }
        qs={[
          w('How many pupils walk?', 8, 7, 9),
          w('Which way has the longest tally?', 'bus', 'car', 'walk'),
          w('How many pupils are in 3B?', 38, 36, 12),
          w('How many more come by bus than by MRT?', 6, 18, 2),
          w('A scale of 2 is chosen for the graph. How many steps tall is the bus bar?', 6, 12, 3),
        ]}
      />
    ), ['Tally marks are counted in fives, so the sheet is quick to total.']),
    s('transport', 'The graph that comes out of it', 'TB 3A p. 149', () => (
      <ReadBarGraph
        graph={{ title: 'How pupils in 3B get to school', cats: ['walk', 'bus', 'MRT', 'car', 'cycle'], series: [{ name: 'pupils', colour: '#ffd23f', values: [8, 12, 6, 10, 2] }], step: 2, axis: 'Number of pupils', catAxis: 'Way' }}
        intro="The same numbers, drawn."
        qs={[
          w('How do most pupils get to school?', 'bus', 'car', 'walk'),
          w('How many pupils are in 3B?', 38, 36, 12),
          w('How many more come by bus than by MRT?', 6, 18, 2),
          w('Which two ways together make 18 pupils?', 'bus and MRT', 'walk and car', 'car and MRT'),
          w('Is the graph easier to read than the tally sheet?', 'yes, the tallest bar jumps out', 'no, they are the same'),
        ]}
      />
    ), ['Collect data from your own class, choose a scale, then draw the graph.']),
    s('canteen', 'What the canteen sold', 'TB 3A p. 149', () => (
      <AskAbout
        tag="mathematics around us"
        scene="market"
        intro="The drinks stall counted what it sold in one week."
        visual={
          <div style={{ display: 'flex', gap: '1em', alignItems: 'center', justifyContent: 'center' }}>
            <Snap title="Drinks stall" kicker="week 7" caption="The stall keeps the count so it knows what to order." width={13}>
              <div style={{ padding: '0.5em', background: '#fff' }}>
                <DataBoard
                  title="Cups sold"
                  head={['drink', 'cups']}
                  rows={[['barley', '85'], ['soya milk', '60'], ['lemon tea', '45'], ['bandung', '30']]}
                  foot="220 cups in the week"
                />
              </div>
            </Snap>
            <div style={{ fontSize: '0.75em' }}>
              <BarGraph title="Cups sold in week 7" cats={['barley', 'soya', 'tea', 'bandung']} series={[{ name: 'cups', colour: '#5ec8ff', values: [85, 60, 45, 30] }]} step={10} axis="Cups sold" catAxis="Drink" />
            </div>
          </div>
        }
        qs={[
          w('Which drink sold the most?', 'barley', 'soya milk', 'lemon tea'),
          w('How many more cups of barley than bandung?', 55, 45, 65),
          w('How many cups were sold altogether?', 220, 210, 230),
          w('With a scale of 10, how tall is the soya milk bar?', '6 steps', '60 steps', '5 steps'),
          w('The stall wants to drop its worst seller. Which is it?', 'bandung', 'lemon tea', 'soya milk'),
        ]}
      />
    )),
  ]),
  section(C7, 'think', 'Which scale makes the graph easy to read?', { scene: 'class', sprites: ['star'] }, [
    s('scale', 'Choose a scale', 'TB 3A pp. 150–151', () => <ClaimVote prompt={<>Books borrowed each month from our library go up to <b>48</b>. Which scale should we use?</>} visual={eq('0 – 48')} claims={[{ who: 'pip', text: 'Steps of 1: 48 lines!', right: false }, { who: 'jessie', text: 'Steps of 4 or 5: about 10 to 12 lines.', right: true }, { who: 'bolt', text: 'Steps of 50: just one line.', right: false }]} why="Too many lines are hard to read; too few hide the differences. Pick a step that gives about 10 lines." />),
  ]),
  section(C7, 'learnt', 'Reading and drawing bar graphs: a review.', { scene: 'space', sprites: ['trophy'] }, [
    s('learnt', 'What Have I Learnt?', 'TB 3A p. 152', () => (
      <Teach
        title="What have I learnt?"
        scene="sky"
        guide={{ who: 'ravi', text: 'Read the title, the scale and the key first.' }}
        cards={[
          { head: 'scale', body: 'Each line can stand for 2, 3, 5 or more.', visual: eq('0 3 6 9 12') },
          { head: 'read', body: 'Follow the top of the bar to the scale.', visual: <BarGraph {...FAV} focus={{ cat: 2 }} /> },
          { head: 'compare', body: 'Longer bars show more. Subtract to find how many more.', visual: eq('12 − 3 = 9') },
        ]}
      />
    )),
    s('review', 'Review', 'TB 3A p. 152 · review', () => <Quiz title="review" qs={[{ prompt: 'How many P4 pupils visited the clinic?', visual: <BarGraph {...CLINIC} />, options: [25, 20, 30], answer: 25 }, { prompt: 'How many girls from 5D are in the choir?', visual: <BarGraph {...CHOIR} />, options: [8, 4, 12], answer: 8 }, { prompt: 'How many pupils like mangoes or grapes best?', visual: <BarGraph {...FAV} />, options: [18, 9, 12], answer: 18 }]} />),
  ]),
]

const c7Tries: Deck[] = [
  letsTry(C7, 1, 'opener', '142', 'Read a picture graph', { scene: 'class', sprites: ['smiley'] },
    [s('a', 'Let’s Try 1', 'TB 3A p. 142', () => <AskAbout tag="picture graph" scene="class" intro="Each face stands for 3 pupils." visual={<ScaledGraph title="Our favourite drink" icon="smiley" per={3} unit="pupils" rows={[{ label: 'milk', n: 9 }, { label: 'tea', n: 3 }, { label: 'juice', n: 12 }, { label: 'water', n: 9 }]} />} qs={[w('How many pupils like juice best?', 12, 4, 9), w('The same number like milk and …', 'water', 'tea', 'juice'), w('Which drink do the fewest like best?', 'tea', 'milk', 'water'), w('How many more like juice than water?', 3, 1, 21)]} />)],
    [s('m1', 'pets', 'more', () => <AskAbout tag="picture graph" scene="class" intro="Each face stands for 2 pupils." visual={<ScaledGraph title="Our pets" icon="smiley" per={2} unit="pupils" rows={[{ label: 'cat', n: 8 }, { label: 'dog', n: 10 }, { label: 'fish', n: 4 }, { label: 'hamster', n: 6 }]} />} qs={[w('How many pupils have a dog?', 10, 5, 8), w('How many more have cats than fish?', 4, 2, 12)]} />)]),
  letsTry(C7, 2, 'bars', '146', 'Read a bar graph', { scene: 'class', sprites: ['star'] },
    [s('a', 'Let’s Try 2', 'TB 3A p. 146', () => <ReadBarGraph graph={{ title: 'Points scored in a maths game', cats: ['Farah', 'Dev', 'Zara', 'Marcus'], series: [{ name: 'points', colour: '#a565f0', values: [45, 30, 55, 40] }], step: 5, axis: 'Points', catAxis: 'Player' }} focus={[{ cat: 2 }, undefined, undefined]} qs={[w('How many points did Zara score?', 55, 50, 11), w('Who scored the fewest points?', 'Dev', 'Marcus', 'Farah'), w('How many more points did Farah score than Dev?', 15, 10, 75)]} />)],
    [s('m1', 'books read', 'more', () => <ReadBarGraph graph={{ title: 'Books read in June', cats: ['3A', '3B', '3C', '3D'], series: [{ name: 'books', colour: '#78e4f5', values: [60, 75, 45, 90] }], step: 15, horizontal: true, axis: 'Books', catAxis: 'Class' }} qs={[w('How many books did 3D read?', 90, 75, 6), w('How many more did 3B read than 3C?', 30, 15, 120)]} />)]),
  letsTry(C7, 3, 'bars', '148', 'Double bar graph', { scene: 'class', sprites: ['star'] },
    [s('a', 'Let’s Try 3', 'TB 3A p. 148', () => <ReadBarGraph graph={CHOIR} qs={[w('How many boys from 5D are in the choir?', 4, 8, 6), w('Which class has the most pupils in the choir?', '5C', '5B', '5A'), w('How many pupils from 5D are in the choir?', 12, 4, 8)]} />)],
    [s('m1', 'sports', 'more', () => <ReadBarGraph graph={{ title: 'Favourite sport', cats: ['football', 'swimming', 'badminton'], series: [{ name: 'boys', colour: '#3f81e8', values: [12, 6, 8] }, { name: 'girls', colour: '#ff8cb6', values: [5, 9, 10] }], step: 2, axis: 'Pupils', catAxis: 'Sport' }} qs={[w('How many girls chose badminton?', 10, 8, 18), w('How many pupils chose swimming?', 15, 9, 3)]} />)]),
]

const c7Tools: Deck[] = [
  tool(C7, 'p3-bargraph', 'Read a bar graph', 'Scale, bars and a key.', 'bars', 'class', ['star'], () => <ReadBarGraph graph={CHOIR} qs={[w('How many girls from 5A are in the choir?', 6, 8, 4), w('How many pupils from 5C are in the choir?', 17, 10, 7)]} />),
]

export const P3_DECKS_A2: Deck[] = [...c5, ...c5Tries, ...c5Tools, ...c6, ...c6Tries, ...c7, ...c7Tries, ...c7Tools]
