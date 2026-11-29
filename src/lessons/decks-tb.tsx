import type { ReactNode } from 'react'
import type { Chapter, Deck, SlideDef } from './decks'
import type { SpriteName } from './pixel'
import { BondDiagram, DotCard, NumCard, SpriteRow } from './kit'
import { Story, Teach, Title } from './scenes'
import { CountTap, Gallery, NumberTape, NumberTrain } from './counting'
import { Conservation, MatchPairs, SortBins, WhichSet } from './comparing'
import { BeanBags, EqualsThink, EquationBuilder, NumberBond, PutTogether } from './addition'
import { FactFamily, MakeTenTray, Mangoes, TakeAway } from './subtraction'
import { CountCompare, PictureStories, type Group } from './tb'

/**
 * Primary Mathematics Textbook 1A, chapters 1 to 3, page by page. Every
 * worked example and every Let's Try has a slide, in the book's order; each
 * slide's reference gives the textbook page. The pictures are our own pixel
 * versions with the book's numbers, so the class can follow along.
 */

const row = (children: ReactNode) => <div style={{ display: 'flex', gap: '1em', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>{children}</div>
const eq = (text: string) => <div className="lx-eq">{text}</div>
const RED_APPLE = undefined
const GREEN_APPLE = { R: '#7cc242', r: '#4f8a22', W: '#d9f2b8' }
const YELLOW_FLOWER = { P: '#ffd23f' }
const RED_FLOWER = { P: '#e8423f' }
const GREY_DUCK = { Y: '#9aa3b5', y: '#6f7890' }
const ORANGE_BRICK = { B: '#ff9a2e', b: '#c96a0a' }
const BLUE_CAKE = { P: '#7fd3ff', W: '#ffffff' }

function chapter(n: number, title: string, pages: string, sections: [string, string, string][]): Chapter {
  return {
    id: `p1-tb1a-c${n}`,
    level: 'p1',
    source: 'tb',
    slug: `1a-c${n}`,
    book: '1A',
    pages,
    number: n,
    title,
    sections: sections.map(([id, name, p]) => ({ id, name, label: `${name} · ${p}` })),
  }
}

export const TB_CHAPTERS: Chapter[] = [
  chapter(1, 'Numbers to 10', 'pp. 2–17', [
    ['count', 'Counting to 10', 'pp. 4–7'],
    ['compare', 'Comparing Numbers', 'pp. 8–13'],
    ['around', 'Mathematics Around Us', 'p. 14'],
    ['think', 'Thinking Aloud', 'pp. 15–16'],
    ['learnt', 'What Have I Learnt?', 'p. 17'],
  ]),
  chapter(2, 'Addition', 'pp. 18–31', [
    ['bonds', 'Number Bonds', 'pp. 20–21'],
    ['stories', 'Addition Stories', 'pp. 22–27'],
    ['around', 'Mathematics Around Us', 'p. 28'],
    ['think', 'Thinking Aloud', 'p. 29'],
    ['learnt', 'What Have I Learnt?', 'pp. 30–31'],
  ]),
  chapter(3, 'Subtraction', 'pp. 32–45', [
    ['bonds', 'Number Bonds', 'pp. 34–35'],
    ['stories', 'Subtraction Stories', 'pp. 36–40'],
    ['family', 'Family of Facts', 'pp. 41–42'],
    ['around', 'Mathematics Around Us', 'p. 43'],
    ['think', 'Thinking Aloud', 'p. 43'],
    ['learnt', 'What Have I Learnt?', 'pp. 44–45'],
  ]),
]

const [C1, C2, C3] = TB_CHAPTERS

// ---------------------------------------------------------------------------
// Slides, shared by the class walkthrough and the Let's Try package
// ---------------------------------------------------------------------------

const s = (id: string, title: string, ref: string, render: () => ReactNode, notes?: string[], ask?: string[]): SlideDef => ({ id, title, ref, render, notes, ask })

// ---- Chapter 1: Numbers to 10 ----

const c1 = {
  lt1a: s('lt1a', 'Let’s Try 1(a): missing numbers', 'TB p. 7 · Let’s Try 1', () => <NumberTrain seq={[4, 5, 6, 7, 8, 9, 10]} hidden={[3, 4, 6]} />, ['4, 5, 6, ?, ?, 9, ?: count on.']),
  lt1b: s('lt1b', 'Let’s Try 1(b): missing numbers', 'TB p. 7 · Let’s Try 1', () => <NumberTrain seq={[9, 8, 7, 6, 5, 4, 3]} hidden={[3, 5, 6]} />, ['9, 8, 7, ?, 5, ?, ?: count back.']),
  lt2a: s('lt2a', 'Let’s Try 2(a): what comes next?', 'TB p. 7 · Let’s Try 2', () => <NumberTrain seq={[8, 7, 6, 5]} hidden={[3]} />),
  lt2b: s('lt2b', 'Let’s Try 2(b): what comes next?', 'TB p. 7 · Let’s Try 2', () => <NumberTrain seq={[1, 2, 3, 4, 5]} hidden={[4]} />),
  lt3a: s('lt3a', 'Let’s Try 3(a): same number?', 'TB p. 8 · Let’s Try 3', () => <MatchPairs a={{ sprite: 'penguin', n: 4 }} b={{ sprite: 'fish', n: 5 }} />, ['Give each penguin one fish. One fish is left: they do not have the same number.']),
  lt3b: s('lt3b', 'Let’s Try 3(b): same number?', 'TB p. 8 · Let’s Try 3', () => <MatchPairs a={{ sprite: 'cat', n: 6 }} b={{ sprite: 'hamster', n: 6 }} />, ['Every kitten has a hamster partner: the same number.']),
  lt4: s('lt4', 'Let’s Try 4: desks and children', 'TB p. 9 · Let’s Try 4', () => <MatchPairs a={{ sprite: 'desk', n: 6 }} b={{ sprite: 'ravi', n: 5 }} />, ['There are more desks than children. There are fewer children than desks.']),
  lt5a: s('lt5a', 'Let’s Try 5(a): which set has more?', 'TB p. 11 · Let’s Try 5', () => <WhichSet fixed={{ a: { sprite: 'flower', n: 7, size: 2.8 }, b: { sprite: 'flower', n: 6, size: 2.8, pal: YELLOW_FLOWER }, ask: 'more' }} />),
  lt5b: s('lt5b', 'Let’s Try 5(b): which set has fewer?', 'TB p. 11 · Let’s Try 5', () => <WhichSet fixed={{ a: { sprite: 'fish', n: 2, size: 4.4 }, b: { sprite: 'fish', n: 4, size: 2.2 }, ask: 'fewer' }} />, ['Set A has big fish, but only 2. Bigger does not mean more.']),
  lt6: s('lt6', 'Let’s Try 6: count and compare', 'TB p. 12 · Let’s Try 6', () => <CountCompare a={{ sprite: 'brick', n: 6, size: 2.2 }} b={{ sprite: 'brick', n: 4, size: 2.2, pal: ORANGE_BRICK }} labels={['Set E', 'Set F']} rel="both" />),
  lt7a: s('lt7a', 'Let’s Try 7(a): greater than', 'TB p. 13 · Let’s Try 7', () => <CountCompare a={{ sprite: 'pear', n: 2, size: 2.8 }} b={{ sprite: 'pear', n: 8, size: 2.8 }} labels={['Set A', 'Set B']} rel="greater" />),
  lt7b: s('lt7b', 'Let’s Try 7(b): smaller than', 'TB p. 13 · Let’s Try 7', () => <CountCompare a={{ sprite: 'cupcake', n: 9, size: 2.6 }} b={{ sprite: 'cupcake', n: 7, size: 2.6, pal: BLUE_CAKE }} labels={['Set A', 'Set B']} rel="smaller" />),
}

const tbCh1: Deck = {
  id: 'tb1a-c1',
  chapter: C1.id,
  kind: 'class',
  title: 'Numbers to 10 · TB 1A pp. 2–17',
  blurb: 'The whole chapter in textbook order: counting to 10, comparing, Mathematics Around Us, Thinking Aloud and What Have I Learnt?',
  sections: ['count', 'compare', 'around', 'think', 'learnt'],
  refs: ['pp. 2–17', '7 Let’s Try'],
  minutes: 60,
  cover: { scene: 'pond', sprites: ['swan', 'swan', 'swan', 'lily'] },
  slides: [
    s('title', 'Chapter 1 opener', 'TB pp. 2–3', () => <Title kicker="Textbook 1A · Chapter 1" title="Numbers to 10" sub="What are the different things we can count?" scene="pond" cast={[{ who: 'pip', x: 22 }, { who: 'jessie', x: 74, flip: true }]} />),
    s('opener', 'At the pond', 'TB pp. 2–3', () => (
      <Story
        scene="pond"
        cast={[{ who: 'pip', x: 14 }, { who: 'jessie', x: 78, flip: true }]}
        props={[{ sprite: 'swan', x: 38, y: 60, size: 2.6 }, { sprite: 'swan', x: 48, y: 64, size: 2.6 }, { sprite: 'swan', x: 58, y: 60, size: 2.6 }]}
        lines={[
          { who: 'jessie', text: 'Look at the pond! What are the *different things* we can count?' },
          { who: 'pip', text: 'There are *3* swans.', show: <SpriteRow name="swan" n={3} size={3.4} /> },
          { who: 'jessie', text: '1, 2, 3, 4, 5, 6, 7, 8, 9. There are *9* water lilies!', show: <SpriteRow name="lily" n={9} size={2} /> },
        ]}
      />
    ), ['Let pupils name everything they can count in the picture before counting.'], ['What are the different things that we can count?']),
    s('count-pond', 'Count the swans and lilies', 'TB p. 3', () => <CountTap groups={[{ sprite: 'swan', n: 3 }, { sprite: 'lily', n: 9 }, { sprite: 'fish', n: 5 }, { sprite: 'butterfly', n: 4 }]} />, ['Tap each one once; the last number tells how many.']),
    s('numbers', 'Counting to 10: 0 to 10', 'TB pp. 4–5', () => <Gallery />, ['Press → to add one more. Read each numeral and word: zero, one, two… ten.'], ['What does zero mean?']),
    s('count-on-back', 'Count on, count back', 'TB p. 6', () => (
      <Teach
        title="Count on and count back"
        scene="sky"
        guide={{ who: 'pip', text: 'Ribbit! Forwards and backwards!' }}
        cards={[
          { head: 'count on', body: 'Count on from 1 to 10: 1, 2, 3, …, 10', visual: row([1, 2, 3].map((n) => <NumCard key={n} n={n} size={3.4} />)) },
          { head: 'count back', body: 'Count back from 10 to 1: 10, 9, 8, …, 1', visual: row([10, 9, 8].map((n) => <NumCard key={n} n={n} size={3.4} />)) },
          { head: '1 more', body: '1 more than 7 is 8.', visual: row(<><NumCard n={7} size={4} /><span className="lx-bignum-inline">→</span><NumCard n={8} size={4} /></>) },
          { head: '1 less', body: '1 less than 4 is 3.', visual: row(<><NumCard n={3} size={4} /><span className="lx-bignum-inline">←</span><NumCard n={4} size={4} /></>) },
        ]}
      />
    ), ['Count from 1 to 10, then count back, together.']),
    s('tape', 'Hop 1 more, 1 less', 'TB p. 6', () => <NumberTape mode="hop" />),
    c1.lt1a,
    c1.lt1b,
    c1.lt2a,
    c1.lt2b,
    s('match-same', 'Comparing Numbers: match and compare', 'TB p. 8', () => <MatchPairs a={{ sprite: 'bolt', n: 3 }} b={{ sprite: 'dino', n: 3 }} />, ['Match each robot to one dinosaur. They have the same number.']),
    c1.lt3a,
    c1.lt3b,
    s('children-cups', 'More and fewer', 'TB p. 9', () => <MatchPairs a={{ sprite: 'ravi', n: 6 }} b={{ sprite: 'cup', n: 3 }} />, ['There are more children than cups. There are fewer cups than children.']),
    c1.lt4,
    s('rabbits', 'Match, count and compare', 'TB p. 10', () => <MatchPairs a={{ sprite: 'rabbit', n: 8 }} b={{ sprite: 'carrot', n: 10 }} />, ['Set B has more. Set A has fewer. Set B has 2 more: the carrots left over.'], ['How many more carrots are there?']),
    c1.lt5a,
    c1.lt5b,
    s('cc-greater', 'Count and compare: greater than', 'TB p. 12', () => <CountCompare a={{ sprite: 'mango', n: 8, size: 2.6 }} b={{ sprite: 'mango', n: 5, size: 2.6 }} rel="greater" />, ['Set A has more. 8 is greater than 5.']),
    s('cc-smaller', 'Count and compare: smaller than', 'TB p. 12', () => <CountCompare a={{ sprite: 'cherry', n: 3, size: 2.6 }} b={{ sprite: 'cherry', n: 10, size: 2.6 }} labels={['Set C', 'Set D']} rel="smaller" />, ['Set C has fewer. 3 is smaller than 10.']),
    c1.lt6,
    s('cc-both', 'Greater than and smaller than', 'TB p. 13', () => <CountCompare a={{ sprite: 'apple', n: 5, size: 2.6, pal: RED_APPLE }} b={{ sprite: 'apple', n: 3, size: 2.6, pal: GREEN_APPLE }} rel="both" />, ['5 is greater than 3. 3 is smaller than 5.']),
    c1.lt7a,
    c1.lt7b,
    s('around', 'Mathematics Around Us', 'TB p. 14', () => <SortBins />, ['Which examples show numbers used in counting? Block 5 and Bus 2 are names, not counts.'], ['Can you give more examples of numbers used in counting and not used in counting?']),
    s('think-1', 'Thinking Aloud 1', 'TB p. 15', () => <Conservation variant="spread" />, ['The bars are spread out differently, but there are 4 of each.']),
    s('think-2', 'Thinking Aloud 2', 'TB p. 16', () => <Conservation variant="apples" />, ['Both have 9 apples: neither child is correct.']),
    s('learnt', 'What Have I Learnt?', 'TB p. 17', () => (
      <Teach
        title="What have I learnt?"
        scene="sky"
        guide={{ who: 'bolt', text: 'Chapter 1 saved to my chip!' }}
        cards={[
          { head: 'counting to 10', body: '0 zero, 1 one, … 10 ten', visual: row(<><NumCard n={0} size={3.6} /><NumCard n={5} size={3.6} /><NumCard n={10} size={3.6} /></>) },
          { head: 'more, greater', body: 'Set A has more. 6 is greater than 2.', visual: row(<><DotCard n={2} size={4} /><DotCard n={6} size={4} /></>) },
          { head: 'fewer, smaller', body: 'Set C has fewer. 3 is smaller than 4.', visual: row(<><DotCard n={3} size={4} /><DotCard n={4} size={4} /></>) },
          { head: 'the same', body: 'Set E and Set F have the same number.', visual: row(<><DotCard n={5} size={4} /><DotCard n={5} size={4} /></>) },
        ]}
      />
    )),
  ],
}

// ---- Chapter 2: Addition ----

const c2 = {
  lt1a: s('lt1a', 'Let’s Try 1(a): two ways to make 5', 'TB p. 21 · Let’s Try 1', () => <NumberBond wholes={[5]} start={5} />, ['Leila and Xinyi pick 5 starfish in two different ways: 1 and 4, 3 and 2.']),
  lt1b: s('lt1b', 'Let’s Try 1(b): numbers that make 9', 'TB p. 21 · Let’s Try 1', () => <NumberBond wholes={[9]} start={9} />, ['Are there other pairs of numbers that make 9?']),
  lt2: s('lt2', 'Let’s Try 2: fruits altogether', 'TB p. 23 · Let’s Try 2', () => <EquationBuilder a={2} b={2} sprite="melon" sprite2="coconut" text="There are 2 watermelons. There are 2 coconuts. How many fruits are there altogether?" />),
  lt3: s('lt3', 'Let’s Try 3: more boys join', 'TB p. 24 · Let’s Try 3', () => <EquationBuilder a={1} b={2} sprite="ravi" text="Raju is playing with a ball. 2 more boys join him. How many boys are there in all?" />),
  lt4a: s('lt4a', 'Let’s Try 4(a): caps', 'TB p. 27 · Let’s Try 4', () => <EquationBuilder a={1} b={4} sprite="cap" text="Raju has 1 cap on. There are 4 caps on the mat. How many caps are there altogether?" />),
  lt4b: s('lt4b', 'Let’s Try 4(b): strawberries', 'TB p. 27 · Let’s Try 4', () => <EquationBuilder a={7} b={0} sprite="cherry" text="There are 7 strawberries on one plate and none on the other. How many strawberries are there in all?" />, ['Adding 0: 7 + 0 = 7.']),
}

const SEA: Group[] = [
  { id: 'jb', sprite: 'jellyfish', n: 7, name: 'blue jellyfish', x: 4, y: 2, size: 2 },
  { id: 'jp', sprite: 'jellyfish', n: 3, name: 'pink jellyfish', x: 48, y: 2, size: 2, pal: { C: '#ff8fb8' } },
  { id: 'ba', sprite: 'fish', n: 5, name: 'barracudas', x: 36, y: 26, size: 1.8, pal: { F: '#b9c3d6' } },
  { id: 'an', sprite: 'fish', n: 4, name: 'angelfish', x: 4, y: 40, size: 2, pal: { F: '#ffd23f' } },
  { id: 'tu', sprite: 'turtle', n: 3, name: 'turtles', x: 66, y: 18, size: 2.6 },
  { id: 'se', sprite: 'seahorse', n: 4, name: 'seahorses', x: 26, y: 62, size: 2.4 },
  { id: 'cr', sprite: 'crab', n: 4, name: 'hermit crabs', x: 56, y: 70, size: 2 },
]

const tbCh2: Deck = {
  id: 'tb1a-c2',
  chapter: C2.id,
  kind: 'class',
  title: 'Addition · TB 1A pp. 18–31',
  blurb: 'Number bonds, addition stories with + and =, counting on, adding on, Mathematics Around Us, Thinking Aloud and What Have I Learnt?',
  sections: ['bonds', 'stories', 'around', 'think', 'learnt'],
  refs: ['pp. 18–31', '4 Let’s Try'],
  minutes: 60,
  cover: { scene: 'sea', sprites: ['turtle', 'jellyfish', 'seahorse', 'crab'] },
  slides: [
    s('title', 'Chapter 2 opener', 'TB pp. 18–19', () => <Title kicker="Textbook 1A · Chapter 2" title="Addition" sub="Can you make addition stories?" scene="beach" cast={[{ who: 'ravi', x: 22 }, { who: 'bolt', x: 74, flip: true }]} />),
    s('opener', 'Addition stories around us', 'TB pp. 18–19', () => (
      <Story
        scene="beach"
        cast={[{ who: 'ravi', x: 16 }, { who: 'bolt', x: 76, flip: true }]}
        lines={[
          { who: 'ravi', text: 'There are *5* packets of juice. *3* are apple juice. *2* are orange juice.', show: row(<><SpriteRow name="juice" n={3} size={3} /><SpriteRow name="juice" n={2} size={3} pal={{ Y: '#ff9a2e' }} /></>) },
          { who: 'bolt', text: '*4* butterflies are flying. *2* butterflies are joining them.', show: row(<><SpriteRow name="butterfly" n={4} size={2.6} /><SpriteRow name="butterfly" n={2} size={2.6} /></>) },
          { who: 'ravi', text: 'There are *6* butterflies altogether! Can you make other addition stories?' },
        ]}
      />
    ), ['The book shows birds; we use butterflies. Ask for other addition stories from the picture.']),
    s('bonds-6', 'Number Bonds: 6 seashells', 'TB p. 20', () => (
      <Story
        scene="beach"
        cast={[{ who: 'jessie', x: 16 }, { who: 'pip', x: 78, flip: true }]}
        lines={[
          { who: 'jessie', text: 'Ken and Siti pick *6* seashells each.', show: <SpriteRow name="shell" n={6} size={2.6} /> },
          { who: 'jessie', text: 'Ken: *2* and *4* make *6*.', show: <BondDiagram a={2} b={4} whole={6} size={1.2} /> },
          { who: 'pip', text: 'Siti: *5* and *1* make *6*. Is there another pair of numbers that makes 6?', show: <BondDiagram a={5} b={1} whole={6} size={1.2} /> },
        ]}
      />
    ), ['Introduce part, part, whole.'], ['Is there another pair of numbers that makes 6?']),
    s('bond-6', 'Every way to make 6', 'TB p. 20', () => <NumberBond wholes={[6]} start={6} />),
    c2.lt1a,
    c2.lt1b,
    s('apples', 'Addition Stories: put together', 'TB p. 22', () => <PutTogether sprite="apple" a={4} b={3} />, ['4 red apples and 3 green apples. Put them together and count: 7.']),
    s('plus-equals', 'Writing addition', 'TB p. 22', () => (
      <Teach
        title="The addition equation"
        scene="sky"
        guide={{ who: 'jessie', text: '4 + 3 is the same as 7!' }}
        cards={[
          { head: 'put together', body: '4 red and 3 green apples.', visual: row(<><SpriteRow name="apple" n={4} size={1.6} gap={0.1} /><SpriteRow name="apple" n={3} size={1.6} gap={0.1} pal={GREEN_APPLE} /></>) },
          { head: '4 and 3 make 7', body: 'Part, part, whole.', visual: <BondDiagram a={4} b={3} whole={7} size={0.85} /> },
          { head: '4 + 3 = 7', body: 'four plus three equals seven', visual: eq('4 + 3 = 7') },
          { head: 'we can also say', body: 'Adding 4 and 3 equals 7.', visual: <span className="lx-bignum-inline">7</span> },
        ]}
      />
    )),
    s('write-apples', 'Write the equation', 'TB p. 22', () => <EquationBuilder a={4} b={3} sprite="apple" basePal={GREEN_APPLE} text="There are 4 red apples. There are 3 green apples. How many apples are there altogether?" />),
    s('juice', 'Count on from 3', 'TB p. 23', () => <PutTogether sprite="juice" a={3} b={2} />, ['3 packets of apple juice and 2 of orange juice. Count on from 3: 3, 4, 5. 3 + 2 = 5.']),
    c2.lt2,
    s('sandwiches', 'Adding on: 1 more', 'TB p. 24', () => <EquationBuilder a={3} b={1} sprite="sandwich" text="There are 3 sandwiches on a plate. Leila makes 1 more sandwich. How many sandwiches are there altogether?" />, ['We add on when we are putting in more. There is 1 more: 3 + 1 = 4.']),
    c2.lt3,
    s('sea', 'Make addition stories', 'TB p. 25', () => <PictureStories groups={SEA} mode="add" scene="sea" title="Make as many addition stories as you can." />, ['Tap two groups to make a story, then write the equation. Pairs that make more than 10 are for later!']),
    s('buns', 'Count on from 2 or 6?', 'TB p. 26', () => <PutTogether sprite="bun" a={2} b={6} />, ['2 + 6 = 8. Should I count on from 2 or 6? Press “swap” and try both.'], ['Which is faster? Why?']),
    c2.lt4a,
    c2.lt4b,
    s('around', 'Mathematics Around Us: pocket money', 'TB p. 28', () => (
      <Story
        scene="market"
        cast={[{ who: 'jessie', x: 18 }, { who: 'ravi', x: 76, flip: true }]}
        lines={[
          { who: 'jessie', text: 'Xinyi gets *6* coins for her pocket money every week.', show: <SpriteRow name="coin" n={6} size={2.6} /> },
          { who: 'ravi', text: 'She uses *1* coin for her recess at school every day. How many coins does she use every week?', show: <SpriteRow name="coin" n={5} size={2.6} /> },
          { who: 'jessie', text: '*5* school days: *5* coins. She saves *1* coin each week.', show: <BondDiagram a={5} b={1} whole={6} size={1.2} /> },
          { who: 'ravi', text: 'How many coins can she save in *7* weeks?' },
        ]}
      />
    ), ['Talk about saving and spending. Accept answers that think about holidays.']),
    s('think-1', 'Thinking Aloud 1: are the 3 equations correct?', 'TB p. 29', () => <EqualsThink />),
    s('think-2', 'Thinking Aloud 2: bean bags', 'TB p. 29', () => <BeanBags take={7} />, ['5 blue and 5 green bean bags; Ken takes out any 7.']),
    s('learnt', 'What Have I Learnt?', 'TB pp. 30–31', () => (
      <Teach
        title="What have I learnt?"
        scene="sky"
        guide={{ who: 'bolt', text: 'Is it easier to count on or use number bonds?' }}
        cards={[
          { head: 'pairs that make 10', body: '5 + 5 = 10 and 2 + 8 = 10', visual: row(<><BondDiagram a={5} b={5} whole={10} size={0.7} /><BondDiagram a={2} b={8} whole={10} size={0.7} /></>) },
          { head: 'putting together', body: '4 + 2 = 6 rubber ducks. Count on: 4, 5, 6.', visual: row(<><SpriteRow name="duck" n={4} size={1.6} gap={0.1} /><SpriteRow name="duck" n={2} size={1.6} gap={0.1} /></>) },
          { head: 'putting in more', body: '5 + 1 = 6 balls in all. There is 1 more.', visual: <BondDiagram a={5} b={1} whole={6} size={0.85} /> },
        ]}
      />
    )),
  ],
}

// ---- Chapter 3: Subtraction ----

const c3 = {
  lt1a: s('lt1a', 'Let’s Try 1(a): sharing 4 pieces', 'TB p. 35 · Let’s Try 1', () => <NumberBond wholes={[4]} start={4} />, ['The chocolate bar has 4 pieces. How can Ken and Raju share them? 1 and 3, 2 and 2.']),
  lt1b: s('lt1b', 'Let’s Try 1(b): numbers that make 8', 'TB p. 35 · Let’s Try 1', () => <NumberBond wholes={[8]} start={8} />),
  lt2: s('lt2', 'Let’s Try 2: bees fly away', 'TB p. 38 · Let’s Try 2', () => <EquationBuilder op="-" kind="away" a={7} b={2} sprite="bee" text="There are 7 bees. 2 bees fly away. How many bees are left?" />),
  lt3: s('lt3', 'Let’s Try 3: yellow flowers', 'TB p. 39 · Let’s Try 3', () => <EquationBuilder op="-" kind="part" a={8} b={4} sprite="flower" basePal={YELLOW_FLOWER} partPal={RED_FLOWER} labels={['red', 'yellow']} />),
}

const PARK: Group[] = [
  { id: 'kids', sprite: 'ravi', n: 9, name: 'children', x: 4, y: 52, size: 2.8, part: { n: 3, name: 'playing football', rest: 'not playing football', style: 'tint', pal: { W: '#3d7be0' } } },
  { id: 'balloons', sprite: 'balloon', n: 7, name: 'balloons', x: 8, y: 2, size: 2.4, part: { n: 2, name: 'flying away', rest: 'left', style: 'gone' } },
  { id: 'bflies', sprite: 'butterfly', n: 5, name: 'butterflies', x: 52, y: 4, size: 2.2, part: { n: 1, name: 'flying away', verb: 'is', rest: 'left', style: 'gone' } },
  { id: 'ducks', sprite: 'duck', n: 6, name: 'ducks', x: 58, y: 40, size: 2.4, part: { n: 2, name: 'swimming away', rest: 'left', style: 'gone' } },
]

const KITES: Group[] = [
  { id: 'kites', sprite: 'kite', n: 8, name: 'kites', x: 10, y: 4, size: 3, part: { n: 3, name: 'yellow', rest: 'red', style: 'tint', pal: { R: '#ffd23f' } } },
  { id: 'kids', sprite: 'jessie', n: 10, name: 'children', x: 6, y: 58, size: 2.6, part: { n: 4, name: 'running', rest: 'standing in a row', style: 'tint', pal: { B: '#4fc35a' } } },
]

const tbCh3: Deck = {
  id: 'tb1a-c3',
  chapter: C3.id,
  kind: 'class',
  title: 'Subtraction · TB 1A pp. 32–45',
  blurb: 'Number bonds, taking away and counting back, finding the missing part, family of facts, Mathematics Around Us, Thinking Aloud and What Have I Learnt?',
  sections: ['bonds', 'stories', 'family', 'around', 'think', 'learnt'],
  refs: ['pp. 32–45', '4 Let’s Try'],
  minutes: 60,
  cover: { scene: 'field', sprites: ['kite', 'kite', 'balloon', 'balloon'] },
  slides: [
    s('title', 'Chapter 3 opener', 'TB pp. 32–33', () => <Title kicker="Textbook 1A · Chapter 3" title="Subtraction" sub="Can you make subtraction stories?" scene="sky" cast={[{ who: 'jessie', x: 22 }, { who: 'bolt', x: 74, flip: true }]} />),
    s('opener', 'Some balloons fly away', 'TB pp. 32–33', () => (
      <Story
        scene="pond"
        cast={[{ who: 'jessie', x: 16 }, { who: 'bolt', x: 76, flip: true }]}
        lines={[
          { who: 'jessie', text: 'Oh no! Some balloons are *flying away*.', show: <SpriteRow name="balloon" n={10} size={2.4} /> },
          { who: 'bolt', text: 'There are *6* balloons left. Can you make other subtraction stories?' },
        ]}
      />
    )),
    s('bonds-7', 'Number Bonds: 7 biscuits', 'TB p. 34', () => (
      <Story
        scene="class"
        cast={[{ who: 'ravi', x: 16 }, { who: 'pip', x: 78, flip: true }]}
        lines={[
          { who: 'ravi', text: 'There are *7* biscuits on the plate. There are many ways Hassan and Jiahao can share them.', show: <SpriteRow name="biscuit" n={7} size={2.4} /> },
          { who: 'ravi', text: '*2* and *5* make *7*.', show: <BondDiagram a={2} b={5} whole={7} size={1.2} /> },
          { who: 'pip', text: '*1* and *6* make *7*. Is there another pair of numbers that makes 7?', show: <BondDiagram a={1} b={6} whole={7} size={1.2} /> },
        ]}
      />
    )),
    s('bond-7', 'Every way to make 7', 'TB p. 34', () => <NumberBond wholes={[7]} start={7} />),
    c3.lt1a,
    c3.lt1b,
    s('cherries', 'Subtraction Stories: take away', 'TB p. 36', () => <TakeAway n={9} k={3} sprite="cherry" />, ['There are 9 cherries. 3 are taken away. Count how many are left.']),
    s('minus', 'Writing subtraction', 'TB p. 36', () => (
      <Teach
        title="The subtraction equation"
        scene="sky"
        guide={{ who: 'bolt', text: '9 − 3 is the same as 6!' }}
        cards={[
          { head: '3 and 6 make 9', body: 'Take away 3: 6 are left.', visual: <BondDiagram a={3} b={6} whole={9} size={0.85} /> },
          { head: '9 − 3 = 6', body: 'nine minus three equals six', visual: eq('9 − 3 = 6') },
          { head: 'we can also say', body: 'Subtracting 3 from 9 equals 6.', visual: <span className="lx-bignum-inline">6</span> },
        ]}
      />
    )),
    s('write-cherries', 'Write the equation', 'TB p. 36', () => <EquationBuilder op="-" kind="away" a={9} b={3} sprite="cherry" text="There are 9 cherries. 3 cherries are taken away. How many cherries are left?" />),
    s('balloons', 'Count back from 10', 'TB p. 37', () => <TakeAway n={10} k={4} sprite="balloon" />, ['4 balloons fly away. Count back from 10: 10, 9, 8, 7, 6. 10 − 4 = 6.']),
    s('frog', 'Taking away all: 1 − 1 = 0', 'TB p. 38', () => <EquationBuilder op="-" kind="away" a={1} b={1} sprite="pip" text="There is 1 frog on the leaf. The frog jumps off. How many frogs are left on the leaf?" />, ['There is 1 less. There is no frog left: 1 − 1 = 0.']),
    c3.lt2,
    s('birds', 'Finding the missing part', 'TB p. 39', () => <EquationBuilder op="-" kind="part" a={6} b={2} sprite="duck" partPal={GREY_DUCK} labels={['grey', 'yellow']} />, ['The book shows 6 birds, 2 grey. We subtract to find the yellow ones: 6 − 2 = 4.']),
    c3.lt3,
    s('park', 'Make subtraction stories', 'TB p. 40', () => <PictureStories groups={PARK} mode="sub" scene="park" title="Make as many subtraction stories as you can." />, ['Tap a group, tell the story, then write the equation.']),
    s('ladybirds', 'Family of Facts', 'TB p. 41', () => <FactFamily a={5} b={3} sprite="ladybug" />, ['8 ladybirds: 5 on the leaves, 3 flying. 5 + 3 = 8, 3 + 5 = 8, 8 − 3 = 5, 8 − 5 = 3.']),
    s('kites', 'Let’s Try 4: families of facts', 'TB p. 42 · Let’s Try 4', () => <PictureStories groups={KITES} mode="family" scene="field" title="Make as many families of facts as you can." />, ['Write 4 equations for each family of facts.']),
    s('around', 'Mathematics Around Us: trays of 10', 'TB p. 43', () => <MakeTenTray items={[{ sprite: 'bun', n: 8 }, { sprite: 'donut', n: 2 }, { sprite: 'cupcake', n: 9 }, { sprite: 'tart', n: 6 }]} />, ['How many more of each item is needed to have 10 on each tray? Press “new tray” for the next item.']),
    s('think', 'Thinking Aloud: mangoes', 'TB p. 43', () => <Mangoes />, ['Leila has 1 fewer mango than Jiahao. Jiahao has 1 more mango than Ken. (Our characters stand in.)']),
    s('learnt', 'What Have I Learnt?', 'TB pp. 44–45', () => (
      <Teach
        title="What have I learnt?"
        scene="sky"
        guide={{ who: 'jessie', text: 'Take away, count back, find the part!' }}
        cards={[
          { head: 'taking away', body: '7 − 1 = 6 biscuits left. 1 less.', visual: <BondDiagram a={1} b={6} whole={7} size={0.8} /> },
          { head: 'count back', body: '10 − 2 = 8: 10, 9, 8.', visual: row(<><NumCard n={10} size={3.2} /><NumCard n={9} size={3.2} /><NumCard n={8} size={3.2} /></>) },
          { head: 'missing part', body: '3 and 4 make 7. 7 − 3 = 4.', visual: <BondDiagram a={3} b="?" whole={7} size={0.8} /> },
          { head: 'family of facts', body: '5 + 4 = 9, 4 + 5 = 9, 9 − 4 = 5, 9 − 5 = 4', visual: <BondDiagram a={5} b={4} whole={9} size={0.8} /> },
        ]}
      />
    )),
  ],
}

// ---------------------------------------------------------------------------
// Let's Try packages: every Let's Try, self-paced, scored
// ---------------------------------------------------------------------------

function letsTry(id: string, ch: Chapter, sprites: SpriteName[], items: SlideDef[], extra: SlideDef[] = []): Deck {
  return {
    id,
    chapter: ch.id,
    kind: 'student',
    title: `Let’s Try · Chapter ${ch.number}`,
    blurb: `Every Let’s Try in ${ch.title} (TB 1A ${ch.pages}), self-paced with stars.`,
    sections: ch.sections.map((x) => x.id).filter((x) => x !== 'around' && x !== 'think' && x !== 'learnt'),
    refs: [`${items.length} Let’s Try`],
    minutes: 20,
    cover: { scene: 'sky', sprites },
    slides: [
      { id: 'title', title: 'Start', render: () => <Title kicker={`Textbook 1A · Chapter ${ch.number}`} title="Let’s Try!" sub={ch.title} scene="sky" cast={[{ who: 'jessie', x: 26 }, { who: 'pip', x: 70, flip: true }]} /> },
      ...[...items, ...extra].map((x) => ({ ...x, scored: true })),
    ],
  }
}

const tryCh1 = letsTry('tb1a-c1-try', C1, ['star', 'star', 'star'], Object.values(c1))
const tryCh2 = letsTry('tb1a-c2-try', C2, ['star', 'shell', 'star'], Object.values(c2))
const tryCh3 = letsTry('tb1a-c3-try', C3, ['star', 'bee', 'star'], Object.values(c3), [
  s('lt4', 'Let’s Try 4: a family of facts', 'TB p. 42 · Let’s Try 4', () => <FactFamily a={5} b={3} sprite="kite" />),
])

export const TB_DECKS: Deck[] = [tbCh1, tryCh1, tbCh2, tryCh2, tbCh3, tryCh3]

