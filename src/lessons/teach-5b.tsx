import type { SlideDef } from './decks'
import { Eq } from './teach'
import { Table } from './teach-vis'
import { PercentGrid, RateArrows } from './p5'
import { Fig, angleSpec, quadPts, quadSpec, trapPts, tri, type FigSpec, type P } from './p5g'
import { Scrawl, Stack, cheat, example, learn, match, oops, quiz, truefalse } from './teach-comic'
import { BarBox, FracSteps, NumSteps, Pie } from './teach-comic-pics'

/**
 * Teaching slides for Textbook 5B as comic strips: decimals × and ÷ by
 * 10, 100 and 1000, rate, percentage, angles, triangles and four-sided figures.
 */

const fig = (k: string, spec: FigSpec, size = 14) => <Fig key={k} spec={{ ...spec, text: 1.6 }} size={size * 2.2} />
const qfig = (k: string, pts: [P, P, P, P], o: Parameters<typeof quadSpec>[1], size = 12) => fig(k, quadSpec(pts, o), size)
const arc = (from: number, to: number, text: string, big?: boolean) => ({ from, to, text, big })
const onLine = (rays: number[], arcs: ReturnType<typeof arc>[], names: string[], o = 'O') => angleSpec({ rays, arcs, names, o, h: 7, at: [6, 5.8] })

const DEC = ['tens', 'ones', 'tenths', 'hundredths', 'thousandths']
const UNITS = ['1 km = 1000 m', '1 m = 100 cm', '1 kg = 1000 g', '1 ℓ = 1000 ml']

const LINE_2 = onLine([0, 50, 180], [arc(0, 1, '50°'), arc(1, 2, '?')], ['B', 'C', 'A'])
const LINE_3 = onLine([0, 40, 110, 180], [arc(0, 1, '40°'), arc(1, 2, 'x'), arc(2, 3, '70°')], ['B', 'D', 'C', 'A'])
const CROSS = angleSpec({ rays: [0, 58, 180, 238], arcs: [arc(0, 1, '58°'), arc(1, 2, 'b'), arc(2, 3, 'c'), arc(3, 0, 'd')], names: ['B', 'C', 'A', 'D'] })
const POINT_4 = angleSpec({ rays: [0, 60, 130, 260], arcs: [arc(0, 1, '60°'), arc(1, 2, '70°'), arc(2, 3, '130°'), arc(3, 0, '100°')] })
const POINT_H = angleSpec({ rays: [0, 90, 200], arcs: [arc(1, 2, '110°'), arc(2, 0, 'h')], rights: [[0, 1]], o: '' })
const POINT_X = angleSpec({ rays: [0, 25, 47], arcs: [arc(0, 1, '25°'), arc(1, 2, 'x'), arc(2, 0, '313°', true)], o: '' })
const UNK_Q = angleSpec({ rays: [0, 63, 108, 152, 180, 243, 332], arcs: [arc(0, 1, '63°'), arc(1, 2, '45°'), arc(2, 3, 'q'), arc(6, 0, '28°')], names: ['B', 'D', '', 'E', 'A', 'C', 'F'] })
const UNK_R = angleSpec({ rays: [0, 90, 150, 180], arcs: [arc(1, 2, '60°'), arc(2, 3, 'r')], rights: [[0, 1]], names: ['B', 'C', 'D', 'A'] })

const T_EQUI = tri(60, 60, { names: ['F', 'E', 'D'], at: [{ text: '60°' }, { text: '60°' }, { text: '60°' }], ticks: [[0, 1], [1, 2], [2, 0]] })
const T_ISO = tri(70, 70, { names: ['L', 'K', 'J'], at: [{ text: '70°' }, { text: '70°' }], ticks: [[0, 2], [1, 2]] })
const T_RIGHT = tri(90, 35, { names: ['H', 'G', 'I'], at: [{ right: true }] })
const T_ACUTE = tri(65, 55, { names: ['P', 'Q', 'R'], at: [{ text: '65°' }, { text: '55°' }, { text: '60°' }] })
const T_OBT = tri(120, 25, { names: ['B', 'C', 'A'], L: 7, at: [{ text: '120°' }, { text: '25°' }, { text: '35°' }] })
const T_XYZ = tri(35, 50, { names: ['X', 'Y', 'Z'], at: [{ text: '35°' }, { text: '50°' }, { text: '?' }] })
const T_ABC = tri(56, 56, { names: ['C', 'B', 'A'], at: [{ text: '?' }, { text: '?' }, { text: '68°' }], ticks: [[0, 2], [1, 2]] })
const T_KLM = tri(90, 40, { names: ['L', 'M', 'K'], at: [{ right: true }, { text: '40°' }, { text: '?' }] })
const T_RIGHT_ISO = tri(45, 45, { at: [{ text: '45°' }, { text: '45°' }, { right: true }], ticks: [[0, 2], [1, 2]] })
const T_DRAW = tri(50, 45, { names: ['B', 'C', 'A'], at: [{ text: '50°' }, { text: '45°' }], extra: (_, [b, c]) => ({ dims: [{ a: b, b: c, text: '5 cm', off: -0.8 }] }) })
const T_DRAW_B = tri(50, 45, { names: ['B', 'C', ''], at: [{ text: '50°' }], extra: (_, [b, c]) => ({ dims: [{ a: b, b: c, text: '5 cm', off: -0.8 }] }) })

const PARA = quadPts('parallelogram', 65)
const RHOM = quadPts('rhombus', 60)
const TRAP = trapPts(65, 50)
const EFGH = ['E', 'F', 'G', 'H']
const PQRS = ['P', 'Q', 'R', 'S']
const SCHOOL = [{ name: 'bus', v: 50 }, { name: 'car', v: 25 }, { name: 'walk', v: 15 }, { name: 'cycle', v: 10 }]
/** A bar of 100%, cut into parts. */
const pct = (k: string, whole: string, parts: [number, string][]) => <BarBox key={k} rows={[{ parts: parts.map(([v, label], i) => ({ v, label, tone: (i % 4) as 0 | 1 | 2 | 3 })) }]} total={{ v: whole }} />

export const TEACH_5B: Record<string, SlideDef[]> = {
  // ---------------------------------------------------------------- Ch 7: decimals
  'tb5b-c7-mul10': [
    learn('dm-how', 'Multiplying decimals by 10, 100 and 1000', [
      ['kai', '× 10: every digit moves *1 place left*.', <Table key="a" head={DEC.slice(1, 4)} rows={[['0', '2', '5'], ['2', '5', '']]} hi={1} />, null, { top: true }],
      ['jessie', '× 100: two places. × 1000: three.', <NumSteps key="b" steps={['0.25', '× 10', '2.5', '× 10', '25', '× 10', '250']} />, null, { top: true, left: true, wide: true }],
      ['pip', 'Count the zeros in 10, 100, 1000.', <Eq key="c" size={0.8}>3.064 × 1000 = 3064</Eq>, null, { top: true }],
    ], { intro: 'The number gets 10, 100 or 1000 *times bigger*.' }),
    oops('dm-wo', 'Do not just add a zero', [
      ['bolt', '0.25 × 10 = 0.250', <Scrawl key="a" note="same as 0.25">0.250</Scrawl>, 'wrong'],
      ['pip', 'The digits move: *2.5*.', <NumSteps key="b" steps={['0.25', '× 10', '2.5']} />, 'right', { left: true }],
    ], { intro: '× 10 must make the number *10 times bigger*.' }),
    quiz('dm-chk', [
      ['0.7 × 10 = ?', ['7', '0.70', '70'], 0, 'One place left.'],
      ['1.36 × 100 = ?', ['136', '13.6', '1360'], 0, 'Two places left.'],
      ['0.045 × 1000 = ?', ['45', '4.5', '450'], 0, 'Three places left.'],
    ]),
  ],
  'tb5b-c7-multens': [
    learn('dt-how', 'Multiplying by tens, hundreds and thousands', [
      ['kai', '0.3 × 40: × 4, then × 10.', <NumSteps key="a" steps={['0.3', '× 4', '1.2', '× 10', '12']} />, null, { top: true, wide: true }],
      ['jessie', '2.15 × 300: × 3, then × 100.', <NumSteps key="b" steps={['2.15', '× 3', '6.45', '× 100', '645']} />, null, { top: true, left: true, wide: true }],
      ['pip', 'Either order works. Pick the easier one!', <Eq key="c" size={0.8}>0.3 × 10 × 4 = 12</Eq>],
    ], { intro: 'Split it: 40 = 4 × 10.' }),
    example('dt-wk', 'A word problem', 'A bottle holds 1.25 ℓ of water. How much water is in 60 bottles?', [
      ['kai', '60 = 6 × 10. First 1.25 × 6.', <Eq key="a">1.25 × 6 = 7.5</Eq>, null, { top: true }],
      ['pip', 'Then × 10: *75 ℓ*.', <NumSteps key="b" steps={['1.25', '× 6', '7.5', '× 10', '75']} />, null, { left: true, wide: true }],
    ], { payoff: <span>There are <b>75 ℓ</b> of water.</span> }),
    quiz('dt-chk', [
      ['0.8 × 30 = ?', ['24', '2.4', '240'], 0, '0.8 × 3 = 2.4.'],
      ['1.2 × 500 = ?', ['600', '60', '6000'], 0, '1.2 × 5 = 6.'],
      ['0.09 × 4000 = ?', ['360', '36', '3600'], 0, '0.09 × 4 = 0.36.'],
    ]),
  ],
  'tb5b-c7-div10': [
    learn('dd-how', 'Dividing decimals by 10, 100 and 1000', [
      ['kai', '÷ 10: every digit moves *1 place right*.', <Table key="a" head={DEC.slice(0, 4)} rows={[['3', '5', '6', ''], ['', '3', '5', '6']]} hi={1} />, null, { top: true, wide: true }],
      ['jessie', '÷ 100: two places. Write *0* in the ones.', <NumSteps key="b" steps={['35.6', '÷ 10', '3.56', '÷ 10', '0.356']} />, null, { top: true, left: true, wide: true }],
      ['pip', '÷ 1000: the tenths need a zero too.', <Eq key="c">35.6 ÷ 1000 = 0.0356</Eq>],
    ], { intro: 'The number gets 10, 100 or 1000 *times smaller*.' }),
    oops('dd-wo', 'Keep every place', [
      ['bolt', '4.2 ÷ 100 = 0.42', <Scrawl key="a" note="moved only 1 place">0.42</Scrawl>, 'wrong'],
      ['pip', 'Two places: *0.042*.', <NumSteps key="b" steps={['4.2', '÷ 10', '0.42', '÷ 10', '0.042']} />, 'right', { left: true, wide: true }],
    ], { intro: 'A zero holds the *empty* tenths place.' }),
    quiz('dd-chk', [
      ['6.7 ÷ 10 = ?', ['0.67', '67', '0.067'], 0, 'One place right.'],
      ['52 ÷ 100 = ?', ['0.52', '5.2', '0.052'], 0, 'Two places right.'],
      ['9.4 ÷ 1000 = ?', ['0.0094', '0.094', '0.94'], 0, 'Three places right.'],
    ]),
  ],
  'tb5b-c7-divtens': [
    learn('dv-how', 'Dividing by tens, hundreds and thousands', [
      ['kai', '2.4 ÷ 30: ÷ 3, then ÷ 10.', <NumSteps key="a" steps={['2.4', '÷ 3', '0.8', '÷ 10', '0.08']} />, null, { top: true, wide: true }],
      ['jessie', '56 ÷ 700: ÷ 7, then ÷ 100.', <NumSteps key="b" steps={['56', '÷ 7', '8', '÷ 100', '0.08']} />, null, { top: true, left: true, wide: true }],
      ['pip', 'Multiply back to check ✓', <Eq key="c" size={0.8}>0.08 × 30 = 2.4</Eq>],
    ], { intro: 'Split the divisor: 30 = 3 × 10.' }),
    example('dv-wk', 'Sharing a length', 'A 9.6 m rope is cut into 40 equal pieces. How long is each piece?', [
      ['kai', '÷ 4 first: 9.6 ÷ 4 = 2.4.', <Eq key="a">9.6 ÷ 4 = 2.4</Eq>, null, { top: true }],
      ['pip', 'Then ÷ 10: *0.24 m*.', <NumSteps key="b" steps={['9.6', '÷ 4', '2.4', '÷ 10', '0.24']} />, null, { left: true, wide: true }],
    ], { payoff: <span>Each piece is <b>0.24 m</b> long.</span> }),
    quiz('dv-chk', [
      ['3.6 ÷ 40 = ?', ['0.09', '0.9', '9'], 0, '3.6 ÷ 4 = 0.9.'],
      ['48 ÷ 600 = ?', ['0.08', '0.8', '8'], 0, '48 ÷ 6 = 8.'],
      ['2.1 ÷ 300 = ?', ['0.007', '0.07', '0.7'], 0, '2.1 ÷ 3 = 0.7.'],
    ]),
  ],
  'tb5b-c7-convert': [
    learn('cv-how', 'Converting measurements', [
      ['kai', 'Know the links between units.', <Stack key="a" gap={0.2}>{UNITS.map((u) => <Eq key={u} size={0.6}>{u}</Eq>)}</Stack>, null, { top: true }],
      ['jessie', 'Big unit → small unit: *multiply*.', <Eq key="b">2.5 km = 2500 m</Eq>, null, { top: true, left: true }],
      ['pip', 'Small unit → big unit: *divide*.', <Eq key="c">65 m = 0.065 km</Eq>, null, { top: true }],
    ], { intro: 'Smaller units: *more* of them. Bigger units: *fewer*.', payoff: <span>1.35 m = 1 m 35 cm</span> }),
    example('cv-wk', 'Kilograms and grams', 'Write 7 kg 472 g in kilograms, and 2.05 kg in kilograms and grams.', [
      ['kai', '472 g ÷ 1000 = 0.472 kg.', <Eq key="a">7 kg 472 g = 7.472 kg</Eq>, null, { top: true }],
      ['pip', '0.05 kg × 1000 = 50 g.', <Eq key="b">2.05 kg = 2 kg 50 g</Eq>, null, { left: true }],
    ], { payoff: <span><b>7.472 kg</b> and <b>2 kg 50 g</b></span> }),
    oops('cv-wo', 'Hundredths of a metre', [
      ['bolt', '2 m 3 cm = 2.3 m', <Scrawl key="a" note="that is 2 m 30 cm">2.3 m</Scrawl>, 'wrong'],
      ['pip', '3 cm = 3/100 m: *2.03 m*.', <Eq key="b">2 m 3 cm = 2.03 m</Eq>, 'right', { left: true }],
    ], { intro: '3 cm goes in the *hundredths* place.' }),
    quiz('cv-chk', [
      ['0.54 m = ?', ['54 cm', '5.4 cm', '540 cm'], 0, '× 100.'],
      ['12.06 km = ?', ['12 060 m', '12 600 m', '1206 m'], 0, '× 1000.'],
      ['901 g = ?', ['0.901 kg', '9.01 kg', '90.1 kg'], 0, '÷ 1000.'],
    ]),
  ],
  'tb5b-c7-word': [
    example('dw-wk1', 'Find one, then many', '1000 sheets of paper have a mass of 4.5 kg. Find the mass of 30 sheets, in grams.', [
      ['kai', '1 sheet: 4.5 ÷ 1000 = 0.0045 kg = *4.5 g*.', <Eq key="a" size={0.8}>0.0045 kg = 4.5 g</Eq>, null, { top: true }],
      ['pip', '30 sheets: 4.5 × 30 = *135 g*.', <NumSteps key="b" steps={['4.5', '× 3', '13.5', '× 10', '135']} />, null, { left: true, wide: true }],
    ], { payoff: <span>30 sheets have a mass of <b>135 g</b>.</span> }),
    example('dw-wk2', 'Change the units last', 'Arjun runs 2.4 km a day. How many metres does he run in 20 days?', [
      ['kai', '2.4 × 20 = 48 km.', <Eq key="a">2.4 × 20 = 48</Eq>, null, { top: true }],
      ['pip', '48 km × 1000 = *48 000 m*.', <Eq key="b">48 km = 48 000 m</Eq>, null, { left: true }],
    ], { payoff: <span>He runs <b>48 000 m</b>.</span> }),
    cheat('dw-rem', 'Decimals', [
      [<Eq key="a" size={0.7}>0.25 × 100 = 25</Eq>, '×: digits move *left*'],
      [<Eq key="b" size={0.7}>35.6 ÷ 100 = 0.356</Eq>, '÷: digits move *right*'],
      [<Eq key="c" size={0.7}>× 40 = × 4 × 10</Eq>, 'Split tens'],
      [<Eq key="d" size={0.7}>2.5 km = 2500 m</Eq>, 'Big → small: multiply'],
    ], 'Check the unit asked for!'),
    quiz('dw-chk', [
      ['100 stickers cost $85. One sticker costs?', ['$0.85', '$8.50', '$0.085'], 0, '$85 ÷ 100.'],
      ['A tap drips 0.03 ℓ a minute. ml in 60 minutes?', ['1800 ml', '180 ml', '18 ml'], 0, '1.8 ℓ × 1000.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 8: rate
  'tb5b-c8-rate': [
    learn('rt-what', 'What is a rate?', [
      ['kai', '*50 copies per minute*: that is a rate.', <RateArrows key="a" heads={['time', 'copies']} rows={[['1 min', '50']]} ops={[]} />, null, { top: true }],
      ['jessie', '*Use* it: 5 min → 5 × 50 = *250*.', <RateArrows key="b" heads={['time', 'copies']} rows={[['1 min', '50'], ['5 min', '250']]} ops={['× 5']} ask={1} />, null, { top: true, left: true }],
      ['pip', '*Find* it: 300 in 5 min → *60 per min*.', <RateArrows key="c" heads={['time', 'pages']} rows={[['5 min', '300'], ['1 min', '60']]} ops={['÷ 5']} ask={1} />, null, { top: true }],
    ], { intro: 'A *rate* is an amount for *each one unit*.', payoff: <span>Do the same thing to both sides.</span> }),
    example('rt-wk', 'Find 1, then multiply', 'A wheel turns 42 times in 3 minutes. How many times in 7 minutes?', [
      ['kai', '1 min first: 42 ÷ 3 = 14.', <RateArrows key="a" heads={['time', 'turns']} rows={[['3 min', '42'], ['1 min', '14']]} ops={['÷ 3']} ask={1} />, null, { top: true }],
      ['pip', '7 min: 14 × 7 = *98*.', <RateArrows key="b" heads={['time', 'turns']} rows={[['3 min', '42'], ['1 min', '14'], ['7 min', '98']]} ops={['÷ 3', '× 7']} ask={2} />, null, { left: true }],
    ], { payoff: <span>It turns <b>98</b> times.</span> }),
    oops('rt-wo', 'Which way to divide', [
      ['bolt', '$75 for 5 hours: 5 ÷ 75', <Scrawl key="a" note="hours ÷ dollars?">5 ÷ 75</Scrawl>, 'wrong'],
      ['pip', 'Amount ÷ hours: *$15 per hour*.', <RateArrows key="b" heads={['time', 'pay']} rows={[['5 h', '$75'], ['1 h', '$15']]} ops={['÷ 5']} ask={1} />, 'right', { left: true }],
    ], { intro: 'The rate is the amount for *1 hour*.' }),
    quiz('rt-chk', [
      ['A tap fills 12 ℓ in 6 min. The rate?', ['2 ℓ per min', '72 ℓ per min', '6 ℓ per min'], 0, '12 ÷ 6.'],
      ['$11 per hour. Pay for 8 hours?', ['$88', '$19', '$80'], 0, '11 × 8.'],
      ['Types 80 words per min. Time for 400 words?', ['5 min', '320 min', '50 min'], 0, '400 ÷ 80.'],
    ]),
  ],
  'tb5b-c8-word': [
    learn('rw-steps', 'Charges in steps', [
      ['kai', '$1.20 first hour, $0.60 each extra ½ h.', <Table key="a" head={['time', 'charge']} rows={[['first hour', '$1.20'], ['each extra ½ h', '$0.60']]} />, null, { top: true }],
      ['jessie', '2 h 20 min: 1 h 20 min after the first hour.', <Eq key="b" size={0.8}>2 h 20 min − 1 h = 1 h 20 min</Eq>, null, { left: true }],
      ['pip', 'A part counts as a whole step: 3 × $0.60.', <Eq key="c" size={0.8}>$1.20 + $1.80 = $3.00</Eq>, null, { top: true }],
    ], { intro: 'Charge the *first part*, then count the rest in *steps*.' }),
    example('rw-rent', 'A first charge, then a rate', 'A kayak costs $15 for the first hour and $8 for each extra hour. Omar rents it for 4 hours. How much does he pay?', [
      ['kai', 'Extra hours: 4 − 1 = 3.', <Eq key="a">3 × $8 = $24</Eq>, null, { top: true }],
      ['pip', 'Add the first hour: *$39*.', <Eq key="b">$15 + $24 = $39</Eq>, null, { left: true }],
    ], { payoff: <span>He pays <b>$39</b>.</span> }),
    example('rw-post', 'Read the table', 'A letter weighs 80 g. Find the postage.', [
      ['kai', '80 g is more than 50 g, not more than 100 g.', <Table key="a" head={['mass up to', 'charge']} rows={[['50 g', '$2.65'], ['100 g', '$2.85'], ['250 g', '$3.15']]} hi={1} />, null, { top: true }],
      ['pip', 'Row “up to 100 g”: *$2.85*.', <Eq key="b">$2.85</Eq>, null, { left: true }],
    ], { payoff: <span>The postage is <b>$2.85</b>.</span> }),
    quiz('rw-chk', [
      ['Parking as before. 1 h 30 min costs?', ['$1.80', '$1.20', '$2.40'], 0, '$1.20 + 1 half hour.'],
      ['$40 first hour, $25 each extra hour. 3 hours?', ['$90', '$75', '$120'], 0, '$40 + 2 × $25.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 9: percentage
  'tb5b-c9-percent': [
    learn('pc-what', 'Per cent: out of 100', [
      ['kai', '*35 of the 100* squares are shaded.', <PercentGrid key="a" shaded={35} />, null, { top: true }],
      ['jessie', 'We write *35%*: “thirty-five per cent”.', <Eq key="b">35% = 35/100 = 0.35</Eq>, null, { left: true }],
      ['pip', 'The whole is *100%*. The rest is 65%.', pct('c', '100%', [[35, '35%'], [65, '65%']]), null, { top: true, wide: true }],
    ], { intro: '*%* means *out of 100*.' }),
    oops('pc-wo', 'Per cent is out of 100', [
      ['bolt', '7 out of 100 = 70%', <Scrawl key="a" note="70 out of 100">70%</Scrawl>, 'wrong'],
      ['pip', '7 hundredths = *7%*.', <PercentGrid key="b" shaded={7} />, 'right', { left: true }],
    ], { intro: 'The number of hundredths *is* the percentage.' }),
    quiz('pc-chk', [
      ['48 of 100 squares shaded. Percentage?', ['48%', '52%', '4.8%'], 0, 'Out of 100.'],
      ['48% shaded. Percentage not shaded?', ['52%', '48%', '62%'], 0, '100% − 48%.'],
      ['9% as a fraction?', ['9/100', '9/10', '1/9'], 0, 'Out of 100.'],
    ]),
  ],
  'tb5b-c9-convert': [
    learn('pv-how', 'Fractions, decimals and percentages', [
      ['kai', 'Fraction → %: make the denominator *100*.', <FracSteps key="a" steps={['3/4', '×25', '75/100']} />, null, { top: true }],
      ['jessie', 'Decimal → %: count hundredths.', <Eq key="b">0.6 = 0.60 = 60%</Eq>, null, { left: true }],
      ['pip', '% → fraction: over 100, then simplify.', <FracSteps key="c" steps={['45/100', '÷5', '9/20']} />, null, { top: true }],
    ], { intro: 'Three ways to name the same amount.', payoff: <span>3/4 = 0.75 = 75%</span> }),
    example('pv-wk', 'Compare by converting', 'Which is greatest: 3/5, 0.58 or 62%?', [
      ['kai', 'Make all three percentages.', <Stack key="a" gap={0.3}><FracSteps steps={['3/5', '×20', '60/100']} /><Eq size={0.8}>0.58 = 58%</Eq></Stack>, null, { top: true }],
      ['pip', '60%, 58%, 62%: *62%* wins.', <Eq key="b">62% &gt; 60% &gt; 58%</Eq>, null, { left: true }],
    ], { payoff: <span><b>62%</b> is the greatest.</span> }),
    oops('pv-wo', 'Tenths are tens of per cent', [
      ['bolt', '0.7 = 7%', <Scrawl key="a" note="7 tenths, not 7 hundredths">7%</Scrawl>, 'wrong'],
      ['pip', '0.7 = 0.70 = *70%*.', <PercentGrid key="b" shaded={70} />, 'right', { left: true }],
    ], { intro: 'Write *two* decimal places first.' }),
    match('pv-match', 'Same amount', [
      ['9/25', '36%'],
      ['0.04', '4%'],
      ['13/20', '65%'],
      ['0.3', '30%'],
    ], [2, 0, 3, 1], 'Match each to its percentage.', 'Make it out of 100.'),
  ],
  'tb5b-c9-part': [
    learn('pp-how', 'Percentage of a whole', [
      ['kai', '18 of 50 pupils walk: 18/50 = 36/100 = *36%*.', pct('a', '50 pupils', [[36, '18 (36%)'], [64, '32 (64%)']]), null, { top: true, wide: true }],
      ['jessie', '30% of $80: 30/100 × 80 = *$24*.', pct('b', '$80', [[30, '$24 (30%)'], [70, '$56 (70%)']]), null, { top: true, left: true, wide: true }],
      ['pip', 'Quick way: 10% is ÷ 10. Then × 3.', <NumSteps key="c" steps={['$80', '÷ 10', '$8', '× 3', '$24']} />, null, { top: true, wide: true }],
    ], { intro: 'Part as % = *part/whole × 100%*.' }),
    example('pp-wk', 'The part not asked', '40 pupils. 25% wear glasses. How many do not?', [
      ['kai', '100% − 25% = 75% do not.', pct('a', '40 pupils', [[25, '25%'], [75, '75%']]), null, { top: true, wide: true }],
      ['pip', '75% of 40 = *30*.', <Eq key="b">75/100 × 40 = 30</Eq>, null, { left: true }],
    ], { payoff: <span><b>30</b> pupils do not wear glasses.</span> }),
    quiz('pp-chk', [
      ['12 out of 20 is …', ['60%', '12%', '40%'], 0, '12/20 = 60/100.'],
      ['15% of 200 = ?', ['30', '15', '300'], 0, '15 × 2.'],
      ['42 out of 50 = ?', ['84%', '42%', '92%'], 0, '× 2.'],
    ]),
  ],
  'tb5b-c9-pie': [
    learn('pi-how', 'Pie charts in percentages', [
      ['kai', 'The whole circle is *100%*.', <Pie key="a" slices={SCHOOL} show="pct" />, null, { top: true }],
      ['jessie', 'The slices add to 100%.', <Eq key="b" size={0.7}>50% + 25% + 15% + 10% = 100%</Eq>, null, { left: true }],
      ['pip', '200 pupils. Walk: 15% of 200 = *30*.', <Eq key="c">15/100 × 200 = 30</Eq>, null, { top: true }],
    ], { intro: 'Half is *50%*. A quarter is *25%*.' }),
    truefalse('pi-tf', '200 pupils: true or false?', [
      ['50 pupils come by car.', true, '25% of 200 = 50.', <Pie key="a" slices={SCHOOL} show="pct" />],
      ['70 more come by bus than walk.', true, '100 − 30 = 70.'],
      ['Slices of 40% and 35% leave 35%.', false, '100% − 75% = 25%.'],
    ]),
  ],
  'tb5b-c9-gst': [
    learn('gs-how', 'GST, discount and interest', [
      ['kai', '*GST* is 9%, *added on*. $80 meal: +$7.20.', <Eq key="a">$80 + $7.20 = $87.20</Eq>, null, { top: true }],
      ['jessie', 'A *discount* is *taken off*. 15% off $60.', pct('b', '$60', [[85, '$51 paid (85%)'], [15, '$9']]), null, { top: true, left: true, wide: true }],
      ['pip', '*Interest* is added to savings: 2% of $500.', <Eq key="c">$500 + $10 = $510</Eq>, null, { top: true }],
    ], { intro: 'Find the % of the amount, then *add* or *take off*.' }),
    example('gs-wk', 'Discount, then GST', 'A $120 jacket has 20% off. Then 9% GST is added to the sale price. How much is paid?', [
      ['kai', '20% of $120 = $24. Sale price: $96.', <Eq key="a">$120 − $24 = $96</Eq>, null, { top: true }],
      ['bolt', 'GST on *$96*: 9/100 × 96 = $8.64.', <Eq key="b">9/100 × $96 = $8.64</Eq>, null, { top: true, left: true }],
      ['pip', 'Pay $96 + $8.64 = *$104.64*.', <Eq key="c">$96 + $8.64 = $104.64</Eq>],
    ], { payoff: <span><b>$104.64</b> is paid.</span> }),
    oops('gs-wo', 'A discount is subtracted', [
      ['bolt', '15% off $60: I pay $9.', <Scrawl key="a" note="that is the saving">$9</Scrawl>, 'wrong'],
      ['pip', 'Pay what is left: $60 − $9 = *$51*.', <Eq key="b">$60 − $9 = $51</Eq>, 'right', { left: true }],
    ], { intro: 'You pay *85%* of the price.' }),
    cheat('gs-rem', 'Percentage', [
      [<Eq key="a" size={0.7}>35% = 35/100</Eq>, '% means out of 100'],
      [<Eq key="b" size={0.7}>30/100 × $80</Eq>, '% of an amount'],
      [<Eq key="c" size={0.7}>+ 9%</Eq>, 'GST and interest: *added*'],
      [<Eq key="d" size={0.7}>− 15%</Eq>, 'Discount: *taken off*'],
    ], 'Whole = 100%!'),
    quiz('gs-chk', [
      ['9% GST on a $50 dinner?', ['$4.50', '$45', '$0.45'], 0, '9/100 × 50.'],
      ['A $200 bike, 10% off. Sale price?', ['$180', '$20', '$190'], 0, '$200 − $20.'],
      ['$1000 at 3% a year. After a year?', ['$1030', '$1300', '$1003'], 0, '+ $30.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 10: angles
  'tb5b-c10-line': [
    learn('al-how', 'Angles on a straight line', [
      ['kai', 'A straight line is a *half turn*: 180°.', fig('a', LINE_2, 10), null, { top: true }],
      ['jessie', '? = 180° − 50° = *130°*.', <Eq key="b">180° − 50° = 130°</Eq>, null, { left: true }],
      ['pip', 'Three angles: x = 180° − 40° − 70° = *70°*.', fig('c', LINE_3, 10), null, { top: true }],
    ], { intro: 'Angles on a straight line *add up to 180°*.' }),
    oops('al-wo', 'A line is 180°, not 360°', [
      ['bolt', '? = 360° − 50° = 310°', fig('a', LINE_2, 8), 'wrong'],
      ['pip', 'Half turn: 180° − 50° = *130°*.', fig('b', LINE_2, 8), 'right', { left: true }],
    ], { intro: '360° is a *whole* turn, round a point.' }),
    quiz('al-chk', [
      ['Two angles on a line. One is 65°. The other?', ['115°', '295°', '25°'], 0, '180° − 65°.'],
      ['30°, 90° and ? on a straight line.', ['60°', '240°', '120°'], 0, '180° − 120°.'],
    ]),
  ],
  'tb5b-c10-vert': [
    learn('av-how', 'Vertically opposite angles', [
      ['kai', 'Two lines cross at O: *4 angles*.', fig('a', CROSS, 10), null, { top: true }],
      ['jessie', 'Angles *across* from each other are *equal*.', <Eq key="b">c = 58°</Eq>, null, { left: true }],
      ['pip', 'Why? 58° + b = 180° and b + c = 180°.', <Eq key="c" size={0.8}>b = 122°, c = 58°</Eq>, null, { top: true }],
    ], { intro: '*Vertically opposite angles* are equal.', payoff: <span>58° + 122° + 58° + 122° = 360°</span> }),
    quiz('av-chk', [
      ['One angle is 48°. The vertically opposite angle?', ['48°', '132°', '312°'], 0, 'They are equal.'],
      ['The angle next to the 48°?', ['132°', '48°', '42°'], 0, 'On a straight line.'],
    ]),
  ],
  'tb5b-c10-point': [
    learn('ap-how', 'Angles at a point', [
      ['kai', 'A whole turn is *360°*.', fig('a', POINT_4, 10), null, { top: true }],
      ['jessie', '□ means 90°. So h = *160°*.', fig('b', POINT_H, 10), null, { top: true, left: true }],
      ['pip', 'The big *reflex* angle counts too. x = *22°*.', fig('c', POINT_X, 10)],
    ], { intro: 'Angles at a point *add up to 360°*.', payoff: <span>60° + 70° + 130° + 100° = 360°</span> }),
    quiz('ap-chk', [
      ['150°, 120° and ? at a point.', ['90°', '270°', '30°'], 0, '360° − 270°.'],
      ['Four equal angles at a point. Each?', ['90°', '45°', '120°'], 0, '360° ÷ 4.'],
    ]),
  ],
  'tb5b-c10-unknown': [
    example('au-wk', 'Use two rules', 'AB, CD and EF are straight lines meeting at O. Find ∠q.', [
      ['kai', '∠EOA = ∠FOB = 28°: vertically opposite.', fig('a', UNK_Q, 10), null, { top: true }],
      ['bolt', 'On line AB: 63° + 45° + q + 28° = 180°.', <Eq key="b" size={0.8}>63° + 45° + q + 28° = 180°</Eq>, null, { left: true }],
      ['pip', 'q = 180° − 136° = *44°*.', <Eq key="c">q = 44°</Eq>, null, { top: true }],
    ], { payoff: <span>∠q = <b>44°</b></span> }),
    example('au-wk2', 'A right angle on a line', 'AOB is a straight line, ∠BOC = 90° and ∠COD = 60°. Find ∠r.', [
      ['kai', 'The other half of the line: ∠COA = 90°.', fig('a', UNK_R, 10), null, { top: true }],
      ['pip', 'r = 90° − 60° = *30°*.', <Eq key="b">90° − 60° = 30°</Eq>, null, { left: true }],
    ], { payoff: <span>∠r = <b>30°</b></span> }),
    cheat('au-rem', 'Angle facts', [
      [fig('a', LINE_2, 5), 'Straight line: *180°*'],
      [fig('b', CROSS, 5), 'Vertically opposite: *equal*'],
      [fig('c', POINT_4, 5), 'At a point: *360°*'],
    ], 'Name the fact for each step!'),
  ],

  // ---------------------------------------------------------------- Ch 11: triangles
  'tb5b-c11-types': [
    learn('tt-sides', 'Triangles by their sides', [
      ['kai', '*Equilateral*: 3 equal sides, all angles 60°.', fig('a', T_EQUI, 8), null, { top: true }],
      ['jessie', '*Isosceles*: 2 equal sides, 2 equal *base angles*.', fig('b', T_ISO, 8), null, { top: true, left: true }],
    ], { intro: 'The little *ticks* show which sides are equal.' }),
    learn('tt-angles', 'Triangles by their angles', [
      ['kai', '*Acute-angled*: all angles under 90°.', fig('a', T_ACUTE, 8), null, { top: true }],
      ['jessie', '*Right-angled*: one angle is 90°.', fig('b', T_RIGHT, 8), null, { top: true, left: true }],
      ['pip', '*Obtuse-angled*: one angle over 90°.', fig('c', T_OBT, 8)],
    ], { intro: 'One triangle can have *two names*.', payoff: <span>right-angled isosceles: 90°, 45°, 45°</span> }),
    quiz('tt-chk', [
      ['Angles 80°, 47° and 53°. Type?', ['acute-angled', 'obtuse-angled', 'right-angled'], 0, 'All under 90°.'],
      ['Sides 5 cm, 5 cm, 7 cm. Type?', ['isosceles', 'equilateral', 'right-angled'], 0, '2 equal sides.'],
      ['Which is right-angled isosceles?', ['90°, 45°, 45°', '90°, 60°, 30°', '60°, 60°, 60°'], 0, '2 equal angles and a right angle.', fig('q', T_RIGHT_ISO, 8)],
    ]),
  ],
  'tb5b-c11-sum': [
    learn('ts-how', 'The angle sum of a triangle', [
      ['kai', 'Tear off the corners: they make a *straight line*.', fig('a', T_ACUTE, 9), null, { top: true }],
      ['jessie', '∠Z = 180° − 35° − 50° = *95°*.', fig('b', T_XYZ, 9), null, { top: true, left: true }],
      ['pip', 'Right-angled? The others add to *90°*.', fig('c', T_KLM, 9)],
    ], { intro: 'The angles of a triangle *add up to 180°*.', payoff: <span>65° + 55° + 60° = 180°</span> }),
    quiz('ts-chk', [
      ['Two angles are 105° and 48°. The third?', ['27°', '207°', '37°'], 0, '180° − 153°.'],
      ['Right-angled, with a 55° angle. The third?', ['35°', '125°', '45°'], 0, '90° − 55°.'],
    ]),
  ],
  'tb5b-c11-unknown': [
    example('tu-iso', 'An isosceles triangle', 'ABC is isosceles with AB = AC and ∠A = 68°. Find ∠B.', [
      ['kai', '∠B + ∠C = 180° − 68° = 112°.', fig('a', T_ABC, 8), null, { top: true }],
      ['pip', 'Base angles are equal: 112° ÷ 2 = *56°*.', <Eq key="b">112° ÷ 2 = 56°</Eq>, null, { left: true }],
    ], { payoff: <span>∠B = <b>56°</b></span> }),
    oops('tu-wo', 'Halve what is left', [
      ['bolt', 'Top angle 30°. Base angle = 180° − 30° = 150°!', <Scrawl key="a" note="that is both base angles">150°</Scrawl>, 'wrong'],
      ['pip', 'Halve it: 150° ÷ 2 = *75°*.', <Eq key="b">(180° − 30°) ÷ 2 = 75°</Eq>, 'right', { left: true }],
    ], { intro: 'The two base angles *share* what is left.' }),
    cheat('tu-rem', 'Triangles', [
      [fig('a', T_EQUI, 6), '*Equilateral*: all 60°'],
      [fig('b', T_ISO, 6), '*Isosceles*: base angles equal'],
      [<Eq key="c" size={0.7}>a + b + c = 180°</Eq>, 'Angle sum'],
    ], 'Right-angled: the other two make 90°!'),
    quiz('tu-chk', [
      ['Isosceles, top angle 40°. Each base angle?', ['70°', '140°', '40°'], 0, '140° ÷ 2.'],
      ['Isosceles, base angle 35°. Top angle?', ['110°', '145°', '70°'], 0, '180° − 70°.'],
    ]),
  ],
  'tb5b-c11-draw': [
    example('td-how', 'Drawing a triangle', 'Draw triangle ABC with BC = 5 cm, ∠B = 50° and ∠C = 45°.', [
      ['kai', 'Draw BC 5 cm. Mark 50° at B.', fig('a', T_DRAW_B, 9), null, { top: true }],
      ['bolt', 'Mark 45° at C. The lines meet at A.', fig('b', T_DRAW, 9), null, { top: true, left: true }],
      ['pip', 'Check: ∠A = 180° − 50° − 45° = *85°*.', <Eq key="c">∠A = 85°</Eq>],
    ], { payoff: <span>ruler · protractor · set square</span> }),
    quiz('td-chk', [
      ['∠P = 70°, ∠Q = 60°. ∠R should be?', ['50°', '130°', '60°'], 0, '180° − 130°.'],
      ['Which tool draws a right angle quickly?', ['set square', 'protractor', 'compass'], 0, 'It has a 90° corner.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 12: four-sided figures
  'tb5b-c12-para': [
    learn('pg-how', 'A parallelogram', [
      ['kai', '*2 pairs of parallel sides*. Arrows show them.', qfig('a', PARA, { kind: 'parallelogram', angles: false }, 9), null, { top: true }],
      ['jessie', 'Opposite sides and angles are *equal*.', qfig('b', PARA, { kind: 'parallelogram', marks: false }, 9), null, { top: true, left: true }],
      ['pip', 'Between parallel sides: 115° + 65° = *180°*.', <Eq key="c">∠A + ∠D = 180°</Eq>],
    ], { intro: 'Rectangles and squares are *special parallelograms*.' }),
    quiz('pg-chk', [
      ['A parallelogram has a 70° angle. The others?', ['110°, 70°, 110°', '70°, 70°, 70°', '20°, 70°, 20°'], 0, 'Next angles add to 180°.'],
      ['PQRS is a parallelogram, PQ = 8 cm. SR = ?', ['8 cm', '4 cm', '16 cm'], 0, 'Opposite sides are equal.'],
    ]),
  ],
  'tb5b-c12-rhombus': [
    learn('rh-how', 'A rhombus', [
      ['kai', 'A parallelogram with *4 equal sides*.', qfig('a', RHOM, { kind: 'rhombus', angles: false, names: EFGH }, 8), null, { top: true }],
      ['jessie', 'Opposite angles are equal too.', qfig('b', RHOM, { kind: 'rhombus', marks: false, names: EFGH }, 8), null, { top: true, left: true }],
      ['pip', 'A diagonal makes 2 *isosceles* triangles.', qfig('c', RHOM, { kind: 'rhombus', marks: false, angles: false, names: EFGH, diag: [[0, 2]] }, 8)],
    ], { intro: 'A square is a rhombus with right angles.' }),
    quiz('rh-chk', [
      ['A rhombus with 6 cm sides. Perimeter?', ['24 cm', '12 cm', '36 cm'], 0, '4 equal sides.'],
      ['A rhombus has a 50° angle. The others?', ['130°, 50°, 130°', '50°, 50°, 50°', '40°, 50°, 40°'], 0, 'Like a parallelogram.'],
    ]),
  ],
  'tb5b-c12-trap': [
    learn('tz-how', 'A trapezium', [
      ['kai', '*Exactly one* pair of parallel sides: PQ // SR.', qfig('a', TRAP, { kind: 'trapezium', angles: false, names: PQRS }, 9), null, { top: true }],
      ['jessie', 'Between them: ∠P + ∠S = *180°*.', qfig('b', TRAP, { kind: 'trapezium', marks: false, names: PQRS }, 9), null, { top: true, left: true }],
      ['pip', 'Many shapes are trapeziums!', qfig('c', trapPts(90, 55), { kind: 'trapezium', angles: false }, 9)],
    ], { intro: '∠P + ∠Q is *not* 180°: PS and QR are not parallel.' }),
    quiz('tz-chk', [
      ['PQ // SR and ∠S = 72°. ∠P = ?', ['108°', '72°', '288°'], 0, 'Between parallel sides.'],
      ['Pairs of parallel sides in a trapezium?', ['one', 'two', 'none'], 0, 'Exactly one.'],
    ]),
  ],
  'tb5b-c12-unknown': [
    example('qu-para', 'In a parallelogram', 'ABCD is a parallelogram. ∠D = 65°. Find ∠A, ∠B and ∠C.', [
      ['kai', '∠A = 180° − 65° = 115°.', qfig('a', PARA, { kind: 'parallelogram', marks: false, angles: ['?', '?', '?', '65°'] }, 8), null, { top: true }],
      ['pip', 'Opposite angles: ∠B = *65°*, ∠C = *115°*.', <Eq key="b" size={0.8}>∠B = ∠D, ∠C = ∠A</Eq>, null, { left: true }],
    ], { payoff: <span>∠A = 115°, ∠B = 65°, ∠C = 115°</span> }),
    example('qu-rhom', 'In a rhombus, with a diagonal', 'EFGH is a rhombus. ∠EFG = 120°. Find ∠FEG.', [
      ['kai', 'EF = FG, so triangle EFG is *isosceles*.', qfig('a', RHOM, { kind: 'rhombus', marks: false, angles: false, names: EFGH, diag: [[0, 2]] }, 8), null, { top: true }],
      ['pip', '(180° − 120°) ÷ 2 = *30°*.', <Eq key="b">60° ÷ 2 = 30°</Eq>, null, { left: true }],
    ], { payoff: <span>∠FEG = <b>30°</b></span> }),
    cheat('qu-rem', 'Four-sided figures', [
      [qfig('a', PARA, { kind: 'parallelogram', angles: false }, 5), '*Parallelogram*: 2 pairs parallel'],
      [qfig('b', RHOM, { kind: 'rhombus', angles: false }, 5), '*Rhombus*: 4 equal sides'],
      [qfig('c', TRAP, { kind: 'trapezium', angles: false }, 5), '*Trapezium*: 1 pair parallel'],
    ], 'Between parallel sides: 180°!'),
    quiz('qu-chk', [
      ['A parallelogram angle is 98°. The next angle?', ['82°', '98°', '262°'], 0, '180° − 98°.'],
      ['Trapezium PQ // SR, ∠R = 50°. ∠Q = ?', ['130°', '50°', '40°'], 0, '180° − 50°.'],
    ]),
  ],
  'tb5b-c12-draw': [
    example('qd-how', 'Drawing a parallelogram', 'Draw ABCD with DC = 6 cm, AD = 4 cm and ∠D = 65°.', [
      ['kai', 'Draw DC 6 cm. Mark 65° at D. DA = 4 cm.', qfig('a', PARA, { kind: 'parallelogram', marks: false, angles: ['', '', '', '65°'] }, 8), null, { top: true }],
      ['bolt', 'From A, draw a line *parallel* to DC: 6 cm.', qfig('b', PARA, { kind: 'parallelogram', angles: false }, 8), null, { top: true, left: true }],
      ['pip', 'Join B to C. Check: BC = 4 cm ✓', <Eq key="c" size={0.8}>BC = 4 cm, ∠B = 65°</Eq>],
    ], { payoff: <span>Slide a set square along a ruler for parallel lines.</span> }),
    truefalse('qd-tf', 'Is it true?', [
      ['Every square is a rhombus.', true, '4 equal sides, 2 pairs parallel.'],
      ['Every trapezium is a parallelogram.', false, 'A trapezium has only one pair of parallel sides.'],
      ['A rhombus of side 5 cm has all sides 5 cm.', true, 'All 4 sides are equal.'],
    ]),
  ],
}
