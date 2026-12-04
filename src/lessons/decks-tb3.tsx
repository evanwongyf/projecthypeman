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
  const girls = ['Nora', 'Nurul', 'Aisha', 'Yuna']
  const shirt = ['#3d7be0', '#e8423f', '#4fc35a', '#a565f0', '#ff9a2e']
  return girls.includes(name) ? { sprite: 'jessie', name, pal: { B: shirt[k % 5] } } : { sprite: 'ravi', name, pal: { W: shirt[(k + 2) % 5] } }
}

// ===========================================================================
// Chapter 7: Addition and Subtraction (TB pp. 94–109)
// ===========================================================================

const c7: Deck[] = [
  section(C7, 'opener', 'Lemons in a jar and a crate, plums in a pot: addition and subtraction stories within 20.', { scene: 'kitchen', sprites: ['lemon', 'lemon', 'plum'] }, [
    s('story', 'Stories in the kitchen', 'TB pp. 94–95', () => (
      <Story
        scene="kitchen"
        cast={[{ who: 'jessie', x: 16 }, { who: 'ravi', x: 78, flip: true }]}
        lines={[
          { who: 'jessie', text: 'There are *5* lemons in the jar. There are *8* lemons in the crate.', show: row(<><SpriteRow name="lemon" n={5} size={2.2} /><SpriteRow name="lemon" n={8} size={2.2} /></>) },
          { who: 'ravi', text: 'There are *13* lemons altogether! 8 + 5 = 13.', show: eq('8 + 5 = 13') },
          { who: 'jessie', text: 'We use *3* lemons for juice. How many lemons are left? Can you make other addition and subtraction stories?', show: eq('13 − 3 = ?') },
        ]}
      />
    )),
  ], 10),
  section(C7, 'add', 'Add by making 10 first, and add the ones first.', { scene: 'kitchen', sprites: ['lemon', 'dumpling'] }, [
    s('make10', 'Make 10 first: 8 + 5', 'TB p. 96', () => <MethodSteps a={8} b={5} method="make10" text="There are 8 lemons in a crate and 5 lemons in a jar. How many lemons are there altogether?" />, ['8 + 2 = 10, 10 + 3 = 13. Split 5 into 2 and 3.']),
    s('ones', 'Add the ones first: 12 + 3', 'TB p. 98', () => <MethodSteps a={12} b={3} method="addOnes" text="There are 12 dumplings in a steamer and 3 dumplings in a pot. How many dumplings are there in total?" />, ['12 = 10 + 2. 2 + 3 = 5, 10 + 5 = 15.']),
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
  section(C7, 'sub', 'Subtract from the ones first, subtract from 10 first, and choose a method.', { scene: 'kitchen', sprites: ['lemon', 'dumpling'] }, [
    s('ones', 'Subtract from the ones first: 13 − 2', 'TB p. 100', () => <MethodSteps a={13} b={2} method="subOnes" text="Grandpa has 13 lemons. He uses 2 lemons to make lemonade. How many lemons are left?" />, ['13 = 10 + 3. 3 − 2 = 1, 10 + 1 = 11.']),
    s('ten', 'Subtract from 10 first: 15 − 9', 'TB p. 102', () => <MethodSteps a={15} b={9} method="sub10" text="There are 15 dumplings. 9 dumplings are given away. How many dumplings are left?" />, ['15 = 10 + 5. 10 − 9 = 1, 1 + 5 = 6.']),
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
  section(C7, 'around', 'Auntie Ong’s tram picks up and drops off passengers.', { scene: 'park', sprites: ['tram', 'ravi'] }, [
    s('bus', 'The tram', 'TB p. 106', () => <StepCounter start={20} sprite="ravi" vehicle="tram" place="The zoo: 20 passengers" title={<>Auntie Ong’s tram picks up 20 passengers at the zoo. At the museum it drops off 5 and picks up 2. <b>How many are on the tram when it leaves the museum?</b></>} steps={[{ label: 'drop off 5 at the museum', delta: -5 }, { label: 'pick up 2 at the museum', delta: 2 }]} />, ['20 − 5 = 15, 15 + 2 = 17.']),
  ]),
  section(C7, 'think', 'The carousel queue, and what is wrong with 20 − 0 = 2.', { scene: 'class', sprites: ['jessie', 'ravi'] }, [
    s('queue', 'The carousel queue', 'TB p. 107', () => <MethodSteps a={8} b={7} method="make10" text="7 children leave the carousel queue. 8 children are still in the queue. How many children were in the queue at first?" />, ['The children who stay and the children who leave make the queue at first: 8 + 7 = 15.']),
    s('wrong', '20 − 0 = 2?', 'TB p. 107', () => (
      <ClaimVote
        prompt={<>Nora’s brother writes <b>20 − 0 = 2</b>. How can Nora explain that it is wrong?</>}
        visual={eq('20 − 0 = 2 ?')}
        claims={[
          { who: 'jessie', text: 'Taking away 0 takes nothing away. 20 − 0 = 20.', right: true },
          { who: 'ravi', text: 'It is correct: the 0 just disappears.', right: false },
          { who: 'bolt', text: 'If I have 20 marbles and give away 0, I still have 20.', right: true },
        ]}
        why="20 − 0 = 20. Subtracting 0 leaves the number the same."
      />
    )),
  ]),
  section(C7, 'learnt', 'The four methods: a summary and a quick review.', { scene: 'space', sprites: ['trophy', 'heart'] }, [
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
  letsTry(C7, 1, 'add', '97', 'Make 10 first', { scene: 'kitchen', sprites: ['plum', 'plum'] },
    [s('a', 'Let’s Try 1: 7 + 9', 'TB p. 97', () => <MethodSteps a={7} b={9} method="make10" text="There are 7 plums in a pot. Grandma puts 9 more plums in the pot. How many plums does Grandma have in total?" />, ['Can you make 10 in another way? Press “make 10 another way”: 9 + 1 = 10, 10 + 6 = 16.'])],
    [s('m1', '6 + 8', 'more', () => <MethodSteps a={6} b={8} method="make10" />), s('m2', '9 + 4', 'more', () => <MethodSteps a={9} b={4} method="make10" />)]),
  letsTry(C7, 2, 'add', '99', 'Add the ones first', { scene: 'garden', sprites: ['tulip', 'tulip'] },
    [s('a', 'Let’s Try 2: 13 + 4', 'TB p. 99', () => <MethodSteps a={13} b={4} method="addOnes" text="Grandma has 13 red tulips. She also has 4 yellow tulips. How many tulips does Grandma have altogether?" />)],
    [s('m1', '14 + 5', 'more', () => <MethodSteps a={14} b={5} method="addOnes" />), s('m2', '11 + 7', 'more', () => <MethodSteps a={11} b={7} method="addOnes" />)]),
  letsTry(C7, 3, 'sub', '101', 'Subtract from the ones first', { scene: 'kitchen', sprites: ['grapes', 'grapes'] },
    [s('a', 'Let’s Try 3: 16 − 4', 'TB p. 101', () => <MethodSteps a={16} b={4} method="subOnes" text="There are 16 grapes. Yuna eats 4 grapes. How many grapes are left?" />)],
    [s('m1', '18 − 5', 'more', () => <MethodSteps a={18} b={5} method="subOnes" />), s('m2', '17 − 3', 'more', () => <MethodSteps a={17} b={3} method="subOnes" />)]),
  letsTry(C7, 4, 'sub', '103', 'Subtract from 10 first', { scene: 'toyshop', sprites: ['marble', 'marble'] },
    [s('a', 'Let’s Try 4: 13 − 6', 'TB p. 103', () => <MethodSteps a={13} b={6} method="sub10" text="There are 13 red and blue marbles. There are 6 blue marbles. How many red marbles are there?" />)],
    [s('m1', '12 − 9', 'more', () => <MethodSteps a={12} b={9} method="sub10" />), s('m2', '16 − 8', 'more', () => <MethodSteps a={16} b={8} method="sub10" />)]),
  letsTry(C7, 5, 'sub', '104', 'Who is correct?', { scene: 'class', sprites: ['jessie', 'ravi'] },
    [s('a', 'Let’s Try 5: 11 + 8', 'TB p. 104', () => (
      <ClaimVote
        prompt={<>11 + 8 = ? <b>Who is correct?</b></>}
        visual={eq('11 + 8 = 19')}
        claims={[
          { who: 'jessie', text: 'Nurul: I only use addition to find the answer.', right: true },
          { who: 'ravi', text: 'Arjun: I use both addition and subtraction to find the answer.', right: true },
        ]}
        why="Both work! Add the ones first: 1 + 8 = 9, 10 + 9 = 19. Or: 11 + 9 = 20, 20 − 1 = 19."
      />
    ))],
    [s('m1', 'add the ones first', 'more', () => <MethodSteps a={11} b={8} method="addOnes" />)]),
  letsTry(C7, 6, 'sub', '105', 'Which is faster?', { scene: 'kitchen', sprites: ['lemon', 'lemon'] },
    [s('a', 'Let’s Try 6: 14 − 8', 'TB p. 105', () => (
      <ClaimVote
        prompt={<>There are 14 lemons. Grandpa uses 8 to make lemonade. <b>Which method is the faster way to find how many are left?</b></>}
        visual={<SpriteRow name="lemon" n={14} size={1.8} wrap />}
        claims={[
          { who: 'jessie', text: 'Yuna: Count back 8 from 14.', right: false },
          { who: 'ravi', text: 'Owen: Subtract from 10 first.', right: true },
        ]}
        why="Both give 6, but subtracting from 10 is faster: 10 − 8 = 2, 2 + 4 = 6. Counting back 8 steps is slow."
      />
    )), s('b', 'Let’s Try 6: subtract from 10', 'TB p. 105', () => <MethodSteps a={14} b={8} method="sub10" />)],
    [s('m1', '15 − 7', 'more', () => <MethodSteps a={15} b={7} method="sub10" />)]),
]

const c7Tools: Deck[] = [
  tool(C7, 'methods', 'All four methods', 'Choose a method; new numbers that suit it every time.', 'add', 'kitchen', ['lemon'], () => <MethodSteps method="make10" choose />),
  tool(C7, 'make10', 'Make 10 first', 'Random sums like 8 + 5, step by step.', 'add', 'kitchen', ['lemon'], () => <MethodSteps method="make10" random />),
  tool(C7, 'addones', 'Add the ones first', 'Random sums like 12 + 3.', 'add', 'kitchen', ['dumpling'], () => <MethodSteps method="addOnes" random />),
  tool(C7, 'subones', 'Subtract from the ones', 'Random subtractions like 13 − 2.', 'sub', 'kitchen', ['plum'], () => <MethodSteps method="subOnes" random />),
  tool(C7, 'sub10', 'Subtract from 10', 'Random subtractions like 15 − 9.', 'sub', 'kitchen', ['grapes'], () => <MethodSteps method="sub10" random />),
  tool(C7, 'bus', 'Tram trip', 'Pick up and drop off passengers, then predict.', 'around', 'park', ['tram'], () => <StepCounter start={rand(12, 18)} sprite="ravi" vehicle="tram" place="First stop" title={<>The tram picks up and drops off passengers. <b>How many are on the tram at the end?</b></>} steps={[{ label: 'drop off 4', delta: -4 }, { label: 'pick up 3', delta: 3 }, { label: 'drop off 2', delta: -2 }]} />),
]

// ===========================================================================
// Chapter 8: Picture Graphs (TB pp. 110–119)
// ===========================================================================

const SNACKS: Graph = {
  title: 'Our Favourite Snacks',
  icon: 'pretzel',
  per: 'pupil',
  cats: [
    { label: 'Pretzels', n: 4, icon: 'pretzel' },
    { label: 'Dumplings', n: 8, icon: 'dumpling' },
    { label: 'Popsicles', n: 11, icon: 'popsicle' },
    { label: 'Jellies', n: 8, icon: 'jelly' },
  ],
}
const ZOO: Graph = { title: 'Animals We Saw at the Zoo', icon: 'panda', per: 'animal', horizontal: true, cats: [{ label: 'Pandas', n: 7, icon: 'panda' }, { label: 'Owls', n: 10, icon: 'owl' }, { label: 'Koalas', n: 8, icon: 'koala' }] }
const DUMPLINGS: Graph = { title: 'Number of Dumplings Eaten', icon: 'dumpling', per: 'dumpling', cats: ['Faris', 'Aisha', 'Owen', 'Yuna'].map((n, k) => ({ label: n, n: [6, 5, 4, 9][k], face: face(n, k) })) }
const COLOURS: Graph = { title: 'Favourite Colours', icon: 'heart', per: 'pupil', horizontal: true, cats: [{ label: 'Red', n: 6 }, { label: 'Blue', n: 4, pal: { R: '#3d7be0' } }, { label: 'Green', n: 2, pal: { R: '#4fc35a' } }, { label: 'Yellow', n: 4, pal: { R: '#ffd23f' } }] }
const SPELLING: Graph = { title: 'Spelling Game Stamps', icon: 'stamp', per: 'stamp', cats: ['A', 'B', 'C', 'D'].map((l, k) => ({ label: `Group ${l}`, n: [4, 4, 5, 6][k] })) }
const ACORNS: Graph = { title: 'Number of Acorns Collected', icon: 'acorn', per: 'acorn', horizontal: true, cats: ['Nora', 'Aisha', 'Faris', 'Owen'].map((n, k) => ({ label: n, n: [7, 9, 7, 2][k], face: face(n, k) })) }
const NURUL_PETS: Graph = { title: 'Nurul’s Picture Graph', icon: 'dog', per: 'animal', horizontal: true, cats: [{ label: 'Dog', n: 4, icon: 'dog' }, { label: 'Pig', n: 5, icon: 'pig' }, { label: 'Sheep', n: 3, icon: 'sheep' }] }
const NORA_PETS: Graph = { title: 'Nora’s Picture Graph', icon: 'dog', per: 'animal', horizontal: true, cats: [{ label: 'Dog', n: 4, icon: 'dog' }, { label: 'Pig', n: 6, icon: 'pig' }, { label: 'Sheep', n: 2, icon: 'sheep' }] }

const q = (ask: string, options: (string | number)[], answer: string | number): GraphQ => ({ ask, options, answer })

/** Thinking Aloud (TB p. 117), with marbles: whose column is whose? */
const Marbles = () => (
  <SweetsPuzzle
    icon="marble"
    one="marble"
    many="marbles"
    counts={[5, 8, 9, 7, 6]}
    known={{ index: 1, name: 'Nora', face: face('Nora', 0) }}
    names={[
      { name: 'Aisha', index: 0, face: face('Aisha', 1) },
      { name: 'Owen', index: 2, face: face('Owen', 2) },
      { name: 'Nurul', index: 3, face: face('Nurul', 3) },
      { name: 'Faris', index: 4, face: face('Faris', 4) },
    ]}
    answer={8}
    clues={['Nurul has 1 fewer marble than Nora.', 'Faris has 1 more marble than Aisha.', 'Owen has the most marbles.', 'Aisha has the fewest marbles.']}
    hint="Nurul has 1 fewer than Nora. Which column is Nurul’s?"
  />
)

/** A random graph with questions, for the toolkit. Press R for another. */
function randomGraph(): { graph: Graph; qs: GraphQ[] } {
  const sets = [
    { title: 'Favourite Fruits', icon: 'lemon' as const, per: 'pupil', labels: ['Lemon', 'Starfruit', 'Plum', 'Grapes'] },
    { title: 'Toys We Like', icon: 'smiley' as const, per: 'pupil', labels: ['Kite', 'Drum', 'Dice', 'Rocket'] },
    { title: 'Stamps Collected', icon: 'stamp' as const, per: 'stamp', labels: ['Mei', 'Kai', 'Omar', 'Lina'] },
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
  section(C8, 'opener', 'Which snack is liked by most pupils in the class? What is your favourite snack?', { scene: 'park', sprites: ['pretzel', 'popsicle', 'dumpling'] }, [
    s('story', 'Our favourite snacks', 'TB pp. 110–111', () => (
      <Story
        scene="park"
        cast={[{ who: 'ravi', x: 16 }, { who: 'jessie', x: 78, flip: true }]}
        lines={[
          { who: 'ravi', text: 'Which snack is liked by *most* pupils in the class?', show: row(<><Sprite name="pretzel" size={3} /><Sprite name="dumpling" size={2.6} /><Sprite name="popsicle" size={3} /><Sprite name="jelly" size={3} /></>) },
          { who: 'jessie', text: 'Let’s ask everyone and make a *picture graph*. What is your favourite snack?', show: row(<>{([['pretzel', 3], ['dumpling', 2], ['popsicle', 4], ['jelly', 1]] as const).map(([s, n]) => <div key={s} style={{ display: 'grid', justifyItems: 'center', gap: '0.2em' }}>{[...Array(n)].map((_, i) => <Sprite key={i} name="smiley" size={1.4} />)}<Sprite name={s} size={2.4} /></div>)}</>) },
        ]}
      />
    )),
    s('make', 'Make a picture graph', 'TB p. 111 · more', () => <GraphBuild kinds={[{ sprite: 'butterfly', n: 5 }, { sprite: 'snail', n: 3 }, { sprite: 'tulip', n: 6 }, { sprite: 'acorn', n: 4 }]} />, ['Count each kind of thing in the garden, then build the graph.']),
  ], 10),
  section(C8, 'graphs', 'The title and the scale; greatest, smallest, the same, how many more and fewer.', { scene: 'class', sprites: ['smiley', 'smiley', 'smiley'] }, [
    s('sports', 'Our favourite snacks', 'TB p. 112', () => <PictureGraph graph={SNACKS} intro="The title tells us what the picture graph is about." questions={[q('Which snack is liked by the greatest number of pupils?', ['Pretzels', 'Dumplings', 'Popsicles', 'Jellies'], 'Popsicles'), q('Which snack is liked by the smallest number?', ['Pretzels', 'Dumplings', 'Popsicles', 'Jellies'], 'Pretzels'), q('Which two snacks are liked by the same number?', ['Dumplings and Jellies', 'Popsicles and Dumplings', 'Pretzels and Popsicles'], 'Dumplings and Jellies')]} />),
    s('transport', 'Animals at the zoo', 'TB p. 113', () => <PictureGraph graph={ZOO} intro="The scale tells us what each picture stands for." questions={[q('How many owls did we see?', [8, 10, 7], 10), q('Which animal did we see the most?', ['Pandas', 'Owls', 'Koalas'], 'Owls'), q('Which animal did we see the fewest?', ['Pandas', 'Owls', 'Koalas'], 'Pandas'), q('How many more owls than pandas?', [2, 3, 4], 3), q('How many fewer pandas than koalas?', [1, 2, 3], 1), q('How many animals did we see in all?', [24, 25, 26], 25)]} />, ['“Most” means greatest number. “Fewest” means smallest number.']),
    s('make', 'More: make your own graph', 'TB pp. 112–115 · more', () => <GraphBuild random />),
  ]),
  section(C8, 'around', 'Stamps for the Spelling Game: what can you tell from the graph?', { scene: 'class', sprites: ['stamp', 'stamp', 'stamp'] }, [
    s('quiz', 'The spelling stamps', 'TB p. 116', () => <PictureGraph graph={SPELLING} bonus={{ cat: 0, label: 'Group A spelled a word correctly: +1 stamp' }} intro="Press the pink button first: Group A gets 1 more stamp." questions={[q('Which group has the most stamps?', ['Group A', 'Group B', 'Group C', 'Group D'], 'Group D'), q('How many stamps does Group A have now?', [4, 5, 6], 5), q('Which two groups have the same number now?', ['A and C', 'A and B', 'B and D'], 'A and C'), q('Which group has the fewest stamps?', ['Group A', 'Group B', 'Group C'], 'Group B')]} />),
  ]),
  section(C8, 'think', 'Whose marbles are whose? Whose pet graph is correct?', { scene: 'farm', sprites: ['dog', 'pig', 'sheep'] }, [
    s('sweets', 'Number of marbles', 'TB p. 117', () => <Marbles />, ['Owen: most (9). Aisha: fewest (5). Faris: 1 more than Aisha (6). Nurul is left: 7. Nora has 1 more than Nurul: 8.']),
    s('farm', 'Whose picture graph is correct?', 'TB p. 118', () => (
      <ClaimVote
        prompt={<>At the pet show there are 2 more pigs than dogs. There are 2 fewer sheep than dogs. <b>Whose picture graph is correct?</b></>}
        visual={row(<><GraphView g={NURUL_PETS} size={1.3} /><GraphView g={NORA_PETS} size={1.3} /></>)}
        claims={[
          { who: 'jessie', text: 'Nurul’s graph is correct.', right: false },
          { who: 'bolt', text: 'Nora’s graph is correct.', right: true },
        ]}
        why="Nora’s: 4 dogs, 6 pigs (2 more), 2 sheep (2 fewer). 12 animals in all."
      />
    )),
    s('farm-total', 'How many animals?', 'TB p. 118', () => <Quiz qs={[{ prompt: 'How many animals are there at the pet show?', visual: <GraphView g={NORA_PETS} size={1.3} />, options: [11, 12, 13], answer: 12 }]} />),
  ]),
  section(C8, 'learnt', 'Reading a picture graph: title, scale, most, least, more, fewer, the same.', { scene: 'space', sprites: ['trophy', 'acorn'] }, [
    s('books', 'Number of acorns collected', 'TB p. 119', () => <PictureGraph graph={ACORNS} scene="garden" questions={[q('Who collects the most acorns?', ['Nora', 'Aisha', 'Faris', 'Owen'], 'Aisha'), q('Who collects the fewest acorns?', ['Nora', 'Aisha', 'Faris', 'Owen'], 'Owen'), q('How many more acorns does Faris collect than Owen?', [4, 5, 6], 5), q('How many fewer acorns does Owen collect than Nora?', [5, 6, 7], 5), q('Who collects the same number of acorns as Faris?', ['Nora', 'Aisha', 'Owen'], 'Nora')]} />),
  ]),
]

const c8Tries: Deck[] = [
  letsTry(C8, 1, 'graphs', '114', 'Number of dumplings', { scene: 'class', sprites: ['dumpling', 'dumpling'] },
    [s('a', 'Let’s Try 1', 'TB p. 114', () => <PictureGraph graph={DUMPLINGS} questions={[q('(a) Who eats the most dumplings?', ['Faris', 'Aisha', 'Owen', 'Yuna'], 'Yuna'), q('(b) Who eats the fewest dumplings?', ['Faris', 'Aisha', 'Owen', 'Yuna'], 'Owen'), q('(c) Yuna eats how many more dumplings than Aisha?', [3, 4, 5], 4), q('(d) Owen eats how many fewer dumplings than Faris?', [1, 2, 3], 2), q('(e) How many dumplings altogether?', [23, 24, 25], 24)]} />)],
    [s('m1', 'a new graph', 'more', () => { const r = randomGraph(); return <PictureGraph graph={r.graph} questions={r.qs} /> })]),
  letsTry(C8, 2, 'graphs', '115', 'Favourite colours', { scene: 'class', sprites: ['heart', 'heart'] },
    [s('a', 'Let’s Try 2', 'TB p. 115', () => <PictureGraph graph={COLOURS} questions={[q('(a) Which colour has the greatest number?', ['Red', 'Blue', 'Green', 'Yellow'], 'Red'), q('(b) Which has the smallest number?', ['Red', 'Blue', 'Green', 'Yellow'], 'Green'), q('(c) How many fewer pupils like green than blue?', [1, 2, 3], 2), q('(d) How many more like red than yellow?', [1, 2, 3], 2), q('(e) Which two have the same number?', ['Blue and Yellow', 'Red and Blue', 'Green and Yellow'], 'Blue and Yellow'), q('(f) How many pupils in all?', [15, 16, 17], 16)]} />)],
    [s('m1', 'make a graph', 'more', () => <GraphBuild random />)]),
]

const c8Tools: Deck[] = [
  tool(C8, 'graphbuild', 'Make a picture graph', 'Count things in a picture and build the graph.', 'graphs', 'garden', ['snail', 'tulip'], () => <GraphBuild random />),
  tool(C8, 'graphread', 'Read a picture graph', 'A random graph with questions. Press R for another.', 'graphs', 'class', ['smiley', 'stamp'], () => { const r = randomGraph(); return <PictureGraph graph={r.graph} questions={r.qs} /> }),
  tool(C8, 'sweets', 'Marbles puzzle', 'Use the clues to name each column.', 'think', 'class', ['marble', 'marble'], () => <Marbles />),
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

const LANTERN = { sprite: 'lantern' as const, name: 'big lantern' }
const LANTERN_SM = { sprite: 'lanternsm' as const, name: 'small lantern' }

const randomSeq = () => {
  const step = [1, 2, 5, 10, -1, -2, -10][rand(0, 6)]
  const len = 8
  const start = step > 0 ? rand(1, 100 - step * (len - 1)) : rand(-step * (len - 1) + 1, 100)
  const seq = [...Array(len)].map((_, i) => start + i * step)
  return <SeqFill seq={seq} hidden={[1, 4, 6]} />
}

const c9: Deck[] = [
  section(C9, 'opener', 'Plums, lemons and starfruits at the market: 20 and 3 make 23.', { scene: 'market', sprites: ['plum', 'lemon', 'starfruit'] }, [
    s('market', 'At the fruit stall', 'TB pp. 120–121', () => (
      <Story
        scene="market"
        cast={[{ who: 'jessie', x: 16 }, { who: 'ravi', x: 78, flip: true }]}
        lines={[
          { who: 'ravi', text: 'Each crate has *10* plums. 10, 20, 30, 40, 50: *50* plums!', show: <SpriteRow name="plum" n={10} size={2} /> },
          { who: 'jessie', text: 'A net of *20* lemons and *3* more: 20 and 3 make *23*. There are 23 lemons.', show: row(<><div className="lx-pack">20 lemons</div><SpriteRow name="lemon" n={3} size={2.4} /></>) },
          { who: 'ravi', text: 'There are *22* starfruits and *24* bunches of grapes. There are more bunches of grapes than starfruits. What can we count?', show: row(<><Sprite name="starfruit" size={3.4} /><span className="lx-say"><b>22</b></span><Sprite name="grapes" size={3.4} /><span className="lx-say"><b>24</b></span></>) },
        ]}
      />
    )),
    s('oranges', 'Count the lemons', 'TB p. 120', () => <CountTens sprite="lemon" n={23} pack="10 lemons" />),
  ], 10),
  section(C9, 'count', 'Count in tens to 100, then make tens and count on: tens and ones.', { scene: 'market', sprites: ['acorn', 'plum', 'gem'] }, [
    s('tens', 'Let’s count in tens', 'TB pp. 122–123', () => <TensGallery />, ['10 ten, 20 twenty … 100 one hundred: 1 hundred, 0 tens, 0 ones.']),
    s('apples', 'Make tens and count on', 'TB p. 124', () => <CountTens sprite="plum" n={21} pack="10 plums" />, ['20 and 1 make 21.']),
    s('eggs', '36 dumplings', 'TB p. 125', () => <CountTens sprite="dumpling" n={36} pack="10 dumplings" />, ['3 tens 6 ones. Thirty-six. 30 and 6 make 36.']),
    s('cubes', '54 marbles', 'TB p. 127', () => <CountTens sprite="marble" n={54} rods />, ['5 tens 4 ones. Fifty-four.']),
    s('more', 'More: tens and ones', 'TB pp. 124–127 · more', () => <CountTens random />),
  ]),
  section(C9, 'patterns', 'The hundred chart: 1 more, 1 less, 10 more, 10 less, 2 more, 2 less.', { scene: 'sky', sprites: ['gem'] }, [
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
  section(C9, 'compare', 'Compare by subtracting; compare tens, then ones; greatest, smallest and order.', { scene: 'toyshop', sprites: ['gem', 'gem', 'gem'] }, [
    s('children', 'Compare by subtracting', 'TB p. 131', () => <MoreFewer a={{ sprite: 'ravi', n: 8 }} b={{ sprite: 'kite', n: 5 }} names={['children', 'kites']} />, ['8 − 5 = 3. There are 3 more children than kites.']),
    s('kiwis', 'How many fewer?', 'TB p. 132', () => <MoreFewer a={{ sprite: 'lemon', n: 14 }} b={{ sprite: 'plum', n: 19 }} names={['lemons', 'plums']} />, ['19 − 14 = 5. There are 5 fewer lemons than plums.']),
    s('29-45', 'Compare the tens', 'TB p. 133', () => <CompareNumbers a={29} b={45} rel="greater" max={100} />, ['4 tens is greater than 2 tens: 45 is greater than 29.']),
    s('32-37', 'Same tens: compare the ones', 'TB p. 134', () => <CompareNumbers a={32} b={37} rel="smaller" max={100} />, ['Both have 3 tens. 2 ones is smaller than 7 ones.']),
    s('order1', 'Greatest, smallest, in order', 'TB p. 135', () => <OrderNumbers numbers={[54, 89, 36]} begin="greatest" />, ['3 tens is smaller than 5 tens and 8 tens.']),
    s('order2', 'When the tens are the same', 'TB p. 136', () => <OrderNumbers numbers={[57, 52, 55]} begin="smallest" />, ['Do you compare the tens or the ones first?']),
  ]),
  section(C9, 'around', 'Birthday lanterns: big lanterns for tens, small lanterns for ones.', { scene: 'night', sprites: ['lantern', 'lanternsm', 'lantern'] }, [
    s('story', 'Rina’s father’s birthday', 'TB p. 138', () => (
      <Story
        scene="night"
        cast={[{ who: 'jessie', x: 16 }, { who: 'ravi', x: 78, flip: true }]}
        lines={[
          { who: 'jessie', text: 'Rina hangs *4* big lanterns and *3* small lanterns for her father’s birthday.', show: row(<><SpriteRow name="lantern" n={4} size={3} /><SpriteRow name="lanternsm" n={3} size={2.2} /></>) },
          { who: 'ravi', text: 'What do the big lanterns and the small lanterns stand for?', show: row(<><SpriteRow name="lantern" n={4} size={3} /><SpriteRow name="lanternsm" n={3} size={2.2} /><div className="lx-bignum"><span>?</span></div></>) },
          { who: 'jessie', text: 'Each big lantern is *10* years and each small lantern is *1* year. 40 and 3 make *43*. Rina’s father is 43!', show: row(<><div style={{ display: 'grid', justifyItems: 'center' }}><SpriteRow name="lantern" n={4} size={2.6} /><b>40</b></div><div style={{ display: 'grid', justifyItems: 'center' }}><SpriteRow name="lanternsm" n={3} size={2} /><b>3</b></div>{eq('40 + 3 = 43')}</>) },
        ]}
      />
    )),
    s('grandma', 'Grandmother is 76', 'TB p. 138', () => <Candles age={76} who="Rina’s grandmother" big={LANTERN} small={LANTERN_SM} where="on the rope" cake={false} />, ['7 big lanterns and 6 small lanterns.']),
  ]),
  section(C9, 'think', 'Make 3 number patterns from the calendar and explain them.', { scene: 'class', sprites: ['heart'] }, [
    s('calendar', 'Patterns in a calendar', 'TB p. 138', () => <CalendarPatterns />, ['Across a row: 1 more. Down a column: 7 more. A slant: 8 more or 6 more.']),
  ]),
  section(C9, 'learnt', 'Counting to 100 in tens, tens and ones, comparing and ordering: a summary and a quick review.', { scene: 'space', sprites: ['trophy', 'heart'] }, [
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
  letsTry(C9, 1, 'count', '124', 'Acorns', { scene: 'garden', sprites: ['acorn', 'acorn'] },
    [s('a', 'Let’s Try 1', 'TB p. 124', () => <CountTens sprite="acorn" n={26} pack="10 acorns" />)],
    [s('m1', 'lemons', 'more', () => <CountTens sprite="lemon" n={34} pack="10 lemons" />), s('m2', 'dumplings', 'more', () => <CountTens sprite="dumpling" n={41} pack="10 dumplings" />)]),
  letsTry(C9, 2, 'count', '126', 'Marbles', { scene: 'toyshop', sprites: ['marble', 'marble'] },
    [s('a', 'Let’s Try 2', 'TB p. 126', () => <CountTens sprite="marble" n={47} pack="10 marbles" />, ['47 = 4 tens 7 ones. 40 and 7 make 47.'])],
    [s('m1', 'gems', 'more', () => <CountTens sprite="gem" n={62} pack="10 gems" />)]),
  letsTry(C9, 3, 'count', '127', 'Gems in tens', { scene: 'toyshop', sprites: ['gem', 'gem'] },
    [s('a', 'Let’s Try 3', 'TB p. 127', () => <CountTens sprite="gem" n={98} rods />, ['98 = 9 tens 8 ones. 90 and 8 make 98.'])],
    [s('m1', 'more gems', 'more', () => <CountTens sprite="gem" n={75} rods />)]),
  letsTry(C9, 4, 'patterns', '130', 'Missing numbers', { scene: 'garden', sprites: ['bolt', 'heart'] },
    Object.entries(seqs).map(([k, seq]) => s(k, `Let’s Try 4(${k})`, 'TB p. 130', () => <SeqFill seq={seq} hidden={{ a: [2, 6], b: [4, 9], c: [0, 4], d: [1, 7], e: [2, 8], f: [0, 5], g: [2, 7], h: [2, 5, 6] }[k as keyof typeof seqs]} />)),
    [s('m1', 'a new pattern', 'more', randomSeq)]),
  letsTry(C9, 5, 'compare', '131', 'How many more?', { scene: 'market', sprites: ['starfruit', 'lemon'] },
    [s('a', 'Let’s Try 5', 'TB p. 131', () => <MoreFewer a={{ sprite: 'starfruit', n: 10 }} b={{ sprite: 'lemon', n: 3 }} names={['starfruits', 'lemons']} />, ['10 − 3 = 7. There are 7 more starfruits than lemons.'])],
    [s('m1', 'more sets', 'more', () => <MoreFewer random />)]),
  letsTry(C9, 6, 'compare', '132', 'How many fewer?', { scene: 'market', sprites: ['plum', 'acorn'] },
    [s('a', 'Let’s Try 6', 'TB p. 132', () => <MoreFewer a={{ sprite: 'plum', n: 8 }} b={{ sprite: 'acorn', n: 17 }} names={['plums', 'acorns']} />, ['17 − 8 = 9. There are 9 fewer plums than acorns.'])],
    [s('m1', 'more sets', 'more', () => <MoreFewer random />)]),
  letsTry(C9, 7, 'compare', '133', 'Compare 53 and 49', { scene: 'paper', sprites: ['gem'] },
    [s('a', 'Let’s Try 7: greater', 'TB p. 133', () => <CompareNumbers a={53} b={49} rel="greater" max={100} />), s('b', 'Let’s Try 7: smaller', 'TB p. 133', () => <CompareNumbers a={53} b={49} rel="smaller" max={100} />)],
    [s('m1', 'more numbers', 'more', () => <CompareNumbers random max={99} />)]),
  letsTry(C9, 8, 'compare', '134', 'Compare 86 and 89', { scene: 'paper', sprites: ['gem'] },
    [s('a', 'Let’s Try 8: smaller', 'TB p. 134', () => <CompareNumbers a={86} b={89} rel="smaller" max={100} />), s('b', 'Let’s Try 8: greater', 'TB p. 134', () => <CompareNumbers a={86} b={89} rel="greater" max={100} />)],
    [s('m1', 'more numbers', 'more', () => <CompareNumbers random max={99} />)]),
  letsTry(C9, 9, 'compare', '135', 'Compare 63, 74 and 47', { scene: 'toyshop', sprites: ['gem'] },
    [s('a', 'Let’s Try 9', 'TB p. 135', () => <OrderNumbers numbers={[63, 74, 47]} begin="smallest" />)],
    [s('m1', 'more numbers', 'more', () => <OrderNumbers numbers={[38, 83, 58]} begin="greatest" />)]),
  letsTry(C9, 10, 'compare', '137', 'Arrange in order', { scene: 'toyshop', sprites: ['gem'] },
    [s('a', 'Let’s Try 10(a)', 'TB p. 137', () => <OrderNumbers numbers={[90, 99, 97]} begin="greatest" />), s('b', 'Let’s Try 10(b)', 'TB p. 137', () => <OrderNumbers numbers={[32, 41, 38]} begin="smallest" />)],
    [s('m1', 'more numbers', 'more', () => <OrderNumbers random max={100} />)]),
]

const c9Tools: Deck[] = [
  tool(C9, 'tens', 'Count in tens', '10 to 100 with rods and place value.', 'count', 'sky', ['gem'], () => <TensGallery />),
  tool(C9, 'counttens', 'Tens and ones', 'Random boxes of 10 and ones to count.', 'count', 'market', ['acorn', 'plum'], () => <CountTens random />),
  tool(C9, 'hundred', 'Hundred chart', '1 or 10 more and less; count in 2s, 5s and 10s.', 'patterns', 'sky', ['pip'], () => <HundredChart />),
  tool(C9, 'seq', 'Number patterns', 'A random pattern to complete. Press R for another.', 'patterns', 'garden', ['bolt'], randomSeq),
  tool(C9, 'compare100', 'Compare to 100', 'Random numbers to 99 with tens and ones.', 'compare', 'paper', ['gem'], () => <CompareNumbers random max={99} />),
  tool(C9, 'order100', 'Order to 100', 'Random numbers to 100: greatest, smallest, order.', 'compare', 'toyshop', ['heart'], () => <OrderNumbers random max={100} />),
  tool(C9, 'candles', 'Birthday lanterns', 'Tens and ones with lanterns. Press R for a new age.', 'around', 'night', ['lantern'], () => <Candles age={rand(21, 99)} who="Grandpa" big={LANTERN} small={LANTERN_SM} where="on the rope" cake={false} />),
  tool(C9, 'calendar', 'Calendar patterns', 'Find patterns in a month.', 'think', 'class', ['heart'], () => <CalendarPatterns />),
]

export const TB_DECKS_3: Deck[] = [...c7, ...c7Tries, ...c7Tools, ...c8, ...c8Tries, ...c8Tools, ...c9, ...c9Tries, ...c9Tools]
