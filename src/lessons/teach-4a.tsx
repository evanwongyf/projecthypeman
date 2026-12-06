import type { SlideDef } from './decks'
import { Cap, Col, Eq, Row, chk, ex, exReal, exWhy, rem, tw, wk, wo } from './teach'
import { LDiv, Table, Vert, Word } from './teach-vis'
import { BarModel } from './p2'
import { DataTable, DotRows, DotSet, FracLine, FracStrip, LineGraph, MultChart, PVChart, PVDiscs, Pies, RoundLine } from './p4'
import { AngleOnProtractor, CornerSplit, NamedAngle, Quad } from './p4b'

/** Teaching slides for Textbook 4A. */

const BLUE = '#3d7be0'
const GREEN = '#45b864'
const RED = '#e8423f'
const TEMP = { title: 'Temperature on a school day', cats: ['8 am', '9 am', '10 am', '11 am', '12 pm', '1 pm'], values: [26, 28, 31, 33, 32, 29], step: 2, min: 24, max: 34, axis: 'Temperature (°C)', catAxis: 'Time' }

export const TEACH_4A: Record<string, SlideDef[]> = {
  // ---------------------------------------------------------------- Ch 1: numbers to 100 000
  'tb4a-c1-count': [
    ex('c-tth', 'Counting in ten thousands', [
      ['*10 thousands make 1 ten thousand*: 10 000. One more place, and the same trade as always.', <PVDiscs key="a" n="10000" />],
      ['Count in ten thousands: 10 000, 20 000, 30 000 … 90 000, *100 000*.', <Eq key="b" size={0.8}>10 × 10 000 = 100 000</Eq>],
      ['To count a big set, start with the *biggest discs*: 3 ten thousands, 4 thousands, 2 hundreds, 5 tens, 6 ones.', <PVDiscs key="c" n="34256" size={0.8} />],
      ['Then count on, changing step as the discs change size: 10 000 … 34 000 … 34 200 … *34 256*.', <Eq key="d" size={0.8}>34 256</Eq>],
      ['We leave a *space* before the last three digits, so big numbers can be read at a glance: 34 256, not 34256.', <Word key="e">34 256 · 80 040 · 100 000</Word>],
      ['The space is a reading aid, not a part of the number. It marks where the thousands end.', <Word key="f" colour="#3d7be0">thousands | hundreds tens ones</Word>],
    ], {
      notes: [
        'Each new place is the same exchange, ten for one. Say so, so that 100 000 feels like one more step rather than a new topic.',
        'Children often read 34256 as “three four two five six”. The space is what turns a string of digits back into a number.',
      ],
      ask: ['How many thousands make a ten thousand?', 'Where does the space go in 80040?', 'Count on in ten thousands from 23 400.'],
    }),
    exReal('c-real', 'Numbers this big in real life', [
      ['A town of fifty thousand people, a stadium of eighty thousand seats.', <Word key="a">towns · stadiums · crowds</Word>],
      ['Distances a car has driven, money a school raises, words in a book.', <PVDiscs key="b" n="45000" size={0.7} />],
      ['Populations are the classic use, and the one you will meet in tables and graphs.', <Table key="c" head={['town', 'people']} rows={[['Riverbend', '34 256'], ['Hilltop', '80 040']]} />],
      ['At this size nobody counts. Everything is grouped, and the grouping is what the digits show.', <PVChart key="d" n="34256" />],
      ['Reading and comparing numbers like these is a genuine everyday skill.', <Word key="e" colour="#3d7be0">read · compare · round</Word>],
    ], { scene: 'market', ask: ['Where have you seen a number in the tens of thousands?'] }),
    chk('c-chk', [
      ['How many ten thousands make 100 000?', '10'],
      ['What number is 6 ten thousands, 2 thousands and 9 ones?', '62 009', 'Zeros hold the hundreds and tens places.'],
      ['Count on in thousands: 47 000, 48 000, 49 000, ?', '50 000'],
      ['Write 80040 with the space in the right place.', '80 040'],
      ['What comes after 99 999?', '100 000', 'Every place rolls over at once.'],
    ]),
  ],
  'tb4a-c1-tth': [
    ex('p-pv', 'Place value to 100 000', [
      ['A 5-digit number has *ten thousands, thousands, hundreds, tens and ones*.', <PVChart key="a" n="47305" />],
      ['The value of each digit depends on its place. In 47 305 the 4 is worth *40 000* and the 7 is worth *7000*.', <PVChart key="b" n="47305" highlight={[4, 3]} />],
      ['Note that the 4 and the 7 sit next door to each other, yet one is worth ten times the other.', <Eq key="c" size={0.8}>40 000 = 10 × 4000</Eq>],
      ['The 0 holds the tens place: there are *no tens*. So 47 305 = 40 000 + 7000 + 300 + 5.', <Eq key="d" size={0.7}>47 305 = 40 000 + 7000 + 300 + 5</Eq>],
      ['In words: *forty-seven thousand, three hundred and five*. Read the thousands as one number, then the rest.', <Word key="e">forty-seven thousand, three hundred and five</Word>],
      ['Reading the thousands as a number of their own is the trick: “forty-seven” thousand, then “three hundred and five”.', <Word key="f" colour="#3d7be0">47 | 305</Word>],
    ], {
      notes: [
        'Reading aloud in two chunks, the thousands and then the rest, is what makes 5- and 6-digit numbers manageable. Practise it on its own.',
        'Keep asking for the *value* of a digit, not its name. “The 7 is worth 7000” is the understanding that matters.',
      ],
      ask: ['In 29 614, what is the 9 worth?', 'Read 60 082 aloud. Where do you pause?', 'Which digit is in the ten thousands place in 81 436?'],
    }),
    wk('p-wk', 'Words to numerals', 'Write *sixty thousand and eighty-two* in numerals.', [
      ['sixty thousand → 60 000', 'Ten thousands 6, thousands 0.'],
      ['no hundreds → 0 in the hundreds place', 'The word “hundred” is not said at all.'],
      ['eighty-two → 82', 'Tens 8, ones 2.'],
      ['Check: five digits, so 60 082 ✓', 'Sixty thousand must have 5 digits.'],
    ], '60 082', <PVChart n="60082" />),
    wo('p-wo', 'Every place needs a digit', ['sixty thousand and eighty-two = 6082', <Eq key="w">6082?</Eq>], ['sixty thousand and eighty-two = 60 082', <Eq key="r">60 082</Eq>], 'Sixty thousand has *five* digits. Write 0 in each place that is not mentioned, or every digit slides to the wrong place.'),
    rem('p-rem', 'Place value', [
      ['5 places', 'ten thousands, thousands, hundreds, tens, ones'],
      ['value', 'in 47 305 the 7 is worth 7000'],
      ['each place', 'ten times the place on its right'],
      ['zero', 'holds an empty place'],
      ['reading', 'thousands first, then the last three digits'],
    ]),
    chk('p-chk', [
      ['What is the value of 9 in 29 614?', '9000'],
      ['Write 50 000 + 300 + 7 as a number.', '50 307'],
      ['Which digit is in the ten thousands place in 81 436?', '8'],
      ['Write seventy thousand and five in numerals.', '70 005'],
      ['In 36 500, how many times bigger is the 3 than the 6?', '10 times', '30 000 and 6000, so ten times once you line the places up.'],
    ]),
  ],
  'tb4a-c1-compare': [
    ex('cp-how', 'Comparing and ordering', [
      ['Count the digits first: a 5-digit number always beats a 4-digit one.', <Eq key="a">10 000 &gt; 9999</Eq>],
      ['Then compare from the *left*. 58 432 and 58 324: ten thousands 5 = 5, thousands 8 = 8.', <Table key="b" head={['', 'TTh', 'Th', 'H', 'T', 'O']} rows={[['58 432', 5, 8, 4, 3, 2], ['58 324', 5, 8, 3, 2, 4]]} />],
      ['Hundreds: 4 > 3, so *58 432 > 58 324*. We stop at the first place that differs.', <Eq key="c">58 432 &gt; 58 324</Eq>],
      ['Why may we stop? Because all the places to the right together cannot make up a whole hundred.', <Word key="d" colour="#3d7be0">the left decides</Word>],
      ['To order several numbers, line them up by place and work down the columns.', <Table key="e" head={['', 'TTh', 'Th', 'H', 'T', 'O']} rows={[['40 950', 4, 0, 9, 5, 0], ['40 509', 4, 0, 5, 0, 9], ['49 005', 4, 9, 0, 0, 5]]} />],
      ['From the smallest: *40 509, 40 950, 49 005*.', <Eq key="f" size={0.8}>40 509 &lt; 40 950 &lt; 49 005</Eq>],
    ], {
      notes: ['Numbers made of the same digits, like 40 950 and 40 509, are the only ones worth setting. Anything else can be sorted by eye.'],
      ask: ['Once the hundreds differ, why can we stop?', 'Which is greater, 70 199 or 70 911?', 'Write a number between 36 036 and 36 360.'],
    }),
    chk('cp-chk', [
      ['Which is greater: 70 199 or 70 911?', '70 911', 'Same ten thousands and thousands; 9 hundreds > 1 hundred.'],
      ['Fill in > or <: 99 999 ? 100 000', '<'],
      ['Order from the greatest: 36 036, 36 360, 33 660', '36 360, 36 036, 33 660'],
      ['Which is smaller: 50 080 or 50 008?', '50 008'],
      ['Write the greatest 5-digit number using 3, 0, 7, 1, 9 once each.', '97 310'],
    ]),
  ],
  'tb4a-c1-patterns': [
    ex('pt-how', 'Patterns with big numbers', [
      ['Adding *10 000* changes only the ten thousands digit: 35 600 → 45 600 → 55 600.', <Eq key="a" size={0.8}>35 600 → 45 600 → 55 600</Eq>],
      ['A *mixed* rule changes two places: + 1100 adds 1 thousand and 1 hundred: 23 400 → 24 500 → 25 600.', <Eq key="b" size={0.8}>23 400 → 24 500 → 25 600</Eq>],
      ['Watch for *renaming*: 29 800 + 1000 = 30 800, because 9 thousands + 1 thousand = 1 ten thousand.', <Eq key="c">29 800 + 1000 = 30 800</Eq>],
      ['To find a rule, subtract one number from the next: *next − this = the rule*.', <Word key="d">next − this = the rule</Word>],
      ['Then *check it on every step*. A rule that fits one pair may fit no others.', <Word key="e" colour="#e8423f">check every step</Word>],
      ['Patterns can also go down, and the checking is exactly the same.', <Eq key="f" size={0.8}>62 450, 61 350, 60 250 … −1100</Eq>],
    ], {
      notes: ['Mixed steps such as +1100 are the new thing at P4. Work out the difference in writing rather than guessing from the look of the numbers.'],
      ask: ['What is the step here? Does it work for the next pair too?', 'Why did two digits change in 29 800 + 1000?'],
    }),
    wk('pt-wk', 'Find the rule', '62 450, 61 350, 60 250, ?, 58 050', [
      ['62 450 − 61 350 = 1100', 'The numbers are getting smaller.'],
      ['Check another pair: 61 350 − 60 250 = 1100 ✓', 'So the rule is subtract 1100.'],
      ['60 250 − 1100 = 59 150', ''],
      ['Check forwards: 59 150 − 1100 = 58 050 ✓', ''],
    ], 'The missing number is 59 150.'),
    chk('pt-chk', [
      ['10 000 more than 87 309?', '97 309'],
      ['1000 less than 40 200?', '39 200'],
      ['What comes next: 15 250, 15 500, 15 750, ?', '16 000'],
      ['What comes next: 29 600, 29 800, ?', '30 000', '9 thousands and 1 thousand make a ten thousand.'],
      ['Find the rule: 12 300, 14 400, 16 500, 18 600', 'add 2100'],
    ]),
  ],
  'tb4a-c1-r10': [
    ex('r10-how', 'Rounding to the nearest ten', [
      ['*Rounding* gives a simpler number that is close enough. 74 lies between the tens *70* and *80*.', <RoundLine key="a" x={74} to={10} />],
      ['74 is *nearer to 70*, so 74 rounded to the nearest ten is 70. We write *74 ≈ 70*, and ≈ means “is about”.', <Eq key="b">74 ≈ 70</Eq>],
      ['75 is *exactly halfway*, so there is no nearer ten. We agree to *round up*: 75 ≈ 80.', <RoundLine key="c" x={75} to={10} />],
      ['Rounding up at the midpoint is a *rule we agree on*, not something the number line decides.', <Word key="d" colour="#3d7be0">midpoint: round up</Word>],
      ['A quick check: look at the *ones digit*. 0 to 4 round down, 5 to 9 round up.', <Table key="e" head={['ones digit', 'round']} rows={[['0, 1, 2, 3, 4', 'down'], ['5, 6, 7, 8, 9', 'up']]} />],
      ['Big numbers work the same way: 4846 lies between 4840 and 4850, and the ones digit 6 gives *4850*.', <RoundLine key="f" x={4846} to={10} />],
    ], {
      notes: [
        'Draw the number line every time at first. The digit rule is a shortcut for “which one is nearer”, and children who learn only the shortcut cannot explain the midpoint.',
        'Say plainly that rounding 5 up is a convention. It is honest, and it stops the “but it is the same distance” objection becoming confusion.',
      ],
      ask: ['Which two tens is 74 between? Which is nearer?', 'Why does 75 round up?', 'Round 2085 to the nearest ten.'],
    }),
    wo('r10-wo', 'Rounding up across a hundred', ['397 ≈ 3910', <Eq key="w">3910?</Eq>], ['397 ≈ 400', <RoundLine key="r" x={397} to={10} />], 'The ten after 390 is 400, not “3910”. 39 tens and 1 ten make 40 tens, which is 400.'),
    chk('r10-chk', [
      ['Round 63 to the nearest ten.', '60'],
      ['Round 2085 to the nearest ten.', '2090'],
      ['Round 6998 to the nearest ten.', '7000'],
      ['Round 45 to the nearest ten.', '50', 'At the midpoint we round up.'],
      ['A number rounds to 80 to the nearest ten. What is the smallest it could be?', '75'],
    ]),
  ],
  'tb4a-c1-r100': [
    ex('r100-how', 'Rounding to the nearest hundred', [
      ['3462 lies between the hundreds *3400* and *3500*, and the midpoint is 3450.', <RoundLine key="a" x={3462} to={100} />],
      ['3462 is past the midpoint, so it is nearer to *3500*: 3462 ≈ 3500.', <Eq key="b">3462 ≈ 3500</Eq>],
      ['The shortcut: look at the *tens digit*, because the tens and ones together decide which half we are in.', <Word key="c">to the nearest 100 → look at the tens</Word>],
      ['0 to 4 tens means below the midpoint, so round down. 5 to 9 tens means at or above it, so round up.', <Table key="d" head={['tens digit', 'round']} rows={[['0–4', 'down'], ['5–9', 'up']]} />],
      ['Do *not* round in a chain. For 3449 the tens digit is 4, so round down to 3400, whatever the 9 is doing.', <RoundLine key="e" x={3449} to={100} />],
    ], {
      notes: ['Rounding twice over, 3449 → 3450 → 3500, is the error to watch for. Look only at the place to the right of the one you are rounding to.'],
      ask: ['Which hundreds is 3462 between?', 'Which digit do we look at, and why that one?', 'Why does 3449 round down?'],
    }),
    wo('r100-wo', 'Look only at the next place', ['3449: the 9 rounds the 4 up to 5, so 3500', <Eq key="w">3500?</Eq>], ['3449: the tens digit is 4, so round down to 3400', <RoundLine key="r" x={3449} to={100} />], 'Do not round in a chain. 3449 is below the midpoint 3450, so it is nearer to 3400.'),
    chk('r100-chk', [
      ['Round 5730 to the nearest hundred.', '5700'],
      ['Round 28 950 to the nearest hundred.', '29 000'],
      ['Round 650 to the nearest hundred.', '700', 'At the midpoint, round up.'],
      ['Round 4149 to the nearest hundred.', '4100', 'The tens digit is 4.'],
      ['A number rounds to 600 to the nearest hundred. What is the greatest it could be?', '649'],
    ]),
  ],
  'tb4a-c1-r1000': [
    ex('r1k-how', 'Rounding to the nearest thousand', [
      ['27 499 lies between 27 000 and 28 000, with the midpoint at 27 500.', <RoundLine key="a" x={27499} to={1000} />],
      ['Look at the *hundreds digit*: 4, so round down. 27 499 ≈ *27 000*.', <Eq key="b">27 499 ≈ 27 000</Eq>],
      ['27 500 is exactly the midpoint, so it rounds up to *28 000*.', <RoundLine key="c" x={27500} to={1000} />],
      ['The rule is always the same: look at the place *just to the right* of the one you are rounding to.', <Table key="d" head={['round to', 'look at']} rows={[['nearest 10', 'the ones'], ['nearest 100', 'the tens'], ['nearest 1000', 'the hundreds']]} />],
      ['Rounding lets us *estimate*: 4879 + 3214 ≈ 5000 + 3000 = *8000*.', <Eq key="e" size={0.8}>4879 + 3214 ≈ 8000</Eq>],
      ['The exact answer is 8093, close to the estimate, so we can trust the working.', <Eq key="f">8093 ≈ 8000 ✓</Eq>],
    ], {
      notes: ['Estimation is the reason rounding exists. Round before every long calculation this term, and the habit will outlast the chapter.'],
      ask: ['Which digit do we look at to round to the nearest thousand?', 'Estimate 6120 − 2890.', 'Why is an estimate useful if we are going to work it out exactly anyway?'],
    }),
    exReal('r1k-real', 'Where rounding is used', [
      ['A crowd of 27 499 is reported as “about 27 000”, because nobody needs the exact figure.', <Word key="a">about 27 000 people</Word>],
      ['Prices, populations, distances and times are all rounded when the exact number does not matter.', <Table key="b" head={['exact', 'reported']} rows={[['$4879', 'about $5000'], ['27 499 people', 'about 27 000']]} />],
      ['Rounding also *checks* arithmetic: if you expect about 8000 and get 893, something has gone wrong.', <Eq key="c">≈ 8000, not 893</Eq>],
      ['Shoppers do this at the till, adding roughly in their heads to see if the total looks right.', <Eq key="d">$5 + $3 ≈ $8</Eq>],
      ['So estimation is not laziness. It is how you catch mistakes.', <Word key="e" colour="#3d7be0">estimate to check</Word>],
    ], { scene: 'market', ask: ['When would you want an exact number, and when is “about” enough?'] }),
    rem('r-rem', 'Rounding', [
      ['nearest 10', 'look at the ones'],
      ['nearest 100', 'look at the tens'],
      ['nearest 1000', 'look at the hundreds'],
      ['midpoint', 'round up, by agreement'],
      ['≈', 'is approximately'],
      ['estimate', 'round, work it out, then compare'],
    ]),
    chk('r1k-chk', [
      ['Round 43 610 to the nearest thousand.', '44 000'],
      ['Round 9499 to the nearest thousand.', '9000'],
      ['Estimate 6120 − 2890 to the nearest thousand.', '6000 − 3000 = 3000'],
      ['Round 7500 to the nearest thousand.', '8000'],
      ['A number rounds to 5000 to the nearest thousand. Give the smallest and largest it could be.', '4500 and 5499'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 2: factors and multiples
  'tb4a-c2-factors': [
    ex('f-what', 'Factors', [
      ['12 counters can be put into equal rows in several ways: 1 row of 12, 2 rows of 6, 3 rows of 4.', <Col key="a"><DotRows n={12} k={6} /><DotRows n={12} k={4} colour={GREEN} /></Col>],
      ['1 × 12 = 12, 2 × 6 = 12, 3 × 4 = 12. The numbers we multiply are *factors* of 12.', <Eq key="b" size={0.8}>1 × 12 · 2 × 6 · 3 × 4</Eq>],
      ['So the factors of 12 are *1, 2, 3, 4, 6 and 12*. Find them *in pairs*, working in from both ends.', <Table key="c" head={['factor', 'pair']} rows={[[1, 12], [2, 6], [3, 4]]} />],
      ['Stop when the pairs meet in the middle. After that they simply repeat.', <Word key="d" colour="#3d7be0">stop where the pairs meet</Word>],
      ['A factor *divides the number exactly*: 84 ÷ 7 = 12 with no remainder, so 7 is a factor of 84. But 84 ÷ 5 = 16 R 4, so 5 is not.', <Col key="e"><Eq size={0.8}>84 ÷ 7 = 12 ✓</Eq><Eq size={0.8}>84 ÷ 5 = 16 R 4 ✗</Eq></Col>],
      ['Every number has *1* and *itself* as factors, so never leave those two out.', <Word key="f">1 and the number itself</Word>],
    ], {
      notes: [
        'Build the arrays with counters. The pairing is visible in the rectangles, and so is the reason the search stops in the middle.',
        'Forgetting 1 and the number itself is the standard slip. Make the pair table the required layout and it stops happening.',
      ],
      ask: ['What pairs with 3 to make 12?', 'Why can we stop at 3 × 4?', 'Is 6 a factor of 54? Show me.'],
    }),
    wk('f-wk', 'Find all the factors', 'Find all the factors of 36.', [
      ['1 × 36, 2 × 18, 3 × 12, 4 × 9, 6 × 6', 'Try 1, 2, 3 … in order. 5 does not divide 36.'],
      ['Stop when the pairs meet: 6 × 6.', 'Beyond that the pairs repeat the other way round.'],
      ['Factors: 1, 2, 3, 4, 6, 9, 12, 18, 36', 'Nine factors in all.'],
    ], 'Factors of 36: 1, 2, 3, 4, 6, 9, 12, 18, 36'),
    wo('f-wo', 'List the factors in pairs', ['Factors of 18: 2, 3, 6, 9', <Eq key="w">2, 3, 6, 9?</Eq>], ['Factors of 18: 1, 2, 3, 6, 9, 18', <Eq key="r">1, 2, 3, 6, 9, 18</Eq>], '1 × 18 is a pair too. Working in pairs from both ends makes sure 1 and the number itself are never missed.'),
    rem('f-rem', 'Factors', [
      ['factor', 'divides the number exactly'],
      ['test', 'divide: is there a remainder?'],
      ['in pairs', 'find them from both ends'],
      ['stop', 'where the pairs meet'],
      ['always', '1 and the number itself'],
    ]),
    chk('f-chk', [
      ['Is 6 a factor of 54?', 'yes', '54 ÷ 6 = 9.'],
      ['Is 4 a factor of 30?', 'no', '30 ÷ 4 = 7 R 2.'],
      ['List the factors of 20.', '1, 2, 4, 5, 10, 20'],
      ['List the factors of 23.', '1 and 23', 'Nothing else divides it exactly.'],
      ['A number has exactly two factors. What can you say about it?', 'Its only factors are 1 and itself.'],
    ]),
  ],
  'tb4a-c2-cfactors': [
    ex('cf-how', 'Common factors', [
      ['Factors of 12: *1, 2, 3, 4, 6, 12*. Factors of 18: *1, 2, 3, 6, 9, 18*.', <Table key="a" head={['number', 'factors']} rows={[['12', '1, 2, 3, 4, 6, 12'], ['18', '1, 2, 3, 6, 9, 18']]} />],
      ['A *common factor* appears in *both* lists: 1, 2, 3 and 6.', <Eq key="b">1, 2, 3, 6</Eq>],
      ['The largest of them, 6, is the *greatest common factor*. It is the one we use to simplify fractions.', <Eq key="c">12/18 = 2/3</Eq>],
      ['1 is a common factor of *every* pair of numbers, so the list is never empty.', <Word key="d">1 is always common</Word>],
      ['To test a single number, check that it divides *both*: is 4 a common factor of 24 and 30?', <Col key="e"><Eq size={0.8}>24 ÷ 4 = 6 ✓</Eq><Eq size={0.8}>30 ÷ 4 = 7 R 2 ✗</Eq></Col>],
      ['It divides 24 but not 30, so *no*. A common factor must divide both, with nothing left over.', <Word key="f" colour="#e8423f">both, or it does not count</Word>],
    ], {
      notes: ['Tie the greatest common factor straight to simplifying fractions. It gives the idea a job to do, which is how it will be remembered.'],
      ask: ['What are the common factors of 8 and 20?', 'Which is the greatest?', 'How would that help you simplify 8/20?'],
    }),
    chk('cf-chk', [
      ['Find the common factors of 8 and 20.', '1, 2, 4'],
      ['Is 5 a common factor of 15 and 40?', 'yes'],
      ['What is the greatest common factor of 16 and 24?', '8'],
      ['Use the greatest common factor to simplify 16/24.', '2/3'],
      ['Two numbers have only 1 as a common factor. What is 1 then called?', 'their greatest common factor'],
    ]),
  ],
  'tb4a-c2-multiples': [
    ex('m-what', 'Multiples', [
      ['Multiply 6 by 1, 2, 3, 4, 5 …: 6, 12, 18, 24, 30 … These are the *multiples of 6*.', <MultChart key="a" marks={[{ of: 6, colour: BLUE }]} upto={60} />],
      ['The first multiple of a number is the *number itself*, and the list *never ends*.', <Eq key="b">6, 12, 18, 24, 30, …</Eq>],
      ['Multiples are just the times table, written out and given a name.', <Word key="c" colour="#3d7be0">the 6 times table</Word>],
      ['Is 42 a multiple of 6? 42 ÷ 6 = 7 with no remainder, so *yes*. Is 45? 45 ÷ 6 = 7 R 3, so *no*.', <Col key="d"><Eq size={0.8}>42 ÷ 6 = 7 ✓</Eq><Eq size={0.8}>45 ÷ 6 = 7 R 3 ✗</Eq></Col>],
      ['Factors and multiples are two ways of saying one thing: *6 is a factor of 42*, and *42 is a multiple of 6*.', <Word key="e">6 × 7 = 42</Word>],
      ['Factors are *at most* the number and there are finitely many. Multiples are *at least* the number and go on for ever.', <Table key="f" head={['', 'factors of 8', 'multiples of 8']} rows={[['', '1, 2, 4, 8', '8, 16, 24, 32 …']]} />],
    ], {
      notes: ['The confusion between factors and multiples is the main hazard here. Put the two lists for the same number side by side and keep returning to them.'],
      ask: ['Name the first five multiples of 7.', 'Is 56 a multiple of 8? How do you know?', 'What are the factors of 8? And the multiples?'],
    }),
    wo('m-wo', 'Factor or multiple?', ['The multiples of 8 are 1, 2, 4, 8', <Eq key="w">1, 2, 4, 8?</Eq>], ['Factors of 8: 1, 2, 4, 8. Multiples of 8: 8, 16, 24, 32 …', <Eq key="r">8, 16, 24 …</Eq>], 'Factors are small: they go *into* the number. Multiples are the number times 1, 2, 3 … and they get bigger for ever.'),
    chk('m-chk', [
      ['List the first 5 multiples of 7.', '7, 14, 21, 28, 35'],
      ['Is 56 a multiple of 8?', 'yes'],
      ['What is the 10th multiple of 9?', '90'],
      ['Is 9 a factor or a multiple of 36?', 'a factor', '9 × 4 = 36.'],
      ['How many multiples of 5 are there?', 'infinitely many: the list never ends'],
    ]),
  ],
  'tb4a-c2-cmultiples': [
    ex('cm-how', 'Common multiples', [
      ['Multiples of 4: 4, 8, *12*, 16, 20, *24* … Multiples of 6: 6, *12*, 18, *24*, 30 …', <MultChart key="a" marks={[{ of: 4, colour: BLUE }, { of: 6, colour: RED }]} upto={40} />],
      ['Numbers in *both* lists are *common multiples*: 12, 24, 36 …', <Eq key="b">12, 24, 36, …</Eq>],
      ['The smallest is the *first common multiple*: 12. Every other one is a multiple of it.', <Word key="c">first common multiple of 4 and 6: 12</Word>],
      ['So you only need to find the first one. The rest follow by doubling, trebling and so on.', <Eq key="d">12, 24, 36, 48 …</Eq>],
      ['Real life: buns in packs of 4, juice in packs of 6. To have the same number of each, buy 12, 24 or 36.', <Table key="e" head={['packs of 4', 'packs of 6']} rows={[['3 packs = 12', '2 packs = 12'], ['6 packs = 24', '4 packs = 24']]} />],
      ['This is also how we add unlike fractions: a common multiple of the denominators is what we need.', <Eq key="f">1/4 + 1/6 → twelfths</Eq>],
    ], {
      notes: ['Point forward to adding unlike fractions in Chapter 6. Common multiples are not an isolated curiosity; they are the tool that makes that chapter possible.'],
      ask: ['What is the first common multiple of 3 and 5?', 'How would you find the next one?', 'Why might this help with 1/3 + 1/5?'],
    }),
    rem('fm-rem', 'Factors and multiples', [
      ['factor', 'divides the number exactly'],
      ['multiple', 'the number × 1, 2, 3, …'],
      ['common', 'in both lists'],
      ['greatest common factor', 'simplifies fractions'],
      ['first common multiple', 'adds unlike fractions'],
    ]),
    chk('cm-chk', [
      ['Find the first two common multiples of 3 and 5.', '15, 30'],
      ['Is 40 a common multiple of 8 and 10?', 'yes'],
      ['What is the first common multiple of 6 and 9?', '18'],
      ['Buns come in 4s and candles in 6s. What is the smallest number of each you could buy to match?', '12'],
      ['What is the first common multiple of 4 and 8?', '8', 'One number is already a multiple of the other.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 3: multiplication and division
  'tb4a-c3-mul1': [
    ex('m1-how', 'Multiplying by a 1-digit number', [
      ['2637 × 4. Multiply each place, *starting with the ones*: 7 × 4 = 28. Write 8 and rename 2 tens.', <Vert key="a" rows={['2637', '4']} op="×" carry="   2 " ans="    8" size={0.85} />],
      ['Tens: 3 × 4 = 12, then + 2 = 14. Write 4 and rename 1 hundred.', <Vert key="b" rows={['2637', '4']} op="×" carry="  12 " ans="   48" size={0.85} />],
      ['Hundreds: 6 × 4 = 24, then + 1 = 25. Write 5 and rename 2 thousands.', <Vert key="c" rows={['2637', '4']} op="×" carry=" 212 " ans="  548" size={0.85} />],
      ['Thousands: 2 × 4 = 8, then + 2 = 10, which spills into a fifth digit: *10 548*.', <Vert key="d" rows={['2637', '4']} op="×" carry=" 212 " ans="10548" size={0.85} />],
      ['Multiply *then* add the renamed number, never the other way round.', <Word key="e" colour="#e8423f">multiply, then add</Word>],
      ['*Estimate* to check: 2637 ≈ 3000 and 3000 × 4 = 12 000, so 10 548 is believable.', <Eq key="f">3000 × 4 = 12 000</Eq>],
    ], {
      notes: ['Estimate before multiplying, every time. A 4-digit answer when the estimate says 12 000 is caught in a second.'],
      ask: ['Estimate this before we start.', 'Which comes first: multiplying or adding what was renamed?'],
    }),
    chk('m1-chk', [
      ['1305 × 6 = ?', '7830'],
      ['4218 × 3 = ?', '12 654'],
      ['Estimate 5892 × 7.', '6000 × 7 = 42 000'],
      ['2004 × 5 = ?', '10 020', '0 × 5 = 0, then add the renamed 2.'],
      ['A box holds 1250 nails. How many in 8 boxes?', '10 000'],
    ]),
  ],
  'tb4a-c3-mul2': [
    ex('m2-tens', 'Multiplying by tens', [
      ['× 10 moves every digit *one place to the left*: 23 × 10 = 230.', <Eq key="a">23 × 10 = 230</Eq>],
      ['The digits do not change at all. Each one is simply worth ten times more.', <PVChart key="b" n="230" />],
      ['× 40 is *× 4 then × 10*: 23 × 40 = 23 × 4 × 10 = 92 × 10 = *920*.', <Eq key="c">23 × 40 = 920</Eq>],
      ['So any multiple of ten uses a table fact and then one shift of place.', <Table key="d" head={['', 'fact', 'answer']} rows={[['23 × 40', '23 × 4 = 92', '920'], ['15 × 30', '15 × 3 = 45', '450']]} />],
      ['Say “92 tens”, not “add a zero”. The zero is a *result* of the shift, not the method.', <Word key="e" colour="#e8423f">92 tens = 920</Word>],
    ], { notes: ['“Add a zero” fails as soon as decimals arrive in P4B. Teach the shift of place now and nothing has to be unlearnt.'] }),
    ex('m2-col', 'Multiplying by a 2-digit number', [
      ['46 × 23 means 46 × 3 *and* 46 × 20, because 23 is 3 ones and 2 tens.', <Eq key="a">46 × 23 = 46 × 3 + 46 × 20</Eq>],
      ['Do the *ones row* first: 46 × 3 = *138*.', <Vert key="b" rows={['46', '23']} op="×" ans="138" size={0.9} />],
      ['Then the *tens row*: 46 × 20 = *920*. Write the 0 first, because we are multiplying tens.', <Vert key="c" rows={['46', '20']} op="×" ans="920" size={0.9} />],
      ['Add the two rows: 138 + 920 = *1058*.', <Vert key="d" rows={['138', '920']} op="+" ans="1058" size={0.9} />],
      ['The two rows are the two parts of the number, which is why they must both be there.', <Word key="e" colour="#3d7be0">ones row + tens row</Word>],
      ['Check with an estimate: 50 × 20 = 1000, and 1058 is close. ✓', <Eq key="f">50 × 20 = 1000</Eq>],
    ], {
      notes: ['Splitting 23 into 20 + 3 before any columns are written is what makes the second row make sense. Do it in words first.'],
      ask: ['What are the two parts of 23?', 'Why does the second row end in 0?', 'Estimate 54 × 26 before we work it out.'],
    }),
    wk('m2-wk', 'A 3-digit number by a 2-digit number', '326 × 15 = ?', [
      ['326 × 5 = 1630', 'The ones row.'],
      ['326 × 10 = 3260', 'The tens row: 1 ten, so one shift of place.'],
      [<Vert key="a" rows={['1630', '3260']} op="+" carry="1   " ans="4890" size={0.85} />, 'Add the two rows.'],
      ['Estimate: 300 × 15 = 4500, so 4890 is reasonable ✓', ''],
    ], '326 × 15 = 4890'),
    tw('m2-tw', 'Two ways to multiply 46 × 23', '46 × 23 = ?',
      ['Columns, two rows', [<Eq key="a1">46 × 3 = 138</Eq>, <Eq key="a2">46 × 20 = 920</Eq>, <Eq key="a3">138 + 920 = 1058</Eq>], <Vert key="as" rows={['138', '920']} op="+" ans="1058" size={0.8} />],
      ['Split both numbers', [<Eq key="b1">40 × 20 = 800</Eq>, <Eq key="b2">40 × 3 = 120</Eq>, <Eq key="b3">6 × 20 = 120</Eq>, <Eq key="b4">6 × 3 = 18</Eq>, <Eq key="b5">800 + 120 + 120 + 18 = 1058</Eq>]],
      'The column method is quicker and is the one to master. Splitting both numbers takes longer but shows exactly where the two rows come from, so it is worth doing once to see why the method works.'),
    wo('m2-wo', 'The tens row needs its zero', ['46 × 23: 138 + 92 = 230', <Vert key="w" rows={['138', '92']} op="+" ans="230" size={0.8} />], ['46 × 23: 138 + 920 = 1058', <Vert key="r" rows={['138', '920']} op="+" ans="1058" size={0.8} />], 'The 2 in 23 is 2 *tens*, so 46 × 2 tens = 92 tens = 920. The estimate, about 1000, shows at once that 230 cannot be right.'),
    rem('m2-rem', 'Multiplying by 2 digits', [
      ['× 10', 'every digit shifts one place left'],
      ['× 40', '× 4, then × 10'],
      ['two rows', 'the ones row and the tens row'],
      ['the zero', 'the tens row ends in 0'],
      ['estimate', 'round both numbers first'],
    ]),
    chk('m2-chk', [
      ['37 × 30 = ?', '1110'],
      ['54 × 26 = ?', '1404', '324 + 1080.'],
      ['208 × 41 = ?', '8528'],
      ['Estimate 48 × 52, then say whether 2496 is reasonable.', 'about 2500, so yes'],
      ['A hall has 24 rows of 36 seats. How many seats?', '864'],
    ]),
  ],
  'tb4a-c3-div': [
    ex('dv-how', 'Dividing by a 1-digit number', [
      ['5736 ÷ 4. Thousands: 5 ÷ 4 = 1 with 1 left, which is renamed as 10 hundreds, making 17 hundreds.', <LDiv key="a" by={4} n="5736" q="1   " lines={['4   ', '-   ', '17  ']} size={0.8} />],
      ['17 hundreds ÷ 4 = 4 with 1 left → 13 tens; 13 tens ÷ 4 = 3 with 1 left → 16 ones; 16 ÷ 4 = 4.', <LDiv key="b" by={4} n="5736" q="1434" lines={['4   ', '-   ', '17  ', '16  ', '--  ', ' 13 ', ' 12 ', ' -- ', '  16', '  16', '  --', '   0']} size={0.65} />],
      ['So 5736 ÷ 4 = *1434*. Check: 1434 × 4 = 5736 ✓', <Eq key="c">1434 × 4 = 5736 ✓</Eq>],
      ['Before starting, ask how many digits the answer should have: 5736 ÷ 4 is about 1400, so *four*.', <Eq key="d">≈ 1400</Eq>],
      ['When the first digit is too small, start with two: 2045 ÷ 6 → 20 hundreds ÷ 6 = 3 with 2 left → 24 tens ÷ 6 = 4 → 5 ones ÷ 6 = 0, *5 left*.', <LDiv key="e" by={6} n="2045" q=" 340" lines={['18  ', '--  ', ' 24 ', ' 24 ', ' -- ', '   5', '   0', '   -', '   5']} size={0.65} />],
      ['So 2045 ÷ 6 = *340 R 5*. Check: 340 × 6 + 5 = 2045 ✓', <Eq key="f" size={0.85}>340 × 6 + 5 = 2045 ✓</Eq>],
    ], {
      notes: [
        'Estimating the number of digits before dividing catches the missing-zero error before it happens, which is better than catching it afterwards.',
        'Insist on the check line, with the remainder added back. It is quick and it is conclusive.',
      ],
      ask: ['How many digits should this answer have?', 'What happens to what is left over at each step?', 'How do we check a division with a remainder?'],
    }),
    wo('dv-wo', 'Write a 0 when a place cannot be shared', ['2045 ÷ 6 = 34 R 5', <Eq key="w">34 R 5?</Eq>], ['2045 ÷ 6 = 340 R 5', <Eq key="r">340 R 5</Eq>], '5 ones cannot make a group of 6, so the ones digit of the answer is 0. Check: 34 × 6 = 204, nowhere near 2045.'),
    rem('md-rem', 'Multiplying and dividing', [
      ['estimate', 'round first; how many digits?'],
      ['2-digit ×', 'ones row + tens row'],
      ['÷', 'left to right; rename what is left'],
      ['zero', 'write it when a place cannot be shared'],
      ['check ÷', 'quotient × divisor + remainder'],
    ]),
    chk('dv-chk', [
      ['3672 ÷ 8 = ?', '459'],
      ['1950 ÷ 4 = ?', '487 R 2'],
      ['7212 ÷ 6 = ?', '1202', '1 ten cannot be shared by 6, so write 0.'],
      ['Check: is 5136 ÷ 6 = 86 correct?', 'No: 86 × 6 = 516. The answer is 856.'],
      ['4000 ÷ 7 = ?', '571 R 3', 'Check: 571 × 7 + 3 = 4000.'],
    ]),
  ],
  'tb4a-c3-word': [
    ex('wd-ba', 'Before-and-after models', [
      ['Some problems tell us how things *change*. Draw the bars *before* and *after*.', <Word key="a">before → change → after</Word>],
      ['Nora had 3 times as many cards as Owen. After Nora gave away 120, they had the *same number*.', <BarModel key="b" rows={[{ name: 'Nora', parts: [{ v: 1, label: '1 unit' }, { v: 1, label: '1 unit', tone: 2 }, { v: 1, label: '1 unit', tone: 2 }] }, { name: 'Owen', parts: [{ v: 1, label: '1 unit', tone: 1 }] }]} />],
      ['Owen’s bar never changed, so it is still 1 unit. That is what makes the drawing work.', <Word key="c" colour="#3d7be0">what stayed the same?</Word>],
      ['Nora gave away the 2 extra units, so *2 units = 120* and 1 unit = 120 ÷ 2 = *60*.', <Eq key="d">2 units = 120 → 1 unit = 60</Eq>],
      ['Owen has 1 unit: *60 cards*. Nora had 3 units: *180*.', <Eq key="e">Owen: 60 · Nora: 180</Eq>],
      ['Check in the story: 180 − 120 = 60, and the two are then equal ✓', <Eq key="f">180 − 120 = 60 ✓</Eq>],
    ], {
      notes: [
        'The question to ask of every before-and-after problem is what did *not* change. That quantity is the unit the whole drawing rests on.',
        'Insist on checking the answer against the words of the story, not just the arithmetic.',
      ],
      ask: ['What did not change here?', 'How many units did Nora give away?', 'Check the answer in the story: are they equal now?'],
    }),
    wk('wd-wk', 'A three-step problem', 'A farm packs 1248 eggs into trays of 6 and sells each tray for $4. It spends $150 on the trays. How much does it make after paying for them?', [
      ['1248 ÷ 6 = 208 trays', 'Step 1: how many trays.'],
      ['208 × $4 = $832', 'Step 2: money from selling them.'],
      ['$832 − $150 = $682', 'Step 3: take away the cost of the trays.'],
      ['Reread the question: it asks for the money *after* paying ✓', ''],
    ], 'It makes $682.'),
    chk('wd-chk', [
      ['Hana has 4 times as many beads as Elena. Together they have 350. How many does Hana have?', '280', '5 units = 350, so 1 unit = 70.'],
      ['A school buys 26 boxes of 48 pencils. How many pencils?', '1248'],
      ['Sam had twice as much as Lee. After Sam spent $30, they had the same. How much had Sam at first?', '$60', '1 unit = $30, and Sam had 2 units.'],
      ['2040 buns are packed 8 to a bag. How many bags, and how many are left over?', '255 bags, none left'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 4: tables and line graphs
  'tb4a-c4-tables': [
    ex('tb-read', 'Reading tables', [
      ['A *table* shows data in *rows* and *columns*. Find a value by reading across a row and down a column.', <DataTable key="a" head={['Class', 'Boys', 'Girls']} rows={[['4A', 18, 20], ['4B', 21, 17], ['4C', 16, 22]]} />],
      ['How many girls in 4B? Row *4B*, column *Girls*: *17*.', <DataTable key="b" head={['Class', 'Boys', 'Girls']} rows={[['4A', 18, 20], ['4B', 21, 17], ['4C', 16, 22]]} hi={[[1, 2]]} />],
      ['Always read the *headings* first. The same number means different things in different columns.', <Word key="c" colour="#e8423f">read the headings</Word>],
      ['Add a *Total column* for each row and a *Total row* for each column.', <DataTable key="d" head={['Class', 'Boys', 'Girls', 'Total']} rows={[['4A', 18, 20, 38], ['4B', 21, 17, 38], ['4C', 16, 22, 38], ['Total', 55, 59, 114]]} />],
      ['The *grand total* sits in the corner: 114.', <Eq key="e">114</Eq>],
      ['It can be checked two ways: 55 + 59 = 114 and 38 + 38 + 38 = 114. Both must agree.', <Eq key="f">55 + 59 = 114 ✓</Eq>],
    ], {
      notes: ['The two-way check on the grand total is a lovely piece of self-checking, and it shows that a table is more than a list.'],
      ask: ['Which row and which column do you need?', 'What two ways can we check the grand total?'],
    }),
    chk('tb-chk', [
      ['Which class has the most girls?', '4C'],
      ['How many boys are there altogether?', '55'],
      ['How many more girls than boys are there in 4C?', '6'],
      ['How many pupils are there in 4B?', '38'],
      ['The grand total checks two ways. What are they?', '55 + 59 and 38 + 38 + 38'],
    ]),
  ],
  'tb4a-c4-line': [
    ex('lg-read', 'Line graphs', [
      ['A *line graph* shows how something *changes over time*. Each point is a reading, and lines join them.', <LineGraph key="a" {...TEMP} />],
      ['The joining lines matter: they say the change was gradual, which makes sense for temperature.', <Word key="b" colour="#3d7be0">a line means change in between</Word>],
      ['Read a point by going up from the time and across to the scale: at 10 am it was *31 °C*.', <LineGraph key="c" {...TEMP} focus={2} />],
      ['Check where the scale *starts* and what each line is worth. Here it starts at 24 and each line is 2.', <Word key="d" colour="#e8423f">scale starts at 24</Word>],
      ['A line going *up* shows an *increase*: from 8 am to 11 am the temperature rose.', <LineGraph key="e" {...TEMP} focus={[0, 3]} />],
      ['A line going *down* shows a *decrease*, and the *steepest* line is the biggest change in one step.', <LineGraph key="f" {...TEMP} focus={[4, 5]} />],
    ], {
      notes: [
        'A scale that does not start at zero is the standard trap and a genuinely useful thing to notice. Ask where the axis begins before any reading is taken.',
        'Discuss why temperature may be joined by lines but favourite colours may not. It is the difference between data that changes and data that is just categories.',
      ],
      ask: ['Where does this scale start? What is each line worth?', 'Between which times did it rise most? How can you see that?', 'Why is it sensible to join these points with lines?'],
    }),
    wk('lg-wk', 'Answering questions from a line graph', 'Between which two times did the temperature increase the most? By how much?', [
      [<LineGraph key="a" {...TEMP} focus={[1, 2]} />, 'Look for the steepest line going up.'],
      ['8 → 9 am: +2. 9 → 10 am: +3. 10 → 11 am: +2.', 'Work out each change from the readings.'],
      ['The biggest increase is 3 °C.', ''],
    ], 'Between 9 am and 10 am, by 3 °C.'),
    wo('lg-wo', 'Read the scale, not the gridlines', ['Each gridline is 1, so 11 am shows 29 °C', <Eq key="w">29 °C?</Eq>], ['Each gridline is 2 and the scale starts at 24, so 11 am shows 33 °C', <Eq key="r">33 °C</Eq>], 'Two things must be checked before any reading: where the scale *starts*, and how much each line *stands for*.'),
    rem('tl-rem', 'Tables and line graphs', [
      ['table', 'rows and columns, with totals'],
      ['headings', 'read them first'],
      ['line graph', 'change over time'],
      ['scale', 'where it starts, and what each line is worth'],
      ['up / down', 'increase / decrease; steepest is biggest'],
    ]),
    chk('lg-chk', [
      ['What was the temperature at 1 pm?', '29 °C'],
      ['By how much did it fall from 12 pm to 1 pm?', '3 °C'],
      ['When was it warmest?', '11 am'],
      ['Why must you check where the scale starts?', 'Because it may not start at zero, and readings would be wrong.'],
      ['The line between two points is flat. What does that mean?', 'No change between those times.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 5: fractions
  'tb4a-c5-mixed': [
    ex('mx-what', 'Mixed numbers', [
      ['2 whole pies and 3/4 of a pie make *2 3/4* pies: *two and three-quarters*.', <Pies key="a" f={[11, 4]} />],
      ['A *mixed number* is a whole number and a proper fraction written together.', <Eq key="b">2 3/4 = 2 + 3/4</Eq>],
      ['The little plus sign is invisible but real: 2 3/4 means 2 *and* 3/4, not 2 times 3/4.', <Word key="c" colour="#e8423f">2 and 3/4</Word>],
      ['On a number line, 2 3/4 is *3 quarters past 2*, so it sits between 2 and 3.', <FracLine key="d" to={3} d={4} points={[{ f: [11, 4], label: '2 3/4' }]} />],
      ['The fraction part is always *less than 1*. If it were more, another whole could be made.', <Word key="e">the fraction part is proper</Word>],
      ['Write the fraction part in simplest form: 1 2/4 = *1 1/2*.', <Eq key="f">1 2/4 = 1 1/2</Eq>],
    ], {
      notes: ['Children sometimes read 2 3/4 as a multiplication. Say “two and three-quarters” aloud every time, and have them do the same.'],
      ask: ['Between which two whole numbers is 4 2/3?', 'Why can the fraction part never be 5/4?', 'Simplify 2 6/8.'],
    }),
    chk('mx-chk', [
      ['Write the mixed number for 3 wholes and 1/5.', '3 1/5'],
      ['Between which two whole numbers is 4 2/3?', '4 and 5'],
      ['Simplify 2 6/8.', '2 3/4'],
      ['Which is nearer to 3: 2 3/4 or 3 1/2?', '2 3/4', 'It is 1/4 away; the other is 1/2 away.'],
      ['Mark 1 1/2 on a number line from 0 to 2.', 'halfway between 1 and 2'],
    ]),
  ],
  'tb4a-c5-improper': [
    ex('im-what', 'Improper fractions', [
      ['A *proper fraction* is less than 1: its numerator is smaller than its denominator, as in 3/4.', <FracStrip key="a" f={[3, 4]} />],
      ['4/4 is exactly *one whole*: four of the four parts.', <FracStrip key="b" f={[4, 4]} />],
      ['An *improper fraction* has a numerator *equal to or greater than* its denominator, so 7/4 is more than 1.', <Pies key="c" f={[7, 4]} />],
      ['Nothing is wrong with it. 7/4 simply counts 7 quarters, and 7 quarters is more than a whole.', <Word key="c2" colour="#3d7be0">just counting quarters</Word>],
      ['Count the quarters along a number line: 1/4, 2/4, 3/4, 4/4, 5/4, 6/4, 7/4 …', <FracLine key="d" to={2} d={4} tickLabels="improper" points={[{ f: [7, 4], label: '7/4' }]} />],
      ['So every improper fraction has a mixed-number twin sitting at the same point on the line.', <Eq key="e">7/4 = 1 3/4</Eq>],
    ], {
      notes: ['The word “improper” suggests something is wrong. Say outright that it is only a name, and that improper fractions are often the easier form to calculate with.'],
      ask: ['Is 9/8 proper or improper?', 'How many thirds make 2 wholes?', 'Where is 7/4 on the number line?'],
    }),
    chk('im-chk', [
      ['Is 9/8 proper or improper?', 'improper'],
      ['Is 5/5 more than, equal to, or less than 1?', 'equal to 1'],
      ['How many thirds make 2 wholes?', '6/3'],
      ['Write an improper fraction equal to 2.', 'e.g. 8/4, 6/3, 10/5'],
      ['Is 7/8 more or less than 1? How do you know?', 'less: the top is smaller than the bottom'],
    ]),
  ],
  'tb4a-c5-convert': [
    ex('cv-how', 'Mixed numbers and improper fractions', [
      ['2 3/4 → *count the quarters*: each whole is 4 quarters, so 2 wholes make 8, and 8 + 3 = *11/4*.', <Pies key="a" f={[11, 4]} />],
      ['The shortcut: *whole × denominator + numerator*. That is simply counting the parts quickly.', <Eq key="b">2 3/4 = (2 × 4 + 3)/4 = 11/4</Eq>],
      ['Going back, *make wholes*: in 17/5, every 5 fifths is one whole, so 17 ÷ 5 = 3 R 2.', <Pies key="c" f={[17, 5]} size={3.4} />],
      ['3 wholes and 2 fifths left: *3 2/5*. The quotient gives the wholes and the remainder gives the fraction.', <Eq key="d">17/5 = 3 2/5</Eq>],
      ['So converting is multiplying one way and dividing the other. Nothing new, just counting the parts.', <Table key="e" head={['direction', 'do']} rows={[['mixed → improper', '× then +'], ['improper → mixed', '÷, and keep the remainder']]} />],
      ['Simplify at the end if you can: 10/4 = 2 2/4 = *2 1/2*.', <Eq key="f">10/4 = 2 1/2</Eq>],
    ], {
      notes: ['Derive both shortcuts from counting the parts. A child who has counted eleven quarters in two and three-quarter pies will not write 5/4.'],
      ask: ['How many quarters in 2 wholes? And altogether?', 'In 17 ÷ 5 = 3 R 2, what do the 3 and the 2 mean?'],
    }),
    wo('cv-wo', 'Multiply the whole by the denominator', ['2 3/4 = (2 + 3)/4 = 5/4', <Eq key="w">5/4?</Eq>], ['2 3/4 = (2 × 4 + 3)/4 = 11/4', <Eq key="r">11/4</Eq>], 'Each whole is *4* quarters, not 1 quarter. And 5/4 is only a little more than 1, nowhere near 2 3/4, so the answer cannot be right.'),
    rem('cv-rem', 'Converting', [
      ['mixed → improper', 'whole × denominator + numerator'],
      ['improper → mixed', 'divide: wholes, then the remainder'],
      ['why', 'both are just counting the parts'],
      ['check', 'is the size roughly right?'],
      ['finish', 'simplify the fraction part'],
    ]),
    chk('cv-chk', [
      ['Write 3 1/3 as an improper fraction.', '10/3'],
      ['Write 23/6 as a mixed number.', '3 5/6'],
      ['Write 14/4 as a mixed number in simplest form.', '3 1/2'],
      ['Write 5 as an improper fraction with denominator 3.', '15/3'],
      ['Which is greater: 9/4 or 2 1/2?', '2 1/2', '2 1/2 = 10/4.'],
    ]),
  ],
  'tb4a-c5-compare': [
    ex('fcp-how', 'Comparing fractions', [
      ['*Compare with 1 first*: 3/4 < 1 and 5/4 > 1, so 3/4 < 5/4 with no working at all.', <Col key="a"><FracStrip f={[3, 4]} /><FracStrip f={[5, 4]} colour={BLUE} /></Col>],
      ['That one glance settles many questions, so always take it before calculating.', <Word key="b" colour="#3d7be0">less than 1, or more?</Word>],
      ['*Mixed numbers*: compare the wholes first. 2 1/8 > 1 7/8, because 2 > 1.', <Eq key="c">2 1/8 &gt; 1 7/8</Eq>],
      ['*Different denominators*: rename both to the same denominator. For 7/4 and 5/3, twelfths will do.', <Eq key="d">7/4 = 21/12, 5/3 = 20/12</Eq>],
      ['Then 21/12 > 20/12, so *7/4 > 5/3*. They were very close, which is why the working was needed.', <Eq key="e">7/4 &gt; 5/3</Eq>],
      ['Twelve was chosen as a *common multiple* of 4 and 3, exactly as in Chapter 2.', <Eq key="f">12 = 4 × 3</Eq>],
    ], {
      notes: ['Comparing with 1 is the quick move children never think of. Model it out loud before every comparison this chapter.'],
      ask: ['Is each fraction more or less than 1?', 'What denominator could both be changed to?', 'Which is greater, 2 1/3 or 7/3?'],
    }),
    rem('fr-rem', 'Fractions', [
      ['proper', 'less than 1'],
      ['improper', 'equal to or more than 1'],
      ['mixed → improper', 'whole × denominator + numerator'],
      ['improper → mixed', 'divide: wholes and what is left'],
      ['compare', 'with 1 first, then the wholes, then rename'],
    ]),
    chk('fcp-chk', [
      ['Which is greater: 9/10 or 11/10?', '11/10'],
      ['Which is greater: 2 1/3 or 7/3?', 'They are equal: 7/3 = 2 1/3.'],
      ['Order from the smallest: 3/2, 5/6, 1 1/3', '5/6, 1 1/3, 3/2'],
      ['Which is greater: 7/8 or 9/8? Answer without working.', '9/8', 'One is less than 1, the other more.'],
      ['Which is greater: 5/6 or 7/9?', '5/6', '15/18 and 14/18.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 6: fractions (2)
  'tb4a-c6-addsub': [
    ex('as-how', 'Adding and subtracting unlike fractions', [
      ['1/2 + 1/3: halves and thirds are *different-sized* parts, so they cannot be added as they are.', <Col key="a"><FracStrip f={[1, 2]} /><FracStrip f={[1, 3]} colour={BLUE} /></Col>],
      ['Only parts of the *same size* can be counted together. That is the whole difficulty, and the whole solution.', <Word key="b" colour="#3d7be0">make the parts match</Word>],
      ['Rename both as *sixths*: 1/2 = 3/6 and 1/3 = 2/6. Six is a common multiple of 2 and 3.', <Col key="c"><FracStrip f={[3, 6]} /><FracStrip f={[2, 6]} colour={BLUE} /></Col>],
      ['Now they can simply be counted: 3/6 + 2/6 = *5/6*.', <FracStrip key="d" f={[5, 6]} colour={GREEN} />],
      ['Subtract in exactly the same way: 3/4 − 1/6 → 9/12 − 2/12 = *7/12*.', <Eq key="e">3/4 − 1/6 = 9/12 − 2/12 = 7/12</Eq>],
      ['With mixed numbers, deal with the fractions and then tidy up: 1 1/2 + 2/3 = 1 3/6 + 4/6 = 1 7/6 = *2 1/6*.', <Eq key="f" size={0.85}>1 1/2 + 2/3 = 2 1/6</Eq>],
    ], {
      notes: [
        'Common multiples from Chapter 2 do the work here. Say so explicitly: this is why that chapter came first.',
        'Sense-check every answer. A sum must be bigger than either part, and that single test catches the classic 1/2 + 1/3 = 2/5.',
      ],
      ask: ['Why can we not add halves and thirds straight away?', 'What size of part suits both?', 'Should the answer be more or less than 1/2?'],
    }),
    exWhy('as-why', 'Why we cannot just add the numbers', [
      ['1/2 + 1/3 = 2/5 looks tidy, but 2/5 is *less* than 1/2.', <Col key="a"><FracStrip f={[1, 2]} /><FracStrip f={[2, 5]} colour={RED} /></Col>],
      ['Adding something cannot make the answer smaller, so it must be wrong.', <Word key="b" colour="#e8423f">adding made it smaller?</Word>],
      ['The trouble is that the bottom numbers name *different-sized* parts. Adding them adds the names, not the amounts.', <Col key="c"><FracStrip f={[1, 2]} /><FracStrip f={[1, 3]} colour={BLUE} /></Col>],
      ['Rename to sixths and the parts are the same size, so counting them works: 3/6 + 2/6 = 5/6.', <FracStrip key="d" f={[5, 6]} colour={GREEN} />],
      ['So the renaming is not a rule to remember. It is the step that makes adding mean anything at all.', <Eq key="e">5/6 &gt; 1/2 ✓</Eq>],
    ], { ask: ['How can you tell straight away that 2/5 is wrong?'] }),
    wk('as-wk', 'Subtracting from a whole number', '3 − 1 2/5 = ?', [
      ['3 = 2 5/5', 'Rename one of the wholes as 5/5.'],
      ['2 5/5 − 1 2/5 = 1 3/5', 'Wholes: 2 − 1. Fifths: 5 − 2.'],
      ['Check: 1 3/5 + 1 2/5 = 3 ✓', ''],
    ], '1 3/5'),
    wo('as-wo', 'Rename before adding', ['1/2 + 1/3 = 2/5', <Eq key="w">2/5?</Eq>], ['1/2 + 1/3 = 3/6 + 2/6 = 5/6', <Eq key="r">5/6</Eq>], '2/5 is *less* than 1/2, and adding cannot make an amount smaller. Rename both into the same-sized parts first.'),
    rem('as-rem', 'Unlike fractions', [
      ['same parts first', 'rename to a common denominator'],
      ['which one', 'a common multiple of the two denominators'],
      ['then', 'add or subtract the numerators only'],
      ['mixed numbers', 'tidy 1 7/6 into 2 1/6'],
      ['check', 'a sum is bigger than either part'],
    ]),
    chk('as-chk', [
      ['1/4 + 2/3 = ?', '11/12'],
      ['5/6 − 1/2 = ?', '1/3', '5/6 − 3/6 = 2/6.'],
      ['2 1/4 + 1 3/8 = ?', '3 5/8'],
      ['1/3 + 1/4 = ?', '7/12'],
      ['Without working it out, is 2/3 + 1/4 more or less than 1? Why?', 'less: 2/3 + 1/3 would be 1, and 1/4 < 1/3'],
    ]),
  ],
  'tb4a-c6-word1': [
    wk('fw-wk', 'Fractions of a measure', 'Joel bought 3/4 kg of flour and used 1/3 kg for a cake. How much was left?', [
      ['3/4 − 1/3', 'Left = bought − used.'],
      ['= 9/12 − 4/12', 'Common denominator: 12.'],
      ['= 5/12', ''],
      ['Check: 5/12 + 4/12 = 9/12 = 3/4 ✓', ''],
    ], '5/12 kg of flour was left.'),
    ex('fw-time', 'Fractions of an hour, a metre, a litre', [
      ['A fraction of a unit is found by sharing the unit into the denominator and taking the numerator.', <Word key="a" colour="#3d7be0">share, then take</Word>],
      ['1 hour = 60 minutes, so a quarter of an hour is 15 min, and 3/4 h = 3 × 15 = *45 min*.', <Eq key="b">3/4 h = 45 min</Eq>],
      ['1 m = 100 cm, so a fifth of a metre is 20 cm, and 2/5 m = 2 × 20 = *40 cm*.', <Eq key="c">2/5 m = 40 cm</Eq>],
      ['1 ℓ = 1000 ml, so 1/4 ℓ = *250 ml*.', <Eq key="d">1/4 ℓ = 250 ml</Eq>],
      ['Notice that it is the same unitary method as “3/5 of 40”: find one part, then multiply.', <Eq key="e">1 part, then × the numerator</Eq>],
    ], { notes: ['Half an hour as 30 minutes is already known. Build the rest of the chapter on that single familiar fact.'], ask: ['How many minutes in 1/3 of an hour?', 'How many millilitres in 3/4 of a litre?'] }),
    chk('fw-chk', [
      ['Ivy walked 2/3 km and then 1/6 km. How far did she walk?', '5/6 km'],
      ['How many minutes is 1/3 h?', '20 min'],
      ['How many centimetres is 3/4 m?', '75 cm'],
      ['How many millilitres is 2/5 ℓ?', '400 ml'],
      ['A tin held 1 kg. 2/5 kg was used. How much is left?', '3/5 kg (600 g)'],
    ]),
  ],
  'tb4a-c6-set': [
    ex('st-how', 'A fraction of a set', [
      ['What is 2/3 of 12? First put the 12 into *3 equal groups*, because the denominator is 3.', <DotSet key="a" total={12} marked={0} groups={3} />],
      ['Each group has 12 ÷ 3 = *4*. The denominator says how many groups; the counters say how big each is.', <Word key="b" colour="#3d7be0">denominator → groups</Word>],
      ['Now take *2 groups*, because the numerator is 2: 2 × 4 = *8*.', <DotSet key="c" total={12} marked={8} groups={3} />],
      ['With bar units: 3/5 of 40. Five units make 40, so 1 unit = 8 and 3 units = *24*.', <BarModel key="d" rows={[{ parts: [8, 8, 8, 8, 8].map((v, i) => ({ v, label: i < 3 ? '?' : '', tone: (i < 3 ? 1 : 0) as 0 | 1 })) }]} total={{ v: 40 }} />],
      ['Or multiply directly: 3/5 × 40 = (3 × 40)/5 = 120/5 = *24*. The same answer, the same thinking.', <Eq key="e">3/5 × 40 = 24</Eq>],
      ['Either way: *divide by the denominator, multiply by the numerator*.', <Word key="f">÷ bottom, × top</Word>],
    ], {
      notes: ['This is the unitary method again. Keep using the words “one unit”, which will carry straight into P5 ratio and percentage work.'],
      ask: ['How many groups, and how big is each?', 'What is 1 unit worth?', 'What is 5/6 of 42?'],
    }),
    chk('st-chk', [
      ['1/4 of 28 = ?', '7'],
      ['3/4 of 28 = ?', '21'],
      ['5/6 of 42 = ?', '35'],
      ['2/5 of 45 = ?', '18'],
      ['3/8 of a class of 32 wear glasses. How many is that?', '12'],
    ]),
  ],
  'tb4a-c6-word2': [
    wk('sw-wk', 'Spent and left', 'Yuna had $60 and spent 2/5 of it on a book. How much did she have left?', [
      [<BarModel key="a" unit="$" rows={[{ parts: [{ v: 12, label: '$12' }, { v: 12, label: '$12' }, { v: 12, label: '', tone: 1 }, { v: 12, label: '', tone: 1 }, { v: 12, label: '', tone: 1 }] }]} total={{ v: '$60' }} />, 'Five units make $60.'],
      ['1 unit = $60 ÷ 5 = $12', ''],
      ['She spent 2 units, so 3 units are left: 3 × $12 = $36', ''],
      ['Or straight to the answer: 3/5 of $60 = $36 ✓', ''],
    ], 'She had $36 left.'),
    wk('sw-back', 'Working backwards', 'After spending 3/4 of his money, Isaac had $15 left. How much had he at first?', [
      ['Left: 1 − 3/4 = 1/4', 'First ask what fraction is *left*.'],
      ['1 unit = $15', 'That 1/4 is one unit of four.'],
      ['4 units = 4 × $15 = $60', ''],
      ['Check: 3/4 of $60 = $45 spent, leaving $15 ✓', ''],
    ], 'He had $60 at first.'),
    tw('sw-tw', 'Two ways to find what is left', 'Yuna had $60 and spent 2/5 of it. How much is left?',
      ['Find the part spent, then subtract', [<Eq key="a1">2/5 of $60 = $24</Eq>, <Eq key="a2">$60 − $24 = $36</Eq>]],
      ['Find the fraction left, then take it', [<Eq key="b1">1 − 2/5 = 3/5</Eq>, <Eq key="b2">3/5 of $60 = $36</Eq>]],
      'Both are correct. Finding the fraction left is one step shorter and is the one to reach for, especially in two-part questions. Finding the part spent is better when the question also asks what was spent.'),
    rem('sw-rem', 'Fractions of a set', [
      ['denominator', 'how many equal groups (units)'],
      ['numerator', 'how many groups we take'],
      ['1 unit first', 'then multiply'],
      ['what is left', '1 − the fraction used'],
      ['backwards', 'the part you know is some units: find one'],
    ]),
    chk('sw-chk', [
      ['A class of 36 pupils: 5/9 are girls. How many boys?', '16', '4/9 of 36.'],
      ['A shop sold 2/3 of its 48 cakes. How many were left?', '16'],
      ['After giving away 2/5 of her stickers, Mei had 18 left. How many had she at first?', '30', '3 units = 18, so 1 unit = 6.'],
      ['3/7 of a journey is 21 km. How long is the whole journey?', '49 km'],
      ['Sam spent 1/4 of his money and then 1/2 of what was left. What fraction of his money is left now?', '3/8'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 7: angles
  'tb4a-c7-naming': [
    ex('nm-how', 'Naming angles', [
      ['An angle is made by two *arms* meeting at a *vertex*. Here the arms are BA and BC, and the vertex is B.', <NamedAngle key="a" deg={55} letters={['A', 'B', 'C']} />],
      ['A drawing may have several angles, so we need a way to say *which one* we mean.', <Word key="b" colour="#3d7be0">which angle?</Word>],
      ['Name it with *three letters*, the *vertex in the middle*: *∠ABC*, or ∠CBA, which is the same angle.', <NamedAngle key="c" deg={55} letters={['A', 'B', 'C']} mark="∠ABC" />],
      ['Or with *one letter* written inside the angle: ∠x. That is handy when the arms have no names.', <NamedAngle key="d" deg={55} letters={['A', 'B', 'C']} mark="x" />],
      ['Angles are measured in *degrees* (°). A right angle is *90°* and a full turn is *360°*.', <Table key="e" head={['turn', 'degrees']} rows={[['quarter (right angle)', '90°'], ['half (straight line)', '180°'], ['full', '360°']]} />],
      ['A degree is 1/360 of a full turn, which is why 360 keeps appearing.', <Eq key="f">360° = one full turn</Eq>],
    ], {
      notes: ['The three-letter naming only makes sense once a diagram has more than one angle at a point. Draw such a diagram before introducing it.'],
      ask: ['In ∠PQR, which point is the vertex?', 'How many degrees in half a turn?', 'Why do we need three letters?'],
    }),
    wo('nm-wo', 'The vertex goes in the middle', ['∠BAC', <NamedAngle key="w" deg={55} letters={['A', 'B', 'C']} />], ['∠ABC', <NamedAngle key="r" deg={55} letters={['A', 'B', 'C']} mark="✓" />], '∠BAC would be the angle at *A*, which is a different angle. The middle letter is always the vertex.'),
    chk('nm-chk', [
      ['In ∠PQR, which point is the vertex?', 'Q'],
      ['How many degrees in a right angle?', '90°'],
      ['An angle is smaller than a right angle. Is it more or less than 90°?', 'less'],
      ['How many degrees in a full turn?', '360°'],
      ['∠XYZ and ∠ZYX: are they the same angle?', 'yes: the vertex Y is in the middle of both'],
    ]),
  ],
  'tb4a-c7-measure': [
    ex('ms-how', 'Measuring with a protractor', [
      ['A *protractor* measures angles in degrees. It has *two scales*, one running from each side, 0° to 180°.', <AngleOnProtractor key="a" deg={50} protractor />],
      ['*Estimate first*: is the angle smaller or bigger than a right angle? That tells you which scale to trust.', <Row key="b"><AngleOnProtractor deg={50} size={12} /><Cap>about half a right angle</Cap></Row>],
      ['Place the *centre* of the protractor exactly on the *vertex*.', <AngleOnProtractor key="c" deg={50} />],
      ['Line up the *base line* with one arm.', <AngleOnProtractor key="d" deg={50} />],
      ['Read the scale that starts at *0° on that arm*. Here it reads *50°*.', <AngleOnProtractor key="e" deg={50} />],
      ['Then check against the estimate: 50° is less than 90°, as expected, so the reading is sensible.', <Eq key="f">50° &lt; 90° ✓</Eq>],
    ], {
      notes: [
        'Estimating first, acute or obtuse, is what saves children from reading the wrong scale. Make it the first step, not an afterthought.',
        'Give angles drawn with short arms so children must extend them to reach the scale. It is a common difficulty in practice.',
      ],
      ask: ['Is this angle acute or obtuse? So roughly what should it read?', 'Where does the centre of the protractor go?', 'Which of the two scales do we read?'],
    }),
    wo('ms-wo', 'Use the scale that starts at 0', ['The angle is 130°', <AngleOnProtractor key="w" deg={50} size={14} />], ['The angle is 50°', <AngleOnProtractor key="r" deg={50} size={14} />], 'The arm lies on 0° of the inner scale, so that is the scale to read. The estimate also says acute, and 130° is obtuse.'),
    chk('ms-chk', [
      ['Is an angle of 140° smaller or bigger than a right angle?', 'bigger'],
      ['Where do you put the centre of the protractor?', 'on the vertex'],
      ['An acute angle reads 35° or 145°. Which is right?', '35°'],
      ['Why estimate before measuring?', 'To know which of the two scales to read.'],
      ['An obtuse angle reads 60° or 120°. Which is right?', '120°'],
    ]),
  ],
  'tb4a-c7-drawing': [
    wk('dr-wk', 'Drawing an angle', 'Draw ∠PQR = 70°.', [
      ['Draw one arm, QR, with a ruler, and mark the vertex Q.', ''],
      ['Put the protractor’s centre on Q and its base line along QR.', ''],
      ['Find 0° on QR’s side and count up to 70°, then make a dot and call it P.', 'Use the scale that starts at 0° on QR.'],
      ['Remove the protractor and join Q to P. Check: 70° is less than a right angle ✓', ''],
    ], '∠PQR = 70°', <AngleOnProtractor deg={70} />),
    rem('an-rem', 'Angles', [
      ['∠ABC', 'the vertex goes in the middle'],
      ['degrees', 'right angle 90°, straight line 180°, full turn 360°'],
      ['protractor', 'centre on the vertex, base along an arm'],
      ['estimate', 'acute or obtuse? then read'],
      ['check', 'does the reading match the estimate?'],
    ]),
    chk('dr-chk', [
      ['What do you do first when drawing an angle?', 'draw one arm and mark the vertex'],
      ['To draw 120°, which scale do you read?', 'the one that starts at 0° on the arm you drew'],
      ['After drawing 150°, how can you check it quickly?', 'It should be clearly obtuse, nearer a straight line than a right angle.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 8: squares and rectangles
  'tb4a-c8-properties': [
    ex('pr-what', 'Properties of squares and rectangles', [
      ['A *rectangle* has *4 right angles*, and its *opposite sides are equal* and *parallel*.', <Quad key="a" kind="rectangle" />],
      ['A *square* has 4 right angles and *all 4 sides equal*, so a square is a special rectangle.', <Quad key="b" kind="square" />],
      ['Every square is a rectangle, but not every rectangle is a square. The words are not interchangeable.', <Word key="c" colour="#3d7be0">square ⊂ rectangle</Word>],
      ['In both shapes, *neighbouring sides are perpendicular*: AB ⊥ BC.', <Quad key="d" kind="rectangle" marks={['angles']} />],
      ['The right angles let us find *unknown angles*: if one part of a corner is 35°, the other is 90° − 35° = *55°*.', <CornerSplit key="e" kind="rectangle" given={35} />],
      ['So the properties are not facts to recite. They are the tools for working something out.', <Eq key="f">90° − 35° = 55°</Eq>],
    ], {
      notes: [
        'A square being a special rectangle is a first taste of classification. Expect resistance, and settle it against the definition rather than by assertion.',
        'Move quickly from listing properties to using them. The corner-splitting questions are the point of the chapter.',
      ],
      ask: ['Is a square a rectangle? Check it against the definition.', 'How many right angles has a rectangle?', 'One part of a corner is 47°. What is the other?'],
    }),
    wk('pr-wk', 'An unknown angle', 'ABCD is a square. At one corner, ∠y and 28° together make the whole angle. Find ∠y.', [
      ['The whole corner is 90°.', 'Every angle of a square is a right angle.'],
      ['∠y = 90° − 28° = 62°', ''],
      ['Check: 62° + 28° = 90° ✓', ''],
    ], '∠y = 62°', <CornerSplit kind="square" given={28} />),
    chk('pr-chk', [
      ['How many right angles does a rectangle have?', '4'],
      ['A rectangle is 9 cm long. How long is the opposite side?', '9 cm'],
      ['∠x and 47° make a right angle. Find ∠x.', '43°'],
      ['Is every rectangle a square?', 'no'],
      ['Two angles of a corner of a rectangle are ∠a and 62°. Find ∠a.', '28°'],
    ]),
  ],
  'tb4a-c8-drawing': [
    wk('sq-wk', 'Drawing a rectangle', 'Draw a rectangle ABCD, 6 cm by 4 cm.', [
      ['Draw AB = 6 cm with a ruler.', ''],
      ['At B, draw a right angle with a set square and mark C 4 cm up.', ''],
      ['At A, draw a right angle and mark D 4 cm up.', ''],
      ['Join D to C, then check that DC = 6 cm and every angle is 90°.', 'If DC is not 6 cm, one of the right angles is out.'],
    ], 'Rectangle ABCD, 6 cm by 4 cm.', <Quad kind="rectangle" />),
    rem('sq-rem', 'Squares and rectangles', [
      ['rectangle', '4 right angles; opposite sides equal and parallel'],
      ['square', '4 right angles; all 4 sides equal'],
      ['square is special', 'every square is a rectangle'],
      ['unknown angle', '90° minus the part you know'],
      ['check a drawing', 'the fourth side should come out right'],
    ]),
    chk('sq-chk', [
      ['On square grid paper, a square has a side of 3 squares. How many squares long is each other side?', '3'],
      ['Which tool helps you draw a right angle?', 'a set square or a protractor'],
      ['You draw a rectangle and the fourth side is 1 cm out. What has gone wrong?', 'One of the right angles is not quite 90°.'],
    ]),
  ],
}
