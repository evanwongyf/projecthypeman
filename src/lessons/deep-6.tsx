import type { SlideDef } from './decks'
import { Cap, Col, Eq, exReal, exWhy, tw } from './teach'
import { Word } from './teach-vis'
import { DivBar, UnitBars } from './p6'

/** A semicircle on a diameter, the curved edge in red. */
/** A quarter circle of radius 7 cm, the curved edge in red. */
/** A 14 cm square with a quarter circle cut out: the shaded corner is left. */
/** A 14 cm by 7 cm rectangle with a semicircle on one end. */

/** BCD is a straight line; ∠B = 60°, ∠A = 45°; x is the angle outside at C. */

/** "Why it works", "Where we see it" and "Two ways" slides for Textbook 6, by section deck. */
export const DEEP_6: Record<string, SlideDef[]> = {
  'tb6-c1-wxf': [
    exWhy('wf-why', 'Why the answer gets bigger', [
      ['Dividing by 2 halves a number; dividing by 1/2 doubles it. That feels wrong.', <Eq key="a">6 ÷ 2 = 3 · 6 ÷ 1/2 = 12</Eq>],
      ['But division asks “how many of these fit?”, and halves are small, so many fit.', <DivBar key="b" a={[3, 1]} piece={[1, 2]} width={20} />],
      ['Dividing by *less than 1* makes the answer *bigger*; by more than 1, smaller.', <Word key="c" colour="#3d7be0">÷ less than 1 → bigger</Word>],
      ['It is the mirror of multiplying: × less than 1 made things smaller.', <Eq key="d">× 1/2 halves · ÷ 1/2 doubles</Eq>],
      ['So use it to check: 5 ÷ 1/3 must be more than 5, and 5 ÷ 3 must be less.', <Word key="e">use it to check</Word>],
    ], { ask: ['Is 8 ÷ 1/4 more or less than 8?', 'And 8 ÷ 4?'] }),
  ],
  'tb6-c1-fxf': [
    tw('ff-tw', 'Two ways to divide fractions', 'Work out 3/4 ÷ 3/8.',
      ['Same denominator', [<Eq key="a1">3/4 = 6/8</Eq>, <Eq key="a2">6 eighths ÷ 3 eighths</Eq>, <Eq key="a3">= 2</Eq>]],
      ['Multiply by the reciprocal', [<Eq key="b1">3/4 × 8/3</Eq>, <Eq key="b2">= 24/12 = 2</Eq>, <Cap key="b3">Works for any pair.</Cap>]],
      'Making the denominators the same shows *why* the answer is what it is, and is quicker when the fractions are related. The reciprocal method always works, so use it for the rest.'),
  ],
  'tb6-c2-ratio': [
    exReal('ra-real', 'Ratios you meet', [
      ['Recipes scale by ratio: 1 part rice to 2 parts water, whatever the pot.', <UnitBars key="a" rows={[{ name: 'rice', units: 1 }, { name: 'water', units: 2, tone: 1 }]} />],
      ['Maps use them: 1 : 50 000 means 1 cm on the map is 50 000 cm on the ground.', <Eq key="b">1 cm : 500 m</Eq>],
      ['Mixing paint, concrete or juice: get the ratio right and any amount works.', <Word key="c">1 part to 4 parts</Word>],
      ['A screen is 16 : 9 whether it is a phone or a cinema.', <Eq key="d">16 : 9</Eq>],
      ['That is why ratio is useful: it describes a *relationship*, not an amount.', <Word key="e" colour="#3d7be0">a relationship, not an amount</Word>],
    ], { scene: 'kitchen', ask: ['If you doubled the rice, what happens to the water?'] }),
  ],
  'tb6-c2-word': [
    tw('rw-tw', 'Two ways to share in a ratio', 'Share $64 between two people in the ratio 3 : 5.',
      ['Find one unit', [<Eq key="a1">8 units = $64</Eq>, <Eq key="a2">1 unit = $8</Eq>, <Eq key="a3">$24 and $40</Eq>]],
      ['Use fractions of the total', [<Eq key="b1">3/8 × $64 = $24</Eq>, <Eq key="b2">5/8 × $64 = $40</Eq>, <Cap key="b3">Straight to each share.</Cap>]],
      'The unit method is the one to write out: it works whether you are given the total, the difference or one share. The fraction method is quicker when the total is given, and is a good check.'),
  ],
  'tb6-c5-area': [
    exWhy('ca-why', 'Why area uses r × r and perimeter does not', [
      ['Circumference is a *length*, so its answer is in cm. Area is a *covering*, so cm².', <Eq key="a">cm against cm²</Eq>],
      ['Two lengths multiplied give a square unit, which is why area needs r *twice*.', <Word key="b" colour="#3d7be0">two lengths → cm²</Word>],
      ['So *2 × π × r* can never be an area, and *π × r × r* can never be a length.', <Col key="c"><Eq size={0.85}>C = 2πr → cm</Eq><Eq size={0.85}>A = πr² → cm²</Eq></Col>],
      ['Use the unit to pick the formula: asked for cm², you need r twice.', <Word key="d">let the unit choose the formula</Word>],
      ['Double the radius and the circumference doubles, but the area becomes *four times* as big.', <Eq key="e">r × 2 → A × 4</Eq>],
    ], { ask: ['Which formula gives cm²?', 'If the radius doubles, what happens to the area?'] }),
  ],
  'tb6-c7-word': [
    tw('aw-tw', 'Two ways to the extra score', 'An average of 80 over 4 tests becomes 82 over 5. Find the fifth score.',
      ['Totals', [<Eq key="a1">80 × 4 = 320</Eq>, <Eq key="a2">82 × 5 = 410</Eq>, <Eq key="a3">410 − 320 = 90</Eq>]],
      ['Lifting the average', [<Eq key="b1">5 tests lifted by 2</Eq>, <Eq key="b2">= 10 extra marks</Eq>, <Eq key="b3">82 + 10 = 90</Eq>]],
      'The totals method always works and is the one to write down. The lifting argument is quick and shows what is really happening: the new score has to cover its own average and raise all the others.'),
  ],
}
