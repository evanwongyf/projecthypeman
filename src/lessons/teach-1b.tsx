import type { SlideDef } from './decks'
import { Cap, Col, Eq, Row, chk, ex, exReal, exWhy, rem, tw, wk, wo } from './teach'
import { Arr, B10, Bond, Dots, Groups, NLine, PV, Ruler, Table, Things, Vert, Word } from './teach-vis'
import { BarModel } from './p2'
import { ClockFace, CashRow } from './b1b'
import { Sprite } from './pixel'

/**
 * Teaching slides for Textbook 1B.
 *
 * The year's second half is where the methods arrive: column addition and
 * subtraction with renaming, multiplication as equal groups, division as
 * sharing and grouping, the clock, and money. Each one is taught with the
 * reason underneath it, not only the steps, so the class can rebuild the
 * method when they forget it.
 */

const RED = '#e8423f'
const BLUE = '#3d7be0'
const GREEN = '#2f8a42'

export const TEACH_1B: Record<string, SlideDef[]> = {
  // ---------------------------------------------------------------- Ch 10: addition and subtraction within 100
  'tb1b-c10-add': [
    ex('add-pv', 'Adding tens and ones', [
      ['32 + 25: show each number as *tens and ones*. Blocks first, digits later.', <Col key="a"><B10 t={3} o={2} size={0.8} /><B10 t={2} o={5} size={0.8} colour={RED} /></Col>],
      ['Add the *ones* first: 2 ones + 5 ones = *7 ones*.', <PV key="b" heads={['Tens', 'Ones']} digits={['3 + 2', '2 + 5']} hi={1} />],
      ['Then add the *tens*: 3 tens + 2 tens = *5 tens*. Tens only ever add to tens.', <PV key="c" heads={['Tens', 'Ones']} digits={['3 + 2', '2 + 5']} hi={0} />],
      ['5 tens and 7 ones make *57*. So 32 + 25 = 57.', <PV key="d" heads={['Tens', 'Ones']} digits={[5, 7]} />],
      ['We write this in *columns*: ones under ones, tens under tens. The columns do the sorting for us.', <Vert key="e" rows={['32', '25']} op="+" ans="57" />],
      ['Before any of it, *estimate*: 32 + 25 is about 30 + 30 = 60. Now 57 looks right and 507 would not.', <Eq key="f" size={0.8}>about 30 + 30 = 60</Eq>],
    ], {
      notes: [
        'Blocks, then place-value chart, then columns, in that order and in the same lesson. The column method is shorthand for the blocks; children who meet the shorthand alone cannot repair it when it goes wrong.',
        'Estimating first should become automatic this year. It is the only defence against an answer that is wildly wrong.',
      ],
      ask: ['Why can we not add tens to ones?', 'Roughly how big will the answer be?', 'Where does the 7 come from? Where does the 5 come from?'],
    }),
    exWhy('add-why', 'Why we add the ones first', [
      ['Add the tens first instead: 3 tens + 2 tens = 5 tens. So far so good.', <PV key="a" heads={['Tens', 'Ones']} digits={[5, '?']} hi={0} />],
      ['Now the ones: 7 ones. Nothing went wrong, and 57 is still right. So for *this* sum, either order works.', <Eq key="b">57</Eq>],
      ['But try 27 + 15. Tens first gives 3 tens. Then the ones give 12 — and now the tens answer has to change.', <Vert key="c" rows={['27', '15']} op="+" />],
      ['Starting with the ones means we know about the extra ten *before* we write the tens down. We never have to go back.', <Vert key="d" rows={['27', '15']} op="+" carry="1 " ans="42" />],
      ['So: ones first, because the ones are the ones that can overflow.', <Word key="e">ones first · they are the ones that spill</Word>],
    ], { notes: ['Children often ask why the order matters when it clearly does not for easy sums. This slide answers honestly: it does not matter yet, and it will in two minutes.'] }),
    wk('add-wk', 'Add in columns', '43 + 6 = ?', [
      [<Vert key="a" rows={['43', ' 6']} op="+" />, 'Write 6 under the ones. It has no tens at all.'],
      [<Vert key="b" rows={['43', ' 6']} op="+" ans=" 9" />, 'Ones: 3 + 6 = 9.'],
      [<Vert key="c" rows={['43', ' 6']} op="+" ans="49" />, 'Tens: 4 + 0 = 4. The 4 tens are untouched.'],
    ], '43 + 6 = 49'),
    wk('add-wk2', 'A story in two steps', 'A bus has 24 people on it. At the next stop 13 get on and nobody gets off. Then 2 more get on. How many people are on the bus?', [
      ['Draw it: 24, then 13 more, then 2 more.', 'Two things happen, so there are two steps.', <BarModel key="a" rows={[{ parts: [{ v: 24, label: '24' }, { v: 13, label: '13', tone: 1 }, { v: 2, label: '2', tone: 2 }] }]} total={{ v: '?' }} />],
      [<Vert key="b" rows={['24', '13']} op="+" ans="37" />, 'First step: 24 + 13 = 37.'],
      ['37 + 2 = 39', 'Second step: add the last 2.'],
      ['Or add 13 + 2 = 15 first, then 24 + 15 = 39. Same answer.', 'Adding can be done in any order.'],
    ], 'There are 39 people on the bus.', undefined, {
      notes: ['Two-step problems appear in Primary 1 and children often stop after the first step. Drawing all three pieces of the bar first makes the second step impossible to forget.'],
      ask: ['How many things happen in this story?', 'Could we add them in a different order?'],
    }),
    wo('add-wo', 'Line up the ones', [<Vert key="w" rows={['43', '6 ']} op="+" ans="103" />, <Cap key="wc">6 put under the 4</Cap>], [<Vert key="r" rows={['43', ' 6']} op="+" ans="49" />, <Cap key="rc">6 under the 3: ones under ones</Cap>], '6 is 6 ones, so it goes in the ones column. Tens go under tens, ones under ones — and the estimate (about 50) would have caught this at once.', {
      notes: ['Squared paper or a ruled place-value grid prevents this error entirely for the first few weeks. Take the support away gradually.'],
    }),
    rem('add-rem', 'Adding in columns', [
      ['ones first', 'Add the ones, then the tens.'],
      ['line up', 'Ones under ones, tens under tens.'],
      ['why ones first', 'The ones are what can make a new ten.'],
      ['estimate', '32 + 25 is about 30 + 30 = 60.'],
    ]),
    chk('add-chk', [
      ['24 + 13 = ?', '37', 'Ones: 4 + 3 = 7. Tens: 2 + 1 = 3.'],
      ['50 + 30 = ?', '80', '5 tens + 3 tens = 8 tens.'],
      ['61 + 7 = ?', '68'],
      ['Roughly how big is 48 + 31? Estimate before working it out.', 'About 50 + 30 = 80. (The exact answer is 79.)'],
    ]),
  ],
  'tb1b-c10-addr': [
    ex('addr-what', 'When the ones make a ten', [
      ['27 + 15. Add the ones: 7 + 5 = *12 ones*.', <Col key="a"><B10 t={2} o={7} size={0.8} /><B10 t={1} o={5} size={0.8} colour={RED} /></Col>],
      ['12 ones is too many for the ones place. A place can only hold *0 to 9*.', <B10 key="b" t={0} o={12} />],
      ['*10 ones make 1 ten*, so swap ten of them for one ten-rod. Nothing is lost in the swap.', <B10 key="c" t={1} o={2} />],
      ['*Rename* 12 ones as 1 ten and 2 ones. Write 2 in the ones, carry the 1 ten to the tens.', <Vert key="d" rows={['27', '15']} op="+" carry="1 " ans=" 2" />],
      ['Add the tens: 2 + 1 + the carried 1 = *4 tens*. The little 1 is a real ten, so it must be counted.', <Vert key="e" rows={['27', '15']} op="+" carry="1 " ans="42" />],
      ['So 27 + 15 = 42. Renaming is also called *regrouping*. Estimate check: 30 + 20 = 50, and 42 is close. ✓', <Eq key="f">27 + 15 = 42</Eq>],
    ], {
      notes: [
        'Do the exchange with real base-ten blocks: ten loose cubes physically handed over for one rod. The written "carry 1" is a record of that trade, and children who have made the trade never ask why the 1 moves.',
        'Say "1 ten", never "1". The commonest cause of lost carries is children thinking of it as a small one rather than ten.',
      ],
      ask: ['How many can a place hold at most?', 'What did we swap, and what did we get?', 'Is the little 1 worth one or ten?'],
    }),
    wk('addr-wk', 'Add with renaming', '38 + 46 = ?', [
      [<Vert key="a" rows={['38', '46']} op="+" carry="1 " ans=" 4" />, 'Ones: 8 + 6 = 14. Write 4, carry 1 ten.'],
      [<Vert key="b" rows={['38', '46']} op="+" carry="1 " ans="84" />, 'Tens: 3 + 4 + 1 = 8. Do not forget the carried ten.'],
      ['Check by estimating: 40 + 50 = 90, so 84 is about right.', 'An estimate catches big mistakes before anyone else sees them.'],
    ], '38 + 46 = 84'),
    wk('addr-wk2', 'When the answer passes 100', '65 + 48 = ?', [
      [<Vert key="a" rows={['65', '48']} op="+" carry="1 " ans=" 3" />, 'Ones: 5 + 8 = 13. Write 3, carry 1 ten.'],
      ['Tens: 6 + 4 + 1 = 11 tens.', '11 tens is more than a place can hold.'],
      ['10 tens make 1 hundred, so 11 tens = 1 hundred and 1 ten.', 'The same trade, one place to the left.', <B10 key="b" h={1} t={1} o={3} size={0.7} />],
      [<Vert key="c" rows={['65', '48']} op="+" carry="1 " ans="113" />, 'Write 1 ten, and 1 in a brand new hundreds column.'],
    ], '65 + 48 = 113', undefined, {
      notes: ['Renaming in the tens is the same idea one place along, and seeing that is worth more than a new rule. Estimate first (70 + 50 = 120) so nobody is surprised by a three-digit answer.'],
      ask: ['How many tens can the tens place hold?', 'What did the 11 tens become?'],
    }),
    wo('addr-wo', 'Do not forget the carried ten', [<Vert key="w" rows={['38', '46']} op="+" ans="74" />, <Cap key="c1">forgot the 1 ten</Cap>], [<Vert key="r" rows={['38', '46']} op="+" carry="1 " ans="84" />, <Cap key="c2">add the carried 1 to the tens</Cap>], 'The 14 ones became 1 ten and 4 ones. That 1 ten must be added in with the other tens, or ten whole things just vanish.', {
      notes: ['Teach the habit of writing the carry *before* writing the ones digit. Children who write the ones digit first often never get round to the carry.'],
    }),
    rem('addr-rem', 'Adding with renaming', [
      ['a place holds 0–9', 'More than 9 must be renamed.'],
      ['10 ones = 1 ten', 'Swap ten ones for one ten.'],
      ['carry', 'Write the ones digit; carry the ten to the tens column.'],
      ['add the carry', 'Tens: both tens digits and the carried 1.'],
      ['10 tens = 1 hundred', 'The same trade, one place along.'],
      ['estimate', 'Round and check the size of the answer.'],
    ]),
    chk('addr-chk', [
      ['19 + 25 = ?', '44', '9 + 5 = 14: write 4, carry 1. 1 + 2 + 1 = 4.'],
      ['56 + 37 = ?', '93'],
      ['48 + 8 = ?', '56'],
      ['74 + 59 = ?', '133', 'Ones give 13, and the tens give 13 tens: 1 hundred 3 tens.'],
      ['Nora got 38 + 46 = 74. What did she forget?', 'The carried ten. The answer should be 84.'],
    ]),
  ],
  'tb1b-c10-three': [
    ex('three-how', 'Adding three numbers', [
      ['6 + 4 + 7: adding can be done *in any order*, so we may choose a helpful one.', <Row key="a"><Dots n={6} cols={6} /><Dots n={4} cols={4} colour={BLUE} /><Dots n={7} cols={7} colour={GREEN} /></Row>],
      ['Look for a pair that *makes 10*: 6 + 4 = 10.', <Bond key="b" whole={10} a={6} b={4} />],
      ['Then 10 + 7 = *17*. Adding to a ten is the easiest step there is.', <Eq key="c">10 + 7 = 17</Eq>],
      ['No pair makes 10? Then just add two first, then the third: 12 + 5 = 17, then 17 + 3 = 20.', <NLine key="d" from={10} to={20} jumps={[{ from: 12, to: 17, text: '+5' }, { from: 17, to: 20, text: '+3' }]} />],
      ['Look for *doubles* too: 7 + 8 + 7 → 7 + 7 = 14, then 14 + 8 = 22.', <Eq key="e" size={0.8}>7 + 7 = 14 → 22</Eq>],
      ['So the method is: *look at all three numbers first*, then pick where to start.', <Word key="f">look · choose · add</Word>],
    ], {
      notes: [
        'This is associativity put to work. The habit being built is to look before leaping, which pays off for the rest of primary school.',
        'Write 8 + 7 + 2 on the board and let the class race: those who spot 8 + 2 finish first, and that is the whole argument.',
      ],
      ask: ['Which two would you add first? Why those?', 'Does the order change the answer?'],
    }),
    tw('three-tw', 'Two ways to add 8 + 7 + 2', '8 + 7 + 2 = ?', ['Left to right', ['8 + 7 = 15.', '15 + 2 = 17.', 'Correct, but 8 + 7 is a hard step.'], <NLine from={0} to={20} jumps={[{ from: 8, to: 15, text: '+7' }, { from: 15, to: 17, text: '+2' }]} />], ['Make ten first', ['Spot 8 + 2 = 10.', '10 + 7 = 17.', 'Two easy steps.'], <Bond whole={10} a={8} b={2} />], 'Both give 17, so neither is wrong. Making ten first is easier and faster, which matters when you are working in your head — and the harder route is more likely to go wrong.', {
      notes: ['Make the point that the second method is not more correct, only less effort. Children should choose for a reason, not obey a rule.'],
    }),
    wk('three-wk', 'Three numbers', 'Aisha has 8 red beads, 5 blue beads and 2 green beads. How many beads does she have?', [
      ['8 + 5 + 2', 'Put all three together.'],
      ['Look first: 8 and 2 make 10.', 'Rearranging is allowed.'],
      ['10 + 5 = 15', ''],
    ], 'She has 15 beads.'),
    rem('three-rem', 'Three numbers', [
      ['any order', 'We can add the numbers in any order.'],
      ['look for 10', 'Find two numbers that make 10 first.'],
      ['look for doubles', '7 + 8 + 7: do 7 + 7 first.'],
      ['look before you add', 'Read all three numbers, then choose.'],
    ]),
    chk('three-chk', [
      ['3 + 7 + 6 = ?', '16', '3 + 7 = 10, 10 + 6 = 16.'],
      ['5 + 9 + 5 = ?', '19', '5 + 5 = 10, 10 + 9 = 19.'],
      ['20 + 4 + 30 = ?', '54', '20 + 30 = 50 first: the tens go together.'],
      ['6 + 9 + 4 = ?', '19', '6 + 4 = 10, then 10 + 9 = 19.'],
    ]),
  ],
  'tb1b-c10-sub': [
    ex('sub-pv', 'Subtracting tens and ones', [
      ['58 − 23: start with 58. Only the top number is laid out — we take from it.', <B10 key="a" t={5} o={8} />],
      ['Subtract the *ones*: 8 − 3 = *5 ones*.', <B10 key="b" t={5} o={8} cross={{ o: 3 }} />],
      ['Subtract the *tens*: 5 − 2 = *3 tens*. Tens come off tens.', <B10 key="c" t={5} o={8} cross={{ t: 2, o: 3 }} />],
      ['3 tens and 5 ones: *35*. So 58 − 23 = 35.', <Vert key="d" rows={['58', '23']} op="−" ans="35" />],
      ['Check by adding: 35 + 23 = 58. ✓ Subtraction is the only operation that checks itself this neatly.', <Eq key="e">35 + 23 = 58 ✓</Eq>],
      ['Estimate too: 60 − 20 = 40, and 35 is close to 40. ✓', <Eq key="f" size={0.8}>about 60 − 20 = 40</Eq>],
    ], {
      notes: ['Only the first number gets built with blocks. Children who build both numbers are thinking of addition and will come unstuck.'],
      ask: ['Which number do we build? Why only that one?', 'How can you check your own answer?'],
    }),
    wk('sub-wk', 'Subtract in columns', '76 − 4 = ?', [
      [<Vert key="a" rows={['76', ' 4']} op="−" ans=" 2" />, 'Ones: 6 − 4 = 2.'],
      [<Vert key="b" rows={['76', ' 4']} op="−" ans="72" />, 'Tens: 7 − 0 = 7. Nothing is taken from the tens.'],
    ], '76 − 4 = 72'),
    wk('sub-wk2', 'Finding a missing part', '35 + ? = 58. What is the missing number?', [
      ['The whole is 58 and one part is 35.', 'Draw the bond: the missing number is a part.', <Bond key="a" whole={58} a={35} b="?" hi="b" />],
      ['A missing part means *subtract*: 58 − 35.', 'Every missing-number addition is really a subtraction.'],
      [<Vert key="b" rows={['58', '35']} op="−" ans="23" />, 'Ones: 8 − 5 = 3. Tens: 5 − 3 = 2.'],
      ['The missing number is 23.', 'Check forwards: 35 + 23 = 58 ✓'],
    ], '35 + 23 = 58, so the missing number is 23.', undefined, {
      notes: ['Missing-number sentences are where the fact-family work pays off. Insist on the bond drawing: it turns a puzzling sentence into a familiar picture.'],
      ask: ['Which number is the whole?', 'Is the missing number a part or the whole?'],
    }),
    rem('sub-rem', 'Subtracting in columns', [
      ['ones first', 'Subtract the ones, then the tens.'],
      ['top minus bottom', 'Always take the bottom number from the top.'],
      ['check', 'Add the answer to the number you took away.'],
      ['missing part', 'A missing part means subtract.'],
    ]),
    chk('sub-chk', [
      ['47 − 15 = ?', '32'],
      ['90 − 60 = ?', '30'],
      ['39 − 7 = ?', '32'],
      ['24 + ? = 46', '22', 'A missing part: 46 − 24 = 22.'],
    ]),
  ],
  'tb1b-c10-subr': [
    ex('subr-what', 'When there are not enough ones', [
      ['42 − 17. Ones: 2 − 7? There are *not enough ones* to take 7 away.', <B10 key="a" t={4} o={2} />],
      ['We are not stuck: there are plenty of ones *inside* the tens. Break one ten open.', <B10 key="b" t={4} o={2} />],
      ['*Rename* 1 ten as 10 ones. 42 becomes *3 tens and 12 ones*. Still 42 — nothing was added or lost.', <B10 key="c" t={3} o={12} />],
      ['Now subtract the ones: 12 − 7 = *5*.', <Vert key="d" rows={['42', '17']} op="−" over={['3', '12']} strike="xx" ans=" 5" />],
      ['Subtract the tens: *3* − 1 = *2* — three tens, not four, because one was broken up. So 42 − 17 = 25.', <Vert key="e" rows={['42', '17']} op="−" over={['3', '12']} strike="xx" ans="25" />],
      ['Check: 25 + 17 = 42. ✓ And the estimate agrees: 40 − 20 = 20.', <Eq key="f">25 + 17 = 42 ✓</Eq>],
    ], {
      notes: [
        'This is the hardest written method of the year. Do it with blocks at least three times before any pencils come out: a rod physically swapped for ten cubes, then the subtraction carried out on the blocks.',
        'The language that works is "there are not enough ones, so I open a ten". The crossing-out on paper is a record of opening the ten, nothing more.',
        'The number 42 does not change when it is renamed. Say that explicitly — many children believe renaming makes the number smaller.',
      ],
      ask: ['Are there enough ones? Where can we get more?', 'Is 3 tens 12 ones still 42?', 'Why do we now use 3 tens and not 4?'],
    }),
    wk('subr-wk', 'Subtract with renaming', '60 − 34 = ?', [
      [<Vert key="a" rows={['60', '34']} op="−" />, 'Ones: 0 − 4? Not enough ones at all.'],
      [<Vert key="b" rows={['60', '34']} op="−" over={['5', '10']} strike="xx" />, 'Rename: 6 tens 0 ones = 5 tens 10 ones.'],
      [<Vert key="c" rows={['60', '34']} op="−" over={['5', '10']} strike="xx" ans="26" />, 'Ones: 10 − 4 = 6. Tens: 5 − 3 = 2.'],
      ['Check: 26 + 34 = 60 ✓', 'Always check a renamed subtraction.'],
    ], '60 − 34 = 26'),
    tw('subr-tw', 'Two ways to do 60 − 34', '60 − 34 = ?', ['Rename and subtract', ['Not enough ones, so open a ten.', '5 tens 10 ones.', '10 − 4 = 6 and 5 − 3 = 2, so 26.'], <Vert rows={['60', '34']} op="−" over={['5', '10']} strike="xx" ans="26" />], ['Count on to find the gap', ['From 34 up to 40 is 6.', 'From 40 up to 60 is 20.', '6 + 20 = 26.'], <NLine from={30} to={60} every={5} jumps={[{ from: 34, to: 40, text: '+6' }, { from: 40, to: 60, text: '+20' }]} />], 'Both give 26. Counting on is lovely when the numbers are close or end in 0, and it needs no crossing out. The written method always works, so learn it properly — but having two routes means you can check yourself.', {
      notes: ['Children who can do both are far less frightened of renaming, because they have a second way to verify the answer. Use 60 − 34 and then 83 − 7 to show when each route is easier.'],
    }),
    wo('subr-wo', 'Do not take the small digit from the big one', [<Vert key="w" rows={['42', '17']} op="−" ans="35" />, <Cap key="c1">7 − 2 = 5 (wrong!)</Cap>], [<Vert key="r" rows={['42', '17']} op="−" over={['3', '12']} strike="xx" ans="25" />, <Cap key="c2">12 − 7 = 5, then 3 − 1 = 2</Cap>], 'We must take the bottom number from the top number, in every column. If the top digit is smaller, rename a ten — never turn the column round. Here the wrong answer is 35, bigger than the estimate of 20, which is the warning sign.', {
      notes: ['This is the single most common error in Primary 1 and 2 arithmetic. Ask the class to spot it using the estimate rather than by redoing the sum: 42 − 17 cannot be 35, because taking away 17 must leave much less than 42.'],
    }),
    rem('subr-rem', 'Subtracting with renaming', [
      ['not enough ones?', 'Rename 1 ten as 10 ones.'],
      ['same number', '42 = 3 tens 12 ones. Nothing is lost.'],
      ['cross out', 'One less ten; write the new ones above.'],
      ['never swap', 'Always top minus bottom.'],
      ['check', 'Answer + number taken away = the first number.'],
      ['estimate', '40 − 20 = 20, so expect about 20.'],
    ]),
    chk('subr-chk', [
      ['53 − 28 = ?', '25', 'Rename: 4 tens 13 ones. 13 − 8 = 5, 4 − 2 = 2.'],
      ['70 − 45 = ?', '25'],
      ['81 − 9 = ?', '72', 'Rename: 7 tens 11 ones. 11 − 9 = 2.'],
      ['Is 3 tens and 12 ones the same as 42?', 'Yes. 30 + 12 = 42.'],
      ['Kai wrote 62 − 38 = 36. Use an estimate to show it is wrong.', '60 − 40 = 20, so the answer should be near 20, not 36. (It is 24.)'],
    ]),
  ],
  'tb1b-c10-word': [
    ex('w-read', 'Solving word problems', [
      ['*Read* the problem, twice. What do we know? What must we find?', <Word key="a">Read</Word>],
      ['*Decide*: put together, altogether, more come → add. Take away, left, how many more → subtract.', <Table key="b" head={['add', 'subtract']} rows={[['altogether, in all, more come', 'left, gave away, how many more, fewer']]} />],
      ['But do not trust the words alone: "Nurul has 9 more than Zhiwei" needs an *addition*, even though it says "more".', <Word key="c" colour={RED}>key words can lie</Word>],
      ['*Draw* a bar model to see it. The whole is the long bar; the parts are pieces of it. The picture decides, not the words.', <BarModel key="d" rows={[{ parts: [{ v: 35, label: 'boys' }, { v: 28, label: 'girls', tone: 1 }] }]} total={{ v: '?' }} />],
      ['*Write* a number sentence, *work it out*, and *write the answer* in a sentence with its unit.', <Eq key="e">35 + 28 = 63</Eq>],
      ['*Check*: does the answer make sense? Put it back into the story and read it again.', <Word key="f" colour={BLUE}>Check</Word>],
    ], {
      notes: [
        'The whole point of the bar model is that it protects children from key-word hunting. Teach the method as read, draw, decide — in that order. Deciding before drawing is what produces 9 − 18.',
        'Insist that the answer is a sentence with a unit. "63" is not an answer to a question about children.',
      ],
      ask: ['What do we know? What do we want?', 'Which is the whole in this story?', 'Does your answer make sense in the story?'],
    }),
    wk('w-wk1', 'Find the total', 'There are 35 boys and 28 girls in the hall. How many children are there?', [
      ['Boys and girls together: the whole is missing, so add.', 'Two parts known, whole unknown.', <BarModel key="a" rows={[{ parts: [{ v: 35, label: 'boys' }, { v: 28, label: 'girls', tone: 1 }] }]} total={{ v: '?' }} />],
      [<Vert key="b" rows={['35', '28']} op="+" carry="1 " ans="63" />, '5 + 8 = 13: write 3, carry 1. 3 + 2 + 1 = 6.'],
      ['63 children. Sensible? More than 35 and more than 28. ✓', 'Always ask whether the size is right.'],
    ], 'There are 63 children.'),
    wk('w-wk2', 'How many more?', 'Owen read 52 pages. Hana read 37 pages. How many more pages did Owen read?', [
      ['Compare: draw two bars that start level.', 'The difference is the extra part of the longer bar.', <BarModel key="a" rows={[{ name: 'Owen', parts: [{ v: 37, label: '37' }, { v: 15, label: '?', tone: 1 }] }, { name: 'Hana', parts: [{ v: 37, label: '37' }] }]} />],
      [<Vert key="b" rows={['52', '37']} op="−" over={['4', '12']} strike="xx" ans="15" />, 'Rename a ten: 12 − 7 = 5, 4 − 3 = 1.'],
      ['Owen read 15 more. Hana read 15 fewer. One gap, two sentences.', 'Check: 37 + 15 = 52 ✓'],
    ], 'Owen read 15 more pages.'),
    wk('w-wk3', 'The tricky kind', 'Zhiwei has 18 stickers. Nurul has 9 more than Zhiwei. How many stickers does Nurul have?', [
      ['Draw Zhiwei’s bar first: 18.', 'Start with the one we know.', <BarModel key="a" rows={[{ name: 'Zhiwei', parts: [{ v: 18, label: '18' }] }, { name: 'Nurul', parts: [{ v: 18, label: '18' }, { v: 9, label: '9 more', tone: 1 }] }]} />],
      ['Nurul’s bar is the same, *and 9 more on the end*.', 'The words say "more", and here that really does mean add.'],
      ['18 + 9 = 27', 'Make ten: 18 + 2 = 20, then 20 + 7 = 27.'],
      ['Nurul has 27 stickers. Sensible? More than Zhiwei. ✓', 'If the answer were smaller than 18, something went wrong.'],
    ], 'Nurul has 27 stickers.', undefined, {
      notes: [
        'Compare this with the previous problem: both contain "more", and one adds while the other subtracts. The bar model is the only thing that tells them apart, which is exactly the lesson.',
        'Ask the class what would change if the question said "Nurul has 9 fewer".',
      ],
      ask: ['Whose bar is longer? Draw it first.', 'What if it said 9 fewer instead?'],
    }),
    rem('w-rem', 'Word problems', [
      ['read', 'What do we know? What do we find?'],
      ['draw', 'A bar model shows the whole and the parts.'],
      ['do not trust key words', '"more" can mean add or subtract.'],
      ['write and check', 'Number sentence, working, answer sentence, check.'],
    ]),
    chk('w-chk', [
      ['A shop had 64 buns. It sold 30. How many are left?', '34 buns', '64 − 30 = 34.'],
      ['Zhiwei has 18 stickers. Nurul has 9 more than Zhiwei. How many does Nurul have?', '27 stickers', '"More than" here means add: 18 + 9 = 27.'],
      ['Mina has 42 cards. Theo has 15 fewer. How many does Theo have?', '27 cards', 'Theo’s bar is shorter: 42 − 15 = 27.'],
      ['A box had some pencils. 20 were taken out and 35 are left. How many were there at first?', '55 pencils', 'Both parts are known, so add: 20 + 35 = 55.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 11: length
  'tb1b-c11-measure': [
    ex('len-units', 'Measuring length', [
      ['*Length* tells how long something is. "Long" on its own is not an answer — long compared with what?', <Sprite key="a" name="pencil" size={6} />],
      ['We can measure with *units*: paper clips, cubes, hand spans. Every unit must be the *same size*.', <Row key="b"><Sprite name="pencil" size={5} /><Cap>about 6 cubes long</Cap></Row>],
      ['Start the units *at the end* of the object, with *no gaps* and *no overlaps*. Gaps make it look shorter; overlaps make it look longer.', <Things key="c" n={6} sprite="block" cols={6} />],
      ['People have different hand spans, so a hand span is a bad unit for sharing answers. We need a unit everyone agrees on.', <Row key="d"><Cap>my span: 5</Cap><Cap>your span: 7</Cap></Row>],
      ['That is the *centimetre (cm)*: the same length everywhere in the world.', <Word key="e">centimetre: cm</Word>],
      ['A ruler is cm marks already laid out with no gaps. Put the end of the object at *0*, then read the number at the other end.', <Ruler key="f" len={12} obj={7} label="pencil" />],
    ], {
      notes: [
        'Have the class measure the same desk in hand spans and collect the answers. The disagreement is the argument for standard units, and it is far more convincing than being told.',
        'A ruler is not magic: it is a row of equal units with no gaps. Children who understand that make far fewer reading errors.',
      ],
      ask: ['Why must the units be the same size?', 'Why did we all get different answers in hand spans?', 'What is a ruler really?'],
    }),
    exReal('len-real', 'Who measures, and why', [
      ['A tailor measures cloth before cutting. Cut it wrong and the cloth is wasted.', <Ruler key="a" len={12} obj={9} label="cloth" colour="#ff8cb6" />],
      ['A shoe shop measures your foot, because a shoe one centimetre too small is unwearable.', <Sprite key="b" name="sock" size={5} />],
      ['Carpenters say "measure twice, cut once" — checking is cheaper than making it again.', <Word key="c">measure twice, cut once</Word>],
      ['Some things need great care and some do not: a shelf must fit to the centimetre, a skipping rope need not.', <Row key="d"><Cap>shelf: exact</Cap><Cap>rope: roughly</Cap></Row>],
      ['So before measuring, ask: *how carefully do I need to know this?*', <Word key="e" colour={BLUE}>how exact must it be?</Word>],
    ], { scene: 'market', notes: ['Deciding how precisely to measure is a real mathematical judgement and rarely taught. Give pairs of examples and let the class argue about which needs exactness.'], ask: ['Who in your family measures things?', 'Which of these must be exact?'] }),
    wk('len-wk', 'Read a ruler', 'How long is the ribbon?', [
      ['One end of the ribbon is at 0.', 'Always line up with 0, not with the edge of the ruler.', <Ruler key="a" len={12} obj={9} label="ribbon" colour="#ff8cb6" />],
      ['The other end is at 9.', 'Read the number, then say the unit.'],
    ], 'The ribbon is 9 cm long.'),
    wk('len-wk2', 'When it does not start at 0', 'A key lies along a ruler from the 2 cm mark to the 8 cm mark. How long is the key?', [
      ['It does not start at 0, so 8 is not the answer.', 'The first 2 cm of the ruler is not part of the key.', <Ruler key="a" len={12} obj={6} start={2} label="key" />],
      ['Count the marks from 2 to 8: 3, 4, 5, 6, 7, 8 — six steps.', 'Or subtract: 8 − 2 = 6.'],
      ['The key is 6 cm long.', 'Check: if it started at 0 it would end at 6 ✓'],
    ], 'The key is 6 cm long.', undefined, {
      notes: ['Broken-ruler questions test whether a child understands measuring as counting units rather than reading the end number. Hand out rulers with the first 3 cm covered in tape.'],
      ask: ['Why is the answer not 8?', 'How many centimetre steps from 2 to 8?'],
    }),
    wo('len-wo', 'Start at 0', [<Ruler key="w" len={12} obj={6} start={2} label="key" />, <Cap key="c1">reads 8: wrong</Cap>], [<Ruler key="r" len={12} obj={6} start={2} label="key" />, <Cap key="c2">8 − 2 = 6 cm</Cap>], 'If the object does not start at 0, take the start number away from the end number — or just slide the object down to 0 and read again.', {
      notes: ['Let them do both: subtract, and physically slide the object to 0. Two agreeing answers settle the doubt.'],
    }),
    rem('len-rem', 'Measuring length', [
      ['cm', 'Centimetre is a unit of length, the same for everyone.'],
      ['same units', 'No gaps, no overlaps, all the same size.'],
      ['start at 0', 'Line the end of the object up with 0.'],
      ['not at 0?', 'End number − start number.'],
      ['say the unit', '9 cm, not just 9.'],
    ]),
    chk('len-chk', [
      ['How long is the strip?', '5 cm', undefined, <Ruler key="a" len={10} obj={5} />],
      ['What do we write for centimetre?', 'cm'],
      ['A strip starts at 3 and ends at 10. How long is it?', '7 cm', '10 − 3 = 7.'],
      ['Why is a hand span a poor unit for telling a friend how long your desk is?', 'Hand spans are different sizes, so your friend would get a different answer.'],
    ]),
  ],
  'tb1b-c11-compare': [
    ex('lc-how', 'Comparing lengths', [
      ['Words: *long, longer, longest*; *short, shorter, shortest*; for height: *tall, taller, tallest*.', <Row key="a"><Word>longer</Word><Word colour={BLUE}>shorter</Word><Word colour={RED}>tallest</Word></Row>],
      ['*-er* compares *two* things. *-est* compares *three or more*. "Longest" of two is wrong.', <Table key="b" head={['two things', 'three or more']} rows={[['longer, shorter, taller', 'longest, shortest, tallest']]} />],
      ['Line the objects up at *the same starting line*, or the comparison means nothing.', <Col key="c" gap={0.3}><Ruler len={12} obj={10} label="rope A" /><Ruler len={12} obj={7} label="rope B" colour="#9fd0ff" /></Col>],
      ['Or measure each one: 10 cm is longer than 7 cm, by 10 − 7 = *3 cm*.', <Eq key="d">10 − 7 = 3 cm</Eq>],
      ['Measuring wins when the things cannot be put side by side — two trees, or a door and a cupboard in different rooms.', <Word key="e" colour={BLUE}>can’t move it? measure it</Word>],
      ['To order three things, measure them all, then put the numbers in order.', <Table key="f" head={['ribbon', 'length']} rows={[['red', '12 cm'], ['blue', '8 cm'], ['green', '15 cm']]} />],
    ], {
      notes: [
        'The -er / -est distinction is grammar doing mathematical work, and examination questions rely on it.',
        'Set a problem that cannot be solved by lining up: which is taller, the classroom door or the bookcase in the next room? Measuring becomes necessary rather than instructed.',
      ],
      ask: ['Are they lined up at the same end?', 'Could we compare these without moving them?', 'How much longer, exactly?'],
    }),
    wk('lc-wk', 'How much longer?', 'A red ribbon is 15 cm long. A blue ribbon is 8 cm long. How much longer is the red ribbon? How long are they together?', [
      ['Draw both, starting level.', 'The red bar sticks out past the blue one.', <BarModel key="a" rows={[{ name: 'red', parts: [{ v: 8, label: '8' }, { v: 7, label: '?', tone: 1 }] }, { name: 'blue', parts: [{ v: 8, label: '8' }] }]} unit="cm" />],
      ['How much longer: 15 − 8 = 7 cm.', 'Comparing, so subtract.'],
      ['Together: 15 + 8 = 23 cm.', 'A different question needs a different sum.'],
    ], 'The red ribbon is 7 cm longer. Together they are 23 cm.', undefined, {
      notes: ['Two questions on one picture shows that the bar model is not a formula. Ask which part of the drawing answers each question.'],
    }),
    rem('lc-rem', 'Comparing length', [
      ['same start', 'Line things up at one end to compare.'],
      ['-er or -est', '-er for two, -est for three or more.'],
      ['how much longer', 'Subtract the lengths.'],
      ['together', 'Add the lengths.'],
    ]),
    chk('lc-chk', [
      ['Which is longer, 14 cm or 9 cm? By how much?', '14 cm, by 5 cm'],
      ['Order from the shortest: 11 cm, 6 cm, 13 cm', '6 cm, 11 cm, 13 cm'],
      ['A straw is 12 cm and a pencil is 18 cm. How long are they end to end?', '30 cm', 'Together means add.'],
      ['Should we say the taller or the tallest of two trees?', 'the taller — -est is for three or more'],
    ]),
  ],
  'tb1b-c11-curves': [
    ex('curve-what', 'Straight lines and curves', [
      ['A *straight line* does not bend. We draw it with a ruler.', <svg key="a" viewBox="0 0 200 40" style={{ width: '14em' }}><line x1={10} y1={20} x2={190} y2={20} stroke="#1d2238" strokeWidth={5} strokeLinecap="round" /></svg>],
      ['A *curve* bends. Nothing on a curve stays pointing the same way.', <svg key="b" viewBox="0 0 200 80" style={{ width: '14em' }}><path d="M10,60 Q100,-20 190,60" fill="none" stroke={RED} strokeWidth={5} strokeLinecap="round" /></svg>],
      ['Some shapes have both: a half circle has 1 straight line and 1 curve.', <svg key="c" viewBox="0 0 200 110" style={{ width: '12em' }}><path d="M10,100 A90,90 0 0 1 190,100 Z" fill="#9fd0ff" stroke="#1d2238" strokeWidth={4} /></svg>],
      ['A straight line is also the *shortest* way between two points. Walk it, or walk a curve, and the curve is always further.', <svg key="d" viewBox="0 0 200 90" style={{ width: '13em' }}><path d="M15,70 Q100,0 185,70" fill="none" stroke={RED} strokeWidth={4} /><line x1={15} y1={70} x2={185} y2={70} stroke={BLUE} strokeWidth={4} /></svg>],
      ['That is why paths get worn across the grass in parks: people take the straight line.', <Word key="e" colour={BLUE}>straight = shortest</Word>],
    ], {
      notes: ['The "shortest path" beat makes a classification lesson into a thinking one. Lay a string along a curve, then pull it straight beside a ruler — the extra length is visible.'],
      ask: ['Which way is shorter? How could we prove it with string?'],
    }),
    rem('curve-rem', 'Lines and curves', [
      ['straight line', 'does not bend; use a ruler'],
      ['curve', 'bends'],
      ['shortest path', 'A straight line is the shortest way between two points.'],
    ]),
    chk('curve-chk', [
      ['How many curves does a circle have?', '1 curve, and no straight lines'],
      ['Which tool helps us draw a straight line?', 'a ruler'],
      ['Two paths join the same two trees: one straight, one curved. Which is shorter?', 'the straight one — always'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 12: multiplication
  'tb1b-c12-ready': [
    ex('ready-skip', 'Counting in twos, fives and tens', [
      ['Count pairs of socks in *twos*: 2, 4, 6, 8, 10. One number for each *pair*, not each sock.', <Groups key="a" g={5} each={2} sprite="sock" />],
      ['Count fingers in *fives*: 5, 10, 15, 20. One number for each hand.', <NLine key="b" from={0} to={20} jumps={[{ from: 0, to: 5 }, { from: 5, to: 10 }, { from: 10, to: 15 }, { from: 15, to: 20 }]} />],
      ['Count in *tens*: 10, 20, 30, 40, 50.', <B10 key="c" t={5} />],
      ['Skip counting is faster than counting one by one — but only when the things are in *equal groups*.', <Groups key="d" g={4} each={5} />],
      ['Watch the pattern in the numbers: counting in fives always ends in 5 or 0; counting in twos always lands on even numbers.', <Table key="e" head={['twos', 'fives', 'tens']} rows={[['2, 4, 6, 8 …', '5, 10, 15, 20 …', '10, 20, 30 …']]} />],
      ['Keep track of *how many groups* you have counted, too. Three fives is 15 — and "three" is as much the answer as "15".', <Groups key="f" g={3} each={5} label />],
    ], {
      notes: [
        'Children who skip-count fluently but cannot say how many groups they counted are not ready for multiplication. Practise both numbers: "15, and that was three fives".',
        'Point out the digit patterns. They are the first multiplication tables, met before they are named.',
      ],
      ask: ['How many groups did you count?', 'What do all the fives numbers end in?', 'Could we skip count if the groups were different sizes?'],
    }),
    rem('ready-rem', 'Skip counting', [
      ['twos', '2, 4, 6, 8, 10 … all even'],
      ['fives', '5, 10, 15, 20 … end in 5 or 0'],
      ['tens', '10, 20, 30, 40 … end in 0'],
      ['equal groups only', 'Skip counting needs groups of the same size.'],
    ]),
    chk('ready-chk', [
      ['Count in twos: 2, 4, 6, ?, ?', '8, 10'],
      ['Count in fives: 15, 20, 25, ?', '30'],
      ['Count in tens: 40, 50, 60, ?', '70'],
      ['You count 5, 10, 15, 20. How many fives did you count?', '4 fives'],
    ]),
  ],
  'tb1b-c12-groups': [
    ex('eg-what', 'Equal groups', [
      ['These are *equal groups*: every group has the *same number*.', <Groups key="a" g={3} each={4} />],
      ['These are *not* equal groups, so we cannot skip count them.', <Row key="b"><Dots n={4} cols={4} /><Dots n={2} cols={4} /><Dots n={5} cols={5} /></Row>],
      ['To describe equal groups we need *two* numbers: how many groups, and how many in each.', <Groups key="c" g={3} each={4} label />],
      ['3 groups of 4: we can add 4 + 4 + 4 = *12*. The same number, over and over.', <Eq key="d">4 + 4 + 4 = 12</Eq>],
      ['Careful: 3 groups of 4 is not the same picture as 4 groups of 3 — even though both give 12.', <Row key="e"><Groups g={3} each={4} /><Groups g={4} each={3} colour={BLUE} /></Row>],
      ['Adding the same number again and again is the start of *multiplying*.', <Word key="f">same number, again and again</Word>],
    ], {
      notes: [
        'Insist on the two numbers every time: "3 groups of 4" rather than "12 things". Multiplication is about structure, not just totals.',
        'The fifth beat matters: the totals match but the stories do not. 3 bags of 4 apples is a different situation from 4 bags of 3.',
      ],
      ask: ['How many groups? How many in each?', 'Are these groups equal? How do you know?', 'Is 3 groups of 4 the same story as 4 groups of 3?'],
    }),
    wk('eg-wk', 'How many altogether?', 'There are 5 plates with 3 cupcakes on each plate. How many cupcakes are there?', [
      ['5 equal groups of 3.', 'One plate is one group.', <Groups key="a" g={5} each={3} sprite="cupcake" />],
      ['3 + 3 + 3 + 3 + 3', 'Add 3 five times.'],
      ['= 15', 'Or count in threes: 3, 6, 9, 12, 15.'],
    ], 'There are 15 cupcakes.'),
    rem('eg-rem', 'Equal groups', [
      ['equal groups', 'Every group has the same number.'],
      ['two numbers', 'How many groups, and how many in each.'],
      ['add again', '3 groups of 4: 4 + 4 + 4.'],
    ]),
    chk('eg-chk', [
      ['4 groups of 2. How many?', '8', '2 + 2 + 2 + 2 = 8.', <Groups key="a" g={4} each={2} />],
      ['Are 3, 3 and 4 equal groups?', 'No. The groups must all have the same number.'],
      ['6 + 6 + 6 describes how many groups of what?', '3 groups of 6'],
    ]),
  ],
  'tb1b-c12-stories': [
    ex('mul-what', 'Multiplying', [
      ['3 groups of 5 can be written as *3 × 5*. We say "3 times 5".', <Groups key="a" g={3} each={5} />],
      ['*×* means *groups of*. 3 × 5 = 5 + 5 + 5 = 15. It is a shorter way to write repeated addition.', <Eq key="b">3 × 5 = 15</Eq>],
      ['The first number is *how many groups*. The second is *how many in each group*.', <Table key="c" head={['groups', 'in each', 'altogether']} rows={[[3, 5, 15]]} />],
      ['An *array* shows the same thing in neat rows: 3 rows of 5.', <Arr key="d" r={3} c={5} />],
      ['Turn the array on its side: 5 rows of 3. *5 × 3 = 15* too — same dots, nothing added.', <Arr key="e" r={5} c={3} />],
      ['So every multiplication fact you learn gives you a second one free. That halves the work.', <Word key="f" colour={BLUE}>3 × 5 = 5 × 3</Word>],
    ], {
      notes: [
        'The turned array is the proof that order does not change the product, and it is worth doing with a card the class can physically rotate.',
        'Be careful to separate two facts: 3 × 5 and 5 × 3 give the same answer, but they describe different pictures. Both matter.',
      ],
      ask: ['How many groups? How many in each?', 'What happens to the dots when we turn the array?', 'If you know 2 × 6, what else do you know?'],
    }),
    exWhy('mul-why', 'Why turning the array works', [
      ['Here are 2 rows of 6. Count them: 12.', <Arr key="a" r={2} c={6} />],
      ['Now turn the same card a quarter turn. It is 6 rows of 2.', <Arr key="b" r={6} c={2} colour={BLUE} />],
      ['Not one dot was added or taken away, so the total *must* still be 12. 2 × 6 = 6 × 2.', <Eq key="c">2 × 6 = 6 × 2 = 12</Eq>],
      ['That is useful: 2 × 9 might be hard, but 9 × 2 is just double 9.', <Eq key="d" size={0.8}>2 × 9 = 9 × 2 = 18</Eq>],
      ['So when a multiplication looks hard, try turning it round first.', <Word key="e">stuck? turn it round</Word>],
    ], { notes: ['Give each child a rectangular array on card. Turning it themselves is what makes the fact obvious rather than memorised.'] }),
    wk('mul-wk', 'A multiplication story', 'Each car has 4 wheels. How many wheels do 3 cars have?', [
      ['3 groups of 4: one car is one group.', 'Find the group before writing anything.', <Groups key="a" g={3} each={4} />],
      ['3 × 4 = 4 + 4 + 4', 'Three fours.'],
      ['= 12', 'Count in fours: 4, 8, 12.'],
    ], '3 cars have 12 wheels.'),
    wk('mul-wk2', 'Which number is the group?', 'There are 5 boxes. Each box holds 2 balls. Write a multiplication and find the total. Then say what 2 × 5 would mean instead.', [
      ['One group is one box, and it holds 2. There are 5 groups.', 'The group is what repeats.', <Groups key="a" g={5} each={2} sprite="ball" />],
      ['5 × 2 = 2 + 2 + 2 + 2 + 2 = 10', '5 groups of 2.'],
      ['2 × 5 would mean *2 groups of 5*: two boxes with 5 balls in each.', 'A different story, same total.', <Groups key="b" g={2} each={5} sprite="ball" colour={BLUE} />],
      ['Both come to 10 balls, but only one matches our boxes.', 'The answer is the same; the picture is not.'],
    ], '5 × 2 = 10 balls. 2 × 5 would describe 2 boxes of 5 balls — also 10, but a different story.', undefined, {
      notes: ['This distinction is worth the time. It prepares children for rate and ratio work later, where "3 lots of 5 litres" and "5 lots of 3 litres" are genuinely different situations.'],
      ask: ['What is one group here?', 'Draw what 2 × 5 would look like.'],
    }),
    wo('mul-wo', '× is not +', ['3 × 4 = 7', <Eq key="w">3 + 4 = 7</Eq>], ['3 × 4 = 12', <Groups key="r" g={3} each={4} />], '3 × 4 means 3 groups of 4, not 3 and 4 put together. Draw the groups whenever you are unsure — the picture will never let you add by mistake.', {
      notes: ['Children slip into adding when tired. The cure is the picture: three groups drawn on paper cannot be mistaken for 3 + 4.'],
    }),
    rem('mul-rem', 'Multiplication', [
      ['×', 'means groups of: 3 × 5 is 3 groups of 5.'],
      ['order', 'Number of groups × number in each group.'],
      ['array', 'Rows of equal size; 3 × 5 = 5 × 3.'],
      ['one fact, two answers', 'Turning it round gives another fact free.'],
      ['same total, different story', '3 × 5 and 5 × 3 are different pictures.'],
    ]),
    chk('mul-chk', [
      ['Write 4 groups of 2 as a multiplication.', '4 × 2 = 8'],
      ['2 × 5 = ?', '10', '5 + 5 = 10.'],
      ['How many dots?', '4 × 3 = 12', '4 rows of 3, or turned round, 3 rows of 4.', <Arr key="c" r={4} c={3} />],
      ['You know 5 × 2 = 10. What other fact do you know at once?', '2 × 5 = 10', 'Turn the array round.'],
    ]),
  ],
  'tb1b-c12-word': [
    exReal('mw-real', 'Where groups of things turn up', [
      ['Things are sold in packs: 6 eggs, 10 stickers, 4 bread rolls. The pack is the group.', <Groups key="a" g={3} each={6} sprite="egg" />],
      ['Legs come in groups: 4 on a dog, 8 on a spider, 2 on a bird. How many legs on 3 dogs?', <Groups key="b" g={3} each={4} sprite="dog" />],
      ['Seats come in rows: a bus, a cinema, the school hall. Rows of equal size are an array.', <Arr key="c" r={4} c={5} />],
      ['Money too: five 20¢ coins is 5 groups of 20¢.', <CashRow key="d" cs={[20, 20, 20, 20, 20]} />],
      ['Spotting the group is most of the work. Ask: *what is one of them, and how many are there?*', <Word key="e" colour={BLUE}>what is one group?</Word>],
    ], { scene: 'market', notes: ['Give the class a page of pictures and ask only for "one group is ___, and there are ___ of them". No answers yet. Identifying structure is the skill that makes word problems easy.'], ask: ['What is one group here?', 'How many groups are there?'] }),
    wk('mw-wk', 'Multiplication word problem', 'Yuna buys 5 packets of stickers. There are 10 stickers in each packet. How many stickers does she buy?', [
      ['One packet is one group, and it holds 10. There are 5 groups.', 'Name the group first.', <Groups key="a" g={5} each={10} />],
      ['5 × 10 = 50', 'Count in tens: 10, 20, 30, 40, 50.'],
    ], 'She buys 50 stickers.'),
    wk('mw-wk2', 'Two steps', 'A tray holds 4 cups. Kai carries 3 trays, then one more cup in his hand. How many cups does he carry?', [
      ['3 trays of 4: that is 3 × 4 = 12 cups.', 'Do the groups first.', <Groups key="a" g={3} each={4} sprite="cup" />],
      ['Then the extra cup is not part of a group.', 'Not everything in a problem belongs to the groups.'],
      ['12 + 1 = 13', 'Multiply, then add the leftover.'],
    ], 'Kai carries 13 cups.', undefined, {
      notes: ['The loose cup is the whole point: children who have learnt "multiplication problem means multiply" will answer 12 or 15. Read the question slowly together, twice.'],
      ask: ['Does the extra cup belong to a tray?', 'Which operation comes first?'],
    }),
    rem('mw-rem', 'Multiplication problems', [
      ['find the groups', 'What is one group? How many groups?'],
      ['write', 'groups × in each = altogether'],
      ['leftovers', 'Something extra may need adding on.'],
      ['answer sentence', 'Write the unit: stickers, cups, legs.'],
    ]),
    chk('mw-chk', [
      ['There are 6 boxes. Each has 2 pens. How many pens?', '12', '6 × 2 = 12.'],
      ['A spider has 8 legs. How many legs do 2 spiders have?', '16', '2 × 8 = 8 + 8 = 16.'],
      ['Each bag holds 5 apples. Nora has 4 full bags and 2 loose apples. How many apples?', '22 apples', '4 × 5 = 20, then 20 + 2 = 22.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 13: division
  'tb1b-c13-share': [
    ex('share-what', 'Sharing equally', [
      ['12 strawberries are shared *equally* between 3 children. How many does each get?', <Dots key="a" n={12} cols={6} />],
      ['Nobody knows the answer yet, so we *deal them out*: one to each child in turn, like cards.', <Groups key="b" g={3} each={2} />],
      ['Keep dealing until none are left. Each child has *4*, and the shares are equal because we went round in turns.', <Groups key="c" g={3} each={4} label />],
      ['Sharing equally is *dividing*. We write *12 ÷ 3 = 4*. We say "12 divided by 3 equals 4".', <Eq key="d">12 ÷ 3 = 4</Eq>],
      ['Check: 3 groups of 4 is 12. ✓ Multiplying undoes dividing, just as adding undoes subtracting.', <Eq key="e">3 × 4 = 12 ✓</Eq>],
      ['So a division question can be answered by a multiplication one: 12 ÷ 3 asks "3 times what makes 12?"', <Word key="f" colour={BLUE}>3 × ? = 12</Word>],
    ], {
      notes: [
        'Dealing out one at a time is what guarantees fairness, and children should do it physically before any symbols appear. Later they will share in chunks, which is faster but needs the idea first.',
        'The last beat converts every division into a known multiplication fact. It is the single most useful thing in this chapter.',
      ],
      ask: ['Why does dealing out one at a time keep it fair?', 'What multiplication would check this?'],
    }),
    rem('share-rem', 'Sharing equally', [
      ['÷', 'means divide: share equally or make equal groups.'],
      ['deal them out', 'One at a time, round and round, keeps it fair.'],
      ['check with ×', '12 ÷ 3 = 4 because 3 × 4 = 12.'],
    ]),
    chk('share-chk', [
      ['10 sweets are shared equally by 2 children. How many each?', '5', '10 ÷ 2 = 5.'],
      ['15 ÷ 5 = ?', '3', undefined, <Groups key="b" g={5} each={3} />],
      ['Which multiplication checks 20 ÷ 4 = 5?', '4 × 5 = 20'],
    ]),
  ],
  'tb1b-c13-group': [
    ex('grp-what', 'Putting into equal groups', [
      ['12 eggs are put into boxes of 4. This time we know the *group size* and not the number of groups.', <Things key="a" n={12} sprite="egg" cols={6} />],
      ['Make groups of 4 until none are left. Count the groups as you fill them.', <Groups key="b" g={3} each={4} sprite="egg" />],
      ['There are *3 groups*. 12 ÷ 4 = 3.', <Eq key="c">12 ÷ 4 = 3</Eq>],
      ['So ÷ answers two different questions: *how many in each group* (sharing) and *how many groups* (grouping).', <Table key="d" head={['sharing', 'grouping']} rows={[['12 into 3 groups: 4 in each', '12 in 4s: 3 groups']]} />],
      ['The sum looks the same either way, but the stories are quite different. Read carefully to see which one you have.', <Row key="e"><Eq size={0.8}>12 ÷ 3 = 4</Eq><Eq size={0.8}>12 ÷ 4 = 3</Eq></Row>],
      ['Grouping can be done by skip counting: how many fours in 12? 4, 8, 12 — three of them.', <NLine key="f" from={0} to={12} jumps={[{ from: 0, to: 4 }, { from: 4, to: 8 }, { from: 8, to: 12 }]} />],
    ], {
      notes: [
        'Sharing and grouping are genuinely different actions with the same symbol. Act both out with the same 12 counters so the class sees one sum and two stories.',
        'Grouping links straight to skip counting, which gives children a method they already own.',
      ],
      ask: ['Do we know the number of groups, or the size of each group?', 'Which is this: sharing or grouping?'],
    }),
    rem('grp-rem', 'Two kinds of division', [
      ['sharing', 'Know the number of groups; find how many in each.'],
      ['grouping', 'Know how many in each group; find the number of groups.'],
      ['same symbol', 'Both are written with ÷.'],
      ['skip count', 'How many fours in 12? 4, 8, 12.'],
    ]),
    chk('grp-chk', [
      ['20 children stand in rows of 5. How many rows?', '4 rows', '20 ÷ 5 = 4.'],
      ['18 socks are paired. How many pairs?', '9', '18 ÷ 2 = 9.'],
      ['Is "12 sweets into bags of 3" sharing or grouping?', 'grouping — we know the bag size, not the number of bags'],
    ]),
  ],
  'tb1b-c13-stories': [
    wk('ds-wk', 'A division story', 'Theo has 16 marbles. He puts them equally into 4 bags. How many marbles are in each bag?', [
      ['16 shared equally into 4 groups: we know the groups, not the size.', 'This is sharing.', <Groups key="a" g={4} each={4} />],
      ['16 ÷ 4 = ?', 'Write the sentence.'],
      ['Think: 4 groups of what make 16? 4 × 4 = 16.', 'Use multiplication to answer the division.'],
      ['16 ÷ 4 = 4', 'Check: 4 × 4 = 16 ✓'],
    ], 'There are 4 marbles in each bag.'),
    wk('ds-wk2', 'When it does not divide evenly', '13 sweets are shared equally between 4 children. How many does each get, and how many are left over?', [
      ['Deal them out one at a time: 4 go round once, 8 round twice, 12 round three times.', 'Three times round uses 12 sweets.', <Groups key="a" g={4} each={3} extra={1} />],
      ['Each child has 3, and 1 sweet is left.', 'It cannot go round again — there are 4 children and only 1 sweet.'],
      ['The leftover is called the *remainder*.', 'Dividing does not always come out exactly.'],
      ['Check: 4 × 3 = 12, and 12 + 1 = 13 ✓', 'Groups plus the leftover must give the whole.'],
    ], 'Each child gets 3 sweets, with 1 left over.', undefined, {
      notes: [
        'Remainders appear properly in Primary 2, but the situation appears in real life constantly and children handle it happily. Let them discover that the last sweet cannot be shared.',
        'Ask what they would really do with the leftover sweet. The honest answer (cut it, or give it to nobody) is the start of fractions.',
      ],
      ask: ['Why can the last sweet not go round?', 'What could you really do with it?'],
    }),
    wo('ds-wo', 'Equal means equal', ['16 into 4 bags: 5, 5, 3, 3', <Row key="w"><Dots n={5} cols={5} /><Dots n={5} cols={5} /><Dots n={3} cols={5} /><Dots n={3} cols={5} /></Row>], ['16 into 4 bags: 4, 4, 4, 4', <Groups key="r" g={4} each={4} />], 'Dividing means every group gets the same number. Deal them out one at a time and it is equal automatically.', {
      notes: ['Children who split into any four groups have answered a different question. Ask whether they would be happy with the smallest bag.'],
    }),
    rem('ds-rem', 'Division stories', [
      ['equal', 'Every group gets the same.'],
      ['think ×', 'What times 4 makes 16?'],
      ['leftovers', 'Sometimes a few are left over.'],
      ['check', 'groups × size (+ leftover) = the whole'],
    ]),
    chk('ds-chk', [
      ['8 ÷ 2 = ?', '4'],
      ['30 ÷ 10 = ?', '3'],
      ['9 pencils shared equally between 4 children: how many each, and how many left?', '2 each, 1 left over', '4 × 2 = 8, and 8 + 1 = 9.'],
    ]),
  ],
  'tb1b-c13-word': [
    wk('dw-wk', 'Division word problem', '35 cookies are packed in bags of 5. How many bags are there?', [
      ['Bags of 5: we know the group size, so this is grouping.', 'How many groups?'],
      ['35 ÷ 5 = ?', 'Write the sentence.'],
      ['Count in fives to 35: 5, 10, 15, 20, 25, 30, 35. That is 7 fives.', 'Skip counting answers grouping questions neatly.'],
      ['35 ÷ 5 = 7', 'Check: 7 × 5 = 35 ✓'],
    ], 'There are 7 bags.'),
    tw('dw-tw', 'Two ways to do 24 ÷ 4', '24 ÷ 4 = ?', ['Skip count in fours', ['4, 8, 12, 16, 20, 24.', 'Count how many numbers I said: 6.', 'So 24 ÷ 4 = 6.'], <NLine from={0} to={24} every={4} step={4} jumps={[{ from: 0, to: 12, text: '3 fours' }, { from: 12, to: 24, text: '3 more' }]} />], ['Use a multiplication fact', ['Ask: 4 times what makes 24?', 'I know 4 × 6 = 24.', 'So 24 ÷ 4 = 6.'], <Arr r={4} c={6} />], 'Skip counting always works and needs nothing memorised, but it is slow for big numbers. Once you know your tables, the multiplication route is instant. Learn the tables and you turn every division into a fact you already have.', {
      notes: ['This slide is an argument for learning tables, made from the inside. Time both methods for 48 ÷ 6 to make the point.'],
    }),
    rem('dw-rem', 'Division problems', [
      ['share or group?', 'Decide which, then divide.'],
      ['think ×', 'Turn it into a multiplication you know.'],
      ['skip count', 'Count in the group size and keep track.'],
      ['answer sentence', 'Write the unit: bags, apples, boxes.'],
    ]),
    chk('dw-chk', [
      ['14 apples are shared equally by 2 boys. How many does each get?', '7', '14 ÷ 2 = 7.'],
      ['40 pencils are put into boxes of 10. How many boxes?', '4'],
      ['Which multiplication helps with 18 ÷ 2?', '2 × 9 = 18, so the answer is 9'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 14: time
  'tb1b-c14-hour': [
    ex('clk-hands', 'Reading a clock: o’clock and half past', [
      ['A clock has a *short hand* for the *hour* and a *long hand* for the *minutes*. The short one matters most.', <ClockFace key="a" h={3} m={0} size={14} />],
      ['The hands move at different speeds: the long hand goes right round while the short hand creeps from one number to the next.', <ClockFace key="b" h={3} m={0} size={14} />],
      ['When the long hand points to *12*, it is *o’clock*. The short hand shows the hour: *3 o’clock*.', <ClockFace key="c" h={3} m={0} size={14} />],
      ['When the long hand points to *6*, it is *half past*: half the circle done. The hour hand is halfway between two numbers.', <ClockFace key="d" h={3} m={30} size={14} />],
      ['This is *half past 3*, also written *3.30*. The hour hand has passed 3 but has not reached 4, so the hour is still 3.', <ClockFace key="e" h={3} m={30} size={14} />],
      ['So read the clock in this order: *short hand for the hour, long hand for the minutes*. Always the hour first.', <Word key="f">short hand first</Word>],
    ], {
      notes: [
        'Use a geared teaching clock where the hands move together. Children who only see still clocks never grasp why the hour hand sits between numbers at half past.',
        'Reading order matters: hour first, then minutes. Children who read the long hand first produce nonsense times.',
      ],
      ask: ['Which hand is for hours?', 'Why is the short hand not pointing at a number?', 'Which number has it just passed?'],
    }),
    wo('clk-wo', 'Half past: use the number it has passed', ['half past 4', <ClockFace key="w" h={3} m={30} size={10} />], ['half past 3', <ClockFace key="r" h={3} m={30} size={10} />], 'At half past, the hour hand is between two numbers. The hour is the number it has just *passed* (3), not the one it is heading towards (4) — the hour has not finished yet.', {
      notes: ['Turn the teaching clock slowly from 3 o’clock to 4 o’clock and ask the class to shout when it stops being "3 something". The answer is: not until it arrives at 4.'],
    }),
    rem('clk-rem', 'O’clock and half past', [
      ['short hand', 'shows the hour; read it first'],
      ['long hand at 12', 'o’clock'],
      ['long hand at 6', 'half past, e.g. 3.30'],
      ['between numbers', 'The hour is the one just passed.'],
    ]),
    chk('clk-chk', [
      ['What time is it?', '8 o’clock', undefined, <ClockFace key="a" h={8} m={0} size={12} />],
      ['What time is it?', 'half past 11 (11.30)', undefined, <ClockFace key="b" h={11} m={30} size={12} />],
      ['The hour hand is between 6 and 7 and the long hand is at 6. What time is it?', 'half past 6'],
    ]),
  ],
  'tb1b-c14-five': [
    ex('five-how', 'Time to 5 minutes', [
      ['The long hand goes all the way round in *60 minutes*. There are 12 numbers, and 60 ÷ 12 = 5, so from one number to the next is *5 minutes*.', <ClockFace key="a" h={2} m={5} size={14} fives />],
      ['Count the minutes in *fives*: at 1 it is 5 minutes, at 2 it is 10, at 3 it is 15 … The numbers on the face are doing two jobs.', <ClockFace key="b" h={2} m={15} size={14} fives />],
      ['Between the numbers are the little marks: one mark is one minute. Count in fives to the number, then on in ones.', <ClockFace key="c" h={2} m={20} size={14} fives />],
      ['This clock shows *2.20*: the hour hand is past 2, the minute hand at 4, and 4 fives make 20.', <ClockFace key="d" h={2} m={20} size={14} fives />],
      ['We write the hour, a dot, then the minutes: *2.20*. We say "two twenty".', <Eq key="e">2.20</Eq>],
      ['For 5 minutes past, write *2.05*, with a 0 before the 5. Minutes always take two digits.', <Col key="f"><ClockFace h={2} m={5} size={10} fives /><Eq>2.05</Eq></Col>],
    ], {
      notes: [
        'The division 60 ÷ 12 = 5 is why each number is worth five minutes, and saying so turns an arbitrary rule into a reason. Count the small marks between two numbers with the class: there really are five.',
        'The two-digit minutes rule (2.05, not 2.5) is a writing convention worth drilling early.',
      ],
      ask: ['Why is each number worth 5 minutes?', 'How many little marks between two numbers?', 'Why do we write 2.05 and not 2.5?'],
    }),
    wk('five-wk', 'Read the time', 'What time does the clock show?', [
      ['The hour hand is past 7, so the hour is 7.', 'Short hand first, always.', <ClockFace key="a" h={7} m={40} size={13} fives />],
      ['The minute hand points to 8: count 5, 10, 15, 20, 25, 30, 35, 40.', '8 fives = 40 minutes.'],
      ['7.40', 'Write the hour, a dot, then two digits of minutes.'],
    ], '7.40 (forty minutes past seven)'),
    wk('five-wk2', 'How long is it?', 'A film starts at 2.00 and ends at 2.45. How long is the film? If it started at 2.15 instead, when would it end?', [
      ['From 2.00 to 2.45 is 45 minutes.', 'The hour does not change, so just read the minutes.', <ClockFace key="a" h={2} m={45} size={11} fives />],
      ['Starting at 2.15 and lasting 45 minutes: 2.15 + 45 minutes.', 'Count on in the minutes.'],
      ['15 + 45 = 60 minutes, which is a whole hour.', '60 minutes makes the hour tick over.'],
      ['So it would end at *3.00*.', 'Check on the clock face: the long hand goes right round once.'],
    ], 'The film is 45 minutes long. Starting at 2.15 it would end at 3.00.', undefined, {
      notes: ['Time is the one measure that is not base ten, and 15 + 45 = 60 → a new hour is where that bites. Do it on a geared clock before doing it in writing.'],
      ask: ['What happens when the minutes reach 60?', 'Why is the answer not 2.60?'],
    }),
    wo('five-wo', 'The minute hand points to minutes, not hours', ['minute hand at 4: 2.04', <ClockFace key="w" h={2} m={20} size={10} fives />], ['minute hand at 4: 4 × 5 = 20, so 2.20', <ClockFace key="r" h={2} m={20} size={10} fives />], 'Each number on the clock means 5 minutes for the long hand. The face has twelve numbers but sixty minutes, so the long hand multiplies by 5.', {
      notes: ['Label a spare clock face with the minute values (5, 10, 15 …) written outside the hour numbers. Remove the labels after a week.'],
    }),
    rem('five-rem', 'Time to 5 minutes', [
      ['each number = 5 min', 'Count the long hand in fives.'],
      ['why 5', '60 minutes ÷ 12 numbers = 5'],
      ['write it', 'hour . minutes, e.g. 2.05, 2.20'],
      ['60 minutes', '1 hour = 60 minutes, then the hour ticks over.'],
      ['hour first', 'Read the short hand before the long one.'],
    ]),
    chk('five-chk', [
      ['What time is it?', '10.15', undefined, <ClockFace key="a" h={10} m={15} size={12} fives />],
      ['Where is the minute hand at 6.45?', 'at 9', '9 × 5 = 45.'],
      ['How many minutes in 1 hour?', '60'],
      ['It is 4.50 now. What time will it be in 10 minutes?', '5.00', '50 + 10 = 60 minutes, so the hour ticks over.'],
    ]),
  ],
  'tb1b-c14-ampm': [
    ex('ampm-what', 'a.m. and p.m.', [
      ['The hour hand goes round *twice* in a day, so every time on the clock happens twice: 7 in the morning and 7 in the evening.', <Row key="a"><Col><Sprite name="sun" size={4} /><Cap>7 in the morning</Cap></Col><Col><Sprite name="star" size={4} /><Cap>7 in the evening</Cap></Col></Row>],
      ['A clock alone cannot tell you which. That is why we need two more letters.', <ClockFace key="b" h={7} m={0} size={10} />],
      ['*a.m.* is from 12 midnight to 12 noon: the morning.', <Word key="c">a.m. = after midnight, before noon</Word>],
      ['*p.m.* is from 12 noon to 12 midnight: the afternoon, evening and night.', <Word key="d" colour="#7b3fe4">p.m. = after noon</Word>],
      ['School starts at 7.30 a.m. Dinner is at 7.30 p.m. Same clock face, twelve hours apart.', <Table key="e" head={['activity', 'time']} rows={[['wake up', '6.30 a.m.'], ['recess', '10 a.m.'], ['play in the park', '5 p.m.'], ['sleep', '9 p.m.']]} />],
      ['A whole day is 24 hours: 12 in the a.m. half and 12 in the p.m. half.', <Eq key="f" size={0.8}>12 + 12 = 24 hours</Eq>],
    ], {
      notes: [
        'The reason a.m. and p.m. exist is that a twelve-hour clock is ambiguous. Show a clock reading 7.00 and ask whether it is time for school or for bed — nobody can tell.',
        'Midnight and noon are the awkward boundaries. Keep to clear examples in Primary 1.',
      ],
      ask: ['Could this clock mean two different times of day?', 'Which half of the day are we in now?'],
    }),
    rem('ampm-rem', 'a.m. and p.m.', [
      ['a.m.', 'midnight to noon: morning'],
      ['p.m.', 'noon to midnight: afternoon, evening, night'],
      ['why we need them', 'The clock shows each time twice a day.'],
      ['a whole day', '24 hours: 12 a.m. hours and 12 p.m. hours'],
    ]),
    chk('ampm-chk', [
      ['Lunch at 12.30: a.m. or p.m.?', 'p.m.', 'It is after 12 noon.'],
      ['Breakfast at 7 o’clock: a.m. or p.m.?', 'a.m.'],
      ['Why do we need a.m. and p.m. at all?', 'Because the clock shows every time twice a day, so 7.00 could be morning or evening.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 15: money
  'tb1b-c15-count': [
    ex('money-coins', 'Our coins and notes', [
      ['Singapore coins: *5¢, 10¢, 20¢, 50¢* and *$1*. ¢ means cents.', <CashRow key="a" cs={[5, 10, 20, 50, 100]} />],
      ['Notes: *$2, $5, $10, $50, $100*. $ means dollars.', <CashRow key="b" cs={[200, 500, 1000]} />],
      ['A coin’s *size* does not tell you its value: the 20¢ coin is not twice the 10¢ coin. Read the number.', <CashRow key="c" cs={[10, 20]} />],
      ['To count money, *start with the coin or note worth the most*, then count on. Big steps first.', <CashRow key="d" cs={[50, 20, 20, 5]} />],
      ['50¢ … 70¢, 90¢ … 95¢. That is *95 cents*.', <Eq key="e">50 → 70 → 90 → 95¢</Eq>],
      ['*$1 = 100 cents*. We write dollars and cents like this: $3 and 40 cents.', <Eq key="f">100¢ = $1</Eq>],
    ], {
      notes: [
        'Money is the hardest counting children do, because the objects have different values. Sorting coins into piles of the same kind before counting makes it manageable.',
        'Starting with the largest value is a strategy, not a rule, and it is worth justifying: the big jumps get done while concentration is fresh.',
      ],
      ask: ['Which coin is worth the most? Start there.', 'Does a bigger coin always mean more money?'],
    }),
    wk('money-wk', 'Count the money', 'How much money is there?', [
      ['Start with the $10 note.', 'Start with the note worth the most.', <CashRow key="a" cs={[1000, 500, 200]} />],
      ['Count on: $10 … $15 … $17.', 'Add $5, then add $2.'],
    ], 'There is $17.'),
    wk('money-wk2', 'Dollars and cents together', 'Mina has one $2 note, two 50¢ coins and one 20¢ coin. How much does she have?', [
      ['Sort first: notes together, then the coins.', 'Sorting prevents double counting.', <CashRow key="a" cs={[200, 50, 50, 20]} />],
      ['The note: $2.', 'Biggest value first.'],
      ['The coins: 50¢ + 50¢ = $1, and 20¢ more.', 'Two 50¢ coins make a whole dollar.'],
      ['$2 + $1 + 20¢ = $3 and 20 cents.', 'Write it as $3.20.'],
    ], 'Mina has $3 and 20 cents ($3.20).', undefined, {
      notes: ['Spotting that two 50¢ coins make a dollar is the exchange idea doing useful work. Praise it loudly when a child finds it unprompted.'],
      ask: ['Can any coins be swapped for a dollar?', 'How do we write dollars and cents together?'],
    }),
    rem('money-rem', 'Counting money', [
      ['¢ and $', '100¢ = $1'],
      ['size ≠ value', 'Read the number on the coin.'],
      ['sort first', 'Put the same coins together.'],
      ['biggest first', 'Start with the most valuable, then count on.'],
    ]),
    chk('money-chk', [
      ['How much is this?', '80¢', '50¢, 70¢, 80¢.', <CashRow key="a" cs={[50, 20, 10]} />],
      ['How many cents make $1?', '100'],
      ['Which is worth more: four 20¢ coins or one 50¢ coin?', 'the four 20¢ coins (80¢)', 'More coins is not the point — the total is.'],
    ]),
  ],
  'tb1b-c15-exchange': [
    ex('ex-what', 'Exchanging money', [
      ['The same amount can be made in different ways. *$1* can be 2 × 50¢.', <Row key="a"><CashRow cs={[100]} /><Cap>=</Cap><CashRow cs={[50, 50]} /></Row>],
      ['$1 can also be *5 × 20¢* or *10 × 10¢*. Three different handfuls, all worth one dollar.', <CashRow key="b" cs={[20, 20, 20, 20, 20]} />],
      ['*$10* can be exchanged for 2 × $5 or 5 × $2.', <Row key="c"><CashRow cs={[1000]} /><Cap>=</Cap><CashRow cs={[500, 500]} /></Row>],
      ['When we exchange, the *amount stays the same*; only the number of coins or notes changes.', <Eq key="d">$5 = $2 + $2 + $1</Eq>],
      ['This is exactly the renaming we did with tens and ones: swap ten 10¢ coins for a dollar, as we swapped ten ones for a ten.', <Row key="e"><B10 t={1} size={0.8} /><Cap>=</Cap><Dots n={10} cols={10} size={0.7} /></Row>],
      ['Knowing exchanges helps when paying: if a toy costs 70¢ and you only have 20¢ coins, you need four of them.', <CashRow key="f" cs={[20, 20, 20, 20]} />],
    ], {
      notes: [
        'Money is where place-value renaming becomes visible and useful outside maths lessons. Say the connection out loud: ten 10¢ for a dollar is ten ones for a ten.',
        'Let them pay the same price three different ways. Flexibility, not one right answer, is the goal.',
      ],
      ask: ['Can you make $1 another way?', 'How is this like swapping ten ones for a ten?'],
    }),
    rem('ex-rem', 'Exchanging', [
      ['same amount', 'Different coins, same value.'],
      ['$1', '2 × 50¢, 5 × 20¢, 10 × 10¢'],
      ['like renaming', 'Ten 10¢ for $1, as ten ones for a ten.'],
    ]),
    chk('ex-chk', [
      ['How many 10¢ coins make 50¢?', '5'],
      ['How many $2 notes make $10?', '5'],
      ['Show 70¢ using only 20¢ and 10¢ coins.', 'Three 20¢ and one 10¢ (or one 20¢ and five 10¢)', 'More than one answer is fine.'],
    ]),
  ],
  'tb1b-c15-compare': [
    ex('mc-how', 'Comparing amounts', [
      ['To compare, *count each amount* first. You cannot compare handfuls by looking.', <Col key="a"><CashRow cs={[50, 20]} /><CashRow cs={[20, 20, 20, 10]} /></Col>],
      ['70¢ and 70¢: they are the *same*, even though one is two coins and the other is four.', <Eq key="b">70¢ = 70¢</Eq>],
      ['$8 is *more than* $5. A toy for $5 is *cheaper*; one for $8 is *more expensive*.', <Row key="c"><Sprite name="teddy" size={4} /><Cap>$8</Cap><Sprite name="ball" size={4} /><Cap>$5</Cap></Row>],
      ['More coins does not always mean more money: 2 × $1 beats 5 × 10¢.', <Col key="d"><CashRow cs={[100, 100]} /><CashRow cs={[10, 10, 10, 10, 10]} /></Col>],
      ['When comparing dollars with cents, change them to the *same unit* first: $2 is 200¢, which is clearly more than 90¢.', <Eq key="e" size={0.8}>$2 = 200¢ &gt; 90¢</Eq>],
      ['So: same unit, then compare the numbers. Never compare a dollar number with a cent number as they stand.', <Word key="f" colour={RED}>same unit first!</Word>],
    ], {
      notes: [
        'Converting to a common unit before comparing is the key habit, and it returns for every measure (cm and m, g and kg) later.',
        'The "more coins" misconception is stubborn. Put 5 ten-cent coins beside 2 one-dollar coins and let the class vote before counting.',
      ],
      ask: ['Which has more coins? Which is worth more?', 'What must we do before comparing $2 with 90¢?'],
    }),
    rem('mc-rem', 'Comparing money', [
      ['count first', 'Find each amount, then compare.'],
      ['same unit', 'Change dollars to cents, or cents to dollars.'],
      ['more coins ≠ more money', '2 × $1 beats 5 × 10¢.'],
      ['cheaper / more expensive', 'The smaller price is cheaper.'],
    ]),
    chk('mc-chk', [
      ['Which is more, $2 or 90¢?', '$2', '$2 is 200¢.'],
      ['A book costs $6 and a game costs $9. Which is cheaper?', 'the book'],
      ['Faris has six 10¢ coins. Mina has one 50¢ coin. Who has more money?', 'Faris, with 60¢', 'Fewer coins, but Mina has only 50¢.'],
    ]),
  ],
  'tb1b-c15-addsub': [
    ex('mas-how', 'Adding and subtracting money', [
      ['Add cents like ordinary numbers: 30¢ + 45¢ = *75¢*. Money is just numbers with a unit attached.', <Eq key="a">30¢ + 45¢ = 75¢</Eq>],
      ['Add dollars the same way: $12 + $5 = *$17*.', <Eq key="b">$12 + $5 = $17</Eq>],
      ['But never add a dollar number to a cent number as they stand: $2 + 50¢ is not 52 of anything.', <Word key="c" colour={RED}>$2 + 50¢ ≠ 52</Word>],
      ['*Change*: Felix pays $10 for a $7 toy. Change = $10 − $7 = *$3*. Change is a subtraction.', <Row key="d"><CashRow cs={[1000]} /><Cap>− $7 =</Cap><CashRow cs={[200, 100]} /></Row>],
      ['Shopkeepers often find change by *counting on*: from $7 up to $10 is $3. Same answer, less work.', <NLine key="e" from={0} to={10} jumps={[{ from: 7, to: 10, text: '+$3' }]} />],
      ['Always write the unit (¢ or $) in the answer. A number with no unit is not an amount of money.', <Word key="f">$3 change</Word>],
    ], {
      notes: [
        'Counting on for change is how it is really done, and it is also the "find the gap" view of subtraction from earlier in the year. Connect the two explicitly.',
        'Units in the answer are not fussiness: $3 and 3¢ are very different, and examinations mark the unit.',
      ],
      ask: ['Would you count on or take away to find this change?', 'What unit goes in the answer?'],
    }),
    wk('mas-wk', 'How much altogether?', 'A pen costs 65¢ and an eraser costs 30¢. How much do they cost altogether?', [
      ['Altogether: add. 65¢ + 30¢.', 'Both amounts are in cents already.'],
      ['= 95¢', '6 tens + 3 tens = 9 tens; 5 ones stay.'],
    ], 'They cost 95¢ altogether.'),
    wk('mas-wk2', 'Enough money?', 'Yuna has $5. She wants a book for $3 and a pen for $2. Does she have enough? What change would she get?', [
      ['Find the total cost first: $3 + $2 = $5.', 'Add what she wants to buy.', <BarModel key="a" rows={[{ parts: [{ v: 3, label: 'book' }, { v: 2, label: 'pen', tone: 1 }] }]} total={{ v: 5 }} unit="$" />],
      ['She has $5 and it costs $5, so yes — just enough.', 'Compare money with cost.'],
      ['Change = $5 − $5 = $0.', 'No money left over.'],
      ['If the pen cost $3 instead, the total would be $6 and she would be $1 short.', 'Checking the other case shows what "just enough" means.'],
    ], 'Yes, she has exactly enough, and her change is $0.', undefined, {
      notes: ['"Enough money" problems need two steps: total the cost, then compare. The second part (what if the pen cost more?) turns the answer into reasoning.'],
      ask: ['What must we work out before we can answer?', 'What if the pen cost $3?'],
    }),
    rem('mas-rem', 'Adding and subtracting money', [
      ['add', 'altogether, total cost'],
      ['subtract', 'left, change, how much more'],
      ['change', 'Count on from the price to the money paid.'],
      ['same unit', 'Never mix dollars and cents in one sum.'],
      ['units', 'Write ¢ or $ in the answer.'],
    ]),
    chk('mas-chk', [
      ['$15 + $4 = ?', '$19'],
      ['Owen has 90¢. He spends 40¢. How much is left?', '50¢'],
      ['A cap costs $8. Nora pays $10. What is her change?', '$2', 'Count on from $8 to $10.'],
      ['Theo has $7. A game costs $4 and a ball costs $5. Can he buy both?', 'No. They cost $9 altogether, and he is $2 short.'],
    ]),
  ],
}
