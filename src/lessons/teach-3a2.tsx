import type { SlideDef } from './decks'
import { Eq, Row, md } from './teach'
import { B10, Groups, LDiv, Vert, Word } from './teach-vis'
import { comicTables } from './teach-comic-tables'
import { Scrawl, cheat, example, learn, match, oops, quiz, truefalse } from './teach-comic'
import { BarBox, Chart } from './teach-comic-pics'

/** Teaching slides for Textbook 3A, chapters 4 to 7, as comic strips. */

const T6 = comicTables(6)
const T7 = comicTables(7)
const T8 = comicTables(8)
const T9 = comicTables(9)
const BLUE = '#3d7be0'
const ORANGE = '#ff9a2e'

const units = (k: number, label: string, tone: 0 | 1 = 0) => [...Array(k)].map(() => ({ v: 1, label, tone }))
const BOOKS = { title: 'Books read this month', cats: ['Nora', 'Owen', 'Aisha', 'Yuna'], series: [{ name: 'books', colour: BLUE, values: [12, 8, 15, 10] }], step: 5, axis: 'Number of books', catAxis: 'Pupil' }
const FRUIT = { title: 'Fruit sold', cats: ['Mon', 'Tue', 'Wed'], series: [{ name: 'apples', colour: '#e8423f', values: [30, 45, 25] }, { name: 'pears', colour: '#45b864', values: [20, 35, 40] }], step: 10, axis: 'Number sold', catAxis: 'Day' }

export const TEACH_3A2: Record<string, SlideDef[]> = {
  // ---------------------------------------------------------------- Ch 4: tables of 6, 7, 8, 9
  'tb3a-c4-t6': T6.table,
  'tb3a-c4-md6': T6.md,
  'tb3a-c4-t7': T7.table,
  'tb3a-c4-md7': T7.md,
  'tb3a-c4-t8': T8.table,
  'tb3a-c4-md8': T8.md,
  'tb3a-c4-t9': T9.table,
  'tb3a-c4-md9': T9.md,
  'tb3a-c4-word': [
    learn('u-units', 'Units in a bar model', [
      ['kai', 'Each box is one *unit*. Every unit is the same.', <BarBox key="a" rows={[{ parts: units(4, '6') }]} total={{ v: '?' }} />, null, { top: true , wide: true }],
      ['pip', '4 units of 6: 4 × 6 = *24*.', <Eq key="b">4 × 6 = 24</Eq>, null, { left: true }],
    ], { intro: 'A *unit* is one equal box. Equal boxes → *multiply*.', payoff: <span>4 bags of 6 oranges = 24 oranges</span> }),
    learn('u-times', 'Times as many', [
      ['bolt', 'Isaac has 6 times as many stickers as Sofia.', <BarBox key="a" rows={[{ name: 'Sofia', parts: units(1, '4') }, { name: 'Isaac', parts: units(6, '4', 1) }]} />, null, { top: true , wide: true }],
      ['jessie', 'Sofia has 1 unit. Isaac has 6 units: *24*.', <Eq key="b">6 × 4 = 24</Eq>, null, { left: true }],
      ['kai', 'Together they have 7 units: 7 × 4 = *28*.', <Eq key="c">7 × 4 = 28</Eq>],
    ], { intro: '*6 times as many* means 6 units for every 1 unit.' }),
    example('u-wk', 'Finding the total', 'Felix has 3 times as many marbles as Haziq. Haziq has 9. How many do they have altogether?', [
      ['pip', 'Haziq: 1 unit. Felix: 3 units.', <BarBox key="a" rows={[{ name: 'Haziq', parts: units(1, '9') }, { name: 'Felix', parts: units(3, '9', 1) }]} total={{ v: '?' }} />, null, { top: true , wide: true }],
      ['bolt', 'Felix has 3 × 9 = 27 marbles.', <Eq key="b">3 × 9 = 27</Eq>, null, { left: true }],
      ['kai', 'Altogether, 4 units: 4 × 9 = *36*.', <Eq key="c">4 × 9 = 36</Eq>],
    ], { intro: 'Count *all* the units, then multiply.', payoff: <span>Felix: 27 marbles · altogether: 36 marbles</span> }),
    learn('u-back', 'Finding one unit', [
      ['jessie', '7 units make 56. How much is 1 unit?', <BarBox key="a" rows={[{ parts: units(7, '?') }]} total={{ v: '56' }} />, null, { top: true , wide: true }],
      ['pip', 'Divide the total by the units: 56 ÷ 7 = *8*.', <Eq key="b">56 ÷ 7 = 8</Eq>, null, { left: true }],
    ], { intro: 'Know the total? *Divide* to find 1 unit.' }),
    oops('u-wo', '“Times as many” means multiply', [
      ['bolt', '3 times as many as 9? 9 + 3 = 12!', <Scrawl key="a">12</Scrawl>, 'wrong'],
      ['pip', '3 times as many is 3 units of 9: *27*.', <BarBox key="b" rows={[{ name: '9', parts: units(1, '9') }, { name: '3×', parts: units(3, '9', 1) }]} />, 'right', { left: true , wide: true }],
    ], { intro: '“3 *more* than” adds 3. “3 *times as many*” makes 3 units.' }),
    truefalse('u-tf', 'Is it true?', [
      ['“4 times as many as 5” is 9.', false, 'It is 4 units of 5: 4 × 5 = 20.'],
      ['If 7 units = 56, then 1 unit = 8.', true, '56 ÷ 7 = 8.'],
      ['7 boxes of 8 pens make 56 pens.', true, '7 × 8 = 56.'],
    ]),
    quiz('u-chk', [
      ['A box holds 8 pens. How many pens in 7 boxes?', ['15', '56', '54', '63'], 1, '7 units of 8.'],
      ['Nurul has 5 stamps. Omar has 4 times as many. How many does Omar have?', ['9', '20', '25', '1'], 1, '4 units of 5.'],
      ['63 cards are shared equally by 9 children. How many each?', ['7', '8', '54', '72'], 0, '9 units make 63. Divide.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 5: multiplication and division
  'tb3a-c5-mult': [
    learn('ml-tens', 'Multiplying tens and hundreds', [
      ['kai', '3 × 4 = 12. So what is 3 × 40?', <Row key="a" gap={0.6}>{[0, 1, 2].map((i) => <B10 key={i} t={4} size={0.55} />)}</Row>, null, { top: true }],
      ['pip', '3 × 4 tens = 12 tens = *120*.', <Eq key="b">3 × 40 = 120</Eq>, null, { left: true }],
      ['bolt', 'And 3 × 4 hundreds = 12 hundreds = *1200*.', <Eq key="c">3 × 400 = 1200</Eq>],
    ], { intro: 'Use the table fact, then say the *place*.', payoff: <span>6 × 70 → 6 × 7 = 42 → 42 tens = 420</span> }),
    example('ml-col', 'Multiplying in columns', '46 × 3 = ?', [
      ['bolt', 'Ones: 6 × 3 = 18. Write 8, carry 1 ten.', <Vert key="a" rows={['46', '3']} op="×" carry=" 1 " ans="  8" hi={0} />, null, { top: true }],
      ['pip', 'Tens: 4 × 3 = 12, then add the carried 1.', <Vert key="b" rows={['46', '3']} op="×" carry=" 1 " ans="138" hi={1} />, null, { top: true, left: true }],
      ['kai', '13 tens and 8 ones: *138*!', <Eq key="c" size={0.8}>120 + 18 = 138</Eq>],
    ], { intro: 'Multiply the *ones first*, then the tens. Add what you carried.', payoff: <span>46 × 3 = 138</span> }),
    example('ml-wk', 'Multiplying a 3-digit number', '365 × 6 = ?', [
      ['jessie', 'Ones: 5 × 6 = 30. Write 0, carry 3.', <Vert key="a" rows={['365', '6']} op="×" carry="  3 " ans="   0" hi={0} />, null, { top: true }],
      ['kai', 'Tens: 6 × 6 = 36, plus 3 = 39. Carry 3.', <Vert key="b" rows={['365', '6']} op="×" carry=" 33 " ans="  90" hi={1} />, null, { top: true, left: true }],
      ['pip', 'Hundreds: 3 × 6 = 18, plus 3 = 21. *2190*!', <Vert key="c" rows={['365', '6']} op="×" carry=" 33 " ans="2190" hi={2} />],
    ], { intro: 'Same steps, one more place.', payoff: <span>365 × 6 = 2190 · estimate: 400 × 6 = 2400 ✓</span> }),
    oops('ml-wo', 'Add the carried number', [
      ['bolt', '46 × 3: 18, then 4 × 3 = 12. So 128!', <Vert key="a" rows={['46', '3']} op="×" ans="128" />, 'wrong'],
      ['jessie', 'Multiply, *then* add the carried 1: 12 + 1 = 13. *138*.', <Vert key="b" rows={['46', '3']} op="×" carry=" 1 " ans="138" />, 'right', { left: true }],
    ], { intro: 'Multiply first, then add the carried number. Never multiply it.' }),
    match('ml-match', 'Match the products', [
      ['52 × 4', '208'],
      ['129 × 5', '645'],
      ['306 × 7', '2142'],
      ['46 × 3', '138'],
    ], [2, 0, 3, 1], 'Estimate first, then check.', 'Round and estimate. Which is close?'),
    quiz('ml-chk', [
      ['52 × 4 = ?', ['208', '200', '218', '2008'], 0, 'Ones: 2 × 4. Tens: 5 × 4 = 20 tens.'],
      ['129 × 5 = ?', ['545', '645', '605', '6045'], 1, '9 × 5 = 45. Carry 4.'],
      ['306 × 7 = ?', ['2102', '2142', '2442', '2140'], 1, '0 × 7 + 4 carried = 4.'],
    ]),
  ],
  'tb3a-c5-div': [
    learn('dv-tens', 'Dividing tens and ones', [
      ['kai', '69 ÷ 3. Share the tens first.', <B10 key="a" t={6} o={9} size={0.6} />, null, { top: true }],
      ['pip', '2 tens each, then 3 ones each: *23*.', <Eq key="b">69 ÷ 3 = 23</Eq>, null, { left: true }],
    ], { intro: 'Divide the *greatest place first*.' }),
    example('dv-72', 'Renaming what is left', '72 ÷ 3 = ?', [
      ['bolt', 'Tens: 7 ÷ 3 = 2, with 1 ten left.', <LDiv key="a" by={3} n="72" q="2 " lines={['6 ', '- ', '1 ']} />, null, { top: true }],
      ['jessie', 'Rename that ten: 10 + 2 = 12 ones.', <LDiv key="b" by={3} n="72" q="2 " lines={['6 ', '- ', '12']} />, null, { top: true, left: true }],
      ['pip', '12 ÷ 3 = 4. So 72 ÷ 3 = *24*.', <LDiv key="c" by={3} n="72" q="24" lines={['6 ', '- ', '12', '12', '--', ' 0']} />],
    ], { intro: 'A ten that cannot be shared is *renamed* as 10 ones.', payoff: <span>72 ÷ 3 = 24 · check: 24 × 3 = 72 ✓</span> }),
    example('dv-3', 'Dividing a 3-digit number', '852 ÷ 4 = ?', [
      ['kai', 'Hundreds: 8 ÷ 4 = 2.', <LDiv key="a" by={4} n="852" q="2  " lines={['8  ', '-  ', '0  ']} />, null, { top: true }],
      ['pip', 'Tens: 5 ÷ 4 = 1, with 1 ten left.', <LDiv key="b" by={4} n="852" q="21 " lines={['8  ', '-  ', ' 5 ', ' 4 ', ' - ', ' 1 ']} />, null, { top: true, left: true }],
      ['bolt', '12 ones ÷ 4 = 3. The answer is *213*.', <LDiv key="c" by={4} n="852" q="213" lines={['8  ', '-  ', ' 5 ', ' 4 ', ' - ', ' 12', ' 12', ' --', '  0']} />],
    ], { intro: 'Hundreds, then tens, then ones. *Rename* what is left each time.', payoff: <span>852 ÷ 4 = 213</span> }),
    oops('dv-wo', 'Write the zero', [
      ['bolt', '618 ÷ 6 = 13. Done!', <LDiv key="a" by={6} n="618" q=" 13" />, 'wrong'],
      ['pip', '1 ten can’t be shared by 6. Write 0: *103*.', <LDiv key="b" by={6} n="618" q="103" />, 'right', { left: true }],
    ], { intro: 'If a place cannot be shared, write *0* in the answer.', notes: ['Check: 13 × 6 = 78, not 618.'] }),
    truefalse('dv-tf', 'Is it true?', [
      ['84 ÷ 4 = 21', true, '8 tens ÷ 4 = 2 tens, then 4 ÷ 4 = 1.'],
      ['618 ÷ 6 = 13', false, 'Write the 0 for the tens: 103.'],
      ['To check 738 ÷ 6 = 123, work out 123 × 6.', true, 'Quotient × divisor = the number divided.'],
    ]),
    quiz('dv-chk', [
      ['96 ÷ 4 = ?', ['24', '23', '26', '21'], 0, '9 tens ÷ 4 = 2, 1 ten left.'],
      ['738 ÷ 6 = ?', ['113', '123', '132', '103'], 1, '7 ÷ 6 = 1, 1 hundred left.'],
      ['618 ÷ 6 = ?', ['13', '103', '130', '113'], 1, '1 ten ÷ 6? Write 0.'],
    ]),
  ],
  'tb3a-c5-rem': [
    learn('r-what', 'Remainders', [
      ['kai', 'Share 14 cookies equally among 4 children.', <Groups key="a" g={4} each={3} extra={2} sprite="biscuit" size={0.8} />, null, { top: true }],
      ['pip', 'Each gets 3. *2 are left over*: the remainder.', <Eq key="b">14 ÷ 4 = 3 R 2</Eq>, null, { left: true }],
    ], { intro: 'What is left after sharing equally is the *remainder*.', payoff: <span>3 is the quotient · 2 is the remainder</span> }),
    learn('r-small', 'The remainder is smaller', [
      ['bolt', 'Can 4 cookies be left over?', <Groups key="a" g={4} each={3} extra={4} sprite="biscuit" size={0.7} />, null, { top: true }],
      ['jessie', 'No! Then each child gets one more.', <Word key="b">remainder &lt; divisor</Word>, null, { left: true }],
    ], { intro: 'Keep sharing until *fewer than the divisor* are left.' }),
    example('r-ld', 'Long division with a remainder', '437 ÷ 5 = ?', [
      ['kai', '4 ÷ 5? Not possible. Use 43 tens.', <LDiv key="a" by={5} n="437" q=" 8 " lines={['40 ', '-- ', ' 3 ']} />, null, { top: true }],
      ['pip', '37 ones ÷ 5 = 7, with *2 left*.', <LDiv key="b" by={5} n="437" q=" 87" lines={['40 ', '-- ', ' 37', ' 35', ' --', '  2']} />, null, { left: true }],
      ['bolt', 'Check: 87 × 5 + 2 = *437*.', <Eq key="c" size={0.8}>87 × 5 + 2 = 437 ✓</Eq>],
    ], { intro: '*quotient × divisor + remainder* = the number divided.', payoff: <span>437 ÷ 5 = 87 R 2</span> }),
    example('r-wk', 'What does the remainder mean?', '30 children go on a trip. Each car takes 4. How many cars are needed?', [
      ['jessie', '30 ÷ 4 = 7 R 2. 7 full cars.', <Groups key="a" g={7} each={4} extra={2} size={0.55} />, null, { top: true }],
      ['kai', 'The 2 left still need a car! 7 + 1 = *8*.', <Eq key="b">7 + 1 = 8 cars</Eq>, null, { left: true }],
    ], { intro: 'Think about the story: does the remainder need *one more*?', payoff: <span>8 cars are needed.</span> }),
    oops('r-wo', 'Too many left over', [
      ['bolt', '17 ÷ 3 = 4 R 5', <Groups key="a" g={3} each={4} extra={5} size={0.6} />, 'wrong'],
      ['pip', '5 left is enough for one more each: *5 R 2*.', <Groups key="b" g={3} each={5} extra={2} size={0.6} />, 'right', { left: true }],
    ], { intro: 'The remainder must be *smaller than the divisor*.' }),
    quiz('r-chk', [
      ['29 ÷ 4 = ?', ['7 R 1', '6 R 5', '7 R 2', '8 R 1'], 0, '7 × 4 = 28.'],
      ['100 ÷ 7 = ?', ['14 R 2', '13 R 9', '14', '15 R 2'], 0, '14 × 7 = 98.'],
      ['52 children make teams of 6. How many full teams?', ['9', '8', '7', '46'], 1, '8 × 6 = 48. 4 are left.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 6: word problems
  'tb3a-c6-addsub': [
    example('ws-plan', 'Read, draw, solve, check', 'A shop sold 1245 books on Saturday and 368 fewer on Sunday. How many books did it sell in all?', [
      ['kai', 'Draw Saturday, then Sunday: 368 fewer.', <BarBox key="a" rows={[{ name: 'Sat', parts: [{ v: 1245, label: '1245' }] }, { name: 'Sun', parts: [{ v: 877, label: '?', tone: 1 }, { v: 368, label: '368', tone: 3 }] }]} />, null, { top: true , wide: true }],
      ['pip', 'Step 1: find Sunday.', <Eq key="b" size={0.8}>1245 − 368 = 877</Eq>, null, { top: true, left: true }],
      ['bolt', 'Step 2: add both days. *2122* books!', <Eq key="c" size={0.8}>1245 + 877 = 2122</Eq>],
    ], { intro: '*Read* · *draw* a bar model · *plan* the steps · *check*.', payoff: <span>2122 books · check: less than 2 × 1245 = 2490 ✓</span> }),
    example('ws-back', 'Working backwards', 'Theo gave away 125 stickers, then bought 240 more. Now he has 610. How many did he have at first?', [
      ['jessie', 'Write what happened, in order.', <Eq key="a" size={0.7}>? → −125 → +240 → 610</Eq>, null, { top: true }],
      ['kai', 'Undo the last step: 610 − 240 = 370.', <Eq key="b" size={0.8}>610 − 240 = 370</Eq>, null, { top: true, left: true }],
      ['pip', 'Undo the first step: 370 + 125 = *495*.', <Eq key="c" size={0.8}>370 + 125 = 495</Eq>],
    ], { intro: 'Start from the end. *Undo* each step with the opposite operation.', payoff: <span>He had 495 stickers at first.</span> }),
    oops('ws-wo', 'Undo with the opposite', [
      ['bolt', 'He gave away 125, so 370 − 125 = 245.', <Scrawl key="a">245</Scrawl>, 'wrong'],
      ['pip', 'Giving away is undone by *adding*: 370 + 125 = 495.', <Eq key="b">370 + 125 = 495</Eq>, 'right', { left: true }],
    ], { intro: 'Backwards, *add* what was taken and *take* what was added.' }),
    truefalse('ws-tf', 'Is it true?', [
      ['To undo “bought 240”, we subtract 240.', true, 'Buying added 240, so take it away.'],
      ['To undo “gave away 125”, we subtract 125.', false, 'Giving away took 125. Add it back.'],
      ['2350 − 870 + 415 = 1895', true, '2350 − 870 = 1480, then 1480 + 415 = 1895.'],
    ]),
    quiz('ws-chk', [
      ['A library had 2350 books. It lent out 870 and got back 415. How many now?', ['1895', '3635', '1065', '1480'], 0, 'Subtract the lent books, then add the returned ones.'],
      ['Yuna spent $45, then got $30. Now she has $100. How much at first?', ['$115', '$85', '$175', '$25'], 0, 'Undo: 100 − 30, then + 45.'],
    ]),
  ],
  'tb3a-c6-four': [
    learn('wf-ops', 'Choosing the operation', [
      ['kai', 'Putting together? *Add*.', <Word key="a">+ total · altogether</Word>, null, { top: true }],
      ['jessie', 'Taking away or comparing? *Subtract*.', <Word key="b" colour="#e8423f">− left · how many more</Word>, null, { top: true, left: true }],
      ['bolt', 'Equal groups? *Multiply*.', <Word key="c" colour={BLUE}>× each · times as many</Word>, null, { top: true }],
      ['pip', 'Sharing equally? *Divide*.', <Word key="d" colour={ORANGE}>{md('÷ share · how many groups')}</Word>, null, { top: true, left: true }],
    ], { intro: 'Picture what happens in the story, then choose.' }),
    example('wf-wk', 'Units', 'Ivy’s ribbon is 3 times as long as Omar’s. Together they are 96 cm long. How long is Ivy’s ribbon?', [
      ['kai', 'Omar: 1 unit. Ivy: 3 units. 4 units in all.', <BarBox key="a" unit="cm" rows={[{ name: 'Omar', parts: units(1, '1 u') }, { name: 'Ivy', parts: units(3, '1 u', 1) }]} total={{ v: '96 cm' }} />, null, { top: true , wide: true }],
      ['pip', '4 units = 96 cm, so 1 unit = 24 cm.', <Eq key="b" size={0.8}>96 ÷ 4 = 24</Eq>, null, { left: true }],
      ['bolt', 'Ivy has 3 units: 3 × 24 = *72 cm*.', <Eq key="c" size={0.8}>3 × 24 = 72</Eq>],
    ], { intro: 'Find *1 unit* first, then the units you need.', payoff: <span>Ivy’s ribbon is 72 cm · check: 72 + 24 = 96 ✓</span> }),
    oops('wf-wo', 'Count all the units', [
      ['bolt', '3 units = 96 cm, so 1 unit = 32 cm.', <Scrawl key="a">96 ÷ 3</Scrawl>, 'wrong'],
      ['jessie', 'Omar’s unit counts too! 4 units: 96 ÷ 4 = *24*.', <BarBox key="b" rows={[{ name: 'Omar', parts: units(1, '24') }, { name: 'Ivy', parts: units(3, '24', 1) }]} total={{ v: '96' }} />, 'right', { left: true , wide: true }],
    ], { intro: 'The total covers *every* unit in the model.' }),
    match('wf-match', 'Words and operations', [
      ['share equally', '÷'],
      ['altogether', '+'],
      ['times as many', '×'],
      ['how many more', '−'],
    ], [2, 3, 1, 0], 'Which operation does each phrase need?', 'Picture the story.'),
    cheat('wf-rem', 'Word problems', [
      [<BarBox key="a" rows={[{ parts: units(3, 'u') }]} />, 'Draw a *bar model*'],
      [<Eq key="b" size={0.8}>96 ÷ 4 = 24</Eq>, 'Find *1 unit* first'],
      [<Eq key="c" size={0.7}>610 − 240 + 125</Eq>, 'Work *backwards*'],
      [<Eq key="d" size={0.8}>72 + 24 = 96 ✓</Eq>, '*Check* in the story'],
    ], 'Draw it first. The picture shows the steps!'),
    quiz('wf-chk', [
      ['Kavya buys 4 boxes of 8 pencils and shares them equally with 2 friends. How many each?', ['16', '32', '14', '64'], 0, '4 × 8 first, then share by 2.'],
      ['A bag of rice is 5 kg. A shop has 9 bags and sells 4. How many kg are left?', ['20 kg', '25 kg', '45 kg', '5 kg'], 1, '9 − 4 = 5 bags. Then multiply.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 7: bar graphs
  'tb3a-c7-bars': [
    learn('bg-read', 'Reading a bar graph', [
      ['kai', 'Read the title, then the scale: each line is 5.', <Chart key="a" {...BOOKS} focus={{ cat: 2 }} />, null, { top: true }],
      ['bolt', 'Nora’s bar stops between 10 and 15: *12*.', <Chart key="b" {...BOOKS} focus={{ cat: 0 }} />, null, { left: true }],
    ], { intro: 'The *taller* the bar, the more. Read along to the *scale*.', payoff: <span>Nora 12 · Owen 8 · Aisha 15 · Yuna 10</span> }),
    learn('bg-kinds', 'More bar graphs', [
      ['jessie', 'Bars can lie down too. Read along the bottom.', <Chart key="a" {...BOOKS} horizontal />, null, { top: true }],
      ['kai', 'Two sets side by side? Check the *key*!', <Chart key="b" {...FRUIT} />, null, { top: true, left: true }],
    ], { intro: 'A *double bar graph* compares two sets.' }),
    example('bg-wk', 'Answering questions', 'How many more books did Aisha read than Owen? How many did they read altogether?', [
      ['pip', 'Read each bar: 12, 8, 15, 10.', <Chart key="a" {...BOOKS} />, null, { top: true, wide: true }],
      ['bolt', '“How many more”: subtract. 15 − 8 = *7*.', <Eq key="b" size={0.8}>15 − 8 = 7</Eq>, null, { left: true }],
      ['kai', '“Altogether”: add them all. *45*.', <Eq key="c" size={0.6}>12 + 8 + 15 + 10 = 45</Eq>],
    ], { intro: 'Read the bars, then choose the operation.', payoff: <span>Aisha read 7 more · 45 books altogether</span> }),
    oops('bg-wo', 'Read the scale', [
      ['bolt', 'Aisha’s bar is 3 lines high. She read 3 books!', <Chart key="a" {...BOOKS} focus={{ cat: 2 }} />, 'wrong'],
      ['pip', 'Each line is 5. Count 5, 10, 15: *15 books*.', <Eq key="b">5, 10, 15</Eq>, 'right', { left: true }],
    ], { intro: 'Count by the *scale*, not by the lines.' }),
    cheat('bg-rem', 'Bar graphs', [
      [<Word key="a">Books read this month</Word>, 'The *title*: what it is about'],
      [<Eq key="b" size={0.8}>0, 5, 10, 15</Eq>, 'The *scale*: each line’s worth'],
      [<Row key="c" gap={0.4}><Word colour="#e8423f">apples</Word><Word colour="#45b864">pears</Word></Row>, 'The *key*: which colour is which'],
    ], 'Title, scale, key: then read the bars!'),
    quiz('bg-chk', [
      ['On a scale of 10, a bar stops halfway between 30 and 40. It shows?', ['33', '35', '34', '40'], 1, 'Halfway between 30 and 40.'],
      ['On which day were more pears than apples sold?', ['Mon', 'Tue', 'Wed'], 2, 'Compare the two bars for each day.', <Chart key="b" {...FRUIT} />],
      ['How many fruit were sold on Tuesday?', ['45', '35', '80', '10'], 2, 'Add the apples and the pears.', <Chart key="c" {...FRUIT} focus={{ cat: 1 }} />],
    ]),
  ],
}
