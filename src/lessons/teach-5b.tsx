import type { SlideDef } from './decks'
import { Col, Eq, Row, chk, ex, rem, wk, wo } from './teach'
import { Table, Word } from './teach-vis'
import { Chain, PercentBar, PercentGrid, RateArrows } from './p5'
import { PieChart } from './p4b'
import { Fig, angleSpec, quadPts, quadSpec, trapPts, tri, type FigSpec, type P } from './p5g'

/** Teaching slides for Textbook 5B. */

const fig = (spec: FigSpec, size = 14) => <Fig spec={spec} size={size * 2.2} />
const qfig = (pts: [P, P, P, P], o: Parameters<typeof quadSpec>[1], size = 12) => fig(quadSpec(pts, o), size)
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
const T_DRAW = tri(50, 45, { names: ['B', 'C', 'A'], at: [{ text: '50°' }, { text: '45°' }], extra: (_, [b, c]) => ({ dims: [{ a: b, b: c, text: '5 cm', off: -0.8 }] }) })
const T_DRAW_B = tri(50, 45, { names: ['B', 'C', ''], at: [{ text: '50°' }], extra: (_, [b, c]) => ({ dims: [{ a: b, b: c, text: '5 cm', off: -0.8 }] }) })

const PARA = quadPts('parallelogram', 65)
const RHOM = quadPts('rhombus', 60)
const TRAP = trapPts(65, 50)

export const TEACH_5B: Record<string, SlideDef[]> = {
  // ---------------------------------------------------------------- Ch 7: decimals
  'tb5b-c7-mul10': [
    ex('dm-how', 'Multiplying decimals by 10, 100 and 1000', [
      ['× 10: every digit moves *1 place to the left*. 0.25 × 10 = *2.5*: 2 tenths become 2 ones, 5 hundredths become 5 tenths.', <Table key="a" head={DEC.slice(1, 4)} rows={[['0', '2', '5'], ['2', '5', '']]} hi={1} />],
      ['× 100: digits move *2 places* left. 0.25 × 100 = *25*.', <Chain key="b" start="0.25" steps={[['× 10', '2.5'], ['× 10', '25']]} />],
      ['× 1000: *3 places* left. 0.25 × 1000 = *250*: fill the empty ones place with a *zero*.', <Chain key="c" start="0.25" steps={[['× 10', '2.5'], ['× 10', '25'], ['× 10', '250']]} />],
      ['Count the zeros: 10 has one, 100 has two, 1000 has three. That is how many places the digits move.', <Eq key="d" size={0.8}>3.064 × 1000 = 3064</Eq>],
    ]),
    wk('dm-wk', 'Multiply by 100', 'Find 4.08 × 100.', [
      ['100 has 2 zeros → move 2 places left', ''],
      ['4.08 → 40.8 → 408', 'The 4 ones become 4 hundreds; the 8 hundredths become 8 ones.'],
    ], '4.08 × 100 = 408'),
    wo('dm-wo', 'Do not just add a zero', ['0.25 × 10 = 0.250', <Eq key="w">0.250?</Eq>], ['0.25 × 10 = 2.5', <Eq key="r">2.5</Eq>], '0.250 is the same as 0.25. Multiplying by 10 must make the number 10 times bigger, so the digits move.'),
    chk('dm-chk', [['0.7 × 10 = ?', '7'], ['1.36 × 100 = ?', '136'], ['0.045 × 1000 = ?', '45'], ['? × 100 = 52.9', '0.529']]),
  ],
  'tb5b-c7-multens': [
    ex('dt-how', 'Multiplying by tens, hundreds and thousands', [
      ['0.3 × 40: 40 is 4 × 10. *Multiply by 4, then by 10*.', <Chain key="a" start="0.3" steps={[['× 4', '1.2'], ['× 10', '12']]} />],
      ['2.15 × 300: × 3, then × 100.', <Chain key="b" start="2.15" steps={[['× 3', '6.45'], ['× 100', '645']]} />],
      ['0.006 × 7000: × 7, then × 1000.', <Chain key="c" start="0.006" steps={[['× 7', '0.042'], ['× 1000', '42']]} />],
      ['The order does not matter: × 10 first, then × 4, gives the same answer. Choose the easier way.', <Eq key="d" size={0.8}>0.3 × 10 × 4 = 3 × 4 = 12</Eq>],
    ]),
    wk('dt-wk', 'A word problem', 'A bottle holds 1.25 ℓ of water. How much water is there in 60 bottles?', [
      ['60 = 6 × 10', ''],
      ['1.25 × 6 = 7.5', '1 ℓ × 6 = 6 ℓ; 0.25 ℓ × 6 = 1.5 ℓ.'],
      ['7.5 × 10 = 75', ''],
    ], 'There are 75 ℓ of water.'),
    chk('dt-chk', [['0.8 × 30 = ?', '24'], ['1.2 × 500 = ?', '600'], ['0.09 × 4000 = ?', '360']]),
  ],
  'tb5b-c7-div10': [
    ex('dd-how', 'Dividing decimals by 10, 100 and 1000', [
      ['÷ 10: every digit moves *1 place to the right*. 35.6 ÷ 10 = *3.56*.', <Table key="a" head={DEC.slice(0, 4)} rows={[['3', '5', '6', ''], ['', '3', '5', '6']]} hi={1} />],
      ['÷ 100: *2 places* right. 35.6 ÷ 100 = *0.356*. Write *0* in the ones place.', <Chain key="b" start="35.6" steps={[['÷ 10', '3.56'], ['÷ 10', '0.356']]} />],
      ['÷ 1000: *3 places* right. 35.6 ÷ 1000 = *0.0356*: the empty tenths place needs a *zero* too.', <Chain key="c" start="35.6" steps={[['÷ 10', '3.56'], ['÷ 10', '0.356'], ['÷ 10', '0.0356']]} />],
    ]),
    wo('dd-wo', 'Keep every place', ['4.2 ÷ 100 = 0.42', <Eq key="w">0.42?</Eq>], ['4.2 ÷ 100 = 0.042', <Eq key="r">0.042</Eq>], '÷ 100 moves the digits 2 places. 4 ones → 4 hundredths, so a zero holds the tenths place.'),
    chk('dd-chk', [['6.7 ÷ 10 = ?', '0.67'], ['52 ÷ 100 = ?', '0.52'], ['9.4 ÷ 1000 = ?', '0.0094'], ['? ÷ 100 = 0.08', '8']]),
  ],
  'tb5b-c7-divtens': [
    ex('dv-how', 'Dividing by tens, hundreds and thousands', [
      ['2.4 ÷ 30: 30 is 3 × 10. *Divide by 3, then by 10*.', <Chain key="a" start="2.4" steps={[['÷ 3', '0.8'], ['÷ 10', '0.08']]} />],
      ['56 ÷ 700: ÷ 7, then ÷ 100.', <Chain key="b" start="56" steps={[['÷ 7', '8'], ['÷ 100', '0.08']]} />],
      ['4.5 ÷ 9000: ÷ 9, then ÷ 1000.', <Chain key="c" start="4.5" steps={[['÷ 9', '0.5'], ['÷ 1000', '0.0005']]} />],
      ['Check by multiplying back: 0.08 × 30 = 0.08 × 3 × 10 = 0.24 × 10 = 2.4 ✓.', <Eq key="d" size={0.8}>0.08 × 30 = 2.4 ✓</Eq>],
    ]),
    wk('dv-wk', 'Sharing a length', 'A rope 9.6 m long is cut into 40 equal pieces. How long is each piece, in metres?', [
      ['9.6 ÷ 4 = 2.4', 'Divide by 4 first.'],
      ['2.4 ÷ 10 = 0.24', 'Then by 10.'],
    ], 'Each piece is 0.24 m long.'),
    chk('dv-chk', [['3.6 ÷ 40 = ?', '0.09'], ['48 ÷ 600 = ?', '0.08'], ['2.1 ÷ 300 = ?', '0.007']]),
  ],
  'tb5b-c7-convert': [
    ex('cv-how', 'Converting measurements', [
      ['Know the links between units.', <Col key="a">{UNITS.map((u) => <Eq key={u} size={0.7}>{u}</Eq>)}</Col>],
      ['*Bigger unit → smaller unit: multiply*. There will be more of the small units. 2.5 km = 2.5 × 1000 m = *2500 m*.', <Eq key="b">2.5 km = 2500 m</Eq>],
      ['*Smaller unit → bigger unit: divide*. There will be fewer of the big units. 65 m = 65 ÷ 1000 km = *0.065 km*.', <Eq key="c">65 m = 0.065 km</Eq>],
      ['Compound units: 1.35 m = 1 m and 0.35 m = *1 m 35 cm*.', <Eq key="d">1.35 m = 1 m 35 cm</Eq>],
      ['Back again: 2 m 3 cm = 2 m + 3/100 m = *2.03 m*. 3 cm is 3 hundredths of a metre.', <Eq key="e">2 m 3 cm = 2.03 m</Eq>],
    ]),
    wk('cv-wk', 'Kilograms and grams', 'Write 7 kg 472 g in kilograms, and 2.05 kg in kilograms and grams.', [
      ['472 g = 472 ÷ 1000 kg = 0.472 kg', 'Grams → kilograms: divide by 1000.'],
      ['7 kg 472 g = 7.472 kg', ''],
      ['0.05 kg = 0.05 × 1000 g = 50 g', 'Kilograms → grams: multiply by 1000.'],
      ['2.05 kg = 2 kg 50 g', ''],
    ], '7.472 kg and 2 kg 50 g'),
    wo('cv-wo', 'Hundredths of a metre', ['2 m 3 cm = 2.3 m', <Eq key="w">2.3 m?</Eq>], ['2 m 3 cm = 2.03 m', <Eq key="r">2.03 m</Eq>], '2.3 m is 2 m 30 cm. 3 cm is 3 hundredths of a metre, so it goes in the hundredths place.'),
    rem('cv-rem', 'Converting', [['big → small', 'multiply by 10, 100 or 1000'], ['small → big', 'divide by 10, 100 or 1000'], ['km, kg, ℓ', '1000 of the smaller unit'], ['m', '100 cm']]),
    chk('cv-chk', [['0.54 m = ? cm', '54 cm'], ['12.06 km = ? m', '12 060 m'], ['901 g = ? kg', '0.901 kg'], ['9 km 6 m = ? km', '9.006 km']]),
  ],
  'tb5b-c7-word': [
    wk('dw-wk1', 'Find one, then many', '1000 sheets of paper have a mass of 4.5 kg. Find the mass of 30 sheets, in grams.', [
      ['1 sheet: 4.5 ÷ 1000 = 0.0045 kg', 'Divide by 1000 to find one sheet.'],
      ['0.0045 kg = 4.5 g', '× 1000 to change kilograms to grams.'],
      ['30 sheets: 4.5 × 30 = 4.5 × 3 × 10 = 135', ''],
    ], 'The mass of 30 sheets is 135 g.'),
    wk('dw-wk2', 'Change the units first', 'Arjun runs 2.4 km a day. How many metres does he run in 20 days?', [
      ['2.4 × 20 = 2.4 × 2 × 10 = 48', 'He runs 48 km.'],
      ['48 km = 48 × 1000 m = 48 000 m', ''],
    ], 'He runs 48 000 m.'),
    rem('dw-rem', 'Decimals', [['× 10, 100, 1000', 'digits move 1, 2, 3 places left'], ['÷ 10, 100, 1000', 'digits move 1, 2, 3 places right'], ['× or ÷ by 40', 'by 4, then by 10'], ['units', 'check the unit the question asks for']]),
    chk('dw-chk', [['A pack of 100 stickers costs $85. How much does one sticker cost?', '$0.85'], ['A tap drips 0.03 ℓ a minute. How many ml in 60 minutes?', '1800 ml']]),
  ],

  // ---------------------------------------------------------------- Ch 8: rate
  'tb5b-c8-rate': [
    ex('rt-what', 'What is a rate?', [
      ['A *rate* is an amount *for each one unit*. A photocopier prints *50 copies per minute*.', <RateArrows key="a" heads={['time', 'copies']} rows={[['1 min', '50']]} ops={[]} />],
      ['*Use the rate*: in 5 minutes it prints 5 × 50 = *250 copies*.', <RateArrows key="b" heads={['time', 'copies']} rows={[['1 min', '50'], ['5 min', '250']]} ops={['× 5']} ask={1} />],
      ['*Find the rate*: 300 pages in 5 minutes. Divide by 5: *60 pages per minute*.', <RateArrows key="c" heads={['time', 'pages']} rows={[['5 min', '300'], ['1 min', '60']]} ops={['÷ 5']} ask={1} />],
      ['Do the *same thing to both sides*. Whatever happens to the time happens to the amount.', <Word key="d">× on one side → × on the other</Word>],
    ]),
    wk('rt-wk', 'Find 1, then multiply', 'A wheel turns 42 times in 3 minutes. How many times does it turn in 7 minutes?', [
      [<RateArrows key="a" heads={['time', 'turns']} rows={[['3 min', '42'], ['1 min', '14'], ['7 min', '98']]} ops={['÷ 3', '× 7']} ask={2} />, 'Go to 1 minute first.'],
      ['1 min: 42 ÷ 3 = 14 turns', 'This is the rate.'],
      ['7 min: 14 × 7 = 98 turns', ''],
    ], 'It turns 98 times in 7 minutes.'),
    wk('rt-time', 'How long will it take?', 'Nora types 80 words per minute. How long does she take to type 400 words?', [
      ['400 ÷ 80 = 5', 'How many lots of 80 words are in 400 words?'],
    ], 'She takes 5 minutes.', <RateArrows heads={['words', 'time']} rows={[['80', '1 min'], ['400', '5 min']]} ops={['× 5']} ask={1} />),
    wo('rt-wo', 'Which way to divide', ['$75 for 5 hours: 5 ÷ 75', <Eq key="w">5 ÷ 75?</Eq>], ['$75 ÷ 5 = $15 per hour', <Eq key="r">$15 per hour</Eq>], 'The rate is the amount for 1 hour. Divide the amount by the number of hours.'),
    chk('rt-chk', [['A tap fills 12 ℓ in 6 minutes. What is the rate?', '2 ℓ per minute'], ['Zhiwei earns $11 per hour. How much in 8 hours?', '$88'], ['A printer prints 24 pages in 4 minutes. How many pages in 10 minutes?', '60 pages']]),
  ],
  'tb5b-c8-word': [
    ex('rw-steps', 'Charges in steps', [
      ['Some charges are *not* one rate. Parking: *$1.20 for the first hour*, then *$0.60 for each half hour or part of it*.', <Table key="a" head={['time', 'charge']} rows={[['first hour', '$1.20'], ['each extra ½ h', '$0.60']]} />],
      ['Park 2 h 20 min: the first hour costs $1.20. 1 h 20 min is left.', <Eq key="b" size={0.85}>2 h 20 min − 1 h = 1 h 20 min</Eq>],
      ['1 h 20 min is 2 half hours and *part* of another: count *3* half hours. 3 × $0.60 = $1.80.', <Eq key="c" size={0.85}>3 × $0.60 = $1.80</Eq>],
      ['Total: $1.20 + $1.80 = *$3.00*.', <Eq key="d">$1.20 + $1.80 = $3.00</Eq>],
    ]),
    wk('rw-post', 'Read the table', 'Postage: up to 50 g $2.65; up to 100 g $2.85; up to 250 g $3.15. A letter weighs 80 g. Find the postage.', [
      ['80 g is more than 50 g but not more than 100 g', 'Find the first row it fits under.'],
      ['Charge for "up to 100 g": $2.85', ''],
    ], 'The postage is $2.85.', <Table head={['mass up to', 'charge']} rows={[['50 g', '$2.65'], ['100 g', '$2.85'], ['250 g', '$3.15']]} hi={1} />),
    wk('rw-rent', 'A first charge, then a rate', 'A kayak costs $15 for the first hour and $8 for each extra hour. Omar rents it for 4 hours. How much does he pay?', [
      ['Extra hours: 4 − 1 = 3', 'The first hour has its own price.'],
      ['3 × $8 = $24', ''],
      ['$15 + $24 = $39', ''],
    ], 'He pays $39.'),
    rem('rw-rem', 'Rate', [['rate', 'amount for 1 unit'], ['find it', 'divide by the number of units'], ['use it', 'multiply'], ['steps', 'first part, then the rest; a part counts as a whole step']]),
    chk('rw-chk', [['Parking as above. How much for 1 h 30 min?', '$1.80'], ['A plumber charges $40 for the first hour and $25 for each extra hour. 3 hours?', '$90']]),
  ],

  // ---------------------------------------------------------------- Ch 9: percentage
  'tb5b-c9-percent': [
    ex('pc-what', 'Per cent: out of 100', [
      ['A square has 100 equal parts. *35 of the 100* are shaded.', <PercentGrid key="a" shaded={35} />],
      ['35 out of 100 is written *35%*, read "thirty-five *per cent*". % means *out of 100*.', <PercentGrid key="b" shaded={35} />],
      ['So 35% = 35/100 = *0.35*. All three name the same amount.', <Eq key="c">35% = 35/100 = 0.35</Eq>],
      ['The whole is *100%*. The part not shaded is 100% − 35% = *65%*.', <PercentBar key="d" whole="100%" segs={[{ pct: 35, label: '35%' }, { pct: 65, label: '65%' }]} />],
    ]),
    wo('pc-wo', 'Per cent is out of 100', ['7 out of 100 = 70%', <Eq key="w">70%?</Eq>], ['7 out of 100 = 7%', <Eq key="r">7%</Eq>], 'The number of hundredths is the percentage. 70% would be 70 out of 100.'),
    chk('pc-chk', [['48 of 100 squares are shaded. What percentage is that?', '48%'], ['What percentage is not shaded?', '52%'], ['Write 9% as a fraction.', '9/100']]),
  ],
  'tb5b-c9-convert': [
    ex('pv-how', 'Fractions, decimals and percentages', [
      ['*Fraction → %*: make the denominator *100*. 3/4 = 75/100 = *75%*.', <Eq key="a">3/4 = 75/100 = 75%</Eq>],
      ['2/5: × 20 on top and below: 40/100 = *40%*. 7/20: × 5: 35/100 = *35%*.', <Eq key="b">2/5 = 40/100 = 40%</Eq>],
      ['Or *multiply by 100%*: 3/4 × 100% = 300/4 % = *75%*.', <Eq key="c">3/4 × 100% = 75%</Eq>],
      ['*Decimal → %*: count hundredths. 0.6 = 60/100 = *60%*; 0.07 = *7%*; 0.125 = *12.5%*.', <Eq key="d">0.6 = 60%</Eq>],
      ['*% → fraction*: put it over 100 and simplify: 45% = 45/100 = *9/20*. *% → decimal*: 8% = *0.08*.', <Eq key="e">45% = 45/100 = 9/20</Eq>],
    ]),
    wk('pv-wk', 'Compare by converting', 'Which is greater: 3/5, 0.58 or 62%?', [
      ['3/5 = 60/100 = 60%', ''],
      ['0.58 = 58%', ''],
      ['62% is the greatest', 'Once all three are percentages, compare the numbers.'],
    ], '62% is the greatest.'),
    wo('pv-wo', 'Tenths are tens of per cent', ['0.7 = 7%', <Eq key="w">7%?</Eq>], ['0.7 = 0.70 = 70%', <Eq key="r">70%</Eq>], '0.7 is 7 tenths = 70 hundredths. Write it with two decimal places first.'),
    chk('pv-chk', [['Write 9/25 as a percentage.', '36%'], ['Write 0.04 as a percentage.', '4%'], ['Write 65% as a fraction in its simplest form.', '13/20'], ['Write 30% as a decimal.', '0.3']]),
  ],
  'tb5b-c9-part': [
    ex('pp-how', 'Percentage of a whole', [
      ['*What percentage is the part?* 18 of 50 pupils walk to school: 18/50 = 36/100 = *36%*.', <PercentBar key="a" whole="50 pupils" segs={[{ pct: 36, label: '36%', value: '18' }, { pct: 64, label: '64%', value: '32' }]} />],
      ['The rest: 100% − 36% = *64%* do not walk.', <Eq key="b">100% − 36% = 64%</Eq>],
      ['*How much is a percentage of it?* 30% of $80 = 30/100 × 80 = *$24*.', <PercentBar key="c" whole="$80" segs={[{ pct: 30, label: '30%', value: '$24' }, { pct: 70, label: '70%', value: '$56' }]} />],
      ['A quick way: 10% of $80 is $8 (÷ 10). 30% is 3 × $8 = $24.', <Chain key="d" start="$80" steps={[['÷ 10', '$8'], ['× 3', '$24']]} />],
    ]),
    wk('pp-wk', 'The part not asked', 'There are 40 pupils in a class. 25% of them wear glasses. How many pupils do not wear glasses?', [
      ['100% − 25% = 75% do not wear glasses', 'Find the percentage you need first.'],
      ['75% of 40 = 75/100 × 40 = 30', ''],
    ], '30 pupils do not wear glasses.', <PercentBar whole="40 pupils" segs={[{ pct: 25, label: '25%', value: '10' }, { pct: 75, label: '75%', value: '30' }]} />),
    chk('pp-chk', [['12 out of 20 is what percentage?', '60%'], ['Find 15% of 200.', '30'], ['Maya scored 42 out of 50. What percentage did she score?', '84%']]),
  ],
  'tb5b-c9-pie': [
    ex('pi-how', 'Pie charts in percentages', [
      ['A pie chart shows *parts of a whole*. The whole circle is *100%*.', <PieChart key="a" size={8} label="custom" slices={[{ name: 'bus', v: 50, colour: '#3f81e8', show: '50%' }, { name: 'car', v: 25, colour: '#ff9a2e', show: '25%' }, { name: 'walk', v: 15, colour: '#4fc35a', show: '15%' }, { name: 'cycle', v: 10, colour: '#ffd23f', show: '10%' }]} />],
      ['Half the circle is *50%*; a quarter is *25%*. The percentages add up to 100%.', <Eq key="b" size={0.85}>50% + 25% + 15% + 10% = 100%</Eq>],
      ['200 pupils were asked how they come to school. Bus: 50% of 200 = *100 pupils*. Walk: 15% of 200 = *30 pupils*.', <Eq key="c" size={0.85}>15/100 × 200 = 30</Eq>],
      ['A missing slice: 100% − (the others).', <Eq key="d" size={0.85}>100% − 50% − 25% − 15% = 10%</Eq>],
    ]),
    chk('pi-chk', [['From the chart, how many pupils come by car?', '50'], ['How many more come by bus than walk?', '70'], ['A pie chart has slices of 40% and 35%. One more slice is left. How big is it?', '25%']]),
  ],
  'tb5b-c9-gst': [
    ex('gs-how', 'GST, discount and interest', [
      ['*GST* is a tax *added on* to a price. In Singapore it is *9%*. A meal costs $80: GST = 9% of $80 = *$7.20*.', <Eq key="a">9/100 × $80 = $7.20</Eq>],
      ['Pay: $80 + $7.20 = *$87.20*.', <Eq key="b">$80 + $7.20 = $87.20</Eq>],
      ['A *discount* is *taken off*. 15% off a $60 bag: 15% of $60 = $9. Pay $60 − $9 = *$51*.', <PercentBar key="c" whole="$60" segs={[{ pct: 85, label: '85%', value: '$51 paid' }, { pct: 15, label: '15%', value: '$9' }]} />],
      ['*Interest* is *added* to savings. 2% a year on $500: 2% of $500 = $10. After a year: *$510*.', <Eq key="d">$500 + $10 = $510</Eq>],
    ]),
    wk('gs-wk', 'Discount, then GST', 'A jacket costs $120. It has a 20% discount. Then 9% GST is added to the sale price. How much is paid?', [
      ['Discount: 20% of $120 = $24', ''],
      ['Sale price: $120 − $24 = $96', ''],
      ['GST: 9% of $96 = 9/100 × 96 = $8.64', 'GST is on the price after the discount.'],
      ['Pay: $96 + $8.64 = $104.64', ''],
    ], '$104.64 is paid.'),
    wo('gs-wo', 'A discount is subtracted', ['15% off $60: pay $9', <Eq key="w">$9?</Eq>], ['15% off $60: pay $60 − $9 = $51', <Eq key="r">$51</Eq>], '$9 is the amount saved. You pay what is left: 85% of the price.'),
    rem('gs-rem', 'Percentage', [['%', 'out of 100'], ['part as %', 'part/whole × 100%'], ['% of an amount', '%/100 × amount'], ['GST 9%', 'added on'], ['discount', 'taken off'], ['interest', 'added to savings']]),
    chk('gs-chk', [['A $50 dinner. What is the 9% GST?', '$4.50'], ['A $200 bike has 10% off. What is the sale price?', '$180'], ['$1000 is saved at 3% interest a year. How much after a year?', '$1030']]),
  ],

  // ---------------------------------------------------------------- Ch 10: angles
  'tb5b-c10-line': [
    ex('al-how', 'Angles on a straight line', [
      ['A straight line makes a *half turn*: *180°*. AOB is a straight line.', fig(LINE_2, 11)],
      ['The angles on a straight line *add up to 180°*. 50° + ? = 180°, so ? = 180° − 50° = *130°*.', fig(LINE_2, 11)],
      ['It works for three angles too: 40° + x + 70° = 180°, so x = 180° − 40° − 70° = *70°*.', fig(LINE_3, 11)],
    ]),
    wk('al-wk', 'Find x', 'AOB is a straight line. ∠BOD = 40° and ∠COA = 70°. Find ∠x.', [
      ['∠x + 40° + 70° = 180°', 'Angles on a straight line.'],
      ['∠x = 180° − 40° − 70° = 70°', ''],
    ], '∠x = 70°', fig(LINE_3, 10)),
    wo('al-wo', 'A line is 180°, not 360°', ['? = 360° − 50° = 310°', fig(LINE_2, 8)], ['? = 180° − 50° = 130°', fig(LINE_2, 8)], 'A straight line is a half turn. 360° is a whole turn, for angles all the way round a point.'),
    chk('al-chk', [['Two angles on a straight line. One is 65°. The other?', '115°'], ['Three angles on a straight line: 30°, 90° and ?', '60°']]),
  ],
  'tb5b-c10-vert': [
    ex('av-how', 'Vertically opposite angles', [
      ['Two straight lines *cross* at O. They make 4 angles.', fig(CROSS, 11)],
      ['Angles *across* from each other are *vertically opposite*. They are *equal*: c = 58°, the same as ∠BOC.', fig(CROSS, 11)],
      ['Why? AOB is a straight line: 58° + b = 180°, so b = 122°. COD is a straight line: b + c = 180°, so c = 58°.', fig(CROSS, 11)],
      ['So the four angles are 58°, 122°, 58°, 122°. Together they make 360°.', <Eq key="d" size={0.85}>58° + 122° + 58° + 122° = 360°</Eq>],
    ]),
    chk('av-chk', [['Two lines cross. One angle is 48°. The vertically opposite angle?', '48°'], ['Same lines. The angle next to the 48°?', '132°']]),
  ],
  'tb5b-c10-point': [
    ex('ap-how', 'Angles at a point', [
      ['A whole turn round a point is *360°*. The angles *at a point add up to 360°*.', fig(POINT_4, 11)],
      ['Check: 60° + 70° + 130° + 100° = *360°*.', fig(POINT_4, 11)],
      ['Find h: 90° + 110° + h = 360°, so h = 360° − 90° − 110° = *160°*. The square mark means 90°.', fig(POINT_H, 11)],
      ['The big *reflex* angle counts too: 25° + x + 313° = 360°, so x = *22°*.', fig(POINT_X, 11)],
    ]),
    chk('ap-chk', [['Angles at a point: 150°, 120° and ?', '90°'], ['Four equal angles at a point. Each is?', '90°']]),
  ],
  'tb5b-c10-unknown': [
    wk('au-wk', 'Use two rules', 'AB, CD and EF are straight lines that meet at O. Find ∠q.', [
      ['∠EOA = ∠FOB = 28°', 'Vertically opposite angles are equal.'],
      ['63° + 45° + ∠q + 28° = 180°', 'Angles on the straight line AB.'],
      ['∠q = 180° − 63° − 45° − 28° = 44°', ''],
    ], '∠q = 44°', fig(UNK_Q, 11)),
    wk('au-wk2', 'A right angle on a line', 'AOB is a straight line and ∠BOC = 90°. ∠COD = 60°. Find ∠r.', [
      ['∠COA = 90°', 'The other part of the straight line.'],
      ['∠r = 90° − 60° = 30°', ''],
    ], '∠r = 30°', fig(UNK_R, 10)),
    rem('au-rem', 'Angle facts', [['on a straight line', 'add up to 180°'], ['vertically opposite', 'equal'], ['at a point', 'add up to 360°'], ['say why', 'name the fact for each step']]),
    chk('au-chk', [['Two lines cross. One angle is 75°. Find the other three.', '105°, 75°, 105°']]),
  ],

  // ---------------------------------------------------------------- Ch 11: triangles
  'tb5b-c11-types': [
    ex('tt-sides', 'Triangles by their sides', [
      ['*Equilateral*: all *3 sides equal*. All 3 angles are equal: *60°* each.', fig(T_EQUI, 9)],
      ['*Isosceles*: *2 sides equal*. The 2 angles opposite them, the *base angles*, are equal.', fig(T_ISO, 9)],
      ['The little ticks on the sides show which sides are equal.', fig(T_ISO, 9)],
    ]),
    ex('tt-angles', 'Triangles by their angles', [
      ['*Acute-angled*: all three angles are less than 90°.', fig(T_ACUTE, 9)],
      ['*Right-angled*: one angle is *90°*.', fig(T_RIGHT, 9)],
      ['*Obtuse-angled*: one angle is *more than 90°*.', fig(T_OBT, 9)],
      ['One triangle can have two names: a right-angled isosceles triangle has angles 90°, 45°, 45°.', fig(tri(45, 45, { at: [{ text: '45°' }, { text: '45°' }, { right: true }], ticks: [[0, 2], [1, 2]] }), 8)],
    ]),
    chk('tt-chk', [['A triangle has angles 80°, 47° and 53°. What type is it?', 'acute-angled'], ['A triangle has sides 5 cm, 5 cm and 7 cm. What type?', 'isosceles'], ['Can a triangle have two right angles?', 'no: 90° + 90° is already 180°']]),
  ],
  'tb5b-c11-sum': [
    ex('ts-how', 'The angle sum of a triangle', [
      ['Tear off the three corners of any triangle and put them together: they make a *straight line*.', fig(T_ACUTE, 9)],
      ['So the *three angles of a triangle add up to 180°*. 65° + 55° + 60° = 180°.', <Eq key="b">65° + 55° + 60° = 180°</Eq>],
      ['Find ∠Z: 35° + 50° + ∠Z = 180°, so ∠Z = 180° − 35° − 50° = *95°*.', fig(T_XYZ, 9)],
      ['In a right-angled triangle, the other two angles add up to *90°*. ∠K = 90° − 40° = *50°*.', fig(T_KLM, 9)],
    ]),
    chk('ts-chk', [['Two angles of a triangle are 105° and 48°. The third?', '27°'], ['A right-angled triangle has a 55° angle. The third angle?', '35°']]),
  ],
  'tb5b-c11-unknown': [
    wk('tu-iso', 'An isosceles triangle', 'ABC is an isosceles triangle with AB = AC and ∠A = 68°. Find ∠B.', [
      ['∠B + ∠C = 180° − 68° = 112°', 'Angle sum of a triangle.'],
      ['∠B = ∠C', 'Base angles of an isosceles triangle are equal.'],
      ['∠B = 112° ÷ 2 = 56°', ''],
    ], '∠B = 56°', fig(T_ABC, 9)),
    wk('tu-top', 'The top angle', 'An isosceles triangle has base angles of 75°. Find the top angle.', [
      ['75° + 75° = 150°', ''],
      ['180° − 150° = 30°', ''],
    ], 'The top angle is 30°.'),
    wo('tu-wo', 'Halve what is left', ['Top angle 30°: each base angle = 180° − 30° = 150°', <Eq key="w">150°?</Eq>], ['(180° − 30°) ÷ 2 = 75°', <Eq key="r">75°</Eq>], '150° is for the two base angles together. They are equal, so halve it.'),
    rem('tu-rem', 'Triangles', [['equilateral', '3 equal sides, all angles 60°'], ['isosceles', '2 equal sides, base angles equal'], ['angle sum', '180°'], ['right-angled', 'the other two add up to 90°']]),
    chk('tu-chk', [['An isosceles triangle has a top angle of 40°. Each base angle?', '70°'], ['An isosceles triangle has a base angle of 35°. The top angle?', '110°']]),
  ],
  'tb5b-c11-draw': [
    ex('td-how', 'Drawing a triangle', [
      ['Draw a triangle ABC with BC = 5 cm, ∠B = 50° and ∠C = 45°. First, *draw BC 5 cm* long with a ruler.', fig(T_DRAW_B, 10)],
      ['Put the protractor at B. *Mark 50°* and draw a long line from B.', fig(T_DRAW_B, 10)],
      ['Put the protractor at C. *Mark 45°* and draw a line from C. Where the lines *meet* is A.', fig(T_DRAW, 10)],
      ['*Check*: measure ∠A. It should be 180° − 50° − 45° = *85°*.', <Eq key="d">∠A = 85°</Eq>],
      ['For a right angle, use a *set square*. For a side and an angle, measure along the line with a ruler.', <Word key="e">ruler · protractor · set square</Word>],
    ]),
    chk('td-chk', [['A triangle has ∠P = 70° and ∠Q = 60°. What should ∠R measure?', '50°'], ['Which tool draws a right angle quickly?', 'a set square']]),
  ],

  // ---------------------------------------------------------------- Ch 12: four-sided figures
  'tb5b-c12-para': [
    ex('pg-how', 'A parallelogram', [
      ['A *parallelogram* has *2 pairs of parallel sides*: AB // DC and AD // BC. The arrows show which sides are parallel.', qfig(PARA, { kind: 'parallelogram', angles: false }, 10)],
      ['Its *opposite sides are equal*: AB = DC and AD = BC.', qfig(PARA, { kind: 'parallelogram', angles: false }, 10)],
      ['Its *opposite angles are equal*: ∠A = ∠C and ∠B = ∠D.', qfig(PARA, { kind: 'parallelogram', marks: false }, 10)],
      ['Angles *between a pair of parallel sides add up to 180°*: ∠A + ∠D = 115° + 65° = 180°.', qfig(PARA, { kind: 'parallelogram', marks: false }, 10)],
      ['Rectangles and squares are special parallelograms.', <Word key="e">square ⊂ rectangle ⊂ parallelogram</Word>],
    ]),
    chk('pg-chk', [['A parallelogram has an angle of 70°. Find the other three.', '110°, 70°, 110°'], ['PQRS is a parallelogram with PQ = 8 cm. How long is SR?', '8 cm']]),
  ],
  'tb5b-c12-rhombus': [
    ex('rh-how', 'A rhombus', [
      ['A *rhombus* is a parallelogram with *4 equal sides*.', qfig(RHOM, { kind: 'rhombus', angles: false, names: ['E', 'F', 'G', 'H'] }, 9)],
      ['So it has everything a parallelogram has: opposite sides parallel, *opposite angles equal*, and angles between parallel sides add up to 180°.', qfig(RHOM, { kind: 'rhombus', marks: false, names: ['E', 'F', 'G', 'H'] }, 9)],
      ['A *diagonal* cuts it into two *isosceles triangles*, because EF = FG.', qfig(RHOM, { kind: 'rhombus', marks: false, angles: false, names: ['E', 'F', 'G', 'H'], diag: [[0, 2]] }, 9)],
      ['A square is a rhombus with right angles.', <Word key="d">square ⊂ rhombus</Word>],
    ]),
    chk('rh-chk', [['A rhombus has a side of 6 cm. What is its perimeter?', '24 cm'], ['A rhombus has an angle of 50°. Find the other three.', '130°, 50°, 130°']]),
  ],
  'tb5b-c12-trap': [
    ex('tz-how', 'A trapezium', [
      ['A *trapezium* has *exactly one pair of parallel sides*: PQ // SR.', qfig(TRAP, { kind: 'trapezium', angles: false, names: ['P', 'Q', 'R', 'S'] }, 10)],
      ['The angles *between the parallel sides* add up to 180°: ∠P + ∠S = 115° + 65° = 180°; ∠Q + ∠R = 130° + 50° = 180°.', qfig(TRAP, { kind: 'trapezium', marks: false, names: ['P', 'Q', 'R', 'S'] }, 10)],
      ['But ∠P + ∠Q is *not* 180°: PS and QR are not parallel.', qfig(TRAP, { kind: 'trapezium', marks: false, names: ['P', 'Q', 'R', 'S'] }, 10)],
      ['Trapeziums come in many shapes: some have 2 right angles, some have 2 equal slanting sides.', <Row key="d">{qfig(trapPts(90, 55), { kind: 'trapezium', angles: false }, 6)}{qfig(trapPts(60, 60), { kind: 'trapezium', angles: false }, 6)}</Row>],
    ]),
    chk('tz-chk', [['In trapezium PQRS with PQ // SR, ∠S = 72°. Find ∠P.', '108°'], ['How many pairs of parallel sides does a trapezium have?', 'one']]),
  ],
  'tb5b-c12-unknown': [
    wk('qu-para', 'In a parallelogram', 'ABCD is a parallelogram. ∠D = 65°. Find ∠A, ∠B and ∠C.', [
      ['∠A = 180° − 65° = 115°', 'AB // DC: angles between parallel sides.'],
      ['∠B = ∠D = 65°', 'Opposite angles are equal.'],
      ['∠C = ∠A = 115°', ''],
    ], '∠A = 115°, ∠B = 65°, ∠C = 115°', qfig(PARA, { kind: 'parallelogram', marks: false, angles: ['?', '?', '?', '65°'] }, 9)),
    wk('qu-rhom', 'In a rhombus, with a diagonal', 'EFGH is a rhombus. ∠EFG = 120°. Find ∠FEG.', [
      ['EF = FG', 'All sides of a rhombus are equal, so triangle EFG is isosceles.'],
      ['∠FEG + ∠FGE = 180° − 120° = 60°', 'Angle sum of a triangle.'],
      ['∠FEG = 60° ÷ 2 = 30°', ''],
    ], '∠FEG = 30°'),
    wk('qu-trap', 'In a trapezium', 'PQRS is a trapezium with PQ // SR. ∠S = 65° and ∠R = 50°. Find ∠P and ∠Q.', [
      ['∠P = 180° − 65° = 115°', 'Between the parallel sides PQ and SR.'],
      ['∠Q = 180° − 50° = 130°', ''],
    ], '∠P = 115°, ∠Q = 130°', qfig(TRAP, { kind: 'trapezium', marks: false, angles: ['?', '?', '50°', '65°'], names: ['P', 'Q', 'R', 'S'] }, 9)),
    rem('qu-rem', 'Four-sided figures', [['parallelogram', '2 pairs of parallel sides; opposite sides and angles equal'], ['rhombus', 'a parallelogram with 4 equal sides'], ['trapezium', 'exactly 1 pair of parallel sides'], ['between parallel sides', 'angles add up to 180°']]),
    chk('qu-chk', [['A parallelogram has an angle of 98°. The angle next to it?', '82°'], ['A rhombus has ∠F = 140°. Find ∠FEG, where EG is a diagonal.', '20°']]),
  ],
  'tb5b-c12-draw': [
    ex('qd-how', 'Drawing a parallelogram', [
      ['Draw parallelogram ABCD with DC = 6 cm, AD = 4 cm and ∠D = 65°. First *draw DC 6 cm* long.', qfig(PARA, { kind: 'parallelogram', marks: false, angles: false }, 9)],
      ['At D, use a protractor to *mark 65°*. Draw DA *4 cm* long.', qfig(PARA, { kind: 'parallelogram', marks: false, angles: ['', '', '', '65°'] }, 9)],
      ['From A, draw a line *parallel to DC*, 6 cm long, using a set square sliding along a ruler. This gives B.', qfig(PARA, { kind: 'parallelogram', angles: false }, 9)],
      ['Join B to C. *Check*: BC should be 4 cm and ∠B should be 65°.', <Col key="d"><Eq size={0.8}>BC = 4 cm</Eq><Eq size={0.8}>∠B = 65°</Eq></Col>],
      ['On a *square grid*, count squares: a side that goes 3 right and 2 up has a parallel partner that also goes 3 right and 2 up.', <Word key="e">same steps → parallel</Word>],
    ]),
    chk('qd-chk', [['To draw a rhombus of side 5 cm, how long are all its sides?', '5 cm'], ['Which tools help you draw parallel lines?', 'a set square and a ruler']]),
  ],
}
