import type { SlideDef } from './decks'
import { Col, Eq, Row, chk, ex, rem, wk, wo } from './teach'
import { Word } from './teach-vis'
import { AvgBars, Balance, ChangeBars, DivBar, RatioChain, RatioTable, SectorStrip, Terms, UnitBars, arcPath, circleSpec, gridCircleSpec } from './p6'
import { Box, Fig, quadPts, quadSpec, tri, type FigSpec, type P } from './p5g'

/** Teaching slides for Textbook 6. */

const fig = (spec: FigSpec, size = 14) => <Fig spec={spec} size={size * 2.2} />
const INK = '#1d2238'

/** A semicircle on a diameter, the curved edge in red. */
const SEMI: FigSpec = {
  w: 14,
  h: 8,
  paths: [{ d: 'M 1 7 A 6 6 0 0 1 13 7 Z', fill: '#fff3d6', stroke: INK, sw: 0.15 }, { d: arcPath([7, 7], 6, 0, 180), fill: 'none', stroke: '#e8423f', sw: 0.3 }],
  segs: [{ a: [1, 7], b: [13, 7], colour: '#1f6fd0', sw: 0.25 }],
  dims: [{ a: [13, 7], b: [1, 7], text: '14 cm', off: 0.8, colour: '#1f6fd0' }],
}
/** A quarter circle of radius 7 cm, the curved edge in red. */
const QUARTER: FigSpec = {
  w: 10,
  h: 10,
  paths: [{ d: 'M 1 9 L 9 9 A 8 8 0 0 0 1 1 Z', fill: '#fff3d6', stroke: INK, sw: 0.15 }, { d: arcPath([1, 9], 8, 0, 90), fill: 'none', stroke: '#e8423f', sw: 0.3 }],
  segs: [{ a: [1, 9], b: [9, 9], colour: '#1f6fd0', sw: 0.25 }, { a: [1, 9], b: [1, 1], colour: '#1f6fd0', sw: 0.25 }],
  dims: [{ a: [9, 9], b: [1, 9], text: '7 cm', off: 0.8, colour: '#1f6fd0' }, { a: [1, 9], b: [1, 1], text: '7 cm', off: 1.9, colour: '#1f6fd0' }],
  pts: [{ at: [1, 9], name: 'O', dot: true, dx: -0.6, dy: 0.6 }],
}
/** A 14 cm square with a quarter circle cut out: the shaded corner is left. */
const SQ_CUT: FigSpec = {
  w: 14,
  h: 14,
  paths: [{ d: 'M 0 0 H 14 V 14 H 0 Z', fill: '#ff8cb6', stroke: INK, sw: 0.15 }, { d: 'M 0 14 L 14 14 A 14 14 0 0 0 0 0 Z', fill: '#fff', stroke: INK, sw: 0.15 }],
  dims: [{ a: [14, 14], b: [0, 14], text: '14 cm', off: 0.9 }, { a: [0, 14], b: [0, 0], text: '14 cm', off: 2.2 }],
}
/** A 14 cm by 7 cm rectangle with a semicircle on one end. */
const RECT_SEMI: FigSpec = {
  w: 18,
  h: 7,
  paths: [{ d: 'M 0 0 H 14 A 3.5 3.5 0 0 1 14 7 H 0 Z', fill: '#cfe2ff', stroke: INK, sw: 0.15 }],
  segs: [{ a: [14, 0], b: [14, 7], dash: true, colour: '#8b93a6' }],
  dims: [{ a: [0, 7], b: [14, 7], text: '14 cm', off: -0.9 }, { a: [0, 7], b: [0, 0], text: '7 cm', off: 1.9 }],
}

/** BCD is a straight line; ∠B = 60°, ∠A = 45°; x is the angle outside at C. */
const EXT: FigSpec = (() => {
  const s = tri(60, 75, { names: ['B', 'C', 'A'], at: [{ text: '60°' }, undefined, { text: '45°' }] })
  const C = s.polys![0].pts[1]
  const A = s.polys![0].pts[2]
  const D: P = [C[0] + 4, C[1]]
  return { ...s, w: s.w + 4, segs: [{ a: C, b: D }], arcs: [...(s.arcs ?? []), { at: C, a: A, b: D, text: 'x', r: 1.1, colour: '#1f6fd0' }], pts: [...(s.pts ?? []), { at: D, name: 'D' }] }
})()
const ISO = tri(70, 70, { names: ['Q', 'R', 'P'], at: [{ text: '?' }, { text: '?' }, { text: '40°' }], ticks: [[0, 2], [1, 2]] })
const PARA = quadPts('parallelogram', 65)

export const TEACH_6: Record<string, SlideDef[]> = {
  // ---------------------------------------------------------------- Ch 1: fractions
  'tb6-c1-fxw': [
    ex('fw-how', 'A fraction divided by a whole number', [
      ['1/2 of a pie is shared by *2* children. Each gets half of a half: *1/4*.', <DivBar key="a" a={[1, 2]} share={2} width={20} />],
      ['Sharing by 2 is the same as taking *1/2 of it*: 1/2 ÷ 2 = 1/2 × 1/2 = *1/4*.', <Eq key="b">1/2 ÷ 2 = 1/2 × 1/2 = 1/4</Eq>],
      ['So *÷ 3 is × 1/3*, ÷ 4 is × 1/4. 4/5 ÷ 4 = 4/5 × 1/4 = 4/20 = *1/5*.', <DivBar key="c" a={[4, 5]} share={4} width={20} />],
      ['When the numerator does not divide: 2/3 ÷ 4 = 2/3 × 1/4 = 2/12 = *1/6*.', <DivBar key="d" a={[2, 3]} share={4} width={20} />],
    ]),
    wo('fw-wo', 'Divide, do not multiply', ['2/3 ÷ 4 = 8/3', <Eq key="w">8/3?</Eq>], ['2/3 ÷ 4 = 2/3 × 1/4 = 1/6', <Eq key="r">1/6</Eq>], 'Sharing makes each share smaller. 8/3 is bigger than 2/3.'),
    chk('fw-chk', [['3/5 ÷ 3 = ?', '1/5'], ['1/6 ÷ 2 = ?', '1/12'], ['9/10 m of ribbon is cut into 6 equal pieces. How long is each?', '3/20 m']]),
  ],
  'tb6-c1-wxf': [
    ex('wf-how', 'A whole number divided by a fraction', [
      ['2 ÷ 1/4 asks: *how many quarters fit into 2 wholes?* Each whole has 4 quarters.', <DivBar key="a" a={[2, 1]} piece={[1, 4]} width={22} />],
      ['So 2 ÷ 1/4 = 2 × 4 = *8*.', <Eq key="b">2 ÷ 1/4 = 2 × 4 = 8</Eq>],
      ['4 ÷ 2/3: 4 × 3 = 12 thirds, in groups of 2 thirds: 12 ÷ 2 = *6*. That is 4 × 3/2.', <DivBar key="c" a={[4, 1]} piece={[2, 3]} width={22} />],
      ['The rule: *dividing by a fraction is multiplying by its reciprocal*. The reciprocal of 2/3 is 3/2: turn it upside down.', <Eq key="d">4 ÷ 2/3 = 4 × 3/2 = 6</Eq>],
    ]),
    wk('wf-wk', 'Pieces of rope', 'A rope 6 m long is cut into pieces 3/4 m long. How many pieces are there?', [
      ['6 ÷ 3/4 = 6 × 4/3', 'Multiply by the reciprocal.'],
      ['= 24/3 = 8', ''],
    ], 'There are 8 pieces.', <DivBar a={[6, 1]} piece={[3, 4]} unit="m" width={22} />),
    wo('wf-wo', 'Flip only the divisor', ['4 ÷ 2/3 = 1/4 × 2/3', <Eq key="w">1/6?</Eq>], ['4 ÷ 2/3 = 4 × 3/2 = 6', <Eq key="r">6</Eq>], 'Keep the first number. Only the number you divide by is turned upside down.'),
    chk('wf-chk', [['3 ÷ 1/4 = ?', '12'], ['5 ÷ 1/3 = ?', '15'], ['6 ÷ 2/5 = ?', '15']]),
  ],
  'tb6-c1-fxf': [
    ex('ff-how', 'A fraction divided by a fraction', [
      ['2/3 ÷ 1/6 asks: *how many sixths fit into two-thirds?* 2/3 = 4/6, so *4*.', <DivBar key="a" a={[2, 3]} piece={[1, 6]} width={22} />],
      ['Same rule: 2/3 ÷ 1/6 = 2/3 × 6 = 12/3 = *4*.', <Eq key="b">2/3 ÷ 1/6 = 2/3 × 6/1 = 4</Eq>],
      ['3/4 ÷ 3/8 = 3/4 × 8/3 = 24/12 = *2*. Cancel first to make it easier.', <DivBar key="c" a={[3, 4]} piece={[3, 8]} width={22} />],
      ['The answer need not be whole: 5/6 ÷ 2/3 = 5/6 × 3/2 = 15/12 = *1 1/4*: one piece, and a quarter of another.', <Eq key="d">5/6 ÷ 2/3 = 1 1/4</Eq>],
    ]),
    chk('ff-chk', [['1/2 ÷ 1/4 = ?', '2'], ['4/5 ÷ 1/10 = ?', '8'], ['3/5 ÷ 3/4 = ?', '4/5']]),
  ],
  'tb6-c1-word': [
    wk('fd-wk', 'How many fit?', 'Kavya has 3/4 m of ribbon. Each bow needs 1/8 m. How many bows can she make?', [
      ['3/4 ÷ 1/8 = 3/4 × 8', 'How many eighths fit into 3/4?'],
      ['= 24/4 = 6', ''],
    ], 'She can make 6 bows.', <DivBar a={[3, 4]} piece={[1, 8]} unit="m" width={22} />),
    wk('fd-wk2', 'Share, then fit', 'Theo had 2 1/4 ℓ of juice. He poured it equally into 3 jugs, then from one jug into cups of 1/4 ℓ. How many cups did he fill?', [
      ['2 1/4 = 9/4', ''],
      ['One jug: 9/4 ÷ 3 = 9/4 × 1/3 = 3/4 ℓ', 'Share equally: ÷ 3.'],
      ['Cups: 3/4 ÷ 1/4 = 3/4 × 4 = 3', 'How many quarters fit?'],
    ], 'He filled 3 cups.'),
    rem('fd-rem', 'Dividing fractions', [['÷ whole number', '× 1 over that number'], ['÷ fraction', '× its reciprocal (turn it upside down)'], ['share', 'divide by the number of shares'], ['how many fit', 'divide by the size of each piece']]),
    chk('fd-chk', [['A 4 km run is split into laps of 2/5 km. How many laps?', '10'], ['3/4 of a tin of paint is shared equally by 3 doors. What fraction of a tin is used for each door?', '1/4']]),
  ],

  // ---------------------------------------------------------------- Ch 2: ratio
  'tb6-c2-ratio': [
    ex('ra-what', 'What is a ratio?', [
      ['A *ratio* compares quantities. For every *1 cup of sugar* there are *2 cups of flour*.', <UnitBars key="a" rows={[{ name: 'sugar', units: 1 }, { name: 'flour', units: 2 }]} unit="1 cup" />],
      ['We write *1 : 2* and read it "1 *to* 2".', <Eq key="b">sugar : flour = 1 : 2</Eq>],
      ['*Order matters*: flour : sugar = 2 : 1, not 1 : 2.', <Eq key="c">flour : sugar = 2 : 1</Eq>],
      ['A ratio has *no units*, but the quantities must be in the *same unit*: 50 cm to 2 m is 50 : 200.', <Eq key="d" size={0.85}>50 cm : 2 m = 50 : 200</Eq>],
      ['A ratio can compare three things: 3 red : 4 blue : 5 green = *3 : 4 : 5*.', <UnitBars key="e" rows={[{ name: 'red', units: 3 }, { name: 'blue', units: 4, tone: 1 }, { name: 'green', units: 5, tone: 2 }]} />],
    ]),
    chk('ra-chk', [['There are 5 boys and 7 girls. What is the ratio of girls to boys?', '7 : 5'], ['Write the ratio of 30 cm to 1 m.', '30 : 100, or 3 : 10']]),
  ],
  'tb6-c2-equiv': [
    ex('re-how', 'Equivalent ratios', [
      ['Double the recipe: 1 : 2 becomes *2 : 4*. The amounts change; the ratio stays the same.', <RatioChain key="a" heads={['sugar', 'flour']} rows={[[1, 2], [2, 4]]} ops={['× 2']} />],
      ['*Multiply or divide every term by the same number* to get an equivalent ratio.', <RatioChain key="b" heads={['egg', 'cheese']} rows={[[8, 4], [4, 2], [2, 1]]} ops={['÷ 2', '÷ 2']} />],
      ['*Simplest form*: divide by the *highest common factor*. 12 : 18 → ÷ 6 → *2 : 3*.', <Eq key="c">12 : 18 = 2 : 3</Eq>],
      ['For three terms, divide all three: 6 : 9 : 15 → ÷ 3 → *2 : 3 : 5*.', <Eq key="d">6 : 9 : 15 = 2 : 3 : 5</Eq>],
    ]),
    wo('re-wo', 'Every term, the same way', ['12 : 18 = 6 : 6', <Eq key="w">6 : 6?</Eq>], ['12 : 18 = 2 : 3', <Eq key="r">2 : 3</Eq>], 'Subtracting 6 from both is not allowed. Divide both terms by the same number.'),
    chk('re-chk', [['Write 15 : 25 in its simplest form.', '3 : 5'], ['Write 8 : 12 : 20 in its simplest form.', '2 : 3 : 5']]),
  ],
  'tb6-c2-findeq': [
    ex('rf-how', 'Finding a missing term', [
      ['2 : 5 = 8 : ?. *What turns 2 into 8?* × 4.', <RatioChain key="a" heads={['A', 'B']} rows={[[2, 5], [8, '?']]} ops={['× 4']} />],
      ['Do the same to the other term: 5 × 4 = *20*. So 2 : 5 = 8 : 20.', <RatioChain key="b" heads={['A', 'B']} rows={[[2, 5], [8, 20]]} ops={['× 4']} />],
      ['A table helps too: 1 glass of juice for 5 of water. 4 glasses of juice need *20* of water.', <RatioTable key="c" heads={['juice', 'water']} cols={[[1, 5], [2, 10], [3, 15], [4, 20]]} hi={3} />],
    ]),
    chk('rf-chk', [['3 : 4 = ? : 20', '15'], ['18 : 24 = 3 : ?', '4'], ['5 : 2 = 35 : ?', '14']]),
  ],
  'tb6-c2-newr': [
    wk('rn-wk', 'Joining two ratios', 'Nora : Owen = 2 : 3 and Owen : Aisha = 4 : 5. Find Nora : Owen : Aisha.', [
      ['Owen is in both ratios: 3 units and 4 units.', 'The shared person must have the same number of units.'],
      ['Make Owen 12: 2 : 3 = 8 : 12 (× 4), and 4 : 5 = 12 : 15 (× 3)', '12 is the lowest common multiple of 3 and 4.'],
      ['Nora : Owen : Aisha = 8 : 12 : 15', ''],
    ], '8 : 12 : 15'),
    wk('rn-wk2', 'A ratio after a change', 'Yuna and Faris have stickers in the ratio 3 : 5. Yuna has 18. Faris gives away 10. What is the new ratio?', [
      ['3 units = 18, so 1 unit = 6', ''],
      ['Faris: 5 × 6 = 30; after giving away 10: 20', ''],
      ['18 : 20 = 9 : 10', 'Simplest form.'],
    ], '9 : 10'),
    chk('rn-chk', [['A : B = 1 : 2 and B : C = 3 : 4. Find A : B : C.', '3 : 6 : 8']]),
  ],
  'tb6-c2-fracr': [
    ex('rr-how', 'Ratios and fractions', [
      ['Boys : girls = 2 : 3. There are 2 + 3 = *5 units* in all.', <UnitBars key="a" rows={[{ name: 'boys', units: 2 }, { name: 'girls', units: 3, tone: 1 }]} total="5 units" />],
      ['So the boys are *2/5 of all the pupils*; the girls are *3/5*.', <Eq key="b">boys = 2/5 of all</Eq>],
      ['Compare one with the other: the boys are *2/3 of the girls*; the girls are *3/2* (1 1/2 times) the boys.', <Eq key="c">boys = 2/3 of girls</Eq>],
      ['Backwards: if A is 3/4 of B, then A : B = *3 : 4*.', <UnitBars key="d" rows={[{ name: 'A', units: 3 }, { name: 'B', units: 4, tone: 1 }]} />],
    ]),
    wo('rr-wo', 'Out of all, or out of the other?', ['boys : girls = 2 : 3, so boys = 2/3 of all', <Eq key="w">2/3?</Eq>], ['boys = 2/5 of all', <Eq key="r">2/5</Eq>], 'For a fraction of all, the denominator is the total units: 2 + 3 = 5.'),
    chk('rr-chk', [['Red : blue = 4 : 5. What fraction of the beads are red?', '4/9'], ['A is 2/7 of B. Find A : B.', '2 : 7']]),
  ],
  'tb6-c2-word': [
    wk('rw-total', 'Total given', 'Arjun and Mira share $64 in the ratio 3 : 5. How much does each get?', [
      [<UnitBars key="a" rows={[{ name: 'Arjun', units: 3 }, { name: 'Mira', units: 5, tone: 1 }]} total="$64" />, 'Draw the units.'],
      ['8 units = $64 → 1 unit = $8', ''],
      ['Arjun: 3 × $8 = $24; Mira: 5 × $8 = $40', ''],
    ], 'Arjun gets $24 and Mira gets $40.'),
    wk('rw-diff', 'Difference given', 'The ratio of Hana\'s beads to Isaac\'s is 7 : 4. Hana has 21 more beads than Isaac. How many beads do they have altogether?', [
      [<UnitBars key="a" rows={[{ name: 'Hana', units: 7 }, { name: 'Isaac', units: 4, tone: 1 }]} diff={{ a: 0, b: 1, text: '21' }} />, 'Hana has 3 more units than Isaac.'],
      ['7 − 4 = 3 units = 21 → 1 unit = 7', 'The difference is 3 units.'],
      ['Altogether: 11 units = 11 × 7 = 77', ''],
    ], 'They have 77 beads altogether.'),
    rem('rw-rem', 'Ratio', [['a : b', 'a to b; order matters'], ['equivalent', '× or ÷ every term by the same number'], ['simplest form', 'divide by the HCF'], ['units', 'find 1 unit, then answer']]),
    chk('rw-chk', [['$90 is shared in the ratio 4 : 5. How much is the bigger share?', '$50'], ['Cats : dogs = 5 : 2. There are 15 more cats than dogs. How many dogs?', '10']]),
  ],

  // ---------------------------------------------------------------- Ch 3: percentage
  'tb6-c3-whole': [
    ex('pw-how', 'Finding the whole', [
      ['*30%* of Sofia\'s savings is *$45*. How much does she have?', <UnitBars key="a" rows={[{ name: 'savings', units: 10, label: '' }]} partial={{ row: 0, units: 3, text: '30% = $45' }} />],
      ['Find *1%*: $45 ÷ 30 = $1.50.', <Eq key="b">1% → $45 ÷ 30 = $1.50</Eq>],
      ['Then *100%*: $1.50 × 100 = *$150*.', <Eq key="c">100% → $1.50 × 100 = $150</Eq>],
      ['Or use *10%*: 30% = $45, so 10% = $15 and 100% = *$150*. Pick the easier step.', <Col key="d"><Eq size={0.8}>10% → $15</Eq><Eq size={0.8}>100% → $150</Eq></Col>],
    ]),
    chk('pw-chk', [['25% of a number is 40. What is the number?', '160'], ['60% of the pupils, 36 of them, walk. How many pupils are there?', '60']]),
  ],
  'tb6-c3-change': [
    ex('pc-how', 'Percentage increase and decrease', [
      ['A book was $40. Now it is $50. The *increase* is $10.', <ChangeBars key="a" before={4} after={5} labels={{ before: '$40', after: '$50', change: '+$10' }} />],
      ['*Percentage change = change ÷ amount at first × 100%*. 10/40 × 100% = *25%* increase.', <Eq key="b">10/40 × 100% = 25%</Eq>],
      ['A *decrease*: 80 pupils in a club fall to 60. The change is 20. 20/80 × 100% = *25%* decrease.', <ChangeBars key="c" before={4} after={3} labels={{ before: '80', after: '60', change: '−20' }} />],
      ['Always divide by the amount *at first* (before the change).', <Word key="d">change ÷ first amount</Word>],
    ]),
    wo('pc-wo', 'Divide by the first amount', ['$40 → $50: 10/50 = 20%', <Eq key="w">20%?</Eq>], ['10/40 × 100% = 25%', <Eq key="r">25%</Eq>], 'The change is compared with what it was before, $40.'),
    chk('pc-chk', [['A plant grew from 20 cm to 26 cm. What is the percentage increase?', '30%'], ['A price fell from $250 to $200. What is the percentage decrease?', '20%']]),
  ],
  'tb6-c3-word': [
    wk('pd-wk', 'Back from a discount', 'After a 20% discount, Joel paid $64 for a pair of shoes. What was the price before the discount?', [
      ['He paid 100% − 20% = 80% of the price', ''],
      ['80% → $64, so 1% → $0.80', ''],
      ['100% → $80', ''],
    ], 'The price was $80.'),
    wk('pd-wk2', 'A percentage of the remainder', 'Ivy spent 40% of her money on a bag and 50% of the remainder on a book. She had $90 left. How much money did she have at first?', [
      ['Remainder: 100% − 40% = 60%', ''],
      ['Book: 50% of 60% = 30%; left: 60% − 30% = 30%', 'Half of the remainder is half of 60%.'],
      ['30% → $90, so 10% → $30 and 100% → $300', ''],
    ], 'She had $300 at first.'),
    rem('pd-rem', 'Percentage', [['find the whole', '1% (or 10%) first, then 100%'], ['% change', 'change ÷ first amount × 100%'], ['after a discount', 'you pay 100% − discount'], ['of the remainder', 'a percentage of what is left']]),
    chk('pd-chk', [['After a 25% increase, a price is $150. What was it before?', '$120'], ['Elena spent 30% of her money and had $56 left. How much did she have?', '$80']]),
  ],

  // ---------------------------------------------------------------- Ch 4: angles in figures
  'tb6-c4-unknown': [
    ex('au-rules', 'All the angle facts together', [
      ['On a straight line: *180°*. At a point: *360°*. Vertically opposite angles: *equal*.', <Word key="a">180° · 360° · equal</Word>],
      ['In a triangle: *180°*. Isosceles: the *base angles are equal*. Equilateral: *60°* each.', <Word key="b">triangle 180°</Word>],
      ['Parallelogram and rhombus: *opposite angles equal*; angles between parallel sides add up to *180°*. Trapezium: between its parallel sides, *180°*.', qfig(PARA, { kind: 'parallelogram', marks: false })],
      ['Name the fact for *every step*.', <Word key="d">step · reason</Word>],
    ]),
    wk('au-ext', 'An angle outside a triangle', 'BCD is a straight line. ∠B = 60° and ∠A = 45°. Find ∠x.', [
      ['∠ACB = 180° − 60° − 45° = 75°', 'Angle sum of a triangle.'],
      ['∠x = 180° − 75° = 105°', 'Angles on a straight line.'],
      ['Notice: 105° = 60° + 45°', 'The outside angle equals the two far angles added.'],
    ], '∠x = 105°', fig(EXT, 12)),
    wk('au-iso', 'An isosceles triangle', 'PQR is an isosceles triangle with PQ = PR and ∠P = 40°. Find ∠Q.', [
      ['∠Q + ∠R = 180° − 40° = 140°', 'Angle sum of a triangle.'],
      ['∠Q = 140° ÷ 2 = 70°', 'Base angles are equal.'],
    ], '∠Q = 70°', fig(ISO, 10)),
    wk('au-para', 'A parallelogram with a diagonal', 'ABCD is a parallelogram with ∠D = 65°. AC is a diagonal and ∠DAC = 40°. Find ∠BAC and ∠ACD.', [
      ['∠DAB = 180° − 65° = 115°', 'Angles between parallel sides AB and DC.'],
      ['∠BAC = 115° − 40° = 75°', ''],
      ['∠ACD = 180° − 65° − 40° = 75°', 'Angle sum of triangle ACD.'],
    ], '∠BAC = 75°, ∠ACD = 75°', qfig(PARA, { kind: 'parallelogram', marks: false, angles: ['', '', '', '65°'], diag: [[0, 2]] })),
    chk('au-chk', [['PQRS is a rhombus with ∠Q = 70°. The diagonal PR is drawn. Find ∠QPR.', '55°'], ['In a trapezium the angles between the parallel sides are 3x and x. Find x.', '45°']]),
  ],

  // ---------------------------------------------------------------- Ch 5: circles
  'tb6-c5-parts': [
    ex('cp-how', 'The parts of a circle', [
      ['Every point on a circle is the *same distance* from its *centre* O.', fig(circleSpec(['centre']), 10)],
      ['That distance is the *radius*: OC.', fig(circleSpec(['radius'], { r: '7 cm' }), 10)],
      ['A *diameter* goes from one side to the other *through the centre*: AB. *Diameter = 2 × radius*.', fig(circleSpec(['diameter', 'radius'], { r: '7 cm', d: '14 cm' }), 10)],
      ['The distance *all the way round* is the *circumference*.', fig(circleSpec(['circumference']), 10)],
      ['Cut along a diameter: a *semicircle* (half). Cut along two radii at a right angle: a *quarter circle*.', <Row key="e">{fig(SEMI, 6)}{fig(QUARTER, 5)}</Row>],
    ]),
    chk('cp-chk', [['A circle has a radius of 9 cm. What is its diameter?', '18 cm'], ['A circle has a diameter of 30 m. What is its radius?', '15 m']]),
  ],
  'tb6-c5-circum': [
    ex('cc-how', 'Circumference', [
      ['Roll a circle once along a ruler: the line it makes is its *circumference*. It is always a little *more than 3 diameters*.', fig(circleSpec(['diameter', 'circumference'], { d: 'd' }), 10)],
      ['That number is *π* (pi): about *3.14* or *22/7*.', <Eq key="b">π ≈ 3.14 ≈ 22/7</Eq>],
      ['*Circumference = π × Diameter*, or *2 × π × Radius*.', <Col key="c"><Eq size={0.8}>C = π × d</Eq><Eq size={0.8}>C = 2 × π × r</Eq></Col>],
      ['Diameter 14 cm, π = 22/7: 22/7 × 14 = *44 cm*.', <Eq key="d">22/7 × 14 = 44 cm</Eq>],
      ['Radius 10 cm, π = 3.14: 2 × 3.14 × 10 = *62.8 cm*.', <Eq key="e">2 × 3.14 × 10 = 62.8 cm</Eq>],
    ]),
    wo('cc-wo', 'Radius or diameter?', ['r = 10 cm: C = 3.14 × 10 = 31.4 cm', <Eq key="w">31.4 cm?</Eq>], ['C = 3.14 × 20 = 62.8 cm', <Eq key="r">62.8 cm</Eq>], 'π × d needs the diameter. With the radius, double it first.'),
    chk('cc-chk', [['Diameter 7 cm. Circumference? (π = 22/7)', '22 cm'], ['Radius 5 m. Circumference? (π = 3.14)', '31.4 m']]),
  ],
  'tb6-c5-semiper': [
    ex('cs-how', 'Perimeter of a semicircle and a quarter circle', [
      ['A semicircle\'s perimeter is the *curved part* plus the *straight diameter*.', fig(SEMI, 10)],
      ['Curved part: half of 22/7 × 14 = 1/2 × 44 = *22 cm*. Add the diameter: 22 + 14 = *36 cm*.', <Eq key="b">22 + 14 = 36 cm</Eq>],
      ['A quarter circle: a *quarter* of the circumference plus *two radii*.', fig(QUARTER, 8)],
      ['1/4 × 2 × 22/7 × 7 = 11 cm. Add 7 + 7: 11 + 14 = *25 cm*.', <Eq key="d">11 + 7 + 7 = 25 cm</Eq>],
    ]),
    wo('cs-wo', 'Do not forget the straight sides', ['Perimeter of the semicircle = 22 cm', <Eq key="w">22 cm?</Eq>], ['22 + 14 = 36 cm', <Eq key="r">36 cm</Eq>], 'Perimeter is the whole way round the shape. The diameter is part of the boundary.'),
    chk('cs-chk', [['A semicircle has a diameter of 7 cm. Its perimeter? (π = 22/7)', '18 cm'], ['A quarter circle has a radius of 14 cm. Its perimeter? (π = 22/7)', '50 cm']]),
  ],
  'tb6-c5-area': [
    ex('ca-how', 'Area of a circle', [
      ['Estimate on a grid: count whole squares, and squares more than half covered.', fig(gridCircleSpec(4).spec, 9)],
      ['Cut a circle into many sectors and lay them top to bottom.', <SectorStrip key="b" n={16} size={28} labels={false} />],
      ['They make a near-*rectangle*: half the circumference long (π × r) and a radius tall (r).', <SectorStrip key="c" n={16} size={28} labels={false} />],
      ['So *Area = π × Radius × Radius*. Radius 7 cm, π = 22/7: 22/7 × 7 × 7 = *154 cm²*.', <Eq key="d">22/7 × 7 × 7 = 154 cm²</Eq>],
      ['From a diameter, halve it first: d = 20 cm → r = 10 cm → 3.14 × 10 × 10 = *314 cm²*.', <Eq key="e">3.14 × 10 × 10 = 314 cm²</Eq>],
    ]),
    wo('ca-wo', 'Radius × radius, not × 2', ['r = 10: 3.14 × 10 × 2 = 62.8 cm²', <Eq key="w">62.8?</Eq>], ['3.14 × 10 × 10 = 314 cm²', <Eq key="r">314 cm²</Eq>], '2 × π × r is the circumference, a length. Area uses r × r: square units.'),
    chk('ca-chk', [['Radius 14 cm. Area? (π = 22/7)', '616 cm²'], ['Diameter 6 m. Area? (π = 3.14)', '28.26 m²']]),
  ],
  'tb6-c5-semiarea': [
    ex('sa-how', 'Area of a semicircle and a quarter circle', [
      ['A semicircle is *half* the circle: 1/2 × π × r × r.', fig(SEMI, 10)],
      ['Diameter 14 cm → r = 7 cm: 1/2 × 22/7 × 7 × 7 = 1/2 × 154 = *77 cm²*.', <Eq key="b">1/2 × 154 = 77 cm²</Eq>],
      ['A quarter circle is *a quarter*: 1/4 × 22/7 × 7 × 7 = *38.5 cm²*.', fig(QUARTER, 8)],
    ]),
    chk('sa-chk', [['A semicircle has a radius of 10 cm. Area? (π = 3.14)', '157 cm²'], ['A quarter circle has a radius of 14 cm. Area? (π = 22/7)', '154 cm²']]),
  ],
  'tb6-c5-comp': [
    ex('co-how', 'Composite figures with circles', [
      ['*Add*: a 14 cm by 7 cm rectangle with a semicircle on the end (diameter 7 cm).', fig(RECT_SEMI, 12)],
      ['14 × 7 = 98; semicircle: 1/2 × 22/7 × 3.5 × 3.5 = 19.25. Total: *117.25 cm²*.', <Col key="b"><Eq size={0.75}>98 + 19.25 = 117.25 cm²</Eq></Col>],
      ['*Take away*: a 14 cm square with a quarter circle cut out.', fig(SQ_CUT, 9)],
      ['14 × 14 = 196; quarter circle: 1/4 × 3.14 × 14 × 14 = 153.86. Shaded: 196 − 153.86 = *42.14 cm²*.', <Eq key="d" size={0.75}>196 − 153.86 = 42.14 cm²</Eq>],
      ['*Move pieces round*: sometimes a cut piece fits a gap and makes a simple shape.', <Word key="e">add · take away · move</Word>],
    ]),
    rem('co-rem', 'Circles', [['diameter', '2 × radius'], ['circumference', 'π × d = 2 × π × r'], ['area', 'π × r × r'], ['semicircle', 'half the area; half the circumference + d'], ['quarter circle', 'a quarter; a quarter of the circumference + 2 r']]),
    chk('co-chk', [['A circle of radius 7 cm is cut from a 14 cm square. Area left? (π = 22/7)', '42 cm²']]),
  ],

  // ---------------------------------------------------------------- Ch 6: volume
  'tb6-c6-side': [
    ex('vs-how', 'Finding an edge from the volume', [
      ['Volume = length × breadth × height. If we know the volume and two edges, *divide*.', <Box key="a" l={10} b={6} h={6} labels={['10 cm', '6 cm', '?']} size={9} />],
      ['360 cm³, length 10 cm, breadth 6 cm: height = 360 ÷ (10 × 6) = 360 ÷ 60 = *6 cm*.', <Eq key="b">360 ÷ 60 = 6 cm</Eq>],
      ['A *cube* has equal edges. Volume 125 cm³: which number × itself × itself = 125? *5*, the *cube root*: ∛125 = 5.', <Box key="c" l={5} b={5} h={5} labels={['5 cm', '5 cm', '5 cm']} size={7} />],
      ['A square face of 64 cm²: which number × itself = 64? *8*, the *square root*: √64 = 8.', <Eq key="d">√64 = 8 · ∛125 = 5</Eq>],
    ]),
    chk('vs-chk', [['A cuboid has volume 240 cm³, length 10 cm and breadth 4 cm. Height?', '6 cm'], ['A cube has volume 1000 cm³. Edge?', '10 cm'], ['A cube has a face of area 49 cm². Edge?', '7 cm']]),
  ],
  'tb6-c6-face': [
    ex('vf-how', 'Finding the area of a face', [
      ['Volume = *area of a face* × the edge at right angles to it.', <Box key="a" l={8} b={6} h={10} labels={['', '', '10 cm']} shade="top" size={9} />],
      ['Volume 480 cm³, height 10 cm: area of the base = 480 ÷ 10 = *48 cm²*.', <Eq key="b">480 ÷ 10 = 48 cm²</Eq>],
      ['Check: a base of 8 cm by 6 cm is 48 cm² ✓.', <Eq key="c">8 × 6 = 48 ✓</Eq>],
    ]),
    chk('vf-chk', [['A cuboid has volume 600 cm³ and height 12 cm. Area of its base?', '50 cm²']]),
  ],
  'tb6-c6-word': [
    wk('vw-wk', 'A tank of water', 'A tank 40 cm long, 30 cm wide and 25 cm high is filled with water to a height of 20 cm. How many litres of water are in it?', [
      ['40 × 30 × 20 = 24 000 cm³', 'Use the water height, not the tank height.'],
      ['1000 cm³ = 1 ℓ, so 24 000 cm³ = 24 ℓ', ''],
    ], 'There are 24 ℓ of water.', <Box l={40} b={30} h={25} glass water={20} labels={['40 cm', '30 cm', '25 cm']} size={9} />),
    wk('vw-tap', 'How long to fill?', 'A tap fills the same tank with 4 ℓ a minute. How long to fill it to the brim from 20 cm?', [
      ['Empty part: 40 × 30 × 5 = 6000 cm³ = 6 ℓ', '25 − 20 = 5 cm still to fill.'],
      ['6 ÷ 4 = 1.5 minutes', ''],
    ], '1.5 minutes'),
    rem('vw-rem', 'Volume', [['edge', 'volume ÷ the other two edges'], ['face', 'volume ÷ the edge at right angles'], ['cube', 'edge = cube root of the volume'], ['litres', '1 ℓ = 1000 cm³']]),
    chk('vw-chk', [['A tank 50 cm by 20 cm holds 30 ℓ of water. How deep is the water?', '30 cm']]),
  ],

  // ---------------------------------------------------------------- Ch 7: average
  'tb6-c7-find': [
    ex('av-how', 'Average', [
      ['Four towers of 3, 7, 6 and 4 cubes. Move cubes until the towers are *level*.', <AvgBars key="a" title="Cubes in each tower" cats={['A', 'B', 'C', 'D']} values={[3, 7, 6, 4]} step={1} max={8} mean={false} />],
      ['Each tower now has *5*. 5 is the *average*.', <AvgBars key="b" title="Evened out" cats={['A', 'B', 'C', 'D']} values={[5, 5, 5, 5]} step={1} max={8} mean={false} />],
      ['Without moving: *Average = Total value ÷ Number of data*. (3 + 7 + 6 + 4) ÷ 4 = 20 ÷ 4 = *5*.', <Eq key="c">20 ÷ 4 = 5</Eq>],
    ]),
    chk('av-chk', [['Find the average of 12, 15 and 18.', '15'], ['Masses 2.4 kg, 3.1 kg and 1.7 kg. Average?', '2.4 kg']]),
  ],
  'tb6-c7-total': [
    ex('at-how', 'Total from the average', [
      ['*Total value = Average × Number of data*.', <Word key="a">total = average × number</Word>],
      ['5 parcels have an average mass of 4.2 kg. Total: 4.2 × 5 = *21 kg*.', <Eq key="b">4.2 × 5 = 21 kg</Eq>],
    ]),
    chk('at-chk', [['The average of 6 numbers is 15. What is their total?', '90']]),
  ],
  'tb6-c7-number': [
    ex('an-how', 'Number of data', [
      ['*Number of data = Total value ÷ Average*.', <Word key="a">number = total ÷ average</Word>],
      ['Shirts cost $96 in all, at an average of $12 each: 96 ÷ 12 = *8 shirts*.', <Eq key="b">96 ÷ 12 = 8</Eq>],
    ]),
    chk('an-chk', [['A total of 150 points was scored at an average of 25 points a game. How many games?', '6']]),
  ],
  'tb6-c7-word': [
    wk('aw-wk', 'One more score', 'Omar\'s average for 4 tests was 80. After a fifth test, his average was 82. What did he score in the fifth test?', [
      ['Total of 4 tests: 80 × 4 = 320', 'Go back to the total.'],
      ['Total of 5 tests: 82 × 5 = 410', ''],
      ['Fifth test: 410 − 320 = 90', ''],
    ], 'He scored 90.'),
    wo('aw-wo', 'Averages do not add', ['Average of 4 tests is 80, of 5 is 82: fifth test = 82', <Eq key="w">82?</Eq>], ['410 − 320 = 90', <Eq key="r">90</Eq>], 'The new score must lift all five tests by 2 each. Work with totals.'),
    rem('aw-rem', 'Average', [['average', 'total ÷ number'], ['total', 'average × number'], ['number', 'total ÷ average'], ['changes', 'always go back to the total']]),
    chk('aw-chk', [['The average height of 3 children is 140 cm. A fourth child of 152 cm joins. New average?', '143 cm']]),
  ],

  // ---------------------------------------------------------------- Ch 8: algebra
  'tb6-c8-expr': [
    ex('ae-how', 'Letters for numbers', [
      ['Felix has a box of *n* pencils. We do not know n. A letter stands for an *unknown number*.', <Terms key="a" groups={[{ k: 1, letter: 'n', name: 'n' }]} />],
      ['He gets 3 more: *n + 3*. He gives away 2: n − 2.', <Terms key="b" groups={[{ k: 1, letter: 'n', name: 'n' }, { n: 3, name: '+ 3' }]} />],
      ['8 boxes of m: 8 × m, written *8m*. p shared by 3: p ÷ 3, written *p/3*.', <Terms key="c" groups={[{ k: 8, letter: 'm', name: '8m' }]} />],
      ['*Evaluate* by putting a number in: if n = 5, n + 3 = 5 + 3 = *8*; 8n = 8 × 5 = 40.', <Eq key="d">n = 5 → n + 3 = 8</Eq>],
    ]),
    wo('ae-wo', '8m means 8 × m', ['m = 4: 8m = 84', <Eq key="w">84?</Eq>], ['8m = 8 × 4 = 32', <Eq key="r">32</Eq>], 'A number next to a letter means multiply.'),
    chk('ae-chk', [['Write an expression: 6 less than k.', 'k − 6'], ['If y = 7, find 3y + 2.', '23'], ['If p = 12, find p/4.', '3']]),
  ],
  'tb6-c8-simp': [
    ex('as-how', 'Simplifying', [
      ['3y + 2y: 3 boxes of y and 2 more boxes: *5y*.', <Terms key="a" groups={[{ k: 3, letter: 'y', name: '3y' }, { k: 2, letter: 'y', name: '2y', colour: '#9fd3ff' }]} />],
      ['*Like terms* have the same letter. Collect them: 4k + 6 − k = *3k + 6*.', <Eq key="b">4k + 6 − k = 3k + 6</Eq>],
      ['Numbers collect with numbers: 2a + 5 + a + 3 = *3a + 8*.', <Eq key="c">2a + 5 + a + 3 = 3a + 8</Eq>],
      ['3y + 2 *cannot* be made into 5y: boxes and loose ones are different things.', <Terms key="d" groups={[{ k: 3, letter: 'y', name: '3y' }, { n: 2, name: '2' }]} />],
    ]),
    wo('as-wo', 'Only like terms', ['3y + 2 = 5y', <Eq key="w">5y?</Eq>], ['3y + 2 stays 3y + 2', <Eq key="r">3y + 2</Eq>], 'If y = 10, 3y + 2 = 32 but 5y = 50. They are not equal.'),
    chk('as-chk', [['Simplify 7m − 2m + 4.', '5m + 4'], ['Simplify 5 + 2x + 3x − 1.', '5x + 4'], ['Simplify, then find the value when w = 3: 4w + w.', '5w = 15']]),
  ],
  'tb6-c8-solve': [
    ex('aq-how', 'Solving an equation', [
      ['An *equation* says two sides are *equal*, like a level balance: x + 7 = 12.', <Balance key="a" left={{ boxes: 1, n: 7 }} right={{ boxes: 0, n: 12 }} />],
      ['Take 7 from *both sides*: x = 12 − 7 = *5*. It stays level.', <Balance key="b" left={{ boxes: 1, n: 0 }} right={{ boxes: 0, n: 5 }} />],
      ['3x = 18: divide both sides by 3: x = *6*.', <Balance key="c" left={{ boxes: 3, n: 0 }} right={{ boxes: 0, n: 18 }} />],
      ['*Check* by putting it back: 3 × 6 = 18 ✓.', <Eq key="d">3 × 6 = 18 ✓</Eq>],
    ]),
    wk('aq-wk', 'Two steps', 'Solve 2x + 3 = 11.', [
      ['2x + 3 − 3 = 11 − 3 → 2x = 8', 'Undo the + 3 first: take 3 from both sides.'],
      ['2x ÷ 2 = 8 ÷ 2 → x = 4', 'Then undo the × 2.'],
      ['Check: 2 × 4 + 3 = 11 ✓', ''],
    ], 'x = 4', <Balance left={{ boxes: 2, n: 3 }} right={{ boxes: 0, n: 11 }} />),
    wo('aq-wo', 'Do the same to both sides', ['x + 7 = 12 → x = 12 + 7 = 19', <Eq key="w">19?</Eq>], ['x = 12 − 7 = 5', <Eq key="r">5</Eq>], 'To undo + 7, take 7 away. Check: 19 + 7 is 26, not 12.'),
    rem('aq-rem', 'Algebra', [['letter', 'an unknown number'], ['8m', '8 × m'], ['like terms', 'same letter; collect them'], ['solve', 'undo each step on both sides'], ['check', 'put the answer back in']]),
    chk('aq-chk', [['Solve k − 4 = 9.', 'k = 13'], ['Solve 5y = 35.', 'y = 7'], ['Solve 3n + 2 = 20.', 'n = 6']]),
  ],
}

function qfig(pts: [P, P, P, P], o: Parameters<typeof quadSpec>[1], size = 12) {
  return fig(quadSpec(pts, o), size)
}
