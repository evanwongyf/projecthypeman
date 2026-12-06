import type { SlideDef } from './decks'
import { Cap, Col, Eq, Row, chk, ex, exReal, exWhy, rem, tw, wk, wo } from './teach'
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
      ['× 10: every digit moves *1 place to the left*. 0.25 × 10 = *2.5*.', <Table key="a" head={DEC.slice(1, 4)} rows={[['0', '2', '5'], ['2', '5', '']]} hi={1} />],
      ['Watch the digits: 2 tenths become 2 ones, and 5 hundredths become 5 tenths.', <Word key="b" colour="#3d7be0">each digit, ten times its worth</Word>],
      ['× 100: digits move *2 places* left, because × 100 is × 10 twice. 0.25 × 100 = *25*.', <Chain key="c" start="0.25" steps={[['× 10', '2.5'], ['× 10', '25']]} />],
      ['× 1000: *3 places*. 0.25 × 1000 = *250*: fill the empty ones place with a *zero*.', <Chain key="d" start="0.25" steps={[['× 10', '2.5'], ['× 10', '25'], ['× 10', '250']]} />],
      ['Count the zeros in 10, 100 and 1000: that is how many places the digits move.', <Eq key="e" size={0.8}>3.064 × 1000 = 3064</Eq>],
      ['The decimal point never moves. The *digits* do, past it.', <Word key="f">the digits move, not the point</Word>],
    ], {
      notes: [
        'Say the digits move; the point stays. Either picture gives the same answer, but a class that moves the point cannot explain why 0.25 × 1000 needs a zero, and this one can.',
        '“Add a zero” fails here at once: 0.25 × 10 is not 0.250. Use that example to retire the phrase for good.',
      ],
      ask: ['What does the 2 become?', 'Why does 0.25 × 1000 need a zero?', 'Why is “add a zero” useless now?'],
    }),
    wk('dm-wk', 'Multiply by 100', 'Find 4.08 × 100.', [
      ['100 has 2 zeros, so the digits move 2 places left', ''],
      ['4.08 → 40.8 → 408', 'The 4 ones become 4 hundreds; the 8 hundredths become 8 ones.'],
      ['Check: 4 × 100 = 400, so about 400 ✓', ''],
    ], '4.08 × 100 = 408'),
    wo('dm-wo', 'Do not just add a zero', ['0.25 × 10 = 0.250', <Eq key="w">0.250?</Eq>], ['0.25 × 10 = 2.5', <Eq key="r">2.5</Eq>], '0.250 is the same amount as 0.25, so nothing has happened. Multiplying by 10 must make the number ten times bigger, and only moving the digits does that.'),
    chk('dm-chk', [
      ['0.7 × 10 = ?', '7'],
      ['1.36 × 100 = ?', '136'],
      ['0.045 × 1000 = ?', '45'],
      ['? × 100 = 52.9', '0.529'],
      ['0.08 × 10 = ?', '0.8'],
    ]),
  ],
  'tb5b-c7-multens': [
    ex('dt-how', 'Multiplying by tens, hundreds and thousands', [
      ['0.3 × 40: 40 is 4 × 10, so *multiply by 4, then by 10*.', <Chain key="a" start="0.3" steps={[['× 4', '1.2'], ['× 10', '12']]} />],
      ['2.15 × 300: × 3, then × 100.', <Chain key="b" start="2.15" steps={[['× 3', '6.45'], ['× 100', '645']]} />],
      ['0.006 × 7000: × 7, then × 1000.', <Chain key="c" start="0.006" steps={[['× 7', '0.042'], ['× 1000', '42']]} />],
      ['The order does not matter, so choose the easier one: × 10 first gives 3 × 4 = 12.', <Eq key="d" size={0.8}>0.3 × 10 × 4 = 3 × 4 = 12</Eq>],
      ['*Estimate* to be sure of the size: 2.15 × 300 ≈ 2 × 300 = 600, and 645 is close ✓', <Eq key="e">2 × 300 = 600</Eq>],
    ], { ask: ['How would you split × 600?', 'Which order is easier here?', 'Estimate it first.'] }),
    wk('dt-wk', 'A word problem', 'A bottle holds 1.25 ℓ of water. How much water is there in 60 bottles?', [
      ['60 = 6 × 10', 'Split the multiplier.'],
      ['1.25 × 6 = 7.5', '1 ℓ × 6 = 6 ℓ; 0.25 ℓ × 6 = 1.5 ℓ.'],
      ['7.5 × 10 = 75', ''],
      ['Check: about 1 ℓ × 60 = 60 ℓ, so 75 ℓ is sensible ✓', ''],
    ], 'There are 75 ℓ of water.'),
    chk('dt-chk', [
      ['0.8 × 30 = ?', '24'],
      ['1.2 × 500 = ?', '600'],
      ['0.09 × 4000 = ?', '360'],
      ['2.5 × 40 = ?', '100'],
      ['Estimate 3.9 × 200.', 'about 800'],
    ]),
  ],
  'tb5b-c7-div10': [
    ex('dd-how', 'Dividing decimals by 10, 100 and 1000', [
      ['÷ 10: every digit moves *1 place to the right*. 35.6 ÷ 10 = *3.56*.', <Table key="a" head={DEC.slice(0, 4)} rows={[['3', '5', '6', ''], ['', '3', '5', '6']]} hi={1} />],
      ['Each digit is now worth a tenth as much, so the number is ten times smaller.', <Word key="b" colour="#3d7be0">a tenth of its worth</Word>],
      ['÷ 100: *2 places*. 35.6 ÷ 100 = *0.356*: write *0* in the ones place.', <Chain key="c" start="35.6" steps={[['÷ 10', '3.56'], ['÷ 10', '0.356']]} />],
      ['÷ 1000: *3 places*. 35.6 ÷ 1000 = *0.0356*: now the tenths place needs a zero too.', <Chain key="d" start="35.6" steps={[['÷ 10', '3.56'], ['÷ 10', '0.356'], ['÷ 10', '0.0356']]} />],
      ['Those zeros are not decoration: they hold the places so each digit keeps its value.', <Word key="e" colour="#e8423f">zeros hold the places</Word>],
      ['Check against multiplying: 0.0356 × 1000 = 35.6 ✓', <Eq key="f">0.0356 × 1000 = 35.6 ✓</Eq>],
    ], {
      notes: ['Count the places out loud as a class, one zero at a time. Children lose a place silently, and counting aloud catches it.'],
      ask: ['How many places this time?', 'Which places need a zero?', 'Check it by multiplying back.'],
    }),
    wo('dd-wo', 'Keep every place', ['4.2 ÷ 100 = 0.42', <Eq key="w">0.42?</Eq>], ['4.2 ÷ 100 = 0.042', <Eq key="r">0.042</Eq>], '÷ 100 moves the digits 2 places. The 4 ones become 4 hundredths, so a zero must hold the tenths place. And 0.42 is only ten times smaller than 4.2, not a hundred.'),
    chk('dd-chk', [
      ['6.7 ÷ 10 = ?', '0.67'],
      ['52 ÷ 100 = ?', '0.52'],
      ['9.4 ÷ 1000 = ?', '0.0094'],
      ['? ÷ 100 = 0.08', '8'],
      ['0.5 ÷ 10 = ?', '0.05'],
    ]),
  ],
  'tb5b-c7-divtens': [
    ex('dv-how', 'Dividing by tens, hundreds and thousands', [
      ['2.4 ÷ 30: 30 is 3 × 10, so *divide by 3, then by 10*.', <Chain key="a" start="2.4" steps={[['÷ 3', '0.8'], ['÷ 10', '0.08']]} />],
      ['Do the table fact first and the shift last: the numbers stay easy.', <Word key="b" colour="#3d7be0">table fact, then shift</Word>],
      ['56 ÷ 700: ÷ 7, then ÷ 100.', <Chain key="c" start="56" steps={[['÷ 7', '8'], ['÷ 100', '0.08']]} />],
      ['4.5 ÷ 9000: ÷ 9, then ÷ 1000.', <Chain key="d" start="4.5" steps={[['÷ 9', '0.5'], ['÷ 1000', '0.0005']]} />],
      ['*Check by multiplying back*: 0.08 × 30 = 0.08 × 3 × 10 = 2.4 ✓', <Eq key="e" size={0.8}>0.08 × 30 = 2.4 ✓</Eq>],
      ['And sanity-check the size: dividing by 30 must make 2.4 much smaller than 1.', <Word key="f">is it the right size?</Word>],
    ], { ask: ['How would you split ÷ 400?', 'Which part first?', 'Should the answer be bigger or smaller than 1?'] }),
    wk('dv-wk', 'Sharing a length', 'A rope 9.6 m long is cut into 40 equal pieces. How long is each piece, in metres?', [
      ['9.6 ÷ 4 = 2.4', 'Divide by 4 first.'],
      ['2.4 ÷ 10 = 0.24', 'Then by 10.'],
      ['Check: 0.24 × 40 = 9.6 ✓', ''],
    ], 'Each piece is 0.24 m long.'),
    chk('dv-chk', [
      ['3.6 ÷ 40 = ?', '0.09'],
      ['48 ÷ 600 = ?', '0.08'],
      ['2.1 ÷ 300 = ?', '0.007'],
      ['7.2 ÷ 90 = ?', '0.08'],
      ['Check: does 0.07 × 200 = 14?', 'yes'],
    ]),
  ],
  'tb5b-c7-convert': [
    ex('cv-how', 'Converting measurements', [
      ['First know the links between the units.', <Col key="a">{UNITS.map((u) => <Eq key={u} size={0.7}>{u}</Eq>)}</Col>],
      ['*Bigger unit → smaller unit: multiply*, because there will be *more* of the small units.', <Eq key="b">2.5 km = 2500 m</Eq>],
      ['*Smaller unit → bigger unit: divide*, because there will be *fewer* of the big units.', <Eq key="c">65 m = 0.065 km</Eq>],
      ['Decide which way *before* you calculate, by asking: more of them, or fewer?', <Word key="d" colour="#3d7be0">more, or fewer?</Word>],
      ['Compound units: 1.35 m = 1 m and 0.35 m = *1 m 35 cm*.', <Eq key="e">1.35 m = 1 m 35 cm</Eq>],
      ['Back again: 2 m 3 cm = 2 m + 3/100 m = *2.03 m*, because 1 cm is a hundredth of a metre.', <Eq key="f">2 m 3 cm = 2.03 m</Eq>],
    ], {
      notes: [
        'The “more or fewer?” question settles the direction without a rule to remember, and it is the one thing to drill.',
        'Keep the unit links on the wall. Conversion errors in P5 are nearly always a forgotten link, not faulty arithmetic.',
      ],
      ask: ['Will there be more metres or more kilometres?', 'So do we multiply or divide?', 'What is 1 cm as a fraction of a metre?'],
    }),
    exReal('cv-real', 'Why we convert at all', [
      ['A recipe says 250 g; the packet says 1.5 kg. You cannot compare them until the units match.', <Eq key="a">1.5 kg = 1500 g</Eq>],
      ['A race is 1500 m; a map shows 2.1 km. Same question again.', <Eq key="b">2.1 km = 2100 m</Eq>],
      ['Rule of thumb: *change everything to the smaller unit*, then it is whole numbers.', <Word key="c" colour="#3d7be0">work in the smaller unit</Word>],
      ['Then change back at the end, if the question asks for the bigger unit.', <Eq key="d">1600 g = 1.6 kg</Eq>],
      ['Always answer in the unit the question used, even when you worked in another.', <Word key="e">answer in the unit asked</Word>],
    ], { scene: 'kitchen', ask: ['Which is heavier, 250 g or 0.3 kg?', 'Which unit will you work in?'] }),
    wk('cv-wk', 'Kilograms and grams', 'Write 7 kg 472 g in kilograms, and 2.05 kg in kilograms and grams.', [
      ['472 g = 472 ÷ 1000 kg = 0.472 kg', 'Grams → kilograms: fewer of the bigger unit, so divide.'],
      ['7 kg 472 g = 7.472 kg', ''],
      ['0.05 kg = 0.05 × 1000 g = 50 g', 'Kilograms → grams: more of the smaller unit, so multiply.'],
      ['2.05 kg = 2 kg 50 g', 'Not 2 kg 5 g: 0.05 is 5 hundredths.'],
    ], '7.472 kg and 2 kg 50 g'),
    wo('cv-wo', 'Hundredths of a metre', ['2 m 3 cm = 2.3 m', <Eq key="w">2.3 m?</Eq>], ['2 m 3 cm = 2.03 m', <Eq key="r">2.03 m</Eq>], '2.3 m is 2 m 30 cm, ten times too much. 3 cm is 3 hundredths of a metre, so the 3 belongs in the hundredths place.'),
    rem('cv-rem', 'Converting', [
      ['big → small', 'multiply by 10, 100 or 1000'],
      ['small → big', 'divide by 10, 100 or 1000'],
      ['which way?', 'ask: more of them, or fewer?'],
      ['km, kg, ℓ', '1000 of the smaller unit'],
      ['m', '100 cm'],
      ['answer', 'in the unit the question asked for'],
    ]),
    chk('cv-chk', [
      ['0.54 m = ? cm', '54 cm'],
      ['12.06 km = ? m', '12 060 m'],
      ['901 g = ? kg', '0.901 kg'],
      ['9 km 6 m = ? km', '9.006 km'],
      ['Which is more: 0.8 ℓ or 850 ml?', '850 ml'],
    ]),
  ],
  'tb5b-c7-word': [
    wk('dw-wk1', 'Find one, then many', '1000 sheets of paper have a mass of 4.5 kg. Find the mass of 30 sheets, in grams.', [
      ['1 sheet: 4.5 ÷ 1000 = 0.0045 kg', 'Find one unit first.'],
      ['0.0045 kg = 4.5 g', '× 1000 to change kilograms to grams.'],
      ['30 sheets: 4.5 × 30 = 4.5 × 3 × 10 = 135', ''],
      ['Check: 135 g is about a seventh of a kilogram, and 30 is a small part of 1000 ✓', ''],
    ], 'The mass of 30 sheets is 135 g.'),
    wk('dw-wk2', 'Change the units first', 'Arjun runs 2.4 km a day. How many metres does he run in 20 days?', [
      ['2.4 × 20 = 2.4 × 2 × 10 = 48', 'He runs 48 km.'],
      ['48 km = 48 × 1000 m = 48 000 m', 'The question asks for metres.'],
    ], 'He runs 48 000 m.'),
    tw('dw-tw', 'Two ways round a conversion', 'Arjun runs 2.4 km a day. How many metres in 20 days?',
      ['Multiply, then convert', [<Eq key="a1">2.4 × 20 = 48 km</Eq>, <Eq key="a2">48 km = 48 000 m</Eq>, <Cap key="a3">Smaller numbers to multiply.</Cap>]],
      ['Convert, then multiply', [<Eq key="b1">2.4 km = 2400 m</Eq>, <Eq key="b2">2400 × 20 = 48 000 m</Eq>, <Cap key="b3">Whole numbers throughout.</Cap>]],
      'Converting first keeps you in whole numbers, which is safer under pressure. Multiplying first keeps the numbers small. Either way, check at the end that the unit matches the question.'),
    rem('dw-rem', 'Decimals', [
      ['× 10, 100, 1000', 'digits move 1, 2, 3 places left'],
      ['÷ 10, 100, 1000', 'digits move 1, 2, 3 places right'],
      ['× or ÷ by 40', 'by 4, then by 10'],
      ['zeros', 'hold the empty places'],
      ['units', 'check the unit the question asks for'],
    ]),
    chk('dw-chk', [
      ['A pack of 100 stickers costs $85. How much does one sticker cost?', '$0.85'],
      ['A tap drips 0.03 ℓ a minute. How many ml in 60 minutes?', '1800 ml'],
      ['1000 nails weigh 2.5 kg. What is the mass of 40 nails, in grams?', '100 g'],
      ['A ribbon 0.9 m long is cut into 30 equal pieces. How long is each, in cm?', '3 cm'],
      ['A car uses 0.08 ℓ a kilometre. How much for 250 km?', '20 ℓ'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 8: rate
  'tb5b-c8-rate': [
    ex('rt-what', 'What is a rate?', [
      ['A *rate* is an amount *for each one unit*. A photocopier prints *50 copies per minute*.', <RateArrows key="a" heads={['time', 'copies']} rows={[['1 min', '50']]} ops={[]} />],
      ['The word *per* means “for each one”, so a rate always has a 1 hidden in it.', <Word key="b" colour="#3d7be0">per = for each 1</Word>],
      ['*Use the rate*: in 5 minutes it prints 5 × 50 = *250 copies*.', <RateArrows key="c" heads={['time', 'copies']} rows={[['1 min', '50'], ['5 min', '250']]} ops={['× 5']} ask={1} />],
      ['*Find the rate*: 300 pages in 5 minutes. Divide by 5: *60 pages per minute*.', <RateArrows key="d" heads={['time', 'pages']} rows={[['5 min', '300'], ['1 min', '60']]} ops={['÷ 5']} ask={1} />],
      ['Do the *same thing to both sides*. Whatever happens to the time happens to the amount.', <Word key="e">× on one side → × on the other</Word>],
      ['So every rate question is: go to 1, then go to what was asked.', <Word key="f">go to 1 first</Word>],
    ], {
      notes: [
        'Everything in this chapter is the unitary method: find 1, then multiply. Say it that way every time and rate stops being a new topic.',
        'Draw the two-column arrow diagram every time, even for easy ones. It is what stops children dividing the wrong way round.',
      ],
      ask: ['What does “per minute” mean?', 'How do we get to 1 minute?', 'And then to 7 minutes?'],
    }),
    wk('rt-wk', 'Find 1, then multiply', 'A wheel turns 42 times in 3 minutes. How many times does it turn in 7 minutes?', [
      [<RateArrows key="a" heads={['time', 'turns']} rows={[['3 min', '42'], ['1 min', '14'], ['7 min', '98']]} ops={['÷ 3', '× 7']} ask={2} />, 'Go to 1 minute first.'],
      ['1 min: 42 ÷ 3 = 14 turns', 'This is the rate.'],
      ['7 min: 14 × 7 = 98 turns', ''],
      ['Check: 7 minutes is more than twice 3, and 98 is more than twice 42 ✓', ''],
    ], 'It turns 98 times in 7 minutes.'),
    wk('rt-time', 'How long will it take?', 'Nora types 80 words per minute. How long does she take to type 400 words?', [
      ['400 ÷ 80 = 5', 'How many lots of 80 words are in 400?'],
      ['Check: 80 × 5 = 400 ✓', ''],
    ], 'She takes 5 minutes.', <RateArrows heads={['words', 'time']} rows={[['80', '1 min'], ['400', '5 min']]} ops={['× 5']} ask={1} />),
    wo('rt-wo', 'Which way to divide', ['$75 for 5 hours: 5 ÷ 75', <Eq key="w">5 ÷ 75?</Eq>], ['$75 ÷ 5 = $15 per hour', <Eq key="r">$15 per hour</Eq>], 'The rate is the amount for *1 hour*, so divide the money by the hours. Ask whether the answer is a sensible wage: $15 an hour is, $0.07 is not.'),
    chk('rt-chk', [
      ['A tap fills 12 ℓ in 6 minutes. What is the rate?', '2 ℓ per minute'],
      ['Zhiwei earns $11 per hour. How much in 8 hours?', '$88'],
      ['A printer prints 24 pages in 4 minutes. How many pages in 10 minutes?', '60 pages'],
      ['A car uses 6 ℓ of petrol for 90 km. How far on 1 ℓ?', '15 km'],
      ['8 identical books weigh 2.4 kg. What do 5 weigh?', '1.5 kg'],
    ]),
  ],
  'tb5b-c8-word': [
    ex('rw-steps', 'Charges in steps', [
      ['Some charges are *not* a single rate. Parking: $1.20 for the first hour, then $0.60 for each half hour *or part of it*.', <Table key="a" head={['time', 'charge']} rows={[['first hour', '$1.20'], ['each extra ½ h', '$0.60']]} />],
      ['So you cannot divide the total time by anything: the first hour has its own price.', <Word key="b" colour="#e8423f">not one rate</Word>],
      ['Park 2 h 20 min: the first hour costs $1.20, and 1 h 20 min is left.', <Eq key="c" size={0.85}>2 h 20 min − 1 h = 1 h 20 min</Eq>],
      ['1 h 20 min is 2 half hours and *part* of another, and a part counts as a whole: *3*.', <Eq key="d" size={0.85}>3 × $0.60 = $1.80</Eq>],
      ['Total: $1.20 + $1.80 = *$3.00*.', <Eq key="e">$1.20 + $1.80 = $3.00</Eq>],
      ['“Or part of it” always rounds *up*. That is the catch these questions are built on.', <Word key="f">part of a step → round up</Word>],
    ], {
      notes: ['Ask the class why a car park would round up rather than down. Once they see it is in the owner’s interest, they stop forgetting it.'],
      ask: ['Which part of the time has its own price?', 'How many half hours is 1 h 20 min, for charging?', 'Why round up?'],
    }),
    wk('rw-post', 'Read the table', 'Postage: up to 50 g $2.65; up to 100 g $2.85; up to 250 g $3.15. A letter weighs 80 g. Find the postage.', [
      ['80 g is more than 50 g but not more than 100 g', 'Find the first row it fits under.'],
      ['Charge for “up to 100 g”: $2.85', 'You pay the whole step, not a share of it.'],
    ], 'The postage is $2.85.', <Table head={['mass up to', 'charge']} rows={[['50 g', '$2.65'], ['100 g', '$2.85'], ['250 g', '$3.15']]} hi={1} />),
    wk('rw-rent', 'A first charge, then a rate', 'A kayak costs $15 for the first hour and $8 for each extra hour. Omar rents it for 4 hours. How much does he pay?', [
      ['Extra hours: 4 − 1 = 3', 'The first hour has its own price.'],
      ['3 × $8 = $24', ''],
      ['$15 + $24 = $39', ''],
      ['Check: 4 × $8 = $32, and the first hour costs $7 more, so $39 ✓', ''],
    ], 'He pays $39.'),
    tw('rw-tw', 'Two ways at a stepped charge', '$15 for the first hour, $8 for each extra hour, for 4 hours.',
      ['First hour apart', [<Eq key="a1">$15 + 3 × $8</Eq>, <Eq key="a2">= $15 + $24 = $39</Eq>, <Cap key="a3">Follows the wording exactly.</Cap>]],
      ['All at the low rate, then top up', [<Eq key="b1">4 × $8 = $32</Eq>, <Eq key="b2">+ $7 extra for hour 1</Eq>, <Eq key="b3">= $39</Eq>]],
      'The first method mirrors the wording, so it is the one to write down. The second is a quick mental check, and it makes clear that the first hour simply costs $7 more than the rest.'),
    rem('rw-rem', 'Rate', [
      ['rate', 'amount for 1 unit'],
      ['find it', 'divide by the number of units'],
      ['use it', 'multiply'],
      ['steps', 'first part has its own price'],
      ['part of a step', 'counts as a whole step'],
      ['tables', 'find the first row it fits under'],
    ]),
    chk('rw-chk', [
      ['Parking as above. How much for 1 h 30 min?', '$1.80'],
      ['A plumber charges $40 for the first hour and $25 for each extra hour. 3 hours?', '$90'],
      ['Parking as above. How much for 2 h 45 min?', '$3.60'],
      ['Postage as above. A 120 g parcel?', '$3.15'],
      ['A taxi charges $4 flag-down and $0.25 for each 400 m. What is the fare for 2 km?', '$5.25'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 9: percentage
  'tb5b-c9-percent': [
    ex('pc-what', 'Per cent: out of 100', [
      ['A square has 100 equal parts. *35 of the 100* are shaded.', <PercentGrid key="a" shaded={35} />],
      ['35 out of 100 is written *35%*, read “thirty-five per cent”. % means *out of 100*.', <PercentGrid key="b" shaded={35} />],
      ['So 35% = 35/100 = *0.35*. Three names for one amount.', <Eq key="c">35% = 35/100 = 0.35</Eq>],
      ['Why bother with a third name? Because out of 100 makes *comparing* easy.', <Word key="d" colour="#3d7be0">everything out of 100</Word>],
      ['The whole is *100%*. The part not shaded is 100% − 35% = *65%*.', <PercentBar key="e" whole="100%" segs={[{ pct: 35, label: '35%' }, { pct: 65, label: '65%' }]} />],
      ['So a percentage is just a hundredth, dressed for comparison.', <Word key="f">a hundredth with a smart name</Word>],
    ], {
      notes: ['Percentages are nothing new mathematically; they are hundredths with a convenient name. What is new is their use: a common scale for comparing.'],
      ask: ['What does per cent mean?', 'What is 35% as a fraction? As a decimal?', 'What percentage is not shaded?'],
    }),
    exWhy('pc-why', 'Why out of 100 is so useful', [
      ['Priya scored 17 out of 20; Daniel scored 22 out of 25. Who did better?', <Eq key="a">17/20 or 22/25?</Eq>],
      ['The fractions cannot be compared at a glance, because the wholes differ.', <Word key="b" colour="#e8423f">different wholes</Word>],
      ['Put both out of 100: 17/20 = *85%* and 22/25 = *88%*.', <Col key="c"><Eq size={0.85}>17/20 = 85/100</Eq><Eq size={0.85}>22/25 = 88/100</Eq></Col>],
      ['Now it is obvious: Daniel did better, by 3 percentage points.', <PercentBar key="d" whole="each test" segs={[{ pct: 85, label: '85%' }, { pct: 15, label: '' }]} />],
      ['That is the whole point of per cent: one scale, so anything can be compared with anything.', <Word key="e">one scale for everything</Word>],
    ], { ask: ['Which test was harder to score on?', 'Why not just compare 17 and 22?'] }),
    wo('pc-wo', 'Per cent is out of 100', ['7 out of 100 = 70%', <Eq key="w">70%?</Eq>], ['7 out of 100 = 7%', <Eq key="r">7%</Eq>], 'The number of hundredths *is* the percentage. 70% would be 70 out of 100, which is ten times as much.'),
    chk('pc-chk', [
      ['48 of 100 squares are shaded. What percentage is that?', '48%'],
      ['What percentage is not shaded?', '52%'],
      ['Write 9% as a fraction.', '9/100'],
      ['Write 100% as a decimal.', '1'],
      ['Which is more: 7/10 or 72%?', '72%'],
    ]),
  ],
  'tb5b-c9-convert': [
    ex('pv-how', 'Fractions, decimals and percentages', [
      ['*Fraction → %*: make the denominator *100*. 3/4 = 75/100 = *75%*.', <Eq key="a">3/4 = 75/100 = 75%</Eq>],
      ['2/5: × 20 top and bottom gives 40/100 = *40%*. 7/20: × 5 gives 35/100 = *35%*.', <Eq key="b">2/5 = 40/100 = 40%</Eq>],
      ['When 100 will not come out neatly, *multiply by 100%* instead: 3/8 × 100% = *12.5%*.', <Eq key="c">3/8 × 100% = 12.5%</Eq>],
      ['*Decimal → %*: count the hundredths. 0.6 = 60%; 0.07 = 7%; 0.125 = *12.5%*.', <Eq key="d">0.6 = 60%</Eq>],
      ['*% → fraction*: put it over 100 and simplify. 45% = 45/100 = *9/20*.', <Eq key="e">45% = 9/20</Eq>],
      ['*% → decimal*: divide by 100, so the digits move 2 places right: 8% = *0.08*.', <Eq key="f">8% = 0.08</Eq>],
    ], {
      notes: [
        'Learn 1/2, 1/4, 3/4, 1/5, 1/8 and their percentages by heart. They come up in nearly every percentage question and recall is far quicker than converting.',
        'Percentages need not be whole numbers. 12.5% surprises children; show it on the grid as twelve and a half squares.',
      ],
      ask: ['What do we multiply 2/5 by?', 'What is 0.07 as a percentage?', 'Can a percentage have a decimal in it?'],
    }),
    wk('pv-wk', 'Compare by converting', 'Which is greatest: 3/5, 0.58 or 62%?', [
      ['3/5 = 60/100 = 60%', ''],
      ['0.58 = 58%', ''],
      ['62% stays as it is', 'All three are now on the same scale.'],
      ['62% > 60% > 58%', ''],
    ], '62% is the greatest.'),
    wo('pv-wo', 'Tenths are tens of per cent', ['0.7 = 7%', <Eq key="w">7%?</Eq>], ['0.7 = 0.70 = 70%', <Eq key="r">70%</Eq>], '0.7 is 7 tenths, which is 70 hundredths. Write the decimal with two places first and the percentage reads itself.'),
    chk('pv-chk', [
      ['Write 9/25 as a percentage.', '36%'],
      ['Write 0.04 as a percentage.', '4%'],
      ['Write 65% as a fraction in its simplest form.', '13/20'],
      ['Write 30% as a decimal.', '0.3'],
      ['Write 1/8 as a percentage.', '12.5%'],
    ]),
  ],
  'tb5b-c9-part': [
    ex('pp-how', 'Percentage of a whole', [
      ['*What percentage is the part?* 18 of 50 pupils walk: 18/50 = 36/100 = *36%*.', <PercentBar key="a" whole="50 pupils" segs={[{ pct: 36, label: '36%', value: '18' }, { pct: 64, label: '64%', value: '32' }]} />],
      ['The rest: 100% − 36% = *64%* do not walk. The two always make 100%.', <Eq key="b">100% − 36% = 64%</Eq>],
      ['*How much is a percentage of it?* 30% of $80 = 30/100 × 80 = *$24*.', <PercentBar key="c" whole="$80" segs={[{ pct: 30, label: '30%', value: '$24' }, { pct: 70, label: '70%', value: '$56' }]} />],
      ['A quick way: 10% is a tenth, so 10% of $80 is $8, and 30% is 3 × $8.', <Chain key="d" start="$80" steps={[['÷ 10', '$8'], ['× 3', '$24']]} />],
      ['Build others from 10%: 5% is half of 10%, 1% is a tenth of it, 15% is 10% + 5%.', <Table key="e" head={['%', 'of $80']} rows={[['10%', '$8'], ['5%', '$4'], ['1%', '$0.80'], ['15%', '$12']]} />],
      ['That is how percentages are done in a shop: in your head, from 10%.', <Word key="f" colour="#3d7be0">start from 10%</Word>],
    ], {
      notes: ['The 10% method is worth as much as the formula. Practise it aloud with prices until it is automatic.'],
      ask: ['What is 10% of this amount?', 'So what is 5%? And 1%?', 'Build 35% from those.'],
    }),
    wk('pp-wk', 'The part not asked', 'There are 40 pupils in a class. 25% of them wear glasses. How many do not wear glasses?', [
      ['100% − 25% = 75% do not wear glasses', 'Find the percentage you actually need first.'],
      ['75% of 40 = 75/100 × 40 = 30', ''],
      ['Check: 25% of 40 = 10, and 10 + 30 = 40 ✓', ''],
    ], '30 pupils do not wear glasses.', <PercentBar whole="40 pupils" segs={[{ pct: 25, label: '25%', value: '10' }, { pct: 75, label: '75%', value: '30' }]} />),
    tw('pp-tw', 'Two ways to the part that is left', '25% of 40 pupils wear glasses. How many do not?',
      ['Find the other percentage', [<Eq key="a1">100% − 25% = 75%</Eq>, <Eq key="a2">75% of 40 = 30</Eq>, <Cap key="a3">One calculation.</Cap>]],
      ['Find the part, then subtract', [<Eq key="b1">25% of 40 = 10</Eq>, <Eq key="b2">40 − 10 = 30</Eq>, <Cap key="b3">Two easier steps.</Cap>]],
      'When the percentage is awkward, finding the small part and subtracting is usually easier. When it is simple, go straight for the percentage you want. Each checks the other.'),
    chk('pp-chk', [
      ['12 out of 20 is what percentage?', '60%'],
      ['Find 15% of 200.', '30'],
      ['Maya scored 42 out of 50. What percentage did she score?', '84%'],
      ['Find 1% of $350.', '$3.50'],
      ['70% of a class of 30 are present. How many are absent?', '9'],
    ]),
  ],
  'tb5b-c9-pie': [
    ex('pi-how', 'Pie charts in percentages', [
      ['A pie chart shows *parts of a whole*, and the whole circle is *100%*.', <PieChart key="a" size={8} label="custom" slices={[{ name: 'bus', v: 50, colour: '#3f81e8', show: '50%' }, { name: 'car', v: 25, colour: '#ff9a2e', show: '25%' }, { name: 'walk', v: 15, colour: '#4fc35a', show: '15%' }, { name: 'cycle', v: 10, colour: '#ffd23f', show: '10%' }]} />],
      ['Half the circle is 50%, a quarter is 25%, and all the slices add up to 100%.', <Eq key="b" size={0.85}>50% + 25% + 15% + 10% = 100%</Eq>],
      ['200 pupils were asked. Bus: 50% of 200 = *100 pupils*; walk: 15% of 200 = *30*.', <Eq key="c" size={0.85}>15/100 × 200 = 30</Eq>],
      ['A *missing slice* is 100% minus the others.', <Eq key="d" size={0.85}>100% − 50% − 25% − 15% = 10%</Eq>],
      ['The chart alone cannot say *how many*: for that you need the total.', <Word key="e" colour="#e8423f">shares, not amounts</Word>],
      ['So always find the total first, then take percentages of it.', <Word key="f">find the total first</Word>],
    ], {
      notes: ['Percentages adding to 100 is both the check and the way to find a missing slice. Make it the first thing the class does on any pie chart.'],
      ask: ['Do the percentages add to 100?', 'What is the total number of pupils?', 'So how many is that slice?'],
    }),
    chk('pi-chk', [
      ['From the chart, how many pupils come by car?', '50'],
      ['How many more come by bus than walk?', '70'],
      ['A pie chart has slices of 40% and 35%. One slice is left. How big is it?', '25%'],
      ['A 20% slice of a pie chart of 300 people is how many people?', '60'],
      ['Why can a pie chart not tell you how many on its own?', 'It shows shares; you need the total.'],
    ]),
  ],
  'tb5b-c9-gst': [
    ex('gs-how', 'GST, discount and interest', [
      ['*GST* is a tax *added on*. In Singapore it is *9%*. On a $80 meal: 9% of $80 = *$7.20*.', <Eq key="a">9/100 × $80 = $7.20</Eq>],
      ['So you pay $80 + $7.20 = *$87.20*, which is *109%* of the price.', <Eq key="b">$80 + $7.20 = $87.20</Eq>],
      ['A *discount* is *taken off*. 15% off a $60 bag: $9 off, so pay *$51*, which is 85%.', <PercentBar key="c" whole="$60" segs={[{ pct: 85, label: '85%', value: '$51 paid' }, { pct: 15, label: '15%', value: '$9' }]} />],
      ['So ask each time: is the percentage *added on*, *taken off*, or *the amount itself*?', <Word key="d" colour="#3d7be0">added on, taken off, or the part?</Word>],
      ['*Interest* is added to savings. 2% a year on $500 is $10, giving *$510*.', <Eq key="e">$500 + $10 = $510</Eq>],
      ['And when a question has two steps, the order matters: do them as the question says.', <Word key="f">follow the order given</Word>],
    ], {
      notes: [
        'Reading for “added on” or “taken off” is the whole skill. Children who find the percentage correctly still lose the mark by stopping there.',
        'Pay 85% and 15% off are the same instruction. Showing both on the bar is worth a minute.',
      ],
      ask: ['Is this added on or taken off?', 'What percentage do you actually pay?', 'Is the answer bigger or smaller than the price?'],
    }),
    wk('gs-wk', 'Discount, then GST', 'A jacket costs $120. It has a 20% discount, and then 9% GST is added to the sale price. How much is paid?', [
      ['Discount: 20% of $120 = $24', ''],
      ['Sale price: $120 − $24 = $96', ''],
      ['GST: 9% of $96 = $8.64', 'GST is on the price *after* the discount.'],
      ['Pay: $96 + $8.64 = $104.64', 'Check: a little less than $120, as expected ✓'],
    ], '$104.64 is paid.'),
    wo('gs-wo', 'A discount is subtracted', ['15% off $60: pay $9', <Eq key="w">$9?</Eq>], ['15% off $60: pay $60 − $9 = $51', <Eq key="r">$51</Eq>], '$9 is the amount *saved*, not the amount paid. You pay what is left, which is 85% of the price.'),
    rem('gs-rem', 'Percentage', [
      ['%', 'out of 100'],
      ['part as %', 'part/whole × 100%'],
      ['% of an amount', '%/100 × amount, or build from 10%'],
      ['GST 9%', 'added on: you pay 109%'],
      ['discount', 'taken off: you pay the rest'],
      ['interest', 'added to savings'],
    ]),
    chk('gs-chk', [
      ['A $50 dinner. What is the 9% GST?', '$4.50'],
      ['A $200 bike has 10% off. What is the sale price?', '$180'],
      ['$1000 is saved at 3% interest a year. How much after a year?', '$1030'],
      ['A $40 shirt has 25% off. How much is paid?', '$30'],
      ['A $80 bill plus 9% GST. What is paid?', '$87.20'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 10: angles
  'tb5b-c10-line': [
    ex('al-how', 'Angles on a straight line', [
      ['A straight line is a *half turn*: *180°*. Here AOB is a straight line.', fig(LINE_2, 11)],
      ['So the angles on a straight line *add up to 180°*: 50° + ? = 180°.', fig(LINE_2, 11)],
      ['? = 180° − 50° = *130°*.', <Eq key="c">180° − 50° = 130°</Eq>],
      ['It works for any number of angles: 40° + x + 70° = 180°, so x = *70°*.', fig(LINE_3, 11)],
      ['Check the drawing agrees: 70° should look about the same as the 70° beside it ✓', <Word key="e" colour="#3d7be0">does it look right?</Word>],
      ['Always write down *which fact* you used. In an exam, the reason earns the mark.', <Word key="f">name the fact</Word>],
    ], {
      notes: ['Insist on the reason beside every step: “angles on a straight line”. It is examined, and it stops guesswork.'],
      ask: ['How many degrees in a straight line?', 'What is the sum here?', 'Which fact are you using?'],
    }),
    wk('al-wk', 'Find x', 'AOB is a straight line. ∠BOD = 40° and ∠COA = 70°. Find ∠x.', [
      ['∠x + 40° + 70° = 180°', 'Angles on a straight line.'],
      ['∠x = 180° − 110° = 70°', ''],
      ['Check: 40 + 70 + 70 = 180 ✓', ''],
    ], '∠x = 70°', fig(LINE_3, 10)),
    wo('al-wo', 'A line is 180°, not 360°', ['? = 360° − 50° = 310°', fig(LINE_2, 8)], ['? = 180° − 50° = 130°', fig(LINE_2, 8)], 'A straight line is a *half* turn. 360° is a whole turn, which is for angles all the way round a point. And 310° would clearly be a reflex angle, which the picture is not.'),
    chk('al-chk', [
      ['Two angles on a straight line. One is 65°. The other?', '115°'],
      ['Three angles on a straight line: 30°, 90° and ?', '60°'],
      ['Two equal angles on a straight line. Each?', '90°'],
      ['Angles on a line: 25°, 35°, 40° and ?', '80°'],
      ['Can two angles of 100° lie on a straight line?', 'no: they add to 200°'],
    ]),
  ],
  'tb5b-c10-vert': [
    ex('av-how', 'Vertically opposite angles', [
      ['Two straight lines *cross* at O, making 4 angles.', fig(CROSS, 11)],
      ['The angles *across* from each other are *vertically opposite*, and they are *equal*.', fig(CROSS, 11)],
      ['Why? AOB is a straight line, so 58° + b = 180° and b = 122°.', <Eq key="c">b = 180° − 58° = 122°</Eq>],
      ['And COD is a straight line, so b + c = 180°, giving c = *58°* — back to where we started.', <Eq key="d">c = 180° − 122° = 58°</Eq>],
      ['So this is not a new fact: it *follows* from angles on a straight line, twice.', <Word key="e" colour="#3d7be0">two straight lines, one conclusion</Word>],
      ['The four angles are 58°, 122°, 58°, 122°, and together they make 360°.', <Eq key="f" size={0.85}>58° + 122° + 58° + 122° = 360°</Eq>],
    ], {
      notes: ['Deriving the result rather than stating it costs two minutes and makes the whole chapter feel like one idea instead of three.'],
      ask: ['Which angles are equal, and why?', 'Which angles add up to 180°?', 'Could you prove this yourself?'],
    }),
    chk('av-chk', [
      ['Two lines cross. One angle is 48°. The vertically opposite angle?', '48°'],
      ['Same lines. The angle next to the 48°?', '132°'],
      ['Two lines cross making four equal angles. Each?', '90°'],
      ['Two lines cross. One angle is 90°. The other three?', 'all 90°'],
    ]),
  ],
  'tb5b-c10-point': [
    ex('ap-how', 'Angles at a point', [
      ['A whole turn round a point is *360°*, so the angles *at a point add up to 360°*.', fig(POINT_4, 11)],
      ['Check: 60° + 70° + 130° + 100° = *360°* ✓', fig(POINT_4, 11)],
      ['Find h: 90° + 110° + h = 360°, so h = *160°*. The square mark means 90°.', fig(POINT_H, 11)],
      ['A *reflex* angle, more than 180°, counts just the same.', fig(POINT_X, 11)],
      ['25° + x + 313° = 360°, so x = *22°*.', <Eq key="e">360° − 338° = 22°</Eq>],
      ['So the three facts are one family: half a turn is 180°, a whole turn is 360°.', <Word key="f" colour="#3d7be0">half turn · whole turn</Word>],
    ], { ask: ['How many degrees in a whole turn?', 'Which angle here is reflex?', 'Do your angles add to 360°?'] }),
    chk('ap-chk', [
      ['Angles at a point: 150°, 120° and ?', '90°'],
      ['Four equal angles at a point. Each is?', '90°'],
      ['Angles at a point: 90°, 85° and ?', '185°'],
      ['Three equal angles at a point. Each is?', '120°'],
    ]),
  ],
  'tb5b-c10-unknown': [
    wk('au-wk', 'Use two rules', 'AB, CD and EF are straight lines that meet at O. Find ∠q.', [
      ['∠EOA = ∠FOB = 28°', 'Vertically opposite angles are equal.'],
      ['63° + 45° + ∠q + 28° = 180°', 'Angles on the straight line AB.'],
      ['∠q = 180° − 136° = 44°', ''],
      ['Check: 63 + 45 + 44 + 28 = 180 ✓', ''],
    ], '∠q = 44°', fig(UNK_Q, 11)),
    wk('au-wk2', 'A right angle on a line', 'AOB is a straight line and ∠BOC = 90°. ∠COD = 60°. Find ∠r.', [
      ['∠COA = 180° − 90° = 90°', 'The other part of the straight line.'],
      ['∠r = 90° − 60° = 30°', ''],
    ], '∠r = 30°', fig(UNK_R, 10)),
    tw('au-tw', 'Two routes through the same figure', 'Two lines cross; one angle is 75°. Find the angle next to it.',
      ['Along the straight line', [<Eq key="a1">75° + ? = 180°</Eq>, <Eq key="a2">? = 105°</Eq>, <Cap key="a3">One fact, one step.</Cap>]],
      ['Round the point', [<Eq key="b1">75° + 75° = 150°</Eq>, <Eq key="b2">360° − 150° = 210°</Eq>, <Eq key="b3">210° ÷ 2 = 105°</Eq>]],
      'The straight-line route is shorter, so use it. The point route is longer but shows the figure hangs together — and in a crowded diagram, the long way round is sometimes the only way through.'),
    rem('au-rem', 'Angle facts', [
      ['on a straight line', 'add up to 180°'],
      ['vertically opposite', 'equal'],
      ['at a point', 'add up to 360°'],
      ['right angle mark', 'means 90°'],
      ['say why', 'name the fact for each step'],
    ]),
    chk('au-chk', [
      ['Two lines cross. One angle is 75°. Find the other three.', '105°, 75°, 105°'],
      ['At a point: 90°, 120°, and two equal angles. Each of those?', '75°'],
      ['On a straight line: 2 equal angles and a 40°. Each equal angle?', '70°'],
      ['Two lines cross. One angle is 3 times another. Find both.', '45° and 135°'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 11: triangles
  'tb5b-c11-types': [
    ex('tt-sides', 'Triangles by their sides', [
      ['*Equilateral*: all *3 sides equal*, and so all 3 angles are equal: *60°* each.', fig(T_EQUI, 9)],
      ['Why 60°? Because the three equal angles share 180°, and 180 ÷ 3 = 60.', <Eq key="b">180° ÷ 3 = 60°</Eq>],
      ['*Isosceles*: *2 sides equal*, and the 2 angles *opposite* them — the base angles — are equal.', fig(T_ISO, 9)],
      ['The little *ticks* on the sides show which sides are equal. Read them before anything else.', fig(T_ISO, 9)],
      ['So equal sides tell you about angles, and equal angles tell you about sides.', <Word key="e" colour="#3d7be0">equal sides ↔ equal angles</Word>],
    ], {
      notes: ['Equal sides and equal angles travelling together is the single most useful idea in this chapter, and it carries straight into the P6 work.'],
      ask: ['Which sides have ticks?', 'So which angles are equal?', 'Why is each angle of an equilateral triangle 60°?'],
    }),
    ex('tt-angles', 'Triangles by their angles', [
      ['*Acute-angled*: all three angles are less than 90°.', fig(T_ACUTE, 9)],
      ['*Right-angled*: one angle is exactly *90°*.', fig(T_RIGHT, 9)],
      ['*Obtuse-angled*: one angle is *more than 90°* — and there can only be one.', fig(T_OBT, 9)],
      ['Because two angles of 90° or more would already use up the whole 180°.', <Eq key="d">90° + 90° = 180°</Eq>],
      ['A triangle can have two names: a right-angled *isosceles* triangle is 90°, 45°, 45°.', fig(tri(45, 45, { at: [{ text: '45°' }, { text: '45°' }, { right: true }], ticks: [[0, 2], [1, 2]] }), 8)],
      ['So describe a triangle *twice*: once by its sides, once by its angles.', <Word key="f">by sides and by angles</Word>],
    ], { ask: ['Can a triangle have two obtuse angles? Why not?', 'Give this triangle both its names.'] }),
    chk('tt-chk', [
      ['A triangle has angles 80°, 47° and 53°. What type is it?', 'acute-angled'],
      ['A triangle has sides 5 cm, 5 cm and 7 cm. What type?', 'isosceles'],
      ['Can a triangle have two right angles?', 'no: 90° + 90° is already 180°'],
      ['A triangle has angles 90°, 45° and 45°. Give both its names.', 'right-angled and isosceles'],
      ['An equilateral triangle: what is each angle?', '60°'],
    ]),
  ],
  'tb5b-c11-sum': [
    ex('ts-how', 'The angle sum of a triangle', [
      ['Tear the three corners off any triangle and put them together.', fig(T_ACUTE, 9)],
      ['They make a *straight line*, whatever the triangle. Try it with a different one.', <Word key="b" colour="#3d7be0">always a straight line</Word>],
      ['So the *three angles of a triangle add up to 180°*: 65° + 55° + 60° = 180°.', <Eq key="c">65° + 55° + 60° = 180°</Eq>],
      ['Find ∠Z: 35° + 50° + ∠Z = 180°, so ∠Z = *95°*.', fig(T_XYZ, 9)],
      ['In a right-angled triangle the other two angles add up to *90°*: ∠K = 90° − 40° = *50°*.', fig(T_KLM, 9)],
      ['And in an isosceles triangle, take the known angle from 180° and *halve what is left*.', <Eq key="f">(180° − 68°) ÷ 2 = 56°</Eq>],
    ], {
      notes: [
        'Do the tearing. Several different triangles all giving a straight line is persuasive in a way that being told is not.',
        'The right-angled shortcut (the other two make 90°) saves a step and is worth drilling.',
      ],
      ask: ['What do the three corners make?', 'What is left after taking away the angles you know?', 'In an isosceles triangle, what do you do with what is left?'],
    }),
    chk('ts-chk', [
      ['Two angles of a triangle are 105° and 48°. The third?', '27°'],
      ['A right-angled triangle has a 55° angle. The third angle?', '35°'],
      ['An isosceles triangle has a top angle of 40°. Each base angle?', '70°'],
      ['Can a triangle have angles 60°, 70° and 60°?', 'no: they add to 190°'],
      ['Two angles of a triangle are equal and the third is 90°. Find them.', '45° each'],
    ]),
  ],
  'tb5b-c11-unknown': [
    wk('tu-iso', 'An isosceles triangle', 'ABC is isosceles with AB = AC and ∠A = 68°. Find ∠B.', [
      ['∠B + ∠C = 180° − 68° = 112°', 'Angle sum of a triangle.'],
      ['∠B = ∠C', 'Base angles of an isosceles triangle are equal.'],
      ['∠B = 112° ÷ 2 = 56°', ''],
      ['Check: 68 + 56 + 56 = 180 ✓', ''],
    ], '∠B = 56°', fig(T_ABC, 9)),
    wk('tu-top', 'The top angle', 'An isosceles triangle has base angles of 75°. Find the top angle.', [
      ['75° + 75° = 150°', 'The two base angles together.'],
      ['180° − 150° = 30°', ''],
    ], 'The top angle is 30°.'),
    wo('tu-wo', 'Halve what is left', ['Top angle 30°: each base angle = 180° − 30° = 150°', <Eq key="w">150°?</Eq>], ['(180° − 30°) ÷ 2 = 75°', <Eq key="r">75°</Eq>], '150° is the two base angles *together*. They are equal, so halve it. A single angle of 150° would also leave no room for the other two.'),
    rem('tu-rem', 'Triangles', [
      ['equilateral', '3 equal sides, all angles 60°'],
      ['isosceles', '2 equal sides, base angles equal'],
      ['angle sum', '180°'],
      ['right-angled', 'the other two add up to 90°'],
      ['isosceles method', 'subtract, then halve'],
    ]),
    chk('tu-chk', [
      ['An isosceles triangle has a top angle of 40°. Each base angle?', '70°'],
      ['An isosceles triangle has a base angle of 35°. The top angle?', '110°'],
      ['An isosceles right-angled triangle: find all three angles.', '90°, 45°, 45°'],
      ['An isosceles triangle has a base angle of 50°. Find the other two angles.', '50° and 80°'],
    ]),
  ],
  'tb5b-c11-draw': [
    ex('td-how', 'Drawing a triangle', [
      ['Draw ABC with BC = 5 cm, ∠B = 50° and ∠C = 45°. Start with the side you know: *BC, 5 cm*.', fig(T_DRAW_B, 10)],
      ['Always start from the known *side*. Two angles alone would not fix the size.', <Word key="b" colour="#3d7be0">side first</Word>],
      ['Protractor at B: *mark 50°* and draw a long line from B.', fig(T_DRAW_B, 10)],
      ['Protractor at C: *mark 45°* and draw from C. Where the lines *meet* is A.', fig(T_DRAW, 10)],
      ['*Check by calculating*: ∠A should be 180° − 50° − 45° = *85°*. Measure it.', <Eq key="e">∠A = 85°</Eq>],
      ['Draw lines longer than you need and rub out the ends. Short lines never meet.', <Word key="f">ruler · protractor · set square</Word>],
    ], {
      notes: ['Working to within a degree or a millimetre is the standard. Have children check each other’s triangles by measuring the third angle.'],
      ask: ['What do we draw first, and why?', 'What should the third angle be?', 'How can you check your drawing?'],
    }),
    chk('td-chk', [
      ['A triangle has ∠P = 70° and ∠Q = 60°. What should ∠R measure?', '50°'],
      ['Which tool draws a right angle quickly?', 'a set square'],
      ['Why draw the lines longer than needed?', 'so that they meet'],
      ['You draw a triangle with angles 50° and 45°. You measure the third as 95°. What is wrong?', 'It should be 85°: a drawing error.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 12: four-sided figures
  'tb5b-c12-para': [
    ex('pg-how', 'A parallelogram', [
      ['A *parallelogram* has *2 pairs of parallel sides*: AB // DC and AD // BC. The arrows show which.', qfig(PARA, { kind: 'parallelogram', angles: false }, 10)],
      ['Its *opposite sides are equal*: AB = DC and AD = BC.', qfig(PARA, { kind: 'parallelogram', angles: false }, 10)],
      ['Its *opposite angles are equal*: ∠A = ∠C and ∠B = ∠D.', qfig(PARA, { kind: 'parallelogram', marks: false }, 10)],
      ['And angles *between a pair of parallel sides* add up to 180°: 115° + 65° = 180°.', qfig(PARA, { kind: 'parallelogram', marks: false }, 10)],
      ['So from *one* angle you can find all four: equal to one, and 180° minus it for the others.', <Eq key="e">65° · 115° · 65° · 115°</Eq>],
      ['Rectangles and squares are special parallelograms, so every rule here applies to them too.', <Word key="f">square ⊂ rectangle ⊂ parallelogram</Word>],
    ], {
      notes: ['Knowing one angle gives all four. Ask for all four every time, and the two rules get practised together.'],
      ask: ['Which sides are parallel?', 'Which angles are equal to this one?', 'Which add up to 180° with it?'],
    }),
    chk('pg-chk', [
      ['A parallelogram has an angle of 70°. Find the other three.', '110°, 70°, 110°'],
      ['PQRS is a parallelogram with PQ = 8 cm. How long is SR?', '8 cm'],
      ['A parallelogram has two angles of 90°. What else must be true?', 'all four are 90°: it is a rectangle'],
      ['A parallelogram has an angle of 115°. The angle next to it?', '65°'],
    ]),
  ],
  'tb5b-c12-rhombus': [
    ex('rh-how', 'A rhombus', [
      ['A *rhombus* is a parallelogram with *4 equal sides*.', qfig(RHOM, { kind: 'rhombus', angles: false, names: ['E', 'F', 'G', 'H'] }, 9)],
      ['So it keeps *everything* a parallelogram has: parallel opposite sides, equal opposite angles, 180° between parallel sides.', qfig(RHOM, { kind: 'rhombus', marks: false, names: ['E', 'F', 'G', 'H'] }, 9)],
      ['That is how these shapes work: each new one *adds* a property and keeps the rest.', <Word key="c" colour="#3d7be0">add a property, keep the rest</Word>],
      ['A *diagonal* cuts it into two *isosceles* triangles, because EF = FG.', qfig(RHOM, { kind: 'rhombus', marks: false, angles: false, names: ['E', 'F', 'G', 'H'], diag: [[0, 2]] }, 9)],
      ['That is the key to the harder questions: draw the diagonal and use the isosceles triangle.', <Eq key="e">(180° − 120°) ÷ 2 = 30°</Eq>],
      ['A square is a rhombus with right angles.', <Word key="f">square ⊂ rhombus</Word>],
    ], { ask: ['What does a rhombus add to a parallelogram?', 'What kind of triangle does a diagonal make, and why?'] }),
    chk('rh-chk', [
      ['A rhombus has a side of 6 cm. What is its perimeter?', '24 cm'],
      ['A rhombus has an angle of 50°. Find the other three.', '130°, 50°, 130°'],
      ['A diagonal of a rhombus makes what kind of triangle?', 'isosceles'],
      ['Is every square a rhombus?', 'yes'],
      ['Is every rhombus a square?', 'no: its angles need not be 90°'],
    ]),
  ],
  'tb5b-c12-trap': [
    ex('tz-how', 'A trapezium', [
      ['A *trapezium* has *exactly one pair of parallel sides*: PQ // SR.', qfig(TRAP, { kind: 'trapezium', angles: false, names: ['P', 'Q', 'R', 'S'] }, 10)],
      ['The angles *between the parallel sides* add up to 180°: ∠P + ∠S = 180° and ∠Q + ∠R = 180°.', qfig(TRAP, { kind: 'trapezium', marks: false, names: ['P', 'Q', 'R', 'S'] }, 10)],
      ['But ∠P + ∠Q is *not* 180°, because PS and QR are *not* parallel.', qfig(TRAP, { kind: 'trapezium', marks: false, names: ['P', 'Q', 'R', 'S'] }, 10)],
      ['So pair the angles *up the parallel sides*, never along them. That is the whole difficulty.', <Word key="d" colour="#e8423f">pair them across, not along</Word>],
      ['Trapeziums vary: some have 2 right angles, some have 2 equal slanting sides.', <Row key="e">{qfig(trapPts(90, 55), { kind: 'trapezium', angles: false }, 6)}{qfig(trapPts(60, 60), { kind: 'trapezium', angles: false }, 6)}</Row>],
      ['Only the one pair of parallel sides is guaranteed, so do not assume anything else.', <Word key="f">one pair, nothing more</Word>],
    ], {
      notes: ['Mark the parallel sides with arrows before any calculation. The error in this section is always pairing the wrong two angles.'],
      ask: ['Which sides are parallel?', 'So which angles pair up to 180°?', 'Which pair does not?'],
    }),
    chk('tz-chk', [
      ['In trapezium PQRS with PQ // SR, ∠S = 72°. Find ∠P.', '108°'],
      ['How many pairs of parallel sides does a trapezium have?', 'one'],
      ['In trapezium ABCD with AB // DC, ∠C = 55°. Find ∠B.', '125°'],
      ['Must a trapezium have two equal sides?', 'no'],
    ]),
  ],
  'tb5b-c12-unknown': [
    wk('qu-para', 'In a parallelogram', 'ABCD is a parallelogram with ∠D = 65°. Find ∠A, ∠B and ∠C.', [
      ['∠A = 180° − 65° = 115°', 'AD // BC: angles between parallel sides.'],
      ['∠B = ∠D = 65°', 'Opposite angles are equal.'],
      ['∠C = ∠A = 115°', ''],
      ['Check: 115 + 65 + 115 + 65 = 360 ✓', 'The four angles of any quadrilateral make 360°.'],
    ], '∠A = 115°, ∠B = 65°, ∠C = 115°', qfig(PARA, { kind: 'parallelogram', marks: false, angles: ['?', '?', '?', '65°'] }, 9)),
    wk('qu-rhom', 'In a rhombus, with a diagonal', 'EFGH is a rhombus with ∠EFG = 120°. Find ∠FEG.', [
      ['EF = FG', 'All sides equal, so triangle EFG is isosceles.'],
      ['∠FEG + ∠FGE = 180° − 120° = 60°', 'Angle sum of a triangle.'],
      ['∠FEG = 60° ÷ 2 = 30°', 'The two base angles are equal.'],
    ], '∠FEG = 30°'),
    wk('qu-trap', 'In a trapezium', 'PQRS is a trapezium with PQ // SR, ∠S = 65° and ∠R = 50°. Find ∠P and ∠Q.', [
      ['∠P = 180° − 65° = 115°', 'Between the parallel sides.'],
      ['∠Q = 180° − 50° = 130°', ''],
      ['Check: 115 + 130 + 50 + 65 = 360 ✓', ''],
    ], '∠P = 115°, ∠Q = 130°', qfig(TRAP, { kind: 'trapezium', marks: false, angles: ['?', '?', '50°', '65°'], names: ['P', 'Q', 'R', 'S'] }, 9)),
    rem('qu-rem', 'Four-sided figures', [
      ['parallelogram', '2 pairs of parallel sides; opposite sides and angles equal'],
      ['rhombus', 'a parallelogram with 4 equal sides'],
      ['trapezium', 'exactly 1 pair of parallel sides'],
      ['between parallel sides', 'angles add up to 180°'],
      ['all four angles', 'add up to 360°'],
      ['diagonals', 'make triangles: use the triangle facts'],
    ]),
    chk('qu-chk', [
      ['A parallelogram has an angle of 98°. The angle next to it?', '82°'],
      ['A rhombus has ∠F = 140°. Find ∠FEG, where EG is a diagonal.', '20°'],
      ['Three angles of a quadrilateral are 90°, 85° and 100°. The fourth?', '85°'],
      ['In a parallelogram, two adjacent angles are equal. What are they?', '90° each'],
      ['A rhombus has an angle of 60°. What kind of triangle do its diagonals make with a side?', 'equilateral, for the 60° half'],
    ]),
  ],
  'tb5b-c12-draw': [
    ex('qd-how', 'Drawing a parallelogram', [
      ['Draw ABCD with DC = 6 cm, AD = 4 cm and ∠D = 65°. Begin with *DC, 6 cm*.', qfig(PARA, { kind: 'parallelogram', marks: false, angles: false }, 9)],
      ['At D, use the protractor to mark 65°, then draw DA *4 cm* long.', qfig(PARA, { kind: 'parallelogram', marks: false, angles: ['', '', '', '65°'] }, 9)],
      ['From A, draw a line *parallel to DC*, 6 cm long: slide a set square along a ruler. That gives B.', qfig(PARA, { kind: 'parallelogram', angles: false }, 9)],
      ['Join B to C. *Check*: BC should be 4 cm and ∠B should be 65°.', <Col key="d"><Eq size={0.8}>BC = 4 cm</Eq><Eq size={0.8}>∠B = 65°</Eq></Col>],
      ['On a *square grid*, count steps instead: 3 right and 2 up has a parallel partner going 3 right and 2 up.', <Word key="e">same steps → parallel</Word>],
      ['Measuring your finished shape against the properties is the check. Do it every time.', <Word key="f" colour="#3d7be0">check against the properties</Word>],
    ], { ask: ['Which side do we draw first?', 'How do we get the parallel side?', 'What should you measure to check?'] }),
    chk('qd-chk', [
      ['To draw a rhombus of side 5 cm, how long are all its sides?', '5 cm'],
      ['Which tools help you draw parallel lines?', 'a set square and a ruler'],
      ['You draw a parallelogram with ∠D = 65°. What should ∠B measure?', '65°'],
      ['On a grid, a side goes 4 right and 1 up. What does its parallel side do?', '4 right and 1 up'],
    ]),
  ],
}
