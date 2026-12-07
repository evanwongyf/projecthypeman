import type { SlideDef } from './decks'
import { Cap, Col, Eq, exReal, exWhy, tw } from './teach'
import { B10, Groups, NLine, PV, Table, Things, Vert, Word } from './teach-vis'
import { BarModel } from './p2'
import { BarGraph } from './p3'
import { CashRow } from './b1b'

const TH = ['Thousands', 'Hundreds', 'Tens', 'Ones']
const BLUE = '#3d7be0'

/** "Why it works", "Where we see it" and "Two ways" slides for Textbook 3A, by section deck. */
export const DEEP_3A: Record<string, SlideDef[]> = {
  'tb3a-c1-count': [
    exReal('c-real', 'Where thousands turn up', [
      ['A packet of paper holds 500 sheets. Two packets are a thousand.', <Things key="a" n={10} sprite="book" cols={5} />],
      ['A stadium holds a few thousand people, a school a thousand pupils, a book a few hundred pages.', <Word key="b">stadium · school · library</Word>],
      ['Money reaches thousands quickly: a bicycle, a fridge, a term of school fees.', <CashRow key="c" cs={[1000, 1000, 1000]} />],
      ['Nobody counts these one by one. We group in thousands for the same reason we group in tens.', <B10 key="d" th={2} h={3} size={0.5} />],
      ['So a 4-digit number can be read at a glance: the digits name the groups already.', <PV key="e" heads={TH} digits={[2, 3, 0, 0]} values={['2000', '300', '0', '0']} size={0.75} />],
    ], { scene: 'class', ask: ['Where have you seen a number in the thousands this week?'] }),
  ],
  'tb3a-c1-thto': [
    exWhy('p-why', 'Why zero is the hardest-working digit', [
      ['Zero means *none of these*, but it is not nothing: it holds the place open.', <PV key="a" heads={TH} digits={[5, 0, 3, 0]} size={0.8} hi={1} />],
      ['Take the zeros out of 5030 and you get 53. Every digit has slid three places to the right.', <Eq key="b">5030 → 53?</Eq>],
      ['So the zero is what keeps the 5 worth five thousand instead of fifty.', <PV key="c" heads={TH} digits={[5, 0, 3, 0]} values={['5000', '0', '30', '0']} size={0.75} />],
      ['That is why we never leave a gap: a gap says nothing, but a zero says *this place is empty*.', <Word key="d" colour="#e8423f">no gaps, write the 0</Word>],
      ['Only at the *front* is a zero left out: we write 462, not 0462.', <Eq key="e">0462 = 462</Eq>],
    ], { ask: ['Why can we drop the zero in 0462 but not in 4062?'] }),
  ],
  'tb3a-c1-compare': [
    tw('cp-tw', 'Two ways to order a list', 'Order from the greatest: 5420, 5042, 5402.',
      ['Compare place by place', [<Cap key="a1">All have 5 thousands.</Cap>, <Cap key="a2">Hundreds: 4, 0, 4.</Cap>, <Cap key="a3">5042 is smallest; then tens decide the other two.</Cap>, <Eq key="a4">5420, 5402, 5042</Eq>]],
      ['Line them up in columns', [<Cap key="b1">Write them one under the other.</Cap>, <Cap key="b2">Scan down each column from the left.</Cap>, <Eq key="b3">5420, 5402, 5042</Eq>], <Table key="bs" head={['Th', 'H', 'T', 'O']} rows={[[5, 4, 2, 0], [5, 0, 4, 2], [5, 4, 0, 2]]} />],
      'Comparing place by place is the method to hold in your head. Writing them in columns is worth the extra moment when the numbers use the same digits, which is exactly when mistakes happen.'),
  ],
  'tb3a-c2-add': [
    tw('ad-tw', 'Two ways to add 1998 + 2456', '1998 + 2456 = ?',
      ['Columns', [<Cap key="a1">Line up and add, renaming twice.</Cap>, <Eq key="a2">= 4454</Eq>], <Vert key="as" rows={['1998', '2456']} op="+" carry="111 " ans="4454" size={0.8} />],
      ['Round and adjust', [<Eq key="b1">1998 + 2456 = 2000 + 2456 − 2</Eq>, <Eq key="b2">= 4456 − 2</Eq>, <Eq key="b3">= 4454</Eq>]],
      'Columns always work and are the method to master. Rounding and adjusting is far quicker when a number is just under a round one, like 1998, 495 or 2999: add the easy number, then give back what you added too much.',
      { ask: ['Which numbers make rounding and adjusting worth doing?'] }),
  ],
  'tb3a-c2-sub': [
    tw('sb-tw', 'Two ways to do 6000 − 2345', '6000 − 2345 = ?',
      ['Rename across the zeros', [<Cap key="a1">Rename thousand → hundreds → tens → ones.</Cap>, <Eq key="a2">= 3655</Eq>], <Vert key="as" rows={['6000', '2345']} op="−" over={['5', '9', '9', '10']} strike="xxxx" ans="3655" size={0.8} />],
      ['Count up from 2345', [<Eq key="b1">2345 → 2350 is 5</Eq>, <Eq key="b2">2350 → 3000 is 650</Eq>, <Eq key="b3">3000 → 6000 is 3000</Eq>, <Eq key="b4">5 + 650 + 3000 = 3655</Eq>], <NLine key="bs" from={2000} to={6000} step={1000} jumps={[{ from: 2345, to: 3000 }, { from: 3000, to: 6000 }]} />],
      'Renaming is the written method and must be secure. Counting up avoids the chain of exchanges altogether, so it is the better choice in your head and a good independent check on paper.'),
  ],
  'tb3a-c2-mental': [
    exWhy('mn-why', 'Why adjusting works', [
      ['39 is 40 − 1. So adding 39 is adding 40 and then taking 1 back.', <Eq key="a">39 = 40 − 1</Eq>],
      ['46 + 39 = 46 + 40 − 1. Nothing has changed, only the order of the easy steps.', <NLine key="b" from={40} to={90} step={10} jumps={[{ from: 46, to: 86, text: '+40' }, { from: 86, to: 85, text: '−1' }]} />],
      ['*Subtracting* is where care is needed. 72 − 29: taking 30 takes 1 *too much*, so we give it back.', <Eq key="c">72 − 29 = 72 − 30 + 1</Eq>],
      ['Think of it with money: paying $30 for a $29 item means getting $1 change.', <Eq key="d">pay $30, get $1 back</Eq>],
      ['So ask yourself: was the easy number *bigger* or *smaller* than the real one? Then fix it that way.', <Word key="e" colour="#e8423f">which way do I fix it?</Word>],
    ], { ask: ['Why do we add 1 back when subtracting 29 as 30?'] }),
  ],
  'tb3a-c3-sub': [
    tw('ms-tw', 'Two ways to find change from $20', 'A meal costs $13.65. You pay with $20. What is the change?',
      ['Subtract in columns', [<Cap key="a1">Write $20 as $20.00 and rename.</Cap>, <Eq key="a2">= $6.35</Eq>], <Vert key="as" rows={['20.00', '13.65']} op="−" ans=" 6.35" size={0.8} />],
      ['Count up to the next dollar, then on', [<Eq key="b1">$13.65 → $14 is 35¢</Eq>, <Eq key="b2">$14 → $20 is $6</Eq>, <Eq key="b3">$6 and 35¢ = $6.35</Eq>]],
      'Counting up is quicker, needs no renaming, and matches how change is actually handed over. Columns are better when the question demands written working, and they are a good second opinion.'),
  ],
  'tb3a-c4-word': [
    exWhy('u-why', 'Why “times as many” is not “more than”', [
      ['“3 *more* than 9” means start at 9 and add 3: it gives 12.', <Eq key="a">9 + 3 = 12</Eq>],
      ['“3 *times as many* as 9” means three lots of 9: it gives 27.', <Groups key="b" g={3} each={9} size={0.5} />],
      ['In bars, “more than” adds a short extra piece. “Times as many” makes *whole extra units*.', <BarModel key="c" rows={[{ name: 'more', parts: [{ v: 9, label: '9' }, { v: 3, label: '3', tone: 2 }] }, { name: 'times', parts: [{ v: 9, label: '9' }, { v: 9, label: '9', tone: 1 }, { v: 9, label: '9', tone: 1 }] }]} />],
      ['So the two phrases need different drawings, and different operations.', <Col key="d"><Eq size={0.8}>more than → +</Eq><Eq size={0.8}>times as many → ×</Eq></Col>],
      ['Read those words slowly. They are small words that change the whole problem.', <Word key="e" colour="#e8423f">read the words</Word>],
    ], { ask: ['What is 4 more than 20? What is 4 times as many as 20?'] }),
  ],
  'tb3a-c5-rem': [
    exReal('r-real', 'What the remainder means', [
      ['The sum is the same, but what to *do* with the remainder depends on the story.', <Eq key="a">30 ÷ 4 = 7 R 2</Eq>],
      ['Cars for 30 children, 4 to a car: the 2 left still need a car, so *8* cars.', <Word key="b" colour="#e8423f">round up: 8 cars</Word>],
      ['Boxes filled with 4 eggs from 30 eggs: only *7* boxes are full, and 2 eggs are over.', <Word key="c">7 full boxes</Word>],
      ['Sweets shared among 4 children: *7* each, and 2 left in the bag.', <Groups key="d" g={4} each={7} extra={2} size={0.4} sprite="sweet" />],
      ['So always read the question again after dividing, and ask what happens to the leftovers.', <Word key="e" colour="#3d7be0">what happens to the rest?</Word>],
    ], { scene: 'rail', notes: ['Give the class one division and three stories, as above, and let them see one sum give three different answers. This is the heart of remainder problems.'], ask: ['Which stories need an extra one? Which ignore the leftovers?'] }),
  ],
  'tb3a-c7-bars': [
    exReal('bg-real', 'Why a graph, not a list?', [
      ['The same numbers as a list: Nora 12, Owen 8, Aisha 15, Yuna 10.', <Table key="a" head={['pupil', 'books']} rows={[['Nora', 12], ['Owen', 8], ['Aisha', 15], ['Yuna', 10]]} />],
      ['The list is exact, but you must read every row to find the biggest.', <Word key="b">read · compare · remember</Word>],
      ['The graph shows the biggest and the smallest *at a glance*, before you read any number.', <BarGraph key="c" title="Books read" cats={['Nora', 'Owen', 'Aisha', 'Yuna']} series={[{ name: 'books', colour: BLUE, values: [12, 8, 15, 10] }]} step={5} axis="Books" catAxis="Pupil" />],
      ['That is what graphs are for: comparing quickly. The exact numbers still come from the scale.', <Word key="d" colour="#3d7be0">shape first, numbers second</Word>],
      ['Newspapers, weather reports and school notices all use them for the same reason.', <Word key="e">a picture of the numbers</Word>],
    ], { scene: 'class', ask: ['When would a list be better than a graph?'] }),
  ],
}
