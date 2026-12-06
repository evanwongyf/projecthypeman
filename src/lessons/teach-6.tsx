import type { SlideDef } from './decks'
import { Cap, Col, Eq, Row, chk, ex, exReal, exWhy, rem, tw, wk, wo } from './teach'
import { Table, Word } from './teach-vis'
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
      ['Sharing by 2 is the same as taking *1/2 of it*, so ÷ 2 and × 1/2 do the same job.', <Eq key="b">1/2 ÷ 2 = 1/2 × 1/2 = 1/4</Eq>],
      ['So *÷ 3 is × 1/3* and ÷ 4 is × 1/4: 4/5 ÷ 4 = 4/5 × 1/4 = *1/5*.', <DivBar key="c" a={[4, 5]} share={4} width={20} />],
      ['When the numerator will not divide, the rule still works: 2/3 ÷ 4 = 2/12 = *1/6*.', <DivBar key="d" a={[2, 3]} share={4} width={20} />],
      ['Because each third has been cut into 4, making twelfths, and we keep 2 of them.', <Word key="e" colour="#3d7be0">cut each part into 4</Word>],
      ['And the answer is always *smaller*: sharing makes each share smaller.', <Word key="f">sharing → smaller</Word>],
    ], {
      notes: [
        'Children who only learn “turn it upside down” cannot tell which number to turn. Keep the sharing picture beside the rule for the whole chapter.',
        'The second beat is the key equivalence: ÷ 2 and × 1/2 are the same instruction. Say it in both directions.',
      ],
      ask: ['Will the answer be bigger or smaller than 2/3?', 'What does ÷ 4 do to each part?', 'What is ÷ 5 the same as multiplying by?'],
    }),
    wo('fw-wo', 'Divide, do not multiply', ['2/3 ÷ 4 = 8/3', <Eq key="w">8/3?</Eq>], ['2/3 ÷ 4 = 2/3 × 1/4 = 1/6', <Eq key="r">1/6</Eq>], 'Sharing makes each share smaller, so the answer must be less than 2/3. 8/3 is bigger than 2, let alone 2/3.'),
    chk('fw-chk', [
      ['3/5 ÷ 3 = ?', '1/5'],
      ['1/6 ÷ 2 = ?', '1/12'],
      ['9/10 m of ribbon is cut into 6 equal pieces. How long is each?', '3/20 m'],
      ['2/5 ÷ 3 = ?', '2/15'],
      ['3/4 of a cake is shared equally among 6 people. What fraction does each get?', '1/8'],
    ]),
  ],
  'tb6-c1-wxf': [
    ex('wf-how', 'A whole number divided by a fraction', [
      ['2 ÷ 1/4 asks: *how many quarters fit into 2 wholes?*', <DivBar key="a" a={[2, 1]} piece={[1, 4]} width={22} />],
      ['Each whole holds 4 quarters, so 2 ÷ 1/4 = 2 × 4 = *8*.', <Eq key="b">2 ÷ 1/4 = 8</Eq>],
      ['Notice the answer is *bigger* than 2. Dividing by a small piece gives many pieces.', <Word key="c" colour="#3d7be0">small pieces → many of them</Word>],
      ['4 ÷ 2/3: that is 12 thirds, in groups of 2 thirds, so *6*.', <DivBar key="d" a={[4, 1]} piece={[2, 3]} width={22} />],
      ['Which is 4 × 3 ÷ 2, in other words 4 × *3/2*.', <Eq key="e">4 ÷ 2/3 = 4 × 3/2 = 6</Eq>],
      ['The rule: *dividing by a fraction is multiplying by its reciprocal* — turn it upside down.', <Word key="f">÷ a fraction = × its reciprocal</Word>],
    ], {
      notes: ['“How many fit?” is the question that makes these answers believable. Ask it aloud before the rule, every time.'],
      ask: ['How many quarters in one whole?', 'Will the answer be bigger or smaller than 4?', 'What is the reciprocal of 2/3?'],
    }),
    exWhy('wf-why', 'Why the answer gets bigger', [
      ['Dividing by 2 halves a number; dividing by 1/2 doubles it. That feels wrong.', <Eq key="a">6 ÷ 2 = 3 · 6 ÷ 1/2 = 12</Eq>],
      ['But division asks “how many of these fit?”, and halves are small, so many fit.', <DivBar key="b" a={[3, 1]} piece={[1, 2]} width={20} />],
      ['Dividing by *less than 1* makes the answer *bigger*; by more than 1, smaller.', <Word key="c" colour="#3d7be0">÷ less than 1 → bigger</Word>],
      ['It is the mirror of multiplying: × less than 1 made things smaller.', <Eq key="d">× 1/2 halves · ÷ 1/2 doubles</Eq>],
      ['So use it to check: 5 ÷ 1/3 must be more than 5, and 5 ÷ 3 must be less.', <Word key="e">use it to check</Word>],
    ], { ask: ['Is 8 ÷ 1/4 more or less than 8?', 'And 8 ÷ 4?'] }),
    wk('wf-wk', 'Pieces of rope', 'A rope 6 m long is cut into pieces 3/4 m long. How many pieces are there?', [
      ['How many 3/4 m fit into 6 m?', 'Read it as “how many fit?”.'],
      ['6 ÷ 3/4 = 6 × 4/3', 'Multiply by the reciprocal.'],
      ['= 24/3 = 8', ''],
      ['Check: 8 × 3/4 = 6 ✓', ''],
    ], 'There are 8 pieces.', <DivBar a={[6, 1]} piece={[3, 4]} unit="m" width={22} />),
    wo('wf-wo', 'Flip only the divisor', ['4 ÷ 2/3 = 1/4 × 2/3', <Eq key="w">1/6?</Eq>], ['4 ÷ 2/3 = 4 × 3/2 = 6', <Eq key="r">6</Eq>], 'Keep the first number as it is. Only the number you divide *by* is turned upside down — and the answer must be bigger than 4, not tiny.'),
    chk('wf-chk', [
      ['3 ÷ 1/4 = ?', '12'],
      ['5 ÷ 1/3 = ?', '15'],
      ['6 ÷ 2/5 = ?', '15'],
      ['4 ÷ 1/2 = ?', '8'],
      ['A 5 m plank is cut into 5/8 m pieces. How many pieces?', '8'],
    ]),
  ],
  'tb6-c1-fxf': [
    ex('ff-how', 'A fraction divided by a fraction', [
      ['2/3 ÷ 1/6 asks: *how many sixths fit into two-thirds?*', <DivBar key="a" a={[2, 3]} piece={[1, 6]} width={22} />],
      ['2/3 is 4/6, so the answer is *4*.', <Eq key="b">2/3 = 4/6, so 4 sixths</Eq>],
      ['The same rule gets there: 2/3 × 6/1 = 12/3 = *4*.', <Eq key="c">2/3 ÷ 1/6 = 2/3 × 6 = 4</Eq>],
      ['3/4 ÷ 3/8 = 3/4 × 8/3 = *2*. Cancel first and it is one line.', <DivBar key="d" a={[3, 4]} piece={[3, 8]} width={22} />],
      ['The answer need not be whole: 5/6 ÷ 2/3 = 15/12 = *1 1/4*.', <Eq key="e">5/6 ÷ 2/3 = 1 1/4</Eq>],
      ['That means one whole piece and a *quarter of another*, which the picture shows.', <Word key="f" colour="#3d7be0">one piece and a bit</Word>],
    ], {
      notes: ['The mixed-number answer confuses children until they see it in the picture: a leftover that is a fraction of a piece, not of the whole.'],
      ask: ['How many of these fit?', 'What does the 1/4 in 1 1/4 mean here?', 'Can you cancel before multiplying?'],
    }),
    tw('ff-tw', 'Two ways to divide fractions', 'Work out 3/4 ÷ 3/8.',
      ['Same denominator', [<Eq key="a1">3/4 = 6/8</Eq>, <Eq key="a2">6 eighths ÷ 3 eighths</Eq>, <Eq key="a3">= 2</Eq>]],
      ['Multiply by the reciprocal', [<Eq key="b1">3/4 × 8/3</Eq>, <Eq key="b2">= 24/12 = 2</Eq>, <Cap key="b3">Works for any pair.</Cap>]],
      'Making the denominators the same shows *why* the answer is what it is, and is quicker when the fractions are related. The reciprocal method always works, so use it for the rest.'),
    chk('ff-chk', [
      ['1/2 ÷ 1/4 = ?', '2'],
      ['4/5 ÷ 1/10 = ?', '8'],
      ['3/5 ÷ 3/4 = ?', '4/5'],
      ['2/3 ÷ 1/3 = ?', '2'],
      ['5/8 ÷ 1/4 = ?', '2 1/2'],
    ]),
  ],
  'tb6-c1-word': [
    wk('fd-wk', 'How many fit?', 'Kavya has 3/4 m of ribbon. Each bow needs 1/8 m. How many bows can she make?', [
      ['How many eighths fit into 3/4?', 'The question decides the operation.'],
      ['3/4 ÷ 1/8 = 3/4 × 8', ''],
      ['= 24/4 = 6', 'Check: 6 × 1/8 = 3/4 ✓'],
    ], 'She can make 6 bows.', <DivBar a={[3, 4]} piece={[1, 8]} unit="m" width={22} />),
    wk('fd-wk2', 'Share, then fit', 'Theo had 2 1/4 ℓ of juice. He poured it equally into 3 jugs, then from one jug into cups of 1/4 ℓ. How many cups did he fill?', [
      ['2 1/4 = 9/4', 'Improper first.'],
      ['One jug: 9/4 ÷ 3 = 3/4 ℓ', 'Shared equally, so ÷ 3.'],
      ['Cups: 3/4 ÷ 1/4 = 3', 'How many quarters fit?'],
      ['Notice: one step shared, the next asked how many fit.', 'Both are division, for different reasons.'],
    ], 'He filled 3 cups.'),
    rem('fd-rem', 'Dividing fractions', [
      ['÷ whole number', '× 1 over that number'],
      ['÷ fraction', '× its reciprocal'],
      ['share', 'divide by the number of shares'],
      ['how many fit', 'divide by the size of each piece'],
      ['÷ less than 1', 'the answer gets bigger'],
      ['check', 'multiply back'],
    ]),
    chk('fd-chk', [
      ['A 4 km run is split into laps of 2/5 km. How many laps?', '10'],
      ['3/4 of a tin of paint is shared equally by 3 doors. What fraction is used on each?', '1/4'],
      ['A 7/8 m rod is cut into 1/8 m pieces. How many pieces?', '7'],
      ['2 1/2 ℓ is poured into 1/2 ℓ bottles. How many bottles?', '5'],
      ['5/6 kg of flour is shared equally into 5 bags. How much is in each?', '1/6 kg'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 2: ratio
  'tb6-c2-ratio': [
    ex('ra-what', 'What is a ratio?', [
      ['A *ratio* compares quantities. For every *1 cup of sugar* there are *2 cups of flour*.', <UnitBars key="a" rows={[{ name: 'sugar', units: 1 }, { name: 'flour', units: 2 }]} unit="1 cup" />],
      ['We write *1 : 2* and read it “1 *to* 2”.', <Eq key="b">sugar : flour = 1 : 2</Eq>],
      ['A ratio says nothing about *how much*, only how the amounts *compare*.', <Word key="c" colour="#3d7be0">how they compare</Word>],
      ['*Order matters*: flour : sugar = 2 : 1, which is a different statement.', <Eq key="d">flour : sugar = 2 : 1</Eq>],
      ['A ratio has *no units*, but the quantities must be in the *same* unit first.', <Eq key="e" size={0.85}>50 cm : 2 m = 50 : 200</Eq>],
      ['Three things can be compared at once: 3 red : 4 blue : 5 green.', <UnitBars key="f" rows={[{ name: 'red', units: 3 }, { name: 'blue', units: 4, tone: 1 }, { name: 'green', units: 5, tone: 2 }]} />],
    ]),
    exReal('ra-real', 'Ratios you meet', [
      ['Recipes scale by ratio: 1 part rice to 2 parts water, whatever the pot.', <UnitBars key="a" rows={[{ name: 'rice', units: 1 }, { name: 'water', units: 2, tone: 1 }]} />],
      ['Maps use them: 1 : 50 000 means 1 cm on the map is 50 000 cm on the ground.', <Eq key="b">1 cm : 500 m</Eq>],
      ['Mixing paint, concrete or juice: get the ratio right and any amount works.', <Word key="c">1 part to 4 parts</Word>],
      ['A screen is 16 : 9 whether it is a phone or a cinema.', <Eq key="d">16 : 9</Eq>],
      ['That is why ratio is useful: it describes a *relationship*, not an amount.', <Word key="e" colour="#3d7be0">a relationship, not an amount</Word>],
    ], { scene: 'kitchen', ask: ['If you doubled the rice, what happens to the water?'] }),
    chk('ra-chk', [
      ['There are 5 boys and 7 girls. What is the ratio of girls to boys?', '7 : 5'],
      ['Write the ratio of 30 cm to 1 m.', '30 : 100, or 3 : 10'],
      ['A drink is 1 part syrup to 5 parts water. What is water : syrup?', '5 : 1'],
      ['Write the ratio 500 g : 2 kg in its simplest form.', '1 : 4'],
      ['Does 2 : 3 tell you how many there are?', 'No, only how they compare.'],
    ]),
  ],
  'tb6-c2-equiv': [
    ex('re-how', 'Equivalent ratios', [
      ['Double the recipe: 1 : 2 becomes *2 : 4*. More of each, but the same ratio.', <RatioChain key="a" heads={['sugar', 'flour']} rows={[[1, 2], [2, 4]]} ops={['× 2']} />],
      ['*Multiply or divide every term by the same number*, and the ratio is unchanged.', <RatioChain key="b" heads={['egg', 'cheese']} rows={[[8, 4], [4, 2], [2, 1]]} ops={['÷ 2', '÷ 2']} />],
      ['This is exactly how equivalent *fractions* work, for the same reason.', <Eq key="c">1/2 = 2/4, and 1 : 2 = 2 : 4</Eq>],
      ['*Simplest form*: divide by the *highest common factor*. 12 : 18 → ÷ 6 → *2 : 3*.', <Eq key="d">12 : 18 = 2 : 3</Eq>],
      ['For three terms, divide all three: 6 : 9 : 15 → ÷ 3 → *2 : 3 : 5*.', <Eq key="e">6 : 9 : 15 = 2 : 3 : 5</Eq>],
      ['Adding or subtracting is *not* allowed: it changes the comparison.', <Word key="f" colour="#e8423f">× and ÷ only</Word>],
    ], {
      notes: ['Linking ratio to equivalent fractions saves teaching the same idea twice, and it explains why only multiplying and dividing are allowed.'],
      ask: ['What did we do to both terms?', 'What is the HCF here?', 'Why can we not just subtract 6 from both?'],
    }),
    wo('re-wo', 'Every term, the same way', ['12 : 18 = 6 : 6', <Eq key="w">6 : 6?</Eq>], ['12 : 18 = 2 : 3', <Eq key="r">2 : 3</Eq>], 'Taking 6 from each would make two unequal amounts equal, which is plainly a different situation. Divide both by the same number instead.'),
    chk('re-chk', [
      ['Write 15 : 25 in its simplest form.', '3 : 5'],
      ['Write 8 : 12 : 20 in its simplest form.', '2 : 3 : 5'],
      ['Is 4 : 6 the same ratio as 6 : 9?', 'yes: both are 2 : 3'],
      ['Write 36 : 48 in its simplest form.', '3 : 4'],
      ['Write 1.5 : 2 as a ratio of whole numbers.', '3 : 4'],
    ]),
  ],
  'tb6-c2-findeq': [
    ex('rf-how', 'Finding a missing term', [
      ['2 : 5 = 8 : ?. Ask *what turns 2 into 8?* It is × 4.', <RatioChain key="a" heads={['A', 'B']} rows={[[2, 5], [8, '?']]} ops={['× 4']} />],
      ['Then do the same to the other term: 5 × 4 = *20*.', <RatioChain key="b" heads={['A', 'B']} rows={[[2, 5], [8, 20]]} ops={['× 4']} />],
      ['Work on whichever pair you *know*, then copy the step across.', <Word key="c" colour="#3d7be0">find the step, then copy it</Word>],
      ['A table shows the whole pattern: 1 juice to 5 water, so 4 juice needs *20*.', <RatioTable key="d" heads={['juice', 'water']} cols={[[1, 5], [2, 10], [3, 15], [4, 20]]} hi={3} />],
      ['Or go through *1*: 1 juice needs 5 water, so multiply up from there.', <Word key="e">go through 1</Word>],
    ], { ask: ['Which pair do you know?', 'What turns one into the other?', 'Could you go through 1 instead?'] }),
    chk('rf-chk', [
      ['3 : 4 = ? : 20', '15'],
      ['18 : 24 = 3 : ?', '4'],
      ['5 : 2 = 35 : ?', '14'],
      ['2 : 7 = 10 : ?', '35'],
      ['? : 9 = 8 : 12', '6'],
    ]),
  ],
  'tb6-c2-newr': [
    wk('rn-wk', 'Joining two ratios', 'Nora : Owen = 2 : 3 and Owen : Aisha = 4 : 5. Find Nora : Owen : Aisha.', [
      ['Owen appears in both, as 3 units and as 4 units.', 'The shared person must have the same number of units in both.'],
      ['Make Owen 12: 2 : 3 = 8 : 12, and 4 : 5 = 12 : 15', '12 is the LCM of 3 and 4.'],
      ['Nora : Owen : Aisha = 8 : 12 : 15', ''],
      ['Check: 8 : 12 simplifies to 2 : 3 ✓ and 12 : 15 to 4 : 5 ✓', ''],
    ], '8 : 12 : 15'),
    wk('rn-wk2', 'A ratio after a change', 'Yuna and Faris have stickers in the ratio 3 : 5. Yuna has 18. Faris gives away 10. What is the new ratio?', [
      ['3 units = 18, so 1 unit = 6', 'Find one unit first.'],
      ['Faris: 5 × 6 = 30, then 30 − 10 = 20', ''],
      ['18 : 20 = 9 : 10', 'Simplest form.'],
      ['Note: the units are gone now. After a change, go back to real amounts.', ''],
    ], '9 : 10'),
    chk('rn-chk', [
      ['A : B = 1 : 2 and B : C = 3 : 4. Find A : B : C.', '3 : 6 : 8'],
      ['P : Q = 2 : 5 and Q : R = 10 : 3. Find P : Q : R.', '4 : 10 : 3'],
      ['X : Y = 4 : 3. X has 20. X gives 5 away. New ratio?', '3 : 5', 'Y has 15.'],
    ]),
  ],
  'tb6-c2-fracr': [
    ex('rr-how', 'Ratios and fractions', [
      ['Boys : girls = 2 : 3, so there are 2 + 3 = *5 units* in all.', <UnitBars key="a" rows={[{ name: 'boys', units: 2 }, { name: 'girls', units: 3, tone: 1 }]} total="5 units" />],
      ['So the boys are *2/5 of all the pupils* and the girls are *3/5*.', <Eq key="b">boys = 2/5 of all</Eq>],
      ['Comparing one with the *other* is different: boys = *2/3 of the girls*.', <Eq key="c">boys = 2/3 of girls</Eq>],
      ['So read the question carefully: *of all*, or *of the other*?', <Word key="d" colour="#e8423f">of all, or of the other?</Word>],
      ['And the girls are 3/2, or 1 1/2 times, the boys.', <Eq key="e">girls = 1 1/2 × boys</Eq>],
      ['Backwards: if A is 3/4 of B, then A : B = *3 : 4*.', <UnitBars key="f" rows={[{ name: 'A', units: 3 }, { name: 'B', units: 4, tone: 1 }]} />],
    ]),
    wo('rr-wo', 'Out of all, or out of the other?', ['boys : girls = 2 : 3, so boys = 2/3 of all', <Eq key="w">2/3?</Eq>], ['boys = 2/5 of all', <Eq key="r">2/5</Eq>], 'For a fraction *of all*, the denominator is the total number of units: 2 + 3 = 5. 2/3 is the boys compared with the girls.'),
    chk('rr-chk', [
      ['Red : blue = 4 : 5. What fraction of the beads are red?', '4/9'],
      ['A is 2/7 of B. Find A : B.', '2 : 7'],
      ['Cats : dogs = 3 : 2. What fraction of the animals are dogs?', '2/5'],
      ['Boys : girls = 5 : 4. The boys are what fraction of the girls?', '5/4'],
      ['P : Q = 1 : 3. What fraction of the total is Q?', '3/4'],
    ]),
  ],
  'tb6-c2-word': [
    wk('rw-total', 'Total given', 'Arjun and Mira share $64 in the ratio 3 : 5. How much does each get?', [
      [<UnitBars key="a" rows={[{ name: 'Arjun', units: 3 }, { name: 'Mira', units: 5, tone: 1 }]} total="$64" />, 'Draw the units first.'],
      ['8 units = $64, so 1 unit = $8', 'Find one unit.'],
      ['Arjun: 3 × $8 = $24; Mira: 5 × $8 = $40', ''],
      ['Check: $24 + $40 = $64 ✓ and 24 : 40 = 3 : 5 ✓', ''],
    ], 'Arjun gets $24 and Mira gets $40.'),
    wk('rw-diff', 'Difference given', 'Hana\'s beads to Isaac\'s is 7 : 4. Hana has 21 more than Isaac. How many have they altogether?', [
      [<UnitBars key="a" rows={[{ name: 'Hana', units: 7 }, { name: 'Isaac', units: 4, tone: 1 }]} diff={{ a: 0, b: 1, text: '21' }} />, 'Mark the difference on the drawing.'],
      ['7 − 4 = 3 units = 21, so 1 unit = 7', 'The difference is 3 units, not 11.'],
      ['Altogether: 11 units = 77', ''],
      ['Check: 49 − 28 = 21 ✓', ''],
    ], 'They have 77 beads altogether.'),
    tw('rw-tw', 'Two ways to share in a ratio', 'Share $64 between two people in the ratio 3 : 5.',
      ['Find one unit', [<Eq key="a1">8 units = $64</Eq>, <Eq key="a2">1 unit = $8</Eq>, <Eq key="a3">$24 and $40</Eq>]],
      ['Use fractions of the total', [<Eq key="b1">3/8 × $64 = $24</Eq>, <Eq key="b2">5/8 × $64 = $40</Eq>, <Cap key="b3">Straight to each share.</Cap>]],
      'The unit method is the one to write out: it works whether you are given the total, the difference or one share. The fraction method is quicker when the total is given, and is a good check.'),
    rem('rw-rem', 'Ratio', [
      ['a : b', 'a to b; order matters'],
      ['equivalent', '× or ÷ every term by the same number'],
      ['simplest form', 'divide by the HCF'],
      ['fraction of all', 'add the units for the denominator'],
      ['units', 'find 1 unit, then answer'],
      ['difference', 'the difference is a number of units too'],
    ]),
    chk('rw-chk', [
      ['$90 is shared in the ratio 4 : 5. How much is the bigger share?', '$50'],
      ['Cats : dogs = 5 : 2. There are 15 more cats than dogs. How many dogs?', '10'],
      ['A : B = 2 : 7. A has 14. What is the total?', '63'],
      ['240 sweets are shared in the ratio 3 : 5. How many in each share?', '90 and 150'],
      ['Red : blue = 4 : 3. There are 28 red. How many more red than blue?', '7'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 3: percentage
  'tb6-c3-whole': [
    ex('pw-how', 'Finding the whole', [
      ['*30%* of Sofia\'s savings is *$45*. How much has she altogether?', <UnitBars key="a" rows={[{ name: 'savings', units: 10, label: '' }]} partial={{ row: 0, units: 3, text: '30% = $45' }} />],
      ['This is the P5 idea turned round: before, we had the whole; now we want it.', <Word key="b" colour="#3d7be0">work back to 100%</Word>],
      ['Find *1%*: $45 ÷ 30 = $1.50.', <Eq key="c">1% → $1.50</Eq>],
      ['Then *100%*: $1.50 × 100 = *$150*.', <Eq key="d">100% → $150</Eq>],
      ['Or go through *10%*: 30% = $45, so 10% = $15 and 100% = *$150*.', <Col key="e"><Eq size={0.8}>10% → $15</Eq><Eq size={0.8}>100% → $150</Eq></Col>],
      ['Check by going forwards: 30% of $150 = $45 ✓', <Eq key="f">30% of $150 = $45 ✓</Eq>],
    ], {
      notes: ['It is the unitary method again, with 1% as the unit. Say so: ratio, rate and percentage all run on finding one unit.'],
      ask: ['What is 1% here?', 'Would 10% be easier?', 'Check it by going forwards.'],
    }),
    chk('pw-chk', [
      ['25% of a number is 40. What is the number?', '160'],
      ['60% of the pupils, 36 of them, walk. How many pupils are there?', '60'],
      ['15% of a sum is $30. What is the sum?', '$200'],
      ['80% of a tank is 48 ℓ. What does the tank hold?', '60 ℓ'],
      ['5% of a crowd is 120 people. How big is the crowd?', '2400'],
    ]),
  ],
  'tb6-c3-change': [
    ex('pc-how', 'Percentage increase and decrease', [
      ['A book was $40 and is now $50, so the *increase* is $10.', <ChangeBars key="a" before={4} after={5} labels={{ before: '$40', after: '$50', change: '+$10' }} />],
      ['*Percentage change = change ÷ the amount at first × 100%*.', <Eq key="b">10/40 × 100% = 25%</Eq>],
      ['So it went up by *25%*. The $10 is compared with what it *was*.', <Word key="c" colour="#e8423f">÷ the first amount</Word>],
      ['A *decrease*: a club of 80 falls to 60, a change of 20.', <ChangeBars key="d" before={4} after={3} labels={{ before: '80', after: '60', change: '−20' }} />],
      ['20/80 × 100% = *25%* decrease.', <Eq key="e">20/80 × 100% = 25%</Eq>],
      ['Notice: $40 up 25% gives $50, but $50 down 25% gives $37.50. The base matters.', <Word key="f">up 25% then down 25% does not return</Word>],
    ], {
      notes: ['The last beat is worth real time. Up then down by the same percentage does not come back, because the second percentage is of a different amount.'],
      ask: ['What was it at first?', 'So what do we divide by?', 'Why does down 25% not undo up 25%?'],
    }),
    wo('pc-wo', 'Divide by the first amount', ['$40 → $50: 10/50 = 20%', <Eq key="w">20%?</Eq>], ['10/40 × 100% = 25%', <Eq key="r">25%</Eq>], 'The change is always compared with what it was *before*, which is $40. Dividing by the new amount answers a different question.'),
    chk('pc-chk', [
      ['A plant grew from 20 cm to 26 cm. What is the percentage increase?', '30%'],
      ['A price fell from $250 to $200. What is the percentage decrease?', '20%'],
      ['A class of 25 grows to 30. Percentage increase?', '20%'],
      ['A $60 item is now $45. Percentage decrease?', '25%'],
      ['A price rises 10% from $200, then falls 10%. What is it now?', '$198'],
    ]),
  ],
  'tb6-c3-word': [
    wk('pd-wk', 'Back from a discount', 'After a 20% discount, Joel paid $64 for a pair of shoes. What was the price before?', [
      ['He paid 100% − 20% = 80% of the price', 'The $64 is 80%, not 100%.'],
      ['80% → $64, so 1% → $0.80', ''],
      ['100% → $80', ''],
      ['Check: 20% of $80 = $16, and $80 − $16 = $64 ✓', ''],
    ], 'The price was $80.'),
    wk('pd-wk2', 'A percentage of the remainder', 'Ivy spent 40% of her money on a bag and 50% of the remainder on a book. She had $90 left. How much had she at first?', [
      ['Remainder after the bag: 100% − 40% = 60%', ''],
      ['Book: 50% of 60% = 30%', 'Half of the remainder is half of 60%.'],
      ['Left: 60% − 30% = 30%', 'So the $90 is 30% of the original.'],
      ['30% → $90, so 10% → $30 and 100% → $300', 'Check: 40% of 300 = 120; remainder 180; half of that 90 ✓'],
    ], 'She had $300 at first.'),
    rem('pd-rem', 'Percentage', [
      ['find the whole', '1% (or 10%) first, then 100%'],
      ['% change', 'change ÷ the first amount × 100%'],
      ['after a discount', 'you paid 100% − discount'],
      ['of the remainder', 'a percentage of what is left'],
      ['check', 'work forwards again'],
    ]),
    chk('pd-chk', [
      ['After a 25% increase, a price is $150. What was it before?', '$120'],
      ['Elena spent 30% of her money and had $56 left. How much had she?', '$80'],
      ['After a 10% discount a bag costs $72. What was the price?', '$80'],
      ['Ravi spent 25% on food and 50% of the remainder on a book, with $45 left. How much had he?', '$120'],
      ['A price rose by 20% to $96. What was it before?', '$80'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 4: angles in figures
  'tb6-c4-unknown': [
    ex('au-rules', 'All the angle facts together', [
      ['On a straight line *180°*; at a point *360°*; vertically opposite angles *equal*.', <Word key="a">180° · 360° · equal</Word>],
      ['In a triangle *180°*; isosceles has *equal base angles*; equilateral is *60°* each.', <Word key="b">triangle 180°</Word>],
      ['In a parallelogram or rhombus, *opposite angles equal* and angles between parallel sides *180°*.', qfig(PARA, { kind: 'parallelogram', marks: false })],
      ['In a trapezium, only the angles between its *parallel* sides make 180°.', <Word key="d" colour="#3d7be0">which sides are parallel?</Word>],
      ['A *diagonal* turns a four-sided figure into triangles, so the triangle facts apply.', <Word key="e">draw the diagonal</Word>],
      ['Name the fact at *every step*. The reason is what earns the mark.', <Word key="f">step · reason</Word>],
    ], {
      notes: [
        'This chapter adds no new facts; it asks for them in combination. The skill is choosing which fact unlocks the figure, so make the class say the reason before the number.',
        'Teach a routine: mark everything you know on the diagram, look for a triangle or a straight line, then take one step at a time.',
      ],
      ask: ['What can you mark on the diagram straight away?', 'Which fact will give you the next angle?', 'What is your reason for that step?'],
    }),
    wk('au-ext', 'An angle outside a triangle', 'BCD is a straight line. ∠B = 60° and ∠A = 45°. Find ∠x.', [
      ['∠ACB = 180° − 60° − 45° = 75°', 'Angle sum of a triangle.'],
      ['∠x = 180° − 75° = 105°', 'Angles on a straight line.'],
      ['Notice: 105° = 60° + 45°', 'The outside angle equals the two far angles added.'],
      ['Use that as a shortcut, but show the two steps if you are asked for reasons.', ''],
    ], '∠x = 105°', fig(EXT, 12)),
    wk('au-iso', 'An isosceles triangle', 'PQR is isosceles with PQ = PR and ∠P = 40°. Find ∠Q.', [
      ['∠Q + ∠R = 180° − 40° = 140°', 'Angle sum of a triangle.'],
      ['∠Q = 140° ÷ 2 = 70°', 'Base angles are equal.'],
    ], '∠Q = 70°', fig(ISO, 10)),
    wk('au-para', 'A parallelogram with a diagonal', 'ABCD is a parallelogram with ∠D = 65°. AC is a diagonal and ∠DAC = 40°. Find ∠BAC and ∠ACD.', [
      ['∠DAB = 180° − 65° = 115°', 'Angles between the parallel sides AB and DC.'],
      ['∠BAC = 115° − 40° = 75°', 'The diagonal splits ∠DAB.'],
      ['∠ACD = 180° − 65° − 40° = 75°', 'Angle sum of triangle ACD.'],
      ['Check: ∠DAC + ∠ACD + ∠D = 40 + 75 + 65 = 180 ✓', ''],
    ], '∠BAC = 75°, ∠ACD = 75°', qfig(PARA, { kind: 'parallelogram', marks: false, angles: ['', '', '', '65°'], diag: [[0, 2]] })),
    chk('au-chk', [
      ['PQRS is a rhombus with ∠Q = 70°. The diagonal PR is drawn. Find ∠QPR.', '55°'],
      ['In a trapezium the angles between the parallel sides are 3x and x. Find x.', '45°'],
      ['An exterior angle of a triangle is 110°, and one far angle is 50°. Find the other.', '60°'],
      ['In a parallelogram, one angle is 48°. Find all four.', '48°, 132°, 48°, 132°'],
      ['An isosceles triangle has a base angle of 72°. Find the top angle.', '36°'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 5: circles
  'tb6-c5-parts': [
    ex('cp-how', 'The parts of a circle', [
      ['Every point on a circle is the *same distance* from the *centre* O. That is what makes it a circle.', fig(circleSpec(['centre']), 10)],
      ['That distance is the *radius*: OC.', fig(circleSpec(['radius'], { r: '7 cm' }), 10)],
      ['A *diameter* crosses from side to side *through the centre*, so *diameter = 2 × radius*.', fig(circleSpec(['diameter', 'radius'], { r: '7 cm', d: '14 cm' }), 10)],
      ['The distance *all the way round* is the *circumference* — the circle\'s perimeter.', fig(circleSpec(['circumference']), 10)],
      ['Cut along a diameter for a *semicircle*; along two radii at a right angle for a *quarter circle*.', <Row key="e">{fig(SEMI, 6)}{fig(QUARTER, 5)}</Row>],
      ['Check which you have been given, radius or diameter, before doing anything.', <Word key="f" colour="#e8423f">radius or diameter?</Word>],
    ], {
      notes: ['Nearly every lost mark in this chapter is radius-for-diameter. Make “which have I got?” the first written step of every answer.'],
      ask: ['What is the same about every point on a circle?', 'How are the radius and diameter related?', 'Which are you given here?'],
    }),
    chk('cp-chk', [
      ['A circle has a radius of 9 cm. What is its diameter?', '18 cm'],
      ['A circle has a diameter of 30 m. What is its radius?', '15 m'],
      ['What is the circumference of a circle?', 'the distance all the way round'],
      ['A quarter circle is bounded by what?', 'an arc and two radii'],
      ['A circle of diameter 21 cm: what is its radius?', '10.5 cm'],
    ]),
  ],
  'tb6-c5-circum': [
    ex('cc-how', 'Circumference', [
      ['Roll a circle once along a ruler. The line it makes is the circumference, and it is always a little *more than 3 diameters*.', fig(circleSpec(['diameter', 'circumference'], { d: 'd' }), 10)],
      ['Always a little more than 3, for *every* circle, big or small. That number is *π*.', <Eq key="b">π ≈ 3.14 ≈ 22/7</Eq>],
      ['*Circumference = π × diameter*, or *2 × π × radius*.', <Col key="c"><Eq size={0.8}>C = π × d</Eq><Eq size={0.8}>C = 2 × π × r</Eq></Col>],
      ['Diameter 14 cm with π = 22/7: 22/7 × 14 = *44 cm*. Use 22/7 when 7 divides in.', <Eq key="d">22/7 × 14 = 44 cm</Eq>],
      ['Radius 10 cm with π = 3.14: 2 × 3.14 × 10 = *62.8 cm*.', <Eq key="e">2 × 3.14 × 10 = 62.8 cm</Eq>],
      ['Estimate as a check: a bit more than 3 diameters, so about 60 cm ✓', <Word key="f" colour="#3d7be0">about 3 diameters</Word>],
    ], {
      notes: ['Measure round a few tins and divide by the diameter. Every group getting about 3.14 is how π should be met.'],
      ask: ['Which value of π fits this number best?', 'Were you given the radius or the diameter?', 'Roughly how many diameters should the answer be?'],
    }),
    wo('cc-wo', 'Radius or diameter?', ['r = 10 cm: C = 3.14 × 10 = 31.4 cm', <Eq key="w">31.4 cm?</Eq>], ['C = 3.14 × 20 = 62.8 cm', <Eq key="r">62.8 cm</Eq>], 'π × d needs the *diameter*. Given the radius, double it first — or use 2 × π × r. Check the answer is about 3 diameters.'),
    chk('cc-chk', [
      ['Diameter 7 cm. Circumference? (π = 22/7)', '22 cm'],
      ['Radius 5 m. Circumference? (π = 3.14)', '31.4 m'],
      ['Diameter 28 cm. Circumference? (π = 22/7)', '88 cm'],
      ['Radius 21 cm. Circumference? (π = 22/7)', '132 cm'],
      ['A wheel of diameter 50 cm. How far in one turn? (π = 3.14)', '157 cm'],
    ]),
  ],
  'tb6-c5-semiper': [
    ex('cs-how', 'Perimeter of a semicircle and a quarter circle', [
      ['A semicircle\'s perimeter is the *curved part* plus the *straight diameter*.', fig(SEMI, 10)],
      ['Curved part: half of 22/7 × 14 = *22 cm*. Then add the diameter: 22 + 14 = *36 cm*.', <Eq key="b">22 + 14 = 36 cm</Eq>],
      ['Perimeter means the whole boundary, and the straight edge is part of it.', <Word key="c" colour="#e8423f">the straight edges count</Word>],
      ['A quarter circle: a *quarter* of the circumference plus *two radii*.', fig(QUARTER, 8)],
      ['1/4 × 2 × 22/7 × 7 = 11 cm, then 11 + 7 + 7 = *25 cm*.', <Eq key="e">11 + 7 + 7 = 25 cm</Eq>],
      ['So trace round the shape with a finger first, and list every edge you cross.', <Word key="f">trace it with a finger</Word>],
    ], {
      notes: ['Tracing the boundary with a finger before calculating catches the forgotten straight edge. Make it the routine.'],
      ask: ['Which edges make up the boundary?', 'How many radii here?', 'Have you added the straight parts?'],
    }),
    wo('cs-wo', 'Do not forget the straight sides', ['Perimeter of the semicircle = 22 cm', <Eq key="w">22 cm?</Eq>], ['22 + 14 = 36 cm', <Eq key="r">36 cm</Eq>], '22 cm is only the curved part. The diameter is part of the boundary too, so it belongs in the perimeter.'),
    chk('cs-chk', [
      ['A semicircle has a diameter of 7 cm. Its perimeter? (π = 22/7)', '18 cm'],
      ['A quarter circle has a radius of 14 cm. Its perimeter? (π = 22/7)', '50 cm'],
      ['A semicircle of radius 7 cm. Its perimeter? (π = 22/7)', '36 cm'],
      ['A quarter circle of radius 7 cm. Its perimeter? (π = 22/7)', '25 cm'],
      ['Why is a semicircle\'s perimeter not just half the circumference?', 'The diameter is part of the boundary.'],
    ]),
  ],
  'tb6-c5-area': [
    ex('ca-how', 'Area of a circle', [
      ['First *estimate* on a grid: count whole squares, and those more than half covered.', fig(gridCircleSpec(4).spec, 9)],
      ['Now cut a circle into many thin *sectors* and lay them alternately.', <SectorStrip key="b" n={16} size={28} labels={false} />],
      ['They make a near-*rectangle*: half the circumference long (π × r) and one radius tall.', <SectorStrip key="c" n={16} size={28} labels={false} />],
      ['So the area is π × r × r: *Area = π × radius × radius*.', <Eq key="d">A = π × r × r</Eq>],
      ['Radius 7 cm with π = 22/7: 22/7 × 7 × 7 = *154 cm²*.', <Eq key="e">22/7 × 7 × 7 = 154 cm²</Eq>],
      ['Given a diameter, *halve it first*: d = 20 cm → r = 10 → 3.14 × 100 = *314 cm²*.', <Eq key="f">3.14 × 10 × 10 = 314 cm²</Eq>],
    ]),
    exWhy('ca-why', 'Why area uses r × r and perimeter does not', [
      ['Circumference is a *length*, so its answer is in cm. Area is a *covering*, so cm².', <Eq key="a">cm against cm²</Eq>],
      ['Two lengths multiplied give a square unit, which is why area needs r *twice*.', <Word key="b" colour="#3d7be0">two lengths → cm²</Word>],
      ['So *2 × π × r* can never be an area, and *π × r × r* can never be a length.', <Col key="c"><Eq size={0.85}>C = 2πr → cm</Eq><Eq size={0.85}>A = πr² → cm²</Eq></Col>],
      ['Use the unit to pick the formula: asked for cm², you need r twice.', <Word key="d">let the unit choose the formula</Word>],
      ['Double the radius and the circumference doubles, but the area becomes *four times* as big.', <Eq key="e">r × 2 → A × 4</Eq>],
    ], { ask: ['Which formula gives cm²?', 'If the radius doubles, what happens to the area?'] }),
    wo('ca-wo', 'Radius × radius, not × 2', ['r = 10: 3.14 × 10 × 2 = 62.8 cm²', <Eq key="w">62.8?</Eq>], ['3.14 × 10 × 10 = 314 cm²', <Eq key="r">314 cm²</Eq>], '2 × π × r is the circumference, which is a length in cm. Area uses r × r and is in square units.'),
    chk('ca-chk', [
      ['Radius 14 cm. Area? (π = 22/7)', '616 cm²'],
      ['Diameter 6 m. Area? (π = 3.14)', '28.26 m²'],
      ['Radius 10 cm. Area? (π = 3.14)', '314 cm²'],
      ['Diameter 28 cm. Area? (π = 22/7)', '616 cm²'],
      ['A circle\'s radius doubles. What happens to its area?', 'It becomes 4 times as big.'],
    ]),
  ],
  'tb6-c5-semiarea': [
    ex('sa-how', 'Area of a semicircle and a quarter circle', [
      ['A semicircle is *half* the circle: 1/2 × π × r × r.', fig(SEMI, 10)],
      ['Diameter 14 cm, so r = 7 cm: 1/2 × 154 = *77 cm²*.', <Eq key="b">1/2 × 154 = 77 cm²</Eq>],
      ['Find the *whole* circle first, then take the fraction. It is harder to go wrong.', <Word key="c" colour="#3d7be0">whole circle first</Word>],
      ['A quarter circle is a *quarter*: 1/4 × 22/7 × 7 × 7 = *38.5 cm²*.', fig(QUARTER, 8)],
      ['Compare with the perimeter work: there you *add* straight edges; here you do not.', <Word key="d">area: just the fraction</Word>],
    ], { notes: ['Half the area but not half the perimeter is the distinction worth drawing out, side by side.'], ask: ['What is the whole circle\'s area?', 'What fraction do we need?'] }),
    chk('sa-chk', [
      ['A semicircle has a radius of 10 cm. Area? (π = 3.14)', '157 cm²'],
      ['A quarter circle has a radius of 14 cm. Area? (π = 22/7)', '154 cm²'],
      ['A semicircle of diameter 28 cm. Area? (π = 22/7)', '308 cm²'],
      ['A quarter circle of radius 10 cm. Area? (π = 3.14)', '78.5 cm²'],
    ]),
  ],
  'tb6-c5-comp': [
    ex('co-how', 'Composite figures with circles', [
      ['*Add*: a 14 cm by 7 cm rectangle with a semicircle on the end.', fig(RECT_SEMI, 12)],
      ['14 × 7 = 98, and the semicircle is 19.25, giving *117.25 cm²*.', <Col key="b"><Eq size={0.75}>98 + 19.25 = 117.25 cm²</Eq></Col>],
      ['*Take away*: a 14 cm square with a quarter circle cut out.', fig(SQ_CUT, 9)],
      ['196 − 153.86 = *42.14 cm²* for the shaded corner.', <Eq key="d" size={0.75}>196 − 153.86 = 42.14 cm²</Eq>],
      ['*Move pieces round*: sometimes a cut piece fits a gap and leaves a simple shape.', <Word key="e">add · take away · move</Word>],
      ['Whichever you use, say what shape each piece is and keep a list.', <Word key="f" colour="#3d7be0">name every piece</Word>],
    ], {
      notes: ['Decide the plan before touching π. Children who start calculating immediately lose track of which piece is which.'],
      ask: ['What shapes can you see?', 'Add, take away, or move?', 'Is your answer less than the whole square?'],
    }),
    rem('co-rem', 'Circles', [
      ['diameter', '2 × radius'],
      ['circumference', 'π × d = 2 × π × r (a length)'],
      ['area', 'π × r × r (square units)'],
      ['semicircle', 'half the area; half the circumference + d'],
      ['quarter circle', 'a quarter of each; + 2 radii'],
      ['first step', 'ask: radius or diameter?'],
    ]),
    chk('co-chk', [
      ['A circle of radius 7 cm is cut from a 14 cm square. Area left? (π = 22/7)', '42 cm²'],
      ['A semicircle of radius 7 cm sits on a 14 cm by 5 cm rectangle. Total area? (π = 22/7)', '147 cm²'],
      ['A 20 cm square has a quarter circle of radius 20 cm shaded. Shaded area? (π = 3.14)', '314 cm²'],
      ['Two semicircles of radius 7 cm make a circle. Its area? (π = 22/7)', '154 cm²'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 6: volume
  'tb6-c6-side': [
    ex('vs-how', 'Finding an edge from the volume', [
      ['Volume = length × breadth × height. Knowing the volume and two edges, *divide*.', <Box key="a" l={10} b={6} h={6} labels={['10 cm', '6 cm', '?']} size={9} />],
      ['360 cm³ with length 10 and breadth 6: height = 360 ÷ 60 = *6 cm*.', <Eq key="b">360 ÷ 60 = 6 cm</Eq>],
      ['Division undoing multiplication, exactly as with area in P4.', <Word key="c" colour="#3d7be0">divide to undo</Word>],
      ['A *cube* has equal edges, so ask: which number × itself × itself gives 125? That is the *cube root*.', <Box key="d" l={5} b={5} h={5} labels={['5 cm', '5 cm', '5 cm']} size={7} />],
      ['∛125 = *5*. And from a square face of 64 cm², √64 = *8*.', <Eq key="e">√64 = 8 · ∛125 = 5</Eq>],
      ['Worth knowing: 2³ = 8, 3³ = 27, 4³ = 64, 5³ = 125, 10³ = 1000.', <Table key="f" head={['edge', 'volume']} rows={[[2, 8], [3, 27], [4, 64], [5, 125], [10, 1000]]} />],
    ], {
      notes: ['Learn the small cubes by heart. Cube-root questions then take seconds instead of trial and error.'],
      ask: ['What is the area of the base?', 'Which number times itself times itself is 64?', 'Is that a square root or a cube root?'],
    }),
    chk('vs-chk', [
      ['A cuboid has volume 240 cm³, length 10 cm and breadth 4 cm. Height?', '6 cm'],
      ['A cube has volume 1000 cm³. Edge?', '10 cm'],
      ['A cube has a face of area 49 cm². Edge?', '7 cm'],
      ['A cube has volume 27 m³. Edge?', '3 m'],
      ['A cuboid of volume 144 cm³ is 6 cm by 4 cm. Its height?', '6 cm'],
    ]),
  ],
  'tb6-c6-face': [
    ex('vf-how', 'Finding the area of a face', [
      ['Volume = *area of a face* × the edge at right angles to it.', <Box key="a" l={8} b={6} h={10} labels={['', '', '10 cm']} shade="top" size={9} />],
      ['That is the layers idea again: one layer\'s area, times how many layers.', <Word key="b" colour="#3d7be0">a layer, times the height</Word>],
      ['Volume 480 cm³ with height 10 cm: base area = 480 ÷ 10 = *48 cm²*.', <Eq key="c">480 ÷ 10 = 48 cm²</Eq>],
      ['Check: a base of 8 cm by 6 cm is indeed 48 cm² ✓', <Eq key="d">8 × 6 = 48 ✓</Eq>],
      ['Watch the units: cm³ ÷ cm gives cm², an area, as it should.', <Eq key="e">cm³ ÷ cm = cm²</Eq>],
    ], { ask: ['Which face are we after?', 'Which edge is at right angles to it?', 'What unit should the answer have?'] }),
    chk('vf-chk', [
      ['A cuboid has volume 600 cm³ and height 12 cm. Area of its base?', '50 cm²'],
      ['A cuboid has volume 360 cm³ and a base of 40 cm². Its height?', '9 cm'],
      ['A cuboid of volume 500 cm³ has a square base of side 10 cm. Its height?', '5 cm'],
      ['What unit do you get from cm³ ÷ cm?', 'cm²'],
    ]),
  ],
  'tb6-c6-word': [
    wk('vw-wk', 'A tank of water', 'A tank 40 cm long, 30 cm wide and 25 cm high is filled with water to a height of 20 cm. How many litres are in it?', [
      ['40 × 30 × 20 = 24 000 cm³', 'Use the *water* height, not the tank height.'],
      ['1000 cm³ = 1 ℓ, so 24 000 cm³ = 24 ℓ', ''],
      ['Check: the full tank would be 30 ℓ, so 24 ℓ is sensible ✓', ''],
    ], 'There are 24 ℓ of water.', <Box l={40} b={30} h={25} glass water={20} labels={['40 cm', '30 cm', '25 cm']} size={9} />),
    wk('vw-tap', 'How long to fill?', 'A tap fills the same tank with 4 ℓ a minute. How long to fill it to the brim from 20 cm?', [
      ['Empty part: 25 − 20 = 5 cm deep', 'Only the empty part has to be filled.'],
      ['40 × 30 × 5 = 6000 cm³ = 6 ℓ', ''],
      ['6 ÷ 4 = 1.5 minutes', 'A rate question: litres per minute.'],
    ], '1.5 minutes'),
    rem('vw-rem', 'Volume', [
      ['edge', 'volume ÷ the other two edges'],
      ['face', 'volume ÷ the edge at right angles'],
      ['cube', 'edge = the cube root of the volume'],
      ['litres', '1 ℓ = 1000 cm³'],
      ['tanks', 'use the water\'s depth'],
    ]),
    chk('vw-chk', [
      ['A tank 50 cm by 20 cm holds 30 ℓ of water. How deep is the water?', '30 cm'],
      ['A tank 30 cm by 30 cm by 40 cm is half full. How many litres?', '18 ℓ'],
      ['A tap gives 5 ℓ a minute. How long to put 40 ℓ into a tank?', '8 minutes'],
      ['A 20 cm cube is full of water. How many litres?', '8 ℓ'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 7: average
  'tb6-c7-find': [
    ex('av-how', 'Average', [
      ['Four towers of 3, 7, 6 and 4 cubes. Move cubes until they are *level*.', <AvgBars key="a" title="Cubes in each tower" cats={['A', 'B', 'C', 'D']} values={[3, 7, 6, 4]} step={1} max={8} mean={false} />],
      ['Each tower now has *5*, and 5 is the *average*: the level everything would share out to.', <AvgBars key="b" title="Evened out" cats={['A', 'B', 'C', 'D']} values={[5, 5, 5, 5]} step={1} max={8} mean={false} />],
      ['Without moving anything: *Average = total ÷ number of data*.', <Eq key="c">20 ÷ 4 = 5</Eq>],
      ['The average lies *between* the smallest and the largest, which is a free check.', <Word key="d" colour="#3d7be0">between the least and the most</Word>],
      ['It need not be a whole number, and need not equal any of the data.', <Eq key="e">(3 + 4) ÷ 2 = 3.5</Eq>],
      ['Nor need it be possible in real life: 2.4 children is still a useful average.', <Word key="f">2.4 children is fine</Word>],
    ], {
      notes: [
        'Build the towers with real cubes and level them. The average as the levelled-out share is the picture that lasts.',
        '“Between the least and the most” catches most wrong answers instantly. Teach it as the check.',
      ],
      ask: ['What is the level everything shares out to?', 'Must the average be one of the numbers?', 'Is your answer between the smallest and the largest?'],
    }),
    chk('av-chk', [
      ['Find the average of 12, 15 and 18.', '15'],
      ['Masses 2.4 kg, 3.1 kg and 1.7 kg. Average?', '2.4 kg'],
      ['Find the average of 8, 9, 10 and 13.', '10'],
      ['The average of 4 and 9 is?', '6.5'],
      ['Can the average of 2, 3 and 10 be 1?', 'No: it must lie between 2 and 10.'],
    ]),
  ],
  'tb6-c7-total': [
    ex('at-how', 'Total from the average', [
      ['Turn the formula round: *total = average × number of data*.', <Word key="a">total = average × number</Word>],
      ['5 parcels averaging 4.2 kg: total = 4.2 × 5 = *21 kg*.', <Eq key="b">4.2 × 5 = 21 kg</Eq>],
      ['This is the step that unlocks nearly every average word problem.', <Word key="c" colour="#3d7be0">go back to the total</Word>],
      ['Because totals *can* be added and compared, while averages cannot.', <Eq key="d">average + average ≠ average</Eq>],
    ], { ask: ['What is the total here?', 'Why work with the total rather than the average?'] }),
    chk('at-chk', [
      ['The average of 6 numbers is 15. What is their total?', '90'],
      ['8 boxes average 2.5 kg. What is the total mass?', '20 kg'],
      ['The average of 4 scores is 72. What is the total?', '288'],
      ['3 children average 138 cm. What is the sum of their heights?', '414 cm'],
    ]),
  ],
  'tb6-c7-number': [
    ex('an-how', 'Number of data', [
      ['The third form: *number of data = total ÷ average*.', <Word key="a">number = total ÷ average</Word>],
      ['Shirts costing $96 in all, at an average of $12 each: 96 ÷ 12 = *8 shirts*.', <Eq key="b">96 ÷ 12 = 8</Eq>],
      ['Three forms, one fact — like the multiplication and division families.', <Word key="c" colour="#3d7be0">one fact, three forms</Word>],
      ['So write down which two you know, and the third follows.', <Eq key="d">total = average × number</Eq>],
    ], { ask: ['Which two do you know?', 'So which form do you need?'] }),
    chk('an-chk', [
      ['A total of 150 points was scored at an average of 25 a game. How many games?', '6'],
      ['Books costing $72 average $9 each. How many books?', '8'],
      ['A total mass of 18 kg averages 1.5 kg a parcel. How many parcels?', '12'],
    ]),
  ],
  'tb6-c7-word': [
    wk('aw-wk', 'One more score', 'Omar\'s average for 4 tests was 80. After a fifth test his average was 82. What did he score in the fifth test?', [
      ['Total of 4 tests: 80 × 4 = 320', 'Go back to the total.'],
      ['Total of 5 tests: 82 × 5 = 410', ''],
      ['Fifth test: 410 − 320 = 90', ''],
      ['Sense check: to lift 5 tests by 2 each he needed 10 above the new average ✓', ''],
    ], 'He scored 90.'),
    tw('aw-tw', 'Two ways to the extra score', 'An average of 80 over 4 tests becomes 82 over 5. Find the fifth score.',
      ['Totals', [<Eq key="a1">80 × 4 = 320</Eq>, <Eq key="a2">82 × 5 = 410</Eq>, <Eq key="a3">410 − 320 = 90</Eq>]],
      ['Lifting the average', [<Eq key="b1">5 tests lifted by 2</Eq>, <Eq key="b2">= 10 extra marks</Eq>, <Eq key="b3">82 + 10 = 90</Eq>]],
      'The totals method always works and is the one to write down. The lifting argument is quick and shows what is really happening: the new score has to cover its own average and raise all the others.'),
    wo('aw-wo', 'Averages do not add', ['Average of 4 tests is 80, of 5 is 82: fifth test = 82', <Eq key="w">82?</Eq>], ['410 − 320 = 90', <Eq key="r">90</Eq>], 'A score of exactly 82 would leave the average below 82, because it has to pull the other four up as well. Always work with totals.'),
    rem('aw-rem', 'Average', [
      ['average', 'total ÷ number'],
      ['total', 'average × number'],
      ['number', 'total ÷ average'],
      ['changes', 'always go back to the total'],
      ['check', 'the average lies between the least and the most'],
    ]),
    chk('aw-chk', [
      ['The average height of 3 children is 140 cm. A fourth of 152 cm joins. New average?', '143 cm'],
      ['The average of 5 numbers is 12. One number, 20, is removed. New average?', '10'],
      ['4 boxes average 3 kg. A 8 kg box is added. New average?', '4 kg'],
      ['Mia averaged 75 over 3 tests. What must she score next to average 80?', '95'],
      ['The average of 6 numbers is 9. What is their total?', '54'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 8: algebra
  'tb6-c8-expr': [
    ex('ae-how', 'Letters for numbers', [
      ['Felix has a box of *n* pencils. A letter simply stands for a number we do not know yet.', <Terms key="a" groups={[{ k: 1, letter: 'n', name: 'n' }]} />],
      ['He gets 3 more: *n + 3*. He gives 2 away: n − 2. The letter is handled like any number.', <Terms key="b" groups={[{ k: 1, letter: 'n', name: 'n' }, { n: 3, name: '+ 3' }]} />],
      ['8 boxes of m is 8 × m, written *8m*. And p shared by 3 is written *p/3*.', <Terms key="c" groups={[{ k: 8, letter: 'm', name: '8m' }]} />],
      ['The × sign is dropped because it looks too much like the letter x.', <Word key="d" colour="#3d7be0">8m means 8 × m</Word>],
      ['*Evaluate* by putting a number in: if n = 5, then n + 3 = 8 and 8n = 40.', <Eq key="e">n = 5 → n + 3 = 8</Eq>],
      ['An *expression* has no equals sign: it is a recipe, waiting for a number.', <Word key="f">a recipe, not a question</Word>],
    ], {
      notes: [
        'A letter is a number whose value we have not been told. Avoid “a letter stands for anything”, which leads to nonsense later.',
        'Translating words into expressions is the hard part. Practise both directions, including reading 3n + 2 back as a sentence.',
      ],
      ask: ['What does 8m mean?', 'Why is the × sign left out?', 'If y = 7, what is 3y?'],
    }),
    wo('ae-wo', '8m means 8 × m', ['m = 4: 8m = 84', <Eq key="w">84?</Eq>], ['8m = 8 × 4 = 32', <Eq key="r">32</Eq>], 'A number written next to a letter means multiply. It is never two digits side by side.'),
    chk('ae-chk', [
      ['Write an expression: 6 less than k.', 'k − 6'],
      ['If y = 7, find 3y + 2.', '23'],
      ['If p = 12, find p/4.', '3'],
      ['Write an expression for the cost of n books at $5 each.', '5n'],
      ['If a = 3, find 2a + 4a.', '18'],
    ]),
  ],
  'tb6-c8-simp': [
    ex('as-how', 'Simplifying', [
      ['3y + 2y: three boxes of y and two more boxes gives *5y*.', <Terms key="a" groups={[{ k: 3, letter: 'y', name: '3y' }, { k: 2, letter: 'y', name: '2y', colour: '#9fd3ff' }]} />],
      ['*Like terms* carry the same letter, and only like terms can be collected.', <Eq key="b">4k + 6 − k = 3k + 6</Eq>],
      ['Numbers collect with numbers: 2a + 5 + a + 3 = *3a + 8*.', <Eq key="c">2a + 5 + a + 3 = 3a + 8</Eq>],
      ['3y + 2 *cannot* become 5y: boxes and loose ones are different things.', <Terms key="d" groups={[{ k: 3, letter: 'y', name: '3y' }, { n: 2, name: '2' }]} />],
      ['Test it with a number: if y = 10, 3y + 2 = 32, while 5y = 50.', <Eq key="e">32 ≠ 50</Eq>],
      ['So when unsure, *put a number in*. It settles the matter every time.', <Word key="f" colour="#3d7be0">put a number in and see</Word>],
    ], {
      notes: ['Substituting a number to test a simplification is the most useful habit in this chapter. It lets children check their own work without asking.'],
      ask: ['Which terms are alike here?', 'Can these two be collected? Test it with y = 10.', 'How many terms are in the answer?'],
    }),
    wo('as-wo', 'Only like terms', ['3y + 2 = 5y', <Eq key="w">5y?</Eq>], ['3y + 2 stays 3y + 2', <Eq key="r">3y + 2</Eq>], 'Try y = 10: 3y + 2 is 32 but 5y is 50, so they are not the same expression. An answer with two terms is a perfectly good answer.'),
    chk('as-chk', [
      ['Simplify 7m − 2m + 4.', '5m + 4'],
      ['Simplify 5 + 2x + 3x − 1.', '5x + 4'],
      ['Simplify, then find the value when w = 3: 4w + w.', '5w = 15'],
      ['Simplify 6a + 2 − 3a − 2.', '3a'],
      ['Can 4n + 3 be simplified?', 'No: the terms are unlike.'],
    ]),
  ],
  'tb6-c8-solve': [
    ex('aq-how', 'Solving an equation', [
      ['An *equation* says two sides are *equal*, like a balance that is level: x + 7 = 12.', <Balance key="a" left={{ boxes: 1, n: 7 }} right={{ boxes: 0, n: 12 }} />],
      ['Do the *same thing to both sides* and it stays level. Take 7 from each.', <Balance key="b" left={{ boxes: 1, n: 0 }} right={{ boxes: 0, n: 5 }} />],
      ['So x = 12 − 7 = *5*. We *undid* the + 7 by subtracting.', <Eq key="c">x = 5</Eq>],
      ['3x = 18: the x was multiplied by 3, so divide both sides by 3: x = *6*.', <Balance key="d" left={{ boxes: 3, n: 0 }} right={{ boxes: 0, n: 18 }} />],
      ['Every step is an *inverse*: + undoes −, × undoes ÷.', <Word key="e" colour="#3d7be0">undo, both sides</Word>],
      ['*Check* by putting the answer back: 3 × 6 = 18 ✓', <Eq key="f">3 × 6 = 18 ✓</Eq>],
    ], {
      notes: [
        'The balance picture is what makes “do the same to both sides” obvious rather than a rule. Keep it on the board throughout.',
        'Insist on the check. An equation is the one topic where children can always mark their own work.',
      ],
      ask: ['What has been done to x here?', 'So what undoes it?', 'Check it: does it balance?'],
    }),
    wk('aq-wk', 'Two steps', 'Solve 2x + 3 = 11.', [
      ['2x + 3 − 3 = 11 − 3, so 2x = 8', 'Undo the + 3 first.'],
      ['2x ÷ 2 = 8 ÷ 2, so x = 4', 'Then undo the × 2.'],
      ['Check: 2 × 4 + 3 = 11 ✓', ''],
      ['Undo in reverse order: the + 3 was done last, so it comes off first.', ''],
    ], 'x = 4', <Balance left={{ boxes: 2, n: 3 }} right={{ boxes: 0, n: 11 }} />),
    wo('aq-wo', 'Do the same to both sides', ['x + 7 = 12 → x = 12 + 7 = 19', <Eq key="w">19?</Eq>], ['x = 12 − 7 = 5', <Eq key="r">5</Eq>], 'To undo + 7 you take 7 away, on both sides. And check: 19 + 7 is 26, not 12.'),
    rem('aq-rem', 'Algebra', [
      ['letter', 'a number we do not know yet'],
      ['8m', '8 × m'],
      ['like terms', 'same letter; only these collect'],
      ['solve', 'undo each step, on both sides'],
      ['order', 'undo the last step first'],
      ['check', 'put the answer back in'],
    ]),
    chk('aq-chk', [
      ['Solve k − 4 = 9.', 'k = 13'],
      ['Solve 5y = 35.', 'y = 7'],
      ['Solve 3n + 2 = 20.', 'n = 6'],
      ['Solve x/3 = 7.', 'x = 21'],
      ['Solve 4p − 5 = 19.', 'p = 6'],
    ]),
  ],
}

function qfig(pts: [P, P, P, P], o: Parameters<typeof quadSpec>[1], size = 12) {
  return fig(quadSpec(pts, o), size)
}
