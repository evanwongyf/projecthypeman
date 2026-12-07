import type { ReactNode } from 'react'
import type { Chapter, Deck } from './decks'
import { Sprite } from './pixel'
import { Story, Teach } from './scenes'
import { Quiz } from './comparing'
import { chapter, letsTry, s, section, tool } from './decks-tb'
import { ClaimVote } from './shapes'
import { SeqFill } from './hundred'
import { OrderNumbers } from './twenty'
import { AskAbout, CashRow, type AskQ } from './b1b'
import { BarModel, BarProblem, PlaceChart, TableQuiz, TimesFamily, TimesTable } from './p2'
import { ColumnN, Compare4, CountDiscs, Discs, MakeUp, MoreLess, NumberLine, PlaceValue4, ThChart, opts, words4 } from './p3'
import { DataBoard, InfoSign, LiftPanel, Receipt, ShelfLabel, ShelfRow, Signpost, Snap } from './around'

/**
 * Primary Mathematics Textbook 3A, chapters 1 to 4: Numbers to 10 000,
 * Addition and Subtraction, Money, and the Multiplication Tables of 6, 7, 8
 * and 9. The book's maths, in the book's order, with the book's numbers in
 * the Let's Try decks; our own people, things, places and stories.
 */

const row = (children: ReactNode) => <div style={{ display: 'flex', gap: '1em', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>{children}</div>
const eq = (text: string) => <div className="lx-eq">{text}</div>

/** A question whose options are the answer and some likely mistakes, shuffled. */
const w = (ask: ReactNode, answer: string | number, ...wrong: (string | number)[]): AskQ => ({ ask, options: opts(answer, ...wrong), answer })

/** Mental sums: one question each, with the strategy shown as the visual. */
function Mental({ items, intro, tag = 'mental calculation' }: { items: { a: number; b: number; op: '+' | '-'; how: string }[]; intro?: string; tag?: string }) {
  return (
    <AskAbout
      tag={tag}
      scene="paper"
      intro={intro}
      qs={items.map(({ a, b, op }) => {
        const r = op === '+' ? a + b : a - b
        return w(`${a} ${op === '+' ? '+' : '−'} ${b} = ?`, r, r + 10, r - 10, r + (op === '+' ? -2 : 2))
      })}
      visual={(qi, done) => {
        const it = items[Math.min(qi, items.length - 1)]
        return done ? eq('Well done!') : <div className="lx-say">{it.how}</div>
      }}
    />
  )
}

/** Read a number line at the arrows. */
function LineRead({ from, to, step, labelEvery = 1, marks, intro }: { from: number; to: number; step: number; labelEvery?: number; marks: number[]; intro?: string }) {
  const L = 'ABCD'
  return (
    <AskAbout
      tag="number line"
      scene="paper"
      intro={intro ?? 'Each small mark is the same step. Count on from the nearest number.'}
      qs={marks.map((v, i) => w(`What number is at ${L[i]}?`, v, v + step, v - step))}
      visual={(_, done) => <NumberLine from={from} to={to} step={step} labelEvery={labelEvery} points={marks.map((v, i) => ({ v, label: done ? String(v) : L[i] }))} />}
    />
  )
}

export const P3_CHAPTERS_A: Chapter[] = [
  chapter(1, 'Numbers to 10 000', 'pp. 2–21', [
    ['opener', 'Chapter Opener', 'pp. 2–3'],
    ['count', 'Counting', 'pp. 4–6'],
    ['thto', 'Thousands, Hundreds, Tens and Ones', 'pp. 7–9'],
    ['compare', 'Comparing and Ordering Numbers', 'pp. 10–16'],
    ['patterns', 'Number Patterns', 'pp. 17–19'],
    ['around', 'Mathematics Around Us', 'p. 20'],
    ['think', 'Thinking Aloud', 'p. 20'],
    ['learnt', 'What Have I Learnt?', 'p. 21'],
  ], '3A'),
  chapter(2, 'Addition and Subtraction', 'pp. 22–49', [
    ['opener', 'Chapter Opener', 'pp. 22–23'],
    ['sumdiff', 'Sum and Difference', 'pp. 24–28'],
    ['add', 'Addition', 'pp. 29–34'],
    ['sub', 'Subtraction', 'pp. 35–44'],
    ['mental', 'Mental Calculation', 'pp. 45–47'],
    ['around', 'Mathematics Around Us', 'p. 48'],
    ['think', 'Thinking Aloud', 'p. 48'],
    ['learnt', 'What Have I Learnt?', 'p. 49'],
  ], '3A'),
  chapter(3, 'Money', 'pp. 50–71', [
    ['opener', 'Chapter Opener', 'pp. 50–51'],
    ['makeup', 'Making Up $1, $10 and $100', 'pp. 52–55'],
    ['add', 'Adding Money', 'pp. 56–59'],
    ['sub', 'Subtracting Money', 'pp. 60–64'],
    ['word', 'Word Problems', 'pp. 65–68'],
    ['around', 'Mathematics Around Us', 'p. 69'],
    ['think', 'Thinking Aloud', 'p. 70'],
    ['learnt', 'What Have I Learnt?', 'p. 71'],
  ], '3A'),
  chapter(4, 'Multiplication Tables of 6, 7, 8 and 9', 'pp. 72–93', [
    ['opener', 'Chapter Opener', 'pp. 72–73'],
    ['t6', 'Multiplication Table of 6', 'pp. 74–76'],
    ['md6', 'Multiplying and Dividing by 6', 'p. 77'],
    ['t7', 'Multiplication Table of 7', 'p. 78'],
    ['md7', 'Multiplying and Dividing by 7', 'p. 79'],
    ['t8', 'Multiplication Table of 8', 'p. 80'],
    ['md8', 'Multiplying and Dividing by 8', 'p. 81'],
    ['t9', 'Multiplication Table of 9', 'p. 82'],
    ['md9', 'Multiplying and Dividing by 9', 'p. 83'],
    ['word', 'Word Problems', 'pp. 84–91'],
    ['around', 'Mathematics Around Us', 'p. 92'],
    ['think', 'Thinking Aloud', 'p. 93'],
    ['learnt', 'What Have I Learnt?', 'p. 93'],
  ], '3A'),
]

const [C1, C2, C3, C4] = P3_CHAPTERS_A

// ===========================================================================
// Chapter 1: Numbers to 10 000
// ===========================================================================

const c1: Deck[] = [
  section(C1, 'opener', 'The library has crates of storybooks. How do we count to thousands?', { scene: 'class', sprites: ['book', 'book', 'book'] }, [
    s('library', 'The new library', 'TB 3A pp. 2–3', () => (
      <Story
        scene="class"
        cast={[{ who: 'jessie', x: 16 }, { who: 'ravi', x: 78, flip: true }]}
        lines={[
          { who: 'jessie', text: 'The new library has *2* boxes of *1000* storybooks, *6* crates of *100*, *3* stacks of *10* and *4* more books.', show: <Discs n={2634} size={0.8} /> },
          { who: 'ravi', text: 'That is *2000 + 600 + 30 + 4 = 2634* books. Two thousand, six hundred and thirty-four!', show: <ThChart n={2634} /> },
          { who: 'jessie', text: 'When do we use numbers this big? The people at a stadium, the steps in a day, the pages in a set of books…', show: row(<><Sprite name="book" size={4} /><Sprite name="trophy" size={4} /></>) },
        ]}
      />
    ), ['Ask: where have you seen a number bigger than 1000? A car plate, a price, a crowd?']),
  ], 10),
  section(C1, 'count', 'Count in thousands, hundreds, tens and ones. Ten thousands make ten thousand.', { scene: 'paper', sprites: ['coin', 'coin', 'coin'] }, [
    s('recap', 'Hundreds, tens and ones', 'TB 3A p. 4', () => <CountDiscs n={472} things="jigsaw pieces" intro="Number discs show 4 hundreds, 7 tens and 2 ones." />, ['Recap from P2: 400 + 70 + 2 = 472.']),
    s('discs', 'Number discs', 'TB 3A p. 5', () => (
      <Teach
        title="Number discs"
        scene="sky"
        guide={{ who: 'pip', text: 'Ten of one disc make one of the next!' }}
        cards={[
          { head: '1 one', body: '10 ones make 1 ten.', visual: <Discs n={1} cols={false} /> },
          { head: '1 ten', body: '10 tens make 1 hundred.', visual: <Discs n={10} cols={false} /> },
          { head: '1 hundred', body: '10 hundreds make 1 thousand.', visual: <Discs n={100} cols={false} /> },
          { head: '1 thousand', body: '10 thousands make ten thousand, written 10 000.', visual: <Discs n={1000} cols={false} /> },
        ]}
      />
    )),
    s('thousands', 'Count in thousands', 'TB 3A p. 6', () => <SeqFill seq={[1000, 2000, 3000, 4000, 5000, 6000, 7000, 8000, 9000, 10000]} hidden={[2, 5, 8]} />, ['We write ten thousand as 10 000, with a small space.']),
    s('3241', 'Thousands, hundreds, tens, ones', 'TB 3A p. 6', () => <SeqFill seq={[1000, 2000, 3000, 3100, 3200, 3210, 3220, 3230, 3240, 3241]} hidden={[2, 4, 7]} title="Count on to 3241" />, ['Three thousand, two hundred and forty-one.']),
    s('words', 'In words and numerals', 'TB 3A p. 6', () => <AskAbout tag="numbers in words" scene="paper" visual={<Discs n={5307} size={0.8} />} qs={[w('What number do the discs show?', 5307, 5370, 537), w('How do we write it in words?', words4(5307), words4(5370), words4(5037)), w('Which number is “eight thousand and sixty”?', 8060, 8600, 860), w('How do we write 4915 in words?', words4(4915), words4(4951), words4(4195))]} />, ['A zero in the hundreds place: say “thousand and …”.']),
    s('sweets', 'How many are there?', 'TB 3A p. 7', () => <CountDiscs n={2634} things="paper cranes" sprite="kite" />),
  ]),
  section(C1, 'thto', 'A 4-digit number has thousands, hundreds, tens and ones. Where a digit sits tells us its value.', { scene: 'paper', sprites: ['gem', 'gem', 'gem'] }, [
    s('6358', 'Place value', 'TB 3A pp. 7–8', () => (
      <Teach
        title="6358 = 6000 + 300 + 50 + 8"
        scene="sky"
        guide={{ who: 'bolt', text: 'The same digit is worth more further to the left.' }}
        cards={[
          { head: '6 thousands', body: 'The digit 6 stands for 6000.', visual: <ThChart n={6358} highlight={0} /> },
          { head: '3 hundreds', body: 'The digit 3 stands for 300.', visual: <ThChart n={6358} highlight={1} /> },
          { head: '5 tens', body: 'The digit 5 stands for 50.', visual: <ThChart n={6358} highlight={2} /> },
          { head: '8 ones', body: 'The digit 8 stands for 8.', visual: <ThChart n={6358} highlight={3} /> },
        ]}
      />
    )),
    s('pv', 'What does each digit stand for?', 'TB 3A p. 8', () => <PlaceValue4 n={6358} />),
    s('zero', 'A zero holds the place', 'TB 3A p. 9', () => <AskAbout tag="place value" scene="paper" visual={<ThChart n={7046} />} qs={[w('What is the value of the digit 0 in 7046?', 0, 100, 10), w('What does the digit 4 stand for?', 40, 400, 4), w('7046 = 7000 + ? + 6', 40, 400, 46)]} />, ['Without the zero, 7046 would read 746.']),
    s('more', 'More: place value', 'TB 3A pp. 7–9 · more', () => <PlaceValue4 n={8172} />),
  ]),
  section(C1, 'compare', 'Compare the thousands first, then the hundreds, tens and ones. Use > and <, and number lines.', { scene: 'paper', sprites: ['trophy', 'heart'] }, [
    s('recap', 'Compare 3-digit numbers', 'TB 3A p. 10', () => <OrderNumbers numbers={[256, 526, 265]} begin="greatest" />, ['Compare the hundreds first.']),
    s('2500', 'Compare the thousands', 'TB 3A p. 11', () => <Compare4 pairs={[[2500, 3250]]} />, ['2 thousands is less than 3 thousands, so 2500 < 3250.']),
    s('1873', 'Same thousands', 'TB 3A p. 11', () => <Compare4 pairs={[[1873, 1265]]} />, ['Both have 1 thousand. Compare the hundreds: 8 hundreds > 2 hundreds.']),
    s('three', 'Compare three numbers', 'TB 3A pp. 12–13', () => <OrderNumbers numbers={[6082, 2581, 2587]} begin="smallest" />, ['6082 has the most thousands. 2581 and 2587 differ only in the ones.']),
    s('order', 'Order 4-digit numbers', 'TB 3A p. 13', () => <OrderNumbers numbers={[4183, 3700, 4438]} begin="greatest" />),
    s('line1', 'Compare on a number line', 'TB 3A p. 15', () => <AskAbout tag="number line" scene="paper" intro="The number on the right is greater." visual={<NumberLine from={3240} to={3250} step={1} points={[{ v: 3242 }, { v: 3248, colour: '#3f81e8' }]} />} qs={[w('Which number is smaller, 3242 or 3248?', 3242, 3248), w('Which is correct?', '3242 < 3248', '3242 > 3248')]} />),
    s('line2', 'Count in tens on a line', 'TB 3A p. 15', () => <AskAbout tag="number line" scene="paper" visual={<NumberLine from={5300} to={5400} step={10} points={[{ v: 5340 }, { v: 5380, colour: '#3f81e8' }]} />} qs={[w('Which number is greater, 5380 or 5340?', 5380, 5340), w('Arrange 2000, 2100 and 1600 in decreasing order.', '2100, 2000, 1600', '1600, 2000, 2100', '2000, 2100, 1600')]} />),
    s('more', 'More: compare', 'TB 3A pp. 10–16 · more', () => <Compare4 pairs={[[5912, 5487], [5912, 5921], [7030, 7003], [9999, 10000]]} />),
  ]),
  section(C1, 'patterns', 'Add or subtract 1, 10, 100 or 1000: find the rule and continue the pattern.', { scene: 'rail', sprites: ['tram', 'tram'] }, [
    s('more-less', '1, 10, 100 and 1000 more', 'TB 3A p. 17', () => (
      <Teach
        title="More and less"
        scene="sky"
        guide={{ who: 'jessie', text: 'Only one digit changes each time!' }}
        cards={[
          { head: '1 more', body: '1 more than 5678 is 5679.', visual: <ThChart n={5679} highlight={3} /> },
          { head: '10 more', body: '10 more than 5678 is 5688.', visual: <ThChart n={5688} highlight={2} /> },
          { head: '100 more', body: '100 more than 5678 is 5778.', visual: <ThChart n={5778} highlight={1} /> },
          { head: '1000 more', body: '1000 more than 5678 is 6678.', visual: <ThChart n={6678} highlight={0} /> },
        ]}
      />
    )),
    s('3926', 'More and less', 'TB 3A p. 17', () => <MoreLess n={3926} />, ['Which digit changes? Why?']),
    s('6173', 'More and less again', 'TB 3A p. 18', () => <MoreLess n={6173} steps={[100, 1000, 10, 1]} />),
    s('tens', 'Count on in tens', 'TB 3A p. 18', () => <SeqFill seq={[3916, 3926, 3936, 3946, 3956, 3966, 3976, 3986, 3996, 4006, 4016]} hidden={[3, 8, 9]} title="10 more each time" />, ['3996 + 10 = 4006: the tens and the hundreds both roll over.']),
    s('fives', 'A pattern of two rules', 'TB 3A p. 18', () => <AskAbout tag="number patterns" scene="paper" intro="4000, 4005, 4015, 4020, 4030, 4035, …" visual={eq('+5, +10, +5, +10 …')} qs={[w('What is the rule?', '5 more, then 10 more', '5 more', '10 more'), w('What comes after 4035?', 4045, 4040, 4050), w('And after that?', 4050, 4055, 4060)]} />),
    s('7203', 'Count back', 'TB 3A p. 18', () => <SeqFill seq={[7203, 7103, 7003, 6903, 6803, 6703]} hidden={[2, 3]} title="100 less each time" />),
  ]),
  section(C1, 'around', 'Big numbers are posted on boards, signposts, lift panels and notices all over the island.', { scene: 'beach', sprites: ['boat', 'tree'] }, [
    s('board', 'The notice at the nature park', 'TB 3A p. 20', () => (
      <AskAbout
        tag="mathematics around us"
        scene="beach"
        intro="This board stands at the gate of the nature park."
        visual={
          <InfoSign
            title="Pandan Nature Park"
            sub="counted by the rangers last month"
            rows={[
              { label: 'trees in the park', value: '2480' },
              { label: 'birds counted', value: '1306' },
              { label: 'visitors last month', value: '9785' },
              { label: 'metres of boardwalk', value: '1075' },
            ]}
            note="Open 7 am to 7 pm · free entry"
          />
        }
        qs={[
          w('How many birds were counted?', 1306, 1360, 1036),
          w('What does the 9 in 9785 stand for?', 9000, 900, 90),
          w('Which number on the board is the greatest?', 9785, 2480, 1306),
          w('How do we say 2480?', words4(2480), words4(2408), words4(2840)),
          w('The boardwalk is 1075 m. What does the 0 stand for?', '0 hundreds', '0 tens', '0 thousands'),
          w('Which number is the smallest?', 1075, 1306, 2480),
        ]}
      />
    ), ['Find a big number on the way home: a block number, a bus number, a price, a step counter.']),
    s('signpost', 'How far is it?', 'TB 3A p. 20', () => (
      <AskAbout
        tag="mathematics around us"
        scene="field"
        intro="A signpost at the junction gives four distances in metres."
        visual={
          <Signpost
            arms={[
              { place: 'Boardwalk', dist: '1075 m' },
              { place: 'Bird hide', dist: '1750 m', dir: 'left' },
              { place: 'Mangrove walk', dist: '2408 m' },
              { place: 'Car park', dist: '940 m', dir: 'left', tone: 'blue' },
            ]}
          />
        }
        qs={[
          w('Which place is the furthest away?', 'Mangrove walk', 'Bird hide', 'Boardwalk'),
          w('Which place is the nearest?', 'Car park', 'Boardwalk', 'Bird hide'),
          w('How do we say 2408?', words4(2408), words4(2480), words4(2048)),
          w('Put in order, nearest first: 1075, 1750, 940.', '940, 1075, 1750', '940, 1750, 1075', '1075, 940, 1750'),
          w('Which distance has a 7 in the hundreds place?', '1750 m', '1075 m', '2408 m'),
        ]}
      />
    )),
    s('lift', 'Numbers in the lift', 'TB 3A p. 20', () => (
      <AskAbout
        tag="mathematics around us"
        scene="class"
        intro="Not every number counts something. Some are names."
        visual={
          <Snap title="Blk 1024 Mango Road" kicker="lift panel" caption="The lift is at level 7. The block number is 1024." width={18}>
            <div style={{ display: 'grid', placeItems: 'center', padding: '0.6em', background: '#fff' }}>
              <LiftPanel floors={[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]} at={7} lit={[12]} />
            </div>
          </Snap>
        }
        qs={[
          w('Does the block number 1024 tell us how many of something?', 'no, it is a name', 'yes, 1024 flats', 'yes, 1024 floors'),
          w('How do we say 1024?', words4(1024), words4(1240), words4(1204)),
          w('What does the 1 in 1024 stand for?', 1000, 100, 10),
          w('The lift is at level 7 and is going to level 12. How many levels up?', 5, 4, 19),
        ]}
      />
    ), ['Numbers that name things (block, bus, flat) and numbers that count things look the same but do different jobs.']),
    s('parks', 'Four parks, four counts', 'TB 3A p. 20', () => (
      <AskAbout
        tag="mathematics around us"
        scene="park"
        intro="The island's parks printed their visitor counts for one month."
        visual={
          <DataBoard
            title="Visitors in June"
            sub="published by the parks office"
            head={['park', 'visitors', 'in words']}
            rows={[
              ['Pandan Nature Park', '9785', words4(9785)],
              ['Rise Park', '3070', words4(3070)],
              ['Riverside Park', '4209', words4(4209)],
              ['Hill Garden', '980', words4(980)],
            ]}
            foot="counted at the gate"
          />
        }
        qs={[
          w('Which park had the most visitors?', 'Pandan Nature Park', 'Riverside Park', 'Rise Park'),
          w('Which park had the fewest?', 'Hill Garden', 'Rise Park', 'Riverside Park'),
          w('In 3070, what does the 3 stand for?', 3000, 300, 30),
          w('Put the four counts in order, greatest first. Which comes second?', 4209, 3070, 9785),
          w('Which count has no hundreds?', 3070, 4209, 9785),
        ]}
      />
    )),
  ]),
  section(C1, 'think', 'Make the greatest and smallest numbers with four digit cards.', { scene: 'paper', sprites: ['dice'] }, [
    s('cards', 'Digit cards', 'TB 3A p. 20', () => <AskAbout tag="thinking aloud" scene="paper" intro="Use each card once: 4, 0, 7, 2." visual={row(<>{eq('4')}{eq('0')}{eq('7')}{eq('2')}</>)} qs={[w('What is the greatest 4-digit number you can make?', 7420, 7402, 4720), w('What is the smallest 4-digit number you can make?', 2047, 247, 2074), w('What is the greatest even number you can make?', 7420, 7402, 7240)]} />, ['A 4-digit number cannot start with 0. Put the biggest digit in the biggest place.']),
    s('claim', 'Who is right?', 'TB 3A p. 20', () => <ClaimVote prompt={<>Which number is greater: <b>999</b> or <b>1000</b>?</>} visual={row(<><ThChart n={999} digits={3} /><ThChart n={1000} /></>)} claims={[{ who: 'pip', text: '999 is greater: it has three 9s!', right: false }, { who: 'jessie', text: '1000 is greater: it has a thousand.', right: true }]} why="1000 has 1 thousand. 999 has no thousands, so 1000 > 999." />),
  ]),
  section(C1, 'learnt', 'Counting, place value, comparing and patterns to 10 000: a summary and a review.', { scene: 'space', sprites: ['trophy', 'star'] }, [
    s('learnt', 'What Have I Learnt?', 'TB 3A p. 21', () => (
      <Teach
        title="What have I learnt?"
        scene="sky"
        guide={{ who: 'jessie', text: 'Thousands first, then hundreds, tens and ones!' }}
        cards={[
          { head: 'place value', body: '6358 = 6000 + 300 + 50 + 8', visual: <ThChart n={6358} /> },
          { head: 'comparing', body: '2500 < 3250 · 1873 > 1265', visual: eq('2500 < 3250') },
          { head: 'number lines', body: 'Further right is greater.', visual: <NumberLine from={3240} to={3250} step={1} points={[{ v: 3245 }]} /> },
          { head: 'patterns', body: '5678, 5688, 5698: 10 more each time', visual: eq('+10') },
        ]}
      />
    )),
    s('review', 'Review', 'TB 3A p. 21 · review', () => <Quiz title="review" qs={[{ prompt: 'What is 4000 + 900 + 6?', visual: <Discs n={4906} size={0.6} />, options: [4906, 4960, 496], answer: 4906 }, { prompt: 'Which is greater?', visual: eq('6082 ? 6802'), options: [6082, 6802], answer: 6802 }, { prompt: 'What is 1000 less than 7203?', visual: eq('7203'), options: [6203, 7103, 7193], answer: 6203 }, { prompt: 'What is the value of 8 in 3851?', visual: <ThChart n={3851} />, options: [800, 80, 8], answer: 800 }]} />),
  ]),
]

const c1Tries: Deck[] = [
  letsTry(C1, 1, 'count', '4', 'Hundreds, tens and ones', { scene: 'paper', sprites: ['coin'] },
    [s('a', 'Let’s Try 1', 'TB 3A p. 4', () => <AskAbout tag="count" scene="paper" visual={<PlaceChart n={472} />} qs={[w('4 hundreds 7 tens 2 ones = ?', 472, 427, 742), w('400 + ? + 2 = 472', 70, 7, 700)]} />), s('b', 'Let’s Try 1 · second number', 'TB 3A p. 4', () => <CountDiscs n={538} things="jigsaw pieces" />)],
    [s('m1', 'dice in a tub', 'more', () => <CountDiscs n={907} things="dice" sprite="dice" />)]),
  letsTry(C1, 2, 'count', '6', 'In words and in numerals', { scene: 'paper', sprites: ['coin'] },
    [s('a', 'Let’s Try 2(a)', 'TB 3A p. 6', () => <CountDiscs n={3241} things="stickers" />), s('b', 'Let’s Try 2(b)', 'TB 3A p. 6', () => <CountDiscs n={5063} things="stickers" />)],
    [s('m1', 'paper lanterns', 'more', () => <CountDiscs n={7410} things="paper lanterns" sprite="lantern" />), s('m2', 'ten thousand', 'more', () => <AskAbout tag="count" scene="paper" visual={eq('9000 + 1000')} qs={[w('What is 1000 more than 9000?', '10 000', '1000', '9100'), w('How many thousands make 10 000?', 10, 100, 1000)]} />)]),
  letsTry(C1, 3, 'thto', '9', 'The value of each digit', { scene: 'paper', sprites: ['gem'] },
    [s('a', 'Let’s Try 3(a)–(b)', 'TB 3A p. 9', () => <PlaceValue4 n={4725} />), s('c', 'Let’s Try 3(c)', 'TB 3A p. 9', () => <AskAbout tag="place value" scene="paper" visual={<ThChart n={9043} />} qs={[w('In 9043, the value of the digit 4 is …', 40, 400, 4), w('The value of the digit 0 is …', 0, 100, 10), w('The digit 9 stands for …', 9000, 900, 9), w('The digit 3 stands for …', 3, 30, 300)]} />)],
    [s('m1', 'another number', 'more', () => <PlaceValue4 n={2806} />)]),
  letsTry(C1, 4, 'compare', '10', 'Compare and order 3-digit numbers', { scene: 'paper', sprites: ['heart'] },
    [s('a', 'Let’s Try 4(1)', 'TB 3A p. 10', () => <OrderNumbers numbers={[256, 526, 265]} begin="greatest" />), s('b', 'Let’s Try 4(2)', 'TB 3A p. 10', () => <OrderNumbers numbers={[833, 718, 730]} begin="smallest" />)],
    [s('m1', 'three more', 'more', () => <OrderNumbers numbers={[609, 690, 96]} begin="smallest" />)]),
  letsTry(C1, 5, 'compare', '11', 'Which is greater?', { scene: 'paper', sprites: ['trophy'] },
    [s('a', 'Let’s Try 5', 'TB 3A p. 11', () => <Compare4 pairs={[[4500, 6500], [2971, 2716]]} />)],
    [s('m1', 'more pairs', 'more', () => <Compare4 pairs={[[8102, 8120], [3330, 3303], [6045, 6045]]} />)]),
  letsTry(C1, 6, 'compare', '14', 'Order the numbers', { scene: 'paper', sprites: ['trophy'] },
    [s('a', 'Let’s Try 6(a)', 'TB 3A p. 14', () => <OrderNumbers numbers={[1966, 6711, 6699]} begin="smallest" />), s('b', 'Let’s Try 6(b)', 'TB 3A p. 14', () => <OrderNumbers numbers={[3801, 3108, 3810]} begin="greatest" />)],
    [s('m1', 'steps walked', 'more', () => <OrderNumbers numbers={[5212, 5122, 5221]} begin="greatest" />)]),
  letsTry(C1, 7, 'compare', '16', 'Number lines', { scene: 'paper', sprites: ['star'] },
    [
      s('a', 'Let’s Try 7(a)', 'TB 3A p. 16', () => <AskAbout tag="number line" scene="paper" visual={<NumberLine from={7000} to={8000} step={100} labelEvery={5} points={[{ v: 7200 }, { v: 7700, colour: '#3f81e8' }]} />} qs={[w('Which is smaller, 7700 or 7200?', 7200, 7700)]} />),
      s('b', 'Let’s Try 7(b)', 'TB 3A p. 16', () => <AskAbout tag="number line" scene="paper" visual={<NumberLine from={4200} to={4300} step={10} labelEvery={10} points={[{ v: 4240 }, { v: 4270, colour: '#3f81e8' }, { v: 4290, colour: '#2f8a42' }]} />} qs={[w('Arrange 4290, 4240 and 4270 in increasing order.', '4240, 4270, 4290', '4290, 4270, 4240', '4270, 4240, 4290')]} />),
      s('c', 'Let’s Try 7(c)', 'TB 3A p. 16', () => <AskAbout tag="number line" scene="paper" visual={<NumberLine from={8900} to={9020} step={10} labelEvery={2} points={[{ v: 8920 }, { v: 8960, colour: '#3f81e8' }, { v: 9010, colour: '#2f8a42' }]} />} qs={[w('Arrange 8960, 8920 and 9010 in decreasing order.', '9010, 8960, 8920', '8920, 8960, 9010', '8960, 9010, 8920')]} />),
    ],
    [s('m1', 'read the line', 'more', () => <LineRead from={6000} to={7000} step={100} labelEvery={5} marks={[6300, 6800]} />)]),
  letsTry(C1, 8, 'patterns', '19', 'What are the missing numbers?', { scene: 'rail', sprites: ['tram'] },
    [
      s('a', 'Let’s Try 8(a)', 'TB 3A p. 19', () => <SeqFill seq={[5670, 5671, 5672, 5673, 5674, 5675, 5676, 5677]} hidden={[2, 4]} />),
      s('b', 'Let’s Try 8(b)', 'TB 3A p. 19', () => <SeqFill seq={[4016, 4006, 3996, 3986, 3976, 3966, 3956, 3946]} hidden={[1, 3]} />),
      s('c', 'Let’s Try 8(c)', 'TB 3A p. 19', () => <SeqFill seq={[802, 902, 1002, 1102, 1202, 1302, 1402, 1502]} hidden={[2, 6]} />),
      s('d', 'Let’s Try 8(d)', 'TB 3A p. 19', () => <SeqFill seq={[9200, 8200, 7200, 6200, 5200, 4200, 3200, 2200, 1200]} hidden={[2, 4]} />),
      s('e', 'Let’s Try 8(e)', 'TB 3A p. 19', () => <SeqFill seq={[800, 1800, 1801, 2801, 2802, 3802, 3803, 4803, 4804, 5804, 5805, 6805, 6806]} hidden={[4, 10]} />),
    ],
    [s('m1', '100 more', 'more', () => <SeqFill seq={[6750, 6850, 6950, 7050, 7150, 7250]} hidden={[2, 3]} />), s('m2', 'two rules', 'more', () => <SeqFill seq={[3000, 3010, 3110, 3120, 3220, 3230, 3330]} hidden={[3, 5]} />)]),
]

const c1Tools: Deck[] = [
  tool(C1, 'p3-pv', 'Place value to 10 000', 'Number discs and a place-value chart.', 'thto', 'paper', ['coin'], () => <PlaceValue4 n={5284} />),
  tool(C1, 'p3-cmp', 'Compare 4-digit numbers', 'Compare from the thousands down.', 'compare', 'paper', ['heart'], () => <Compare4 pairs={[[4532, 4352], [8001, 7999], [6070, 6007], [1234, 1243]]} />),
  tool(C1, 'p3-moreless', '1, 10, 100, 1000 more or less', 'Which digit changes?', 'patterns', 'rail', ['tram'], () => <MoreLess n={4589} />),
]

// ===========================================================================
// Chapter 2: Addition and Subtraction
// ===========================================================================

const c2: Deck[] = [
  section(C2, 'opener', 'At the book fair: how many books altogether, and how many more?', { scene: 'market', sprites: ['book', 'book'] }, [
    s('fair', 'The book fair', 'TB 3A pp. 22–23', () => (
      <Story
        scene="market"
        cast={[{ who: 'ravi', x: 16 }, { who: 'jessie', x: 78, flip: true }]}
        lines={[
          { who: 'ravi', text: 'The fair sold *1428* comics on Saturday and *1653* on Sunday. How many altogether?', show: eq('1428 + 1653 = ?') },
          { who: 'jessie', text: 'And how many *more* were sold on Sunday? We find the *difference*.', show: eq('1653 − 1428 = ?') },
          { who: 'ravi', text: 'Let us add and subtract numbers up to *10 000*, in columns and in our heads.', show: row(<>{eq('+')}{eq('−')}</>) },
        ]}
      />
    )),
  ], 10),
  section(C2, 'sumdiff', 'The sum is the total. The difference is how much more (or less) one number is.', { scene: 'paper', sprites: ['cupcake', 'cupcake'] }, [
    s('sum', 'Sum', 'TB 3A p. 24', () => <BarProblem text="A bakery baked 148 cupcakes in the morning and 259 in the afternoon. What is the sum of 148 and 259?" model={<BarModel rows={[{ parts: [{ v: 148, label: 'morning' }, { v: 259, label: 'afternoon', tone: 1 }] }]} total={{ v: '?' }} />} qs={[w('The sum of 148 and 259 is …', 407, 397, 111)]} />, ['“Find the sum” means add.']),
    s('diff', 'Difference', 'TB 3A pp. 24–25', () => <BarProblem text="Coach Rosli had 654 shuttlecocks. He gave away 218. The difference between 654 and 218 is …" model={<BarModel rows={[{ parts: [{ v: 218, label: 'given away' }, { v: '?', w: 436, tone: 1, label: 'left' }] }]} total={{ v: 654 }} />} qs={[w('Which is the same as “the difference between 218 and 654”?', 'subtract 218 from 654', 'add 218 and 654', 'subtract 654 from 218'), w('What is the difference?', 436, 446, 872)]} />, ['The difference is always the greater number minus the smaller.']),
    s('parts', 'Find a part', 'TB 3A p. 26', () => <AskAbout tag="sum and difference" scene="paper" visual={<BarModel rows={[{ parts: [{ v: 31, label: 'smaller' }, { v: '?', w: 73, tone: 1, label: 'difference' }] }]} total={{ v: 104 }} />} qs={[w('The sum of two numbers is 104. One number is 31. What is the other?', 73, 135, 83), w('The sum of two numbers is 119. One number is 92. What is the other?', 27, 211, 37)]} />),
    s('greater', 'Find the greater number', 'TB 3A p. 27', () => <AskAbout tag="sum and difference" scene="paper" visual={<BarModel rows={[{ name: 'smaller number', parts: [{ v: 174 }] }, { name: 'greater number', parts: [{ v: 174, tone: 1 }, { v: 32, tone: 3 }] }]} />} qs={[w('The difference between two numbers is 32. The smaller number is 174. What is the greater number?', 206, 142, 196)]} />, ['Greater = smaller + difference.']),
    s('two', 'Sum and difference together', 'TB 3A p. 28', () => <AskAbout tag="sum and difference" scene="paper" intro="Two numbers: 57 and 93." visual={eq('57 · 93')} qs={[w('What is their sum?', 150, 140, 36), w('What is their difference?', 36, 46, 150)]} />),
  ]),
  section(C2, 'add', 'Add in columns up to 10 000: ones, tens, hundreds, thousands. Rename when a place makes 10.', { scene: 'paper', sprites: ['pencil', 'pencil'] }, [
    s('8234', 'Without renaming', 'TB 3A p. 29', () => <ColumnN a={8234} b={502} story={<>A toy shop had 8234 yo-yos. It bought another 502. <b>How many yo-yos does it have now?</b></>} />),
    s('2487', 'Rename the ones and tens', 'TB 3A pp. 30–31', () => <ColumnN a={2487} b={328} />, ['15 ones = 1 ten 5 ones. 11 tens = 1 hundred 1 ten.']),
    s('1875', 'Rename three times', 'TB 3A pp. 32–33', () => <ColumnN a={1875} b={4349} />, ['Rename in the ones, tens and hundreds.']),
    s('estimate', 'Is the answer reasonable?', 'TB 3A p. 33', () => <AskAbout tag="check" scene="paper" visual={eq('1875 + 4349 = 6224')} qs={[w('1875 is about 2000 and 4349 is about 4000. The sum is about …', 6000, 5000, 7000), w('Is 6224 reasonable?', 'yes, it is close to 6000', 'no, it should be about 600')]} />),
    s('more', 'More: column addition', 'TB 3A pp. 29–34 · more', () => <ColumnN renaming="yes" />),
  ]),
  section(C2, 'sub', 'Subtract in columns up to 10 000. Rename when there is not enough, even across zeros.', { scene: 'paper', sprites: ['stamp', 'stamp'] }, [
    s('2514', 'Rename a hundred', 'TB 3A p. 35', () => <ColumnN a={2514} b={392} op="-" story={<>A sticker club had 2514 stickers. It gave away 392. <b>How many stickers are left?</b></>} />),
    s('5723', 'Rename twice', 'TB 3A pp. 36–37', () => <ColumnN a={5723} b={4385} op="-" />, ['Rename a ten, then a hundred, then a thousand.']),
    s('4813', 'Rename three times', 'TB 3A pp. 38–39', () => <ColumnN a={4813} b={1629} op="-" />),
    s('check', 'Check with addition', 'TB 3A p. 39', () => <AskAbout tag="check" scene="paper" visual={eq('4813 − 1629 = 3184')} qs={[w('How can we check 4813 − 1629 = 3184?', '3184 + 1629 = 4813', '3184 − 1629', '4813 + 1629'), w('3184 + 1629 = ?', 4813, 4803, 4713)]} />, ['Subtraction undoes addition.']),
    s('5006', 'Across zeros', 'TB 3A pp. 40–42', () => <ColumnN a={5006} b={4198} op="-" />, ['No hundreds and no tens: rename 1 thousand as 10 hundreds, 1 hundred as 10 tens, 1 ten as 10 ones.']),
    s('7401', 'Across a zero', 'TB 3A p. 43', () => <ColumnN a={7401} b={134} op="-" />),
    s('more', 'More: column subtraction', 'TB 3A pp. 35–44 · more', () => <ColumnN op="-" renaming="yes" />),
  ]),
  section(C2, 'mental', 'Add and subtract 2-digit numbers in your head: tens then ones, or make 100.', { scene: 'class', sprites: ['star', 'star'] }, [
    s('ways', 'Ways to add in your head', 'TB 3A pp. 45–46', () => (
      <Teach
        title="Mental addition"
        scene="sky"
        guide={{ who: 'bolt', text: 'Pick the way that makes it easy.' }}
        cards={[
          { head: 'tens, then ones', body: '58 + 56: 58 + 50 = 108, 108 + 6 = 114', visual: eq('58 + 56 = 114') },
          { head: 'make 100', body: '97 + 47: 97 + 3 = 100, 100 + 44 = 144', visual: eq('97 + 47 = 144') },
          { head: 'add more, take the extra', body: '98 + 96: 98 + 100 = 198, 198 − 4 = 194', visual: eq('98 + 96 = 194') },
        ]}
      />
    )),
    s('add', 'Add in your head', 'TB 3A p. 46', () => <Mental items={[{ a: 86, b: 25, op: '+', how: '86 + 20 = 106, then 106 + 5' }, { a: 48, b: 65, op: '+', how: '48 + 60 = 108, then 108 + 5' }, { a: 94, b: 38, op: '+', how: 'make 100: 94 + 6 = 100, then 100 + 32' }, { a: 92, b: 59, op: '+', how: '92 + 60 = 152, then take away 1' }, { a: 93, b: 99, op: '+', how: '93 + 100 = 193, then take away 1' }, { a: 95, b: 96, op: '+', how: 'make 100: 95 + 5 = 100, then 100 + 91' }]} />),
    s('subways', 'Ways to subtract in your head', 'TB 3A p. 47', () => (
      <Teach
        title="Mental subtraction"
        scene="sky"
        guide={{ who: 'jessie', text: 'Subtract a round number, then fix it.' }}
        cards={[
          { head: 'tens, then ones', body: '56 − 44: 56 − 40 = 16, 16 − 4 = 12', visual: eq('56 − 44 = 12') },
          { head: 'take more, add back', body: '30 − 9: 30 − 10 = 20, 20 + 1 = 21', visual: eq('30 − 9 = 21') },
          { head: 'both together', body: '84 − 29: 84 − 30 = 54, 54 + 1 = 55', visual: eq('84 − 29 = 55') },
        ]}
      />
    )),
    s('sub', 'Subtract in your head', 'TB 3A p. 47', () => <Mental items={[{ a: 71, b: 23, op: '-', how: '71 − 20 = 51, then 51 − 3' }, { a: 67, b: 38, op: '-', how: '67 − 40 = 27, then add back 2' }, { a: 91, b: 66, op: '-', how: '91 − 70 = 21, then add back 4' }]} />),
  ]),
  section(C2, 'around', 'Adding and subtracting big numbers: gate counts, car parks and a school collection.', { scene: 'park', sprites: ['parrot', 'parrot'] }, [
    s('visitors', 'Visitors to the bird show', 'TB 3A p. 48', () => (
      <AskAbout
        tag="mathematics around us"
        scene="park"
        intro="The bird park prints its gate count every month."
        visual={(qi, done) => (
          <div style={{ display: 'grid', gap: '0.7em', justifyItems: 'center' }}>
            <DataBoard
              title="Bird show · visitors"
              sub="counted at the turnstile"
              head={['month', 'visitors']}
              rows={[['May', '880'], ['June', '2171'], ['July', '6843']]}
              hiRow={done ? undefined : Math.min(qi, 2)}
              foot="July is the school holidays"
            />
            <BarModel rows={[{ parts: [{ v: 880, label: 'May' }, { v: 2171, label: 'June', tone: 1 }, { v: 6843, label: 'July', tone: 2 }] }]} total={{ v: '?' }} />
          </div>
        )}
        qs={[
          w('How many visitors came in the three months?', 9894, 9784, 8894),
          w('How many more came in July than in June?', 4672, 4772, 9014),
          w('In which month did the fewest come?', 'May', 'June', 'July'),
          w('May and June together came to …', 3051, 2951, 3151),
          w('The park hoped for 10 000 in the three months. How many short was it?', 106, 206, 116),
        ]}
      />
    ), ['Why might July be busiest? The school holidays!']),
    s('carpark', 'The car park sign', 'TB 3A p. 48', () => (
      <AskAbout
        tag="mathematics around us"
        scene="rail"
        intro="The sign at the entrance counts the empty lots as cars come and go."
        visual={
          <InfoSign
            title="Riverside Car Park"
            sub="lots free right now"
            tone="blue"
            rows={[
              { label: 'Level 1', value: '245' },
              { label: 'Level 2', value: '1380' },
              { label: 'Level 3', value: '906' },
              { label: 'lots in the whole car park', value: '4000' },
            ]}
            note="Free for the first 30 minutes"
          />
        }
        qs={[
          w('How many lots are free on Levels 1 and 2 together?', 1625, 1525, 1635),
          w('How many lots are free altogether?', 2531, 2431, 2631),
          w('How many lots are taken?', 1469, 1569, 1369),
          w('How many more lots are free on Level 2 than on Level 3?', 474, 484, 574),
        ]}
      />
    )),
    s('collection', 'The school collection', 'TB 3A p. 48', () => (
      <AskAbout
        tag="mathematics around us"
        scene="class"
        intro="Three levels collected drink cans for recycling."
        visual={
          <DataBoard
            title="Can collection · term 3"
            sub="cans brought in, counted on Friday"
            head={['level', 'cans', 'running total']}
            rows={[
              ['Primary 3', '1245', '1245'],
              ['Primary 4', '2078', '3323'],
              ['Primary 5', '1650', '4973'],
            ]}
            foot="target for the school: 5000 cans"
          />
        }
        qs={[
          w('How many cans did Primary 3 and Primary 4 bring?', 3323, 3223, 3423),
          w('How many cans altogether?', 4973, 4873, 5073),
          w('How many more cans are needed to reach 5000?', 27, 37, 127),
          w('How many more did Primary 4 bring than Primary 5?', 428, 328, 438),
        ]}
      />
    ), ['The “running total” column is exactly what adding in a column does, one row at a time.']),
  ]),
  section(C2, 'think', 'Two ways to work out 91 − 69 in your head. Which do you like?', { scene: 'class', sprites: ['star'] }, [
    s('91-69', 'Thinking aloud', 'TB 3A p. 48', () => <ClaimVote prompt={<>Work out <b>91 − 69</b> in your head.</>} visual={eq('91 − 69')} claims={[{ who: 'ravi', text: '91 − 70 = 21, then add back 1: 22.', right: true }, { who: 'pip', text: '91 − 60 = 31, then 31 − 9 = 22.', right: true }, { who: 'bolt', text: '91 − 69 = 38, because 9 − 1 = 8 and 9 − 6 = 3.', right: false }]} why="Both ways give 22. Subtracting each digit the wrong way round does not work." />),
  ]),
  section(C2, 'learnt', 'Sum, difference, column addition and subtraction, mental methods: a summary and a review.', { scene: 'space', sprites: ['trophy'] }, [
    s('learnt', 'What Have I Learnt?', 'TB 3A p. 49', () => (
      <Teach
        title="What have I learnt?"
        scene="sky"
        guide={{ who: 'ravi', text: 'Line up the ones, then rename when you need to.' }}
        cards={[
          { head: 'sum and difference', body: 'The sum of 57 and 93 is 150. Their difference is 36.', visual: eq('57 + 93 = 150') },
          { head: 'add in columns', body: '2807 + 3439 = 6246', visual: eq('2807 + 3439') },
          { head: 'subtract in columns', body: '6212 − 3763 = 2449', visual: eq('6212 − 3763') },
          { head: 'in your head', body: '98 + 96 = 198 − 4 = 194', visual: eq('194') },
        ]}
      />
    )),
    s('review', 'Review', 'TB 3A p. 49 · review', () => <Quiz title="review" qs={[{ prompt: '4056 + 3984 = ?', visual: eq('4056 + 3984'), options: [8040, 7940, 8030], answer: 8040 }, { prompt: '7464 − 3587 = ?', visual: eq('7464 − 3587'), options: [3877, 3977, 4123], answer: 3877 }, { prompt: '99 + 45 = ?', visual: eq('100 + 45 − 1'), options: [144, 145, 154], answer: 144 }, { prompt: 'The sum of two numbers is 300. One is 175. The other is …', visual: eq('300 − 175'), options: [125, 135, 475], answer: 125 }]} />),
  ]),
]

const c2Tries: Deck[] = [
  letsTry(C2, 1, 'sumdiff', '25', 'Sum and difference', { scene: 'paper', sprites: ['cupcake'] },
    [s('a', 'Let’s Try 1', 'TB 3A p. 25', () => <AskAbout tag="sum and difference" scene="paper" visual={eq('218 · 654')} qs={[w('The sum of 218 and 654 is …', 872, 862, 436), w('The difference between 218 and 654 is …', 436, 446, 872)]} />)],
    [s('m1', 'kites', 'more', () => <AskAbout tag="sum and difference" scene="paper" visual={eq('365 · 129')} qs={[w('The sum of 365 and 129 is …', 494, 484, 236), w('The difference between 365 and 129 is …', 236, 246, 494)]} />)]),
  letsTry(C2, 2, 'sumdiff', '28', 'Find the missing number', { scene: 'paper', sprites: ['cupcake'] },
    [s('a', 'Let’s Try 2(a)', 'TB 3A p. 28', () => <AskAbout tag="sum and difference" scene="paper" visual={<BarModel rows={[{ parts: [{ v: 45 }, { v: '?', w: 225, tone: 1 }] }]} total={{ v: 270 }} />} qs={[w('The sum of two numbers is 270. One number is 45. What is the other?', 225, 315, 235)]} />), s('b', 'Let’s Try 2(b)', 'TB 3A p. 28', () => <AskAbout tag="sum and difference" scene="paper" visual={<BarModel rows={[{ name: 'smaller number', parts: [{ v: 189 }] }, { name: 'greater number', parts: [{ v: 189, tone: 1 }, { v: '?', w: 232, tone: 3 }] }]} />} qs={[w('The numbers are 189 and 421. What is their difference?', 232, 242, 610)]} />)],
    [s('m1', 'sum of 500', 'more', () => <AskAbout tag="sum and difference" scene="paper" visual={eq('? + 268 = 500')} qs={[w('The sum of two numbers is 500. One is 268. What is the other?', 232, 242, 768)]} />)]),
  letsTry(C2, 3, 'add', '34', 'Add in columns', { scene: 'paper', sprites: ['pencil'] },
    [
      s('a', 'Let’s Try 3(a)', 'TB 3A p. 34', () => <ColumnN a={5041} b={28} story={<>Zara has 5041 beads. Dev has 28 more beads than Zara. <b>How many beads does Dev have?</b></>} />),
      s('b', 'Let’s Try 3(b)', 'TB 3A p. 34', () => <ColumnN a={85} b={7063} story={<>A shop has 85 umbrellas. 7063 umbrellas are delivered. <b>How many umbrellas are there now?</b></>} />),
      s('c', 'Let’s Try 3(c)', 'TB 3A p. 34', () => <ColumnN a={3608} b={153} />),
      s('d', 'Let’s Try 3(d)', 'TB 3A p. 34', () => <ColumnN a={241} b={4289} />),
      s('e', 'Let’s Try 3(e)', 'TB 3A p. 34', () => <ColumnN a={2807} b={3439} />),
      s('f', 'Let’s Try 3(f)', 'TB 3A p. 34', () => <ColumnN a={4056} b={3984} />),
    ],
    [s('m1', 'any sum', 'more', () => <ColumnN renaming="yes" />), s('m2', 'any sum', 'more', () => <ColumnN renaming="yes" />)]),
  letsTry(C2, 4, 'sub', '44', 'Subtract in columns', { scene: 'paper', sprites: ['stamp'] },
    [
      s('a', 'Let’s Try 4(a)', 'TB 3A p. 44', () => <ColumnN a={6937} b={105} op="-" />),
      s('b', 'Let’s Try 4(b)', 'TB 3A p. 44', () => <ColumnN a={1349} b={62} op="-" />),
      s('c', 'Let’s Try 4(c)', 'TB 3A p. 44', () => <ColumnN a={8017} b={9} op="-" />),
      s('d', 'Let’s Try 4(d)', 'TB 3A p. 44', () => <ColumnN a={9236} b={2157} op="-" />),
      s('e', 'Let’s Try 4(e)', 'TB 3A p. 44', () => <ColumnN a={5320} b={2944} op="-" />),
      s('f', 'Let’s Try 4(f)', 'TB 3A p. 44', () => <ColumnN a={6212} b={3763} op="-" />),
    ],
    [s('m1', 'across zeros', 'more', () => <ColumnN a={8000} b={2746} op="-" />), s('m2', 'any difference', 'more', () => <ColumnN op="-" renaming="yes" />)]),
]

const c2Tools: Deck[] = [
  tool(C2, 'p3-coladd', 'Column addition to 10 000', 'New sums, step by step.', 'add', 'paper', ['pencil'], () => <ColumnN renaming="any" />),
  tool(C2, 'p3-colsub', 'Column subtraction to 10 000', 'New differences, step by step.', 'sub', 'paper', ['stamp'], () => <ColumnN op="-" renaming="any" />),
  tool(C2, 'p3-mental', 'Mental sums', 'Make 100, then fix it.', 'mental', 'class', ['star'], () => <Mental items={[{ a: 99, b: 67, op: '+', how: '100 + 67, then take away 1' }, { a: 75, b: 48, op: '+', how: '75 + 50, then take away 2' }, { a: 82, b: 19, op: '-', how: '82 − 20, then add back 1' }, { a: 63, b: 35, op: '-', how: '63 − 30, then 33 − 5' }]} />),
]

// ===========================================================================
// Chapter 3: Money
// ===========================================================================

const c3: Deck[] = [
  section(C3, 'opener', 'At the hawker centre: what can we buy, and how much change?', { scene: 'market', sprites: ['coin', 'juice', 'dumpling'] }, [
    s('hawker', 'At the hawker centre', 'TB 3A pp. 50–51', () => (
      <Story
        scene="market"
        cast={[{ who: 'jessie', x: 16 }, { who: 'bolt', x: 78, flip: true }]}
        lines={[
          { who: 'jessie', text: 'Chicken rice is *$4.50* and a lime juice is *$1.80*. How much is that altogether?', show: row(<><Sprite name="dumpling" size={3.4} /><Sprite name="juice" size={3.4} /></>) },
          { who: 'bolt', text: 'If you pay with a *$10* note, how much change will you get?', show: <CashRow cs={[1000]} /> },
          { who: 'jessie', text: 'We will add and subtract *dollars and cents*.', show: eq('$4.50 + $1.80') },
        ]}
      />
    )),
  ], 10),
  section(C3, 'makeup', 'How much more to make $1, $10 or $100? Count on.', { scene: 'market', sprites: ['coin', 'coin'] }, [
    s('cents', 'Dollars and cents', 'TB 3A p. 52', () => <AskAbout tag="money" scene="market" visual={<CashRow cs={[500, 200, 50, 20, 20, 10, 5]} />} qs={[w('How much money is there?', '$8.05', '$8.50', '$805'), w('805¢ = ?', '$8.05', '$80.5', '$0.85'), w('$9.70 = ?', '970¢', '97¢', '9070¢')]} />, ['100¢ = $1. Write cents with two digits after the dot.']),
    s('to1', 'Make $1', 'TB 3A p. 53', () => <MakeUp items={[{ have: 40, to: 100 }, { have: 75, to: 100 }, { have: 15, to: 100 }]} />, ['40¢ + 60¢ = $1. 75¢ + 25¢ = $1.']),
    s('to10', 'Make $10', 'TB 3A p. 54', () => <MakeUp items={[{ have: 550, to: 1000, what: 'Farah' }, { have: 820, to: 1000 }, { have: 365, to: 1000 }]} />, ['$5.50 → $6 → $10: 50¢ + $4 = $4.50.']),
    s('to100', 'Make $100', 'TB 3A p. 55', () => <MakeUp items={[{ have: 5230, to: 10000, what: 'Mr Pereira' }, { have: 7850, to: 10000 }]} />, ['$52.30 → $52.40 → $53 → $60 → $100.']),
  ]),
  section(C3, 'add', 'Add dollars, then cents; or line up the dots and add in columns.', { scene: 'market', sprites: ['shirt', 'hat'] }, [
    s('ways', 'Two ways to add money', 'TB 3A pp. 56–57', () => (
      <Teach
        title="$7.50 + $2.35"
        scene="sky"
        guide={{ who: 'pip', text: 'Line up the dots!' }}
        cards={[
          { head: 'dollars first', body: '$7 + $2 = $9, 50¢ + 35¢ = 85¢: $9.85', visual: row(<><CashRow cs={[500, 200, 50]} size={0.7} /><CashRow cs={[200, 20, 10, 5]} size={0.7} /></>) },
          { head: 'in columns', body: 'Line up the dollars and cents, then add as whole numbers.', visual: eq('$7.50 + $2.35 = $9.85') },
        ]}
      />
    )),
    s('4130', 'In columns', 'TB 3A p. 57', () => <ColumnN money a={4130} b={2640} story={<>A kettle costs $41.30 and a backpack costs $26.40. <b>How much do they cost altogether?</b></>} />),
    s('3590', 'Rename cents', 'TB 3A p. 58', () => <ColumnN money a={3590} b={190} />, ['90¢ + 90¢ = 180¢ = $1.80: carry $1.']),
    s('more', 'More: add money', 'TB 3A pp. 56–59 · more', () => <ColumnN money renaming="yes" />),
  ]),
  section(C3, 'sub', 'Subtract money in columns, renaming dollars as 100 cents when needed.', { scene: 'market', sprites: ['bag', 'sock'] }, [
    s('7655', 'Without renaming', 'TB 3A p. 60', () => <ColumnN money op="-" a={7655} b={4535} story={<>Hui Min had $76.55. She spent $45.35. <b>How much does she have left?</b></>} />),
    s('7490', 'Rename a dollar', 'TB 3A p. 61', () => <ColumnN money op="-" a={7490} b={2360} />),
    s('3160', 'Rename to subtract cents', 'TB 3A pp. 62–63', () => <ColumnN money op="-" a={3160} b={2090} />, ['Not enough tens of cents: $1 = 10 ten-cents.']),
    s('9020', 'Rename twice', 'TB 3A p. 63', () => <ColumnN money op="-" a={9020} b={945} />),
    s('more', 'More: subtract money', 'TB 3A pp. 60–64 · more', () => <ColumnN money op="-" renaming="yes" />),
  ]),
  section(C3, 'word', 'Word problems with money: total cost, change, and how much more.', { scene: 'market', sprites: ['coin', 'teddy'] }, [
    s('total', 'Total cost', 'TB 3A p. 65', () => <BarProblem text="Rui En bought a school bag for $29.90 and a lunchbox for $16.20. How much did she spend?" model={<BarModel unit="$" rows={[{ parts: [{ v: '$29.90', w: 30, label: 'school bag' }, { v: '$16.20', w: 16, tone: 1, label: 'lunchbox' }] }]} total={{ v: '?' }} />} qs={[w('Which working is correct?', '$29.90 + $16.20', '$29.90 − $16.20'), w('How much did she spend?', '$46.10', '$45.10', '$13.70')]} />),
    s('change', 'Change', 'TB 3A p. 66', () => <BarProblem text="Mr Rahman paid for a kettle costing $62.90 with a $100 note. How much change did he get?" model={<BarModel rows={[{ parts: [{ v: '$62.90', w: 63, label: 'kettle' }, { v: '?', w: 37, tone: 1, label: 'change' }] }]} total={{ v: '$100' }} />} qs={[w('Which working is correct?', '$100 − $62.90', '$100 + $62.90'), w('How much change?', '$37.10', '$38.10', '$47.10')]} />, ['Count on: $62.90 → $63 → $100.']),
    s('saved', 'How much more?', 'TB 3A p. 67', () => <BarProblem text="Nadia saved $37.40. Wei Jie saved $28.50. How much more did Nadia save?" model={<BarModel rows={[{ name: 'Nadia', parts: [{ v: '$37.40', w: 37 }] }, { name: 'Wei Jie', parts: [{ v: '$28.50', w: 28, tone: 1 }, { v: '?', w: 9, tone: 3 }] }]} />} qs={[w('How much more did Nadia save?', '$8.90', '$9.90', '$65.90')]} />),
    s('more', 'How much did it cost?', 'TB 3A p. 68', () => <BarProblem text="A storybook costs $12.65. A puzzle costs $5.60 more than the storybook. How much does the puzzle cost?" model={<BarModel rows={[{ name: 'storybook', parts: [{ v: '$12.65', w: 13 }] }, { name: 'puzzle', parts: [{ v: '$12.65', w: 13, tone: 1 }, { v: '$5.60', w: 6, tone: 3 }] }]} />} qs={[w('How much does the puzzle cost?', '$18.25', '$7.05', '$17.25')]} />),
  ]),
  section(C3, 'around', 'Money leaves a paper trail: shelf labels, a till receipt, a price list and a canteen board.', { scene: 'market', sprites: ['bread', 'egg', 'juice'] }, [
    s('labels', 'Reading the shelf labels', 'TB 3A p. 69', () => (
      <AskAbout
        tag="mathematics around us"
        scene="market"
        intro="Three labels on the shelf edge at the mini-mart."
        visual={
          <Snap title="Nutmeg Mini-Mart" kicker="shelf labels" caption="The big price is what you pay. The small line tells you the price per unit." width={26}>
            <div style={{ padding: '0.7em', background: '#fff' }}>
              <ShelfRow>
                <ShelfLabel item="Wholemeal bread" size="400 g loaf" price="$2.70" unit="$0.68 per 100 g" />
                <ShelfLabel item="Eggs" size="tray of 10" price="$3.45" unit="about $0.35 each" />
                <ShelfLabel item="Orange juice" size="1 litre" price="$4.20" unit="$0.42 per 100 ml" />
              </ShelfRow>
            </div>
          </Snap>
        }
        qs={[
          w('How much are the bread and the eggs?', '$6.15', '$5.15', '$6.05'),
          w('How much more is the juice than the bread?', '$1.50', '$1.70', '$6.90'),
          w('Which costs the most?', 'orange juice', 'eggs', 'bread'),
          w('Two loaves of bread cost …', '$5.40', '$4.40', '$5.20'),
          w('Mrs Chandran buys all three with a $20 note. What is her change?', '$9.65', '$10.35', '$10.65'),
        ]}
      />
    ), ['Estimate first: $3 + $3 + $4 is about $10, so the change is about $10.']),
    s('receipt', 'Check the receipt', 'TB 3A p. 69', () => (
      <AskAbout
        tag="mathematics around us"
        scene="market"
        intro="This is the receipt she was handed. Check it line by line."
        visual={
          <Receipt
            shop="NUTMEG MINI-MART"
            addr="12 Mango Road · Tue 6 Dec"
            lines={[
              { qty: 1, item: 'Wholemeal bread', amount: '$2.70' },
              { qty: 1, item: 'Eggs, tray of 10', amount: '$3.45' },
              { qty: 1, item: 'Orange juice 1 l', amount: '$4.20' },
              { qty: 2, item: 'Kaya bun', each: '$0.90', amount: '$1.80' },
            ]}
            total="$12.15"
            paid="$20.00"
            change="$7.85"
            note="thank you · do come again"
          />
        }
        qs={[
          w('How much did the two kaya buns cost?', '$1.80', '$0.90', '$1.60'),
          w('Add the four lines. Is the total right?', 'yes, $12.15', 'no, it is $12.50', 'no, it is $11.15'),
          w('She paid with a $20 note. Is the change right?', 'yes, $7.85', 'no, it is $8.85', 'no, it is $7.75'),
          w('Without the juice, what would the total have been?', '$7.95', '$8.95', '$7.85'),
          w('What is the most expensive single item?', 'orange juice', 'eggs', 'bread'),
        ]}
      />
    ), ['Adding a column of money is exactly column addition with a dot in it. Line the dots up.']),
    s('canteen', 'The canteen price board', 'TB 3A p. 69', () => (
      <AskAbout
        tag="mathematics around us"
        scene="class"
        intro="The board above the drinks stall in the school canteen."
        visual={
          <DataBoard
            title="Drinks stall"
            sub="prices from January"
            head={['drink', 'small', 'large']}
            rows={[
              ['Barley water', '$0.60', '$0.90'],
              ['Soya milk', '$0.80', '$1.20'],
              ['Iced lemon tea', '$0.90', '$1.40'],
              ['Bandung', '$1.00', '$1.50'],
            ]}
            foot="exact coins please"
          />
        }
        qs={[
          w('A small barley water and a large soya milk cost …', '$1.80', '$1.50', '$2.00'),
          w('How much more is a large iced lemon tea than a small one?', '$0.50', '$0.40', '$0.60'),
          w('Siti has $2. She buys a large bandung. What is her change?', '$0.50', '$1.50', '$0.60'),
          w('Three small barley waters cost …', '$1.80', '$1.60', '$2.00'),
          w('With $5, can you buy four large drinks of any kind?', 'no, four large bandung is $6', 'yes, always', 'yes, with $1 left'),
        ]}
      />
    )),
  ]),
  section(C3, 'think', 'Plan a day at the funfair with $25.', { scene: 'park', sprites: ['popcorn', 'balloon', 'shirt'] }, [
    s('fair', 'A day at the funfair', 'TB 3A p. 70', () => <AskAbout tag="thinking aloud" scene="park" intro="Marcus has $25. Ice cream $3.50 · a game $1.20 · a sun hat $9.90." visual={row(<><Sprite name="icecream" size={3.4} /><Sprite name="balloon" size={3.4} /><Sprite name="hat" size={3.4} /></>)} qs={[w('How much do 3 games cost?', '$3.60', '$3.20', '$4.60'), w('He buys an ice cream, 3 games and a sun hat. How much does he spend?', '$17.00', '$16.00', '$15.50'), w('How much does he have left?', '$8.00', '$9.00', '$7.50'), w('Can he also buy a meal for $8.50?', 'no, he is 50¢ short', 'yes, with 50¢ left')]} />, ['There is more than one good plan. Explain yours.']),
  ]),
  section(C3, 'learnt', 'Making up amounts, adding and subtracting money, money stories: a review.', { scene: 'space', sprites: ['coin', 'trophy'] }, [
    s('learnt', 'What Have I Learnt?', 'TB 3A p. 71', () => (
      <Teach
        title="What have I learnt?"
        scene="sky"
        guide={{ who: 'bolt', text: 'Line up the dots, then add or subtract.' }}
        cards={[
          { head: 'make up', body: '$5.50 + $4.50 = $10', visual: eq('$5.50 → $10') },
          { head: 'add', body: '$50.50 + $22.80 = $73.30', visual: eq('$73.30') },
          { head: 'subtract', body: '$90.20 − $9.45 = $80.75', visual: eq('$80.75') },
        ]}
      />
    )),
    s('review', 'Review', 'TB 3A p. 71 · review', () => <Quiz title="review" qs={[{ prompt: 'How much more to make $1?', visual: eq('65¢'), options: ['35¢', '45¢', '25¢'], answer: '35¢' }, { prompt: '$3.30 + $3.60 = ?', visual: eq('$3.30 + $3.60'), options: ['$6.90', '$6.60', '$7.90'], answer: '$6.90' }, { prompt: '$44.50 − $11.20 = ?', visual: eq('$44.50 − $11.20'), options: ['$33.30', '$33.70', '$55.70'], answer: '$33.30' }, { prompt: 'Change from $20 for $13.40?', visual: <CashRow cs={[2000]} size={0.8} />, options: ['$6.60', '$7.60', '$6.40'], answer: '$6.60' }]} />),
  ]),
]

const c3Tries: Deck[] = [
  letsTry(C3, 1, 'makeup', '52', 'Dollars and cents', { scene: 'market', sprites: ['coin'] },
    [s('a', 'Let’s Try 1', 'TB 3A p. 52', () => <AskAbout tag="money" scene="market" visual={<CashRow cs={[500, 100, 100, 100, 50, 20]} />} qs={[w('How much is there?', '$8.70', '$8.07', '$87'), w('$8.70 = ?', '870¢', '87¢', '8070¢')]} />)],
    [s('m1', 'more money', 'more', () => <AskAbout tag="money" scene="market" visual={<CashRow cs={[1000, 200, 50, 5]} />} qs={[w('How much is there?', '$12.55', '$12.05', '$1255')]} />)]),
  letsTry(C3, 2, 'makeup', '55', 'Make up the amount', { scene: 'market', sprites: ['coin'] },
    [s('a', 'Let’s Try 2', 'TB 3A p. 55', () => <MakeUp items={[{ have: 35, to: 100 }, { have: 670, to: 1000 }, { have: 4580, to: 10000 }]} />)],
    [s('m1', 'more', 'more', () => <MakeUp items={[{ have: 5, to: 100 }, { have: 905, to: 1000 }, { have: 1995, to: 10000 }]} />)]),
  letsTry(C3, 3, 'add', '59', 'Add money', { scene: 'market', sprites: ['coin'] },
    [s('a', 'Let’s Try 3(a)', 'TB 3A p. 59', () => <ColumnN money a={330} b={360} />), s('b', 'Let’s Try 3(b)', 'TB 3A p. 59', () => <ColumnN money a={5050} b={2280} />), s('c', 'Let’s Try 3(c)', 'TB 3A p. 59', () => <ColumnN money a={3590} b={190} />)],
    [s('m1', 'any', 'more', () => <ColumnN money renaming="yes" />)]),
  letsTry(C3, 4, 'sub', '64', 'Subtract money', { scene: 'market', sprites: ['coin'] },
    [
      s('a', 'Let’s Try 4(a)', 'TB 3A p. 64', () => <ColumnN money op="-" a={5765} b={3250} />),
      s('b', 'Let’s Try 4(b)', 'TB 3A p. 64', () => <ColumnN money op="-" a={4450} b={1120} />),
      s('c', 'Let’s Try 4(c)', 'TB 3A p. 64', () => <ColumnN money op="-" a={3380} b={1240} />),
      s('d', 'Let’s Try 4(d)', 'TB 3A p. 64', () => <ColumnN money op="-" a={4755} b={2515} />),
      s('e', 'Let’s Try 4(e)', 'TB 3A p. 64', () => <ColumnN money op="-" a={6990} b={4490} />),
      s('f', 'Let’s Try 4(f)', 'TB 3A p. 64', () => <ColumnN money op="-" a={9020} b={945} />),
    ],
    [s('m1', 'any', 'more', () => <ColumnN money op="-" renaming="yes" />)]),
  letsTry(C3, 5, 'word', '68', 'Money word problems', { scene: 'market', sprites: ['teddy'] },
    [
      s('a', 'Let’s Try 5(a)', 'TB 3A p. 68', () => <BarProblem text="A backpack costs $25.70. A torch costs $8.60. How much do they cost altogether?" model={<BarModel rows={[{ parts: [{ v: '$25.70', w: 26, label: 'backpack' }, { v: '$8.60', w: 9, tone: 1, label: 'torch' }] }]} total={{ v: '?' }} />} qs={[w('How much altogether?', '$34.30', '$33.30', '$17.10')]} />),
      s('b', 'Let’s Try 5(b)', 'TB 3A p. 68', () => <BarProblem text="Dev spent $5.10 on stickers and $18.90 on a book. How much did he spend?" model={<BarModel rows={[{ parts: [{ v: '$5.10', w: 5, label: 'stickers' }, { v: '$18.90', w: 19, tone: 1, label: 'book' }] }]} total={{ v: '?' }} />} qs={[w('How much did he spend?', '$24.00', '$23.00', '$13.80')]} />),
      s('c', 'Let’s Try 5(c)', 'TB 3A p. 68', () => <BarProblem text="Zara paid for a $13.40 toy with a $20 note. How much change did she get?" model={<BarModel rows={[{ parts: [{ v: '$13.40', w: 13, label: 'toy' }, { v: '?', w: 7, tone: 1, label: 'change' }] }]} total={{ v: '$20' }} />} qs={[w('How much change?', '$6.60', '$7.60', '$6.40')]} />),
      s('d', 'Let’s Try 5(d)', 'TB 3A p. 68', () => <BarProblem text="A kettle costs $45.20. A teapot costs $9.80 less. How much does the teapot cost?" model={<BarModel rows={[{ name: 'kettle', parts: [{ v: '$45.20', w: 45 }] }, { name: 'teapot', parts: [{ v: '?', w: 35, tone: 1 }, { v: '$9.80', w: 10, gap: true }] }]} />} qs={[w('How much does the teapot cost?', '$35.40', '$55.00', '$36.40')]} />),
    ],
    [s('m1', 'saving up', 'more', () => <BarProblem text="Shu Qi has $14.75. A board game costs $30. How much more does she need?" model={<BarModel rows={[{ parts: [{ v: '$14.75', w: 15, label: 'has' }, { v: '?', w: 15, tone: 1, label: 'needs' }] }]} total={{ v: '$30' }} />} qs={[w('How much more does she need?', '$15.25', '$16.25', '$44.75')]} />)]),
]

const c3Tools: Deck[] = [
  tool(C3, 'p3-moneyadd', 'Add money in columns', 'Line up the dots.', 'add', 'market', ['coin'], () => <ColumnN money renaming="any" />),
  tool(C3, 'p3-moneysub', 'Subtract money in columns', 'Rename dollars as cents.', 'sub', 'market', ['coin'], () => <ColumnN money op="-" renaming="any" />),
  tool(C3, 'p3-makeup', 'Make up $1, $10, $100', 'Count on.', 'makeup', 'market', ['coin'], () => <MakeUp items={[{ have: 45, to: 100 }, { have: 730, to: 1000 }, { have: 6420, to: 10000 }]} />),
]

// ===========================================================================
// Chapter 4: Multiplication Tables of 6, 7, 8 and 9
// ===========================================================================

/** Use a table we know to find a fact we do not. */
const strategy = (title: string, guide: string, cards: { head: string; body: string; visual: string }[]) => () => <Teach title={title} scene="sky" guide={{ who: 'bolt', text: guide }} cards={cards.map((c) => ({ ...c, visual: eq(c.visual) }))} />

const tableFacts = (n: number) => <AskAbout tag={`table of ${n}`} scene="paper" visual={eq(`× ${n}`)} qs={[3, 7, 9, 6, 8].map((k) => w(`${k} × ${n} = ?`, k * n, k * n + n, k * n - n))} />
const divFacts = (n: number) => <AskAbout tag={`divide by ${n}`} scene="paper" visual={eq(`÷ ${n}`)} qs={[4, 8, 6, 9, 7].map((k) => w(`${k * n} ÷ ${n} = ?`, k, k + 1, k - 1))} />

const c4: Deck[] = [
  section(C4, 'opener', 'Muffins come in trays of 6, eggs in cartons of 8. Count them fast with tables.', { scene: 'kitchen', sprites: ['cupcake', 'egg'] }, [
    s('bake', 'Baking day', 'TB 3A pp. 72–73', () => (
      <Story
        scene="kitchen"
        cast={[{ who: 'jessie', x: 16 }, { who: 'pip', x: 78, flip: true }]}
        lines={[
          { who: 'jessie', text: 'Each tray holds *6* cupcakes. There are *4* trays. 6, 12, 18, 24!', show: <TimesFamily groups={4} each={6} sprite="cupcake" things="cupcakes" /> },
          { who: 'pip', text: 'Counting on is slow. If we know our *table of 6*, we just say *4 × 6 = 24*.', show: eq('4 × 6 = 24') },
          { who: 'jessie', text: 'We will learn the tables of *6, 7, 8 and 9*, and use them to solve problems.', show: row(<>{eq('× 6')}{eq('× 7')}{eq('× 8')}{eq('× 9')}</>) },
        ]}
      />
    )),
  ], 10),
  section(C4, 't6', 'Count in sixes. Use the table of 5 to help.', { scene: 'kitchen', sprites: ['cupcake', 'cupcake'] }, [
    s('count', 'Count in sixes', 'TB 3A p. 74', () => <SeqFill seq={[6, 12, 18, 24, 30, 36, 42, 48, 54, 60]} hidden={[2, 5, 8]} />),
    s('table', 'The table of 6', 'TB 3A pp. 74–75', () => <TimesTable n={6} sprite="cupcake" />),
    s('ways', 'Use facts you know', 'TB 3A p. 76', strategy('Find 7 × 6 and 9 × 6', 'Start from 8 × 6 = 48.', [{ head: '7 × 6', body: '7 sixes = 8 sixes − 1 six', visual: '48 − 6 = 42' }, { head: '9 × 6', body: '9 sixes = 8 sixes + 1 six', visual: '48 + 6 = 54' }, { head: '6 × 6', body: '6 sixes = 5 sixes + 1 six', visual: '30 + 6 = 36' }])),
    s('facts', 'Table of 6 facts', 'TB 3A p. 76', () => tableFacts(6)),
  ]),
  section(C4, 'md6', 'Multiply and divide by 6: one picture, four equations.', { scene: 'kitchen', sprites: ['egg'] }, [
    s('family', 'Multiply and divide', 'TB 3A p. 77', () => <TimesFamily groups={5} each={6} sprite="cup" holder="box" things="teacups" />, ['30 teacups in 5 boxes of 6: 5 × 6 = 30, 30 ÷ 6 = 5.']),
    s('tins', '8 tins of 6 kg', 'TB 3A p. 77', () => <BarProblem text="A shop has 8 bags of rice. Each bag is 6 kg. What is the total mass?" model={<BarModel rows={[{ parts: [...Array(8)].map(() => ({ v: '6 kg', w: 6 })) }]} total={{ v: '?' }} />} qs={[w('Which working is correct?', '8 × 6', '8 + 6', '8 ÷ 6'), w('What is the total mass?', '48 kg', '42 kg', '14 kg')]} />),
    s('div', 'Divide by 6', 'TB 3A p. 77', () => divFacts(6)),
  ]),
  section(C4, 't7', 'Count in sevens. A week has 7 days.', { scene: 'class', sprites: ['star', 'star'] }, [
    s('count', 'Count in sevens', 'TB 3A p. 78', () => <SeqFill seq={[7, 14, 21, 28, 35, 42, 49, 56, 63, 70]} hidden={[1, 4, 7]} />),
    s('table', 'The table of 7', 'TB 3A p. 78', () => <TimesTable n={7} sprite="star" />),
    s('ways', 'Use facts you know', 'TB 3A p. 78', strategy('Find 7 × 7', 'Split 7 into 5 and 2.', [{ head: '5 sevens', body: '5 × 7', visual: '35' }, { head: '2 sevens', body: '2 × 7', visual: '14' }, { head: '7 sevens', body: '35 + 14', visual: '7 × 7 = 49' }])),
    s('facts', 'Table of 7 facts', 'TB 3A p. 78', () => tableFacts(7)),
  ]),
  section(C4, 'md7', 'Multiply and divide by 7.', { scene: 'class', sprites: ['star'] }, [
    s('weeks', 'Days in 4 weeks', 'TB 3A p. 79', () => <BarProblem text="There are 7 days in a week. How many days are there in 4 weeks?" model={<BarModel rows={[{ parts: [...Array(4)].map(() => ({ v: '7', w: 7 })) }]} total={{ v: '?' }} />} qs={[w('How many days are in 4 weeks?', 28, 21, 11)]} />),
    s('share', 'Share by 7', 'TB 3A p. 79', () => <TimesFamily groups={3} each={7} sprite="lantern" holder="row" things="lanterns" />, ['21 ÷ 7 = 3.']),
    s('div', 'Divide by 7', 'TB 3A p. 79', () => divFacts(7)),
  ]),
  section(C4, 't8', 'Count in eights. Double the table of 4.', { scene: 'kitchen', sprites: ['egg', 'egg'] }, [
    s('count', 'Count in eights', 'TB 3A p. 80', () => <SeqFill seq={[8, 16, 24, 32, 40, 48, 56, 64, 72, 80]} hidden={[2, 5, 7]} />),
    s('table', 'The table of 8', 'TB 3A p. 80', () => <TimesTable n={8} sprite="egg" />),
    s('ways', 'Use facts you know', 'TB 3A p. 80', strategy('Find 4 × 8', 'Use 6 × 8 = 48.', [{ head: '6 eights', body: '6 × 8', visual: '48' }, { head: '2 eights', body: 'take away 2 × 8', visual: '16' }, { head: '4 eights', body: '48 − 16', visual: '4 × 8 = 32' }, { head: 'or double', body: '4 × 4 = 16, double it', visual: '16 + 16 = 32' }])),
    s('facts', 'Table of 8 facts', 'TB 3A p. 80', () => tableFacts(8)),
  ]),
  section(C4, 'md8', 'Multiply and divide by 8.', { scene: 'kitchen', sprites: ['marble'] }, [
    s('beads', 'Group by 8', 'TB 3A p. 81', () => <TimesFamily groups={4} each={8} sprite="sticker" holder="sheet" things="stickers" />, ['32 stickers on sheets of 8: 32 ÷ 8 = 4.']),
    s('days', 'Paper stars a day', 'TB 3A p. 81', () => <BarProblem text="Kavya folds 8 paper stars a day. How many paper stars does she fold in 3 days?" model={<BarModel rows={[{ parts: [...Array(3)].map(() => ({ v: '8', w: 8 })) }]} total={{ v: '?' }} />} qs={[w('How many paper stars?', 24, 11, 32)]} />),
    s('div', 'Divide by 8', 'TB 3A p. 81', () => divFacts(8)),
  ]),
  section(C4, 't9', 'Count in nines. Use the table of 10 and take one away.', { scene: 'park', sprites: ['balloon', 'balloon'] }, [
    s('count', 'Count in nines', 'TB 3A p. 82', () => <SeqFill seq={[9, 18, 27, 36, 45, 54, 63, 72, 81, 90]} hidden={[2, 5, 8]} />),
    s('table', 'The table of 9', 'TB 3A p. 82', () => <TimesTable n={9} sprite="balloon" />),
    s('ways', 'Use facts you know', 'TB 3A p. 82', strategy('Find 4 × 9', 'Use 5 × 9 = 45.', [{ head: '5 nines', body: '5 × 9', visual: '45' }, { head: '4 nines', body: '45 − 9', visual: '4 × 9 = 36' }, { head: 'tens, less one', body: '4 × 10 = 40, then 40 − 4', visual: '36' }])),
    s('pattern', 'A pattern in the nines', 'TB 3A p. 82', () => <AskAbout tag="table of 9" scene="paper" intro="9, 18, 27, 36, 45, 54, 63, 72, 81, 90" visual={eq('1 + 8 = 9 · 2 + 7 = 9 · 3 + 6 = 9')} qs={[w('What do the two digits of each answer add up to?', 9, 10, 8), w('The tens digit of 7 × 9 is …', 6, 7, 3)]} />, ['The tens digit is one less than the number of nines.']),
    s('facts', 'Table of 9 facts', 'TB 3A p. 82', () => tableFacts(9)),
  ]),
  section(C4, 'md9', 'Multiply and divide by 9.', { scene: 'park', sprites: ['juice'] }, [
    s('bottles', '9 bottles of 2 litres', 'TB 3A p. 83', () => <BarProblem text="There are 9 bottles of water. Each holds 2 litres. How much water is there?" model={<BarModel rows={[{ parts: [...Array(9)].map(() => ({ v: '2 ℓ', w: 2 })) }]} total={{ v: '?' }} />} qs={[w('How much water?', '18 ℓ', '11 ℓ', '27 ℓ')]} />),
    s('share', 'Divide by 9', 'TB 3A p. 83', () => <TimesFamily groups={7} each={9} sprite="sticker" holder="sheet" things="stickers" />, ['63 ÷ 9 = 7.']),
    s('div', 'Divide by 9', 'TB 3A p. 83', () => divFacts(9)),
  ]),
  section(C4, 'word', 'Draw units for multiplication and division, and for “times as many”.', { scene: 'paper', sprites: ['cupcake', 'kite'] }, [
    s('kites', 'Find the total', 'TB 3A p. 84', () => <BarProblem text="6 friends each made 3 paper kites. How many kites did they make?" model={<BarModel rows={[{ parts: [...Array(6)].map(() => ({ v: '3', w: 3 })) }]} total={{ v: '?' }} />} qs={[w('Which working is correct?', '6 × 3', '6 + 3', '6 ÷ 3'), w('How many kites?', 18, 9, 24)]} />, ['1 unit = 3 kites. 6 units = 18 kites.']),
    s('share', 'Find one unit', 'TB 3A p. 85', () => <BarProblem text="Mdm Goh paid $36 for some identical teapots. Each teapot cost $9. How many teapots did she buy?" model={<BarModel rows={[{ parts: [...Array(4)].map(() => ({ v: '$9', w: 9 })) }]} total={{ v: '$36' }} />} qs={[w('Which working is correct?', '$36 ÷ $9', '$36 × $9', '$36 − $9'), w('How many teapots?', 4, 5, 27)]} />),
    s('bundles', 'Bundles of 10', 'TB 3A p. 86', () => <AskAbout tag="word problem" scene="paper" visual={<BarModel rows={[{ parts: [...Array(7)].map(() => ({ v: '10', w: 10 })) }]} total={{ v: '?' }} />} qs={[w('There are 7 bundles of 10 straws. How many straws?', 70, 17, 710), w('54 apples are packed in bags of 6. How many bags?', 9, 8, 48), w('72 cards are shared among 8 children. How many each?', 9, 8, 64)]} />),
    s('twice', 'Times as many', 'TB 3A pp. 87–88', () => (
      <Teach
        title="Times as many"
        scene="sky"
        guide={{ who: 'pip', text: 'Draw one unit for the smaller amount.' }}
        cards={[
          { head: '1 unit', body: 'Farah has 8 stickers.', visual: <BarModel rows={[{ name: 'Farah', parts: [{ v: 8 }] }]} /> },
          { head: '2 units', body: 'Dev has twice as many: 2 × 8 = 16.', visual: <BarModel rows={[{ name: 'Farah', parts: [{ v: 8 }] }, { name: 'Dev', parts: [{ v: 8, tone: 1 }, { v: 8, tone: 1 }] }]} /> },
          { head: '5 units', body: 'Iskandar has 5 times as many as Farah: 5 × 8 = 40.', visual: eq('5 × 8 = 40') },
        ]}
      />
    )),
    s('times', 'How many times?', 'TB 3A pp. 89–90', () => <BarProblem text="A long streamer is 15 m. A short streamer is 3 m. How many times as long as the short streamer is the long one?" model={<BarModel rows={[{ name: 'short streamer', parts: [{ v: '3 m', w: 3 }] }, { name: 'long streamer', parts: [...Array(5)].map(() => ({ v: '3 m', w: 3, tone: 1 as const })) }]} />} qs={[w('Which working is correct?', '15 ÷ 3', '15 × 3', '15 − 3'), w('How many times as long?', 5, 12, 45)]} />),
    s('unit', 'Find one unit', 'TB 3A p. 91', () => <BarProblem text="Hui Min has 21 pens. She has 7 times as many pens as Wei Jie. How many pens does Wei Jie have?" model={<BarModel rows={[{ name: 'Wei Jie', parts: [{ v: '?', w: 3 }] }, { name: 'Hui Min', parts: [...Array(7)].map(() => ({ v: '', w: 3, tone: 1 as const })) }]} total={{ v: 21, of: 21 }} />} qs={[w('7 units = 21. 1 unit = ?', 3, 14, 28)]} />),
  ]),
  section(C4, 'around', 'Things come in packs: rolls for a party, seats on a bus, eggs in a tray, chairs in a hall.', { scene: 'market', sprites: ['bread', 'bread'] }, [
    s('packs', 'Buying packs for the party', 'TB 3A p. 92', () => (
      <AskAbout
        tag="mathematics around us"
        scene="market"
        intro="We need 15 mini rolls for the class party."
        visual={
          <Snap title="Nutmeg Mini-Mart" kicker="bakery shelf" caption="Two pack sizes, two prices. Which should the class buy?" width={22}>
            <div style={{ padding: '0.7em', background: '#fff' }}>
              <ShelfRow>
                <ShelfLabel item="Mini rolls" size="pack of 6" price="$4.00" unit="about $0.67 each" />
                <ShelfLabel item="Mini rolls" size="pack of 8" price="$5.00" unit="$0.63 each" offer="bigger pack" />
              </ShelfRow>
            </div>
          </Snap>
        }
        qs={[
          w('How many rolls are in 2 packs of 8?', 16, 14, 10),
          w('How many rolls in 3 packs of 6?', 18, 9, 12),
          w('1 pack of 8 and 1 pack of 6 make …', 14, 15, 48),
          w('Which is enough for 15 people and costs least?', '2 packs of 8 ($10)', '3 packs of 6 ($12)', '1 of each ($9)'),
          w('How much would 4 packs of 8 cost?', '$20', '$18', '$24'),
        ]}
      />
    ), ['1 of each is $9 but only 14 rolls: one person would miss out!']),
    s('bus', 'Seats on the bus', 'TB 3A p. 92', () => (
      <AskAbout
        tag="mathematics around us"
        scene="rail"
        intro="The notice inside the bus says how the seats are arranged."
        visual={
          <InfoSign
            title="Bus 27"
            sub="seating notice"
            tone="blue"
            rows={[
              { label: 'rows of seats downstairs', value: '9' },
              { label: 'seats in each row', value: '4' },
              { label: 'rows upstairs', value: '7' },
              { label: 'seats in each row upstairs', value: '4' },
            ]}
            note="standing room for 20 · please give up priority seats"
          />
        }
        qs={[
          w('How many seats are there downstairs?', 36, 32, 40),
          w('How many seats are there upstairs?', 28, 24, 32),
          w('How many seats on the whole bus?', 64, 54, 68),
          w('With the standing room, how many people can the bus carry?', 84, 74, 80),
          w('Two buses hold how many seated passengers?', 128, 118, 124),
        ]}
      />
    )),
    s('hall', 'Chairs in the hall', 'TB 3A p. 92', () => (
      <AskAbout
        tag="mathematics around us"
        scene="class"
        intro="The caretaker writes down how the hall is set out for assembly."
        visual={
          <DataBoard
            title="Hall seating plan"
            sub="Friday assembly"
            head={['block', 'rows', 'chairs in a row', 'chairs']}
            rows={[
              ['left', '8', '7', '56'],
              ['middle', '8', '9', '72'],
              ['right', '8', '7', '56'],
            ]}
            foot="teachers sit on 12 extra chairs at the back"
          />
        }
        qs={[
          w('How many chairs are in the middle block?', 72, 64, 81),
          w('How many chairs in the left and right blocks together?', 112, 102, 120),
          w('How many chairs are set out for pupils?', 184, 174, 196),
          w('With the teachers’ chairs, how many altogether?', 196, 186, 184),
          w('If each block had 9 rows instead of 8, the middle block would have …', 81, 72, 90),
        ]}
      />
    ), ['The “chairs” column is the row count times the chairs in a row: the table is a times table in disguise.']),
  ]),
  section(C4, 'think', 'Which strategy would you use for 8 × 7?', { scene: 'class', sprites: ['star'] }, [
    s('8x7', 'Thinking aloud', 'TB 3A p. 93', () => <ClaimVote prompt={<>Find <b>8 × 7</b>.</>} visual={eq('8 × 7')} claims={[{ who: 'jessie', text: '7 × 8 is 8 sevens: 5 sevens + 3 sevens = 35 + 21 = 56.', right: true }, { who: 'ravi', text: '8 × 7 = 8 × 10 − 8 × 3 = 80 − 24 = 56.', right: true }, { who: 'pip', text: '8 × 7 = 87.', right: false }]} why="8 × 7 = 56, worked out from facts we know. Putting the digits side by side does not multiply." />),
  ]),
  section(C4, 'learnt', 'The tables of 6, 7, 8 and 9, and multiplication word problems: a review.', { scene: 'space', sprites: ['trophy'] }, [
    s('learnt', 'What Have I Learnt?', 'TB 3A p. 93', () => (
      <Teach
        title="What have I learnt?"
        scene="sky"
        guide={{ who: 'jessie', text: 'Use a fact you know to find one you don’t.' }}
        cards={[
          { head: 'table of 6', body: '7 × 6 = 48 − 6 = 42', visual: eq('7 × 6 = 42') },
          { head: 'table of 7', body: '7 × 7 = 35 + 14 = 49', visual: eq('7 × 7 = 49') },
          { head: 'table of 8', body: '4 × 8 = 48 − 16 = 32', visual: eq('4 × 8 = 32') },
          { head: 'table of 9', body: '4 × 9 = 45 − 9 = 36', visual: eq('4 × 9 = 36') },
        ]}
      />
    )),
    s('review', 'Review', 'TB 3A p. 93 · review', () => <TableQuiz tables={[6, 7, 8, 9]} count={8} sprite="trophy" />),
  ]),
]

const c4Tries: Deck[] = [
  letsTry(C4, 1, 't6', '74', 'Table of 6', { scene: 'kitchen', sprites: ['cupcake'] }, [s('a', 'Let’s Try 1', 'TB 3A p. 74', () => tableFacts(6))], [s('m1', 'quiz', 'more', () => <TableQuiz tables={[6]} sprite="cupcake" />)]),
  letsTry(C4, 2, 'md6', '77', 'Multiply and divide by 6', { scene: 'kitchen', sprites: ['cup'] },
    [s('a', 'Let’s Try 2(a)', 'TB 3A p. 77', () => <BarProblem text="8 tins of paint have a mass of 6 kg each. What is the total mass?" model={<BarModel rows={[{ parts: [...Array(8)].map(() => ({ v: '6', w: 6 })) }]} total={{ v: '?' }} />} qs={[w('Total mass?', '48 kg', '14 kg', '42 kg')]} />), s('b', 'Let’s Try 2(b)', 'TB 3A p. 77', () => <BarProblem text="30 teacups are packed equally into 6 boxes. How many teacups are in each box?" model={<BarModel rows={[{ parts: [...Array(6)].map(() => ({ v: '?', w: 5 })) }]} total={{ v: 30 }} />} qs={[w('How many in each box?', 5, 6, 24)]} />)],
    [s('m1', 'divide', 'more', () => divFacts(6))]),
  letsTry(C4, 3, 'md7', '79', 'Multiply and divide by 7', { scene: 'class', sprites: ['star'] },
    [s('a', 'Let’s Try 3', 'TB 3A p. 79', () => <AskAbout tag="table of 7" scene="paper" visual={eq('× 7  ÷ 7')} qs={[w('21 ÷ 7 = ?', 3, 4, 14), w('How many days are in 4 weeks?', 28, 11, 21), w('6 × 7 = ?', 42, 36, 49)]} />)],
    [s('m1', 'quiz', 'more', () => <TableQuiz tables={[7]} sprite="star" />)]),
  letsTry(C4, 4, 'md8', '81', 'Multiply and divide by 8', { scene: 'kitchen', sprites: ['marble'] },
    [s('a', 'Let’s Try 4', 'TB 3A p. 81', () => <AskAbout tag="table of 8" scene="paper" visual={eq('× 8  ÷ 8')} qs={[w('32 stickers are put on sheets of 8. How many sheets?', 4, 3, 24), w('8 paper stars a day for 3 days. How many stars?', 24, 11, 32), w('56 ÷ 8 = ?', 7, 6, 8)]} />)],
    [s('m1', 'quiz', 'more', () => <TableQuiz tables={[8]} sprite="egg" />)]),
  letsTry(C4, 5, 'md9', '83', 'Multiply and divide by 9', { scene: 'park', sprites: ['juice'] },
    [s('a', 'Let’s Try 5', 'TB 3A p. 83', () => <AskAbout tag="table of 9" scene="paper" visual={eq('× 9  ÷ 9')} qs={[w('9 bottles of 2 ℓ. How many litres?', 18, 11, 27), w('63 ÷ 9 = ?', 7, 6, 8), w('9 × 8 = ?', 72, 63, 81)]} />)],
    [s('m1', 'quiz', 'more', () => <TableQuiz tables={[9]} sprite="balloon" />)]),
  letsTry(C4, 6, 'word', '88', 'Units and models', { scene: 'paper', sprites: ['cupcake'] },
    [s('a', 'Let’s Try 6(a)', 'TB 3A p. 88', () => <BarProblem text="Coach Rosli bought 7 bundles of 10 cones. How many cones did he buy?" model={<BarModel rows={[{ parts: [...Array(7)].map(() => ({ v: '10', w: 10 })) }]} total={{ v: '?' }} />} qs={[w('How many cones?', 70, 17, 3)]} />), s('b', 'Let’s Try 6(b)', 'TB 3A p. 88', () => <BarProblem text="54 apples are shared equally among 6 baskets. How many apples are in each basket?" model={<BarModel rows={[{ parts: [...Array(6)].map(() => ({ v: '?', w: 9 })) }]} total={{ v: 54 }} />} qs={[w('How many in each basket?', 9, 8, 48)]} />), s('c', 'Let’s Try 6(c)', 'TB 3A p. 88', () => <BarProblem text="72 cards are put into packs of 8. How many packs are there?" model={<BarModel rows={[{ parts: [...Array(9)].map(() => ({ v: '8', w: 8 })) }]} total={{ v: 72 }} />} qs={[w('How many packs?', 9, 8, 64)]} />)],
    [s('m1', 'eggs', 'more', () => <BarProblem text="A tray holds 6 eggs. How many eggs are in 9 trays?" model={<BarModel rows={[{ parts: [...Array(9)].map(() => ({ v: '6', w: 6 })) }]} total={{ v: '?' }} />} qs={[w('How many eggs?', 54, 15, 48)]} />)]),
  letsTry(C4, 7, 'word', '91', 'Times as many', { scene: 'paper', sprites: ['kite'] },
    [
      s('a', 'Let’s Try 7(a)', 'TB 3A p. 91', () => <BarProblem text="Farah has 6 kites. Dev has 5 times as many kites as Farah. How many kites does Dev have?" model={<BarModel rows={[{ name: 'Farah', parts: [{ v: 6 }] }, { name: 'Dev', parts: [...Array(5)].map(() => ({ v: 6, tone: 1 as const, nobrace: true })) }]} total={{ v: '?', row: 1 }} />} qs={[w('How many kites does Dev have?', 30, 11, 36)]} />),
      s('b', 'Let’s Try 7(b)', 'TB 3A p. 91', () => <BarProblem text="Nadia has 12 shells. Zara has 6. How many times as many shells as Zara does Nadia have?" model={<BarModel rows={[{ name: 'Zara', parts: [{ v: 6 }] }, { name: 'Nadia', parts: [{ v: 6, tone: 1 }, { v: 6, tone: 1 }] }]} />} qs={[w('How many times as many?', 2, 6, 72)]} />),
      s('c', 'Let’s Try 7(c)', 'TB 3A p. 91', () => <BarProblem text="A box has 21 yo-yos. That is 7 times as many as a bag. How many yo-yos are in the bag?" model={<BarModel rows={[{ name: 'bag of yo-yos', parts: [{ v: '?', w: 3 }] }, { name: 'box of yo-yos', parts: [...Array(7)].map(() => ({ v: '', w: 3, tone: 1 as const })) }]} total={{ v: 21, of: 21 }} />} qs={[w('How many yo-yos are in the bag?', 3, 14, 28)]} />),
    ],
    [s('m1', 'times as long', 'more', () => <BarProblem text="A green streamer is 4 m long. A blue streamer is 8 times as long. How long is the blue streamer?" model={<BarModel rows={[{ name: 'green streamer', parts: [{ v: '4 m', w: 4 }] }, { name: 'blue streamer', parts: [...Array(8)].map(() => ({ v: '', w: 4, tone: 1 as const })) }]} total={{ v: '?', row: 1 }} />} qs={[w('How long is the blue streamer?', '32 m', '12 m', '36 m')]} />)]),
]

const c4Tools: Deck[] = [
  tool(C4, 'p3-t6', 'Table of 6', 'Count in sixes.', 't6', 'kitchen', ['cupcake'], () => <TimesTable n={6} sprite="cupcake" />),
  tool(C4, 'p3-t7', 'Table of 7', 'Count in sevens.', 't7', 'class', ['star'], () => <TimesTable n={7} sprite="star" />),
  tool(C4, 'p3-t8', 'Table of 8', 'Count in eights.', 't8', 'kitchen', ['egg'], () => <TimesTable n={8} sprite="egg" />),
  tool(C4, 'p3-t9', 'Table of 9', 'Count in nines.', 't9', 'park', ['balloon'], () => <TimesTable n={9} sprite="balloon" />),
  tool(C4, 'p3-q6789', 'Tables quiz: 6, 7, 8, 9', 'Mixed multiplication and division.', 'learnt', 'space', ['trophy'], () => <TableQuiz tables={[6, 7, 8, 9]} count={10} />),
]

export const P3_DECKS_A: Deck[] = [...c1, ...c1Tries, ...c1Tools, ...c2, ...c2Tries, ...c2Tools, ...c3, ...c3Tries, ...c3Tools, ...c4, ...c4Tries, ...c4Tools]
