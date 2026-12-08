import type { ReactNode } from 'react'
import { chk, ex, exReal, exTrick, exWhy, rem, wk, wo } from '../teach'
import type { AvTeachDeck } from './build'
import { arcPts, groups, ruler2, seq, sh } from './figs-p2'
import { clock, coins, digital, notes, ruler } from './figs-p3'
import { circ, copy, empties, half, heights, many, money, pg, robot, shapes, share, strips, track, tri } from './figs-p1'
import { sq } from './figs-p4'
import { Lines, Side, Table, Tag } from './vis'

/** Draw a small figure larger on a slide. */
const big = (n: ReactNode, k = 1.7) => <div style={{ fontSize: `${k}em` }}>{n}</div>

/** P1 teaching decks for chapters 7 to 12: multiplication and division, money, length, time, 2D shapes, picture graphs. */

export const C7: AvTeachDeck[] = [
  {
    title: 'Multiplication and division',
    blurb: 'Equal groups, adding the same number again and again, the × sign, sharing equally, putting into groups, and counting in 2s, 5s and 10s.',
    slides: [
      ex('m-groups', 'Equal groups', [
        ['Each ring has the *same number* of ducks. That makes them equal groups.', groups('duck', 3, 7, { per: 4 })],
        ['We say *3 groups of 7*. First the number of groups, then how many in each.'],
      ]),
      exWhy('m-add', 'Groups of means adding again and again', [
        ['3 groups of 7 is 7 + 7 + 7.', <Lines lines={['7 + 7 = 14', '14 + 7 = 21']} hi={1} />],
        ['Adding the same number many times takes long. Multiplying is the short way to write it.'],
      ]),
      exTrick('m-sign', 'Read × as "groups of"', [
        ['3 × 7 means *3 groups of 7*. Say "groups of" every time you see ×.', <Lines lines={['3 groups of 7', '3 × 7 = 21']} hi={1} />],
        ['The first number is the *groups*. The second is how many in *each* group.'],
      ]),
      ex('m-skip', 'Count in 2s, 5s and 10s', [
        ['Bicycle wheels come in 2s: 2, 4, 6, 8, 10, 12. Six bicycles have 12 wheels.'],
        ['Jumps of the same size on a number line are equal groups too. 6 jumps of 4 land on 24.', track(Array.from({ length: 25 }, (_, i) => i), 32, [0, 24, 4])],
      ]),
      ex('m-share', 'Sharing equally', [
        ['12 apples shared among 4 baskets. Give *one at a time* to each basket until none are left.', share(many('apple', 12, 6, 1.4), empties(4, 'basket'))],
        ['Each basket gets 3. Equal sharing means every basket gets the same.'],
      ]),
      ex('m-group', 'Putting into groups', [
        ['14 footballs in groups of 7. Make one group of 7, then another.', many('soccer', 14, 7, 1.6)],
        ['7 + 7 = 14, so there are *2 groups*.'],
        ['Sharing asks "how many in each?". Grouping asks "how many groups?".'],
      ]),
      wk('m-wk', 'A multiplying story', 'Mr Yeo has 5 boxes. There are 6 mangoes in each box. How many mangoes does he have?', [
        ['5 groups of 6', ''],
        ['5 × 6 = 30', 'Count in 6s: 6, 12, 18, 24, 30.'],
      ], '30 mangoes'),
      wo('m-wo', '3 groups of 4', ['3 groups of 4 = 3 + 4 = 7', 'added the numbers'], ['3 groups of 4 = 4 + 4 + 4 = 12', 'added 4 three times'], 'Groups of means the same number again and again, not the two numbers once.'),
      rem('m-rem', 'Remember', [
        ['Equal groups', 'Every group has the same number.'],
        ['×', 'Say "groups of".'],
        ['Share or group', 'How many in each? How many groups?'],
      ]),
      chk('m-chk', [
        ['4 groups of 5 = ____', '20', '5 + 5 + 5 + 5'],
        ['Share 10 sweets equally between 2 children. Each gets ____.', '5'],
        ['How many groups of 3 are in 12?', '4'],
      ]),
    ],
  },
]

export const C8: AvTeachDeck[] = [
  {
    title: 'Money',
    blurb: 'Coins and notes, cents and dollars, counting money from the biggest, changing money, the fewest notes and how much more is needed.',
    slides: [
      ex('$-coins', 'Coins and notes', [
        ['Coins: 5¢, 10¢, 20¢, 50¢ and $1.', coins([5, 10, 20, 50, 100])],
        ['Notes: $2, $5, $10, $50.', notes([2, 5, 10, 50])],
      ]),
      exTrick('$-cent', 'Cents are small, dollars are big', [
        ['*100 cents make 1 dollar.* Write ¢ after cents and $ before dollars.', <Side><Tag big="100¢" small="cents" /><Tag big="$1" small="one dollar" tone="#cfe6fb" /></Side>],
        ['The $ sign goes *in front*: $5. The ¢ sign goes *behind*: 50¢.'],
      ]),
      ex('$-count', 'Count from the biggest', [
        ['Put the biggest coin first. Then count on.', money([50, 20, 20, 5])],
        ['50¢, then 70¢, then 90¢, then 95¢.', <Lines lines={['50¢ + 20¢ = 70¢', '70¢ + 20¢ = 90¢', '90¢ + 5¢ = 95¢']} hi={2} />],
      ]),
      exWhy('$-many', 'More coins does not mean more money', [
        ['Six 5¢ coins are only 30¢. One 50¢ coin is more.', <Side>{coins([5, 5, 5, 5, 5, 5], 14)}{coins([50], 3)}</Side>],
        ['Always count the *value*, not the number of coins.'],
      ]),
      ex('$-change', 'Changing money', [
        ['$10 can be changed for five $2 notes: 2, 4, 6, 8, 10.'],
        ['$1 can be changed for two 50¢ coins, or five 20¢ coins.'],
      ]),
      exReal('$-fewest', 'Paying with the fewest notes', [
        ['To make $37, use the biggest notes that fit. Three $10 notes make $30.', notes([10, 10, 10, 5, 2])],
        ['$7 is left. $5 and $2 make $7. That is just 5 notes.'],
      ]),
      wk('$-wk', 'How much more?', 'Zoe has 75¢. How much more does she need to make $1?', [
        ['$1 = 100¢', ''],
        ['100 − 75 = 25', ''],
      ], '25¢'),
      wo('$-wo', 'Counting coins', ['3 coins = 3¢', 'counted the coins'], ['20¢ + 20¢ + 10¢ = 50¢', 'added the values'], 'Each coin shows how much it is worth. Add those numbers.'),
      rem('$-rem', 'Remember', [
        ['100¢', 'make $1.'],
        ['Count', 'Start with the biggest.'],
        ['Fewest', 'Use the biggest notes first.'],
      ]),
      chk('$-chk', [
        ['How many 10¢ coins make 50¢?', '5'],
        ['$10 + $5 + $2 = ____', '$17'],
        ['Ali has $27. Ben has $40. How much more does Ben have?', '$13', '40 − 27 = 13'],
      ]),
    ],
  },
]

export const C9: AvTeachDeck[] = [
  {
    title: 'Length',
    blurb: 'Longer and shorter, lining up the ends, measuring with squares and with a ruler in cm, objects that do not start at 0, and drawing lines.',
    slides: [
      ex('l-compare', 'Longer, shorter, longest', [
        ['Line the ends up at the same start. The one that reaches furthest is the *longest*.', strips(12, [[0, 6, 'A', 'p'], [0, 9, 'B', 'p'], [0, 4, 'C', 'p']])],
        ['B is longer than A. C is the shortest.'],
      ]),
      exWhy('l-start', 'Start at the same line', [
        ['Leo looks tallest, but he is standing on a box. Cal is really the tallest.', heights([['Ivy', 2.6], ['Leo', 2.2, true], ['Cal', 3.6]])],
        ['To compare fairly, everything must start on the same line.'],
      ]),
      ex('l-squares', 'Measuring with squares', [
        ['Each square is 1 cm long. Count the squares the strip covers.', strips(10, [[0, 5, 'Strip A'], [2, 7, 'Strip B']])],
        ['Strip A is 5 cm. Strip B starts later, but it covers 7 squares, so it is 7 cm.'],
      ]),
      exTrick('l-zero', 'Zero is the starting line', [
        ['Put the *0* on the ruler at one end. Read the number at the other end.', big(ruler(10, [[0, 6, '']]))],
        ['The gaps are what we measure, not the lines. From 0 to 6 there are 6 gaps of 1 cm.'],
      ]),
      exWhy('l-notzero', 'When it does not start at 0', [
        ['The nail starts at 1 and ends at 6.', big(ruler(8, [[1, 6, '']]))],
        ['Count the gaps: 6 − 1 = 5. The nail is *5 cm*, not 6 cm.', <Lines lines={['end − start', '6 − 1 = 5']} hi={1} />],
      ]),
      ex('l-draw', 'Drawing a line', [
        ['Put the pencil at the 0 mark. Hold the ruler still. Draw along the edge to the 7 mark.', big(ruler(8, [[0, 7, '']]))],
        ['Check: the line should start at 0 and stop at 7.'],
      ]),
      wk('l-wk', 'How much longer?', 'How much longer is the ribbon than the crayon?', [
        ['Ribbon: 12 − 2 = 10', 'It starts at 2.'],
        ['Crayon: 7 cm', ''],
        ['10 − 7 = 3', ''],
      ], '3 cm', big(ruler2(13, [[0, 7, 'crayon'], [2, 12, 'ribbon']]))),
      wo('l-wo', 'Reading the end only', ['Ribbon from 4 to 12 = 12 cm', 'read the end number'], ['12 − 4 = 8 cm', 'end minus start'], 'If the object does not start at 0, take away the start.'),
      rem('l-rem', 'Remember', [
        ['Compare', 'Start at the same line.'],
        ['Ruler', 'Start at 0. Or take end − start.'],
        ['cm', 'centimetre: a short length.'],
      ]),
      chk('l-chk', [
        ['A pencil goes from 3 to 10 on a ruler. How long is it?', '7 cm', '10 − 3 = 7'],
        ['A string is 15 cm. 6 cm is cut off. How long is it now?', '9 cm'],
      ]),
    ],
  },
]

export const C10: AvTeachDeck[] = [
  {
    title: 'Time',
    blurb: 'The hour hand and the minute hand, o’clock and half past, counting minutes in 5s, am and pm, hours and minutes, and later and earlier.',
    slides: [
      exTrick('t-hands', 'Short and slow, long and fast', [
        ['The *short* hand moves slowly. It tells the *hour*. The *long* hand moves fast. It tells the *minutes*.', clock(4, 0)],
        ['Short and slow tells the hour. Long and fast tells the minutes.'],
      ]),
      ex('t-oclock', "O'clock", [
        ["When the long hand points to *12*, it is o'clock. Read the short hand: 4 o'clock.", clock(4, 0)],
        ["We can also write 4 o'clock as 4:00."],
      ]),
      ex('t-half', 'Half past', [
        ['When the long hand points to *6*, it has gone half way round. It is *half past*.', clock(7, 30)],
        ['The short hand is half way between 7 and 8. Half past 7 is 7:30.'],
      ]),
      exTrick('t-fives', 'Each number is 5 minutes', [
        ['Count the numbers in 5s from the 12: 5, 10, 15, 20, 25.', clock(3, 25)],
        ['The long hand is at 5, so it is 25 minutes past. The short hand has passed 3. It is *3:25*.'],
      ]),
      exWhy('t-passed', 'Read the hour the short hand has passed', [
        ['Near the end of an hour, the short hand is almost at the next number.', clock(3, 55)],
        ['It has not reached 4 yet, so the hour is still *3*. The time is 3:55, not 4:55.'],
      ]),
      exTrick('t-ampm', 'am in the morning, pm past midday', [
        ['*am*: from midnight to midday. Waking up and school starting are am.'],
        ['*pm*: after midday. Lunch, the afternoon, dinner and bedtime are pm.'],
        ['Think: *a* is for awake in the morning, *p* is for past midday.'],
      ]),
      ex('t-hmin', 'Hours and minutes', [
        ['1 hour is 60 minutes. Half an hour is 30 minutes.', <Table rows={[['1 h', 'half an hour'], ['60 min', '30 min']]} />],
        ['Use *h* for long things like a lesson. Use *min* for short things like recess.'],
      ]),
      ex('t-later', 'Later and earlier', [
        ['1 hour later, the hour goes up by 1 and the minutes stay the same: 11:20 → 12:20.', <Side>{clock(11, 20, 7)}{digital('12:20')}</Side>],
        ['Half an hour later from 4:30 is 5:00. Half an hour earlier is 4:00.'],
      ]),
      wk('t-wk', 'Two half hours', "Kim's lesson starts at 2:00 pm. It lasts half an hour. Then she has a snack for half an hour. When does she finish?", [
        ['2:00 + half an hour = 2:30', ''],
        ['2:30 + half an hour = 3:00', ''],
      ], '3:00 pm'),
      wo('t-wo', 'The hour near the end', ['The time is 4:55', 'read the closest number'], ['The time is 3:55', 'the short hand has not reached 4'], 'The hour changes only when the long hand reaches 12.'),
      rem('t-rem', 'Remember', [
        ['Hands', 'Short is the hour. Long is the minutes.'],
        ['5s', 'Each number on the clock is 5 minutes.'],
        ['am, pm', 'Morning, then past midday.'],
      ]),
      chk('t-chk', [
        ['The long hand is at 12. The short hand is at 9. What time is it?', "9 o'clock"],
        ['The long hand is at 6. The short hand is between 2 and 3. What time is it?', 'half past 2'],
        ['What is 1 hour after 7:15?', '8:15'],
      ]),
    ],
  },
]

export const C11: AvTeachDeck[] = [
  {
    title: '2D shapes',
    blurb: 'Circles, triangles, squares and rectangles, half and quarter circles, sides and corners, shapes in pictures, putting shapes together and copying on a grid.',
    slides: [
      ex('s-four', 'The four main shapes', [
        ['A circle, a triangle, a square and a rectangle.', seq(sh('ci tu sq rc').map((it, i) => ({ ...it, label: ['circle', 'triangle', 'square', 'rectangle'][i] })), { size: 18 })],
        ['A triangle has 3 sides and 3 corners. Squares and rectangles have 4 of each. A circle has none.', <Table rows={[['', 'Triangle', 'Square', 'Rectangle', 'Circle'], ['Sides', '3', '4', '4', '0'], ['Corners', '3', '4', '4', '0']]} />],
      ]),
      exTrick('s-sq', 'A square is a fair rectangle', [
        ['A square has 4 *equal* sides. A rectangle has 2 long sides and 2 short sides.', shapes(14, 4, [sq(0, 0, 4, 4), sq(6, 0.5, 8, 3)], [], 12)],
        ['Think of a square as fair: every side gets the same length.'],
      ]),
      exWhy('s-parts', 'Half circles and quarter circles', [
        ['Cut a circle down the middle: two *half circles*. Cut a half circle again: two *quarter circles*.', shapes(15.5, 5, [circ([2.5, 2.5], 2.5), half([8.5, 4], 2.5), [[12.3, 4], ...arcPts([12.3, 4], 0, 90, 3.2)]], [], 18)],
        ['A half circle has 1 straight side and 1 curved side. A quarter circle has 2 straight sides and 1 curved side.'],
        ['Two quarter circles put together make a half circle.'],
      ]),
      exTrick('s-curve', 'Curved or straight?', [
        ['Run your finger round the edge. If it bends, the shape belongs to the *circle family*.'],
        ['If every side is straight and there are corners, it is a triangle, a square or a rectangle.'],
      ]),
      ex('s-pic', 'Shapes in a picture', [
        ['Pictures are made of shapes. Tick each shape as you count it so you do not count it twice.', robot()],
        ['The robot has 5 rectangles: the body, 2 arms and 2 legs. The head is a square.'],
      ]),
      ex('s-cut', 'Cutting and joining shapes', [
        ['A square cut corner to corner makes 2 triangles.', shapes(6, 6, [sq(0, 0, 6, 6), tri([0, 0], [6, 0], [6, 6])], [1], 5)],
        ['A rectangle cut down the middle can make 2 squares.'],
      ]),
      ex('s-copy', 'Copying on a grid', [
        ['Start on a corner. Count the dots for each side and draw it on the same dots.', copy(4, 4, [[0, 1], [2, 1], [2, 0], [4, 2], [2, 4], [2, 3], [0, 3]])],
        ['Check by counting the sides at the end: this arrow has 7 sides.'],
      ]),
      wk('s-wk', 'Counting shapes', 'A train is made of shapes. Sam had 10 circles. The train uses 3 of them. How many circles are left?', [
        ['Count the circles in the train: 3', 'The wheels.'],
        ['10 − 3 = 7', ''],
      ], '7 circles'),
      wo('s-wo', 'Half or quarter?', ['A shape with 2 straight sides and a curve is a half circle', ''], ['It is a quarter circle', 'a half circle has only 1 straight side'], 'Count the straight sides: 1 means half, 2 means quarter.'),
      rem('s-rem', 'Remember', [
        ['Square', '4 equal sides.'],
        ['Half circle', '1 straight side and 1 curve.'],
        ['Quarter circle', '2 straight sides and 1 curve.'],
      ]),
      chk('s-chk', [
        ['How many corners does a triangle have?', '3'],
        ['2 half circles make a ____.', 'circle'],
        ['Which shape has no corners?', 'circle'],
      ]),
    ],
  },
]

export const C12: AvTeachDeck[] = [
  {
    title: 'Picture graphs',
    blurb: 'Reading the title and the key, most and fewest, how many more, altogether, drawing a picture graph and graphs that stand up.',
    slides: [
      exTrick('g-tkc', 'Title, Key, Count', [
        ['Before any question, read the *Title* (what it is about), check the *Key* (what one picture means), then *Count*.', pg('Badges Lena got', [['Monday', 3], ['Tuesday', 5], ['Wednesday', 2]], 'heart', 'badge')],
        ['Here each heart is 1 badge. Lena got 5 badges on Tuesday.'],
      ]),
      ex('g-most', 'Most and fewest', [
        ['When the pictures line up, the *longest* row is the most and the *shortest* is the fewest.', pg('Eggs laid by three hens', [['Hen A', 6], ['Hen B', 9], ['Hen C', 4]], 'egg', 'egg')],
        ['Hen B laid the most. Hen C laid the fewest.'],
      ]),
      ex('g-more', 'How many more?', [
        ['Hen B laid 9, Hen A laid 6. Take away to find how many more.', <Lines lines={['9 − 6 = 3']} />],
        ['"How many fewer" is the same take-away, read the other way round.'],
      ]),
      ex('g-all', 'Altogether', [
        ['Add the rows the question asks for.', pg('Balls in the PE store', [['Football', 5, 'soccer'], ['Basketball', 4, 'basketball'], ['Tennis ball', 8, 'ball']], 'soccer', 'ball', { size: 1.2 })],
        ['All the balls: 5 + 4 + 8.', <Lines lines={['5 + 4 = 9', '9 + 8 = 17']} hi={1} />],
      ]),
      ex('g-up', 'Graphs that stand up', [
        ['Some picture graphs go up instead of across. The tallest column is the most.', pg('Favourite colours', [['Red', 7], ['Blue', 9], ['Green', 4]], 'star', 'pupil', { vertical: true, size: 1.1 })],
      ]),
      exWhy('g-line', 'Why the pictures must line up', [
        ['Big pictures spread out make a row look longer than it is. Lined up one to a space, rows can be compared by eye.'],
        ['When you draw a graph, start every row at the same line and keep the pictures the same size.'],
      ]),
      ex('g-draw', 'Drawing a picture graph', [
        ['Mrs Teo sold 7 blue balloons and 3 green balloons. Draw 7 in the Blue row and 3 in the Green row.', pg('Balloons Mrs Teo sold', [['Red', 4], ['Yellow', 5], ['Blue', 7], ['Green', 3]], 'balloon', 'balloon', { size: 1.4 })],
      ]),
      wk('g-wk', 'As many as', 'Nisha has 5 popsicles. Prakash has 9. How many more does Nisha need to have as many as Prakash?', [
        ['9 − 5 = 4', 'The difference.'],
      ], '4 more popsicles', pg('Popsicles', [['Nisha', 5], ['Prakash', 9]], 'popsicle', 'popsicle', { size: 1.2 })),
      wo('g-wo', 'The empty row', ['Tessa has 1 biscuit because her row is there', ''], ['Tessa has 0 biscuits', 'an empty row means none'], 'Count the pictures, not the rows.'),
      rem('g-rem', 'Remember', [
        ['TKC', 'Title, Key, Count.'],
        ['More', 'Take away.'],
        ['Altogether', 'Add.'],
      ]),
      chk('g-chk', [
        ['A row has 8 stars. Each star is 1 pupil. How many pupils?', '8'],
        ['Rabbits 9, owls 3. How many more rabbits?', '6'],
      ]),
    ],
  },
]

