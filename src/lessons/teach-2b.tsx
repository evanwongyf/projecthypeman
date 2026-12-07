import type { SlideDef } from './decks'
import { Cap, Eq, Row } from './teach'
import { FCircle, Groups, Table } from './teach-vis'
import { CashRow } from './b1b'
import { FracBar, Scrawl, Stack, cheat, example, learn, match, oops, quiz, truefalse } from './teach-comic'
import { BarBox } from './teach-comic-pics'
import { comicTables } from './teach-comic-tables'

/**
 * Teaching slides for Textbook 2B, chapters 8 to 11, as comic strips: word
 * problems, the tables of 3 and 4, money and fractions. Chapters 12 to 14 are
 * in teach-2b2.tsx.
 */

const T3 = comicTables(3)
const T4 = comicTables(4)

/** A circle cut into d parts, not all equal when uneven. */
const Uneven = () => (
  <svg viewBox="0 0 120 120" style={{ width: '6em' }}>
    <circle cx={60} cy={60} r={54} fill="#fff" stroke="#1d2238" strokeWidth={4} />
    <path d="M60 60 L60 6 A54 54 0 0 1 113 70 Z" fill="#ff9a2e" stroke="#1d2238" strokeWidth={4} />
    <line x1={60} y1={60} x2={20} y2={96} stroke="#1d2238" strokeWidth={4} />
  </svg>
)

export const TEACH_2B: Record<string, SlideDef[]> = {
  // ---------------------------------------------------------------- Ch 8: word problems
  'tb2b-c8-word': [
    learn('w-two', 'One story, two questions', [
      ['kai', '352 cactus pots, 187 fern pots. Draw both!', <BarBox key="a" rows={[{ name: 'cactus', parts: [{ v: 352, label: '352' }] }, { name: 'fern', parts: [{ v: 187, label: '187', tone: 1 }] }]} />, null, { top: true, wide: true }],
      ['jessie', '(a) How many more cactus pots? The gap!', <BarBox key="b" rows={[{ name: 'cactus', parts: [{ v: 187, label: '187' }, { v: 165, label: '?', tone: 3 }] }, { name: 'fern', parts: [{ v: 187, label: '187', tone: 1 }] }]} />, null, { top: true, left: true, wide: true }],
      ['pip', '(b) Altogether? Join the bars.', <BarBox key="c" rows={[{ parts: [{ v: 352, label: '352' }, { v: 187, label: '187', tone: 1 }] }]} total={{ v: '?' }} />, null, { top: true, wide: true }],
    ], { intro: 'Some stories ask *two questions*. Draw a bar model for each.', payoff: <span>(a) 352 − 187 = 165 · (b) 352 + 187 = 539</span> }),
    example('w-wk', 'Use (a) to answer (b)', 'Nora has 245 stickers. Owen has 128 more. (a) How many does Owen have? (b) How many do they have altogether?', [
      ['kai', '(a) More: add. 245 + 128 = 373.', <BarBox key="a" rows={[{ name: 'Nora', parts: [{ v: 245, label: '245' }] }, { name: 'Owen', parts: [{ v: 245, label: '245', tone: 1 }, { v: 128, label: '128', tone: 3 }] }]} />, null, { top: true, wide: true }],
      ['pip', '(b) Use Owen’s 373: 245 + 373 = *618*.', <Eq key="b">245 + 373 = 618</Eq>, null, { left: true }],
    ], { payoff: <span>(a) Owen has <b>373</b>. (b) They have <b>618</b> altogether.</span> }),
    oops('w-wo', 'Which bar does it ask about?', [
      ['bolt', '(b) Altogether: 245 + 128 = 373!', <Scrawl key="a" note="128 is not Owen’s total">373</Scrawl>, 'wrong'],
      ['pip', 'Owen has 373, not 128. 245 + 373 = *618*.', <BarBox key="b" rows={[{ parts: [{ v: 245, label: '245' }, { v: 373, label: '373', tone: 1 }] }]} total={{ v: 618 }} />, 'right', { left: true, wide: true }],
    ], { intro: 'Read *which bar* the question asks about.' }),
    quiz('w-chk', [
      ['Ali has 320 cards. Ben has 145 fewer. How many does Ben have?', ['175', '465', '185'], 0, 'Fewer: subtract.'],
      ['Then how many do they have altogether?', ['465', '495', '320'], 1, '320 + 175.'],
    ]),
  ],
  'tb2b-c8-more': [
    learn('m-step', 'Two-step problems', [
      ['kai', 'Find the missing part *first*.', <BarBox key="a" unit="$" rows={[{ parts: [{ v: 135, label: '$135' }, { v: 90, label: '$90', tone: 1 }, { v: 175, label: '?', tone: 3 }] }]} total={{ v: '$400' }} />, null, { top: true, wide: true }],
      ['pip', 'Step 1: add what was spent. Step 2: subtract.', <Stack key="b" gap={0.3}><Eq size={0.85}>$135 + $90 = $225</Eq><Eq size={0.85}>$400 − $225 = $175</Eq></Stack>, null, { left: true }],
    ], { intro: 'Plan each step. Use the answer of step 1 in *step 2*.' }),
    example('m-wk', 'Find the missing part first', 'Faris had $400. He spent $135 on a bag and $90 on shoes. How much money did he have left?', [
      ['kai', 'He spent $135 + $90 = $225.', <Eq key="a">$135 + $90 = $225</Eq>, null, { top: true }],
      ['pip', 'Left: $400 − $225 = *$175*.', <BarBox key="b" unit="$" rows={[{ parts: [{ v: 225, label: '$225' }, { v: 175, label: '?', tone: 3 }] }]} total={{ v: '$400' }} />, null, { left: true, wide: true }],
    ], { payoff: <span>Faris had <b>$175</b> left.</span> }),
    oops('m-wo', 'Do not stop after step 1', [
      ['bolt', 'He spent $225. Done!', <Scrawl key="a" note="that is only step 1">$225</Scrawl>, 'wrong'],
      ['pip', 'The question asks what is *left*: *$175*.', <Eq key="b">$400 − $225 = $175</Eq>, 'right', { left: true }],
    ], { intro: 'Read the question again. Did you answer *it*?' }),
    quiz('m-chk', [
      ['A tank had 500 fish. 120 were sold on Monday and 80 on Tuesday. How many are left?', ['300', '200', '700'], 0, 'Add the sold fish, then subtract.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 9: tables of 3 and 4
  'tb2b-c9-t3': T3.table,
  'tb2b-c9-more3': T3.more,
  'tb2b-c9-md3': T3.div,
  'tb2b-c9-t4': T4.table,
  'tb2b-c9-more4': T4.more,
  'tb2b-c9-md4': T4.div,

  // ---------------------------------------------------------------- Ch 10: money
  'tb2b-c10-dc': [
    learn('dc-what', 'Dollars and cents', [
      ['kai', '*100 cents* make *1 dollar*.', <Row key="a" gap={0.5}><CashRow cs={[100]} /><Cap>=</Cap><CashRow cs={[50, 20, 20, 10]} /></Row>, null, { top: true, wide: true }],
      ['jessie', '$17.35: dollars *before* the dot, cents *after*.', <Table key="b" head={['amount', 'dollars', 'cents']} rows={[['$17.35', '17', '35']]} />, null, { left: true }],
      ['pip', 'Cents always take *two places*: 5¢ is $0.05.', <Stack key="c" gap={0.3}><Eq size={0.9}>80¢ = $0.80</Eq><Eq size={0.9}>5¢ = $0.05</Eq></Stack>, null, { top: true }],
    ], { intro: 'We write money with a *dot*: $17.35 is 17 dollars and 35 cents.', payoff: <span>$1 = 100¢</span> }),
    example('dc-wk', 'Counting money', 'How much money is this?', [
      ['kai', 'Notes first: $10, $15, $17.', <CashRow key="a" cs={[1000, 500, 200]} />, null, { top: true }],
      ['bolt', 'Then coins: 50¢, 70¢, 75¢.', <CashRow key="b" cs={[50, 20, 5]} />, null, { top: true, left: true }],
      ['pip', '$17 and 75¢ = *$17.75*.', <Eq key="c" size={1.1}>$17.75</Eq>],
    ], { payoff: <span>There is <b>$17.75</b>.</span> }),
    oops('dc-wo', 'Two places for cents', [
      ['bolt', '$4 and 5 cents = $4.5', <Scrawl key="a" note="that reads $4 and 50¢">$4.5</Scrawl>, 'wrong'],
      ['pip', '5 cents needs a 0 first: *$4.05*.', <Eq key="b" size={1.1}>$4.05</Eq>, 'right', { left: true }],
    ], { intro: 'The cents *always* take two places after the dot.' }),
    quiz('dc-chk', [
      ['12 dollars and 40 cents = ?', ['$12.04', '$12.40', '$1240'], 1, 'Two places for cents.'],
      ['9 dollars and 8 cents = ?', ['$9.8', '$9.08', '$98'], 1, '8 cents needs a 0 first.'],
      ['How much is this?', ['$7.30', '$7.03', '$730'], 0, '$5 + $2, then 20¢ + 10¢.', <CashRow key="c" cs={[500, 200, 20, 10]} />],
    ]),
  ],
  'tb2b-c10-convert': [
    learn('cv-how', 'Cents to dollars and back', [
      ['kai', '$3.45: 3 dollars is 300¢, plus 45¢.', <Eq key="a">$3.45 = 345¢</Eq>, null, { top: true }],
      ['jessie', '345¢: take out the hundreds as dollars.', <Eq key="b">345¢ = $3.45</Eq>, null, { left: true }],
      ['pip', 'Under 100¢? *0 dollars*: 60¢ = $0.60.', <Eq key="c">60¢ = $0.60</Eq>, null, { top: true }],
    ], { intro: 'Every *100 cents* make *1 dollar*.', payoff: <span>$3.45 = 345¢ · 1205¢ = $12.05</span> }),
    example('cv-wk', 'Convert', 'Write 2080¢ in dollars and cents.', [
      ['kai', '2000¢ = *$20*.', <Eq key="a">2000¢ = $20</Eq>, null, { top: true }],
      ['pip', '80¢ is left: *$20.80*.', <Eq key="b">2080¢ = $20.80</Eq>, null, { left: true }],
    ], { payoff: <span>2080¢ = <b>$20.80</b></span> }),
    oops('cv-wo', 'Watch the zeros', [
      ['bolt', '$6.05 = 65¢', <Scrawl key="a" note="lost the dollars">65¢</Scrawl>, 'wrong'],
      ['pip', '$6 = 600¢. 600 + 5 = *605¢*.', <Eq key="b">$6.05 = 605¢</Eq>, 'right', { left: true }],
    ], { intro: 'Each dollar is *100 cents*. Keep the zeros.' }),
    match('cv-match', 'Same amount', [
      ['$5.25', '525¢'],
      ['$2.50', '250¢'],
      ['$0.09', '9¢'],
      ['$4.30', '430¢'],
    ], [2, 0, 3, 1], 'Match the dollars to the cents.', '$1 = 100¢.'),
    quiz('cv-chk', [
      ['$8 = ?', ['8¢', '80¢', '800¢'], 2, '$1 = 100¢.'],
      ['430¢ = ?', ['$43.0', '$4.30', '$0.43'], 1, '400¢ = $4.'],
    ]),
  ],
  'tb2b-c10-compare': [
    learn('mc-how', 'Comparing money', [
      ['kai', '$12.50 or $9.95? Dollars first!', <Stack key="a" gap={0.3}><Eq>$12.50</Eq><Eq>$9.95</Eq></Stack>, null, { top: true }],
      ['jessie', '12 dollars > 9 dollars. *$12.50 is more*.', <Eq key="b">$12.50 &gt; $9.95</Eq>, null, { left: true }],
      ['pip', 'Same dollars? Compare cents: *$4.80 > $4.65*.', <Eq key="c">$4.80 &gt; $4.65</Eq>, null, { top: true }],
    ], { intro: 'Compare the *dollars* first, then the *cents*.', payoff: <span>cheapest = smallest amount</span> }),
    oops('mc-wo', 'Dollars first', [
      ['bolt', '95 > 20, so $0.95 > $1.20!', <Scrawl key="a" note="compared cents first">$0.95 &gt; $1.20</Scrawl>, 'wrong'],
      ['pip', '1 dollar > 0 dollars. *$1.20 is more*.', <Eq key="b">$1.20 &gt; $0.95</Eq>, 'right', { left: true }],
    ], { intro: 'Look at the cents only when the dollars are the *same*.' }),
    truefalse('mc-tf', 'Is it true?', [
      ['$5.05 is more than $5.50.', false, 'Same dollars. 5¢ < 50¢.'],
      ['$10.00 is more than $9.99.', true, '10 dollars > 9 dollars.'],
      ['$0.80 is the same as 80¢.', true, '0 dollars and 80 cents.'],
    ]),
    quiz('mc-chk', [
      ['Which is more?', ['$6.70', '$7.06'], 1, 'Compare the dollars.'],
      ['Which is cheaper?', ['$2.45', '$2.54'], 0, 'Same dollars. Compare the cents.'],
    ]),
  ],
  'tb2b-c10-wordas': [
    learn('ms-how', 'Adding and subtracting money', [
      ['kai', 'Dollars with dollars, cents with cents.', <Eq key="a">$3.40 + $2.35 = $5.75</Eq>, null, { top: true }],
      ['jessie', '60¢ + 70¢ = 130¢ = $1.30!', <Eq key="b">$2.60 + $1.70 = $4.30</Eq>, null, { left: true }],
      ['pip', 'Change: *count up* from the price.', <Stack key="c" gap={0.3}><Eq size={0.8}>$6.50 → $7: 50¢</Eq><Eq size={0.8}>$7 → $10: $3</Eq></Stack>, null, { top: true }],
    ], { intro: '100¢ make $1. Change = what you paid − the price.', payoff: <span>$10 − $6.50 = $3.50</span> }),
    example('ms-wk', 'Money word problem', 'Zhiwei bought a book for $7.45 and a pen for $1.80. He paid with $10. How much change did he get?', [
      ['kai', 'Cost: $7.45 + $1.80 = *$9.25*.', <Eq key="a">$7.45 + $1.80 = $9.25</Eq>, null, { top: true }],
      ['bolt', 'Change: count up from $9.25 to $10.', <BarBox key="b" unit="$" rows={[{ parts: [{ v: 925, label: '$9.25' }, { v: 75, w: 120, label: '?', tone: 3 }] }]} total={{ v: '$10' }} />, null, { top: true, left: true, wide: true }],
    ], { payoff: <span>He got <b>$0.75</b> (75¢) change.</span> }),
    oops('ms-wo', '100 cents make a dollar', [
      ['bolt', '$2.60 + $1.70 = $3.130', <Scrawl key="a" note="cents go up to 99">$3.130</Scrawl>, 'wrong'],
      ['pip', '130¢ = $1 and 30¢. *$4.30*.', <Eq key="b">$2.60 + $1.70 = $4.30</Eq>, 'right', { left: true }],
    ], { intro: '100¢ or more? Change *100¢ into $1*.' }),
    quiz('ms-chk', [
      ['$4.25 + $3.50 = ?', ['$7.75', '$7.57', '$1.25'], 0, 'Dollars, then cents.'],
      ['$5 − $1.20 = ?', ['$4.20', '$3.80', '$6.20'], 1, 'Count up from $1.20.'],
    ]),
  ],
  'tb2b-c10-wordmd': [
    learn('mmd-how', 'Multiplying and dividing money', [
      ['kai', '4 pens at $3 each.', <Groups key="a" g={4} each={3} sprite="pencil" size={0.6} />, null, { top: true, wide: true }],
      ['jessie', '4 × $3 = *$12*.', <Eq key="b">4 × $3 = $12</Eq>, null, { left: true }],
      ['pip', '$20 shared by 5: *$4* each.', <BarBox key="c" unit="$" rows={[{ parts: [4, 4, 4, 4, 4].map((v) => ({ v, label: '?' })) }]} total={{ v: '$20' }} />, null, { top: true, wide: true }],
    ], { intro: 'Equal prices: *multiply*. Equal shares: *divide*.' }),
    example('mmd-wk', 'Multiply then subtract', 'Maya bought 5 erasers at $2 each. She paid with $20. How much change did she get?', [
      ['kai', 'Cost: 5 × $2 = $10.', <Eq key="a">5 × $2 = $10</Eq>, null, { top: true }],
      ['pip', 'Change: $20 − $10 = *$10*.', <Eq key="b">$20 − $10 = $10</Eq>, null, { left: true }],
    ], { payoff: <span>Maya got <b>$10</b> change.</span> }),
    quiz('mmd-chk', [
      ['3 bags cost $5 each. Total?', ['$8', '$15', '$35'], 1, '3 × $5.'],
      ['$40 shared by 4 children. Each gets?', ['$10', '$36', '$44'], 0, '$40 ÷ 4.'],
      ['A drink costs $2. How many with $16?', ['8', '14', '18'], 0, '$16 ÷ $2.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 11: fractions
  'tb2b-c11-hq': [
    learn('hq-what', 'Halves and quarters', [
      ['kai', 'Cut a pizza into *2 equal parts*.', <FCircle key="a" d={2} shade={1} size={1.3} />, null, { top: true }],
      ['jessie', 'Each part is *one half*: 1/2.', <FracBar key="b" d={2} shade={1} />, null, { left: true }],
      ['pip', '4 equal parts? Each is *one quarter*: 1/4.', <FCircle key="c" d={4} shade={1} size={1.3} />, null, { top: true }],
    ], { intro: 'A *fraction* is part of a whole cut into *equal parts*.', payoff: <span>2 halves = 1 whole · 4 quarters = 1 whole</span> }),
    oops('hq-wo', 'Equal parts only', [
      ['bolt', '2 parts, so each is a half!', <Uneven key="a" />, 'wrong'],
      ['pip', 'The parts are *not equal*. Not halves.', <FCircle key="b" d={2} shade={1} size={1.2} />, 'right', { left: true }],
    ], { intro: 'Halves and quarters must be *equal* parts.' }),
    quiz('hq-chk', [
      ['What fraction is shaded?', ['1/2', '1/4', '1/3'], 1, 'How many equal parts?', <FCircle key="a" d={4} shade={1} size={1} />],
      ['How many quarters make 1 whole?', ['2', '4', '1'], 1, 'Count the equal parts.'],
    ]),
  ],
  'tb2b-c11-more': [
    learn('fm-what', 'Numerator and denominator', [
      ['kai', '5 equal parts. 3 are shaded.', <FracBar key="a" d={5} shade={3} name="?" />, null, { top: true }],
      ['jessie', 'The *denominator* counts all the parts: 5.', <FracBar key="b" d={5} shade={3} name="?/5" />, null, { top: true, left: true }],
      ['pip', 'The *numerator* counts the shaded parts: *3/5*.', <FracBar key="c" d={5} shade={3} />],
    ], { intro: 'The *numerator* is on top. The *denominator* is below.', payoff: <span>3/5: three fifths</span> }),
    example('fm-wk', 'Name the fraction', 'A chocolate bar has 8 equal pieces. Kavya ate 3. What fraction did she eat? What fraction is left?', [
      ['kai', '8 equal pieces. 3 eaten.', <FracBar key="a" d={8} shade={3} />, null, { top: true }],
      ['pip', '5 are left: *5/8*.', <FracBar key="b" d={8} shade={5} colour="#9fd0ff" />, null, { left: true }],
    ], { payoff: <span>She ate <b>3/8</b>. <b>5/8</b> is left.</span> }),
    oops('fm-wo', 'Count all the parts', [
      ['bolt', '3 shaded, 5 not. That is 3/5!', <FracBar key="a" d={8} shade={3} name="3/5" />, 'wrong'],
      ['pip', 'The denominator counts *all* 8 parts: *3/8*.', <FracBar key="b" d={8} shade={3} />, 'right', { left: true }],
    ], { intro: 'The denominator is the number of *all* the equal parts.' }),
    match('fm-match', 'Fractions', [
      [<FracBar key="a" d={4} shade={3} name=" " w={10} />, '3/4'],
      [<FracBar key="b" d={3} shade={1} name=" " w={10} />, '1/3'],
      [<FracBar key="c" d={6} shade={5} name=" " w={10} />, '5/6'],
      [<FracBar key="d" d={5} shade={2} name=" " w={10} />, '2/5'],
    ], [1, 3, 0, 2], 'Count the shaded parts and all the parts.', 'Shaded parts over all the parts.'),
    quiz('fm-chk', [
      ['What fraction is shaded?', ['2/6', '2/4', '4/6'], 0, 'How many parts in all?', <FracBar key="a" d={6} shade={2} name=" " />],
      ['In 5/7, the denominator is …', ['5', '7', '12'], 1, 'The number below the line.'],
    ]),
  ],
  'tb2b-c11-compare': [
    learn('fc-how', 'Comparing fractions', [
      ['kai', 'Same denominator? Compare the numerators.', <Stack key="a" gap={0.4}><FracBar d={5} shade={3} /><FracBar d={5} shade={2} colour="#9fd0ff" /></Stack>, null, { top: true }],
      ['jessie', '3/5 > 2/5: more parts of the same size.', <Eq key="b">3/5 &gt; 2/5</Eq>, null, { left: true }],
      ['pip', 'Numerator 1? More parts means *smaller* parts.', <Stack key="c" gap={0.4}><FracBar d={2} shade={1} /><FracBar d={4} shade={1} colour="#9fd0ff" /></Stack>, null, { top: true }],
    ], { intro: 'Draw the bars the *same length*, then compare.', payoff: <span>1/2 &gt; 1/4</span> }),
    oops('fc-wo', 'A bigger denominator is not bigger', [
      ['bolt', '8 > 3, so 1/8 > 1/3!', <Scrawl key="a" note="compared denominators">1/8 &gt; 1/3</Scrawl>, 'wrong'],
      ['pip', 'Eighths are smaller pieces. *1/3 > 1/8*.', <Stack key="b" gap={0.4}><FracBar d={3} shade={1} /><FracBar d={8} shade={1} colour="#9fd0ff" /></Stack>, 'right', { left: true }],
    ], { intro: 'Cut into *more* parts, each part is *smaller*.' }),
    cheat('fc-rem', 'Comparing fractions', [
      [<Eq key="a">3/5 &gt; 2/5</Eq>, 'Same denominator: bigger *numerator* wins'],
      [<Eq key="b">1/2 &gt; 1/4</Eq>, 'Numerator 1: smaller *denominator* wins'],
    ], 'Draw bars to check!'),
    quiz('fc-chk', [
      ['Which is greater?', ['4/7', '6/7'], 1, 'Same denominator.'],
      ['Which is greater?', ['1/5', '1/3'], 1, 'Fewer parts are bigger.'],
    ]),
  ],
  'tb2b-c11-addsub': [
    learn('fa-how', 'Adding and subtracting fractions', [
      ['kai', '1/5 + 2/5. Same-sized parts.', <FracBar key="a" d={5} shade={3} name="1/5 + 2/5" />, null, { top: true }],
      ['jessie', 'Add the numerators: *3/5*. Fifths stay fifths.', <Eq key="b">1/5 + 2/5 = 3/5</Eq>, null, { left: true }],
      ['pip', '1 whole − 3/8? 1 whole = 8/8. *5/8* left.', <Eq key="c">8/8 − 3/8 = 5/8</Eq>, null, { top: true }],
    ], { intro: 'Same denominator: add or subtract the *numerators* only.' }),
    example('fa-wk', 'A fraction story', 'Elena ate 2/8 of a pie. Omar ate 3/8 of it. What fraction of the pie was left?', [
      ['kai', 'Eaten: 2/8 + 3/8 = 5/8.', <FracBar key="a" d={8} shade={5} />, null, { top: true }],
      ['pip', 'Left: 8/8 − 5/8 = *3/8*.', <Eq key="b">8/8 − 5/8 = 3/8</Eq>, null, { left: true }],
    ], { payoff: <span><b>3/8</b> of the pie was left.</span> }),
    oops('fa-wo', 'Do not add the denominators', [
      ['bolt', '1/5 + 2/5 = 3/10', <Scrawl key="a" note="added the denominators">3/10</Scrawl>, 'wrong'],
      ['pip', 'The parts are still fifths: *3/5*.', <FracBar key="b" d={5} shade={3} />, 'right', { left: true }],
    ], { intro: 'The denominator names the *size* of the parts. It stays the same.' }),
    quiz('fa-chk', [
      ['2/7 + 4/7 = ?', ['6/14', '6/7', '2/7'], 1, 'Add the numerators only.'],
      ['5/6 − 1/6 = ?', ['4/6', '4/0', '6/6'], 0, 'Subtract the numerators only.'],
      ['1 whole − 1/4 = ?', ['3/4', '1/3', '0/4'], 0, '1 whole = 4/4.'],
    ]),
  ],
}
