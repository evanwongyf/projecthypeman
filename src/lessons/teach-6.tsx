import type { SlideDef } from './decks'
import { Eq } from './teach'
import { Balance, RatioChain, RatioTable, SectorStrip, Terms, UnitBars, arcPath, circleSpec, gridCircleSpec } from './p6'
import { Box, Fig, quadPts, quadSpec, tri, type FigSpec, type P } from './p5g'
import { Scrawl, Stack, cheat, example, learn, match, oops, quiz, truefalse } from './teach-comic'
import { BarBox, Chart, DivStrip, FracSteps } from './teach-comic-pics'

/**
 * Teaching slides for Textbook 6 as comic strips: dividing fractions, ratio,
 * percentage, angles in figures, circles, volume, average and algebra.
 */

const fig = (k: string, spec: FigSpec, size = 14) => <Fig key={k} spec={{ ...spec, text: 1.45 }} size={size * 2.2} />
const qfig = (k: string, pts: [P, P, P, P], o: Parameters<typeof quadSpec>[1], size = 12) => fig(k, quadSpec(pts, o), size)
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
const TOWERS = { title: 'Cubes in each tower', cats: ['A', 'B', 'C', 'D'], step: 1, max: 8 }
const tower = (values: number[]) => [{ name: 'cubes', colour: '#ff9a2e', values }]

export const TEACH_6: Record<string, SlideDef[]> = {
  // ---------------------------------------------------------------- Ch 1: fractions
  'tb6-c1-fxw': [
    learn('fw-how', 'A fraction divided by a whole number', [
      ['kai', 'Half a pie shared by 2: each gets *1/4*.', <DivStrip key="a" a={[1, 2]} share={2} />, null, { top: true, wide: true }],
      ['jessie', 'Sharing by 2 = taking *1/2 of it*.', <Eq key="b">1/2 ÷ 2 = 1/2 × 1/2 = 1/4</Eq>, null, { left: true }],
      ['pip', '2/3 ÷ 4 = 2/3 × 1/4 = 2/12 = *1/6*.', <DivStrip key="c" a={[2, 3]} share={4} />, null, { top: true, wide: true }],
    ], { intro: '*÷ 3 is × 1/3*. ÷ 4 is × 1/4.', payoff: <span>4/5 ÷ 4 = 4/5 × 1/4 = 1/5</span> }),
    oops('fw-wo', 'Divide, do not multiply', [
      ['bolt', '2/3 ÷ 4 = 8/3', <Scrawl key="a" note="bigger than 2/3!">8/3</Scrawl>, 'wrong'],
      ['pip', 'Sharing makes it *smaller*: 1/6.', <Eq key="b">2/3 × 1/4 = 1/6</Eq>, 'right', { left: true }],
    ], { intro: 'Each share must be *less* than the whole amount.' }),
    quiz('fw-chk', [
      ['3/5 ÷ 3 = ?', ['1/5', '9/5', '3/15'], 0, '3/5 × 1/3.'],
      ['1/6 ÷ 2 = ?', ['1/12', '1/3', '2/6'], 0, '1/6 × 1/2.'],
      ['9/10 m cut into 6 equal pieces. Each?', ['3/20 m', '27/5 m', '9/60 m'], 0, '9/60 simplified.'],
    ]),
  ],
  'tb6-c1-wxf': [
    learn('wf-how', 'A whole number divided by a fraction', [
      ['kai', '2 ÷ 1/4: *how many quarters* fit into 2?', <DivStrip key="a" a={[2, 1]} piece={[1, 4]} />, null, { top: true, wide: true }],
      ['jessie', '4 quarters in each whole: 2 × 4 = *8*.', <Eq key="b">2 ÷ 1/4 = 2 × 4 = 8</Eq>, null, { left: true }],
      ['pip', '4 ÷ 2/3: flip it! 4 × 3/2 = *6*.', <DivStrip key="c" a={[4, 1]} piece={[2, 3]} />, null, { top: true, wide: true }],
    ], { intro: '÷ a fraction = × its *reciprocal* (turn it upside down).', payoff: <span>reciprocal of 2/3 is 3/2</span> }),
    example('wf-wk', 'Pieces of rope', 'A 6 m rope is cut into pieces 3/4 m long. How many pieces?', [
      ['kai', 'How many 3/4 m fit into 6 m?', <DivStrip key="a" a={[6, 1]} piece={[3, 4]} />, null, { top: true, wide: true }],
      ['pip', '6 × 4/3 = 24/3 = *8*.', <Eq key="b">6 ÷ 3/4 = 6 × 4/3 = 8</Eq>, null, { left: true }],
    ], { payoff: <span>There are <b>8</b> pieces.</span> }),
    oops('wf-wo', 'Flip only the divisor', [
      ['bolt', '4 ÷ 2/3 = 1/4 × 2/3', <Scrawl key="a" note="flipped the wrong one">1/6</Scrawl>, 'wrong'],
      ['pip', 'Keep 4. Flip 2/3: 4 × 3/2 = *6*.', <Eq key="b">4 × 3/2 = 6</Eq>, 'right', { left: true }],
    ], { intro: 'Only the number you *divide by* turns over.' }),
    quiz('wf-chk', [
      ['3 ÷ 1/4 = ?', ['12', '3/4', '7'], 0, '3 × 4.'],
      ['5 ÷ 1/3 = ?', ['15', '5/3', '8'], 0, '5 × 3.'],
      ['6 ÷ 2/5 = ?', ['15', '12/5', '30'], 0, '6 × 5/2.'],
    ]),
  ],
  'tb6-c1-fxf': [
    learn('ff-how', 'A fraction divided by a fraction', [
      ['kai', '2/3 ÷ 1/6: how many *sixths* fit in 2/3?', <DivStrip key="a" a={[2, 3]} piece={[1, 6]} />, null, { top: true, wide: true }],
      ['jessie', '2/3 = 4/6, so *4* fit.', <FracSteps key="b" steps={['2/3', '×2', '4/6']} />, null, { left: true }],
      ['pip', 'Same rule: 3/4 × 8/3 = *2*.', <DivStrip key="c" a={[3, 4]} piece={[3, 8]} />, null, { top: true, wide: true }],
    ], { intro: 'Multiply by the *reciprocal*. Cancel first.', payoff: <span>5/6 ÷ 2/3 = 5/6 × 3/2 = 1 1/4</span> }),
    quiz('ff-chk', [
      ['1/2 ÷ 1/4 = ?', ['2', '1/8', '4'], 0, 'Quarters in a half.'],
      ['4/5 ÷ 1/10 = ?', ['8', '4/50', '2'], 0, '4/5 × 10.'],
      ['3/5 ÷ 3/4 = ?', ['4/5', '9/20', '5/4'], 0, '3/5 × 4/3.'],
    ]),
  ],
  'tb6-c1-word': [
    example('fd-wk', 'How many fit?', 'Kavya has 3/4 m of ribbon. Each bow needs 1/8 m. How many bows can she make?', [
      ['kai', 'How many eighths fit into 3/4?', <DivStrip key="a" a={[3, 4]} piece={[1, 8]} />, null, { top: true, wide: true }],
      ['pip', '3/4 × 8 = *6*.', <Eq key="b">3/4 ÷ 1/8 = 6</Eq>, null, { left: true }],
    ], { payoff: <span>She can make <b>6</b> bows.</span> }),
    example('fd-wk2', 'Share, then fit', 'Theo poured 2 1/4 ℓ of juice equally into 3 jugs. Then he poured one jug into 1/4 ℓ cups. How many cups did he fill?', [
      ['kai', 'Share: 9/4 ÷ 3 = *3/4 ℓ* per jug.', <Eq key="a">9/4 × 1/3 = 3/4</Eq>, null, { top: true }],
      ['pip', 'Fit: 3/4 ÷ 1/4 = *3* cups.', <Eq key="b">3/4 × 4 = 3</Eq>, null, { left: true }],
    ], { payoff: <span>He filled <b>3</b> cups.</span> }),
    cheat('fd-rem', 'Dividing fractions', [
      [<Eq key="a" size={0.7}>2/3 ÷ 4 = 2/3 × 1/4</Eq>, '÷ whole: × 1 over it'],
      [<Eq key="b" size={0.7}>4 ÷ 2/3 = 4 × 3/2</Eq>, '÷ fraction: × reciprocal'],
      [<Eq key="c" size={0.7}>share → ÷ shares</Eq>, 'How many fit → ÷ piece'],
    ], 'Flip only the divisor!'),
    quiz('fd-chk', [
      ['A 4 km run in laps of 2/5 km. Laps?', ['10', '8/5', '6'], 0, '4 × 5/2.'],
      ['3/4 tin of paint for 3 doors. Each door?', ['1/4 tin', '9/4 tin', '1/12 tin'], 0, '3/4 ÷ 3.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 2: ratio
  'tb6-c2-ratio': [
    learn('ra-what', 'What is a ratio?', [
      ['kai', '1 cup of sugar for every *2 cups of flour*.', <UnitBars key="a" rows={[{ name: 'sugar', units: 1 }, { name: 'flour', units: 2 }]} unit="1 cup" />, null, { top: true, wide: true }],
      ['jessie', 'Write *1 : 2*, read “1 to 2”. Order matters!', <Eq key="b">sugar : flour = 1 : 2</Eq>, null, { left: true }],
      ['pip', 'Three things work too: *3 : 4 : 5*.', <UnitBars key="c" rows={[{ name: 'red', units: 3 }, { name: 'blue', units: 4, tone: 1 }, { name: 'green', units: 5, tone: 2 }]} />, null, { top: true, wide: true }],
    ], { intro: 'A *ratio* compares quantities. It has *no units*.', payoff: <span>Same unit first: 50 cm : 2 m = 50 : 200</span> }),
    quiz('ra-chk', [
      ['5 boys and 7 girls. Girls : boys?', ['7 : 5', '5 : 7', '7 : 12'], 0, 'Girls first.'],
      ['30 cm to 1 m?', ['3 : 10', '30 : 1', '3 : 1'], 0, '30 : 100.'],
    ]),
  ],
  'tb6-c2-equiv': [
    learn('re-how', 'Equivalent ratios', [
      ['kai', 'Double the recipe: 1 : 2 → *2 : 4*.', <RatioChain key="a" heads={['sugar', 'flour']} rows={[[1, 2], [2, 4]]} ops={['× 2']} />, null, { top: true }],
      ['jessie', '× or ÷ *every term* by the same number.', <RatioChain key="b" heads={['egg', 'cheese']} rows={[[8, 4], [4, 2], [2, 1]]} ops={['÷ 2', '÷ 2']} />, null, { top: true, left: true }],
      ['pip', 'Simplest form: ÷ the *HCF*. 12 : 18 → *2 : 3*.', <Eq key="c">12 : 18 = 2 : 3</Eq>],
    ], { intro: 'The amounts change. The *ratio* stays the same.', payoff: <span>6 : 9 : 15 = 2 : 3 : 5</span> }),
    oops('re-wo', 'Every term, the same way', [
      ['bolt', '12 : 18, take 6 from both: 6 : 12.', <Scrawl key="a" note="subtracting is not allowed">6 : 12</Scrawl>, 'wrong'],
      ['pip', 'Divide both by 6: *2 : 3*.', <RatioChain key="b" heads={['A', 'B']} rows={[[12, 18], [2, 3]]} ops={['÷ 6']} />, 'right', { left: true }],
    ], { intro: 'Only *×* or *÷*, never + or −.' }),
    quiz('re-chk', [
      ['15 : 25 in simplest form?', ['3 : 5', '5 : 3', '1 : 10'], 0, '÷ 5.'],
      ['8 : 12 : 20 in simplest form?', ['2 : 3 : 5', '4 : 6 : 10', '1 : 3 : 5'], 0, '÷ 4.'],
    ]),
  ],
  'tb6-c2-findeq': [
    learn('rf-how', 'Finding a missing term', [
      ['kai', 'What turns 2 into 8? *× 4*.', <RatioChain key="a" heads={['A', 'B']} rows={[[2, 5], [8, '?']]} ops={['× 4']} />, null, { top: true }],
      ['jessie', 'Same to the other: 5 × 4 = *20*.', <RatioChain key="b" heads={['A', 'B']} rows={[[2, 5], [8, 20]]} ops={['× 4']} />, null, { top: true, left: true }],
      ['pip', 'A table helps too.', <RatioTable key="c" heads={['juice', 'water']} cols={[[1, 5], [2, 10], [3, 15], [4, 20]]} hi={3} />, null, { top: true, wide: true }],
    ], { intro: 'Find the *× or ÷*, then do it to both terms.' }),
    quiz('rf-chk', [
      ['3 : 4 = ? : 20', ['15', '19', '12'], 0, '× 5.'],
      ['18 : 24 = 3 : ?', ['4', '9', '6'], 0, '÷ 6.'],
      ['5 : 2 = 35 : ?', ['14', '32', '7'], 0, '× 7.'],
    ]),
  ],
  'tb6-c2-newr': [
    example('rn-wk', 'Joining two ratios', 'Nora : Owen = 2 : 3 and Owen : Aisha = 4 : 5. Find Nora : Owen : Aisha.', [
      ['kai', 'Owen is in both: 3 units and 4 units.', <Stack key="a" gap={0.3}><Eq size={0.8}>N : O = 2 : 3</Eq><Eq size={0.8}>O : A = 4 : 5</Eq></Stack>, null, { top: true }],
      ['bolt', 'Make Owen *12*, the LCM of 3 and 4.', <Stack key="b" gap={0.3}><Eq size={0.8}>2 : 3 = 8 : 12</Eq><Eq size={0.8}>4 : 5 = 12 : 15</Eq></Stack>, null, { top: true, left: true }],
      ['pip', 'Join them: *8 : 12 : 15*.', <Eq key="c">8 : 12 : 15</Eq>],
    ], { payoff: <span>Nora : Owen : Aisha = <b>8 : 12 : 15</b></span> }),
    example('rn-wk2', 'A ratio after a change', 'Yuna : Faris = 3 : 5 in stickers. Yuna has 18. Faris gives away 10. What is the new ratio?', [
      ['kai', '3 units = 18, so 1 unit = 6. Faris: 30.', <UnitBars key="a" rows={[{ name: 'Yuna', units: 3 }, { name: 'Faris', units: 5, tone: 1 }]} unit="6" />, null, { top: true, wide: true }],
      ['pip', 'Faris now has 20. 18 : 20 = *9 : 10*.', <Eq key="b">18 : 20 = 9 : 10</Eq>, null, { left: true }],
    ], { payoff: <span>The new ratio is <b>9 : 10</b>.</span> }),
    quiz('rn-chk', [
      ['A : B = 1 : 2 and B : C = 3 : 4. A : B : C?', ['3 : 6 : 8', '1 : 2 : 4', '1 : 6 : 4'], 0, 'Make B = 6.'],
    ]),
  ],
  'tb6-c2-fracr': [
    learn('rr-how', 'Ratios and fractions', [
      ['kai', 'Boys : girls = 2 : 3. *5 units* in all.', <UnitBars key="a" rows={[{ name: 'boys', units: 2 }, { name: 'girls', units: 3, tone: 1 }]} total="5 units" />, null, { top: true, wide: true }],
      ['jessie', 'Boys are *2/5 of all* the pupils.', <Eq key="b">boys = 2/5 of all</Eq>, null, { left: true }],
      ['pip', 'Boys are *2/3 of the girls*.', <Eq key="c">boys = 2/3 of girls</Eq>, null, { top: true }],
    ], { intro: 'Fraction of *all*: the denominator is the *total units*.', payoff: <span>A is 3/4 of B → A : B = 3 : 4</span> }),
    oops('rr-wo', 'Out of all, or out of the other?', [
      ['bolt', '2 : 3, so boys are 2/3 of all.', <Scrawl key="a" note="that compares with the girls">2/3</Scrawl>, 'wrong'],
      ['pip', 'All = 2 + 3 = 5 units. Boys: *2/5*.', <Eq key="b">2/(2 + 3) = 2/5</Eq>, 'right', { left: true }],
    ], { intro: 'Add the units to find the *whole*.' }),
    quiz('rr-chk', [
      ['Red : blue = 4 : 5. Fraction red?', ['4/9', '4/5', '5/9'], 0, '4 out of 9 units.'],
      ['A is 2/7 of B. A : B?', ['2 : 7', '2 : 5', '7 : 2'], 0, '2 units to 7 units.'],
    ]),
  ],
  'tb6-c2-word': [
    example('rw-total', 'Total given', 'Arjun and Mira share $64 in the ratio 3 : 5. How much does each get?', [
      ['kai', '8 units = $64.', <UnitBars key="a" rows={[{ name: 'Arjun', units: 3 }, { name: 'Mira', units: 5, tone: 1 }]} total="$64" />, null, { top: true, wide: true }],
      ['pip', '1 unit = $8. Arjun *$24*, Mira *$40*.', <Eq key="b" size={0.8}>3 × $8 = $24 · 5 × $8 = $40</Eq>, null, { left: true }],
    ], { payoff: <span>Arjun <b>$24</b>, Mira <b>$40</b></span> }),
    example('rw-diff', 'Difference given', 'Hana : Isaac = 7 : 4 in beads. Hana has 21 more. How many beads altogether?', [
      ['kai', 'The difference is 3 units = 21.', <UnitBars key="a" rows={[{ name: 'Hana', units: 7 }, { name: 'Isaac', units: 4, tone: 1 }]} diff={{ a: 0, b: 1, text: '21' }} />, null, { top: true, wide: true }],
      ['pip', '1 unit = 7. 11 units = *77*.', <Eq key="b">11 × 7 = 77</Eq>, null, { left: true }],
    ], { payoff: <span>They have <b>77</b> beads altogether.</span> }),
    cheat('rw-rem', 'Ratio', [
      [<Eq key="a" size={0.7}>a : b</Eq>, '*Order* matters'],
      [<Eq key="b" size={0.7}>12 : 18 = 2 : 3</Eq>, '÷ the HCF'],
      [<Eq key="c" size={0.7}>8 units = $64</Eq>, 'Find *1 unit* first'],
    ], 'Units, units, units!'),
    quiz('rw-chk', [
      ['$90 shared 4 : 5. The bigger share?', ['$50', '$40', '$45'], 0, '9 units = $90.'],
      ['Cats : dogs = 5 : 2. 15 more cats. Dogs?', ['10', '6', '25'], 0, '3 units = 15.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 3: percentage
  'tb6-c3-whole': [
    learn('pw-how', 'Finding the whole', [
      ['kai', '*30%* of Sofia’s savings is *$45*.', <BarBox key="a" rows={[{ parts: [{ v: 30, label: '$45', inside: '30%', tone: 1 }, { v: 70, label: '', inside: '70%', tone: 0 }] }]} total={{ v: '100%' }} />, null, { top: true, wide: true }],
      ['jessie', 'Find 10%: $45 ÷ 3 = *$15*.', <Eq key="b">10% → $15</Eq>, null, { left: true }],
      ['pip', 'Then 100%: $15 × 10 = *$150*.', <Eq key="c">100% → $150</Eq>, null, { top: true }],
    ], { intro: 'Find *1%* or *10%* first, then *100%*.' }),
    quiz('pw-chk', [
      ['25% of a number is 40. The number?', ['160', '10', '100'], 0, '× 4.'],
      ['60% of the pupils (36) walk. Total pupils?', ['60', '96', '22'], 0, '10% = 6.'],
    ]),
  ],
  'tb6-c3-change': [
    learn('pc-how', 'Percentage increase and decrease', [
      ['kai', '$40 → $50. The *increase* is $10.', <BarBox key="a" rows={[{ name: 'before', parts: [{ v: 40, label: '$40' }] }, { name: 'after', parts: [{ v: 40, label: '$40' }, { v: 10, label: '+$10', tone: 3 }] }]} />, null, { top: true, wide: true }],
      ['jessie', 'Change ÷ *first amount* × 100%.', <Eq key="b">10/40 × 100% = 25%</Eq>, null, { left: true }],
      ['pip', 'A *decrease*: 80 → 60 is 20/80 = *25%*.', <BarBox key="c" rows={[{ name: 'before', parts: [{ v: 80, label: '80' }] }, { name: 'after', parts: [{ v: 60, label: '60' }, { v: 20, label: '−20', tone: 3 }] }]} />, null, { top: true, wide: true }],
    ], { intro: 'Always compare with the amount *at first*.' }),
    oops('pc-wo', 'Divide by the first amount', [
      ['bolt', '$40 → $50: 10/50 = 20%', <Scrawl key="a" note="divided by the new price">20%</Scrawl>, 'wrong'],
      ['pip', 'It was $40 at first: *25%*.', <Eq key="b">10/40 × 100% = 25%</Eq>, 'right', { left: true }],
    ], { intro: 'The change is compared with *before*.' }),
    quiz('pc-chk', [
      ['20 cm → 26 cm. % increase?', ['30%', '6%', '23%'], 0, '6/20.'],
      ['$250 → $200. % decrease?', ['20%', '25%', '50%'], 0, '50/250.'],
    ]),
  ],
  'tb6-c3-word': [
    example('pd-wk', 'Back from a discount', 'After a 20% discount, Joel paid $64. What was the price before?', [
      ['kai', 'He paid 100% − 20% = *80%*.', <Eq key="a">80% → $64</Eq>, null, { top: true }],
      ['bolt', '10% → $64 ÷ 8 = $8.', <Eq key="b">10% → $8</Eq>, null, { top: true, left: true }],
      ['pip', '100% → *$80*.', <Eq key="c">100% → $80</Eq>],
    ], { payoff: <span>The price was <b>$80</b>.</span> }),
    example('pd-wk2', 'A percentage of the remainder', 'Ivy spent 40% of her money on a bag and 50% of the remainder on a book. She had $90 left. How much did she have at first?', [
      ['kai', 'Remainder: 60%. Half of it is 30%.', <Eq key="a" size={0.8}>60% − 30% = 30% left</Eq>, null, { top: true }],
      ['pip', '30% → $90, so 100% → *$300*.', <Eq key="b">10% → $30</Eq>, null, { left: true }],
    ], { payoff: <span>She had <b>$300</b> at first.</span> }),
    cheat('pd-rem', 'Percentage', [
      [<Eq key="a" size={0.7}>10% → 100%</Eq>, 'Find the whole'],
      [<Eq key="b" size={0.7}>change ÷ first</Eq>, '% change'],
      [<Eq key="c" size={0.7}>100% − 20% = 80%</Eq>, 'After a discount'],
    ], 'Of the *remainder*: % of what is left!'),
    quiz('pd-chk', [
      ['After a 25% increase, $150. Before?', ['$120', '$112.50', '$187.50'], 0, '125% → $150.'],
      ['Spent 30%, $56 left. At first?', ['$80', '$72.80', '$186'], 0, '70% → $56.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 4: angles in figures
  'tb6-c4-unknown': [
    cheat('au-rules', 'All the angle facts together', [
      [<Eq key="a" size={0.7}>line 180° · point 360°</Eq>, 'Vertically opposite: *equal*'],
      [<Eq key="b" size={0.7}>triangle 180°</Eq>, 'Isosceles: *base angles equal*'],
      [qfig('c', PARA, { kind: 'parallelogram', marks: false }, 6), 'Between parallel sides: *180°*'],
    ], 'Name the fact for every step!'),
    example('au-ext', 'An angle outside a triangle', 'BCD is a straight line. ∠B = 60° and ∠A = 45°. Find ∠x.', [
      ['kai', '∠ACB = 180° − 60° − 45° = 75°.', fig('a', EXT, 11), null, { top: true }],
      ['bolt', 'On line BD: x = 180° − 75° = *105°*.', <Eq key="b">180° − 75° = 105°</Eq>, null, { left: true }],
      ['pip', 'See? 105° = 60° + 45°!', <Eq key="c">60° + 45° = 105°</Eq>, null, { top: true }],
    ], { payoff: <span>∠x = <b>105°</b>: the outside angle = the two far angles</span> }),
    example('au-iso', 'An isosceles triangle', 'PQ = PR and ∠P = 40°. Find ∠Q.', [
      ['kai', '∠Q + ∠R = 180° − 40° = 140°.', fig('a', ISO, 9), null, { top: true }],
      ['pip', 'Base angles equal: *70°*.', <Eq key="b">140° ÷ 2 = 70°</Eq>, null, { left: true }],
    ], { payoff: <span>∠Q = <b>70°</b></span> }),
    example('au-para', 'A parallelogram with a diagonal', 'ABCD is a parallelogram, ∠D = 65°, ∠DAC = 40°. Find ∠BAC and ∠ACD.', [
      ['kai', '∠DAB = 180° − 65° = 115°.', qfig('a', PARA, { kind: 'parallelogram', marks: false, angles: ['', '', '', '65°'], diag: [[0, 2]] }), null, { top: true }],
      ['bolt', '∠BAC = 115° − 40° = *75°*.', <Eq key="b">115° − 40° = 75°</Eq>, null, { left: true }],
      ['pip', 'Triangle ACD: 180° − 65° − 40° = *75°*.', <Eq key="c" size={0.8}>180° − 65° − 40° = 75°</Eq>, null, { top: true }],
    ], { payoff: <span>∠BAC = 75°, ∠ACD = 75°</span> }),
    quiz('au-chk', [
      ['Rhombus PQRS, ∠Q = 70°. Diagonal PR. ∠QPR?', ['55°', '110°', '35°'], 0, 'Isosceles: (180° − 70°) ÷ 2.'],
      ['Trapezium angles 3x and x between parallel sides. x?', ['45°', '60°', '90°'], 0, '4x = 180°.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 5: circles
  'tb6-c5-parts': [
    learn('cp-how', 'The parts of a circle', [
      ['kai', 'The *radius* goes from the centre to the edge.', fig('a', circleSpec(['radius'], { r: '7 cm' }), 9), null, { top: true }],
      ['jessie', 'The *diameter* goes through the centre.', fig('b', circleSpec(['diameter', 'radius'], { r: '7 cm', d: '14 cm' }), 9), null, { top: true, left: true }],
      ['pip', 'All the way round: the *circumference*.', fig('c', circleSpec(['circumference']), 9)],
    ], { intro: 'Every point on a circle is the *same distance* from its centre.', payoff: <span>diameter = 2 × radius</span> }),
    match('cp-match', 'Name the part', [
      ['centre to edge', 'radius'],
      ['edge to edge through the centre', 'diameter'],
      ['all the way round', 'circumference'],
      ['half a circle', 'semicircle'],
    ], [2, 3, 0, 1], 'Match each description to its name.', 'Dia- means “across”.'),
    quiz('cp-chk', [
      ['Radius 9 cm. Diameter?', ['18 cm', '4.5 cm', '81 cm'], 0, '2 × radius.'],
      ['Diameter 30 m. Radius?', ['15 m', '60 m', '30 m'], 0, 'Half the diameter.'],
    ]),
  ],
  'tb6-c5-circum': [
    learn('cc-how', 'Circumference', [
      ['kai', 'Roll it once: a bit *more than 3 diameters*.', fig('a', circleSpec(['diameter', 'circumference'], { d: 'd' }), 9), null, { top: true }],
      ['jessie', 'That number is *π*: about 3.14 or 22/7.', <Eq key="b">C = π × d = 2 × π × r</Eq>, null, { left: true }],
      ['pip', 'Diameter 14 cm: 22/7 × 14 = *44 cm*.', <Eq key="c">22/7 × 14 = 44</Eq>, null, { top: true }],
    ], { intro: '*Circumference = π × diameter*.', payoff: <span>r = 10 cm: 2 × 3.14 × 10 = 62.8 cm</span> }),
    oops('cc-wo', 'Radius or diameter?', [
      ['bolt', 'r = 10 cm, so C = 3.14 × 10.', <Scrawl key="a" note="π × r is only half">31.4 cm</Scrawl>, 'wrong'],
      ['pip', 'Double it first: 3.14 × 20 = *62.8 cm*.', <Eq key="b">3.14 × 20 = 62.8</Eq>, 'right', { left: true }],
    ], { intro: 'π × d needs the *diameter*.' }),
    quiz('cc-chk', [
      ['Diameter 7 cm. Circumference? (π = 22/7)', ['22 cm', '44 cm', '154 cm'], 0, '22/7 × 7.'],
      ['Radius 5 m. Circumference? (π = 3.14)', ['31.4 m', '15.7 m', '78.5 m'], 0, '2 × 3.14 × 5.'],
    ]),
  ],
  'tb6-c5-semiper': [
    learn('cs-how', 'Perimeter of a semicircle and a quarter circle', [
      ['kai', 'Semicircle: half of 44 = 22, plus the *diameter*.', fig('a', SEMI, 9), null, { top: true }],
      ['jessie', '22 + 14 = *36 cm*.', <Eq key="b">22 + 14 = 36</Eq>, null, { left: true }],
      ['pip', 'Quarter circle: 11 + *two radii* = *25 cm*.', fig('c', QUARTER, 7), null, { top: true }],
    ], { intro: 'Perimeter = *curved part* + *straight sides*.' }),
    oops('cs-wo', 'Do not forget the straight sides', [
      ['bolt', 'The semicircle’s perimeter is 22 cm.', <Scrawl key="a" note="only the curve">22 cm</Scrawl>, 'wrong'],
      ['pip', 'Go all the way round: *36 cm*.', fig('b', SEMI, 8), 'right', { left: true }],
    ], { intro: 'The diameter is part of the *boundary*.' }),
    quiz('cs-chk', [
      ['Semicircle, diameter 7 cm. Perimeter? (π = 22/7)', ['18 cm', '11 cm', '25 cm'], 0, '11 + 7.'],
      ['Quarter circle, radius 14 cm. Perimeter? (π = 22/7)', ['50 cm', '22 cm', '36 cm'], 0, '22 + 14 + 14.'],
    ]),
  ],
  'tb6-c5-area': [
    learn('ca-how', 'Area of a circle', [
      ['kai', 'Cut a circle into thin *sectors*.', <SectorStrip key="a" n={16} size={28} labels={false} />, null, { top: true, wide: true }],
      ['jessie', 'They make a near-*rectangle*: π × r by r.', fig('b', gridCircleSpec(4).spec, 8), null, { top: true, left: true }],
      ['pip', 'Radius 7 cm: 22/7 × 7 × 7 = *154 cm²*.', <Eq key="c">22/7 × 7 × 7 = 154</Eq>],
    ], { intro: 'Area = *π × radius × radius*.', payoff: <span>d = 20 cm → r = 10 cm → 3.14 × 10 × 10 = 314 cm²</span> }),
    oops('ca-wo', 'Radius × radius, not × 2', [
      ['bolt', 'r = 10: 3.14 × 10 × 2 = 62.8 cm²', <Scrawl key="a" note="that is the circumference">62.8</Scrawl>, 'wrong'],
      ['pip', 'r × r: 3.14 × 10 × 10 = *314 cm²*.', <Eq key="b">3.14 × 10 × 10 = 314</Eq>, 'right', { left: true }],
    ], { intro: 'Area uses *r × r*: square units.' }),
    quiz('ca-chk', [
      ['Radius 14 cm. Area? (π = 22/7)', ['616 cm²', '88 cm²', '154 cm²'], 0, '22/7 × 14 × 14.'],
      ['Diameter 6 m. Area? (π = 3.14)', ['28.26 m²', '113.04 m²', '18.84 m²'], 0, 'r = 3.'],
    ]),
  ],
  'tb6-c5-semiarea': [
    learn('sa-how', 'Area of a semicircle and a quarter circle', [
      ['kai', 'Semicircle: *half* the circle.', fig('a', SEMI, 9), null, { top: true }],
      ['jessie', 'r = 7 cm: 1/2 × 154 = *77 cm²*.', <Eq key="b">1/2 × 154 = 77</Eq>, null, { left: true }],
      ['pip', 'Quarter circle: 1/4 × 154 = *38.5 cm²*.', fig('c', QUARTER, 7), null, { top: true }],
    ], { intro: 'Find the whole circle, then take *half* or a *quarter*.' }),
    quiz('sa-chk', [
      ['Semicircle, radius 10 cm. Area? (π = 3.14)', ['157 cm²', '314 cm²', '31.4 cm²'], 0, 'Half of 314.'],
      ['Quarter circle, radius 14 cm. Area? (π = 22/7)', ['154 cm²', '616 cm²', '44 cm²'], 0, 'A quarter of 616.'],
    ]),
  ],
  'tb6-c5-comp': [
    example('co-add', 'Add', 'A 14 cm by 7 cm rectangle with a semicircle on the end. Find the area. (π = 22/7)', [
      ['kai', 'Rectangle: 14 × 7 = 98.', fig('a', RECT_SEMI, 10), null, { top: true }],
      ['bolt', 'Semicircle, r = 3.5: 19.25.', <Eq key="b" size={0.7}>1/2 × 22/7 × 3.5 × 3.5 = 19.25</Eq>, null, { left: true }],
      ['pip', '98 + 19.25 = *117.25 cm²*.', <Eq key="c">98 + 19.25 = 117.25</Eq>, null, { top: true }],
    ], { payoff: <span>The area is <b>117.25 cm²</b>.</span> }),
    example('co-take', 'Take away', 'A quarter circle is cut from a 14 cm square. Find the shaded area. (π = 3.14)', [
      ['kai', 'Square: 14 × 14 = 196.', fig('a', SQ_CUT, 9), null, { top: true }],
      ['bolt', 'Quarter: 1/4 × 3.14 × 14 × 14 = 153.86.', <Eq key="b" size={0.7}>1/4 × 3.14 × 196 = 153.86</Eq>, null, { left: true }],
      ['pip', '196 − 153.86 = *42.14 cm²*.', <Eq key="c">196 − 153.86 = 42.14</Eq>, null, { top: true }],
    ], { payoff: <span>The shaded area is <b>42.14 cm²</b>.</span> }),
    cheat('co-rem', 'Circles', [
      [<Eq key="a" size={0.7}>d = 2 × r</Eq>, 'Diameter'],
      [<Eq key="b" size={0.7}>C = π × d</Eq>, 'Circumference'],
      [<Eq key="c" size={0.7}>A = π × r × r</Eq>, 'Area'],
      [<Eq key="d" size={0.7}>1/2 or 1/4 of a circle</Eq>, 'Add the straight sides'],
    ], 'Add, take away, or move pieces!'),
    quiz('co-chk', [
      ['A radius-7 circle cut from a 14 cm square. Area left? (π = 22/7)', ['42 cm²', '154 cm²', '182 cm²'], 0, '196 − 154.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 6: volume
  'tb6-c6-side': [
    learn('vs-how', 'Finding an edge from the volume', [
      ['kai', '360 cm³, 10 cm by 6 cm. Height?', <Box key="a" l={10} b={6} h={6} labels={['10 cm', '6 cm', '?']} size={9} />, null, { top: true }],
      ['jessie', '360 ÷ (10 × 6) = *6 cm*.', <Eq key="b">360 ÷ 60 = 6</Eq>, null, { left: true }],
      ['pip', 'A cube of 125 cm³: edge = *∛125 = 5*.', <Box key="c" l={5} b={5} h={5} labels={['5 cm', '5 cm', '5 cm']} size={7} />, null, { top: true }],
    ], { intro: 'Know the volume and two edges? *Divide*.', payoff: <span>√64 = 8 (square root) · ∛125 = 5 (cube root)</span> }),
    quiz('vs-chk', [
      ['240 cm³, 10 cm by 4 cm. Height?', ['6 cm', '24 cm', '14 cm'], 0, '240 ÷ 40.'],
      ['A cube of 1000 cm³. Edge?', ['10 cm', '100 cm', '333 cm'], 0, '10 × 10 × 10.'],
      ['A cube face is 49 cm². Edge?', ['7 cm', '24.5 cm', '12 cm'], 0, '√49.'],
    ]),
  ],
  'tb6-c6-face': [
    learn('vf-how', 'Finding the area of a face', [
      ['kai', 'Volume = *face area* × the edge at 90° to it.', <Box key="a" l={8} b={6} h={10} labels={['', '', '10 cm']} shade="top" size={9} />, null, { top: true }],
      ['jessie', '480 cm³, height 10 cm: base = *48 cm²*.', <Eq key="b">480 ÷ 10 = 48</Eq>, null, { left: true }],
      ['pip', 'Check: 8 × 6 = 48 ✓', <Eq key="c">8 × 6 = 48</Eq>, null, { top: true }],
    ], { intro: 'Face area = volume ÷ the *other* edge.' }),
    quiz('vf-chk', [
      ['600 cm³, height 12 cm. Base area?', ['50 cm²', '72 cm²', '588 cm²'], 0, '600 ÷ 12.'],
    ]),
  ],
  'tb6-c6-word': [
    example('vw-wk', 'A tank of water', 'A tank 40 cm by 30 cm by 25 cm has water 20 cm deep. How many litres of water?', [
      ['kai', 'Use the *water* height: 20 cm.', <Box key="a" l={40} b={30} h={25} glass water={20} labels={['40 cm', '30 cm', '25 cm']} size={9} />, null, { top: true }],
      ['pip', '40 × 30 × 20 = 24 000 cm³ = *24 ℓ*.', <Eq key="b" size={0.8}>40 × 30 × 20 = 24 000</Eq>, null, { left: true }],
    ], { payoff: <span>There are <b>24 ℓ</b> of water.</span> }),
    example('vw-tap', 'How long to fill?', 'A tap adds 4 ℓ a minute to the same tank. How long to fill it to the brim?', [
      ['kai', 'Empty part: 25 − 20 = 5 cm deep.', <Eq key="a" size={0.8}>40 × 30 × 5 = 6000 cm³</Eq>, null, { top: true }],
      ['pip', '6 ℓ ÷ 4 ℓ a minute = *1.5 min*.', <Eq key="b">6 ÷ 4 = 1.5</Eq>, null, { left: true }],
    ], { payoff: <span>It takes <b>1.5 minutes</b>.</span> }),
    cheat('vw-rem', 'Volume', [
      [<Eq key="a" size={0.7}>V ÷ (l × b)</Eq>, 'Find an edge'],
      [<Eq key="b" size={0.7}>V ÷ h</Eq>, 'Find a face'],
      [<Eq key="c" size={0.7}>∛125 = 5</Eq>, 'Cube edge'],
      [<Eq key="d" size={0.7}>1 ℓ = 1000 cm³</Eq>, 'Litres'],
    ], 'Use the water’s height!'),
    quiz('vw-chk', [
      ['A 50 cm by 20 cm tank holds 30 ℓ. Water depth?', ['30 cm', '3 cm', '300 cm'], 0, '30 000 ÷ 1000.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 7: average
  'tb6-c7-find': [
    learn('av-how', 'Average', [
      ['kai', 'Towers of 3, 7, 6 and 4 cubes.', <Chart key="a" {...TOWERS} series={tower([3, 7, 6, 4])} />, null, { top: true, wide: true }],
      ['jessie', 'Move cubes until they are *level*: 5 each.', <Chart key="b" {...TOWERS} title="Evened out" series={tower([5, 5, 5, 5])} />, null, { top: true, left: true, wide: true }],
      ['pip', 'Or: (3 + 7 + 6 + 4) ÷ 4 = *5*.', <Eq key="c">20 ÷ 4 = 5</Eq>],
    ], { intro: 'Average = *total ÷ number of data*.' }),
    quiz('av-chk', [
      ['Average of 12, 15 and 18?', ['15', '45', '18'], 0, '45 ÷ 3.'],
      ['2.4 kg, 3.1 kg and 1.7 kg. Average?', ['2.4 kg', '7.2 kg', '3.6 kg'], 0, '7.2 ÷ 3.'],
    ]),
  ],
  'tb6-c7-total': [
    learn('at-how', 'Total from the average', [
      ['kai', '5 parcels, average *4.2 kg*.', <Chart key="a" title="Mass (kg)" cats={['1', '2', '3', '4', '5']} series={[{ name: 'kg', colour: '#3d7be0', values: [4.2, 4.2, 4.2, 4.2, 4.2] }]} step={1} max={6} />, null, { top: true, wide: true }],
      ['pip', 'Total = 4.2 × 5 = *21 kg*.', <Eq key="b">4.2 × 5 = 21</Eq>, null, { left: true }],
    ], { intro: 'Total = *average × number of data*.' }),
    quiz('at-chk', [
      ['The average of 6 numbers is 15. Total?', ['90', '21', '2.5'], 0, '15 × 6.'],
    ]),
  ],
  'tb6-c7-number': [
    learn('an-how', 'Number of data', [
      ['kai', 'Shirts cost *$96* in all, *$12* each on average.', <Eq key="a">$96 ÷ $12</Eq>, null, { top: true }],
      ['pip', '96 ÷ 12 = *8 shirts*.', <Eq key="b">96 ÷ 12 = 8</Eq>, null, { left: true }],
    ], { intro: 'Number of data = *total ÷ average*.' }),
    match('an-match', 'Which formula?', [
      ['average', 'total ÷ number'],
      ['total', 'average × number'],
      ['number of data', 'total ÷ average'],
    ], [1, 2, 0], 'Match each to its formula.', 'It all starts from the total.'),
    quiz('an-chk', [
      ['150 points at an average of 25 a game. Games?', ['6', '175', '125'], 0, '150 ÷ 25.'],
    ]),
  ],
  'tb6-c7-word': [
    example('aw-wk', 'One more score', 'Omar’s average for 4 tests was 80. After a fifth test, it was 82. What did he score in the fifth test?', [
      ['kai', '4 tests: 80 × 4 = 320.', <Eq key="a">80 × 4 = 320</Eq>, null, { top: true }],
      ['bolt', '5 tests: 82 × 5 = 410.', <Eq key="b">82 × 5 = 410</Eq>, null, { top: true, left: true }],
      ['pip', 'Fifth test: 410 − 320 = *90*.', <Eq key="c">410 − 320 = 90</Eq>],
    ], { payoff: <span>He scored <b>90</b>.</span> }),
    oops('aw-wo', 'Averages do not add', [
      ['bolt', 'The new average is 82, so the fifth test was 82.', <Scrawl key="a" note="work with totals">82</Scrawl>, 'wrong'],
      ['pip', 'Go back to the totals: *90*.', <Eq key="b">410 − 320 = 90</Eq>, 'right', { left: true }],
    ], { intro: 'The new score lifts *all five* tests by 2.' }),
    quiz('aw-chk', [
      ['3 children average 140 cm. A 152 cm child joins. New average?', ['143 cm', '146 cm', '144 cm'], 0, '(420 + 152) ÷ 4.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 8: algebra
  'tb6-c8-expr': [
    learn('ae-how', 'Letters for numbers', [
      ['kai', 'A box of *n* pencils. n is unknown.', <Terms key="a" groups={[{ k: 1, letter: 'n', name: 'n' }]} />, null, { top: true }],
      ['jessie', '3 more pencils: *n + 3*.', <Terms key="b" groups={[{ k: 1, letter: 'n', name: 'n' }, { n: 3, name: '+ 3' }]} />, null, { top: true, left: true }],
      ['pip', '8 boxes of m: *8m*, which means 8 × m.', <Terms key="c" groups={[{ k: 8, letter: 'm', name: '8m' }]} />, null, { top: true, wide: true }],
    ], { intro: 'A *letter* stands for an *unknown number*.', payoff: <span>n = 5 → n + 3 = 8 · p ÷ 3 = p/3</span> }),
    oops('ae-wo', '8m means 8 × m', [
      ['bolt', 'm = 4, so 8m = 84.', <Scrawl key="a" note="wrote the digits side by side">84</Scrawl>, 'wrong'],
      ['pip', '8 × 4 = *32*.', <Eq key="b">8m = 8 × 4 = 32</Eq>, 'right', { left: true }],
    ], { intro: 'A number next to a letter means *multiply*.' }),
    quiz('ae-chk', [
      ['6 less than k?', ['k − 6', '6 − k', '6k'], 0, 'Start with k.'],
      ['y = 7. 3y + 2 = ?', ['23', '39', '12'], 0, '21 + 2.'],
      ['p = 12. p/4 = ?', ['3', '48', '16'], 0, '12 ÷ 4.'],
    ]),
  ],
  'tb6-c8-simp': [
    learn('as-how', 'Simplifying', [
      ['kai', '3 boxes of y + 2 boxes of y = *5y*.', <Terms key="a" groups={[{ k: 3, letter: 'y', name: '3y' }, { k: 2, letter: 'y', name: '2y', colour: '#9fd3ff' }]} />, null, { top: true, wide: true }],
      ['jessie', 'Collect *like terms*: 4k + 6 − k = 3k + 6.', <Eq key="b">4k + 6 − k = 3k + 6</Eq>, null, { left: true }],
      ['pip', 'Numbers collect with numbers: *3a + 8*.', <Eq key="c" size={0.8}>2a + 5 + a + 3 = 3a + 8</Eq>, null, { top: true }],
    ], { intro: '*Like terms* have the same letter.' }),
    oops('as-wo', 'Only like terms', [
      ['bolt', '3y + 2 = 5y', <Terms key="a" groups={[{ k: 3, letter: 'y', name: '3y' }, { n: 2, name: '2' }]} />, 'wrong'],
      ['pip', 'Boxes and ones are different. It stays *3y + 2*.', <Eq key="b">y = 10: 32 ≠ 50</Eq>, 'right', { left: true }],
    ], { intro: 'You cannot add *boxes* to *loose ones*.' }),
    quiz('as-chk', [
      ['Simplify 7m − 2m + 4.', ['5m + 4', '9m', '5m − 4'], 0, '7m − 2m.'],
      ['Simplify 5 + 2x + 3x − 1.', ['5x + 4', '9x', '5x + 6'], 0, 'x terms, then numbers.'],
      ['4w + w when w = 3?', ['15', '12', '43'], 0, '5w = 5 × 3.'],
    ]),
  ],
  'tb6-c8-solve': [
    learn('aq-how', 'Solving an equation', [
      ['kai', 'An *equation* is a level balance: x + 7 = 12.', <Balance key="a" left={{ boxes: 1, n: 7 }} right={{ boxes: 0, n: 12 }} />, null, { top: true }],
      ['jessie', 'Take 7 from *both sides*: x = *5*.', <Balance key="b" left={{ boxes: 1, n: 0 }} right={{ boxes: 0, n: 5 }} />, null, { top: true, left: true }],
      ['pip', '3x = 18: ÷ 3 on both sides. x = *6*.', <Balance key="c" left={{ boxes: 3, n: 0 }} right={{ boxes: 0, n: 18 }} />],
    ], { intro: 'Do the *same* to both sides. It stays level.', payoff: <span>Check: 3 × 6 = 18 ✓</span> }),
    example('aq-wk', 'Two steps', 'Solve 2x + 3 = 11.', [
      ['kai', 'Undo + 3 first: 2x = 8.', <Balance key="a" left={{ boxes: 2, n: 3 }} right={{ boxes: 0, n: 11 }} />, null, { top: true }],
      ['bolt', 'Then undo × 2: x = *4*.', <Eq key="b">2x ÷ 2 = 8 ÷ 2</Eq>, null, { left: true }],
      ['pip', 'Check: 2 × 4 + 3 = 11 ✓', <Eq key="c">2 × 4 + 3 = 11</Eq>, null, { top: true }],
    ], { payoff: <span>x = <b>4</b></span> }),
    oops('aq-wo', 'Do the same to both sides', [
      ['bolt', 'x + 7 = 12, so x = 19.', <Scrawl key="a" note="19 + 7 = 26">19</Scrawl>, 'wrong'],
      ['pip', 'Undo + 7 with − 7: *x = 5*.', <Eq key="b">x = 12 − 7 = 5</Eq>, 'right', { left: true }],
    ], { intro: '*Check* by putting the answer back in.' }),
    truefalse('aq-tf', 'Is it the answer?', [
      ['k − 4 = 9, so k = 13.', true, '13 − 4 = 9 ✓'],
      ['5y = 35, so y = 30.', false, '5 × 30 = 150. y = 7.'],
      ['3n + 2 = 20, so n = 6.', true, '18 + 2 = 20 ✓'],
    ]),
  ],
}
