import type { SlideDef } from './decks'
import { Cap, Col, Eq, Row, chk, ex, exReal, exWhy, rem, tw, wk, wo } from './teach'
import { Arr, B10, Groups, LDiv, NLine, PV, Table, Things, Vert, Word } from './teach-vis'
import { BarModel } from './p2'
import { BarGraph } from './p3'
import { CashRow } from './b1b'
import { tableTeach } from './teach-tables'

/** Teaching slides for Textbook 3A. */

const TH = ['Thousands', 'Hundreds', 'Tens', 'Ones']
const T6 = tableTeach(6)
const T7 = tableTeach(7)
const T8 = tableTeach(8)
const T9 = tableTeach(9)
const BLUE = '#3d7be0'
const ORANGE = '#ff9a2e'

export const TEACH_3A: Record<string, SlideDef[]> = {
  // ---------------------------------------------------------------- Ch 1: numbers to 10 000
  'tb3a-c1-count': [
    ex('c-th', 'Counting in thousands', [
      ['*10 hundreds make 1 thousand*. A thousand is a big cube made of 10 flats.', <Row key="a"><B10 h={10} size={0.5} /><Cap>=</Cap><B10 th={1} size={0.7} /></Row>],
      ['It is the same trade we have made since Primary 1: ten of one place makes *one of the next*.', <Col key="b"><Eq size={0.8}>10 ones = 1 ten</Eq><Eq size={0.8}>10 tens = 1 hundred</Eq><Eq size={0.8}>10 hundreds = 1 thousand</Eq></Col>],
      ['Count in thousands: 1000, 2000, 3000 … 9000, *10 000*. Ten thousands make *ten thousand*.', <B10 key="c" th={5} size={0.6} />],
      ['To count a big set, start with the *biggest* blocks: 3 thousands, 2 hundreds, 4 tens, 5 ones.', <B10 key="d" th={3} h={2} t={4} o={5} size={0.55} />],
      ['Count on: 1000, 2000, *3000*, 3100, *3200*, 3210, 3220, 3230, *3240*, 3241 … *3245*.', <Eq key="e" size={0.8}>3000 → 3200 → 3240 → 3245</Eq>],
      ['Counting on past a thousand: 2997, 2998, 2999, *3000*. Nine hundreds, nine tens and nine ones all roll over at once.', <NLine key="f" from={2995} to={3003} jumps={[{ from: 2998, to: 2999 }, { from: 2999, to: 3000, colour: '#e8423f' }]} />],
    ], {
      notes: [
        'The thousand cube is worth showing beside the hundred flat. Children who have only seen the numeral have no feeling for how much bigger a thousand is.',
        'Counting on from 2997 is the beat that matters. Three places roll over together, and that is the same double trade met at 199 in Primary 2, one place further along.',
      ],
      ask: ['How many hundreds make a thousand?', 'What comes after 2999? Which digits changed?', 'Count on in thousands from 1450 with me.'],
    }),
    exReal('c-real', 'Where thousands turn up', [
      ['A packet of paper holds 500 sheets. Two packets are a thousand.', <Things key="a" n={10} sprite="book" cols={5} />],
      ['A stadium holds a few thousand people, a school a thousand pupils, a book a few hundred pages.', <Word key="b">stadium · school · library</Word>],
      ['Money reaches thousands quickly: a bicycle, a fridge, a term of school fees.', <CashRow key="c" cs={[1000, 1000, 1000]} />],
      ['Nobody counts these one by one. We group in thousands for the same reason we group in tens.', <B10 key="d" th={2} h={3} size={0.5} />],
      ['So a 4-digit number can be read at a glance: the digits name the groups already.', <PV key="e" heads={TH} digits={[2, 3, 0, 0]} values={['2000', '300', '0', '0']} size={0.75} />],
    ], { scene: 'class', ask: ['Where have you seen a number in the thousands this week?'] }),
    wo('c-wo', 'Every place needs a digit', ['4 thousands and 6 tens = 460', <Eq key="w">460?</Eq>], ['4 thousands, 0 hundreds, 6 tens, 0 ones = 4060', <PV key="r" heads={TH} digits={[4, 0, 6, 0]} size={0.7} />], 'With no hundreds and no ones, we still write 0 in those places. Without the zeros, every digit slides into the wrong place, and 460 is only four hundred and sixty.'),
    rem('c-rem', 'Counting to 10 000', [
      ['10 hundreds', '= 1 thousand'],
      ['10 thousands', '= 10 000'],
      ['every place', 'is ten of the place on its right'],
      ['biggest first', 'count thousands, then hundreds, tens, ones'],
      ['roll over', '2999 + 1 = 3000: three places change at once'],
    ]),
    chk('c-chk', [
      ['What comes after 4999?', '5000'],
      ['Count in hundreds: 7800, 7900, ?', '8000'],
      ['How many thousands make 10 000?', '10'],
      ['What number is 6 thousands, 3 tens and 2 ones?', '6032', 'No hundreds, so a 0 holds that place.'],
      ['Count on in thousands from 1450. Say the next three numbers.', '2450, 3450, 4450', 'Only the thousands digit changes.'],
    ]),
  ],
  'tb3a-c1-thto': [
    ex('p-pv', 'Thousands, hundreds, tens and ones', [
      ['A 4-digit number has *four places*: thousands, hundreds, tens and ones.', <PV key="a" heads={TH} digits={[4, 3, 6, 2]} size={0.8} />],
      ['Each digit’s *value* depends on its place: in 4362 the 4 is worth *4000*, the 3 is worth *300*, the 6 is worth *60* and the 2 is worth *2*.', <PV key="b" heads={TH} digits={[4, 3, 6, 2]} values={['4000', '300', '60', '2']} size={0.8} />],
      ['So 4362 = 4000 + 300 + 60 + 2. This is the *expanded form*, and it is simply what the digits already say.', <Eq key="c" size={0.85}>4362 = 4000 + 300 + 60 + 2</Eq>],
      ['In words: *four thousand, three hundred and sixty-two*. Say the thousands, then the hundreds, then “and” the rest.', <Word key="d">four thousand, three hundred and sixty-two</Word>],
      ['*Zero* holds a place: 5030 is five thousand and thirty: 5 thousands, *0 hundreds*, 3 tens, *0 ones*.', <PV key="e" heads={TH} digits={[5, 0, 3, 0]} size={0.8} hi={1} />],
      ['Watch the difference a place makes: the 3 in 4362 is worth 300, but in 4236 it is worth only 30.', <Table key="f" head={['number', 'the 3 is worth']} rows={[['4362', '300'], ['4236', '30'], ['3462', '3000']]} />],
    ], {
      notes: [
        'Ask for the value of a named digit, not just its name. “What is the 3 worth?” is the question that reveals whether place value is understood.',
        'Expanded form is the bridge to column arithmetic. Children who can write 4362 as 4000 + 300 + 60 + 2 understand why columns are added separately.',
      ],
      ask: ['In 5278, what is the 2 worth?', 'Write 6045 in expanded form.', 'Which digit in 3738 is worth the most? Which is worth the least?'],
    }),
    exWhy('p-why', 'Why zero is the hardest-working digit', [
      ['Zero means *none of these*, but it is not nothing: it holds the place open.', <PV key="a" heads={TH} digits={[5, 0, 3, 0]} size={0.8} hi={1} />],
      ['Take the zeros out of 5030 and you get 53. Every digit has slid three places to the right.', <Eq key="b">5030 → 53?</Eq>],
      ['So the zero is what keeps the 5 worth five thousand instead of fifty.', <PV key="c" heads={TH} digits={[5, 0, 3, 0]} values={['5000', '0', '30', '0']} size={0.75} />],
      ['That is why we never leave a gap: a gap says nothing, but a zero says *this place is empty*.', <Word key="d" colour="#e8423f">no gaps, write the 0</Word>],
      ['Only at the *front* is a zero left out: we write 462, not 0462.', <Eq key="e">0462 = 462</Eq>],
    ], { ask: ['Why can we drop the zero in 0462 but not in 4062?'] }),
    wk('p-wk', 'Build the number', 'Make the greatest and the smallest 4-digit number using the digits 7, 0, 4, 9 once each.', [
      ['Greatest: put the biggest digit first: 9740', 'Then the next biggest, and so on.'],
      ['Smallest: 0 cannot go first, or it is not a 4-digit number.', 'So start with the next smallest: 4.'],
      ['Smallest: 4079', 'Then 0, then 7, then 9.'],
      ['Check: 9740 and 4079 both use all four digits once ✓', ''],
    ], 'Greatest 9740, smallest 4079.'),
    wo('p-wo', 'Read the place, not just the digit', ['In 4236 the 3 is worth 300', <PV key="w" heads={TH} digits={[4, 2, 3, 6]} size={0.7} hi={2} />], ['In 4236 the 3 is in the tens place, so it is worth 30', <PV key="r" heads={TH} digits={[4, 2, 3, 6]} values={['4000', '200', '30', '6']} size={0.7} />], 'A digit’s value comes from *where* it sits. Name the place first, then say the value.'),
    rem('p-rem', 'Place value to 10 000', [
      ['four places', 'thousands, hundreds, tens, ones'],
      ['value', 'depends on the place the digit sits in'],
      ['expanded form', '4362 = 4000 + 300 + 60 + 2'],
      ['zero', 'holds an empty place open'],
      ['in words', 'thousands, hundreds, and then the rest'],
    ]),
    chk('p-chk', [
      ['What is the value of the 7 in 4712?', '700'],
      ['Write 3080 in words.', 'three thousand and eighty'],
      ['Write six thousand, five hundred and four in digits.', '6504', 'No tens, so a 0 holds that place.'],
      ['2000 + 500 + 8 = ?', '2508'],
      ['Make the smallest 4-digit number from 3, 0, 8, 1.', '1038', 'Zero cannot lead, so start with 1.'],
    ]),
  ],
  'tb3a-c1-compare': [
    ex('cp-how', 'Comparing 4-digit numbers', [
      ['First count the digits: a 4-digit number is always greater than a 3-digit number. *1001 > 999*.', <Eq key="a">1001 &gt; 999</Eq>],
      ['Same number of digits? Compare from the *left*, because the left-hand place is worth the most.', <Word key="b" colour="#3d7be0">start at the biggest place</Word>],
      ['4352 and 4325 both have 4 thousands and 3 hundreds, so neither has won yet.', <Table key="c" head={['', 'Th', 'H', 'T', 'O']} rows={[['4352', 4, 3, 5, 2], ['4325', 4, 3, 2, 5]]} />],
      ['Then the tens: 5 tens > 2 tens. So *4352 > 4325*, and we can stop: the ones cannot change it.', <Eq key="d">4352 &gt; 4325</Eq>],
      ['On a number line, the number further *right* is the greater one.', <NLine key="e" from={4300} to={4360} step={10} marks={[{ v: 4325, text: '4325', colour: BLUE }, { v: 4352, text: '4352', colour: '#e8423f' }]} />],
      ['To *order* a list, compare them all place by place: 3091, 3109, 3190, 3901.', <Eq key="f" size={0.85}>3091 &lt; 3109 &lt; 3190 &lt; 3901</Eq>],
    ], {
      notes: [
        'Ask why we may stop as soon as one place differs. The answer, that the remaining places together cannot make up the gap, is the heart of place value.',
        'Ordering four numbers that share digits, like 3091 and 3109, is the useful exercise. Random numbers can be sorted by eye and teach nothing.',
      ],
      ask: ['Why do we compare the thousands first?', 'Once the tens differ, why can we stop?', 'Is 999 ever bigger than a 4-digit number?'],
    }),
    tw('cp-tw', 'Two ways to order a list', 'Order from the greatest: 5420, 5042, 5402.',
      ['Compare place by place', [<Cap key="a1">All have 5 thousands.</Cap>, <Cap key="a2">Hundreds: 4, 0, 4.</Cap>, <Cap key="a3">5042 is smallest; then tens decide the other two.</Cap>, <Eq key="a4">5420, 5402, 5042</Eq>]],
      ['Line them up in columns', [<Cap key="b1">Write them one under the other.</Cap>, <Cap key="b2">Scan down each column from the left.</Cap>, <Eq key="b3">5420, 5402, 5042</Eq>], <Table key="bs" head={['Th', 'H', 'T', 'O']} rows={[[5, 4, 2, 0], [5, 0, 4, 2], [5, 4, 0, 2]]} />],
      'Comparing place by place is the method to hold in your head. Writing them in columns is worth the extra moment when the numbers use the same digits, which is exactly when mistakes happen.'),
    wo('cp-wo', 'Compare from the left, not the right', ['2899 > 3010 because 9 > 0', <Eq key="w">2899 &gt; 3010?</Eq>], ['3010 > 2899: 3 thousands > 2 thousands', <Eq key="r">3010 &gt; 2899</Eq>], 'The left-hand digit is worth the most. Three thousands beat two thousands however big the other digits look.'),
    rem('cp-rem', 'Comparing and ordering', [
      ['count digits', 'more digits means greater'],
      ['from the left', 'compare the biggest place first'],
      ['stop early', 'once one place differs, the rest cannot change it'],
      ['number line', 'further right is greater'],
      ['order', 'least to greatest, or greatest to least: read the question'],
    ]),
    chk('cp-chk', [
      ['Which is greater: 6705 or 6750?', '6750', 'Same thousands and hundreds; 5 tens > 0 tens.'],
      ['Fill in > or <: 8999 ? 9001', '<'],
      ['Order from the greatest: 5420, 5042, 5402', '5420, 5402, 5042'],
      ['Which is smaller: 4080 or 4008?', '4008', 'Same thousands and hundreds; 0 tens < 8 tens.'],
      ['Write a number between 3500 and 3510.', '3505 (any of 3501–3509)'],
    ]),
  ],
  'tb3a-c1-patterns': [
    ex('pt-how', 'Number patterns', [
      ['Adding *1, 10, 100 or 1000* changes just one digit, because it adds to just one place.', <Table key="a" head={['', 'Th', 'H', 'T', 'O']} rows={[['3456', 3, 4, 5, 6], ['+ 1000', 4, 4, 5, 6], ['+ 100', 3, 5, 5, 6], ['+ 10', 3, 4, 6, 6]]} />],
      ['That is why these sums can be done in your head: find the right place and change it.', <Eq key="b">3456 + 100 = 3556</Eq>],
      ['Unless the digit passes 9. Then we *rename*: 3950 + 100 = *4050*, because 10 hundreds make a thousand.', <Eq key="c">3950 + 100 = 4050</Eq>],
      ['To find a rule, look at the change between *two* numbers: 2405, 2505, 2605 … each is *100 more*.', <NLine key="d" from={2400} to={2700} step={100} jumps={[{ from: 2405, to: 2505, text: '+100' }, { from: 2505, to: 2605, text: '+100' }]} />],
      ['Check the rule on *every* pair before you use it. One pair can agree by accident.', <Word key="e">find the change → check it → continue</Word>],
      ['Patterns can count down too, and the rule is checked in exactly the same way.', <Eq key="f" size={0.85}>8320, 7320, 6320, 5320 … −1000</Eq>],
    ], {
      notes: [
        'Make the link to mental arithmetic explicit: adding 100 is easy precisely because it touches one place only. Renaming is the exception, and it is where the interest lies.',
        'Insist on checking the rule against a second pair. Children who fix on the first difference they see get caught by patterns that change step.',
      ],
      ask: ['What is 100 more than 6943? Which digit changed?', 'What is 100 more than 3950? Why did two digits change?', 'How can you be sure the rule is right?'],
    }),
    wk('pt-wk', 'Missing numbers', '8320, 7320, ?, 5320, 4320', [
      ['8320 − 7320 = 1000', 'The numbers are getting smaller.'],
      ['Check another pair: 5320 − 4320 = 1000 ✓', 'The rule holds, so it is subtract 1000.'],
      ['7320 − 1000 = 6320', ''],
    ], 'The missing number is 6320.'),
    wk('pt-wk2', 'A pattern that rolls over', '2970, 2980, 2990, ?, ?', [
      ['2980 − 2970 = 10', 'The rule is add 10.'],
      ['2990 + 10 = 3000', '9 tens and 1 ten make 10 tens, which is a hundred. Then 9 hundreds and 1 hundred make a thousand.'],
      ['3000 + 10 = 3010', ''],
    ], 'The next two numbers are 3000 and 3010.'),
    wo('pt-wo', 'Rename when a place passes 9', ['4990 + 10 = 49100', <Eq key="w">49100?</Eq>], ['4990 + 10 = 5000', <Eq key="r">5000</Eq>], 'A place can never hold 10. 9 tens + 1 ten = 10 tens = 1 hundred, and then 9 hundreds + 1 hundred = 1 thousand.'),
    chk('pt-chk', [
      ['100 more than 6943?', '7043'],
      ['1000 less than 5208?', '4208'],
      ['What comes next: 1250, 1260, 1270, ?', '1280'],
      ['What comes next: 4800, 4900, ?', '5000', '9 hundreds and 1 hundred make a thousand.'],
      ['Find the rule: 1200, 1450, 1700, 1950', 'add 250', 'Check it on two pairs.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 2: addition and subtraction
  'tb3a-c2-sumdiff': [
    ex('sd-what', 'Sum and difference', [
      ['The *sum* is the total when we add. The sum of 2450 and 1300 is 2450 + 1300 = *3750*.', <BarModel key="a" rows={[{ parts: [{ v: 2450, label: '2450' }, { v: 1300, label: '1300', tone: 1 }] }]} total={{ v: 'sum ?' }} />],
      ['The *difference* is how much more one number is than another. Draw the two bars and look at the gap.', <BarModel key="b" rows={[{ name: 'A', parts: [{ v: 1300, label: '1300' }, { v: 1150, label: 'difference', tone: 3 }] }, { name: 'B', parts: [{ v: 1300, label: '1300', tone: 1 }] }]} />],
      ['The difference between 2450 and 1300 is 2450 − 1300 = *1150*. Always take the smaller from the greater.', <Eq key="c">2450 − 1300 = 1150</Eq>],
      ['Addition and subtraction are a *family*: one sum gives you three more for free.', <Col key="d"><Eq size={0.8}>2450 + 1300 = 3750</Eq><Eq size={0.8}>3750 − 1300 = 2450</Eq><Eq size={0.8}>3750 − 2450 = 1300</Eq></Col>],
      ['So if a *part* is missing, subtract. If the *whole* is missing, add.', <BarModel key="e" rows={[{ parts: [{ v: 2450, label: 'part' }, { v: 1300, label: 'part', tone: 1 }] }]} total={{ v: 'whole' }} />],
      ['That one picture, part–part–whole, decides the operation for most problems you will meet.', <Word key="f" colour="#3d7be0">part · part · whole</Word>],
    ], {
      notes: ['Teach the words sum and difference as *answers*, not as instructions: the sum is what you get, so “find the sum” tells you to add.'],
      ask: ['The whole is missing: add or subtract?', 'A part is missing: add or subtract?', 'Write the other three sums in the family of 350 + 550 = 900.'],
    }),
    wk('sd-wk', 'A missing part', 'The sum of two numbers is 4200. One of them is 1650. What is the other?', [
      [<BarModel key="a" rows={[{ parts: [{ v: 1650, label: '1650' }, { v: 2550, label: '?', tone: 3 }] }]} total={{ v: 4200 }} />, 'The whole is known, one part is missing.'],
      ['4200 − 1650 = 2550', 'Whole take away the known part.'],
      ['Check: 1650 + 2550 = 4200 ✓', ''],
    ], 'The other number is 2550.'),
    chk('sd-chk', [
      ['Find the sum of 3200 and 1450.', '4650'],
      ['Find the difference between 5000 and 3800.', '1200'],
      ['The sum of two numbers is 900. One is 350. What is the other?', '550'],
      ['If 1800 + 2600 = 4400, what is 4400 − 2600?', '1800', 'Same family of facts.'],
      ['Two numbers differ by 250. The smaller is 1375. What is the greater?', '1625'],
    ]),
  ],
  'tb3a-c2-add': [
    ex('ad-col', 'Adding 4-digit numbers', [
      ['Line up the places: *ones under ones, tens under tens*, and add the *ones first*.', <Vert key="a" rows={['2456', '3678']} op="+" size={0.9} />],
      ['Ones: 6 + 8 = *14*. A place cannot hold 14, so write 4 and rename 10 ones as *1 ten*.', <Vert key="b" rows={['2456', '3678']} op="+" carry="  1 " ans="   4" size={0.9} hi={0} />],
      ['Tens: 5 + 7 + 1 = *13*. Write 3, rename 10 tens as *1 hundred*.', <Vert key="c" rows={['2456', '3678']} op="+" carry=" 11 " ans="  34" size={0.9} hi={1} />],
      ['Hundreds: 4 + 6 + 1 = *11*. Write 1, rename as *1 thousand*.', <Vert key="d" rows={['2456', '3678']} op="+" carry="111 " ans=" 134" size={0.9} hi={2} />],
      ['Thousands: 2 + 3 + 1 = *6*. So 2456 + 3678 = *6134*.', <Vert key="e" rows={['2456', '3678']} op="+" carry="111 " ans="6134" size={0.9} hi={3} />],
      ['*Estimate* to check: 2500 + 3700 = 6200, and 6134 is close to that. ✓', <Eq key="f">2500 + 3700 = 6200</Eq>],
    ], {
      notes: [
        'Say “rename”, not “carry”, at least once per example: nothing is being carried away, it is being exchanged for one of the next place.',
        'Estimating first, not last, is the habit worth building. A child who expects about 6200 notices 5024 at once.',
      ],
      ask: ['Why can a column never hold 14?', 'Where does the renamed ten go, and why there?', 'Estimate this sum before we work it out.'],
    }),
    wk('ad-wk', 'Add with renaming', '3405 + 2789 = ?', [
      [<Vert key="a" rows={['3405', '2789']} op="+" carry="  1 " ans="   4" size={0.9} />, 'Ones: 5 + 9 = 14. Write 4, rename 1 ten.'],
      [<Vert key="b" rows={['3405', '2789']} op="+" carry="  1 " ans="  94" size={0.9} />, 'Tens: 0 + 8 + 1 = 9.'],
      [<Vert key="c" rows={['3405', '2789']} op="+" carry="1 1 " ans=" 194" size={0.9} />, 'Hundreds: 4 + 7 = 11. Write 1, rename 1 thousand.'],
      [<Vert key="d" rows={['3405', '2789']} op="+" carry="1 1 " ans="6194" size={0.9} />, 'Thousands: 3 + 2 + 1 = 6.'],
    ], '3405 + 2789 = 6194'),
    wk('ad-wk2', 'Find the missing digit', '2 ? 5 6 + 1 3 4 2 = 4 0 9 8. What is the missing digit?', [
      ['Ones: 6 + 2 = 8 ✓, tens: 5 + 4 = 9 ✓', 'No renaming in those columns.'],
      ['Hundreds: ? + 3 must end in 0, and nothing is carried in.', 'So ? + 3 = 10, and 1 thousand is renamed.'],
      ['? = 7', 'Check the thousands: 2 + 1 + 1 = 4 ✓'],
    ], 'The missing digit is 7.'),
    tw('ad-tw', 'Two ways to add 1998 + 2456', '1998 + 2456 = ?',
      ['Columns', [<Cap key="a1">Line up and add, renaming twice.</Cap>, <Eq key="a2">= 4454</Eq>], <Vert key="as" rows={['1998', '2456']} op="+" carry="111 " ans="4454" size={0.8} />],
      ['Round and adjust', [<Eq key="b1">1998 + 2456 = 2000 + 2456 − 2</Eq>, <Eq key="b2">= 4456 − 2</Eq>, <Eq key="b3">= 4454</Eq>]],
      'Columns always work and are the method to master. Rounding and adjusting is far quicker when a number is just under a round one, like 1998, 495 or 2999: add the easy number, then give back what you added too much.',
      { ask: ['Which numbers make rounding and adjusting worth doing?'] }),
    wo('ad-wo', 'Add the renamed digit', [<Vert key="w" rows={['2456', '3678']} op="+" ans="5024" size={0.8} />, 'Forgot to rename: 5024'], [<Vert key="r" rows={['2456', '3678']} op="+" carry="111 " ans="6134" size={0.8} />, 'Renamed each 10: 6134'], 'When a column makes 10 or more, the ten belongs to the next place. Write it there and add it in. The estimate, 6200, would have caught this.'),
    rem('ad-rem', 'Adding in columns', [
      ['line up', 'ones under ones'],
      ['right to left', 'ones, tens, hundreds, thousands'],
      ['rename', '10 in a place becomes 1 in the next'],
      ['estimate first', 'round, add, and expect that answer'],
      ['check', 'does the answer match the estimate?'],
    ]),
    chk('ad-chk', [
      ['1263 + 4521 = ?', '5784'],
      ['4568 + 1432 = ?', '6000', 'Every place makes 10!'],
      ['2907 + 3695 = ?', '6602'],
      ['1996 + 3450 = ?', '5446', 'Round and adjust: 2000 + 3450 − 4.'],
      ['Estimate 4123 + 2890 to the nearest hundred, then work it out.', 'about 7000; 7013'],
    ]),
  ],
  'tb3a-c2-sub': [
    ex('sb-col', 'Subtracting 4-digit numbers', [
      ['5342 − 1768. Line up the places and start with the *ones*, as always.', <Vert key="a" rows={['5342', '1768']} op="−" size={0.9} />],
      ['Ones: 2 − 8? Not enough. *Rename 1 ten* as 10 ones: 3 tens and 12 ones. 12 − 8 = *4*.', <Vert key="b" rows={['5342', '1768']} op="−" over={[' ', ' ', '3', '12']} strike="  xx" ans="   4" size={0.9} />],
      ['Tens: 3 − 6? Not enough. *Rename 1 hundred* as 10 tens: 2 hundreds and 13 tens. 13 − 6 = *7*.', <Vert key="c" rows={['5342', '1768']} op="−" over={[' ', '2', '13', '12']} strike=" xxx" ans="  74" size={0.9} />],
      ['Hundreds: 2 − 7? Not enough. *Rename 1 thousand* as 10 hundreds: 4 thousands and 12 hundreds. 12 − 7 = *5*.', <Vert key="d" rows={['5342', '1768']} op="−" over={['4', '12', '13', '12']} strike="xxxx" ans=" 574" size={0.9} />],
      ['Thousands: 4 − 1 = *3*. So 5342 − 1768 = *3574*.', <Vert key="e" rows={['5342', '1768']} op="−" over={['4', '12', '13', '12']} strike="xxxx" ans="3574" size={0.9} />],
      ['*Check by adding*: 3574 + 1768 = 5342 ✓. Nothing was lost; the number was only reshaped.', <Eq key="f">3574 + 1768 = 5342 ✓</Eq>],
    ], {
      notes: [
        'Renaming is an exchange, not a theft. 5342 is still 5342 after every rename; only its shape has changed. Say that each time.',
        'Checking by addition should be automatic by the end of this chapter. It catches nearly every renaming slip.',
      ],
      ask: ['Where did the extra ten ones come from?', 'Is the number still worth the same after renaming? Why?', 'How can you check your answer?'],
    }),
    ex('sb-zero', 'Subtracting across zeros', [
      ['6000 − 2345. There are no hundreds, tens or ones to rename from yet, so we must go further left.', <Vert key="a" rows={['6000', '2345']} op="−" size={0.9} />],
      ['Rename 1 thousand as 10 hundreds: *5 thousands and 10 hundreds*.', <Vert key="b" rows={['6000', '2345']} op="−" over={['5', '10', ' ', ' ']} strike="xx  " size={0.9} />],
      ['Rename 1 hundred as 10 tens, then 1 ten as 10 ones: *5 thousands, 9 hundreds, 9 tens, 10 ones*.', <Vert key="c" rows={['6000', '2345']} op="−" over={['5', '9', '9', '10']} strike="xxxx" size={0.9} />],
      ['Nothing has been lost: 5000 + 900 + 90 + 10 = 6000 still.', <Eq key="d" size={0.85}>5000 + 900 + 90 + 10 = 6000</Eq>],
      ['Now subtract: 10 − 5 = 5, 9 − 4 = 5, 9 − 3 = 6, 5 − 2 = 3. The answer is *3655*.', <Vert key="e" rows={['6000', '2345']} op="−" over={['5', '9', '9', '10']} strike="xxxx" ans="3655" size={0.9} />],
      ['A useful shortcut to remember: 6000 is *599 tens and 10 ones*, that is 6000 = 5990 + 10.', <Eq key="f">6000 = 5990 + 10</Eq>],
    ], { notes: ['Do this one with place-value discs if you have them. The chain of three exchanges is far clearer in the hand than on the page.'] }),
    tw('sb-tw', 'Two ways to do 6000 − 2345', '6000 − 2345 = ?',
      ['Rename across the zeros', [<Cap key="a1">Rename thousand → hundreds → tens → ones.</Cap>, <Eq key="a2">= 3655</Eq>], <Vert key="as" rows={['6000', '2345']} op="−" over={['5', '9', '9', '10']} strike="xxxx" ans="3655" size={0.8} />],
      ['Count up from 2345', [<Eq key="b1">2345 → 2350 is 5</Eq>, <Eq key="b2">2350 → 3000 is 650</Eq>, <Eq key="b3">3000 → 6000 is 3000</Eq>, <Eq key="b4">5 + 650 + 3000 = 3655</Eq>], <NLine key="bs" from={2000} to={6000} step={1000} jumps={[{ from: 2345, to: 3000 }, { from: 3000, to: 6000 }]} />],
      'Renaming is the written method and must be secure. Counting up avoids the chain of exchanges altogether, so it is the better choice in your head and a good independent check on paper.'),
    wo('sb-wo', 'Do not take the smaller digit from the bigger', [<Vert key="w" rows={['4352', '1528']} op="−" ans="3236" size={0.8} />, '8 − 2 = 6 in the ones: 3236'], [<Vert key="r" rows={['4352', '1528']} op="−" over={['3', '13', '4', '12']} strike="xxxx" ans="2824" size={0.8} />, 'Rename, then 12 − 8: 2824'], 'Always take the bottom digit from the top digit. If the top digit is smaller, rename first. Checking by adding would have shown 3236 + 1528 ≠ 4352.'),
    rem('sb-rem', 'Subtracting in columns', [
      ['top − bottom', 'in every column, in that order'],
      ['not enough?', 'rename 1 from the next place'],
      ['zeros', 'rename across them, one place at a time'],
      ['still the same', 'renaming reshapes, it does not change the value'],
      ['check', 'answer + bottom number = top number'],
    ]),
    chk('sb-chk', [
      ['7205 − 3482 = ?', '3723'],
      ['8000 − 1256 = ?', '6744'],
      ['4613 − 2950 = ?', '1663', 'Check: 1663 + 2950 = 4613.'],
      ['5000 − 1998 = ?', '3002', 'Count up, or take 2000 and add 2 back.'],
      ['Check this answer: 6241 − 3175 = 3166. Is it right?', 'No: 3166 + 3175 = 6341, so the answer should be 3066.'],
    ]),
  ],
  'tb3a-c2-mental': [
    ex('mn-how', 'Mental strategies', [
      ['*Add tens, then ones*: 46 + 38 → 46 + 30 = 76 → 76 + 8 = *84*.', <NLine key="a" from={40} to={90} step={5} jumps={[{ from: 46, to: 76, text: '+30' }, { from: 76, to: 84, text: '+8' }]} />],
      ['*Round and adjust*: 46 + 39 → 46 + 40 = 86, but that is 1 too many → 86 − 1 = *85*.', <Eq key="b">46 + 39 = 46 + 40 − 1 = 85</Eq>],
      ['*Subtract tens, then ones*: 83 − 27 → 83 − 20 = 63 → 63 − 7 = *56*.', <NLine key="c" from={50} to={90} step={5} jumps={[{ from: 83, to: 63, text: '−20' }, { from: 63, to: 56, text: '−7' }]} />],
      ['*Round and adjust* to subtract: 72 − 29 → 72 − 30 = 42. We took 1 too many, so *add 1 back*: *43*.', <Eq key="d">72 − 29 = 72 − 30 + 1 = 43</Eq>],
      ['*Make 100*: 100 − 37 → count up: 37 → 40 is 3, 40 → 100 is 60. So *63*.', <NLine key="e" from={30} to={100} step={10} jumps={[{ from: 37, to: 40, text: '3' }, { from: 40, to: 100, text: '60' }]} />],
      ['These are choices, not rules. Look at the numbers first and pick the easy road.', <Word key="f" colour="#3d7be0">look before you calculate</Word>],
    ], {
      notes: [
        'Mental strategies are for choosing between, so always present two numbers and ask which method suits. A single drilled method is not mental arithmetic.',
        'Rounding and adjusting is where the errors live. Keep asking “did we add too much or too little?” before fixing it.',
      ],
      ask: ['Which method suits 46 + 39? And 46 + 32?', 'Did we add too much or too little? So what do we do?', 'How would you do 100 − 48 in your head?'],
    }),
    exWhy('mn-why', 'Why adjusting works', [
      ['39 is 40 − 1. So adding 39 is adding 40 and then taking 1 back.', <Eq key="a">39 = 40 − 1</Eq>],
      ['46 + 39 = 46 + 40 − 1. Nothing has changed, only the order of the easy steps.', <NLine key="b" from={40} to={90} step={10} jumps={[{ from: 46, to: 86, text: '+40' }, { from: 86, to: 85, text: '−1' }]} />],
      ['*Subtracting* is where care is needed. 72 − 29: taking 30 takes 1 *too much*, so we give it back.', <Eq key="c">72 − 29 = 72 − 30 + 1</Eq>],
      ['Think of it with money: paying $30 for a $29 item means getting $1 change.', <Eq key="d">pay $30, get $1 back</Eq>],
      ['So ask yourself: was the easy number *bigger* or *smaller* than the real one? Then fix it that way.', <Word key="e" colour="#e8423f">which way do I fix it?</Word>],
    ], { ask: ['Why do we add 1 back when subtracting 29 as 30?'] }),
    wo('mn-wo', 'Adjust the right way', ['72 − 29 = 72 − 30 − 1 = 41', <Eq key="w">41?</Eq>], ['72 − 29 = 72 − 30 + 1 = 43', <Eq key="r">43</Eq>], 'Taking away 30 takes away 1 more than 29, so that 1 must be given back. Sense-check it: taking away less should leave more, and 43 > 42.'),
    rem('mn-rem', 'Mental methods', [
      ['tens then ones', '46 + 38 = 46 + 30 + 8'],
      ['round and adjust', 'use the easy number, then fix it'],
      ['adding too much', 'take the extra off again'],
      ['taking too much', 'add it back on'],
      ['count up', 'for 100 − something, and for change'],
    ]),
    chk('mn-chk', [
      ['57 + 26 = ?', '83'],
      ['65 + 29 = ?', '94', '65 + 30 − 1.'],
      ['91 − 48 = ?', '43', '91 − 50 + 2.'],
      ['100 − 64 = ?', '36'],
      ['Which is easier for 83 + 198: columns or rounding? Then do it.', 'rounding: 83 + 200 − 2 = 281'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 3: money
  'tb3a-c3-makeup': [
    ex('mk-how', 'Making up an amount', [
      ['How much more to make *$1*? Count on from the cents: 65¢ → 70¢ is 5¢, and 70¢ → $1 is 30¢. So *35¢*.', <NLine key="a" from={60} to={100} step={10} jumps={[{ from: 65, to: 70, text: '5¢' }, { from: 70, to: 100, text: '30¢' }]} />],
      ['Pairs that make $1: the tens make 90¢ and the ones make 10¢. That is worth noticing.', <Table key="b" head={['have', 'need']} rows={[['65¢', '35¢'], ['20¢', '80¢'], ['45¢', '55¢']]} />],
      ['It is the number bonds of 100 again, in a shop apron.', <Eq key="c">65 + 35 = 100</Eq>],
      ['To make *$10*: $6.40 → $7 is 60¢, and $7 → $10 is $3. So *$3.60*.', <Eq key="d">$6.40 + $3.60 = $10</Eq>],
      ['To make *$100*: $43.75 → $44 is 25¢, $44 → $50 is $6, $50 → $100 is $50. So *$56.25*.', <Eq key="e">$43.75 + $56.25 = $100</Eq>],
      ['Always step to the next *round* amount first. That is what makes each jump easy.', <Word key="f" colour="#3d7be0">to the next whole, then on</Word>],
    ], {
      notes: ['Counting up in stages to the next round amount is the single most useful money skill. Practise it aloud, as a shopkeeper would.'],
      ask: ['How much more to make $1 from 65¢?', 'What is the first round amount you would step to?', 'How is this the same as the bonds of 100?'],
    }),
    wk('mk-wk', 'Making up to $50', 'How much more than $32.45 is needed to make $50?', [
      ['$32.45 → $33 is 55¢', 'Step to the next whole dollar first.'],
      ['$33 → $50 is $17', 'Then the easy jump.'],
      ['$17 and 55¢ = $17.55', ''],
      ['Check: $32.45 + $17.55 = $50.00 ✓', ''],
    ], '$17.55 more is needed.'),
    chk('mk-chk', [
      ['How much more to make $1? 28¢', '72¢'],
      ['How much more to make $10? $2.15', '$7.85', '$2.15 → $3 is 85¢, $3 → $10 is $7.'],
      ['How much more to make $100? $61.50', '$38.50'],
      ['How much more to make $5? $4.05', '95¢'],
      ['How much more to make $20? $13.70', '$6.30'],
    ]),
  ],
  'tb3a-c3-add': [
    ex('ma-how', 'Adding money', [
      ['*Way 1*: add the dollars, then the cents. $3.45 + $2.80 → $5 and 125¢, and 125¢ = $1.25, so *$6.25*.', <Eq key="a">$3.45 + $2.80 = $6.25</Eq>],
      ['*Way 2*: line up the *dots* and add in columns, exactly like whole numbers.', <Vert key="b" rows={['3.45', '2.80']} op="+" size={0.9} />],
      ['Cents: 5 + 0 = 5. Then 4 + 8 = 12 ten-cents: write 2 and rename 1 whole dollar.', <Vert key="c" rows={['3.45', '2.80']} op="+" carry="1   " ans=" .25" size={0.9} />],
      ['Dollars: 3 + 2 + 1 = 6. Bring the dot straight down: *$6.25*.', <Vert key="d" rows={['3.45', '2.80']} op="+" carry="1   " ans="6.25" size={0.9} />],
      ['The dot never moves. It marks the boundary between dollars and cents in every line.', <Word key="e" colour="#e8423f">keep the dots in a line</Word>],
      ['*Estimate* first: $3.45 is about $3.50 and $2.80 is about $3, so expect about $6.50.', <Eq key="f">≈ $3.50 + $3 = $6.50</Eq>],
    ], {
      notes: ['Money columns are the first decimal addition children meet, though we do not call it that. Lining up the dots is the rule that will carry through to P4 decimals.'],
      ask: ['Why must the dots line up?', 'What happens when the cents pass 99?', 'Estimate this to the nearest dollar before we add.'],
    }),
    wk('ma-wk', 'Add in columns', '$27.65 + $14.50 = ?', [
      [<Vert key="a" rows={['27.65', '14.50']} op="+" size={0.85} />, 'Line up the dots.'],
      [<Vert key="b" rows={['27.65', '14.50']} op="+" carry=" 1   " ans="  .15" size={0.85} />, 'Cents: 5 + 0 = 5; 6 + 5 = 11, so write 1 and rename $1.'],
      [<Vert key="c" rows={['27.65', '14.50']} op="+" carry="11   " ans="42.15" size={0.85} />, 'Dollars: 7 + 4 + 1 = 12: write 2, rename. 2 + 1 + 1 = 4.'],
      ['Estimate: $28 + $15 = $43, and $42.15 is close ✓', ''],
    ], '$27.65 + $14.50 = $42.15'),
    wo('ma-wo', 'Line up the dots', ['$5.40 + $12 = $5.52', <Vert key="w" rows={['5.40', '12']} op="+" ans="5.52" size={0.8} />], ['$5.40 + $12.00 = $17.40', <Vert key="r" rows={[' 5.40', '12.00']} op="+" ans="17.40" size={0.8} />], '$12 is twelve *dollars*, so it belongs in the dollars columns. Write it as $12.00 and the dots line up by themselves.'),
    rem('ma-rem', 'Adding money', [
      ['line up the dots', 'and write $12 as $12.00'],
      ['cents first', 'then the dollars, as with ones and tens'],
      ['100¢ → $1', 'rename when the cents pass 99'],
      ['estimate', 'round to the nearest dollar first'],
    ]),
    chk('ma-chk', [
      ['$4.35 + $2.40 = ?', '$6.75'],
      ['$8.75 + $3.60 = ?', '$12.35'],
      ['$19.90 + $0.25 = ?', '$20.15'],
      ['$7.45 + $12 = ?', '$19.45', 'Write $12 as $12.00.'],
      ['Estimate $18.90 + $11.25 to the nearest dollar, then work it out.', 'about $30; $30.15'],
    ]),
  ],
  'tb3a-c3-sub': [
    ex('ms-how', 'Subtracting money', [
      ['Line up the dots. $8.20 − $2.75, and start at the right as always.', <Vert key="a" rows={['8.20', '2.75']} op="−" size={0.9} />],
      ['Cents: 0 − 5? Not enough. *Rename 10¢ as ten 1¢*: 1 and 10. Then 10 − 5 = *5*.', <Vert key="b" rows={['8.20', '2.75']} op="−" over={[' ', ' ', '1', '10']} strike="  xx" ans="   5" size={0.9} />],
      ['Ten-cents: 1 − 7? Not enough. *Rename $1 as ten 10¢*: 7 dollars and 11 ten-cents. 11 − 7 = *4*.', <Vert key="c" rows={['8.20', '2.75']} op="−" over={['7', ' ', '11', '10']} strike="x xx" ans=" .45" size={0.9} />],
      ['Dollars: 7 − 2 = 5. So the answer is *$5.45*.', <Vert key="d" rows={['8.20', '2.75']} op="−" over={['7', ' ', '11', '10']} strike="x xx" ans="5.45" size={0.9} />],
      ['From a whole number of dollars: $10 − $3.65. Write $10 as *$10.00* first, then rename across the zeros.', <Vert key="e" rows={['10.00', '3.65']} op="−" over={['0', '9', ' ', '9', '10']} strike="xx xx" ans=" 6.35" size={0.85} />],
      ['Or *count up*: $3.65 → $4 is 35¢, and $4 → $10 is $6. So *$6.35*, with no renaming at all.', <Eq key="f">$3.65 → $4 → $10 = $6.35</Eq>],
    ], {
      notes: ['Writing $10 as $10.00 before starting prevents most of the errors in this section. Make it a rule of the page, not an optional tidy-up.'],
      ask: ['Why do we write $10 as $10.00?', 'Which method would a shopkeeper use?', 'How can you check your change answer?'],
    }),
    tw('ms-tw', 'Two ways to find change from $20', 'A meal costs $13.65. You pay with $20. What is the change?',
      ['Subtract in columns', [<Cap key="a1">Write $20 as $20.00 and rename.</Cap>, <Eq key="a2">= $6.35</Eq>], <Vert key="as" rows={['20.00', '13.65']} op="−" ans=" 6.35" size={0.8} />],
      ['Count up to the next dollar, then on', [<Eq key="b1">$13.65 → $14 is 35¢</Eq>, <Eq key="b2">$14 → $20 is $6</Eq>, <Eq key="b3">$6 and 35¢ = $6.35</Eq>]],
      'Counting up is quicker, needs no renaming, and matches how change is actually handed over. Columns are better when the question demands written working, and they are a good second opinion.'),
    wo('ms-wo', 'Write the cents of a whole dollar', ['$5 − $1.25 = $4.25', <Eq key="w">$4.25?</Eq>], ['$5.00 − $1.25 = $3.75', <Eq key="r">$3.75</Eq>], '$5 is $5.00. The 25¢ has to come out of one of the dollars, so the dollars go down by 2 and not by 1. Count up to check: $1.25 → $2 → $5 is 75¢ and $3.'),
    rem('ms-rem', 'Subtracting money', [
      ['write the cents', '$5 is $5.00'],
      ['rename', '$1 becomes 100¢ when the cents run out'],
      ['count up', 'the quick way to find change'],
      ['check', 'change + cost = what you paid'],
    ]),
    chk('ms-chk', [
      ['$7.80 − $2.50 = ?', '$5.30'],
      ['$6.15 − $3.40 = ?', '$2.75'],
      ['$20 − $8.45 = ?', '$11.55'],
      ['$50 − $27.05 = ?', '$22.95', 'Count up: $27.05 → $28 → $50.'],
      ['A book costs $8.90. Nina pays with $10 and spends 50¢ of her change. How much has she left?', '$0.60', '$10 − $8.90 = $1.10; $1.10 − $0.50 = $0.60.'],
    ]),
  ],
  'tb3a-c3-word': [
    wk('mw-wk', 'Total cost and change', 'Mira buys a bag for $24.90 and a cap for $8.65. She pays with a $50 note. How much change does she get?', [
      [<BarModel key="a" unit="$" rows={[{ parts: [{ v: 24.9, label: '$24.90' }, { v: 8.65, label: '$8.65', tone: 1 }, { v: 16.45, label: 'change ?', tone: 3 }] }]} total={{ v: '$50' }} />, 'The whole bar is the $50 she paid.'],
      ['$24.90 + $8.65 = $33.55', 'Step 1: the total cost.'],
      ['$50.00 − $33.55 = $16.45', 'Step 2: the change.'],
      ['Check: $33.55 + $16.45 = $50.00 ✓', ''],
    ], 'She gets $16.45 change.'),
    ex('mw-kinds', 'Kinds of money problems', [
      ['*Total cost*: add the prices. The bar grows.', <CashRow key="a" cs={[1000, 500, 100, 50]} size={0.8} />],
      ['*Change*: what you paid minus the total cost. The bar is the money you handed over.', <Eq key="b">change = paid − cost</Eq>],
      ['*How much more*: the greater amount minus the smaller. Joel has $15.50 and Ivy has $9.85, so Joel has *$5.65* more.', <BarModel key="c" unit="$" rows={[{ name: 'Joel', parts: [{ v: 9.85, label: '$9.85' }, { v: 5.65, label: '?', tone: 3 }] }, { name: 'Ivy', parts: [{ v: 9.85, label: '$9.85', tone: 1 }] }]} />],
      ['*Enough money?* Compare what you have with the cost, and if not, find the shortfall.', <Eq key="d">$20 &gt; $18.40 ✓</Eq>],
      ['*How many can I buy?* Divide the money you have by the price of one.', <Eq key="e">$12 ÷ $3 = 4</Eq>],
      ['They are the same four or five pictures every time. Learn the pictures, not the wording.', <Word key="f" colour="#3d7be0">draw it, then decide</Word>],
    ], {
      notes: ['Collect money problems from the chapter and sort them into these kinds as a class. Sorting is better practice than solving them all.'],
      ask: ['Which kind of problem is this one?', 'What would the bar look like?'],
    }),
    wk('mw-wk2', 'Working backwards with money', 'After buying a $7.40 book, Sam has $12.60 left. How much did he have at first?', [
      [<BarModel key="a" unit="$" rows={[{ parts: [{ v: 7.4, label: '$7.40' }, { v: 12.6, label: '$12.60', tone: 1 }] }]} total={{ v: '?' }} />, 'What he spent and what is left make the whole.'],
      ['$7.40 + $12.60 = $20.00', 'Undo the spending by adding it back.'],
      ['Check: $20.00 − $7.40 = $12.60 ✓', ''],
    ], 'He had $20.00 at first.'),
    rem('mw-rem', 'Money', [
      ['line up the dots', 'and write $12 as $12.00'],
      ['100¢ = $1', 'rename just like tens and ones'],
      ['count up', 'for change and for making up an amount'],
      ['draw a bar', 'cost, change, difference, shortfall'],
      ['check', 'add the change back onto the cost'],
    ]),
    chk('mw-chk', [
      ['A book costs $12.45 and a pen costs $3.80. What is the total?', '$16.25'],
      ['Haziq pays $20 for a $13.65 meal. What is his change?', '$6.35'],
      ['Elena has $25. A game costs $31.50. How much more does she need?', '$6.50'],
      ['A drink costs $1.50. How many can be bought with $9?', '6'],
      ['After spending $8.25, Lily has $6.75 left. How much had she at first?', '$15.00'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 4: tables of 6, 7, 8, 9
  'tb3a-c4-t6': T6.table,
  'tb3a-c4-md6': [...T6.more, ...T6.md],
  'tb3a-c4-t7': T7.table,
  'tb3a-c4-md7': [...T7.more, ...T7.md],
  'tb3a-c4-t8': T8.table,
  'tb3a-c4-md8': [...T8.more, ...T8.md],
  'tb3a-c4-t9': T9.table,
  'tb3a-c4-md9': [...T9.more, ...T9.md],
  'tb3a-c4-word': [
    ex('u-units', 'Drawing units', [
      ['A *unit* is one equal box in a bar model, and every unit stands for the *same* number.', <BarModel key="a" rows={[{ parts: [1, 1, 1, 1].map(() => ({ v: 1, label: '6' })) }]} total={{ v: '?' }} />],
      ['4 bags of 6 oranges is *4 units* of 6, so 4 × 6 = *24*.', <Eq key="b">4 × 6 = 24</Eq>],
      ['*Times as many*: Isaac has 6 times as many stickers as Sofia. Sofia has 1 unit; Isaac has *6 units*.', <BarModel key="c" rows={[{ name: 'Sofia', parts: [{ v: 1, label: '4' }] }, { name: 'Isaac', parts: [1, 1, 1, 1, 1, 1].map(() => ({ v: 1, label: '4', tone: 1 as const })) }]} />],
      ['Sofia has 4, so Isaac has 6 × 4 = *24*. Together they have 7 units: 7 × 4 = *28*.', <Col key="d"><Eq size={0.85}>Isaac: 6 × 4 = 24</Eq><Eq size={0.85}>Together: 7 × 4 = 28</Eq></Col>],
      ['If we know the *total* instead, divide to find *1 unit*: 7 units = 56, so 1 unit = 56 ÷ 7 = *8*.', <Eq key="e">56 ÷ 7 = 8</Eq>],
      ['Find 1 unit and every other question becomes a single multiplication. That is the whole method.', <Word key="f" colour="#3d7be0">find 1 unit first</Word>],
    ], {
      notes: [
        'The unit idea carries all the way to ratio in P5 and P6. Spend time on drawing equal boxes neatly, and label what one unit is worth as soon as it is known.',
        'Count the units in the total out loud. “Three times as many” gives four units altogether, and missing that is the commonest error in the chapter.',
      ],
      ask: ['How many units altogether if one person has 3 times as many as the other?', 'What is 1 unit worth?', 'How would you find the total once you know 1 unit?'],
    }),
    exWhy('u-why', 'Why “times as many” is not “more than”', [
      ['“3 *more* than 9” means start at 9 and add 3: it gives 12.', <Eq key="a">9 + 3 = 12</Eq>],
      ['“3 *times as many* as 9” means three lots of 9: it gives 27.', <Groups key="b" g={3} each={9} size={0.5} />],
      ['In bars, “more than” adds a short extra piece. “Times as many” makes *whole extra units*.', <BarModel key="c" rows={[{ name: 'more', parts: [{ v: 9, label: '9' }, { v: 3, label: '3', tone: 2 }] }, { name: 'times', parts: [{ v: 9, label: '9' }, { v: 9, label: '9', tone: 1 }, { v: 9, label: '9', tone: 1 }] }]} />],
      ['So the two phrases need different drawings, and different operations.', <Col key="d"><Eq size={0.8}>more than → +</Eq><Eq size={0.8}>times as many → ×</Eq></Col>],
      ['Read those words slowly. They are small words that change the whole problem.', <Word key="e" colour="#e8423f">read the words</Word>],
    ], { ask: ['What is 4 more than 20? What is 4 times as many as 20?'] }),
    wk('u-wk', 'Times as many', 'Felix has 3 times as many marbles as Haziq. Haziq has 9 marbles. (a) How many marbles does Felix have? (b) How many marbles do they have altogether?', [
      [<BarModel key="a" rows={[{ name: 'Haziq', parts: [{ v: 1, label: '9' }] }, { name: 'Felix', parts: [1, 1, 1].map(() => ({ v: 1, label: '9', tone: 1 as const })) }]} total={{ v: '?' }} />, 'Haziq is 1 unit, Felix is 3 units.'],
      ['(a) 3 × 9 = 27', 'Three units of 9.'],
      ['(b) 4 units: 4 × 9 = 36', 'Or simply 9 + 27 = 36.'],
    ], '(a) 27 marbles  (b) 36 marbles'),
    wk('u-wk2', 'From the total back to one unit', 'Nina has 4 times as many beads as Tom. Together they have 45 beads. How many has each?', [
      [<BarModel key="a" rows={[{ name: 'Tom', parts: [{ v: 1, label: '1 unit' }] }, { name: 'Nina', parts: [1, 1, 1, 1].map(() => ({ v: 1, label: '1 unit', tone: 1 as const })) }]} total={{ v: 45 }} />, 'Count the units: 1 + 4 = 5.'],
      ['5 units = 45, so 1 unit = 45 ÷ 5 = 9', 'Tom has 9 beads.'],
      ['Nina: 4 × 9 = 36', ''],
      ['Check: 9 + 36 = 45 ✓', ''],
    ], 'Tom has 9 beads and Nina has 36.'),
    wo('u-wo', '“Times as many” means multiply', ['3 times as many as 9: 9 + 3 = 12', <Eq key="w">12?</Eq>], ['3 times as many as 9: 3 × 9 = 27', <Eq key="r">27</Eq>], '“3 more than” adds 3 to the number. “3 times as many” makes 3 equal units of it. The drawings look quite different, which is why we draw.'),
    rem('u-rem', 'Units and multiples', [
      ['unit', 'one equal box; every unit is the same'],
      ['times as many', 'that many whole units'],
      ['count the units', 'including the ones in the total'],
      ['find 1 unit', 'divide the total by the number of units'],
      ['then multiply', 'for any number of units'],
    ]),
    chk('u-chk', [
      ['A box holds 8 pens. How many pens in 7 boxes?', '56'],
      ['Nurul has 5 stamps. Omar has 4 times as many. How many does Omar have?', '20'],
      ['63 cards are shared equally among 9 children. How many each?', '7'],
      ['Ravi has 6 times as many shells as Mei. Mei has 7. How many have they altogether?', '49', '7 units of 7.'],
      ['Two children have 48 marbles. One has 3 times as many as the other. How many has each?', '12 and 36', '4 units = 48, so 1 unit = 12.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 5: multiplication and division
  'tb3a-c5-mult': [
    ex('ml-tens', 'Multiplying tens and hundreds', [
      ['3 × 4 ones = 12 ones. 3 × 4 *tens* = 12 tens = *120*. 3 × 4 *hundreds* = 12 hundreds = *1200*.', <Col key="a"><Eq size={0.8}>3 × 4 = 12</Eq><Eq size={0.8}>3 × 40 = 120</Eq><Eq size={0.8}>3 × 400 = 1200</Eq></Col>],
      ['The *digits* are the same every time. Only the place of the answer moves.', <Word key="b" colour="#3d7be0">same fact, different place</Word>],
      ['So use the table fact, then say the place: 6 × 70 → 6 × 7 = 42 → 42 *tens* = *420*.', <Eq key="c">6 × 70 = 420</Eq>],
      ['It works because 70 is 7 tens: 6 × 7 tens is 42 tens, and 42 tens is 420.', <Groups key="d" g={6} each={7} size={0.45} />],
      ['This is how we *estimate*: 6 × 68 is about 6 × 70 = 420, so expect a bit less.', <Eq key="e">6 × 68 ≈ 420</Eq>],
    ], {
      notes: ['Resist “add a zero”. Say “42 tens”, which is true and travels on to 0.6 × 7 in later years, where adding a zero fails.'],
      ask: ['What is 8 × 50? Which table fact did you use?', 'Why is 6 × 70 not 42?'],
    }),
    ex('ml-col', 'Multiplying in columns', [
      ['46 × 3. Multiply the *ones* first: 6 × 3 = *18*. Write 8 and rename *1 ten*.', <Vert key="a" rows={['46', '3']} op="×" carry=" 1 " ans="  8" size={0.9} />],
      ['Multiply the *tens*: 4 × 3 = 12, then *add the 1* renamed: 13 tens. So 46 × 3 = *138*.', <Vert key="b" rows={['46', '3']} op="×" carry=" 1 " ans="138" size={0.9} />],
      ['Multiply first, *then* add the renamed digit. Never multiply the renamed digit.', <Word key="c" colour="#e8423f">multiply, then add</Word>],
      ['It is the same as splitting the number: 40 × 3 + 6 × 3 = 120 + 18 = *138*.', <Eq key="d">120 + 18 = 138</Eq>],
      ['3-digit: 247 × 4. Ones 7 × 4 = 28 (rename 2). Tens 4 × 4 + 2 = 18 (rename 1). Hundreds 2 × 4 + 1 = 9. So *988*.', <Vert key="e" rows={['247', '4']} op="×" carry="12 " ans="988" size={0.9} />],
      ['*Estimate* before you start: 250 × 4 = 1000, so 988 is believable.', <Eq key="f">250 × 4 = 1000</Eq>],
    ], {
      notes: [
        'Show the splitting version beside the column version at least once. The column method is a shorthand for it, and children who see that stop treating columns as magic.',
        'The commonest error is multiplying the renamed digit. Watch for 46 × 3 = 42 and name the error out loud when it appears.',
      ],
      ask: ['Which do we do first, multiply or add the renamed digit?', 'Estimate 365 × 6 before we work it out.'],
    }),
    wk('ml-wk', 'Multiply a 3-digit number', '365 × 6 = ?', [
      [<Vert key="a" rows={['365', '6']} op="×" carry="  3 " ans="   0" size={0.9} />, 'Ones: 5 × 6 = 30. Write 0, rename 3.'],
      [<Vert key="b" rows={['365', '6']} op="×" carry=" 33 " ans="  90" size={0.9} />, 'Tens: 6 × 6 = 36, then + 3 = 39. Write 9, rename 3.'],
      [<Vert key="c" rows={['365', '6']} op="×" carry=" 33 " ans="2190" size={0.9} />, 'Hundreds: 3 × 6 = 18, then + 3 = 21.'],
      ['Estimate: 400 × 6 = 2400, so 2190 is reasonable ✓', ''],
    ], '365 × 6 = 2190'),
    wo('ml-wo', 'Add the renamed number after multiplying', [<Vert key="w" rows={['46', '3']} op="×" ans="128" size={0.8} />, 'Forgot the renamed 1: 128'], [<Vert key="r" rows={['46', '3']} op="×" carry=" 1 " ans="138" size={0.8} />, '4 × 3 = 12, then + 1 = 13: 138'], 'Multiply the digit first, then add what was renamed. Adding before multiplying gives (4 + 1) × 3 = 15, which is a different sum altogether.'),
    rem('ml-rem', 'Multiplying', [
      ['ones first', 'then tens, then hundreds'],
      ['rename', 'write the ones, pass the tens along'],
      ['multiply, then add', 'the renamed number is added, not multiplied'],
      ['tens and hundreds', 'same fact, different place'],
      ['estimate', 'round one number and expect that answer'],
    ]),
    chk('ml-chk', [
      ['52 × 4 = ?', '208'],
      ['129 × 5 = ?', '645'],
      ['306 × 7 = ?', '2142', '0 × 7 = 0, then add the 4 renamed.'],
      ['8 × 60 = ?', '480', '8 × 6 = 48, so 48 tens.'],
      ['Estimate 487 × 3, then work it out.', 'about 1500; 1461'],
    ]),
  ],
  'tb3a-c5-div': [
    ex('dv-how', 'Dividing tens and ones', [
      ['69 ÷ 3. Share the *tens* first: 6 tens ÷ 3 = *2 tens*. Then the ones: 9 ÷ 3 = *3*. So *23*.', <B10 key="a" t={6} o={9} size={0.6} />],
      ['Dividing starts at the *left*, which is the opposite of adding and multiplying. Big groups first.', <Word key="b" colour="#3d7be0">start at the biggest place</Word>],
      ['72 ÷ 3. Tens: 7 tens ÷ 3 = 2 tens, with *1 ten left over*.', <LDiv key="c" by={3} n="72" q="2 " lines={['6 ', '- ', '1 ']} />],
      ['That leftover ten cannot be shared as a ten, so *rename* it as 10 ones: 10 + 2 = *12 ones*.', <LDiv key="d" by={3} n="72" q="24" lines={['6 ', '- ', '12', '12', '--', ' 0']} />],
      ['12 ÷ 3 = *4*, so 72 ÷ 3 = *24*.', <Eq key="e">72 ÷ 3 = 24</Eq>],
      ['*Check by multiplying*: 24 × 3 = 72 ✓. Multiplication undoes division every time.', <Eq key="f">24 × 3 = 72 ✓</Eq>],
    ], {
      notes: [
        'Do 72 ÷ 3 with base-ten blocks first: share the seven tens, find one left, break it into ten ones. The algorithm then describes something children have already done.',
        'Point out that division works left to right while the other operations work right to left, and why: we share the big groups first and pass the remainder down.',
      ],
      ask: ['Why do we start with the tens?', 'What happens to the ten that is left over?', 'How can you check a division?'],
    }),
    ex('dv-3', 'Dividing a 3-digit number', [
      ['852 ÷ 4. Hundreds: 8 ÷ 4 = *2*. Write the 2 above the 8.', <LDiv key="a" by={4} n="852" q="2  " lines={['8  ', '-  ', '0  ']} />],
      ['Tens: 5 ÷ 4 = *1*, with 1 ten left over.', <LDiv key="b" by={4} n="852" q="21 " lines={['8  ', '-  ', ' 5 ', ' 4 ', ' - ', ' 1 ']} />],
      ['Rename that ten as 10 ones: 12 ones ÷ 4 = *3*. So 852 ÷ 4 = *213*.', <LDiv key="c" by={4} n="852" q="213" lines={['8  ', '-  ', ' 5 ', ' 4 ', ' - ', ' 12', ' 12', ' --', '  0']} />],
      ['Hundreds left over are renamed in the same way: 536 ÷ 4 → 5 hundreds ÷ 4 = 1 with *1 hundred left* = 10 tens. 13 tens ÷ 4 = 3, 1 ten left. 16 ones ÷ 4 = 4. So *134*.', <LDiv key="d" by={4} n="536" q="134" lines={['4  ', '-  ', '13 ', '12 ', '-- ', ' 16', ' 16', ' --', '  0']} />],
      ['If the first digit is *smaller* than the divisor, write nothing above it and use two digits: 245 ÷ 7 → 24 tens ÷ 7 = 3, 3 tens left, 35 ÷ 7 = 5. So *35*.', <LDiv key="e" by={7} n="245" q=" 35" lines={['21 ', '-- ', ' 35', ' 35', ' --', '  0']} />],
      ['Before you start, *estimate*: 852 ÷ 4 is about 800 ÷ 4 = 200, so expect a 3-digit answer.', <Eq key="f">852 ÷ 4 ≈ 200</Eq>],
    ], { ask: ['How many digits should the answer have? How do you know before you start?'] }),
    wk('dv-wk', 'Divide with a zero in the answer', '618 ÷ 6 = ?', [
      [<LDiv key="a" by={6} n="618" q="1  " lines={['6  ', '-  ', '0  ']} />, 'Hundreds: 6 ÷ 6 = 1.'],
      ['Tens: 1 ÷ 6 = 0, with 1 ten left over.', '1 ten cannot be shared by 6, so write 0 in the tens place.'],
      [<LDiv key="b" by={6} n="618" q="103" />, 'Rename: 18 ones ÷ 6 = 3.'],
      ['Check: 103 × 6 = 618 ✓', ''],
    ], '618 ÷ 6 = 103'),
    wo('dv-wo', 'Write the zero in the answer', [<LDiv key="w" by={6} n="618" q=" 13" />, '618 ÷ 6 = 13'], [<LDiv key="r" by={6} n="618" q="103" />, '618 ÷ 6 = 103'], '1 ten cannot be shared by 6, so the tens digit of the answer is 0. Leaving it out makes the answer ten times too small. Check: 13 × 6 = 78, not 618.'),
    rem('dv-rem', 'Dividing', [
      ['start left', 'hundreds, then tens, then ones'],
      ['what is left', 'rename it into the next place'],
      ['zero', 'write 0 when a place cannot be shared'],
      ['estimate', 'how many digits should the answer have?'],
      ['check', 'answer × divisor = the number you started with'],
    ]),
    chk('dv-chk', [
      ['84 ÷ 4 = ?', '21'],
      ['96 ÷ 4 = ?', '24'],
      ['738 ÷ 6 = ?', '123', 'Check: 123 × 6 = 738.'],
      ['515 ÷ 5 = ?', '103', '1 ten cannot be shared by 5, so write 0.'],
      ['Check this answer: 432 ÷ 4 = 18. Is it right?', 'No: 18 × 4 = 72. The answer is 108.'],
    ]),
  ],
  'tb3a-c5-rem': [
    ex('r-what', 'Remainders', [
      ['Share 14 cookies among 4 children: each gets *3*, and *2 are left over*.', <Groups key="a" g={4} each={3} extra={2} sprite="biscuit" />],
      ['We write *14 ÷ 4 = 3 R 2*. The 3 is the *quotient* and the 2 is the *remainder*.', <Eq key="b">14 ÷ 4 = 3 R 2</Eq>],
      ['The remainder must be *smaller than the divisor*. If 4 or more were left, every child could get one more.', <Word key="c">remainder &lt; divisor</Word>],
      ['So a remainder is not a mistake. It is the honest part that cannot be shared equally.', <Groups key="d" g={4} each={3} extra={2} size={0.6} />],
      ['Long division: 437 ÷ 5. 4 ÷ 5 is not possible, so 43 tens ÷ 5 = 8 with 3 tens left; then 37 ones ÷ 5 = 7 with *2 left*.', <LDiv key="e" by={5} n="437" q=" 87" lines={['40 ', '-- ', ' 37', ' 35', ' --', '  2']} />],
      ['Check: *quotient × divisor + remainder = the number you started with*: 87 × 5 + 2 = *437* ✓', <Eq key="f" size={0.85}>87 × 5 + 2 = 437 ✓</Eq>],
    ], {
      notes: [
        'The check with the remainder added back is new and important. Practise it on its own before using it inside problems.',
        'Keep insisting that the remainder is smaller than the divisor. It is the one test that catches an unfinished division.',
      ],
      ask: ['Why can the remainder never be 4 when dividing by 4?', 'How do you check a division that has a remainder?'],
    }),
    exReal('r-real', 'What the remainder means', [
      ['The sum is the same, but what to *do* with the remainder depends on the story.', <Eq key="a">30 ÷ 4 = 7 R 2</Eq>],
      ['Cars for 30 children, 4 to a car: the 2 left still need a car, so *8* cars.', <Word key="b" colour="#e8423f">round up: 8 cars</Word>],
      ['Boxes filled with 4 eggs from 30 eggs: only *7* boxes are full, and 2 eggs are over.', <Word key="c">7 full boxes</Word>],
      ['Sweets shared among 4 children: *7* each, and 2 left in the bag.', <Groups key="d" g={4} each={7} extra={2} size={0.4} sprite="sweet" />],
      ['So always read the question again after dividing, and ask what happens to the leftovers.', <Word key="e" colour="#3d7be0">what happens to the rest?</Word>],
    ], { scene: 'rail', notes: ['Give the class one division and three stories, as above, and let them see one sum give three different answers. This is the heart of remainder problems.'], ask: ['Which stories need an extra one? Which ignore the leftovers?'] }),
    wk('r-wk', 'What does the remainder mean?', '30 children go on a trip. Each car takes 4 children. How many cars are needed?', [
      ['30 ÷ 4 = 7 R 2', '7 full cars, with 2 children left over.'],
      ['Those 2 children still need a car.', 'So one more car is needed.'],
      ['7 + 1 = 8', ''],
    ], '8 cars are needed.'),
    wo('r-wo', 'The remainder must be smaller than the divisor', ['17 ÷ 3 = 4 R 5', <Groups key="w" g={3} each={4} extra={5} size={0.6} />], ['17 ÷ 3 = 5 R 2', <Groups key="r" g={3} each={5} extra={2} size={0.6} />], '5 left over is enough to give each group one more. Keep sharing until fewer than 3 are left.'),
    rem('r-rem', 'Remainders', [
      ['quotient', 'how many each, or how many groups'],
      ['remainder', 'what is left over'],
      ['smaller', 'the remainder is always less than the divisor'],
      ['check', 'quotient × divisor + remainder'],
      ['read again', 'does the story need one more, or ignore the rest?'],
    ]),
    chk('r-chk', [
      ['29 ÷ 4 = ?', '7 R 1'],
      ['100 ÷ 7 = ?', '14 R 2', '14 × 7 = 98.'],
      ['52 children make teams of 6. How many full teams? How many are left?', '8 teams, 4 left'],
      ['38 buns are packed 5 to a bag. How many bags are needed for all of them?', '8', '7 R 3: the 3 left still need a bag.'],
      ['Can 23 ÷ 4 = 4 R 7 be right? Why?', 'No: the remainder must be less than 4. It is 5 R 3.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 6: word problems
  'tb3a-c6-addsub': [
    ex('ws-plan', 'Solving word problems', [
      ['*Read* the problem twice. What do we know? What must we find?', <Word key="a">Read · Draw · Plan · Solve · Check</Word>],
      ['*Draw* a bar model. A shop sold 1245 books on Saturday and 368 fewer on Sunday. How many in all?', <BarModel key="b" rows={[{ name: 'Sat', parts: [{ v: 1245, label: '1245' }] }, { name: 'Sun', parts: [{ v: 877, label: '?', tone: 1 }, { v: 368, label: '368', tone: 2 }] }]} />],
      ['“368 fewer” makes Sunday’s bar *shorter*. The drawing shows that before any sum is written.', <Word key="c" colour="#e8423f">fewer → shorter bar</Word>],
      ['*Plan* the steps: Sunday first, because the total needs it.', <Col key="d"><Eq size={0.8}>Sun: 1245 − 368 = 877</Eq><Eq size={0.8}>Total: 1245 + 877 = 2122</Eq></Col>],
      ['*Check*: does the answer make sense? 2122 is a little under 2 × 1245 = 2490, exactly as it should be.', <Eq key="e">2122 &lt; 2490 ✓</Eq>],
      ['Every one of the five steps matters, and the drawing is the one that does the thinking.', <Word key="f" colour="#3d7be0">draw before you decide</Word>],
    ], {
      notes: [
        'Make the five steps a visible routine. Children who draw first almost never choose the wrong operation.',
        'The sense-check at the end is quick and teaches estimation. “Should the answer be more or less than 2490?” is answerable before any working.',
      ],
      ask: ['What must we find first, and why?', 'Which bar is longer? How do you know?', 'Before we calculate: roughly how big should the answer be?'],
    }),
    wk('ws-back', 'Working backwards', 'Theo had some stickers. He gave away 125 and then bought 240 more. Now he has 610. How many had he at first?', [
      ['start → − 125 → + 240 → 610', 'Write what happened, in order.'],
      ['610 − 240 = 370', 'Undo the last step: he bought 240, so take it away.'],
      ['370 + 125 = 495', 'Undo the first step: he gave away 125, so add it back.'],
      ['Check forwards: 495 − 125 = 370; 370 + 240 = 610 ✓', ''],
    ], 'He had 495 stickers at first.'),
    wo('ws-wo', 'Undo with the opposite operation', ['gave away 125: 370 − 125 = 245', <Eq key="w">245?</Eq>], ['gave away 125: undo by adding: 370 + 125 = 495', <Eq key="r">495</Eq>], 'Working backwards, every step is undone: giving away is undone by adding, and buying is undone by subtracting. Always check by running the story forwards again.'),
    rem('ws-rem', 'A plan for word problems', [
      ['read', 'twice: what is known, what is wanted'],
      ['draw', 'a bar model of the story'],
      ['plan', 'which step must come first'],
      ['solve', 'one step at a time, with units'],
      ['check', 'does it make sense? run the story forwards'],
    ]),
    chk('ws-chk', [
      ['A library had 2350 books. It lent out 870 and got back 415. How many are there now?', '1895', '2350 − 870 = 1480; 1480 + 415 = 1895.'],
      ['After spending $45 and getting $30, Yuna has $100. How much had she at first?', '$115', '100 − 30 = 70; 70 + 45 = 115.'],
      ['A farm had 1240 eggs. 385 broke and 500 were sold. How many are left?', '355'],
      ['A tank held some water. 250 ℓ was used and 180 ℓ added. Now it holds 930 ℓ. How much at first?', '1000 ℓ', '930 − 180 = 750; 750 + 250 = 1000.'],
    ]),
  ],
  'tb3a-c6-four': [
    ex('wf-ops', 'Choosing the operation', [
      ['*Add*: putting together, total, altogether, more than.', <Word key="a">+ total · altogether</Word>],
      ['*Subtract*: left, difference, how many more, fewer than.', <Word key="b" colour="#e8423f">− left · difference</Word>],
      ['*Multiply*: equal groups, each, times as many.', <Word key="c" colour={BLUE}>× equal groups · times as many</Word>],
      ['*Divide*: share equally, how many groups, find 1 unit.', <Word key="d" colour={ORANGE}>÷ share · how many groups</Word>],
      ['Words are a clue, not a rule: “more” can mean add *or* subtract, depending on the story.', <Col key="e"><Eq size={0.75}>5 more than 12 → 17</Eq><Eq size={0.75}>how many more? → subtract</Eq></Col>],
      ['So always *picture* what happens, and let the drawing choose the operation.', <Groups key="f" g={4} each={8} sprite="pencil" size={0.6} />],
    ], {
      notes: ['Key-word teaching fails on problems like “how many more”. Give a counter-example early so children learn to trust the drawing instead.'],
      ask: ['Does “more” always mean add? Give an example where it does not.', 'What would the drawing look like?'],
    }),
    wk('wf-wk', 'Units', 'Ivy’s ribbon is 3 times as long as Omar’s. Their ribbons are 96 cm long altogether. How long is Ivy’s ribbon?', [
      [<BarModel key="a" unit="cm" rows={[{ name: 'Omar', parts: [{ v: 1, label: '1 unit' }] }, { name: 'Ivy', parts: [1, 1, 1].map(() => ({ v: 1, label: '1 unit', tone: 1 as const })) }]} total={{ v: '96 cm' }} />, 'Omar is 1 unit, Ivy is 3 units.'],
      ['1 + 3 = 4 units', 'The total covers every unit.'],
      ['4 units = 96 cm, so 1 unit = 96 ÷ 4 = 24 cm', ''],
      ['Ivy: 3 × 24 = 72 cm. Check: 72 + 24 = 96 ✓', ''],
    ], 'Ivy’s ribbon is 72 cm long.'),
    wk('wf-wk2', 'Two operations in one story', 'Kavya buys 4 boxes of 8 pencils and shares them equally between herself and a friend. How many does each get?', [
      [<Arr key="a" r={4} c={8} size={0.5} />, '4 equal boxes of 8.'],
      ['4 × 8 = 32', 'Step 1: how many pencils in all.'],
      ['32 ÷ 2 = 16', 'Step 2: shared between 2 people.'],
      ['Check: 16 + 16 = 32 ✓', ''],
    ], 'Each gets 16 pencils.'),
    wo('wf-wo', 'Count all the units', ['3 units = 96, so 1 unit = 32', <Eq key="w">96 ÷ 3?</Eq>], ['3 + 1 = 4 units = 96, so 1 unit = 24', <Eq key="r">96 ÷ 4 = 24</Eq>], 'The total covers Omar’s unit as well as Ivy’s three. Count every unit in the model before dividing.'),
    rem('wf-rem', 'Word problems', [
      ['read and draw', 'a bar model shows the story'],
      ['units', 'equal boxes; find 1 unit first'],
      ['words are clues', 'the drawing is the decider'],
      ['backwards', 'undo each step in reverse order'],
      ['check', 'put the answer back into the story'],
    ]),
    chk('wf-chk', [
      ['Kavya buys 4 boxes of 8 pencils and shares them equally among 2 friends. How many does each get?', '16', '4 × 8 = 32; 32 ÷ 2 = 16.'],
      ['A bag of rice weighs 5 kg. A shop has 9 bags and sells 4. How many kilograms are left?', '25 kg', '9 − 4 = 5 bags; 5 × 5 = 25.'],
      ['6 crates hold 9 bottles each. 14 bottles break. How many are left?', '40', '6 × 9 = 54; 54 − 14 = 40.'],
      ['Nina has 4 times as many cards as Sam. Together they have 60. How many has Sam?', '12', '5 units = 60.'],
      ['$84 is shared equally among 7 children. Each then spends $3. How much has each left?', '$9', '84 ÷ 7 = 12; 12 − 3 = 9.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 7: bar graphs
  'tb3a-c7-bars': [
    ex('bg-read', 'Reading bar graphs', [
      ['A *bar graph* uses bars to show how many. The taller the bar, the more it stands for.', <BarGraph key="a" title="Books read this month" cats={['Nora', 'Owen', 'Aisha', 'Yuna']} series={[{ name: 'books', colour: BLUE, values: [12, 8, 15, 10] }]} step={5} axis="Number of books" catAxis="Pupil" />],
      ['Look at the *scale* first, before reading a single bar. Here each line is *5 more*: 0, 5, 10, 15.', <BarGraph key="b" title="Books read this month" cats={['Nora', 'Owen', 'Aisha', 'Yuna']} series={[{ name: 'books', colour: BLUE, values: [12, 8, 15, 10] }]} step={5} axis="Number of books" catAxis="Pupil" focus={{ cat: 2 }} />],
      ['A bar that stops *between* lines needs care: Nora’s bar is between 10 and 15, at *12*.', <BarGraph key="c" title="Books read this month" cats={['Nora', 'Owen', 'Aisha', 'Yuna']} series={[{ name: 'books', colour: BLUE, values: [12, 8, 15, 10] }]} step={5} axis="Number of books" catAxis="Pupil" focus={{ cat: 0 }} />],
      ['Bars can lie *down* too. Then they are read along the bottom axis instead.', <BarGraph key="d" title="Books read this month" cats={['Nora', 'Owen', 'Aisha', 'Yuna']} series={[{ name: 'books', colour: BLUE, values: [12, 8, 15, 10] }]} step={5} axis="Number of books" catAxis="Pupil" horizontal />],
      ['A *double bar graph* compares two sets side by side, and the *key* says which colour is which.', <BarGraph key="e" title="Fruit sold" cats={['Mon', 'Tue', 'Wed']} series={[{ name: 'apples', colour: '#e8423f', values: [30, 45, 25] }, { name: 'pears', colour: '#45b864', values: [20, 35, 40] }]} step={10} axis="Number sold" catAxis="Day" />],
      ['Title, scale, key, labels: read all four before answering anything.', <Word key="f" colour="#3d7be0">title · scale · key · labels</Word>],
    ], {
      notes: [
        'A bar graph is a picture graph with the pictures merged into a bar, and the scale is the key. Say so: it links the two chapters.',
        'Give graphs with scales of 2, 5, 10 and 100 so that reading the scale becomes a reflex rather than an afterthought.',
      ],
      ask: ['What does one line on this axis stand for?', 'Nora’s bar stops between two lines. What is it worth?', 'What does the key tell us?'],
    }),
    exReal('bg-real', 'Why a graph, not a list?', [
      ['The same numbers as a list: Nora 12, Owen 8, Aisha 15, Yuna 10.', <Table key="a" head={['pupil', 'books']} rows={[['Nora', 12], ['Owen', 8], ['Aisha', 15], ['Yuna', 10]]} />],
      ['The list is exact, but you must read every row to find the biggest.', <Word key="b">read · compare · remember</Word>],
      ['The graph shows the biggest and the smallest *at a glance*, before you read any number.', <BarGraph key="c" title="Books read" cats={['Nora', 'Owen', 'Aisha', 'Yuna']} series={[{ name: 'books', colour: BLUE, values: [12, 8, 15, 10] }]} step={5} axis="Books" catAxis="Pupil" />],
      ['That is what graphs are for: comparing quickly. The exact numbers still come from the scale.', <Word key="d" colour="#3d7be0">shape first, numbers second</Word>],
      ['Newspapers, weather reports and school notices all use them for the same reason.', <Word key="e">a picture of the numbers</Word>],
    ], { scene: 'class', ask: ['When would a list be better than a graph?'] }),
    wk('bg-wk', 'Answering questions from a bar graph', 'Use the graph. (a) Who read the most books? (b) How many more did Aisha read than Owen? (c) How many altogether?', [
      [<BarGraph key="a" title="Books read this month" cats={['Nora', 'Owen', 'Aisha', 'Yuna']} series={[{ name: 'books', colour: BLUE, values: [12, 8, 15, 10] }]} step={5} axis="Number of books" catAxis="Pupil" />, 'Read every bar first: 12, 8, 15, 10.'],
      ['(a) The tallest bar: Aisha', 'No calculation needed.'],
      ['(b) 15 − 8 = 7', '“How many more” means subtract.'],
      ['(c) 12 + 8 + 15 + 10 = 45', '“Altogether” means add.'],
    ], '(a) Aisha  (b) 7  (c) 45'),
    wo('bg-wo', 'Read the scale', ['Each line is 1, so Aisha read 3 books', <Eq key="w">3?</Eq>], ['Each line is 5, so Aisha read 15 books', <Eq key="r">15</Eq>], 'Count by the scale, not by the lines. Three lines up on a scale of 5 means 15.'),
    rem('bg-rem', 'Bar graphs', [
      ['title', 'what the graph is about'],
      ['scale', 'how much each line stands for'],
      ['key', 'which colour is which'],
      ['between lines', 'work out the half-way values'],
      ['questions', 'most, fewest, how many more, altogether'],
    ]),
    chk('bg-chk', [
      ['On a scale of 10, a bar stops halfway between 30 and 40. What does it show?', '35'],
      ['On the fruit graph, on which day were more pears than apples sold?', 'Wednesday', '40 pears, 25 apples.'],
      ['How many fruit were sold on Tuesday?', '80', '45 + 35.'],
      ['Why must you read the scale before the bars?', 'Because each line may stand for more than 1.'],
      ['On a scale of 2, a bar reaches the 7th line. What does it show?', '14'],
    ]),
  ],
}
