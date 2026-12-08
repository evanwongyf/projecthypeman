import { Eq, chk, ex, exReal, exTrick, exWhy, rem, tw, wk, wo } from '../teach'
import type { AvTeachDeck } from './build'
import { cards, numLine } from './figs-p4'
import { C5, C6, C7, C8 } from './teach-p4b'
import { C9, C10, C11, C12, C13 } from './teach-p4c'
import { Col, Lines, Side, Table, Tag, bar, units } from './vis'

/** P4 teaching decks for chapters 1 to 4: big numbers, factors and multiples, × and ÷, fractions. */

/** n equal parts with the first k in one colour and the rest dashed. */
const part = (n: number, k: number, text = '', tone = 0): [number, string?, number?, boolean?][] =>
  Array.from({ length: n }, (_, i) => [1, i === Math.floor((k - 1) / 2) ? text : '', tone, i >= k])

const C1: AvTeachDeck[] = [
  {
    title: 'Place value up to 100 000',
    blurb: 'The ten thousands place, value and expanded form, words and numerals, comparing, and number patterns.',
    slides: [
      exWhy('n-chart', 'A new place on the left', [
        ['10 thousands make *1 ten thousand*. It gets its own column, just to the left of the thousands.', <Table rows={[['Ten thousands', 'Thousands', 'Hundreds', 'Tens', 'Ones'], ['4', '7', '0', '5', '2']]} hi={[0]} />],
        ['Each place is worth 10 of the place to its right. Move one step left and the value grows ten times.', <Lines lines={['10 ones = 1 ten', '10 tens = 1 hundred', '10 hundreds = 1 thousand', '10 thousands = 1 ten thousand']} hi={3} />],
        ['Write a space every 3 digits from the right, so the number reads in two chunks: *47 052*.'],
      ]),
      ex('n-value', 'Digit, place and value', [
        ['In 47 052 the digit 7 sits in the thousands place. Its *value* is 7 thousands.', <Side><Tag big="7" small="the digit" /><Tag big="thousands" small="the place" tone="#9fd3ff" /><Tag big="7000" small="the value" tone="#b7f0a0" /></Side>],
        ['The same digit can be worth very different amounts. In 70 452 the 7 is worth 70 000.'],
        ['Expanded form splits a number by place: add the values back to check.', <Eq>47 052 = 40 000 + 7000 + 50 + 2</Eq>],
      ]),
      exTrick('n-words', 'Reading it aloud in two chunks', [
        ['Say the part before the space, then the word *thousand*, then the rest.', <Lines lines={['47 052', 'forty-seven thousand', 'and fifty-two']} hi={1} />],
        ['A zero place is simply skipped when you say it. No hundreds in 47 052, so no "hundred" is said.'],
        ['Going the other way, fill every place. "Sixty thousand and eight" needs zeros to hold the empty places.', <Eq>60 008</Eq>],
      ]),
      ex('n-compare', 'Comparing and ordering', [
        ['Line the numbers up by place. Start from the *left* and find the first place where the digits differ.', <Table rows={[['', 'TTh', 'Th', 'H', 'T', 'O'], ['A', '5', '3', '8', '1', '0'], ['B', '5', '3', '2', '9', '9']]} hi={[3]} />],
        ['Ten thousands match, thousands match, hundreds differ: 8 > 2, so *A is greater*, whatever comes after.'],
        ['A number with more digits is always greater: 10 000 is bigger than 9999.'],
      ]),
      ex('n-pattern', 'Number patterns', [
        ['Find the rule by taking one number from the next. Check it works all the way along.', <Lines lines={['16 300, 15 550, 14 800, …', '16 300 − 15 550 = 750', 'Each number is 750 less']} hi={2} />],
        ['For a number far along, count the *jumps*, not the numbers. The 15th number is 14 jumps after the 1st.', <Lines lines={['1st = 18, jump = 7', '15th = 18 + 14 × 7', '= 18 + 98', '= 116']} hi={3} />],
      ]),
      wk('n-wk', 'Making numbers from digit cards', 'Use all the cards 8, 0, 3, 5, 1 to make the greatest odd number.', [
        ['Odd: the ones digit must be 1, 3 or 5', ''],
        ['Keep the biggest digits for the left: put 1 in the ones place', 'Giving up the smallest odd digit costs the least.'],
        ['Order the rest from greatest: 8, 5, 3, 0', ''],
        ['85 301', ''],
      ], '85 301', cards([8, 0, 3, 5, 1])),
      wo('n-wo', 'Zeros hold places', ['Seventy thousand and four = 7004', 'only 4 digits: it reads seven thousand'], ['Seventy thousand and four = 70 004', '5 digits, zeros in the empty places'], 'Any number in the ten thousands has exactly 5 digits. Count them before you finish.'),
      rem('n-rem', 'Remember', [
        ['Places', 'Ten thousands, thousands, hundreds, tens, ones.'],
        ['Value', 'Digit × its place: the 7 in 47 052 is 7000.'],
        ['Compare', 'Start from the left, stop at the first difference.'],
        ['Pattern', 'The nth number is (n − 1) jumps after the 1st.'],
      ]),
      chk('n-chk', [
        ['What is the value of the digit 6 in 46 215?', '6000', 'It is in the thousands place'],
        ['Write ninety thousand and thirty in numerals.', '90 030'],
        ['Find the 10th number: 5, 12, 19, 26, …', '68', '5 + 9 × 7'],
      ]),
    ],
  },
  {
    title: 'Rounding',
    blurb: 'Rounding to the nearest 10, 100 and 1000, working back from a rounded number, and rounding in word problems.',
    slides: [
      exWhy('r-line', 'Rounding means "which is nearer?"', [
        ['47 961 lies between 47 900 and 48 000. It is much closer to 48 000.', numLine(10, [[0, '47 900'], [5, '47 950'], [10, '48 000']], [[6, '47 961']], [5])],
        ['The halfway point, 47 950, rounds *up* by agreement. Anything at or past halfway goes to the bigger number.'],
      ]),
      exTrick('r-door', 'Look next door', [
        ['Find the place you are rounding to. Then look at the digit *just to its right*. That one digit decides.', <Lines lines={['Round 47 961 to the nearest 100', 'Hundreds digit: 9', 'Next door (tens): 6']} hi={2} />],
        ['5 or more: round up. 4 or less: stay. Then every digit after the rounding place becomes 0.', <Lines lines={['6 is 5 or more: round up', '47 961 ≈ 48 000']} hi={1} />],
        ['Rounding up a 9 carries, just like adding: 47 9__ becomes 48 0__.'],
      ]),
      ex('r-places', 'Nearest 10, 100 or 1000', [
        ['The same number rounds differently depending on the place you choose.', <Table rows={[['Round 36 482 to the nearest', 'Look at', 'Answer'], ['10', '2', '36 480'], ['100', '8', '36 500'], ['1000', '4', '36 000']]} />],
        ['Always read which place the question asks for before you look next door.'],
      ]),
      exWhy('r-back', 'Working back from a rounded number', [
        ['"A number is 8300 to the nearest ten." Which numbers could it be? Picture the numbers that are nearer 8300 than any other ten.', numLine(10, [[0, '8295'], [5, '8300'], [10, '8305']], [], [5])],
        ['8295 rounds up to 8300, but 8294 rounds down to 8290. 8304 rounds down to 8300, but 8305 rounds up to 8310.', <Lines lines={['Smallest: 8295', 'Greatest: 8304']} />],
        ['The smallest is half a step *below*. The greatest is just under half a step *above*.'],
      ]),
      wk('r-wk', 'Rounding in a word problem', 'A stadium had 38 547 people at a match. Round the number to the nearest thousand.', [
        ['Thousands digit: 8', ''],
        ['Next door (hundreds): 5', ''],
        ['5 or more: round up', ''],
        ['38 547 ≈ 39 000', ''],
      ], 'About 39 000 people'),
      wo('r-wo', 'Only look next door', ['Round 2449 to the nearest 100:', '2449 → 2450 → 2500'], ['Round 2449 to the nearest 100:', 'tens digit 4: 2449 ≈ 2400'], 'Never round in steps. Look at one digit, the one next to the rounding place, and decide once.'),
      rem('r-rem', 'Remember', [
        ['Next door', 'The digit to the right of the rounding place decides.'],
        ['5 or more', 'Round up. 4 or less: stay.'],
        ['After', 'Every digit after the rounding place becomes 0.'],
        ['Working back', 'Smallest = half a step below, greatest = just under half a step above.'],
      ]),
      chk('r-chk', [
        ['Round 73 649 to the nearest hundred.', '73 600', 'Tens digit 4: stay'],
        ['Round 59 970 to the nearest ten.', '59 970', 'It is already a ten'],
        ['A number is 5000 to the nearest hundred. What is the smallest it could be?', '4950'],
      ]),
    ],
  },
]

const C2: AvTeachDeck[] = [
  {
    title: 'Factors',
    blurb: 'What a factor is, factor pairs, listing every factor without missing one, and testing a factor.',
    slides: [
      exReal('f-rect', 'Factors as rectangles', [
        ['12 chairs can be set out in neat rows in only a few ways: 1 row of 12, 2 rows of 6, 3 rows of 4.', <Side>{bar([['', units(12)]])}{bar([['', units(6)], ['', units(6)]])}</Side>],
        ['The numbers of rows and chairs per row, 1, 2, 3, 4, 6 and 12, are the *factors* of 12. A factor divides the number exactly, with nothing left over.'],
      ]),
      exTrick('f-pairs', 'Find factors in pairs', [
        ['Factors come in pairs that multiply to the number. Start at 1 and climb.', <Lines lines={['48 = 1 × 48', '= 2 × 24', '= 3 × 16', '= 4 × 12', '= 6 × 8']} hi={4} />],
        ['Stop when the pairs meet or cross: after 6 × 8 the next would be 8 × 6, which you already have.'],
        ['Write the list from the outside in, like a rainbow: 1, 2, 3, 4, 6, 8, 12, 16, 24, 48.'],
      ]),
      ex('f-facts', 'Facts about factors', [
        ['1 is a factor of every number. Every number is a factor of itself.', <Side><Tag big="1" small="always a factor" /><Tag big="n" small="its own factor" tone="#9fd3ff" /></Side>],
        ['A factor is never bigger than the number. So a number has only a few factors, and you can list them all.'],
      ]),
      ex('f-test', 'Is it a factor?', [
        ['Divide. If there is no remainder, it is a factor.', <Lines lines={['98 ÷ 7 = 14', 'No remainder: 7 is a factor of 98']} hi={1} />],
        ['Quick checks: 2 is a factor of every even number. 5 is a factor when the number ends in 0 or 5. 10 when it ends in 0.'],
      ]),
      ex('f-common', 'Common factors', [
        ['A *common factor* is in both lists. List the factors of each number, then ring the ones that appear twice.', <Table rows={[['24', '1', '2', '3', '4', '6', '8', '12', '24'], ['36', '1', '2', '3', '4', '6', '9', '12', '18, 36']]} />],
        ['Common factors of 24 and 36: 1, 2, 3, 4, 6, 12. The greatest is 12.'],
      ]),
      wk('f-wk', 'Sharing into equal groups', '24 pens and 36 pencils are packed into bags. Each bag has the same number of pens and the same number of pencils, with none left. What is the greatest number of bags?', [
        ['The number of bags must divide 24 and 36 exactly', ''],
        ['Common factors: 1, 2, 3, 4, 6, 12', ''],
        ['Greatest = 12', ''],
      ], '12 bags'),
      wo('f-wo', 'Do not stop too early', ['Factors of 20: 1, 2, 4, 5', 'missed the partners'], ['20 = 1 × 20 = 2 × 10 = 4 × 5', 'Factors: 1, 2, 4, 5, 10, 20'], 'Every factor you find brings its partner. Write the pairs first, then the list.'),
      rem('f-rem', 'Remember', [
        ['Factor', 'Divides the number exactly.'],
        ['Pairs', 'Climb from 1, stop when the pairs meet.'],
        ['Always', '1 and the number itself.'],
        ['Common factor', 'In both lists.'],
      ]),
      chk('f-chk', [
        ['List all the factors of 18.', '1, 2, 3, 6, 9, 18', '1 × 18, 2 × 9, 3 × 6'],
        ['Is 6 a factor of 74?', 'No', '74 ÷ 6 = 12 remainder 2'],
        ['Find the common factors of 12 and 18.', '1, 2, 3, 6'],
      ]),
    ],
  },
  {
    title: 'Multiples',
    blurb: 'Multiples from the times tables, testing a multiple, common multiples, and word problems that use them.',
    slides: [
      ex('m-what', 'What is a multiple?', [
        ['The multiples of 7 are the answers in the 7 times table: 7, 14, 21, 28, …', numLine(4, [[0, '0'], [1, '7'], [2, '14'], [3, '21'], [4, '28']], [])],
        ['The list never ends. The 8th multiple of 7 is 8 × 7 = 56.'],
      ]),
      exWhy('m-link', 'Factors and multiples are two sides of one fact', [
        ['One multiplication gives both words.', <Eq>4 × 6 = 24</Eq>],
        ['4 and 6 are *factors* of 24. 24 is a *multiple* of 4 and a multiple of 6.', <Side><Tag big="factors" small="the small numbers in" /><Tag big="multiple" small="the big number out" tone="#9fd3ff" /></Side>],
        ['So "Is 63 a multiple of 9?" is the same question as "Is 9 a factor of 63?". 63 ÷ 9 = 7 exactly, so yes.'],
      ]),
      ex('m-common', 'Common multiples', [
        ['List the multiples of the bigger number and stop at the first one the smaller number divides.', <Lines lines={['Multiples of 12: 12, 24, 36, 48', 'Multiples of 8: 8, 16, 24, 32, 40, 48', 'Common: 24, 48, …']} hi={2} />],
        ['After the first common multiple, the rest are its multiples: 24, 48, 72, …'],
      ]),
      exReal('m-bus', 'When things happen together', [
        ['Bus A comes every 8 minutes, Bus B every 12 minutes. Both leave at 7 am. When do they next leave together?', <Lines lines={['A: 8, 16, 24, 32, …', 'B: 12, 24, 36, …', 'Together after 24 min']} hi={2} />],
        ['"Together again" or "the same number of things" is a sign to use *common multiples*. "Shared out with none left" is a sign for *common factors*.'],
      ]),
      wk('m-wk', 'A number puzzle', 'A number is a multiple of 9. It is between 40 and 50. What is the number?', [
        ['Multiples of 9: 36, 45, 54', ''],
        ['Only 45 is between 40 and 50', ''],
      ], '45'),
      tw('m-two', 'Two ways to find the first common multiple', 'Find the first common multiple of 6 and 8.', ['List both', ['6, 12, 18, 24', '8, 16, 24', 'First common: 24']], ['Test the bigger list', ['8: 6 does not divide it', '16: no', '24: yes, 24 ÷ 6 = 4']], 'Testing the bigger number’s multiples is quicker: you only write one list.'),
      rem('m-rem', 'Remember', [
        ['Multiple', 'In the times table: n × 1, n × 2, n × 3, …'],
        ['Link', 'If a is a factor of b, then b is a multiple of a.'],
        ['Common multiple', 'In both lists. "Together again" problems.'],
        ['Common factor', '"Shared with none left" problems.'],
      ]),
      chk('m-chk', [
        ['Find the 6th multiple of 8.', '48'],
        ['Find the first two common multiples of 4 and 6.', '12 and 24'],
        ['Is 84 a multiple of 7?', 'Yes', '84 ÷ 7 = 12'],
      ]),
    ],
  },
]

const C3: AvTeachDeck[] = [
  {
    title: 'Multiplying and long division',
    blurb: 'Multiplying by 1- and 2-digit numbers, long division, zeros in the quotient, checking, and remainders.',
    slides: [
      exWhy('x-split', 'Multiplying by a 2-digit number', [
        ['607 × 48 is 607 × 40 plus 607 × 8. Do the two smaller sums, then add.', <Lines lines={['607 × 8 = 4856', '607 × 40 = 24 280', '4856 + 24 280 = 29 136']} hi={2} />],
        ['That is why the second row starts with a 0: you are multiplying by 4 *tens*.', <Table rows={[['', '', '6', '0', '7'], ['×', '', '', '4', '8'], ['', '4', '8', '5', '6'], ['2', '4', '2', '8', '0'], ['2', '9', '1', '3', '6']]} hi={[3]} />],
      ]),
      ex('x-div', 'Long division: divide, multiply, subtract, bring down', [
        ['Start with the biggest place. 9 thousands ÷ 4 = 2 thousands, with 1 thousand left.', <Lines lines={['9 ÷ 4 = 2 r 1', 'Bring down 3: 13 ÷ 4 = 3 r 1', 'Bring down 6: 16 ÷ 4 = 4', 'Bring down 2: 2 ÷ 4 = 0 r 2']} hi={0} />],
        ['Repeat the same four moves for each place.', <Eq>9362 ÷ 4 = 2340 r 2</Eq>],
        ['If a place is too small to divide, write *0* in the answer for it. Leaving the gap shifts every digit.'],
      ]),
      exTrick('x-check', 'Check by multiplying back', [
        ['Quotient × divisor + remainder must give the number you started with.', <Lines lines={['2340 × 4 = 9360', '9360 + 2 = 9362']} hi={1} />],
        ['The remainder must be *smaller* than the divisor. A remainder of 5 when dividing by 4 means you can share one more.'],
      ]),
      exReal('x-rem', 'What to do with the remainder', [
        ['100 pupils, 8 to a van. 100 ÷ 8 = 12 r 4. Those 4 pupils still need a ride.', <Tag big="13 vans" small="round up" />],
        ['$100, $8 per book. 100 ÷ 8 = 12 r 4. $4 is not enough for another book.', <Tag big="12 books" small="drop the remainder" tone="#9fd3ff" />],
        ['Read the story: does the leftover need its own group, or is it simply left over?'],
      ]),
      wk('x-wk', 'Multiply then share', 'A baker made 24 trays of 36 buns. She packed them in boxes of 8. How many boxes did she fill?', [
        ['24 × 36 = 864 buns', ''],
        ['864 ÷ 8 = 108', ''],
      ], '108 boxes'),
      wo('x-wo', 'Keep the zero', ['618 ÷ 3 = 26', 'skipped the tens place'], ['618 ÷ 3 = 206', '1 ten ÷ 3 = 0 tens: write 0'], 'Every place you bring down gives a digit in the answer, even if that digit is 0.'),
      rem('x-rem2', 'Remember', [
        ['× 2-digit', 'Two rows: × ones, × tens (start with 0), then add.'],
        ['Long division', 'Divide, multiply, subtract, bring down.'],
        ['Check', 'Quotient × divisor + remainder.'],
        ['Remainder', 'Smaller than the divisor. Round up or drop it as the story needs.'],
      ]),
      chk('x-chk', [
        ['Find 2875 × 6.', '17 250'],
        ['Find 3518 ÷ 9.', '390 r 8'],
        ['50 eggs go into trays of 6. How many trays are needed for all the eggs?', '9', '50 ÷ 6 = 8 r 2: one more tray'],
      ]),
    ],
  },
  {
    title: 'Word problems with units',
    blurb: 'Times as many, total and difference, before and after, constant difference, and excess and shortage.',
    slides: [
      ex('u-times', 'Times as many: draw units', [
        ['"Ali has 3 times as many stickers as Ben." Ben is 1 unit, Ali is 3 units.', bar([['Ben', units(1)], ['Ali', units(3)]])],
        ['Then the story gives a number for some units. Find 1 unit first, then whatever is asked.', <Lines lines={['Together 4 units = 96', '1 unit = 96 ÷ 4 = 24', 'Ali = 3 × 24 = 72']} hi={2} />],
      ]),
      ex('u-sumdiff', 'Total and difference', [
        ['Two numbers add up to 86 and one is 28 more. Cut off the extra 28 so the bars are equal.', bar([['Cap', [[3, 'cap', 0]]], ['Bag', [[3, 'cap', 0], [2, '$28', 1]]]], [], { text: '$86' })],
        ['Take the difference away, then halve.', <Lines lines={['86 − 28 = 58', '2 caps = 58', '1 cap = 29', 'Bag = 29 + 28 = 57']} hi={3} />],
      ]),
      exWhy('u-before', 'Before and after: find what does not change', [
        ['Haziq had twice as many beads as Fikri. Fikri lost 56. Then Haziq had 6 times as many. Haziq’s beads *did not change*.', bar([['Haziq', units(6, '', 0)], ['Fikri before', units(3, '', 1)], ['Fikri after', [...units(1, '', 1), [2, 'lost 56', 1, true]]]])],
        ['Give the unchanged amount the same number of units in both: Haziq = 6 units. Then Fikri went from 3 units to 1 unit.', <Lines lines={['2 units = 56', '1 unit = 28', 'Haziq = 6 × 28 = 168']} hi={2} />],
      ]),
      exTrick('u-const', 'Constant difference', [
        ['A mother is 30 years older than her son. In 10 years she is *still* 30 years older. Ages go up together.', bar([['Son', [[2, 'son', 0]]], ['Mother', [[2, 'son', 0], [3, '30', 1]]]])],
        ['When both sides get the same amount, or both lose the same amount, the *difference stays the same*. Draw the difference first.'],
      ]),
      exWhy('u-give', 'Giving to each other', [
        ['When Haziq gives Jun Kai 1 badge, Haziq has 1 less and Jun Kai has 1 more. The gap closes by *2*.', <Lines lines={['Haziq had 38 more', 'After: Jun Kai has 6 more', 'Gap changed by 38 + 6 = 44', 'Badges given = 44 ÷ 2 = 22']} hi={3} />],
      ]),
      exWhy('u-excess', 'Excess and shortage', [
        ['If each pupil gets 5 sweets, 8 are left. If each gets 7, 10 more are needed. Going from 5 to 7 uses 2 more per pupil.', <Lines lines={['Extra sweets needed: 8 + 10 = 18', 'Each pupil takes 2 more', 'Pupils = 18 ÷ 2 = 9', 'Sweets = 9 × 5 + 8 = 53']} hi={2} />],
        ['The leftover and the shortage together are what the bigger share needs.'],
      ]),
      wk('u-wk', 'Units and an extra amount', 'A pen costs $4 more than a ruler. 3 pens and 2 rulers cost $37. Find the cost of a ruler.', [
        ['Pen = 1 unit + $4, ruler = 1 unit', ''],
        ['3 pens + 2 rulers = 5 units + $12', ''],
        ['5 units = $37 − $12 = $25', ''],
        ['1 unit = $5', ''],
      ], '$5'),
      rem('u-rem', 'Remember', [
        ['Units', 'Draw bars, find 1 unit first.'],
        ['Before/after', 'Keep the unchanged amount the same in both.'],
        ['Constant difference', 'Same added to both: gap stays.'],
        ['Giving', 'Each item given changes the gap by 2.'],
      ]),
      chk('u-chk', [
        ['A and B have 120 stamps altogether. A has 3 times as many as B. How many has A?', '90', '4 units = 120'],
        ['Two numbers add up to 50. Their difference is 14. Find the bigger number.', '32', '(50 + 14) ÷ 2'],
      ]),
    ],
  },
]

const C4: AvTeachDeck[] = [
  {
    title: 'Mixed numbers and improper fractions',
    blurb: 'Equivalent fractions, simplest form, mixed numbers and improper fractions on a line, and comparing them.',
    slides: [
      exWhy('fr-equiv', 'Same amount, smaller pieces', [
        ['Cut each half into 2: 1/2 becomes 2/4. Cut each into 3: 3/6. The shaded part never changes size.', <Col>{bar([['1/2', part(2, 1, '', 0)], ['2/4', part(4, 2, '', 0)], ['3/6', part(6, 3, '', 0)]])}</Col>],
        ['So multiplying or dividing the top and bottom by the *same number* gives an equal fraction.', <Eq>1/2 = 2/4 = 3/6</Eq>],
        ['Simplest form: divide top and bottom by a common factor until only 1 divides both. 8/12 = 2/3.'],
      ]),
      ex('fr-improper', 'More than a whole', [
        ['7/4 means seven quarters. Four quarters make a whole, with 3 quarters over.', bar([['', [...part(4, 4, '1 whole', 0), ...part(4, 3, '3/4', 1)]]])],
        ['7/4 is an *improper fraction*: the top is bigger than the bottom. 1 3/4 is the *mixed number* for the same amount.', <Eq>7/4 = 1 3/4</Eq>],
      ]),
      exTrick('fr-convert', 'Converting both ways', [
        ['Improper to mixed: how many wholes fit? Divide the top by the bottom; the remainder stays on top.', <Lines lines={['17/5: 17 ÷ 5 = 3 r 2', '17/5 = 3 2/5']} hi={1} />],
        ['Mixed to improper: count all the pieces. Wholes × bottom, plus the top.', <Lines lines={['2 3/8: 2 × 8 = 16 eighths', '16 + 3 = 19', '2 3/8 = 19/8']} hi={2} />],
      ]),
      ex('fr-line', 'Mixed numbers on a number line', [
        ['Count the small steps between whole numbers to find what each step is worth.', numLine(8, [[0, '1'], [4, '2'], [8, '3']], [[7, 'B']], [4])],
        ['4 steps from 1 to 2, so each step is 1/4. B is 3 steps past 2: B = 2 3/4.'],
      ]),
      ex('fr-compare', 'Comparing fractions', [
        ['Same bottom: compare the tops. 5/8 > 3/8.', <Side><Tag big="5/8 > 3/8" small="same size pieces" /><Tag big="3/4 > 3/5" small="same number of pieces" tone="#9fd3ff" /></Side>],
        ['Same top: the *smaller* bottom means bigger pieces, so 3/4 > 3/5.'],
        ['Otherwise, rename to the same bottom, or compare each with 1/2: 4/9 is just under a half and 5/8 is over.'],
      ]),
      wo('fr-wo', 'Bigger bottom, smaller piece', ['1/5 > 1/3 because 5 > 3'], ['1/3 > 1/5: share among 3 and each gets more'], 'The bottom tells how many pieces the whole is cut into. More pieces means each one is smaller.'),
      rem('fr-rem', 'Remember', [
        ['Equivalent', 'Same number × or ÷ on top and bottom.'],
        ['Improper → mixed', 'Top ÷ bottom: wholes, remainder on top.'],
        ['Mixed → improper', 'Wholes × bottom + top.'],
        ['Compare', 'Same bottom: compare tops. Same top: smaller bottom wins.'],
      ]),
      chk('fr-chk', [
        ['Write 23/6 as a mixed number.', '3 5/6'],
        ['Write 4 2/3 as an improper fraction.', '14/3'],
        ['Write 12/18 in its simplest form.', '2/3'],
      ]),
    ],
  },
  {
    title: 'Adding and subtracting fractions',
    blurb: 'Like, related and unrelated fractions, fractions from wholes, mixed numbers, and word problems.',
    slides: [
      exWhy('fa-like', 'Same pieces: add the tops', [
        ['2 eighths and 3 eighths make 5 eighths, just as 2 apples and 3 apples make 5 apples. The bottom names the piece; it does not change.', bar([['2/8', part(8, 2, '', 0)], ['3/8', part(8, 3, '', 1)], ['5/8', part(8, 5, '', 2)]])],
        ['Then simplify if you can.', <Lines lines={['2/8 + 3/8 = 5/8', '5/8 + 1/8 = 6/8 = 3/4']} hi={1} />],
      ]),
      ex('fa-related', 'Related fractions: rename one', [
        ['Halves, quarters and eighths are related: 4 is 2 × 2, 8 is 4 × 2. Rename the bigger pieces into the smaller ones.', <Lines lines={['3/4 + 1/8', '= 6/8 + 1/8', '= 7/8']} hi={2} />],
        ['Unrelated, like 1/3 and 1/4: rename both to a common bottom, a multiple of 3 and of 4.', <Lines lines={['1/3 + 1/4', '= 4/12 + 3/12', '= 7/12']} hi={2} />],
      ]),
      exTrick('fa-whole', 'Taking a fraction from a whole number', [
        ['Break one whole into pieces first. 1 = 5/5, 3 = 2 + 5/5.', <Lines lines={['3 − 2/5', '= 2 5/5 − 2/5', '= 2 3/5']} hi={2} />],
      ]),
      ex('fa-mixed', 'Mixed numbers: wholes, then parts', [
        ['Add the wholes and the fractions separately. If the fraction goes over 1, carry a whole.', <Lines lines={['2 3/4 + 1 2/4', '= 3 5/4', '= 4 1/4']} hi={2} />],
        ['Subtracting: if the top fraction is too small, rename one whole.', <Lines lines={['4 1/4 − 1 3/4', '= 3 5/4 − 1 3/4', '= 2 2/4 = 2 1/2']} hi={2} />],
      ]),
      wk('fa-wk', 'Fraction left', 'Mrs Lim used 1/4 of a cake on Monday and 3/8 of it on Tuesday. What fraction of the cake was left?', [
        ['Used = 1/4 + 3/8', ''],
        ['= 2/8 + 3/8 = 5/8', ''],
        ['Left = 1 − 5/8', ''],
        ['= 3/8', ''],
      ], '3/8', bar([['Cake', [[2, 'Mon', 0], [3, 'Tue', 1], [3, 'left', 2, true]]]])),
      wo('fa-wo', 'Never add the bottoms', ['1/2 + 1/4 = 2/6'], ['1/2 + 1/4 = 2/4 + 1/4 = 3/4'], 'Half a pizza and a quarter is more than a half. 2/6 is less than a half, so it cannot be right.'),
      rem('fa-rem', 'Remember', [
        ['Same bottom', 'Add or take the tops.'],
        ['Different bottoms', 'Rename to a common bottom first.'],
        ['From a whole', '1 = 5/5, 8/8, …'],
        ['Mixed', 'Wholes and parts separately, carry or rename.'],
      ]),
      chk('fa-chk', [
        ['Find 5/6 − 1/3.', '1/2', '5/6 − 2/6 = 3/6'],
        ['Find 2 − 3/8.', '1 5/8'],
        ['Find 1 2/3 + 2 2/3.', '4 1/3'],
      ]),
    ],
  },
]

/** P4 teaching decks, by chapter. */
export const TEACH: Record<number, AvTeachDeck[]> = { 1: C1, 2: C2, 3: C3, 4: C4, 5: C5, 6: C6, 7: C7, 8: C8, 9: C9, 10: C10, 11: C11, 12: C12, 13: C13 }
