import type { SlideDef } from './decks'
import { Cap, Col, Eq, Row, chk, ex, rem, wk, wo } from './teach'
import { FBar, FCircle, Groups, PicGraph, Table, Word } from './teach-vis'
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
      ['Some stories ask *two questions*: (a) and (b). Read the whole story first.', <Word key="a">Read → Draw → Solve (a) → Use (a) for (b)</Word>],
      ['A nursery has *352 cactus pots* and *187 fern pots*. (a) How many more cactus pots? (b) How many pots altogether?', <BarModel key="b" rows={[{ name: 'cactus', parts: [{ v: 352, label: '352' }] }, { name: 'fern', parts: [{ v: 187, label: '187', tone: 1 }] }]} />],
      ['(a) Compare the bars. The difference is the gap: 352 − 187 = *165*.', <BarModel key="c" rows={[{ name: 'cactus', parts: [{ v: 187, label: '187' }, { v: 165, label: '?', tone: 3 }] }, { name: 'fern', parts: [{ v: 187, label: '187', tone: 1 }] }]} />],
      ['(b) Altogether means *add* the two bars: 352 + 187 = *539*.', <BarModel key="d" rows={[{ parts: [{ v: 352, label: '352' }, { v: 187, label: '187', tone: 1 }] }]} total={{ v: '?' }} />],
      ['*Check* each answer: 187 + 165 = 352 ✓. 539 − 187 = 352 ✓.', <Col key="e"><Eq>187 + 165 = 352 ✓</Eq><Eq>539 − 187 = 352 ✓</Eq></Col>],
    ]),
    wk('w-wk', 'Using (a) to answer (b)', 'Nora has 245 stickers. Owen has 128 more stickers than Nora. (a) How many stickers does Owen have? (b) How many stickers do they have altogether?', [
      [<BarModel key="a" rows={[{ name: 'Nora', parts: [{ v: 245, label: '245' }] }, { name: 'Owen', parts: [{ v: 245, label: '245' }, { v: 128, label: '128', tone: 1 }] }]} />, 'Draw Owen’s bar longer by 128.'],
      ['(a) 245 + 128 = 373', '“More than” Nora: add to Nora’s number.'],
      ['(b) 245 + 373 = 618', 'Use the answer to (a): Nora’s stickers + Owen’s stickers.'],
    ], '(a) 373 stickers  (b) 618 stickers'),
    wo('w-wo', 'Read which bar the question asks about', ['Owen has 128 more. Altogether: 245 + 128 = 373', <Eq key="w">245 + 128 = 373?</Eq>], ['Owen: 245 + 128 = 373. Altogether: 245 + 373 = 618', <Eq key="r">245 + 373 = 618</Eq>], '128 is only the extra bit of Owen’s bar, not all of it. Find Owen’s number first.'),
    rem('w-rem', 'Two-part problems', [['read twice', 'the whole story, then each question'], ['draw', 'one bar for each person or thing'], ['(a) helps (b)', 'use the answer to (a)'], ['check', 'work backwards with the opposite operation']]),
    chk('w-chk', [
      ['A shop has 430 red pens and 285 blue pens. (a) How many more red pens? (b) How many pens altogether?', '(a) 145  (b) 715', '430 − 285 = 145; 430 + 285 = 715.'],
      ['Aisha read 168 pages. Yuna read 45 fewer pages. (a) How many pages did Yuna read? (b) How many altogether?', '(a) 123  (b) 291', '168 − 45 = 123; 168 + 123 = 291.'],
    ]),
  ],
  'tb2b-c8-more': [
    ex('m-step', 'Two-step problems', [
      ['A *two-step* problem has one question, but we need *two sums* to answer it.', <Word key="a">Step 1 finds a hidden number. Step 2 answers the question.</Word>],
      ['A shop had 245 blue kites and 318 red kites. It sold 190 kites. How many kites were left?', <BarModel key="b" rows={[{ parts: [{ v: 245, label: '245 blue' }, { v: 318, label: '318 red', tone: 1 }] }]} total={{ v: '?' }} />],
      ['*Step 1*: kites at first: 245 + 318 = *563*.', <Eq key="c">245 + 318 = 563</Eq>],
      ['*Step 2*: kites left: 563 − 190 = *373*.', <BarModel key="d" rows={[{ parts: [{ v: 190, label: 'sold 190', tone: 2 }, { v: 373, label: 'left ?', tone: 3 }] }]} total={{ v: 563 }} />],
      ['Ask yourself: *what do I need to know first?* That is step 1.', <Word key="e" colour="#3d7be0">What do I need first?</Word>],
    ]),
    wk('m-wk', 'Find the missing part first', 'Faris had $400. He spent $135 on a bag and $90 on shoes. How much money did he have left?', [
      [<BarModel key="a" unit="$" rows={[{ parts: [{ v: 135, label: '$135' }, { v: 90, label: '$90', tone: 1 }, { v: 175, label: '?', tone: 3 }] }]} total={{ v: '$400' }} />, 'The whole is $400. Two parts are spent.'],
      ['$135 + $90 = $225', 'Step 1: how much he spent in all.'],
      ['$400 − $225 = $175', 'Step 2: what is left.'],
      ['Check: $135 + $90 + $175 = $400 ✓', ''],
    ], 'He had $175 left.'),
    wo('m-wo', 'Do not stop after step 1', ['$135 + $90 = $225. Answer: $225', <Eq key="w">$225?</Eq>], ['$400 − $225 = $175. Answer: $175', <Eq key="r">$175</Eq>], '$225 is what he spent. The question asks what is left, so we need one more step.'),
    rem('m-rem', 'Two steps', [['step 1', 'find the number you need first'], ['step 2', 'use it to answer the question'], ['answer', 'reread the question: does it match?']]),
    chk('m-chk', [
      ['A farm has 156 hens and 238 ducks. 120 birds are sold. How many birds are left?', '274', '156 + 238 = 394; 394 − 120 = 274.'],
      ['Arjun had 500 beads. He used 160 on Monday and 215 on Tuesday. How many are left?', '125', '160 + 215 = 375; 500 − 375 = 125.'],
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
      ['*100 cents make 1 dollar*: $1 = 100¢.', <Eq key="b">$1 = 100¢</Eq>],
      ['We write dollars and cents with a *dot*: $17.35 means *17 dollars and 35 cents*.', <Row key="c"><Eq>$17.35</Eq><Cap>17 dollars · 35 cents</Cap></Row>],
      ['The dollars go *before* the dot. The cents *always* take two places after it.', <Table key="d" head={['amount', 'dollars', 'cents']} rows={[['$17.35', 17, 35], ['$4.05', 4, '05'], ['$0.80', 0, 80]]} />],
      ['No dollars? Write a *0* before the dot: 80¢ is *$0.80*, never $.80. 5¢ is *$0.05*.', <Col key="e"><Eq>80¢ = $0.80</Eq><Eq>5¢ = $0.05</Eq></Col>],
    ]),
    wk('dc-wk', 'Counting money', 'How much money is this? $10, $5, $2, 50¢, 20¢, 5¢', [
      [<CashRow key="a" cs={[1000, 500, 200, 50, 20, 5]} />, 'Count the notes first, biggest first.'],
      ['$10 + $5 + $2 = $17', 'Notes: dollars.'],
      ['50¢ + 20¢ + 5¢ = 75¢', 'Coins: cents.'],
      ['$17 and 75¢ = $17.75', 'Dollars before the dot, cents after.'],
    ], 'There is $17.75.'),
    wo('dc-wo', 'Cents always take two places', ['$4 and 5 cents = $4.5', <Eq key="w">$4.5?</Eq>], ['$4 and 5 cents = $4.05', <Eq key="r">$4.05</Eq>], '$4.5 would be read as $4 and 50 cents. 5 cents needs a 0 first: $4.05.'),
    rem('dc-rem', 'Dollars and cents', [['$1 = 100¢', '100 cents make a dollar'], ['$17.35', '17 dollars and 35 cents'], ['two places', '5¢ is written $0.05'], ['leading zero', '80¢ is $0.80']]),
    chk('dc-chk', [['Write 12 dollars and 40 cents.', '$12.40'], ['Write 9 dollars and 8 cents.', '$9.08'], ['How much: $5, $2, 20¢, 10¢?', '$7.30', '$5 + $2 = $7; 20¢ + 10¢ = 30¢.'], ['What does $0.65 mean?', '0 dollars and 65 cents: 65¢']]),
  ],
  'tb2b-c10-convert': [
    ex('cv-how', 'Changing cents to dollars and back', [
      ['$1 = 100¢, so $3 = *300¢*. To change dollars to cents, think *hundreds*.', <Eq key="a">$3 = 300¢</Eq>],
      ['$3.45 = 300¢ + 45¢ = *345¢*. Just drop the $ and the dot.', <Eq key="b">$3.45 = 345¢</Eq>],
      ['Cents to dollars: 345¢. Each 100¢ is $1. 300¢ = $3, and *45¢* is left. 345¢ = *$3.45*.', <Eq key="c">345¢ = $3.45</Eq>],
      ['Fewer than 100 cents is less than a dollar: 60¢ = *$0.60*. 7¢ = *$0.07*.', <Col key="d"><Eq>60¢ = $0.60</Eq><Eq>7¢ = $0.07</Eq></Col>],
      ['Zeros matter: 1205¢ = *$12.05*. 990¢ = *$9.90*.', <Table key="e" head={['cents', 'dollars']} rows={[['345¢', '$3.45'], ['1205¢', '$12.05'], ['990¢', '$9.90'], ['60¢', '$0.60']]} />],
    ]),
    wk('cv-wk', 'Convert', 'Write 2080¢ in dollars and cents.', [
      ['2000¢ = $20', '100¢ = $1, so 2000¢ = $20.'],
      ['80¢ is left.', ''],
      ['$20 and 80¢ = $20.80', ''],
    ], '2080¢ = $20.80'),
    wo('cv-wo', 'Watch the zeros', ['$6.05 = 65¢', <Eq key="w">65¢?</Eq>], ['$6.05 = 605¢', <Eq key="r">605¢</Eq>], '$6.05 is 6 dollars (600¢) and 5 cents. 600 + 5 = 605.'),
    chk('cv-chk', [['$8 = ?¢', '800¢'], ['$5.25 = ?¢', '525¢'], ['430¢ = $?', '$4.30'], ['9¢ = $?', '$0.09']]),
  ],
  'tb2b-c10-compare': [
    ex('mc-how', 'Comparing amounts of money', [
      ['Compare *the dollars first*. $12.50 and $9.95: 12 dollars > 9 dollars, so *$12.50 is more*.', <Eq key="a">$12.50 &gt; $9.95</Eq>],
      ['If the dollars are the same, *compare the cents*. $4.65 and $4.80: 80¢ > 65¢, so *$4.80 is more*.', <Eq key="b">$4.80 &gt; $4.65</Eq>],
      ['To find the *cheapest*, find the smallest amount. To find the *dearest*, find the greatest.', <Table key="c" head={['toy', 'price']} rows={[['kite', '$8.40'], ['yo-yo', '$3.95'], ['drum', '$12.00']]} />],
      ['Order from cheapest: *$3.95, $8.40, $12.00*.', <Eq key="d">$3.95 &lt; $8.40 &lt; $12.00</Eq>],
    ]),
    wo('mc-wo', 'More digits is not always more money', ['$0.95 > $1.20 because 95 > 20', <Eq key="w">$0.95 &gt; $1.20?</Eq>], ['$1.20 > $0.95 because 1 dollar > 0 dollars', <Eq key="r">$1.20 &gt; $0.95</Eq>], 'Look at the dollars first. Only look at the cents when the dollars are the same.'),
    chk('mc-chk', [['Which is more: $6.70 or $7.06?', '$7.06', '7 dollars > 6 dollars.'], ['Which is cheaper: $2.45 or $2.54?', '$2.45', 'Same dollars; 45¢ < 54¢.'], ['Order from the most: $5.05, $5.50, $0.55', '$5.50, $5.05, $0.55']]),
  ],
  'tb2b-c10-wordas': [
    ex('mas-how', 'Adding and subtracting money', [
      ['Add *dollars with dollars* and *cents with cents*. $3.40 + $2.35: $5 and 75¢ = *$5.75*.', <Eq key="a">$3.40 + $2.35 = $5.75</Eq>],
      ['If the cents make 100 or more, change *100¢ into $1*: $2.60 + $1.70 = $3 and 130¢ = *$4.30*.', <Eq key="b">$2.60 + $1.70 = $4.30</Eq>],
      ['To find *change*, subtract the price from what you paid: pay $10 for a $6.50 book → $10 − $6.50 = *$3.50*.', <Eq key="c">$10 − $6.50 = $3.50</Eq>],
      ['A handy way: *count up* from the price. $6.50 → $7 is 50¢, $7 → $10 is $3. Change = $3.50.', <Eq key="d">$6.50 →(50¢) $7 →($3) $10</Eq>],
    ]),
    wk('mas-wk', 'Money word problem', 'Zhiwei bought a book for $7.45 and a pen for $1.80. He paid with $10. How much change did he get?', [
      [<BarModel key="a" unit="$" rows={[{ parts: [{ v: 7.45, label: '$7.45' }, { v: 1.8, label: '$1.80', tone: 1 }, { v: 0.75, label: '?', tone: 3 }] }]} total={{ v: '$10' }} />, ''],
      ['$7.45 + $1.80 = $8 and 125¢ = $9.25', 'Step 1: the cost. 125¢ = $1.25.'],
      ['$10 − $9.25 = $0.75', 'Step 2: the change. Count up: $9.25 → $10 is 75¢.'],
    ], 'He got $0.75 (75¢) change.'),
    wo('mas-wo', 'Change 100 cents to a dollar', ['$2.60 + $1.70 = $3.130', <Eq key="w">$3.130?</Eq>], ['$2.60 + $1.70 = $4.30', <Eq key="r">$4.30</Eq>], '130¢ is $1 and 30¢. Cents can only go up to 99.'),
    chk('mas-chk', [['$4.25 + $3.50 = ?', '$7.75'], ['$5 − $1.20 = ?', '$3.80', 'Count up: $1.20 → $2 is 80¢, $2 → $5 is $3.'], ['Nurul has $8.60. She spends $2.75. How much is left?', '$5.85']]),
  ],
  'tb2b-c10-wordmd': [
    ex('mmd-how', 'Multiplying and dividing money', [
      ['*Equal* prices multiply: 4 pens at $3 each cost 4 × $3 = *$12*.', <Groups key="a" g={4} each={3} sprite="pencil" />],
      ['*Sharing* money equally divides: $20 shared by 5 friends → $20 ÷ 5 = *$4* each.', <BarModel key="b" unit="$" rows={[{ parts: [4, 4, 4, 4, 4].map((v) => ({ v, label: '?' })) }]} total={{ v: '$20' }} />],
      ['*How many can I buy?* also divides: $18, each kite $3 → $18 ÷ 3 = *6 kites*.', <Eq key="c">$18 ÷ $3 = 6</Eq>],
    ]),
    wk('mmd-wk', 'Multiply then subtract', 'Maya bought 5 erasers at $2 each. She paid with $20. How much change did she get?', [
      ['5 × $2 = $10', 'Step 1: the cost of the erasers.'],
      ['$20 − $10 = $10', 'Step 2: the change.'],
    ], 'She got $10 change.'),
    chk('mmd-chk', [['3 bags cost $5 each. How much in all?', '$15'], ['$40 is shared by 4 children. How much does each get?', '$10'], ['A drink costs $2. How many can you buy with $16?', '8']]),
    rem('m-rem', 'Money', [['$1 = 100¢', 'dollars before the dot, cents after'], ['add/subtract', 'dollars with dollars, cents with cents'], ['100¢ → $1', 'when the cents pass 99'], ['multiply/divide', 'equal prices, equal shares']]),
  ],

  // ---------------------------------------------------------------- Ch 11: fractions
  'tb2b-c11-hq': [
    ex('hq-what', 'Halves and quarters', [
      ['A *fraction* is a part of a whole that has been cut into *equal parts*.', <FCircle key="a" d={1} shade={1} size={1.2} />],
      ['Cut a whole into *2 equal parts*. Each part is *one-half*, written *1/2*.', <Row key="b"><FCircle d={2} shade={1} /><FBar d={2} shade={1} w={14} /></Row>],
      ['Cut a whole into *4 equal parts*. Each part is *one-quarter*, written *1/4*.', <Row key="c"><FCircle d={4} shade={1} /><FBar d={4} shade={1} w={14} /></Row>],
      ['The parts must be *equal*. These are 2 parts, but not halves.', <Row key="d"><svg viewBox="0 0 200 70" style={{ width: '12em' }}><rect x={2} y={2} width={140} height={60} fill="#ff9a2e" stroke="#1d2238" strokeWidth={3} /><rect x={142} y={2} width={56} height={60} fill="#fff" stroke="#1d2238" strokeWidth={3} /></svg><Cap>not equal ✗</Cap></Row>],
      ['*2 halves make 1 whole*. *4 quarters make 1 whole*.', <Col key="e"><Eq>1/2 + 1/2 = 1</Eq><Eq>1/4 + 1/4 + 1/4 + 1/4 = 1</Eq></Col>],
    ]),
    wo('hq-wo', 'Equal parts only', ['A pizza cut into 4 pieces of different sizes: each is 1/4', <Eq key="w">4 pieces → 1/4?</Eq>], ['Only 4 *equal* pieces are quarters', <FCircle key="r" d={4} shade={1} />], 'A fraction tells us about equal parts. Unequal pieces are not halves or quarters.'),
    chk('hq-chk', [['A cake is cut into 4 equal parts. Hana eats 1 part. What fraction did she eat?', '1/4'], ['How many halves make a whole?', '2'], ['What fraction is shaded?', '1/2', '', <FBar key="k167-190" d={2} shade={1} w={16} />]]),
  ],
  'tb2b-c11-more': [
    ex('fm-what', 'Numerator and denominator', [
      ['3/5 is read *three-fifths*.', <FBar key="a" d={5} shade={3} />],
      ['The *bottom* number, the *denominator*, tells how many *equal parts* the whole is cut into: 5.', <FBar key="b" d={5} shade={0} label />],
      ['The *top* number, the *numerator*, tells how many parts we *count*: 3 are shaded.', <FBar key="c" d={5} shade={3} label />],
      ['3/5 of the bar is shaded. *2/5* is not shaded. 3/5 and 2/5 make *5/5 = 1 whole*.', <Row key="d"><FBar d={5} shade={3} w={18} /><Cap>3/5 + 2/5 = 5/5</Cap></Row>],
      ['Fraction words: halves, thirds, quarters, fifths, sixths, sevenths, eighths, ninths, tenths, twelfths.', <Table key="e" head={['fraction', 'say']} rows={[['1/3', 'one-third'], ['2/6', 'two-sixths'], ['5/8', 'five-eighths']]} />],
    ]),
    wk('fm-wk', 'Name the fraction', 'A chocolate bar has 8 equal pieces. Kavya ate 3 pieces. What fraction did she eat? What fraction is left?', [
      [<FBar key="a" d={8} shade={3} />, 'Cut into 8 equal parts: eighths.'],
      ['She ate 3 of 8 equal parts: 3/8', 'Numerator 3, denominator 8.'],
      ['Left: 8 − 3 = 5 parts: 5/8', ''],
    ], 'She ate 3/8. 5/8 is left.'),
    wo('fm-wo', 'The denominator counts all the parts', ['3 shaded, 2 not shaded: 3/2', <FBar key="w" d={5} shade={3} w={18} />], ['3 shaded out of 5 parts: 3/5', <FBar key="r" d={5} shade={3} w={18} />], 'The bottom number is the number of parts in the whole, not the parts left over.'),
    chk('fm-chk', [['What fraction is shaded?', '2/6', '6 equal parts, 2 shaded.', <FCircle key="k183-83" d={6} shade={2} />], ['In 4/7, what is the denominator?', '7'], ['Show 5/8. What fraction is not shaded?', '3/8', '', <FBar key="k183-210" d={8} shade={5} />]]),
  ],
  'tb2b-c11-compare': [
    ex('fc-how', 'Comparing fractions', [
      ['*Same denominator*: the parts are the same size. More parts is more. *3/5 > 2/5*.', <Col key="a"><FBar d={5} shade={3} name="3/5" /><FBar d={5} shade={2} colour="#3d7be0" name="2/5" /></Col>],
      ['*Same numerator* (top number 1): the more parts the whole is cut into, the *smaller* each part. *1/2 > 1/4 > 1/8*.', <Col key="b"><FBar d={2} shade={1} name="1/2" /><FBar d={4} shade={1} colour="#3d7be0" name="1/4" /><FBar d={8} shade={1} colour="#45b864" name="1/8" /></Col>],
      ['The same is true for any equal numerators: *2/3 > 2/5*, because thirds are bigger than fifths.', <Col key="c"><FBar d={3} shade={2} name="2/3" /><FBar d={5} shade={2} colour="#3d7be0" name="2/5" /></Col>],
      ['Bars of the *same length* make it easy to see. Always compare parts of the same whole.', <Word key="d">Same whole · same size bars</Word>],
    ]),
    wo('fc-wo', 'A bigger denominator is not a bigger part', ['1/8 > 1/4 because 8 > 4', <FBar key="w" d={8} shade={1} w={18} />], ['1/4 > 1/8: quarters are bigger than eighths', <FBar key="r" d={4} shade={1} w={18} />], 'Cutting into more parts makes each part smaller.'),
    rem('fc-rem', 'Comparing fractions', [['same bottom', 'compare the tops: 4/7 > 3/7'], ['same top', 'the smaller bottom is bigger: 1/3 > 1/6']]),
    chk('fc-chk', [['Which is greater: 5/9 or 7/9?', '7/9'], ['Which is smaller: 1/3 or 1/10?', '1/10', 'Tenths are smaller than thirds.'], ['Order from smallest: 1/2, 1/6, 1/4', '1/6, 1/4, 1/2']]),
  ],
  'tb2b-c11-addsub': [
    ex('fas-how', 'Adding and subtracting fractions', [
      ['1/5 + 2/5: we are adding *fifths*. 1 fifth + 2 fifths = *3 fifths*.', <FBar key="a" d={5} shade={3} />],
      ['Add the *numerators*. The denominator stays the same, because the parts do not change size. *1/5 + 2/5 = 3/5*.', <Eq key="b">1/5 + 2/5 = 3/5</Eq>],
      ['Subtract the same way: 5/6 − 2/6 = *3/6*.', <FBar key="c" d={6} shade={3} />],
      ['A whole can be written as a fraction: 1 = 6/6. So *1 − 2/6 = 6/6 − 2/6 = 4/6*.', <Col key="d"><FBar d={6} shade={4} /><Eq>1 − 2/6 = 4/6</Eq></Col>],
      ['Fractions that make a whole: 3/8 + 5/8 = *8/8 = 1*.', <FBar key="e" d={8} shade={8} />],
    ]),
    wk('fas-wk', 'A fraction story', 'Elena ate 2/8 of a pie. Omar ate 3/8 of it. What fraction of the pie was left?', [
      [<FBar key="a" d={8} shade={5} />, ''],
      ['2/8 + 3/8 = 5/8', 'Step 1: the fraction eaten.'],
      ['1 − 5/8 = 8/8 − 5/8 = 3/8', 'Step 2: the whole pie is 8/8.'],
    ], '3/8 of the pie was left.'),
    wo('fas-wo', 'Do not add the denominators', ['1/5 + 2/5 = 3/10', <Eq key="w">3/10?</Eq>], ['1/5 + 2/5 = 3/5', <FBar key="r" d={5} shade={3} w={18} />], 'The parts are still fifths. We count how many fifths, so only the top number changes.'),
    rem('fas-rem', 'Fractions', [['equal parts', 'a fraction needs equal parts'], ['numerator', 'how many parts we count'], ['denominator', 'how many parts in the whole'], ['add/subtract', 'tops only; the bottom stays']]),
    chk('fas-chk', [['2/7 + 4/7 = ?', '6/7'], ['9/10 − 4/10 = ?', '5/10'], ['1 − 3/4 = ?', '1/4', '1 = 4/4.']]),
  ],

  // ---------------------------------------------------------------- Ch 12: volume
  'tb2b-c12-volume': [
    ex('v-what', 'What is volume?', [
      ['*Volume* is the amount of liquid a container holds.', <Container key="a" v={{ name: 'jug', shape: 'flask', fill: 0.7 }} />],
      ['To compare, pour each into the *same-sized cups* and count them.', <Row key="b"><Container v={{ name: 'teapot', shape: 'teapot', fill: 0.8 }} size={5} /><Cap>= 6 cups</Cap></Row>],
      ['The vase fills 4 cups. The teapot fills 6 cups. The teapot holds *more*: *2 cups more*.', <Row key="c"><Container v={{ name: 'vase · 4 cups', shape: 'vase', fill: 0.8 }} size={5} /><Container v={{ name: 'teapot · 6 cups', shape: 'teapot', fill: 0.8 }} size={5} /></Row>],
      ['A *taller* container does not always hold more. Pour and count to be sure.', <Row key="d"><Container v={{ name: 'tall vase', shape: 'vase', fill: 0.9 }} size={6} /><Container v={{ name: 'wide barrel', shape: 'barrel', fill: 0.9 }} size={6} /></Row>],
      ['The cups must be the *same size*, or the counts cannot be compared.', <Word key="e">Same unit, then count</Word>],
    ]),
    chk('v-chk', [['Jug A fills 8 glasses. Jug B fills 5 glasses. Which holds more? By how many?', 'Jug A, by 3 glasses'], ['Why must the glasses be the same size?', 'So that each glass stands for the same amount.']]),
  ],
  'tb2b-c12-litres': [
    ex('l-what', 'Litres', [
      ['We measure larger volumes in *litres*, written *ℓ*. A big carton of milk holds about 1 ℓ.', <Container key="a" v={{ name: '1 ℓ', shape: 'flask', fill: 1 }} />],
      ['A *measuring beaker* has marks. Read the mark at the *top of the liquid*.', <Container key="b" v={{ name: '3 ℓ', shape: 'tank', fill: 0.6 }} />],
      ['Count the marks: if the beaker shows 0, 1, 2, 3, 4, 5 ℓ and the water is at 3, it holds *3 ℓ*.', <Eq key="c">3 ℓ</Eq>],
      ['Things measured in litres: a bucket (about 10 ℓ), a fish tank (about 40 ℓ), a bathtub (about 150 ℓ).', <Table key="d" head={['thing', 'about']} rows={[['bucket', '10 ℓ'], ['fish tank', '40 ℓ'], ['bathtub', '150 ℓ']]} />],
    ]),
    wo('l-wo', 'Read at eye level, at the top of the water', ['Read the bottom of the beaker', <Eq key="w">0 ℓ?</Eq>], ['Read where the water reaches', <Eq key="r">3 ℓ</Eq>], 'The volume is the mark the top of the liquid reaches.'),
    chk('l-chk', [['Does a cup hold more or less than 1 ℓ?', 'less'], ['Write 7 litres with the symbol.', '7 ℓ']]),
  ],
  'tb2b-c12-compare': [
    ex('vc-how', 'Comparing volumes in litres', [
      ['Once volumes are in litres, compare the numbers: 12 ℓ > 8 ℓ.', <Row key="a"><Container v={{ name: '12 ℓ', shape: 'barrel', fill: 0.8 }} size={5} /><Container v={{ name: '8 ℓ', shape: 'tank', fill: 0.5 }} size={5} /></Row>],
      ['*How much more?* Subtract: 12 ℓ − 8 ℓ = *4 ℓ*.', <Eq key="b">12 ℓ − 8 ℓ = 4 ℓ</Eq>],
      ['To *order*, write the volumes from the least to the most (or the most to the least).', <Eq key="c">5 ℓ, 8 ℓ, 12 ℓ</Eq>],
    ]),
    chk('vc-chk', [['Which holds more: 15 ℓ or 51 ℓ?', '51 ℓ'], ['A tank holds 30 ℓ. A pail holds 9 ℓ. How much more does the tank hold?', '21 ℓ'], ['Order from the most: 6 ℓ, 16 ℓ, 10 ℓ', '16 ℓ, 10 ℓ, 6 ℓ']]),
  ],
  'tb2b-c12-wordas': [
    wk('vas-wk', 'Volume: add and subtract', 'A tank had 245 ℓ of water. Isaac added 38 ℓ. Then 120 ℓ was used. How much water is in the tank now?', [
      [<BarModel key="a" unit="ℓ" rows={[{ parts: [{ v: 245, label: '245 ℓ' }, { v: 38, label: '38 ℓ', tone: 1 }] }]} total={{ v: '?' }} />, ''],
      ['245 ℓ + 38 ℓ = 283 ℓ', 'Step 1: after adding.'],
      ['283 ℓ − 120 ℓ = 163 ℓ', 'Step 2: after using.'],
    ], 'There are 163 ℓ of water now.'),
    wo('vas-wo', 'Keep the unit', ['245 + 38 = 283', <Eq key="w">283</Eq>], ['245 ℓ + 38 ℓ = 283 ℓ', <Eq key="r">283 ℓ</Eq>], 'Always write the unit, so the answer says what it measures.'),
    chk('vas-chk', [['A pail has 7 ℓ. Mira pours in 5 ℓ more. How much now?', '12 ℓ'], ['A bottle has 20 ℓ. 13 ℓ is used. How much is left?', '7 ℓ']]),
  ],
  'tb2b-c12-wordmd': [
    wk('vmd-wk', 'Volume: multiply and divide', '4 pails each hold 5 ℓ. All the water is poured equally into 2 tanks. How much is in each tank?', [
      [<Groups key="a" g={4} each={5} />, ''],
      ['4 × 5 ℓ = 20 ℓ', 'Step 1: equal pails: multiply.'],
      ['20 ℓ ÷ 2 = 10 ℓ', 'Step 2: shared equally: divide.'],
    ], 'Each tank has 10 ℓ.'),
    chk('vmd-chk', [['3 jugs hold 4 ℓ each. How much in all?', '12 ℓ'], ['18 ℓ of juice is poured into 3 equal bottles. How much in each?', '6 ℓ'], ['24 ℓ fills bottles of 4 ℓ. How many bottles?', '6']]),
    rem('v-rem', 'Volume', [['volume', 'how much a container holds'], ['litre (ℓ)', 'the unit for larger volumes'], ['compare', 'same units, then compare the numbers'], ['word problems', 'draw a bar, keep the unit']]),
  ],

  // ---------------------------------------------------------------- Ch 13: graphs
  'tb2b-c13-making': [
    ex('pg-key', 'Picture graphs with a key', [
      ['A *picture graph* uses pictures to show how many.', <PicGraph key="a" title="Favourite sea animal" rows={[['dolphin', 4], ['whale', 2], ['octopus', 3]]} icon="dolphin" />],
      ['When there are many, one picture can stand for *more than one*. The *key* says how many.', <PicGraph key="b" title="Favourite sea animal" rows={[['dolphin', 8], ['whale', 4], ['octopus', 6]]} icon="dolphin" per={2} unit="vote" />],
      ['With *each picture = 2 votes*: dolphin has 4 pictures → 4 × 2 = *8 votes*.', <PicGraph key="c" title="Favourite sea animal" rows={[['dolphin', 8], ['whale', 4], ['octopus', 6]]} icon="dolphin" per={2} unit="vote" hi={0} />],
      ['Answer questions with the numbers: *most* (dolphin, 8), *fewest* (whale, 4), *how many more* (8 − 4 = 4), *total* (8 + 4 + 6 = 18).', <Table key="d" head={['animal', 'pictures', 'votes']} rows={[['dolphin', 4, 8], ['whale', 2, 4], ['octopus', 3, 6]]} />],
    ]),
    wo('pg-wo', 'Read the key first', ['dolphin: 4 pictures = 4 votes', <Eq key="w">4 votes?</Eq>], ['dolphin: 4 pictures × 2 = 8 votes', <Eq key="r">8 votes</Eq>], 'Each picture stands for 2 votes, so we multiply by 2.'),
    chk('pg-chk', [
      ['Each picture stands for 5 books. Theo has 3 pictures. How many books?', '15'],
      ['Each picture stands for 2 votes. Whale has 4 votes. How many pictures?', '2', '4 ÷ 2 = 2.'],
    ]),
  ],
  'tb2b-c13-tally': [
    ex('t-how', 'Tally marks', [
      ['We count things as they happen with *tally marks*: one line for each.', <Row key="a"><Tally n={1} /><Tally n={2} /><Tally n={3} /><Tally n={4} /></Row>],
      ['The *5th* line crosses the four: a *bundle of 5*. This makes counting quick.', <Row key="b"><Tally n={5} size={1.4} /><Cap>= 5</Cap></Row>],
      ['Count the bundles in fives, then count on the ones: 5, 10, 11, 12, *13*.', <Row key="c"><Tally n={13} size={1.2} /><Cap>= 13</Cap></Row>],
      ['A *tally chart* lists each kind with its tally and the total. It can become a picture graph.', <TallyChart key="d" title="Birds seen in the park" rows={[{ label: 'owl', n: 7, sprite: 'owl' }, { label: 'parrot', n: 12, sprite: 'parrot' }, { label: 'butterfly', n: 9, sprite: 'butterfly' }]} />],
    ]),
    wo('t-wo', 'The fifth mark crosses', ['5 lines standing in a row', <svg key="w" viewBox="0 0 70 60" style={{ width: '4em' }}>{[0, 1, 2, 3, 4].map((i) => <line key={i} x1={6 + i * 12} y1={5} x2={6 + i * 12} y2={55} stroke="#1d2238" strokeWidth={4} />)}</svg>], ['4 lines, and the 5th crosses them', <Tally key="r" n={5} size={1.2} />], 'Crossing the 5th makes bundles of 5, so we can count in fives.'),
    rem('g-rem', 'Graphs', [['picture graph', 'pictures show how many'], ['key', 'how many each picture stands for'], ['tally', 'bundles of 5: four lines and a line across']]),
    chk('t-chk', [['How many tally marks are shown?', '16', '5, 10, 15, then 1 more.', <Tally key="k285-87" n={16} />], ['How do you show 8 in tally marks?', 'one bundle of 5 and 3 lines', '', <Tally key="k285-179" n={8} />]]),
  ],

  // ---------------------------------------------------------------- Ch 14: shapes and patterns
  'tb2b-c14-patterns': [
    ex('sp-what', 'Shape patterns', [
      ['A *pattern* repeats. Find the part that repeats, the *core*.', <Row key="a">{(['circle', 'square', 'circle', 'square', 'circle', 'square'] as const).map((k, i) => <ShapeSvg key={i} kind={k} size={3} />)}</Row>],
      ['Patterns can change by *shape*, *size*, *colour*, or the way a shape *turns*.', <Row key="b">{[0, 90, 180, 270, 0, 90].map((r, i) => <ShapeSvg key={i} kind="half" rot={r} size={3} colour="#ff9a2e" />)}</Row>],
      ['Here the size changes: big, small, big, small …', <Row key="c">{[4, 2.4, 4, 2.4, 4].map((s, i) => <ShapeSvg key={i} kind="triangle" size={s} colour="#45b864" />)}</Row>],
      ['Two things can change at once: shape *and* colour. Check each one.', <Row key="d">{(['#e8423f', '#3d7be0', '#e8423f', '#3d7be0'] as const).map((c, i) => <ShapeSvg key={i} kind={i % 2 ? 'square' : 'triangle'} size={3} colour={c} />)}</Row>],
    ]),
    wk('sp-wk', 'What comes next?', 'circle, triangle, triangle, circle, triangle, triangle, circle, ?', [
      ['The core is: circle, triangle, triangle', 'Find where it starts again.'],
      ['After the circle come two triangles.', ''],
    ], 'Next: triangle.'),
    chk('sp-chk', [['square, circle, circle, square, circle, circle, ? ', 'square'], ['A shape turns a quarter turn each time. How many turns until it looks the same again?', '4']]),
  ],
  'tb2b-c14-solids': [
    ex('so-names', '3-D shapes', [
      ['Flat shapes have length and width. *3-D shapes* (solids) also have depth: we can hold them.', <Row key="a"><ShapeSvg kind="square" size={4} /><Cap>flat</Cap><Solid kind="cube" size={4} /><Cap>solid</Cap></Row>],
      ['A *cube* has 6 square faces, all the same: a dice.', <Solid key="b" kind="cube" />],
      ['A *cuboid* is like a box: 6 faces, some may be rectangles.', <Solid key="c" kind="cuboid" colour="#ffcf4a" />],
      ['A *cylinder* is like a tin: two round flat faces and one curved face.', <Solid key="d" kind="cylinder" colour="#45b864" />],
      ['A *cone* is like a party hat: one round flat face and a point. A *sphere* is like a ball: all curved.', <Row key="e"><Solid kind="cone" colour="#ff9a2e" /><Solid kind="sphere" colour="#e8423f" /></Row>],
    ]),
    wo('so-wo', 'Cube or cuboid?', ['A box with rectangle faces is a cube', <Solid key="w" kind="cuboid" colour="#ffcf4a" size={10} />], ['A cube has all faces equal squares; that box is a cuboid', <Solid key="r" kind="cube" size={10} />], 'Every cube is a special cuboid, but a cuboid is only a cube when all its faces are equal squares.'),
    chk('so-chk', [['A tin of beans is shaped like a …?', 'cylinder'], ['A football is shaped like a …?', 'sphere'], ['An ice cream cone is shaped like a …?', 'cone']]),
  ],
  'tb2b-c14-know': [
    ex('sk-faces', 'Flat faces and curved faces', [
      ['A *flat face* lets a shape *stack* or *slide*. A *curved face* lets it *roll*.', <Row key="a"><Solid kind="cube" size={4} /><Solid kind="sphere" colour="#e8423f" size={4} /></Row>],
      ['Cube and cuboid: only flat faces. They *stack* and *slide*, but do not roll.', <Row key="b"><Solid kind="cube" size={4} /><Solid kind="cuboid" colour="#ffcf4a" size={4} /></Row>],
      ['Sphere: only a curved face. It *rolls* every way, but cannot stack.', <Solid key="c" kind="sphere" colour="#e8423f" />],
      ['Cylinder and cone: flat *and* curved. A cylinder rolls on its side and stacks on its end. A cone rolls in a circle.', <Row key="d"><Solid kind="cylinder" colour="#45b864" size={4} /><Solid kind="cone" colour="#ff9a2e" size={4} /></Row>],
    ]),
    rem('sk-rem', '3-D shapes', [['cube', '6 equal square faces'], ['cuboid', '6 flat faces, a box'], ['cylinder', '2 flat, 1 curved'], ['cone', '1 flat, 1 curved, a point'], ['sphere', 'all curved'], ['flat → stack', 'curved → roll']]),
    chk('sk-chk', [['Which shapes can roll?', 'sphere, cylinder, cone'], ['Which shapes can stack with no curved faces?', 'cube, cuboid'], ['Can a cone stack on its point?', 'No: only on its flat face.']]),
  ],
  'tb2b-c14-build': [
    ex('sb-count', 'Counting the shapes in a model', [
      ['A model can be built from many solids. Look at *each part* and name it.', <Row key="a"><Solid kind="cone" colour="#ff9a2e" size={3} /><Solid kind="cylinder" colour="#45b864" size={3} /><Solid kind="cube" size={3} /></Row>],
      ['Count each kind and *tick it off* as you count, so you do not count twice.', <Table key="b" head={['shape', 'tally', 'how many']} rows={[['cube', '||', 2], ['cylinder', '|||', 3], ['cone', '|', 1]]} />],
      ['Check the total: 2 + 3 + 1 = *6* shapes in the model.', <Eq key="c">2 + 3 + 1 = 6</Eq>],
    ]),
    chk('sb-chk', [['A rocket has 1 cone, 2 cylinders and 3 cubes. How many solids?', '6'], ['Which shape could be the top of a tower: a cone or a sphere?', 'a cone: it has a flat face to sit on']]),
  ],
  'tb2b-c14-solidpat': [
    wk('sp3-wk', 'Patterns with solids', 'cube, cylinder, cylinder, cube, cylinder, cylinder, cube, ?, ?', [
      [<Row key="a">{(['cube', 'cylinder', 'cylinder', 'cube', 'cylinder', 'cylinder', 'cube'] as const).map((k, i) => <Solid key={i} kind={k} size={2.6} colour={k === 'cube' ? '#5ec8ff' : '#45b864'} />)}</Row>, 'Find the core.'],
      ['Core: cube, cylinder, cylinder', ''],
      ['After the cube come two cylinders.', ''],
    ], 'cylinder, cylinder'),
    chk('sp3-chk', [['sphere, cone, sphere, cone, ?', 'sphere'], ['cube, cube, cone, cube, cube, cone, ?', 'cube']]),
    rem('sh-rem', 'Patterns and solids', [['core', 'the part that repeats'], ['changes', 'shape, size, colour, turn'], ['solids', 'cube, cuboid, cylinder, cone, sphere']]),
  ],
}

