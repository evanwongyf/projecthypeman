import type { ReactNode } from 'react'
import type { Chapter, Deck, SlideDef } from './decks'
import { Sprite, type SpriteName } from './pixel'
import { BondDiagram, DotCard, NumCard, SpriteRow, type Scene } from './kit'
import { Story, Teach, Title, type CastSpot } from './scenes'
import { CountTap, FlashDots, Gallery, NumberTape, NumberTrain, TenFrameBuild } from './counting'
import { AROUND_US_TB, AROUND_US_TB_MORE, CardCompare, Conservation, MatchPairs, Quiz, SortBins, WhichSet } from './comparing'
import { AddMachine, BeanBags, EqualsThink, EquationBuilder, FactHunt, HiddenCubes, NumberBond, PutTogether } from './addition'
import { FactFamily, FactFlash, FlyAway, MakeTenTray, Mangoes, TakeAway } from './subtraction'
import { CountAnything, CountCompare, PictureStories, type Picture } from './tb'

/**
 * Primary Mathematics Textbook 1A, chapters 1 to 3. Each chapter is split the
 * way the book is: an opener, then one deck per section (Counting to 10,
 * Comparing Numbers, …), each Let's Try as its own practice deck with extra
 * "try more" questions, and a toolkit. Every slide names its textbook page.
 * The maths and the numbers are the book's; the people, things and stories
 * are our own, so nothing in the lessons copies a textbook name or object.
 */

const row = (children: ReactNode) => <div style={{ display: 'flex', gap: '1em', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>{children}</div>
const eq = (text: string) => <div className="lx-eq">{text}</div>
const YELLOW_TULIP = { R: '#ffd23f' }
const ORANGE_BRICK = { B: '#ff9a2e', b: '#c96a0a' }
const BLUE_ROCKET = { R: '#3d7be0' }
const GREEN_PLUM = { V: '#7cc242' }
const PINK_OCTO = { V: '#ff8fb8' }
const PINK_GEM = { C: '#ff9ccf', b: '#d0508a' }
const BLUE_SOCK = { R: '#3d7be0' }
const RED_SOCK = { R: '#e8423f' }
const GOLD_DUMPLING = { W: '#ffe2a0', E: '#d9a85a' }
const YELLOW_LOLLY = { P: '#ffd23f', V: '#ff9a2e' }

type Sec = [id: string, name: string, pages: string]

export function chapter(n: number, title: string, pages: string, sections: Sec[], book = '1A'): Chapter {
  const b = book.toLowerCase()
  return {
    id: `p${book[0]}-tb${b}-c${n}`,
    level: `p${book[0]}`,
    source: 'tb',
    slug: `${b}-c${n}`,
    book,
    pages,
    number: n,
    title,
    sections: sections.map(([id, name, p]) => ({ id, name, label: `${name} · ${p}` })),
  }
}

export const TB_CHAPTERS: Chapter[] = [
  chapter(1, 'Numbers to 10', 'pp. 2–17', [
    ['opener', 'Chapter Opener', 'pp. 2–3'],
    ['count', 'Counting to 10', 'pp. 4–7'],
    ['compare', 'Comparing Numbers', 'pp. 8–13'],
    ['around', 'Mathematics Around Us', 'p. 14'],
    ['think', 'Thinking Aloud', 'pp. 15–16'],
    ['learnt', 'What Have I Learnt?', 'p. 17'],
  ]),
  chapter(2, 'Addition', 'pp. 18–31', [
    ['opener', 'Chapter Opener', 'pp. 18–19'],
    ['bonds', 'Number Bonds', 'pp. 20–21'],
    ['stories', 'Addition Stories', 'pp. 22–27'],
    ['around', 'Mathematics Around Us', 'p. 28'],
    ['think', 'Thinking Aloud', 'p. 29'],
    ['learnt', 'What Have I Learnt?', 'pp. 30–31'],
  ]),
  chapter(3, 'Subtraction', 'pp. 32–45', [
    ['opener', 'Chapter Opener', 'pp. 32–33'],
    ['bonds', 'Number Bonds', 'pp. 34–35'],
    ['stories', 'Subtraction Stories', 'pp. 36–40'],
    ['family', 'Family of Facts', 'pp. 41–42'],
    ['around', 'Mathematics Around Us', 'p. 43'],
    ['think', 'Thinking Aloud', 'p. 43'],
    ['learnt', 'What Have I Learnt?', 'pp. 44–45'],
  ]),
]

const [C1, C2, C3] = TB_CHAPTERS

export const s = (id: string, title: string, ref: string, render: () => ReactNode, notes?: string[], ask?: string[], scene?: Scene): SlideDef => ({ id, title, ref, render, notes, ask, scene })

const CASTS: CastSpot[][] = [
  [{ who: 'pip', x: 22 }, { who: 'jessie', x: 74, flip: true }],
  [{ who: 'ravi', x: 22 }, { who: 'bolt', x: 74, flip: true }],
  [{ who: 'jessie', x: 24 }, { who: 'bolt', x: 72, flip: true }],
  [{ who: 'bolt', x: 26 }, { who: 'pip', x: 70, flip: true }],
]

/** One deck per textbook section, opening with a title slide. */
export function section(ch: Chapter, sid: string, blurb: string, cover: { scene: Scene; sprites: SpriteName[] }, slides: SlideDef[], minutes = 15): Deck {
  const sec = ch.sections.find((x) => x.id === sid)!
  const pages = sec.label!.split(' · ').pop()!
  const i = ch.sections.indexOf(sec)
  return {
    id: `tb${ch.book!.toLowerCase()}-c${ch.number}-${sid}`,
    chapter: ch.id,
    kind: 'class',
    title: sec.name,
    blurb,
    sections: [sid],
    refs: [`TB ${ch.book} ${pages}`],
    minutes,
    cover,
    slides: [
      s('title', sec.name, `TB ${pages}`, () => <Title kicker={`Textbook ${ch.book} · Chapter ${ch.number} · ${pages}`} title={sec.name} sub={ch.title} scene={cover.scene} cast={CASTS[(ch.number + i) % CASTS.length]} />),
      ...slides,
    ],
  }
}

/** One deck per Let's Try: the book's questions, then more like them. All scored. */
export function letsTry(ch: Chapter, n: number, sid: string, page: string, name: string, cover: { scene: Scene; sprites: SpriteName[] }, book: SlideDef[], more: SlideDef[]): Deck {
  return {
    id: `tb${ch.book!.toLowerCase()}-c${ch.number}-lt${n}`,
    chapter: ch.id,
    kind: 'student',
    title: `Let’s Try ${n} · ${name}`,
    blurb: `TB ${ch.book} p. ${page}: the ${book.length === 1 ? 'question' : `${book.length} questions`} from the book, then ${more.length} more to try with new things and places.`,
    sections: [sid],
    refs: [`TB p. ${page}`, `${book.length} + ${more.length} more`],
    minutes: 10,
    cover,
    slides: [
      { id: 'title', title: 'Start', render: () => <Title kicker={`Textbook ${ch.book} · Chapter ${ch.number} · p. ${page}`} title={`Let’s Try ${n}`} sub={name} scene={cover.scene} cast={CASTS[n % CASTS.length]} /> },
      ...book.map((x) => ({ ...x, scored: true })),
      { id: 'more', title: 'Try more!', render: () => <Title kicker={`Let’s Try ${n}`} title="Try more!" sub="New things, new places." scene="space" cast={[{ who: 'bolt', x: 30 }, { who: 'pip', x: 68, flip: true }]} /> },
      ...more.map((x, i) => ({ ...x, id: `more-${i}`, title: `More: ${x.title}`, scored: true })),
    ],
  }
}

export function tool(ch: Chapter, id: string, title: string, blurb: string, sid: string, scene: Scene, sprites: SpriteName[], el: () => ReactNode): Deck {
  return { id: `tb-tool-${id}`, chapter: ch.id, kind: 'tool', title, blurb, sections: [sid], refs: [], minutes: 0, cover: { scene, sprites }, slides: [{ id: 'tool', title, render: el }] }
}

// ---------------------------------------------------------------------------
// Pictures for the "make as many stories as you can" pages
// ---------------------------------------------------------------------------

const SEA: Picture = {
  name: 'sea',
  scene: 'sea',
  groups: [
    { id: 'oo', sprite: 'octopus', n: 7, name: 'orange octopuses', x: 4, y: 2, size: 2 },
    { id: 'op', sprite: 'octopus', n: 3, name: 'pink octopuses', x: 48, y: 2, size: 2, pal: PINK_OCTO },
    { id: 'wh', sprite: 'whale', n: 3, name: 'whales', x: 58, y: 24, size: 2.6 },
    { id: 'sn', sprite: 'snail', n: 4, name: 'sea snails', x: 4, y: 40, size: 2 },
    { id: 'gm', sprite: 'gem', n: 5, name: 'shiny gems', x: 26, y: 64, size: 2 },
    { id: 'cw', sprite: 'crown', n: 2, name: 'golden crowns', x: 62, y: 70, size: 2.4 },
  ],
}

const FARM: Picture = {
  name: 'farm',
  scene: 'farm',
  groups: [
    { id: 'ch', sprite: 'chick', n: 6, name: 'chicks', x: 4, y: 56, size: 2.2, part: { n: 2, name: 'walking away', rest: 'left', style: 'gone' } },
    { id: 'pg', sprite: 'pig', n: 3, name: 'pigs', x: 40, y: 58, size: 2.6 },
    { id: 'sh', sprite: 'sheep', n: 5, name: 'sheep', x: 64, y: 54, size: 2.4, part: { n: 1, name: 'black', verb: 'is', rest: 'white', style: 'tint', pal: { W: '#3a3f52' } } },
    { id: 'dg', sprite: 'dog', n: 2, name: 'dogs', x: 6, y: 6, size: 2.6 },
    { id: 'tu', sprite: 'tulip', n: 7, name: 'tulips', x: 36, y: 8, size: 2, part: { n: 3, name: 'yellow', rest: 'red', style: 'tint', pal: YELLOW_TULIP } },
    { id: 'bf', sprite: 'butterfly', n: 4, name: 'butterflies', x: 70, y: 6, size: 2 },
  ],
}

const KITCHEN: Picture = {
  name: 'kitchen',
  scene: 'kitchen',
  groups: [
    { id: 'dp', sprite: 'dumpling', n: 8, name: 'dumplings', x: 4, y: 72, size: 1.8, part: { n: 3, name: 'eaten', rest: 'left', style: 'gone' } },
    { id: 'lm', sprite: 'lemon', n: 4, name: 'lemons', x: 40, y: 72, size: 2.2 },
    { id: 'bn', sprite: 'starfruit', n: 3, name: 'starfruits', x: 66, y: 72, size: 2.2 },
    { id: 'pc', sprite: 'pretzel', n: 7, name: 'pretzels', x: 6, y: 10, size: 2.2, part: { n: 2, name: 'eaten', rest: 'left', style: 'gone' } },
    { id: 'gr', sprite: 'grapes', n: 2, name: 'bunches of grapes', x: 50, y: 12, size: 2.2 },
    { id: 'pl', sprite: 'plum', n: 6, name: 'plums', x: 50, y: 38, size: 2, part: { n: 2, name: 'green', rest: 'purple', style: 'tint', pal: GREEN_PLUM } },
  ],
}

const TOYSHOP: Picture = {
  name: 'toy shop',
  scene: 'toyshop',
  groups: [
    { id: 'td', sprite: 'panda', n: 5, name: 'toy pandas', x: 4, y: 4, size: 2.6, part: { n: 2, name: 'sold', rest: 'left', style: 'gone' } },
    { id: 'rk', sprite: 'rocket', n: 6, name: 'toy rockets', x: 48, y: 6, size: 1.8, part: { n: 4, name: 'blue', rest: 'red', style: 'tint', pal: BLUE_ROCKET } },
    { id: 'dc', sprite: 'dice', n: 3, name: 'dice', x: 6, y: 40, size: 2.2 },
    { id: 'dr', sprite: 'drum', n: 4, name: 'drums', x: 44, y: 40, size: 2.2 },
    { id: 'ht', sprite: 'hat', n: 5, name: 'hats', x: 8, y: 74, size: 2 },
    { id: 'lp', sprite: 'jelly', n: 4, name: 'jellies', x: 54, y: 72, size: 2.2, part: { n: 1, name: 'eaten', verb: 'is', rest: 'left', style: 'gone' } },
  ],
}

const GARDEN: Picture = {
  name: 'garden',
  scene: 'garden',
  groups: [
    { id: 'tu', sprite: 'tulip', n: 7, name: 'tulips', x: 4, y: 60, size: 2.4, part: { n: 3, name: 'yellow', rest: 'red', style: 'tint', pal: YELLOW_TULIP } },
    { id: 'bf', sprite: 'butterfly', n: 4, name: 'butterflies', x: 8, y: 6, size: 2.2, part: { n: 1, name: 'flying away', verb: 'is', rest: 'left', style: 'gone' } },
    { id: 'sn', sprite: 'snail', n: 5, name: 'snails', x: 54, y: 10, size: 2 },
    { id: 'cc', sprite: 'cactus', n: 3, name: 'cactus plants', x: 60, y: 62, size: 2.2 },
    { id: 'ac', sprite: 'acorn', n: 6, name: 'acorns', x: 34, y: 12, size: 2, part: { n: 2, name: 'falling', rest: 'on the tree', style: 'gone' } },
    { id: 'ow', sprite: 'owl', n: 2, name: 'owls', x: 80, y: 14, size: 2 },
  ],
}

const PARK: Picture = {
  name: 'playground',
  scene: 'park',
  groups: [
    { id: 'kids', sprite: 'ravi', n: 9, name: 'children', x: 4, y: 52, size: 2.8, part: { n: 3, name: 'in blue shirts', rest: 'in white shirts', style: 'tint', pal: { W: '#3d7be0' } } },
    { id: 'kites', sprite: 'kite', n: 7, name: 'kites', x: 8, y: 2, size: 2.4, part: { n: 2, name: 'flying away', rest: 'left', style: 'gone' } },
    { id: 'bflies', sprite: 'butterfly', n: 5, name: 'butterflies', x: 52, y: 4, size: 2.2, part: { n: 1, name: 'flying away', verb: 'is', rest: 'left', style: 'gone' } },
    { id: 'hats', sprite: 'hat', n: 6, name: 'hats', x: 58, y: 44, size: 2.2, part: { n: 2, name: 'blown away', rest: 'left', style: 'gone' } },
  ],
}

const KITES: Picture = {
  name: 'kites',
  scene: 'field',
  groups: [
    { id: 'kites', sprite: 'kite', n: 8, name: 'kites', x: 10, y: 4, size: 3, part: { n: 3, name: 'yellow', rest: 'red', style: 'tint', pal: { R: '#ffd23f' } } },
    { id: 'kids', sprite: 'jessie', n: 10, name: 'children', x: 6, y: 58, size: 2.6, part: { n: 4, name: 'running', rest: 'standing in a row', style: 'tint', pal: { B: '#4fc35a' } } },
  ],
}

// ===========================================================================
// Chapter 1: Numbers to 10 (TB pp. 2–17)
// ===========================================================================

const c1Opener = section(C1, 'opener', 'What are the different things that we can count? Kites and tulips in the garden, then counting around the farm.', { scene: 'garden', sprites: ['kite', 'kite', 'kite', 'tulip'] }, [
  s('pond', 'In the garden', 'TB pp. 2–3', () => (
    <Story
      scene="garden"
      cast={[{ who: 'pip', x: 14 }, { who: 'jessie', x: 78, flip: true }]}
      props={[{ sprite: 'kite', x: 38, y: 14, size: 2.6 }, { sprite: 'kite', x: 50, y: 8, size: 2.6 }, { sprite: 'kite', x: 62, y: 16, size: 2.6 }]}
      lines={[
        { who: 'jessie', text: 'Look at the garden! What are the *different things* we can count?', show: row(<><Sprite name="kite" size={3.4} /><Sprite name="tulip" size={3} /><Sprite name="snail" size={3} /><Sprite name="butterfly" size={3} /></>) },
        { who: 'pip', text: 'There are *3* kites.', show: <SpriteRow name="kite" n={3} size={3.4} /> },
        { who: 'jessie', text: '1, 2, 3, 4, 5, 6, 7, 8, 9. There are *9* tulips!', show: <SpriteRow name="tulip" n={9} size={2.4} /> },
      ]}
    />
  ), ['Let pupils name everything they can count before counting.'], ['What are the different things that we can count?']),
  s('count-pond', 'Count in the garden', 'TB p. 3', () => <CountTap groups={[{ sprite: 'kite', n: 3 }, { sprite: 'tulip', n: 9 }, { sprite: 'snail', n: 5 }, { sprite: 'butterfly', n: 4 }]} scene="garden" />, ['Tap each one once; the last number tells how many.']),
  s('count-farm', 'More: count at the farm', 'TB p. 3 · more', () => <CountTap groups={[{ sprite: 'chick', n: 7 }, { sprite: 'pig', n: 3 }, { sprite: 'sheep', n: 5 }, { sprite: 'dog', n: 2 }, { sprite: 'owl', n: 4 }]} scene="farm" />, ['A new place to count: what can we count at the farm?']),
])

const c1Count = section(C1, 'count', 'Numbers 0 to 10 with words, counting on and back, 1 more and 1 less.', { scene: 'sky', sprites: ['bolt', 'heart', 'heart'] }, [
  s('numbers', '0 to 10: numerals and words', 'TB pp. 4–5', () => <Gallery />, ['Press → to add one more. Read each numeral and word: zero, one, two… ten.'], ['What does zero mean?']),
  s('tenframe', 'More: show it on a ten-frame', 'TB pp. 4–5 · more', () => <TenFrameBuild targets={[4, 9, 0, 6, 10, 2]} />),
  s('flash', 'More: quick look', 'TB pp. 4–5 · more', () => <FlashDots />, ['Flash a dot card; how many without counting one by one?']),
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
  s('train', 'More: the number caterpillar', 'TB p. 7 · more', () => <NumberTrain look="caterpillar" dir="up" missing={2} />, ['A warm-up for Let’s Try 1 and 2. Press “new caterpillar” for more.']),
])

const c1Compare = section(C1, 'compare', 'Match and compare, more and fewer, and greater than / smaller than.', { scene: 'garden', sprites: ['snail', 'tulip', 'snail', 'tulip'] }, [
  s('match-same', 'Match and compare', 'TB p. 8', () => <MatchPairs a={{ sprite: 'panda', n: 3 }} b={{ sprite: 'hat', n: 3 }} />, ['Give each panda one hat. They have the same number.'], undefined, 'toyshop'),
  s('children-cups', 'More and fewer', 'TB p. 9', () => <MatchPairs a={{ sprite: 'ravi', n: 6 }} b={{ sprite: 'umbrella', n: 3 }} />, ['There are more children than umbrellas. There are fewer umbrellas than children.'], undefined, 'park'),
  s('rabbits', 'Match, count and compare', 'TB p. 10', () => <MatchPairs a={{ sprite: 'snail', n: 8 }} b={{ sprite: 'tulip', n: 10 }} />, ['Set B has more. Set A has fewer. Set B has 2 more: the tulips left over.'], ['How many more tulips are there?'], 'garden'),
  s('words', 'The words we use', 'TB pp. 8–13', () => (
    <Teach
      title="Comparing words"
      scene="sky"
      guide={{ who: 'ravi', text: 'Things: more or fewer. Numbers: greater or smaller!' }}
      cards={[
        { head: 'the same', body: 'Every one has a partner.', visual: row(<><SpriteRow name="dog" n={3} size={1.6} gap={0.1} /><SpriteRow name="hat" n={3} size={1.6} gap={0.1} /></>) },
        { head: 'more / fewer', body: 'More dogs than hats. Fewer hats than dogs.', visual: row(<><SpriteRow name="dog" n={4} size={1.6} gap={0.1} /><SpriteRow name="hat" n={2} size={1.6} gap={0.1} /></>) },
        { head: 'greater / smaller', body: '8 is greater than 5. 5 is smaller than 8.', visual: row(<><NumCard n={8} size={4} /><NumCard n={5} size={4} /></>) },
      ]}
    />
  )),
  s('cc-greater', 'Count and compare: greater than', 'TB p. 12', () => <CountCompare a={{ sprite: 'lemon', n: 8, size: 2.6 }} b={{ sprite: 'lemon', n: 5, size: 2.6 }} rel="greater" />, ['Set A has more. 8 is greater than 5.']),
  s('cc-smaller', 'Count and compare: smaller than', 'TB p. 12', () => <CountCompare a={{ sprite: 'plum', n: 3, size: 2.6 }} b={{ sprite: 'plum', n: 10, size: 2.6 }} labels={['Set C', 'Set D']} rel="smaller" />, ['Set C has fewer. 3 is smaller than 10.']),
  s('cc-both', 'Greater than and smaller than', 'TB p. 13', () => <CountCompare a={{ sprite: 'tulip', n: 5, size: 2.6 }} b={{ sprite: 'tulip', n: 3, size: 2.6, pal: YELLOW_TULIP }} rel="both" />, ['5 is greater than 3. 3 is smaller than 5.']),
  s('which-more', 'More: which set has more?', 'TB p. 11 · more', () => <WhichSet />, ['Random sets, some with bigger pictures. Press R for another.'], undefined, 'farm'),
  s('flip', 'More: flip and compare', 'TB p. 13 · more', () => <CardCompare />, undefined, undefined, 'toyshop'),
])

const c1Around = section(C1, 'around', 'How are numbers used? Numbers that count, and numbers that are names.', { scene: 'market', sprites: ['tram', 'locker'] }, [
  s('around', 'Which numbers are used in counting?', 'TB p. 14', () => <SortBins items={AROUND_US_TB} />, ['Tram 2, Locker 7 and Ride 5 are names, not counts. 4 owls, 6 marbles and 3 lemons are counts.'], ['Can you give more examples of numbers used in counting and not used in counting?']),
  s('around-more', 'More: around the neighbourhood', 'TB p. 14 · more', () => <SortBins items={AROUND_US_TB_MORE} />, ['Tram 8, Locker 3 and Kite 9 are names. 7 acorns, 5 socks and 2 drums are counts.'], undefined, 'park'),
])

const c1Think = section(C1, 'think', 'Who is correct? Spreading out and size do not change how many.', { scene: 'class', sprites: ['jessie', 'ravi'] }, [
  s('think-1', 'Thinking Aloud 1: drums', 'TB p. 15', () => <Conservation variant="spread" spread={{ sprite: 'drum', many: 'drums' }} />, ['The drums are spread out differently, but there are 4 of each.']),
  s('think-2', 'Thinking Aloud 2: socks', 'TB p. 16', () => <Conservation variant="apples" pair={{ sprite: 'sock', many: 'socks', colours: ['blue', 'red'], pal: BLUE_SOCK }} />, ['Both have 9 socks: neither child is correct.']),
  s('think-3', 'More: pandas and acorns', 'TB pp. 15–16 · more', () => <Conservation variant="size" sizes={{ big: { sprite: 'panda', many: 'pandas' }, small: { sprite: 'acorn', many: 'acorns' } }} />, ['Bigger does not mean more. Count to check!'], undefined, 'garden'),
])

const c1Learnt = section(C1, 'learnt', 'Counting to 10 and comparing numbers: a summary and a quick review.', { scene: 'space', sprites: ['trophy', 'heart', 'heart'] }, [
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
  s('review', 'Review', 'TB p. 17 · review', () => (
    <Quiz
      title="review"
      qs={[
        { prompt: 'How many toy pandas?', visual: <SpriteRow name="panda" n={7} size={3} />, options: [6, 7, 8], answer: 7 },
        { prompt: 'Which word is 4?', visual: <NumCard n={4} size={7} />, options: ['four', 'five', 'fourteen'], answer: 'four' },
        { prompt: 'Which is greater?', visual: row(<><NumCard n={9} size={6} /><NumCard n={6} size={6} /></>), options: [9, 6], answer: 9 },
        { prompt: 'More kites or more drums?', visual: <div style={{ display: 'grid', gap: '0.5em' }}><SpriteRow name="kite" n={3} size={2.6} /><SpriteRow name="drum" n={5} size={2} /></div>, options: ['kites', 'drums', 'the same'], answer: 'drums' },
        { prompt: 'What comes next? 3, 2, 1, …', visual: row([3, 2, 1].map((n) => <NumCard key={n} n={n} size={5} />)), options: [0, 4, 2], answer: 0 },
      ]}
    />
  )),
])

const c1Tries: Deck[] = [
  letsTry(C1, 1, 'count', '7', 'Missing numbers', { scene: 'garden', sprites: ['bolt', 'heart'] },
    [s('a', 'Let’s Try 1(a)', 'TB p. 7', () => <NumberTrain look="caterpillar" seq={[4, 5, 6, 7, 8, 9, 10]} hidden={[3, 4, 6]} />), s('b', 'Let’s Try 1(b)', 'TB p. 7', () => <NumberTrain look="caterpillar" seq={[9, 8, 7, 6, 5, 4, 3]} hidden={[3, 5, 6]} />)],
    [s('m1', 'count on', 'more', () => <NumberTrain look="caterpillar" seq={[2, 3, 4, 5, 6, 7]} hidden={[2, 4]} />), s('m2', 'count back', 'more', () => <NumberTrain look="caterpillar" seq={[10, 9, 8, 7, 6]} hidden={[2, 3]} />), s('m3', 'from 0', 'more', () => <NumberTrain look="caterpillar" seq={[0, 1, 2, 3, 4, 5]} hidden={[1, 4, 5]} />)]),
  letsTry(C1, 2, 'count', '7', 'What comes next?', { scene: 'garden', sprites: ['pip', 'heart'] },
    [s('a', 'Let’s Try 2(a)', 'TB p. 7', () => <NumberTrain look="caterpillar" seq={[8, 7, 6, 5]} hidden={[3]} />), s('b', 'Let’s Try 2(b)', 'TB p. 7', () => <NumberTrain look="caterpillar" seq={[1, 2, 3, 4, 5]} hidden={[4]} />)],
    [s('m1', 'up to 10', 'more', () => <NumberTrain look="caterpillar" seq={[6, 7, 8, 9, 10]} hidden={[4]} />), s('m2', 'down to 0', 'more', () => <NumberTrain look="caterpillar" seq={[3, 2, 1, 0]} hidden={[3]} />)]),
  letsTry(C1, 3, 'compare', '8', 'Do they have the same number?', { scene: 'garden', sprites: ['panda', 'drum', 'owl', 'acorn'] },
    [s('a', 'Let’s Try 3(a)', 'TB p. 8', () => <MatchPairs a={{ sprite: 'panda', n: 4 }} b={{ sprite: 'drum', n: 5 }} />, ['Give each panda one drum. One drum is left: not the same number.'], undefined, 'park'), s('b', 'Let’s Try 3(b)', 'TB p. 8', () => <MatchPairs a={{ sprite: 'owl', n: 6 }} b={{ sprite: 'acorn', n: 6 }} />, ['Every owl has an acorn partner: the same number.'], undefined, 'garden')],
    [s('m1', 'dogs and hats', 'more', () => <MatchPairs a={{ sprite: 'dog', n: 5 }} b={{ sprite: 'hat', n: 5 }} />, undefined, undefined, 'park'), s('m2', 'chicks and whistles', 'more', () => <MatchPairs a={{ sprite: 'chick', n: 6 }} b={{ sprite: 'whistle', n: 4 }} />, undefined, undefined, 'farm')]),
  letsTry(C1, 4, 'compare', '9', 'More and fewer', { scene: 'field', sprites: ['kite', 'ravi', 'kite'] },
    [s('a', 'Let’s Try 4', 'TB p. 9', () => <MatchPairs a={{ sprite: 'kite', n: 6 }} b={{ sprite: 'ravi', n: 5 }} />, ['There are more kites than children. There are fewer children than kites.'], undefined, 'field')],
    [s('m1', 'socks', 'more', () => <MatchPairs a={{ sprite: 'jessie', n: 6 }} b={{ sprite: 'sock', n: 4 }} />, undefined, undefined, 'class'), s('m2', 'popsicles', 'more', () => <MatchPairs a={{ sprite: 'ravi', n: 3 }} b={{ sprite: 'popsicle', n: 5 }} />, undefined, undefined, 'beach')]),
  letsTry(C1, 5, 'compare', '11', 'Which set has more or fewer?', { scene: 'garden', sprites: ['tulip', 'tulip', 'whale'] },
    [s('a', 'Let’s Try 5(a)', 'TB p. 11', () => <WhichSet fixed={{ a: { sprite: 'tulip', n: 7, size: 2.8 }, b: { sprite: 'tulip', n: 6, size: 2.8, pal: YELLOW_TULIP }, ask: 'more' }} />, undefined, undefined, 'garden'), s('b', 'Let’s Try 5(b)', 'TB p. 11', () => <WhichSet fixed={{ a: { sprite: 'whale', n: 2, size: 4.4 }, b: { sprite: 'whale', n: 4, size: 2.2 }, ask: 'fewer' }} />, ['Set C has big whales, but only 2.'], undefined, 'sea')],
    [s('m1', 'popsicles and jellies', 'more', () => <WhichSet fixed={{ a: { sprite: 'popsicle', n: 3, size: 4.4 }, b: { sprite: 'jelly', n: 7, size: 2.2 }, ask: 'more' }} />, undefined, undefined, 'market'), s('m2', 'acorns and cactus plants', 'more', () => <WhichSet fixed={{ a: { sprite: 'acorn', n: 8, size: 2.2 }, b: { sprite: 'cactus', n: 5, size: 3.4 }, ask: 'fewer' }} />, undefined, undefined, 'garden')]),
  letsTry(C1, 6, 'compare', '12', 'Count and compare', { scene: 'toyshop', sprites: ['brick', 'brick', 'brick'] },
    [s('a', 'Let’s Try 6', 'TB p. 12', () => <CountCompare a={{ sprite: 'brick', n: 6, size: 2.2 }} b={{ sprite: 'brick', n: 4, size: 2.2, pal: ORANGE_BRICK }} labels={['Set E', 'Set F']} rel="both" />)],
    [s('m1', 'dogs and chicks', 'more', () => <CountCompare a={{ sprite: 'dog', n: 7, size: 2.2 }} b={{ sprite: 'chick', n: 4, size: 2.2 }} rel="both" />, undefined, undefined, 'farm'), s('m2', 'socks and paintbrushes', 'more', () => <CountCompare a={{ sprite: 'sock', n: 2, size: 2.4 }} b={{ sprite: 'paintbrush', n: 9, size: 2.6 }} rel="both" />, undefined, undefined, 'class')]),
  letsTry(C1, 7, 'compare', '13', 'Greater than, smaller than', { scene: 'kitchen', sprites: ['plum', 'dumpling', 'plum'] },
    [s('a', 'Let’s Try 7(a)', 'TB p. 13', () => <CountCompare a={{ sprite: 'plum', n: 2, size: 2.8 }} b={{ sprite: 'plum', n: 8, size: 2.8 }} rel="greater" />), s('b', 'Let’s Try 7(b)', 'TB p. 13', () => <CountCompare a={{ sprite: 'dumpling', n: 9, size: 2.4 }} b={{ sprite: 'dumpling', n: 7, size: 2.4, pal: GOLD_DUMPLING }} rel="smaller" />)],
    [s('m1', 'rockets and kites', 'more', () => <CountCompare a={{ sprite: 'rocket', n: 6, size: 2.4 }} b={{ sprite: 'kite', n: 3, size: 2.2 }} rel="greater" />, undefined, undefined, 'park'), s('m2', 'gems', 'more', () => <CountCompare a={{ sprite: 'gem', n: 4, size: 2.2 }} b={{ sprite: 'gem', n: 10, size: 2.2, pal: PINK_GEM }} rel="smaller" />, undefined, undefined, 'toyshop')]),
]

const c1Tools: Deck[] = [
  tool(C1, 'count', 'Count anything', 'Four random sets of things to tap and count. Press R for new things.', 'count', 'farm', ['chick', 'pig', 'dog'], () => <CountAnything />),
  tool(C1, 'train', 'Number caterpillar', 'Missing numbers, counting on or back.', 'count', 'garden', ['bolt'], () => <NumberTrain look="caterpillar" dir="up" missing={2} />),
  tool(C1, 'tape', 'Number tape', '1 more and 1 less; hide numbers to ask what is missing.', 'count', 'sky', ['pip'], () => <NumberTape mode="hop" />),
  tool(C1, 'match', 'Match and compare', 'Random pairs: give each one a partner, then more, fewer or the same.', 'compare', 'garden', ['dog', 'hat'], () => <MatchPairs />),
  tool(C1, 'which', 'Which set has more?', 'Random sets, sometimes with bigger pictures for the smaller set.', 'compare', 'market', ['popsicle', 'jelly'], () => <WhichSet />),
  tool(C1, 'cc', 'Count and compare', 'Random sets; finish “__ is greater / smaller than __”.', 'compare', 'toyshop', ['panda', 'rocket'], () => <CountCompare random rel="both" />),
  tool(C1, 'around', 'Numbers around us', 'Sort numbers that count from numbers that are names.', 'around', 'park', ['tram', 'kite'], () => <SortBins items={AROUND_US_TB_MORE} />),
]

// ===========================================================================
// Chapter 2: Addition (TB pp. 18–31)
// ===========================================================================

const c2Opener = section(C2, 'opener', 'Addition stories around us: jellies and butterflies. Can you make other addition stories?', { scene: 'beach', sprites: ['jelly', 'jelly', 'butterfly'] }, [
  s('opener', 'Addition stories around us', 'TB pp. 18–19', () => (
    <Story
      scene="beach"
      cast={[{ who: 'ravi', x: 16 }, { who: 'bolt', x: 76, flip: true }]}
      lines={[
        { who: 'ravi', text: 'There are *5* jellies. *3* are pink. *2* are yellow.', show: row(<><SpriteRow name="jelly" n={3} size={3} /><SpriteRow name="jelly" n={2} size={3} pal={YELLOW_LOLLY} /></>) },
        { who: 'bolt', text: '*4* butterflies are flying. *2* butterflies are joining them.', show: row(<><SpriteRow name="butterfly" n={4} size={2.6} /><SpriteRow name="butterfly" n={2} size={2.6} /></>) },
        { who: 'ravi', text: 'There are *6* butterflies altogether! Can you make other addition stories?', show: <SpriteRow name="butterfly" n={6} size={2.8} /> },
      ]}
    />
  ), ['Ask for other addition stories.']),
  s('farm-stories', 'More: stories at the farm', 'TB p. 19 · more', () => <PictureStories pictures={[FARM]} mode="add" title="Can you make other addition stories?" />, ['Tap two groups to make an addition story.']),
])

const c2Bonds = section(C2, 'bonds', 'Part, part, whole: 6 gems two ways, and every pair that makes a number.', { scene: 'beach', sprites: ['gem', 'gem', 'gem'] }, [
  s('bonds-6', '6 gems', 'TB p. 20', () => (
    <Story
      scene="beach"
      cast={[{ who: 'jessie', x: 16 }, { who: 'pip', x: 78, flip: true }]}
      lines={[
        { who: 'jessie', text: 'Owen and Nurul find *6* gems each.', show: <SpriteRow name="gem" n={6} size={2.6} /> },
        { who: 'jessie', text: 'Owen: *2* and *4* make *6*.', show: <BondDiagram a={2} b={4} whole={6} size={1.2} /> },
        { who: 'pip', text: 'Nurul: *5* and *1* make *6*. Is there another pair of numbers that makes 6?', show: <BondDiagram a={5} b={1} whole={6} size={1.2} /> },
      ]}
    />
  ), ['Introduce part, part, whole.'], ['Is there another pair of numbers that makes 6?']),
  s('bond-6', 'Every way to make 6', 'TB p. 20', () => <NumberBond wholes={[6]} start={6} />),
  s('hidden', 'More: hidden gems', 'TB pp. 20–21 · more', () => <HiddenCubes sprite="gem" name="gems" cover="hat" />, ['How many are hiding? Use the number bond.']),
  s('bond-10', 'More: every way to make 10', 'TB p. 21 · more', () => <NumberBond wholes={[10, 8, 7]} start={10} />, undefined, undefined, 'garden'),
])

const c2Stories = section(C2, 'stories', 'Put together and count, + and =, count on, add on, and make stories from pictures.', { scene: 'sea', sprites: ['octopus', 'whale', 'snail', 'gem'] }, [
  s('apples', 'Put together and count', 'TB p. 22', () => <PutTogether sprite="tulip" a={4} b={3} />, ['4 tulips and 3 more tulips. Put them together and count: 7.']),
  s('plus-equals', 'Writing addition', 'TB p. 22', () => (
    <Teach
      title="The addition equation"
      scene="sky"
      guide={{ who: 'jessie', text: '4 + 3 is the same as 7!' }}
      cards={[
        { head: 'put together', body: '4 red and 3 yellow tulips.', visual: row(<><SpriteRow name="tulip" n={4} size={1.6} gap={0.1} /><SpriteRow name="tulip" n={3} size={1.6} gap={0.1} pal={YELLOW_TULIP} /></>) },
        { head: '4 and 3 make 7', body: 'Part, part, whole.', visual: <BondDiagram a={4} b={3} whole={7} size={0.85} /> },
        { head: '4 + 3 = 7', body: 'four plus three equals seven', visual: eq('4 + 3 = 7') },
        { head: 'we can also say', body: 'Adding 4 and 3 equals 7.', visual: <span className="lx-bignum-inline">7</span> },
      ]}
    />
  )),
  s('write-apples', 'Write the equation', 'TB p. 22', () => <EquationBuilder a={4} b={3} sprite="tulip" basePal={YELLOW_TULIP} text="There are 4 tulips in one pot. There are 3 tulips in another pot. How many tulips are there altogether?" />),
  s('juice', 'Count on from 3', 'TB p. 23', () => <PutTogether sprite="jelly" a={3} b={2} />, ['3 jellies and 2 more jellies. Count on from 3: 3, 4, 5.']),
  s('sandwiches', 'Adding on: 1 more', 'TB p. 24', () => <EquationBuilder a={3} b={1} sprite="dumpling" text="There are 3 dumplings in a steamer. Aisha makes 1 more dumpling. How many dumplings are there altogether?" />, ['We add on when we are putting in more.'], undefined, 'kitchen'),
  s('sea', 'Make addition stories', 'TB p. 25', () => <PictureStories pictures={[SEA, KITCHEN, TOYSHOP, GARDEN]} mode="add" title="Make as many addition stories as you can." />, ['Start with the sea (the book’s page), then “next picture” for the kitchen, toy shop and garden.']),
  s('buns', 'Count on from 2 or 6?', 'TB p. 26', () => <PutTogether sprite="whistle" a={2} b={6} />, ['2 + 6 = 8. Should I count on from 2 or 6? Press “swap” and try both.'], ['Which is faster? Why?']),
  s('machine', 'More: the adding machine', 'TB pp. 22–27 · more', () => <AddMachine k={2} />, undefined, undefined, 'space'),
])

const c2Around = section(C2, 'around', 'Stamp savings: giving and keeping stamps every week.', { scene: 'class', sprites: ['stamp', 'stamp', 'stamp'] }, [
  s('pocket', 'Stamp savings', 'TB p. 28', () => (
    <Story
      scene="class"
      cast={[{ who: 'jessie', x: 18 }, { who: 'ravi', x: 76, flip: true }]}
      lines={[
        { who: 'jessie', text: 'Yuna gets *6* stamps every week.', show: <SpriteRow name="stamp" n={6} size={2.6} /> },
        { who: 'ravi', text: 'She gives *1* stamp to a friend at school every day. How many stamps does she give away every week?', show: <SpriteRow name="stamp" n={5} size={2.6} /> },
        { who: 'jessie', text: '*5* school days: *5* stamps. She keeps *1* stamp each week.', show: <BondDiagram a={5} b={1} whole={6} size={1.2} /> },
        { who: 'ravi', text: 'How many stamps can she keep in *7* weeks?', show: <div style={{ display: 'grid', gap: '0.4em', justifyItems: 'center' }}><SpriteRow name="stamp" n={7} size={2.4} /><span className="lx-say">1 stamp each week for 7 weeks</span></div> },
      ]}
    />
  ), ['Talk about giving and keeping. Accept answers that think about holidays.']),
  s('shop', 'More: at the shop', 'TB p. 28 · more', () => <EquationBuilder a={4} b={3} sprite="jelly" sprite2="popsicle" text="Kai buys 4 jellies and 3 popsicles for a party. How many treats does he buy altogether?" />, undefined, undefined, 'market'),
])

const c2Think = section(C2, 'think', 'Are the 3 equations correct? And the marble puzzle.', { scene: 'class', sprites: ['marble', 'marble'] }, [
  s('think-1', 'Are the 3 equations correct?', 'TB p. 29', () => <EqualsThink />),
  s('think-2', 'Marbles', 'TB p. 29', () => <BeanBags take={7} sprite="marble" name="marbles" who="Owen" pile="jar" />, ['5 blue and 5 green marbles; Owen takes out any 7.']),
  s('think-3', 'More: marbles, take 6', 'TB p. 29 · more', () => <BeanBags take={6} sprite="marble" name="marbles" who="Owen" pile="jar" />),
])

const c2Learnt = section(C2, 'learnt', 'Pairs that make 10, putting together and putting in more: a summary and a quick review.', { scene: 'space', sprites: ['trophy', 'heart', 'heart'] }, [
  s('learnt', 'What Have I Learnt?', 'TB pp. 30–31', () => (
    <Teach
      title="What have I learnt?"
      scene="sky"
      guide={{ who: 'bolt', text: 'Is it easier to count on or use number bonds?' }}
      cards={[
        { head: 'pairs that make 10', body: '5 + 5 = 10 and 2 + 8 = 10', visual: row(<><BondDiagram a={5} b={5} whole={10} size={0.7} /><BondDiagram a={2} b={8} whole={10} size={0.7} /></>) },
        { head: 'putting together', body: '4 + 2 = 6 hats. Count on: 4, 5, 6.', visual: row(<><SpriteRow name="hat" n={4} size={1.6} gap={0.1} /><SpriteRow name="hat" n={2} size={1.6} gap={0.1} /></>) },
        { head: 'putting in more', body: '5 + 1 = 6 socks in all. There is 1 more.', visual: <BondDiagram a={5} b={1} whole={6} size={0.85} /> },
      ]}
    />
  )),
  s('review', 'Review', 'TB pp. 30–31 · review', () => (
    <Quiz
      title="review"
      qs={[
        { prompt: '3 and ? make 10', visual: <BondDiagram a={3} b="?" whole={10} size={1.2} />, options: [6, 7, 8], answer: 7 },
        { prompt: 'How many altogether?', visual: <div style={{ display: 'grid', gap: '0.5em' }}><SpriteRow name="chick" n={5} size={2.4} /><SpriteRow name="chick" n={2} size={2.4} /></div>, options: [6, 7, 8], answer: 7 },
        { prompt: '6 + 0 = ?', visual: <SpriteRow name="rocket" n={6} size={2.4} />, options: [0, 6, 7], answer: 6 },
        { prompt: 'Count on from 8: 8 + 2 = ?', visual: row(<><NumCard n={8} size={6} /><DotCard n={2} size={6} /></>), options: [9, 10, 11], answer: 10 },
      ]}
    />
  )),
])

const c2Tries: Deck[] = [
  letsTry(C2, 1, 'bonds', '21', 'Number bonds', { scene: 'garden', sprites: ['acorn', 'acorn', 'acorn'] },
    [s('a', 'Let’s Try 1(a): two ways to make 5', 'TB p. 21', () => <NumberBond wholes={[5]} start={5} />, ['Aisha and Yuna pick up 5 acorns in two different ways.'], undefined, 'garden'), s('b', 'Let’s Try 1(b): numbers that make 9', 'TB p. 21', () => <NumberBond wholes={[9]} start={9} />)],
    [s('m1', 'make 7', 'more', () => <NumberBond wholes={[7]} start={7} />, undefined, undefined, 'garden'), s('m2', 'make 10', 'more', () => <NumberBond wholes={[10]} start={10} />, undefined, undefined, 'farm')]),
  letsTry(C2, 2, 'stories', '23', 'Fruits altogether', { scene: 'kitchen', sprites: ['lemon', 'plum', 'lemon'] },
    [s('a', 'Let’s Try 2', 'TB p. 23', () => <EquationBuilder a={2} b={2} sprite="lemon" sprite2="plum" text="There are 2 lemons. There are 2 plums. How many fruits are there altogether?" />)],
    [s('m1', 'starfruits and plums', 'more', () => <EquationBuilder a={3} b={4} sprite="starfruit" sprite2="plum" text="There are 3 starfruits. There are 4 plums. How many fruits are there altogether?" />, undefined, undefined, 'kitchen'), s('m2', 'paintbrushes and stamps', 'more', () => <EquationBuilder a={5} b={2} sprite="paintbrush" sprite2="stamp" text="There are 5 paintbrushes and 2 stamps on the shelf. How many things are there altogether?" />, undefined, undefined, 'class')]),
  letsTry(C2, 3, 'stories', '24', 'Putting in more', { scene: 'park', sprites: ['ravi', 'kite', 'ravi'] },
    [s('a', 'Let’s Try 3', 'TB p. 24', () => <EquationBuilder a={1} b={2} sprite="ravi" text="Arjun is flying a kite. 2 more boys join him. How many boys are there in all?" />, undefined, undefined, 'park')],
    [s('m1', 'chicks', 'more', () => <EquationBuilder a={4} b={2} sprite="chick" text="There are 4 chicks in the yard. 2 more chicks join them. How many chicks are there in all?" />, undefined, undefined, 'farm'), s('m2', 'toy rockets', 'more', () => <EquationBuilder a={6} b={1} sprite="rocket" text="Owen has 6 toy rockets. He gets 1 more toy rocket. How many toy rockets does he have now?" />, undefined, undefined, 'toyshop')]),
  letsTry(C2, 4, 'stories', '27', 'How many altogether?', { scene: 'class', sprites: ['hat', 'hat', 'dumpling'] },
    [s('a', 'Let’s Try 4(a): hats', 'TB p. 27', () => <EquationBuilder a={1} b={4} sprite="hat" text="Arjun has 1 hat on. There are 4 hats on the mat. How many hats are there altogether?" />, undefined, undefined, 'class'), s('b', 'Let’s Try 4(b): dumplings', 'TB p. 27', () => <EquationBuilder a={7} b={0} sprite="dumpling" text="There are 7 dumplings in one steamer and none in the other. How many dumplings are there in all?" />, ['Adding 0: 7 + 0 = 7.'], undefined, 'kitchen')],
    [s('m1', 'toy pandas', 'more', () => <EquationBuilder a={0} b={5} sprite="panda" text="There are no toy pandas on the top shelf and 5 on the bottom shelf. How many toy pandas are there altogether?" />, undefined, undefined, 'toyshop'), s('m2', 'drums', 'more', () => <EquationBuilder a={3} b={6} sprite="drum" text="There are 3 drums on the shelf and 6 drums on the floor. How many drums are there altogether?" />, undefined, undefined, 'toyshop')]),
]

const c2Tools: Deck[] = [
  tool(C2, 'bonds', 'Bond builder', 'Split 5 to 10 into two parts; find every way.', 'bonds', 'beach', ['counterRed', 'counterYellow'], () => <NumberBond wholes={[5, 6, 7, 8, 9, 10]} start={5} />),
  tool(C2, 'hidden', 'Hidden gems', 'How many are hiding under the hat?', 'bonds', 'class', ['gem', 'hat'], () => <HiddenCubes sprite="gem" name="gems" cover="hat" />),
  tool(C2, 'together', 'Put together', 'Two plates of random things: count all, count on, swap.', 'stories', 'kitchen', ['plum', 'lemon'], () => <PutTogether random />),
  tool(C2, 'pictures', 'Picture stories: +', 'Five busy pictures to make addition stories from.', 'stories', 'sea', ['octopus', 'pig', 'panda'], () => <PictureStories pictures={[SEA, FARM, KITCHEN, TOYSHOP, GARDEN]} mode="add" title="Make addition stories." />),
  tool(C2, 'equation', 'Addition equations', 'Random picture stories to write as _ + _ = _.', 'stories', 'paper', ['heart', 'rocket'], () => <EquationBuilder />),
  tool(C2, 'machine', 'Adding machine', 'Drop a number in; it comes out 1 to 4 more.', 'stories', 'space', ['bolt'], () => <AddMachine />),
  tool(C2, 'facts', 'Fact hunt', 'Find every fact with the same value.', 'learnt', 'night', ['heart'], () => <FactHunt />),
]

// ===========================================================================
// Chapter 3: Subtraction (TB pp. 32–45)
// ===========================================================================

const c3Opener = section(C3, 'opener', 'Some kites are flying away. Can you make other subtraction stories?', { scene: 'field', sprites: ['kite', 'kite', 'kite'] }, [
  s('opener', 'Some kites fly away', 'TB pp. 32–33', () => (
    <Story
      scene="field"
      cast={[{ who: 'jessie', x: 16 }, { who: 'bolt', x: 76, flip: true }]}
      lines={[
        { who: 'jessie', text: 'Oh no! Some kites are *flying away*.', show: <SpriteRow name="kite" n={10} size={2.4} /> },
        { who: 'bolt', text: 'There are *6* kites left. Can you make other subtraction stories?', show: <SpriteRow name="kite" n={6} size={2.6} /> },
      ]}
    />
  )),
  s('garden-stories', 'More: stories in the garden', 'TB p. 33 · more', () => <PictureStories pictures={[GARDEN]} mode="sub" title="Can you make subtraction stories?" />),
])

const c3Bonds = section(C3, 'bonds', 'Sharing 7 dumplings in different ways, and every pair that makes a number.', { scene: 'kitchen', sprites: ['dumpling', 'dumpling', 'dumpling'] }, [
  s('bonds-7', '7 dumplings', 'TB p. 34', () => (
    <Story
      scene="class"
      cast={[{ who: 'ravi', x: 16 }, { who: 'pip', x: 78, flip: true }]}
      lines={[
        { who: 'ravi', text: 'There are *7* dumplings in the steamer. There are many ways Faris and Zhiwei can share them.', show: <SpriteRow name="dumpling" n={7} size={2.4} /> },
        { who: 'ravi', text: '*2* and *5* make *7*.', show: <BondDiagram a={2} b={5} whole={7} size={1.2} /> },
        { who: 'pip', text: '*1* and *6* make *7*. Is there another pair of numbers that makes 7?', show: <BondDiagram a={1} b={6} whole={7} size={1.2} /> },
      ]}
    />
  )),
  s('bond-7', 'Every way to make 7', 'TB p. 34', () => <NumberBond wholes={[7]} start={7} />, undefined, undefined, 'kitchen'),
  s('hidden', 'More: hidden gems', 'TB pp. 34–35 · more', () => <HiddenCubes sprite="gem" name="gems" cover="hat" />),
])

const c3Stories = section(C3, 'stories', 'Take away and count back, − and =, taking away all, finding the missing part, and picture stories.', { scene: 'park', sprites: ['plum', 'butterfly', 'owl'] }, [
  s('cherries', 'Take away', 'TB p. 36', () => <TakeAway n={9} k={3} sprite="plum" />, ['There are 9 plums. 3 are taken away. Count how many are left.'], undefined, 'kitchen'),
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
  s('write-cherries', 'Write the equation', 'TB p. 36', () => <EquationBuilder op="-" kind="away" a={9} b={3} sprite="plum" text="There are 9 plums. 3 plums are taken away. How many plums are left?" />),
  s('balloons', 'Count back from 10', 'TB p. 37', () => <TakeAway n={10} k={4} sprite="butterfly" />, ['4 butterflies fly away. Count back from 10: 10, 9, 8, 7, 6.'], undefined, 'garden'),
  s('frog', 'Taking away all: 1 − 1 = 0', 'TB p. 38', () => <EquationBuilder op="-" kind="away" a={1} b={1} sprite="owl" text="There is 1 owl on the branch. The owl flies off. How many owls are left on the branch?" />, ['There is 1 less. There is no owl left: 1 − 1 = 0.'], undefined, 'garden'),
  s('one-less', 'More: one less', 'TB p. 38 · more', () => <FlyAway start={6} />, undefined, undefined, 'garden'),
  s('birds', 'Finding the missing part', 'TB p. 39', () => <EquationBuilder op="-" kind="part" a={6} b={2} sprite="octopus" partPal={PINK_OCTO} labels={['pink', 'orange']} />, ['6 octopuses, 2 are pink. We subtract to find the orange ones: 6 − 2 = 4.'], undefined, 'sea'),
  s('park', 'Make subtraction stories', 'TB p. 40', () => <PictureStories pictures={[PARK, KITCHEN, TOYSHOP, FARM]} mode="sub" title="Make as many subtraction stories as you can." />, ['Start with the playground, then “next picture” for more places.']),
])

const c3Family = section(C3, 'family', 'One bond, four facts: butterflies, kites and more.', { scene: 'field', sprites: ['kite', 'kite', 'butterfly'] }, [
  s('ladybirds', 'Family of facts', 'TB p. 41', () => <FactFamily a={5} b={3} sprite="butterfly" />, ['8 butterflies: 5 on the tulips, 3 flying. 5 + 3 = 8, 3 + 5 = 8, 8 − 3 = 5, 8 − 5 = 3.'], undefined, 'garden'),
  s('kites', 'Families of facts in a picture', 'TB p. 42', () => <PictureStories pictures={[KITES, FARM, KITCHEN, GARDEN]} mode="family" title="Make as many families of facts as you can." />, ['Write 4 equations for each family of facts.']),
  s('hunt', 'More: same value hunt', 'TB pp. 41–42 · more', () => <FactHunt mixed />),
])

const c3Around = section(C3, 'around', 'How many more of each item to fill a shelf of 10?', { scene: 'market', sprites: ['dumpling', 'pretzel', 'lemon'] }, [
  s('trays', 'Shelves of 10', 'TB p. 43', () => <MakeTenTray holder="shop shelf" short="shelf" items={[{ sprite: 'dumpling', n: 8 }, { sprite: 'pretzel', n: 2 }, { sprite: 'lemon', n: 9 }, { sprite: 'plum', n: 6 }]} />, ['Press “new shelf” for the next item.']),
  s('trays-more', 'More: acorns, gems, marbles and whistles', 'TB p. 43 · more', () => <MakeTenTray holder="shop shelf" short="shelf" items={[{ sprite: 'acorn', n: 7 }, { sprite: 'gem', n: 4 }, { sprite: 'marble', n: 5 }, { sprite: 'whistle', n: 3 }]} />, undefined, undefined, 'toyshop'),
])

const c3Think = section(C3, 'think', '1 fewer and 1 more: what do you know about the lemons?', { scene: 'market', sprites: ['lemon', 'lemon', 'lemon'] }, [
  s('mangoes', 'Lemons', 'TB p. 43', () => <Mangoes item={{ sprite: 'lemon', one: 'lemon', many: 'lemons' }} />, ['Jessie has 1 fewer lemon than Kai. Kai has 1 more lemon than Pip.']),
])

const c3Learnt = section(C3, 'learnt', 'Taking away, counting back, the missing part and families of facts: a summary and a quick review.', { scene: 'space', sprites: ['trophy', 'heart', 'heart'] }, [
  s('learnt', 'What Have I Learnt?', 'TB pp. 44–45', () => (
    <Teach
      title="What have I learnt?"
      scene="sky"
      guide={{ who: 'jessie', text: 'Take away, count back, find the part!' }}
      cards={[
        { head: 'taking away', body: '7 − 1 = 6 dumplings left. 1 less.', visual: <BondDiagram a={1} b={6} whole={7} size={0.8} /> },
        { head: 'count back', body: '10 − 2 = 8: 10, 9, 8.', visual: row(<><NumCard n={10} size={3.2} /><NumCard n={9} size={3.2} /><NumCard n={8} size={3.2} /></>) },
        { head: 'missing part', body: '3 and 4 make 7. 7 − 3 = 4.', visual: <BondDiagram a={3} b="?" whole={7} size={0.8} /> },
        { head: 'family of facts', body: '5 + 4 = 9, 4 + 5 = 9, 9 − 4 = 5, 9 − 5 = 4', visual: <BondDiagram a={5} b={4} whole={9} size={0.8} /> },
      ]}
    />
  )),
  s('review', 'Review', 'TB pp. 44–45 · review', () => (
    <Quiz
      title="review"
      qs={[
        { prompt: '8 − 3 = ?', visual: <SpriteRow name="jelly" n={8} size={2.6} />, options: [4, 5, 6], answer: 5 },
        { prompt: 'Count back from 10: 10 − 3 = ?', visual: <NumCard n={10} size={6} />, options: [6, 7, 8], answer: 7 },
        { prompt: '6 sheep, 2 are black. How many are white?', visual: <SpriteRow name="sheep" n={6} size={2.4} />, options: [3, 4, 8], answer: 4 },
        { prompt: 'Which is in the family of 3, 6, 9?', visual: <BondDiagram a={3} b={6} whole={9} size={1.1} />, options: ['9 − 6 = 3', '6 − 3 = 3', '9 + 3 = 12'], answer: '9 − 6 = 3' },
      ]}
    />
  )),
])

const c3Tries: Deck[] = [
  letsTry(C3, 1, 'bonds', '35', 'Sharing in different ways', { scene: 'kitchen', sprites: ['dumpling', 'dumpling'] },
    [s('a', 'Let’s Try 1(a): sharing 4 dumplings', 'TB p. 35', () => <NumberBond wholes={[4]} start={4} />, ['A pack has 4 dumplings. How can Owen and Arjun share them?'], undefined, 'kitchen'), s('b', 'Let’s Try 1(b): numbers that make 8', 'TB p. 35', () => <NumberBond wholes={[8]} start={8} />)],
    [s('m1', 'make 6', 'more', () => <NumberBond wholes={[6]} start={6} />, undefined, undefined, 'farm'), s('m2', 'make 10', 'more', () => <NumberBond wholes={[10]} start={10} />, undefined, undefined, 'garden')]),
  letsTry(C3, 2, 'stories', '38', 'How many are left?', { scene: 'garden', sprites: ['butterfly', 'butterfly', 'tulip'] },
    [s('a', 'Let’s Try 2: butterflies', 'TB p. 38', () => <EquationBuilder op="-" kind="away" a={7} b={2} sprite="butterfly" text="There are 7 butterflies. 2 butterflies fly away. How many butterflies are left?" />, undefined, undefined, 'garden')],
    [s('m1', 'jellies', 'more', () => <EquationBuilder op="-" kind="away" a={8} b={3} sprite="jelly" text="There are 8 jellies. 3 are eaten. How many jellies are left?" />, undefined, undefined, 'market'), s('m2', 'rockets', 'more', () => <EquationBuilder op="-" kind="away" a={5} b={5} sprite="rocket" text="There are 5 toy rockets on the mat. All 5 rockets blast off. How many rockets are left?" />, ['Taking away all leaves 0.'], undefined, 'park'), s('m3', 'take away', 'more', () => <TakeAway random />, undefined, undefined, 'kitchen')]),
  letsTry(C3, 3, 'stories', '39', 'Find the missing part', { scene: 'class', sprites: ['sock', 'sock', 'sock'] },
    [s('a', 'Let’s Try 3: blue socks', 'TB p. 39', () => <EquationBuilder op="-" kind="part" a={8} b={4} sprite="sock" basePal={BLUE_SOCK} partPal={RED_SOCK} labels={['red', 'blue']} />, undefined, undefined, 'class')],
    [s('m1', 'gems', 'more', () => <EquationBuilder op="-" kind="part" a={9} b={3} sprite="gem" partPal={PINK_GEM} labels={['pink', 'blue']} />, undefined, undefined, 'toyshop'), s('m2', 'toy rockets', 'more', () => <EquationBuilder op="-" kind="part" a={7} b={2} sprite="rocket" partPal={BLUE_ROCKET} labels={['blue', 'red']} />, undefined, undefined, 'toyshop')]),
  letsTry(C3, 4, 'family', '42', 'Families of facts', { scene: 'field', sprites: ['kite', 'kite', 'kite'] },
    [s('a', 'Let’s Try 4: kites', 'TB p. 42', () => <FactFamily a={5} b={3} sprite="kite" />, ['5 red kites and 3 yellow kites: write the 4 facts.'], undefined, 'field')],
    [s('m1', 'sheep', 'more', () => <FactFamily a={4} b={2} sprite="sheep" />, undefined, undefined, 'farm'), s('m2', 'lemons', 'more', () => <FactFamily a={6} b={3} sprite="lemon" />, undefined, undefined, 'kitchen'), s('m3', 'any family', 'more', () => <FactFamily sprite="drum" />, undefined, undefined, 'toyshop')]),
]

const c3Tools: Deck[] = [
  tool(C3, 'takeaway', 'Take away', 'Random things: tap to take away while counting back.', 'stories', 'kitchen', ['plum', 'plum'], () => <TakeAway random />),
  tool(C3, 'oneless', '1 less, 2 less, 3 less', 'Butterflies fly away from the garden.', 'stories', 'garden', ['butterfly', 'butterfly'], () => <FlyAway start={9} />),
  tool(C3, 'subequation', 'Subtraction equations', 'Random take-away and part-whole stories to write.', 'stories', 'paper', ['kite', 'rocket'], () => <EquationBuilder op="-" />),
  tool(C3, 'subpictures', 'Picture stories: − and families', 'Busy pictures for subtraction stories and families of facts.', 'family', 'park', ['hat', 'chick', 'kite'], () => <PictureStories pictures={[PARK, KITES, FARM, KITCHEN, TOYSHOP, GARDEN]} mode="sub" title="Make subtraction stories." />),
  tool(C3, 'family', 'Fact families', 'Any bond: its two addition and two subtraction facts.', 'family', 'sky', ['butterfly', 'butterfly'], () => <FactFamily sprite="drum" />),
  tool(C3, 'tray', 'Make 10 shelf', 'How many more to make 10? Random shelves.', 'around', 'market', ['pretzel', 'lemon'], () => <MakeTenTray holder="shop shelf" short="shelf" />),
  tool(C3, 'cards', 'Fact cards', 'Team flash cards, subtraction or mixed.', 'learnt', 'space', ['heart'], () => <FactFlash ops="mixed" />),
]

export const TB_DECKS: Deck[] = [
  c1Opener, c1Count, c1Compare, c1Around, c1Think, c1Learnt, ...c1Tries, ...c1Tools,
  c2Opener, c2Bonds, c2Stories, c2Around, c2Think, c2Learnt, ...c2Tries, ...c2Tools,
  c3Opener, c3Bonds, c3Stories, c3Family, c3Around, c3Think, c3Learnt, ...c3Tries, ...c3Tools,
]
