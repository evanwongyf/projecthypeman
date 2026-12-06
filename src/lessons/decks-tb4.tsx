import type { ReactNode } from 'react'
import type { Chapter, Deck } from './decks'
import { Sprite } from './pixel'
import { BondDiagram, NumCard, SpriteRow } from './kit'
import { Story, Teach } from './scenes'
import { Quiz } from './comparing'
import { chapter, letsTry, s, section, tool } from './decks-tb'
import { ClaimVote } from './shapes'
import { SeqFill } from './hundred'
import { StepCounter } from './methods'
import { AskAbout, Blocks, ColumnCalc, CurveStraight, EqualGroups, GroupBuilder, GroupsView, LengthLine, Routes, RulerRead, SkipCount, SplitCalc, ThreeAdd, WordProblem, type Thing } from './b1b'

/**
 * Primary Mathematics Textbook 1B, chapters 10 to 12: Addition and
 * Subtraction Within 100, Length, and Multiplication. The book's maths and
 * numbers; our own people, things and stories.
 */

const row = (children: ReactNode) => (
  <div
    style={{
      display: 'flex',
      gap: '1em',
      alignItems: 'center',
      flexWrap: 'wrap',
      justifyContent: 'center',
    }}
  >
    {children}
  </div>
)
const eq = (text: string) => <div className="lx-eq">{text}</div>
const BLUE_MARBLE = { B: '#3d7be0', b: '#1f4fa8' }
const GREEN_MARBLE = { B: '#4fc35a', b: '#2e8a3c' }

export const TB_CHAPTERS_4: Chapter[] = [
  chapter(
    10,
    'Addition and Subtraction Within 100',
    'pp. 2–41',
    [
      ['opener', 'Chapter Opener', 'pp. 2–3'],
      ['add', 'Addition Without Renaming', 'pp. 4–12'],
      ['addr', 'Addition With Renaming', 'pp. 13–17'],
      ['three', 'Addition of Three Numbers', 'pp. 18–19'],
      ['sub', 'Subtraction Without Renaming', 'pp. 20–27'],
      ['subr', 'Subtraction With Renaming', 'pp. 28–33'],
      ['word', 'Word Problems', 'pp. 34–37'],
      ['around', 'Mathematics Around Us', 'p. 38'],
      ['think', 'Thinking Aloud', 'p. 39'],
      ['learnt', 'What Have I Learnt?', 'pp. 40–41'],
    ],
    '1B',
  ),
  chapter(
    11,
    'Length',
    'pp. 42–59',
    [
      ['opener', 'Chapter Opener', 'pp. 42–43'],
      ['measure', 'Measuring Length in Centimetres', 'pp. 44–48'],
      ['compare', 'Comparing and Ordering Length', 'pp. 49–52'],
      ['curves', 'Curves and Straight Lines', 'pp. 53–54'],
      ['around', 'Mathematics Around Us', 'p. 55'],
      ['think', 'Thinking Aloud', 'pp. 56–57'],
      ['learnt', 'What Have I Learnt?', 'pp. 58–59'],
    ],
    '1B',
  ),
  chapter(
    12,
    'Multiplication',
    'pp. 60–75',
    [
      ['opener', 'Chapter Opener', 'pp. 60–61'],
      ['ready', 'Getting Ready to Multiply', 'pp. 62–65'],
      ['groups', 'Adding Equal Groups', 'pp. 66–67'],
      ['stories', 'Multiplication Stories', 'pp. 68–70'],
      ['word', 'Solving Multiplication Word Problems', 'pp. 71–72'],
      ['around', 'Mathematics Around Us', 'p. 73'],
      ['think', 'Thinking Aloud', 'p. 74'],
      ['learnt', 'What Have I Learnt?', 'p. 75'],
    ],
    '1B',
  ),
]

const [C10, C11, C12] = TB_CHAPTERS_4

// ===========================================================================
// Chapter 10: Addition and Subtraction Within 100 (TB 1B pp. 2–41)
// ===========================================================================

const c10: Deck[] = [
  section(
    C10,
    'opener',
    'At the art shop: 43 blue marbles and 12 green marbles; 30 paintbrushes and 5 are taken.',
    { scene: 'market', sprites: ['marble', 'paintbrush', 'marble'] },
    [
      s(
        'shop',
        'At the art shop',
        'TB 1B pp. 2–3',
        () => (
          <Story
            scene="market"
            cast={[
              { who: 'jessie', x: 16 },
              { who: 'bolt', x: 78, flip: true },
            ]}
            lines={[
              {
                who: 'jessie',
                text: 'There are *43* blue marbles and *12* green marbles. There are *55* marbles in all.',
                show: row(
                  <>
                    <Blocks n={43} small />
                    <Blocks n={12} colour="#4fc35a" small />
                  </>,
                ),
              },
              {
                who: 'bolt',
                text: 'There are *30* paintbrushes. Nora takes *5*. There are *25* left now.',
                show: row(
                  <>
                    <SpriteRow name="paintbrush" n={5} size={2.4} />
                    <span className="lx-plate-count">30 − 5 = 25</span>
                  </>,
                ),
              },
              {
                who: 'jessie',
                text: 'Can you make other addition and subtraction stories?',
              },
            ]}
          />
        ),
        ['Let pupils make their own addition and subtraction stories about the shop.'],
      ),
    ],
    10,
  ),
  section(C10, 'add', 'Methods of addition, then 23 + 4, 23 + 30 and 23 + 34: ones, tens, and the place-value chart.', { scene: 'paper', sprites: ['stamp', 'stamp', 'stamp'] }, [
    s('methods', 'Methods of addition', 'TB 1B pp. 4–5', () => (
      <Teach
        title="Methods of addition"
        scene="sky"
        guide={{ who: 'bolt', text: 'Which method would you use?' }}
        cards={[
          {
            head: 'count on',
            body: '7 + 2: 7, 8, 9',
            visual: eq('7 + 2 = 9'),
          },
          {
            head: 'add the ones first',
            body: '17 + 2: 7 + 2 = 9, 10 + 9 = 19',
            visual: <BondDiagram a={10} b={7} whole={17} size={0.8} />,
          },
          {
            head: '10 more',
            body: '41, 51, 61, 71: 10 more than 51 is 61',
            visual: eq('51 + 10 = 61'),
          },
          {
            head: 'make 10 first',
            body: '9 + 5: 9 + 1 = 10, 10 + 4 = 14',
            visual: <BondDiagram a={1} b={4} whole={5} size={0.8} />,
          },
        ]}
      />
    )),
    s('pattern', 'Complete the number pattern', 'TB 1B p. 5', () => <SeqFill seq={[41, 51, 61, 71, 81, 91]} hidden={[2]} />),
    s('make10', 'Make 10 first: 9 + 5', 'TB 1B p. 5', () => <SplitCalc a={9} b={5} how="make10" />),
    s(
      'count-on',
      'Count on: 23 + 4',
      'TB 1B p. 6',
      () => (
        <SplitCalc
          a={23}
          b={4}
          how="count"
          story={
            <>
              Owen has 23 stamps. Aisha has 4 stamps. <b>How many stamps do they have altogether?</b>
            </>
          }
        />
      ),
      ['Count on from 23: 24, 25, 26, 27.'],
    ),
    s('ones', 'Add the ones first: 23 + 4', 'TB 1B p. 6', () => <SplitCalc a={23} b={4} how="ones" />, ['3 + 4 = 7, 20 + 7 = 27.']),
    s('col-4', 'In the chart: 23 + 4', 'TB 1B p. 7', () => <ColumnCalc a={23} b={4} />),
    s(
      'tens',
      'Count on in tens: 23 + 30',
      'TB 1B p. 8',
      () => (
        <SplitCalc
          a={23}
          b={30}
          how="count10"
          story={
            <>
              Owen has 23 stamps. Aisha has 30 stamps. <b>How many stamps do they have altogether?</b>
            </>
          }
        />
      ),
      ['23, 33, 43, 53.'],
      ['What is 23 + 40? What is 23 + 50?'],
    ),
    s('tens-first', 'Add the tens first: 23 + 30', 'TB 1B p. 8', () => <SplitCalc a={23} b={30} how="tens" />),
    s(
      'col-34',
      'Ones and tens: 23 + 34',
      'TB 1B pp. 10–11',
      () => (
        <ColumnCalc
          a={23}
          b={34}
          story={
            <>
              Owen has 23 stamps. Aisha has 34 stamps. <b>How many stamps do they have altogether?</b>
            </>
          }
        />
      ),
      ['Add the ones, then the tens.'],
      ['What is the link between 23 + 4, 23 + 30 and 23 + 34?'],
    ),
    s('more', 'More: add without renaming', 'TB 1B pp. 4–12 · more', () => <ColumnCalc renaming="no" />),
  ]),
  section(C10, 'addr', 'When the ones make 10 or more, rename 10 ones as 1 ten: 35 + 8 and 35 + 28.', { scene: 'paper', sprites: ['kite', 'kite', 'kite'] }, [
    s(
      'make10',
      'Make tens first: 35 + 8',
      'TB 1B p. 13',
      () => (
        <SplitCalc
          a={35}
          b={8}
          how="make10"
          story={
            <>
              35 kites are sold in the morning. 8 kites are sold in the afternoon. <b>How many kites are sold in all?</b>
            </>
          }
        />
      ),
      ['35 + 5 = 40, 40 + 3 = 43.'],
    ),
    s('ones', 'Add the ones first: 35 + 8', 'TB 1B p. 13', () => <SplitCalc a={35} b={8} how="ones" />, ['5 + 8 = 13, 30 + 13 = 43.']),
    s('col-8', 'Rename 13 ones: 35 + 8', 'TB 1B p. 14', () => <ColumnCalc a={35} b={8} />, ['13 ones = 1 ten 3 ones.']),
    s('col-28', 'Rename and add: 35 + 28', 'TB 1B p. 15', () => <ColumnCalc a={35} b={28} />, ['3 tens + 2 tens + 1 ten = 6 tens.'], ['What is the link between 35 + 8 and 35 + 28?']),
    s('more', 'More: add with renaming', 'TB 1B pp. 13–17 · more', () => <ColumnCalc renaming="yes" />),
  ]),
  section(C10, 'three', 'Add three numbers: add two first, then the third. Can you make 10 first?', { scene: 'kitchen', sprites: ['lemon', 'plum', 'starfruit'] }, [
    s(
      'fruits',
      'Three crates of fruit',
      'TB 1B p. 18',
      () => (
        <ThreeAdd
          unit="fruits"
          sets={[
            { sprite: 'lemon', n: 3 },
            { sprite: 'plum', n: 3 },
            { sprite: 'starfruit', n: 3 },
          ]}
        />
      ),
      ['3 + 3 = 6, 6 + 3 = 9.'],
    ),
    s(
      'brushes',
      'Make 10 first',
      'TB 1B p. 19',
      () => (
        <ThreeAdd
          unit="paintbrushes"
          sets={[
            { sprite: 'paintbrush', n: 8, name: 'blue' },
            {
              sprite: 'paintbrush',
              n: 3,
              pal: { B: '#ff8fb8' },
              name: 'pink',
            },
            {
              sprite: 'paintbrush',
              n: 9,
              pal: { B: '#ff9a2e' },
              name: 'orange',
            },
          ]}
        />
      ),
      ['8 + 2 = 10, 10 + 1 = 11, 11 + 9 = 20. Are there other ways to add?'],
    ),
  ]),
  section(C10, 'sub', 'Methods of subtraction, then 35 − 3, 35 − 10 and 35 − 13.', { scene: 'paper', sprites: ['feather', 'feather', 'feather'] }, [
    s('methods', 'Methods of subtraction', 'TB 1B pp. 20–21', () => (
      <Teach
        title="Methods of subtraction"
        scene="sky"
        guide={{ who: 'pip', text: 'Which method is quickest?' }}
        cards={[
          {
            head: 'count back',
            body: '9 − 3: 9, 8, 7, 6',
            visual: eq('9 − 3 = 6'),
          },
          {
            head: 'subtract from the ones',
            body: '19 − 3: 9 − 3 = 6, 10 + 6 = 16',
            visual: <BondDiagram a={10} b={9} whole={19} size={0.8} />,
          },
          {
            head: '10 less',
            body: '63, 53, 43, 33: 10 less than 53 is 43',
            visual: eq('53 − 10 = 43'),
          },
          {
            head: 'subtract from 10 first',
            body: '15 − 7: 10 − 7 = 3, 5 + 3 = 8',
            visual: <BondDiagram a={10} b={5} whole={15} size={0.8} />,
          },
        ]}
      />
    )),
    s('pattern', 'Complete the number pattern', 'TB 1B p. 21', () => <SeqFill seq={[13, 23, 33, 43, 53, 63]} hidden={[3]} />),
    s('from10', 'Subtract from 10 first: 15 − 7', 'TB 1B p. 21', () => <SplitCalc a={15} b={7} op="-" how="from10" />),
    s(
      'count-back',
      'Count back: 35 − 3',
      'TB 1B p. 22',
      () => (
        <SplitCalc
          a={35}
          b={3}
          op="-"
          how="count"
          story={
            <>
              Mrs Goh has 35 feathers. She gives 3 feathers to her pupils. <b>How many feathers does she have left?</b>
            </>
          }
        />
      ),
      ['35, 34, 33, 32.'],
    ),
    s('ones', 'Subtract from the ones first: 35 − 3', 'TB 1B p. 22', () => <SplitCalc a={35} b={3} op="-" how="ones" />),
    s(
      'tens',
      'Count back in tens: 35 − 10',
      'TB 1B p. 24',
      () => (
        <SplitCalc
          a={35}
          b={10}
          op="-"
          how="count10"
          story={
            <>
              Mrs Goh has 35 feathers. She gives 10 feathers to her pupils. <b>How many are left?</b>
            </>
          }
        />
      ),
      undefined,
      ['What is 35 − 20? What is 35 − 30?'],
    ),
    s('tens-first', 'Subtract from the tens first: 35 − 10', 'TB 1B p. 24', () => <SplitCalc a={35} b={10} op="-" how="tens" />),
    s('col-13', 'Ones and tens: 35 − 13', 'TB 1B p. 26', () => <ColumnCalc a={35} b={13} op="-" />, undefined, ['What is the link between 35 − 3, 35 − 10 and 35 − 13?']),
    s('more', 'More: subtract without renaming', 'TB 1B pp. 20–27 · more', () => <ColumnCalc op="-" renaming="no" />),
  ]),
  section(C10, 'subr', 'Not enough ones? Rename 1 ten as 10 ones: 53 − 6 and 53 − 16.', { scene: 'paper', sprites: ['marble', 'marble', 'marble'] }, [
    s(
      'col-6',
      'Rename, then subtract: 53 − 6',
      'TB 1B pp. 28–29',
      () => (
        <ColumnCalc
          a={53}
          b={6}
          op="-"
          story={
            <>
              Mr Rahman has 53 marbles. He uses 6 marbles in a game. <b>How many marbles does he have left?</b>
            </>
          }
        />
      ),
      ['5 tens 3 ones = 4 tens 13 ones. 13 − 6 = 7.'],
    ),
    s('col-16', 'Rename, then subtract: 53 − 16', 'TB 1B p. 30', () => <ColumnCalc a={53} b={16} op="-" />, undefined, ['What is the link between 53 − 6 and 53 − 16?']),
    s('more', 'More: subtract with renaming', 'TB 1B pp. 28–33 · more', () => <ColumnCalc op="-" renaming="yes" />),
  ]),
  section(C10, 'word', 'Read the story, draw a model, then add or subtract.', { scene: 'paper', sprites: ['tulip', 'stamp', 'kite'] }, [
    s('tulips', 'Putting together', 'TB 1B p. 34', () => (
      <WordProblem
        text={
          <>
            There are 6 red tulips and 3 yellow tulips. <b>How many tulips are there altogether?</b>
          </>
        }
        bar={{ kind: 'whole', parts: [6, 3], total: '?' }}
        labels={['red tulips', 'yellow tulips']}
        op="+"
        answer={9}
        unit="tulips"
        sentence={(n) => `There are ${n} tulips altogether.`}
      />
    )),
    s('stamps', 'Adding', 'TB 1B p. 34', () => (
      <WordProblem
        text={
          <>
            Clara has 14 stamps. Ivy has 4 stamps. <b>How many stamps do they have altogether?</b>
          </>
        }
        bar={{ kind: 'whole', parts: [14, 4], total: '?' }}
        labels={['Clara', 'Ivy']}
        op="+"
        answer={18}
        unit="stamps"
        sentence={(n) => `They have ${n} stamps altogether.`}
      />
    )),
    s('kites', 'How many fewer?', 'TB 1B p. 36', () => (
      <WordProblem
        text={
          <>
            Dina has 5 kites. Nurul has 9 kites. <b>How many fewer kites has Dina than Nurul?</b>
          </>
        }
        bar={{
          kind: 'compare',
          big: 9,
          small: 5,
          diff: '?',
          names: ['Nurul', 'Dina'],
        }}
        op="-"
        answer={4}
        unit="kites"
        sentence={(n) => `Dina has ${n} fewer kites than Nurul.`}
      />
    )),
    s('marbles', 'Taking away', 'TB 1B p. 36', () => (
      <WordProblem
        text={
          <>
            Grace has 15 marbles. She gives 4 marbles to her brother. <b>How many marbles does she have left?</b>
          </>
        }
        bar={{ kind: 'whole', parts: [4, '?'], total: 15 }}
        labels={['marbles given', 'marbles left']}
        op="-"
        answer={11}
        unit="marbles"
        sentence={(n) => `Grace has ${n} marbles left.`}
      />
    )),
  ]),
  section(C10, 'around', 'At the tram stop: people get on and off. Write a story.', { scene: 'park', sprites: ['tram', 'ravi'] }, [
    s('tram', 'At the tram stop', 'TB 1B p. 38', () => (
      <Story
        scene="park"
        cast={[
          { who: 'ravi', x: 16 },
          { who: 'jessie', x: 78, flip: true },
        ]}
        props={[{ sprite: 'tram', x: 44, y: 54, size: 5 }]}
        lines={[
          {
            who: 'ravi',
            text: 'Look at what happens at the tram stop. Can you see addition and subtraction?',
          },
          {
            who: 'jessie',
            text: 'There are *50* passengers on the tram just before it reaches the stop. Write an addition or subtraction story!',
          },
        ]}
      />
    )),
    s(
      'stop',
      'Get on, get off',
      'TB 1B p. 38 · more',
      () => (
        <StepCounter
          start={50}
          sprite="ravi"
          vehicle="tram"
          place="50 passengers"
          title={
            <>
              The tram has 50 passengers. At the stop, 12 get off and 7 get on. <b>How many are on the tram now?</b>
            </>
          }
          steps={[
            { label: '12 get off', delta: -12 },
            { label: '7 get on', delta: 7 },
          ]}
        />
      ),
      ['50 − 12 = 38, 38 + 7 = 45.'],
    ),
  ]),
  section(C10, 'think', 'Packing 9 gems into 3 jars, and is 47 − 4 − 20 the same as 47 − 24?', { scene: 'class', sprites: ['gem', 'gem', 'gem'] }, [
    s('gems', '9 gems in 3 jars', 'TB 1B p. 39', () => (
      <ClaimVote
        prompt={
          <>
            Yuna packs 9 gems into 3 jars for the prize draw. Every jar gets at least 1 gem. <b>Who is correct?</b>
          </>
        }
        visual={row(
          <>
            <SpriteRow name="gem" n={9} size={2} />
            <span className="lx-eq">? + ? + ? = 9</span>
          </>,
        )}
        claims={[
          {
            who: 'jessie',
            text: '3 + 3 + 3 = 9 is the only way.',
            right: false,
          },
          {
            who: 'ravi',
            text: '1 + 2 + 6 = 9 works too. There are many ways!',
            right: true,
          },
          { who: 'bolt', text: '4 + 4 + 4 = 9 works.', right: false },
        ]}
        why="There are many ways: 1 + 1 + 7, 1 + 2 + 6, 2 + 3 + 4, 3 + 3 + 3 and more."
      />
    )),
    s('same', '47 − 4 − 20 = 47 − 24?', 'TB 1B p. 39', () => (
      <ClaimVote
        prompt={
          <>
            Do you agree? <b>47 − 4 − 20 = 47 − 24</b>
          </>
        }
        visual={eq('47 − 4 − 20 = 47 − 24')}
        claims={[
          {
            who: 'jessie',
            text: 'Yes. Taking away 4 and then 20 is the same as taking away 24.',
            right: true,
          },
          { who: 'pip', text: 'No. 47 − 4 − 20 is bigger.', right: false },
        ]}
        why="47 − 4 = 43, 43 − 20 = 23, and 47 − 24 = 23. Both are 23."
      />
    )),
  ]),
  section(C10, 'learnt', 'Adding and subtracting with and without renaming: a summary and a quick review.', { scene: 'space', sprites: ['trophy', 'heart'] }, [
    s('learnt', 'What Have I Learnt?', 'TB 1B pp. 40–41', () => (
      <Teach
        title="What have I learnt?"
        scene="sky"
        guide={{ who: 'bolt', text: 'Always start with the ones!' }}
        cards={[
          {
            head: 'without renaming',
            body: '22 + 34 = 56',
            visual: eq('22 + 34 = 56'),
          },
          {
            head: 'with renaming',
            body: '36 + 18: 14 ones = 1 ten 4 ones. 54.',
            visual: eq('36 + 18 = 54'),
          },
          {
            head: 'subtract',
            body: '56 − 25 = 31',
            visual: eq('56 − 25 = 31'),
          },
          {
            head: 'rename to subtract',
            body: '62 − 37: 6 tens 2 ones = 5 tens 12 ones. 25.',
            visual: eq('62 − 37 = 25'),
          },
        ]}
      />
    )),
    s('review', 'Review', 'TB 1B pp. 40–41 · review', () => (
      <Quiz
        title="review"
        qs={[
          {
            prompt: '42 + 35 = ?',
            visual: eq('42 + 35'),
            options: [77, 67, 78],
            answer: 77,
          },
          {
            prompt: '27 + 16 = ?',
            visual: eq('27 + 16'),
            options: [33, 43, 41],
            answer: 43,
          },
          {
            prompt: '68 − 24 = ?',
            visual: eq('68 − 24'),
            options: [44, 42, 34],
            answer: 44,
          },
          {
            prompt: '51 − 17 = ?',
            visual: eq('51 − 17'),
            options: [46, 34, 44],
            answer: 34,
          },
        ]}
      />
    )),
  ]),
]

const c10Tries: Deck[] = [
  letsTry(
    C10,
    1,
    'add',
    '7',
    'Add the ones',
    { scene: 'paper', sprites: ['stamp', 'stamp'] },
    [
      s('a', 'Let’s Try 1(a): 36 + 3', 'TB 1B p. 7', () => <ColumnCalc a={36} b={3} />),
      s('b', 'Let’s Try 1(b): 7 + 42', 'TB 1B p. 7', () => (
        <SplitCalc
          a={42}
          b={7}
          how="ones"
          story={
            <>
              Work out <b>7 + 42</b>. Start with 42 and add the ones.
            </>
          }
        />
      )),
    ],
    [s('m1', '54 + 5', 'more', () => <SplitCalc a={54} b={5} how="ones" />), s('m2', '61 + 8', 'more', () => <ColumnCalc a={61} b={8} />)],
  ),
  letsTry(
    C10,
    2,
    'add',
    '9',
    'Add the tens',
    { scene: 'paper', sprites: ['stamp', 'stamp'] },
    [
      s('a', 'Let’s Try 2(a): 20 + 17', 'TB 1B p. 9', () => (
        <SplitCalc
          a={17}
          b={20}
          how="tens"
          story={
            <>
              Work out <b>20 + 17</b>. Start with 17 and add the tens.
            </>
          }
        />
      )),
      s('b', 'Let’s Try 2(b): 54 + 40', 'TB 1B p. 9', () => <SplitCalc a={54} b={40} how="count10" />),
    ],
    [s('m1', '36 + 50', 'more', () => <SplitCalc a={36} b={50} how="tens" />), s('m2', '28 + 60', 'more', () => <ColumnCalc a={28} b={60} />)],
  ),
  letsTry(
    C10,
    3,
    'add',
    '12',
    'Add the ones and the tens',
    { scene: 'paper', sprites: ['marble', 'marble'] },
    [s('a', 'Let’s Try 3(a): 27 + 42', 'TB 1B p. 12', () => <ColumnCalc a={27} b={42} />), s('b', 'Let’s Try 3(b): 54 + 34', 'TB 1B p. 12', () => <ColumnCalc a={54} b={34} />)],
    [s('m1', 'a new sum', 'more', () => <ColumnCalc renaming="no" />), s('m2', 'another', 'more', () => <ColumnCalc renaming="no" />)],
  ),
  letsTry(
    C10,
    4,
    'addr',
    '16',
    'Add with renaming',
    { scene: 'paper', sprites: ['kite', 'kite'] },
    [s('a', 'Let’s Try 4(a): 43 + 9', 'TB 1B p. 16', () => <ColumnCalc a={43} b={9} />), s('b', 'Let’s Try 4(b): 14 + 26', 'TB 1B p. 17', () => <ColumnCalc a={14} b={26} />, ['10 ones = 1 ten 0 ones.'])],
    [s('m1', '58 + 7', 'more', () => <ColumnCalc a={58} b={7} />), s('m2', 'a new sum', 'more', () => <ColumnCalc renaming="yes" />)],
  ),
  letsTry(
    C10,
    5,
    'three',
    '18',
    'Three kinds of marbles',
    { scene: 'toyshop', sprites: ['marble', 'marble'] },
    [
      s('a', 'Let’s Try 5', 'TB 1B p. 18', () => (
        <ThreeAdd
          unit="marbles"
          sets={[
            {
              sprite: 'marble',
              n: 1,
              pal: { B: '#e8423f', b: '#9e1f22' },
              name: 'red',
            },
            { sprite: 'marble', n: 4, pal: GREEN_MARBLE, name: 'green' },
            {
              sprite: 'marble',
              n: 3,
              pal: { B: '#ffd23f', b: '#e0a400' },
              name: 'yellow',
            },
          ]}
        />
      )),
    ],
    [
      s('m1', 'fruits', 'more', () => (
        <ThreeAdd
          unit="fruits"
          sets={[
            { sprite: 'lemon', n: 6 },
            { sprite: 'plum', n: 4 },
            { sprite: 'starfruit', n: 5 },
          ]}
        />
      )),
    ],
  ),
  letsTry(
    C10,
    6,
    'three',
    '19',
    'Three kinds of toys',
    { scene: 'toyshop', sprites: ['yoyo', 'drum', 'kite'] },
    [
      s(
        'a',
        'Let’s Try 6',
        'TB 1B p. 19',
        () => (
          <ThreeAdd
            unit="toys"
            sets={[
              { sprite: 'yoyo', n: 3, name: 'yo-yos' },
              { sprite: 'drum', n: 7, name: 'drums' },
              { sprite: 'kite', n: 5, name: 'kites' },
            ]}
          />
        ),
        ['3 + 7 = 10 first, then 10 + 5 = 15.'],
      ),
    ],
    [
      s('m1', 'animals', 'more', () => (
        <ThreeAdd
          unit="animals"
          sets={[
            { sprite: 'owl', n: 6 },
            { sprite: 'koala', n: 2 },
            { sprite: 'panda', n: 8 },
          ]}
        />
      )),
    ],
  ),
  letsTry(
    C10,
    7,
    'sub',
    '23',
    'Subtract from the ones',
    { scene: 'paper', sprites: ['feather', 'feather'] },
    [s('a', 'Let’s Try 7(a): 69 − 5', 'TB 1B p. 23', () => <SplitCalc a={69} b={5} op="-" how="ones" />), s('b', 'Let’s Try 7(b): 87 − 6', 'TB 1B p. 23', () => <ColumnCalc a={87} b={6} op="-" />)],
    [s('m1', '48 − 3', 'more', () => <SplitCalc a={48} b={3} op="-" how="count" />)],
  ),
  letsTry(
    C10,
    8,
    'sub',
    '25',
    'Subtract from the tens',
    { scene: 'paper', sprites: ['feather', 'feather'] },
    [s('a', 'Let’s Try 8(a): 61 − 30', 'TB 1B p. 25', () => <SplitCalc a={61} b={30} op="-" how="tens" />), s('b', 'Let’s Try 8(b): 83 − 40', 'TB 1B p. 25', () => <SplitCalc a={83} b={40} op="-" how="count10" />)],
    [s('m1', '76 − 50', 'more', () => <SplitCalc a={76} b={50} op="-" how="tens" />)],
  ),
  letsTry(
    C10,
    9,
    'sub',
    '27',
    'Subtract the ones and the tens',
    { scene: 'paper', sprites: ['marble', 'marble'] },
    [s('a', 'Let’s Try 9(a): 58 − 23', 'TB 1B p. 27', () => <ColumnCalc a={58} b={23} op="-" />), s('b', 'Let’s Try 9(b): 87 − 35', 'TB 1B p. 27', () => <ColumnCalc a={87} b={35} op="-" />)],
    [s('m1', 'a new subtraction', 'more', () => <ColumnCalc op="-" renaming="no" />)],
  ),
  letsTry(
    C10,
    10,
    'subr',
    '31',
    'Subtract with renaming',
    { scene: 'paper', sprites: ['marble', 'marble'] },
    [s('a', 'Let’s Try 10(a): 45 − 8', 'TB 1B p. 31', () => <ColumnCalc a={45} b={8} op="-" />), s('b', 'Let’s Try 10(b): 42 − 23', 'TB 1B p. 32', () => <ColumnCalc a={42} b={23} op="-" />)],
    [s('m1', '70 − 26', 'more', () => <ColumnCalc a={70} b={26} op="-" />), s('m2', 'a new subtraction', 'more', () => <ColumnCalc op="-" renaming="yes" />)],
  ),
  letsTry(
    C10,
    11,
    'subr',
    '33',
    'Another way to subtract',
    { scene: 'class', sprites: ['jessie', 'ravi'] },
    [
      s('a', 'Let’s Try 11', 'TB 1B p. 33', () => (
        <ClaimVote
          prompt={
            <>
              To subtract 28 from 44, Priya did this: <b>44 − 20 = 24, then 24 − 8 = 16.</b> How did Priya do it?
            </>
          }
          visual={eq('44 − 28 = 16')}
          claims={[
            {
              who: 'jessie',
              text: 'She subtracted the tens first, then the ones.',
              right: true,
            },
            {
              who: 'ravi',
              text: 'She added instead of subtracting.',
              right: false,
            },
          ]}
          why="Priya took away 2 tens, then 8 ones. It is different from renaming, but it gives the same answer: 16."
        />
      )),
    ],
    [s('m1', 'the column way', 'more', () => <ColumnCalc a={44} b={28} op="-" />)],
  ),
  letsTry(
    C10,
    12,
    'word',
    '35',
    'Adding word problems',
    { scene: 'paper', sprites: ['key', 'rocket'] },
    [
      s('a', 'Let’s Try 12(a)', 'TB 1B p. 35', () => (
        <WordProblem
          text={
            <>
              Lina has 7 keys. Grandpa gives her 4 more keys. <b>How many keys does Lina have in all?</b>
            </>
          }
          bar={{ kind: 'whole', parts: [7, 4], total: '?' }}
          op="+"
          answer={11}
          unit="keys"
          sentence={(n) => `Lina has ${n} keys in all.`}
        />
      )),
      s('b', 'Let’s Try 12(b)', 'TB 1B p. 35', () => (
        <WordProblem
          text={
            <>
              There are 15 toy rockets and 5 toy drums. <b>How many toys are there in all?</b>
            </>
          }
          bar={{ kind: 'whole', parts: [15, 5], total: '?' }}
          labels={['toy rockets', 'toy drums']}
          op="+"
          answer={20}
          unit="toys"
          sentence={(n) => `There are ${n} toys in all.`}
        />
      )),
    ],
    [
      s('m1', 'acorns', 'more', () => (
        <WordProblem
          text={
            <>
              Sam picks 26 acorns. Leo picks 17 acorns. <b>How many acorns do they pick altogether?</b>
            </>
          }
          bar={{ kind: 'whole', parts: [26, 17], total: '?' }}
          labels={['Sam', 'Leo']}
          op="+"
          answer={43}
          unit="acorns"
          sentence={(n) => `They pick ${n} acorns altogether.`}
        />
      )),
    ],
  ),
  letsTry(
    C10,
    13,
    'word',
    '37',
    'Subtracting word problems',
    { scene: 'paper', sprites: ['rocket', 'tulip'] },
    [
      s('a', 'Let’s Try 13(a)', 'TB 1B p. 37', () => (
        <WordProblem
          text={
            <>
              Omar has 10 toy rockets. Zhiwei has 7 toy rockets. <b>How many more toy rockets has Omar than Zhiwei?</b>
            </>
          }
          bar={{
            kind: 'compare',
            big: 10,
            small: 7,
            diff: '?',
            names: ['Omar', 'Zhiwei'],
          }}
          op="-"
          answer={3}
          unit="toy rockets"
          sentence={(n) => `Omar has ${n} more toy rockets than Zhiwei.`}
        />
      )),
      s('b', 'Let’s Try 13(b)', 'TB 1B p. 37', () => (
        <WordProblem
          text={
            <>
              Grandma buys 12 red and yellow tulips. 9 tulips are red. <b>How many yellow tulips does Grandma buy?</b>
            </>
          }
          bar={{ kind: 'whole', parts: [9, '?'], total: 12 }}
          labels={['red tulips', 'yellow tulips']}
          op="-"
          answer={3}
          unit="tulips"
          sentence={(n) => `Grandma buys ${n} yellow tulips.`}
        />
      )),
    ],
    [
      s('m1', 'dumplings', 'more', () => (
        <WordProblem
          text={
            <>
              There are 52 dumplings. 25 are eaten. <b>How many dumplings are left?</b>
            </>
          }
          bar={{ kind: 'whole', parts: [25, '?'], total: 52 }}
          labels={['dumplings eaten', 'dumplings left']}
          op="-"
          answer={27}
          unit="dumplings"
          sentence={(n) => `There are ${n} dumplings left.`}
        />
      )),
    ],
  ),
]

const c10Tools: Deck[] = [
  tool(C10, 'coladd', 'Column addition', 'Random sums to 100, with and without renaming.', 'add', 'paper', ['marble'], () => <ColumnCalc />),
  tool(C10, 'colsub', 'Column subtraction', 'Random subtractions within 100.', 'sub', 'paper', ['feather'], () => <ColumnCalc op="-" />),
  tool(C10, 'coladdr', 'Add with renaming', 'Only sums that need renaming.', 'addr', 'paper', ['kite'], () => <ColumnCalc renaming="yes" />),
  tool(C10, 'colsubr', 'Subtract with renaming', 'Only subtractions that need renaming.', 'subr', 'paper', ['marble'], () => <ColumnCalc op="-" renaming="yes" />),
  tool(C10, 'three', 'Three numbers', 'Add three groups; tap two first.', 'three', 'kitchen', ['lemon', 'plum'], () => (
    <ThreeAdd
      unit="fruits"
      sets={[
        { sprite: 'lemon', n: 7 },
        { sprite: 'plum', n: 3 },
        { sprite: 'starfruit', n: 6 },
      ]}
    />
  )),
]

// ===========================================================================
// Chapter 11: Length (TB 1B pp. 42–59)
// ===========================================================================

const BRUSH = '#ffb3c8'
const t = (name: string, from: number, len: number, colour: string, sprite?: Thing['sprite']): Thing => ({ name, from, len, colour, sprite })

const c11: Deck[] = [
  section(
    C11,
    'opener',
    'What can we measure with a ruler? Which cactus is the tallest?',
    { scene: 'class', sprites: ['paintbrush', 'cactus', 'key'] },
    [
      s('measure', 'Things we can measure', 'TB 1B pp. 42–43', () => (
        <Story
          scene="class"
          cast={[
            { who: 'ravi', x: 16 },
            { who: 'jessie', x: 78, flip: true },
          ]}
          lines={[
            {
              who: 'ravi',
              text: 'I can measure these things with a ruler.',
              show: row(
                <>
                  <Sprite name="paintbrush" size={3} />
                  <Sprite name="key" size={3} />
                  <Sprite name="feather" size={3} />
                </>,
              ),
            },
            {
              who: 'jessie',
              text: 'This cactus is the *tallest*. What things can you measure?',
              show: row(
                <>
                  <Sprite name="cactus" size={2.4} />
                  <Sprite name="cactus" size={3.4} />
                  <Sprite name="cactus" size={4.6} />
                </>,
              ),
            },
          ]}
        />
      )),
    ],
    10,
  ),
  section(C11, 'measure', 'The centimetre: measure from the zero mark, even with a broken ruler.', { scene: 'paper', sprites: ['paintbrush', 'key'] }, [
    s('cm', 'The centimetre', 'TB 1B p. 44', () => (
      <Teach
        title="Measuring in centimetres"
        scene="sky"
        guide={{ who: 'pip', text: 'The width of my finger is about 1 cm!' }}
        cards={[
          {
            head: '1 cm',
            body: 'We write cm for centimetre.',
            visual: <div className="lx-bthing" style={{ width: '3em', background: '#ffd23f' }} />,
          },
          {
            head: 'more than 1 cm',
            body: 'A paintbrush is more than 1 cm long.',
            visual: <Sprite name="paintbrush" size={3} />,
          },
          {
            head: 'less than 1 cm',
            body: 'A seed is less than 1 cm long.',
            visual: <span className="lx-plate-count">·</span>,
          },
        ]}
      />
    )),
    s('brushes', 'Start from the zero mark', 'TB 1B p. 45', () => (
      <RulerRead
        things={[t('blue paintbrush', 0, 5, '#9ecbff', 'paintbrush'), t('pink paintbrush', 0, 9, BRUSH, 'paintbrush')]}
        qs={[
          {
            ask: 'How long is the blue paintbrush?',
            options: [4, 5, 6],
            answer: 5,
          },
          {
            ask: 'How long is the pink paintbrush?',
            options: [8, 9, 10],
            answer: 9,
          },
        ]}
        intro="Remember to start measuring from the zero mark!"
      />
    )),
    s(
      'broken',
      'A broken ruler',
      'TB 1B p. 45',
      () => (
        <RulerRead
          start={2}
          things={[t('key', 2, 6, '#ffd23f', 'key')]}
          qs={[
            {
              ask: 'The key starts at 2 and ends at 8. How long is it?',
              options: [6, 8, 10],
              answer: 6,
            },
          ]}
          intro="Sam only has a broken ruler. 8 cm − 2 cm = ?"
        />
      ),
      ['Count the centimetres from where the key starts: 8 − 2 = 6.'],
    ),
  ]),
  section(C11, 'compare', 'Longer, shorter, taller, the longest, the shortest: and how much longer.', { scene: 'paper', sprites: ['cactus', 'cactus', 'cactus'] }, [
    s('scarves', 'Three scarves', 'TB 1B p. 49', () => (
      <LengthLine
        things={[t('yellow', 0, 14, '#ffd23f'), t('blue', 0, 11, '#9ecbff'), t('red', 0, 8, '#ff8a8a')]}
        qs={[
          {
            ask: 'Which scarf is the shortest?',
            options: ['yellow', 'blue', 'red'],
            answer: 'red',
          },
          {
            ask: 'Which scarf is the longest?',
            options: ['yellow', 'blue', 'red'],
            answer: 'yellow',
          },
        ]}
      />
    )),
    s('cacti', 'Three cactus plants', 'TB 1B p. 49', () => (
      <LengthLine
        tall
        things={[t('A', 0, 6, '#7fd36a', 'cactus'), t('B', 0, 9, '#7fd36a', 'cactus'), t('C', 0, 7, '#7fd36a', 'cactus')]}
        qs={[
          {
            ask: 'Which cactus is the tallest?',
            options: ['A', 'B', 'C'],
            answer: 'B',
          },
          {
            ask: 'Which cactus is the shortest?',
            options: ['A', 'B', 'C'],
            answer: 'A',
          },
        ]}
      />
    )),
    s(
      'rods',
      'How much longer?',
      'TB 1B p. 51',
      () => (
        <RulerRead
          things={[t('blue rod', 0, 5, '#9ecbff'), t('red rod', 0, 9, '#ff8a8a'), t('green rod', 0, 6, '#9be08a')]}
          qs={[
            {
              ask: 'How much shorter is the blue rod than the red rod?',
              options: [3, 4, 5],
              answer: 4,
            },
            {
              ask: 'Which is the shortest?',
              options: ['blue rod', 'red rod', 'green rod'],
              answer: 'blue rod',
            },
            {
              ask: 'Which is the longest?',
              options: ['blue rod', 'red rod', 'green rod'],
              answer: 'red rod',
            },
          ]}
        />
      ),
      ['9 cm − 5 cm = 4 cm. Shortest to longest: blue, green, red.'],
    ),
  ]),
  section(C11, 'curves', 'Straight lines and curves: pull a curve straight to measure it.', { scene: 'paper', sprites: ['feather'] }, [
    s(
      'strings',
      'Three ropes',
      'TB 1B p. 53',
      () => (
        <CurveStraight
          strings={[
            { name: 'green', len: 12, colour: '#2e8a3c', curve: true },
            { name: 'purple', len: 9, colour: '#a565f0', curve: true },
            { name: 'yellow', len: 7, colour: '#e0a400', curve: false },
          ]}
          qs={[
            {
              ask: 'Which rope is the longest?',
              options: ['green', 'purple', 'yellow'],
              answer: 'green',
            },
            {
              ask: 'Which rope is the shortest?',
              options: ['green', 'purple', 'yellow'],
              answer: 'yellow',
            },
          ]}
        />
      ),
      ['Pull the curves straight to compare.'],
    ),
  ]),
  section(C11, 'around', 'What do we use to measure things in the classroom?', { scene: 'class', sprites: ['key', 'paintbrush'] }, [
    s('classroom', 'Measuring in the classroom', 'TB 1B p. 55', () => (
      <Teach
        title="What do you use to measure?"
        scene="class"
        guide={{
          who: 'jessie',
          text: 'A ruler for small things, a measuring tape for big things!',
        }}
        cards={[
          {
            head: 'a ruler',
            body: 'a key, a feather, a paintbrush',
            visual: row(
              <>
                <Sprite name="key" size={2.4} />
                <Sprite name="feather" size={2.4} />
              </>,
            ),
          },
          {
            head: 'a measuring tape',
            body: 'a door, a window, a table',
            visual: <span className="lx-plate-count">76 cm</span>,
          },
          {
            head: 'your body',
            body: 'arm span, hand span, waist',
            visual: <Sprite name="jessie" size={3} />,
          },
        ]}
      />
    )),
  ]),
  section(C11, 'think', 'Order three tapes without a ruler, and compare four ropes.', { scene: 'class', sprites: ['jessie', 'ravi'] }, [
    s(
      'tapes',
      'Order without a ruler',
      'TB 1B p. 56',
      () => (
        <LengthLine
          things={[t('P', 0, 5, '#ff9a2e'), t('Q', 0, 4, '#9ecbff'), t('R', 0, 3, '#ff8fb8')]}
          intro="Count the squares each tape covers."
          qs={[
            {
              ask: 'Which tape is the shortest?',
              options: ['P', 'Q', 'R'],
              answer: 'R',
            },
            {
              ask: 'Which tape is the longest?',
              options: ['P', 'Q', 'R'],
              answer: 'P',
            },
          ]}
        />
      ),
      ['Order: R, Q, P.'],
    ),
    s(
      'strings',
      'Are they correct?',
      'TB 1B p. 57',
      () => (
        <CurveStraight
          strings={[
            { name: 'red', len: 13, colour: '#e8423f', curve: true },
            { name: 'blue', len: 11, colour: '#3d7be0', curve: false },
            { name: 'green', len: 7, colour: '#2e8a3c', curve: false },
            { name: 'orange', len: 11, colour: '#ff9a2e', curve: true },
          ]}
          qs={[
            {
              ask: 'Arjun: “The red rope is the longest.” Is he correct?',
              options: ['yes', 'no'],
              answer: 'yes',
            },
            {
              ask: 'Faris: “The green rope is the shortest.” Is he correct?',
              options: ['yes', 'no'],
              answer: 'yes',
            },
            {
              ask: 'Yuna: “The blue and orange ropes are the same length.” Is she correct?',
              options: ['yes', 'no'],
              answer: 'yes',
            },
          ]}
        />
      ),
      ['Pull the curves straight first.'],
    ),
  ]),
  section(C11, 'learnt', 'Centimetres, measuring, comparing and ordering, curves: a summary and a quick review.', { scene: 'space', sprites: ['trophy', 'heart'] }, [
    s('learnt', 'What Have I Learnt?', 'TB 1B pp. 58–59', () => (
      <Teach
        title="What have I learnt?"
        scene="sky"
        guide={{ who: 'bolt', text: 'Start from the zero mark!' }}
        cards={[
          {
            head: 'cm',
            body: 'The centimetre is a unit of length.',
            visual: <span className="lx-plate-count">1 cm</span>,
          },
          {
            head: 'measure',
            body: 'Line A is 8 cm. Line B is 6 cm. A is 2 cm longer.',
            visual: eq('8 cm − 6 cm = 2 cm'),
          },
          {
            head: 'curves',
            body: 'A line that is not straight is a curve. Use a piece of wool to measure it.',
            visual: (
              <svg width="6em" height="2em" viewBox="0 0 60 20">
                <path d="M2,10 q7,-12 14,0 t14,0 t14,0 t14,0" fill="none" stroke="#e8423f" strokeWidth="3" />
              </svg>
            ),
          },
        ]}
      />
    )),
    s('review', 'Review', 'TB 1B pp. 58–59 · review', () => (
      <RulerRead
        things={[t('A', 0, 8, '#9ecbff'), t('B', 0, 6, '#ffd23f'), t('C', 0, 12, '#ff8fb8')]}
        qs={[
          { ask: 'How long is line A?', options: [6, 8, 12], answer: 8 },
          {
            ask: 'How much longer is C than B?',
            options: [4, 6, 8],
            answer: 6,
          },
          {
            ask: 'Which is the shortest?',
            options: ['A', 'B', 'C'],
            answer: 'B',
          },
        ]}
      />
    )),
  ]),
]

const c11Tries: Deck[] = [
  letsTry(
    C11,
    1,
    'measure',
    '46',
    'Find the lengths',
    { scene: 'paper', sprites: ['paintbrush', 'feather'] },
    [
      s(
        'a',
        'Let’s Try 1',
        'TB 1B p. 46',
        () => (
          <RulerRead
            things={[t('paintbrush', 0, 12, BRUSH, 'paintbrush'), t('feather', 0, 5, '#9ecbff', 'feather'), t('toy whale', 2, 8, '#b9dcff', 'whale'), t('key', 12, 3, '#ffd23f', 'key')]}
            qs={[
              {
                ask: 'How long is the paintbrush?',
                options: [11, 12, 13],
                answer: 12,
              },
              {
                ask: 'How long is the feather?',
                options: [4, 5, 6],
                answer: 5,
              },
              {
                ask: 'How long is the toy whale?',
                options: [8, 10, 2],
                answer: 8,
              },
              { ask: 'How long is the key?', options: [3, 12, 15], answer: 3 },
            ]}
          />
        ),
        ['Bolt has a special paintbrush longer than 15 cm. How can Bolt measure it?'],
      ),
    ],
    [
      s('m1', 'more things', 'more', () => (
        <RulerRead
          things={[t('sock', 0, 7, '#ff8a8a', 'sock'), t('stamp', 4, 3, '#ffd23f', 'stamp')]}
          qs={[
            { ask: 'How long is the sock?', options: [6, 7, 8], answer: 7 },
            { ask: 'How long is the stamp?', options: [3, 4, 7], answer: 3 },
          ]}
        />
      )),
    ],
  ),
  letsTry(
    C11,
    2,
    'measure',
    '47',
    'A measuring tape',
    { scene: 'class', sprites: ['stool', 'stool'] },
    [
      s('a', 'Let’s Try 2', 'TB 1B p. 47', () => (
        <AskAbout
          tag="measuring tape"
          scene="class"
          intro="We use a measuring tape for big things."
          visual={
            <div className="lx-measure">
              <div
                className="lx-bthing"
                style={{
                  width: '24em',
                  height: '12em',
                  background: '#c9e7ff',
                  alignItems: 'flex-start',
                }}
              >
                window
              </div>
              <span className="lx-say">height: 76 cm · width: 60 cm</span>
            </div>
          }
          qs={[
            {
              ask: 'How tall is the window?',
              options: ['60 cm', '76 cm', '16 cm'],
              answer: '76 cm',
            },
            {
              ask: 'How wide is the window?',
              options: ['60 cm', '76 cm', '70 cm'],
              answer: '60 cm',
            },
          ]}
        />
      )),
    ],
    [
      s('m1', 'a door', 'more', () => (
        <AskAbout
          tag="measuring tape"
          scene="class"
          visual={
            <div className="lx-measure">
              <div
                className="lx-bthing"
                style={{
                  width: '9em',
                  height: '14em',
                  background: '#e8b06a',
                  alignItems: 'flex-start',
                }}
              >
                door
              </div>
              <span className="lx-say">width: 90 cm</span>
            </div>
          }
          qs={[
            {
              ask: 'How wide is the door?',
              options: ['9 cm', '90 cm', '19 cm'],
              answer: '90 cm',
            },
          ]}
        />
      )),
    ],
  ),
  letsTry(
    C11,
    3,
    'measure',
    '48',
    'Measure your body',
    { scene: 'class', sprites: ['jessie', 'ravi'] },
    [
      s('a', 'Let’s Try 3', 'TB 1B p. 48', () => (
        <Teach
          title="Let’s measure parts of our body!"
          scene="class"
          guide={{
            who: 'jessie',
            text: 'I use a measuring tape to measure my waist. It is about 60 cm.',
          }}
          cards={[
            {
              head: 'waist',
              body: 'about 60 cm',
              visual: <Sprite name="jessie" size={3} />,
            },
            {
              head: 'arm span',
              body: 'from fingertip to fingertip',
              visual: <Sprite name="ravi" size={3} />,
            },
            {
              head: 'the same?',
              body: 'Are there parts of your body that are about the same?',
              visual: <span className="lx-plate-count">?</span>,
            },
          ]}
        />
      )),
    ],
    [
      s('m1', 'which is longer?', 'more', () => (
        <Quiz
          qs={[
            {
              prompt: 'Which is longer: your arm span or your hand span?',
              visual: <Sprite name="ravi" size={4} />,
              options: ['arm span', 'hand span'],
              answer: 'arm span',
            },
          ]}
        />
      )),
    ],
  ),
  letsTry(
    C11,
    4,
    'compare',
    '50',
    'Compare and order',
    { scene: 'park', sprites: ['paintbrush', 'jessie'] },
    [
      s('a', 'Let’s Try 4(a): spoons', 'TB 1B p. 50', () => (
        <LengthLine
          things={[t('A', 0, 5, '#b9c3d6'), t('B', 0, 9, '#b9c3d6'), t('C', 0, 13, '#b9c3d6'), t('D', 0, 9, '#b9c3d6')]}
          intro="Four spoons."
          qs={[
            {
              ask: 'Which spoon is the shortest?',
              options: ['A', 'B', 'C', 'D'],
              answer: 'A',
            },
            {
              ask: 'Which spoon is the longest?',
              options: ['A', 'B', 'C', 'D'],
              answer: 'C',
            },
            {
              ask: 'Spoon B is as long as spoon …',
              options: ['A', 'C', 'D'],
              answer: 'D',
            },
          ]}
        />
      )),
      s('b', 'Let’s Try 4(b): heights', 'TB 1B p. 50', () => (
        <LengthLine
          tall
          things={[t('Nora', 0, 7, '#ffb3c8', 'jessie'), t('Grace', 0, 8.5, '#ffd9a0', 'jessie'), t('Rina', 0, 6, '#c9e7ff', 'jessie')]}
          qs={[
            {
              ask: 'Who is the tallest?',
              options: ['Nora', 'Grace', 'Rina'],
              answer: 'Grace',
            },
            {
              ask: 'Who is the shortest?',
              options: ['Nora', 'Grace', 'Rina'],
              answer: 'Rina',
            },
          ]}
        />
      )),
    ],
    [
      s('m1', 'four scarves', 'more', () => (
        <LengthLine
          things={[t('red', 0, 10, '#ff8a8a'), t('blue', 0, 6, '#9ecbff'), t('green', 0, 12, '#9be08a'), t('yellow', 0, 8, '#ffd23f')]}
          qs={[
            {
              ask: 'Which is the longest?',
              options: ['red', 'blue', 'green', 'yellow'],
              answer: 'green',
            },
            {
              ask: 'Which is the shortest?',
              options: ['red', 'blue', 'green', 'yellow'],
              answer: 'blue',
            },
          ]}
        />
      )),
    ],
  ),
  letsTry(
    C11,
    5,
    'compare',
    '52',
    'Compare on a ruler',
    { scene: 'paper', sprites: ['paintbrush', 'key'] },
    [
      s(
        'a',
        'Let’s Try 5',
        'TB 1B p. 52',
        () => (
          <RulerRead
            things={[t('paintbrush', 1, 9, BRUSH, 'paintbrush'), t('key', 2, 4, '#ffd23f', 'key'), t('feather', 9, 6, '#9ecbff', 'feather')]}
            qs={[
              {
                ask: '(a) How long is the paintbrush?',
                options: [9, 10, 1],
                answer: 9,
              },
              {
                ask: '(b) How long is the key?',
                options: [4, 6, 2],
                answer: 4,
              },
              {
                ask: '(c) How long is the feather?',
                options: [6, 9, 15],
                answer: 6,
              },
              {
                ask: '(d) How much longer is the paintbrush than the key?',
                options: [4, 5, 6],
                answer: 5,
              },
              {
                ask: '(e) How much shorter is the key than the feather?',
                options: [1, 2, 3],
                answer: 2,
              },
              {
                ask: '(f) Longest to shortest?',
                options: ['paintbrush, feather, key', 'key, feather, paintbrush', 'feather, paintbrush, key'],
                answer: 'paintbrush, feather, key',
              },
            ]}
          />
        ),
        ['Count from where each thing starts.'],
      ),
    ],
    [
      s('m1', 'two socks', 'more', () => (
        <RulerRead
          things={[t('red sock', 0, 8, '#ff8a8a', 'sock'), t('blue sock', 3, 6, '#9ecbff', 'sock')]}
          qs={[
            {
              ask: 'How long is the blue sock?',
              options: [6, 9, 3],
              answer: 6,
            },
            {
              ask: 'How much longer is the red sock?',
              options: [1, 2, 3],
              answer: 2,
            },
          ]}
        />
      )),
    ],
  ),
  letsTry(
    C11,
    6,
    'curves',
    '54',
    'Curves and the shortest way',
    { scene: 'park', sprites: ['feather', 'heart'] },
    [
      s('a', 'Let’s Try 6(a): two ropes', 'TB 1B p. 54', () => (
        <CurveStraight
          strings={[
            { name: 'Rope A', len: 13, colour: '#e8423f', curve: true },
            { name: 'Rope B', len: 11, colour: '#3d7be0', curve: false },
          ]}
          qs={[
            {
              ask: 'Guess first, then pull straight. How long is Rope A?',
              options: [9, 11, 13],
              answer: 13,
            },
            { ask: 'How long is Rope B?', options: [9, 11, 13], answer: 11 },
          ]}
        />
      )),
      s(
        'b',
        'Let’s Try 6(b): the way to the pool',
        'TB 1B p. 54',
        () => (
          <Routes
            place="pool"
            routes={[
              {
                name: 'A',
                colour: '#e8423f',
                pts: [
                  [0, 6],
                  [0, 0],
                  [10, 0],
                  [10, 3],
                ],
              },
              {
                name: 'B',
                colour: '#3d7be0',
                pts: [
                  [0, 6],
                  [4, 6],
                  [4, 3],
                  [10, 3],
                ],
              },
              {
                name: 'C',
                colour: '#2e8a3c',
                pts: [
                  [0, 6],
                  [8, 6],
                  [8, 5],
                  [10, 5],
                  [10, 3],
                ],
              },
            ]}
            qs={[
              {
                ask: 'Which is the longest way?',
                options: ['A', 'B', 'C'],
                answer: 'A',
              },
              {
                ask: 'Which is the shortest way?',
                options: ['A', 'B', 'C'],
                answer: 'B',
              },
            ]}
          />
        ),
        ['A is 19 squares, B is 13, C is 14.'],
      ),
    ],
    [
      s('m1', 'another map', 'more', () => (
        <Routes
          place="zoo"
          routes={[
            {
              name: 'A',
              colour: '#e8423f',
              pts: [
                [0, 3],
                [10, 3],
              ],
            },
            {
              name: 'B',
              colour: '#3d7be0',
              pts: [
                [0, 3],
                [0, 6],
                [10, 6],
                [10, 3],
              ],
            },
            {
              name: 'C',
              colour: '#2e8a3c',
              pts: [
                [0, 3],
                [0, 1],
                [10, 1],
                [10, 3],
              ],
            },
          ]}
          qs={[
            {
              ask: 'Which is the shortest way?',
              options: ['A', 'B', 'C'],
              answer: 'A',
            },
            {
              ask: 'Which is the longest way?',
              options: ['A', 'B', 'C'],
              answer: 'B',
            },
          ]}
        />
      )),
    ],
  ),
]

const c11Tools: Deck[] = [
  tool(C11, 'ruler', 'Ruler', 'Read the lengths of things on a ruler.', 'measure', 'paper', ['paintbrush'], () => (
    <RulerRead
      things={[t('paintbrush', 0, 11, BRUSH, 'paintbrush'), t('key', 0, 4, '#ffd23f', 'key'), t('feather', 3, 7, '#9ecbff', 'feather')]}
      qs={[
        {
          ask: 'How long is the paintbrush?',
          options: [10, 11, 12],
          answer: 11,
        },
        { ask: 'How long is the key?', options: [3, 4, 5], answer: 4 },
        { ask: 'How long is the feather?', options: [7, 10, 3], answer: 7 },
      ]}
    />
  )),
  tool(C11, 'curves', 'Curves', 'Pull curves straight to compare.', 'curves', 'paper', ['feather'], () => (
    <CurveStraight
      strings={[
        { name: 'red', len: 12, colour: '#e8423f', curve: true },
        { name: 'blue', len: 10, colour: '#3d7be0', curve: true },
        { name: 'green', len: 8, colour: '#2e8a3c', curve: false },
      ]}
      qs={[
        {
          ask: 'Which is the longest?',
          options: ['red', 'blue', 'green'],
          answer: 'red',
        },
      ]}
    />
  )),
]

// ===========================================================================
// Chapter 12: Multiplication (TB 1B pp. 60–75)
// ===========================================================================

const c12: Deck[] = [
  section(
    C12,
    'opener',
    'At the kite festival: 4 + 4 + 4 = 12, 3 fours = 12. What multiplication stories can you make?',
    { scene: 'field', sprites: ['kite', 'kite', 'kite'] },
    [
      s('festival', 'The kite festival', 'TB 1B pp. 60–61', () => (
        <Story
          scene="field"
          cast={[
            { who: 'jessie', x: 16 },
            { who: 'bolt', x: 78, flip: true },
          ]}
          lines={[
            {
              who: 'jessie',
              text: '*3* teams fly *4* kites each. 4 + 4 + 4 = 12. *3 fours = 12*.',
              show: <GroupsView groups={3} each={4} sprite="kite" size={1.8} />,
            },
            {
              who: 'bolt',
              text: 'There are *2* groups of *5* children on the field. *2 fives = 10*.',
              show: <GroupsView groups={2} each={5} sprite="ravi" size={1.8} />,
            },
            {
              who: 'jessie',
              text: 'What other multiplication stories can you make?',
            },
          ]}
        />
      )),
    ],
    10,
  ),
  section(C12, 'ready', 'Count in twos, fives and tens.', { scene: 'sky', sprites: ['mitten', 'mitten', 'starfruit'] }, [
    s('twos', 'Count in twos', 'TB 1B pp. 62–63', () => <SkipCount step={2} upto={10} sprite="mitten" />, ['2, 4, 6, 8, 10 … 10 twos = 20. How about threes and fours?']),
    s('fives', 'Count in fives', 'TB 1B pp. 64–65', () => <SkipCount step={5} upto={12} sprite="starfruit" />, ['Each starfruit has 5 points! 5, 10, 15 … 12 fives = 60.']),
    s('tens', 'Count in tens', 'TB 1B p. 65', () => <SkipCount step={10} upto={10} sprite="marble" pal={BLUE_MARBLE} />, ['10, 20, 30, 40 …']),
  ]),
  section(C12, 'groups', 'Equal groups have the same number in each group.', { scene: 'class', sprites: ['ravi', 'jessie'] }, [
    s('children', 'Equal groups', 'TB 1B p. 66', () => <EqualGroups groups={2} each={5} sprite="ravi" things="children" times={false} intro="There are 2 groups of children." />, ['5 + 5 = 10. 2 groups of 5 is also 2 fives.']),
    s('build', 'More: make equal groups', 'TB 1B p. 66 · more', () => <GroupBuilder />),
  ]),
  section(C12, 'stories', 'Multiply means putting equal groups together: 3 × 4 = 12.', { scene: 'park', sprites: ['stool', 'ravi'] }, [
    s('mats', '3 mats, 4 children on each', 'TB 1B p. 68', () => <EqualGroups groups={3} each={4} sprite="jessie" holder="box" things="children" groupName="picnic mats" intro="There are 3 picnic mats. Each mat has 4 children." />, [
      '4 + 4 + 4 = 12. 3 fours = 12. 3 groups of 4 = 12. 3 × 4 = 12.',
    ]),
    s('times', 'The multiplication equation', 'TB 1B p. 68', () => (
      <Teach
        title="3 × 4 = 12"
        scene="sky"
        guide={{
          who: 'bolt',
          text: '× means multiply: putting equal groups together.',
        }}
        cards={[
          {
            head: 'add',
            body: '4 + 4 + 4 = 12',
            visual: <GroupsView groups={3} each={4} sprite="gem" size={1.2} />,
          },
          {
            head: 'say',
            body: '3 fours, 3 groups of 4',
            visual: <span className="lx-plate-count">3 fours</span>,
          },
          {
            head: 'write',
            body: 'three times four equals twelve',
            visual: eq('3 × 4 = 12'),
          },
        ]}
      />
    )),
    s('make', 'Make as many stories as you can', 'TB 1B p. 70', () => (
      <AskAbout
        tag="multiplication stories"
        scene="kitchen"
        intro="Make as many multiplication stories as you can."
        visual={row(
          <>
            <GroupsView groups={4} each={3} sprite="dumpling" holder="steamer" size={1.4} />
            <GroupsView groups={2} each={5} sprite="pretzel" holder="box" size={1.4} />
            <GroupsView groups={3} each={2} sprite="plum" size={1.4} />
          </>,
        )}
        qs={[
          {
            ask: '4 steamers, 3 dumplings in each. Which equation?',
            options: ['4 × 3 = 12', '4 + 3 = 7', '3 × 3 = 9'],
            answer: '4 × 3 = 12',
          },
          {
            ask: '2 boxes, 5 pretzels in each. Which equation?',
            options: ['2 × 5 = 10', '5 × 5 = 25', '2 + 5 = 7'],
            answer: '2 × 5 = 10',
          },
          {
            ask: '3 plates, 2 plums on each. How many plums?',
            options: [5, 6, 8],
            answer: 6,
          },
        ]}
      />
    )),
  ]),
  section(C12, 'word', 'Read, draw equal groups, then multiply.', { scene: 'class', sprites: ['marble', 'marble'] }, [
    s('jars', '3 jars of 7 marbles', 'TB 1B p. 71', () => <EqualGroups groups={3} each={7} sprite="marble" holder="jar" groupName="jars" intro="Aisha has 3 jars. Each jar has 7 marbles." />, [
      '7 + 7 + 7 = 21. 3 groups of 7. 3 × 7 = 21. Aisha has 21 marbles in all.',
    ]),
  ]),
  section(C12, 'around', 'Dumplings in steamers, and children at the library tables.', { scene: 'kitchen', sprites: ['dumpling', 'dumpling'] }, [
    s('steamers', 'At the dumpling stall', 'TB 1B p. 73', () => <EqualGroups groups={3} each={4} sprite="dumpling" holder="steamer" groupName="steamers" intro="Yuna’s family orders 3 steamers of dumplings. Each steamer has 4 dumplings." />),
    s('tables', 'At the library', 'TB 1B p. 73', () => (
      <AskAbout
        tag="mathematics around us"
        scene="class"
        intro="There are 5 stools around each table. There are 6 tables."
        visual={<GroupsView groups={6} each={5} sprite="stool" holder="box" size={1.4} />}
        qs={[
          {
            ask: 'How many children can sit in all?',
            options: [25, 30, 35],
            answer: 30,
          },
          {
            ask: 'Which equation?',
            options: ['6 × 5 = 30', '6 + 5 = 11', '5 × 5 = 25'],
            answer: '6 × 5 = 30',
          },
        ]}
      />
    )),
  ]),
  section(C12, 'think', 'Many ways to count the tiles; 3 × 8, 8 threes, 8 + 8 + 8.', { scene: 'garden', sprites: ['pretzel', 'pretzel'] }, [
    s('tiles', 'The tile path', 'TB 1B p. 74', () => (
      <AskAbout
        tag="thinking aloud"
        scene="garden"
        intro="A path of tiles goes round the fountain: 4 rows of 6 tiles."
        visual={<GroupsView groups={4} each={6} sprite="gem" holder="row" size={1.5} />}
        qs={[
          {
            ask: 'How many tiles are there?',
            options: [10, 24, 20],
            answer: 24,
          },
          {
            ask: 'Which is another way to find it?',
            options: ['6 + 6 + 6 + 6', '4 + 6', '6 − 4'],
            answer: '6 + 6 + 6 + 6',
          },
        ]}
      />
    )),
    s('pretzels', 'Are the children correct?', 'TB 1B p. 74', () => (
      <ClaimVote
        prompt={
          <>
            There are 3 tins of 8 pretzels. <b>How many pretzels are there? Are the children correct?</b>
          </>
        }
        visual={<GroupsView groups={3} each={8} sprite="pretzel" holder="box" size={1.2} />}
        claims={[
          { who: 'jessie', text: '8 + 8 + 8 = 24', right: true },
          { who: 'ravi', text: '8 threes = 24', right: true },
          { who: 'bolt', text: '3 × 8 = 24', right: true },
        ]}
        why="All three are correct ways to find 24. (3 eights is the same number as 8 threes.)"
      />
    )),
  ]),
  section(C12, 'learnt', 'Equal groups and ×: a summary and a quick review.', { scene: 'space', sprites: ['trophy', 'heart'] }, [
    s('learnt', 'What Have I Learnt?', 'TB 1B p. 75', () => (
      <Teach
        title="What have I learnt?"
        scene="sky"
        guide={{ who: 'pip', text: '× means putting equal groups together.' }}
        cards={[
          {
            head: '5 groups of 3',
            body: '3 + 3 + 3 + 3 + 3 = 15. 5 threes. 5 × 3 = 15.',
            visual: <GroupsView groups={5} each={3} sprite="paintbrush" size={1} />,
          },
          {
            head: '3 groups of 5',
            body: '5 + 5 + 5 = 15. 3 fives. 3 × 5 = 15.',
            visual: <GroupsView groups={3} each={5} sprite="paintbrush" size={1} />,
          },
        ]}
      />
    )),
    s('review', 'Review', 'TB 1B p. 75 · review', () => (
      <Quiz
        title="review"
        qs={[
          {
            prompt: '4 groups of 2 = ?',
            visual: <GroupsView groups={4} each={2} sprite="sock" size={1.4} />,
            options: [6, 8, 10],
            answer: 8,
          },
          {
            prompt: '5 tens = ?',
            visual: <NumCard n={10} size={4} />,
            options: [15, 50, 510],
            answer: 50,
          },
          {
            prompt: '3 × 5 = ?',
            visual: eq('5 + 5 + 5'),
            options: [8, 15, 35],
            answer: 15,
          },
          {
            prompt: 'Which means 2 × 6?',
            visual: eq('2 × 6'),
            options: ['6 + 6', '2 + 6', '6 − 2'],
            answer: '6 + 6',
          },
        ]}
      />
    )),
  ]),
]

const c12Tries: Deck[] = [
  letsTry(
    C12,
    1,
    'groups',
    '67',
    'Equal groups',
    { scene: 'field', sprites: ['kite', 'jessie'] },
    [
      s('a', 'Let’s Try 1(a): kites', 'TB 1B p. 67', () => <EqualGroups groups={3} each={3} sprite="kite" times={false} />, ['3 threes = 3 groups of 3 = 9.']),
      s('b', 'Let’s Try 1(b): children', 'TB 1B p. 67', () => <EqualGroups groups={2} each={10} sprite="ravi" things="children" holder="row" times={false} />, ['2 tens = 2 groups of 10 = 20.']),
    ],
    [s('m1', 'owls', 'more', () => <EqualGroups groups={4} each={2} sprite="owl" times={false} />)],
  ),
  letsTry(
    C12,
    2,
    'stories',
    '69',
    'Multiplication stories',
    { scene: 'night', sprites: ['lantern', 'feather'] },
    [
      s('a', 'Let’s Try 2(a): lanterns', 'TB 1B p. 69', () => <EqualGroups groups={2} each={6} sprite="lantern" holder="row" groupName="ropes" things="lanterns" intro="Lanterns hang on ropes." />, ['2 groups of 6 = 12. 2 × 6 = 12.']),
      s('b', 'Let’s Try 2(b): hats', 'TB 1B p. 69', () => <EqualGroups groups={5} each={3} sprite="feather" holder="box" groupName="hats" things="feathers" intro="Each hat has 3 feathers." />, ['5 groups of 3 = 15. 5 × 3 = 15.']),
    ],
    [s('m1', 'gems', 'more', () => <EqualGroups groups={4} each={5} sprite="gem" holder="jar" groupName="jars" />)],
  ),
  letsTry(
    C12,
    3,
    'word',
    '72',
    'Word problems',
    { scene: 'class', sprites: ['panda', 'starfruit'] },
    [
      s('a', 'Let’s Try 3(a): pandas', 'TB 1B p. 72', () => <EqualGroups groups={7} each={2} sprite="panda" groupName="pandas" things="ears" intro="A panda has 2 ears. There are 7 pandas. How many ears are there in all?" />, ['7 × 2 = 14.']),
      s('b', 'Let’s Try 3(b): starfruits', 'TB 1B p. 72', () => <EqualGroups groups={2} each={5} sprite="starfruit" groupName="starfruits" things="points" intro="Each starfruit has 5 points. There are 2 starfruits." />, ['2 × 5 = 10.']),
    ],
    [
      s('m1', 'octopuses', 'more', () => (
        <AskAbout
          tag="word problem"
          scene="sea"
          intro="An octopus has 8 arms. There are 3 octopuses."
          visual={<SpriteRow name="octopus" n={3} size={4} />}
          qs={[
            {
              ask: 'How many arms are there in all?',
              options: [11, 24, 16],
              answer: 24,
            },
            {
              ask: 'Which equation?',
              options: ['3 × 8 = 24', '3 + 8 = 11', '8 × 8 = 64'],
              answer: '3 × 8 = 24',
            },
          ]}
        />
      )),
    ],
  ),
]

const c12Tools: Deck[] = [
  tool(C12, 'groups', 'Equal groups', 'Change the groups and the number in each.', 'groups', 'class', ['gem'], () => <GroupBuilder />),
  tool(C12, 'twos', 'Count in twos', 'Add a pair at a time.', 'ready', 'sky', ['mitten'], () => <SkipCount step={2} upto={10} sprite="mitten" />),
  tool(C12, 'fives', 'Count in fives', 'Add a starfruit at a time.', 'ready', 'sky', ['starfruit'], () => <SkipCount step={5} upto={12} sprite="starfruit" />),
  tool(C12, 'tens10', 'Count in tens', 'Add ten at a time.', 'ready', 'sky', ['marble'], () => <SkipCount step={10} upto={10} sprite="marble" pal={BLUE_MARBLE} />),
]

export const TB_DECKS_4: Deck[] = [...c10, ...c10Tries, ...c10Tools, ...c11, ...c11Tries, ...c11Tools, ...c12, ...c12Tries, ...c12Tools]
