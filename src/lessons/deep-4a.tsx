import type { SlideDef } from './decks'
import { Col, Eq, exReal, exWhy, tw } from './teach'
import { Table, Vert, Word } from './teach-vis'
import { FracStrip, PVChart, PVDiscs } from './p4'

const BLUE = '#3d7be0'
const GREEN = '#45b864'
const RED = '#e8423f'

/** "Why it works", "Where we see it" and "Two ways" slides for Textbook 4A, by section deck. */
export const DEEP_4A: Record<string, SlideDef[]> = {
  'tb4a-c1-count': [
    exReal('c-real', 'Numbers this big in real life', [
      ['A town of fifty thousand people, a stadium of eighty thousand seats.', <Word key="a">towns · stadiums · crowds</Word>],
      ['Distances a car has driven, money a school raises, words in a book.', <PVDiscs key="b" n="45000" size={0.7} />],
      ['Populations are the classic use, and the one you will meet in tables and graphs.', <Table key="c" head={['town', 'people']} rows={[['Riverbend', '34 256'], ['Hilltop', '80 040']]} />],
      ['At this size nobody counts. Everything is grouped, and the grouping is what the digits show.', <PVChart key="d" n="34256" />],
      ['Reading and comparing numbers like these is a genuine everyday skill.', <Word key="e" colour="#3d7be0">read · compare · round</Word>],
    ], { scene: 'market', ask: ['Where have you seen a number in the tens of thousands?'] }),
  ],
  'tb4a-c1-r1000': [
    exReal('r1k-real', 'Where rounding is used', [
      ['A crowd of 27 499 is reported as “about 27 000”, because nobody needs the exact figure.', <Word key="a">about 27 000 people</Word>],
      ['Prices, populations, distances and times are all rounded when the exact number does not matter.', <Table key="b" head={['exact', 'reported']} rows={[['$4879', 'about $5000'], ['27 499 people', 'about 27 000']]} />],
      ['Rounding also *checks* arithmetic: if you expect about 8000 and get 893, something has gone wrong.', <Eq key="c">≈ 8000, not 893</Eq>],
      ['Shoppers do this at the till, adding roughly in their heads to see if the total looks right.', <Eq key="d">$5 + $3 ≈ $8</Eq>],
      ['So estimation is not laziness. It is how you catch mistakes.', <Word key="e" colour="#3d7be0">estimate to check</Word>],
    ], { scene: 'market', ask: ['When would you want an exact number, and when is “about” enough?'] }),
  ],
  'tb4a-c3-mul2': [
    tw('m2-tw', 'Two ways to multiply 46 × 23', '46 × 23 = ?',
      ['Columns, two rows', [<Eq key="a1">46 × 3 = 138</Eq>, <Eq key="a2">46 × 20 = 920</Eq>, <Eq key="a3">138 + 920 = 1058</Eq>], <Vert key="as" rows={['138', '920']} op="+" ans="1058" size={0.8} />],
      ['Split both numbers', [<Eq key="b1">40 × 20 = 800</Eq>, <Eq key="b2">40 × 3 = 120</Eq>, <Eq key="b3">6 × 20 = 120</Eq>, <Eq key="b4">6 × 3 = 18</Eq>, <Eq key="b5">800 + 120 + 120 + 18 = 1058</Eq>]],
      'The column method is quicker and is the one to master. Splitting both numbers takes longer but shows exactly where the two rows come from, so it is worth doing once to see why the method works.'),
  ],
  'tb4a-c6-addsub': [
    exWhy('as-why', 'Why we cannot just add the numbers', [
      ['1/2 + 1/3 = 2/5 looks tidy, but 2/5 is *less* than 1/2.', <Col key="a"><FracStrip f={[1, 2]} /><FracStrip f={[2, 5]} colour={RED} /></Col>],
      ['Adding something cannot make the answer smaller, so it must be wrong.', <Word key="b" colour="#e8423f">adding made it smaller?</Word>],
      ['The trouble is that the bottom numbers name *different-sized* parts. Adding them adds the names, not the amounts.', <Col key="c"><FracStrip f={[1, 2]} /><FracStrip f={[1, 3]} colour={BLUE} /></Col>],
      ['Rename to sixths and the parts are the same size, so counting them works: 3/6 + 2/6 = 5/6.', <FracStrip key="d" f={[5, 6]} colour={GREEN} />],
      ['So the renaming is not a rule to remember. It is the step that makes adding mean anything at all.', <Eq key="e">5/6 &gt; 1/2 ✓</Eq>],
    ], { ask: ['How can you tell straight away that 2/5 is wrong?'] }),
  ],
  'tb4a-c6-word2': [
    tw('sw-tw', 'Two ways to find what is left', 'Yuna had $60 and spent 2/5 of it. How much is left?',
      ['Find the part spent, then subtract', [<Eq key="a1">2/5 of $60 = $24</Eq>, <Eq key="a2">$60 − $24 = $36</Eq>]],
      ['Find the fraction left, then take it', [<Eq key="b1">1 − 2/5 = 3/5</Eq>, <Eq key="b2">3/5 of $60 = $36</Eq>]],
      'Both are correct. Finding the fraction left is one step shorter and is the one to reach for, especially in two-part questions. Finding the part spent is better when the question also asks what was spent.'),
  ],
}
