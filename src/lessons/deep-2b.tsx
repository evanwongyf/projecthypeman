import type { SlideDef } from './decks'
import { Cap, Col, Eq, Row, exReal, exWhy, tw } from './teach'
import { FBar, FCircle, NLine, PicGraph, Table, Things, Word } from './teach-vis'
import { BarModel, Container, Solid } from './p2'

/** Tally marks for n: bundles of five, the fifth line crossing the four. */

/** "Why it works", "Where we see it" and "Two ways" slides for Textbook 2B, by section deck. */
export const DEEP_2B: Record<string, SlideDef[]> = {
  'tb2b-c8-word': [
    exReal('w-real', 'Where this comes up', [
      ['Shops ask both questions all day: how many more red shirts than blue, and how many shirts in all.', <Table key="a" head={['', 'red', 'blue']} rows={[['shirts', 316, 248]]} />],
      ['Sports do too: how many more points did we win by, and how many points were scored in the whole match?', <Eq key="b">difference · total</Eq>],
      ['The two questions need *different* sums from the *same* two numbers.', <BarModel key="c" rows={[{ parts: [{ v: 316, label: '316' }] }, { parts: [{ v: 248, label: '248', tone: 1 }] }]} />],
      ['So the skill is not the sum. It is *deciding which sum* the words are asking for.', <Word key="d" colour="#3d7be0">more → subtract · altogether → add</Word>],
      ['When you are unsure, put your finger on the drawing. The picture decides for you.', <Word key="e">point at the picture</Word>],
    ], { scene: 'market', notes: ['Collect the words that signal each operation from the class and keep the list on the board all term: more, fewer, left, altogether, in all, in total.'], ask: ['What words tell you to subtract? What words tell you to add?'] }),
    tw('w-tw', 'Two ways to find the difference', '352 cactus pots and 187 fern pots. How many more cactus pots?',
      ['Subtract', [<Eq key="a1">352 − 187 = 165</Eq>, <Cap key="a2">Take the smaller number away from the bigger one.</Cap>], <BarModel key="as" rows={[{ parts: [{ v: 187, label: '187' }, { v: 165, label: '?', tone: 3 }] }]} total={{ v: 352 }} />],
      ['Count on', [<Eq key="b1">187 + 13 = 200</Eq>, <Eq key="b2">200 + 152 = 352</Eq>, <Eq key="b3">13 + 152 = 165</Eq>], <NLine key="bs" from={180} to={360} step={20} jumps={[{ from: 187, to: 200 }, { from: 200, to: 352 }]} />],
      'Subtracting is quicker when the numbers are far apart. Counting on is easier when they are close, or when the first number is nearly a hundred.',
      { notes: ['Counting on turns a hard renaming subtraction into two easy additions. Children who find renaming shaky can use it honestly, not as a dodge.'] }),
  ],
  'tb2b-c8-more': [
    exWhy('m-why', 'Why one drawing is enough', [
      ['Each step changes the drawing a little, instead of starting a new one.', <BarModel key="a" rows={[{ parts: [{ v: 245, label: '245' }, { v: 318, label: '318', tone: 1 }] }]} total={{ v: '?' }} />],
      ['Step 1 fills in the *total* of the bar: 563.', <BarModel key="b" rows={[{ parts: [{ v: 245, label: '245' }, { v: 318, label: '318', tone: 1 }] }]} total={{ v: 563 }} />],
      ['Step 2 splits the *same* bar into the part sold and the part left.', <BarModel key="c" rows={[{ parts: [{ v: 190, label: '190 sold', tone: 2 }, { v: 373, label: '? left', tone: 3 }] }]} total={{ v: 563 }} />],
      ['The bar is the whole story in one picture, so nothing gets forgotten halfway through.', <Word key="d">one story · one bar</Word>],
      ['That is why we draw before we calculate, not after.', <Word key="e" colour="#3d7be0">draw first</Word>],
    ], { notes: ['Model the redrawing on the board so children see the same bar being re-labelled, not a second bar appearing.'] }),
    tw('m-tw', 'Two ways to do two steps', 'Arjun had 500 beads. He used 160 on Monday and 215 on Tuesday. How many are left?',
      ['Add the parts, then subtract once', [<Eq key="a1">160 + 215 = 375</Eq>, <Eq key="a2">500 − 375 = 125</Eq>], <BarModel key="as" rows={[{ parts: [{ v: 375, label: '375 used', tone: 2 }, { v: 125, label: '?', tone: 3 }] }]} total={{ v: 500 }} />],
      ['Subtract one at a time', [<Eq key="b1">500 − 160 = 340</Eq>, <Eq key="b2">340 − 215 = 125</Eq>], <NLine key="bs" from={100} to={520} step={100} jumps={[{ from: 500, to: 340 }, { from: 340, to: 125 }]} />],
      'Both are right, and both are two steps. Adding first is quicker to check. Subtracting one at a time matches the story as it happened, which helps when the story keeps going.',
      { ask: ['Which way would you choose if a third day was added to the story?'] }),
  ],
  'tb2b-c10-dc': [
    exReal('dc-real', 'Money at the shop', [
      ['Every price tag you have ever seen uses this writing: two digits after the dot, always.', <Table key="a" head={['item', 'price']} rows={[['bun', '$1.20'], ['milk', '$2.05'], ['sticker', '$0.40']]} />],
      ['That is why $0.40 and $4.00 look alike but are very different. One is a sticker, the other is lunch.', <Col key="b"><Eq>$0.40 = 40¢</Eq><Eq>$4.00 = 400¢</Eq></Col>],
      ['Receipts, bus fares, pocket money, savings books: all written in dollars and cents.', <Word key="c">prices · fares · savings</Word>],
      ['Reading money carefully is a real-life skill. A misplaced dot costs real money.', <Word key="d" colour="#e8423f">watch the dot</Word>],
      ['So say the amount aloud before you write it: “two dollars and five cents”.', <Eq key="e">$2.05</Eq>],
    ], { scene: 'market', notes: ['Bring in real supermarket price tags or a receipt. Ask the class to read the amounts aloud in full words.'], ask: ['Which is more, $0.95 or $9.50? How do you know?'] }),
  ],
  'tb2b-c10-convert': [
    tw('cv-tw', 'Two ways to change cents to dollars', 'Write 745¢ in dollars and cents.',
      ['Take out the hundreds', [<Eq key="a1">700¢ = $7</Eq>, <Eq key="a2">45¢ left</Eq>, <Eq key="a3">$7.45</Eq>]],
      ['Split at the last two digits', [<Eq key="b1">7 | 45</Eq>, <Cap key="b2">The last two digits are the cents.</Cap>, <Eq key="b3">$7.45</Eq>]],
      'The splitting trick is faster, but it only makes sense once you know why: the last two digits are the cents that did not make a whole dollar. Use the hundreds method when a zero appears, as in 705¢.'),
  ],
  'tb2b-c10-compare': [
    tw('mc-tw', 'Two ways to compare two prices', 'Which is more, $6.70 or $7.06?',
      ['Compare place by place', [<Eq key="a1">6 dollars vs 7 dollars</Eq>, <Cap key="a2">7 &gt; 6, so stop there.</Cap>, <Eq key="a3">$7.06 is more</Eq>]],
      ['Change both to cents', [<Eq key="b1">$6.70 = 670¢</Eq>, <Eq key="b2">$7.06 = 706¢</Eq>, <Eq key="b3">706 &gt; 670</Eq>]],
      'Comparing the dollars is faster, and it is the method to practise. Changing to cents is a good way to settle an argument, or to check yourself when the two prices look very alike.'),
  ],
  'tb2b-c10-wordas': [
    tw('mas-tw', 'Two ways to work out change', 'A book costs $6.50. You pay with $10. What is your change?',
      ['Subtract', [<Eq key="a1">$10.00 − $6.50</Eq>, <Eq key="a2">= $3.50</Eq>, <Cap key="a3">Renaming across the dot.</Cap>]],
      ['Count up to the next dollar, then on', [<Eq key="b1">$6.50 → $7 is 50¢</Eq>, <Eq key="b2">$7 → $10 is $3</Eq>, <Eq key="b3">$3 and 50¢ = $3.50</Eq>]],
      'Counting up is easier in your head and is how change is handed over in a shop. Subtracting in columns is better when the numbers are awkward or when you want written working.'),
  ],
  'tb2b-c10-wordmd': [
    exReal('mmd-real', 'Buying for the class', [
      ['A teacher buying 30 exercise books does not add $1.20 thirty times.', <Things key="a" n={12} sprite="book" cols={6} />],
      ['Multiplying is how every shop bill, every bus fare for a group and every party plan is worked out.', <Eq key="b">30 × $1.20</Eq>],
      ['Dividing is how a bill is split fairly between friends, or a prize shared between a team.', <BarModel key="c" unit="$" rows={[{ parts: [{ v: 5, label: '?' }, { v: 5, label: '?' }, { v: 5, label: '?' }, { v: 5, label: '?' }] }]} total={{ v: '$20' }} />],
      ['It is also how you work out whether your money is enough *before* you reach the counter.', <Word key="d">plan before you pay</Word>],
      ['That is real arithmetic: not because a page asks, but because you want to know.', <Word key="e" colour="#3d7be0">worth knowing</Word>],
    ], { scene: 'class', ask: ['What would 4 drinks at $2 each cost? Could you pay with a $5 note?'] }),
  ],
  'tb2b-c11-hq': [
    exWhy('hq-why', 'Why more parts means smaller parts', [
      ['The whole never changes. Only the number of cuts does.', <FBar key="a" d={1} shade={1} w={20} />],
      ['Cut it in 2: each piece is quite big.', <FBar key="b" d={2} shade={1} w={20} />],
      ['Cut it in 4: the same whole, now shared out among more pieces, so each is smaller.', <FBar key="c" d={4} shade={1} w={20} />],
      ['Cut it in 8: smaller again. The bottom number counts the *sharers*, and more sharers always means less each.', <FBar key="d" d={8} shade={1} w={20} />],
      ['So 1/2 > 1/4 > 1/8, even though 2 < 4 < 8. That surprise is worth remembering.', <Eq key="e">1/2 &gt; 1/4 &gt; 1/8</Eq>],
    ], { notes: ['Share one biscuit between 2 children, then between 4. The complaint from the class is the explanation.'], ask: ['Would you rather have a half of a cake or a sixth of it? Why?'] }),
    exReal('hq-real', 'Halves and quarters around us', [
      ['Half an hour, a quarter of an hour: the clock face is cut into equal parts.', <Word key="a">30 min · 15 min</Word>],
      ['Half a sandwich, a quarter of a pizza, half a glass of juice.', <FCircle key="b" d={4} shade={1} size={1.2} />],
      ['Sharing fairly at home is fractions, whether anyone says the word or not.', <FBar key="c" d={2} shade={1} w={16} />],
      ['When a piece is unfairly cut, everyone notices at once. Children already know what equal means.', <Word key="d" colour="#e8423f">that is not fair!</Word>],
      ['Mathematics only gives the feeling a name and a way of writing it down.', <Eq key="e">1/4</Eq>],
    ], { scene: 'kitchen', ask: ['Where have you shared something into equal parts this week?'] }),
  ],
  'tb2b-c11-compare': [
    tw('fc-tw', 'Two ways to decide which is bigger', 'Which is bigger, 2/3 or 2/5?',
      ['Think about the size of one piece', [<Cap key="a1">Thirds are bigger pieces than fifths.</Cap>, <Cap key="a2">Two of a bigger piece is more.</Cap>, <Eq key="a3">2/3 &gt; 2/5</Eq>], <FBar key="as" d={3} shade={2} w={18} />],
      ['Draw two bars of the same length', [<Cap key="b1">Draw and shade both.</Cap>, <Cap key="b2">Look at which shaded part is longer.</Cap>, <Eq key="b3">2/3 &gt; 2/5</Eq>], <FBar key="bs" d={5} shade={2} w={18} colour="#3d7be0" />],
      'Reasoning about piece size is quicker, and it is the thinking we want. Drawing is the way to settle it when the fractions are close, or to convince someone who disagrees.'),
  ],
  'tb2b-c11-addsub': [
    exWhy('fas-why', 'Why the bottom number does not change', [
      ['The denominator tells you *what size the pieces are*.', <FBar key="a" d={5} shade={0} label />],
      ['When we add 1/5 and 2/5, we do not cut anything new. The pieces are the same as before.', <FBar key="b" d={5} shade={3} />],
      ['Only the *number of pieces* has changed, so only the top number changes.', <Eq key="c">1 + 2 = 3 fifths</Eq>],
      ['If the bottom changed too, the pieces would have changed size, which nobody did.', <Word key="d" colour="#e8423f">3/10 would be smaller pieces!</Word>],
      ['That is why 1/5 + 2/5 = 3/5 and never 3/10.', <Eq key="e">1/5 + 2/5 = 3/5</Eq>],
    ], { notes: ['Hold up five equal strips. Add two to one and ask whether the strips got thinner. They did not, so the denominator cannot change.'] }),
  ],
  'tb2b-c12-volume': [
    exReal('v-real', 'Volume at home', [
      ['Cartons of milk, bottles of water, tins of paint, petrol in a car: all sold by volume.', <Container key="a" v={{ name: 'carton', shape: 'tank', fill: 0.8 }} size={5} />],
      ['Recipes measure in cups and spoons, which are units of volume chosen for the kitchen.', <Word key="b">2 cups of rice</Word>],
      ['A fish tank, a watering can, a swimming pool: the same idea at very different sizes.', <Table key="c" head={['thing', 'about']} rows={[['watering can', '5 ℓ'], ['fish tank', '40 ℓ'], ['pool', '50 000 ℓ']]} />],
      ['Nobody counts the drops. We choose a sensible unit for the size of the job.', <Word key="d" colour="#3d7be0">choose a sensible unit</Word>],
      ['That is why a medicine spoon, a cup and a litre bottle all exist.', <Row key="e"><Container v={{ name: 'spoon', shape: 'flask', fill: 0.4 }} size={4} /><Container v={{ name: 'bottle', shape: 'tank', fill: 0.9 }} size={5} /></Row>],
    ], { scene: 'kitchen', ask: ['What in your kitchen is measured in litres? What is measured in spoons?'] }),
  ],
  'tb2b-c13-making': [
    exReal('pg-real', 'Graphs that tell you something', [
      ['A graph is worth drawing only if it answers a question somebody actually asked.', <Word key="a">Which fruit should the shop order most of?</Word>],
      ['Favourite fruit in our class, birds seen in the park, books read this month.', <PicGraph key="b" title="Books read" rows={[['Mon', 10], ['Tue', 6], ['Wed', 14]]} icon="book" per={2} unit="book" />],
      ['The picture makes the comparison instant: the longest row wins, with no counting at all.', <Word key="c" colour="#3d7be0">longest row wins</Word>],
      ['But the exact numbers still need the key, so both parts matter.', <Eq key="d">pictures × key = how many</Eq>],
      ['Collect, count, draw, then *say what it tells you*. That last step is the point of a graph.', <Word key="e">so what does it show?</Word>],
    ], { scene: 'class', notes: ['Collect a real set of class data this week and let the children choose the key. A key that makes a row 30 pictures long teaches its own lesson.'], ask: ['What question could this graph answer?', 'What key would you choose, and why?'] }),
  ],
  'tb2b-c14-patterns': [
    tw('sp-tw', 'Two ways to find what comes next', 'square, circle, circle, square, circle, circle, square, ?',
      ['Find the core and repeat it', [<Cap key="a1">Core: square, circle, circle.</Cap>, <Cap key="a2">After a square come two circles.</Cap>, <Eq key="a3">circle</Eq>]],
      ['Count the positions in threes', [<Cap key="b1">The core is 3 long.</Cap>, <Cap key="b2">Squares sit at places 1, 4, 7.</Cap>, <Eq key="b3">place 8 is a circle</Eq>]],
      'Finding the core is the everyday way. Counting positions is better for a question like “what is the 20th shape?”, where repeating the core twenty times would take too long.'),
  ],
  'tb2b-c14-solids': [
    exReal('so-real', 'Solids all around', [
      ['Tins, boxes, balls, funnels, pipes, dice: the five solids are everywhere once you look.', <Row key="a"><Solid kind="cylinder" colour="#45b864" size={4} /><Solid kind="cuboid" colour="#ffcf4a" size={4} /><Solid kind="sphere" colour="#e8423f" size={4} /></Row>],
      ['The shape is chosen for a *reason*. Boxes stack on a shelf and do not roll away.', <Solid key="b" kind="cuboid" colour="#ffcf4a" />],
      ['Tins roll along a ramp and stack on their flat ends, which is handy in a shop.', <Solid key="c" kind="cylinder" colour="#45b864" />],
      ['Balls roll every way, which is exactly what a game needs.', <Solid key="d" kind="sphere" colour="#e8423f" />],
      ['So shape and job go together: that is the real lesson of this chapter.', <Word key="e">shape fits the job</Word>],
    ], { scene: 'toyshop', ask: ['Why are most boxes cuboids and not spheres?', 'Why is a tin a cylinder?'] }),
  ],
}
