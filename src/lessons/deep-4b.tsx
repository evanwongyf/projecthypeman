import type { SlideDef } from './decks'
import { Cap, Eq, exReal, exWhy, tw } from './teach'
import { Word } from './teach-vis'
import { HundredGrid, PieChart } from './p4b'

const PIE = { title: 'How 40 pupils come to school', slices: [{ name: 'bus', v: 20 }, { name: 'car', v: 10 }, { name: 'walk', v: 5 }, { name: 'MRT', v: 5 }] }

/** "Why it works", "Where we see it" and "Two ways" slides for Textbook 4B, by section deck. */
export const DEEP_4B: Record<string, SlideDef[]> = {
  'tb4b-c9-tenths': [
    exReal('t-real', 'Decimals you already use', [
      ['Money is decimals: $2.50 is 2 dollars and 5 tenths of a dollar.', <Eq key="a">$2.50 = 2 1/2 dollars</Eq>],
      ['So is measuring: 1.5 m is 1 metre and 5 tenths of a metre, which is 1 m 50 cm.', <Eq key="b">1.5 m = 1 m 50 cm</Eq>],
      ['Race times, body temperature, rainfall and petrol are all written with a point.', <Word key="c">11.4 s · 37.2 °C · 1.5 ℓ</Word>],
      ['A decimal is just a fraction written to fit the place-value table, which makes it easy to calculate with.', <HundredGrid key="d" shaded={25} />],
      ['That is why decimals are everywhere: they add and subtract in columns, as whole numbers do.', <Word key="e" colour="#3d7be0">fractions that fit the columns</Word>],
    ], { scene: 'market', ask: ['Where have you used a decimal today without calling it one?'] }),
  ],
  'tb4b-c10-word2': [
    tw('dw2-tw', 'Two ways to work in money or metres', '3 books cost $7.85 each. What is the total?',
      ['Work in dollars', [<Eq key="a1">$7.85 × 3</Eq>, <Eq key="a2">= $23.55</Eq>, <Cap key="a3">Multiply, then place the point.</Cap>]],
      ['Work in cents', [<Eq key="b1">785¢ × 3 = 2355¢</Eq>, <Eq key="b2">2355¢ = $23.55</Eq>, <Cap key="b3">Whole numbers all the way.</Cap>]],
      'Working in the decimal is quicker and is what you will be asked for. Changing to the smaller unit uses only whole numbers, so it is a good check, and it shows why counting decimal places works.'),
  ],
  'tb4b-c11-pie': [
    exWhy('pc-why', 'Why the total must be given', [
      ['Two pie charts can look identical and stand for very different numbers.', <PieChart key="a" {...PIE} label="fraction" />],
      ['A half is a half whether the class has 40 pupils or 400.', <Eq key="b">1/2 of 40 = 20 · 1/2 of 400 = 200</Eq>],
      ['So a pie chart alone tells you the *shares*, never the amounts.', <Word key="c" colour="#e8423f">shares only</Word>],
      ['To find how many, you need the total, and then it is “fraction of the total”.', <Eq key="d">fraction × total</Eq>],
      ['That is why every pie-chart question tells you the total somewhere. Look for it first.', <Word key="e">find the total first</Word>],
    ], { ask: ['Could this chart describe a school of 400? What would change?'] }),
  ],
}
