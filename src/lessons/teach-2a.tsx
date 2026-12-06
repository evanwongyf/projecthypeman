import type { SlideDef } from './decks'
import { Cap, Col, Eq, Row, chk, ex, exReal, exWhy, rem, tw, wk, wo } from './teach'
import { Arr, B10, Bond, Dots, Groups, NLine, PV, Table, Vert, Word } from './teach-vis'
import { BarModel, Dial } from './p2'
import { ClockFace } from './b1b'
import { Sprite } from './pixel'
import { tableTeach } from './teach-tables'

/**
 * Teaching slides for Textbook 2A: numbers to 1000, written addition and
 * subtraction with renaming, metres, multiplication and division, the tables
 * of 2, 5 and 10, mass, and time to the minute.
 *
 * Each section explains the idea, gives the reason behind the method, shows
 * where it is used, works examples in full, compares methods where there is a
 * real choice, names the mistake this year's class makes, and checks.
 */

const RED = '#e8423f'
const BLUE = '#3d7be0'
const GREEN = '#2f8a42'

const T2 = tableTeach(2)
const T5 = tableTeach(5)
const T10 = tableTeach(10)
const HTO = ['Hundreds', 'Tens', 'Ones']

export const TEACH_2A: Record<string, SlideDef[]> = {
  // ---------------------------------------------------------------- Ch 1: numbers to 1000
  'tb2a-c1-count': [
    ex('c-hund', 'Counting in hundreds', [
      ['*10 ones make 1 ten*. *10 tens make 1 hundred*. The same trade, one place along.', <Row key="a"><B10 o={10} size={0.6} /><Cap>=</Cap><B10 t={1} size={0.6} /><Cap>and</Cap><B10 t={10} size={0.6} /><Cap>=</Cap><B10 h={1} size={0.6} /></Row>],
      ['Count in hundreds: 100, 200, 300 … 900, 1000. *10 hundreds make 1 thousand*, and the trade happens again.', <B10 key="b" h={5} size={0.8} />],
      ['Notice the rule: every place is worth *ten of the place to its right*. That one rule builds the whole number system.', <PV key="c" heads={HTO} digits={[1, 0, 0]} values={['100', '10', '1']} />],
      ['To count a big set, count the hundreds, then the tens, then the ones: 200, 300, 310, 320, 321, 322.', <B10 key="d" h={3} t={2} o={2} size={0.8} />],
      ['That is *322*: three hundred and twenty-two.', <PV key="e" heads={HTO} digits={[3, 2, 2]} />],
      ['Count on in ones, tens or hundreds from any number: 498, 499, *500*, 501. 470, 480, 490, *500*, 510.', <NLine key="f" from={460} to={520} step={10} jumps={[{ from: 480, to: 490 }, { from: 490, to: 500 }, { from: 500, to: 510 }]} />],
    ], {
      notes: [
        'The idea worth hammering is that every place is ten of the next: ten ones for a ten, ten tens for a hundred, ten hundreds for a thousand. Children who hold that rule can cope with any number of digits later.',
        'Counting in hundreds from a number like 322 (322, 422, 522) is much harder than from 300, and much more useful. Practise it separately.',
      ],
      ask: ['How many tens in a hundred? How many hundreds in a thousand?', 'What is the pattern as we move left along the places?', 'Count on in hundreds from 263 with me.'],
    }),
    exReal('c-real', 'Where hundreds come in handy', [
      ['A school hall holds a few hundred children. Nobody counts them one by one — they count rows.', <Arr key="a" r={5} c={10} size={0.7} />],
      ['Money is counted in hundreds all the time: 100 cents is a dollar, and a hundred-dollar note exists for a reason.', <Eq key="b">100¢ = $1</Eq>],
      ['Pages in a book, metres round a running track, days until the holidays: all easier in hundreds.', <Word key="c">pages · metres · days</Word>],
      ['Grouping into hundreds is the same trick as grouping into tens, done once more. Big numbers are tamed by grouping, not by counting harder.', <B10 key="d" h={3} t={4} o={2} size={0.7} />],
      ['That is why a 3-digit number can be read at a glance: the digits already tell you the groups.', <PV key="e" heads={HTO} digits={[3, 4, 2]} values={['300', '40', '2']} />],
    ], { scene: 'class', notes: ['Ask how the class would count the whole school at assembly. Someone will suggest counting rows, which is grouping, and that is the lesson.'], ask: ['How would you count all the children in the school?'] }),
    wo('c-wo', 'Counting past a hundred', ['190, 191 … 199, 1100', <Eq key="w">199 → 1100?</Eq>], ['190, 191 … 199, 200', <Eq key="r">199 → 200</Eq>], '199 + 1: the 9 ones make a ten, and then 9 tens + 1 ten make a hundred. Two trades at once, so 199 + 1 = 200.', {
      notes: ['The double trade at 199 → 200 catches many children. Do it with blocks: ten ones for a ten, then ten tens for a hundred, in one move.'],
    }),
    rem('c-rem', 'Counting to 1000', [
      ['10 tens = 100', 'one hundred'],
      ['10 hundreds = 1000', 'one thousand'],
      ['every place', 'is worth ten of the place on its right'],
      ['count big sets', 'hundreds, then tens, then ones'],
    ]),
    chk('c-chk', [
      ['What comes after 599?', '600'],
      ['Count in tens: 370, 380, 390, ?', '400'],
      ['How many hundreds make 1000?', '10'],
      ['What comes after 299?', '300', 'Two trades: ten ones make a ten, ten tens make a hundred.'],
    ]),
  ],
  'tb2a-c1-hto': [
    ex('hto-pv', 'Hundreds, tens and ones', [
      ['Every 3-digit number is made of *hundreds, tens and ones*.', <B10 key="a" h={2} t={4} o={6} size={0.8} />],
      ['246 is 2 hundreds, 4 tens and 6 ones.', <PV key="b" heads={HTO} digits={[2, 4, 6]} />],
      ['Each digit has a *value* that comes from its *place*: the 2 is worth *200*, the 4 is worth *40*, the 6 is worth *6*.', <PV key="c" heads={HTO} digits={[2, 4, 6]} values={['200', '40', '6']} />],
      ['So the same digit can mean very different amounts: in 626, one 6 is worth 600 and the other is worth 6.', <PV key="d" heads={HTO} digits={[6, 2, 6]} values={['600', '20', '6']} />],
      ['246 = 200 + 40 + 6. This is the *expanded form*, and it is what the columns in written addition really mean.', <Eq key="e">246 = 200 + 40 + 6</Eq>],
      ['A *0* holds a place: 305 has 3 hundreds, *0 tens* and 5 ones. Without the 0 it would be 35 — a hundredth of the size it should be.', <PV key="f" heads={HTO} digits={[3, 0, 5]} hi={1} />],
    ], {
      notes: [
        'The 626 beat is the heart of place value: digits are not worth what they look like. Ask for the value of each digit, never just "what digit is in the tens place".',
        'Expanded form is the bridge to written methods. Keep returning to it when column addition is taught.',
      ],
      ask: ['What is that digit worth? Not which digit — what is it worth?', 'Why can one 6 be worth 600 and another worth 6?', 'What job is the 0 doing?'],
    }),
    ex('hto-words', 'Numbers in words', [
      ['Read the hundreds, then "and", then the rest: 246 is *two hundred and forty-six*.', <Word key="a">two hundred and forty-six</Word>],
      ['305 is *three hundred and five*. 870 is *eight hundred and seventy*. An empty place is simply not said.', <Col key="b"><Word>three hundred and five</Word><Word>eight hundred and seventy</Word></Col>],
      ['That silence is the danger: nothing in "three hundred and five" tells you to write a 0.', <PV key="c" heads={HTO} digits={[3, 0, 5]} hi={1} />],
      ['To write a number from words, say the place-value name first: *six hundred and eight* → 6 hundreds, 0 tens, 8 ones → 608.', <PV key="d" heads={HTO} digits={[6, 0, 8]} />],
      ['Check by reading your answer back. If it does not sound like the words you were given, something is in the wrong place.', <Word key="e" colour={BLUE}>read it back</Word>],
    ], {
      notes: ['Dictate numbers with empty places (604, 950, 300) and have the class write them in a place-value grid before writing them as digits. The grid makes the missing place visible.'],
      ask: ['How many tens does this number have?', 'Read your answer back to me. Does it match?'],
    }),
    wk('hto-wk', 'Value of a digit', 'In 739, what is the value of the digit 3?', [
      ['Put 739 in a place-value chart.', 'The chart answers the question for you.', <PV key="a" heads={HTO} digits={[7, 3, 9]} hi={1} />],
      ['The 3 is in the tens place.', 'Name the place first.'],
      ['3 tens = 30', 'The value of a digit depends on its place, not on the digit alone.'],
    ], 'The value of 3 is 30.'),
    wk('hto-wk2', 'The same digits, different numbers', 'Use the digits 4, 0 and 7 once each. Make the greatest possible number and the smallest 3-digit number.', [
      ['Greatest: put the biggest digit in the biggest place.', 'The hundreds place is worth most, so it should hold the 7.', <PV key="a" heads={HTO} digits={[7, 4, 0]} />],
      ['Greatest = 740.', '7 hundreds beats any arrangement starting with 4 or 0.'],
      ['Smallest 3-digit: we cannot start with 0, or it is only a 2-digit number.', '047 is really 47.'],
      ['So start with 4, then the smallest digit left: 407.', 'Smallest = 407.', <PV key="b" heads={HTO} digits={[4, 0, 7]} />],
    ], 'Greatest 740; smallest 407.', undefined, {
      notes: [
        'This problem forces reasoning about place value rather than reciting it. The 0 restriction is the interesting part — let the class discover that 047 is not a 3-digit number.',
        'Extend by asking for the number closest to 500.',
      ],
      ask: ['Which place is worth the most? Put the biggest digit there.', 'Why can the number not start with 0?'],
    }),
    wo('hto-wo', 'Zero holds the place', ['four hundred and six: 46', <Eq key="w">46</Eq>], ['four hundred and six: 406', <PV key="r" heads={HTO} digits={[4, 0, 6]} hi={1} />], 'There are no tens, so we write 0 in the tens place to keep the 4 in the hundreds. 46 is only forty-six — ten times too small.', {
      notes: ['Build both numbers with blocks side by side. Four hundred-flats next to four ten-rods makes the difference impossible to argue with.'],
    }),
    rem('hto-rem', 'Place value', [
      ['place', 'hundreds, tens, ones'],
      ['value', 'in 246 the 4 is worth 40'],
      ['same digit', 'In 626 one 6 is worth 600, the other 6.'],
      ['expanded form', '246 = 200 + 40 + 6'],
      ['zero', 'holds an empty place: 305'],
    ]),
    chk('hto-chk', [
      ['What number is 5 hundreds, 1 ten and 8 ones?', '518'],
      ['Write 900 + 60 + 2 as a number.', '962'],
      ['What is the value of 4 in 482?', '400'],
      ['Write seven hundred and twelve.', '712'],
      ['In 383, what are the two 3s worth?', '300 and 3', 'The place decides the value.'],
    ]),
  ],
  'tb2a-c1-compare': [
    ex('cmp-pv', 'Comparing 3-digit numbers', [
      ['Compare 465 and 438. Start with the *hundreds*: both have 4, so the hundreds cannot decide it.', <Table key="a" head={['', 'H', 'T', 'O']} rows={[['465', 4, 6, 5], ['438', 4, 3, 8]]} />],
      ['Then the *tens*: 6 tens is more than 3 tens. So *465 is greater*. We never need to look at the ones.', <Table key="b" head={['', 'H', 'T', 'O']} rows={[['465', 4, 6, 5], ['438', 4, 3, 8]]} hi={0} />],
      ['We stop at the *first place that differs*, because the places to its right can never catch up.', <Eq key="c" size={0.8}>3 tens + 8 ones &lt; 6 tens</Eq>],
      ['We write *465 > 438* ("is greater than") or *438 < 465* ("is less than").', <Col key="d"><Eq>465 &gt; 438</Eq><Eq>438 &lt; 465</Eq></Col>],
      ['The sign opens towards the *greater* number, like a mouth about to eat the bigger one.', <Row key="e"><Word>&gt; greater than</Word><Word colour={BLUE}>&lt; less than</Word></Row>],
      ['To *order* numbers, sort by hundreds into piles first, then sort each pile by tens, then by ones.', <Eq key="f">306, 360, 603, 630</Eq>],
    ], {
      notes: [
        'The third beat is the reason the method works: 8 ones can never make up for 3 fewer tens. Without that reason, "compare from the left" is one more arbitrary rule.',
        'Sorting number cards into hundreds piles is a fast physical way to order six or more numbers, and it shows the method rather than describing it.',
      ],
      ask: ['Which place decides? Why can the ones not rescue it?', 'Where is the first place they differ?'],
    }),
    wk('cmp-wk', 'Order four numbers', 'Order 507, 570, 75 and 705 from the greatest.', [
      ['First count the digits: 75 has only two, so it is the smallest by far.', 'Fewer digits means a smaller number.', <Table key="a" head={['', 'H', 'T', 'O']} rows={[['507', 5, 0, 7], ['570', 5, 7, 0], ['75', '', 7, 5], ['705', 7, 0, 5]]} />],
      ['Hundreds: 705 has 7 hundreds, the others have 5.', 'So 705 is the greatest.'],
      ['507 and 570 both have 5 hundreds, so compare tens: 7 tens beats 0 tens.', '570 > 507.'],
      ['705, 570, 507, 75', 'Read it back: each one smaller than the last ✓'],
    ], '705, 570, 507, 75', undefined, {
      notes: ['The digits are deliberately repeated so that careless digit-matching fails. Checking the number of digits first is a good habit to name.'],
      ask: ['How many digits does each one have?', 'Which has the most hundreds?'],
    }),
    wo('cmp-wo', 'Compare from the left', ['299 > 301 because 9 > 1', <Eq key="w">299 &gt; 301?</Eq>], ['301 > 299: 3 hundreds > 2 hundreds', <Eq key="r">301 &gt; 299</Eq>], 'The place on the left is worth the most, so compare hundreds first. 99 extra ones can never beat one extra hundred.'),
    rem('cmp-rem', 'Comparing', [
      ['left first', 'hundreds, then tens, then ones'],
      ['why', 'A hundred beats any number of tens and ones below it.'],
      ['stop early', 'Stop at the first place that differs.'],
      ['> and <', 'the open side faces the greater number'],
    ]),
    chk('cmp-chk', [
      ['Which is greater, 572 or 527?', '572'],
      ['Fill in > or <: 809 ? 890', '<'],
      ['Order from the smallest: 431, 413, 341', '341, 413, 431'],
      ['Mina says 198 > 201 because 9 is the biggest digit. What is wrong?', 'She compared the tens. 2 hundreds beats 1 hundred, so 201 is greater.'],
    ]),
  ],
  'tb2a-c1-patterns': [
    ex('pat-rule', 'Patterns to 1000', [
      ['Find the rule by looking at the *change*: 250, 260, 270, 280. Each is *10 more*.', <NLine key="a" from={240} to={290} step={10} jumps={[{ from: 250, to: 260, text: '+10' }, { from: 260, to: 270, text: '+10' }, { from: 270, to: 280, text: '+10' }]} />],
      ['Check the rule on *every* gap, not just the first one. One matching gap is not a pattern.', <Eq key="b" size={0.8}>260 − 250 = 10 ✓  280 − 270 = 10 ✓</Eq>],
      ['900, 800, 700: each is *100 less*. Patterns can fall as well as climb.', <NLine key="c" from={500} to={1000} step={100} jumps={[{ from: 900, to: 800, text: '−100' }, { from: 800, to: 700, text: '−100' }]} />],
      ['When we add 10, only the tens digit changes — unless it goes past 9: 345 → 355 → 365.', <Table key="d" head={['number', 'H', 'T', 'O']} rows={[['345', 3, 4, 5], ['355', 3, 5, 5], ['365', 3, 6, 5]]} />],
      ['When we add 100, the hundreds digit goes up by 1: 345 → 445 → 545. The other digits sit still.', <Table key="e" head={['number', 'H', 'T', 'O']} rows={[['345', 3, 4, 5], ['445', 4, 4, 5], ['545', 5, 4, 5]]} />],
      ['The interesting cases are the roll-overs: 395 + 10 = 405, because 9 tens + 1 ten makes a hundred.', <Eq key="f">395 + 10 = 405</Eq>],
    ], {
      notes: [
        'Roll-overs (395 + 10, 980 + 100) are where understanding shows. Children who have learnt "add 10 means change the tens digit" come unstuck, and must go back to the blocks.',
        'Insist on checking the rule against every gap. It costs seconds and prevents whole-question errors.',
      ],
      ask: ['Does your rule work for every gap?', 'Which digits change when we add 10? Always?', 'What is 10 more than 395?'],
    }),
    wk('pat-wk', 'Missing numbers', '614, 619, 624, ?, 634', [
      ['619 − 614 = 5', 'Find the change between two neighbours.'],
      ['Check another gap: 634 − 624 = 10, which is two steps of 5. ✓', 'The rule survives the check.'],
      ['The rule is: add 5. So 624 + 5 = 629.', ''],
      ['Check the far side: 629 + 5 = 634 ✓', 'The answer must fit both neighbours.'],
    ], 'The missing number is 629.'),
    wk('pat-wk2', 'A pattern that rolls over', '880, 890, ?, 910, 920. What is the rule and the missing number?', [
      ['890 − 880 = 10, so the rule is add 10.', 'Find the change first.'],
      ['890 + 10: 9 tens + 1 ten = 10 tens = 1 hundred.', 'This is the roll-over.', <B10 key="a" h={9} size={0.7} />],
      ['So 890 + 10 = 900, not 8100.', 'The hundreds digit changes and the tens digit becomes 0.'],
      ['Check: 900 + 10 = 910 ✓', 'It fits the next number too.'],
    ], 'The rule is add 10, and the missing number is 900.', undefined, {
      notes: ['Children often write 8100 or 8010 here. Lay out 8 hundreds and 9 tens with blocks and add one more ten; the trade is then obvious.'],
      ask: ['What happens when the tens reach 10?', 'Why is the answer not 8100?'],
    }),
    chk('pat-chk', [
      ['What comes next: 120, 220, 320, ?', '420'],
      ['What comes next: 585, 580, 575, ?', '570'],
      ['What is 10 more than 795?', '805', '9 tens + 1 ten = 10 tens = 1 hundred.'],
      ['Find the missing number: 430, ?, 470, 490', '450', 'The rule is add 20.'],
    ]),
  ],
  'tb2a-c1-oddeven': [
    ex('oe-what', 'Odd and even numbers', [
      ['An *even* number can be put into *pairs* with none left over.', <Groups key="a" g={4} each={2} />],
      ['An *odd* number always has *one left over* when we make pairs. Try it as many ways as you like — the one is always there.', <Groups key="b" g={3} each={2} extra={1} />],
      ['Even numbers end in *0, 2, 4, 6 or 8*. Odd numbers end in *1, 3, 5, 7 or 9*.', <Table key="c" head={['even', 'odd']} rows={[['0, 2, 4, 6, 8', '1, 3, 5, 7, 9']]} />],
      ['Only the *ones digit* matters: 358 is even (ends in 8), 731 is odd (ends in 1).', <Row key="d"><Eq>358</Eq><Cap>even</Cap><Eq>731</Eq><Cap>odd</Cap></Row>],
      ['Odd and even take turns as we count: 1, 2, 3, 4 … odd, even, odd, even. They never clump together.', <NLine key="e" from={0} to={10} marks={[1, 3, 5, 7, 9].map((v) => ({ v, colour: RED }))} />],
      ['So an even number is always *2 more* than the even number before it, and the same for odds.', <NLine key="f" from={0} to={12} every={2} jumps={[{ from: 4, to: 6, text: '+2' }, { from: 6, to: 8, text: '+2' }]} />],
    ], {
      notes: [
        'Build odd and even with cubes in two-high towers. The odd one sticking out is the definition, and it survives into secondary school.',
        'Even and odd are about pairing, not about the digit rule. The digit rule is a consequence; teach it second.',
      ],
      ask: ['Can you pair them all up?', 'Why do we only look at the ones digit?', 'How much bigger is the next even number?'],
    }),
    exWhy('oe-why', 'Why only the last digit matters', [
      ['Take 358. The 300 is 3 hundreds — and every hundred pairs up perfectly: 100 is 50 pairs.', <B10 key="a" h={3} size={0.7} />],
      ['The 50 is 5 tens — and every ten pairs up too: 10 is 5 pairs.', <B10 key="b" t={5} size={0.7} />],
      ['So the hundreds and tens *never* leave anything over. Only the ones can.', <Eq key="c" size={0.8}>300 ✓ pairs · 50 ✓ pairs · 8 ?</Eq>],
      ['8 ones make 4 pairs with none left over, so 358 is even. The ones digit decided it all on its own.', <Groups key="d" g={4} each={2} />],
      ['That is the whole reason behind the digit rule — and it works for numbers of any size, however long.', <Word key="e" colour={BLUE}>only the ones can be left over</Word>],
    ], { notes: ['This is a genuine proof at Primary 2 level, and children enjoy it. Try it on a six-digit number afterwards and watch them use it confidently.'] }),
    wo('oe-wo', 'Look at the ones digit only', ['481 is even, because it starts with 4', <Eq key="w">481 → 4 → even?</Eq>], ['481 ends in 1, so it is odd', <Eq key="r">481 → 1 → odd</Eq>], 'Whether a number is odd or even depends only on its ones digit, because the tens and hundreds always pair up exactly.'),
    rem('oe-rem', 'Odd and even', [
      ['even', 'pairs up with none left over; ends 0, 2, 4, 6, 8'],
      ['odd', 'one left over; ends 1, 3, 5, 7, 9'],
      ['why the last digit', 'Tens and hundreds always pair up exactly.'],
      ['they take turns', 'odd, even, odd, even as we count'],
    ]),
    chk('oe-chk', [
      ['Is 47 odd or even?', 'odd', 'It ends in 7.'],
      ['Is 690 odd or even?', 'even', 'It ends in 0.'],
      ['Write the even numbers between 21 and 29.', '22, 24, 26, 28'],
      ['Is 1 000 000 odd or even? How can you be sure so quickly?', 'Even — it ends in 0, and only the ones digit can leave anything over.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 2: addition and subtraction within 1000
  'tb2a-c2-steps': [
    ex('st-how', 'Adding and subtracting tens and hundreds', [
      ['Add *ones*: 234 + 3 → only the ones change: 237. The hundreds and tens are not involved at all.', <Eq key="a">234 + 3 = 237</Eq>],
      ['Add *tens*: 234 + 30 → 3 tens + 3 tens = 6 tens: 264.', <Eq key="b">234 + 30 = 264</Eq>],
      ['Add *hundreds*: 234 + 300 → 2 hundreds + 3 hundreds: 534.', <Eq key="c">234 + 300 = 534</Eq>],
      ['The rule: *add like to like*. Tens only ever join tens; hundreds only join hundreds.', <PV key="d" heads={HTO} digits={[2, 3, 4]} />],
      ['Subtract the same way: 675 − 40 = 635 (take 4 tens away); 675 − 200 = 475.', <Col key="e"><Eq>675 − 40 = 635</Eq><Eq>675 − 200 = 475</Eq></Col>],
      ['A number line helps for big jumps: jump by the hundreds first, then the tens, then the ones.', <NLine key="f" from={200} to={600} step={100} jumps={[{ from: 234, to: 534, text: '+300' }]} />],
    ], {
      notes: [
        'This mental work must come before the written method. A child who can do 234 + 300 in their head understands what the columns are doing; one who cannot is following a ritual.',
        'Watch for the roll-over cases (280 + 30, 650 − 70) and treat them separately once the simple ones are secure.',
      ],
      ask: ['Which digits will change? Which will not?', 'Why do we add tens to tens?'],
    }),
    tw('st-tw', 'Two ways to do 298 + 40', '298 + 40 = ?', ['Add the tens', ['9 tens + 4 tens = 13 tens.', '13 tens is 1 hundred and 3 tens.', 'So 2 hundreds becomes 3 hundreds, 3 tens, 8 ones: 338.'], <PV heads={HTO} digits={[3, 3, 8]} />], ['Add 40 in two easy jumps', ['298 + 2 = 300, a round number.', '40 − 2 = 38 still to add.', '300 + 38 = 338.'], <NLine from={290} to={350} step={10} every={1} jumps={[{ from: 298, to: 300, text: '+2' }, { from: 300, to: 338, text: '+38' }]} />], 'Both give 338. Jumping to the next hundred first is often easier in your head, especially when a number is close to a round one. Adding the tens straight off is the method the written column follows, so it matters for later.', {
      notes: ['Compensation ("get to the round number first") is a genuinely useful mental strategy and rarely taught explicitly. Try it on 403 − 198 and watch how much easier it becomes.'],
    }),
    chk('st-chk', [
      ['415 + 40 = ?', '455'],
      ['862 − 300 = ?', '562'],
      ['508 + 7 = ?', '515'],
      ['280 + 30 = ?', '310', '8 tens + 3 tens = 11 tens, so a new hundred appears.'],
    ]),
  ],
  'tb2a-c2-add': [
    ex('a-col', 'Adding in columns', [
      ['Write the numbers in columns: *hundreds under hundreds, tens under tens, ones under ones*.', <Vert key="a" rows={['352', '134']} op="+" />],
      ['The columns are doing the sorting for us: each one adds only like to like.', <PV key="b" heads={HTO} digits={['3 + 1', '5 + 3', '2 + 4']} />],
      ['Add the *ones* first: 2 + 4 = 6.', <Vert key="c" rows={['352', '134']} op="+" ans="  6" hi={0} />],
      ['Then the *tens*: 5 + 3 = 8.', <Vert key="d" rows={['352', '134']} op="+" ans=" 86" hi={1} />],
      ['Then the *hundreds*: 3 + 1 = 4. So 352 + 134 = *486*.', <Vert key="e" rows={['352', '134']} op="+" ans="486" hi={2} />],
      ['*Estimate* first, every time: 350 + 130 is about 480. 486 is close. ✓', <Eq key="f">350 + 130 ≈ 480</Eq>],
    ], {
      notes: [
        'Estimating before computing should be as automatic as lining up the columns. It is the only thing that catches a misaligned digit.',
        'The second beat connects the written method to the expanded form. Keep that link visible rather than letting the columns become a ritual.',
      ],
      ask: ['Roughly how big will the answer be?', 'What is the tens column really adding?'],
    }),
    chk('a-chk', [
      ['421 + 365 = ?', '786'],
      ['603 + 52 = ?', '655', 'Line up 52 under the tens and ones, not under the hundreds.'],
      ['Estimate 486 + 212 before working it out.', 'About 500 + 200 = 700 (the exact answer is 698)'],
    ]),
  ],
  'tb2a-c2-addr': [
    ex('ar-ones', 'Renaming ones and tens', [
      ['A place can hold only *one digit*, 0 to 9. Anything more has to be traded.', <B10 key="a" o={14} size={0.7} />],
      ['248 + 136: ones 8 + 6 = *14*. Write 4, carry *1 ten*.', <Vert key="b" rows={['248', '136']} op="+" carry=" 1 " ans="  4" />],
      ['Tens: 4 + 3 + 1 = *8*. Hundreds: 2 + 1 = *3*. Answer *384*.', <Vert key="c" rows={['248', '136']} op="+" carry=" 1 " ans="384" />],
      ['Sometimes the *tens* make a hundred: 275 + 164. Ones: 9. Tens: 7 + 6 = *13 tens*.', <Vert key="d" rows={['275', '164']} op="+" carry="1  " ans=" 39" />],
      ['13 tens = 1 hundred and 3 tens. Write 3, carry 1 hundred. Hundreds: 2 + 1 + 1 = *4*. Answer *439*.', <Vert key="e" rows={['275', '164']} op="+" carry="1  " ans="439" />],
      ['Both can happen at once: 386 + 457: ones 13 → carry; tens 8 + 5 + 1 = 14 → carry; hundreds 3 + 4 + 1 = 8. *843*.', <Vert key="f" rows={['386', '457']} op="+" carry="11 " ans="843" />],
    ], {
      notes: [
        'It is the same trade every time, in every column: ten of these for one of those. Say it that way and children stop treating each case as a new rule.',
        'The carried digit is worth ten of its column, not one. Say "carry one ten" and "carry one hundred", never just "carry one".',
      ],
      ask: ['How much can a place hold?', 'What is the little 1 worth in this column?', 'Which columns will need renaming here?'],
    }),
    wk('ar-wk', 'Add with renaming', '567 + 285 = ?', [
      ['Estimate first: 570 + 290 is about 860.', 'Now we know what size answer to expect.'],
      ['Ones: 7 + 5 = 12. Write 2, carry 1 ten.', '', <Vert key="a" rows={['567', '285']} op="+" carry=" 1 " ans="  2" />],
      ['Tens: 6 + 8 + 1 = 15. Write 5, carry 1 hundred.', '', <Vert key="b" rows={['567', '285']} op="+" carry="11 " ans=" 52" />],
      ['Hundreds: 5 + 2 + 1 = 8.', '', <Vert key="c" rows={['567', '285']} op="+" carry="11 " ans="852" />],
      ['852, and the estimate was 860. ✓', 'Close enough to trust.'],
    ], '567 + 285 = 852'),
    wk('ar-wk2', 'A missing digit', '2 ? 6 + 148 = 424. What digit is missing?', [
      ['Ones: 6 + 8 = 14, so write 4 and carry 1 ten. The answer’s ones digit is 4 ✓', 'Start where the method starts.'],
      ['Tens: ? + 4 + 1 (carried) must end in 2.', 'The answer has 2 in the tens place.'],
      ['? + 5 = 12, so ? = 7. That carries 1 hundred.', '? + 5 cannot be 2, so it must be 12.'],
      ['Check the hundreds: 2 + 1 + 1 = 4 ✓, and 276 + 148 = 424 ✓', 'Always finish by checking the whole sum.'],
    ], 'The missing digit is 7.', undefined, {
      notes: [
        'Missing-digit problems force children to understand the method rather than execute it, and they are excellent preparation for algebra. The subtle step is realising ? + 5 must be 12, not 2.',
        'Let pairs try it before showing the reasoning. The discussion is the lesson.',
      ],
      ask: ['Which column can we work out first?', 'Why can ? + 5 not be 2?'],
    }),
    wo('ar-wo', 'Write only one digit in each place', [<Vert key="w" rows={['48', '36']} op="+" ans="714" />, 'wrote 14 in the ones and 7 in the tens'], [<Vert key="r" rows={['48', '36']} op="+" carry="1 " ans="84" />, 'write 4, carry 1 ten'], 'A place can hold only one digit. 14 ones is 1 ten and 4 ones, so the 1 is carried to the tens. And 714 fails the estimate: 50 + 40 is about 90, nowhere near 700.', {
      notes: ['Use the estimate to condemn the wrong answer rather than redoing the sum. That is the habit worth building.'],
    }),
    rem('ar-rem', 'Adding with renaming', [
      ['ones first', 'then tens, then hundreds'],
      ['one digit a place', '10 or more must be renamed.'],
      ['the same trade', 'Ten of these for one of those, every column.'],
      ['say it properly', '"Carry one ten", not "carry one".'],
      ['estimate', 'Round and add to check the size.'],
    ]),
    chk('ar-chk', [
      ['159 + 236 = ?', '395'],
      ['482 + 371 = ?', '853'],
      ['699 + 1 = ?', '700', 'Two trades: ten ones make a ten, ten tens make a hundred.'],
      ['Estimate 388 + 507, then work it out.', 'About 400 + 500 = 900; exactly 895'],
    ]),
  ],
  'tb2a-c2-sub': [
    ex('s-col', 'Subtracting in columns', [
      ['786 − 452. Line up the places, and build only the *top* number — we take from it.', <Vert key="a" rows={['786', '452']} op="−" />],
      ['Ones: 6 − 2 = 4. Tens: 8 − 5 = 3. Hundreds: 7 − 4 = 3.', <Vert key="b" rows={['786', '452']} op="−" ans="334" />],
      ['*Check* by adding: 334 + 452 = 786. ✓ The answer and what we took away must rebuild the start.', <Vert key="c" rows={['334', '452']} op="+" ans="786" />],
      ['And estimate: 790 − 450 is about 340. 334 is close. ✓', <Eq key="d" size={0.8}>790 − 450 ≈ 340</Eq>],
    ], {
      notes: ['Checking by addition should be part of every subtraction, not an optional extra. It is free, reliable, and it teaches the inverse relationship at the same time.'],
      ask: ['Which number gets built? Why only that one?', 'How can you check without asking me?'],
    }),
    chk('s-chk', [
      ['958 − 624 = ?', '334'],
      ['487 − 63 = ?', '424'],
      ['Check your answer to 487 − 63 by adding.', '424 + 63 = 487 ✓'],
    ]),
  ],
  'tb2a-c2-subr': [
    ex('sr-how', 'Renaming to subtract', [
      ['523 − 168. Ones: 3 − 8? Not enough ones — but there are ones hiding inside the tens.', <B10 key="a" h={5} t={2} o={3} size={0.7} />],
      ['*Rename 1 ten* as 10 ones: 523 becomes 5 hundreds, 1 ten, 13 ones. Still 523.', <Vert key="b" rows={['523', '168']} op="−" over={[' ', '1', '13']} strike=" xx" ans="  5" />],
      ['Tens: 1 − 6? Not enough again. *Rename 1 hundred* as 10 tens: 4 hundreds, 11 tens.', <Vert key="c" rows={['523', '168']} op="−" over={['4', '11', '13']} strike="xxx" ans=" 55" />],
      ['It is the *same trade both times*: one of the bigger place becomes ten of the smaller.', <Eq key="d" size={0.8}>1 ten = 10 ones · 1 hundred = 10 tens</Eq>],
      ['Hundreds: 4 − 1 = 3. Answer *355*.', <Vert key="e" rows={['523', '168']} op="−" over={['4', '11', '13']} strike="xxx" ans="355" />],
      ['Check: 355 + 168 = 523. ✓ Estimate: 520 − 170 is about 350. ✓', <Eq key="f">355 + 168 = 523 ✓</Eq>],
    ], {
      notes: [
        'Do it with base-ten blocks first, twice. A rod traded for ten cubes, then a flat traded for ten rods. The crossing out is a written record of those two trades and nothing more.',
        'Say repeatedly that 523 has not changed. Many children believe renaming makes the number smaller, which destroys their confidence in the method.',
      ],
      ask: ['Where can we find more ones?', 'Is 5 hundreds 1 ten 13 ones still 523?', 'What is the same about both trades?'],
    }),
    ex('sr-zero', 'Subtracting across zeros', [
      ['400 − 126. Ones: 0 − 6? And the tens are 0 too, so there is nothing next door to borrow from.', <Vert key="a" rows={['400', '126']} op="−" />],
      ['Go one place further: rename 1 hundred as 10 tens. Now 3 hundreds, 10 tens, 0 ones.', <Vert key="b" rows={['400', '126']} op="−" over={['3', '10', ' ']} strike="xx " />],
      ['Now there *are* tens to rename. 1 ten becomes 10 ones: 3 hundreds, *9 tens, 10 ones*.', <Vert key="c" rows={['400', '126']} op="−" over={['3', '9', '10']} strike="xxx" />],
      ['Now subtract: 10 − 6 = 4, 9 − 2 = 7, 3 − 1 = 2. Answer *274*.', <Vert key="d" rows={['400', '126']} op="−" over={['3', '9', '10']} strike="xxx" ans="274" />],
      ['A quicker way to see it: 400 is *39 tens and 10 ones*. Think of it that way and the renaming is already done.', <Eq key="e">400 = 390 + 10</Eq>],
      ['Check: 274 + 126 = 400 ✓. Estimate: 400 − 130 is about 270. ✓', <Eq key="f" size={0.8}>274 + 126 = 400 ✓</Eq>],
    ], {
      notes: [
        'Subtracting across zeros is the hardest written calculation in Primary 2. Expect to teach it more than once, and always with blocks available.',
        'The "39 tens and 10 ones" view is worth showing to the whole class even if only some adopt it; it removes the double renaming entirely.',
      ],
      ask: ['Why can we not rename a ten here?', 'Where must we go instead?', 'How many tens are there in 400?'],
    }),
    tw('sr-tw', 'Two ways to do 400 − 126', '400 − 126 = ?', ['Rename twice', ['No tens to borrow, so rename a hundred: 3 H, 10 T.', 'Now rename a ten: 3 H, 9 T, 10 O.', '10 − 6 = 4, 9 − 2 = 7, 3 − 1 = 2 → 274.'], <Vert rows={['400', '126']} op="−" over={['3', '9', '10']} strike="xxx" ans="274" />], ['Count on to find the gap', ['From 126 up to 130 is 4.', '130 up to 400 is 270.', '4 + 270 = 274.'], <NLine from={100} to={400} step={50} every={2} jumps={[{ from: 126, to: 130, text: '+4' }, { from: 130, to: 400, text: '+270' }]} />], 'Both give 274. Counting on avoids all the crossing out and is often quicker when one number is round — which is exactly when renaming is hardest. The written method always works, so learn it properly; but having two routes means you can check yourself.', {
      notes: ['Children who find renaming across zeros painful often become confident subtracters through the counting-on route. Teach both and let them choose, as long as they can do the written method when asked.'],
    }),
    wk('sr-wk', 'Subtract with renaming', '702 − 347 = ?', [
      ['Estimate: 700 − 350 is about 350.', 'Know the size before you start.'],
      ['Ones: 2 − 7? The tens are 0, so rename a hundred first: 6 hundreds 10 tens.', '', <Vert key="a" rows={['702', '347']} op="−" over={['6', '10', ' ']} strike="xx " />],
      ['Now rename a ten: 9 tens 12 ones.', '', <Vert key="b" rows={['702', '347']} op="−" over={['6', '9', '12']} strike="xxx" />],
      ['12 − 7 = 5, 9 − 4 = 5, 6 − 3 = 3.', '', <Vert key="c" rows={['702', '347']} op="−" over={['6', '9', '12']} strike="xxx" ans="355" />],
      ['Check: 355 + 347 = 702 ✓, and the estimate was 350. ✓', ''],
    ], '702 − 347 = 355'),
    wo('sr-wo', 'Smaller minus bigger is not allowed', [<Vert key="w" rows={['523', '168']} op="−" ans="445" />, 'took the smaller digit from the bigger in each column'], [<Vert key="r" rows={['523', '168']} op="−" over={['4', '11', '13']} strike="xxx" ans="355" />, 'rename, then top minus bottom'], 'In each column we must take the bottom digit from the top digit. If the top is smaller, rename first. The estimate condemns the wrong answer: 520 − 170 is about 350, not 445.', {
      notes: ['This is the most common error in the year. Train the class to check with the estimate rather than by redoing the calculation, which usually reproduces the same mistake.'],
    }),
    rem('sr-rem', 'Subtracting with renaming', [
      ['not enough?', 'Rename 1 from the next place on the left.'],
      ['same number', '523 = 4 H 11 T 13 O. Nothing is lost.'],
      ['zeros', 'Rename across: 400 = 3 H 9 T 10 O.'],
      ['never swap', 'Always top minus bottom.'],
      ['check', 'Add the answer to the number taken away.'],
      ['estimate', 'Round first to know the size.'],
    ]),
    chk('sr-chk', [
      ['634 − 278 = ?', '356'],
      ['500 − 163 = ?', '337'],
      ['812 − 405 = ?', '407'],
      ['How many tens are there in 600?', '60', 'Useful when renaming across zeros.'],
      ['Kai wrote 703 − 258 = 555. Use an estimate to show it must be wrong.', '700 − 260 is about 440, nowhere near 555. (The answer is 445.)'],
    ]),
  ],
  'tb2a-c2-word': [
    ex('w-bars', 'Bar models for word problems', [
      ['*Part-whole*: two parts make a whole. Find the whole: add. Find a part: subtract.', <BarModel key="a" rows={[{ parts: [{ v: 245, label: '245' }, { v: 180, label: '?', tone: 1 }] }]} total={{ v: 425 }} />],
      ['*Comparison*: two bars, starting level. The difference is the extra bit of the longer bar.', <BarModel key="b" rows={[{ name: 'A', parts: [{ v: 300, label: '300' }, { v: 120, label: '?', tone: 1 }] }, { name: 'B', parts: [{ v: 300, label: '300' }] }]} />],
      ['Deciding which picture to draw is the real work. Ask: are the two numbers *parts of one thing*, or *two separate things being compared*?', <Row key="c"><Cap>one whole, two parts</Cap><Cap>two things, one gap</Cap></Row>],
      ['*More than*: "B has 120 more than A" → B = A + 120. *Fewer than*: "B has 120 fewer" → B = A − 120.', <Table key="d" head={['words', 'do']} rows={[['more than', 'add to the smaller'], ['fewer / less than', 'subtract from the greater'], ['how many more', 'subtract']]} />],
      ['But draw before you decide. "How many more" and "has 9 more than" both say "more" and need different operations.', <Word key="e" colour={RED}>draw first, decide second</Word>],
      ['Then write the number sentence, work it out, write the answer as a sentence, and check it against the story.', <Eq key="f">245 + 180 = 425</Eq>],
    ], {
      notes: [
        'The order read → draw → decide → calculate → check is the whole method, and the order matters. Children who decide before drawing are guessing from key words.',
        'Spend a lesson drawing bars only, with no arithmetic at all. It feels slow and it pays off for years.',
      ],
      ask: ['Are these parts of one thing, or two things compared?', 'Which bar is longer? Draw it first.', 'Does your answer make sense in the story?'],
    }),
    wk('w-wk1', 'Two steps', 'A library had 563 books. It bought 128 more, then lent out 245. How many books are left?', [
      ['Two things happen, so there are two steps. Draw the first.', 'Do not try to do it in one sum.', <BarModel key="a" rows={[{ parts: [{ v: 563, label: '563' }, { v: 128, label: '128', tone: 1 }] }]} total={{ v: '?' }} />],
      ['563 + 128 = 691', 'Step 1: books after buying.'],
      ['691 − 245 = 446', 'Step 2: take away the books lent out.'],
      ['446 books. Sensible? Fewer than 691 and more than 563 − 245. ✓', 'Check the size of the answer.'],
    ], '446 books are left.'),
    wk('w-wk2', 'Comparison', 'Farm A has 386 hens. Farm B has 149 fewer hens than Farm A. How many hens are there altogether?', [
      ['Draw Farm A first, then Farm B as shorter by 149.', '"Fewer than" makes the second bar shorter.', <BarModel key="a" rows={[{ name: 'A', parts: [{ v: 386, label: '386' }] }, { name: 'B', parts: [{ v: 237, label: '?' }, { v: 149, label: '149 fewer', tone: 3 }] }]} />],
      ['386 − 149 = 237', 'Farm B has 237 hens.'],
      ['The question asks for *altogether*, so there is a second step: 386 + 237 = 623.', 'Read the question again before stopping.'],
      ['623 hens. Sensible? More than either farm alone. ✓', ''],
    ], 'There are 623 hens altogether.', undefined, {
      notes: ['Many children stop at 237 because they have done a calculation. Underline what the question actually asks for before any arithmetic begins.'],
      ask: ['What has the question asked for?', 'Have we finished, or is there another step?'],
    }),
    wk('w-wk3', 'Working backwards', 'A shop sold 148 cups and has 236 left. Then a delivery of 120 arrives. How many cups did the shop start with, and how many has it now?', [
      ['To find the start, both parts are known: sold and left.', 'Missing whole, so add.', <BarModel key="a" rows={[{ parts: [{ v: 148, label: 'sold 148' }, { v: 236, label: 'left 236', tone: 1 }] }]} total={{ v: '?' }} />],
      ['148 + 236 = 384, so the shop started with 384 cups.', 'Nothing to do with the delivery yet.'],
      ['Now: it has 236, and 120 arrive. 236 + 120 = 356.', 'Careful — the delivery is added to what is *left*, not to the start.'],
      ['Started with 384; has 356 now.', 'Two questions, two answers. Answer both.'],
    ], 'The shop started with 384 cups and now has 356.', undefined, {
      notes: [
        'This problem has a deliberate trap: the delivery must be added to 236, not to 384. Reading carefully is the skill being tested.',
        'Questions with two parts are common in examinations and children regularly answer only the first.',
      ],
      ask: ['Which number does the delivery add to?', 'How many questions are being asked here?'],
    }),
    rem('w-rem', 'Word problems', [
      ['read, then draw', 'Draw the bars before choosing an operation.'],
      ['part-whole', 'Missing whole: add. Missing part: subtract.'],
      ['comparison', 'The gap between two bars: subtract.'],
      ['two steps', 'Check whether the question needs a second step.'],
      ['answer it all', 'Some questions ask two things.'],
      ['check', 'Put the answer back in the story.'],
    ]),
    chk('w-chk', [
      ['Maya has 275 beads. Theo has 90 more. How many does Theo have?', '365'],
      ['A shop sold 418 cups on Monday and 352 on Tuesday. How many fewer on Tuesday?', '66'],
      ['A tank had 650 litres. 180 litres were used and then 95 litres added. How much is in it now?', '565 litres', 'Two steps: 650 − 180 = 470, then 470 + 95 = 565.'],
      ['Nurul gave away 128 stickers and has 245 left. How many did she start with?', '373 stickers', 'Both parts known, so add.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 3: length
  'tb2a-c3-metres': [
    ex('m-what', 'Metres', [
      ['Centimetres are good for short things. For long things like a room or a rope, we would need hundreds of them.', <Word key="a">how long is the corridor in cm?</Word>],
      ['So we use a bigger unit: the *metre (m)*. One metre is 100 of those centimetres bundled together.', <Eq key="b">1 m = 100 cm</Eq>],
      ['A metre is about one big step for an adult, or roughly the height of a classroom door handle.', <Word key="c" colour={BLUE}>metre: m</Word>],
      ['We measure in metres with a *metre rule* or a *measuring tape*, which is just a long row of centimetres.', <svg key="d" viewBox="0 0 400 60" style={{ width: '20em' }}><rect x={0} y={10} width={400} height={40} fill="#fff3c4" stroke="#1d2238" strokeWidth={2} />{[...Array(11)].map((_, i) => <line key={i} x1={i * 40} y1={10} x2={i * 40} y2={i % 5 ? 24 : 34} stroke="#1d2238" strokeWidth={2} />)}<text x={200} y={45} fontSize={14} textAnchor="middle" fontWeight={700}>1 metre</text></svg>],
      ['Choose the unit that gives a sensible number: a pencil is 15 cm (not 0.15 m), a bus is 12 m (not 1200 cm).', <Table key="e" head={['cm', 'm']} rows={[['pencil, book, eraser', 'room, bus, swimming pool']]} />],
      ['Choosing well is a real skill: an answer in the wrong unit is hard to picture, even when the number is right.', <Row key="f"><Cap>1200 cm?</Cap><Cap>12 m ✓</Cap></Row>],
    ], {
      notes: [
        'Have the class estimate the room in metres before measuring, then measure. The gap between guess and reality is what builds a feel for the unit.',
        'Unit choice is worth teaching explicitly. Give lengths in silly units (a corridor in centimetres, a pencil in metres) and ask what is wrong.',
      ],
      ask: ['Would you use cm or m for this? Why?', 'How many big steps across the classroom? Now measure.'],
    }),
    chk('m-chk', [
      ['How many cm are in 1 m?', '100'],
      ['Would you measure a corridor in cm or m?', 'm'],
      ['Which is longer, 1 m or 90 cm?', '1 m', '1 m = 100 cm.'],
      ['A book is said to be 2 m long. Why is that unlikely?', '2 m is as tall as a door. A book is about 25 cm.'],
    ]),
  ],
  'tb2a-c3-compare': [
    ex('mc-how', 'Comparing lengths in metres', [
      ['Compare lengths in the *same unit*: 12 m is longer than 9 m.', <Eq key="a">12 m &gt; 9 m</Eq>],
      ['Different units? Change one first. 1 m against 90 cm: 1 m is 100 cm, so the metre wins.', <Eq key="b" size={0.8}>1 m = 100 cm &gt; 90 cm</Eq>],
      ['Order from the longest by putting the numbers in order, once the units match.', <Table key="c" head={['object', 'length']} rows={[['bus', '12 m'], ['pool', '25 m'], ['van', '5 m']]} />],
      ['How much longer? Subtract: 25 m − 12 m = *13 m*. Draw the bars if it is not obvious.', <BarModel key="d" rows={[{ name: 'pool', parts: [{ v: 12, label: '12 m' }, { v: 13, label: '?', tone: 1 }] }, { name: 'bus', parts: [{ v: 12, label: '12 m' }] }]} />],
      ['And how long altogether? Add: 25 m + 12 m = 37 m. Different question, different operation.', <Eq key="e">25 + 12 = 37 m</Eq>],
    ], {
      notes: ['The unit conversion step is where marks are lost. Make "same unit first" a rule said aloud before every comparison.'],
      ask: ['Are the units the same? What must we do first?', 'How much longer, or how long altogether? Which is asked?'],
    }),
    chk('mc-chk', [
      ['Order from the shortest: 30 m, 13 m, 31 m', '13 m, 30 m, 31 m'],
      ['A rope is 45 m. Another is 28 m. How much longer is the first?', '17 m'],
      ['Which is longer, 3 m or 250 cm?', '3 m', '3 m = 300 cm.'],
    ]),
  ],
  'tb2a-c3-word': [
    wk('lw-wk', 'Length word problem', 'Aisha cut 36 m of ribbon into two pieces. One piece is 19 m long. How long is the other piece?', [
      ['36 m is the whole; 19 m is one part. Draw it.', 'Part-whole: find the other part.', <BarModel key="a" rows={[{ parts: [{ v: 19, label: '19 m' }, { v: 17, label: '?', tone: 1 }] }]} total={{ v: '36 m' }} />],
      ['Missing part, so subtract: 36 − 19.', 'The bar tells us which operation.'],
      ['= 17', 'Rename: 2 tens 16 ones − 1 ten 9 ones.'],
      ['17 m. Check: 19 + 17 = 36 ✓', 'And 17 m is less than 36 m, as a part must be.'],
    ], 'The other piece is 17 m long.'),
    wk('lw-wk2', 'Three pieces', 'A plank 85 cm long is cut into three pieces. Two of them are 24 cm and 31 cm. How long is the third?', [
      ['Draw the whole plank with three parts, two of them known.', 'Three parts, same picture.', <BarModel key="a" rows={[{ parts: [{ v: 24, label: '24' }, { v: 31, label: '31', tone: 1 }, { v: 30, label: '?', tone: 2 }] }]} total={{ v: 85 }} unit="cm" />],
      ['Add the two known parts: 24 + 31 = 55 cm.', 'Combine what we know first.'],
      ['Subtract from the whole: 85 − 55 = 30 cm.', 'Missing part, so subtract.'],
      ['30 cm. Check: 24 + 31 + 30 = 85 ✓', 'All three parts must rebuild the whole.'],
    ], 'The third piece is 30 cm long.', undefined, {
      notes: ['Three-part bar models are a small but real step up. The method is unchanged: total the known parts, then subtract from the whole.'],
      ask: ['How many parts are there?', 'What do we know, and what is missing?'],
    }),
    chk('lw-chk', [
      ['A pole is 8 m. Another is 5 m longer. How long is it?', '13 m'],
      ['Faris ran 85 m, then 60 m more. How far did he run?', '145 m'],
      ['A 60 cm ribbon is cut into two pieces. One is 22 cm. How long is the other?', '38 cm'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 4: multiplication and division
  'tb2a-c4-mult': [
    ex('mu-what', 'Multiplication', [
      ['*Multiplication* is a quick way to add *equal groups*.', <Groups key="a" g={4} each={3} />],
      ['4 groups of 3 = 3 + 3 + 3 + 3 = 12. We write *4 × 3 = 12*.', <Eq key="b">4 × 3 = 12</Eq>],
      ['In 4 × 3 = 12: 4 is the *number of groups*, 3 is the *number in each group*, 12 is the *product*.', <Table key="c" head={['groups', 'in each', 'product']} rows={[[4, 3, 12]]} />],
      ['An *array* is equal rows. 4 rows of 3 is 4 × 3; read it as 3 columns of 4 and it is 3 × 4. Both are 12.', <Arr key="d" r={4} c={3} />],
      ['So *4 × 3 = 3 × 4*. We may multiply in any order, which halves the number of facts to learn.', <Row key="e"><Arr r={4} c={3} size={0.7} /><Arr r={3} c={4} size={0.7} /></Row>],
      ['But the two still describe different things: 4 bags of 3 apples is not the same shopping as 3 bags of 4.', <Row key="f"><Groups g={4} each={3} size={0.6} /><Groups g={3} each={4} size={0.6} colour={BLUE} /></Row>],
    ], {
      notes: [
        'Hold both ideas at once: the answers are equal, the situations are not. This matters for rate and ratio work later, where "3 lots of 5 litres" and "5 lots of 3 litres" are genuinely different.',
        'Use the array as the main picture from now on. It makes commutativity visible and it becomes area in Primary 3.',
      ],
      ask: ['How many groups? How many in each?', 'What happens if we turn the array?', 'Are these two stories the same?'],
    }),
    wo('mu-wo', 'Equal groups only', ['3 + 4 + 5 = 3 × 4', <Row key="w"><Dots n={3} cols={5} /><Dots n={4} cols={5} /><Dots n={5} cols={5} /></Row>], ['4 + 4 + 4 = 3 × 4', <Groups key="r" g={3} each={4} />], 'Repeated addition becomes multiplication only when every group is the same size. Unequal groups must simply be added.', {
      notes: ['Give a mixed set of pictures and ask which can be written as a multiplication. Deciding is the skill, not computing.'],
    }),
    chk('mu-chk', [
      ['Write 5 + 5 + 5 as a multiplication.', '3 × 5 = 15'],
      ['2 rows of 6 chairs. How many chairs?', '12', '2 × 6 = 12.'],
      ['Is 7 × 2 the same as 2 × 7?', 'Yes, both are 14 — though they describe different pictures.'],
      ['Can 2 + 3 + 3 be written as a multiplication?', 'No. The groups are not all equal.'],
    ]),
  ],
  'tb2a-c4-div': [
    ex('dv-what', 'Division', [
      ['*Division* splits a total into *equal groups*.', <Dots key="a" n={12} cols={6} />],
      ['It answers two different questions: *how many in each group* (sharing) or *how many groups* (grouping).', <Row key="b"><Groups g={3} each={4} size={0.7} /><Groups g={4} each={3} size={0.7} /></Row>],
      ['12 ÷ 3 = 4 is read "12 divided by 3 equals 4". The total always comes first.', <Eq key="c">12 ÷ 3 = 4</Eq>],
      ['Every division has a multiplication partner: 12 ÷ 3 = 4 because *3 × 4 = 12*.', <Eq key="d">3 × 4 = 12</Eq>],
      ['So the quickest way to divide is to *ask a multiplication question*: what times 3 makes 12?', <Word key="e" colour={BLUE}>3 × ? = 12</Word>],
      ['And unlike multiplication, division *cannot* be turned round: 12 ÷ 3 and 3 ÷ 12 are not the same at all.', <Word key="f" colour={RED}>÷ never swaps</Word>],
    ], {
      notes: [
        'Reading divisions as missing-number multiplications converts the whole topic into facts the class already has. Establish it as the default.',
        'Name the limit on commutativity at the same time as teaching it for multiplication, or children will apply it everywhere.',
      ],
      ask: ['What times 3 makes 12?', 'Is this sharing or grouping?', 'Can we turn a division round?'],
    }),
    chk('dv-chk', [
      ['15 ÷ 5 = ?', '3', '5 × 3 = 15.'],
      ['What multiplication helps with 20 ÷ 4?', '4 × 5 = 20'],
      ['Is 10 ÷ 2 the same as 2 ÷ 10?', 'No. Division cannot be turned round.'],
    ]),
  ],
  'tb2a-c4-share': [
    ex('sh-how', 'Sharing equally', [
      ['18 cherries are shared equally among 3 friends. How many does each get? Nobody knows yet.', <Dots key="a" n={18} cols={9} />],
      ['So *deal them out*, one at a time, round and round, until all are given. Going in turns is what keeps it fair.', <Groups key="b" g={3} each={6} />],
      ['Each friend gets *6*. 18 ÷ 3 = 6.', <Eq key="c">18 ÷ 3 = 6</Eq>],
      ['We knew the *number of groups* (3) and found *how many in each*. That is sharing.', <Table key="d" head={['total', 'groups', 'each']} rows={[[18, 3, '?']]} />],
      ['Dealing one at a time is slow. Once you know your tables, ask instead: 3 × what = 18?', <Eq key="e" size={0.8}>3 × 6 = 18</Eq>],
      ['Or deal in bigger handfuls: give everyone 5 first (that uses 15), then share the last 3. Faster, same answer.', <Groups key="f" g={3} each={6} size={0.7} />],
    ], {
      notes: [
        'Dealing in chunks ("give everyone 5 first") is the seed of long division, and worth showing even though no one needs it yet.',
        'Children should move from dealing to recall over the year. Name where each child is rather than insisting everyone recalls at once.',
      ],
      ask: ['Why does dealing in turns keep it fair?', 'Could we deal more than one at a time?'],
    }),
    chk('sh-chk', [
      ['20 stickers are shared equally among 4 children. How many does each get?', '5'],
      ['10 ÷ 2 = ?', '5'],
      ['What multiplication would check 20 ÷ 4 = 5?', '4 × 5 = 20'],
    ]),
  ],
  'tb2a-c4-group': [
    ex('gr-how', 'Grouping equally', [
      ['18 cherries are put into bowls of 6. How many bowls? This time we know the *group size*.', <Dots key="a" n={18} cols={9} />],
      ['Make groups of 6 until none are left, counting the groups as you fill them.', <Groups key="b" g={3} each={6} />],
      ['There are *3* bowls. 18 ÷ 6 = 3.', <Eq key="c">18 ÷ 6 = 3</Eq>],
      ['We knew *how many in each group* (6) and found *the number of groups*. That is grouping.', <Table key="d" head={['total', 'each', 'groups']} rows={[[18, 6, '?']]} />],
      ['Grouping can be done by skip counting: how many sixes in 18? 6, 12, 18 — three of them.', <NLine key="e" from={0} to={18} step={6} every={1} jumps={[{ from: 0, to: 6 }, { from: 6, to: 12 }, { from: 12, to: 18 }]} />],
      ['Sharing and grouping look the same on paper. Read the question to tell which is which.', <Row key="f"><Eq size={0.8}>18 ÷ 3 = 6</Eq><Eq size={0.8}>18 ÷ 6 = 3</Eq></Row>],
    ], {
      notes: ['Act out both with the same 18 counters in one lesson. One total, two stories, two different divisions — that contrast is the lesson.'],
      ask: ['Do we know the number of groups or the size of each?', 'Which of the two divisions is this?'],
    }),
    chk('gr-chk', [
      ['24 children make teams of 4. How many teams?', '6'],
      ['30 ÷ 10 = ?', '3'],
      ['Is "24 cakes into boxes of 6" sharing or grouping?', 'grouping — we know the box size, not the number of boxes'],
    ]),
  ],
  'tb2a-c4-muldiv': [
    ex('md-fam', 'Multiplication and division together', [
      ['One array gives *four facts*, because it can be read four ways.', <Arr key="a" r={3} c={5} />],
      ['3 × 5 = 15 and 5 × 3 = 15.', <Eq key="b">3 × 5 = 15 · 5 × 3 = 15</Eq>],
      ['15 ÷ 3 = 5 and 15 ÷ 5 = 3. The total leads in both divisions.', <Eq key="c">15 ÷ 3 = 5 · 15 ÷ 5 = 3</Eq>],
      ['So three numbers give four facts. Learn one and you own all four.', <Table key="d" head={['×', '÷']} rows={[['3 × 5 = 15', '15 ÷ 3 = 5'], ['5 × 3 = 15', '15 ÷ 5 = 3']]} />],
      ['Use a multiplication fact to find a division: 24 ÷ 4 = ? Think 4 × 6 = 24, so the answer is 6.', <Eq key="e">4 × ? = 24</Eq>],
      ['And use multiplication to *check*: 6 × 4 = 24 ✓. Multiplying undoes dividing.', <Eq key="f" size={0.8}>6 × 4 = 24 ✓</Eq>],
    ], {
      notes: ['Fact families cut the memory load by three quarters and give a built-in checking method. Both points are worth saying to the class explicitly.'],
      ask: ['What four facts does this array give?', 'Which multiplication would check this division?'],
    }),
    rem('md-rem', '× and ÷', [
      ['×', 'equal groups put together'],
      ['÷', 'a total split into equal groups'],
      ['family', 'one array: two × facts and two ÷ facts', <Arr key="a" r={2} c={4} size={0.6} />],
      ['total first', 'In a division, the total leads.'],
      ['check', 'Multiply the answer back.'],
    ]),
    chk('md-chk', [
      ['Write the family of facts for 2, 7, 14.', '2 × 7 = 14, 7 × 2 = 14, 14 ÷ 2 = 7, 14 ÷ 7 = 2'],
      ['5 × 4 = 20. What is 20 ÷ 5?', '4'],
      ['Which number must come first in 18 ÷ 3?', '18, the total'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 5: multiplication tables of 2, 5 and 10
  'tb2a-c5-count': [
    ex('sc-how', 'Skip counting to multiply', [
      ['Skip counting is counting in equal jumps: in 2s, 5s or 10s. Every jump the same size.', <NLine key="a" from={0} to={20} step={1} every={2} jumps={[0, 2, 4, 6, 8].map((v) => ({ from: v, to: v + 2 }))} />],
      ['3 × 5: count three 5s: 5, 10, *15*. Keep count of the jumps as well as the total.', <NLine key="b" from={0} to={20} every={5} jumps={[0, 5, 10].map((v) => ({ from: v, to: v + 5, text: '+5' }))} />],
      ['6 × 10: count six 10s: 10, 20, 30, 40, 50, *60*.', <B10 key="c" t={6} size={0.8} />],
      ['Two numbers to hold at once: *how far* you have got, and *how many jumps* you have made. That is the hard part.', <Row key="d"><Cap>total: 15</Cap><Cap>jumps: 3</Cap></Row>],
      ['Skip counting is a safety net, not the destination. Knowing the fact outright is always quicker.', <Eq key="e">3 × 5 = 15</Eq>],
    ], {
      notes: ['Children who can skip count but lose track of the number of jumps have the harder half of the problem. Practise asking "and how many fives was that?" every time.'],
      ask: ['How many jumps have you made?', 'What is the total so far?'],
    }),
    chk('sc-chk', [
      ['Count in 5s to find 4 × 5.', '20'],
      ['Count in 2s to find 7 × 2.', '14'],
      ['You count 10, 20, 30, 40. How many tens was that?', '4 tens'],
    ]),
  ],
  'tb2a-c5-t2': T2.table,
  'tb2a-c5-more2': T2.more,
  'tb2a-c5-double': [
    ex('db-what', 'Doubling', [
      ['To *double* a number is to add it to itself, or multiply it by 2.', <Row key="a"><Dots n={4} cols={4} /><Dots n={4} cols={4} colour={BLUE} /></Row>],
      ['Double 4 = 4 + 4 = 4 × 2 = *8*. Three ways to say the same thing.', <Eq key="b">4 + 4 = 4 × 2 = 8</Eq>],
      ['Double a 2-digit number by *splitting it*: double 23 = double 20 + double 3 = 40 + 6 = *46*.', <Bond key="c" whole={23} a={20} b={3} />],
      ['That works because doubling each part doubles the whole. Try double 34: 60 + 8 = 68.', <Bond key="d" whole={34} a={30} b={4} />],
      ['Careful when the ones double past 10: double 27 = 40 + 14 = *54*, not 414.', <Eq key="e">double 27 = 40 + 14 = 54</Eq>],
      ['*Half* is the opposite of double: half of 8 is 4, because double 4 is 8. One fact, two uses.', <Eq key="f">8 ÷ 2 = 4</Eq>],
    ], {
      notes: [
        'Splitting and doubling each part is the distributive law in friendly clothes, and it is the mental method adults actually use.',
        'Double 27 is the case to dwell on. The 14 must be added properly, not written alongside the 40.',
      ],
      ask: ['How would you split this number before doubling?', 'What goes wrong if the ones double past 10?', 'If double 9 is 18, what is half of 18?'],
    }),
    chk('db-chk', [
      ['Double 9 = ?', '18'],
      ['Double 35 = ?', '70', 'Double 30 = 60, double 5 = 10, so 70.'],
      ['Half of 16 = ?', '8'],
      ['Double 46 = ?', '92', 'Double 40 = 80, double 6 = 12, so 92.'],
    ]),
  ],
  'tb2a-c5-md2': T2.md,
  'tb2a-c5-t5': T5.table,
  'tb2a-c5-more5': T5.more,
  'tb2a-c5-md5': T5.md,
  'tb2a-c5-t10': T10.table,
  'tb2a-c5-more10': T10.more,
  'tb2a-c5-md10': T10.md,

  // ---------------------------------------------------------------- Ch 6: mass
  'tb2a-c6-mass': [
    ex('ms-what', 'What is mass?', [
      ['*Mass* is how much stuff there is in something — in everyday words, how heavy it is.', <Row key="a"><Sprite name="melon" size={5} /><Sprite name="cherry" size={3} /></Row>],
      ['Hold two things, one in each hand. The one that pulls your hand down more is *heavier*; the other is *lighter*.', <Row key="b"><Word>heavier</Word><Word colour={BLUE}>lighter</Word></Row>],
      ['Hands are not reliable for things that are close, so we use a *balance*: the heavier side goes *down*.', <svg key="c" viewBox="0 0 240 140" style={{ width: '16em' }}><polygon points="120,130 105,60 135,60" fill="#c9cfe0" stroke="#1d2238" strokeWidth={2} /><line x1={40} y1={45} x2={200} y2={75} stroke="#1d2238" strokeWidth={5} /><rect x={20} y={20} width={44} height={26} fill={GREEN} /><text x={42} y={36} fontSize={12} fill="#fff" textAnchor="middle" fontWeight={700}>melon</text><circle cx={198} cy={66} r={9} fill={RED} /></svg>],
      ['When both sides are level, the masses are *equal* — even if the two things look nothing alike.', <Eq key="d">balance level → same mass</Eq>],
      ['Bigger is not always heavier: a big balloon is lighter than a small stone.', <Row key="e"><Sprite name="balloon" size={5} /><Sprite name="egg" size={3} /></Row>],
      ['So mass has to be *measured*, not guessed from the look of a thing.', <Word key="f" colour={RED}>size does not tell you mass</Word>],
    ], {
      notes: [
        'The balloon-and-stone comparison is the key one: children equate size with mass, and the misconception is stubborn. Let them hold both.',
        'A balance compares, it does not measure. That distinction leads naturally into needing kilograms.',
      ],
      ask: ['Which side will go down? Why?', 'Is the bigger one always heavier?', 'How could we be sure, not just guess?'],
    }),
    chk('ms-chk', [
      ['On a balance, which side goes down?', 'the heavier side'],
      ['Is a bigger object always heavier?', 'No. A balloon is big but light.'],
      ['The balance is level. What does that tell us?', 'The two masses are equal.'],
    ]),
  ],
  'tb2a-c6-kg': [
    ex('kg-what', 'Kilograms', [
      ['A balance only tells us *which* is heavier. To say *how* heavy, we need a unit: the *kilogram (kg)*.', <Word key="a">kilogram: kg</Word>],
      ['Hold a 1 kg bag. A bag of rice is often 5 kg; a 1-litre bottle of water is about 1 kg.', <Table key="b" head={['thing', 'about']} rows={[['bottle of water', '1 kg'], ['bag of rice', '5 kg'], ['child', '25 kg']]} />],
      ['A *weighing scale* shows mass with a pointer. Find out what each mark is worth before reading it.', <Dial key="c" value={3} max={5} unit="kg" />],
      ['Read the number the pointer points to: *3 kg*.', <Dial key="d" value={3} max={5} unit="kg" sprite="pumpkin" />],
      ['Use kg for heavier things: a watermelon, a child, a suitcase. A feather in kilograms would be a silly number.', <Row key="e"><Cap>watermelon: 3 kg</Cap><Cap>feather: not in kg!</Cap></Row>],
      ['Estimating first is worth the few seconds: if the scale reads 30 kg for a melon, something has gone wrong.', <Word key="f" colour={BLUE}>guess, then read</Word>],
    ], {
      notes: [
        'Pass round a 1 kg mass so the unit has a feel to it. A unit nobody has held is just a word.',
        'Estimating before reading the scale catches misread dials, which is the commonest error here.',
      ],
      ask: ['Roughly how heavy do you think this is?', 'What is each mark on this scale worth?'],
    }),
    chk('kg-chk', [
      ['What does the scale show?', '4 kg', undefined, <Dial key="a" value={4} max={5} unit="kg" />],
      ['Would you weigh a dog in kg or g?', 'kg'],
      ['A melon is said to be 30 kg. Why is that unlikely?', 'That is heavier than a small child. A melon is about 3 kg.'],
    ]),
  ],
  'tb2a-c6-g': [
    ex('g-what', 'Grams', [
      ['Light things need a smaller unit: *grams (g)*. A paper clip is about 1 g; an apple is about 150 g.', <Word key="a">gram: g</Word>],
      ['*1 kg = 1000 g*, in the same way that 1 m = 100 cm: a big unit made of many small ones.', <Eq key="b">1 kg = 1000 g</Eq>],
      ['Read a gram scale carefully: first find what *each small mark* stands for. Here each mark is 10 g.', <Dial key="c" value={350} max={500} unit="g" />],
      ['Work it out by counting the marks between two numbers, then dividing. Do not assume each mark is 1.', <Eq key="d" size={0.8}>100 g over 10 marks → 10 g each</Eq>],
      ['Count from the last big number: 300 g, then 5 marks of 10 g → *350 g*.', <Dial key="e" value={350} max={500} unit="g" sprite="apple" />],
      ['Choose the unit that gives a sensible number: 150 g for an apple, not 0.15 kg.', <Table key="f" head={['g', 'kg']} rows={[['apple, letter, pencil', 'melon, child, suitcase']]} />],
    ], {
      notes: [
        'Working out the value of a mark should be taught as a procedure in its own right: count the marks between two labelled numbers, then divide. It transfers to rulers, jugs, thermometers and graph axes.',
      ],
      ask: ['How many marks between these two numbers?', 'So what is one mark worth?'],
    }),
    wo('g-wo', 'Find what each mark is worth', ['pointer 5 marks after 300: 305 g', <Dial key="w" value={350} max={500} unit="g" />], ['each mark is 10 g: 350 g', <Dial key="r" value={350} max={500} unit="g" />], 'Marks are not always worth 1. Count how many marks lie between two numbered points, then share the difference between them to find the value of each.', {
      notes: ['The same error appears on rulers, measuring jugs and graph axes. Name it once here and refer back to it every time a scale appears.'],
    }),
    chk('g-chk', [
      ['How many grams in 1 kg?', '1000'],
      ['Would you weigh a strawberry in g or kg?', 'g'],
      ['There are 5 marks between 200 g and 250 g. What is each mark worth?', '10 g', '50 g shared between 5 marks.'],
    ]),
  ],
  'tb2a-c6-compare': [
    ex('mc2-how', 'Comparing masses', [
      ['Compare masses in the *same unit*: 450 g is heavier than 300 g.', <Eq key="a">450 g &gt; 300 g</Eq>],
      ['Different units? Change one first: 1 kg against 800 g — 1 kg is 1000 g, so the kilogram wins.', <Eq key="b" size={0.8}>1 kg = 1000 g &gt; 800 g</Eq>],
      ['How much heavier? Subtract: 450 − 300 = *150 g*.', <Eq key="c">450 − 300 = 150 g</Eq>],
      ['Order from the lightest by putting the numbers in order once the units match.', <Table key="d" head={['item', 'mass']} rows={[['book', '400 g'], ['orange', '250 g'], ['egg', '90 g']]} />],
      ['Draw the bars when "how much heavier" is not obvious. The same picture works for mass as for length.', <BarModel key="e" rows={[{ name: 'book', parts: [{ v: 250, label: '250' }, { v: 150, label: '?', tone: 1 }] }, { name: 'orange', parts: [{ v: 250, label: '250' }] }]} unit="g" />],
    ], {
      notes: ['Bar models work for every measure, and showing them again here (after length) makes the point that the picture is general, not a trick for one topic.'],
      ask: ['Are the units the same?', 'How much heavier, exactly?'],
    }),
    chk('mc2-chk', [
      ['Which is heavier, 8 kg or 6 kg?', '8 kg'],
      ['A box is 15 kg. A bag is 9 kg. How much lighter is the bag?', '6 kg'],
      ['Which is heavier, 1 kg or 900 g?', '1 kg', '1 kg = 1000 g.'],
    ]),
  ],
  'tb2a-c6-wordas': [
    wk('mw-wk', 'Mass: add and subtract', 'A bag of flour is 750 g. Nurul uses 280 g. How much flour is left?', [
      ['750 g is the whole; 280 g is used. Draw it.', '"Uses" means take away.', <BarModel key="a" rows={[{ parts: [{ v: 280, label: 'used 280' }, { v: 470, label: '?', tone: 1 }] }]} total={{ v: 750 }} unit="g" />],
      ['750 − 280', 'Missing part, so subtract.'],
      ['= 470', 'Rename 1 hundred: 6 hundreds 15 tens − 2 hundreds 8 tens.'],
      ['470 g. Check: 470 + 280 = 750 ✓', 'And less than 750 g, as it must be.'],
    ], '470 g of flour is left.'),
    wk('mw-wk2', 'The box and what is in it', 'A box of biscuits has a mass of 940 g. The empty box is 160 g. Nurul eats 300 g of biscuits. What mass of biscuits is left?', [
      ['First find the biscuits: 940 − 160 = 780 g.', 'The total includes the box, which is not biscuit.', <BarModel key="a" rows={[{ parts: [{ v: 160, label: 'box 160' }, { v: 780, label: 'biscuits ?', tone: 1 }] }]} total={{ v: 940 }} unit="g" />],
      ['Then take away what was eaten: 780 − 300 = 480 g.', 'Two steps, in this order.'],
      ['480 g of biscuits are left.', 'Check: 480 + 300 + 160 = 940 ✓'],
    ], '480 g of biscuits are left.', undefined, {
      notes: ['Mass problems involving a container are a standard examination type and the box is easy to forget. Draw it as a part of the bar so it cannot be overlooked.'],
      ask: ['Does the 940 g include the box?', 'Which must we work out first?'],
    }),
    chk('mw-chk', [
      ['A melon is 2 kg and a pineapple is 3 kg. What is their total mass?', '5 kg'],
      ['A box of 600 g holds a toy. The empty box is 150 g. What is the mass of the toy?', '450 g'],
      ['A tin of 820 g holds sweets. The tin alone is 90 g. 200 g of sweets are eaten. What mass of sweets is left?', '530 g', '820 − 90 = 730, then 730 − 200 = 530.'],
    ]),
  ],
  'tb2a-c6-wordmd': [
    wk('mm-wk', 'Mass: multiply and divide', 'Each bag of sugar has a mass of 2 kg. What is the mass of 5 bags?', [
      ['One bag is one group of 2 kg, and there are 5 groups.', 'Name the group first.', <Groups key="a" g={5} each={2} size={0.8} />],
      ['5 × 2 = 10', ''],
      ['10 kg. Sensible? Heavier than one bag, and 5 times as heavy. ✓', ''],
    ], 'The mass of 5 bags is 10 kg.'),
    wk('mm-wk2', 'Sharing a mass', '40 kg of rice is packed equally into 10 bags. What is the mass of each bag?', [
      ['40 kg shared equally into 10 groups.', 'We know the number of groups: sharing.'],
      ['40 ÷ 10 = ?', 'Ask: 10 × what = 40?'],
      ['10 × 4 = 40, so each bag is 4 kg.', 'Check: 10 bags of 4 kg is 40 kg ✓'],
    ], 'Each bag is 4 kg.'),
    wk('mm-wk3', 'Two steps with mass', 'Six identical tins have a total mass of 30 kg. What is the mass of 4 of those tins?', [
      ['Find one tin first: 30 ÷ 6 = 5 kg.', 'We cannot get to 4 tins without knowing 1.', <Groups key="a" g={6} each={5} size={0.7} />],
      ['Then 4 tins: 4 × 5 = 20 kg.', 'Divide to find one, multiply to find many.'],
      ['20 kg. Check: less than 30 kg, since 4 tins is fewer than 6. ✓', ''],
    ], '4 of the tins have a mass of 20 kg.', undefined, {
      notes: [
        'Find-one-then-find-many is the unitary method, the single most useful problem-solving idea in upper primary. Introduce the phrase here.',
        'Children often try to go straight from 6 tins to 4 tins. Ask what we would need to know first.',
      ],
      ask: ['What would help us most to know first?', 'Why divide before multiplying?'],
    }),
    chk('mm-chk', [
      ['One brick is 3 kg. What is the mass of 4 bricks?', '12 kg'],
      ['20 kg of potatoes are shared into 5 equal bags. How heavy is each?', '4 kg'],
      ['Five equal parcels weigh 40 kg altogether. What do 3 of them weigh?', '24 kg', 'One parcel is 8 kg, so 3 are 24 kg.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 7: time
  'tb2a-c7-minute': [
    ex('tm-min', 'Telling time to the minute', [
      ['There are *60 small marks* around a clock. Each small mark is *1 minute*, and every fifth one is numbered.', <ClockFace key="a" h={4} m={0} size={14} fives />],
      ['To read 4.23: the hour hand is past 4, so the hour is 4. Hour hand first, always.', <ClockFace key="b" h={4} m={23} size={14} fives />],
      ['Now the long hand: count 5, 10, 15, 20 to the 4, then on in ones: 21, 22, *23*.', <ClockFace key="c" h={4} m={23} size={14} fives />],
      ['We write *4.23* and say "four twenty-three" or "23 minutes past 4".', <Eq key="d">4.23</Eq>],
      ['After the half hour we can count the other way and say *minutes to*: 4.50 is "10 minutes to 5".', <ClockFace key="e" h={4} m={50} size={14} fives />],
      ['*Quarter past* is 15 minutes past; *quarter to* is 15 minutes to the next hour — a quarter of the circle each way.', <Row key="f"><ClockFace h={7} m={15} size={9} /><ClockFace h={7} m={45} size={9} /></Row>],
    ], {
      notes: [
        '"Minutes to" requires counting backwards round the dial and is much harder than "minutes past". Teach it only once "past" is secure.',
        'Quarter past and quarter to connect to the fraction work later in the year: a quarter of the whole turn.',
      ],
      ask: ['Which hand do we read first?', 'Which number has the hour hand just passed?', 'Is it easier to say this one as "past" or "to"?'],
    }),
    tw('tm-tw', 'Two ways to say the same time', 'The clock shows 7.45. Say the time two ways.', ['Minutes past', ['Count the long hand forwards from 12.', '5, 10, 15 … 45 minutes.', '"45 minutes past 7", or 7.45.'], <ClockFace h={7} m={45} size={9} fives />], ['Minutes to', ['Count the long hand on to the next 12.', '15 minutes still to go.', '"Quarter to 8", or "15 minutes to 8".'], <ClockFace h={7} m={45} size={9} fives />], 'Both describe the same moment. "Past" is easier to count and safer in writing. "To" is what people usually say out loud once the time is past the half hour — and it is the one that appears in bus timetables and conversation.', {
      notes: ['Children must be able to switch between the two, because questions use both. Ask for both forms every time a clock is read for a fortnight.'],
    }),
    wo('tm-wo', 'Which hour?', ['hour hand near 6, long hand at 52: 6.52? It is past 5', <ClockFace key="w" h={5} m={52} size={9} fives />], ['the hour hand has passed 5, not 6: 5.52', <ClockFace key="r" h={5} m={52} size={9} fives />], 'Near the end of an hour the hour hand is almost at the next number, but it has not reached it. The hour is the number it has *passed*.', {
      notes: ['Turn a geared clock slowly from 5.50 to 6.00 and ask the class to shout the moment it becomes "6 something". Not until it arrives.'],
    }),
    rem('tm-rem', 'Time to the minute', [
      ['60 marks', 'Each small mark is 1 minute.'],
      ['hour first', 'Read the short hand, then the long one.'],
      ['count in fives', 'Then on in ones to the exact minute.'],
      ['past and to', '7.45 is quarter to 8.'],
      ['the hour', 'is the number the short hand has passed'],
    ]),
    chk('tm-chk', [
      ['What time is it?', '9.38', undefined, <ClockFace key="a" h={9} m={38} size={12} fives />],
      ['What is "quarter to 3" in numbers?', '2.45'],
      ['How many minutes in 1 hour?', '60'],
      ['Say 8.50 another way.', '10 minutes to 9'],
    ]),
  ],
  'tb2a-c7-hm': [
    ex('hm-dur', 'How long does it take?', [
      ['*Duration* is how much time passes from start to end. It is a *gap*, not a moment.', <Row key="a"><ClockFace h={3} m={0} size={8} /><Cap>→</Cap><ClockFace h={5} m={0} size={8} /></Row>],
      ['From 3.00 to 5.00: count the hours: 4, 5. That is *2 hours (2 h)*.', <NLine key="b" from={2} to={6} jumps={[{ from: 3, to: 4, text: '1 h' }, { from: 4, to: 5, text: '1 h' }]} />],
      ['From 3.00 to 3.40: the long hand moves 40 minutes: *40 min*. The hour does not change.', <Row key="c"><ClockFace h={3} m={0} size={8} /><Cap>→</Cap><ClockFace h={3} m={40} size={8} /></Row>],
      ['From 2.15 to 4.45: do the *whole hours first*, then the minutes. 2.15 → 4.15 is 2 h; 4.15 → 4.45 is 30 min.', <NLine key="d" from={2} to={5} step={0.25} every={4} jumps={[{ from: 2.25, to: 4.25, text: '2 h' }, { from: 4.25, to: 4.75, text: '30 min' }]} />],
      ['So the duration is *2 h 30 min*. Hours first, then minutes: that order avoids most mistakes.', <Eq key="e">2 h 30 min</Eq>],
      ['Never subtract times like ordinary numbers: 4.45 − 2.15 happens to work, but 4.10 − 2.45 does not.', <Word key="f" colour={RED}>times are not plain numbers</Word>],
    ], {
      notes: [
        'The whole-hours-then-minutes order is the reliable method, and it is the one to insist on. Column subtraction of times fails as soon as the minutes do not divide nicely.',
        'A time number line, drawn by the child, is worth far more than any rule here.',
      ],
      ask: ['How many whole hours first?', 'Then how many minutes?', 'Why can we not just subtract the numbers?'],
    }),
    chk('hm-chk', [
      ['A film starts at 6.00 and ends at 8.00. How long is it?', '2 h'],
      ['A lesson starts at 10.10 and ends at 10.55. How long is it?', '45 min'],
      ['A trip starts at 1.20 and ends at 3.50. How long is it?', '2 h 30 min', 'Hours first: 1.20 → 3.20 is 2 h, then 30 min more.'],
    ]),
  ],
  'tb2a-c7-convert': [
    ex('cv-how', 'Hours and minutes', [
      ['*1 hour = 60 minutes*. Not 100 — time is the one measure that is not counted in tens.', <Eq key="a">1 h = 60 min</Eq>],
      ['To change hours to minutes, multiply by 60: 2 h = 60 + 60 = *120 min*.', <Eq key="b">2 h = 120 min</Eq>],
      ['1 h 15 min = 60 min + 15 min = *75 min*.', <Eq key="c">1 h 15 min = 75 min</Eq>],
      ['To change minutes to hours, take out the 60s: 90 min = 60 min + 30 min = *1 h 30 min*.', <Eq key="d">90 min = 1 h 30 min</Eq>],
      ['Why bother converting? Because you cannot compare 1 h 10 min with 80 min until they are in the same unit.', <Eq key="e" size={0.8}>1 h 10 min = 70 min &lt; 80 min</Eq>],
      ['Same unit, then compare — exactly as with centimetres and metres, or grams and kilograms.', <Word key="f" colour={BLUE}>same unit first</Word>],
    ], {
      notes: [
        'Time is where "convert to the same unit first" really earns its keep, because the conversion is not a power of ten and cannot be done by moving digits.',
        'Expect persistent errors treating 1 h 30 min as 1.30 hours. Say out loud that 1.30 on a clock is not one and a third hours.',
      ],
      ask: ['How many minutes in an hour? Not a hundred — how many?', 'Which is longer: 1 h 10 min or 80 min?'],
    }),
    wo('cv-wo', '100 minutes is not 1 hour', ['100 min = 1 h', <Eq key="w">100 min = 1 h?</Eq>], ['100 min = 1 h 40 min', <Eq key="r">100 = 60 + 40</Eq>], 'Time does not work in hundreds. An hour has 60 minutes, so 100 minutes is a whole hour with 40 minutes left over.', {
      notes: ['The error comes from everything else in mathematics being base ten. Acknowledge that time is the odd one out rather than treating it as carelessness.'],
    }),
    rem('cv-rem', 'Hours and minutes', [
      ['1 h = 60 min', 'not 100'],
      ['h → min', 'multiply by 60'],
      ['min → h', 'take out the 60s'],
      ['same unit first', 'Convert before comparing or adding.'],
    ]),
    chk('cv-chk', [
      ['1 h 20 min = ? min', '80 min'],
      ['70 min = ? h ? min', '1 h 10 min'],
      ['Which is longer, 1 h or 50 min?', '1 h'],
      ['Which is longer, 1 h 5 min or 70 min?', '70 min', '1 h 5 min = 65 min.'],
    ]),
  ],
}
