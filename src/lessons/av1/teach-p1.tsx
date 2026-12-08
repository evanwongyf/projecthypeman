import { chk, ex, exReal, exTrick, exWhy, rem, tw, wk, wo } from '../teach'
import type { AvTeachDeck } from './build'
import { blocks, bond } from './figs-p2'
import { colSum } from './figs-p3'
import { BLUE, RED, beads, chart, crossed, frame, frames, lineUp, many, tens, track } from './figs-p1'
import { C7, C8, C9, C10, C11, C12 } from './teach-p1b'
import { Lines, Side, Table, Tag } from './vis'

/** P1 teaching decks for chapters 1 to 6: numbers to 20, number bonds, + and − within 20, position, numbers to 100, + and − within 100. */

const C1: AvTeachDeck[] = [
  {
    title: 'Numbers up to 20',
    blurb: 'Ten frames, teen numbers as 1 ten and some ones, reading and writing numbers, comparing and ordering, and counting patterns.',
    slides: [
      exWhy('n-frame', 'A ten frame fills up at 10', [
        ['A ten frame has *10 boxes*. When every box has a counter, we have exactly 10.', frame(10)],
        ['Past 10 we start a new frame. One full frame and 6 more is *16*.', frames(frame(10), frame(6))],
        ['So we never count 16 one by one. We see *1 ten* and *6 ones* straight away.'],
      ]),
      ex('n-teen', 'Teen numbers are ten and a bit', [
        ['Every number from 11 to 19 is *1 ten* and some ones. The 1 in front is the ten.', <Table rows={[['Number', 'Tens', 'Ones'], ['13', '1', '3'], ['17', '1', '7'], ['20', '2', '0']]} hi={[1]} />],
        ['20 is *2 tens and 0 ones*: two full frames and nothing left over.', frames(frame(10), frame(10))],
      ]),
      exTrick('n-hide', 'Teen means "ten is hiding here"', [
        ['Say four-*teen* slowly: "four and ten". The *teen* is the ten.', <Lines lines={['fourteen', '→ four and ten', '→ 14']} hi={2} />],
        ['We *say* the ones first but we *write* the ten first. Ten goes on the left, always.'],
        ['Only eleven and twelve are odd ones out. Learn them as "one and ten" and "two and ten".'],
      ]),
      ex('n-track', 'Counting on and back on a number track', [
        ['Each step to the right is *1 more*. Each step to the left is *1 less*.', track([10, 11, 12, null, 14, 15, 16])],
        ['The box comes after 12 and before 14, so it is *13*.'],
        ['Counting back from 20: 20, 19, 18, 17. Each number is 1 less.'],
      ]),
      ex('n-compare', 'Which is greater? Check the tens first', [
        ['Both 17 and 14 have 1 ten. Then the ones decide: 7 ones is more than 4 ones, so *17 is greater*.', <Table rows={[['', 'Tens', 'Ones'], ['17', '1', '7'], ['14', '1', '4']]} hi={[1]} />],
        ['9 has *no* tens but 12 has 1 ten. Any number with a ten beats one without, so 12 is greater.'],
        ['On a track, the number further to the *right* is always greater.'],
      ]),
      exTrick('n-boss', 'The tens are the boss', [
        ['When you compare, look at the tens first: *the tens are the boss*.', <Side><Tag big="12" small="has a ten" /><Tag big="9" small="no tens" tone="#cfe6fb" /></Side>],
        ['Only if the tens are the same do the ones get a say.'],
      ]),
      ex('n-more', 'More, fewer, as many as', [
        ['Match the things one to one. If none are left over, there are *as many* of each.', many('duck', 8, 8, 1.4)],
        ['If one row has some left over, that row has *more*. The other row has *fewer*.'],
      ]),
      wk('n-wk', 'Putting numbers in order', 'Arrange 12, 20, 8 and 16 in order. Begin with the greatest.', [
        ['20 has 2 tens', 'It is the greatest.'],
        ['16 and 12 have 1 ten', 'Then 6 ones beats 2 ones.'],
        ['8 has no tens', 'It is the smallest.'],
        ['20, 16, 12, 8', ''],
      ], '20, 16, 12, 8'),
      wo('n-wo', 'Writing fourteen', ['fourteen = 41', 'wrote the ones first'], ['fourteen = 14', '1 ten, then 4 ones'], 'We hear "four" first, but the ten is always written on the left.'),
      rem('n-rem', 'Remember', [
        ['Ten frame', 'A full frame is 10.'],
        ['Teen', 'Teen numbers are 1 ten and some ones.'],
        ['Compare', 'The tens are the boss. Then look at the ones.'],
      ]),
      chk('n-chk', [
        ['1 ten and 5 ones make ____.', '15'],
        ['Which is greater, 18 or 13?', '18', 'Same tens. 8 ones is more than 3 ones.'],
        ['Write seventeen as a numeral.', '17'],
      ]),
    ],
  },
]

const C2: AvTeachDeck[] = [
  {
    title: 'Number bonds',
    blurb: 'Whole and parts, every way to make 10, finding a missing part, the turnaround trick and number bonds for numbers up to 20.',
    slides: [
      exWhy('b-whole', 'A whole and two parts', [
        ['11 beads: 3 red and 8 blue. The *whole* is 11. The *parts* are 3 and 8.', beads([[3, RED], [8, BLUE]], 6)],
        ['A number bond shows this. The whole sits on top. The parts hang underneath.', bond('11', '3', '8')],
        ['The parts always put together make the whole. Neither part can be bigger than the whole.'],
      ]),
      exTrick('b-ten', 'Friends of 10', [
        ['Pairs that make 10 are *friends of 10*. Hold up 10 fingers and fold some down to find each pair.', <Table rows={[['Part', '1', '2', '3', '4', '5'], ['Friend', '9', '8', '7', '6', '5']]} />],
        ['Learn them like a rhyme: *1 and 9, 2 and 8, 3 and 7, 4 and 6, 5 and 5*.'],
        ['The friends of 10 help with every adding and taking away in the next chapters.'],
      ]),
      ex('b-frame', 'See the missing part on a ten frame', [
        ['8 boxes are filled. How many more make 10? Count the empty boxes: *2*.', frame(8)],
        ['So 8 and 2 make 10. The empty boxes are always the friend.'],
      ]),
      ex('b-miss', 'Finding a missing part', [
        ['The whole is 12 and one part is 4. Find the other part.', bond('12', '', '4')],
        ['Count on from 4 to 12: 5, 6, 7, 8, 9, 10, 11, 12. That is *8* counts.', <Lines lines={['4 and 8 make 12']} />],
        ['Or take the part away from the whole: 12 − 4 = 8.'],
      ]),
      exTrick('b-turn', 'Turnaround: swap the parts', [
        ['6 and 4 make 10. 4 and 6 *also* make 10. Swapping the parts never changes the whole.', <Side>{bond('10', '6', '4')}{bond('10', '4', '6')}</Side>],
        ['So if you know one fact, you know two for free.'],
      ]),
      ex('b-zero', 'Zero is a part too', [
        ['7 and 0 make 7. If nothing is added, the whole stays the same.', bond('7', '7', '0')],
        ['If the whole and one part are the same, the other part must be *0*.'],
      ]),
      wk('b-wk', 'A number bond story', 'Zara has 13 stickers. 5 are stars and the rest are hearts. How many are hearts?', [
        ['The whole is 13', 'All the stickers.'],
        ['One part is 5', 'The stars.'],
        ['13 − 5 = 8', 'The other part.'],
      ], '8 hearts', bond('13', '5', '')),
      wo('b-wo', 'Where does the whole go?', ['6 at the top, 10 and 4 underneath', 'parts on top'], ['10 at the top, 6 and 4 underneath', 'whole on top'], 'The biggest number is the whole. It always sits on top.'),
      rem('b-rem', 'Remember', [
        ['Whole', 'The two parts together.'],
        ['Friends of 10', '1 and 9, 2 and 8, 3 and 7, 4 and 6, 5 and 5.'],
        ['Turnaround', 'Swap the parts. The whole stays the same.'],
      ]),
      chk('b-chk', [
        ['7 and ____ make 10.', '3'],
        ['The whole is 15. One part is 9. What is the other part?', '6', '15 − 9 = 6'],
        ['5 and 4 make 9. So 4 and 5 make ____.', '9'],
      ]),
    ],
  },
]

const C3: AvTeachDeck[] = [
  {
    title: 'Adding and taking away within 20',
    blurb: 'Counting on from the bigger number, making 10, taking away, finding the difference, doubles, fact families and word problems.',
    slides: [
      exTrick('a-big', 'Start big, count on', [
        ['To add 3 + 9, start at the *bigger* number, 9. Then count on 3: 10, 11, 12.', track([8, 9, 10, 11, 12, 13], 22, [1, 4])],
        ['Starting big means fewer counts. Counting on 9 from 3 would take much longer.'],
      ]),
      exWhy('a-ten', 'Make 10 first', [
        ['9 + 6: the 9 needs just *1 more* to fill the frame. Take 1 from the 6.', frames(frame(9, 1), frame(0, 5))],
        ['Now it is 10 + 5. Ten and five make 15 at a glance.', <Lines lines={['9 + 6 = 10 + 5', '= 15']} hi={1} />],
        ['Use the friends of 10: 8 needs 2, 7 needs 3.'],
      ]),
      ex('a-away', 'Taking away', [
        ['14 cupcakes. 6 are eaten. Cross out 6 and count what is left: *8*.', crossed('cupcake', 14, 6)],
        ['We write it as 14 − 6 = 8. The − sign means *take away*.'],
      ]),
      ex('a-back', 'Take away from 10 first', [
        ['15 − 7: first take 5 to get back to 10. Then take the other 2.', <Lines lines={['15 − 5 = 10', '10 − 2 = 8']} hi={1} />],
        ['7 was split into 5 and 2, because 5 gets us neatly to 10.'],
      ]),
      ex('a-diff', 'How many more? Find the difference', [
        ['13 boats and 8 cars. Match them up. The boats left over are the *difference*.', <Lines lines={['13 − 8 = 5']} />],
        ['"How many more" and "how many fewer" are both answered by taking away.'],
      ]),
      exTrick('a-double', 'Doubles and one more', [
        ['Doubles are easy to remember: 6 + 6 = 12, 7 + 7 = 14.', <Table rows={[['Double', '5 + 5', '6 + 6', '7 + 7', '8 + 8'], ['Makes', '10', '12', '14', '16']]} />],
        ['6 + 7 is a *near double*: 6 + 6 is 12, and one more makes 13.', <Lines lines={['6 + 6 = 12', '6 + 7 = 13']} hi={1} />],
      ]),
      exWhy('a-family', 'A fact family', [
        ['One number bond gives four sentences.', bond('15', '9', '6')],
        ['Two adding sentences and two taking away sentences.', <Lines lines={['9 + 6 = 15', '6 + 9 = 15', '15 − 9 = 6', '15 − 6 = 9']} />],
        ['If you are stuck on 15 − 9, think: 9 and *what* make 15?'],
      ]),
      exReal('a-words', 'Words that tell you what to do', [
        ['*Altogether*, *in all*, *more come* usually mean add.'],
        ['*Left*, *gave away*, *how many more*, *how many fewer* usually mean take away.'],
        ['Always picture the story. Is the amount getting bigger or smaller?'],
      ]),
      wk('a-wk', 'A take-away story', 'Lena has 14 books. Elena has 6 books. How many more books does Lena have?', [
        ['"How many more" means find the difference', ''],
        ['14 − 6 = 8', ''],
      ], 'Lena has 8 more books'),
      wo('a-wo', 'Checking 16 − 9', ['16 − 9 = 8', 'counted 16 as one of the steps back'], ['16 − 9 = 7', 'check: 9 + 7 = 16'], 'Check a take-away by adding back. 9 + 8 is 17, not 16.'),
      rem('a-rem', 'Remember', [
        ['Count on', 'Start at the bigger number.'],
        ['Make 10', 'Fill up to 10, then add the rest.'],
        ['Check', 'Add back to check a take-away.'],
      ]),
      chk('a-chk', [
        ['8 + 5 = ____', '13', '8 + 2 = 10, then 3 more'],
        ['17 − 9 = ____', '8', '9 + 8 = 17'],
        ['7 + 8 = ____', '15', 'Double 7 is 14, one more'],
      ]),
    ],
  },
]

const C4: AvTeachDeck[] = [
  {
    title: 'Ordinal numbers and position',
    blurb: 'Counting numbers and position numbers, 1st to 10th, left and right, the front of a queue, and counting from the other end.',
    slides: [
      ex('o-which', 'How many, or which one?', [
        ['*3* tells how many. *3rd* tells which one: its place in the line.', lineUp('car', 5, { arrow: 2 })],
        ['The arrow points to the 3rd car from the left. There are 5 cars altogether.'],
      ]),
      exTrick('o-end', 'First, second, third are special', [
        ['1st, 2nd and 3rd have their own endings. Every other one just wears *th*.', <Table rows={[['1st', '2nd', '3rd', '4th', '5th'], ['first', 'second', 'third', 'fourth', 'fifth']]} />],
        ['Say it as a chant: *first, second, third, then th for the rest*.'],
        ['6th sixth, 7th seventh, 8th eighth, 9th ninth, 10th tenth.'],
      ]),
      ex('o-side', 'Always ask: from which side?', [
        ['The same butterfly has *two* positions. Count from the left, then from the right.', lineUp('butterfly', 8, { arrow: 4 })],
        ['From the left it is *5th*. From the right it is *4th*.'],
        ['A question must say left or right, or front or back, before we can count.'],
      ]),
      exTrick('o-plus', 'The add-one check', [
        ['Left place + right place = the number of things + 1, because the one thing is counted twice.', <Lines lines={['5 + 4 = 9', '8 + 1 = 9']} />],
        ['So if you know one place, take it away from the total + 1 to get the other.'],
      ]),
      ex('o-queue', 'The front of a queue', [
        ['In a queue, the *front* is where the queue is facing. The 1st person is at the front.', lineUp('person', 6, { names: ['Uma', 'Vic', 'Gwen', 'Wen', 'Xia', 'Yan'], front: 'right' })],
        ['Here the front is on the right, so Yan is 1st and Uma is last.'],
      ]),
      ex('o-between', 'Before, after and between', [
        ['*Before* is closer to the start. *After* is further from the start.'],
        ['Between means in the middle of two: the 4th is between the 3rd and the 5th.'],
      ]),
      wk('o-wk', 'Counting from the other end', 'There are 9 children in a row. Ali is 3rd from the left. What is his position from the right?', [
        ['9 + 1 = 10', 'Ali is counted from both ends.'],
        ['10 − 3 = 7', ''],
      ], '7th from the right'),
      wo('o-wo', 'Reading the side', ['5th from the right: count from the left end', 'wrong end'], ['5th from the right: start at the right end', 'right end first'], 'Put your finger on the side the question names, then count.'),
      rem('o-rem', 'Remember', [
        ['Position', '1st, 2nd, 3rd, then th.'],
        ['Side', 'Check left, right, front or back first.'],
        ['Add one', 'Left place + right place = total + 1.'],
      ]),
      chk('o-chk', [
        ['Write "seventh" as a short form.', '7th'],
        ['There are 6 cars. The red car is 2nd from the left. Where is it from the right?', '5th', '6 + 1 = 7, 7 − 2 = 5'],
      ]),
    ],
  },
]

const C5: AvTeachDeck[] = [
  {
    title: 'Numbers up to 100',
    blurb: 'Bundling tens, tens and ones, reading and writing numbers, comparing, the hundred chart and counting in 2s, 5s and 10s.',
    slides: [
      exWhy('h-bundle', 'Bundle in tens to count fast', [
        ['Counting 34 balls one by one is slow. Put them in *bags of 10*.', tens(3, 4, 'ball')],
        ['3 bags and 4 loose balls: 3 tens and 4 ones is *34*.'],
      ]),
      ex('h-place', 'Tens and ones', [
        ['The left digit tells the tens. The right digit tells the ones.', <Table rows={[['Number', 'Tens', 'Ones'], ['52', '5', '2'], ['25', '2', '5'], ['70', '7', '0']]} hi={[1]} />],
        ['52 and 25 use the same digits but are very different numbers.', blocks(0, 5, 2, 9)],
      ]),
      exTrick('h-ty', '"-ty" means tens', [
        ['Sixty is *six tens*. The ending *-ty* tells you it counts tens.', <Lines lines={['sixty-seven', '→ 6 tens and 7 ones', '→ 67']} hi={2} />],
        ['Twenty, thirty, forty, fifty: listen for the start of the word to know the tens.'],
        ['Write the dash in words: seventy-two, not seventy two.'],
      ]),
      ex('h-compare', 'Comparing two-digit numbers', [
        ['Tens first, just like before. 63 has 6 tens, 39 has only 3 tens. *63 is greater.*'],
        ['If the tens match, the ones decide: 54 is greater than 51.'],
      ]),
      exWhy('h-chart', 'The hundred chart', [
        ['Moving *across* adds 1. Moving *down* adds 10.', chart(61, 3, [74, 86, 90])],
        ['Going down a column, only the tens digit changes: 64, 74, 84.'],
      ]),
      ex('h-skip', 'Counting in 2s, 5s and 10s', [
        ['In 5s the numbers end in 5 or 0.', track([60, 65, 70, 75, 80, 85, 90], 26)],
        ['In 10s only the tens change. In 2s, every other number.'],
        ['Find the jump between two numbers, then check it with the next pair.'],
      ]),
      wk('h-wk', 'Too many ones', '6 tens and 14 ones make what number?', [
        ['14 ones = 1 ten and 4 ones', 'Bundle 10 of the ones.'],
        ['6 tens + 1 ten = 7 tens', ''],
        ['7 tens and 4 ones = 74', ''],
      ], '74'),
      wo('h-wo', '4 tens and 5 ones', ['4 tens and 5 ones = 405', 'wrote 40 then 5'], ['4 tens and 5 ones = 45', 'one digit for each place'], 'A two-digit number has just two places. The 4 in the tens place is already worth 40.'),
      rem('h-rem', 'Remember', [
        ['Bundles', '10 ones make 1 ten.'],
        ['-ty', 'Sixty means 6 tens.'],
        ['Chart', 'Across is 1 more. Down is 10 more.'],
      ]),
      chk('h-chk', [
        ['8 tens and 3 ones make ____.', '83'],
        ['Which is greater, 47 or 74?', '74'],
        ['What comes next? 20, 25, 30, ____', '35'],
      ]),
    ],
  },
]

const C6: AvTeachDeck[] = [
  {
    title: 'Adding and taking away within 100',
    blurb: 'Adding tens, adding in columns, renaming 10 ones as a ten, taking away with renaming, and checking with the opposite.',
    slides: [
      ex('c-tens', 'Adding tens: only the tens move', [
        ['56 + 30: add 3 tens to 5 tens. The ones stay as 6.', <Lines lines={['5 tens + 3 tens = 8 tens', '56 + 30 = 86']} hi={1} />],
        ['56 + 3 is different: the 3 joins the *ones*, so it makes 59.'],
      ]),
      ex('c-col', 'Adding in columns', [
        ['Line up ones under ones and tens under tens.', colSum(['27', '41', '68'], '+')],
        ['Add the ones: 7 + 1 = 8. Then add the tens: 2 + 4 = 6.'],
      ]),
      exTrick('c-socks', 'Ones first, like socks before shoes', [
        ['Always start with the *ones* column on the right. Socks go on before shoes.'],
        ['The ones might make a new ten, and that ten has to be ready before you add the tens.'],
      ]),
      exWhy('c-carry', 'Renaming: 10 ones become 1 ten', [
        ['46 + 38: the ones make 6 + 8 = 14. That is *1 ten and 4 ones*.', blocks(0, 4, 6, 9)],
        ['Write 4 in the ones. Carry the 1 ten to the tens column.', <Lines lines={['6 + 8 = 14', '4 + 3 + 1 = 8', '46 + 38 = 84']} hi={2} />],
      ]),
      exWhy('c-borrow', 'Taking away with renaming', [
        ['80 − 36: there are 0 ones, so we cannot take 6. *Break 1 ten* into 10 ones.', colSum(['80', '36', '44'], '−')],
        ['Now 10 − 6 = 4 ones, and 7 − 3 = 4 tens.', <Lines lines={['10 − 6 = 4', '7 − 3 = 4', '80 − 36 = 44']} hi={2} />],
      ]),
      exTrick('c-check', 'Check by adding back', [
        ['Take away, then add back. If you get the number you started with, you are right.', <Lines lines={['80 − 36 = 44', '44 + 36 = 80']} hi={1} />],
      ]),
      tw('c-two', 'Two ways to add 46 + 38', 'Find 46 + 38.', ['Columns', ['6 + 8 = 14', '4 + 3 + 1 = 8', '46 + 38 = 84']], ['Make a ten', ['38 is 2 less than 40', '46 + 40 = 86', '86 − 2 = 84']], 'Columns always work. Rounding 38 up to 40 is quick when a number is close to a ten.'),
      wk('c-wk', 'A two-step story', 'A shop had 64 kites. It sold 25 in the morning and 18 in the afternoon. How many were left?', [
        ['64 − 25 = 39', 'After the morning.'],
        ['39 − 18 = 21', 'After the afternoon.'],
      ], '21 kites'),
      wo('c-wo', 'Adding ones to tens', ['56 + 3 = 86', 'added 3 to the tens'], ['56 + 3 = 59', '3 ones join the ones'], 'Only tens join the tens. A single digit is ones.'),
      rem('c-rem', 'Remember', [
        ['Line up', 'Ones under ones, tens under tens.'],
        ['Ones first', 'Socks before shoes.'],
        ['Rename', '10 ones make 1 ten; break a ten when you need ones.'],
      ]),
      chk('c-chk', [
        ['35 + 40 = ____', '75'],
        ['28 + 17 = ____', '45', '8 + 7 = 15, carry 1'],
        ['62 − 27 = ____', '35', 'Break a ten: 12 − 7 = 5'],
      ]),
    ],
  },
]

export const TEACH: Record<number, AvTeachDeck[]> = { 1: C1, 2: C2, 3: C3, 4: C4, 5: C5, 6: C6, 7: C7, 8: C8, 9: C9, 10: C10, 11: C11, 12: C12 }
