import type { SlideDef } from './decks'
import { Cap, Col, Eq, Row, chk, ex, exReal, exWhy, rem, tw, wk, wo } from './teach'
import { Arr, FBar, FCircle, Groups, NLine, PicGraph, Table, Things, Word } from './teach-vis'
import { BarModel, Container, Solid, TallyChart } from './p2'
import { CashRow } from './b1b'
import { ShapeSvg } from './shapes'
import { tableTeach } from './teach-tables'

/** Teaching slides for Textbook 2B. */

/** Tally marks for n: bundles of five, the fifth line crossing the four. */
function Tally({ n, size = 1 }: { n: number; size?: number }) {
  const bundles = Math.floor(n / 5)
  const ones = n % 5
  const groups = [...Array(bundles).fill(5), ...(ones ? [ones] : [])] as number[]
  return (
    <svg viewBox={`0 0 ${groups.length * 70} 60`} style={{ width: `${groups.length * 3.4 * size}em` }}>
      {groups.map((g, gi) => (
        <g key={gi} transform={`translate(${gi * 70 + 6},5)`} stroke="#1d2238" strokeWidth={4} strokeLinecap="round">
          {[...Array(Math.min(g, 4))].map((_, i) => <line key={i} x1={i * 12} y1={0} x2={i * 12} y2={50} />)}
          {g === 5 && <line x1={-6} y1={40} x2={44} y2={10} stroke="#e8423f" />}
        </g>
      ))}
    </svg>
  )
}

const T3 = tableTeach(3)
const T4 = tableTeach(4)

export const TEACH_2B: Record<string, SlideDef[]> = {
  // ---------------------------------------------------------------- Ch 8: word problems
  'tb2b-c8-word': [
    ex('w-two', 'One story, two questions', [
      ['Some stories ask *two questions*: (a) and (b). Read the *whole* story before answering either one.', <Word key="a">Read → Draw → Solve (a) → Use (a) for (b)</Word>],
      ['A nursery has *352 cactus pots* and *187 fern pots*. (a) How many more cactus pots? (b) How many pots altogether?', <BarModel key="b" rows={[{ name: 'cactus', parts: [{ v: 352, label: '352' }] }, { name: 'fern', parts: [{ v: 187, label: '187', tone: 1 }] }]} />],
      ['Draw *one bar for each kind*, the longer bar for the bigger number. The drawing already shows which is which.', <BarModel key="c" rows={[{ name: 'cactus', parts: [{ v: 352, label: '352' }] }, { name: 'fern', parts: [{ v: 187, label: '187', tone: 1 }] }]} />],
      ['(a) *How many more* means the *gap* between the bars: 352 − 187 = *165*.', <BarModel key="d" rows={[{ name: 'cactus', parts: [{ v: 187, label: '187' }, { v: 165, label: '?', tone: 3 }] }, { name: 'fern', parts: [{ v: 187, label: '187', tone: 1 }] }]} />],
      ['(b) *Altogether* means the two bars *joined end to end*: 352 + 187 = *539*.', <BarModel key="e" rows={[{ parts: [{ v: 352, label: '352' }, { v: 187, label: '187', tone: 1 }] }]} total={{ v: '?' }} />],
      ['*Check each answer the other way round*: 187 + 165 = 352 ✓ and 539 − 187 = 352 ✓.', <Col key="f"><Eq>187 + 165 = 352 ✓</Eq><Eq>539 − 187 = 352 ✓</Eq></Col>],
    ], {
      notes: [
        'The same two bars answer both questions. Draw once, then point at the gap for (a) and at the whole for (b). Children who redraw for every part lose the thread.',
        'Insist on the checking step. Subtraction checked by addition is the single most useful self-check at this level.',
      ],
      ask: ['Which bar is longer, and how do you know before you calculate?', 'Where on the drawing is the answer to (a)? And to (b)?', 'How could you check (a) without doing it again the same way?'],
    }),
    exReal('w-real', 'Where this comes up', [
      ['Shops ask both questions all day: how many more red shirts than blue, and how many shirts in all.', <Table key="a" head={['', 'red', 'blue']} rows={[['shirts', 316, 248]]} />],
      ['Sports do too: how many more points did we win by, and how many points were scored in the whole match?', <Eq key="b">difference · total</Eq>],
      ['The two questions need *different* sums from the *same* two numbers.', <BarModel key="c" rows={[{ parts: [{ v: 316, label: '316' }] }, { parts: [{ v: 248, label: '248', tone: 1 }] }]} />],
      ['So the skill is not the sum. It is *deciding which sum* the words are asking for.', <Word key="d" colour="#3d7be0">more → subtract · altogether → add</Word>],
      ['When you are unsure, put your finger on the drawing. The picture decides for you.', <Word key="e">point at the picture</Word>],
    ], { scene: 'market', notes: ['Collect the words that signal each operation from the class and keep the list on the board all term: more, fewer, left, altogether, in all, in total.'], ask: ['What words tell you to subtract? What words tell you to add?'] }),
    wk('w-wk', 'Using (a) to answer (b)', 'Nora has 245 stickers. Owen has 128 more stickers than Nora. (a) How many stickers does Owen have? (b) How many stickers do they have altogether?', [
      [<BarModel key="a" rows={[{ name: 'Nora', parts: [{ v: 245, label: '245' }] }, { name: 'Owen', parts: [{ v: 245, label: '245' }, { v: 128, label: '128', tone: 1 }] }]} />, 'Owen’s bar is Nora’s bar *and 128 more*.'],
      ['(a) 245 + 128 = 373', '“More than” Nora: start at Nora’s number and add.'],
      ['(b) 245 + 373 = 618', 'Use the answer to (a): Nora’s stickers and Owen’s stickers.'],
      ['Check: 618 − 245 = 373 ✓', 'Take Nora’s away and Owen’s should be left.'],
    ], '(a) 373 stickers  (b) 618 stickers'),
    wk('w-wk2', 'When the question hides the total', 'Together, two baskets hold 480 mangoes. The first basket holds 215 mangoes. (a) How many are in the second basket? (b) How many more are in the second basket than the first?', [
      [<BarModel key="a" rows={[{ parts: [{ v: 215, label: '215' }, { v: 265, label: '?', tone: 3 }] }]} total={{ v: 480 }} />, 'Here the *whole* is known and a *part* is missing.'],
      ['(a) 480 − 215 = 265', 'Whole take away the known part gives the other part.'],
      ['(b) 265 − 215 = 50', 'Now compare the two parts.'],
      ['Check: 215 + 265 = 480 ✓', 'The two parts must rebuild the whole.'],
    ], '(a) 265 mangoes  (b) 50 more'),
    tw('w-tw', 'Two ways to find the difference', '352 cactus pots and 187 fern pots. How many more cactus pots?',
      ['Subtract', [<Eq key="a1">352 − 187 = 165</Eq>, <Cap key="a2">Take the smaller number away from the bigger one.</Cap>], <BarModel key="as" rows={[{ parts: [{ v: 187, label: '187' }, { v: 165, label: '?', tone: 3 }] }]} total={{ v: 352 }} />],
      ['Count on', [<Eq key="b1">187 + 13 = 200</Eq>, <Eq key="b2">200 + 152 = 352</Eq>, <Eq key="b3">13 + 152 = 165</Eq>], <NLine key="bs" from={180} to={360} step={20} jumps={[{ from: 187, to: 200 }, { from: 200, to: 352 }]} />],
      'Subtracting is quicker when the numbers are far apart. Counting on is easier when they are close, or when the first number is nearly a hundred.',
      { notes: ['Counting on turns a hard renaming subtraction into two easy additions. Children who find renaming shaky can use it honestly, not as a dodge.'] }),
    wo('w-wo', 'Read which bar the question asks about', ['Owen has 128 more. Altogether: 245 + 128 = 373', <Eq key="w">245 + 128 = 373?</Eq>], ['Owen: 245 + 128 = 373. Altogether: 245 + 373 = 618', <Eq key="r">245 + 373 = 618</Eq>], '128 is only the *extra bit* of Owen’s bar, not all of it. Find Owen’s number first, then add the two bars.', {
      notes: ['Draw the wrong version on the board: a bar of 245 and a bar of 128. Ask whose stickers the short bar shows. Nobody can answer, because it belongs to no one.'],
    }),
    rem('w-rem', 'Two-part problems', [
      ['read twice', 'the whole story, then each question'],
      ['draw', 'one bar for each person or thing'],
      ['gap', 'how many more: the difference between the bars'],
      ['whole', 'altogether: the bars joined'],
      ['(a) helps (b)', 'use the answer you have just found'],
      ['check', 'work backwards with the opposite operation'],
    ]),
    chk('w-chk', [
      ['A shop has 430 red pens and 285 blue pens. (a) How many more red pens? (b) How many pens altogether?', '(a) 145  (b) 715', '430 − 285 = 145; 430 + 285 = 715.'],
      ['Aisha read 168 pages. Yuna read 45 fewer pages. (a) How many pages did Yuna read? (b) How many altogether?', '(a) 123  (b) 291', '168 − 45 = 123; 168 + 123 = 291.'],
      ['Two boxes hold 360 nails in all. One box holds 175. How many are in the other?', '185', 'Whole take part: 360 − 175 = 185.'],
      ['Ravi has 208 marbles. Mei has 95 more than Ravi. How many does Mei have?', '303', '“More than Ravi” means add to Ravi’s number.'],
      ['Sam has 174 cards. Together they have 400. Who has more, Sam or his sister, and by how many?', 'his sister, by 52', '400 − 174 = 226 for his sister; 226 − 174 = 52.'],
    ]),
  ],
  'tb2b-c8-more': [
    ex('m-step', 'Two-step problems', [
      ['A *two-step* problem has one question, but we need *two sums* to answer it.', <Word key="a">Step 1 finds a hidden number. Step 2 answers the question.</Word>],
      ['A shop had 245 blue kites and 318 red kites. It sold 190 kites. How many kites were left?', <BarModel key="b" rows={[{ parts: [{ v: 245, label: '245 blue' }, { v: 318, label: '318 red', tone: 1 }] }]} total={{ v: '?' }} />],
      ['The question asks about the kites *left*, but we are not told how many there were *at first*. That is the hidden number.', <Word key="c" colour="#e8423f">hidden: kites at first</Word>],
      ['*Step 1*: kites at first: 245 + 318 = *563*.', <Eq key="d">245 + 318 = 563</Eq>],
      ['*Step 2*: kites left: 563 − 190 = *373*.', <BarModel key="e" rows={[{ parts: [{ v: 190, label: 'sold 190', tone: 2 }, { v: 373, label: 'left ?', tone: 3 }] }]} total={{ v: 563 }} />],
      ['The one question to ask yourself every time: *what do I need to know first?*', <Word key="f" colour="#3d7be0">What do I need first?</Word>],
    ], {
      notes: [
        'The hidden number is the whole lesson. Make children say out loud what the question asks for, then what stops them answering it at once. The thing that stops them is step 1.',
        'Label the two steps on the board, every time, with the units: 563 kites at first, 373 kites left. An unlabelled 563 invites the wrong final answer.',
      ],
      ask: ['What is the question actually asking for?', 'Can we answer it straight away? Why not?', 'So what must we find first?'],
    }),
    exWhy('m-why', 'Why one drawing is enough', [
      ['Each step changes the drawing a little, instead of starting a new one.', <BarModel key="a" rows={[{ parts: [{ v: 245, label: '245' }, { v: 318, label: '318', tone: 1 }] }]} total={{ v: '?' }} />],
      ['Step 1 fills in the *total* of the bar: 563.', <BarModel key="b" rows={[{ parts: [{ v: 245, label: '245' }, { v: 318, label: '318', tone: 1 }] }]} total={{ v: 563 }} />],
      ['Step 2 splits the *same* bar into the part sold and the part left.', <BarModel key="c" rows={[{ parts: [{ v: 190, label: '190 sold', tone: 2 }, { v: 373, label: '? left', tone: 3 }] }]} total={{ v: 563 }} />],
      ['The bar is the whole story in one picture, so nothing gets forgotten halfway through.', <Word key="d">one story · one bar</Word>],
      ['That is why we draw before we calculate, not after.', <Word key="e" colour="#3d7be0">draw first</Word>],
    ], { notes: ['Model the redrawing on the board so children see the same bar being re-labelled, not a second bar appearing.'] }),
    wk('m-wk', 'Find the missing part first', 'Faris had $400. He spent $135 on a bag and $90 on shoes. How much money did he have left?', [
      [<BarModel key="a" unit="$" rows={[{ parts: [{ v: 135, label: '$135' }, { v: 90, label: '$90', tone: 1 }, { v: 175, label: '?', tone: 3 }] }]} total={{ v: '$400' }} />, 'The whole is $400. Two parts are spent, one part is left.'],
      ['$135 + $90 = $225', 'Step 1: how much he spent in all.'],
      ['$400 − $225 = $175', 'Step 2: what is left.'],
      ['Check: $135 + $90 + $175 = $400 ✓', 'All three parts must rebuild the whole.'],
    ], 'He had $175 left.'),
    wk('m-wk2', 'Two steps the other way round', 'A library had 236 books. 58 were borrowed on Monday and 47 were returned on Tuesday. How many books were in the library on Wednesday?', [
      [<Word key="a">236 → borrowed 58 → returned 47 → ?</Word>, 'Follow the story in *time order*.'],
      ['236 − 58 = 178', 'Step 1: after Monday, 58 books went out.'],
      ['178 + 47 = 225', 'Step 2: on Tuesday, 47 came back in.'],
      ['Check: 225 + 58 − 47 = 236 ✓', 'Undo both steps and you should be back at the start.'],
    ], 'There were 225 books.'),
    tw('m-tw', 'Two ways to do two steps', 'Arjun had 500 beads. He used 160 on Monday and 215 on Tuesday. How many are left?',
      ['Add the parts, then subtract once', [<Eq key="a1">160 + 215 = 375</Eq>, <Eq key="a2">500 − 375 = 125</Eq>], <BarModel key="as" rows={[{ parts: [{ v: 375, label: '375 used', tone: 2 }, { v: 125, label: '?', tone: 3 }] }]} total={{ v: 500 }} />],
      ['Subtract one at a time', [<Eq key="b1">500 − 160 = 340</Eq>, <Eq key="b2">340 − 215 = 125</Eq>], <NLine key="bs" from={100} to={520} step={100} jumps={[{ from: 500, to: 340 }, { from: 340, to: 125 }]} />],
      'Both are right, and both are two steps. Adding first is quicker to check. Subtracting one at a time matches the story as it happened, which helps when the story keeps going.',
      { ask: ['Which way would you choose if a third day was added to the story?'] }),
    wo('m-wo', 'Do not stop after step 1', ['$135 + $90 = $225. Answer: $225', <Eq key="w">$225?</Eq>], ['$400 − $225 = $175. Answer: $175', <Eq key="r">$175</Eq>], '$225 is what he *spent*. The question asks what is *left*, so there is one more step. Always reread the question beside your answer.'),
    rem('m-rem', 'Two steps', [
      ['step 1', 'find the number you need first'],
      ['step 2', 'use it to answer the question'],
      ['one bar', 'relabel the same drawing, do not start again'],
      ['label', 'write what each answer means, with its unit'],
      ['answer', 'reread the question: does your answer match it?'],
    ]),
    chk('m-chk', [
      ['A farm has 156 hens and 238 ducks. 120 birds are sold. How many birds are left?', '274', '156 + 238 = 394; 394 − 120 = 274.'],
      ['Arjun had 500 beads. He used 160 on Monday and 215 on Tuesday. How many are left?', '125', '160 + 215 = 375; 500 − 375 = 125.'],
      ['A bus had 48 people. 15 got off and 22 got on. How many are on the bus now?', '55', '48 − 15 = 33; 33 + 22 = 55.'],
      ['Mei had $86. She was given $25 and then spent $40. How much has she now?', '$71', '$86 + $25 = $111; $111 − $40 = $71.'],
      ['A tin had 300 g of tea. 125 g was used and then a 90 g packet was added. How much tea is in the tin?', '265 g', '300 − 125 = 175; 175 + 90 = 265. Keep the unit in the answer.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 9: tables of 3 and 4
  'tb2b-c9-t3': T3.table,
  'tb2b-c9-more3': T3.more,
  'tb2b-c9-md3': T3.md,
  'tb2b-c9-t4': T4.table,
  'tb2b-c9-more4': T4.more,
  'tb2b-c9-md4': T4.md,

  // ---------------------------------------------------------------- Ch 10: money
  'tb2b-c10-dc': [
    ex('dc-what', 'Dollars and cents', [
      ['Singapore money comes as *notes* and *coins*. Notes: $2, $5, $10, $50 … Coins: 5¢, 10¢, 20¢, 50¢, $1.', <Col key="a"><CashRow cs={[200, 500, 1000]} /><CashRow cs={[5, 10, 20, 50, 100]} /></Col>],
      ['*100 cents make 1 dollar*: $1 = 100¢. A dollar is a bundle of a hundred cents, just as a hundred is a bundle of ten tens.', <Eq key="b">$1 = 100¢</Eq>],
      ['We write dollars and cents with a *dot*: $17.35 means *17 dollars and 35 cents*.', <Row key="c"><Eq>$17.35</Eq><Cap>17 dollars · 35 cents</Cap></Row>],
      ['The dollars go *before* the dot. The cents *always* take two places after it, because there can be up to 99 of them.', <Table key="d" head={['amount', 'dollars', 'cents']} rows={[['$17.35', 17, 35], ['$4.05', 4, '05'], ['$0.80', 0, 80]]} />],
      ['No dollars? Write a *0* before the dot: 80¢ is *$0.80*, never $.80. Fewer than 10 cents? Keep the 0 after the dot: 5¢ is *$0.05*.', <Col key="e"><Eq>80¢ = $0.80</Eq><Eq>5¢ = $0.05</Eq></Col>],
      ['Count money the same way you read a number: the *big* amounts first, then the small ones.', <CashRow key="f" cs={[1000, 500, 200, 50, 20, 5]} />],
    ], {
      notes: [
        'Have real or play money on the table. Children should physically make $17.35 and then say it, before writing anything.',
        'The two places after the dot are a rule about cents, not decoration. Tie it to 99¢ being the most cents you can have without making another dollar.',
      ],
      ask: ['How many cents make a dollar?', 'Why does 5 cents need a zero after the dot?', 'Make $4.05 with coins and notes. Which coin did you need?'],
    }),
    exReal('dc-real', 'Money at the shop', [
      ['Every price tag you have ever seen uses this writing: two digits after the dot, always.', <Table key="a" head={['item', 'price']} rows={[['bun', '$1.20'], ['milk', '$2.05'], ['sticker', '$0.40']]} />],
      ['That is why $0.40 and $4.00 look alike but are very different. One is a sticker, the other is lunch.', <Col key="b"><Eq>$0.40 = 40¢</Eq><Eq>$4.00 = 400¢</Eq></Col>],
      ['Receipts, bus fares, pocket money, savings books: all written in dollars and cents.', <Word key="c">prices · fares · savings</Word>],
      ['Reading money carefully is a real-life skill. A misplaced dot costs real money.', <Word key="d" colour="#e8423f">watch the dot</Word>],
      ['So say the amount aloud before you write it: “two dollars and five cents”.', <Eq key="e">$2.05</Eq>],
    ], { scene: 'market', notes: ['Bring in real supermarket price tags or a receipt. Ask the class to read the amounts aloud in full words.'], ask: ['Which is more, $0.95 or $9.50? How do you know?'] }),
    wk('dc-wk', 'Counting money', 'How much money is this? $10, $5, $2, 50¢, 20¢, 5¢', [
      [<CashRow key="a" cs={[1000, 500, 200, 50, 20, 5]} />, 'Sort first: notes in one pile, coins in another.'],
      ['$10 + $5 + $2 = $17', 'Notes give the dollars.'],
      ['50¢ + 20¢ + 5¢ = 75¢', 'Coins give the cents.'],
      ['$17 and 75¢ = $17.75', 'Dollars before the dot, cents after.'],
    ], 'There is $17.75.'),
    wk('dc-wk2', 'When the coins make a dollar', 'Priya has $3, a 50¢ coin, a 50¢ coin and a 20¢ coin. How much money has she?', [
      [<CashRow key="a" cs={[200, 100, 50, 50, 20]} />, 'Count the coins first this time.'],
      ['50¢ + 50¢ + 20¢ = 120¢', 'The cents have gone past 99.'],
      ['120¢ = $1 and 20¢', '100 of those cents make one more dollar.'],
      ['$3 + $1 and 20¢ = $4.20', 'Trade and then write it.'],
    ], 'She has $4.20.'),
    wo('dc-wo', 'Cents always take two places', ['$4 and 5 cents = $4.5', <Eq key="w">$4.5?</Eq>], ['$4 and 5 cents = $4.05', <Eq key="r">$4.05</Eq>], '$4.5 would be read as $4 and *50* cents. The first place after the dot counts ten-cent coins, so 5 cents needs a 0 in front of it: $4.05.'),
    rem('dc-rem', 'Dollars and cents', [
      ['$1 = 100¢', '100 cents make a dollar'],
      ['$17.35', '17 dollars and 35 cents'],
      ['two places', '5¢ is written $0.05'],
      ['leading zero', '80¢ is $0.80, never $.80'],
      ['past 99¢', 'trade 100 cents for one more dollar'],
    ]),
    chk('dc-chk', [
      ['Write 12 dollars and 40 cents.', '$12.40'],
      ['Write 9 dollars and 8 cents.', '$9.08', 'Only 8 cents, so a zero holds the ten-cent place.'],
      ['How much: $5, $2, 20¢, 10¢?', '$7.30', '$5 + $2 = $7; 20¢ + 10¢ = 30¢.'],
      ['What does $0.65 mean?', '0 dollars and 65 cents: 65¢'],
      ['Sanjay has $2, 50¢, 50¢ and 5¢. How much has he?', '$3.05', '50¢ + 50¢ = 100¢ = $1, so $2 + $1 and 5¢ = $3.05.'],
    ]),
  ],
  'tb2b-c10-convert': [
    ex('cv-how', 'Changing cents to dollars and back', [
      ['$1 = 100¢, so $3 = *300¢*. To change dollars to cents, think in *hundreds*.', <Eq key="a">$3 = 300¢</Eq>],
      ['$3.45 = 300¢ + 45¢ = *345¢*. The digits do not change at all: only the dot and the sign do.', <Eq key="b">$3.45 = 345¢</Eq>],
      ['Cents to dollars: take out *100¢ for each dollar*. In 345¢ there are 3 hundreds, so $3, and *45¢* is left over.', <Eq key="c">345¢ = $3.45</Eq>],
      ['Fewer than 100 cents is *less than a dollar*: 60¢ = *$0.60*. 7¢ = *$0.07*.', <Col key="d"><Eq>60¢ = $0.60</Eq><Eq>7¢ = $0.07</Eq></Col>],
      ['Zeros matter in both directions: 1205¢ = *$12.05*, and 990¢ = *$9.90*.', <Table key="e" head={['cents', 'dollars']} rows={[['345¢', '$3.45'], ['1205¢', '$12.05'], ['990¢', '$9.90'], ['60¢', '$0.60']]} />],
      ['Check by going back the other way. If $12.05 turns back into 1205¢, you are right.', <Word key="f" colour="#3d7be0">change it back to check</Word>],
    ], {
      notes: [
        'Changing units is the first real taste of place value beyond whole numbers. Keep saying “a hundred cents is one dollar” so the exchange, not the dot, is what children remember.',
        'Watch for the 1205¢ type. Children who move the dot by habit write $120.5 and never notice.',
      ],
      ask: ['How many cents in $7?', 'How many whole dollars are hiding in 1205 cents?', 'How can you check your own answer?'],
    }),
    wk('cv-wk', 'Convert', 'Write 2080¢ in dollars and cents.', [
      ['2000¢ = $20', '100¢ = $1, so 2000¢ = $20.'],
      ['80¢ is left over.', 'Fewer than 100, so these stay as cents.'],
      ['$20 and 80¢ = $20.80', ''],
      ['Check: $20.80 → 2080¢ ✓', 'Change it back and compare.'],
    ], '2080¢ = $20.80'),
    tw('cv-tw', 'Two ways to change cents to dollars', 'Write 745¢ in dollars and cents.',
      ['Take out the hundreds', [<Eq key="a1">700¢ = $7</Eq>, <Eq key="a2">45¢ left</Eq>, <Eq key="a3">$7.45</Eq>]],
      ['Split at the last two digits', [<Eq key="b1">7 | 45</Eq>, <Cap key="b2">The last two digits are the cents.</Cap>, <Eq key="b3">$7.45</Eq>]],
      'The splitting trick is faster, but it only makes sense once you know why: the last two digits are the cents that did not make a whole dollar. Use the hundreds method when a zero appears, as in 705¢.'),
    wo('cv-wo', 'Watch the zeros', ['$6.05 = 65¢', <Eq key="w">65¢?</Eq>], ['$6.05 = 605¢', <Eq key="r">605¢</Eq>], '$6.05 is 6 dollars, which is 600¢, and 5 cents. 600 + 5 = 605. The zero is holding the ten-cent place, so it cannot simply be dropped.'),
    rem('cv-rem', 'Changing units', [
      ['$1 = 100¢', 'the exchange that does all the work'],
      ['dollars → cents', 'each dollar becomes 100 cents'],
      ['cents → dollars', 'take out 100 for each dollar'],
      ['check', 'change the answer back again'],
    ]),
    chk('cv-chk', [
      ['$8 = ?¢', '800¢'],
      ['$5.25 = ?¢', '525¢'],
      ['430¢ = $?', '$4.30'],
      ['9¢ = $?', '$0.09', 'Fewer than ten cents, so a zero after the dot.'],
      ['705¢ = $?', '$7.05', '700¢ = $7, and 5¢ is left over.'],
    ]),
  ],
  'tb2b-c10-compare': [
    ex('mc-how', 'Comparing amounts of money', [
      ['Compare *the dollars first*. $12.50 and $9.95: 12 dollars is more than 9 dollars, so *$12.50 is more*.', <Eq key="a">$12.50 &gt; $9.95</Eq>],
      ['Only if the dollars are the *same* do we look at the cents. $4.65 and $4.80: 80¢ > 65¢, so *$4.80 is more*.', <Eq key="b">$4.80 &gt; $4.65</Eq>],
      ['This is exactly how we compare any numbers: biggest place first, and only move on when it ties.', <Word key="c">dollars, then cents</Word>],
      ['To find the *cheapest*, look for the smallest amount. For the *dearest*, the greatest.', <Table key="d" head={['toy', 'price']} rows={[['kite', '$8.40'], ['yo-yo', '$3.95'], ['drum', '$12.00']]} />],
      ['Order from cheapest: *$3.95, $8.40, $12.00*.', <Eq key="e">$3.95 &lt; $8.40 &lt; $12.00</Eq>],
      ['Careful: a long-looking amount is not always more. $0.95 has plenty of digits but is less than a dollar.', <Col key="f"><Eq>$1.20 &gt; $0.95</Eq><Cap>1 dollar beats 0 dollars</Cap></Col>],
    ], {
      notes: [
        'This is the same comparing rule as Chapter 1 of 2A, applied to a new kind of number. Say so out loud: children should feel the rule travelling, not learn a new one.',
        'If the dollars tie, the cents decide. If children compare cents first they will get many questions right by luck, which hides the mistake until later.',
      ],
      ask: ['Which do we compare first, and why?', 'When do the cents matter?', 'Is $0.99 more than $1.05? Explain it to your partner.'],
    }),
    tw('mc-tw', 'Two ways to compare two prices', 'Which is more, $6.70 or $7.06?',
      ['Compare place by place', [<Eq key="a1">6 dollars vs 7 dollars</Eq>, <Cap key="a2">7 &gt; 6, so stop there.</Cap>, <Eq key="a3">$7.06 is more</Eq>]],
      ['Change both to cents', [<Eq key="b1">$6.70 = 670¢</Eq>, <Eq key="b2">$7.06 = 706¢</Eq>, <Eq key="b3">706 &gt; 670</Eq>]],
      'Comparing the dollars is faster, and it is the method to practise. Changing to cents is a good way to settle an argument, or to check yourself when the two prices look very alike.'),
    wo('mc-wo', 'More digits is not always more money', ['$0.95 > $1.20 because 95 > 20', <Eq key="w">$0.95 &gt; $1.20?</Eq>], ['$1.20 > $0.95 because 1 dollar > 0 dollars', <Eq key="r">$1.20 &gt; $0.95</Eq>], 'Look at the dollars first. $0.95 is not even one dollar. Only look at the cents when the dollars are the same.'),
    rem('mc-rem', 'Comparing money', [
      ['dollars first', 'more dollars wins at once'],
      ['then cents', 'only when the dollars tie'],
      ['cheapest', 'the smallest amount'],
      ['check', 'change both to cents if you are unsure'],
    ]),
    chk('mc-chk', [
      ['Which is more: $6.70 or $7.06?', '$7.06', '7 dollars is more than 6 dollars.'],
      ['Which is cheaper: $2.45 or $2.54?', '$2.45', 'Same dollars; 45¢ < 54¢.'],
      ['Order from the most: $5.05, $5.50, $0.55', '$5.50, $5.05, $0.55'],
      ['Which is more: $0.99 or $1.01?', '$1.01', 'One dollar beats no dollars, however many cents.'],
      ['A pen is $1.35 and a ruler is $1.53. Which is dearer, and by how much?', 'the ruler, by 18¢', 'Same dollars; 53¢ − 35¢ = 18¢.'],
    ]),
  ],
  'tb2b-c10-wordas': [
    ex('mas-how', 'Adding and subtracting money', [
      ['Add *dollars with dollars* and *cents with cents*, just as we add tens with tens. $3.40 + $2.35 = $5 and 75¢ = *$5.75*.', <Eq key="a">$3.40 + $2.35 = $5.75</Eq>],
      ['If the cents make 100 or more, *trade 100¢ for $1*: $2.60 + $1.70 = $3 and 130¢ = *$4.30*.', <Eq key="b">$2.60 + $1.70 = $4.30</Eq>],
      ['That trade is renaming again. Cents can only go up to 99, exactly as ones can only go up to 9.', <Word key="c" colour="#3d7be0">100¢ → $1</Word>],
      ['To find *change*, subtract the price from what you paid: pay $10 for a $6.50 book → $10 − $6.50 = *$3.50*.', <Eq key="d">$10 − $6.50 = $3.50</Eq>],
      ['A handy way with change: *count up* from the price. $6.50 → $7 is 50¢, and $7 → $10 is $3. Change = *$3.50*.', <Eq key="e">$6.50 →(50¢) $7 →($3) $10</Eq>],
      ['Check money answers by sense as well as by sums: change can never be more than what you paid.', <Word key="f">does it make sense?</Word>],
    ], {
      notes: [
        'Shopkeepers count up, and so should children: it avoids renaming across the dot entirely and it is how change is really given.',
        'Keep the dollar sign in every line of working. Answers like “3.5” with no sign are the first step towards losing the meaning.',
      ],
      ask: ['Why can the cents never be 130?', 'Count up from $6.50 to $10 with me.', 'Could your change ever be bigger than the note you paid with?'],
    }),
    wk('mas-wk', 'Money word problem', 'Zhiwei bought a book for $7.45 and a pen for $1.80. He paid with $10. How much change did he get?', [
      [<BarModel key="a" unit="$" rows={[{ parts: [{ v: 7.45, label: '$7.45' }, { v: 1.8, label: '$1.80', tone: 1 }, { v: 0.75, label: '?', tone: 3 }] }]} total={{ v: '$10' }} />, 'The whole is the $10 he paid.'],
      ['$7.45 + $1.80 = $9.25', 'Step 1: the cost. 45¢ + 80¢ = 125¢ = $1 and 25¢.'],
      ['$10 − $9.25 = $0.75', 'Step 2: the change. Count up: $9.25 → $10 is 75¢.'],
      ['Check: $9.25 + $0.75 = $10 ✓', ''],
    ], 'He got $0.75 (75¢) change.'),
    wk('mas-wk2', 'Enough money?', 'Leena has $5. She wants a drink for $1.60 and a sandwich for $3.75. Has she enough?', [
      [<Word key="a">estimate first: about $2 and about $4 is about $6</Word>, 'Rounding warns us the answer may be no.'],
      ['$1.60 + $3.75 = $5.35', '60¢ + 75¢ = 135¢ = $1 and 35¢.'],
      ['$5.35 is more than $5.00', 'So she is short.'],
      ['$5.35 − $5.00 = $0.35', 'She needs 35¢ more.'],
    ], 'No: she is 35¢ short.'),
    tw('mas-tw', 'Two ways to work out change', 'A book costs $6.50. You pay with $10. What is your change?',
      ['Subtract', [<Eq key="a1">$10.00 − $6.50</Eq>, <Eq key="a2">= $3.50</Eq>, <Cap key="a3">Renaming across the dot.</Cap>]],
      ['Count up to the next dollar, then on', [<Eq key="b1">$6.50 → $7 is 50¢</Eq>, <Eq key="b2">$7 → $10 is $3</Eq>, <Eq key="b3">$3 and 50¢ = $3.50</Eq>]],
      'Counting up is easier in your head and is how change is handed over in a shop. Subtracting in columns is better when the numbers are awkward or when you want written working.'),
    wo('mas-wo', 'Change 100 cents to a dollar', ['$2.60 + $1.70 = $3.130', <Eq key="w">$3.130?</Eq>], ['$2.60 + $1.70 = $4.30', <Eq key="r">$4.30</Eq>], '130¢ is $1 and 30¢, so trade: $3 + $1 = $4, and 30¢ is left. Cents can only go up to 99.'),
    rem('mas-rem', 'Money sums', [
      ['line up', 'dollars with dollars, cents with cents'],
      ['trade', '100¢ becomes $1 when the cents pass 99'],
      ['change', 'count up from the price to what you paid'],
      ['estimate', 'round to the nearest dollar first'],
      ['sign', 'keep the $ in every line'],
    ]),
    chk('mas-chk', [
      ['$4.25 + $3.50 = ?', '$7.75'],
      ['$5 − $1.20 = ?', '$3.80', 'Count up: $1.20 → $2 is 80¢, $2 → $5 is $3.'],
      ['Nurul has $8.60. She spends $2.75. How much is left?', '$5.85'],
      ['$3.45 + $2.65 = ?', '$6.10', '45¢ + 65¢ = 110¢ = $1 and 10¢.'],
      ['A pie is $2.90. Tim pays with $5 and gives 10¢ to a friend. How much has he then?', '$2.00', '$5 − $2.90 = $2.10; $2.10 − $0.10 = $2.00.'],
    ]),
  ],
  'tb2b-c10-wordmd': [
    ex('mmd-how', 'Multiplying and dividing money', [
      ['*Equal* prices multiply: 4 pens at $3 each cost 4 × $3 = *$12*.', <Groups key="a" g={4} each={3} sprite="pencil" />],
      ['The unit comes along for the ride: 4 groups of *$3* makes *dollars*, not pens.', <Eq key="b">4 × $3 = $12</Eq>],
      ['*Sharing* money equally divides: $20 shared by 5 friends → $20 ÷ 5 = *$4* each.', <BarModel key="c" unit="$" rows={[{ parts: [4, 4, 4, 4, 4].map((v) => ({ v, label: '?' })) }]} total={{ v: '$20' }} />],
      ['*How many can I buy?* also divides, but the answer counts *things*: $18, each kite $3 → $18 ÷ $3 = *6 kites*.', <Eq key="d">$18 ÷ $3 = 6</Eq>],
      ['So read the question to see what the answer should be: money, or a number of things?', <Word key="e" colour="#3d7be0">$ each, or how many?</Word>],
      ['One price lets you find any number of them. Find *one first*, then multiply.', <Eq key="f">1 for $3 → 7 for $21</Eq>],
    ], {
      notes: [
        'The unit of the answer is the heart of this section. $20 ÷ 5 = $4 (money each), while $20 ÷ $4 = 5 (how many). Children who ignore units mix these up for years.',
        'Introduce the unitary method gently: find the cost of one, then multiply. It is the backbone of P3 to P6 problem solving.',
      ],
      ask: ['Will the answer be an amount of money, or a number of things?', 'If 3 buns cost $6, what does one bun cost? And five buns?'],
    }),
    exReal('mmd-real', 'Buying for the class', [
      ['A teacher buying 30 exercise books does not add $1.20 thirty times.', <Things key="a" n={12} sprite="book" cols={6} />],
      ['Multiplying is how every shop bill, every bus fare for a group and every party plan is worked out.', <Eq key="b">30 × $1.20</Eq>],
      ['Dividing is how a bill is split fairly between friends, or a prize shared between a team.', <BarModel key="c" unit="$" rows={[{ parts: [{ v: 5, label: '?' }, { v: 5, label: '?' }, { v: 5, label: '?' }, { v: 5, label: '?' }] }]} total={{ v: '$20' }} />],
      ['It is also how you work out whether your money is enough *before* you reach the counter.', <Word key="d">plan before you pay</Word>],
      ['That is real arithmetic: not because a page asks, but because you want to know.', <Word key="e" colour="#3d7be0">worth knowing</Word>],
    ], { scene: 'class', ask: ['What would 4 drinks at $2 each cost? Could you pay with a $5 note?'] }),
    wk('mmd-wk', 'Multiply then subtract', 'Maya bought 5 erasers at $2 each. She paid with $20. How much change did she get?', [
      ['5 × $2 = $10', 'Step 1: the cost of the erasers.'],
      ['$20 − $10 = $10', 'Step 2: the change.'],
      ['Check: $10 + $10 = $20 ✓', ''],
    ], 'She got $10 change.'),
    wk('mmd-wk2', 'Find the cost of one first', '3 identical notebooks cost $12. How much would 5 of them cost?', [
      [<BarModel key="a" unit="$" rows={[{ parts: [{ v: 4, label: '?' }, { v: 4, label: '?' }, { v: 4, label: '?' }] }]} total={{ v: '$12' }} />, 'Three equal parts make $12.'],
      ['$12 ÷ 3 = $4', 'Step 1: the cost of *one* notebook.'],
      ['5 × $4 = $20', 'Step 2: now any number of them is easy.'],
    ], '5 notebooks cost $20.'),
    rem('m-rem', 'Money', [
      ['$1 = 100¢', 'dollars before the dot, cents after'],
      ['add/subtract', 'dollars with dollars, cents with cents'],
      ['100¢ → $1', 'trade when the cents pass 99'],
      ['multiply', 'equal prices: 4 × $3 = $12'],
      ['divide', 'equal shares, or how many you can buy'],
      ['find one first', 'then multiply for any number'],
    ]),
    chk('mmd-chk', [
      ['3 bags cost $5 each. How much in all?', '$15'],
      ['$40 is shared by 4 children. How much does each get?', '$10'],
      ['A drink costs $2. How many can you buy with $16?', '8', 'The answer counts drinks, not dollars.'],
      ['4 buns cost $8. What does one bun cost?', '$2'],
      ['2 pens cost $6. How much would 5 pens cost?', '$15', '$6 ÷ 2 = $3 for one; 5 × $3 = $15.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 11: fractions
  'tb2b-c11-hq': [
    ex('hq-what', 'Halves and quarters', [
      ['A *fraction* is a part of a whole that has been cut into *equal parts*.', <FCircle key="a" d={1} shade={1} size={1.2} />],
      ['Cut a whole into *2 equal parts*. Each part is *one-half*, written *1/2*.', <Row key="b"><FCircle d={2} shade={1} /><FBar d={2} shade={1} w={14} /></Row>],
      ['Cut a whole into *4 equal parts*. Each part is *one-quarter*, written *1/4*.', <Row key="c"><FCircle d={4} shade={1} /><FBar d={4} shade={1} w={14} /></Row>],
      ['The parts must be *equal*. This is cut into 2 parts, but they are not halves.', <Row key="d"><svg viewBox="0 0 200 70" style={{ width: '12em' }}><rect x={2} y={2} width={140} height={60} fill="#ff9a2e" stroke="#1d2238" strokeWidth={3} /><rect x={142} y={2} width={56} height={60} fill="#fff" stroke="#1d2238" strokeWidth={3} /></svg><Cap>not equal ✗</Cap></Row>],
      ['The shape of the parts can differ, as long as the *amount* is the same. Both of these show halves.', <Row key="e"><FBar d={2} shade={1} w={12} /><FCircle d={2} shade={1} /></Row>],
      ['*2 halves make 1 whole*. *4 quarters make 1 whole*.', <Col key="f"><Eq>1/2 + 1/2 = 1</Eq><Eq>1/4 + 1/4 + 1/4 + 1/4 = 1</Eq></Col>],
    ], {
      notes: [
        'Fold real paper. Fold once for halves, again for quarters, and let children see that folding more times makes smaller pieces, not bigger ones.',
        'Show a deliberately unfair cut and ask whether either piece is a half. The word *equal* has to be earned, not announced.',
      ],
      ask: ['Fold your paper into quarters. How many folds did it take?', 'Is this piece a half? How can we be sure?', 'How many quarters make a whole?'],
    }),
    exWhy('hq-why', 'Why more parts means smaller parts', [
      ['The whole never changes. Only the number of cuts does.', <FBar key="a" d={1} shade={1} w={20} />],
      ['Cut it in 2: each piece is quite big.', <FBar key="b" d={2} shade={1} w={20} />],
      ['Cut it in 4: the same whole, now shared out among more pieces, so each is smaller.', <FBar key="c" d={4} shade={1} w={20} />],
      ['Cut it in 8: smaller again. The bottom number counts the *sharers*, and more sharers always means less each.', <FBar key="d" d={8} shade={1} w={20} />],
      ['So 1/2 > 1/4 > 1/8, even though 2 < 4 < 8. That surprise is worth remembering.', <Eq key="e">1/2 &gt; 1/4 &gt; 1/8</Eq>],
    ], { notes: ['Share one biscuit between 2 children, then between 4. The complaint from the class is the explanation.'], ask: ['Would you rather have a half of a cake or a sixth of it? Why?'] }),
    exReal('hq-real', 'Halves and quarters around us', [
      ['Half an hour, a quarter of an hour: the clock face is cut into equal parts.', <Word key="a">30 min · 15 min</Word>],
      ['Half a sandwich, a quarter of a pizza, half a glass of juice.', <FCircle key="b" d={4} shade={1} size={1.2} />],
      ['Sharing fairly at home is fractions, whether anyone says the word or not.', <FBar key="c" d={2} shade={1} w={16} />],
      ['When a piece is unfairly cut, everyone notices at once. Children already know what equal means.', <Word key="d" colour="#e8423f">that is not fair!</Word>],
      ['Mathematics only gives the feeling a name and a way of writing it down.', <Eq key="e">1/4</Eq>],
    ], { scene: 'kitchen', ask: ['Where have you shared something into equal parts this week?'] }),
    wk('hq-wk', 'Showing a fraction', 'A ribbon is cut into 4 equal pieces. Ella uses 3 of them. What fraction did she use, and what fraction is left?', [
      [<FBar key="a" d={4} shade={3} />, '4 equal parts, so each is a quarter.'],
      ['She used 3 of the 4 parts: 3/4', 'Count the parts used.'],
      ['Left: 4 − 3 = 1 part, so 1/4', ''],
      ['Check: 3/4 and 1/4 make 4/4, the whole ribbon ✓', ''],
    ], 'She used 3/4. 1/4 is left.'),
    wo('hq-wo', 'Equal parts only', ['A pizza cut into 4 pieces of different sizes: each is 1/4', <Eq key="w">4 pieces → 1/4?</Eq>], ['Only 4 *equal* pieces are quarters', <FCircle key="r" d={4} shade={1} />], 'A fraction tells us about *equal* parts. Four unequal pieces are just four pieces, and none of them is a quarter.'),
    rem('hq-rem', 'Halves and quarters', [
      ['fraction', 'a part of a whole cut into equal parts'],
      ['1/2', 'one of 2 equal parts'],
      ['1/4', 'one of 4 equal parts'],
      ['equal', 'the same amount, even if a different shape'],
      ['more parts', 'each part is smaller'],
    ]),
    chk('hq-chk', [
      ['A cake is cut into 4 equal parts. Hana eats 1 part. What fraction did she eat?', '1/4'],
      ['How many halves make a whole?', '2'],
      ['What fraction is shaded?', '1/2', '', <FBar key="k167-190" d={2} shade={1} w={16} />],
      ['Which is bigger, 1/2 or 1/4?', '1/2', 'Cutting into more parts makes each part smaller.'],
      ['A cake is cut into 4 equal parts and 3 are eaten. What fraction is left?', '1/4', '4 parts take away 3 parts leaves 1 part out of 4.'],
    ]),
  ],
  'tb2b-c11-more': [
    ex('fm-what', 'Numerator and denominator', [
      ['3/5 is read *three-fifths*.', <FBar key="a" d={5} shade={3} />],
      ['The *bottom* number, the *denominator*, tells how many *equal parts* the whole is cut into: 5.', <FBar key="b" d={5} shade={0} label />],
      ['The *top* number, the *numerator*, tells how many of those parts we *count*: 3 are shaded.', <FBar key="c" d={5} shade={3} label />],
      ['So the bottom names the size of the piece, and the top counts the pieces. Same idea as “3 tens”: a size and a count.', <Word key="d" colour="#3d7be0">count · size</Word>],
      ['3/5 of the bar is shaded. *2/5* is not. Together they make *5/5 = 1 whole*.', <Row key="e"><FBar d={5} shade={3} w={18} /><Cap>3/5 + 2/5 = 5/5</Cap></Row>],
      ['Fraction words: halves, thirds, quarters, fifths, sixths, sevenths, eighths, ninths, tenths, twelfths.', <Table key="f" head={['fraction', 'say']} rows={[['1/3', 'one-third'], ['2/6', 'two-sixths'], ['5/8', 'five-eighths']]} />],
    ], {
      notes: [
        '“The bottom names the piece, the top counts them” is the sentence to repeat. It makes 3/5 behave like 3 apples, which is exactly how adding fractions will work.',
        'Practise reading fractions aloud. Children who say “three over five” never build a feeling for size; “three-fifths” carries the meaning.',
      ],
      ask: ['In 4/9, what is the 9 telling us? And the 4?', 'What fraction of this bar is *not* shaded?', 'Read these aloud: 2/3, 5/8, 7/10.'],
    }),
    wk('fm-wk', 'Name the fraction', 'A chocolate bar has 8 equal pieces. Kavya ate 3 pieces. What fraction did she eat? What fraction is left?', [
      [<FBar key="a" d={8} shade={3} />, 'Cut into 8 equal parts: eighths.'],
      ['She ate 3 of 8 equal parts: 3/8', 'Numerator 3, denominator 8.'],
      ['Left: 8 − 3 = 5 parts, so 5/8', ''],
      ['Check: 3/8 + 5/8 = 8/8 = 1 whole bar ✓', ''],
    ], 'She ate 3/8. 5/8 is left.'),
    wk('fm-wk2', 'Working back from the fraction', 'A jug is cut into 6 equal marks. The water reaches 4 marks. What fraction is full, and what fraction is empty?', [
      [<FBar key="a" d={6} shade={4} />, '6 equal parts, so sixths.'],
      ['Full: 4 of 6 parts, so 4/6', ''],
      ['Empty: 6 − 4 = 2 parts, so 2/6', ''],
      ['Check: 4/6 + 2/6 = 6/6 ✓', 'The two fractions must make the whole jug.'],
    ], '4/6 is full and 2/6 is empty.'),
    wo('fm-wo', 'The denominator counts all the parts', ['3 shaded, 2 not shaded: 3/2', <FBar key="w" d={5} shade={3} w={18} />], ['3 shaded out of 5 parts: 3/5', <FBar key="r" d={5} shade={3} w={18} />], 'The bottom number is the number of parts in the *whole*, not the parts left over. Count every part, shaded or not.'),
    rem('fm-rem', 'Naming fractions', [
      ['denominator', 'the bottom: how many equal parts in the whole'],
      ['numerator', 'the top: how many parts we count'],
      ['say it', '3/5 is three-fifths, not three over five'],
      ['whole', '5/5 = 1'],
    ]),
    chk('fm-chk', [
      ['What fraction is shaded?', '2/6', '6 equal parts, 2 shaded.', <FCircle key="k183-83" d={6} shade={2} />],
      ['In 4/7, what is the denominator?', '7'],
      ['Show 5/8. What fraction is not shaded?', '3/8', '', <FBar key="k183-210" d={8} shade={5} />],
      ['Write the fraction for seven-tenths.', '7/10'],
      ['A bar shows 3/4 shaded. How many equal parts has it, and how many are shaded?', '4 parts, 3 shaded'],
    ]),
  ],
  'tb2b-c11-compare': [
    ex('fc-how', 'Comparing fractions', [
      ['*Same denominator*: the parts are the same size, so more parts is more. *3/5 > 2/5*.', <Col key="a"><FBar d={5} shade={3} name="3/5" /><FBar d={5} shade={2} colour="#3d7be0" name="2/5" /></Col>],
      ['That is just counting: 3 fifths beats 2 fifths, exactly as 3 apples beat 2 apples.', <Eq key="b">3 fifths &gt; 2 fifths</Eq>],
      ['*Same numerator*: the more parts the whole is cut into, the *smaller* each part. *1/2 > 1/4 > 1/8*.', <Col key="c"><FBar d={2} shade={1} name="1/2" /><FBar d={4} shade={1} colour="#3d7be0" name="1/4" /><FBar d={8} shade={1} colour="#45b864" name="1/8" /></Col>],
      ['The same holds for any equal numerators: *2/3 > 2/5*, because thirds are bigger pieces than fifths.', <Col key="d"><FBar d={3} shade={2} name="2/3" /><FBar d={5} shade={2} colour="#3d7be0" name="2/5" /></Col>],
      ['Bars of the *same length* make this easy to see, so always draw them the same length.', <Word key="e">same whole · same size bars</Word>],
      ['And always compare parts of the *same* whole. Half a small cake is not half a big one.', <Row key="f"><FCircle d={2} shade={1} size={0.7} /><FCircle d={2} shade={1} size={1.3} /></Row>],
    ], {
      notes: [
        'Keep the two cases apart on the board: same bottom, and same top. Children who meet them mixed together memorise nothing useful.',
        'The “same whole” point matters. A half of a biscuit and a half of a cake are both halves, but not the same amount, and comparing them is meaningless.',
      ],
      ask: ['Which is bigger, 4/7 or 5/7? How do you know without drawing?', 'Which is bigger, 1/5 or 1/9? Why is that the opposite of what the numbers look like?'],
    }),
    tw('fc-tw', 'Two ways to decide which is bigger', 'Which is bigger, 2/3 or 2/5?',
      ['Think about the size of one piece', [<Cap key="a1">Thirds are bigger pieces than fifths.</Cap>, <Cap key="a2">Two of a bigger piece is more.</Cap>, <Eq key="a3">2/3 &gt; 2/5</Eq>], <FBar key="as" d={3} shade={2} w={18} />],
      ['Draw two bars of the same length', [<Cap key="b1">Draw and shade both.</Cap>, <Cap key="b2">Look at which shaded part is longer.</Cap>, <Eq key="b3">2/3 &gt; 2/5</Eq>], <FBar key="bs" d={5} shade={2} w={18} colour="#3d7be0" />],
      'Reasoning about piece size is quicker, and it is the thinking we want. Drawing is the way to settle it when the fractions are close, or to convince someone who disagrees.'),
    wo('fc-wo', 'A bigger denominator is not a bigger part', ['1/8 > 1/4 because 8 > 4', <FBar key="w" d={8} shade={1} w={18} />], ['1/4 > 1/8: quarters are bigger than eighths', <FBar key="r" d={4} shade={1} w={18} />], 'Cutting into more parts makes each part *smaller*. The bottom number counts the sharers, and more sharers means less each.'),
    rem('fc-rem', 'Comparing fractions', [
      ['same bottom', 'compare the tops: 4/7 > 3/7'],
      ['same top', 'the smaller bottom is bigger: 1/3 > 1/6'],
      ['draw', 'bars of the same length, one above the other'],
      ['same whole', 'only compare parts of the same thing'],
    ]),
    chk('fc-chk', [
      ['Which is greater: 5/9 or 7/9?', '7/9'],
      ['Which is smaller: 1/3 or 1/10?', '1/10', 'Tenths are smaller pieces than thirds.'],
      ['Order from smallest: 1/2, 1/6, 1/4', '1/6, 1/4, 1/2'],
      ['Which is greater: 3/4 or 3/8?', '3/4', 'Same top; quarters are bigger pieces than eighths.'],
      ['Is 1/2 of a small cake the same as 1/2 of a big cake? Why?', 'No: the wholes are different sizes.'],
    ]),
  ],
  'tb2b-c11-addsub': [
    ex('fas-how', 'Adding and subtracting fractions', [
      ['1/5 + 2/5: we are adding *fifths*. 1 fifth and 2 fifths make *3 fifths*.', <FBar key="a" d={5} shade={3} />],
      ['Add the *numerators*. The denominator stays the same, because the pieces have not changed size.', <Eq key="b">1/5 + 2/5 = 3/5</Eq>],
      ['Think of the bottom number as the *name* of the piece. Adding 1 fifth and 2 fifths is like adding 1 cat and 2 cats.', <Word key="c" colour="#3d7be0">same name, just count</Word>],
      ['Subtract the same way: 5/6 − 2/6 = *3/6*.', <FBar key="d" d={6} shade={3} />],
      ['A whole can be written as a fraction: 1 = 6/6. So *1 − 2/6 = 6/6 − 2/6 = 4/6*.', <Col key="e"><FBar d={6} shade={4} /><Eq>1 − 2/6 = 4/6</Eq></Col>],
      ['Fractions that make a whole: 3/8 + 5/8 = *8/8 = 1*. Spotting these pairs makes the sums quick.', <FBar key="f" d={8} shade={8} />],
    ], {
      notes: [
        'Say “3 fifths”, not “three over five”, all the way through. The language does the teaching: nobody adds the names of the pieces.',
        'Rewriting 1 as 6/6 is the key move for subtracting from a whole. Practise it on its own: 1 = 3/3 = 4/4 = 10/10.',
      ],
      ask: ['Why does the bottom number stay the same?', 'How would you write 1 as eighths?', 'What goes with 3/8 to make a whole?'],
    }),
    exWhy('fas-why', 'Why the bottom number does not change', [
      ['The denominator tells you *what size the pieces are*.', <FBar key="a" d={5} shade={0} label />],
      ['When we add 1/5 and 2/5, we do not cut anything new. The pieces are the same as before.', <FBar key="b" d={5} shade={3} />],
      ['Only the *number of pieces* has changed, so only the top number changes.', <Eq key="c">1 + 2 = 3 fifths</Eq>],
      ['If the bottom changed too, the pieces would have changed size, which nobody did.', <Word key="d" colour="#e8423f">3/10 would be smaller pieces!</Word>],
      ['That is why 1/5 + 2/5 = 3/5 and never 3/10.', <Eq key="e">1/5 + 2/5 = 3/5</Eq>],
    ], { notes: ['Hold up five equal strips. Add two to one and ask whether the strips got thinner. They did not, so the denominator cannot change.'] }),
    wk('fas-wk', 'A fraction story', 'Elena ate 2/8 of a pie. Omar ate 3/8 of it. What fraction of the pie was left?', [
      [<FBar key="a" d={8} shade={5} />, 'The whole pie is 8/8.'],
      ['2/8 + 3/8 = 5/8', 'Step 1: the fraction eaten.'],
      ['1 − 5/8 = 8/8 − 5/8 = 3/8', 'Step 2: write the whole as eighths, then subtract.'],
      ['Check: 5/8 + 3/8 = 8/8 ✓', ''],
    ], '3/8 of the pie was left.'),
    wk('fas-wk2', 'Finding the missing fraction', 'A ribbon is cut into 10 equal parts. Lina uses 3/10 and Sam uses some. 2/10 is left. What fraction did Sam use?', [
      [<FBar key="a" d={10} shade={3} />, 'Draw the whole in tenths and mark Lina’s part.'],
      ['1 = 10/10', 'Step 1: write the whole in tenths.'],
      ['3/10 + 2/10 = 5/10', 'Step 2: Lina’s part and the part left.'],
      ['10/10 − 5/10 = 5/10', 'Step 3: what is left over is Sam’s.'],
    ], 'Sam used 5/10 of the ribbon.'),
    wo('fas-wo', 'Do not add the denominators', ['1/5 + 2/5 = 3/10', <Eq key="w">3/10?</Eq>], ['1/5 + 2/5 = 3/5', <FBar key="r" d={5} shade={3} w={18} />], 'The pieces are still fifths. We are counting how many fifths, so only the top number changes. Notice too that 3/10 is *smaller* than 2/5, and adding cannot make the answer smaller.'),
    rem('fas-rem', 'Fractions', [
      ['equal parts', 'a fraction needs equal parts'],
      ['numerator', 'how many parts we count'],
      ['denominator', 'how many parts in the whole'],
      ['add/subtract', 'tops only; the bottom stays the same'],
      ['1 whole', 'write it as 4/4, 6/6, 10/10 to subtract'],
    ]),
    chk('fas-chk', [
      ['2/7 + 4/7 = ?', '6/7'],
      ['9/10 − 4/10 = ?', '5/10'],
      ['1 − 3/4 = ?', '1/4', '1 = 4/4.'],
      ['What must be added to 5/9 to make a whole?', '4/9', '9/9 − 5/9 = 4/9.'],
      ['Jo ate 1/6 of a pie and Ada ate 3/6. What fraction is left?', '2/6', '1/6 + 3/6 = 4/6; 6/6 − 4/6 = 2/6.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 12: volume
  'tb2b-c12-volume': [
    ex('v-what', 'What is volume?', [
      ['*Volume* is the amount of liquid a container holds.', <Container key="a" v={{ name: 'jug', shape: 'flask', fill: 0.7 }} />],
      ['We cannot compare two odd-shaped containers by looking. So we *pour* each into the same-sized cups and count them.', <Row key="b"><Container v={{ name: 'teapot', shape: 'teapot', fill: 0.8 }} size={5} /><Cap>= 6 cups</Cap></Row>],
      ['The vase fills 4 cups. The teapot fills 6 cups. The teapot holds *more*, by *2 cups*.', <Row key="c"><Container v={{ name: 'vase · 4 cups', shape: 'vase', fill: 0.8 }} size={5} /><Container v={{ name: 'teapot · 6 cups', shape: 'teapot', fill: 0.8 }} size={5} /></Row>],
      ['The cup has become our *unit*. Counting units is how we measured length and mass too.', <Word key="d" colour="#3d7be0">choose a unit · count it</Word>],
      ['A *taller* container does not always hold more: a tall thin vase can lose to a short wide one.', <Row key="e"><Container v={{ name: 'tall vase', shape: 'vase', fill: 0.9 }} size={6} /><Container v={{ name: 'wide barrel', shape: 'barrel', fill: 0.9 }} size={6} /></Row>],
      ['The cups must be the *same size*, or the counts tell us nothing at all.', <Word key="f">same unit, then count</Word>],
    ], {
      notes: [
        'Do this with water if you can. The surprise of a short wide jug beating a tall thin one is worth far more than being told.',
        'Keep tying volume back to length and mass: choose a unit, then count. Children should hear the same sentence in all three measurement topics.',
      ],
      ask: ['Which do you think holds more? Let us pour and find out.', 'Why must the cups be the same size?', 'Were you surprised? What fooled you?'],
    }),
    exReal('v-real', 'Volume at home', [
      ['Cartons of milk, bottles of water, tins of paint, petrol in a car: all sold by volume.', <Container key="a" v={{ name: 'carton', shape: 'tank', fill: 0.8 }} size={5} />],
      ['Recipes measure in cups and spoons, which are units of volume chosen for the kitchen.', <Word key="b">2 cups of rice</Word>],
      ['A fish tank, a watering can, a swimming pool: the same idea at very different sizes.', <Table key="c" head={['thing', 'about']} rows={[['watering can', '5 ℓ'], ['fish tank', '40 ℓ'], ['pool', '50 000 ℓ']]} />],
      ['Nobody counts the drops. We choose a sensible unit for the size of the job.', <Word key="d" colour="#3d7be0">choose a sensible unit</Word>],
      ['That is why a medicine spoon, a cup and a litre bottle all exist.', <Row key="e"><Container v={{ name: 'spoon', shape: 'flask', fill: 0.4 }} size={4} /><Container v={{ name: 'bottle', shape: 'tank', fill: 0.9 }} size={5} /></Row>],
    ], { scene: 'kitchen', ask: ['What in your kitchen is measured in litres? What is measured in spoons?'] }),
    wk('v-wk', 'Comparing by pouring', 'A kettle fills 7 equal cups. A flask fills 4 of the same cups. How much more does the kettle hold? How much do they hold together?', [
      [<Row key="a"><Container v={{ name: 'kettle · 7', shape: 'teapot', fill: 0.9 }} size={5} /><Container v={{ name: 'flask · 4', shape: 'flask', fill: 0.9 }} size={5} /></Row>, 'Same cups, so the counts can be compared.'],
      ['7 − 4 = 3', 'The kettle holds 3 cups more.'],
      ['7 + 4 = 11', 'Together they hold 11 cups.'],
    ], 'The kettle holds 3 cups more; together, 11 cups.'),
    wo('v-wo', 'Same-sized cups only', ['Jug A filled 6 small cups, jug B filled 5 big mugs, so A holds more', <Eq key="w">6 &gt; 5?</Eq>], ['Use the same cup for both, then compare', <Eq key="r">same unit first</Eq>], 'Six small cups can easily be less than five big mugs. Counts can only be compared when the unit is the same.'),
    rem('v-rem0', 'Volume by counting', [
      ['volume', 'how much a container holds'],
      ['pour and count', 'use same-sized cups as the unit'],
      ['taller', 'does not always mean more'],
      ['compare', 'subtract to find how much more'],
    ]),
    chk('v-chk', [
      ['Jug A fills 8 glasses. Jug B fills 5 glasses. Which holds more? By how many?', 'Jug A, by 3 glasses'],
      ['Why must the glasses be the same size?', 'So that each glass stands for the same amount.'],
      ['A pot fills 9 cups and a flask fills 9 cups. What can you say?', 'They hold the same volume.'],
      ['A tall thin bottle fills 3 cups. A short wide one fills 5. Which holds more?', 'the short wide one', 'Height does not decide volume.'],
    ]),
  ],
  'tb2b-c12-litres': [
    ex('l-what', 'Litres', [
      ['Counting cups works, but everybody’s cup is a different size. So we agree on one unit: the *litre*, written *ℓ*.', <Container key="a" v={{ name: '1 ℓ', shape: 'flask', fill: 1 }} />],
      ['A big carton of milk holds about 1 ℓ. Hold one, and remember how much that is.', <Container key="b" v={{ name: 'about 1 ℓ', shape: 'tank', fill: 0.9 }} size={5} />],
      ['A *measuring beaker* has marks. Read the mark at the *top of the liquid*, with your eye level with it.', <Container key="c" v={{ name: '3 ℓ', shape: 'tank', fill: 0.6 }} />],
      ['If the beaker shows 0, 1, 2, 3, 4, 5 ℓ and the water reaches 3, it holds *3 ℓ*.', <Eq key="d">3 ℓ</Eq>],
      ['Between two marks? Say which mark it is *nearer* to, and say “about”.', <Word key="e">about 2 ℓ</Word>],
      ['Things measured in litres: a bucket (about 10 ℓ), a fish tank (about 40 ℓ), a bathtub (about 150 ℓ).', <Table key="f" head={['thing', 'about']} rows={[['bucket', '10 ℓ'], ['fish tank', '40 ℓ'], ['bathtub', '150 ℓ']]} />],
    ], {
      notes: [
        'Pass round a one-litre bottle so the unit has a feel. Estimation is impossible without a remembered benchmark.',
        'Estimate before measuring, every time, then compare. Being wrong and seeing why is the whole point of estimating.',
      ],
      ask: ['Is a teacup more or less than a litre?', 'About how many litres in a bucket?', 'Estimate this jug, then let us measure it.'],
    }),
    wo('l-wo', 'Read at eye level, at the top of the water', ['Read the bottom of the beaker', <Eq key="w">0 ℓ?</Eq>], ['Read where the water reaches', <Eq key="r">3 ℓ</Eq>], 'The volume is the mark that the *top* of the liquid reaches. Looking from above or below the mark gives the wrong reading.'),
    rem('l-rem', 'Litres', [
      ['litre (ℓ)', 'the unit for larger volumes'],
      ['about 1 ℓ', 'a big carton of milk'],
      ['reading', 'eye level, at the top of the liquid'],
      ['between marks', 'say which mark it is nearer to'],
    ]),
    chk('l-chk', [
      ['Does a cup hold more or less than 1 ℓ?', 'less'],
      ['Write 7 litres with the symbol.', '7 ℓ'],
      ['About how many litres does a bathtub hold: 2, 15 or 150?', '150'],
      ['Water sits just above the 4 ℓ mark. What do you write?', 'about 4 ℓ'],
    ]),
  ],
  'tb2b-c12-compare': [
    ex('vc-how', 'Comparing volumes in litres', [
      ['Once both volumes are in litres, just compare the numbers: 12 ℓ > 8 ℓ.', <Row key="a"><Container v={{ name: '12 ℓ', shape: 'barrel', fill: 0.8 }} size={5} /><Container v={{ name: '8 ℓ', shape: 'tank', fill: 0.5 }} size={5} /></Row>],
      ['*How much more?* Subtract: 12 ℓ − 8 ℓ = *4 ℓ*.', <Eq key="b">12 ℓ − 8 ℓ = 4 ℓ</Eq>],
      ['*How much in all?* Add. The unit stays on the answer either way.', <Eq key="c">12 ℓ + 8 ℓ = 20 ℓ</Eq>],
      ['To *order*, write the volumes from the least to the most, or the most to the least. Read the question to see which.', <Eq key="d">5 ℓ, 8 ℓ, 12 ℓ</Eq>],
      ['A bar drawing helps with “how much more”, exactly as it did with numbers and money.', <BarModel key="e" unit="ℓ" rows={[{ name: 'barrel', parts: [{ v: 8, label: '8' }, { v: 4, label: '?', tone: 3 }] }, { name: 'tank', parts: [{ v: 8, label: '8', tone: 1 }] }]} />],
    ], {
      notes: ['Insist on the unit in every answer. “4” is not a volume; “4 ℓ” is.'],
      ask: ['Which holds more, and how much more?', 'What would the bar drawing look like?'],
    }),
    chk('vc-chk', [
      ['Which holds more: 15 ℓ or 51 ℓ?', '51 ℓ'],
      ['A tank holds 30 ℓ. A pail holds 9 ℓ. How much more does the tank hold?', '21 ℓ'],
      ['Order from the most: 6 ℓ, 16 ℓ, 10 ℓ', '16 ℓ, 10 ℓ, 6 ℓ'],
      ['Two buckets hold 14 ℓ and 9 ℓ. How much do they hold together?', '23 ℓ'],
    ]),
  ],
  'tb2b-c12-wordas': [
    ex('vas-how', 'Volume word problems', [
      ['Volume problems are the same problems as before, with ℓ on the end of every number.', <Word key="a">read → draw → decide → calculate → check</Word>],
      ['Water *added* makes the bar longer. Water *used* makes it shorter.', <BarModel key="b" unit="ℓ" rows={[{ parts: [{ v: 245, label: '245 ℓ' }, { v: 38, label: '+38 ℓ', tone: 1 }] }]} total={{ v: '?' }} />],
      ['Follow the story in order, one step at a time, and label each answer.', <Word key="c">245 ℓ → add 38 ℓ → use 120 ℓ → ?</Word>],
      ['Keep the unit in *every* line of working, not only at the end.', <Col key="d"><Eq>245 ℓ + 38 ℓ = 283 ℓ</Eq><Eq>283 ℓ − 120 ℓ = 163 ℓ</Eq></Col>],
      ['Then check by sense: is the answer less than the tank could hold?', <Word key="e" colour="#3d7be0">does it make sense?</Word>],
    ], { notes: ['Children who drop the unit mid-working often lose track of what their numbers mean. Make the unit part of the number, not a decoration on the answer.'] }),
    wk('vas-wk', 'Volume: add and subtract', 'A tank had 245 ℓ of water. Isaac added 38 ℓ. Then 120 ℓ was used. How much water is in the tank now?', [
      [<BarModel key="a" unit="ℓ" rows={[{ parts: [{ v: 245, label: '245 ℓ' }, { v: 38, label: '38 ℓ', tone: 1 }] }]} total={{ v: '?' }} />, 'Draw the story.'],
      ['245 ℓ + 38 ℓ = 283 ℓ', 'Step 1: after adding.'],
      ['283 ℓ − 120 ℓ = 163 ℓ', 'Step 2: after using.'],
      ['Check: 163 ℓ + 120 ℓ − 38 ℓ = 245 ℓ ✓', 'Undo both steps to get back to the start.'],
    ], 'There are 163 ℓ of water now.'),
    wo('vas-wo', 'Keep the unit', ['245 + 38 = 283', <Eq key="w">283</Eq>], ['245 ℓ + 38 ℓ = 283 ℓ', <Eq key="r">283 ℓ</Eq>], 'Always write the unit, so the answer says *what* it measures. 283 could be anything; 283 ℓ is a volume of water.'),
    chk('vas-chk', [
      ['A pail has 7 ℓ. Mira pours in 5 ℓ more. How much now?', '12 ℓ'],
      ['A bottle has 20 ℓ. 13 ℓ is used. How much is left?', '7 ℓ'],
      ['A tank holds 150 ℓ. 68 ℓ is used, then 25 ℓ is added. How much is in it?', '107 ℓ', '150 − 68 = 82; 82 + 25 = 107.'],
      ['Two drums hold 46 ℓ in all. One holds 19 ℓ. How much is in the other?', '27 ℓ'],
    ]),
  ],
  'tb2b-c12-wordmd': [
    ex('vmd-how', 'Volume: equal containers', [
      ['*Equal* containers multiply: 4 pails of 5 ℓ each hold 4 × 5 = *20 ℓ*.', <Groups key="a" g={4} each={5} />],
      ['Pouring *equally* into containers divides: 20 ℓ into 2 tanks gives 20 ÷ 2 = *10 ℓ* each.', <BarModel key="b" unit="ℓ" rows={[{ parts: [{ v: 10, label: '?' }, { v: 10, label: '?' }] }]} total={{ v: 20 }} />],
      ['*How many containers?* also divides: 24 ℓ into 4 ℓ bottles gives 24 ÷ 4 = *6 bottles*.', <Eq key="c">24 ℓ ÷ 4 ℓ = 6</Eq>],
      ['Watch the unit of the *answer*: litres each, or a number of bottles?', <Word key="d" colour="#3d7be0">ℓ each, or how many?</Word>],
      ['Two-step volume problems work the same way: multiply, then share.', <Col key="e"><Eq>4 × 5 ℓ = 20 ℓ</Eq><Eq>20 ℓ ÷ 2 = 10 ℓ</Eq></Col>],
    ], { ask: ['Will the answer be in litres, or a number of bottles?'] }),
    wk('vmd-wk', 'Volume: multiply and divide', '4 pails each hold 5 ℓ. All the water is poured equally into 2 tanks. How much is in each tank?', [
      [<Groups key="a" g={4} each={5} />, '4 equal pails.'],
      ['4 × 5 ℓ = 20 ℓ', 'Step 1: equal pails, so multiply.'],
      ['20 ℓ ÷ 2 = 10 ℓ', 'Step 2: shared equally, so divide.'],
      ['Check: 10 ℓ + 10 ℓ = 20 ℓ ✓', ''],
    ], 'Each tank has 10 ℓ.'),
    chk('vmd-chk', [
      ['3 jugs hold 4 ℓ each. How much in all?', '12 ℓ'],
      ['18 ℓ of juice is poured into 3 equal bottles. How much in each?', '6 ℓ'],
      ['24 ℓ fills bottles of 4 ℓ. How many bottles?', '6', 'The answer counts bottles, not litres.'],
      ['5 pails of 6 ℓ are poured equally into 3 tanks. How much in each tank?', '10 ℓ', '5 × 6 = 30; 30 ÷ 3 = 10.'],
    ]),
    rem('v-rem', 'Volume', [
      ['volume', 'how much a container holds'],
      ['litre (ℓ)', 'the unit for larger volumes'],
      ['compare', 'same units, then compare the numbers'],
      ['multiply', 'equal containers'],
      ['divide', 'equal shares, or how many containers'],
      ['word problems', 'draw a bar and keep the unit'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 13: graphs
  'tb2b-c13-making': [
    ex('pg-key', 'Picture graphs with a key', [
      ['A *picture graph* uses one picture for each thing counted, so the longest row is easy to spot.', <PicGraph key="a" title="Favourite sea animal" rows={[['dolphin', 4], ['whale', 2], ['octopus', 3]]} icon="dolphin" />],
      ['When the numbers are large, drawing one picture each takes all day. So one picture can stand for *more than one*.', <PicGraph key="b" title="Favourite sea animal" rows={[['dolphin', 8], ['whale', 4], ['octopus', 6]]} icon="dolphin" per={2} unit="vote" />],
      ['The *key* tells us how many each picture stands for. Read the key *before* anything else.', <Word key="c" colour="#e8423f">read the key first</Word>],
      ['With *each picture = 2 votes*: dolphin has 4 pictures, so 4 × 2 = *8 votes*.', <PicGraph key="d" title="Favourite sea animal" rows={[['dolphin', 8], ['whale', 4], ['octopus', 6]]} icon="dolphin" per={2} unit="vote" hi={0} />],
      ['Going the other way is division: 6 votes with a key of 2 needs 6 ÷ 2 = *3 pictures*.', <Eq key="e">6 ÷ 2 = 3 pictures</Eq>],
      ['Then answer the questions with the numbers: *most*, *fewest*, *how many more*, *total*.', <Table key="f" head={['animal', 'pictures', 'votes']} rows={[['dolphin', 4, 8], ['whale', 2, 4], ['octopus', 3, 6]]} />],
    ], {
      notes: [
        'This is the tables work doing a real job. A key of 2, 5 or 10 turns graph reading into multiplying, and drawing a graph into dividing.',
        'Make children write the votes column themselves before answering any question. Almost every mistake comes from reading pictures as votes.',
      ],
      ask: ['What does one picture stand for here?', 'How many votes has the octopus? How did you work it out?', 'How many pictures would 14 votes need?'],
    }),
    exReal('pg-real', 'Graphs that tell you something', [
      ['A graph is worth drawing only if it answers a question somebody actually asked.', <Word key="a">Which fruit should the shop order most of?</Word>],
      ['Favourite fruit in our class, birds seen in the park, books read this month.', <PicGraph key="b" title="Books read" rows={[['Mon', 10], ['Tue', 6], ['Wed', 14]]} icon="book" per={2} unit="book" />],
      ['The picture makes the comparison instant: the longest row wins, with no counting at all.', <Word key="c" colour="#3d7be0">longest row wins</Word>],
      ['But the exact numbers still need the key, so both parts matter.', <Eq key="d">pictures × key = how many</Eq>],
      ['Collect, count, draw, then *say what it tells you*. That last step is the point of a graph.', <Word key="e">so what does it show?</Word>],
    ], { scene: 'class', notes: ['Collect a real set of class data this week and let the children choose the key. A key that makes a row 30 pictures long teaches its own lesson.'], ask: ['What question could this graph answer?', 'What key would you choose, and why?'] }),
    wk('pg-wk', 'Reading a graph with a key', 'Each picture stands for 5 books. Theo has 3 pictures, Mina has 6 pictures. (a) How many books has Mina? (b) How many more than Theo?', [
      [<PicGraph key="a" title="Books read" rows={[['Theo', 15], ['Mina', 30]]} icon="book" per={5} unit="book" />, 'Key: each picture = 5 books.'],
      ['Theo: 3 × 5 = 15 books', 'Turn pictures into books first.'],
      ['(a) Mina: 6 × 5 = 30 books', ''],
      ['(b) 30 − 15 = 15 books more', 'Compare the *books*, not the pictures.'],
    ], '(a) 30 books  (b) 15 books more'),
    wo('pg-wo', 'Read the key first', ['dolphin: 4 pictures = 4 votes', <Eq key="w">4 votes?</Eq>], ['dolphin: 4 pictures × 2 = 8 votes', <Eq key="r">8 votes</Eq>], 'Each picture stands for 2 votes, so we multiply by 2. Without the key, a picture graph cannot be read at all.'),
    rem('pg-rem', 'Picture graphs', [
      ['picture graph', 'pictures show how many'],
      ['key', 'how many each picture stands for'],
      ['pictures → number', 'multiply by the key'],
      ['number → pictures', 'divide by the key'],
      ['questions', 'most, fewest, how many more, total'],
    ]),
    chk('pg-chk', [
      ['Each picture stands for 5 books. Theo has 3 pictures. How many books?', '15'],
      ['Each picture stands for 2 votes. Whale has 4 votes. How many pictures?', '2', '4 ÷ 2 = 2.'],
      ['Each picture stands for 10 children. A row has 4 pictures. How many children?', '40'],
      ['Key: 1 picture = 5 votes. Cat has 4 pictures, dog has 7. How many more voted dog?', '15', '35 − 20 = 15.'],
      ['Why does a picture graph need a key?', 'Because one picture may stand for more than one thing.'],
    ]),
  ],
  'tb2b-c13-tally': [
    ex('t-how', 'Tally marks', [
      ['When things happen one after another, we cannot stop and count each time. We make a *tally mark* instead.', <Row key="a"><Tally n={1} /><Tally n={2} /><Tally n={3} /><Tally n={4} /></Row>],
      ['The *5th* mark crosses the other four, making a *bundle of 5*.', <Row key="b"><Tally n={5} size={1.4} /><Cap>= 5</Cap></Row>],
      ['Why five? Because counting in fives is quick, and a bundle is easy to see at a glance.', <Word key="c" colour="#3d7be0">bundles, like tens and hundreds</Word>],
      ['Count the bundles in fives, then count on the ones: 5, 10, 11, 12, *13*.', <Row key="d"><Tally n={13} size={1.2} /><Cap>= 13</Cap></Row>],
      ['A *tally chart* lists each kind with its tally and its total.', <TallyChart key="e" title="Birds seen in the park" rows={[{ label: 'owl', n: 7, sprite: 'owl' }, { label: 'parrot', n: 12, sprite: 'parrot' }, { label: 'butterfly', n: 9, sprite: 'butterfly' }]} />],
      ['The totals can then become a picture graph, so tallying is how a graph begins.', <PicGraph key="f" title="Birds seen" rows={[['owl', 7], ['parrot', 12], ['butterfly', 9]]} icon="owl" />],
    ], {
      notes: [
        'Tally a real stream of events: colours of cars from the window, or hands up for each lunch choice. The need for bundles becomes obvious once the marks pile up.',
        'Link the bundle of five to bundles of ten in place value. Grouping to count is one idea, met again and again.',
      ],
      ask: ['Why do we bundle in fives and not in threes?', 'Count this tally with me. Fives first.', 'How would you show 17?'],
    }),
    wk('t-wk', 'From tally to total', 'A class tallied its favourite fruit. Apple: 2 bundles and 3. Pear: 1 bundle and 4. How many chose each, and how many more chose apple?', [
      [<Row key="a"><Tally n={13} /><Tally n={9} /></Row>, 'Count each row in fives, then the ones.'],
      ['Apple: 5, 10, then 3 more = 13', ''],
      ['Pear: 5, then 4 more = 9', ''],
      ['13 − 9 = 4 more chose apple', ''],
    ], 'Apple 13, pear 9; 4 more chose apple.'),
    wo('t-wo', 'The fifth mark crosses', ['5 lines standing in a row', <svg key="w" viewBox="0 0 70 60" style={{ width: '4em' }}>{[0, 1, 2, 3, 4].map((i) => <line key={i} x1={6 + i * 12} y1={5} x2={6 + i * 12} y2={55} stroke="#1d2238" strokeWidth={4} />)}</svg>], ['4 lines, and the 5th crosses them', <Tally key="r" n={5} size={1.2} />], 'Crossing the fifth mark makes bundles of five, so we can count in fives instead of one by one. Five lines in a row are easy to miscount.'),
    rem('g-rem', 'Graphs', [
      ['tally', 'bundles of 5: four lines and a line across'],
      ['counting', 'fives for the bundles, then ones'],
      ['tally chart', 'each kind with its tally and total'],
      ['picture graph', 'pictures show how many'],
      ['key', 'how many each picture stands for'],
    ]),
    chk('t-chk', [
      ['How many tally marks are shown?', '16', '5, 10, 15, then 1 more.', <Tally key="k285-87" n={16} />],
      ['How do you show 8 in tally marks?', 'one bundle of 5 and 3 lines', '', <Tally key="k285-179" n={8} />],
      ['Why is the fifth mark drawn across the others?', 'To make a bundle of 5 that is easy to count'],
      ['A tally shows 3 bundles and 2 ones. What is the total?', '17', '5, 10, 15, then 2 more.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 14: shapes and patterns
  'tb2b-c14-patterns': [
    ex('sp-what', 'Shape patterns', [
      ['A *pattern* repeats. Find the part that repeats, the *core*, and the rest follows.', <Row key="a">{(['circle', 'square', 'circle', 'square', 'circle', 'square'] as const).map((k, i) => <ShapeSvg key={i} kind={k} size={3} />)}</Row>],
      ['Say the pattern out loud. Your ear will often find the core before your eyes do.', <Word key="b">circle, square, circle, square …</Word>],
      ['Patterns can change by *shape*, *size*, *colour*, or the way a shape *turns*.', <Row key="c">{[0, 90, 180, 270, 0, 90].map((r, i) => <ShapeSvg key={i} kind="half" rot={r} size={3} colour="#ff9a2e" />)}</Row>],
      ['Here only the size changes: big, small, big, small …', <Row key="d">{[4, 2.4, 4, 2.4, 4].map((s, i) => <ShapeSvg key={i} kind="triangle" size={s} colour="#45b864" />)}</Row>],
      ['Two things can change at once: shape *and* colour. Check each one separately.', <Row key="e">{(['#e8423f', '#3d7be0', '#e8423f', '#3d7be0'] as const).map((c, i) => <ShapeSvg key={i} kind={i % 2 ? 'square' : 'triangle'} size={3} colour={c} />)}</Row>],
      ['Then test your core: say it three times and see whether it matches the picture.', <Word key="f" colour="#3d7be0">test the core</Word>],
    ], {
      notes: [
        'Children often guess the next shape from the last one alone. Insist on naming the core and then testing it against the whole row.',
        'Patterns of turning are the hardest. Use a shape with one corner marked, or a hand, so the turn can be seen.',
      ],
      ask: ['What is the core of this pattern?', 'What is changing: shape, size, colour or turn?', 'Say the pattern aloud with me. What comes next?'],
    }),
    wk('sp-wk', 'What comes next?', 'circle, triangle, triangle, circle, triangle, triangle, circle, ?', [
      ['The core is: circle, triangle, triangle', 'Find where the first shape comes back.'],
      ['Test it: circle, triangle, triangle | circle, triangle, triangle | circle …', 'It matches the whole row.'],
      ['After the circle come two triangles.', ''],
    ], 'Next: triangle.'),
    tw('sp-tw', 'Two ways to find what comes next', 'square, circle, circle, square, circle, circle, square, ?',
      ['Find the core and repeat it', [<Cap key="a1">Core: square, circle, circle.</Cap>, <Cap key="a2">After a square come two circles.</Cap>, <Eq key="a3">circle</Eq>]],
      ['Count the positions in threes', [<Cap key="b1">The core is 3 long.</Cap>, <Cap key="b2">Squares sit at places 1, 4, 7.</Cap>, <Eq key="b3">place 8 is a circle</Eq>]],
      'Finding the core is the everyday way. Counting positions is better for a question like “what is the 20th shape?”, where repeating the core twenty times would take too long.'),
    wo('sp-wo', 'Look at the whole row, not the last shape', ['The last shape was a circle, so next is a square', <Eq key="w">circle → square?</Eq>], ['Core: circle, triangle, triangle, so next is a triangle', <Eq key="r">triangle</Eq>], 'One shape cannot tell you the pattern. Find the core, then see where in the core you have stopped.'),
    chk('sp-chk', [
      ['square, circle, circle, square, circle, circle, ? ', 'square'],
      ['A shape turns a quarter turn each time. How many turns until it looks the same again?', '4'],
      ['big, big, small, big, big, small, ?', 'big'],
      ['red triangle, blue square, red triangle, blue square, ?', 'red triangle'],
      ['The core is 3 shapes long. What is the 9th shape if the core is cube, cone, cone?', 'cone', 'Places 3, 6, 9 are all the last shape of the core.'],
    ]),
  ],
  'tb2b-c14-solids': [
    ex('so-names', '3-D shapes', [
      ['Flat shapes have length and width. *3-D shapes* (solids) also have depth: we can pick them up.', <Row key="a"><ShapeSvg kind="square" size={4} /><Cap>flat</Cap><Solid kind="cube" size={4} /><Cap>solid</Cap></Row>],
      ['A *cube* has 6 *square* faces, all exactly the same: a dice.', <Solid key="b" kind="cube" />],
      ['A *cuboid* is a box: 6 flat faces, and some or all of them are rectangles.', <Solid key="c" kind="cuboid" colour="#ffcf4a" />],
      ['A *cylinder* is a tin: two round flat faces and one curved face.', <Solid key="d" kind="cylinder" colour="#45b864" />],
      ['A *cone* is a party hat: one round flat face and a point. A *sphere* is a ball: one curved surface and nothing flat.', <Row key="e"><Solid kind="cone" colour="#ff9a2e" /><Solid kind="sphere" colour="#e8423f" /></Row>],
      ['Name a solid by its *faces*, not by what it is made of or how big it is.', <Word key="f" colour="#3d7be0">count the faces</Word>],
    ], {
      notes: [
        'Have the real solids, and real objects too: a dice, a cereal box, a tin, a ball, a party hat. Children should name solids by handling them.',
        'A cube is a special cuboid. Say it now, gently; it is the first taste of one shape being a special case of another.',
      ],
      ask: ['How many faces has a cube? What shape is each one?', 'Find something in this room shaped like a cylinder.', 'Is a cube a cuboid? Why might we say yes?'],
    }),
    exReal('so-real', 'Solids all around', [
      ['Tins, boxes, balls, funnels, pipes, dice: the five solids are everywhere once you look.', <Row key="a"><Solid kind="cylinder" colour="#45b864" size={4} /><Solid kind="cuboid" colour="#ffcf4a" size={4} /><Solid kind="sphere" colour="#e8423f" size={4} /></Row>],
      ['The shape is chosen for a *reason*. Boxes stack on a shelf and do not roll away.', <Solid key="b" kind="cuboid" colour="#ffcf4a" />],
      ['Tins roll along a ramp and stack on their flat ends, which is handy in a shop.', <Solid key="c" kind="cylinder" colour="#45b864" />],
      ['Balls roll every way, which is exactly what a game needs.', <Solid key="d" kind="sphere" colour="#e8423f" />],
      ['So shape and job go together: that is the real lesson of this chapter.', <Word key="e">shape fits the job</Word>],
    ], { scene: 'toyshop', ask: ['Why are most boxes cuboids and not spheres?', 'Why is a tin a cylinder?'] }),
    wo('so-wo', 'Cube or cuboid?', ['A box with rectangle faces is a cube', <Solid key="w" kind="cuboid" colour="#ffcf4a" size={10} />], ['A cube has all faces equal squares; that box is a cuboid', <Solid key="r" kind="cube" size={10} />], 'Every cube is a special cuboid, but a cuboid is only a cube when all six faces are equal squares.'),
    chk('so-chk', [
      ['A tin of beans is shaped like a …?', 'cylinder'],
      ['A football is shaped like a …?', 'sphere'],
      ['An ice cream cone is shaped like a …?', 'cone'],
      ['How many faces has a cuboid?', '6'],
      ['A solid has 6 equal square faces. What is it?', 'a cube'],
    ]),
  ],
  'tb2b-c14-know': [
    ex('sk-faces', 'Flat faces and curved faces', [
      ['A *flat face* lets a shape *stack* or *slide*. A *curved face* lets it *roll*.', <Row key="a"><Solid kind="cube" size={4} /><Solid kind="sphere" colour="#e8423f" size={4} /></Row>],
      ['Cube and cuboid have only flat faces. They *stack* and *slide*, and they do not roll at all.', <Row key="b"><Solid kind="cube" size={4} /><Solid kind="cuboid" colour="#ffcf4a" size={4} /></Row>],
      ['A sphere has only a curved surface. It *rolls* every way and cannot stack.', <Solid key="c" kind="sphere" colour="#e8423f" />],
      ['Cylinder and cone have flat *and* curved faces, so they can do both: a cylinder rolls on its side and stacks on its end.', <Row key="d"><Solid kind="cylinder" colour="#45b864" size={4} /><Solid kind="cone" colour="#ff9a2e" size={4} /></Row>],
      ['A cone rolls in a *circle*, because one end is wide and the other is a point.', <Solid key="e" kind="cone" colour="#ff9a2e" />],
      ['So what a solid can do is decided by its faces. Predict first, then test it.', <Word key="f" colour="#3d7be0">predict, then test</Word>],
    ], {
      notes: ['Let children test on a sloping board: predict which solids roll, slide or stack, then try. Record it in a table of ticks and crosses.'],
      ask: ['Which of these will roll? Predict before we try.', 'Why can a cylinder both roll and stack?', 'Why does a cone roll in a circle?'],
    }),
    rem('sk-rem', '3-D shapes', [
      ['cube', '6 equal square faces'],
      ['cuboid', '6 flat faces, a box'],
      ['cylinder', '2 flat, 1 curved'],
      ['cone', '1 flat, 1 curved, and a point'],
      ['sphere', 'all curved, nothing flat'],
      ['flat → stack', 'curved → roll'],
    ]),
    chk('sk-chk', [
      ['Which shapes can roll?', 'sphere, cylinder, cone'],
      ['Which shapes can stack with no curved faces?', 'cube, cuboid'],
      ['Can a cone stack on its point?', 'No: only on its flat face.'],
      ['Which solid can roll and also stack?', 'cylinder', 'It has flat ends and a curved side.'],
      ['Why does a sphere not stack?', 'It has no flat face to rest on.'],
    ]),
  ],
  'tb2b-c14-build': [
    ex('sb-count', 'Counting the shapes in a model', [
      ['A model can be built from many solids. Look at *each part* and name it.', <Row key="a"><Solid kind="cone" colour="#ff9a2e" size={3} /><Solid kind="cylinder" colour="#45b864" size={3} /><Solid kind="cube" size={3} /></Row>],
      ['Work in an order, top to bottom, so no part is missed and none is counted twice.', <Word key="b" colour="#3d7be0">top to bottom</Word>],
      ['Count each kind and *tally it* as you go.', <Table key="c" head={['shape', 'tally', 'how many']} rows={[['cube', '||', 2], ['cylinder', '|||', 3], ['cone', '|', 1]]} />],
      ['Check the total: 2 + 3 + 1 = *6* shapes in the model.', <Eq key="d">2 + 3 + 1 = 6</Eq>],
      ['Some parts hide behind others. If the model is symmetrical, think about what must be at the back.', <Arr key="e" r={2} c={3} size={0.7} />],
    ], { notes: ['Build the model with real solids, then take it apart to check the count. Hidden parts are the usual cause of a wrong total.'], ask: ['How will you make sure you do not count one twice?', 'Could any part be hidden?'] }),
    chk('sb-chk', [
      ['A rocket has 1 cone, 2 cylinders and 3 cubes. How many solids?', '6'],
      ['Which shape could be the top of a tower: a cone or a sphere?', 'a cone: it has a flat face to sit on'],
      ['A model has 4 cuboids and 3 cylinders. How many more cuboids than cylinders?', '1'],
    ]),
  ],
  'tb2b-c14-solidpat': [
    wk('sp3-wk', 'Patterns with solids', 'cube, cylinder, cylinder, cube, cylinder, cylinder, cube, ?, ?', [
      [<Row key="a">{(['cube', 'cylinder', 'cylinder', 'cube', 'cylinder', 'cylinder', 'cube'] as const).map((k, i) => <Solid key={i} kind={k} size={2.6} colour={k === 'cube' ? '#5ec8ff' : '#45b864'} />)}</Row>, 'Find the core.'],
      ['Core: cube, cylinder, cylinder', 'Three shapes, then it starts again.'],
      ['After the cube come two cylinders.', ''],
    ], 'cylinder, cylinder'),
    chk('sp3-chk', [
      ['sphere, cone, sphere, cone, ?', 'sphere'],
      ['cube, cube, cone, cube, cube, cone, ?', 'cube'],
      ['A pattern of solids repeats every 4. What is the 12th shape if the core is cube, cone, sphere, cone?', 'cone', '12 is a multiple of 4, so it is the last shape of the core.'],
    ]),
    rem('sh-rem', 'Patterns and solids', [
      ['core', 'the part that repeats'],
      ['changes', 'shape, size, colour, turn'],
      ['test', 'say the core three times and compare'],
      ['solids', 'cube, cuboid, cylinder, cone, sphere'],
    ]),
  ],
}
