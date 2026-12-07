import type { SlideDef } from './decks'
import { Cap, Eq, Row } from './teach'
import { Arr, B10, Dots, Groups, Vert } from './teach-vis'
import { Sprite } from './pixel'
import { BigNum, Blocks, Expand, PlaceChart, ReadOut, Scrawl, Stack, cheat, example, learn, match, oops, quiz, truefalse } from './teach-comic'
import { BarBox, NumLine } from './teach-comic-pics'

/**
 * Teaching slides for Textbook 2A, chapters 1 to 4, as comic strips: numbers
 * to 1000, adding and subtracting, length in metres, multiplying and
 * dividing. Chapters 5 to 7 are in teach-2a2.tsx.
 */

const R = '#e8423f'
const B = '#3d7be0'
const G = '#2f8a42'

/** Two numbers on place-value charts, one above the other, for comparing. */
const Two = ({ a, b, hi, glow }: { a: string; b: string; hi?: number; glow?: number[] }) => (
  <Stack gap={0.5}>
    <PlaceChart digits={a.split('').map(Number)} abbr hi={hi} glow={glow} size={0.85} />
    <PlaceChart digits={b.split('').map(Number)} abbr hi={hi} glow={glow} size={0.85} />
  </Stack>
)

/** Counters in pairs: an even number pairs up, an odd number has one left over. */
const Pairs = ({ n }: { n: number }) => <Dots n={n} cols={Math.ceil(n / 2)} colour={n % 2 ? R : G} />

export const TEACH_2A: Record<string, SlideDef[]> = {
  // ---------------------------------------------------------------- Ch 1: numbers to 1000
  'tb2a-c1-count': [
    learn('k-hund', 'Counting in hundreds', [
      ['kai', '10 tens make 1 hundred.', <Row key="a" gap={0.8}><B10 t={10} size={0.8} /><Cap>=</Cap><B10 h={1} size={0.8} /></Row>, null, { top: true, wide: true }],
      ['pip', 'Count in hundreds, all the way to *1000*!', <NumLine key="b" from={0} to={1000} step={100} jumps={[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((k) => ({ from: k * 100, to: (k + 1) * 100, colour: k === 9 ? R : undefined }))} />, null, { top: true, left: true }],
    ], { intro: '*10 hundreds* make 1 thousand.', payoff: <span>10 tens = 100 · 10 hundreds = 1000</span> }),
    example('k-on', 'Counting on', 'What number do these blocks show?', [
      ['bolt', 'Start with the hundreds.', <Blocks key="a" h={3} t={2} o={2} places={3} />, null, { top: true, wide: true }],
      ['jessie', '100, 200, 300 … 310, 320 … 321, 322.', <Eq key="b" size={0.8}>300 → 320 → 322</Eq>, null, { top: true, left: true }],
      ['pip', 'It is *322*!', <PlaceChart key="c" digits={[3, 2, 2]} counts />],
    ], { intro: 'Count the *hundreds*, then the *tens*, then the *ones*.', payoff: <span>3 hundreds, 2 tens, 2 ones = <b>322</b></span> }),
    oops('k-wo', 'Counting past a hundred', [
      ['bolt', '197, 198, 199 … 1100!', <Scrawl key="a" note="not a 3-digit number">1100</Scrawl>, 'wrong'],
      ['pip', '199 + 1 makes a new hundred: *200*.', <NumLine key="b" from={195} to={203} jumps={[{ from: 199, to: 200, text: '+1', colour: R }]} marks={[{ v: 200, text: '200', colour: G }]} />, 'right', { left: true }],
    ], { intro: '9 tens and 9 ones, plus 1, make the *next hundred*.' }),
    quiz('k-chk', [
      ['What comes after 599?', ['5100', '600', '590'], 1, '599 + 1 makes a new hundred.'],
      ['Count in tens: 370, 380, 390, ?', ['400', '391', '3100'], 0, '10 more than 390.'],
      ['How many hundreds make 1000?', ['10', '100', '1000'], 0, 'Count in hundreds to 1000.'],
    ]),
  ],
  'tb2a-c1-hto': [
    learn('p-places', 'Hundreds, tens and ones', [
      ['kai', 'Let’s show *246* with blocks.', <Blocks key="a" h={2} t={4} o={6} places={3} />, null, { top: true, wide: true }],
      ['pip', '2 hundreds, 4 tens, 6 ones make *246*.', <PlaceChart key="b" digits={[2, 4, 6]} counts />, null, { left: true }],
    ], { intro: 'A 3-digit number has three places: *hundreds, tens, ones*.' }),
    learn('p-worth', 'The value of a digit', [
      ['jessie', 'Is this 2 worth only 2?', <BigNum key="a" n="246" point={0} label="hundreds" />, null, { top: true }],
      ['kai', 'It is in the hundreds place. It is worth *200*!', <PlaceChart key="b" digits={[2, 4, 6]} values hi={0} />, null, { left: true }],
      ['pip', 'Add the values: the *expanded form*.', <Expand key="c" n="246" />, null, { top: true }],
    ], { intro: 'The *value* of a digit depends on its *place*.', payoff: <span>246 = 200 + 40 + 6</span> }),
    learn('p-read', 'Numbers in words', [
      ['bolt', 'Hundreds first. Then say “and”.', <ReadOut key="a" chunks={[{ digits: '2', words: 'two hundred', place: 1 }, { digits: '46', words: 'and forty-six', place: 2 }]} />, null, { top: true, wide: true }],
      ['pip', '305 is *three hundred and five*.', <PlaceChart key="b" digits={[3, 0, 5]} glow={[1]} />, null, { left: true }],
    ], { intro: 'Read from the *greatest* place to the smallest.' }),
    oops('p-wo', 'Zero holds the place', [
      ['bolt', 'Four hundred and six is 46!', <Scrawl key="a" note="that is forty-six">46</Scrawl>, 'wrong'],
      ['pip', 'No tens: write 0 in the tens place. *406*.', <PlaceChart key="b" digits={[4, 0, 6]} glow={[1]} notes={[undefined, 'placeholder']} />, 'right', { left: true }],
    ], { intro: 'An empty place still needs a digit: *0*.' }),
    match('p-match', 'Numbers and words', [
      ['406', 'four hundred and six'],
      ['460', 'four hundred and sixty'],
      ['640', 'six hundred and forty'],
      ['604', 'six hundred and four'],
    ], [2, 0, 3, 1], 'Look out for the zeros.', 'Which place is empty?'),
    quiz('p-chk', [
      ['5 hundreds, 1 ten, 8 ones = ?', ['518', '581', '5018'], 0, 'Hundreds, tens, ones.'],
      ['900 + 60 + 2 = ?', ['9602', '962', '926'], 1, 'One digit in each place.'],
      ['What is the value of the 4?', ['4', '40', '400'], 2, 'Which place is it in?', <BigNum key="c" n="482" point={0} size={0.8} />],
      ['Write *seven hundred and twelve*.', ['70012', '712', '7012'], 1, 'Only three places.'],
    ]),
  ],
  'tb2a-c1-compare': [
    learn('c-how', 'Comparing 3-digit numbers', [
      ['kai', 'Which is greater: 452 or 425?', <Two key="a" a="452" b="425" />, null, { top: true }],
      ['jessie', 'Same hundreds. Look at the tens.', <Two key="b" a="452" b="425" glow={[0]} />, null, { top: true, left: true }],
      ['pip', '5 tens > 2 tens. *452 > 425*.', <Two key="c" a="452" b="425" hi={1} />],
    ], { intro: 'Start at the *hundreds*. Stop at the first place that is different.', payoff: <span>452 &gt; 425</span> }),
    oops('c-wo', 'Compare from the left', [
      ['bolt', '9 ones beat 1 one, so 289 > 301!', <Scrawl key="a" note="started at the ones">289 &gt; 301</Scrawl>, 'wrong'],
      ['pip', '3 hundreds > 2 hundreds. *301 > 289*.', <Two key="b" a="301" b="289" hi={0} />, 'right', { left: true }],
    ], { intro: 'The *hundreds* decide first.' }),
    truefalse('c-tf', 'Is it true?', [
      ['512 > 498', true, '5 hundreds > 4 hundreds.'],
      ['670 > 706', false, '6 hundreds < 7 hundreds.'],
      ['Ordered smallest first: 139, 193, 319, 391', true, 'Compare hundreds, then tens.'],
    ]),
    quiz('c-chk', [
      ['Which is *greater*?', ['638', '683'], 1, 'Same hundreds. Compare the tens.'],
      ['299 ? 301', ['>', '<', '='], 1, 'Compare the hundreds.'],
      ['Which is the *smallest*?', ['540', '504', '450'], 2, 'Fewest hundreds.'],
    ]),
  ],
  'tb2a-c1-patterns': [
    learn('n-rule', 'Patterns to 1000', [
      ['kai', '320, 330, 340. What changes?', <NumLine key="a" from={310} to={370} step={10} jumps={[{ from: 320, to: 330, text: '+10' }, { from: 330, to: 340, text: '+10' }]} />, null, { top: true }],
      ['pip', 'Only the tens digit. Each is *10 more*.', <PlaceChart key="b" digits={[3, 4, 0]} abbr hi={1} />, null, { left: true }],
      ['bolt', '700, 600, 500: each is *100 less*.', <NumLine key="c" from={300} to={800} step={100} jumps={[{ from: 700, to: 600, text: '−100', colour: R }, { from: 600, to: 500, text: '−100', colour: R }]} />, null, { top: true }],
    ], { intro: 'Find how much each number *changes*, then use the rule.' }),
    example('n-wk', 'Missing numbers', '614, 619, 624, ?, 634', [
      ['kai', 'From 614 to 619?', <NumLine key="a" from={610} to={640} every={5} jumps={[{ from: 614, to: 619, text: '+5' }]} />, null, { top: true }],
      ['pip', '+5 each time. 624 + 5 = *629*.', <NumLine key="b" from={610} to={640} every={5} jumps={[{ from: 624, to: 629, text: '+5', colour: G }]} marks={[{ v: 629, text: '629', colour: G }]} />, null, { left: true }],
    ], { payoff: <span>614, 619, 624, <b>629</b>, 634</span> }),
    quiz('n-chk', [
      ['What comes next? 450, 550, 650, ?', ['660', '750', '700'], 1, 'Each is 100 more.'],
      ['What comes next? 285, 280, 275, ?', ['270', '265', '280'], 0, 'Each is 5 less.'],
    ]),
  ],
  'tb2a-c1-oddeven': [
    learn('oe-what', 'Odd and even numbers', [
      ['kai', 'Put 8 counters in *pairs*.', <Pairs key="a" n={8} />, null, { top: true }],
      ['pip', 'None left over: 8 is *even*.', <Pairs key="b" n={8} />, null, { left: true }],
      ['bolt', '7 has one left over: 7 is *odd*.', <Pairs key="c" n={7} />],
    ], { intro: '*Even* numbers pair up. *Odd* numbers have one left over.', payoff: <span>even ones digits: 0, 2, 4, 6, 8 · odd: 1, 3, 5, 7, 9</span> }),
    oops('oe-wo', 'Look at the ones digit', [
      ['bolt', '417 starts with 4, so it is even!', <Scrawl key="a" note="looked at the hundreds">417 is even</Scrawl>, 'wrong'],
      ['pip', 'Only the *ones digit* tells. 417 ends in 7: *odd*.', <BigNum key="b" n="417" point={2} label="ones" />, 'right', { left: true }],
    ], { intro: 'Odd or even? Look at the *ones digit* only.' }),
    truefalse('oe-tf', 'Is it true?', [
      ['14 is even.', true, 'It ends in 4.'],
      ['571 is even.', false, 'It ends in 1: odd.'],
      ['900 is even.', true, 'It ends in 0.'],
    ]),
    quiz('oe-chk', [
      ['Which number is *odd*?', ['248', '357', '600'], 1, 'Look at the ones digit.'],
      ['Which number is *even*?', ['91', '113', '426'], 2, 'Even numbers end in 0, 2, 4, 6 or 8.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 2: adding and subtracting within 1000
  'tb2a-c2-steps': [
    learn('st-how', 'Adding tens and hundreds', [
      ['kai', '340 + 20: add 2 *tens*.', <NumLine key="a" from={300} to={400} step={10} jumps={[{ from: 340, to: 350, text: '+10' }, { from: 350, to: 360, text: '+10' }]} marks={[{ v: 360, text: '360', colour: G }]} />, null, { top: true }],
      ['pip', '340 + 200: only the hundreds digit changes.', <PlaceChart key="b" digits={[5, 4, 0]} abbr hi={0} />, null, { left: true }],
      ['bolt', '580 − 300: take 3 hundreds. *280*.', <Eq key="c">580 − 300 = 280</Eq>, null, { top: true }],
    ], { intro: 'Adding tens changes the *tens*. Adding hundreds changes the *hundreds*.', payoff: <span>340 + 20 = 360 · 340 + 200 = 540</span> }),
    quiz('st-chk', [
      ['450 + 30 = ?', ['480', '750', '453'], 0, 'Add 3 tens.'],
      ['620 − 400 = ?', ['220', '580', '616'], 0, 'Take 4 hundreds.'],
    ]),
  ],
  'tb2a-c2-add': [
    learn('ad-col', 'Adding in columns', [
      ['kai', '324 + 152. Line up the places.', <Vert key="a" rows={['324', '152']} op="+" ans="" />, null, { top: true }],
      ['jessie', 'Ones, then tens, then hundreds.', <Vert key="b" rows={['324', '152']} op="+" ans=" 76" hi={1} />, null, { top: true, left: true }],
      ['pip', '3 + 1 = 4 hundreds. *476*!', <Vert key="c" rows={['324', '152']} op="+" ans="476" hi={2} />],
    ], { intro: 'Start with the *ones*, then tens, then hundreds.', payoff: <span>324 + 152 = 476</span> }),
    quiz('ad-chk', [
      ['213 + 465 = ?', ['678', '668', '687'], 0, 'Add each place.'],
      ['502 + 340 = ?', ['842', '852', '542'], 0, 'Ones: 2 + 0. Tens: 0 + 4.'],
    ]),
  ],
  'tb2a-c2-addr': [
    learn('ar-ones', 'Renaming when adding', [
      ['kai', '567 + 285. Ones: 7 + 5 = 12!', <Vert key="a" rows={['567', '285']} op="+" carry=" 1 " ans="  2" hi={0} />, null, { top: true }],
      ['jessie', 'Tens: 6 + 8 + 1 = 15. Carry 1 hundred.', <Vert key="b" rows={['567', '285']} op="+" carry="11 " ans=" 52" hi={1} />, null, { top: true, left: true }],
      ['pip', 'Hundreds: 5 + 2 + 1 = 8. *852*!', <Vert key="c" rows={['567', '285']} op="+" carry="11 " ans="852" hi={2} />],
    ], { intro: '10 ones make 1 ten. 10 tens make *1 hundred*.', payoff: <span>567 + 285 = 852</span> }),
    example('ar-wk', 'Add with renaming', '438 + 275 = ?', [
      ['bolt', 'Ones: 8 + 5 = 13. Write 3, carry 1.', <Vert key="a" rows={['438', '275']} op="+" carry=" 1 " ans="  3" hi={0} />, null, { top: true }],
      ['kai', 'Tens: 3 + 7 + 1 = 11. Write 1, carry 1.', <Vert key="b" rows={['438', '275']} op="+" carry="11 " ans=" 13" hi={1} />, null, { top: true, left: true }],
      ['pip', 'Hundreds: 4 + 2 + 1 = *7*.', <Vert key="c" rows={['438', '275']} op="+" carry="11 " ans="713" hi={2} />],
    ], { payoff: <span>438 + 275 = 713</span> }),
    oops('ar-wo', 'One digit in each place', [
      ['bolt', '7 + 5 = 12, so I write 12 in the ones!', <Scrawl key="a" note="two digits in one place">47 + 5 = 412</Scrawl>, 'wrong'],
      ['pip', 'Write 2. Carry the ten: *52*.', <Vert key="b" rows={['47', '5']} op="+" carry="1 " ans="52" />, 'right', { left: true }],
    ], { intro: 'Each place holds *one digit*. Carry the ten.' }),
    truefalse('ar-tf', 'Is it true?', [
      ['256 + 178 = 434', true, 'Carry twice: ones 4, tens 3, hundreds 4.'],
      ['345 + 265 = 500', false, 'Ones 10, tens 11, hundreds 6: 610.'],
      ['10 tens = 1 hundred.', true, 'That is why we carry.'],
    ]),
    quiz('ar-chk', [
      ['368 + 154 = ?', ['412', '522', '512'], 1, 'Carry from ones and from tens.'],
      ['275 + 125 = ?', ['390', '400', '3910'], 1, '5 + 5 = 10. Carry 1.'],
      ['649 + 82 = ?', ['731', '721', '6131'], 0, 'Line up the ones.'],
    ]),
  ],
  'tb2a-c2-sub': [
    learn('sb-col', 'Subtracting in columns', [
      ['kai', '586 − 243. Line up the places.', <Vert key="a" rows={['586', '243']} op="−" ans="" />, null, { top: true }],
      ['jessie', 'Ones: 6 − 3. Tens: 8 − 4.', <Vert key="b" rows={['586', '243']} op="−" ans=" 43" hi={1} />, null, { top: true, left: true }],
      ['pip', 'Hundreds: 5 − 2 = 3. *343*!', <Vert key="c" rows={['586', '243']} op="−" ans="343" hi={2} />],
    ], { intro: 'Subtract the *ones*, then tens, then hundreds.', payoff: <span>Check: 343 + 243 = 586 ✓</span> }),
    quiz('sb-chk', [
      ['879 − 452 = ?', ['427', '437', '1331'], 0, 'Subtract each place.'],
      ['695 − 60 = ?', ['635', '95', '689'], 0, '6 tens from 9 tens.'],
    ]),
  ],
  'tb2a-c2-subr': [
    learn('sr-how', 'Renaming to subtract', [
      ['kai', '542 − 318. 2 ones − 8? Not enough!', <Vert key="a" rows={['542', '318']} op="−" ans="" />, null, { top: true }],
      ['jessie', 'Rename 1 ten as 10 ones: 3 tens, 12 ones.', <Vert key="b" rows={['542', '318']} op="−" over={[' ', '3', '12']} strike=" xx" ans="  4" hi={0} />, null, { top: true, left: true }],
      ['pip', '3 − 1 = 2, 5 − 3 = 2. *224*!', <Vert key="c" rows={['542', '318']} op="−" over={[' ', '3', '12']} strike=" xx" ans="224" />],
    ], { intro: 'Not enough ones? Rename *1 ten*. Not enough tens? Rename *1 hundred*.', payoff: <span>542 − 318 = 224</span> }),
    learn('sr-zero', 'Subtracting across zeros', [
      ['bolt', '702 − 347. No tens to rename!', <Vert key="a" rows={['702', '347']} op="−" ans="" />, null, { top: true }],
      ['kai', 'Rename 1 hundred: 6 hundreds, 10 tens.', <Vert key="b" rows={['702', '347']} op="−" over={['6', '10', '']} strike="xx " ans="" />, null, { top: true, left: true }],
      ['pip', 'Then 1 ten: 9 tens, 12 ones. *355*!', <Vert key="c" rows={['702', '347']} op="−" over={['6', '9', '12']} strike="xxx" ans="355" />],
    ], { intro: 'A 0 in the tens? Rename a *hundred* first.', payoff: <span>702 − 347 = 355</span> }),
    oops('sr-wo', 'Smaller minus bigger', [
      ['bolt', '542 − 318: 8 − 2 = 6. So 236!', <Scrawl key="a" note="took 2 from 8">236</Scrawl>, 'wrong'],
      ['pip', 'Always top minus bottom. Rename: *224*.', <Vert key="b" rows={['542', '318']} op="−" over={[' ', '3', '12']} strike=" xx" ans="224" />, 'right', { left: true }],
    ], { intro: 'Take the *bottom* digit from the *top* digit. Rename if you must.' }),
    quiz('sr-chk', [
      ['453 − 127 = ?', ['334', '326', '336'], 1, 'Rename 1 ten.'],
      ['600 − 248 = ?', ['352', '448', '462'], 0, 'Rename across the zeros.'],
      ['715 − 382 = ?', ['333', '473', '433'], 0, 'Rename 1 hundred.'],
    ]),
  ],
  'tb2a-c2-word': [
    learn('wb-bars', 'Bar models', [
      ['kai', 'Parts make a whole. Find a part? Subtract.', <BarBox key="a" rows={[{ parts: [{ v: 250, label: '250' }, { v: 180, label: '?', tone: 3 }] }]} total={{ v: 430 }} />, null, { top: true, wide: true }],
      ['pip', 'Compare: the gap is the *difference*.', <BarBox key="b" rows={[{ name: 'A', parts: [{ v: 300, label: '300' }] }, { name: 'B', parts: [{ v: 180, label: '180', tone: 1 }, { v: 120, label: '?', tone: 3 }] }]} />, null, { left: true, wide: true }],
    ], { intro: 'A *bar model* shows what we know and what to find.' }),
    example('wb-wk1', 'Two steps', 'A library had 563 books. It bought 128 more, then lent out 245. How many books are left?', [
      ['kai', 'Step 1: bought more, so add.', <Vert key="a" rows={['563', '128']} op="+" carry=" 1 " ans="691" />, null, { top: true }],
      ['bolt', 'Step 2: lent out, so subtract.', <Vert key="b" rows={['691', '245']} op="−" over={[' ', '8', '11']} strike=" xx" ans="446" />, null, { top: true, left: true }],
    ], { payoff: <span><b>446</b> books are left.</span> }),
    example('wb-wk2', 'Fewer than', 'Farm A has 386 hens. Farm B has 149 fewer. How many hens altogether?', [
      ['kai', 'Farm B: 386 − 149 = 237.', <BarBox key="a" rows={[{ name: 'A', parts: [{ v: 386, label: '386' }] }, { name: 'B', parts: [{ v: 237, label: '?', tone: 1 }, { v: 149, label: '149', tone: 3 }] }]} />, null, { top: true, wide: true }],
      ['pip', 'Altogether: 386 + 237 = *623*.', <Eq key="b">386 + 237 = 623</Eq>, null, { left: true }],
    ], { payoff: <span>There are <b>623</b> hens altogether.</span> }),
    quiz('wb-chk', [
      ['Ann has 250 stamps. Bo has 75 more. How many does Bo have?', ['175', '325', '300'], 1, 'More: add.'],
      ['A shop had 600 eggs. 235 were sold. How many are left?', ['365', '435', '835'], 0, 'Sold: subtract.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 3: length in metres
  'tb2a-c3-metres': [
    learn('me-what', 'Metres', [
      ['kai', 'Long things? Use *metres (m)*.', <Row key="a" gap={0.4}><Sprite name="giraffe" size={5} /><Sprite name="tree" size={5} /></Row>, null, { top: true }],
      ['jessie', 'A metre stick is *1 m* long. About one big step!', <MetreStick key="b" />, null, { left: true }],
      ['pip', 'Short things: cm. Long things: *m*.', <Row key="c" gap={0.6}><Stack gap={0.2}><Sprite name="pencil" size={3} /><Cap>cm</Cap></Stack><Stack gap={0.2}><Sprite name="bus" size={4} /><Cap>m</Cap></Stack></Row>, null, { top: true }],
    ], { intro: 'We measure long lengths in *metres (m)*.' }),
    quiz('me-chk', [
      ['Measure a classroom in …', ['cm', 'm'], 1, 'It is long.'],
      ['Measure an eraser in …', ['cm', 'm'], 0, 'It is short.'],
    ]),
  ],
  'tb2a-c3-compare': [
    learn('mc-how', 'Comparing lengths in metres', [
      ['kai', 'Which ribbon is longer?', <BarBox key="a" unit="m" rows={[{ name: 'red', parts: [{ v: 12 }] }, { name: 'blue', parts: [{ v: 8, tone: 1 }] }]} />, null, { top: true, wide: true }],
      ['pip', 'Red, by 12 − 8 = *4 m*.', <Eq key="b">12 m − 8 m = 4 m</Eq>, null, { left: true }],
    ], { intro: 'Compare lengths in the *same unit*.' }),
    quiz('mc-chk', [
      ['Which is the *longest*?', ['15 m', '9 m', '21 m'], 2, 'Find the greatest number.'],
      ['How much longer is 30 m than 18 m?', ['12 m', '48 m', '18 m'], 0, '30 − 18.'],
    ]),
  ],
  'tb2a-c3-word': [
    example('lw-wk', 'Length word problem', 'Aisha cut 36 m of ribbon into two pieces. One piece is 19 m long. How long is the other piece?', [
      ['kai', 'The whole is 36 m. One part is 19 m.', <BarBox key="a" unit="m" rows={[{ parts: [{ v: 19, label: '19 m' }, { v: 17, label: '?', tone: 3 }] }]} total={{ v: '36 m' }} />, null, { top: true, wide: true }],
      ['pip', '36 − 19 = *17*. The other piece is 17 m.', <Vert key="b" rows={['36', '19']} op="−" over={['2', '16']} strike="xx" ans="17" />, null, { left: true }],
    ], { payoff: <span>The other piece is <b>17 m</b> long.</span> }),
    quiz('lw-chk', [
      ['A rope is 25 m. Another is 18 m. Total length?', ['43 m', '7 m', '33 m'], 0, 'Total: add.'],
      ['A path is 50 m. Ali walked 32 m. How far is left?', ['18 m', '82 m', '28 m'], 0, 'Left: subtract.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 4: multiplying and dividing
  'tb2a-c4-mult': [
    learn('mu-what', 'Multiplication', [
      ['kai', '4 plates, 3 buns each.', <Groups key="a" g={4} each={3} sprite="bun" size={0.7} />, null, { top: true, wide: true }],
      ['jessie', '4 groups of 3: *4 × 3*.', <Eq key="b">3 + 3 + 3 + 3</Eq>, null, { left: true }],
      ['pip', '*4 × 3 = 12*.', <Arr key="c" r={4} c={3} size={0.7} />],
    ], { intro: '*×* means groups of. We say *times*.', payoff: <span>4 × 3 = 12</span> }),
    oops('mu-wo', 'Equal groups only', [
      ['bolt', '3 groups, so 3 × 3!', <Row key="a" gap={0.6}><Dots n={3} cols={3} /><Dots n={2} cols={2} /><Dots n={4} cols={4} /></Row>, 'wrong'],
      ['pip', 'Not equal groups. We can only add: 3 + 2 + 4.', <Eq key="b">3 + 2 + 4 = 9</Eq>, 'right', { left: true }],
    ], { intro: 'We multiply only when the groups are *equal*.' }),
    quiz('mu-chk', [
      ['5 groups of 2 = ?', ['7', '10', '25'], 1, 'Count in twos 5 times.'],
      ['Which means 4 + 4 + 4?', ['3 × 4', '4 × 4', '4 + 3'], 0, '3 groups of 4.'],
    ]),
  ],
  'tb2a-c4-div': [
    learn('dv-what', 'Division', [
      ['kai', '12 buns into equal groups.', <Dots key="a" n={12} cols={6} />, null, { top: true }],
      ['pip', '3 equal groups of 4. *12 ÷ 3 = 4*.', <Groups key="b" g={3} each={4} size={0.7} />, null, { left: true }],
    ], { intro: '*÷* means *divide*: split into *equal groups*.', payoff: <span>12 divided by 3 equals 4</span> }),
    quiz('dv-chk', [
      ['10 ÷ 2 = ?', ['5', '8', '12'], 0, 'Split 10 into 2 equal groups.'],
      ['15 ÷ 5 = ?', ['3', '10', '20'], 0, 'Split 15 into 5 equal groups.'],
    ]),
  ],
  'tb2a-c4-share': [
    learn('sh-how', 'Sharing equally', [
      ['kai', 'Share 15 marbles *equally* among 3 friends.', <Dots key="a" n={15} cols={5} />, null, { top: true }],
      ['jessie', 'Give one each, round and round.', <Groups key="b" g={3} each={5} sprite="marble" size={0.6} />, null, { top: true, left: true }],
      ['pip', 'Each gets *5*. 15 ÷ 3 = 5.', <Eq key="c">15 ÷ 3 = 5</Eq>],
    ], { intro: 'Know the *number of groups*? Share to find how many in each.' }),
    quiz('sh-chk', [
      ['20 sweets shared equally by 4 children. How many each?', ['4', '5', '16'], 1, '4 × ? = 20.'],
      ['18 stickers shared equally by 2. How many each?', ['9', '8', '16'], 0, '2 × ? = 18.'],
    ]),
  ],
  'tb2a-c4-group': [
    learn('gr-how', 'Grouping equally', [
      ['kai', '15 marbles, *5* in each bag.', <Dots key="a" n={15} cols={5} />, null, { top: true }],
      ['jessie', 'Make bags of 5 until none are left.', <Groups key="b" g={3} each={5} sprite="marble" size={0.6} />, null, { top: true, left: true }],
      ['pip', '*3* bags. 15 ÷ 5 = 3.', <Eq key="c">15 ÷ 5 = 3</Eq>],
    ], { intro: 'Know *how many in each group*? Group to find how many groups.' }),
    cheat('gr-rem', 'Two kinds of dividing', [
      [<Groups key="a" g={3} each={5} size={0.5} />, '*Sharing*: how many in each?'],
      [<Groups key="b" g={5} each={3} size={0.5} />, '*Grouping*: how many groups?'],
    ], 'Both use ÷!'),
    quiz('gr-chk', [
      ['12 eggs, 2 in each cup. How many cups?', ['6', '10', '14'], 0, 'Count in twos to 12.'],
      ['30 pencils in boxes of 10. How many boxes?', ['3', '20', '40'], 0, 'Count in tens to 30.'],
    ]),
  ],
  'tb2a-c4-muldiv': [
    learn('fm-fam', '× and ÷ together', [
      ['kai', 'One array, four facts!', <Arr key="a" r={3} c={5} size={0.7} />, null, { top: true }],
      ['jessie', '3 rows of 5, or 5 columns of 3.', <Stack key="b" gap={0.3}><Eq size={0.8}>3 × 5 = 15</Eq><Eq size={0.8}>5 × 3 = 15</Eq></Stack>, null, { left: true }],
      ['pip', 'Divide 15 back into rows or columns.', <Stack key="c" gap={0.3}><Eq size={0.8}>15 ÷ 3 = 5</Eq><Eq size={0.8}>15 ÷ 5 = 3</Eq></Stack>],
    ], { intro: '× and ÷ are a *family*: they use the same three numbers.' }),
    truefalse('fm-tf', 'Is it true?', [
      ['2 × 6 = 12, so 12 ÷ 2 = 6.', true, 'Same family: 2, 6 and 12.'],
      ['4 × 5 = 5 × 4', true, 'Turn the array around.'],
      ['10 ÷ 5 = 5 ÷ 10', false, 'In ÷ the total comes first.'],
    ]),
    quiz('fm-chk', [
      ['5 × 4 = 20. So 20 ÷ 4 = ?', ['5', '16', '24'], 0, 'Same three numbers.'],
      ['Which is *not* in the family of 2, 7, 14?', ['2 × 7 = 14', '14 ÷ 2 = 7', '7 − 2 = 5'], 2, 'The family uses × and ÷.'],
    ]),
  ],
}

/** A metre stick marked in tens of centimetres. */
function MetreStick() {
  return (
    <svg viewBox="0 0 520 110" style={{ width: '15em' }}>
      <rect x={10} y={30} width={500} height={44} rx={6} fill="#ffd166" stroke="#1d2238" strokeWidth={3} />
      {[...Array(11)].map((_, i) => (
        <line key={i} x1={10 + i * 50} y1={30} x2={10 + i * 50} y2={i % 5 ? 46 : 58} stroke="#1d2238" strokeWidth={3} />
      ))}
      <text x={260} y={102} fontSize={28} fontWeight={800} textAnchor="middle" fill={B}>1 metre</text>
    </svg>
  )
}
