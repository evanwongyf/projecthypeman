import type { SlideDef } from './decks'
import { Cap, Col, Eq, Row, chk, ex, rem, wk, wo } from './teach'
import { Arr, B10, Bond, Dots, Groups, NLine, PV, Table, Vert, Word } from './teach-vis'
import { BarModel, Dial } from './p2'
import { ClockFace } from './b1b'
import { Sprite } from './pixel'
import { tableTeach } from './teach-tables'

/** Teaching slides for Textbook 2A. */

const T2 = tableTeach(2)
const T5 = tableTeach(5)
const T10 = tableTeach(10)
const HTO = ['Hundreds', 'Tens', 'Ones']

export const TEACH_2A: Record<string, SlideDef[]> = {
  // ---------------------------------------------------------------- Ch 1
  'tb2a-c1-count': [
    ex('c-hund', 'Counting in hundreds', [
      ['*10 ones make 1 ten*. *10 tens make 1 hundred*.', <Row key="a"><B10 o={10} size={0.6} /><Cap>=</Cap><B10 t={1} size={0.6} /><Cap>and</Cap><B10 t={10} size={0.6} /><Cap>=</Cap><B10 h={1} size={0.6} /></Row>],
      ['Count in hundreds: 100, 200, 300 … 900, 1000. *10 hundreds make 1 thousand*.', <B10 key="b" h={5} size={0.8} />],
      ['To count a big set, count the hundreds, then the tens, then the ones: 200, 300, 310, 320, 321, 322.', <B10 key="c" h={3} t={2} o={2} size={0.8} />],
      ['That is *322*: three hundred and twenty-two.', <PV key="d" heads={HTO} digits={[3, 2, 2]} />],
      ['Count on in ones, tens or hundreds from any number: 498, 499, *500*, 501. 470, 480, 490, *500*, 510.', <NLine key="e" from={460} to={520} step={10} jumps={[{ from: 480, to: 490 }, { from: 490, to: 500 }, { from: 500, to: 510 }]} />],
    ]),
    wo('c-wo', 'Counting past a hundred', ['190, 191 … 199, 1100', <Eq key="w">199 → 1100?</Eq>], ['190, 191 … 199, 200', <Eq key="r">199 → 200</Eq>], '199 + 1: 9 ones + 1 makes a ten, and 9 tens + 1 makes a hundred. 199 + 1 = 200.'),
    rem('c-rem', 'Counting to 1000', [['10 tens = 100', 'one hundred'], ['10 hundreds = 1000', 'one thousand'], ['count big sets', 'hundreds, then tens, then ones']]),
    chk('c-chk', [['What comes after 599?', '600'], ['Count in tens: 370, 380, 390, ?', '400'], ['How many hundreds make 1000?', '10']]),
  ],
  'tb2a-c1-hto': [
    ex('hto-pv', 'Hundreds, tens and ones', [
      ['Every 3-digit number is made of *hundreds, tens and ones*.', <B10 key="a" h={2} t={4} o={6} size={0.8} />],
      ['246 is 2 hundreds, 4 tens and 6 ones.', <PV key="b" heads={HTO} digits={[2, 4, 6]} />],
      ['Each digit has a *value*: the 2 is worth *200*, the 4 is worth *40*, the 6 is worth *6*.', <PV key="c" heads={HTO} digits={[2, 4, 6]} values={['200', '40', '6']} />],
      ['So 246 = 200 + 40 + 6. This is the *expanded form*.', <Eq key="d">246 = 200 + 40 + 6</Eq>],
      ['A *0* holds a place: 305 has 3 hundreds, *0 tens* and 5 ones. Without the 0 it would be 35.', <PV key="e" heads={HTO} digits={[3, 0, 5]} hi={1} />],
    ]),
    ex('hto-words', 'Numbers in words', [
      ['Read hundreds, then "and", then the rest: 246 is *two hundred and forty-six*.', <Word key="a">two hundred and forty-six</Word>],
      ['305 is *three hundred and five*. 870 is *eight hundred and seventy*.', <Col key="b"><Word>three hundred and five</Word><Word>eight hundred and seventy</Word></Col>],
      ['To write a number from words, put each digit in its place: *six hundred and eight* → 6 hundreds, 0 tens, 8 ones → 608.', <PV key="c" heads={HTO} digits={[6, 0, 8]} />],
    ]),
    wk('hto-wk', 'Value of a digit', 'In 739, what is the value of the digit 3?', [
      ['Put 739 in a place-value chart.', '', <PV key="a" heads={HTO} digits={[7, 3, 9]} hi={1} />],
      ['The 3 is in the tens place.', ''],
      ['3 tens = 30', 'The value of a digit depends on its place.'],
    ], 'The value of 3 is 30.'),
    wo('hto-wo', 'Zero holds the place', ['four hundred and six: 46', <Eq key="w">46</Eq>], ['four hundred and six: 406', <PV key="r" heads={HTO} digits={[4, 0, 6]} hi={1} />], 'There are no tens, so we write 0 in the tens place. 46 is only forty-six.'),
    rem('hto-rem', 'Place value', [['place', 'hundreds, tens, ones'], ['value', 'in 246 the 4 is worth 40'], ['zero', 'holds an empty place: 305']]),
    chk('hto-chk', [['What number is 5 hundreds, 1 ten and 8 ones?', '518'], ['Write 900 + 60 + 2 as a number.', '962'], ['What is the value of 4 in 482?', '400'], ['Write seven hundred and twelve.', '712']]),
  ],
  'tb2a-c1-compare': [
    ex('cmp-pv', 'Comparing 3-digit numbers', [
      ['Compare 465 and 438. Start with the *hundreds*: both have 4.', <Table key="a" head={['', 'H', 'T', 'O']} rows={[['465', 4, 6, 5], ['438', 4, 3, 8]]} />],
      ['Then the *tens*: 6 tens is more than 3 tens. So *465 is greater*. We do not need the ones.', <Table key="b" head={['', 'H', 'T', 'O']} rows={[['465', 4, 6, 5], ['438', 4, 3, 8]]} hi={0} />],
      ['We write *465 > 438* ("is greater than") or *438 < 465* ("is less than").', <Col key="c"><Eq>465 &gt; 438</Eq><Eq>438 &lt; 465</Eq></Col>],
      ['The sign opens towards the *greater* number, like a mouth eating the bigger one.', <Row key="d"><Word>&gt; greater than</Word><Word colour="#3d7be0">&lt; less than</Word></Row>],
      ['To *order* numbers, compare the hundreds of all of them first, then the tens, then the ones.', <Eq key="e">306, 360, 603, 630</Eq>],
    ]),
    wo('cmp-wo', 'Compare from the left', ['299 > 301 because 9 > 1', <Eq key="w">299 &gt; 301?</Eq>], ['301 > 299: 3 hundreds > 2 hundreds', <Eq key="r">301 &gt; 299</Eq>], 'The place on the left is worth the most, so compare hundreds first.'),
    rem('cmp-rem', 'Comparing', [['left first', 'hundreds, then tens, then ones'], ['> and <', 'the open side faces the greater number']]),
    chk('cmp-chk', [['Which is greater, 572 or 527?', '572'], ['Fill in > or <: 809 ? 890', '<'], ['Order from the smallest: 431, 413, 341', '341, 413, 431']]),
  ],
  'tb2a-c1-patterns': [
    ex('pat-rule', 'Patterns to 1000', [
      ['Find the rule by looking at the change: 250, 260, 270, 280. Each is *10 more*.', <NLine key="a" from={240} to={290} step={10} jumps={[{ from: 250, to: 260, text: '+10' }, { from: 260, to: 270, text: '+10' }, { from: 270, to: 280, text: '+10' }]} />],
      ['900, 800, 700: each is *100 less*.', <NLine key="b" from={500} to={1000} step={100} jumps={[{ from: 900, to: 800, text: '−100' }, { from: 800, to: 700, text: '−100' }]} />],
      ['When we add 10, only the tens digit changes (unless it goes past 9): 345 → 355 → 365.', <Table key="c" head={['number', 'H', 'T', 'O']} rows={[['345', 3, 4, 5], ['355', 3, 5, 5], ['365', 3, 6, 5]]} />],
      ['When we add 100, the hundreds digit goes up by 1: 345 → 445 → 545.', <Table key="d" head={['number', 'H', 'T', 'O']} rows={[['345', 3, 4, 5], ['445', 4, 4, 5], ['545', 5, 4, 5]]} />],
    ]),
    wk('pat-wk', 'Missing numbers', '614, 619, 624, ?, 634', [
      ['619 − 614 = 5', 'Find the change.'],
      ['The rule is: add 5.', 'Check: 634 − 629 = 5.'],
      ['624 + 5 = 629', ''],
    ], 'The missing number is 629.'),
    chk('pat-chk', [['What comes next: 120, 220, 320, ?', '420'], ['What comes next: 585, 580, 575, ?', '570'], ['What is 10 more than 795?', '805', '9 tens + 1 ten = 10 tens = 1 hundred.']]),
  ],
  'tb2a-c1-oddeven': [
    ex('oe-what', 'Odd and even numbers', [
      ['An *even* number can be put into *pairs* with none left over.', <Groups key="a" g={4} each={2} />],
      ['An *odd* number always has *one left over* when we make pairs.', <Groups key="b" g={3} each={2} extra={1} />],
      ['Even numbers end in *0, 2, 4, 6 or 8*. Odd numbers end in *1, 3, 5, 7 or 9*.', <Table key="c" head={['even', 'odd']} rows={[['0, 2, 4, 6, 8', '1, 3, 5, 7, 9']]} />],
      ['Only the *ones digit* matters: 358 is even (ends in 8), 731 is odd (ends in 1).', <Row key="d"><Eq>358</Eq><Cap>even</Cap><Eq>731</Eq><Cap>odd</Cap></Row>],
      ['Odd and even numbers take turns when we count: 1, 2, 3, 4 … odd, even, odd, even.', <NLine key="e" from={0} to={10} marks={[1, 3, 5, 7, 9].map((v) => ({ v, colour: '#e8423f' }))} />],
    ]),
    wo('oe-wo', 'Look at the ones digit only', ['481 is even, because it starts with 4', <Eq key="w">481 → 4 → even?</Eq>], ['481 ends in 1, so it is odd', <Eq key="r">481 → 1 → odd</Eq>], 'Whether a number is odd or even depends only on its ones digit.'),
    chk('oe-chk', [['Is 47 odd or even?', 'odd', 'It ends in 7.'], ['Is 690 odd or even?', 'even', 'It ends in 0.'], ['Write the even numbers between 21 and 29.', '22, 24, 26, 28']]),
  ],

  // ---------------------------------------------------------------- Ch 2
  'tb2a-c2-steps': [
    ex('st-how', 'Adding and subtracting tens and hundreds', [
      ['Add *ones*: 234 + 3 → only the ones change: 237.', <Eq key="a">234 + 3 = 237</Eq>],
      ['Add *tens*: 234 + 30 → 3 tens + 3 tens = 6 tens: 264.', <Eq key="b">234 + 30 = 264</Eq>],
      ['Add *hundreds*: 234 + 300 → 2 hundreds + 3 hundreds: 534.', <Eq key="c">234 + 300 = 534</Eq>],
      ['Subtract the same way: 675 − 40 = 635 (take 4 tens away); 675 − 200 = 475.', <Col key="d"><Eq>675 − 40 = 635</Eq><Eq>675 − 200 = 475</Eq></Col>],
      ['A number line helps: jump by the hundreds, tens and ones.', <NLine key="e" from={200} to={600} step={100} jumps={[{ from: 234, to: 534, text: '+300' }]} />],
    ]),
    chk('st-chk', [['415 + 40 = ?', '455'], ['862 − 300 = ?', '562'], ['508 + 7 = ?', '515']]),
  ],
  'tb2a-c2-add': [
    ex('a-col', 'Adding in columns', [
      ['Write the numbers in columns: *hundreds under hundreds, tens under tens, ones under ones*.', <Vert key="a" rows={['352', '134']} op="+" />],
      ['Add the *ones* first: 2 + 4 = 6.', <Vert key="b" rows={['352', '134']} op="+" ans="  6" hi={0} />],
      ['Then the *tens*: 5 + 3 = 8.', <Vert key="c" rows={['352', '134']} op="+" ans=" 86" hi={1} />],
      ['Then the *hundreds*: 3 + 1 = 4. So 352 + 134 = *486*.', <Vert key="d" rows={['352', '134']} op="+" ans="486" hi={2} />],
      ['*Estimate* to check: 350 + 130 is about 480. 486 is close. ✓', <Eq key="e">350 + 130 ≈ 480</Eq>],
    ]),
    chk('a-chk', [['421 + 365 = ?', '786'], ['603 + 52 = ?', '655', 'Line up 52 under the tens and ones.']]),
  ],
  'tb2a-c2-addr': [
    ex('ar-ones', 'Renaming ones and tens', [
      ['248 + 136: ones 8 + 6 = *14*. Write 4, carry *1 ten*.', <Vert key="a" rows={['248', '136']} op="+" carry=" 1 " ans="  4" />],
      ['Tens: 4 + 3 + 1 = *8*. Hundreds: 2 + 1 = *3*. Answer *384*.', <Vert key="b" rows={['248', '136']} op="+" carry=" 1 " ans="384" />],
      ['Sometimes the *tens* make a hundred: 275 + 164. Ones: 9. Tens: 7 + 6 = *13 tens*.', <Vert key="c" rows={['275', '164']} op="+" carry="1  " ans=" 39" />],
      ['13 tens = 1 hundred and 3 tens. Write 3, carry 1 hundred. Hundreds: 2 + 1 + 1 = *4*. Answer *439*.', <Vert key="d" rows={['275', '164']} op="+" carry="1  " ans="439" />],
      ['Both can happen: 386 + 457: ones 13 → carry; tens 8 + 5 + 1 = 14 → carry; hundreds 3 + 4 + 1 = 8. *843*.', <Vert key="e" rows={['386', '457']} op="+" carry="11 " ans="843" />],
    ]),
    wk('ar-wk', 'Add with renaming', '567 + 285 = ?', [
      ['Ones: 7 + 5 = 12. Write 2, carry 1.', '', <Vert key="a" rows={['567', '285']} op="+" carry=" 1 " ans="  2" />],
      ['Tens: 6 + 8 + 1 = 15. Write 5, carry 1.', '', <Vert key="b" rows={['567', '285']} op="+" carry="11 " ans=" 52" />],
      ['Hundreds: 5 + 2 + 1 = 8.', '', <Vert key="c" rows={['567', '285']} op="+" carry="11 " ans="852" />],
      ['Estimate: 570 + 290 ≈ 860. ✓', 'Close to 852.'],
    ], '567 + 285 = 852'),
    wo('ar-wo', 'Write only one digit in each place', [<Vert key="w" rows={['48', '36']} op="+" ans="714" />, 'wrote 14 in the ones and 7 in the tens'], [<Vert key="r" rows={['48', '36']} op="+" carry="1 " ans="84" />, 'write 4, carry 1 ten'], 'A place can hold only one digit. 14 ones is 1 ten and 4 ones, so the 1 is carried to the tens.'),
    rem('ar-rem', 'Adding with renaming', [['ones first', 'then tens, then hundreds'], ['10 or more?', 'write the ones digit, carry the ten'], ['estimate', 'round and add to check']]),
    chk('ar-chk', [['159 + 236 = ?', '395'], ['482 + 371 = ?', '853'], ['699 + 1 = ?', '700']]),
  ],
  'tb2a-c2-sub': [
    ex('s-col', 'Subtracting in columns', [
      ['786 − 452. Line up the places.', <Vert key="a" rows={['786', '452']} op="−" />],
      ['Ones: 6 − 2 = 4. Tens: 8 − 5 = 3. Hundreds: 7 − 4 = 3.', <Vert key="b" rows={['786', '452']} op="−" ans="334" />],
      ['*Check* by adding: 334 + 452 = 786. ✓', <Vert key="c" rows={['334', '452']} op="+" ans="786" />],
    ]),
    chk('s-chk', [['958 − 624 = ?', '334'], ['487 − 63 = ?', '424']]),
  ],
  'tb2a-c2-subr': [
    ex('sr-how', 'Renaming to subtract', [
      ['523 − 168. Ones: 3 − 8? Not enough. *Rename 1 ten* as 10 ones: 1 ten 13 ones.', <Vert key="a" rows={['523', '168']} op="−" over={[' ', '1', '13']} strike=" xx" ans="  5" />],
      ['Tens: 1 − 6? Not enough. *Rename 1 hundred* as 10 tens: 4 hundreds 11 tens.', <Vert key="b" rows={['523', '168']} op="−" over={['4', '11', '13']} strike="xxx" ans=" 55" />],
      ['Hundreds: 4 − 1 = 3. Answer *355*.', <Vert key="c" rows={['523', '168']} op="−" over={['4', '11', '13']} strike="xxx" ans="355" />],
      ['Check: 355 + 168 = 523. ✓', <Eq key="d">355 + 168 = 523 ✓</Eq>],
    ]),
    ex('sr-zero', 'Subtracting across zeros', [
      ['400 − 126. There are no tens and no ones to rename from.', <Vert key="a" rows={['400', '126']} op="−" />],
      ['Rename 1 hundred as 10 tens: 3 hundreds, 10 tens, 0 ones.', <Vert key="b" rows={['400', '126']} op="−" over={['3', '10', ' ']} strike="xx " />],
      ['Rename 1 ten as 10 ones: 3 hundreds, *9 tens, 10 ones*.', <Vert key="c" rows={['400', '126']} op="−" over={['3', '9', '10']} strike="xxx" />],
      ['Now subtract: 10 − 6 = 4, 9 − 2 = 7, 3 − 1 = 2. Answer *274*.', <Vert key="d" rows={['400', '126']} op="−" over={['3', '9', '10']} strike="xxx" ans="274" />],
      ['Think of 400 as *39 tens and 10 ones*.', <Eq key="e">400 = 390 + 10</Eq>],
    ]),
    wk('sr-wk', 'Subtract with renaming', '702 − 347 = ?', [
      ['Ones: 2 − 7? Tens are 0, so rename a hundred first: 6 hundreds 10 tens.', '', <Vert key="a" rows={['702', '347']} op="−" over={['6', '10', ' ']} strike="xx " />],
      ['Rename a ten: 9 tens 12 ones.', '', <Vert key="b" rows={['702', '347']} op="−" over={['6', '9', '12']} strike="xxx" />],
      ['12 − 7 = 5, 9 − 4 = 5, 6 − 3 = 3.', '', <Vert key="c" rows={['702', '347']} op="−" over={['6', '9', '12']} strike="xxx" ans="355" />],
      ['Check: 355 + 347 = 702. ✓', ''],
    ], '702 − 347 = 355'),
    wo('sr-wo', 'Smaller minus bigger is not allowed', [<Vert key="w" rows={['523', '168']} op="−" ans="445" />, 'took the smaller digit from the bigger in each column'], [<Vert key="r" rows={['523', '168']} op="−" over={['4', '11', '13']} strike="xxx" ans="355" />, 'rename, then top minus bottom'], 'In each column we must take the bottom digit from the top digit. If the top is smaller, rename first.'),
    rem('sr-rem', 'Subtracting with renaming', [['not enough?', 'rename 1 from the next place on the left'], ['zeros', 'rename across: 400 = 3 H 9 T 10 O'], ['check', 'add the answer to the number taken away']]),
    chk('sr-chk', [['634 − 278 = ?', '356'], ['500 − 163 = ?', '337'], ['812 − 405 = ?', '407']]),
  ],
  'tb2a-c2-word': [
    ex('w-bars', 'Bar models for word problems', [
      ['*Part-whole*: two parts make a whole. Find the whole: add. Find a part: subtract.', <BarModel key="a" rows={[{ parts: [{ v: 245, label: '245' }, { v: 180, label: '?', tone: 1 }] }]} total={{ v: 425 }} />],
      ['*Comparison*: two bars side by side. The difference is the extra bit of the longer bar.', <BarModel key="b" rows={[{ name: 'A', parts: [{ v: 300, label: '300' }, { v: 120, label: '?', tone: 1 }] }, { name: 'B', parts: [{ v: 300, label: '300' }] }]} />],
      ['*More than*: "B has 120 more than A" → B = A + 120. *Fewer than*: "B has 120 fewer" → B = A − 120.', <Table key="c" head={['words', 'do']} rows={[['more than', 'add to the smaller'], ['fewer / less than', 'subtract from the greater'], ['how many more', 'subtract']]} />],
    ]),
    wk('w-wk1', 'Two steps', 'A library had 563 books. It bought 128 more, then lent out 245. How many books are left?', [
      ['563 + 128 = 691', 'Step 1: books after buying.', <BarModel key="a" rows={[{ parts: [{ v: 563, label: '563' }, { v: 128, label: '128', tone: 1 }] }]} total={{ v: '?' }} />],
      ['691 − 245 = 446', 'Step 2: take away the books lent out.'],
    ], '446 books are left.'),
    wk('w-wk2', 'Comparison', 'Farm A has 386 hens. Farm B has 149 fewer hens than Farm A. How many hens are there altogether?', [
      ['386 − 149 = 237', 'Farm B: fewer, so subtract.', <BarModel key="a" rows={[{ name: 'A', parts: [{ v: 386, label: '386' }] }, { name: 'B', parts: [{ v: 237, label: '?' }, { v: 149, label: '149 fewer', tone: 3 }] }]} />],
      ['386 + 237 = 623', 'Both farms: add.'],
    ], 'There are 623 hens altogether.'),
    chk('w-chk', [['Maya has 275 beads. Theo has 90 more. How many does Theo have?', '365'], ['A shop sold 418 cups on Monday and 352 on Tuesday. How many fewer on Tuesday?', '66']]),
  ],

  // ---------------------------------------------------------------- Ch 3
  'tb2a-c3-metres': [
    ex('m-what', 'Metres', [
      ['Centimetres are good for short things. For long things like a room or a rope we use *metres (m)*.', <Word key="a">metre: m</Word>],
      ['*1 metre = 100 centimetres*. A metre is about one big step for an adult, or the height of a classroom desk and a half.', <Eq key="b">1 m = 100 cm</Eq>],
      ['We measure in metres with a *metre rule* or a *measuring tape*.', <svg key="c" viewBox="0 0 400 60" style={{ width: '20em' }}><rect x={0} y={10} width={400} height={40} fill="#fff3c4" stroke="#1d2238" strokeWidth={2} />{[...Array(11)].map((_, i) => <line key={i} x1={i * 40} y1={10} x2={i * 40} y2={i % 5 ? 24 : 34} stroke="#1d2238" strokeWidth={2} />)}<text x={200} y={45} fontSize={14} textAnchor="middle" fontWeight={700}>1 metre</text></svg>],
      ['Choose the right unit: a pencil (cm), a classroom (m), a bus (m), an eraser (cm).', <Table key="d" head={['cm', 'm']} rows={[['pencil, book, eraser', 'room, bus, swimming pool']]} />],
    ]),
    chk('m-chk', [['How many cm are in 1 m?', '100'], ['Would you measure a corridor in cm or m?', 'm'], ['Which is longer, 1 m or 90 cm?', '1 m', '1 m = 100 cm.']]),
  ],
  'tb2a-c3-compare': [
    ex('mc-how', 'Comparing lengths in metres', [
      ['Compare lengths in the *same unit*: 12 m is longer than 9 m.', <Eq key="a">12 m &gt; 9 m</Eq>],
      ['Order from the longest: 25 m, 18 m, 7 m.', <Table key="b" head={['object', 'length']} rows={[['bus', '12 m'], ['pool', '25 m'], ['van', '5 m']]} />],
      ['How much longer? Subtract: 25 m − 12 m = *13 m*.', <BarModel key="c" rows={[{ name: 'pool', parts: [{ v: 12, label: '12 m' }, { v: 13, label: '?', tone: 1 }] }, { name: 'bus', parts: [{ v: 12, label: '12 m' }] }]} />],
    ]),
    chk('mc-chk', [['Order from the shortest: 30 m, 13 m, 31 m', '13 m, 30 m, 31 m'], ['A rope is 45 m. Another is 28 m. How much longer is the first?', '17 m']]),
  ],
  'tb2a-c3-word': [
    wk('lw-wk', 'Length word problem', 'Aisha cut 36 m of ribbon into two pieces. One piece is 19 m long. How long is the other piece?', [
      ['36 m is the whole; 19 m is one part.', 'Part-whole: find the other part.', <BarModel key="a" rows={[{ parts: [{ v: 19, label: '19 m' }, { v: 17, label: '?', tone: 1 }] }]} total={{ v: '36 m' }} />],
      ['36 − 19 = 17', 'Rename: 2 tens 16 ones − 1 ten 9 ones.'],
    ], 'The other piece is 17 m long.'),
    chk('lw-chk', [['A pole is 8 m. Another is 5 m longer. How long is it?', '13 m'], ['Faris ran 85 m, then 60 m more. How far did he run?', '145 m']]),
  ],

  // ---------------------------------------------------------------- Ch 4
  'tb2a-c4-mult': [
    ex('mu-what', 'Multiplication', [
      ['*Multiplication* is a quick way to add *equal groups*.', <Groups key="a" g={4} each={3} />],
      ['4 groups of 3 = 3 + 3 + 3 + 3 = 12. We write *4 × 3 = 12*.', <Eq key="b">4 × 3 = 12</Eq>],
      ['In 4 × 3 = 12: 4 is the *number of groups*, 3 is the *number in each group*, 12 is the *product*.', <Table key="c" head={['groups', 'in each', 'product']} rows={[[4, 3, 12]]} />],
      ['An *array* is equal rows. 4 rows of 3 is 4 × 3; read it as 3 columns of 4 and it is 3 × 4. Both are 12.', <Arr key="d" r={4} c={3} />],
      ['So *4 × 3 = 3 × 4*. We can multiply in any order.', <Row key="e"><Arr r={4} c={3} size={0.7} /><Arr r={3} c={4} size={0.7} /></Row>],
    ]),
    wo('mu-wo', 'Equal groups only', ['3 + 4 + 5 = 3 × 4', <Row key="w"><Dots n={3} cols={5} /><Dots n={4} cols={5} /><Dots n={5} cols={5} /></Row>], ['4 + 4 + 4 = 3 × 4', <Groups key="r" g={3} each={4} />], 'We can only write repeated addition as multiplication when every group is the same size.'),
    chk('mu-chk', [['Write 5 + 5 + 5 as a multiplication.', '3 × 5 = 15'], ['2 rows of 6 chairs. How many chairs?', '12', '2 × 6 = 12.'], ['Is 7 × 2 the same as 2 × 7?', 'Yes, both are 14.']]),
  ],
  'tb2a-c4-div': [
    ex('dv-what', 'Division', [
      ['*Division* splits a total into *equal groups*.', <Dots key="a" n={12} cols={6} />],
      ['It answers two questions: *how many in each group* (sharing) or *how many groups* (grouping).', <Row key="b"><Groups g={3} each={4} size={0.7} /><Groups g={4} each={3} size={0.7} /></Row>],
      ['12 ÷ 3 = 4 is read "12 divided by 3 equals 4".', <Eq key="c">12 ÷ 3 = 4</Eq>],
      ['Every division has a multiplication partner: 12 ÷ 3 = 4 because *3 × 4 = 12*.', <Eq key="d">3 × 4 = 12</Eq>],
    ]),
    chk('dv-chk', [['15 ÷ 5 = ?', '3', '5 × 3 = 15.'], ['What multiplication helps with 20 ÷ 4?', '4 × 5 = 20']]),
  ],
  'tb2a-c4-share': [
    ex('sh-how', 'Sharing equally', [
      ['18 cherries are shared equally among 3 friends. How many does each get?', <Dots key="a" n={18} cols={9} />],
      ['Deal them out one at a time until all are given.', <Groups key="b" g={3} each={6} />],
      ['Each friend gets *6*. 18 ÷ 3 = 6.', <Eq key="c">18 ÷ 3 = 6</Eq>],
      ['We know the *number of groups* (3) and find *how many in each*.', <Table key="d" head={['total', 'groups', 'each']} rows={[[18, 3, '?']]} />],
    ]),
    chk('sh-chk', [['20 stickers are shared equally among 4 children. How many does each get?', '5'], ['10 ÷ 2 = ?', '5']]),
  ],
  'tb2a-c4-group': [
    ex('gr-how', 'Grouping equally', [
      ['18 cherries are put into bowls of 6. How many bowls?', <Dots key="a" n={18} cols={9} />],
      ['Make groups of 6 until none are left.', <Groups key="b" g={3} each={6} />],
      ['There are *3* bowls. 18 ÷ 6 = 3.', <Eq key="c">18 ÷ 6 = 3</Eq>],
      ['We know *how many in each group* (6) and find *the number of groups*.', <Table key="d" head={['total', 'each', 'groups']} rows={[[18, 6, '?']]} />],
    ]),
    chk('gr-chk', [['24 children make teams of 4. How many teams?', '6'], ['30 ÷ 10 = ?', '3']]),
  ],
  'tb2a-c4-muldiv': [
    ex('md-fam', 'Multiplication and division together', [
      ['One array gives *four facts*.', <Arr key="a" r={3} c={5} />],
      ['3 × 5 = 15 and 5 × 3 = 15.', <Eq key="b">3 × 5 = 15 · 5 × 3 = 15</Eq>],
      ['15 ÷ 3 = 5 and 15 ÷ 5 = 3.', <Eq key="c">15 ÷ 3 = 5 · 15 ÷ 5 = 3</Eq>],
      ['Use a multiplication fact to find a division: 24 ÷ 4 = ? Think 4 × 6 = 24, so 24 ÷ 4 = 6.', <Eq key="d">4 × ? = 24</Eq>],
    ]),
    rem('md-rem', '× and ÷', [['×', 'equal groups put together'], ['÷', 'a total split into equal groups'], ['family', 'one array: two × facts and two ÷ facts', <Arr key="a" r={2} c={4} size={0.6} />]]),
    chk('md-chk', [['Write the family of facts for 2, 7, 14.', '2 × 7 = 14, 7 × 2 = 14, 14 ÷ 2 = 7, 14 ÷ 7 = 2'], ['5 × 4 = 20. What is 20 ÷ 5?', '4']]),
  ],

  // ---------------------------------------------------------------- Ch 5
  'tb2a-c5-count': [
    ex('sc-how', 'Skip counting to multiply', [
      ['Skip counting is counting in equal jumps: in 2s, 5s or 10s.', <NLine key="a" from={0} to={20} step={1} every={2} jumps={[0, 2, 4, 6, 8].map((v) => ({ from: v, to: v + 2 }))} />],
      ['3 × 5: count three 5s: 5, 10, *15*.', <NLine key="b" from={0} to={20} every={5} jumps={[0, 5, 10].map((v) => ({ from: v, to: v + 5, text: '+5' }))} />],
      ['6 × 10: count six 10s: 10, 20, 30, 40, 50, *60*.', <B10 key="c" t={6} size={0.8} />],
    ]),
    chk('sc-chk', [['Count in 5s to find 4 × 5.', '20'], ['Count in 2s to find 7 × 2.', '14']]),
  ],
  'tb2a-c5-t2': T2.table,
  'tb2a-c5-more2': T2.more,
  'tb2a-c5-double': [
    ex('db-what', 'Doubling', [
      ['To *double* a number is to add it to itself, or multiply it by 2.', <Row key="a"><Dots n={4} cols={4} /><Dots n={4} cols={4} colour="#3d7be0" /></Row>],
      ['Double 4 = 4 + 4 = 4 × 2 = *8*.', <Eq key="b">4 + 4 = 4 × 2 = 8</Eq>],
      ['Double a 2-digit number by doubling the tens and the ones: double 23 = double 20 + double 3 = 40 + 6 = *46*.', <Bond key="c" whole={23} a={20} b={3} />],
      ['*Half* is the opposite of double: half of 8 is 4, because double 4 is 8.', <Eq key="d">8 ÷ 2 = 4</Eq>],
    ]),
    chk('db-chk', [['Double 9 = ?', '18'], ['Double 35 = ?', '70', 'double 30 = 60, double 5 = 10.'], ['Half of 16 = ?', '8']]),
  ],
  'tb2a-c5-md2': T2.md,
  'tb2a-c5-t5': T5.table,
  'tb2a-c5-more5': T5.more,
  'tb2a-c5-md5': T5.md,
  'tb2a-c5-t10': T10.table,
  'tb2a-c5-more10': T10.more,
  'tb2a-c5-md10': T10.md,

  // ---------------------------------------------------------------- Ch 6
  'tb2a-c6-mass': [
    ex('ms-what', 'What is mass?', [
      ['*Mass* is how heavy something is.', <Row key="a"><Sprite name="melon" size={5} /><Sprite name="cherry" size={3} /></Row>],
      ['Hold two things: the one that pulls your hand down more is *heavier*. The other is *lighter*.', <Row key="b"><Word>heavier</Word><Word colour="#3d7be0">lighter</Word></Row>],
      ['A *balance* compares masses: the heavier side goes *down*; the lighter side goes *up*.', <svg key="c" viewBox="0 0 240 140" style={{ width: '16em' }}><polygon points="120,130 105,60 135,60" fill="#c9cfe0" stroke="#1d2238" strokeWidth={2} /><line x1={40} y1={45} x2={200} y2={75} stroke="#1d2238" strokeWidth={5} /><rect x={20} y={20} width={44} height={26} fill="#2f8a42" /><text x={42} y={36} fontSize={12} fill="#fff" textAnchor="middle" fontWeight={700}>melon</text><circle cx={198} cy={66} r={9} fill="#e8423f" /></svg>],
      ['When both sides are level, the masses are *equal*.', <Eq key="d">balance level → same mass</Eq>],
      ['Bigger is not always heavier: a big balloon is lighter than a small stone.', <Row key="e"><Sprite name="balloon" size={5} /><Sprite name="egg" size={3} /></Row>],
    ]),
    chk('ms-chk', [['On a balance, which side goes down?', 'the heavier side'], ['Is a bigger object always heavier?', 'No. A balloon is big but light.']]),
  ],
  'tb2a-c6-kg': [
    ex('kg-what', 'Kilograms', [
      ['We measure mass in *kilograms (kg)*. A bag of rice is often 5 kg; a 1-litre bottle of water is about 1 kg.', <Word key="a">kilogram: kg</Word>],
      ['A *weighing scale* shows mass with a pointer.', <Dial key="b" value={3} max={5} unit="kg" />],
      ['Read the number the pointer points to: *3 kg*.', <Dial key="c" value={3} max={5} unit="kg" sprite="pumpkin" />],
      ['Use kg for heavier things: a watermelon, a child, a suitcase.', <Table key="d" head={['thing', 'about']} rows={[['bag of rice', '5 kg'], ['watermelon', '3 kg'], ['child', '25 kg']]} />],
    ]),
    chk('kg-chk', [['What does the scale show?', '4 kg', undefined, <Dial key="a" value={4} max={5} unit="kg" />], ['Would you weigh a dog in kg or g?', 'kg']]),
  ],
  'tb2a-c6-g': [
    ex('g-what', 'Grams', [
      ['Light things are measured in *grams (g)*. A paper clip is about 1 g; an apple is about 150 g.', <Word key="a">gram: g</Word>],
      ['*1 kg = 1000 g*.', <Eq key="b">1 kg = 1000 g</Eq>],
      ['Read a gram scale carefully: find what *each small mark* stands for. Here each mark is 10 g.', <Dial key="c" value={350} max={500} unit="g" />],
      ['Count from the last big number: 300 g, then 5 marks of 10 g → *350 g*.', <Dial key="d" value={350} max={500} unit="g" sprite="apple" />],
    ]),
    wo('g-wo', 'Find what each mark is worth', ['pointer 5 marks after 300: 305 g', <Dial key="w" value={350} max={500} unit="g" />], ['each mark is 10 g: 350 g', <Dial key="r" value={350} max={500} unit="g" />], 'Marks are not always worth 1. Count how many marks are between two numbers to find the value of each.'),
    chk('g-chk', [['How many grams in 1 kg?', '1000'], ['Would you weigh a strawberry in g or kg?', 'g']]),
  ],
  'tb2a-c6-compare': [
    ex('mc2-how', 'Comparing masses', [
      ['Compare masses in the *same unit*: 450 g is heavier than 300 g.', <Eq key="a">450 g &gt; 300 g</Eq>],
      ['How much heavier? Subtract: 450 − 300 = *150 g*.', <Eq key="b">450 − 300 = 150 g</Eq>],
      ['Order from the lightest: 90 g, 250 g, 400 g.', <Table key="c" head={['item', 'mass']} rows={[['book', '400 g'], ['orange', '250 g'], ['egg', '90 g']]} />],
    ]),
    chk('mc2-chk', [['Which is heavier, 8 kg or 6 kg?', '8 kg'], ['A box is 15 kg. A bag is 9 kg. How much lighter is the bag?', '6 kg']]),
  ],
  'tb2a-c6-wordas': [
    wk('mw-wk', 'Mass: add and subtract', 'A bag of flour is 750 g. Nurul uses 280 g. How much flour is left?', [
      ['750 − 280', 'Uses: take away.'],
      ['= 470', 'Rename 1 hundred: 6 hundreds 15 tens − 2 hundreds 8 tens.'],
    ], '470 g of flour is left.'),
    chk('mw-chk', [['A melon is 2 kg and a pineapple is 3 kg. What is their total mass?', '5 kg'], ['A box of 600 g holds a toy. The empty box is 150 g. What is the mass of the toy?', '450 g']]),
  ],
  'tb2a-c6-wordmd': [
    wk('mm-wk', 'Mass: multiply and divide', 'Each bag of sugar has a mass of 2 kg. What is the mass of 5 bags?', [
      ['5 × 2', '5 equal groups of 2 kg.'],
      ['= 10', ''],
    ], 'The mass of 5 bags is 10 kg.'),
    wk('mm-wk2', 'Sharing a mass', '40 kg of rice is packed equally into 10 bags. What is the mass of each bag?', [
      ['40 ÷ 10', 'Shared equally into 10.'],
      ['= 4', '10 × 4 = 40.'],
    ], 'Each bag is 4 kg.'),
    chk('mm-chk', [['One brick is 3 kg. What is the mass of 4 bricks?', '12 kg'], ['20 kg of potatoes are shared into 5 equal bags. How heavy is each?', '4 kg']]),
  ],

  // ---------------------------------------------------------------- Ch 7
  'tb2a-c7-minute': [
    ex('tm-min', 'Telling time to the minute', [
      ['There are *60 small marks* around a clock. Each small mark is *1 minute*.', <ClockFace key="a" h={4} m={0} size={14} fives />],
      ['To read 4.23: the hour hand is past 4. The long hand: count 5, 10, 15, 20 to the 4, then 21, 22, *23*.', <ClockFace key="b" h={4} m={23} size={14} fives />],
      ['We write *4.23* and say "four twenty-three" or "23 minutes past 4".', <Eq key="c">4.23</Eq>],
      ['After the half hour we can say *minutes to* the next hour: 4.50 is "10 minutes to 5".', <ClockFace key="d" h={4} m={50} size={14} fives />],
      ['*Quarter past* is 15 minutes past; *quarter to* is 15 minutes to the next hour.', <Row key="e"><ClockFace h={7} m={15} size={9} /><ClockFace h={7} m={45} size={9} /></Row>],
    ]),
    wo('tm-wo', 'Which hour?', ['hour hand near 6, long hand at 52: 6.52? It is past 5', <ClockFace key="w" h={5} m={52} size={9} fives />], ['the hour hand has passed 5, not 6: 5.52', <ClockFace key="r" h={5} m={52} size={9} fives />], 'Near the end of an hour the hour hand is almost at the next number, but has not reached it yet.'),
    chk('tm-chk', [['What time is it?', '9.38', undefined, <ClockFace key="a" h={9} m={38} size={12} fives />], ['What is "quarter to 3" in numbers?', '2.45'], ['How many minutes in 1 hour?', '60']]),
  ],
  'tb2a-c7-hm': [
    ex('hm-dur', 'How long does it take?', [
      ['*Duration* is how much time passes from start to end.', <Row key="a"><ClockFace h={3} m={0} size={8} /><Cap>→</Cap><ClockFace h={5} m={0} size={8} /></Row>],
      ['From 3.00 to 5.00: count the hours: 4, 5. That is *2 hours (2 h)*.', <NLine key="b" from={2} to={6} jumps={[{ from: 3, to: 4, text: '1 h' }, { from: 4, to: 5, text: '1 h' }]} />],
      ['From 3.00 to 3.40: the long hand moves 40 minutes: *40 min*.', <Row key="c"><ClockFace h={3} m={0} size={8} /><Cap>→</Cap><ClockFace h={3} m={40} size={8} /></Row>],
      ['From 2.15 to 4.45: 2.15 → 4.15 is 2 h, 4.15 → 4.45 is 30 min. So *2 h 30 min*.', <NLine key="d" from={2} to={5} step={0.25} every={4} jumps={[{ from: 2.25, to: 4.25, text: '2 h' }, { from: 4.25, to: 4.75, text: '30 min' }]} />],
    ]),
    chk('hm-chk', [['A film starts at 6.00 and ends at 8.00. How long is it?', '2 h'], ['A lesson starts at 10.10 and ends at 10.55. How long is it?', '45 min']]),
  ],
  'tb2a-c7-convert': [
    ex('cv-how', 'Hours and minutes', [
      ['*1 hour = 60 minutes*.', <Eq key="a">1 h = 60 min</Eq>],
      ['To change hours to minutes, multiply by 60: 2 h = 60 + 60 = *120 min*.', <Eq key="b">2 h = 120 min</Eq>],
      ['1 h 15 min = 60 min + 15 min = *75 min*.', <Eq key="c">1 h 15 min = 75 min</Eq>],
      ['To change minutes to hours, take out the 60s: 90 min = 60 min + 30 min = *1 h 30 min*.', <Eq key="d">90 min = 1 h 30 min</Eq>],
    ]),
    wo('cv-wo', '100 minutes is not 1 hour', ['100 min = 1 h', <Eq key="w">100 min = 1 h?</Eq>], ['100 min = 1 h 40 min', <Eq key="r">100 = 60 + 40</Eq>], 'Time does not work in hundreds. An hour has 60 minutes.'),
    chk('cv-chk', [['1 h 20 min = ? min', '80 min'], ['70 min = ? h ? min', '1 h 10 min'], ['Which is longer, 1 h or 50 min?', '1 h']]),
  ],
}
