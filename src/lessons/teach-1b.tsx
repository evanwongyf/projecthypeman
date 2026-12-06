import type { SlideDef } from './decks'
import { Cap, Col, Eq, Row, chk, ex, rem, wk, wo } from './teach'
import { Arr, B10, Bond, Dots, Groups, NLine, PV, Ruler, Table, Things, Vert, Word } from './teach-vis'
import { BarModel } from './p2'
import { ClockFace, CashRow } from './b1b'
import { Sprite } from './pixel'

/** Teaching slides for Textbook 1B. */

export const TEACH_1B: Record<string, SlideDef[]> = {
  // ---------------------------------------------------------------- Ch 10
  'tb1b-c10-add': [
    ex('add-pv', 'Adding tens and ones', [
      ['32 + 25: show each number as *tens and ones*.', <Col key="a"><B10 t={3} o={2} size={0.8} /><B10 t={2} o={5} size={0.8} colour="#e8423f" /></Col>],
      ['Add the *ones* first: 2 ones + 5 ones = *7 ones*.', <PV key="b" heads={['Tens', 'Ones']} digits={['3 + 2', '2 + 5']} hi={1} />],
      ['Then add the *tens*: 3 tens + 2 tens = *5 tens*.', <PV key="c" heads={['Tens', 'Ones']} digits={['3 + 2', '2 + 5']} hi={0} />],
      ['5 tens and 7 ones make *57*. So 32 + 25 = 57.', <PV key="d" heads={['Tens', 'Ones']} digits={[5, 7]} />],
      ['We write this in *columns*: ones under ones, tens under tens.', <Vert key="e" rows={['32', '25']} op="+" ans="57" />],
    ]),
    wk('add-wk', 'Add in columns', '43 + 6 = ?', [
      [<Vert key="a" rows={['43', ' 6']} op="+" />, 'Write 6 under the ones. It has no tens.'],
      [<Vert key="b" rows={['43', ' 6']} op="+" ans=" 9" />, 'Ones: 3 + 6 = 9.'],
      [<Vert key="c" rows={['43', ' 6']} op="+" ans="49" />, 'Tens: 4 + 0 = 4.'],
    ], '43 + 6 = 49'),
    wo('add-wo', 'Line up the ones', [<Vert key="w" rows={['43', '6 ']} op="+" ans="103" />, <Cap key="wc">6 put under the 4</Cap>], [<Vert key="r" rows={['43', ' 6']} op="+" ans="49" />, <Cap key="rc">6 under the 3: ones under ones</Cap>], '6 is 6 ones, so it goes in the ones column. Tens go under tens, ones under ones.'),
    rem('add-rem', 'Adding in columns', [['ones first', 'Add the ones, then the tens.'], ['line up', 'Ones under ones, tens under tens.'], ['check', 'Estimate: 32 + 25 is about 30 + 30 = 60.']]),
    chk('add-chk', [
      ['24 + 13 = ?', '37', 'Ones: 4 + 3 = 7. Tens: 2 + 1 = 3.'],
      ['50 + 30 = ?', '80', '5 tens + 3 tens = 8 tens.'],
      ['61 + 7 = ?', '68'],
    ]),
  ],
  'tb1b-c10-addr': [
    ex('addr-what', 'When the ones make a ten', [
      ['27 + 15. Add the ones: 7 + 5 = *12 ones*.', <Col key="a"><B10 t={2} o={7} size={0.8} /><B10 t={1} o={5} size={0.8} colour="#e8423f" /></Col>],
      ['12 ones is too many for the ones place. *10 ones make 1 ten*.', <B10 key="b" t={0} o={12} />],
      ['*Rename* 12 ones as 1 ten and 2 ones. Write 2 in the ones, carry the 1 ten to the tens.', <Vert key="c" rows={['27', '15']} op="+" carry="1 " ans=" 2" />],
      ['Add the tens: 2 + 1 + the carried 1 = *4 tens*.', <Vert key="d" rows={['27', '15']} op="+" carry="1 " ans="42" />],
      ['So 27 + 15 = 42. Renaming is also called *regrouping*.', <Eq key="e">27 + 15 = 42</Eq>],
    ]),
    wk('addr-wk', 'Add with renaming', '38 + 46 = ?', [
      [<Vert key="a" rows={['38', '46']} op="+" carry="1 " ans=" 4" />, 'Ones: 8 + 6 = 14. Write 4, carry 1 ten.'],
      [<Vert key="b" rows={['38', '46']} op="+" carry="1 " ans="84" />, 'Tens: 3 + 4 + 1 = 8.'],
      ['Check by estimating: 40 + 50 = 90, so 84 is about right.', 'An estimate catches big mistakes.'],
    ], '38 + 46 = 84'),
    wo('addr-wo', 'Do not forget the carried ten', [<Vert key="w" rows={['38', '46']} op="+" ans="74" />, <Cap key="c1">forgot the 1 ten</Cap>], [<Vert key="r" rows={['38', '46']} op="+" carry="1 " ans="84" />, <Cap key="c2">add the carried 1 to the tens</Cap>], 'The 14 ones became 1 ten and 4 ones. That 1 ten must be added in with the other tens.'),
    rem('addr-rem', 'Adding with renaming', [['10 ones = 1 ten', 'When the ones add to 10 or more, rename.'], ['carry', 'Write the ones digit; carry the ten to the tens column.'], ['add the carry', 'Tens: add both tens digits and the carried 1.']]),
    chk('addr-chk', [
      ['19 + 25 = ?', '44', '9 + 5 = 14: write 4, carry 1. 1 + 2 + 1 = 4.'],
      ['56 + 37 = ?', '93'],
      ['48 + 8 = ?', '56'],
    ]),
  ],
  'tb1b-c10-three': [
    ex('three-how', 'Adding three numbers', [
      ['6 + 4 + 7: we can add *in any order*.', <Row key="a"><Dots n={6} cols={6} /><Dots n={4} cols={4} colour="#3d7be0" /><Dots n={7} cols={7} colour="#2f8a42" /></Row>],
      ['Look for a pair that *makes 10*: 6 + 4 = 10.', <Bond key="b" whole={10} a={6} b={4} />],
      ['Then 10 + 7 = *17*.', <Eq key="c">10 + 7 = 17</Eq>],
      ['Or add two first, then the third: 12 + 5 + 3 → 12 + 5 = 17, then 17 + 3 = 20.', <NLine key="d" from={10} to={20} jumps={[{ from: 12, to: 17, text: '+5' }, { from: 17, to: 20, text: '+3' }]} />],
    ]),
    wk('three-wk', 'Three numbers', 'Aisha has 8 red beads, 5 blue beads and 2 green beads. How many beads does she have?', [
      ['8 + 5 + 2', 'Put all three together.'],
      ['8 + 2 = 10', 'Make 10 first.'],
      ['10 + 5 = 15', ''],
    ], 'She has 15 beads.'),
    rem('three-rem', 'Three numbers', [['any order', 'We can add the numbers in any order.'], ['look for 10', 'Find two numbers that make 10 first.']]),
    chk('three-chk', [
      ['3 + 7 + 6 = ?', '16', '3 + 7 = 10, 10 + 6 = 16.'],
      ['5 + 9 + 5 = ?', '19', '5 + 5 = 10, 10 + 9 = 19.'],
      ['20 + 4 + 30 = ?', '54'],
    ]),
  ],
  'tb1b-c10-sub': [
    ex('sub-pv', 'Subtracting tens and ones', [
      ['58 − 23: start with 58.', <B10 key="a" t={5} o={8} />],
      ['Subtract the *ones*: 8 − 3 = *5 ones*.', <B10 key="b" t={5} o={8} cross={{ o: 3 }} />],
      ['Subtract the *tens*: 5 − 2 = *3 tens*.', <B10 key="c" t={5} o={8} cross={{ t: 2, o: 3 }} />],
      ['3 tens and 5 ones: *35*. So 58 − 23 = 35.', <Vert key="d" rows={['58', '23']} op="−" ans="35" />],
      ['Check by adding: 35 + 23 = 58. ✓', <Eq key="e">35 + 23 = 58 ✓</Eq>],
    ]),
    wk('sub-wk', 'Subtract in columns', '76 − 4 = ?', [
      [<Vert key="a" rows={['76', ' 4']} op="−" ans=" 2" />, 'Ones: 6 − 4 = 2.'],
      [<Vert key="b" rows={['76', ' 4']} op="−" ans="72" />, 'Tens: 7 − 0 = 7.'],
    ], '76 − 4 = 72'),
    rem('sub-rem', 'Subtracting in columns', [['ones first', 'Subtract the ones, then the tens.'], ['top minus bottom', 'Always take the bottom number from the top.'], ['check', 'Add the answer to the number you took away.']]),
    chk('sub-chk', [
      ['47 − 15 = ?', '32'],
      ['90 − 60 = ?', '30'],
      ['39 − 7 = ?', '32'],
    ]),
  ],
  'tb1b-c10-subr': [
    ex('subr-what', 'When there are not enough ones', [
      ['42 − 17. Ones: 2 − 7? There are *not enough ones*.', <B10 key="a" t={4} o={2} />],
      ['*Rename* 1 ten as 10 ones. 42 becomes *3 tens and 12 ones*.', <B10 key="b" t={3} o={12} />],
      ['Now subtract the ones: 12 − 7 = *5*.', <Vert key="c" rows={['42', '17']} op="−" over={['3', '12']} strike="xx" ans=" 5" />],
      ['Subtract the tens: 3 − 1 = *2*. So 42 − 17 = 25.', <Vert key="d" rows={['42', '17']} op="−" over={['3', '12']} strike="xx" ans="25" />],
      ['Check: 25 + 17 = 42. ✓', <Eq key="e">25 + 17 = 42 ✓</Eq>],
    ]),
    wk('subr-wk', 'Subtract with renaming', '60 − 34 = ?', [
      [<Vert key="a" rows={['60', '34']} op="−" />, 'Ones: 0 − 4? Not enough ones.'],
      [<Vert key="b" rows={['60', '34']} op="−" over={['5', '10']} strike="xx" />, 'Rename: 6 tens 0 ones = 5 tens 10 ones.'],
      [<Vert key="c" rows={['60', '34']} op="−" over={['5', '10']} strike="xx" ans="26" />, 'Ones: 10 − 4 = 6. Tens: 5 − 3 = 2.'],
    ], '60 − 34 = 26'),
    wo('subr-wo', 'Do not take the small digit from the big one', [<Vert key="w" rows={['42', '17']} op="−" ans="35" />, <Cap key="c1">7 − 2 = 5 (wrong!)</Cap>], [<Vert key="r" rows={['42', '17']} op="−" over={['3', '12']} strike="xx" ans="25" />, <Cap key="c2">12 − 7 = 5, then 3 − 1 = 2</Cap>], 'We must take the bottom number from the top number. If the top ones digit is smaller, rename a ten first.'),
    rem('subr-rem', 'Subtracting with renaming', [['not enough ones?', 'Rename 1 ten as 10 ones.'], ['cross out', 'Cross out the tens digit, write one less; write the new ones above.'], ['check', 'Answer + number taken away = the first number.']]),
    chk('subr-chk', [
      ['53 − 28 = ?', '25', 'Rename: 4 tens 13 ones. 13 − 8 = 5, 4 − 2 = 2.'],
      ['70 − 45 = ?', '25'],
      ['81 − 9 = ?', '72'],
    ]),
  ],
  'tb1b-c10-word': [
    ex('w-read', 'Solving word problems', [
      ['*Read* the problem. What do we know? What must we find?', <Word key="a">Read</Word>],
      ['*Decide*: put together or more → add. Take away, left, how many more → subtract.', <Table key="b" head={['add', 'subtract']} rows={[['altogether, in all, more come', 'left, gave away, how many more, fewer']]} />],
      ['*Draw* a bar model to see it. The whole is the long bar; the parts are pieces of it.', <BarModel key="c" rows={[{ parts: [{ v: 35, label: 'boys' }, { v: 28, label: 'girls', tone: 1 }] }]} total={{ v: '?' }} />],
      ['*Write* a number sentence, *work it out*, and *write the answer* in a sentence.', <Eq key="d">35 + 28 = 63</Eq>],
      ['*Check*: does the answer make sense?', <Word key="e" colour="#3d7be0">Check</Word>],
    ]),
    wk('w-wk1', 'Find the total', 'There are 35 boys and 28 girls in the hall. How many children are there?', [
      ['Boys and girls together: add.', '', <BarModel key="a" rows={[{ parts: [{ v: 35, label: 'boys' }, { v: 28, label: 'girls', tone: 1 }] }]} total={{ v: '?' }} />],
      [<Vert key="b" rows={['35', '28']} op="+" carry="1 " ans="63" />, '5 + 8 = 13: write 3, carry 1. 3 + 2 + 1 = 6.'],
    ], 'There are 63 children.'),
    wk('w-wk2', 'How many more?', 'Owen read 52 pages. Hana read 37 pages. How many more pages did Owen read?', [
      ['Compare: subtract.', 'The difference is the extra part of the longer bar.', <BarModel key="a" rows={[{ name: 'Owen', parts: [{ v: 37, label: '37' }, { v: 15, label: '?', tone: 1 }] }, { name: 'Hana', parts: [{ v: 37, label: '37' }] }]} />],
      [<Vert key="b" rows={['52', '37']} op="−" over={['4', '12']} strike="xx" ans="15" />, 'Rename a ten: 12 − 7 = 5, 4 − 3 = 1.'],
    ], 'Owen read 15 more pages.'),
    rem('w-rem', 'Word problems', [['read', 'What do we know? What do we find?'], ['draw', 'A bar model shows the whole and the parts.'], ['write and check', 'Number sentence, working, answer sentence, check.']]),
    chk('w-chk', [
      ['A shop had 64 buns. It sold 30. How many are left?', '34 buns', '64 − 30 = 34.'],
      ['Zhiwei has 18 stickers. Nurul has 9 more than Zhiwei. How many does Nurul have?', '27 stickers', '"More than" here means add: 18 + 9 = 27.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 11
  'tb1b-c11-measure': [
    ex('len-units', 'Measuring length', [
      ['*Length* tells how long something is.', <Sprite key="a" name="pencil" size={6} />],
      ['We can measure with *units*: paper clips, cubes, hand spans. Each unit must be the *same size*.', <Row key="b"><Sprite name="pencil" size={5} /><Cap>about 6 cubes long</Cap></Row>],
      ['Start the units *at the end* of the object, with *no gaps* and *no overlaps*.', <Things key="c" n={6} sprite="block" cols={6} />],
      ['People use different hand spans, so we use a standard unit: the *centimetre (cm)*.', <Word key="d">centimetre: cm</Word>],
      ['A ruler measures in cm. Put the end of the object at *0*, then read the number at the other end.', <Ruler key="e" len={12} obj={7} label="pencil" />],
    ]),
    wk('len-wk', 'Read a ruler', 'How long is the ribbon?', [
      ['One end of the ribbon is at 0.', 'Always line up with 0, not with the edge of the ruler.', <Ruler key="a" len={12} obj={9} label="ribbon" colour="#ff8cb6" />],
      ['The other end is at 9.', ''],
    ], 'The ribbon is 9 cm long.'),
    wo('len-wo', 'Start at 0', [<Ruler key="w" len={12} obj={6} start={2} label="key" />, <Cap key="c1">reads 8: wrong</Cap>], [<Ruler key="r" len={12} obj={6} start={2} label="key" />, <Cap key="c2">8 − 2 = 6 cm</Cap>], 'If the object does not start at 0, take the start number away from the end number, or move the object to 0.'),
    rem('len-rem', 'Measuring length', [['cm', 'Centimetre is a unit of length.'], ['start at 0', 'Line the end of the object up with 0.'], ['read the end', 'The number at the other end is the length.']]),
    chk('len-chk', [
      ['How long is the strip?', '5 cm', undefined, <Ruler key="a" len={10} obj={5} />],
      ['What do we write for centimetre?', 'cm'],
      ['A strip starts at 3 and ends at 10. How long is it?', '7 cm', '10 − 3 = 7.'],
    ]),
  ],
  'tb1b-c11-compare': [
    ex('lc-how', 'Comparing lengths', [
      ['Words: *long, longer, longest*; *short, shorter, shortest*; for height: *tall, taller, tallest*.', <Row key="a"><Word>longer</Word><Word colour="#3d7be0">shorter</Word><Word colour="#e8423f">tallest</Word></Row>],
      ['Line the objects up at *the same starting line* to compare.', <Col key="b" gap={0.3}><Ruler len={12} obj={10} label="rope A" /><Ruler len={12} obj={7} label="rope B" colour="#9fd0ff" /></Col>],
      ['Or measure each one: 10 cm is longer than 7 cm, by 10 − 7 = *3 cm*.', <Eq key="c">10 − 7 = 3 cm</Eq>],
      ['To order three things, find the longest, then the next, then the shortest.', <Table key="d" head={['ribbon', 'length']} rows={[['red', '12 cm'], ['blue', '8 cm'], ['green', '15 cm']]} />],
    ]),
    rem('lc-rem', 'Comparing length', [['same start', 'Line things up at one end to compare.'], ['how much longer', 'Subtract the lengths.']]),
    chk('lc-chk', [
      ['Which is longer, 14 cm or 9 cm? By how much?', '14 cm, by 5 cm'],
      ['Order from the shortest: 11 cm, 6 cm, 13 cm', '6 cm, 11 cm, 13 cm'],
    ]),
  ],
  'tb1b-c11-curves': [
    ex('curve-what', 'Straight lines and curves', [
      ['A *straight line* does not bend. We draw it with a ruler.', <svg key="a" viewBox="0 0 200 40" style={{ width: '14em' }}><line x1={10} y1={20} x2={190} y2={20} stroke="#1d2238" strokeWidth={5} strokeLinecap="round" /></svg>],
      ['A *curve* bends.', <svg key="b" viewBox="0 0 200 80" style={{ width: '14em' }}><path d="M10,60 Q100,-20 190,60" fill="none" stroke="#e8423f" strokeWidth={5} strokeLinecap="round" /></svg>],
      ['Some shapes have both: a half circle has 1 straight line and 1 curve.', <svg key="c" viewBox="0 0 200 110" style={{ width: '12em' }}><path d="M10,100 A90,90 0 0 1 190,100 Z" fill="#9fd0ff" stroke="#1d2238" strokeWidth={4} /></svg>],
    ]),
    rem('curve-rem', 'Lines and curves', [['straight line', 'does not bend'], ['curve', 'bends']]),
    chk('curve-chk', [['How many curves does a circle have?', '1 curve, and no straight lines'], ['Which tool helps us draw a straight line?', 'a ruler']]),
  ],

  // ---------------------------------------------------------------- Ch 12
  'tb1b-c12-ready': [
    ex('ready-skip', 'Counting in twos, fives and tens', [
      ['Count pairs of socks in *twos*: 2, 4, 6, 8, 10.', <Groups key="a" g={5} each={2} sprite="sock" />],
      ['Count fingers in *fives*: 5, 10, 15, 20.', <NLine key="b" from={0} to={20} jumps={[{ from: 0, to: 5 }, { from: 5, to: 10 }, { from: 10, to: 15 }, { from: 15, to: 20 }]} />],
      ['Count in *tens*: 10, 20, 30, 40, 50.', <B10 key="c" t={5} />],
      ['Skip counting is faster than counting one by one when things are in *equal groups*.', <Groups key="d" g={4} each={5} />],
    ]),
    rem('ready-rem', 'Skip counting', [['twos', '2, 4, 6, 8, 10 …'], ['fives', '5, 10, 15, 20 …'], ['tens', '10, 20, 30, 40 …']]),
    chk('ready-chk', [['Count in twos: 2, 4, 6, ?, ?', '8, 10'], ['Count in fives: 15, 20, 25, ?', '30'], ['Count in tens: 40, 50, 60, ?', '70']]),
  ],
  'tb1b-c12-groups': [
    ex('eg-what', 'Equal groups', [
      ['These are *equal groups*: every group has the *same number*.', <Groups key="a" g={3} each={4} />],
      ['These are *not* equal groups.', <Row key="b"><Dots n={4} cols={4} /><Dots n={2} cols={4} /><Dots n={5} cols={5} /></Row>],
      ['3 groups of 4: we can add 4 + 4 + 4 = *12*.', <Groups key="c" g={3} each={4} label />],
      ['Adding the same number again and again is the start of *multiplying*.', <Eq key="d">4 + 4 + 4 = 12</Eq>],
    ]),
    wk('eg-wk', 'How many altogether?', 'There are 5 plates with 3 cupcakes on each plate. How many cupcakes are there?', [
      ['5 equal groups of 3.', '', <Groups key="a" g={5} each={3} sprite="cupcake" />],
      ['3 + 3 + 3 + 3 + 3', 'Add 3 five times.'],
      ['= 15', 'Or count in threes: 3, 6, 9, 12, 15.'],
    ], 'There are 15 cupcakes.'),
    rem('eg-rem', 'Equal groups', [['equal groups', 'Every group has the same number.'], ['add again', '3 groups of 4: 4 + 4 + 4.']]),
    chk('eg-chk', [['4 groups of 2. How many?', '8', '2 + 2 + 2 + 2 = 8.', <Groups key="a" g={4} each={2} />], ['Are 3, 3 and 4 equal groups?', 'No. The groups must all have the same number.']]),
  ],
  'tb1b-c12-stories': [
    ex('mul-what', 'Multiplying', [
      ['3 groups of 5 can be written as *3 × 5*. We say "3 times 5".', <Groups key="a" g={3} each={5} />],
      ['*×* means *groups of*. 3 × 5 = 5 + 5 + 5 = 15.', <Eq key="b">3 × 5 = 15</Eq>],
      ['The first number is *how many groups*. The second is *how many in each group*.', <Table key="c" head={['groups', 'in each', 'altogether']} rows={[[3, 5, 15]]} />],
      ['An *array* shows the same thing in rows: 3 rows of 5.', <Arr key="d" r={3} c={5} />],
      ['Turn the array: 5 rows of 3. *5 × 3 = 15* too.', <Arr key="e" r={5} c={3} />],
    ]),
    wk('mul-wk', 'A multiplication story', 'Each car has 4 wheels. How many wheels do 3 cars have?', [
      ['3 groups of 4', '', <Groups key="a" g={3} each={4} />],
      ['3 × 4 = 4 + 4 + 4', ''],
      ['= 12', 'Count in fours: 4, 8, 12.'],
    ], '3 cars have 12 wheels.'),
    wo('mul-wo', '× is not +', ['3 × 4 = 7', <Eq key="w">3 + 4 = 7</Eq>], ['3 × 4 = 12', <Groups key="r" g={3} each={4} />], '3 × 4 means 3 groups of 4, not 3 and 4 put together.'),
    rem('mul-rem', 'Multiplication', [['×', 'means groups of: 3 × 5 is 3 groups of 5.'], ['order', 'Number of groups × number in each group.'], ['array', 'Rows of equal size; 3 × 5 = 5 × 3.']]),
    chk('mul-chk', [['Write 4 groups of 2 as a multiplication.', '4 × 2 = 8'], ['2 × 5 = ?', '10', '5 + 5 = 10.'], ['How many dots?', '4 × 3 = 12', '4 rows of 3.', <Arr key="c" r={4} c={3} />]]),
  ],
  'tb1b-c12-word': [
    wk('mw-wk', 'Multiplication word problem', 'Yuna buys 5 packets of stickers. There are 10 stickers in each packet. How many stickers does she buy?', [
      ['5 groups of 10', 'Each packet is a group.', <Groups key="a" g={5} each={10} />],
      ['5 × 10 = 50', 'Count in tens: 10, 20, 30, 40, 50.'],
    ], 'She buys 50 stickers.'),
    rem('mw-rem', 'Multiplication problems', [['find the groups', 'What is one group? How many groups?'], ['write', 'groups × in each = altogether']]),
    chk('mw-chk', [['There are 6 boxes. Each has 2 pens. How many pens?', '12', '6 × 2 = 12.'], ['A spider has 8 legs. How many legs do 2 spiders have?', '16', '2 × 8 = 8 + 8 = 16.']]),
  ],

  // ---------------------------------------------------------------- Ch 13
  'tb1b-c13-share': [
    ex('share-what', 'Sharing equally', [
      ['12 strawberries are shared *equally* between 3 children. How many does each get?', <Dots key="a" n={12} cols={6} />],
      ['Give one to each child in turn, until none are left.', <Groups key="b" g={3} each={2} />],
      ['Keep going: each child gets *4*.', <Groups key="c" g={3} each={4} label />],
      ['Sharing equally is *dividing*. We write *12 ÷ 3 = 4*. We say "12 divided by 3 equals 4".', <Eq key="d">12 ÷ 3 = 4</Eq>],
      ['Check: 3 groups of 4 is 12. ✓', <Eq key="e">3 × 4 = 12 ✓</Eq>],
    ]),
    rem('share-rem', 'Sharing equally', [['÷', 'means divide: share equally or make equal groups.'], ['check with ×', '12 ÷ 3 = 4 because 3 × 4 = 12.']]),
    chk('share-chk', [['10 sweets are shared equally by 2 children. How many each?', '5', '10 ÷ 2 = 5.'], ['15 ÷ 5 = ?', '3', undefined, <Groups key="b" g={5} each={3} />]]),
  ],
  'tb1b-c13-group': [
    ex('grp-what', 'Putting into equal groups', [
      ['12 eggs are put into groups of 4. *How many groups*?', <Things key="a" n={12} sprite="egg" cols={6} />],
      ['Make groups of 4 until none are left.', <Groups key="b" g={3} each={4} sprite="egg" />],
      ['There are *3 groups*. 12 ÷ 4 = 3.', <Eq key="c">12 ÷ 4 = 3</Eq>],
      ['So ÷ answers two questions: *how many in each group* (sharing) and *how many groups* (grouping).', <Table key="d" head={['sharing', 'grouping']} rows={[['12 into 3 groups: 4 in each', '12 in 4s: 3 groups']]} />],
    ]),
    rem('grp-rem', 'Two kinds of division', [['sharing', 'Know the number of groups; find how many in each.'], ['grouping', 'Know how many in each group; find the number of groups.']]),
    chk('grp-chk', [['20 children stand in rows of 5. How many rows?', '4 rows', '20 ÷ 5 = 4.'], ['18 socks are paired. How many pairs?', '9', '18 ÷ 2 = 9.']]),
  ],
  'tb1b-c13-stories': [
    wk('ds-wk', 'A division story', 'Theo has 16 marbles. He puts them equally into 4 bags. How many marbles are in each bag?', [
      ['16 shared equally into 4 groups.', '', <Groups key="a" g={4} each={4} />],
      ['16 ÷ 4 = 4', 'Think: 4 groups of what make 16? 4 × 4 = 16.'],
    ], 'There are 4 marbles in each bag.'),
    wo('ds-wo', 'Equal means equal', ['16 into 4 bags: 5, 5, 3, 3', <Row key="w"><Dots n={5} cols={5} /><Dots n={5} cols={5} /><Dots n={3} cols={5} /><Dots n={3} cols={5} /></Row>], ['16 into 4 bags: 4, 4, 4, 4', <Groups key="r" g={4} each={4} />], 'Dividing means every group gets the same number.'),
    rem('ds-rem', 'Division stories', [['equal', 'Every group gets the same.'], ['think ×', 'What times 4 makes 16?']]),
    chk('ds-chk', [['8 ÷ 2 = ?', '4'], ['30 ÷ 10 = ?', '3']]),
  ],
  'tb1b-c13-word': [
    wk('dw-wk', 'Division word problem', '35 cookies are packed in bags of 5. How many bags are there?', [
      ['Groups of 5: how many groups?', 'This is grouping.'],
      ['35 ÷ 5 = 7', 'Count in fives to 35: 5, 10, 15, 20, 25, 30, 35: 7 fives.'],
    ], 'There are 7 bags.'),
    rem('dw-rem', 'Division problems', [['share or group?', 'Decide which, then divide.'], ['answer sentence', 'Write the unit: bags, apples, boxes.']]),
    chk('dw-chk', [['14 apples are shared equally by 2 boys. How many does each get?', '7', '14 ÷ 2 = 7.'], ['40 pencils are put into boxes of 10. How many boxes?', '4']]),
  ],

  // ---------------------------------------------------------------- Ch 14
  'tb1b-c14-hour': [
    ex('clk-hands', 'Reading a clock: o’clock and half past', [
      ['A clock has a *short hand* for the *hour* and a *long hand* for the *minutes*.', <ClockFace key="a" h={3} m={0} size={14} />],
      ['When the long hand points to *12*, it is *o’clock*. The short hand shows the hour: *3 o’clock*.', <ClockFace key="b" h={3} m={0} size={14} />],
      ['When the long hand points to *6*, it is *half past*. The hour hand is halfway between two numbers.', <ClockFace key="c" h={3} m={30} size={14} />],
      ['This is *half past 3*, also written *3.30*. The hour hand has passed 3 but not reached 4.', <ClockFace key="d" h={3} m={30} size={14} />],
    ]),
    wo('clk-wo', 'Half past: use the number it has passed', ['half past 4', <ClockFace key="w" h={3} m={30} size={10} />], ['half past 3', <ClockFace key="r" h={3} m={30} size={10} />], 'At half past, the hour hand is between two numbers. The hour is the number it has just passed (3), not the one it is moving to (4).'),
    rem('clk-rem', 'O’clock and half past', [['short hand', 'shows the hour'], ['long hand at 12', 'o’clock'], ['long hand at 6', 'half past, e.g. 3.30']]),
    chk('clk-chk', [['What time is it?', '8 o’clock', undefined, <ClockFace key="a" h={8} m={0} size={12} />], ['What time is it?', 'half past 11 (11.30)', undefined, <ClockFace key="b" h={11} m={30} size={12} />]]),
  ],
  'tb1b-c14-five': [
    ex('five-how', 'Time to 5 minutes', [
      ['The long hand moves around the clock in *60 minutes*. From one number to the next is *5 minutes*.', <ClockFace key="a" h={2} m={5} size={14} fives />],
      ['Count the minutes in *fives*: at 1 it is 5 minutes, at 2 it is 10, at 3 it is 15 …', <ClockFace key="b" h={2} m={15} size={14} fives />],
      ['This clock shows *2.20*: the hour hand is past 2, the minute hand at 4 (4 fives = 20).', <ClockFace key="c" h={2} m={20} size={14} fives />],
      ['We write the hour, a dot, then the minutes: *2.20*. We say "two twenty".', <Eq key="d">2.20</Eq>],
      ['For 5 minutes past, write *2.05*, with a 0 before the 5. Minutes always have two digits.', <Col key="e"><ClockFace h={2} m={5} size={10} fives /><Eq>2.05</Eq></Col>],
    ]),
    wk('five-wk', 'Read the time', 'What time does the clock show?', [
      ['The hour hand is past 7.', 'The hour is 7.', <ClockFace key="a" h={7} m={40} size={13} fives />],
      ['The minute hand points to 8: 8 fives = 40 minutes.', 'Count 5, 10, 15 … 40.'],
    ], '7.40 (forty minutes past seven)'),
    wo('five-wo', 'The minute hand points to minutes, not hours', ['minute hand at 4: 2.04', <ClockFace key="w" h={2} m={20} size={10} fives />], ['minute hand at 4: 4 × 5 = 20, so 2.20', <ClockFace key="r" h={2} m={20} size={10} fives />], 'Each number on the clock means 5 minutes for the long hand.'),
    rem('five-rem', 'Time to 5 minutes', [['each number = 5 min', 'Count the long hand in fives.'], ['write it', 'hour . minutes, e.g. 2.05, 2.20'], ['60 minutes', '1 hour = 60 minutes']]),
    chk('five-chk', [['What time is it?', '10.15', undefined, <ClockFace key="a" h={10} m={15} size={12} fives />], ['Where is the minute hand at 6.45?', 'at 9', '9 × 5 = 45.'], ['How many minutes in 1 hour?', '60']]),
  ],
  'tb1b-c14-ampm': [
    ex('ampm-what', 'a.m. and p.m.', [
      ['The hour hand goes round *twice* in a day, so each time happens twice: 7 in the morning and 7 in the evening.', <Row key="a"><Col><Sprite name="sun" size={4} /><Cap>7 in the morning</Cap></Col><Col><Sprite name="star" size={4} /><Cap>7 in the evening</Cap></Col></Row>],
      ['*a.m.* is from 12 midnight to 12 noon: the morning.', <Word key="b">a.m. = after midnight, before noon</Word>],
      ['*p.m.* is from 12 noon to 12 midnight: the afternoon and night.', <Word key="c" colour="#7b3fe4">p.m. = after noon</Word>],
      ['School starts at 7.30 a.m. Dinner is at 7.30 p.m.', <Table key="d" head={['activity', 'time']} rows={[['wake up', '6.30 a.m.'], ['recess', '10 a.m.'], ['play in the park', '5 p.m.'], ['sleep', '9 p.m.']]} />],
    ]),
    rem('ampm-rem', 'a.m. and p.m.', [['a.m.', 'midnight to noon: morning'], ['p.m.', 'noon to midnight: afternoon, evening, night']]),
    chk('ampm-chk', [['Lunch at 12.30: a.m. or p.m.?', 'p.m.', 'It is after 12 noon.'], ['Breakfast at 7 o’clock: a.m. or p.m.?', 'a.m.']]),
  ],

  // ---------------------------------------------------------------- Ch 15
  'tb1b-c15-count': [
    ex('money-coins', 'Our coins and notes', [
      ['Singapore coins: *5¢, 10¢, 20¢, 50¢* and *$1*. ¢ means cents.', <CashRow key="a" cs={[5, 10, 20, 50, 100]} />],
      ['Notes: *$2, $5, $10, $50, $100*. $ means dollars.', <CashRow key="b" cs={[200, 500, 1000]} />],
      ['To count money, *start with the coin or note worth the most*, then count on.', <CashRow key="c" cs={[50, 20, 20, 5]} />],
      ['50¢ … 70¢, 90¢ … 95¢. That is *95 cents*.', <Eq key="d">50 → 70 → 90 → 95¢</Eq>],
      ['*$1 = 100 cents*. We write dollars and cents like this: $3 and 40 cents.', <Eq key="e">100¢ = $1</Eq>],
    ]),
    wk('money-wk', 'Count the money', 'How much money is there?', [
      ['Start with the $10 note.', 'Start with the note worth the most.', <CashRow key="a" cs={[1000, 500, 200]} />],
      ['Count on: $10 … $15 … $17.', 'Add $5, then add $2.'],
    ], 'There is $17.'),
    rem('money-rem', 'Counting money', [['¢ and $', '100¢ = $1'], ['biggest first', 'Start with the coin or note worth the most, then count on.']]),
    chk('money-chk', [['How much is this?', '80¢', '50¢, 70¢, 80¢.', <CashRow key="a" cs={[50, 20, 10]} />], ['How many cents make $1?', '100']]),
  ],
  'tb1b-c15-exchange': [
    ex('ex-what', 'Exchanging money', [
      ['The same amount can be made in different ways. *$1* can be 2 × 50¢.', <Row key="a"><CashRow cs={[100]} /><Cap>=</Cap><CashRow cs={[50, 50]} /></Row>],
      ['$1 can also be *5 × 20¢* or *10 × 10¢*.', <CashRow key="b" cs={[20, 20, 20, 20, 20]} />],
      ['*$10* can be exchanged for 2 × $5 or 5 × $2.', <Row key="c"><CashRow cs={[1000]} /><Cap>=</Cap><CashRow cs={[500, 500]} /></Row>],
      ['When we exchange, the *amount stays the same*; only the number of coins or notes changes.', <Eq key="d">$5 = $2 + $2 + $1</Eq>],
    ]),
    rem('ex-rem', 'Exchanging', [['same amount', 'Different coins, same value.'], ['$1', '2 × 50¢, 5 × 20¢, 10 × 10¢']]),
    chk('ex-chk', [['How many 10¢ coins make 50¢?', '5'], ['How many $2 notes make $10?', '5']]),
  ],
  'tb1b-c15-compare': [
    ex('mc-how', 'Comparing amounts', [
      ['To compare, *count each amount* first.', <Col key="a"><CashRow cs={[50, 20]} /><CashRow cs={[20, 20, 20, 10]} /></Col>],
      ['70¢ and 70¢: they are the *same*, even with different coins.', <Eq key="b">70¢ = 70¢</Eq>],
      ['$8 is *more than* $5. A toy for $5 is *cheaper*; one for $8 is *more expensive*.', <Row key="c"><Sprite name="teddy" size={4} /><Cap>$8</Cap><Sprite name="ball" size={4} /><Cap>$5</Cap></Row>],
      ['More coins does not always mean more money: 2 × $1 is more than 5 × 10¢.', <Col key="d"><CashRow cs={[100, 100]} /><CashRow cs={[10, 10, 10, 10, 10]} /></Col>],
    ]),
    rem('mc-rem', 'Comparing money', [['count first', 'Find each amount, then compare.'], ['cheaper / more expensive', 'The smaller price is cheaper.']]),
    chk('mc-chk', [['Which is more, $2 or 90¢?', '$2', '$2 is 200¢.'], ['A book costs $6 and a game costs $9. Which is cheaper?', 'the book']]),
  ],
  'tb1b-c15-addsub': [
    ex('mas-how', 'Adding and subtracting money', [
      ['Add cents like numbers: 30¢ + 45¢ = *75¢*.', <Eq key="a">30¢ + 45¢ = 75¢</Eq>],
      ['Add dollars like numbers: $12 + $5 = *$17*.', <Eq key="b">$12 + $5 = $17</Eq>],
      ['*Change*: Felix pays $10 for a $7 toy. Change = $10 − $7 = *$3*.', <Row key="c"><CashRow cs={[1000]} /><Cap>− $7 =</Cap><CashRow cs={[200, 100]} /></Row>],
      ['Always write the unit (¢ or $) in the answer.', <Word key="d">$3 change</Word>],
    ]),
    wk('mas-wk', 'How much altogether?', 'A pen costs 65¢ and an eraser costs 30¢. How much do they cost altogether?', [
      ['65¢ + 30¢', 'Altogether: add.'],
      ['= 95¢', '6 tens + 3 tens = 9 tens; 5 ones.'],
    ], 'They cost 95¢ altogether.'),
    rem('mas-rem', 'Adding and subtracting money', [['add', 'altogether, total cost'], ['subtract', 'left, change, how much more'], ['units', 'Write ¢ or $ in the answer.']]),
    chk('mas-chk', [['$15 + $4 = ?', '$19'], ['Owen has 90¢. He spends 40¢. How much is left?', '50¢'], ['A cap costs $8. Nora pays $10. What is her change?', '$2']]),
  ],
}
