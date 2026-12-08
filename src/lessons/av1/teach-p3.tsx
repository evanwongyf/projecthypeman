import { Eq, chk, ex, exReal, exTrick, exWhy, rem, tw, wk, wo } from '../teach'
import type { AvTeachDeck } from './build'
import { colSum, discs, fbar } from './figs-p3'
import { cards, numLine } from './figs-p4'
import { C5, C6, C7, C8 } from './teach-p3b'
import { C9, C10, C11 } from './teach-p3c'
import { Col, Lines, Side, Table, Tag, bar, units } from './vis'

/** P3 teaching decks for chapters 1 to 4: numbers to 10 000, + and −, × and ÷, fractions. */

const C1: AvTeachDeck[] = [
  {
    title: 'Place value to 10 000',
    blurb: 'Thousands, hundreds, tens and ones; the value of a digit; numbers in words and numerals; regrouping places.',
    slides: [
      exWhy('pv-ten', 'Ten of one place make one of the next', [
        ['Count ten ones and bundle them: that bundle is *1 ten*. Ten tens bundle into *1 hundred*. Ten hundreds bundle into *1 thousand*.', <Lines lines={['10 ones = 1 ten', '10 tens = 1 hundred', '10 hundreds = 1 thousand']} hi={2} />],
        ['So every place is worth ten times the place on its right. That one rule is the whole of place value.'],
        ['Place-value discs show it: four 1000 discs, one 100, five 10s and two 1s make 4152.', discs([1000, 1000, 1000, 1000, 100, 10, 10, 10, 10, 10, 1, 1])],
      ]),
      ex('pv-value', 'A digit, its place, its value', [
        ['In 4927 the digit 4 sits in the thousands place. Its *value* is 4 thousands: 4000.', <Table rows={[['Thousands', 'Hundreds', 'Tens', 'Ones'], ['4', '9', '2', '7']]} hi={[0]} />],
        ['Value = digit × place. The 2 in 4927 is worth 2 tens, which is 20.', <Side><Tag big="2" small="the digit" /><Tag big="tens" small="the place" tone="#9fd3ff" /><Tag big="20" small="the value" tone="#b7f0a0" /></Side>],
        ['Expanded form adds the values back up.', <Eq>4927 = 4000 + 900 + 20 + 7</Eq>],
      ]),
      exTrick('pv-words', 'Words and numerals: a box for every place', [
        ['To write "three thousand and sixty", draw four boxes, one for each place, and fill what you hear.', <Table rows={[['Th', 'H', 'T', 'O'], ['3', '0', '6', '0']]} />],
        ['No hundreds and no ones were said, so those boxes get a 0. The zeros keep the 3 in the thousands place.', <Eq>3060</Eq>],
        ['Going the other way, read the thousands, then the rest: 7084 is *seven thousand and eighty-four*.'],
      ]),
      ex('pv-regroup', 'More than 9 in a place', [
        ['"3 thousands, 15 hundreds and 4 tens" has too many hundreds for one box. Change each part to a number and add.', <Lines lines={['3 thousands = 3000', '15 hundreds = 1500', '4 tens = 40', '3000 + 1500 + 40 = 4540']} hi={3} />],
        ['15 hundreds is 1 thousand and 5 hundreds, which is why the thousands digit became 4.'],
      ]),
      wk('pv-wk', 'Counting a pile of buttons', 'Xin Yi has 4 boxes of 1000 buttons, 13 packets of 100 and 6 strings of 10. How many buttons?', [
        ['4 thousands = 4000', ''],
        ['13 hundreds = 1300', 'More than 9 hundreds is fine: just change it to a number.'],
        ['6 tens = 60', ''],
        ['4000 + 1300 + 60 = 5360', ''],
      ], '5360 buttons'),
      wo('pv-wo', 'Zeros keep the places', ['Five thousand and nine = 509', 'only 3 digits'], ['Five thousand and nine = 5009', '4 digits: zeros hold the hundreds and tens'], 'Every number in the thousands has 4 digits. Count the digits before you finish.'),
      rem('pv-rem', 'Remember', [
        ['Places', 'Thousands, hundreds, tens, ones. Each is ten times the one to its right.'],
        ['Value', 'Digit × its place: the 9 in 4927 is worth 900.'],
        ['Zeros', 'An empty place still needs a 0.'],
      ]),
      chk('pv-chk', [
        ['What is the value of the digit 8 in 2870?', '800', 'It is in the hundreds place'],
        ['Write six thousand and twelve in numerals.', '6012'],
        ['What is 2 thousands, 14 hundreds and 3 ones?', '3403', '2000 + 1400 + 3'],
      ]),
    ],
  },
  {
    title: 'Comparing, patterns and digit cards',
    blurb: 'Comparing and ordering numbers, 100 and 1000 more or less, number patterns, number lines, odd and even numbers from digit cards.',
    slides: [
      ex('cp-compare', 'Compare from the left', [
        ['Line the numbers up by place. Start at the thousands and stop at the *first* place where the digits differ.', <Table rows={[['', 'Th', 'H', 'T', 'O'], ['4370', '4', '3', '7', '0'], ['4307', '4', '3', '0', '7']]} hi={[3]} />],
        ['Thousands match, hundreds match, tens differ: 7 > 0, so 4370 is greater. The ones do not matter any more.'],
        ['To order a list, find the greatest first, then the next, and so on.', <Eq>4370, 4307, 4073, 3740</Eq>],
      ]),
      exTrick('cp-more', '100 more, 1000 less: one digit moves', [
        ['Adding 100 changes the hundreds digit by 1. Adding 1000 changes the thousands digit by 1.', <Lines lines={['6750 + 1000 = 7750', '7750 − 100 = 7650']} hi={1} />],
        ['When the hundreds digit is 9, 100 more carries into the thousands: 7950 + 100 = 8050.'],
      ]),
      ex('cp-pattern', 'Finding the rule of a pattern', [
        ['Take a number from the one after it. Check the same rule works for every pair.', <Lines lines={['1460, 1660, 1860, ___, 2260', '1660 − 1460 = 200', 'Add 200 each time']} hi={2} />],
        ['Then fill the gaps: 1860 + 200 = 2060. Check: 2060 + 200 = 2260. It fits.'],
        ['Some patterns go down, and some take turns: +100, +10, +100, +10.'],
      ]),
      ex('cp-line', 'Reading a number line', [
        ['Count the equal steps between two labelled numbers first. 10 steps from 5000 to 6000 means each step is 100.', numLine(10, [[0, '5000'], [10, '6000']], [[3, 'A'], [8, 'B']])],
        ['A is 3 steps along: 5300. B is 8 steps along: 5800. B is 500 greater.'],
      ]),
      exTrick('cp-odd', 'Odd or even? Only the ones digit decides', [
        ['A number is even when its ones digit is 0, 2, 4, 6 or 8, and odd when it is 1, 3, 5, 7 or 9. The other digits do not matter.'],
        ['Smallest number: smallest digits on the left. Greatest: greatest on the left. But 0 may never go first.', cards([9, 5, 2, 0])],
      ]),
      wk('cp-wk', 'Smallest even number from cards', 'Use all of 9, 5, 2 and 0 to make the smallest 4-digit even number.', [
        ['Even: the ones digit is 0 or 2', ''],
        ['Ending in 0: smallest is 2590', 'The other digits go smallest first: 2, 5, 9.'],
        ['Ending in 2: smallest is 5092', '0 cannot be first, so 5 leads.'],
        ['2590 < 5092', ''],
      ], '2590', cards([9, 5, 2, 0])),
      wo('cp-wo', 'Comparing by the last digit', ['3998 > 4001', 'because 8 > 1'], ['4001 > 3998', '4 thousands beat 3 thousands'], 'Always start comparing from the left. The first difference decides.'),
      rem('cp-rem', 'Remember', [
        ['Compare', 'From the left; stop at the first difference.'],
        ['Pattern', 'Find the rule, check it on every pair, then fill the gaps.'],
        ['Odd or even', 'Look only at the ones digit.'],
      ]),
      chk('cp-chk', [
        ['Which is greater: 6089 or 6098?', '6098', 'The tens differ: 9 > 8'],
        ['What is 100 less than 4020?', '3920'],
        ['Find the next number: 7215, 6915, 6615, …', '6315', 'Subtract 300 each time'],
      ]),
    ],
  },
]

const C2: AvTeachDeck[] = [
  {
    title: 'Adding and subtracting',
    blurb: 'Column addition and subtraction with regrouping, subtracting across zeros, mental strategies and checking.',
    slides: [
      exWhy('as-col', 'Line up the places', [
        ['Write the numbers in columns so ones sit under ones, tens under tens. Then add one place at a time, starting from the ones.', colSum(['3608', '2795', '6403'], '+')],
        ['8 + 5 = 13 ones: write 3, carry 1 ten. 0 + 9 + 1 = 10 tens: write 0, carry 1 hundred. This is the bundling of chapter 1 again.'],
      ]),
      ex('as-borrow', 'Not enough to take away? Regroup', [
        ['In 6234 − 1857 the ones are 4 − 7. Change 1 ten into 10 ones: now 14 − 7 = 7.', colSum(['6234', '1857', '4377'], '−')],
        ['Go on place by place: 2 tens − 5 tens needs a hundred changed into 10 tens, and so on.'],
        ['Check by adding back: 4377 + 1857 = 6234.'],
      ]),
      exTrick('as-zero', 'Taking away from 7000', [
        ['7000 − 2486 has zeros to regroup across. A quicker way: take 1 from both numbers first. The difference stays the same.', <Lines lines={['7000 − 2486', '= 6999 − 2485', '= 4514']} hi={2} />],
        ['6999 needs no regrouping at all, because every digit is 9.'],
      ]),
      exTrick('as-mental', 'Adding 29? Add 30 and give 1 back', [
        ['64 + 29: 29 is 1 less than 30.', <Lines lines={['64 + 30 = 94', '94 − 1 = 93']} hi={1} />],
        ['92 − 47: count up from 47 instead: 3 to reach 50, then 42 more to 92. 3 + 42 = 45.'],
      ]),
      wk('as-wk', 'A missing digit', 'Find the missing digits: 8□32 − 35□6 = 4876.', [
        ['Turn it into an addition: 4876 + 35□6 = 8□32', 'Adding is easier to check than subtracting.'],
        ['Ones: 6 + 6 = 12: write 2, carry 1', ''],
        ['Tens: 1 + 7 + □ ends in 3, so □ = 5, carry 1', ''],
        ['Hundreds: 1 + 8 + 5 = 14: top digit 4, carry 1', ''],
        ['Thousands: 1 + 4 + 3 = 8', 'It matches the 8 at the front.'],
      ], 'The missing digits are 4 and 5'),
      wo('as-wo', 'Smaller from bigger in every column', ['52 − 38 = 26', '8 − 2 = 6 in the ones'], ['52 − 38 = 14', 'Regroup: 12 − 8 = 4, 4 − 3 = 1'], 'Always take the bottom digit from the top digit. If the top is smaller, regroup first.'),
      rem('as-rem', 'Remember', [
        ['Columns', 'Ones under ones; start from the ones.'],
        ['Regroup', '10 of a place carry over; borrow 1 of the next place as 10.'],
        ['Check', 'Answer + the number you took away = the number you started with.'],
      ]),
      chk('as-chk', [
        ['4528 + 3361', '7889'],
        ['5000 − 1236', '3764', '4999 − 1235'],
        ['What number is 1250 more than 6875?', '8125'],
      ]),
    ],
  },
  {
    title: 'Word problems with models',
    blurb: 'Part-whole and comparison models, finding a missing part, and two-step problems.',
    slides: [
      exWhy('wp-pw', 'Part-whole: two parts make a whole', [
        ['A school has 2340 pupils, and 1286 are boys. The bar is the whole; it is cut into boys and girls.', bar([['Pupils', [[5, '1286 boys', 0], [4, '? girls', 1]]]], [], { text: '2340' })],
        ['Whole − one part = the other part. 2340 − 1286 = 1054 girls.'],
        ['Parts + parts = whole. When the whole is missing, add.'],
      ]),
      ex('wp-cmp', 'Comparison: one bar is longer', [
        ['Xin Yi has 1350 badges, 280 more than Nadia. Draw both bars. Xin Yi’s is longer by 280.', bar([['Xin Yi', [[5, '', 0], [1.4, '280', 1]]], ['Nadia', [[5, '?', 0]]]], [], { text: '1350', from: 0, to: 0 })],
        ['"More than" does not always mean add. Nadia has *fewer*: 1350 − 280 = 1070.'],
      ]),
      exTrick('wp-who', 'Ask "who has more?" first', [
        ['Before choosing + or −, say which bar is longer. The longer bar is the bigger amount.'],
        ['If you know the bigger amount, take away to find the smaller one. If you know the smaller, add to find the bigger.', <Lines lines={['Saturday 1386 plates', 'Sunday 247 fewer', 'Sunday = 1386 − 247 = 1139']} hi={2} />],
      ]),
      wk('wp-wk', 'Two steps', 'Mr Teo had $4250. He paid $1875 for a TV and $960 for a fridge. How much was left?', [
        ['Model: one bar of $4250 cut into TV, fridge and the money left', '', bar([['$4250', [[4, '$1875', 0], [2, '$960', 1], [3, '?', 2, true]]]])],
        ['Spent: $1875 + $960 = $2835', ''],
        ['Left: $4250 − $2835 = $1415', ''],
      ], '$1415'),
      tw('wp-tw', 'Taking away twice, or once', 'A shop had 4005 eggs. It sold 1268, then 1643. How many are left?', ['Take away one at a time', ['4005 − 1268 = 2737', '2737 − 1643 = 1094']], ['Add what was sold, then take away', ['1268 + 1643 = 2911', '4005 − 2911 = 1094']], 'Both are right. Adding first means only one big subtraction.'),
      wo('wp-wo', '"Fewer" is not always minus', ['Ali has 45, 12 fewer than Ben. Ben = 45 − 12 = 33'], ['Ben has more: Ben = 45 + 12 = 57'], 'Draw the two bars first. The person with fewer has the shorter bar.'),
      rem('wp-rem', 'Remember', [
        ['Part-whole', 'Whole − part = other part.'],
        ['Comparison', 'Longer bar − difference = shorter bar.'],
        ['Two steps', 'Write a sentence for each step.'],
      ]),
      chk('wp-chk', [
        ['A farm has 2580 chickens and 1645 more chickens than ducks. How many ducks?', '935'],
        ['Huda subtracts 1608 from a number and gets 3975. What is the number?', '5583', '3975 + 1608'],
      ]),
    ],
  },
]

const C3: AvTeachDeck[] = [
  {
    title: 'Times tables and multiplying',
    blurb: 'Tables of 6, 7, 8 and 9, multiplying tens and hundreds, and multiplying a 3-digit number.',
    slides: [
      exWhy('mt-rows', 'Multiplying is equal groups', [
        ['7 × 6 means 7 groups of 6. Turning the rows into columns gives 6 groups of 7: the same total.', <Side>{bar([['', units(6)], ['', units(6)], ['', units(6)]])}<Eq>3 × 6 = 6 × 3</Eq></Side>],
        ['So you only need half the table: 6 × 9 is the same as 9 × 6.'],
      ]),
      exTrick('mt-nine', 'The 9 times table on your fingers', [
        ['Hold up 10 fingers. For 9 × 4, fold down the 4th finger. 3 fingers on the left, 6 on the right: 36.', <Lines lines={['9 × 4 = 36', '9 × 7 = 63', '9 × 8 = 72']} hi={0} />],
        ['Check: the two digits of any answer in the 9 table add up to 9.'],
        ['Or use 10 groups and take one group away: 9 × 8 = 80 − 8 = 72.'],
      ]),
      exTrick('mt-double', 'Double to reach 6 and 8', [
        ['6 × is double 3 ×. 8 × is double 4 ×.', <Lines lines={['3 × 7 = 21', '6 × 7 = 42', '4 × 7 = 28', '8 × 7 = 56']} hi={3} />],
      ]),
      ex('mt-tens', 'Multiplying tens and hundreds', [
        ['7 × 300 is 7 × 3 hundreds = 21 hundreds = 2100.', <Lines lines={['7 × 3 = 21', '7 × 3 hundreds = 21 hundreds', '= 2100']} hi={2} />],
        ['Use the basic fact, then the place stays with it.'],
      ]),
      ex('mt-col', 'Multiplying a 3-digit number', [
        ['245 × 4: multiply ones, tens and hundreds in turn, carrying as you go.', colSum(['245', '4', '980'], '×')],
        ['4 × 5 = 20 ones: write 0, carry 2 tens. 4 × 4 + 2 = 18 tens: write 8, carry 1 hundred. 4 × 2 + 1 = 9 hundreds.'],
      ]),
      wo('mt-wo', 'Forgetting the carry', ['245 × 4 = 860', 'the carried tens were dropped'], ['245 × 4 = 980', 'add each carried digit to the next place'], 'Write the small carried digit above the next column, and add it in.'),
      rem('mt-rem', 'Remember', [
        ['Swap', '6 × 9 = 9 × 6.'],
        ['Nines', '10 groups take away 1 group.'],
        ['Hundreds', 'Basic fact, then keep the place.'],
      ]),
      chk('mt-chk', [
        ['8 × 7', '56'],
        ['9 × 600', '5400'],
        ['307 × 6', '1842'],
      ]),
    ],
  },
  {
    title: 'Dividing and "times as many"',
    blurb: 'Sharing and grouping, long division, remainders in real life, and models for "times as many".',
    slides: [
      exWhy('dv-share', 'Division undoes multiplication', [
        ['56 ÷ 7 asks "7 times what is 56?" Use the table backwards.', <Eq>7 × 8 = 56, so 56 ÷ 7 = 8</Eq>],
        ['It can mean sharing (56 shared among 7) or grouping (how many 7s in 56). Both give 8.'],
      ]),
      ex('dv-long', 'Dividing place by place', [
        ['916 ÷ 4: start with the biggest place.', <Lines lines={['9 hundreds ÷ 4 = 2 hundreds R 1 hundred', '11 tens ÷ 4 = 2 tens R 3 tens', '36 ones ÷ 4 = 9 ones', '916 ÷ 4 = 229']} hi={3} />],
        ['Each remainder is changed into the next place down, just like regrouping in subtraction.'],
        ['Check: 4 × 229 = 916.'],
      ]),
      exReal('dv-rem', 'What to do with the remainder', [
        ['70 tarts in boxes of 8: 70 ÷ 8 = 8 R 6. The 6 leftover tarts still need a box: *9 boxes*.'],
        ['42 papayas in bags of 8: 42 ÷ 8 = 5 R 2. Only *5 full bags*; the 2 left over do not make a bag.'],
        ['Read the question: "how many boxes are needed" rounds up; "how many full bags" drops the remainder.'],
      ]),
      ex('dv-times', '"Times as many" in units', [
        ['Xin Yi has 4 times as many buttons as Nadia. Nadia is 1 unit; Xin Yi is 4 units.', bar([['Nadia', units(1)], ['Xin Yi', units(4)]], [], { text: '72', from: 1, to: 1 })],
        ['4 units = 72, so 1 unit = 72 ÷ 4 = 18. Together: 5 units = 90.'],
      ]),
      wk('dv-wk', 'Sharing a total', 'Arvind and Yong Jie have 384 postcards. Arvind has 3 times as many as Yong Jie. How many does Yong Jie have?', [
        ['Yong Jie 1 unit, Arvind 3 units', '', bar([['Yong Jie', units(1)], ['Arvind', units(3)]])],
        ['4 units = 384', 'Add the units of both bars.'],
        ['1 unit = 384 ÷ 4 = 96', ''],
      ], '96 postcards'),
      wo('dv-wo', 'Adding the units wrongly', ['3 times as many, total 384: 384 ÷ 3 = 128'], ['1 unit + 3 units = 4 units: 384 ÷ 4 = 96'], 'Count every unit in the model, not just the "times" number.'),
      rem('dv-rem2', 'Remember', [
        ['Backwards table', '56 ÷ 7: 7 × ? = 56.'],
        ['Remainder', 'Round up for "needed", drop it for "full".'],
        ['Units', 'Draw them, count them all, then divide.'],
      ]),
      chk('dv-chk', [
        ['539 ÷ 6', '89 R 5'],
        ['75 muffins, boxes of 8. Least number of boxes?', '10'],
        ['A bag costs 3 times as much as $58 shoes. Cost of the bag?', '$174'],
      ]),
    ],
  },
]

const C4: AvTeachDeck[] = [
  {
    title: 'Equivalent fractions and comparing',
    blurb: 'What a fraction is, equivalent fractions, simplest form, and comparing fractions.',
    slides: [
      exWhy('fr-what', 'Equal parts of one whole', [
        ['A fraction counts equal parts. 3/8: the whole is cut into 8 equal parts and 3 are taken.', fbar(8, 3)],
        ['The bottom number names the size of the part. The top number counts how many.'],
      ]),
      exWhy('fr-eq', 'Cutting again does not change the amount', [
        ['Cut every half into 2 and 1/2 becomes 2/4. Cut every half into 3 and it becomes 3/6. The shaded part never changes size.', <Col>{fbar(2, 1)}{fbar(4, 2)}{fbar(6, 3)}</Col>],
        ['So multiply top and bottom by the same number and the fraction stays equal.', <Eq>2/5 = 4/10 = 6/15</Eq>],
      ]),
      exTrick('fr-simple', 'Simplest form: divide both by the same number', [
        ['6/10: both 6 and 10 can be divided by 2.', <Eq>6/10 = 3/5</Eq>],
        ['Keep going until no number other than 1 divides both.'],
      ]),
      ex('fr-cmp', 'Comparing fractions', [
        ['Same bottom number: the bigger top wins. 5/9 < 7/9.'],
        ['Same top number: the *smaller* bottom wins, because the parts are bigger. 4/7 > 4/9.', <Col>{fbar(7, 4)}{fbar(9, 4)}</Col>],
        ['Different bottoms: make them the same first. 2/3 = 6/9, and 6/9 > 5/9.'],
      ]),
      wo('fr-wo', 'Bigger number, bigger fraction?', ['4/9 > 4/7 because 9 > 7'], ['4/9 < 4/7: ninths are smaller pieces than sevenths'], 'Cutting into more parts makes each part smaller.'),
      rem('fr-rem', 'Remember', [
        ['Fraction', 'Bottom: size of part. Top: how many parts.'],
        ['Equivalent', '× or ÷ top and bottom by the same number.'],
        ['Compare', 'Make the bottoms the same, then compare the tops.'],
      ]),
      chk('fr-chk', [
        ['Which is equivalent to 2/5: 6/15 or 4/15?', '6/15'],
        ['Write 9/12 in simplest form.', '3/4'],
        ['Which is greater, 5/6 or 2/3?', '5/6', '2/3 = 4/6'],
      ]),
    ],
  },
  {
    title: 'Adding and subtracting fractions',
    blurb: 'Adding and subtracting fractions with the same or related denominators, and fractions of a whole in word problems.',
    slides: [
      exWhy('fa-same', 'Same-size parts can be counted together', [
        ['2/7 + 3/7: sevenths plus sevenths. Count them: 5 sevenths.', <Eq>2/7 + 3/7 = 5/7</Eq>],
        ['The bottom number stays: it only names the size of each part. Never add the bottom numbers.'],
      ]),
      ex('fa-related', 'Make the parts the same size first', [
        ['1/3 + 5/12: thirds and twelfths are different sizes. 1 third = 4 twelfths.', <Lines lines={['1/3 = 4/12', '4/12 + 5/12 = 9/12', '9/12 = 3/4']} hi={2} />],
        ['Then give the answer in its simplest form.'],
      ]),
      ex('fa-whole', 'Taking away from 1 whole', [
        ['1 whole = 6/6 = 8/8, whatever the bottom number is.', <Eq>1 − 2/3 = 3/3 − 2/3 = 1/3</Eq>],
      ]),
      wk('fa-wk', 'Cloth for a cushion and a bag', 'Mrs Ismail used 1/6 of a cloth for a cushion and 1/2 for a bag. What fraction did she use altogether?', [
        ['1/2 = 3/6', 'Change halves into sixths.'],
        ['1/6 + 3/6 = 4/6', ''],
        ['4/6 = 2/3', 'Simplest form.'],
      ], '2/3', fbar(6, 4)),
      wo('fa-wo', 'Adding the bottoms', ['1/4 + 2/4 = 3/8'], ['1/4 + 2/4 = 3/4'], '3/8 is less than 1/2, yet 2/4 alone is already 1/2. Quarters stay quarters.'),
      rem('fa-rem', 'Remember', [
        ['Same bottoms', 'Add or take away the tops; keep the bottom.'],
        ['Different bottoms', 'Change one so the parts match.'],
        ['1 whole', '1 = 3/3 = 6/6 = 12/12.'],
      ]),
      chk('fa-chk', [
        ['3/10 + 1/2', '4/5', '1/2 = 5/10, 8/10 = 4/5'],
        ['1/2 − 1/6', '1/3'],
        ['1 − 5/8', '3/8'],
      ]),
    ],
  },
]

/** P3 teaching decks, by chapter. */
export const TEACH: Record<number, AvTeachDeck[]> = { 1: C1, 2: C2, 3: C3, 4: C4, 5: C5, 6: C6, 7: C7, 8: C8, 9: C9, 10: C10, 11: C11 }
