import type { ReactNode } from 'react'
import type { Chapter, Deck } from './decks'
import { Sprite } from './pixel'
import { BondDiagram, NumCard, SpriteRow, rand, shuffle } from './kit'
import { Story, Teach } from './scenes'
import { Quiz } from './comparing'
import { chapter, letsTry, s, section, tool } from './decks-tb'
import { ClaimVote } from './shapes'
import { CompareNumbers, MoreFewer, OrderNumbers, Rods, type Person } from './twenty'
import { MethodSteps, StepCounter } from './methods'
import { GraphBuild, GraphView, PictureGraph, SweetsPuzzle, type Graph, type GraphQ } from './graphs'
import { CalendarPatterns, Candles, CountTens, HundredChart, SeqFill, TensGallery } from './hundred'

/**
 * Primary Mathematics Textbook 1A, chapters 7 to 9: Addition and Subtraction
 * within 20, Picture Graphs, and Numbers to 100. Same structure as before.
 */

const row = (children: ReactNode) => <div style={{ display: 'flex', gap: '1em', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>{children}</div>
const eq = (text: string) => <div className="lx-eq">{text}</div>

export const TB_CHAPTERS_3: Chapter[] = [
  chapter(7, 'Addition and Subtraction', 'pp. 94–109', [
    ['opener', 'Chapter Opener', 'pp. 94–95'],
    ['add', 'Methods of Addition', 'pp. 96–99'],
    ['sub', 'Methods of Subtraction', 'pp. 100–105'],
    ['around', 'Mathematics Around Us', 'p. 106'],
    ['think', 'Thinking Aloud', 'p. 107'],
    ['learnt', 'What Have I Learnt?', 'pp. 108–109'],
  ]),
  chapter(8, 'Picture Graphs', 'pp. 110–119', [
    ['opener', 'Chapter Opener', 'pp. 110–111'],
    ['graphs', 'Making and Reading Picture Graphs', 'pp. 112–115'],
    ['around', 'Mathematics Around Us', 'p. 116'],
    ['think', 'Thinking Aloud', 'pp. 117–118'],
    ['learnt', 'What Have I Learnt?', 'p. 119'],
  ]),
  chapter(9, 'Numbers to 100', 'pp. 120–139', [
    ['opener', 'Chapter Opener', 'pp. 120–121'],
    ['count', 'Counting to 100', 'pp. 122–127'],
    ['patterns', 'Number Patterns', 'pp. 128–130'],
    ['compare', 'Comparing and Ordering Numbers', 'pp. 131–137'],
    ['around', 'Mathematics Around Us', 'p. 138'],
    ['think', 'Thinking Aloud', 'p. 138'],
    ['learnt', 'What Have I Learnt?', 'p. 139'],
  ]),
]

const [C7, C8, C9] = TB_CHAPTERS_3

const face = (name: string, k: number): Person => {
  const girls = ['Anna', 'Siti', 'Leila', 'Xinyi']
  const shirt = ['#3d7be0', '#e8423f', '#4fc35a', '#a565f0', '#ff9a2e']
  return girls.includes(name) ? { sprite: 'jessie', name, pal: { B: shirt[k % 5] } } : { sprite: 'ravi', name, pal: { W: shirt[(k + 2) % 5] } }
}

// ===========================================================================
// Chapter 7: Addition and Subtraction (TB pp. 94–109)
// ===========================================================================

const c7: Deck[] = [
  section(C7, 'opener', 'Eggs in a bowl and a tray, cherries on a plate: addition and subtraction stories within 20.', { scene: 'kitchen', sprites: ['egg', 'egg', 'cherry'] }, [
    s('story', 'Stories in the kitchen', 'TB pp. 94–95', () => (
      <Story
        scene="kitchen"
        cast={[{ who: 'jessie', x: 16 }, { who: 'ravi', x: 78, flip: true }]}
        lines={[
          { who: 'jessie', text: 'There are *5* eggs in the bowl. There are *8* eggs in the tray.', show: row(<><SpriteRow name="egg" n={5} size={2.2} /><SpriteRow name="egg" n={8} size={2.2} /></>) },
          { who: 'ravi', text: 'There are *13* eggs altogether! 8 + 5 = 13.', show: eq('8 + 5 = 13') },
          { who: 'jessie', text: 'How many cherries are left on my plate? Can you make other addition and subtraction stories?' },
        ]}
      />
    )),
  ], 10),
  section(C7, 'add', 'Add by making 10 first, and add the ones first.', { scene: 'kitchen', sprites: ['egg', 'cupcake'] }, [
    s('make10', 'Make 10 first: 8 + 5', 'TB p. 96', () => <MethodSteps a={8} b={5} method="make10" text="There are 8 eggs in a tray and 5 eggs in a bowl. How many eggs are there altogether?" />, ['8 + 2 = 10, 10 + 3 = 13. Split 5 into 2 and 3.']),
    s('ones', 'Add the ones first: 12 + 3', 'TB p. 98', () => <MethodSteps a={12} b={3} method="addOnes" text="There are 12 muffins in a tray and 3 muffins on a plate. How many muffins are there in total?" />, ['12 = 10 + 2. 2 + 3 = 5, 10 + 5 = 15.']),
    s('teach', 'Two ways to add', 'TB pp. 96–99', () => (
      <Teach
        title="Methods of addition"
        scene="sky"
        guide={{ who: 'bolt', text: 'Which way is quicker for these numbers?' }}
        cards={[
          { head: 'make 10 first', body: '8 + 5: 8 + 2 = 10, 10 + 3 = 13', visual: <BondDiagram a={2} b={3} whole={5} size={0.85} /> },
          { head: 'add the ones first', body: '12 + 3: 2 + 3 = 5, 10 + 5 = 15', visual: <BondDiagram a={10} b={2} whole={12} size={0.85} /> },
        ]}
      />
    )),
    s('more', 'More: make 10 first', 'TB pp. 96–97 · more', () => <MethodSteps method="make10" random />),
  ]),
  section(C7, 'sub', 'Subtract from the ones first, subtract from 10 first, and choose a method.', { scene: 'kitchen', sprites: ['egg', 'cupcake'] }, [
    s('ones', 'Subtract from the ones first: 13 − 2', 'TB p. 100', () => <MethodSteps a={13} b={2} method="subOnes" text="Mother has 13 eggs. She breaks 2 eggs. How many eggs are left?" />, ['13 = 10 + 3. 3 − 2 = 1, 10 + 1 = 11.']),
    s('ten', 'Subtract from 10 first: 15 − 9', 'TB p. 102', () => <MethodSteps a={15} b={9} method="sub10" text="There are 15 muffins. 9 muffins are given away. How many muffins are left?" />, ['15 = 10 + 5. 10 − 9 = 1, 1 + 5 = 6.']),
    s('teach', 'Two ways to subtract', 'TB pp. 100–103', () => (
      <Teach
        title="Methods of subtraction"
        scene="sky"
        guide={{ who: 'pip', text: 'Not enough ones? Take from the 10!' }}
        cards={[
          { head: 'from the ones first', body: '13 − 2: 3 − 2 = 1, 10 + 1 = 11', visual: <BondDiagram a={10} b={3} whole={13} size={0.85} /> },
          { head: 'from 10 first', body: '15 − 9: 10 − 9 = 1, 1 + 5 = 6', visual: <BondDiagram a={10} b={5} whole={15} size={0.85} /> },
        ]}
      />
    )),
    s('choose', 'More: choose the method', 'TB pp. 100–105 · more', () => <MethodSteps method="sub10" choose />, ['Switch methods with the buttons; each gives new numbers that suit it.']),
  ]),
  section(C7, 'around', 'Uncle Lim’s tour bus picks up and drops off passengers.', { scene: 'park', sprites: ['bus', 'ravi'] }, [
    s('bus', 'The tour bus', 'TB p. 106', () => <StepCounter start={20} sprite="ravi" place="Changi Airport: 20 passengers" title={<>Uncle Lim picks up 20 passengers at Changi Airport. At Hotel A he drops off 5 and picks up 2. <b>How many are in the bus when he leaves Hotel A?</b></>} steps={[{ label: 'drop off 5 at Hotel A', delta: -5 }, { label: 'pick up 2 at Hotel A', delta: 2 }]} />, ['20 − 5 = 15, 15 + 2 = 17.']),
  ]),
  section(C7, 'think', 'The movie queue, and what is wrong with 20 − 0 = 2.', { scene: 'class', sprites: ['jessie', 'ravi'] }, [
    s('queue', 'The movie queue', 'TB p. 107', () => <MethodSteps a={8} b={7} method="make10" text="7 people leave the queue. 8 people remain. How many people were in the queue at first?" />, ['The people who stay and the people who leave make the queue at first: 8 + 7 = 15.']),
    s('wrong', '20 − 0 = 2?', 'TB p. 107', () => (
      <ClaimVote
        prompt={<>Anna’s sister writes <b>20 − 0 = 2</b>. How can Anna explain that it is wrong?</>}
        visual={eq('20 − 0 = 2 ?')}
        claims={[
          { who: 'jessie', text: 'Taking away 0 takes nothing away. 20 − 0 = 20.', right: true },
          { who: 'ravi', text: 'It is correct: the 0 just disappears.', right: false },
          { who: 'bolt', text: 'If I have 20 sweets and eat 0, I still have 20.', right: true },
        ]}
        why="20 − 0 = 20. Subtracting 0 leaves the number the same."
      />
    )),
  ]),
  section(C7, 'learnt', 'The four methods: a summary and a quick review.', { scene: 'space', sprites: ['trophy', 'star'] }, [
    s('learnt', 'What Have I Learnt?', 'TB pp. 108–109', () => (
      <Teach
        title="What have I learnt?"
        scene="sky"
        guide={{ who: 'bolt', text: 'How do you decide which method to use?' }}
        cards={[
          { head: 'make 10 first', body: '6 + 8 = 14: 8 + 2 = 10, 10 + 4 = 14', visual: eq('6 + 8 = 14') },
          { head: 'add the ones first', body: '15 + 3 = 18: 5 + 3 = 8, 10 + 8 = 18', visual: eq('15 + 3 = 18') },
          { head: 'from the ones first', body: '17 − 2 = 15: 7 − 2 = 5, 10 + 5 = 15', visual: eq('17 − 2 = 15') },
          { head: 'from 10 first', body: '14 − 8 = 6: 10 − 8 = 2, 4 + 2 = 6', visual: eq('14 − 8 = 6') },
        ]}
      />
    )),
    s('review', 'Review', 'TB pp. 108–109 · review', () => (
      <Quiz
        title="review"
        qs={[
          { prompt: '9 + 6 = ?', visual: eq('9 + 6'), options: [14, 15, 16], answer: 15 },
          { prompt: '14 + 4 = ?', visual: eq('14 + 4'), options: [17, 18, 19], answer: 18 },
          { prompt: '19 − 6 = ?', visual: eq('19 − 6'), options: [12, 13, 14], answer: 13 },
          { prompt: '12 − 7 = ?', visual: eq('12 − 7'), options: [4, 5, 6], answer: 5 },
        ]}
      />
    )),
  ]),
]

const c7Tries: Deck[] = [
  letsTry(C7, 1, 'add', '97', 'Make 10 first', { scene: 'kitchen', sprites: ['cherry', 'cherry'] },
    [s('a', 'Let’s Try 1: 7 + 9', 'TB p. 97', () => <MethodSteps a={7} b={9} method="make10" text="There are 7 cherries on a plate. Mother puts 9 more cherries on the plate. How many cherries does Mother have in total?" />, ['Can you make 10 in another way? Press “make 10 another way”: 9 + 1 = 10, 10 + 6 = 16.'])],
    [s('m1', '6 + 8', 'more', () => <MethodSteps a={6} b={8} method="make10" />), s('m2', '9 + 4', 'more', () => <MethodSteps a={9} b={4} method="make10" />)]),
  letsTry(C7, 2, 'add', '99', 'Add the ones first', { scene: 'kitchen', sprites: ['apple', 'apple'] },
    [s('a', 'Let’s Try 2: 13 + 4', 'TB p. 99', () => <MethodSteps a={13} b={4} method="addOnes" text="Mother has 13 green apples. She also has 4 red apples. How many apples does Mother have altogether?" />)],
    [s('m1', '14 + 5', 'more', () => <MethodSteps a={14} b={5} method="addOnes" />), s('m2', '11 + 7', 'more', () => <MethodSteps a={11} b={7} method="addOnes" />)]),
  letsTry(C7, 3, 'sub', '101', 'Subtract from the ones first', { scene: 'kitchen', sprites: ['cherry', 'cherry'] },
    [s('a', 'Let’s Try 3: 16 − 4', 'TB p. 101', () => <MethodSteps a={16} b={4} method="subOnes" text="There are 16 cherries. Xinyi eats 4 cherries. How many cherries are left?" />)],
    [s('m1', '18 − 5', 'more', () => <MethodSteps a={18} b={5} method="subOnes" />), s('m2', '17 − 3', 'more', () => <MethodSteps a={17} b={3} method="subOnes" />)]),
  letsTry(C7, 4, 'sub', '103', 'Subtract from 10 first', { scene: 'kitchen', sprites: ['apple', 'apple'] },
    [s('a', 'Let’s Try 4: 13 − 6', 'TB p. 103', () => <MethodSteps a={13} b={6} method="sub10" text="There are 13 red and green apples. There are 6 green apples. How many red apples are there?" />)],
    [s('m1', '12 − 9', 'more', () => <MethodSteps a={12} b={9} method="sub10" />), s('m2', '16 − 8', 'more', () => <MethodSteps a={16} b={8} method="sub10" />)]),
  letsTry(C7, 5, 'sub', '104', 'Who is correct?', { scene: 'class', sprites: ['jessie', 'ravi'] },
    [s('a', 'Let’s Try 5: 11 + 8', 'TB p. 104', () => (
      <ClaimVote
        prompt={<>11 + 8 = ? <b>Who is correct?</b></>}
        visual={eq('11 + 8 = 19')}
        claims={[
          { who: 'jessie', text: 'Siti: I only use addition to find the answer.', right: true },
          { who: 'ravi', text: 'Raju: I use both addition and subtraction to find the answer.', right: true },
        ]}
        why="Both work! Add the ones first: 1 + 8 = 9, 10 + 9 = 19. Or: 11 + 9 = 20, 20 − 1 = 19."
      />
    ))],
    [s('m1', 'add the ones first', 'more', () => <MethodSteps a={11} b={8} method="addOnes" />)]),
  letsTry(C7, 6, 'sub', '105', 'Which is faster?', { scene: 'kitchen', sprites: ['bread', 'bread'] },
    [s('a', 'Let’s Try 6: 14 − 8', 'TB p. 105', () => (
      <ClaimVote
        prompt={<>There are 14 slices of bread. Mother uses 8 to make pudding. <b>Which method is the faster way to find how many are left?</b></>}
        visual={<SpriteRow name="bread" n={14} size={1.8} wrap />}
        claims={[
          { who: 'jessie', text: 'Xinyi: Count back 8 from 14.', right: false },
          { who: 'ravi', text: 'Ken: Subtract from 10 first.', right: true },
        ]}
        why="Both give 6, but subtracting from 10 is faster: 10 − 8 = 2, 2 + 4 = 6. Counting back 8 steps is slow."
      />
    )), s('b', 'Let’s Try 6: subtract from 10', 'TB p. 105', () => <MethodSteps a={14} b={8} method="sub10" />)],
    [s('m1', '15 − 7', 'more', () => <MethodSteps a={15} b={7} method="sub10" />)]),
]

const c7Tools: Deck[] = [
  tool(C7, 'methods', 'All four methods', 'Choose a method; new numbers that suit it every time.', 'add', 'kitchen', ['egg'], () => <MethodSteps method="make10" choose />),
  tool(C7, 'make10', 'Make 10 first', 'Random sums like 8 + 5, step by step.', 'add', 'kitchen', ['egg'], () => <MethodSteps method="make10" random />),
  tool(C7, 'addones', 'Add the ones first', 'Random sums like 12 + 3.', 'add', 'kitchen', ['cupcake'], () => <MethodSteps method="addOnes" random />),
  tool(C7, 'subones', 'Subtract from the ones', 'Random subtractions like 13 − 2.', 'sub', 'kitchen', ['cherry'], () => <MethodSteps method="subOnes" random />),
  tool(C7, 'sub10', 'Subtract from 10', 'Random subtractions like 15 − 9.', 'sub', 'kitchen', ['apple'], () => <MethodSteps method="sub10" random />),
  tool(C7, 'bus', 'Bus trip', 'Pick up and drop off passengers, then predict.', 'around', 'park', ['bus'], () => <StepCounter start={rand(12, 18)} sprite="ravi" place="First stop" title={<>The bus picks up and drops off passengers. <b>How many are on the bus at the end?</b></>} steps={[{ label: 'drop off 4', delta: -4 }, { label: 'pick up 3', delta: 3 }, { label: 'drop off 2', delta: -2 }]} />),
]

// ===========================================================================
// Chapter 8: Picture Graphs (TB pp. 110–119)
// ===========================================================================

const SPORTS: Graph = {
  title: 'Our Favourite Sports',
  icon: 'soccer',
  per: 'pupil',
  cats: [
    { label: 'Table Tennis', n: 4, icon: 'pingpong' },
    { label: 'Badminton', n: 8, icon: 'shuttle' },
    { label: 'Soccer', n: 11, icon: 'soccer' },
    { label: 'Basketball', n: 8, icon: 'basketball' },
  ],
}
const TRANSPORT: Graph = { title: 'Transport to School', icon: 'smiley', per: 'pupil', horizontal: true, cats: [{ label: 'Car', n: 7 }, { label: 'Walk', n: 10 }, { label: 'School bus', n: 8 }] }
const BISCUITS: Graph = { title: 'Number of Biscuits', icon: 'biscuit', per: 'biscuit', cats: ['Hassan', 'Leila', 'Ken', 'Xinyi'].map((n, k) => ({ label: n, n: [6, 5, 4, 9][k], face: face(n, k) })) }
const HOBBIES: Graph = { title: 'Favourite Hobbies', icon: 'star', per: 'pupil', horizontal: true, cats: [{ label: 'Reading', n: 6 }, { label: 'Drawing', n: 4 }, { label: 'Dancing', n: 2 }, { label: 'Cycling', n: 4 }] }
const QUIZ: Graph = { title: 'Mathematics Quiz', icon: 'star', per: 'star', cats: ['A', 'B', 'C', 'D'].map((l, k) => ({ label: `Group ${l}`, n: [4, 4, 5, 6][k] })) }
const BOOKS: Graph = { title: 'Number of Story Books Read', icon: 'book', per: 'book', horizontal: true, cats: ['Anna', 'Leila', 'Hassan', 'Ken'].map((n, k) => ({ label: n, n: [7, 9, 7, 2][k], face: face(n, k) })) }
const SITI_FARM: Graph = { title: 'Siti’s Picture Graph', icon: 'hen', per: 'animal', horizontal: true, cats: [{ label: 'Chicken', n: 4, icon: 'hen' }, { label: 'Duck', n: 5, icon: 'duck' }, { label: 'Cow', n: 3, icon: 'cow' }] }
const ANNA_FARM: Graph = { title: 'Anna’s Picture Graph', icon: 'hen', per: 'animal', horizontal: true, cats: [{ label: 'Chicken', n: 4, icon: 'hen' }, { label: 'Duck', n: 6, icon: 'duck' }, { label: 'Cow', n: 2, icon: 'cow' }] }

const q = (ask: string, options: (string | number)[], answer: string | number): GraphQ => ({ ask, options, answer })

/** A random graph with questions, for the toolkit. Press R for another. */
function randomGraph(): { graph: Graph; qs: GraphQ[] } {
  const sets = [
    { title: 'Favourite Fruits', icon: 'apple' as const, per: 'pupil', labels: ['Apple', 'Banana', 'Orange', 'Grapes'] },
    { title: 'Pets We Have', icon: 'smiley' as const, per: 'pupil', labels: ['Dog', 'Cat', 'Fish', 'Rabbit'] },
    { title: 'Stickers Collected', icon: 'star' as const, per: 'sticker', labels: ['Mei', 'Ravi', 'Tim', 'Sara'] },
  ]
  const set = sets[rand(0, sets.length - 1)]
  const ns = shuffle([2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 4)
  const cats = set.labels.map((label, i) => ({ label, n: ns[i] }))
  const hi = cats.reduce((a, b) => (b.n > a.n ? b : a))
  const lo = cats.reduce((a, b) => (b.n < a.n ? b : a))
  const total = ns.reduce((a, b) => a + b, 0)
  const labels = shuffle(set.labels)
  return {
    graph: { title: set.title, icon: set.icon, per: set.per, horizontal: Math.random() < 0.5, cats },
    qs: [
      q('Which has the greatest number?', labels, hi.label),
      q('Which has the smallest number?', labels, lo.label),
      q(`How many more for ${hi.label} than for ${lo.label}?`, shuffle([hi.n - lo.n, hi.n - lo.n + 1, Math.max(1, hi.n - lo.n - 1)].filter((v, i, a) => a.indexOf(v) === i)), hi.n - lo.n),
      q('How many altogether?', shuffle([total, total + 1, total - 2]), total),
    ],
  }
}

const c8: Deck[] = [
  section(C8, 'opener', 'Which sport is liked by most pupils in the class? What is your favourite sport?', { scene: 'park', sprites: ['soccer', 'basketball', 'shuttle'] }, [
    s('story', 'Our favourite sports', 'TB pp. 110–111', () => (
      <Story
        scene="park"
        cast={[{ who: 'ravi', x: 16 }, { who: 'jessie', x: 78, flip: true }]}
        lines={[
          { who: 'ravi', text: 'Which sport is liked by *most* pupils in the class?', show: row(<><Sprite name="soccer" size={3} /><Sprite name="basketball" size={3} /><Sprite name="shuttle" size={3} /><Sprite name="pingpong" size={2.4} /></>) },
          { who: 'jessie', text: 'Let’s ask everyone and make a *picture graph*. What is your favourite sport?' },
        ]}
      />
    )),
    s('make', 'Make a picture graph', 'TB p. 111 · more', () => <GraphBuild kinds={[{ sprite: 'butterfly', n: 5 }, { sprite: 'ladybug', n: 3 }, { sprite: 'bee', n: 6 }, { sprite: 'flower', n: 4 }]} />, ['Count each kind of thing in the garden, then build the graph.']),
  ], 10),
  section(C8, 'graphs', 'The title and the scale; greatest, smallest, the same, how many more and fewer.', { scene: 'class', sprites: ['smiley', 'smiley', 'smiley'] }, [
    s('sports', 'Our favourite sports', 'TB p. 112', () => <PictureGraph graph={SPORTS} intro="The title tells us what the picture graph is about." questions={[q('Which sport is liked by the greatest number of pupils?', ['Table Tennis', 'Badminton', 'Soccer', 'Basketball'], 'Soccer'), q('Which sport is liked by the smallest number?', ['Table Tennis', 'Badminton', 'Soccer', 'Basketball'], 'Table Tennis'), q('Which two sports are liked by the same number?', ['Badminton and Basketball', 'Soccer and Badminton', 'Table Tennis and Soccer'], 'Badminton and Basketball')]} />),
    s('transport', 'Transport to school', 'TB p. 113', () => <PictureGraph graph={TRANSPORT} intro="The scale tells us what each picture stands for." questions={[q('How many pupils walk to school?', [8, 10, 7], 10), q('How do most pupils go to school?', ['Car', 'Walk', 'School bus'], 'Walk'), q('How do the least number of pupils go to school?', ['Car', 'Walk', 'School bus'], 'Car'), q('How many more pupils walk than go by car?', [2, 3, 4], 3), q('How many fewer go by car than by school bus?', [1, 2, 3], 1), q('How many pupils are there in the class?', [24, 25, 26], 25)]} />, ['“Most” means greatest number. “Least” means smallest number.']),
    s('make', 'More: make your own graph', 'TB pp. 112–115 · more', () => <GraphBuild random />),
  ]),
  section(C8, 'around', 'Stars for the Mathematics Quiz: what can you tell from the graph?', { scene: 'class', sprites: ['star', 'star', 'star'] }, [
    s('quiz', 'The quiz stars', 'TB p. 116', () => <PictureGraph graph={QUIZ} bonus={{ cat: 0, label: 'Group A answered correctly: +1 star' }} intro="Press the pink button first: Group A gets 1 more star." questions={[q('Which group has the most stars?', ['Group A', 'Group B', 'Group C', 'Group D'], 'Group D'), q('How many stars does Group A have now?', [4, 5, 6], 5), q('Which two groups have the same number now?', ['A and C', 'A and B', 'B and D'], 'A and C'), q('Which group has the fewest stars?', ['Group A', 'Group B', 'Group C'], 'Group B')]} />),
  ]),
  section(C8, 'think', 'Whose sweets are whose? Whose farm graph is correct?', { scene: 'farm', sprites: ['hen', 'duck', 'cow'] }, [
    s('sweets', 'Number of sweets', 'TB p. 117', () => (
      <SweetsPuzzle
        counts={[5, 8, 9, 7, 6]}
        known={{ index: 1, name: 'Anna', face: face('Anna', 0) }}
        names={[
          { name: 'Leila', index: 0, face: face('Leila', 1) },
          { name: 'Ken', index: 2, face: face('Ken', 2) },
          { name: 'Siti', index: 3, face: face('Siti', 3) },
          { name: 'Hassan', index: 4, face: face('Hassan', 4) },
        ]}
        answer={8}
        clues={['Siti has 1 fewer sweet than Anna.', 'Hassan has 1 more sweet than Leila.', 'Ken has the most number of sweets.', 'Leila has the least number of sweets.']}
      />
    ), ['Ken: most (9). Leila: least (5). Hassan: 1 more than Leila (6). Siti is left: 7. Anna has 1 more than Siti: 8.']),
    s('farm', 'Whose picture graph is correct?', 'TB p. 118', () => (
      <ClaimVote
        prompt={<>There are 2 more ducks than chickens. There are 2 fewer cows than chickens. <b>Whose picture graph is correct?</b></>}
        visual={row(<><GraphView g={SITI_FARM} size={1.3} /><GraphView g={ANNA_FARM} size={1.3} /></>)}
        claims={[
          { who: 'jessie', text: 'Siti’s graph is correct.', right: false },
          { who: 'bolt', text: 'Anna’s graph is correct.', right: true },
        ]}
        why="Anna’s: 4 chickens, 6 ducks (2 more), 2 cows (2 fewer). 12 animals in all."
      />
    )),
    s('farm-total', 'How many animals?', 'TB p. 118', () => <Quiz qs={[{ prompt: 'How many animals are there on the farm?', visual: <GraphView g={ANNA_FARM} size={1.3} />, options: [11, 12, 13], answer: 12 }]} />),
  ]),
  section(C8, 'learnt', 'Reading a picture graph: title, scale, most, least, more, fewer, the same.', { scene: 'space', sprites: ['trophy', 'book'] }, [
    s('books', 'Number of story books read', 'TB p. 119', () => <PictureGraph graph={BOOKS} questions={[q('Who reads the most books?', ['Anna', 'Leila', 'Hassan', 'Ken'], 'Leila'), q('Who reads the least books?', ['Anna', 'Leila', 'Hassan', 'Ken'], 'Ken'), q('How many more books does Hassan read than Ken?', [4, 5, 6], 5), q('How many fewer books does Ken read than Anna?', [5, 6, 7], 5), q('Who reads the same number of books as Hassan?', ['Anna', 'Leila', 'Ken'], 'Anna')]} />),
  ]),
]

const c8Tries: Deck[] = [
  letsTry(C8, 1, 'graphs', '114', 'Number of biscuits', { scene: 'class', sprites: ['biscuit', 'biscuit'] },
    [s('a', 'Let’s Try 1', 'TB p. 114', () => <PictureGraph graph={BISCUITS} questions={[q('(a) Who eats the most biscuits?', ['Hassan', 'Leila', 'Ken', 'Xinyi'], 'Xinyi'), q('(b) Who eats the least biscuits?', ['Hassan', 'Leila', 'Ken', 'Xinyi'], 'Ken'), q('(c) Xinyi eats how many more biscuits than Leila?', [3, 4, 5], 4), q('(d) Ken eats how many fewer biscuits than Hassan?', [1, 2, 3], 2), q('(e) How many biscuits altogether?', [23, 24, 25], 24)]} />)],
    [s('m1', 'a new graph', 'more', () => { const r = randomGraph(); return <PictureGraph graph={r.graph} questions={r.qs} /> })]),
  letsTry(C8, 2, 'graphs', '115', 'Favourite hobbies', { scene: 'class', sprites: ['star', 'star'] },
    [s('a', 'Let’s Try 2', 'TB p. 115', () => <PictureGraph graph={HOBBIES} questions={[q('(a) Which hobby has the greatest number?', ['Reading', 'Drawing', 'Dancing', 'Cycling'], 'Reading'), q('(b) Which has the smallest number?', ['Reading', 'Drawing', 'Dancing', 'Cycling'], 'Dancing'), q('(c) How many fewer pupils like dancing than drawing?', [1, 2, 3], 2), q('(d) How many more like reading than cycling?', [1, 2, 3], 2), q('(e) Which two have the same number?', ['Drawing and Cycling', 'Reading and Drawing', 'Dancing and Cycling'], 'Drawing and Cycling'), q('(f) How many pupils in all?', [15, 16, 17], 16)]} />)],
    [s('m1', 'make a graph', 'more', () => <GraphBuild random />)]),
]

const c8Tools: Deck[] = [
  tool(C8, 'graphbuild', 'Make a picture graph', 'Count things in a picture and build the graph.', 'graphs', 'garden', ['bee', 'flower'], () => <GraphBuild random />),
  tool(C8, 'graphread', 'Read a picture graph', 'A random graph with questions. Press R for another.', 'graphs', 'class', ['smiley', 'star'], () => { const r = randomGraph(); return <PictureGraph graph={r.graph} questions={r.qs} /> }),
  tool(C8, 'sweets', 'Sweets puzzle', 'Use the clues to name each column.', 'think', 'class', ['sweet', 'sweet'], () => (
    <SweetsPuzzle counts={[5, 8, 9, 7, 6]} known={{ index: 1, name: 'Anna', face: face('Anna', 0) }} names={[{ name: 'Leila', index: 0, face: face('Leila', 1) }, { name: 'Ken', index: 2, face: face('Ken', 2) }, { name: 'Siti', index: 3, face: face('Siti', 3) }, { name: 'Hassan', index: 4, face: face('Hassan', 4) }]} answer={8} clues={['Siti has 1 fewer sweet than Anna.', 'Hassan has 1 more sweet than Leila.', 'Ken has the most number of sweets.', 'Leila has the least number of sweets.']} />
  )),
]

// ===========================================================================
// Chapter 9: Numbers to 100 (TB pp. 120–139)
// ===========================================================================

const seqs = {
  a: [10, 20, 30, 40, 50, 60, 70],
  b: [4, 6, 8, 10, 12, 14, 16, 18, 20, 22],
  c: [55, 57, 59, 61, 63, 65, 67, 69, 71],
  d: [11, 21, 31, 41, 51, 61, 71, 81, 91],
  e: [57, 56, 55, 54, 53, 52, 51, 50, 49],
  f: [100, 90, 80, 70, 60, 50, 40],
  g: [86, 76, 66, 56, 46, 36, 26, 16, 6],
  h: [29, 27, 25, 23, 21, 19, 17, 15],
}

const randomSeq = () => {
  const step = [1, 2, 5, 10, -1, -2, -10][rand(0, 6)]
  const len = 8
  const start = step > 0 ? rand(1, 100 - step * (len - 1)) : rand(-step * (len - 1) + 1, 100)
  const seq = [...Array(len)].map((_, i) => start + i * step)
  return <SeqFill seq={seq} hidden={[1, 4, 6]} />
}

const c9: Deck[] = [
  section(C9, 'opener', 'Mangoes, mangosteens and oranges at the market: 20 and 3 make 23.', { scene: 'market', sprites: ['mangosteen', 'orange', 'mango'] }, [
    s('market', 'At the fruit stall', 'TB pp. 120–121', () => (
      <Story
        scene="market"
        cast={[{ who: 'jessie', x: 16 }, { who: 'ravi', x: 78, flip: true }]}
        lines={[
          { who: 'ravi', text: 'Each tray has *10* mangosteens. 10, 20, 30, 40, 50: *50* mangosteens!', show: <SpriteRow name="mangosteen" n={10} size={2} /> },
          { who: 'jessie', text: 'A box of *20* oranges and *3* more: 20 and 3 make *23*. There are 23 oranges.', show: row(<><div className="lx-pack">20 oranges</div><SpriteRow name="orange" n={3} size={2.4} /></>) },
          { who: 'ravi', text: 'There are *22* pears and *24* peaches. There are more peaches than pears. What can we count?' },
        ]}
      />
    )),
    s('oranges', 'Count the oranges', 'TB p. 120', () => <CountTens sprite="orange" n={23} pack="10 oranges" />),
  ], 10),
  section(C9, 'count', 'Count in tens to 100, then make tens and count on: tens and ones.', { scene: 'market', sprites: ['egg', 'peach', 'cube'] }, [
    s('tens', 'Let’s count in tens', 'TB pp. 122–123', () => <TensGallery />, ['10 ten, 20 twenty … 100 one hundred: 1 hundred, 0 tens, 0 ones.']),
    s('apples', 'Make tens and count on', 'TB p. 124', () => <CountTens sprite="apple" n={21} pack="10 apples" />, ['20 and 1 make 21.']),
    s('eggs', '36 eggs', 'TB p. 125', () => <CountTens sprite="egg" n={36} pack="10 eggs" />, ['3 tens 6 ones. Thirty-six. 30 and 6 make 36.']),
    s('cubes', '54 cubes', 'TB p. 127', () => <CountTens sprite="cube" n={54} rods />, ['5 tens 4 ones. Fifty-four.']),
    s('more', 'More: tens and ones', 'TB pp. 124–127 · more', () => <CountTens random />),
  ]),
  section(C9, 'patterns', 'The hundred chart: 1 more, 1 less, 10 more, 10 less, 2 more, 2 less.', { scene: 'sky', sprites: ['star'] }, [
    s('chart', 'The hundred chart', 'TB pp. 128–129', () => <HundredChart />, ['Count in ones: 1, 2, 3… or in tens: 10, 20, 30…']),
    s('facts', 'More and less', 'TB pp. 129–130', () => (
      <Teach
        title="Patterns on the hundred chart"
        scene="sky"
        guide={{ who: 'pip', text: 'Across: 1 more. Down: 10 more!' }}
        cards={[
          { head: '1 more, 1 less', body: '1 more than 99 is 100. 1 less than 94 is 93.', visual: row([93, 94, 99, 100].map((n) => <NumCard key={n} n={n} size={3} />)) },
          { head: '10 more, 10 less', body: '10 more than 63 is 73. 10 less than 43 is 33.', visual: row([33, 43, 63, 73].map((n) => <NumCard key={n} n={n} size={3} />)) },
          { head: '2 more, 2 less', body: '2 more than 10 is 12. 2 less than 14 is 12.', visual: row([10, 12, 14].map((n) => <NumCard key={n} n={n} size={3} />)) },
        ]}
      />
    )),
    s('fives', 'More: count in fives', 'TB p. 130 · more', () => <SeqFill seq={[5, 10, 15, 20, 25, 30, 35, 40, 45]} hidden={[2, 5, 8]} />),
  ]),
  section(C9, 'compare', 'Compare by subtracting; compare tens, then ones; greatest, smallest and order.', { scene: 'toyshop', sprites: ['cube', 'cube', 'cube'] }, [
    s('children', 'Compare by subtracting', 'TB p. 131', () => <MoreFewer a={{ sprite: 'ravi', n: 8 }} b={{ sprite: 'teddy', n: 5 }} names={['children', 'toys']} />, ['8 − 5 = 3. There are 3 more children than toys.']),
    s('kiwis', 'How many fewer?', 'TB p. 132', () => <MoreFewer a={{ sprite: 'kiwi', n: 14 }} b={{ sprite: 'cherry', n: 19 }} names={['kiwifruits', 'strawberries']} />, ['19 − 14 = 5. There are 5 fewer kiwifruits than strawberries.']),
    s('29-45', 'Compare the tens', 'TB p. 133', () => <CompareNumbers a={29} b={45} rel="greater" max={100} />, ['4 tens is greater than 2 tens: 45 is greater than 29.']),
    s('32-37', 'Same tens: compare the ones', 'TB p. 134', () => <CompareNumbers a={32} b={37} rel="smaller" max={100} />, ['Both have 3 tens. 2 ones is smaller than 7 ones.']),
    s('order1', 'Greatest, smallest, in order', 'TB p. 135', () => <OrderNumbers numbers={[54, 89, 36]} begin="greatest" />, ['3 tens is smaller than 5 tens and 8 tens.']),
    s('order2', 'When the tens are the same', 'TB p. 136', () => <OrderNumbers numbers={[57, 52, 55]} begin="smallest" />, ['Do you compare the tens or the ones first?']),
  ]),
  section(C9, 'around', 'Birthday candles: big candles for tens, small candles for ones.', { scene: 'kitchen', sprites: ['candle', 'candlesm', 'candle'] }, [
    s('story', 'Kim’s father’s birthday', 'TB p. 138', () => (
      <Story
        scene="kitchen"
        cast={[{ who: 'jessie', x: 16 }, { who: 'ravi', x: 78, flip: true }]}
        lines={[
          { who: 'jessie', text: 'Kim puts *4* big candles and *3* small candles on her father’s birthday cake.', show: row(<><SpriteRow name="candle" n={4} size={3} /><SpriteRow name="candlesm" n={3} size={2} /></>) },
          { who: 'ravi', text: 'What do the big candles and the small candles stand for?' },
          { who: 'jessie', text: 'Each big candle is *10* years and each small candle is *1* year. 40 and 3 make *43*. Kim’s father is 43!' },
        ]}
      />
    )),
    s('grandma', 'Grandmother is 76', 'TB p. 138', () => <Candles age={76} who="Kim’s grandmother" />, ['7 big candles and 6 small candles.']),
  ]),
  section(C9, 'think', 'Make 3 number patterns from the calendar and explain them.', { scene: 'class', sprites: ['block'] }, [
    s('calendar', 'Patterns in a calendar', 'TB p. 138', () => <CalendarPatterns />, ['Across a row: 1 more. Down a column: 7 more. A slant: 8 more or 6 more.']),
  ]),
  section(C9, 'learnt', 'Counting to 100 in tens, tens and ones, comparing and ordering: a summary and a quick review.', { scene: 'space', sprites: ['trophy', 'star'] }, [
    s('learnt', 'What Have I Learnt?', 'TB p. 139', () => (
      <Teach
        title="What have I learnt?"
        scene="sky"
        guide={{ who: 'bolt', text: 'Compare the tens first!' }}
        cards={[
          { head: 'count to 100', body: '10, 20, 30 … 100', visual: <Rods n={30} /> },
          { head: 'make tens', body: '89 = 8 tens 9 ones. 80 and 9 make 89.', visual: eq('89') },
          { head: 'compare', body: '45 is greater than 29: 4 tens > 2 tens.', visual: row(<><NumCard n={45} size={3.6} /><NumCard n={29} size={3.6} /></>) },
        ]}
      />
    )),
    s('review', 'Review', 'TB p. 139 · review', () => (
      <Quiz
        title="review"
        qs={[
          { prompt: '6 tens 3 ones is…', visual: <Rods n={63} />, options: [36, 63, 603], answer: 63 },
          { prompt: '10 more than 47 is…', visual: <NumCard n={47} size={6} />, options: [48, 57, 37], answer: 57 },
          { prompt: 'Which is the greatest?', visual: row([58, 85, 80].map((n) => <NumCard key={n} n={n} size={4} />)), options: [58, 85, 80], answer: 85 },
          { prompt: 'What comes next? 30, 35, 40, …', visual: eq('30, 35, 40, ?'), options: [41, 45, 50], answer: 45 },
        ]}
      />
    )),
  ]),
]

const c9Tries: Deck[] = [
  letsTry(C9, 1, 'count', '124', 'Mangosteens', { scene: 'market', sprites: ['mangosteen', 'mangosteen'] },
    [s('a', 'Let’s Try 1', 'TB p. 124', () => <CountTens sprite="mangosteen" n={26} pack="10 mangosteens" />)],
    [s('m1', 'peaches', 'more', () => <CountTens sprite="peach" n={34} pack="10 peaches" />), s('m2', 'eggs', 'more', () => <CountTens sprite="egg" n={41} pack="10 eggs" />)]),
  letsTry(C9, 2, 'count', '126', 'Peaches', { scene: 'market', sprites: ['peach', 'peach'] },
    [s('a', 'Let’s Try 2', 'TB p. 126', () => <CountTens sprite="peach" n={47} pack="10 peaches" />, ['47 = 4 tens 7 ones. 40 and 7 make 47.'])],
    [s('m1', 'apples', 'more', () => <CountTens sprite="apple" n={62} pack="10 apples" />)]),
  letsTry(C9, 3, 'count', '127', 'Cubes', { scene: 'toyshop', sprites: ['cube', 'cube'] },
    [s('a', 'Let’s Try 3', 'TB p. 127', () => <CountTens sprite="cube" n={98} rods />, ['98 = 9 tens 8 ones. 90 and 8 make 98.'])],
    [s('m1', 'more cubes', 'more', () => <CountTens sprite="cube" n={75} rods />)]),
  letsTry(C9, 4, 'patterns', '130', 'Missing numbers', { scene: 'rail', sprites: ['bolt', 'star'] },
    Object.entries(seqs).map(([k, seq]) => s(k, `Let’s Try 4(${k})`, 'TB p. 130', () => <SeqFill seq={seq} hidden={{ a: [2, 6], b: [4, 9], c: [0, 4], d: [1, 7], e: [2, 8], f: [0, 5], g: [2, 7], h: [2, 5, 6] }[k as keyof typeof seqs]} />)),
    [s('m1', 'a new pattern', 'more', randomSeq)]),
  letsTry(C9, 5, 'compare', '131', 'How many more?', { scene: 'market', sprites: ['orange', 'pear'] },
    [s('a', 'Let’s Try 5', 'TB p. 131', () => <MoreFewer a={{ sprite: 'orange', n: 10 }} b={{ sprite: 'pear', n: 3 }} names={['oranges', 'pears']} />, ['10 − 3 = 7. There are 7 more oranges than pears.'])],
    [s('m1', 'more sets', 'more', () => <MoreFewer random />)]),
  letsTry(C9, 6, 'compare', '132', 'How many fewer?', { scene: 'market', sprites: ['mango', 'apple'] },
    [s('a', 'Let’s Try 6', 'TB p. 132', () => <MoreFewer a={{ sprite: 'mango', n: 8 }} b={{ sprite: 'apple', n: 17 }} names={['mangoes', 'apples']} />, ['17 − 8 = 9. There are 9 fewer mangoes than apples.'])],
    [s('m1', 'more sets', 'more', () => <MoreFewer random />)]),
  letsTry(C9, 7, 'compare', '133', 'Compare 53 and 49', { scene: 'paper', sprites: ['cube'] },
    [s('a', 'Let’s Try 7: greater', 'TB p. 133', () => <CompareNumbers a={53} b={49} rel="greater" max={100} />), s('b', 'Let’s Try 7: smaller', 'TB p. 133', () => <CompareNumbers a={53} b={49} rel="smaller" max={100} />)],
    [s('m1', 'more numbers', 'more', () => <CompareNumbers random max={99} />)]),
  letsTry(C9, 8, 'compare', '134', 'Compare 86 and 89', { scene: 'paper', sprites: ['cube'] },
    [s('a', 'Let’s Try 8: smaller', 'TB p. 134', () => <CompareNumbers a={86} b={89} rel="smaller" max={100} />), s('b', 'Let’s Try 8: greater', 'TB p. 134', () => <CompareNumbers a={86} b={89} rel="greater" max={100} />)],
    [s('m1', 'more numbers', 'more', () => <CompareNumbers random max={99} />)]),
  letsTry(C9, 9, 'compare', '135', 'Compare 63, 74 and 47', { scene: 'toyshop', sprites: ['star'] },
    [s('a', 'Let’s Try 9', 'TB p. 135', () => <OrderNumbers numbers={[63, 74, 47]} begin="smallest" />)],
    [s('m1', 'more numbers', 'more', () => <OrderNumbers numbers={[38, 83, 58]} begin="greatest" />)]),
  letsTry(C9, 10, 'compare', '137', 'Arrange in order', { scene: 'toyshop', sprites: ['star'] },
    [s('a', 'Let’s Try 10(a)', 'TB p. 137', () => <OrderNumbers numbers={[90, 99, 97]} begin="greatest" />), s('b', 'Let’s Try 10(b)', 'TB p. 137', () => <OrderNumbers numbers={[32, 41, 38]} begin="smallest" />)],
    [s('m1', 'more numbers', 'more', () => <OrderNumbers random max={100} />)]),
]

const c9Tools: Deck[] = [
  tool(C9, 'tens', 'Count in tens', '10 to 100 with rods and place value.', 'count', 'sky', ['cube'], () => <TensGallery />),
  tool(C9, 'counttens', 'Tens and ones', 'Random boxes of 10 and ones to count.', 'count', 'market', ['egg', 'peach'], () => <CountTens random />),
  tool(C9, 'hundred', 'Hundred chart', '1 or 10 more and less; count in 2s, 5s and 10s.', 'patterns', 'sky', ['pip'], () => <HundredChart />),
  tool(C9, 'seq', 'Number patterns', 'A random pattern to complete. Press R for another.', 'patterns', 'rail', ['bolt'], randomSeq),
  tool(C9, 'compare100', 'Compare to 100', 'Random numbers to 99 with tens and ones.', 'compare', 'paper', ['cube'], () => <CompareNumbers random max={99} />),
  tool(C9, 'order100', 'Order to 100', 'Random numbers to 100: greatest, smallest, order.', 'compare', 'toyshop', ['star'], () => <OrderNumbers random max={100} />),
  tool(C9, 'candles', 'Birthday candles', 'Tens and ones with candles. Press R for a new age.', 'around', 'kitchen', ['candle'], () => <Candles age={rand(21, 99)} who="Grandpa" />),
  tool(C9, 'calendar', 'Calendar patterns', 'Find patterns in a month.', 'think', 'class', ['block'], () => <CalendarPatterns />),
]

export const TB_DECKS_3: Deck[] = [...c7, ...c7Tries, ...c7Tools, ...c8, ...c8Tries, ...c8Tools, ...c9, ...c9Tries, ...c9Tools]
