import { chk, ex, exReal, exTrick, exWhy, rem, tw, wk, wo } from '../teach'
import type { AvTeachDeck } from './build'
import { array, blocks, bond, cells, dcards, groups, money, pie, ruler2, tags } from './figs-p2'
import { boxes, colSum, coins } from './figs-p3'
import { C7, C8, C9, C10, C11 } from './teach-p2b'
import { Lines, Side, Table, Tag, bar, units } from './vis'

/** P2 teaching decks for chapters 1 to 6: numbers to 1000, + and −, × and ÷, fractions, money, length. */

const C1: AvTeachDeck[] = [
  {
    title: 'Numbers up to 1000',
    blurb: 'Hundreds, tens and ones; the value of a digit; words and numerals; comparing and ordering; number patterns; odd and even.',
    slides: [
      exWhy('n-ten', 'Ten make one of the next place', [
        ['Ten loose cubes snap into *1 ten* (a stick). Ten sticks make *1 hundred* (a flat).', blocks(1, 3, 6)],
        ['So the flat, sticks and cubes above show 1 hundred, 3 tens and 6 ones: 136.'],
        ['Each place is worth ten of the place on its right. That is why we never write more than 9 in one place.'],
      ]),
      ex('n-value', 'The value of a digit', [
        ['In 738 the digit 3 is in the tens place, so its value is *30*, not 3.', <Table rows={[['Hundreds', 'Tens', 'Ones'], ['7', '3', '8'], ['700', '30', '8']]} hi={[1]} />],
        ['738 = 700 + 30 + 8. The places tell us how much each digit is really worth.'],
        ['A 0 holds a place empty: 409 has 4 hundreds, *no* tens and 9 ones.'],
      ]),
      exTrick('n-words', 'Numbers in words: say it in chunks', [
        ['Say the hundreds, then "and", then the rest: 645 is *six hundred and forty-five*.'],
        ['Going back, write a digit for each place, and a 0 for any place that is missing: "eight hundred and seven" is 807, not 87.', <Lines lines={['eight hundred → 8 _ _', 'no tens → 8 0 _', 'seven → 807']} hi={2} />],
      ]),
      ex('n-compare', 'Comparing: start with the biggest place', [
        ['Line the numbers up by place. Compare the hundreds first; only look at the tens if the hundreds are the same.', <Table rows={[['', 'H', 'T', 'O'], ['689', '6', '8', '9'], ['698', '6', '9', '8']]} hi={[2]} />],
        ['Hundreds are equal (6). Tens: 9 is more than 8, so 698 is greater. The ones do not matter now.'],
        ['Use "greater than" and "smaller than", or > and <: the open mouth faces the bigger number.'],
      ]),
      ex('n-pattern', 'Number patterns', [
        ['Find the jump between two numbers next to each other, then check it with the next pair.', boxes(['724', '714', '704', '', '684'])],
        ['724 → 714 → 704: each number is 10 less. So the gap is 704 − 10 = 694.'],
        ['Counting on in tens changes the tens digit; going past 9 tens moves into the next hundred: 690, 700, 710.'],
      ]),
      exTrick('n-even', 'Odd or even? Look at the last digit only', [
        ['A number is *even* if it ends in 0, 2, 4, 6 or 8. It is *odd* if it ends in 1, 3, 5, 7 or 9.'],
        ['The hundreds and tens never decide it, because hundreds and tens can always be shared into 2 equal groups. Only the ones might leave one over.'],
        ['So 573 is odd and 836 is even, however big they are.'],
      ]),
      wk('n-wk', 'Biggest and smallest from digit cards', 'Use the cards 9, 6 and 0 once each. Make the greatest and the smallest 3-digit number.', [
        ['Greatest: biggest digit in the hundreds place, then the next', '960'],
        ['Smallest: smallest digit first, but a 3-digit number cannot start with 0', 'So 6 goes first'],
        ['Then 0, then 9', '609'],
      ], 'Greatest 960, smallest 609', dcards([9, 6, 0])),
      wo('n-wo', 'Reading 5 hundreds, 3 tens and 14 ones', ['5 hundreds, 3 tens, 14 ones = 5314'], ['14 ones = 1 ten and 4 ones', '500 + 40 + 4 = 544'], 'Never squeeze two digits into one place. Bundle 10 ones into a ten first.'),
      rem('n-rem', 'Remember', [
        ['Place', 'Each place is worth 10 of the place on its right.'],
        ['Compare', 'Hundreds first, then tens, then ones.'],
        ['Even', 'Ends in 0, 2, 4, 6 or 8.'],
      ]),
      chk('n-chk', [
        ['What is the value of the digit 6 in 462?', '60'],
        ['Which is greater, 806 or 860?', '860'],
        ['Is 375 odd or even?', 'Odd'],
      ]),
    ],
  },
]

const C2: AvTeachDeck[] = [
  {
    title: 'Addition and subtraction within 1000',
    blurb: 'Adding and subtracting in columns with regrouping, subtracting across zero, checking answers, and word problems with bar models.',
    slides: [
      exWhy('as-regroup', 'Adding: 10 ones make a new ten', [
        ['Add the ones first. 7 + 5 = 12 ones: that is 1 ten and 2 ones. Write 2 and carry the 1 ten to the tens column.', colSum(['427', '385', '812'], '+')],
        ['Tens: 2 + 8 + 1 = 11 tens = 1 hundred and 1 ten. Carry again. Hundreds: 4 + 3 + 1 = 8.'],
        ['Carrying is just bundling, the same as snapping 10 cubes into a stick.'],
      ]),
      exWhy('as-rename', 'Subtracting: not enough? Change 1 ten into 10 ones', [
        ['563 − 247: the ones are 3 − 7, and 3 is not enough. Take 1 of the 6 tens and change it into 10 ones: now 13 − 7 = 6.', colSum(['563', '247', '316'], '−')],
        ['The tens column now has 5, not 6: 5 − 4 = 1. Hundreds: 5 − 2 = 3.'],
        ['The number has not changed, only how it is grouped: 5 tens and 13 ones is still 63.'],
      ]),
      ex('as-zero', 'Subtracting across a zero', [
        ['503 − 278: there are no tens to break. Go to the hundreds: 5 hundreds → 4 hundreds and 10 tens.', <Lines lines={['503 = 4 hundreds, 10 tens, 3 ones', '= 4 hundreds, 9 tens, 13 ones', '13 − 8 = 5, 9 − 7 = 2, 4 − 2 = 2', '503 − 278 = 225']} hi={3} />],
        ['Then change 1 of the 10 tens into ones. Every column now has enough.'],
      ]),
      exTrick('as-check', 'Check a subtraction by adding back', [
        ['If 503 − 278 = 225, then 225 + 278 must give 503 again.', <Lines lines={['225 + 278 = 503', 'Correct!']} hi={1} />],
        ['Subtraction and addition undo each other, so one is a free check on the other.'],
        ['The same idea finds a missing number: ___ − 145 = 380, so the number is 380 + 145 = 525.'],
      ]),
      tw('as-tw', 'Adding 299: two ways', 'Find 456 + 299.', ['In columns', ['456 + 299 = 755']], ['Add 300, then take back 1', ['456 + 300 = 756', '756 − 1 = 755']], 'Both are right. 299 is just 1 less than 300, so the second way can be done in your head.'),
      ex('as-model', 'Word problems: draw the bars first', [
        ['Part and whole: Siti has 356 red beads and 278 blue beads. How many altogether? The whole is unknown, so add.', bar([['Beads', [[5, '356', 0], [4, '278', 1]]]], [], { text: '?' })],
        ['Comparing: Jia Le has 512 beads, 75 fewer than Aqil. Aqil has the longer bar: 512 + 75 = 587.', bar([['Aqil', [[6, '', 0], [1, '75', 1, true]]], ['Jia Le', [[6, '512', 0]]]])],
      ]),
      wk('as-wk', 'A two-step problem', 'A shop had 850 eggs. It sold 268 in the morning and 315 in the afternoon. How many eggs were left?', [
        ['Eggs sold: 268 + 315 = 583', ''],
        ['Eggs left: 850 − 583 = 267', ''],
        ['Check: 267 + 583 = 850', ''],
      ], '267 eggs', bar([['850', [[3, '268', 0], [3.5, '315', 1], [3, '?', 2, true]]]])),
      wo('as-wo', '"Fewer" does not always mean take away', ['Jia Le has 512, 75 fewer than Aqil. Aqil = 512 − 75 = 437'], ['Aqil has more: Aqil = 512 + 75 = 587'], 'Ask who has more before you choose + or −. The bars make it clear.'),
      rem('as-rem', 'Remember', [
        ['Carry', '10 ones make 1 ten; 10 tens make 1 hundred.'],
        ['Rename', 'Not enough? Change 1 from the next place.'],
        ['Check', 'Add back to check a subtraction.'],
      ]),
      chk('as-chk', [
        ['Find 368 + 457.', '825'],
        ['Find 700 − 236.', '464'],
        ['Amy has 245 stickers, 60 more than Ben. How many does Ben have?', '185'],
      ]),
    ],
  },
]

const C3: AvTeachDeck[] = [
  {
    title: 'Multiplication and division',
    blurb: 'Equal groups, arrays, the 2, 3, 4, 5 and 10 times tables, sharing and grouping, and related facts.',
    slides: [
      exWhy('md-groups', 'Multiplying is adding equal groups', [
        ['3 plates with 5 apples on each: 5 + 5 + 5 = 15. We write it as *3 × 5 = 15*: "3 groups of 5".', groups('apple', 3, 5)],
        ['The groups must be equal. 4 + 5 + 3 cannot be written as a multiplication.'],
      ]),
      exWhy('md-array', 'Arrays: one picture, two facts', [
        ['3 rows of 7 hearts is 3 × 7 = 21. Turn your head: 7 columns of 3 is 7 × 3 = 21.', array('heart', 3, 7)],
        ['So the order does not change the answer. If you know 7 × 3, you already know 3 × 7.'],
      ]),
      exTrick('md-tables', 'Patterns in the tables', [
        ['×10: put a 0 on the end. ×5: half of ×10 (5 × 6 is half of 60, so 30).', <Lines lines={['10 × 6 = 60', '5 × 6 = 30', '4 × 6 = 24 (double 2 × 6)']} hi={1} />],
        ['×4 is double ×2: 2 × 6 = 12, double it, 24.'],
        ['×5 answers always end in 0 or 5; ×2 answers are always even.'],
      ]),
      ex('md-share', 'Dividing: sharing equally', [
        ['Share 18 butterflies into 3 equal groups. Deal them out one at a time. Each group gets 6: *18 ÷ 3 = 6*.', groups('butterfly', 3, 6, { per: 3 })],
        ['Sharing asks "how many in each group?"'],
      ]),
      ex('md-group', 'Dividing: putting into groups', [
        ['20 cupcakes go into boxes of 4. How many boxes? Take away 4 at a time and count: 5 boxes. *20 ÷ 4 = 5*.', groups('cupcake', 5, 4, { box: true })],
        ['Grouping asks "how many groups?" Both are written with ÷.'],
      ]),
      exTrick('md-family', 'Fact families: one fact gives four', [
        ['3, 6 and 18 belong together: 3 × 6 = 18, 6 × 3 = 18, 18 ÷ 3 = 6, 18 ÷ 6 = 3.', bond('18', '3', '6')],
        ['To find 24 ÷ 4, ask "4 times what is 24?" The times table answers the division.'],
      ]),
      exReal('md-real', 'Where we meet it', [
        ['Chairs in rows in the hall, eggs in a tray, wheels on 4 cars (4 × 4 = 16).'],
        ['Sharing sweets fairly among friends is division; leftovers mean it does not share equally.'],
      ]),
      wk('md-wk', 'A two-step problem', 'Mrs Lim buys 4 packets of 5 pencils. She shares them equally among 2 children. How many pencils does each child get?', [
        ['Pencils: 4 × 5 = 20', ''],
        ['Each child: 20 ÷ 2 = 10', ''],
      ], '10 pencils'),
      wo('md-wo', 'Groups of, or how many groups?', ['5 boxes of 3 = 5 + 3 = 8'], ['5 boxes of 3 = 5 × 3 = 15'], '"Groups of" means equal groups, so multiply, not add.'),
      rem('md-rem', 'Remember', [
        ['×', 'Equal groups put together.'],
        ['÷', 'Share equally, or make equal groups.'],
        ['Family', 'One × fact gives two ÷ facts.'],
      ]),
      chk('md-chk', [
        ['What is 5 × 7?', '35'],
        ['32 apples go into bags of 4. How many bags?', '8'],
        ['Write two division facts from 2 × 9 = 18.', '18 ÷ 2 = 9 and 18 ÷ 9 = 2'],
      ]),
    ],
  },
]

const C4: AvTeachDeck[] = [
  {
    title: 'Fractions',
    blurb: 'Equal parts, naming fractions, comparing fractions, and adding and subtracting fractions with the same denominator.',
    slides: [
      exWhy('fr-equal', 'Only equal parts make a fraction', [
        ['A fraction needs the whole cut into *equal* parts. This circle is in 8 equal parts and 3 are shaded: 3/8.', pie(8, [1, 4, 6], 12)],
        ['The bottom number (denominator) says how many equal parts. The top number (numerator) says how many we take.'],
        ['If the parts are not equal, we cannot name a fraction from them.'],
      ]),
      exTrick('fr-unit', 'More pieces, smaller pieces', [
        ['Share one cake among 3 people, or among 5. With more people each piece is smaller, so 1/5 is smaller than 1/3.', <Side><div>{pie(3, [0], 12)}</div><div>{pie(5, [0], 12)}</div></Side>],
        ['For fractions with 1 on top: the bigger the bottom number, the smaller the fraction.'],
      ]),
      ex('fr-same', 'Same bottom number: compare the tops', [
        ['When the parts are the same size, more parts is more. 5/7 is greater than 3/7.', cells(7, 1, [0, 1, 2, 3, 4], 24)],
        ['So to order 2/9, 7/9, 4/9, just order the numerators: 2/9, 4/9, 7/9.'],
      ]),
      ex('fr-add', 'Adding parts of the same size', [
        ['2/7 + 3/7: two sevenths and three more sevenths are five sevenths. Add the tops; the size of the parts stays 7.', <Lines lines={['2/7 + 3/7 = 5/7']} hi={0} />],
        ['Taking away works the same way: 6/8 − 1/8 = 5/8.'],
      ]),
      exWhy('fr-whole', 'One whole is all the parts', [
        ['A whole cut into 7 parts is 7/7. That is why 7/7 = 1.', cells(7, 1, [0, 1, 2, 3, 4, 5, 6], 24)],
        ['What is left after eating 5/7 of a pie? 1 − 5/7 = 7/7 − 5/7 = 2/7.'],
      ]),
      wk('fr-wk', 'What is left?', 'Nadia ate 2/7 of a pie. Her brother ate 3/7 of the same pie. What fraction of the pie was left?', [
        ['Eaten: 2/7 + 3/7 = 5/7', ''],
        ['Whole pie: 7/7', ''],
        ['Left: 7/7 − 5/7 = 2/7', ''],
      ], '2/7', cells(7, 1, [0, 1, 2, 3, 4], 24)),
      wo('fr-wo', 'Adding the bottoms too', ['2/7 + 3/7 = 5/14'], ['2/7 + 3/7 = 5/7'], 'The bottom number is the size of each part. Adding pieces does not change how big each piece is.'),
      rem('fr-rem', 'Remember', [
        ['Equal parts', 'Bottom: how many parts. Top: how many taken.'],
        ['1 on top', 'Bigger bottom, smaller fraction.'],
        ['Same bottom', 'Add or take away the tops only.'],
      ]),
      chk('fr-chk', [
        ['Which is greater, 1/4 or 1/6?', '1/4'],
        ['Find 3/10 + 4/10.', '7/10'],
        ['What must be added to 5/8 to make 1 whole?', '3/8'],
      ]),
    ],
  },
]

const C5: AvTeachDeck[] = [
  {
    title: 'Money',
    blurb: 'Notes and coins, writing dollars and cents, changing dollars to cents, comparing, and adding and subtracting money.',
    slides: [
      ex('m-count', 'Counting money: biggest first', [
        ['Count the notes first, then the coins from the biggest. $50 + $10 + $2 + $2 = $64. Then 100¢ + 20¢ + 20¢ + 5¢ = $1.45.', money([50, 10, 2, 2], [100, 20, 20, 5])],
        ['Altogether: $64 + $1.45 = $65.45.'],
      ]),
      exWhy('m-point', 'What the dot in $3.45 means', [
        ['Dollars go before the dot and cents after it. $3.45 is 3 dollars and 45 cents.', <Tag big="$3.45" small="3 dollars 45 cents" />],
        ['Cents always take two places: 5 cents is written $0.05, and 50 cents is $0.50.'],
      ]),
      exTrick('m-cents', '$1 is 100 cents', [
        ['To change dollars to cents, think of each dollar as 100¢: $2.35 = 200¢ + 35¢ = 235¢.', <Lines lines={['$2.35', '= 200¢ + 35¢', '= 235¢']} hi={2} />],
        ['Going back: 408¢ = $4.08. Keep the 0, it holds the tens-of-cents place.'],
      ]),
      ex('m-compare', 'Comparing amounts', [
        ['Compare the dollars first. If they are the same, compare the cents.', tags([['Ruler', '$2.35'], ['Glue', '$2.05'], ['Pencils', '$2.50']])],
        ['All are $2 and something: 50¢ is the most, so the pencils cost the most.'],
      ]),
      ex('m-add', 'Adding and taking away money', [
        ['Add dollars with dollars and cents with cents. $14.20 + $3.50 = $17.70.'],
        ['If the cents go over 100¢, change 100¢ into $1: $2.80 + $1.40 = $3 + 120¢ = $4.20.', coins([100, 20], 6)],
      ]),
      exReal('m-change', 'Getting change', [
        ['You pay with a $10 note for a toy that costs $7. The change is $10 − $7 = $3.'],
        ['Shopkeepers often count up instead: $7, $8, $9, $10. That is 3 dollars of change.'],
      ]),
      wk('m-wk', 'Which two items?', 'Kumar has $40. He buys two items and has $6 left. A football costs $28, a comic $15, a cap $19. Which two items?', [
        ['Money spent: $40 − $6 = $34', ''],
        ['Try pairs: $28 + $15 = $43, too much', ''],
        ['$15 + $19 = $34', 'This matches'],
      ], 'The comic and the cap'),
      wo('m-wo', 'Writing cents', ['7 dollars 5 cents = $7.5'], ['7 dollars 5 cents = $7.05'], '$7.5 means $7.50, which is 50 cents. Cents always use two digits.'),
      rem('m-rem', 'Remember', [
        ['$1', '= 100¢.'],
        ['Dot', 'Dollars before, cents after, always 2 digits of cents.'],
        ['Add', 'Dollars with dollars, cents with cents.'],
      ]),
      chk('m-chk', [
        ['Write $5.60 in cents.', '560¢'],
        ['Write 85¢ in dollars.', '$0.85'],
        ['A book costs $12.40. Mei pays $20. How much change does she get?', '$7.60'],
      ]),
    ],
  },
]

const C6: AvTeachDeck[] = [
  {
    title: 'Length',
    blurb: 'Metres and centimetres, measuring with a ruler, comparing lengths, and adding and subtracting lengths.',
    slides: [
      exReal('l-units', 'Metres and centimetres', [
        ['A metre (m) is about one big step, or a door’s width and a half. We use it for rooms, ropes and roads.'],
        ['A centimetre (cm) is about the width of your fingernail. We use it for pencils, books and erasers.'],
        ['Pick the unit that fits: a classroom is 9 m long, a crayon is 9 cm long.'],
      ]),
      exWhy('l-ruler', 'Measuring from 0', [
        ['Put one end of the object at 0. The number at the other end is its length: this pencil is 6 cm.', ruler2(12, [[0, 6, 'Pencil']], 30)],
        ['The 0 is often not at the very edge of the ruler. Line the object up with the 0 mark, not the end of the ruler.'],
      ]),
      exTrick('l-notzero', 'Not starting at 0? End minus start', [
        ['This straw starts at 3 and ends at 12. Its length is 12 − 3 = 9 cm.', ruler2(15, [[3, 12, 'Straw']], 30)],
        ['Or count the centimetre gaps from 3 to 12: there are 9.'],
        ['Reading 12 cm here is the most common mistake. Always check where the object starts.'],
      ]),
      ex('l-compare', 'How much longer?', [
        ['The crayon is 11 cm and the key is 4 cm. The crayon is 11 − 4 = 7 cm longer.', ruler2(15, [[3, 7, 'Key'], [1, 12, 'Crayon']], 30)],
        ['"Longer", "shorter" and "difference" all mean: take the smaller length from the bigger.'],
      ]),
      ex('l-cubes', 'Measuring with units', [
        ['When each cube is 10 cm tall, 4 cubes stacked are 4 × 10 = 40 cm.'],
        ['On a grid of 1 m squares, count the squares a rope covers: 9 squares is 9 m.'],
      ]),
      wk('l-wk', 'Cars in a queue', 'Five cars and a lorry are in a queue. Each car is 4 m long. Altogether they are 31 m long. How long is the lorry?', [
        ['Five cars: 5 × 4 = 20 m', ''],
        ['Lorry: 31 − 20 = 11 m', ''],
      ], '11 m', bar([['Queue', [...units(5, 'car'), [5.5, 'lorry ?', 1]]]], [], { text: '31 m' })),
      wo('l-wo', 'Mixing up the units', ['A rope is 3 m. A ribbon is 85 cm. The ribbon is longer because 85 > 3.'], ['3 m = 300 cm, and 300 cm > 85 cm', 'The rope is longer'], 'Compare lengths only when they are in the same unit.'),
      rem('l-rem', 'Remember', [
        ['m and cm', 'm for long things, cm for short things.'],
        ['Ruler', 'Length = end − start.'],
        ['Compare', 'Same unit first, then subtract.'],
      ]),
      chk('l-chk', [
        ['A pencil lies from 2 cm to 9 cm on a ruler. How long is it?', '7 cm'],
        ['Which unit would you use for the length of a bus?', 'm'],
        ['Rope A is 98 m, Rope B is 109 m. How much longer is Rope B?', '11 m'],
      ]),
    ],
  },
]

export const TEACH: Record<number, AvTeachDeck[]> = { 1: C1, 2: C2, 3: C3, 4: C4, 5: C5, 6: C6, 7: C7, 8: C8, 9: C9, 10: C10, 11: C11 }
