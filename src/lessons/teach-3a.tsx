import type { SlideDef } from './decks'
import { Cap, Col, Eq, Row } from './teach'
import { B10, Vert, Word } from './teach-vis'
import { CashRow } from './b1b'
import { BigNum, Blocks, Expand, PlaceChart, PlaceWords, ReadOut, Scrawl, Sign, cheat, example, learn, match, oops, quiz, truefalse } from './teach-comic'
import { BarBox, NumLine } from './teach-comic-pics'

/**
 * Teaching slides for Textbook 3A, chapters 1 to 3, as comic strips. Chapters 4
 * to 7 are in teach-3a2.tsx.
 */

/** Two numbers on place-value charts, one above the other, for comparing. */
const Two = ({ a, b, hi, glow }: { a: string; b: string; hi?: number; glow?: number[] }) => (
  <Col gap={0.5}>
    <PlaceChart digits={a.split('').map(Number)} abbr hi={hi} glow={glow} size={0.8} />
    <PlaceChart digits={b.split('').map(Number)} abbr hi={hi} glow={glow} size={0.8} />
  </Col>
)

export const TEACH_3A: Record<string, SlideDef[]> = {
  // ---------------------------------------------------------------- Ch 1: numbers to 10 000
  'tb3a-c1-count': [
    learn('c-th', 'Counting in thousands', [
      ['kai', 'How many hundreds make one thousand?', <Row key="a" gap={0.8}><B10 h={10} size={0.5} /><Cap>=</Cap><B10 th={1} size={0.8} /></Row>, null, { top: true }],
      ['pip', 'Count in thousands, all the way to *10 000*.', <NumLine key="b" from={0} to={10000} step={1000} jumps={[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((k) => ({ from: k * 1000, to: (k + 1) * 1000, colour: k === 9 ? '#e8423f' : undefined }))} />, null, { top: true, left: true }],
    ], { intro: '*10 hundreds* make 1 thousand. *10 thousands* make 10 000.', payoff: <span>10 thousands = 10 000</span>, notes: ['Show a flat, then stack ten flats into a cube.'] }),
    example('c-on', 'Counting on', 'What number do these blocks show?', [
      ['bolt', 'Start with the biggest blocks: the thousands.', <Blocks key="a" th={3} h={2} t={4} o={5} size={0.9} />, null, { top: true, wide: true }],
      ['jessie', 'Count on: thousands, hundreds, tens, then ones.', <Eq key="b" size={0.8}>3000 → 3200 → 3240 → 3245</Eq>, null, { top: true, left: true }],
      ['pip', 'Put each count in its place. It is *3245*!', <PlaceChart key="c" digits={[3, 2, 4, 5]} counts />],
    ], { intro: 'Count from the *greatest* place to the smallest.', payoff: <span>3 thousands, 2 hundreds, 4 tens, 5 ones = <b>3245</b></span> }),
    learn('c-past', 'Counting past a thousand', [
      ['kai', 'Count on by ones. What comes after 2999?', <NumLine key="a" from={2995} to={3003} jumps={[{ from: 2997, to: 2998 }, { from: 2998, to: 2999 }]} marks={[{ v: 2999, text: '?', colour: '#e8423f' }]} />, null, { top: true }],
      ['pip', 'One more makes a new thousand: *3000*!', <NumLine key="b" from={2995} to={3003} jumps={[{ from: 2999, to: 3000, text: '+1', colour: '#e8423f' }]} marks={[{ v: 3000, text: '3000', colour: '#2f8a42' }]} />, null, { left: true }],
    ], { intro: '9 hundreds, 9 tens and 9 ones, plus 1, make the *next thousand*.', payoff: <span>2997, 2998, 2999, <b>3000</b>, 3001</span> }),
    oops('c-wo', 'Every place needs a digit', [
      ['kai', '4 thousands and 6 tens. So it is 460!', <Scrawl key="a" note="only 3 digits">460</Scrawl>, 'wrong'],
      ['jessie', 'Look! The hundreds and ones places are empty.', <PlaceChart key="b" digits={[4, '', 6, '']} notes={[undefined, 'empty', undefined, 'empty']} />, null, { top: true, left: true }],
      ['pip', 'Write a 0 in each empty place: *4060*.', <PlaceChart key="c" digits={[4, 0, 6, 0]} glow={[1, 3]} notes={[undefined, 'placeholder', undefined, 'placeholder']} />, 'right'],
    ], { intro: 'An empty place still needs a digit: *0*.' }),
    truefalse('c-tf', 'Is it true?', [
      ['After 4999 comes 5000.', true, '4999 + 1 makes the next thousand.'],
      ['10 hundreds make 10 000.', false, '10 hundreds make 1000. 10 thousands make 10 000.'],
      ['Counting in hundreds: 7800, 7900, 8000.', true, '79 hundreds and 1 more hundred make 80 hundreds.'],
      ['6 thousands, 3 tens and 2 ones is 632.', false, 'It is 6032. The 0 holds the hundreds place.', <PlaceChart key="d" digits={[6, 0, 3, 2]} glow={[1]} size={0.7} />],
    ]),
    quiz('c-chk', [
      ['What comes after *4999*?', ['4000', '49 910', '5000', '4900'], 2, '4999 + 1. Which place becomes a new thousand?'],
      ['Count in hundreds: 7800, 7900, ?', ['7910', '8000', '7000', '10 000'], 1, 'One more hundred after 7900.'],
      ['How many thousands make *10 000*?', ['10', '100', '1000', '4'], 0, 'Count in thousands to 10 000.'],
      ['What number do the blocks show?', ['632', '6302', '6032', '6320'], 2, 'No hundreds. Write a placeholder.', <Blocks key="d" th={6} t={3} o={2} size={0.8} />],
    ]),
  ],
  // Pilot: comic-strip teaching slides (teach-comic.tsx). Pictures explain, one short line per panel.
  'tb3a-c1-thto': [
    learn('p-places', 'Thousands, hundreds, tens and ones', [
      ['kai', 'Our class collected *4362* gems!', <Sign key="a" text="4362" />, null, { top: true }],
      ['pip', 'Let’s show 4362 with base-ten blocks.', <Blocks key="b" th={4} h={3} t={6} o={2} />, null, { top: true, left: true }],
      ['bolt', '4 thousands, 3 hundreds, 6 tens and 2 ones make *4362*.', <PlaceChart key="c" digits={[4, 3, 6, 2]} counts />],
    ], { intro: 'A 4-digit number has four places. We show them on a *place-value chart*.', payoff: <PlaceWords />, notes: ['Panel 1: the story. Panel 2: the number as blocks. Panel 3: count each kind of block into its place.', 'Ask: which block is the biggest? Which place is on the left?'] }),
    learn('p-worth', 'The value of a digit', [
      ['kai', 'Is this 4 worth only 4?', <BigNum key="a" n="4362" point={0} label="thousands place" />, null, { top: true }],
      ['pip', 'It is in the thousands place. Its value is *4000*!', <PlaceChart key="b" digits={[4, 3, 6, 2]} values hi={0} />, null, { left: true }],
      ['bolt', 'Add the values of the digits. This is *expanded form*.', <Expand key="c" n="4362" size={0.95} />, null, { top: true }],
    ], { intro: 'The *value* of a digit depends on its *place* in the number.', payoff: <span>expanded form: 4362 = 4000 + 300 + 60 + 2</span>, notes: ['Point at each digit and ask: which place is it in? What is its value?'] }),
    learn('p-read', 'Reading numbers in words', [
      ['jessie', 'Start from the left, with the thousands place.', <BigNum key="a" n="4362" point={0} size={1.3} />, null, { top: true }],
      ['pip', 'Then the hundreds. Say “and” before the tens and ones.', <ReadOut key="b" size={1.05} chunks={[{ digits: '4', words: 'four thousand,', place: 0 }, { digits: '3', words: 'three hundred', place: 1 }, { digits: '62', words: 'and sixty-two', place: 2 }]} />, null, { top: true, left: true }],
    ], { intro: 'Read from the greatest place to the smallest.', payoff: <span>4362 → four thousand, three hundred and sixty-two</span>, notes: ['Have the class read 4362 aloud together, then 2715 and 8406.'] }),
    oops('p-zero', 'Zero as a placeholder', [
      ['kai', '5 thousands and 3 tens. So the number is 53!', <Blocks key="a" th={5} t={3} />, 'wrong'],
      ['jessie', 'Look! The hundreds and ones places are empty.', <PlaceChart key="b" digits={[5, '', 3, '']} notes={[undefined, 'empty', undefined, 'empty']} />, null, { top: true, left: true }],
      ['pip', 'Write 0 in each empty place. The number is *5030*.', <PlaceChart key="c" digits={[5, 0, 3, 0]} glow={[1, 3]} notes={[undefined, 'placeholder', undefined, 'placeholder']} />, 'right'],
    ], { intro: 'When a place is empty, we write *0* to hold the place. The 0 is a *placeholder*.', notes: ['Without the zeros, 5 thousands and 3 tens would read as 53.'] }),
    example('p-wk', 'Writing numbers from words', 'Write *seven thousand and fifty* in numerals.', [
      ['bolt', 'Seven thousand: write 7 in the thousands place.', <PlaceChart key="a" digits={[7, '', '', '']} hi={0} />, null, { top: true }],
      ['kai', 'There are no hundreds. Write 0 as a placeholder.', <PlaceChart key="b" digits={[7, 0, '', '']} glow={[1]} notes={[undefined, 'placeholder']} />, null, { top: true, left: true }],
      ['pip', 'Fifty is 5 tens and 0 ones.', <PlaceChart key="c" digits={[7, 0, 5, 0]} glow={[3]} />, null, { top: true }],
    ], { intro: 'Fill the place-value chart from the greatest place.', payoff: <span>seven thousand and fifty = <b style={{ color: '#2f8a42' }}>7050</b></span> }),
    oops('p-wo', 'One digit in each place', [
      ['bolt', 'Seven thousand is 7000. Fifty is 50. So, 700050?', <Scrawl key="a" note="6 digits!">700050</Scrawl>, 'wrong'],
      ['pip', 'A 4-digit number has only four places.', <PlaceChart key="b" digits={[7, 0, 5, 0]} values />, 'right', { left: true }],
    ], { intro: 'Each place holds only *one digit*.', notes: ['7 thousands is the digit 7 in the thousands place, not "7000" written in front.'] }),
    cheat('p-rem', 'Place value', [
      [<PlaceChart key="a" digits={[4, 3, 6, 2]} abbr size={1} />, '4 places: Th, H, T, O'],
      [<BigNum key="b" n="4362" point={1} size={1} />, 'The value of this 3 is *300*'],
      [<Expand key="c" n="4362" size={0.8} />, 'Expanded form'],
      [<PlaceChart key="d" digits={[5, 0, 3, 0]} glow={[1, 3]} abbr size={1} />, '0 is a placeholder'],
    ], 'Keep these in mind for practice!'),
    truefalse('p-tf', 'Is it true?', [
      ['In 5283, the value of the digit 2 is 200.', true, 'The 2 is in the hundreds place.', <BigNum key="a" n="5283" point={1} size={0.7} />],
      ['Six thousand and nine is written as 609.', false, 'It is 6009. Zeros hold the hundreds and tens.'],
      ['The number 3040 has 4 tens.', true, 'The 4 is in the tens place.'],
      ['8000 + 70 + 1 = 8701', false, 'There are no hundreds, so it is 8071.'],
    ]),
    match('p-match', 'Numbers and words', [
      ['4062', 'four thousand and sixty-two'],
      ['4602', 'four thousand, six hundred and two'],
      ['4620', 'four thousand, six hundred and twenty'],
      ['4002', 'four thousand and two'],
    ], [2, 0, 3, 1], 'Look out for the zeros. Which places are empty?'),
    quiz('p-chk', [
      ['What is the value of the digit *8*?', ['8', '80', '800', '8000'], 2, 'Which place is the 8 in?', <BigNum key="a" n="2814" point={1} size={0.7} />],
      ['6000 + 400 + 9 = ?', ['649', '6409', '6490', '64009'], 1, 'There are no tens. Write a placeholder.'],
      ['Which is *three thousand, five hundred and seven*?', ['357', '3570', '3507', '300507'], 2, 'Only four places. The 7 is in the ones place.'],
      ['What number do the blocks show?', ['241', '2041', '2401', '2410'], 1, 'Count each kind. Any empty places?', <Blocks key="d" th={2} t={4} o={1} size={0.8} />],
    ]),
  ],
  'tb3a-c1-compare': [
    learn('cp-how', 'Comparing 4-digit numbers', [
      ['kai', 'Which is greater: 4352 or 4325?', <Two key="a" a="4352" b="4325" />, null, { top: true }],
      ['jessie', 'Compare from the left. Thousands and hundreds are the same.', <Two key="b" a="4352" b="4325" glow={[0, 1]} />, null, { top: true, left: true }],
      ['pip', '5 tens is more than 2 tens. *4352 > 4325*.', <Two key="c" a="4352" b="4325" hi={2} />],
    ], { intro: 'Start at the *greatest place*. Stop at the first place that is different.', payoff: <span>4352 &gt; 4325</span>, notes: ['The ones do not matter once the tens are different.'] }),
    learn('cp-order', 'Ordering numbers', [
      ['bolt', 'On a number line, greater numbers are further right.', <NumLine key="a" from={4300} to={4360} step={10} marks={[{ v: 4325, text: '4325', colour: '#3d7be0' }, { v: 4352, text: '4352', colour: '#e8423f' }]} />, null, { top: true }],
      ['kai', 'Order 3190, 3901, 3091, 3109. Smallest first!', <Eq key="b" size={0.8}>3091 &lt; 3109 &lt; 3190 &lt; 3901</Eq>, null, { top: true, left: true }],
    ], { intro: 'To *order* numbers, compare them place by place.', payoff: <span>smallest → greatest: 3091, 3109, 3190, 3901</span> }),
    oops('cp-wo', 'Compare from the left', [
      ['bolt', '9 ones beat 0 ones, so 2899 > 3010!', <Scrawl key="a" note="started at the ones">2899 &gt; 3010</Scrawl>, 'wrong'],
      ['pip', 'The thousands decide first. 3 > 2, so *3010 > 2899*.', <Two key="b" a="3010" b="2899" hi={0} />, 'right', { left: true }],
    ], { intro: 'The digit on the *left* has the greatest value.' }),
    truefalse('cp-tf', 'Is it true?', [
      ['5001 > 4999', true, '5 thousands is more than 4 thousands.'],
      ['6705 > 6750', false, 'Same thousands and hundreds. 0 tens < 5 tens.', <Two key="b" a="6705" b="6750" hi={2} />],
      ['Any 4-digit number is greater than any 3-digit number.', true, 'Even 1000 is greater than 999.'],
      ['8999 > 9001', false, '8 thousands < 9 thousands. 8999 < 9001.'],
    ]),
    quiz('cp-chk', [
      ['Which is *greater*?', ['6705', '6750'], 1, 'Same thousands and hundreds. Look at the tens.'],
      ['8999 ? 9001', ['>', '<', '='], 1, 'Compare the thousands first.'],
      ['Which is the *greatest*?', ['5420', '5042', '5402', '5024'], 0, 'All have 5 thousands. Compare the hundreds.'],
      ['Which number is the *smallest*?', ['3109', '3091', '3190', '3901'], 1, 'Same thousands. Which has the fewest hundreds?'],
    ]),
  ],
  'tb3a-c1-patterns': [
    learn('pt-one', 'Adding 1000, 100, 10 or 1', [
      ['kai', 'Add 1000 to 3456. Which digit changes?', <PlaceChart key="a" digits={[3, 4, 5, 6]} abbr />, null, { top: true }],
      ['pip', 'Only the thousands digit! *4456*.', <PlaceChart key="b" digits={[4, 4, 5, 6]} abbr hi={0} />, null, { left: true }],
      ['bolt', 'Add 100 instead. Now only the hundreds digit changes.', <PlaceChart key="c" digits={[3, 5, 5, 6]} abbr hi={1} />, null, { top: true }],
    ], { intro: 'Adding 1, 10, 100 or 1000 changes *one place*.', payoff: <span>3456 + 1000 = 4456 · 3456 + 100 = 3556</span> }),
    example('pt-wk', 'Finding the rule', 'Find the missing number: 8320, 7320, ?, 5320, 4320', [
      ['jessie', 'Find the change from one number to the next.', <Eq key="a" size={0.8}>8320 − 7320 = 1000</Eq>, null, { top: true }],
      ['kai', 'Check another pair: 5320 − 4320 is also 1000.', <NumLine key="b" from={4000} to={9000} step={1000} jumps={[{ from: 8320, to: 7320, text: '−1000' }, { from: 5320, to: 4320, text: '−1000' }]} />, null, { top: true, left: true }],
      ['pip', 'The rule is subtract 1000. The missing number is *6320*.', <Eq key="c" size={0.8}>7320 − 1000 = 6320</Eq>],
    ], { intro: 'Find the change, *check it on every pair*, then use it.', payoff: <span>8320, 7320, <b>6320</b>, 5320, 4320</span> }),
    oops('pt-wo', 'Rename when a place passes 9', [
      ['kai', '4990 + 10: 99 tens and 1 more ten is 49100!', <Scrawl key="a" note="5 digits!">49100</Scrawl>, 'wrong'],
      ['pip', '10 tens make 1 hundred. 10 hundreds make 1 thousand: *5000*.', <Vert key="b" rows={['4990', '10']} op="+" carry="11  " ans="5000" />, 'right', { left: true }],
    ], { intro: 'A place holds only 0 to 9. *10 in a place* moves 1 to the next place.' }),
    match('pt-match', 'More and less', [
      ['100 more than 6943', '7043'],
      ['1000 less than 5208', '4208'],
      ['10 more than 3995', '4005'],
      ['1 less than 6000', '5999'],
    ], [2, 0, 3, 1], 'Which place changes? Does it pass 9?', 'Find the place that changes first.'),
    quiz('pt-chk', [
      ['What is *100 more* than 6943?', ['6953', '7943', '7043', '6043'], 2, '9 hundreds + 1 hundred = 10 hundreds.'],
      ['What is *1000 less* than 5208?', ['4208', '5108', '5198', '4108'], 0, 'Only the thousands digit changes.'],
      ['What comes next? 1250, 1260, 1270, ?', ['1271', '1370', '1280', '2270'], 2, 'Find the change: 10 more each time.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 2: addition and subtraction
  'tb3a-c2-sumdiff': [
    learn('sd-sum', 'The sum', [
      ['kai', 'Put 2450 and 1300 together. What is the total?', <BarBox key="a" rows={[{ parts: [{ v: 2450, label: '2450' }, { v: 1300, label: '1300', tone: 1 }] }]} total={{ v: '?' }} />, null, { top: true , wide: true }],
      ['pip', 'The total is the *sum*. 2450 + 1300 = *3750*.', <Eq key="b">2450 + 1300 = 3750</Eq>, null, { left: true }],
    ], { intro: 'The *sum* is the total when we add.', payoff: <span>sum of 2450 and 1300 = 3750</span> }),
    learn('sd-diff', 'The difference', [
      ['bolt', 'How much more is 2450 than 1300?', <BarBox key="a" rows={[{ name: 'A', parts: [{ v: 1300, label: '1300' }, { v: 1150, label: '?', tone: 3 }] }, { name: 'B', parts: [{ v: 1300, label: '1300', tone: 1 }] }]} />, null, { top: true , wide: true }],
      ['jessie', 'That gap is the *difference*. Subtract: *1150*.', <Eq key="b">2450 − 1300 = 1150</Eq>, null, { left: true }],
    ], { intro: 'The *difference* is how much more one number is than another.', payoff: <span>difference = greater − smaller</span> }),
    learn('sd-family', 'A family of facts', [
      ['pip', 'One bar model, two number sentences.', <BarBox key="a" rows={[{ parts: [{ v: 2450, label: '2450' }, { v: 1300, label: '1300', tone: 1 }] }]} total={{ v: '3750' }} />, null, { top: true , wide: true }],
      ['kai', 'Add the parts, or take a part from the whole.', <Col key="b"><Eq size={0.75}>2450 + 1300 = 3750</Eq><Eq size={0.75}>3750 − 1300 = 2450</Eq></Col>, null, { left: true }],
    ], { intro: 'Addition and subtraction undo each other.' }),
    truefalse('sd-tf', 'Is it true?', [
      ['The sum of 300 and 200 is 100.', false, 'Sum means add: 300 + 200 = 500.'],
      ['The difference between 900 and 400 is 500.', true, '900 − 400 = 500.'],
      ['If 2450 + 1300 = 3750, then 3750 − 1300 = 2450.', true, 'Take a part away from the whole.'],
      ['To find a difference, we add.', false, 'Difference means subtract: greater − smaller.'],
    ]),
    quiz('sd-chk', [
      ['Find the *sum* of 3200 and 1450.', ['1750', '4650', '4560', '3345'], 1, 'Sum means add.'],
      ['Find the *difference* between 5000 and 3800.', ['8800', '2200', '1200', '1800'], 2, 'Difference: greater − smaller.'],
      ['The sum of two numbers is 900. One is 350. The other is?', ['550', '1250', '650', '450'], 0, 'Whole − part = the other part.'],
    ]),
  ],
  'tb3a-c2-add': [
    example('ad-col', 'Adding in columns', '2456 + 3678 = ?', [
      ['bolt', 'Ones: 6 + 8 = 14. Write 4, carry 1 ten.', <Vert key="a" rows={['2456', '3678']} op="+" carry="  1 " ans="   4" hi={0} />, null, { top: true }],
      ['pip', 'Tens: 5 + 7 + 1 = 13. Carry 1 hundred.', <Vert key="b" rows={['2456', '3678']} op="+" carry=" 11 " ans="  34" hi={1} />, null, { top: true, left: true }],
      ['kai', 'Hundreds: 4 + 6 + 1 = 11. Carry 1 thousand.', <Vert key="c" rows={['2456', '3678']} op="+" carry="111 " ans=" 134" hi={2} />, null, { top: true }],
      ['jessie', 'Thousands: 2 + 3 + 1 = 6. The sum is *6134*!', <Vert key="d" rows={['2456', '3678']} op="+" carry="111 " ans="6134" hi={3} />, null, { left: true }],
    ], { intro: 'Line up the places. Add the *ones first*. 10 in a place → *rename* as 1 in the next place.', payoff: <span>2456 + 3678 = 6134</span> }),
    learn('ad-est', 'Estimate to check', [
      ['kai', 'Round each number to the nearest hundred.', <Eq key="a" size={0.8}>2456 → 2500 · 3678 → 3700</Eq>, null, { top: true }],
      ['pip', '2500 + 3700 = 6200. Close to 6134, so it makes sense!', <Eq key="b">2500 + 3700 = 6200</Eq>, null, { left: true }],
    ], { intro: 'An *estimate* tells us if the answer is about right.' }),
    oops('ad-wo', 'Add the carried digit', [
      ['bolt', 'I got 5024. Easy!', <Vert key="a" rows={['2456', '3678']} op="+" ans="5024" />, 'wrong'],
      ['jessie', 'Add the carried 1 in each place: *6134*.', <Vert key="b" rows={['2456', '3678']} op="+" carry="111 " ans="6134" />, 'right', { left: true }],
    ], { intro: 'When a place makes 10 or more, *carry* the 1 to the next place.' }),
    match('ad-match', 'Match the sums', [
      ['1263 + 4521', '5784'],
      ['4568 + 1432', '6000'],
      ['2907 + 3695', '6602'],
      ['3405 + 2789', '6194'],
    ], [1, 3, 0, 2], 'Work out each sum, then find its answer.', 'Add the ones first, and carry.'),
    quiz('ad-chk', [
      ['1263 + 4521 = ?', ['5784', '5774', '6784', '5742'], 0, 'No renaming needed. Add place by place.'],
      ['4568 + 1432 = ?', ['5990', '5900', '6000', '5000'], 2, 'Every place makes 10. Carry each time!'],
      ['2907 + 3695 = ?', ['5602', '6602', '6502', '6692'], 1, 'Ones: 7 + 5 = 12. Carry 1.'],
    ]),
  ],
  'tb3a-c2-sub': [
    example('sb-col', 'Subtracting in columns', '5342 − 1768 = ?', [
      ['kai', 'Ones: 2 − 8? Not enough. Rename 1 ten.', <Vert key="a" rows={['5342', '1768']} op="−" over={[' ', ' ', '3', '12']} strike="  xx" ans="   4" />, null, { top: true }],
      ['pip', 'Tens: 3 − 6? Rename 1 hundred. 13 − 6 = 7.', <Vert key="b" rows={['5342', '1768']} op="−" over={[' ', '2', '13', '12']} strike=" xxx" ans="  74" />, null, { top: true, left: true }],
      ['bolt', 'Rename once more, then subtract: *3574*.', <Vert key="c" rows={['5342', '1768']} op="−" over={['4', '12', '13', '12']} strike="xxxx" ans="3574" />],
    ], { intro: 'Not enough in a place? *Rename* 1 from the next place.', payoff: <span>5342 − 1768 = 3574 · check: 3574 + 1768 = 5342 ✓</span> }),
    example('sb-zero', 'Subtracting across zeros', '6000 − 2345 = ?', [
      ['jessie', 'No hundreds, tens or ones to rename from!', <Vert key="a" rows={['6000', '2345']} op="−" />, null, { top: true }],
      ['pip', 'Rename across the zeros: 5 thousands, 9 hundreds, 9 tens, 10 ones.', <Vert key="b" rows={['6000', '2345']} op="−" over={['5', '9', '9', '10']} strike="xxxx" />, null, { top: true, left: true }],
      ['bolt', 'Now subtract each place: *3655*.', <Vert key="c" rows={['6000', '2345']} op="−" over={['5', '9', '9', '10']} strike="xxxx" ans="3655" />],
    ], { intro: 'Rename *one place at a time* across the zeros.', payoff: <span>6000 − 2345 = 3655</span> }),
    oops('sb-wo', 'Top minus bottom', [
      ['kai', '8 − 2 = 6 in the ones. So 3236!', <Vert key="a" rows={['4352', '1528']} op="−" ans="3236" />, 'wrong'],
      ['pip', 'Always top minus bottom. Rename first: *2824*.', <Vert key="b" rows={['4352', '1528']} op="−" over={['3', '13', '4', '12']} strike="xxxx" ans="2824" />, 'right', { left: true }],
    ], { intro: 'Never swap the digits. If the top is smaller, *rename*.' }),
    truefalse('sb-tf', 'Is it true?', [
      ['7205 − 3482 = 3723', true, 'Check: 3723 + 3482 = 7205.'],
      ['In 52 − 18, we can do 8 − 2 in the ones.', false, 'Top minus bottom. Rename: 12 − 8 = 4.'],
      ['To check 4613 − 2950 = 1663, add 1663 + 2950.', true, 'Answer + bottom number = top number.'],
      ['8000 − 1 = 7999', true, 'Rename across all three zeros.'],
    ]),
    quiz('sb-chk', [
      ['7205 − 3482 = ?', ['4283', '3723', '3823', '4723'], 1, 'Rename in the tens and hundreds.'],
      ['8000 − 1256 = ?', ['7256', '6754', '6744', '7744'], 2, 'Rename across the zeros: 7, 9, 9, 10.'],
      ['Which checks 4613 − 2950 = 1663?', ['1663 + 2950', '4613 + 1663', '2950 − 1663', '4613 − 1663'], 0, 'Answer + bottom number = top number.'],
    ]),
  ],
  'tb3a-c2-mental': [
    learn('mn-add', 'Adding in your head', [
      ['kai', '46 + 38. Add the tens first.', <NumLine key="a" from={40} to={90} step={5} jumps={[{ from: 46, to: 76, text: '+30' }]} />, null, { top: true }],
      ['pip', 'Then add the ones: 76 + 8 = *84*.', <NumLine key="b" from={40} to={90} step={5} jumps={[{ from: 46, to: 76, text: '+30' }, { from: 76, to: 84, text: '+8', colour: '#e8423f' }]} />, null, { left: true }],
      ['bolt', '46 + 39? Add 40, then take 1 back.', <Eq key="c">46 + 40 − 1 = 85</Eq>, null, { top: true }],
    ], { intro: 'Split a number into *tens and ones*, or *round and adjust*.', payoff: <span>46 + 38 = 84 · 46 + 39 = 85</span> }),
    learn('mn-sub', 'Subtracting in your head', [
      ['jessie', '83 − 27. Take away 20, then 7.', <NumLine key="a" from={50} to={90} step={5} jumps={[{ from: 83, to: 63, text: '−20' }, { from: 63, to: 56, text: '−7' }]} />, null, { top: true }],
      ['kai', '72 − 29? Take 30, then give 1 back.', <Eq key="b">72 − 30 + 1 = 43</Eq>, null, { top: true, left: true }],
      ['pip', '100 − 37? Count up from 37 to 100.', <NumLine key="c" from={30} to={100} step={10} jumps={[{ from: 37, to: 40, text: '3' }, { from: 40, to: 100, text: '60' }]} />, null, { top: true }],
    ], { intro: 'Take away *tens, then ones*. Or count up.', payoff: <span>83 − 27 = 56 · 72 − 29 = 43 · 100 − 37 = 63</span> }),
    oops('mn-wo', 'Adjust the right way', [
      ['bolt', '72 − 29 = 72 − 30 − 1 = 41.', <Scrawl key="a">41</Scrawl>, 'wrong'],
      ['jessie', 'Taking 30 took 1 too many. Give it back: *43*.', <Eq key="b">72 − 30 + 1 = 43</Eq>, 'right', { left: true }],
    ], { intro: 'After rounding, think: did I take away *too much* or *too little*?' }),
    match('mn-match', 'Mental sums', [
      ['65 + 29', '94'],
      ['91 − 48', '43'],
      ['57 + 26', '83'],
      ['100 − 64', '36'],
    ], [3, 2, 0, 1], 'Use tens and ones, or round and adjust.', 'Round and adjust, then try again.'),
    quiz('mn-chk', [
      ['65 + 29 = ?', ['84', '94', '95', '93'], 1, '65 + 30, then take 1 back.'],
      ['91 − 48 = ?', ['43', '53', '47', '39'], 0, '91 − 50, then give 2 back.'],
      ['100 − 64 = ?', ['46', '44', '36', '34'], 2, 'Count up: 64 → 70 → 100.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 3: money
  'tb3a-c3-makeup': [
    learn('mk-1', 'Making $1', [
      ['kai', 'I have 65¢. How much more to make $1?', <CashRow key="a" cs={[50, 10, 5]} />, null, { top: true }],
      ['pip', 'Count on: 65¢ to 70¢, then 70¢ to $1.', <NumLine key="b" from={60} to={100} step={10} jumps={[{ from: 65, to: 70, text: '5¢' }, { from: 70, to: 100, text: '30¢' }]} />, null, { top: true, left: true }],
      ['bolt', '5¢ and 30¢ make *35¢*.', <Eq key="c">65¢ + 35¢ = $1</Eq>],
    ], { intro: 'Count on from what you have to the next 10¢, then to *$1*.', payoff: <span>65¢ + 35¢ = 100¢ = $1</span> }),
    learn('mk-10', 'Making $10 and $100', [
      ['jessie', '$6.40 to $10? Jump to $7 first.', <Eq key="a" size={0.8}>$6.40 → $7 → $10</Eq>, null, { top: true }],
      ['kai', '60¢ and $3 make *$3.60*.', <Eq key="b">$6.40 + $3.60 = $10</Eq>, null, { left: true }],
      ['pip', '$43.75 to $100? Jump to $44, then $50, then $100.', <Eq key="c" size={0.7}>25¢ + $6 + $50 = $56.25</Eq>, null, { top: true }],
    ], { intro: 'Make *friendly jumps*: to the next dollar, the next $10, then the target.' }),
    oops('mk-wo', 'The cents must make 100', [
      ['bolt', '45¢ needs 65¢ to make $1.', <Scrawl key="a" note="45 + 65 = 110">65¢</Scrawl>, 'wrong'],
      ['pip', 'The tens make 90¢, the ones make 10¢: *55¢*.', <Eq key="b">45¢ + 55¢ = $1</Eq>, 'right', { left: true }],
    ], { intro: 'Check: the two amounts must add to *100¢*.' }),
    match('mk-match', 'Pairs that make $1', [
      ['65¢', '35¢'],
      ['20¢', '80¢'],
      ['45¢', '55¢'],
      ['72¢', '28¢'],
    ], [2, 3, 0, 1], 'Match each amount to the amount that makes $1.', 'Add them. Do they make 100¢?'),
    quiz('mk-chk', [
      ['How much more makes $1? *28¢*', ['82¢', '72¢', '78¢', '62¢'], 1, '28¢ → 30¢ → $1.'],
      ['How much more makes $10? *$2.15*', ['$8.85', '$7.95', '$7.85', '$8.15'], 2, '$2.15 → $3 is 85¢. $3 → $10 is $7.'],
      ['How much more makes $100? *$61.50*', ['$38.50', '$39.50', '$48.50', '$38.00'], 0, '$61.50 → $62 → $70 → $100.'],
    ]),
  ],
  'tb3a-c3-add': [
    learn('ma-way1', 'Dollars, then cents', [
      ['kai', '$3.45 + $2.80. Add the dollars first.', <Eq key="a">$3 + $2 = $5</Eq>, null, { top: true }],
      ['pip', 'Then add the cents: 45¢ + 80¢ = 125¢.', <Eq key="b">45¢ + 80¢ = 125¢</Eq>, null, { top: true, left: true }],
      ['bolt', '125¢ is $1.25. Altogether, *$6.25*!', <Eq key="c">$5 + $1.25 = $6.25</Eq>],
    ], { intro: '*Way 1*: add the dollars, add the cents, then put them together.' }),
    example('ma-col', 'Adding in columns', '$27.65 + $14.50 = ?', [
      ['jessie', 'Line up the dots, like lining up places.', <Vert key="a" rows={['27.65', '14.50']} op="+" />, null, { top: true }],
      ['kai', 'Cents: 6 + 5 = 11 tens of cents. Carry 1.', <Vert key="b" rows={['27.65', '14.50']} op="+" carry=" 1   " ans="  .15" />, null, { top: true, left: true }],
      ['pip', 'Dollars, with the carried 1: *$42.15*.', <Vert key="c" rows={['27.65', '14.50']} op="+" carry="11   " ans="42.15" />],
    ], { intro: '*Way 2*: line up the dots and add like whole numbers.', payoff: <span>$27.65 + $14.50 = $42.15</span> }),
    oops('ma-wo', 'Line up the dots', [
      ['bolt', '$5.40 + $12 = $5.52. I lined up the right edge!', <Vert key="a" rows={['5.40', '12']} op="+" ans="5.52" />, 'wrong'],
      ['jessie', 'Write $12 as $12.00. Dots in a line: *$17.40*.', <Vert key="b" rows={[' 5.40', '12.00']} op="+" ans="17.40" />, 'right', { left: true }],
    ], { intro: 'Dollars under dollars, cents under cents.' }),
    truefalse('ma-tf', 'Is it true?', [
      ['$4.35 + $2.40 = $6.75', true, '$4 + $2 = $6 and 35¢ + 40¢ = 75¢.'],
      ['$12 is the same as $12.00.', true, 'Twelve dollars and no cents.'],
      ['$8.75 + $3.60 = $11.35', false, '75¢ + 60¢ = $1.35, so it is $12.35.'],
      ['100¢ = $10', false, '100¢ = $1.'],
    ]),
    quiz('ma-chk', [
      ['$4.35 + $2.40 = ?', ['$6.75', '$6.57', '$7.75', '$6.70'], 0, 'Dollars: 4 + 2. Cents: 35 + 40.'],
      ['$8.75 + $3.60 = ?', ['$11.35', '$12.35', '$11.15', '$12.45'], 1, '75¢ + 60¢ = 135¢ = $1.35.'],
      ['$19.90 + $0.25 = ?', ['$19.15', '$20.05', '$20.15', '$21.15'], 2, '90¢ + 25¢ = $1.15.'],
    ]),
  ],
  'tb3a-c3-sub': [
    example('ms-col', 'Subtracting in columns', '$8.20 − $2.75 = ?', [
      ['kai', 'Not enough cents. Rename 10¢ as ten 1¢.', <Vert key="a" rows={['8.20', '2.75']} op="−" over={[' ', ' ', '1', '10']} strike="  xx" ans="   5" />, null, { top: true }],
      ['pip', 'Rename $1 as ten 10¢. 11 − 7 = 4.', <Vert key="b" rows={['8.20', '2.75']} op="−" over={['7', ' ', '11', '10']} strike="x xx" ans=" .45" />, null, { top: true, left: true }],
      ['bolt', 'Dollars: 7 − 2 = 5. The answer is *$5.45*.', <Vert key="c" rows={['8.20', '2.75']} op="−" over={['7', ' ', '11', '10']} strike="x xx" ans="5.45" />],
    ], { intro: 'Line up the dots. *Rename* when a column is not enough.', payoff: <span>$8.20 − $2.75 = $5.45</span> }),
    learn('ms-up', 'Counting up', [
      ['jessie', '$10 − $3.65? Count up from $3.65.', <Eq key="a" size={0.8}>$3.65 → $4 → $10</Eq>, null, { top: true }],
      ['kai', '35¢ and $6 make *$6.35*.', <Eq key="b">35¢ + $6 = $6.35</Eq>, null, { left: true }],
    ], { intro: 'Taking from a whole dollar amount? *Count up* instead.', payoff: <span>$10 − $3.65 = $6.35</span> }),
    oops('ms-wo', 'Write the cents of a whole dollar', [
      ['bolt', '$5 − $1.25 = $4.25.', <Scrawl key="a">$4.25</Scrawl>, 'wrong'],
      ['pip', 'Write $5 as $5.00. Then $5.00 − $1.25 = *$3.75*.', <Vert key="b" rows={['5.00', '1.25']} op="−" over={['4', ' ', '9', '10']} strike="x xx" ans="3.75" />, 'right', { left: true }],
    ], { intro: 'The 25¢ comes out of one of the dollars.' }),
    match('ms-match', 'Match the differences', [
      ['$7.80 − $2.50', '$5.30'],
      ['$6.15 − $3.40', '$2.75'],
      ['$20 − $8.45', '$11.55'],
      ['$10 − $3.65', '$6.35'],
    ], [3, 1, 0, 2], 'Subtract, or count up.', 'Try counting up from the smaller amount.'),
    quiz('ms-chk', [
      ['$7.80 − $2.50 = ?', ['$5.30', '$5.80', '$4.30', '$5.03'], 0, 'Dollars: 7 − 2. Cents: 80 − 50.'],
      ['$6.15 − $3.40 = ?', ['$3.75', '$2.75', '$3.25', '$2.25'], 1, '15¢ − 40¢? Rename $1 as 100¢.'],
      ['$20 − $8.45 = ?', ['$12.55', '$11.65', '$11.55', '$12.45'], 2, 'Count up: $8.45 → $9 → $20.'],
    ]),
  ],
  'tb3a-c3-word': [
    example('mw-wk', 'Total cost and change', 'Mira buys a bag for $24.90 and a cap for $8.65. She pays $50. How much change does she get?', [
      ['kai', 'Draw it: the bag, the cap, then the change.', <BarBox key="a" unit="$" rows={[{ parts: [{ v: 24.9, label: '$24.90' }, { v: 8.65, label: '$8.65', tone: 1 }, { v: 16.45, label: '?', tone: 3 }] }]} total={{ v: '$50' }} />, null, { top: true , wide: true }],
      ['pip', 'Step 1: the total cost.', <Eq key="b" size={0.8}>$24.90 + $8.65 = $33.55</Eq>, null, { top: true, left: true }],
      ['bolt', 'Step 2: the change is *$16.45*.', <Eq key="c" size={0.8}>$50.00 − $33.55 = $16.45</Eq>],
    ], { intro: '*Change* = money paid − total cost.', payoff: <span>She gets $16.45 change. Check: $33.55 + $16.45 = $50 ✓</span> }),
    learn('mw-kinds', 'Which operation?', [
      ['jessie', 'Total cost? Add the prices.', <Word key="a">+ total cost</Word>, null, { top: true }],
      ['kai', 'Change? Money paid minus the cost.', <Word key="b" colour="#e8423f">− change</Word>, null, { top: true, left: true }],
      ['pip', 'How much more? The greater minus the smaller.', <BarBox key="c" unit="$" rows={[{ name: 'Joel', parts: [{ v: 9.85, label: '$9.85' }, { v: 5.65, label: '?', tone: 3 }] }, { name: 'Ivy', parts: [{ v: 9.85, label: '$9.85', tone: 1 }] }]} />, null, { top: true , wide: true }],
    ], { intro: 'Picture the story, then choose: *add or subtract*?' }),
    cheat('mw-rem', 'Money', [
      [<Vert key="a" rows={[' 5.40', '12.00']} op="+" ans="17.40" />, 'Line up the *dots*'],
      [<Eq key="b">100¢ = $1</Eq>, 'Rename like tens and ones'],
      [<Eq key="c" size={0.8}>$3.65 → $4 → $10</Eq>, 'Count up for change'],
      [<Eq key="d" size={0.8}>change = paid − cost</Eq>, 'Check by adding back'],
    ], 'Money sums are just place value!'),
    truefalse('mw-tf', 'Is it true?', [
      ['A book costs $12.45 and a pen $3.80. Together they cost $16.25.', true, '$12.45 + $3.80 = $16.25.'],
      ['Change = cost − money paid.', false, 'Change = money paid − cost.'],
      ['Elena has $25. A $31.50 game needs $6.50 more.', true, '$31.50 − $25 = $6.50.'],
    ]),
    quiz('mw-chk', [
      ['Haziq pays $20 for a $13.65 meal. His change is?', ['$7.35', '$6.35', '$6.45', '$33.65'], 1, 'Count up: $13.65 → $14 → $20.'],
      ['A book costs $12.45 and a pen $3.80. Total?', ['$15.25', '$16.25', '$16.45', '$8.65'], 1, 'Add the prices. 45¢ + 80¢ = $1.25.'],
      ['Elena has $25. A game costs $31.50. How much more does she need?', ['$6.50', '$56.50', '$7.50', '$6.00'], 0, 'Greater − smaller.'],
    ]),
  ],
}
