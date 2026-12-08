import { Eq, chk, ex, exTrick, exWhy, rem, tw, wk, wo } from '../teach'
import { NLine, PVChart } from '../p4'
import type { AvTeachDeck } from './build'
import { C2, C3, C4, C5 } from './teach-p5b'
import { C10, C6, C7, C8, C9 } from './teach-p5c'
import { Col, Groups, Lines, Side, Tag, bar, units } from './vis'

/** P5 teaching decks, by chapter. */

const P7 = [6, 5, 4, 3, 2, 1, 0]

const C1: AvTeachDeck[] = [
  {
    title: 'Numbers to 10 million',
    blurb: 'What a million really is, the place value chart up to ten millions, reading and writing big numbers, comparing and rounding them.',
    slides: [
      ex('m-million', 'How big is a million?', [
        ['A thousand thousands make *one million*. We write it 1 000 000: a 1 and six zeros, seven digits in all.', <Eq>1000 × 1000 = 1 000 000</Eq>],
        ['It is hard to picture, so count it in time. Counting one number every second, non-stop, a million takes about *11 and a half days*.', <Side><Tag big="1 000 000 s" small="about 11½ days" /><Tag big="1000 s" small="about 17 minutes" tone="#7fd3ff" /></Side>],
        ['Ten hundred thousands also make a million. Every place is worth *10 times* the place on its right, all the way up.', <Eq>10 × 100 000 = 1 000 000</Eq>],
        ['Keep going: 10 millions make *ten million*, 10 000 000, an 8-digit number. That is as far as P5 goes.', <Eq>10 × 1 000 000 = 10 000 000</Eq>],
      ]),
      ex('m-chart', 'The place value chart', [
        ['Each digit sits in a column. Its *place* tells us what it is worth. Here is 3 254 891.', <PVChart n={3254891} places={P7} />],
        ['The 3 is in the millions column, so it stands for *3 000 000*.', <PVChart n={3254891} places={P7} highlight={6} />],
        ['The 5 is in the ten thousands column, so it stands for *50 000*, not 5.', <PVChart n={3254891} places={P7} highlight={4} />],
        ['Moving one column to the left makes a digit *10 times* bigger. Moving one column right makes it 10 times smaller.', <Eq>50 000 × 10 = 500 000</Eq>],
      ]),
      exTrick('m-groups', 'Read big numbers in groups of three', [
        ['Start from the *right* and mark off groups of three digits. The small spaces in 3 254 891 do this for us.', <Groups n="3 254 891" />],
        ['Each group is read like a normal 3-digit number, then we say the *group’s name*: million, thousand, then nothing for the last group.', <Groups n="3 254 891" hi={0} />],
        ['three *million*, two hundred and fifty-four *thousand*, eight hundred and ninety-one.', <Groups n="3 254 891" hi={1} />],
        ['The trick: *read the group, say its name*. You never need more than hundreds, tens and ones at a time.', <Groups n="3 254 891" hi={2} />],
      ]),
      wk('m-words', 'Words into numerals', 'Write *two million, six thousand and fifteen* in numerals.', [
        ['Millions group: 2', 'Two million goes in the millions group.'],
        ['Thousands group: 006', 'Six thousand. The thousands group must still have three digits, so we write 006.'],
        ['Ones group: 015', 'Fifteen. Again three digits: 015.'],
        ['2 | 006 | 015', 'Put the groups side by side.'],
      ], '2 006 015', <Groups n="2 006 015" />),
      wo('m-zero', 'Every group keeps three digits', ['2 6 15', <Groups n="2 6 15" />], ['2 006 015', <Groups n="2 006 015" />], 'Leaving out the zeros turns two million and more into 2615. A zero *keeps the seat* of an empty place.'),
      ex('m-expand', 'Expanded form', [
        ['*Expanded form* writes a number as the sum of what each digit is worth. Take 6 043 208.', <PVChart n={6043208} places={P7} />],
        ['The values are 6 000 000, 0, 40 000, 3000, 200, 0 and 8. A zero adds nothing, so we leave it out.', <Lines lines={['6 000 000', '+ 40 000', '+ 3000', '+ 200', '+ 8']} />],
        ['6 043 208 = 6 000 000 + 40 000 + 3000 + 200 + 8. Going backwards, add the parts and fill the empty places with zeros.', <Eq>4 000 000 + 300 000 + 70 + 5 = 4 300 075</Eq>],
      ]),
      ex('m-compare', 'Comparing big numbers', [
        ['First count the digits. A whole number with *more digits* is always greater: 1 000 000 is greater than 999 999.', <Side><Tag big="1 000 000" small="7 digits" /><Tag big="999 999" small="6 digits" tone="#7fd3ff" /></Side>],
        ['Same number of digits? Compare from the *left*, one place at a time, until the digits are different.', <PVChart n={2980000} places={P7} highlight={4} />],
        ['2 980 000 and 2 890 000 both start with 2. In the hundred thousands, 9 beats 8, so *2 980 000 is greater*.', <Eq>2 980 000 &gt; 2 890 000</Eq>],
      ]),
      exTrick('m-round', 'Rounding: look next door', [
        ['To round, find the place you are rounding to, then look at the *digit next door*, just to its right.', <PVChart n={3462500} places={P7} highlight={[5, 4]} />],
        ['*5 or more, round up. 4 or less, stay the same.* Every digit after the rounding place becomes 0.', <Eq>3 462 500 → 3 500 000</Eq>],
        ['On a number line, 3 462 500 is past the halfway mark, 3 450 000, so it is nearer 3 500 000.', <NLine from={3400000} to={3500000} step={10000} labelEvery={5} mid points={[{ v: 3462500, label: '3 462 500' }]} width={36} />],
      ]),
      wk('m-roundwk', 'Round to the nearest thousand', 'Round 6 217 043 to the nearest thousand.', [
        ['Thousands digit: 7', 'We are rounding to the nearest thousand, so find the thousands digit.'],
        ['Next door (hundreds digit): 0', '0 is 4 or less, so the 7 stays.'],
        ['6 217 000', 'Every digit after the thousands becomes 0.'],
      ], '6 217 000', <PVChart n={6217043} places={P7} highlight={[3, 2]} />),
      rem('m-rem', 'Remember', [
        ['1 million', '1000 thousands = 1 000 000, seven digits.'],
        ['Place value', 'Each place is 10 times the place on its right.'],
        ['Groups of three', 'Read the group, say its name: million, thousand.'],
        ['Zeros', 'An empty place still gets a 0, so every group has three digits.'],
        ['Compare', 'More digits wins. Otherwise compare from the left.'],
        ['Round', 'Look next door: 5 or more, round up.'],
      ]),
      chk('m-chk', [
        ['How many zeros are in 1 million?', '6 zeros'],
        ['Write *five million and twenty* in numerals.', '5 000 020', 'Millions 5, thousands 000, ones 020.'],
        ['Which is greater, 2 980 000 or 2 890 000?', '2 980 000', 'Compare the hundred thousands: 9 is more than 8.'],
        ['Round 3 462 500 to the nearest hundred thousand.', '3 500 000', 'Next door to the 4 is a 6, so round up.'],
      ]),
    ],
  },
  {
    title: 'Order of operations',
    blurb: 'Why sums need an agreed order, brackets first, then × and ÷, then + and −, working left to right, and turning word problems into number sentences.',
    slides: [
      ex('o-why', 'Why we need an order', [
        ['Leo buys 3 pens at $2 each and 2 files at $6 each. The cost is 3 × 2 + 2 × 6.', <Eq>3 × 2 + 2 × 6</Eq>],
        ['If we just go left to right we get 3 × 2 = 6, + 2 = 8, × 6 = 48. But Leo only pays $6 + $12 = *$18*.', <Side><Tag big="48" small="left to right ✗" tone="#ff7a7a" /><Tag big="18" small="the real cost ✓" tone="#9be38a" /></Side>],
        ['So everyone agrees on one *order of operations*. Then the same sum always gives the same answer, whoever works it out.', <Eq>3 × 2 + 2 × 6 = 6 + 12 = 18</Eq>],
      ]),
      exTrick('o-rule', 'The order, in three steps', [
        ['*1. Brackets first.* Whatever is inside ( ) is worked out before anything else.', <Tag big="( )" small="first" />],
        ['*2. Then × and ÷*, from left to right, in the order they appear.', <Tag big="× ÷" small="next, left to right" tone="#7fd3ff" />],
        ['*3. Then + and −*, from left to right.', <Tag big="+ −" small="last, left to right" tone="#9be38a" />],
        ['Say it as *“Brackets, then times and share, then add and take away.”* × and ÷ are partners of equal rank, and so are + and −.', <Side><Tag big="( )" small="1" /><Tag big="× ÷" small="2" tone="#7fd3ff" /><Tag big="+ −" small="3" tone="#9be38a" /></Side>],
      ]),
      wk('o-wk1', 'A mixed sum', 'Find the value of 5 × (6 + 2) − 10 ÷ 2.', [
        ['5 × (6 + 2) − 10 ÷ 2', 'Brackets come first.'],
        ['= 5 × 8 − 10 ÷ 2', '6 + 2 = 8.'],
        ['= 40 − 5', 'Then × and ÷: 5 × 8 = 40 and 10 ÷ 2 = 5.'],
        ['= 35', 'Last, the subtraction.'],
      ], '35'),
      wo('o-ltr', '× and ÷ go left to right', ['48 ÷ 6 × 2 = 48 ÷ 12 = 4'], ['48 ÷ 6 × 2 = 8 × 2 = 16'], '× is not “before” ÷. They have the same rank, so we work from the *left*: 48 ÷ 6 first.'),
      wk('o-wk2', 'Brackets with work inside', 'Find the value of (36 ÷ 4 + 2) × 3.', [
        ['(36 ÷ 4 + 2) × 3', 'Inside the bracket the same order applies: ÷ before +.'],
        ['= (9 + 2) × 3', '36 ÷ 4 = 9.'],
        ['= 11 × 3', 'The bracket is now 11.'],
        ['= 33', 'Then multiply.'],
      ], '33'),
      wk('o-wk3', 'All four operations', 'Find the value of 50 − 4 × 5 + 18 ÷ 2.', [
        ['50 − 4 × 5 + 18 ÷ 2', 'No brackets. Do × and ÷ first.'],
        ['= 50 − 20 + 9', '4 × 5 = 20 and 18 ÷ 2 = 9.'],
        ['= 30 + 9', 'Now + and − from left to right: 50 − 20 = 30.'],
        ['= 39', '30 + 9 = 39.'],
      ], '39'),
      ex('o-words', 'Words into number sentences', [
        ['Word problems hide the operations in words. *Altogether, in all, total* usually mean +. *Left, fewer, difference* usually mean −.', <Side><Tag big="+" small="altogether, total" /><Tag big="−" small="left, fewer, more than" tone="#ff9fc4" /></Side>],
        ['*Each, times as many* point to ×. *Shared equally, in each group* point to ÷.', <Side><Tag big="×" small="each, times as many" tone="#7fd3ff" /><Tag big="÷" small="shared equally" tone="#9be38a" /></Side>],
        ['When one step must happen first, put it in *brackets*. “Xin Yi has $45, spends $12 and $8, and shares the rest among 5 friends.”', <Eq>(45 − 12 − 8) ÷ 5 = 5</Eq>],
      ]),
      wk('o-wp', 'A word problem in two steps', 'A stall sells 240 plates of noodles on Saturday and 3 times as many on Sunday. How many plates does it sell over the two days?', [
        ['Sunday: 240 × 3 = 720', '“3 times as many” means multiply.'],
        ['Both days: 240 + 720 = 960', '“Over the two days” means add the two days.'],
        ['240 + 240 × 3 = 960', 'As one number sentence, × comes before +, so no brackets are needed.'],
      ], '960 plates', bar([['Sat', units(1, '240')], ['Sun', units(3, '', 1)]])),
      ex('o-model', 'Draw it when it is tricky', [
        ['Irfan has *3 times* as many badges as Leo. They have 480 altogether. A bar model shows it: Leo 1 unit, Irfan 3 units.', bar([['Leo', units(1)], ['Irfan', units(3, '', 1)]], [], { text: '480' })],
        ['4 units = 480, so 1 unit = 480 ÷ 4 = 120. Leo has *120* badges.', <Col>{bar([['Leo', units(1, '?')], ['Irfan', units(3, '', 1)]], [], { text: '480' })}<Lines lines={['4 units = 480', '1 unit = 480 ÷ 4 = 120']} hi={1} /></Col>],
      ]),
      tw('o-two', 'Two ways to check a big answer', 'A shop had 3 200 000 visitors last year and 2 750 000 this year. How many fewer this year?', ['Work it out', ['3 200 000 − 2 750 000', '= 450 000']], ['Estimate', ['About 3 200 000 − 2 800 000', '= 400 000', '450 000 is close ✓']], 'Work it out exactly, then *estimate* with rounded numbers to check the answer is sensible.'),
      rem('o-rem', 'Remember', [
        ['Brackets', 'Always first, and inside them the same order applies.'],
        ['× and ÷', 'Next, from left to right.'],
        ['+ and −', 'Last, from left to right.'],
        ['Words', 'Each and times → ×. Shared equally → ÷. Left → −. Altogether → +.'],
        ['Model', 'Draw units when there is “times as many”.'],
        ['Check', 'Estimate to see if the answer makes sense.'],
      ]),
      chk('o-chk', [
        ['(10 − 6) × 3', '12', 'Brackets first: 10 − 6 = 4.'],
        ['15 + 5 − 10', '10', 'Left to right.'],
        ['4 × (3 + 1) − 2', '14', '3 + 1 = 4, 4 × 4 = 16, 16 − 2 = 14.'],
        ['10 − 2 × 3', '4', '× first: 2 × 3 = 6.'],
        ['18 ÷ 3 + 1', '7', '÷ first: 18 ÷ 3 = 6.'],
      ]),
    ],
  },
]

export const TEACH: Record<number, AvTeachDeck[]> = { 1: C1, 2: C2, 3: C3, 4: C4, 5: C5, 6: C6, 7: C7, 8: C8, 9: C9, 10: C10 }
