import type { ReactNode } from 'react'
import type { Chapter, Deck } from './decks'
import { Sprite } from './pixel'
import { SpriteRow } from './kit'
import { Story, Teach } from './scenes'
import { Quiz } from './comparing'
import { chapter, letsTry, s, section, tool } from './decks-tb'
import { ClaimVote } from './shapes'
import { AskAbout, CashRow, ClockFace, CountMoney, Frac, GroupsView, Shop, type AskQ } from './b1b'
import { BarModel, BarProblem, FracAsk, FracCompare, FracShape, ShadeIt, TableQuiz, TimesTable, oneStep } from './p2'
import { tableSections, tableTries, type TableTheme } from './decks-p2a2'
import { DataBoard, InfoSign, Receipt, RecipeCard, ShelfLabel, ShelfRow, Snap } from './around'

/**
 * Primary Mathematics Textbook 2B, chapters 8 to 11: Addition and
 * Subtraction (two-part and two-step word problems), Multiplication Tables
 * of 3 and 4, Money, and Fractions.
 */

const row = (children: ReactNode) => <div style={{ display: 'flex', gap: '1em', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>{children}</div>
const eq = (text: string) => <div className="lx-eq">{text}</div>
const q = (ask: string, options: (string | number)[], answer: string | number): AskQ => ({ ask, options, answer })
const bars = (...shapes: [number, number][]) => (
  <div className="lx-fracbars">
    {shapes.map(([n, k], i) => (
      <FracShape key={i} n={n} shaded={k} kind="bar" size={12} />
    ))}
  </div>
)

export const P2_CHAPTERS_B: Chapter[] = [
  chapter(8, 'Addition and Subtraction', 'pp. 2–15', [
    ['opener', 'Chapter Opener', 'pp. 2–3'],
    ['word', 'Word Problems', 'pp. 4–7'],
    ['more', 'More Word Problems', 'pp. 8–11'],
    ['around', 'Mathematics Around Us', 'p. 12'],
    ['think', 'Thinking Aloud', 'pp. 13–14'],
    ['learnt', 'What Have I Learnt?', 'p. 15'],
  ], '2B'),
  chapter(9, 'Multiplication Tables of 3 and 4', 'pp. 16–31', [
    ['opener', 'Chapter Opener', 'pp. 16–17'],
    ['t3', 'Multiplication Table of 3', 'pp. 18–19'],
    ['more3', '3 More and 3 Less', 'p. 20'],
    ['md3', 'Multiplying and Dividing by 3', 'pp. 21–23'],
    ['t4', 'Multiplication Table of 4', 'pp. 24–25'],
    ['more4', '4 More and 4 Less', 'p. 26'],
    ['md4', 'Multiplying and Dividing by 4', 'pp. 27–28'],
    ['around', 'Mathematics Around Us', 'p. 29'],
    ['think', 'Thinking Aloud', 'p. 30'],
    ['learnt', 'What Have I Learnt?', 'p. 31'],
  ], '2B'),
  chapter(10, 'Money', 'pp. 32–49', [
    ['opener', 'Chapter Opener', 'pp. 32–33'],
    ['dc', 'Dollars and Cents', 'pp. 34–36'],
    ['convert', 'Converting Money', 'pp. 37–38'],
    ['compare', 'Comparing Money', 'pp. 39–41'],
    ['wordas', 'Word Problems (Addition and Subtraction)', 'pp. 42–45'],
    ['wordmd', 'Word Problems (Multiplication and Division)', 'pp. 46–47'],
    ['around', 'Mathematics Around Us', 'p. 48'],
    ['think', 'Thinking Aloud', 'p. 48'],
    ['learnt', 'What Have I Learnt?', 'p. 49'],
  ], '2B'),
  chapter(11, 'Fractions', 'pp. 50–66', [
    ['opener', 'Chapter Opener', 'pp. 50–51'],
    ['hq', 'Halves and Quarters', 'pp. 52–54'],
    ['more', 'More About Fractions', 'pp. 55–56'],
    ['compare', 'Comparing and Ordering Fractions', 'pp. 57–62'],
    ['addsub', 'Addition and Subtraction of Fractions', 'pp. 63–64'],
    ['around', 'Mathematics Around Us', 'p. 65'],
    ['think', 'Thinking Aloud', 'p. 65'],
    ['learnt', 'What Have I Learnt?', 'p. 66'],
  ], '2B'),
]

const [C8, C9, C10, C11] = P2_CHAPTERS_B

// ===========================================================================
// Chapter 8: Addition and Subtraction
// ===========================================================================

const twoPart = (a: number, b: number, more: string, what: string): AskQ[] => [
  q(`(a) How many ${what} are there altogether?`, [`${a + b}`, `${a - b}`, `${a + b + 100}`], `${a + b}`),
  q(`(b) How many more ${more}?`, [`${a - b}`, `${a + b}`, `${a - b + 10}`], `${a - b}`),
]

const c8: Deck[] = [
  section(C8, 'opener', 'At the plant nursery: big numbers and two steps. What stories can you make?', { scene: 'garden', sprites: ['cactus', 'cactus', 'cactus'] }, [
    s('nursery', 'At the plant nursery', 'TB 2B pp. 2–3', () => (
      <Story
        scene="garden"
        cast={[{ who: 'jessie', x: 16 }, { who: 'ravi', x: 78, flip: true }]}
        lines={[
          { who: 'jessie', text: 'There are *150* cactus pots here and *100* there. Then *82* more arrive!', show: eq('150 + 100 + 82 = 332') },
          { who: 'ravi', text: 'We have *212* packs of seeds. We sell *101* to Mrs Koh and *85* to Mr Chua.', show: eq('212 − 101 − 85 = 26') },
          { who: 'jessie', text: 'Two steps each time! What addition and subtraction stories can you make?', show: row(<>{eq('? + ? + ? = ?')}{eq('? − ? − ? = ?')}</>) },
        ]}
      />
    )),
  ], 10),
  section(C8, 'word', 'Two questions about one story: answer (a), then use (a) to help with (b).', { scene: 'paper', sprites: ['plum', 'starfruit'] }, [
    s('ab', 'Altogether, and how many more?', 'TB 2B p. 4', () => <BarProblem text="A fruit shop buys 300 plums and 250 starfruits." model={<BarModel rows={[{ name: 'plums', parts: [{ v: 300 }] }, { name: 'starfruits', parts: [{ v: 250, tone: 1 }] }]} />} qs={twoPart(300, 250, 'plums than starfruits are there', 'fruits')} />, ['(a) 300 + 250 = 550. (b) 300 − 250 = 50.']),
    s('ab2', 'Use (a) for (b)', 'TB 2B pp. 5–6', () => <BarProblem text="A nursery had 345 cactus plants and 245 fern plants. It sold 100 plants." model={<BarModel rows={[{ parts: [{ v: 345, label: 'cactus plants' }, { v: 245, label: 'fern plants', tone: 1 }] }]} total={{ v: '?' }} />} qs={[q('(a) How many plants were there at first?', ['590', '100', '490'], '590'), q('(b) How many plants were left after the sale?', ['490', '690', '245'], '490')]} />, ['Use your answer in (a): 590 − 100 = 490.']),
    s('chain', 'More than, less than', 'TB 2B p. 6', () => <BarProblem text="A toy whale weighs 673 g. A toy dolphin weighs 120 g more than the whale. A toy octopus weighs 263 g less than the dolphin." model={<BarModel unit="g" rows={[{ name: 'toy whale', parts: [{ v: 673 }] }, { name: 'toy dolphin', parts: [{ v: 673, tone: 1 }, { v: 120, tone: 3 }] }]} />} qs={[q('(a) How much does the dolphin weigh?', ['793 g', '553 g', '120 g'], '793 g'), q('(b) How much does the octopus weigh?', ['530 g', '1056 g', '410 g'], '530 g')]} />),
  ]),
  section(C8, 'more', 'Two steps to the answer: find the missing part first.', { scene: 'paper', sprites: ['pretzel', 'gem'] }, [
    s('more-than', 'More than, then altogether', 'TB 2B p. 8', () => <BarProblem text="Mrs Koh baked 132 pretzels for the charity fair. Mr Chua baked 40 more than Mrs Koh. How many pretzels did they bake altogether?" model={<BarModel rows={[{ name: 'Mrs Koh', parts: [{ v: 132 }] }, { name: 'Mr Chua', parts: [{ v: 132, tone: 1 }, { v: 40, tone: 3 }] }]} total={{ v: '?' }} />} qs={[q('Step 1: How many did Mr Chua bake?', ['172', '92', '40'], '172'), q('Step 2: How many altogether?', ['304', '172', '264'], '304')]} />, ['132 + 40 = 172. 132 + 172 = 304.']),
    s('sold', 'Altogether, then left', 'TB 2B p. 9', () => <BarProblem text="A shop had 381 red gems and 212 blue gems. It sold 153 gems. How many gems were left?" model={<BarModel rows={[{ parts: [{ v: 381, label: 'red gems' }, { v: 212, label: 'blue gems', tone: 1 }] }]} total={{ v: '?' }} />} qs={[q('Step 1: How many gems were there at first?', ['593', '169', '534'], '593'), q('Step 2: How many were left?', ['440', '746', '228'], '440')]} />),
    s('girls', 'Find the part first', 'TB 2B p. 10', () => <BarProblem text="There are 630 children in the hall. 215 are boys and the rest are girls. How many more girls than boys are there?" model={<BarModel rows={[{ parts: [{ v: 215, label: 'boys' }, { v: '?', w: 415, label: 'girls', tone: 1 }] }]} total={{ v: 630 }} />} qs={[q('Step 1: How many girls are there?', ['415', '845', '215'], '415'), q('Step 2: How many more girls than boys?', ['200', '630', '415'], '200')]} />),
    s('tins', 'Two classes against one', 'TB 2B p. 11', () => <BarProblem text="For a recycling drive, Class A collected 102 tins, Class B collected 123 tins and Class C collected 300 tins. How many more tins did Class C collect than Classes A and B together?" model={<BarModel rows={[{ name: 'Class A and Class B', parts: [{ v: 102, label: 'Class A' }, { v: 123, label: 'Class B', tone: 1 }] }, { name: 'Class C', parts: [{ v: 300, tone: 2 }] }]} />} qs={[q('Step 1: How many did Class A and Class B collect?', ['225', '423', '21'], '225'), q('Step 2: How many more did Class C collect?', ['75', '525', '177'], '75')]} />),
  ]),
  section(C8, 'around', 'Planning what you can afford: a shop, a price list, a receipt and a savings card.', { scene: 'market', sprites: ['lantern', 'kite', 'drum'] }, [
    s('budget', 'Enough money?', 'TB 2B p. 12', () => <Shop items={[{ name: 'lantern', sprite: 'lantern', price: 4500 }, { name: 'kite', sprite: 'kite', price: 3800 }, { name: 'drum', sprite: 'drum', price: 5200 }]} intro="We have $90 to spend." qs={[q('The lantern and the kite cost …', ['$83', '$73', '$97'], '$83'), q('Can we buy the lantern and the drum?', ['yes', 'no, $97 is more than $90'], 'no, $97 is more than $90'), q('Change from $90 for the lantern and the kite?', ['$7', '$17', '$83'], '$7')]} />),
    s('list', 'The stall price list', 'TB 2B p. 12', () => (
      <AskAbout
        tag="mathematics around us"
        scene="market"
        intro="The festival stall pins up its prices."
        visual={
          <DataBoard
            title="Festival stall"
            sub="hand-made things"
            head={['thing', 'price']}
            rows={[['paper lantern', '$45'], ['kite', '$38'], ['drum', '$52'], ['wooden top', '$16']]}
            foot="cash only · no change over $50"
          />
        }
        qs={[
          q('Which is the most expensive?', ['drum', 'lantern', 'kite'], 'drum'),
          q('A kite and a wooden top cost …', ['$54', '$44', '$64'], '$54'),
          q('How much more is the drum than the kite?', ['$14', '$24', '$10'], '$14'),
          q('With $90, can you buy a drum and a kite?', ['yes, with $0 left', 'no, it is $90 exactly', 'no, too dear'], 'yes, with $0 left'),
          q('Two wooden tops cost …', ['$32', '$16', '$36'], '$32'),
        ]}
      />
    )),
    s('receipt', 'What the receipt says', 'TB 2B p. 12', () => (
      <AskAbout
        tag="mathematics around us"
        scene="market"
        intro="This is the slip the stall gave us. Check it."
        visual={
          <Receipt
            shop="FESTIVAL STALL 7"
            addr="Rise Park · Saturday"
            lines={[
              { qty: 1, item: 'Paper lantern', amount: '$45' },
              { qty: 1, item: 'Kite', amount: '$38' },
              { qty: 2, item: 'Wooden top', each: '$16', amount: '$32' },
            ]}
            total="$115"
            paid="$120"
            change="$5"
            note="thank you · happy festival"
          />
        }
        qs={[
          q('How much did the two wooden tops cost?', ['$32', '$16', '$30'], '$32'),
          q('Add the lines. Is the total right?', ['yes, $115', 'no, it is $105', 'no, it is $125'], 'yes, $115'),
          q('Is the change right?', ['yes, $5', 'no, it is $15', 'no, it is $4'], 'yes, $5'),
          q('Without the kite, what would the total have been?', ['$77', '$87', '$67'], '$77'),
        ]}
      />
    )),
    s('savings', 'The savings card', 'TB 2B p. 12', () => (
      <AskAbout
        tag="mathematics around us"
        scene="class"
        intro="Mei Ling saves a little every week and stamps her card."
        visual={
          <InfoSign
            title="My savings card"
            sub="towards a $90 bicycle"
            tone="brown"
            rows={[
              { label: 'week 1', value: '$18' },
              { label: 'week 2', value: '$25' },
              { label: 'week 3', value: '$14' },
              { label: 'saved so far', value: '$57' },
            ]}
            note="target $90"
          />
        }
        qs={[
          q('How much has she saved in weeks 1 and 2?', ['$43', '$33', '$53'], '$43'),
          q('Is the “saved so far” line right?', ['yes, $57', 'no, it is $47', 'no, it is $67'], 'yes, $57'),
          q('How much more does she need?', ['$33', '$43', '$23'], '$33'),
          q('If she saves $20 in week 4, how much will she have?', ['$77', '$67', '$87'], '$77'),
          q('Saving $20 a week, in which week does she reach $90?', ['week 6', 'week 5', 'week 7'], 'week 6'),
        ]}
      />
    ), ['Week 5 reaches $77 and week 6 reaches $97, so she can buy it in week 6.']),
  ]),
  section(C8, 'think', 'Does the order matter? Work backwards to the start.', { scene: 'class', sprites: ['jessie', 'ravi'] }, [
    s('order', 'Does the order matter?', 'TB 2B p. 13', () => (
      <ClaimVote
        prompt={<>Ethan has $70. He gives $20 to charity. Then his grandma gives him $30. <b>How much does he have now?</b></>}
        visual={eq('$70 − $20 + $30')}
        claims={[
          { who: 'jessie', text: 'Add the $30 first, then take away the $20: $80.', right: true },
          { who: 'ravi', text: 'Take away the $20 first, then add the $30: $80.', right: true },
        ]}
        why="Both ways give $80. You can add first or take away first and get the same answer."
      />
    )),
    s('back', 'Work backwards', 'TB 2B p. 14', () => (
      <ClaimVote
        prompt={<>Lina had some stamps. She bought 110 more, then gave 250 to her friend. She had 560 left. <b>How many did she have at first?</b></>}
        visual={eq('? + 110 − 250 = 560')}
        claims={[
          { who: 'jessie', text: '560 + 250 = 810, then 810 − 110 = 700.', right: true },
          { who: 'ravi', text: '560 − 250 = 310, then 310 + 110 = 420.', right: false },
        ]}
        why="Undo each step, starting from the end: add back the 250 she gave away, then take away the 110 she bought. She had 700 stamps."
      />
    )),
  ]),
  section(C8, 'learnt', 'Two-part and two-step word problems: a summary and a quick review.', { scene: 'space', sprites: ['trophy', 'heart'] }, [
    s('learnt', 'What Have I Learnt?', 'TB 2B p. 15', () => (
      <Teach
        title="What have I learnt?"
        scene="sky"
        guide={{ who: 'bolt', text: 'Draw the model, then plan the steps.' }}
        cards={[
          { head: 'step 1', body: '151 girls and 101 fewer boys: 151 − 101 = 50 boys', visual: <BarModel rows={[{ name: 'girls', parts: [{ v: 151 }] }, { name: 'boys', parts: [{ v: 50, tone: 1 }, { v: 101, gap: true }] }]} /> },
          { head: 'step 2', body: '151 + 50 = 201 children altogether', visual: eq('151 + 50 = 201') },
        ]}
      />
    )),
    s('review', 'Review', 'TB 2B p. 15 · review', () => <BarProblem text="A shop had 101 blue gems and 215 red gems. It sold 150 gems. How many gems were left?" model={<BarModel rows={[{ parts: [{ v: 101, label: 'blue gems' }, { v: 215, label: 'red gems', tone: 1 }] }]} total={{ v: '?' }} />} qs={[q('Step 1: How many gems at first?', ['316', '114', '416'], '316'), q('Step 2: How many were left?', ['166', '466', '65'], '166')]} />),
  ]),
]

const c8Tries: Deck[] = [
  letsTry(C8, 1, 'word', '6', 'Two-part problems', { scene: 'paper', sprites: ['gem'] },
    [s('a', 'Let’s Try 1', 'TB 2B p. 6', () => <BarProblem text="A nursery has 420 marigold seedlings and 280 fern seedlings." model={<BarModel rows={[{ name: 'marigold seedlings', parts: [{ v: 420 }] }, { name: 'fern seedlings', parts: [{ v: 280, tone: 1 }] }]} />} qs={twoPart(420, 280, 'marigold seedlings than fern seedlings are there', 'seedlings')} />)],
    [s('m1', 'Yo-yos and kites', 'more', () => <BarProblem text="A toy shop has 512 yo-yos and 389 kites." model={<BarModel rows={[{ name: 'yo-yos', parts: [{ v: 512 }] }, { name: 'kites', parts: [{ v: 389, tone: 1 }] }]} />} qs={twoPart(512, 389, 'yo-yos than kites are there', 'toys')} />)]),
  letsTry(C8, 2, 'more', '11', 'Two-step problems', { scene: 'paper', sprites: ['pretzel'] },
    [
      s('a', 'Let’s Try 2(a)', 'TB 2B p. 11', () => <BarProblem text="There are 460 children at the fun run. 185 are boys. How many more girls than boys are there?" model={<BarModel rows={[{ parts: [{ v: 185, label: 'boys' }, { v: '?', w: 275, label: 'girls', tone: 1 }] }]} total={{ v: 460 }} />} qs={[q('Step 1: How many girls are there?', ['275', '645', '185'], '275'), q('Step 2: How many more girls than boys?', ['90', '460', '275'], '90')]} />),
      s('b', 'Let’s Try 2(b)', 'TB 2B p. 11', () => <BarProblem text="Grandma baked 214 pretzels. Auntie Ong baked 58 more than Grandma. How many did they bake altogether?" model={<BarModel rows={[{ name: 'Grandma', parts: [{ v: 214 }] }, { name: 'Auntie Ong', parts: [{ v: 214, tone: 1 }, { v: 58, tone: 3 }] }]} total={{ v: '?' }} />} qs={[q('Step 1: How many did Auntie Ong bake?', ['272', '156', '58'], '272'), q('Step 2: How many altogether?', ['486', '272', '428'], '486')]} />),
    ],
    [s('m1', 'Kites left', 'more', () => <BarProblem text="A shop had 245 blue kites and 318 red kites. It sold 190 kites. How many kites were left?" model={<BarModel rows={[{ parts: [{ v: 245, label: 'blue kites' }, { v: 318, label: 'red kites', tone: 1 }] }]} total={{ v: '?' }} />} qs={[q('Step 1: How many kites at first?', ['563', '73', '663'], '563'), q('Step 2: How many were left?', ['373', '753', '128'], '373')]} />)]),
]

// ===========================================================================
// Chapter 9: Multiplication Tables of 3 and 4
// ===========================================================================

const T3: TableTheme = { n: 3, sprite: 'dumpling', group: 'steamer', groups: 'steamers', thing: 'dumpling', things: 'dumplings', scene: 'kitchen', holder: 'steamer' }
const T4: TableTheme = { n: 4, sprite: 'lantern', group: 'string', groups: 'strings', thing: 'lantern', things: 'lanterns', scene: 'park', holder: 'row' }

const c9: Deck[] = [
  section(C9, 'opener', 'Dumplings in steamers of 3, lanterns on strings of 4. Can you make multiplication stories?', { scene: 'kitchen', sprites: ['dumpling', 'lantern'] }, [
    s('stall', 'At the food stall', 'TB 2B pp. 16–17', () => (
      <Story
        scene="kitchen"
        cast={[{ who: 'ravi', x: 16 }, { who: 'jessie', x: 78, flip: true }]}
        lines={[
          { who: 'ravi', text: 'Each steamer has *3* dumplings. There are *8* steamers: 8 × 3 = *24* dumplings!', show: <GroupsView groups={8} each={3} sprite="dumpling" holder="steamer" size={1} /> },
          { who: 'jessie', text: 'There are *16* lanterns on strings of 4. 4 × 4 = 16, so there are *4* strings.', show: <GroupsView groups={4} each={4} sprite="lantern" holder="row" size={1.4} /> },
          { who: 'ravi', text: 'Can you make other multiplication stories?', show: eq('? × ? = ?') },
        ]}
      />
    )),
  ], 10),
  ...tableSections(C9, T3, { t: 'pp. 18–19', more: 'p. 20', md: 'pp. 21–23' }),
  ...tableSections(C9, T4, { t: 'pp. 24–25', more: 'p. 26', md: 'pp. 27–28' }),
  section(C9, 'around', 'Things that come in threes and fours.', { scene: 'park', sprites: ['stool', 'koala'] }, [
    s('things', 'Threes and fours', 'TB 2B p. 29', () => (
      <Teach
        title="What comes in threes and fours?"
        scene="park"
        guide={{ who: 'jessie', text: 'A tricycle has 3 wheels. What has 4?' }}
        cards={[
          { head: 'threes', body: 'a triangle has 3 sides; a tricycle has 3 wheels', visual: eq('8 × 3 = 24 wheels') },
          { head: 'fours', body: 'a stool has 4 legs; a koala has 4 paws', visual: row(<><Sprite name="stool" size={3} /><Sprite name="koala" size={3} /></>) },
          { head: 'your turn', body: '6 stools: how many legs?', visual: eq('6 × 4 = 24') },
        ]}
      />
    )),
    s('packs', 'Threes and fours on the shelf', 'TB 2B p. 29', () => (
      <AskAbout
        tag="mathematics around us"
        scene="market"
        intro="Shops pack things in threes and fours too."
        visual={
          <Snap title="Nutmeg Mini-Mart" kicker="multipacks" caption="Read the pack size, then count up in threes or fours." width={26}>
            <div style={{ padding: '0.7em', background: '#fff' }}>
              <ShelfRow>
                <ShelfLabel item="Yoghurt drink" size="pack of 3" price="$2.40" unit="$0.80 each" />
                <ShelfLabel item="Bread rolls" size="pack of 4" price="$2.00" unit="$0.50 each" />
                <ShelfLabel item="Tissue boxes" size="pack of 3" price="$3.60" unit="$1.20 each" />
              </ShelfRow>
            </div>
          </Snap>
        }
        qs={[
          q('How many yoghurt drinks are in 5 packs?', [15, 8, 12], 15),
          q('How many bread rolls are in 7 packs?', [28, 24, 11], 28),
          q('How many tissue boxes are in 6 packs?', [18, 9, 24], 18),
          q('You need 20 bread rolls. How many packs?', [5, 4, 6], 5),
          q('How much do 3 packs of yoghurt drink cost?', ['$7.20', '$4.80', '$2.40'], '$7.20'),
        ]}
      />
    )),
    s('tables', 'Tables at the food centre', 'TB 2B p. 29', () => (
      <AskAbout
        tag="mathematics around us"
        scene="market"
        intro="The food centre counts its seats by the table."
        visual={
          <DataBoard
            title="Rise Food Centre"
            sub="tables and stools"
            head={['area', 'tables', 'stools at each', 'stools']}
            rows={[
              ['by the drinks stall', '8', '4', '32'],
              ['by the fruit stall', '7', '3', '21'],
              ['outside', '9', '4', '?'],
            ]}
            foot="all the stools have 4 legs"
          />
        }
        qs={[
          q('How many stools are outside?', [36, 32, 13], 36),
          q('How many stools are there altogether?', [89, 79, 99], 89),
          q('How many stools are by the fruit stall?', [21, 10, 28], 21),
          q('A stool has 4 legs. How many legs do the 9 outside tables’ stools have?', [144, 36, 40], 144),
          q('Which area seats the most people?', ['outside', 'by the drinks stall', 'by the fruit stall'], 'outside'),
        ]}
      />
    ), ['The last column is the times table doing a day job: tables × stools.']),
  ]),
  section(C9, 'think', 'Pack 12 pretzels in equal tins: how many ways? Add some to pack in fours.', { scene: 'kitchen', sprites: ['pretzel', 'pretzel'] }, [
    s('ways', 'Many ways to pack', 'TB 2B p. 30', () => <AskAbout tag="thinking aloud" scene="kitchen" intro="Pack 12 pretzels into tins with the same number in each tin." visual={<SpriteRow name="pretzel" n={12} size={1.8} wrap />} qs={[q('Which is one way?', ['3 tins of 4', '5 tins of 3', '4 tins of 4'], '3 tins of 4'), q('Which is another way?', ['6 tins of 2', '5 tins of 2', '7 tins of 2'], '6 tins of 2'), q('Can we use 5 tins?', ['yes', 'no'], 'no')]} />, ['1 × 12, 2 × 6, 3 × 4, 4 × 3, 6 × 2, 12 × 1.']),
    s('add', 'How many more?', 'TB 2B p. 30', () => <AskAbout tag="thinking aloud" scene="kitchen" intro="There are 17 dumplings. We want to put them in steamers of 4 with none left over." visual={<SpriteRow name="dumpling" n={17} size={1.6} wrap />} qs={[q('How many dumplings must we add?', [1, 3, 4], 3), q('Then how many steamers do we need?', [4, 5, 6], 5)]} />, ['5 × 4 = 20, and 20 − 17 = 3.']),
  ]),
  section(C9, 'learnt', 'The tables of 3 and 4: a summary and a quick review.', { scene: 'space', sprites: ['trophy', 'heart'] }, [
    s('learnt', 'What Have I Learnt?', 'TB 2B p. 31', () => (
      <Teach
        title="What have I learnt?"
        scene="sky"
        guide={{ who: 'bolt', text: 'Use the tables to divide, too.' }}
        cards={[
          { head: 'table of 3', body: '3, 6, 9, 12, 15, 18, 21, 24, 27, 30', visual: eq('× 3') },
          { head: 'table of 4', body: '4, 8, 12, 16, 20, 24, 28, 32, 36, 40', visual: eq('× 4') },
          { head: 'divide', body: '24 ÷ 3 = 8 because 8 × 3 = 24', visual: eq('24 ÷ 3 = 8') },
        ]}
      />
    )),
    s('review', 'Review', 'TB 2B p. 31 · review', () => <TableQuiz tables={[3, 4]} mode="mixed" count={8} />),
  ]),
]

const c9Tries: Deck[] = [...tableTries(C9, T3, 1, { t: 'p. 20', md: 'p. 23' }), ...tableTries(C9, T4, 3, { t: 'p. 26', md: 'p. 28' })]

// ===========================================================================
// Chapter 10: Money
// ===========================================================================

const c10: Deck[] = [
  section(C10, 'opener', 'At the toy fair: which toy costs the most?', { scene: 'toyshop', sprites: ['rocket', 'panda', 'drum'] }, [
    s('fair', 'The toy fair', 'TB 2B pp. 32–33', () => (
      <Story
        scene="toyshop"
        cast={[{ who: 'jessie', x: 16 }, { who: 'bolt', x: 78, flip: true }]}
        lines={[
          { who: 'jessie', text: 'The toy panda costs *$9.80*. The toy rocket costs *$32.45*. The rocket is the *most expensive*!', show: row(<><Sprite name="panda" size={3.6} /><span className="lx-price-tag">$9.80</span><Sprite name="rocket" size={3.6} /><span className="lx-price-tag">$32.45</span></>) },
          { who: 'bolt', text: 'How much money do we need to buy a drum and a yo-yo?', show: row(<><Sprite name="drum" size={3.6} /><span className="lx-say">+</span><Sprite name="yoyo" size={3.2} /><span className="lx-say">= ?</span></>) },
        ]}
      />
    )),
  ], 10),
  section(C10, 'dc', 'Dollars and cents: $17.35 is 17 dollars and 35 cents.', { scene: 'market', sprites: ['yoyo', 'drum'] }, [
    s('dot', 'The dot separates dollars and cents', 'TB 2B p. 35', () => (
      <Teach
        title="$17.35"
        scene="market"
        guide={{ who: 'pip', text: 'Count the notes first, then the coins!' }}
        cards={[
          { head: 'notes', body: '$10 + $5 + $2 = $17', visual: <CashRow cs={[1000, 500, 200]} size={0.7} /> },
          { head: 'coins', body: '20¢ + 10¢ + 5¢ = 35¢', visual: <CashRow cs={[20, 10, 5]} size={0.8} /> },
          { head: 'together', body: '17 dollars and 35 cents = $17.35', visual: eq('$17.35') },
        ]}
      />
    )),
    s('count', 'How much?', 'TB 2B p. 35', () => <CountMoney items={[{ cs: [1000, 500, 200, 20, 10, 5], what: 'toy drum', sprite: 'drum' }, { cs: [500, 100, 50, 20, 20], what: 'yo-yo', sprite: 'yoyo' }]} />, ['Count on from $10: $15, $17, $17.20, $17.30, $17.35.']),
    s('write', 'Write the amount', 'TB 2B p. 36', () => <AskAbout tag="dollars and cents" scene="market" visual={row(<><Sprite name="rocket" size={4} /><Sprite name="crown" size={4} /><Sprite name="kite" size={4} /></>)} qs={[q('A toy rocket costs 28 dollars. We write …', ['$28', '$2.80', '$0.28'], '$28'), q('A crown costs 29 dollars and 95 cents. We write …', ['$29.95', '$2995', '$29.09'], '$29.95'), q('A kite costs 12 dollars and 5 cents. We write …', ['$12.05', '$12.50', '$125'], '$12.05')]} />, ['5 cents is written $0.05, not $0.5 or $0.50 (that is 50 cents).']),
  ]),
  section(C10, 'convert', '$1 = 100¢. Change cents to dollars and cents, and back.', { scene: 'market', sprites: ['gem'] }, [
    s('teach', '100 cents make a dollar', 'TB 2B p. 37', () => (
      <Teach
        title="Converting money"
        scene="sky"
        guide={{ who: 'bolt', text: '100¢ = $1' }}
        cards={[
          { head: '$2.10 in cents', body: '$2 + 10¢ = 200¢ + 10¢ = 210¢', visual: eq('$2.10 = 210¢') },
          { head: '140¢ in dollars', body: '100¢ + 40¢ = $1 + 40¢ = $1.40', visual: eq('140¢ = $1.40') },
        ]}
      />
    )),
    s('quiz', 'Change it', 'TB 2B p. 38', () => <AskAbout tag="converting money" scene="market" visual={<CashRow cs={[200, 100, 50, 20, 10]} size={0.9} />} qs={[q('380¢ = ?', ['$3.80', '$38', '$0.38'], '$3.80'), q('$7.65 = ?', ['765¢', '7650¢', '76¢'], '765¢'), q('$5.05 = ?', ['505¢', '550¢', '55¢'], '505¢'), q('90¢ = ?', ['$0.90', '$9', '$9.00'], '$0.90')]} />),
  ]),
  section(C10, 'compare', 'Compare the dollars first. If they are the same, compare the cents.', { scene: 'toyshop', sprites: ['rocket', 'kite'] }, [
    s('dollars', 'Compare the dollars', 'TB 2B p. 39', () => <Shop items={[{ name: 'toy rocket', sprite: 'rocket', price: 3245 }, { name: 'kite', sprite: 'kite', price: 1690 }]} qs={[q('Which costs more?', ['toy rocket', 'kite'], 'toy rocket')]} />, ['$32 is more than $16, so $32.45 > $16.90.']),
    s('cents', 'Same dollars: compare the cents', 'TB 2B p. 39', () => <Shop items={[{ name: 'toy panda', sprite: 'panda', price: 2815 }, { name: 'toy koala', sprite: 'koala', price: 2880 }]} qs={[q('Which costs less?', ['toy panda', 'toy koala'], 'toy panda')]} />, ['Both are $28. 15¢ is less than 80¢.']),
    s('order', 'Most expensive, cheapest', 'TB 2B p. 40', () => <Shop items={[{ name: 'toy rocket', sprite: 'rocket', price: 4025 }, { name: 'crown', sprite: 'crown', price: 3625 }, { name: 'drum', sprite: 'drum', price: 3650 }]} qs={[q('Which is the most expensive?', ['toy rocket', 'crown', 'drum'], 'toy rocket'), q('Which is the cheapest?', ['toy rocket', 'crown', 'drum'], 'crown'), q('From most expensive to cheapest:', ['rocket, drum, crown', 'crown, drum, rocket', 'drum, rocket, crown'], 'rocket, drum, crown')]} />),
  ]),
  section(C10, 'wordas', 'Money word problems: adding and subtracting.', { scene: 'paper', sprites: ['stamp'] }, [
    s('saved', 'Savings', 'TB 2B p. 42', () => <BarProblem text="Grace saved $275 in January and $159 in February. How much did she save altogether?" model={<BarModel unit="$" rows={[{ parts: [{ v: 275, label: 'January' }, { v: 159, label: 'February', tone: 1 }] }]} total={{ v: '?' }} />} qs={oneStep(275, 159, '+', (n) => `Grace saved $${n} altogether.`, '$')} />),
    s('two', 'Two steps', 'TB 2B p. 43', () => <BarProblem text="A skateboard costs $321. A keyboard costs $199 more than the skateboard. How much do they cost altogether?" model={<BarModel unit="$" rows={[{ name: 'skateboard', parts: [{ v: 321 }] }, { name: 'keyboard', parts: [{ v: 321, tone: 1 }, { v: 199, tone: 3 }] }]} total={{ v: '?' }} />} qs={[q('Step 1: How much is the keyboard?', ['$520', '$122', '$199'], '$520'), q('Step 2: How much do they cost altogether?', ['$841', '$520', '$741'], '$841')]} />),
    s('left', 'Money left', 'TB 2B p. 44', () => <BarProblem text="Uncle Jun had $380. He bought a stool for $69 and a lantern for $55. How much did he have left?" model={<BarModel unit="$" rows={[{ parts: [{ v: 69, label: 'stool' }, { v: 55, label: 'lantern', tone: 1 }, { v: '?', w: 256, label: 'money left', tone: 2 }] }]} total={{ v: 380 }} />} qs={[q('Step 1: The stool and the lantern cost …', ['$124', '$14', '$134'], '$124'), q('Step 2: How much was left?', ['$256', '$504', '$246'], '$256')]} />),
  ]),
  section(C10, 'wordmd', 'Money word problems: multiplying and dividing.', { scene: 'paper', sprites: ['gem'] }, [
    s('times', 'Every day', 'TB 2B p. 46', () => <AskAbout tag="word problem" scene="class" intro="Hana gets $3 pocket money every day." visual={<CashRow cs={[100, 100, 100]} />} qs={[q('How much does she get in 5 days?', ['$15', '$8', '$35'], '$15')]} />, ['$3 × 5 = $15.']),
    s('divide', 'Every week', 'TB 2B p. 46', () => <AskAbout tag="word problem" scene="class" intro="Leo saved $80 in 10 weeks. He saved the same amount each week." visual={<CashRow cs={[1000, 1000, 1000, 1000, 1000, 1000, 1000, 1000]} size={0.6} />} qs={[q('How much did he save each week?', ['$8', '$70', '$90'], '$8')]} />, ['$80 ÷ 10 = $8.']),
    s('share', 'Share it', 'TB 2B p. 47', () => <AskAbout tag="word problem" scene="class" intro="4 friends share $20 equally." visual={<CashRow cs={[500, 500, 500, 500]} size={0.7} />} qs={[q('How much does each friend get?', ['$5', '$16', '$24'], '$5')]} />, ['$20 ÷ 4 = $5.']),
  ]),
  section(C10, 'around', 'Dollars and cents on a menu board, a receipt and a canteen card.', { scene: 'market', sprites: ['pretzel', 'popsicle'] }, [
    s('menu', 'The snack bar menu', 'TB 2B p. 48', () => <Shop items={[{ name: 'pretzel', sprite: 'pretzel', price: 250 }, { name: 'popsicle', sprite: 'popsicle', price: 180 }, { name: 'dumplings', sprite: 'dumpling', price: 420 }, { name: 'jelly', sprite: 'jelly', price: 150 }]} intro="Snack bar prices." qs={[q('Which is the cheapest?', ['pretzel', 'popsicle', 'jelly'], 'jelly'), q('A pretzel and a jelly cost …', ['$4.00', '$3.50', '$2.65'], '$4.00'), q('Change from $5 for the dumplings?', ['80¢', '$1.80', '20¢'], '80¢')]} />),
    s('board', 'The board above the counter', 'TB 2B p. 48', () => (
      <AskAbout
        tag="mathematics around us"
        scene="market"
        intro="The same prices, written the way the shop writes them."
        visual={
          <DataBoard
            title="Rise Snack Bar"
            sub="prices in dollars and cents"
            head={['snack', 'price', 'in cents']}
            rows={[
              ['Pretzel', '$2.50', '250¢'],
              ['Popsicle', '$1.80', '180¢'],
              ['Dumplings (4)', '$4.20', '420¢'],
              ['Jelly cup', '$1.50', '150¢'],
            ]}
            foot="exact change is appreciated"
          />
        }
        qs={[
          q('$2.50 is how many cents?', [250, 25, 2500], 250),
          q('A popsicle and a jelly cup cost …', ['$3.30', '$3.20', '$2.30'], '$3.30'),
          q('How much more are the dumplings than the pretzel?', ['$1.70', '$1.80', '$2.70'], '$1.70'),
          q('Two popsicles cost …', ['$3.60', '$2.60', '$3.80'], '$3.60'),
          q('Change from $10 for dumplings and a pretzel?', ['$3.30', '$4.30', '$2.30'], '$3.30'),
        ]}
      />
    )),
    s('receipt', 'Check the snack bar receipt', 'TB 2B p. 48', () => (
      <AskAbout
        tag="mathematics around us"
        scene="market"
        intro="Four friends bought snacks together."
        visual={
          <Receipt
            shop="RISE SNACK BAR"
            addr="Rise Park · 3.15 pm"
            lines={[
              { qty: 2, item: 'Popsicle', each: '$1.80', amount: '$3.60' },
              { qty: 1, item: 'Pretzel', amount: '$2.50' },
              { qty: 1, item: 'Jelly cup', amount: '$1.50' },
            ]}
            total="$7.60"
            paid="$10.00"
            change="$2.40"
            note="come back soon"
          />
        }
        qs={[
          q('How much were the two popsicles?', ['$3.60', '$1.80', '$3.80'], '$3.60'),
          q('Is the total right?', ['yes, $7.60', 'no, it is $7.50', 'no, it is $8.60'], 'yes, $7.60'),
          q('Is the change right?', ['yes, $2.40', 'no, it is $3.40', 'no, it is $2.50'], 'yes, $2.40'),
          q('If they split the bill four ways, how much each?', ['$1.90', '$2.00', '$1.80'], '$1.90'),
        ]}
      />
    ), ['$7.60 ÷ 4 = $1.90. Splitting a bill is where dividing money starts.']),
  ]),
  section(C10, 'think', 'The same number of each note; five coins that make $1.80.', { scene: 'class', sprites: ['jessie', 'ravi'] }, [
    s('notes', 'Same number of each note', 'TB 2B p. 48', () => (
      <ClaimVote
        prompt={<>Owen has $60 in $10 and $5 notes. He has the same number of each note. <b>How many notes does he have?</b></>}
        visual={<CashRow cs={[1000, 500, 1000, 500]} size={0.7} />}
        claims={[
          { who: 'jessie', text: '4 of each: 4 × $10 + 4 × $5 = $60. That is 8 notes.', right: true },
          { who: 'ravi', text: '6 notes, because 6 × $10 = $60.', right: false },
        ]}
        why="One $10 note and one $5 note make $15. $15 × 4 = $60, so he has 4 of each: 8 notes."
      />
    )),
    s('coins', 'Five coins', 'TB 2B p. 48', () => <AskAbout tag="thinking aloud" scene="market" intro="Zhiwei has 5 coins. They make $1.80." visual={<CashRow cs={[100, 50, 10, 10, 10]} />} qs={[q('Which 5 coins could they be?', ['$1, 50¢, 10¢, 10¢, 10¢', '$1, $1, 50¢, 20¢, 10¢', '50¢, 50¢, 50¢, 20¢, 10¢'], '$1, 50¢, 10¢, 10¢, 10¢')]} />),
  ]),
  section(C10, 'learnt', 'Dollars and cents, converting, comparing and word problems: a summary.', { scene: 'space', sprites: ['trophy', 'heart'] }, [
    s('learnt', 'What Have I Learnt?', 'TB 2B p. 49', () => (
      <Teach
        title="What have I learnt?"
        scene="sky"
        guide={{ who: 'jessie', text: 'Compare the dollars first, then the cents.' }}
        cards={[
          { head: 'converting', body: '$2.35 = 235¢ and 290¢ = $2.90', visual: eq('$2.35 = 235¢') },
          { head: 'comparing', body: '$5.20 > $2.95 because $5 > $2', visual: eq('$5.20 > $2.95') },
          { head: 'word problems', body: 'draw a model, then add, subtract, multiply or divide', visual: eq('$3 × 4 = $12') },
        ]}
      />
    )),
    s('review', 'Review', 'TB 2B p. 49 · review', () => <Quiz title="review" qs={[{ prompt: '$4.05 = ?', visual: eq('$4.05'), options: ['405¢', '450¢', '45¢'], answer: '405¢' }, { prompt: 'Which is more?', visual: eq('$12.50 or $12.05'), options: ['$12.50', '$12.05'], answer: '$12.50' }, { prompt: '$3 × 4 = ?', visual: eq('$3 × 4'), options: ['$12', '$7', '$34'], answer: '$12' }]} />),
  ]),
]

const c10Tries: Deck[] = [
  letsTry(C10, 1, 'dc', '36', 'Dollars and cents', { scene: 'market', sprites: ['drum'] },
    [s('a', 'Let’s Try 1', 'TB 2B p. 36', () => <CountMoney items={[{ cs: [1000, 1000, 200, 50, 20], what: 'kite', sprite: 'kite' }, { cs: [500, 200, 100, 50, 5], what: 'crown', sprite: 'crown' }]} />)],
    [s('m1', 'A toy rocket', 'more', () => <CountMoney items={[{ cs: [5000, 1000, 500, 20, 10], what: 'toy rocket', sprite: 'rocket' }]} />)]),
  letsTry(C10, 2, 'convert', '38', 'Convert money', { scene: 'market', sprites: ['gem'] },
    [s('a', 'Let’s Try 2', 'TB 2B p. 38', () => <AskAbout tag="converting money" scene="market" visual={<CashRow cs={[500, 100, 50, 10]} size={0.9} />} qs={[q('560¢ = ?', ['$5.60', '$56', '$0.56'], '$5.60'), q('$8.25 = ?', ['825¢', '8025¢', '82¢'], '825¢'), q('$3.07 = ?', ['307¢', '370¢', '37¢'], '307¢')]} />)],
    [s('m1', 'More converting', 'more', () => <AskAbout tag="converting money" scene="market" visual={<CashRow cs={[100, 100]} />} qs={[q('200¢ = ?', ['$2', '$20', '$0.20'], '$2'), q('$9.99 = ?', ['999¢', '99¢', '9099¢'], '999¢')]} />)]),
  letsTry(C10, 3, 'compare', '41', 'Compare prices', { scene: 'toyshop', sprites: ['kite'] },
    [s('a', 'Let’s Try 3', 'TB 2B p. 41', () => <Shop items={[{ name: 'kite', sprite: 'kite', price: 1245 }, { name: 'yo-yo', sprite: 'yoyo', price: 875 }, { name: 'drum', sprite: 'drum', price: 1290 }, { name: 'crown', sprite: 'crown', price: 1530 }]} qs={[q('(a) Which costs more than the kite?', ['drum', 'yo-yo'], 'drum'), q('(b) Which costs less than the kite?', ['yo-yo', 'crown'], 'yo-yo'), q('(c) Which is the most expensive?', ['crown', 'drum', 'kite'], 'crown'), q('(d) Which is the cheapest?', ['yo-yo', 'kite', 'drum'], 'yo-yo')]} />)],
    [s('m1', 'Snacks', 'more', () => <Shop items={[{ name: 'popsicle', sprite: 'popsicle', price: 195 }, { name: 'pretzel', sprite: 'pretzel', price: 210 }]} qs={[q('Which costs more?', ['popsicle', 'pretzel'], 'pretzel')]} />)]),
  letsTry(C10, 4, 'wordas', '45', 'Money word problems', { scene: 'paper', sprites: ['stamp'] },
    [
      s('a', 'Let’s Try 4(a)', 'TB 2B p. 44', () => <BarProblem text="Mr Chua bought a skateboard and a keyboard. The skateboard cost $485. The keyboard cost $169 less than the skateboard. How much did he spend altogether?" model={<BarModel unit="$" rows={[{ name: 'skateboard', parts: [{ v: 485 }] }, { name: 'keyboard', parts: [{ v: '?', w: 316, tone: 1 }, { v: 169, gap: true }] }]} total={{ v: '?' }} />} qs={[q('Step 1: How much was the keyboard?', ['$316', '$654', '$169'], '$316'), q('Step 2: How much did he spend altogether?', ['$801', '$654', '$485'], '$801')]} />),
      s('b', 'Let’s Try 4(b)', 'TB 2B p. 45', () => <BarProblem text="Mrs Koh had $500. She gave $99 to one charity and $288 to another. How much did she have left?" model={<BarModel unit="$" rows={[{ parts: [{ v: 99, label: 'first charity' }, { v: 288, label: 'second charity', tone: 1 }, { v: '?', w: 113, label: 'money left', tone: 2 }] }]} total={{ v: 500 }} />} qs={[q('Step 1: How much did she give away?', ['$387', '$189', '$401'], '$387'), q('Step 2: How much was left?', ['$113', '$887', '$213'], '$113')]} />),
    ],
    [s('m1', 'A drum and a kite', 'more', () => <BarProblem text="A kite costs $24. A drum costs $38 more than the kite. How much is the drum?" model={<BarModel unit="$" rows={[{ name: 'kite', parts: [{ v: 24 }] }, { name: 'drum', parts: [{ v: 24, tone: 1 }, { v: 38, tone: 3 }] }]} />} qs={oneStep(24, 38, '+', (n) => `The drum costs $${n}.`, '$')} />)]),
  letsTry(C10, 5, 'wordmd', '47', 'Multiply and divide money', { scene: 'paper', sprites: ['gem'] },
    [
      s('a', 'Let’s Try 5(a)', 'TB 2B p. 47', () => <AskAbout tag="word problem" scene="class" intro="Uncle Jun paid $36 for 4 planetarium tickets." visual={<CashRow cs={[1000, 1000, 1000, 500, 100]} size={0.7} />} qs={[q('How much was each ticket?', ['$9', '$32', '$40'], '$9')]} />),
      s('b', 'Let’s Try 5(b)', 'TB 2B p. 47', () => <AskAbout tag="word problem" scene="kitchen" intro="One pack of dumplings costs $4." visual={<SpriteRow name="dumpling" n={6} size={2} />} qs={[q('How much do 6 packs cost?', ['$24', '$10', '$46'], '$24')]} />),
    ],
    [s('m1', 'Share $50', 'more', () => <AskAbout tag="word problem" scene="class" intro="5 friends share $50 equally." visual={<CashRow cs={[1000, 1000, 1000, 1000, 1000]} size={0.7} />} qs={[q('How much does each friend get?', ['$10', '$45', '$55'], '$10')]} />)]),
]

// ===========================================================================
// Chapter 11: Fractions
// ===========================================================================

const c11: Deck[] = [
  section(C11, 'opener', 'Sharing roti prata and kueh: equal parts of a whole.', { scene: 'kitchen', sprites: ['heart'] }, [
    s('share', 'Equal parts', 'TB 2B pp. 50–51', () => (
      <Story
        scene="kitchen"
        cast={[{ who: 'jessie', x: 16 }, { who: 'ravi', x: 78, flip: true }]}
        lines={[
          { who: 'jessie', text: 'We cut the kueh into *2 equal parts*. Our pieces are the same size. Fair!', show: <FracShape n={2} shaded={1} kind="rect" size={7} colour="#8cd36a" /> },
          { who: 'ravi', text: 'This is *one-quarter* of the roti prata.', show: row(<><FracShape n={4} shaded={1} size={7} colour="#e8b06a" /><Frac n={1} d={4} /></>) },
          { who: 'jessie', text: 'We are talking about *fractions*! Can you think of other fractions?', show: row(<><Frac n={1} d={2} /><Frac n={1} d={3} /><Frac n={1} d={4} /></>) },
        ]}
      />
    )),
  ], 10),
  section(C11, 'hq', 'One-half is 1 of 2 equal parts. One-quarter is 1 of 4 equal parts.', { scene: 'kitchen', sprites: ['heart'] }, [
    s('half', 'Halves and quarters', 'TB 2B p. 52', () => (
      <Teach
        title="Halves and quarters"
        scene="sky"
        guide={{ who: 'pip', text: 'The parts must be EQUAL!' }}
        cards={[
          { head: 'one-half', body: '1 part out of 2 equal parts', visual: row(<><FracShape n={2} shaded={1} size={5} colour="#e8b06a" /><Frac n={1} d={2} /></>) },
          { head: '2 halves make 1', body: 'one-half and one-half make one whole', visual: <FracShape n={2} shaded={2} size={5} colour="#e8b06a" /> },
          { head: 'one-quarter', body: '1 part out of 4 equal parts', visual: row(<><FracShape n={4} shaded={1} size={5} colour="#e8b06a" /><Frac n={1} d={4} /></>) },
          { head: '4 quarters make 1', body: 'four quarters make one whole', visual: <FracShape n={4} shaded={4} size={5} colour="#e8b06a" /> },
        ]}
      />
    )),
    s('which', 'Half or quarter?', 'TB 2B p. 54', () => <FracAsk items={[{ n: 2, shaded: 1, kind: 'rect' }, { n: 4, shaded: 1 }, { n: 4, shaded: 1, kind: 'bar' }, { n: 2, shaded: 1 }]} />),
    s('shade-half', 'Shade one-half', 'TB 2B p. 54', () => <ShadeIt n={2} k={1} kind="rect" what="kueh" />),
    s('shade-q', 'Shade one-quarter', 'TB 2B p. 54', () => <ShadeIt n={4} k={1} what="prata" />),
  ]),
  section(C11, 'more', 'More fractions: the top number counts the parts; the bottom number tells how many equal parts.', { scene: 'paper', sprites: ['heart'] }, [
    s('parts', 'Numerator and denominator', 'TB 2B p. 55', () => (
      <Teach
        title="Two-thirds of the circle"
        scene="sky"
        guide={{ who: 'bolt', text: 'Top: the parts we count. Bottom: the equal parts in all.' }}
        cards={[
          { head: 'coloured', body: '2 of the 3 equal parts are coloured', visual: <FracShape n={3} shaded={2} size={6} /> },
          { head: 'numerator 2', body: 'the number of coloured parts', visual: <Frac n={2} d={3} /> },
          { head: 'make 1 whole', body: '2/3 and 1/3 make 1 whole', visual: eq('2/3 + 1/3 = 1') },
        ]}
      />
    )),
    s('what', 'What fraction?', 'TB 2B p. 56', () => <FracAsk items={[{ n: 7, shaded: 5, kind: 'rect' }, { n: 5, shaded: 2 }, { n: 8, shaded: 3, kind: 'bar' }, { n: 6, shaded: 5 }]} />),
    s('not', 'What is not shaded?', 'TB 2B p. 56', () => <AskAbout tag="fractions" scene="paper" visual={<FracShape n={7} shaded={5} kind="rect" size={10} />} qs={[q('What fraction is shaded?', ['5/7', '2/7', '5/2'], '5/7'), q('What fraction is not shaded?', ['2/7', '5/7', '7/2'], '2/7'), q('5/7 and 2/7 make …', ['1 whole', '7/14', 'one-half'], '1 whole')]} />),
    s('shade', 'Shade 3/5', 'TB 2B p. 56', () => <ShadeIt n={5} k={3} kind="bar" what="bar of kueh" />),
  ]),
  section(C11, 'compare', 'Same numerators: more parts means smaller parts. Same denominators: compare the numerators.', { scene: 'paper', sprites: ['heart'] }, [
    s('unit', 'One-third or one-sixth?', 'TB 2B p. 57', () => <FracCompare items={[{ a: [1, 3], b: [1, 6] }, { a: [1, 2], b: [1, 9] }, { a: [1, 8], b: [1, 5] }]} />, ['When the whole is cut into more parts, each part is smaller.']),
    s('order1', 'Greatest to smallest', 'TB 2B p. 58', () => <AskAbout tag="ordering fractions" scene="paper" intro="1/2, 1/9, 1/5" visual={bars([2, 1], [9, 1], [5, 1])} qs={[q('Which is the greatest?', ['1/2', '1/9', '1/5'], '1/2'), q('Which is the smallest?', ['1/2', '1/9', '1/5'], '1/9'), q('Greatest first:', ['1/2, 1/5, 1/9', '1/9, 1/5, 1/2', '1/5, 1/2, 1/9'], '1/2, 1/5, 1/9')]} />),
    s('same-d', 'Same denominators', 'TB 2B p. 60', () => <FracCompare items={[{ a: [3, 8], b: [5, 8] }, { a: [9, 10], b: [6, 10] }, { a: [2, 5], b: [4, 5] }]} />, ['The parts are the same size, so more parts means a greater fraction.']),
    s('order2', 'Smallest to greatest', 'TB 2B p. 61', () => <AskAbout tag="ordering fractions" scene="paper" intro="3/10, 9/10, 6/10" visual={bars([10, 3], [10, 9], [10, 6])} qs={[q('Smallest first:', ['3/10, 6/10, 9/10', '9/10, 6/10, 3/10', '6/10, 3/10, 9/10'], '3/10, 6/10, 9/10')]} />),
  ]),
  section(C11, 'addsub', 'Add and subtract fractions with the same denominator.', { scene: 'kitchen', sprites: ['heart'] }, [
    s('add', 'Adding parts', 'TB 2B p. 63', () => <AskAbout tag="adding fractions" scene="kitchen" intro="Kai ate 1/5 of the kueh. Jessie ate 2/5 of it." visual={<FracShape n={5} shaded={3} kind="rect" size={10} colour="#8cd36a" />} qs={[q('1/5 + 2/5 = ?', ['3/5', '3/10', '2/5'], '3/5'), q('2/8 + 3/8 = ?', ['5/8', '5/16', '6/8'], '5/8')]} />, ['Count the parts: 1 fifth + 2 fifths = 3 fifths.']),
    s('sub', 'Taking parts away', 'TB 2B p. 64', () => <AskAbout tag="subtracting fractions" scene="kitchen" intro="Hana cut a kueh roll into 6 equal pieces. She gave away 2/6 of it." visual={<FracShape n={6} shaded={4} kind="bar" size={12} colour="#ffb3c8" />} qs={[q('6/6 − 2/6 = ?', ['4/6', '4/0', '8/6'], '4/6'), q('1 − 3/8 = ?', ['5/8', '2/8', '3/8'], '5/8')]} />, ['1 whole = 6/6. Six-sixths take away two-sixths is four-sixths.']),
  ]),
  section(C11, 'around', 'Fractions all around: half an hour, a quarter of a kueh.', { scene: 'kitchen', sprites: ['heart'] }, [
    s('around', 'Where do we see fractions?', 'TB 2B p. 65', () => (
      <Teach
        title="Fractions around us"
        scene="kitchen"
        guide={{ who: 'jessie', text: 'Where else can you see fractions?' }}
        cards={[
          { head: 'half an hour', body: 'half past 5 is half an hour after 5 o’clock', visual: <Frac n={1} d={2} /> },
          { head: 'a quarter of a kueh', body: 'cut it into 4 equal parts and take 1', visual: <FracShape n={4} shaded={1} kind="rect" size={4} colour="#8cd36a" /> },
          { head: 'half a prata', body: 'share it equally with a friend', visual: <FracShape n={2} shaded={1} size={4} colour="#e8b06a" /> },
        ]}
      />
    )),
    s('recipe', 'Fractions on a recipe card', 'TB 2B p. 65', () => (
      <AskAbout
        tag="mathematics around us"
        scene="kitchen"
        intro="Every amount on this card is a fraction of a cup."
        visual={
          <RecipeCard
            title="Kueh lapis"
            serves="makes 12 slices"
            items={[
              { amount: <>1/2 cup</>, what: 'rice flour' },
              { amount: <>1/4 cup</>, what: 'sugar' },
              { amount: <>1/2 cup</>, what: 'coconut milk' },
              { amount: <>1/4 cup</>, what: 'water' },
            ]}
            steps={['Mix the flour and the sugar.', 'Pour in the coconut milk and water.', 'Steam one thin layer at a time.']}
          />
        }
        qs={[
          q('Which two amounts are the same?', ['flour and coconut milk', 'sugar and flour', 'water and flour'], 'flour and coconut milk'),
          q('Which amount is the smallest?', ['1/4 cup', '1/2 cup', 'they are the same'], '1/4 cup'),
          q('Is 1/2 a cup more or less than 1/4 of a cup?', ['more', 'less'], 'more'),
          q('Two 1/4 cups of water fill …', ['1/2 a cup', '1/4 of a cup', '2 cups'], '1/2 a cup'),
          q('The kueh is cut into 12 slices. You eat 6. What fraction is that?', ['1/2', '1/4', '1/3'], '1/2'),
        ]}
      />
    )),
    s('clock', 'Fractions on the clock and the pizza box', 'TB 2B p. 65', () => (
      <AskAbout
        tag="mathematics around us"
        scene="kitchen"
        intro="The same fractions, in two very different places."
        visual={
          <div style={{ display: 'flex', gap: '1.4em', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>
            <Snap title="half past five" width={13}>
              <div style={{ display: 'grid', placeItems: 'center', padding: '0.5em', background: '#fff' }}>
                <ClockFace h={5} m={30} size={8} />
              </div>
            </Snap>
            <Snap title="one pizza, cut in four" width={13}>
              <div style={{ display: 'grid', placeItems: 'center', padding: '0.5em', background: '#fff' }}>
                <FracShape n={4} shaded={1} size={7} colour="#f0a24a" />
              </div>
            </Snap>
            <Snap title="one kueh, cut in eight" width={13}>
              <div style={{ display: 'grid', placeItems: 'center', padding: '0.5em', background: '#fff' }}>
                <FracShape n={8} shaded={3} kind="rect" size={7} colour="#8cd36a" />
              </div>
            </Snap>
          </div>
        }
        qs={[
          q('Half past five is how much of an hour after five?', ['half', 'a quarter', 'a whole'], 'half'),
          q('The pizza is cut into 4 equal parts. One part is …', ['a quarter', 'a half', 'a third'], 'a quarter'),
          q('Three of the eight kueh pieces are taken. What fraction is that?', ['3/8', '3/5', '1/3'], '3/8'),
          q('Which is bigger: 1/4 of the pizza or 1/8 of the kueh tray?', ['1/4 of the pizza', '1/8 of the kueh tray'], '1/4 of the pizza'),
          q('How many quarter-hours are there in one hour?', [4, 2, 60], 4),
        ]}
      />
    ), ['The more equal parts a whole is cut into, the smaller each part is.']),
  ]),
  section(C11, 'think', 'Did Theo add correctly? Explain your thinking.', { scene: 'class', sprites: ['jessie', 'ravi'] }, [
    s('add', 'Did Theo add correctly?', 'TB 2B p. 65', () => (
      <ClaimVote
        prompt={<>Theo wrote <b>1/4 + 1/4 = 2/8</b>. Did he add correctly?</>}
        visual={row(<><FracShape n={4} shaded={1} size={5} /><span className="lx-bignum-inline">+</span><FracShape n={4} shaded={1} size={5} /></>)}
        claims={[
          { who: 'jessie', text: 'No. 1 quarter + 1 quarter = 2 quarters, so it is 2/4.', right: true },
          { who: 'ravi', text: 'Yes. Add the top numbers and add the bottom numbers.', right: false },
        ]}
        why="The parts are still quarters. 1/4 + 1/4 = 2/4, which is the same as one-half."
      />
    )),
  ]),
  section(C11, 'learnt', 'Fractions, comparing, adding and subtracting: a summary and a quick review.', { scene: 'space', sprites: ['trophy', 'heart'] }, [
    s('learnt', 'What Have I Learnt?', 'TB 2B p. 66', () => (
      <Teach
        title="What have I learnt?"
        scene="sky"
        guide={{ who: 'bolt', text: 'Equal parts of a whole!' }}
        cards={[
          { head: '4/9 coloured', body: '4/9 and 5/9 make 1 whole', visual: <FracShape n={9} shaded={4} size={5} /> },
          { head: 'compare', body: '1/2 > 1/4 > 1/5 and 2/7 < 4/7 < 5/7', visual: eq('1/2 > 1/5') },
          { head: 'add', body: '1/7 + 3/7 = 4/7', visual: eq('1/7 + 3/7 = 4/7') },
        ]}
      />
    )),
    s('review', 'Review', 'TB 2B p. 66 · review', () => <FracAsk items={[{ n: 3, shaded: 1 }, { n: 10, shaded: 7, kind: 'bar' }, { n: 4, shaded: 3, kind: 'rect' }]} />),
  ]),
]

const c11Tries: Deck[] = [
  letsTry(C11, 1, 'hq', '54', 'Halves and quarters', { scene: 'paper', sprites: ['heart'] },
    [s('a', 'Let’s Try 1(a)', 'TB 2B p. 54', () => <FracAsk items={[{ n: 2, shaded: 1, kind: 'bar' }, { n: 4, shaded: 1, kind: 'rect' }]} />), s('b', 'Let’s Try 1(b)', 'TB 2B p. 54', () => <ShadeIt n={4} k={1} kind="rect" what="kueh" />)],
    [s('m1', 'Half a prata', 'more', () => <ShadeIt n={2} k={1} what="prata" />)]),
  letsTry(C11, 2, 'more', '56', 'What fraction?', { scene: 'paper', sprites: ['heart'] },
    [s('a', 'Let’s Try 2', 'TB 2B p. 56', () => <FracAsk items={[{ n: 5, shaded: 2, kind: 'bar' }, { n: 6, shaded: 4 }, { n: 9, shaded: 7, kind: 'rect' }]} />)],
    [s('m1', 'Shade it', 'more', () => <ShadeIt n={8} k={5} kind="bar" what="bar" />)]),
  letsTry(C11, 3, 'compare', '62', 'Compare and order', { scene: 'paper', sprites: ['heart'] },
    [s('a', 'Let’s Try 3', 'TB 2B pp. 59–62', () => <FracCompare items={[{ a: [1, 2], b: [1, 3] }, { a: [2, 5], b: [4, 5] }, { a: [5, 6], b: [1, 6] }]} />)],
    [s('m1', 'Order them', 'more', () => <AskAbout tag="ordering fractions" scene="paper" visual={bars([3, 1], [2, 1], [8, 1])} qs={[q('Smallest first:', ['1/8, 1/3, 1/2', '1/2, 1/3, 1/8', '1/3, 1/8, 1/2'], '1/8, 1/3, 1/2')]} />)]),
  letsTry(C11, 4, 'addsub', '64', 'Add and subtract', { scene: 'kitchen', sprites: ['heart'] },
    [s('a', 'Let’s Try 4', 'TB 2B p. 64', () => <AskAbout tag="fractions" scene="kitchen" visual={<FracShape n={8} shaded={5} kind="bar" size={12} />} qs={[q('2/8 + 3/8 = ?', ['5/8', '5/16', '1/8'], '5/8'), q('7/10 − 4/10 = ?', ['3/10', '3/0', '11/10'], '3/10'), q('1 − 2/5 = ?', ['3/5', '1/5', '2/5'], '3/5')]} />)],
    [s('m1', 'Sixths', 'more', () => <AskAbout tag="fractions" scene="kitchen" visual={<FracShape n={6} shaded={5} size={9} />} qs={[q('1/6 + 4/6 = ?', ['5/6', '5/12', '3/6'], '5/6')]} />)]),
]

const tools: Deck[] = [
  tool(C9, 'p2-t3', 'Table of 3', 'Build the table of 3, one row at a time.', 't3', 'sky', ['dumpling'], () => <TimesTable n={3} sprite="dumpling" />),
  tool(C9, 'p2-t4', 'Table of 4', 'Build the table of 4, one row at a time.', 't4', 'sky', ['lantern'], () => <TimesTable n={4} sprite="lantern" />),
  tool(C9, 'p2-q34', 'Tables quiz: 3 and 4', 'Mixed multiplication and division facts.', 'md4', 'space', ['trophy'], () => <TableQuiz tables={[3, 4]} count={8} />),
  tool(C11, 'p2-shade', 'Shade a fraction', 'Tap the parts to shade 3/8.', 'more', 'paper', ['heart'], () => <ShadeIt n={8} k={3} kind="bar" what="bar" />),
  tool(C11, 'p2-fcmp', 'Compare fractions', 'Fraction bars side by side.', 'compare', 'paper', ['heart'], () => <FracCompare items={[{ a: [1, 4], b: [1, 3] }, { a: [3, 7], b: [5, 7] }, { a: [1, 10], b: [1, 2] }]} />),
]

export const P2_DECKS_B: Deck[] = [...c8, ...c8Tries, ...c9, ...c9Tries, ...c10, ...c10Tries, ...c11, ...c11Tries, ...tools]
