import type { ReactNode } from 'react'
import type { Chapter, Deck } from './decks'
import { Sprite, type SpriteName } from './pixel'
import { SpriteRow } from './kit'
import { Story, Teach } from './scenes'
import { Quiz } from './comparing'
import { chapter, letsTry, s, section, tool } from './decks-tb'
import { ClaimVote } from './shapes'
import { AskAbout, ClockFace, GroupsView, ReadClock, SkipCount, hm, type AskQ } from './b1b'
import { BalanceAsk, BarModel, BarProblem, Dial, DivStory, HowLong, ReadScale, TableQuiz, TimesFamily, TimesTable, near, oneStep, type Weighed } from './p2'
import { DataBoard, DepartureBoard, InfoSign, Receipt, ShelfLabel, ShelfRow, Snap } from './around'

/**
 * Primary Mathematics Textbook 2A, chapters 5 to 7: Multiplication Tables of
 * 2, 5 and 10, Mass, and Time. A generator builds the sections for each
 * table so every table gets the same rich treatment (also used for 3 and 4).
 */

const row = (children: ReactNode) => <div style={{ display: 'flex', gap: '1em', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>{children}</div>
const eq = (text: string) => <div className="lx-eq">{text}</div>
const q = (ask: string, options: (string | number)[], answer: string | number): AskQ => ({ ask, options, answer })
const W = (name: string): Weighed => ({ name, sprite: 'weight' as SpriteName })
const T = (sprite: SpriteName, size = 2.6): Weighed => ({ name: sprite, sprite, size })

export type TableTheme = { n: number; sprite: SpriteName; group: string; groups: string; thing: string; things: string; scene: 'sky' | 'kitchen' | 'park' | 'class' | 'garden' | 'toyshop'; holder?: string }

/** The three sections every times table gets: build the table, n more and n less, multiply and divide. */
export function tableSections(ch: Chapter, th: TableTheme, pages: { t: string; more: string; md: string }) {
  const { n, sprite, group, groups, things } = th
  const facts = (k: number) => `${k} × ${n} = ${k * n}`
  return [
    section(ch, `t${n}`, `Count in ${n}s and build the table of ${n}. ${n} × 3 is the same as 3 × ${n}.`, { scene: 'sky', sprites: [sprite, sprite, sprite] }, [
      s('story', `${n}s all around`, `TB ${ch.book} ${pages.t}`, () => (
        <Story
          scene={th.scene}
          cast={[{ who: 'jessie', x: 14 }, { who: 'bolt', x: 80, flip: true }]}
          lines={[
            { who: 'jessie', text: `Each ${group} has *${n}* ${things}. How many ${things} in 3 ${groups}?`, show: <GroupsView groups={3} each={n} sprite={sprite} holder={th.holder ?? 'box'} size={n > 5 ? 1.2 : 1.6} /> },
            { who: 'bolt', text: `Count in ${n}s: ${n}, ${n * 2}, ${n * 3}. *3 × ${n} = ${n * 3}*.`, show: eq(`3 × ${n} = ${n * 3}`) },
            { who: 'jessie', text: `Let’s build the whole table of ${n}!`, show: <div style={{ display: 'grid', gap: '0.2em', fontSize: '1.5em', textAlign: 'center' }}>{[1, 2, 3].map((k) => <b key={k}>{k} × {n} = {k * n}</b>)}<b>…</b></div> },
          ]}
        />
      )),
      s('build', `Build the table of ${n}`, `TB ${ch.book} ${pages.t}`, () => <TimesTable n={n} sprite={sprite} />, [`Add ${n} each time. Tap a row to see “${n} more” and “${n} less”.`]),
      s('swap', `${n} × 4 = 4 × ${n}`, `TB ${ch.book} ${pages.t}`, () => (
        <Teach
          title={`The order does not matter`}
          scene="sky"
          guide={{ who: 'pip', text: 'Same total, either way!' }}
          cards={[
            { head: `${n} × 4`, body: `${n} groups of 4`, visual: <GroupsView groups={n > 5 ? 2 : n} each={4} sprite="gem" size={0.8} /> },
            { head: `4 × ${n}`, body: `4 groups of ${n}`, visual: <GroupsView groups={4} each={n > 5 ? 2 : n} sprite="gem" size={0.8} /> },
            { head: 'both', body: `${n} × 4 = 4 × ${n} = ${4 * n}`, visual: eq(`${4 * n}`) },
          ]}
        />
      )),
      s('quiz', `Table of ${n} facts`, `TB ${ch.book} ${pages.t}`, () => <TableQuiz tables={[n]} mode="mult" sprite={sprite} />),
    ]),
    section(ch, `more${n}`, `Use a fact you know: 6 × ${n} is ${n} more than 5 × ${n}.`, { scene: 'sky', sprites: [sprite, 'heart'] }, [
      s('teach', `${n} more and ${n} less`, `TB ${ch.book} ${pages.more}`, () => (
        <Teach
          title={`${n} more, ${n} less`}
          scene="sky"
          guide={{ who: 'bolt', text: 'Know one fact, find its neighbours!' }}
          cards={[
            { head: `5 × ${n}`, body: `${facts(5)}`, visual: eq(`${5 * n}`) },
            { head: `${n} more`, body: `6 × ${n} is ${n} more: ${5 * n} + ${n} = ${6 * n}`, visual: eq(`${6 * n}`) },
            { head: `${n} less`, body: `4 × ${n} is ${n} less: ${5 * n} − ${n} = ${4 * n}`, visual: eq(`${4 * n}`) },
          ]}
        />
      )),
      s('use', 'Use a fact you know', `TB ${ch.book} ${pages.more}`, () => <AskAbout tag={`${n} more and ${n} less`} scene="sky" intro={`${facts(8)}.`} visual={eq(facts(8))} qs={[q(`So 9 × ${n} = ?`, near(9 * n, n, n), 9 * n), q(`And 7 × ${n} = ?`, near(7 * n, n, n), 7 * n), q(`9 × ${n} is ${n} … than 8 × ${n}.`, ['more', 'less'], 'more')]} />),
    ]),
    section(ch, `md${n}`, `Multiply and divide by ${n}: one picture, four equations, and word problems.`, { scene: th.scene, sprites: [sprite, sprite] }, [
      s('family', 'One picture, four equations', `TB ${ch.book} ${pages.md}`, () => <TimesFamily groups={6} each={n} sprite={sprite} holder={group} things={things} />),
      s('times', `How many ${things}?`, `TB ${ch.book} ${pages.md}`, () => <AskAbout tag={`multiply by ${n}`} scene={th.scene} intro={`There are ${n} ${things} in each ${group}. There are 7 ${groups}.`} visual={<GroupsView groups={7} each={n} sprite={sprite} holder={th.holder ?? 'box'} size={n > 5 ? 1 : 1.4} />} qs={[q('Which equation?', [`7 × ${n} = ${7 * n}`, `7 + ${n} = ${7 + n}`, `${n} ÷ 7`], `7 × ${n} = ${7 * n}`), q(`How many ${things} altogether?`, near(7 * n, n, n), 7 * n)]} />),
      s('group', `How many ${groups}?`, `TB ${ch.book} ${pages.md}`, () => <DivStory total={7 * n} by={n} mode="group" sprite={sprite} holder={group} things={things} intro={`Pack ${7 * n} ${things} into ${groups} of ${n}.`} />),
      s('share', 'Share equally', `TB ${ch.book} ${pages.md}`, () => <DivStory total={4 * n} by={4} mode="share" sprite={sprite} holder={group} things={things} intro={`Share ${4 * n} ${things} equally into 4 ${groups}.`} />),
      s('quiz', `Multiply and divide by ${n}`, `TB ${ch.book} ${pages.md}`, () => <TableQuiz tables={[n]} mode="mixed" sprite={sprite} />),
    ]),
  ]
}

/** Two Let's Try decks for a table: facts, then stories. */
export function tableTries(ch: Chapter, th: TableTheme, first: number, pages: { t: string; md: string }) {
  const { n, sprite, group, groups, things } = th
  return [
    letsTry(ch, first, `t${n}`, pages.t.replace(/^pp?\. /, ''), `The table of ${n}`, { scene: 'space', sprites: [sprite] },
      [s('a', `Let’s Try ${first}`, `TB ${ch.book} ${pages.t}`, () => <AskAbout tag={`table of ${n}`} scene="space" visual={<Sprite name={sprite} size={5} />} qs={[q(`7 × ${n} = ?`, near(7 * n, n, n), 7 * n), q(`8 × ${n} = ?`, near(8 * n, n, n), 8 * n), q(`9 × ${n} = ?`, near(9 * n, n, n), 9 * n), q(`7 × ${n} is ${n} … than 8 × ${n}.`, ['more', 'less'], 'less')]} />)],
      [s('m1', 'quick-fire', 'more', () => <TableQuiz tables={[n]} mode="mult" sprite={sprite} />)]),
    letsTry(ch, first + 1, `md${n}`, pages.md.replace(/^pp?\. /, ''), `Multiply and divide by ${n}`, { scene: th.scene, sprites: [sprite, sprite] },
      [
        s('a', `Let’s Try ${first + 1}(a)`, `TB ${ch.book} ${pages.md}`, () => <AskAbout tag="word problem" scene={th.scene} intro={`There are 9 ${groups}. Each ${group} has ${n} ${things}.`} visual={<GroupsView groups={9} each={n} sprite={sprite} holder={th.holder ?? 'box'} size={n > 5 ? 0.9 : 1.2} />} qs={[q(`How many ${things} in all?`, near(9 * n, n, n), 9 * n)]} />),
        s('b', `Let’s Try ${first + 1}(b)`, `TB ${ch.book} ${pages.md}`, () => <DivStory total={6 * n} by={n} mode="group" sprite={sprite} holder={group} things={things} intro={`There are ${6 * n} ${things}. Put ${n} in each ${group}.`} />),
        s('c', `Let’s Try ${first + 1}(c)`, `TB ${ch.book} ${pages.md}`, () => <DivStory total={8 * n} by={n} mode="share" sprite={sprite} holder={group} things={things} intro={`Share ${8 * n} ${things} equally among ${n} friends.`} />),
      ],
      [s('m1', 'mixed facts', 'more', () => <TableQuiz tables={[n]} mode="div" sprite={sprite} />)]),
  ]
}

export const P2_CHAPTERS_A2: Chapter[] = [
  chapter(5, 'Multiplication Tables of 2, 5 and 10', 'pp. 104–127', [
    ['opener', 'Chapter Opener', 'pp. 104–105'],
    ['count', 'Multiplication', 'pp. 106–107'],
    ['t2', 'Multiplication Table of 2', 'pp. 108–109'],
    ['more2', '2 More and 2 Less', 'p. 110'],
    ['double', 'Double', 'p. 111'],
    ['md2', 'Multiplying and Dividing by 2', 'pp. 112–114'],
    ['t5', 'Multiplication Table of 5', 'pp. 115–116'],
    ['more5', '5 More and 5 Less', 'p. 117'],
    ['md5', 'Multiplying and Dividing by 5', 'pp. 118–119'],
    ['t10', 'Multiplication Table of 10', 'pp. 120–121'],
    ['more10', '10 More and 10 Less', 'p. 122'],
    ['md10', 'Multiplying and Dividing by 10', 'pp. 123–124'],
    ['around', 'Mathematics Around Us', 'p. 125'],
    ['think', 'Thinking Aloud', 'p. 126'],
    ['learnt', 'What Have I Learnt?', 'p. 127'],
  ], '2A'),
  chapter(6, 'Mass', 'pp. 128–151', [
    ['opener', 'Chapter Opener', 'pp. 128–129'],
    ['mass', 'Mass', 'p. 130'],
    ['kg', 'Measuring Mass in Kilograms', 'pp. 131–135'],
    ['g', 'Measuring Mass in Grams', 'pp. 136–140'],
    ['compare', 'Comparing and Ordering Masses', 'pp. 141–142'],
    ['wordas', 'Word Problems (Addition and Subtraction)', 'pp. 143–144'],
    ['wordmd', 'Word Problems (Multiplication and Division)', 'pp. 145–146'],
    ['around', 'Mathematics Around Us', 'p. 147'],
    ['think', 'Thinking Aloud', 'pp. 148–149'],
    ['learnt', 'What Have I Learnt?', 'pp. 150–151'],
  ], '2A'),
  chapter(7, 'Time', 'pp. 152–165', [
    ['opener', 'Chapter Opener', 'pp. 152–153'],
    ['minute', 'Telling Time to the Minute', 'pp. 154–156'],
    ['hm', 'Measuring Time in Hours and Minutes', 'pp. 157–161'],
    ['convert', 'Converting Time', 'pp. 162–163'],
    ['around', 'Mathematics Around Us', 'p. 164'],
    ['think', 'Thinking Aloud', 'p. 164'],
    ['learnt', 'What Have I Learnt?', 'p. 165'],
  ], '2A'),
]

const [C5, C6, C7] = P2_CHAPTERS_A2

// ===========================================================================
// Chapter 5: Multiplication Tables of 2, 5 and 10
// ===========================================================================

const T2: TableTheme = { n: 2, sprite: 'mitten', group: 'pair', groups: 'pairs', thing: 'mitten', things: 'mittens', scene: 'park' }
const T5: TableTheme = { n: 5, sprite: 'starfruit', group: 'crate', groups: 'crates', thing: 'starfruit', things: 'starfruits', scene: 'kitchen' }
const T10: TableTheme = { n: 10, sprite: 'stamp', group: 'sheet', groups: 'sheets', thing: 'stamp', things: 'stamps', scene: 'class' }

const c5: Deck[] = [
  section(C5, 'opener', 'Mittens in pairs, starfruits in crates, stamps on sheets of 10. Can you make multiplication stories?', { scene: 'market', sprites: ['mitten', 'starfruit', 'stamp'] }, [
    s('market', 'At the market', 'TB 2A pp. 104–105', () => (
      <Story
        scene="market"
        cast={[{ who: 'ravi', x: 16 }, { who: 'jessie', x: 78, flip: true }]}
        lines={[
          { who: 'ravi', text: 'Mittens come in pairs. There are *3* pairs: 2 × 3 = *6* mittens.', show: <GroupsView groups={3} each={2} sprite="mitten" holder="box" size={1.8} /> },
          { who: 'jessie', text: 'There are *10* stamps on a sheet. *4* sheets: 10 × 4 = *40* stamps.', show: <GroupsView groups={4} each={10} sprite="stamp" holder="box" size={0.9} /> },
          { who: 'ravi', text: 'Can you make other multiplication stories?', show: eq('? × ? = ?') },
        ]}
      />
    )),
  ], 10),
  section(C5, 'count', 'Count by twos, by fives and by tens.', { scene: 'sky', sprites: ['mitten', 'starfruit'] }, [
    s('twos', 'Count by twos', 'TB 2A p. 106', () => <SkipCount step={2} upto={10} sprite="mitten" />),
    s('fives', 'Count by fives', 'TB 2A p. 106', () => <SkipCount step={5} upto={12} sprite="starfruit" />, ['Can you count by fives after 60? 60, 65, …']),
    s('tens', 'Count by tens', 'TB 2A p. 107', () => <SkipCount step={10} upto={10} sprite="stamp" />),
  ]),
  ...tableSections(C5, T2, { t: 'pp. 108–109', more: 'p. 110', md: 'pp. 112–114' }).slice(0, 2),
  section(C5, 'double', 'To double is to multiply by 2.', { scene: 'sky', sprites: ['dice', 'dice'] }, [
    s('double', 'Double it', 'TB 2A p. 111', () => (
      <Teach
        title="Double means × 2"
        scene="sky"
        guide={{ who: 'pip', text: 'Double 7? 7 + 7 = 14!' }}
        cards={[
          { head: 'double 2', body: '2 + 2 = 4, 2 × 2 = 4', visual: <SpriteRow name="mitten" n={4} size={1.6} /> },
          { head: 'double 3', body: '3 + 3 = 6, 3 × 2 = 6', visual: <SpriteRow name="dice" n={2} size={2} /> },
          { head: 'double 5', body: '5 + 5 = 10, 5 × 2 = 10', visual: <SpriteRow name="starfruit" n={2} size={2} /> },
        ]}
      />
    )),
    s('quiz', 'Doubles', 'TB 2A p. 111', () => <AskAbout tag="double" scene="sky" visual={<Sprite name="dice" size={5} />} qs={[q('Double 4 = ?', [6, 8, 16], 8), q('Double 7 = ?', [14, 12, 72], 14), q('Double 9 = ?', [18, 16, 11], 18), q('Double 10 = ?', [20, 12, 100], 20)]} />),
  ]),
  tableSections(C5, T2, { t: 'pp. 108–109', more: 'p. 110', md: 'pp. 112–114' })[2],
  ...tableSections(C5, T5, { t: 'pp. 115–116', more: 'p. 117', md: 'pp. 118–119' }),
  ...tableSections(C5, T10, { t: 'pp. 120–121', more: 'p. 122', md: 'pp. 123–124' }),
  section(C5, 'around', 'What comes in twos, fives or tens around us?', { scene: 'park', sprites: ['mitten', 'starfruit'] }, [
    s('body', 'Twos, fives and tens', 'TB 2A p. 125', () => (
      <Teach
        title="Twos, fives and tens around us"
        scene="park"
        guide={{ who: 'jessie', text: 'My hand has 5 fingers. I have 2 hands: 10!' }}
        cards={[
          { head: 'twos', body: 'eyes, ears, mittens, chopsticks', visual: <SpriteRow name="mitten" n={2} size={2} /> },
          { head: 'fives', body: 'fingers on a hand, points on a starfruit', visual: <Sprite name="starfruit" size={3} /> },
          { head: 'tens', body: 'fingers on two hands, stamps on a sheet', visual: <SpriteRow name="stamp" n={10} size={1} /> },
        ]}
      />
    )),
    s('clock', 'Fives on the clock', 'TB 2A p. 126', () => <AskAbout tag="mathematics around us" scene="class" intro="The table of 5 helps us tell the time!" visual={<ClockFace h={3} m={35} size={11} fives />} qs={[q('The minute hand points to 7. How many minutes is that?', [7, 35, 30], 35), q('What is the time?', ['3:35', '7:15', '3:07'], '3:35'), q('The minute hand points to 9. How many minutes?', [45, 9, 40], 45)]} />),
    s('shelf', 'Packs of twos, fives and tens', 'TB 2A p. 125', () => (
      <AskAbout
        tag="mathematics around us"
        scene="market"
        intro="Shops pack things in twos, fives and tens because they are easy to count."
        visual={
          <Snap title="Nutmeg Mini-Mart" kicker="packs on the shelf" caption="Read the pack size, then skip-count." width={26}>
            <div style={{ padding: '0.7em', background: '#fff' }}>
              <ShelfRow>
                <ShelfLabel item="Socks" size="pack of 2" price="$3.00" unit="$1.50 a sock" />
                <ShelfLabel item="Yoghurt" size="pack of 5" price="$4.50" unit="$0.90 a pot" />
                <ShelfLabel item="Eggs" size="tray of 10" price="$3.40" unit="$0.34 an egg" />
              </ShelfRow>
            </div>
          </Snap>
        }
        qs={[
          q('How many socks are in 6 packs?', [12, 8, 10], 12),
          q('How many pots of yoghurt are in 4 packs?', [20, 9, 15], 20),
          q('How many eggs are in 3 trays?', [30, 13, 20], 30),
          q('You need 25 pots of yoghurt. How many packs?', [5, 4, 6], 5),
          q('How much do 3 packs of socks cost?', ['$9.00', '$6.00', '$3.00'], '$9.00'),
        ]}
      />
    )),
    s('bus', 'Fives and tens at the bus stop', 'TB 2A p. 126', () => (
      <AskAbout
        tag="mathematics around us"
        scene="rail"
        intro="The bus stop panel says how often each bus comes."
        visual={
          <DepartureBoard
            title="Bus stop 41029 · Mango Road"
            now="08:00"
            cols={['bus', 'every', 'next']}
            rows={[
              ['Bus 27', '5 min', '08:05'],
              ['Bus 61', '10 min', '08:10'],
              ['Bus 8', '2 min', '08:02 now'],
            ]}
            foot="first bus 05:30 · last bus 23:50"
          />
        }
        qs={[
          q('Bus 27 comes every 5 minutes. How many come in half an hour?', [6, 5, 10], 6),
          q('How many Bus 61s come in an hour?', [6, 10, 5], 6),
          q('How many Bus 8s come in 10 minutes?', [5, 2, 10], 5),
          q('Bus 27 leaves at 08:05. When is the one after that?', ['08:10', '08:07', '08:15'], '08:10'),
        ]}
      />
    ), ['Every timetable is a skip-count: that is why the tables of 2, 5 and 10 are so useful.']),
  ]),
  section(C5, 'think', 'How do the tables help us in daily life?', { scene: 'class', sprites: ['jessie', 'ravi'] }, [
    s('think', 'Which is quicker?', 'TB 2A p. 126', () => (
      <ClaimVote
        prompt={<>A crate has 10 rows of 5 starfruits. <b>How can we find how many?</b></>}
        visual={<GroupsView groups={10} each={5} sprite="starfruit" holder="row" size={0.7} />}
        claims={[
          { who: 'jessie', text: 'Count them one by one.', right: false },
          { who: 'ravi', text: 'Use the table: 10 × 5 = 50.', right: true },
          { who: 'bolt', text: '5 × 10 = 50 works too.', right: true },
        ]}
        why="Counting one by one works, but the tables are much quicker: 10 × 5 = 5 × 10 = 50."
      />
    )),
  ]),
  section(C5, 'learnt', 'The tables of 2, 5 and 10: a summary and a quick review.', { scene: 'space', sprites: ['trophy', 'heart'] }, [
    s('learnt', 'What Have I Learnt?', 'TB 2A p. 127', () => (
      <Teach
        title="What have I learnt?"
        scene="sky"
        guide={{ who: 'bolt', text: 'Count in 2s, 5s and 10s!' }}
        cards={[
          { head: 'table of 2', body: '2, 4, 6, 8, 10, 12, 14, 16, 18, 20', visual: eq('× 2') },
          { head: 'table of 5', body: '5, 10, 15, 20, 25, 30, 35, 40, 45, 50', visual: eq('× 5') },
          { head: 'table of 10', body: '10, 20, 30 … 100', visual: eq('× 10') },
        ]}
      />
    )),
    s('review', 'Review', 'TB 2A p. 127 · review', () => <TableQuiz tables={[2, 5, 10]} mode="mixed" count={8} />),
  ]),
]

const c5Tries: Deck[] = [
  ...tableTries(C5, T2, 1, { t: 'p. 110', md: 'p. 114' }),
  ...tableTries(C5, T5, 3, { t: 'p. 117', md: 'p. 119' }),
  ...tableTries(C5, T10, 5, { t: 'p. 122', md: 'p. 124' }),
]

const c5Tools: Deck[] = [
  tool(C5, 'p2-t2', 'Table of 2', 'Build it row by row.', 't2', 'sky', ['mitten'], () => <TimesTable n={2} sprite="mitten" />),
  tool(C5, 'p2-t5', 'Table of 5', 'Build it row by row.', 't5', 'sky', ['starfruit'], () => <TimesTable n={5} sprite="starfruit" />),
  tool(C5, 'p2-t10', 'Table of 10', 'Build it row by row.', 't10', 'sky', ['stamp'], () => <TimesTable n={10} sprite="stamp" />),
  tool(C5, 'p2-q2510', 'Tables quiz: 2, 5, 10', 'Mixed facts. New questions any time.', 'md10', 'space', ['trophy'], () => <TableQuiz tables={[2, 5, 10]} count={8} />),
]

// ===========================================================================
// Chapter 6: Mass
// ===========================================================================

const c6: Deck[] = [
  section(C6, 'opener', 'At the fruit stall: which is heavier? Can you guess the mass?', { scene: 'market', sprites: ['starfruit', 'plum', 'drum'] }, [
    s('stall', 'Heavy and light', 'TB 2A pp. 128–129', () => (
      <Story
        scene="market"
        cast={[{ who: 'jessie', x: 16 }, { who: 'pip', x: 78, flip: true }]}
        lines={[
          { who: 'jessie', text: 'I can find the mass of the starfruits with a *weighing scale*.', show: <Dial value={2} max={10} unit="kg" sprite="starfruit" /> },
          { who: 'pip', text: 'This drum is the *heaviest*. The plum is *light*! Can you guess how heavy things are?', show: row(<><div style={{ display: 'grid', justifyItems: 'center' }}><Sprite name="drum" size={4.4} /><span className="lx-say">heaviest</span></div><div style={{ display: 'grid', justifyItems: 'center' }}><Sprite name="plum" size={2.4} /><span className="lx-say">light</span></div></>) },
        ]}
      />
    )),
  ], 10),
  section(C6, 'mass', 'Mass tells us how heavy something is. The heavier side of a balance goes down.', { scene: 'kitchen', sprites: ['dice', 'drum'] }, [
    s('balance', 'Heavier, lighter, as heavy as', 'TB 2A p. 130', () => <BalanceAsk pairs={[{ left: [T('drum', 3)], right: [T('plum', 2)], ask: 'Which is heavier?', options: ['drum', 'plum'], answer: 'drum', tilt: -1 }, { left: [T('feather', 2.6)], right: [T('dice', 2.6)], ask: 'Which is lighter?', options: ['feather', 'dice'], answer: 'feather', tilt: 1 }, { left: [T('starfruit')], right: [T('starfruit')], ask: 'The two starfruits are …', options: ['as heavy as each other', 'not the same'], answer: 'as heavy as each other', tilt: 0 }]} />),
  ]),
  section(C6, 'kg', 'The kilogram (kg). Read a weighing scale where each long mark is 1 kg.', { scene: 'kitchen', sprites: ['drum', 'stool'] }, [
    s('1kg', 'The 1-kg weight', 'TB 2A p. 131', () => <BalanceAsk intro="A 1-kg weight has a mass of 1 kilogram (1 kg)." pairs={[{ left: [W('1 kg')], right: [T('lantern', 2.2), T('lantern', 2.2)], ask: 'The 2 lanterns are as heavy as the 1-kg weight. Their mass is …', options: ['1 kg', '2 kg', '10 kg'], answer: '1 kg', tilt: 0 }, { left: [W('1 kg'), W('1 kg')], right: [T('drum', 3)], ask: 'What is the mass of the drum?', options: ['1 kg', '2 kg', '3 kg'], answer: '2 kg', tilt: 0 }]} />, ['What other things weigh about 1 kg?']),
    s('dial', 'Read the scale in kg', 'TB 2A pp. 133–134', () => <ReadScale items={[{ name: 'stool', sprite: 'stool', value: 4, unit: 'kg', max: 10 }, { name: 'toy panda', sprite: 'panda', value: 3, unit: 'kg', max: 10 }, { name: 'drum', sprite: 'drum', value: 7, unit: 'kg', max: 10 }]} intro="Each long mark stands for 1 kg." />),
    s('about', 'About 1 kg', 'TB 2A p. 135', () => <AskAbout tag="about 1 kg" scene="kitchen" intro="The pointer is just past 1 kg." visual={<Dial value={1.15} max={5} unit="kg" sprite="lantern" />} qs={[q('About how heavy is the lantern?', ['about 1 kg', 'about 5 kg', 'about 10 kg'], 'about 1 kg')]} />, ['It is a little more than 1 kg. We say it is about 1 kg.']),
  ]),
  section(C6, 'g', 'The gram (g) for lighter things. On this scale each small part stands for 10 g.', { scene: 'kitchen', sprites: ['key', 'whistle'] }, [
    s('1g', 'One gram', 'TB 2A p. 136', () => (
      <Teach
        title="The gram"
        scene="sky"
        guide={{ who: 'pip', text: 'A feather weighs about 1 g!' }}
        cards={[
          { head: 'g for gram', body: 'We use grams for light things.', visual: eq('1 g') },
          { head: 'about 1 g', body: 'a feather, a stamp', visual: <Sprite name="feather" size={3} /> },
          { head: '10 + 10 = 20', body: 'The key weighs 20 g.', visual: <Sprite name="key" size={3} /> },
        ]}
      />
    )),
    s('dial', 'Read the scale in grams', 'TB 2A pp. 138–139', () => <ReadScale items={[{ name: 'whistle', sprite: 'whistle', value: 30, unit: 'g', max: 500 }, { name: 'paintbrush', sprite: 'paintbrush', value: 80, unit: 'g', max: 500 }, { name: 'starfruit', sprite: 'starfruit', value: 400, unit: 'g', max: 500 }]} intro="100 ÷ 10 = 10: each small part stands for 10 g." />, ['Count on from the last label: 50, 60, 70, 80.']),
    s('both', 'Two things together', 'TB 2A p. 139', () => <AskAbout tag="grams" scene="kitchen" intro="The starfruit weighs 400 g. The whistle weighs 30 g." visual={<Dial value={430} max={500} unit="g" sprite="starfruit" />} qs={[q('What do they weigh together?', ['430 g', '370 g', '700 g'], '430 g')]} />),
  ]),
  section(C6, 'compare', 'Compare masses, then order them from lightest to heaviest.', { scene: 'kitchen', sprites: ['koala', 'parrot'] }, [
    s('kg', 'Heaviest to lightest', 'TB 2A p. 141', () => <AskAbout tag="compare masses" scene="kitchen" intro="Toy drum 3 kg · Toy panda 2 kg · Big lantern 5 kg." visual={row(<><Dial value={3} max={10} unit="kg" sprite="drum" /><Dial value={2} max={10} unit="kg" sprite="panda" /><Dial value={5} max={10} unit="kg" sprite="lantern" /></>)} qs={[q('Which is the heaviest?', ['drum', 'panda', 'lantern'], 'lantern'), q('Which is lighter than the drum?', ['panda', 'lantern'], 'panda'), q('Lightest to heaviest?', ['panda, drum, lantern', 'lantern, drum, panda', 'drum, panda, lantern'], 'panda, drum, lantern')]} />),
    s('g', 'How much heavier?', 'TB 2A p. 142', () => <AskAbout tag="compare masses" scene="garden" intro="Toys on the scale: koala 650 g, parrot 300 g, dog 900 g." visual={row(<><Sprite name="koala" size={4} /><Sprite name="parrot" size={4} /><Sprite name="dog" size={4} /></>)} qs={[q('How much heavier is the dog than the koala?', ['250 g', '350 g', '1550 g'], '250 g'), q('How much lighter is the parrot than the koala?', ['350 g', '950 g', '250 g'], '350 g'), q('Heaviest to lightest?', ['dog, koala, parrot', 'parrot, koala, dog', 'koala, dog, parrot'], 'dog, koala, parrot')]} />),
  ]),
  section(C6, 'wordas', 'Mass word problems: adding and subtracting.', { scene: 'paper', sprites: ['plum', 'starfruit'] }, [
    s('total', 'Total mass', 'TB 2A p. 143', () => <BarProblem text="A plum weighs 145 g. A starfruit weighs 270 g. What is their total mass?" model={<BarModel unit="g" rows={[{ parts: [{ v: 145, label: 'plum' }, { v: 270, label: 'starfruit', tone: 1 }] }]} total={{ v: '?' }} />} qs={oneStep(145, 270, '+', () => 'What is the total mass?', 'g')} />),
    s('lighter', 'Lighter by', 'TB 2A p. 143', () => <BarProblem text="Theo weighs 23 kg. His sister is 5 kg lighter. How much does she weigh?" model={<BarModel unit="kg" rows={[{ name: 'Theo', parts: [{ v: 23 }] }, { name: 'sister', parts: [{ v: '?', w: 18, tone: 1 }, { v: 5, gap: true }] }]} />} qs={oneStep(23, 5, '-', () => 'How much does she weigh?', 'kg')} />),
  ]),
  section(C6, 'wordmd', 'Mass word problems: multiplying and dividing.', { scene: 'paper', sprites: ['acorn', 'acorn'] }, [
    s('times', 'Three stools', 'TB 2A p. 145', () => <AskAbout tag="word problem" scene="kitchen" intro="A stool weighs 5 kg. What is the mass of 3 stools?" visual={<SpriteRow name="stool" n={3} size={3.4} />} qs={[q('Which working?', ['5 × 3', '5 + 3', '5 − 3'], '5 × 3'), q('What is the mass of 3 stools?', ['15 kg', '8 kg', '53 kg'], '15 kg')]} />),
    s('divide', 'Jars of acorns', 'TB 2A p. 145', () => <AskAbout tag="word problem" scene="kitchen" intro="Mrs Koh shares 80 g of acorns equally into 10 jars." visual={<GroupsView groups={10} each={1} sprite="acorn" holder="jar" size={1.6} />} qs={[q('Which working?', ['80 ÷ 10', '80 × 10', '80 − 10'], '80 ÷ 10'), q('How much is in each jar?', ['8 g', '70 g', '800 g'], '8 g')]} />),
  ]),
  section(C6, 'around', 'Weighing scales around us.', { scene: 'market', sprites: ['drum', 'koala'] }, [
    s('scales', 'Scales everywhere', 'TB 2A p. 147', () => (
      <Teach
        title="What are these scales for?"
        scene="market"
        guide={{ who: 'jessie', text: 'Which unit does each one use?' }}
        cards={[
          { head: 'kitchen scale', body: 'flour, butter: grams', visual: <Dial value={250} max={500} unit="g" /> },
          { head: 'bathroom scale', body: 'people: kilograms', visual: eq('kg') },
          { head: 'parcel scale', body: 'post and parcels', visual: eq('kg and g') },
        ]}
      />
    )),
    s('labels', 'Mass printed on the packet', 'TB 2A p. 147', () => (
      <AskAbout
        tag="mathematics around us"
        scene="market"
        intro="Every packet in the shop has its mass printed on it."
        visual={
          <Snap title="Nutmeg Mini-Mart" kicker="dry goods shelf" caption="Grams for small packets, kilograms for big bags." width={26}>
            <div style={{ padding: '0.7em', background: '#fff' }}>
              <ShelfRow>
                <ShelfLabel item="Rice" size="5 kg bag" price="$8.95" unit="$1.79 per kg" />
                <ShelfLabel item="Sugar" size="1 kg pack" price="$2.20" unit="$2.20 per kg" />
                <ShelfLabel item="Butter" size="250 g block" price="$4.10" unit="$1.64 per 100 g" />
              </ShelfRow>
            </div>
          </Snap>
        }
        qs={[
          q('Which is measured in grams?', ['the butter', 'the rice', 'the sugar'], 'the butter'),
          q('1 kg is how many grams?', [1000, 100, 10], 1000),
          q('Four blocks of butter make …', ['1 kg', '500 g', '2 kg'], '1 kg'),
          q('How much heavier is the rice bag than the sugar pack?', ['4 kg', '5 kg', '6 kg'], '4 kg'),
          q('Two bags of rice weigh …', ['10 kg', '5 kg', '7 kg'], '10 kg'),
        ]}
      />
    )),
    s('market', 'At the wet market scale', 'TB 2A p. 147', () => (
      <AskAbout
        tag="mathematics around us"
        scene="market"
        intro="The stall weighs what you choose and prints a slip."
        visual={
          <Receipt
            shop="RISE WET MARKET"
            addr="Stall 14 · fruit and vegetables"
            lines={[
              { qty: 1, item: 'Potatoes', note: 'weighed: 2 kg', amount: '$3.00' },
              { qty: 1, item: 'Long beans', note: 'weighed: 500 g', amount: '$1.50' },
              { qty: 1, item: 'Mangoes', note: 'weighed: 1 kg 200 g', amount: '$6.00' },
            ]}
            total="$10.50"
            note="weighed on a scale checked in March"
          />
        }
        qs={[
          q('Which item is the heaviest?', ['potatoes', 'mangoes', 'long beans'], 'potatoes'),
          q('500 g is the same as …', ['half a kilogram', 'five kilograms', 'a tenth of a kilogram'], 'half a kilogram'),
          q('1 kg 200 g is how many grams?', [1200, 120, 102], 1200),
          q('How much heavier are the potatoes than the long beans?', ['1 kg 500 g', '1 kg', '500 g'], '1 kg 500 g'),
          q('What is the mass of everything bought?', ['3 kg 700 g', '3 kg 200 g', '4 kg'], '3 kg 700 g'),
        ]}
      />
    ), ['Add kilograms to kilograms and grams to grams, then rename 1000 g as 1 kg.']),
  ]),
  section(C6, 'think', 'Is bigger always heavier? Does standing on one leg change your mass?', { scene: 'class', sprites: ['jessie', 'ravi'] }, [
    s('bigger', 'Bigger means heavier?', 'TB 2A p. 148', () => (
      <ClaimVote
        prompt={<>A big paper lantern and a small iron weight. <b>Which is heavier? Who is correct?</b></>}
        visual={<BalanceAsk_inline />}
        claims={[
          { who: 'jessie', text: 'The lantern. Bigger things are always heavier.', right: false },
          { who: 'ravi', text: 'The iron weight. Small things can be heavy.', right: true },
        ]}
        why="Size does not tell us mass. The small iron weight is heavier than the big paper lantern."
      />
    )),
    s('leg', 'One leg or two?', 'TB 2A p. 149', () => (
      <ClaimVote
        prompt={<>Jessie stands on the scale in different ways. <b>Does her mass change?</b></>}
        visual={<Dial value={24} max={50} unit="kg" sprite="jessie" />}
        claims={[
          { who: 'ravi', text: 'She is lighter on one leg.', right: false },
          { who: 'bolt', text: 'Her mass stays the same, however she stands.', right: true },
        ]}
        why="All of Jessie is still on the scale, so her mass is the same: 24 kg."
      />
    )),
  ]),
  section(C6, 'learnt', 'Kilograms, grams, comparing and word problems: a summary and a quick review.', { scene: 'space', sprites: ['trophy', 'heart'] }, [
    s('learnt', 'What Have I Learnt?', 'TB 2A pp. 150–151', () => (
      <Teach
        title="What have I learnt?"
        scene="sky"
        guide={{ who: 'pip', text: 'kg for heavy things, g for light things.' }}
        cards={[
          { head: 'kilograms', body: 'Each long mark stands for 1 kg.', visual: <Dial value={6} max={10} unit="kg" /> },
          { head: 'grams', body: 'Each small part stands for 10 g.', visual: <Dial value={320} max={500} unit="g" /> },
        ]}
      />
    )),
    s('review', 'Review', 'TB 2A pp. 150–151 · review', () => <ReadScale items={[{ name: 'crown', sprite: 'crown', value: 250, unit: 'g', max: 500 }, { name: 'toy whale', sprite: 'whale', value: 5, unit: 'kg', max: 10 }]} />),
  ]),
]

function BalanceAsk_inline() {
  return (
    <div className="lx-balance-mini">
      <span className="lx-weight">iron</span>
      <Sprite name="lantern" size={4} />
    </div>
  )
}

const c6Tries: Deck[] = [
  letsTry(C6, 1, 'kg', '132', 'How many kilograms?', { scene: 'kitchen', sprites: ['drum'] },
    [s('a', 'Let’s Try 1', 'TB 2A p. 132', () => <BalanceAsk intro="Count the 1-kg weights." pairs={[{ left: [W('1 kg'), W('1 kg'), W('1 kg'), W('1 kg')], right: [T('panda', 3.4)], ask: 'What is the mass of the toy panda?', options: ['3 kg', '4 kg', '5 kg'], answer: '4 kg', tilt: 0 }, { left: [W('1 kg'), W('1 kg'), W('1 kg')], right: [T('drum', 3.4)], ask: 'What is the mass of the drum?', options: ['3 kg', '4 kg', '1 kg'], answer: '3 kg', tilt: 0 }]} />)],
    [s('m1', 'more', 'more', () => <ReadScale items={[{ name: 'stool', sprite: 'stool', value: 6, unit: 'kg', max: 10 }]} />)]),
  letsTry(C6, 2, 'kg', '134', 'Read the scale', { scene: 'kitchen', sprites: ['stool'] },
    [s('a', 'Let’s Try 2', 'TB 2A p. 134', () => <ReadScale items={[{ name: 'toy whale', sprite: 'whale', value: 8, unit: 'kg', max: 10 }, { name: 'crown', sprite: 'crown', value: 2, unit: 'kg', max: 10 }]} />)],
    [s('m1', 'more', 'more', () => <ReadScale items={[{ name: 'lantern', sprite: 'lantern', value: 5, unit: 'kg', max: 10 }]} />)]),
  letsTry(C6, 3, 'g', '137', 'How many grams?', { scene: 'kitchen', sprites: ['key'] },
    [s('a', 'Let’s Try 3', 'TB 2A p. 137', () => <ReadScale items={[{ name: 'key', sprite: 'key', value: 40, unit: 'g', max: 500 }, { name: 'dice', sprite: 'dice', value: 20, unit: 'g', max: 500 }, { name: 'plum', sprite: 'plum', value: 150, unit: 'g', max: 500 }]} />)],
    [s('m1', 'more', 'more', () => <ReadScale items={[{ name: 'pretzel', sprite: 'pretzel', value: 90, unit: 'g', max: 500 }]} />)]),
  letsTry(C6, 4, 'compare', '142', 'Compare the masses', { scene: 'kitchen', sprites: ['koala'] },
    [s('a', 'Let’s Try 4', 'TB 2A p. 142', () => <AskAbout tag="compare masses" scene="kitchen" intro="Toy koala 450 g, toy parrot 250 g, toy owl 350 g." visual={row(<><Dial value={450} max={500} unit="g" sprite="koala" /><Dial value={250} max={500} unit="g" sprite="parrot" /><Dial value={350} max={500} unit="g" sprite="owl" /></>)} qs={[q('How much heavier is the koala than the parrot?', ['200 g', '100 g', '700 g'], '200 g'), q('How much lighter is the owl than the koala?', ['100 g', '200 g', '800 g'], '100 g'), q('Heaviest to lightest?', ['koala, owl, parrot', 'parrot, owl, koala', 'owl, koala, parrot'], 'koala, owl, parrot')]} />)],
    [s('m1', 'more', 'more', () => <AskAbout tag="compare masses" scene="kitchen" visual={row(<><Dial value={7} max={10} unit="kg" sprite="drum" /><Dial value={9} max={10} unit="kg" sprite="stool" /></>)} qs={[q('Which is heavier?', ['drum', 'stool'], 'stool'), q('By how much?', ['2 kg', '16 kg', '3 kg'], '2 kg')]} />)]),
  letsTry(C6, 5, 'wordas', '144', 'Mass word problems', { scene: 'paper', sprites: ['panda'] },
    [s('a', 'Let’s Try 5(a)', 'TB 2A p. 144', () => <BarProblem text="A toy panda weighs 165 g. A toy rocket weighs 692 g. What is their total mass?" model={<BarModel unit="g" rows={[{ parts: [{ v: 165, label: 'toy panda' }, { v: 692, label: 'toy rocket', tone: 1 }] }]} total={{ v: '?' }} />} qs={oneStep(165, 692, '+', () => 'What is the total mass?', 'g')} />), s('b', 'Let’s Try 5(b)', 'TB 2A p. 144', () => <BarProblem text="Ruby weighs 36 kg. She is 8 kg heavier than Anya. How much does Anya weigh?" model={<BarModel unit="kg" rows={[{ name: 'Ruby', parts: [{ v: 36 }] }, { name: 'Anya', parts: [{ v: '?', w: 28, tone: 1 }, { v: 8, gap: true }] }]} />} qs={oneStep(36, 8, '-', () => 'How much does Anya weigh?', 'kg')} />)],
    [s('m1', 'more', 'more', () => <BarProblem text="A crate of tiles weighs 12 kg. A crate of pebbles weighs 9 kg more. How heavy is the crate of pebbles?" model={<BarModel unit="kg" rows={[{ name: 'crate of tiles', parts: [{ v: 12 }] }, { name: 'crate of pebbles', parts: [{ v: 12, tone: 1 }, { v: 9, tone: 3 }] }]} />} qs={oneStep(12, 9, '+', () => 'How heavy is the crate of pebbles?', 'kg')} />)]),
  letsTry(C6, 6, 'wordmd', '146', 'Multiply and divide masses', { scene: 'paper', sprites: ['acorn'] },
    [s('a', 'Let’s Try 6(a)', 'TB 2A p. 146', () => <AskAbout tag="word problem" scene="kitchen" intro="A toy panda weighs 2 kg. Grandma buys 6 toy pandas." visual={<SpriteRow name="panda" n={6} size={2.6} />} qs={[q('How heavy are the 6 toy pandas?', ['12 kg', '8 kg', '3 kg'], '12 kg')]} />), s('b', 'Let’s Try 6(b)', 'TB 2A p. 146', () => <AskAbout tag="word problem" scene="kitchen" intro="Hana has 90 g of gems. She puts them equally into 10 tins." visual={<GroupsView groups={10} each={1} sprite="gem" holder="tin" size={1.6} />} qs={[q('How much is in each tin?', ['9 g', '80 g', '900 g'], '9 g')]} />)],
    [s('m1', 'more', 'more', () => <AskAbout tag="word problem" scene="kitchen" intro="Each drum weighs 4 kg. How heavy are 5 drums?" visual={<SpriteRow name="drum" n={5} size={2.4} />} qs={[q('5 drums weigh …', ['20 kg', '9 kg', '45 kg'], '20 kg')]} />)]),
]

// ===========================================================================
// Chapter 7: Time
// ===========================================================================

const c7: Deck[] = [
  section(C7, 'opener', 'The planetarium show starts soon. Which show is the longest?', { scene: 'night', sprites: ['rocket', 'heart'] }, [
    s('shows', 'At the planetarium', 'TB 2A pp. 152–153', () => (
      <Story
        scene="night"
        cast={[{ who: 'jessie', x: 16 }, { who: 'bolt', x: 78, flip: true }]}
        lines={[
          { who: 'jessie', text: 'The time is now *12:53 pm*. Our show starts soon!', show: <ClockFace h={12} m={53} size={9} /> },
          { who: 'bolt', text: 'The star show is *128 min* long. That is the same as *2 h 8 min*!', show: eq('128 min = 2 h 8 min') },
        ]}
      />
    )),
  ], 10),
  section(C7, 'minute', 'There are 60 markings on a clock. Each marking stands for 1 minute.', { scene: 'class', sprites: ['owl'] }, [
    s('teach', 'Telling time to the minute', 'TB 2A pp. 154–155', () => (
      <Teach
        title="To the minute"
        scene="sky"
        guide={{ who: 'pip', text: 'Count the fives, then the ones!' }}
        cards={[
          { head: '4:37', body: '37 minutes after 4 o’clock: four thirty-seven', visual: <ClockFace h={4} m={37} size={6} /> },
          { head: '2:03', body: 'We read it as two-o-three.', visual: <ClockFace h={2} m={3} size={6} /> },
          { head: '9:30 pm', body: 'half an hour after 9 o’clock at night', visual: <ClockFace h={9} m={30} size={6} /> },
        ]}
      />
    )),
    s('read', 'What is the time?', 'TB 2A p. 155', () => <ReadClock items={[{ h: 4, m: 37 }, { h: 2, m: 3 }, { h: 11, m: 58 }, { h: 7, m: 21 }]} intro="Count on in fives, then in ones." />),
    s('words', 'Say it in words', 'TB 2A p. 155', () => <AskAbout tag="telling time" scene="class" visual={<ClockFace h={6} m={14} size={10} />} qs={[q('How do we say this time?', ['six fourteen', 'two thirty', 'fourteen six'], 'six fourteen'), q('How many minutes after 6 o’clock?', [14, 6, 70], 14)]} />),
  ]),
  section(C7, 'hm', 'How long does it take? Count the hours, then the minutes.', { scene: 'class', sprites: ['dolphin', 'owl'] }, [
    s('min', 'In minutes', 'TB 2A p. 157', () => <HowLong items={[{ text: 'Ben showers from 9:05 am to 9:20 am. How long?', start: [9, 5], end: [9, 20] }, { text: 'Iris was at the playground from 3:05 pm to 3:55 pm. How long?', start: [15, 5], end: [15, 55] }]} />, ['9:05 to 9:20 is 15 min.']),
    s('hours', 'In hours', 'TB 2A p. 158', () => <HowLong items={[{ text: 'Grandma baked from 9:18 am to 12:18 pm. How long?', start: [9, 18], end: [12, 18] }, { text: 'Tara napped from 2:37 pm to 4:37 pm. How long?', start: [14, 37], end: [16, 37] }]} />, ['2 hours after 2:37 pm is 4:37 pm.']),
    s('both', 'Hours and minutes', 'TB 2A pp. 159–160', () => <HowLong items={[{ text: 'A show ran from 3:30 pm to 5:00 pm. How long?', start: [15, 30], end: [17, 0] }, { text: 'Lunch was from 11 am to 1:20 pm. How long?', start: [11, 0], end: [13, 20] }]} />, ['3:30 → 4:30 is 1 h, 4:30 → 5:00 is 30 min: 1 h 30 min.']),
  ]),
  section(C7, 'convert', '1 h = 60 min. Change hours into minutes and minutes into hours and minutes.', { scene: 'class', sprites: ['owl'] }, [
    s('teach', '60 minutes in 1 hour', 'TB 2A p. 162', () => (
      <Teach
        title="Converting time"
        scene="sky"
        guide={{ who: 'bolt', text: '1 h = 60 min' }}
        cards={[
          { head: '2 h', body: '60 min + 60 min = 120 min', visual: eq('2 h = 120 min') },
          { head: '118 min', body: '60 min + 58 min = 1 h 58 min', visual: eq('118 min = 1 h 58 min') },
        ]}
      />
    )),
    s('quiz', 'Change it', 'TB 2A p. 163', () => <AskAbout tag="converting time" scene="class" visual={<ClockFace h={1} m={0} size={9} />} qs={[q('2 h = ? min', [120, 200, 60], 120), q('1 h 25 min = ? min', [85, 125, 65], 85), q('105 min = ?', ['1 h 45 min', '1 h 5 min', '10 h 5 min'], '1 h 45 min'), q('90 min = ?', ['1 h 30 min', '9 h', '1 h 90 min'], '1 h 30 min')]} />),
  ]),
  section(C7, 'around', 'Times printed for the public: a planetarium, a school day and a library.', { scene: 'night', sprites: ['rocket'] }, [
    s('times', 'The planetarium show times', 'TB 2A p. 164', () => (
      <AskAbout
        tag="mathematics around us"
        scene="night"
        intro="The board in the foyer. Every show lasts 1 hour 20 minutes."
        visual={
          <DataBoard
            title="Planetarium · today's shows"
            sub="dome theatre"
            head={['show', 'starts', 'ends']}
            rows={[
              ['Space Trip', '2:30 pm', '3:50 pm'],
              ['Star Hunt', '2:50 pm', '?'],
              ['Moon Walk', '4:10 pm', '?'],
            ]}
            foot="doors close 5 minutes before the start"
          />
        }
        qs={[
          q('Space Trip starts at 2:30 pm. When does it end?', ['3:50 pm', '3:30 pm', '4:30 pm'], '3:50 pm'),
          q('When does Star Hunt end?', ['4:10 pm', '3:50 pm', '4:20 pm'], '4:10 pm'),
          q('When does Moon Walk end?', ['5:30 pm', '5:10 pm', '5:50 pm'], '5:30 pm'),
          q('Which show starts last?', ['Moon Walk', 'Space Trip', 'Star Hunt'], 'Moon Walk'),
          q('The doors for Moon Walk close at …', ['4:05 pm', '4:15 pm', '4:10 pm'], '4:05 pm'),
        ]}
      />
    )),
    s('school', 'The school day', 'TB 2A p. 164', () => (
      <AskAbout
        tag="mathematics around us"
        scene="class"
        intro="The timetable on the classroom wall."
        visual={
          <DataBoard
            title="2 Resilience · Monday"
            sub="classroom timetable"
            head={['lesson', 'from', 'to']}
            rows={[
              ['Assembly', '7:30 am', '7:45 am'],
              ['English', '7:45 am', '8:45 am'],
              ['Mathematics', '8:45 am', '9:45 am'],
              ['Recess', '9:45 am', '10:15 am'],
              ['Art', '10:15 am', '11:15 am'],
            ]}
            foot="school ends at 1:30 pm"
          />
        }
        qs={[
          q('How long is assembly?', ['15 min', '30 min', '45 min'], '15 min'),
          q('How long is the mathematics lesson?', ['1 h', '45 min', '1 h 30 min'], '1 h'),
          q('How long is recess?', ['30 min', '15 min', '1 h'], '30 min'),
          q('How long is it from the start of English to the end of art?', ['3 h 30 min', '3 h', '4 h'], '3 h 30 min'),
          q('Art ends at 11:15 am. How long until school ends?', ['2 h 15 min', '2 h', '1 h 15 min'], '2 h 15 min'),
        ]}
      />
    )),
    s('library', 'The library notice', 'TB 2A p. 164', () => (
      <AskAbout
        tag="mathematics around us"
        scene="class"
        intro="The notice on the library door."
        visual={
          <InfoSign
            title="Rise Community Library"
            sub="opening hours"
            rows={[
              { label: 'Monday to Friday', value: '10 am – 8 pm' },
              { label: 'Saturday', value: '9 am – 6 pm' },
              { label: 'Sunday', value: 'closed' },
              { label: 'story time, Saturday', value: '10:30 am' },
            ]}
            note="books are due back after 3 weeks"
          />
        }
        qs={[
          q('How many hours is the library open on a Tuesday?', [10, 8, 12], 10),
          q('How many hours is it open on a Saturday?', [9, 10, 8], 9),
          q('Story time starts at 10:30 am and lasts 45 minutes. When does it end?', ['11:15 am', '11:30 am', '10:45 am'], '11:15 am'),
          q('You borrow a book on 3 March. When is it due?', ['24 March', '17 March', '6 March'], '24 March'),
        ]}
      />
    ), ['Count on in hours first, then the extra minutes.']),
  ]),
  section(C7, 'think', 'Is it the same time? Think about am and pm.', { scene: 'class', sprites: ['jessie', 'ravi'] }, [
    s('think', 'Who is correct?', 'TB 2A p. 164', () => (
      <ClaimVote
        prompt={<>Felix started reading at 7:40 pm and stopped at 8:10 pm. <b>How long did he read?</b></>}
        visual={row(<><ClockFace h={7} m={40} size={6} /><ClockFace h={8} m={10} size={6} /></>)}
        claims={[
          { who: 'jessie', text: '30 min: 20 min to 8:00, then 10 more.', right: true },
          { who: 'ravi', text: '1 h 30 min: from 7 to 8 is one hour.', right: false },
        ]}
        why="7:40 → 8:00 is 20 min, 8:00 → 8:10 is 10 min: 30 min altogether."
      />
    )),
  ]),
  section(C7, 'learnt', 'Time to the minute, hours and minutes, converting: a summary and a quick review.', { scene: 'space', sprites: ['trophy', 'heart'] }, [
    s('learnt', 'What Have I Learnt?', 'TB 2A p. 165', () => (
      <Teach
        title="What have I learnt?"
        scene="sky"
        guide={{ who: 'jessie', text: '1 h = 60 min' }}
        cards={[
          { head: 'to the minute', body: `${hm(10, 42)}: ten forty-two`, visual: <ClockFace h={10} m={42} size={6} /> },
          { head: 'how long', body: '2:15 pm to 3:45 pm is 1 h 30 min', visual: eq('1 h 30 min') },
          { head: 'converting', body: '1 h 10 min = 70 min', visual: eq('70 min') },
        ]}
      />
    )),
    s('review', 'Review', 'TB 2A p. 165 · review', () => <Quiz title="review" qs={[{ prompt: 'What is the time?', visual: <ClockFace h={5} m={9} size={8} />, options: ['5:09', '9:05', '5:45'], answer: '5:09' }, { prompt: '2 h 10 min = ? min', visual: eq('2 h 10 min'), options: [130, 210, 120], answer: 130 }, { prompt: '8:20 am to 9:00 am is …', visual: eq('8:20 → 9:00'), options: ['40 min', '1 h 20 min', '20 min'], answer: '40 min' }]} />),
  ]),
]

const c7Tries: Deck[] = [
  letsTry(C7, 1, 'minute', '156', 'What is the time?', { scene: 'class', sprites: ['owl'] },
    [s('a', 'Let’s Try 1', 'TB 2A p. 156', () => <ReadClock items={[{ h: 7, m: 12, ask: 'Nora read a book at … am' }, { h: 9, m: 47, ask: 'Owen’s favourite show ended at … pm' }]} />)],
    [s('m1', 'more', 'more', () => <ReadClock items={[{ h: 12, m: 1 }, { h: 3, m: 56 }, { h: 8, m: 33 }]} />)]),
  letsTry(C7, 2, 'hm', '161', 'How long?', { scene: 'class', sprites: ['dolphin'] },
    [s('a', 'Let’s Try 2(a)', 'TB 2A p. 161', () => <HowLong items={[{ text: 'Grandpa walked from 8:30 am to 9:40 am. How long was his walk?', start: [8, 30], end: [9, 40] }]} />), s('b', 'Let’s Try 2(b)', 'TB 2A p. 161', () => <HowLong items={[{ text: 'A ferry left at 11:30 am and arrived at 4 pm. How long was the trip?', start: [11, 30], end: [16, 0] }]} />)],
    [s('m1', 'more', 'more', () => <HowLong items={[{ text: 'Swim class: 4:15 pm to 5:00 pm.', start: [16, 15], end: [17, 0] }]} />)]),
  letsTry(C7, 3, 'convert', '163', 'Convert the time', { scene: 'class', sprites: ['owl'] },
    [s('a', 'Let’s Try 3(a)', 'TB 2A p. 163', () => <AskAbout tag="converting time" scene="class" intro="The flight to the island was 1 h 25 min long." visual={eq('1 h 25 min')} qs={[q('How long was it in minutes?', [85, 125, 25], 85)]} />), s('b', 'Let’s Try 3(b)', 'TB 2A p. 163', () => <AskAbout tag="converting time" scene="class" intro="Zhiwei took 105 min to finish a puzzle." visual={eq('105 min')} qs={[q('How long in hours and minutes?', ['1 h 45 min', '1 h 5 min', '10 h 5 min'], '1 h 45 min')]} />)],
    [s('m1', 'more', 'more', () => <AskAbout tag="converting time" scene="class" visual={eq('3 h')} qs={[q('3 h = ? min', [180, 300, 90], 180), q('150 min = ?', ['2 h 30 min', '1 h 50 min', '15 h'], '2 h 30 min')]} />)]),
]

const c67Tools: Deck[] = [
  tool(C6, 'p2-kg', 'Scale in kilograms', 'Read a scale to 10 kg.', 'kg', 'kitchen', ['drum'], () => <ReadScale items={[{ name: 'drum', sprite: 'drum', value: 6, unit: 'kg', max: 10 }, { name: 'stool', sprite: 'stool', value: 9, unit: 'kg', max: 10 }]} />),
  tool(C6, 'p2-g', 'Scale in grams', 'Read a scale to 500 g.', 'g', 'kitchen', ['key'], () => <ReadScale items={[{ name: 'key', sprite: 'key', value: 70, unit: 'g', max: 500 }, { name: 'plum', sprite: 'plum', value: 210, unit: 'g', max: 500 }]} />),
  tool(C7, 'p2-clock', 'Read the clock', 'Times to the minute.', 'minute', 'class', ['owl'], () => <ReadClock items={[{ h: 1, m: 17 }, { h: 10, m: 52 }, { h: 6, m: 8 }]} />),
]

export const P2_DECKS_A2: Deck[] = [...c5, ...c5Tries, ...c5Tools, ...c6, ...c6Tries, ...c7, ...c7Tries, ...c67Tools]
