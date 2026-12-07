import type { SlideDef } from './decks'
import { Cap, Col, Eq, exReal, exWhy, tw } from './teach'
import { Table, Word } from './teach-vis'
import { FracArea } from './p5'

const PLACES = ['M', 'HTh', 'TTh', 'Th', 'H', 'T', 'O']

/** "Why it works", "Where we see it" and "Two ways" slides for Textbook 5A, by section deck. */
export const DEEP_5A: Record<string, SlideDef[]> = {
  'tb5a-c1-numbers': [
    exReal('n-real', 'Where millions turn up', [
      ['Singapore’s population is about 6 million. That is a 7-digit number.', <Eq key="a">≈ 6 000 000</Eq>],
      ['A city’s water use, a country’s budget, the views on a video: all millions.', <Word key="b">6 000 000 views</Word>],
      ['Big numbers are usually *rounded* when reported, because the exact digit hardly matters.', <Eq key="c">6 037 211 ≈ 6 million</Eq>],
      ['But in a bank account or a census, every digit counts, so the zeros must all be there.', <Table key="d" head={PLACES} rows={[[2, 0, 4, 0, 0, 0, 9]]} />],
      ['Knowing the places lets you say instantly whether a number is thousands or millions.', <Word key="e" colour="#3d7be0">count the groups of three</Word>],
    ], { scene: 'rail', ask: ['Would you report a crowd as 6 037 211 or about 6 million? Why?'] }),
  ],
  'tb5a-c2-order': [
    exWhy('oo-why', 'Why we need a rule at all', [
      ['Two people work out 2 + 3 × 4 and get 20 and 14.', <Eq key="a">2 + 3 × 4 = 20? 14?</Eq>],
      ['Both followed a sensible plan: one went left to right, one multiplied first.', <Col key="b"><Eq size={0.85}>(2 + 3) × 4 = 20</Eq><Eq size={0.85}>2 + (3 × 4) = 14</Eq></Col>],
      ['Mathematics cannot have two answers to one line, so the world agreed on one order.', <Word key="c" colour="#3d7be0">an agreement, not a law of nature</Word>],
      ['The agreement is: *× and ÷ before + and −*. So 2 + 3 × 4 = *14*.', <Eq key="d">= 14</Eq>],
      ['And when you want the other meaning, you say so with *brackets*.', <Eq key="e">(2 + 3) × 4 = 20</Eq>],
    ], { ask: ['Which answer is right, and who decides?', 'How would you write the other meaning?'] }),
  ],
  'tb5a-c2-word': [
    tw('bw-tw', 'Two ways to plan a two-step problem', '24 600 toys in 6 days, packed in boxes of 20. How many boxes each day?',
      ['Find one day first', [<Eq key="a1">24 600 ÷ 6 = 4100</Eq>, <Eq key="a2">4100 ÷ 20 = 205</Eq>, <Cap key="a3">Day first, then boxes.</Cap>]],
      ['Find all the boxes first', [<Eq key="b1">24 600 ÷ 20 = 1230</Eq>, <Eq key="b2">1230 ÷ 6 = 205</Eq>, <Cap key="b3">Boxes first, then days.</Cap>]],
      'Either order works, because dividing by 6 and by 20 can be done in any order. Choose whichever gives the easier numbers — and the two routes check each other.'),
  ],
  'tb5a-c3-fracdec': [
    tw('fe-tw', 'Two ways to make a decimal', 'Write 7/20 as a decimal.',
      ['Equivalent fraction', [<Eq key="a1">7/20 = 35/100</Eq>, <Eq key="a2">= 0.35</Eq>, <Cap key="a3">× 5 top and bottom.</Cap>]],
      ['Divide', [<Eq key="b1">7 ÷ 20 = 0.35</Eq>, <Eq key="b2">7.00 ÷ 20</Eq>, <Cap key="b3">Long division; always works.</Cap>]],
      'When the denominator divides into 100 — 2, 4, 5, 10, 20, 25, 50 — the equivalent fraction is faster. For 3, 6, 7 and 9 it cannot be done, so divide.'),
  ],
  'tb5a-c4-fxf': [
    exWhy('ff-why', 'Why multiplying can make things smaller', [
      ['With whole numbers, multiplying makes things bigger. With fractions it often does not.', <Eq key="a">1/2 × 1/2 = 1/4</Eq>],
      ['Because *× a fraction less than 1* means taking a *part* of something.', <Word key="b" colour="#3d7be0">× means “of”</Word>],
      ['Half of a half is a quarter, so the answer is smaller than both.', <FracArea key="c" a={[1, 2]} b={[1, 2]} />],
      ['× 1 leaves it unchanged, × more than 1 makes it bigger, × less than 1 makes it smaller.', <Table key="d" head={['multiply by', 'result']} rows={[['less than 1', 'smaller'], ['1', 'the same'], ['more than 1', 'bigger']]} />],
      ['So use that as a check: 3/5 × 20 must be less than 20, and 1 1/2 × 20 must be more.', <Word key="e">use it to check every answer</Word>],
    ], { ask: ['Is 2/3 × 9 more or less than 9?', 'What about 1 1/4 × 9?'] }),
  ],
  'tb5a-c4-word': [
    tw('fwd-tw', 'Two ways through “a fraction of the remainder”', 'Faris spent 1/3 of $120, then 1/4 of the remainder.',
      ['Step by step', [<Eq key="a1">1/3 × 120 = 40</Eq>, <Eq key="a2">120 − 40 = 80</Eq>, <Eq key="a3">1/4 × 80 = 20</Eq>, <Cap key="a4">Left: $60.</Cap>]],
      ['In units', [<Eq key="b1">3 units = $120</Eq>, <Eq key="b2">remainder = 2 units</Eq>, <Eq key="b3">left = 3/4 of 2 units</Eq>, <Cap key="b4">= 1 1/2 units = $60.</Cap>]],
      'Step by step is safer while the fractions are simple. The unit method is faster and is what P6 ratio work is built on, so it is worth practising now.'),
  ],
  'tb5a-c5-composite': [
    tw('tc-tw', 'Two ways at a shaded triangle', 'A triangle is shaded inside a 10 cm by 6 cm rectangle, with its apex on the top edge.',
      ['Formula', [<Eq key="a1">1/2 × 10 × 6</Eq>, <Eq key="a2">= 30 cm²</Eq>, <Cap key="a3">Base and height straight off the rectangle.</Cap>]],
      ['Take away', [<Eq key="b1">rectangle = 60</Eq>, <Eq key="b2">two white triangles = 15 + 15</Eq>, <Eq key="b3">60 − 30 = 30 cm²</Eq>]],
      'The formula is quicker when the base and height are given. Taking away is the one to reach for when the shaded part has an awkward shape — and here it proves the formula.'),
  ],
  'tb5a-c6-word': [
    tw('vw2-tw', 'Two ways to the space left', 'The tank above is 30 cm high with water 18 cm deep. How much more will it hold?',
      ['The empty cuboid', [<Eq key="a1">30 − 18 = 12 cm</Eq>, <Eq key="a2">40 × 25 × 12</Eq>, <Eq key="a3">= 12 ℓ</Eq>]],
      ['Full minus water', [<Eq key="b1">40 × 25 × 30 = 30 ℓ</Eq>, <Eq key="b2">30 − 18 = 12 ℓ</Eq>, <Cap key="b3">Whole tank, take the water away.</Cap>]],
      'Both are short. The empty-cuboid method uses smaller numbers; the full-minus-water method gives you the tank’s capacity as well, which later parts of a question often need.'),
  ],
}
