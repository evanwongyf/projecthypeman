import { chk, ex, exReal, exTrick, exWhy, rem, tw, wk, wo } from '../teach'
import type { AvTeachDeck } from './build'
import { balance, cuboid, cupTable, cyl, fromTo, picG, seq, sh } from './figs-p2'
import { beaker, clock, dial } from './figs-p3'
import { Lines, Side } from './vis'

/** P2 teaching decks for chapters 7 to 11: mass, volume, time, shapes, picture graphs. */

export const C7: AvTeachDeck[] = [
  {
    title: 'Mass',
    blurb: 'Grams and kilograms, reading a scale, using a balance, and solving problems with mass.',
    slides: [
      exReal('ms-units', 'Grams and kilograms', [
        ['A paper clip is about 1 gram (g). We use grams for light things: a pencil, an apple, a block of cheese.'],
        ['A bag of rice is about 1 kilogram (kg), and 1 kg = 1000 g. We use kilograms for heavy things: a watermelon, a child, a sack of flour.'],
      ]),
      exWhy('ms-scale', 'Reading a scale: find what one mark is worth', [
        ['Look at two numbers next to each other: 0 and 2. There are 2 marks from 0 to 2, so each mark is 1 kg.', dial(5, 12, 2, 1, 'kg', String, 15)],
        ['The needle points 1 mark past 4: 5 kg.'],
        ['Always work out the marks first. On another scale each mark could be 10 g or 50 g.'],
      ]),
      exTrick('ms-50', 'Big scales: count on in steps', [
        ['From 600 to 800 there are 4 marks, so each mark is 200 ÷ 4 = 50 g.', dial(750, 1000, 200, 50, 'g', String, 15)],
        ['The needle is 3 marks past 600: 600, 650, 700, 750. The mass is 750 g.'],
      ]),
      exWhy('ms-balance', 'A balance: the lower side is heavier', [
        ['The heavier side pulls its pan down, like a bigger child on a seesaw. Here K is lower, so K is heavier than J.', balance(['J'], ['K'], -1, 28)],
        ['When the pans are level, both sides have the same mass.'],
      ]),
      ex('ms-level', 'Finding a mass with weights', [
        ['The pans are level, so the cabbage has the same mass as all the weights together: 500 + 200 + 100 = 800 g.', balance(['C'], ['500 g', '200 g', '100 g'], 0, 28)],
        ['Two equal pumpkins against 8 kg? Each pumpkin is 8 ÷ 2 = 4 kg.'],
      ]),
      ex('ms-order', 'Putting things in order from balances', [
        ['K is heavier than L. M is heavier than L. M is heavier than K.', <Side><div>{balance(['K'], ['L'], 1, 14)}</div><div>{balance(['K'], ['M'], -1, 14)}</div></Side>],
        ['L is lighter than both, so L is the lightest. M beats K, so from heaviest: M, K, L.'],
      ]),
      wk('ms-wk', 'Taking away the weight', 'A gift box and a 200 g weight are on the scale together. The scale shows 650 g. What is the mass of the gift box?', [
        ['Box and weight together: 650 g', ''],
        ['Box alone: 650 − 200 = 450 g', ''],
      ], '450 g', dial(650, 1000, 100, 50, 'g', String, 15)),
      wo('ms-wo', 'Counting marks as 1', ['The needle is 3 marks past 600, so 603 g'], ['Each mark is 50 g, so 600 + 150 = 750 g'], 'A mark is only 1 when the numbers go up in ones.'),
      rem('ms-rem', 'Remember', [
        ['g and kg', '1 kg = 1000 g.'],
        ['Scale', 'Work out what one mark is worth.'],
        ['Balance', 'Lower side heavier, level means equal.'],
      ]),
      chk('ms-chk', [
        ['Two equal bags weigh 16 kg together. What is the mass of one bag?', '8 kg'],
        ['Would you measure an eraser in g or kg?', 'g'],
        ['A pan with a book is lower than a pan with a pencil case. Which is heavier?', 'The book'],
      ]),
    ],
  },
]

export const C8: AvTeachDeck[] = [
  {
    title: 'Volume of liquid',
    blurb: 'Comparing how much containers hold, using cups as units, litres, reading a beaker, and adding and subtracting volumes.',
    slides: [
      exWhy('v-cups', 'Comparing with cups of the same size', [
        ['Pour each container into cups of the same size and count. More cups means more water.', cupTable([['bottle', 3], ['jug', 7]])],
        ['The jug holds 7 − 3 = 4 more cups than the bottle.'],
        ['The cups must be the same size, or the count tells us nothing.'],
      ]),
      ex('v-litre', 'Litres', [
        ['We measure larger amounts of water in litres (ℓ). A big bottle of water is about 1 ℓ.'],
        ['A pail might hold 10 ℓ, a fish tank 50 ℓ, a bathtub 150 ℓ.'],
      ]),
      exWhy('v-beaker', 'Reading a beaker: same as a scale', [
        ['Find what one mark is worth. From 0 to 10 there are 5 marks here, so each mark is 2 ℓ. The water is 3 marks up past 20: 26 ℓ.', beaker(26, 40, 10, 2, 'ℓ', String, 12)],
        ['Read the level where the top of the water is flat, with your eyes level with it.'],
      ]),
      exTrick('v-same', 'Same-size beakers: just compare heights', [
        ['When beakers are the same size, the higher water level has more water. M has 14 ℓ, N has 8 ℓ: M has 6 ℓ more.', <Side><div>{beaker(14, 20, 10, 2, 'ℓ', String, 10)}</div><div>{beaker(8, 20, 10, 2, 'ℓ', String, 10)}</div></Side>],
      ]),
      ex('v-times', 'Containers that fill other containers', [
        ['1 flask fills 5 cups. A pot holds as much as 4 flasks. So the pot fills 4 × 5 = 20 cups.', cupTable([['1 flask', 5]])],
      ]),
      wk('v-wk', 'Pouring more in', 'A tank has 13 ℓ of water. Mani pours in 6 ℓ more. How much water is in the tank now?', [
        ['Read the tank: 13 ℓ', ''],
        ['13 + 6 = 19 ℓ', ''],
      ], '19 ℓ', beaker(13, 20, 2, 1, 'ℓ', String, 12)),
      wo('v-wo', 'Comparing cups of different sizes', ['Jug A fills 6 small cups, Jug B fills 4 big cups, so Jug A holds more'], ['The cups are different sizes', 'We cannot tell from the counts'], 'Only cups of the same size can be compared by counting.'),
      rem('v-rem', 'Remember', [
        ['Cups', 'Same size cups, then count.'],
        ['ℓ', 'Litres for larger amounts.'],
        ['Beaker', 'Find what one mark is worth.'],
      ]),
      chk('v-chk', [
        ['A bottle fills 2 cups. A basin fills 5 bottles. How many cups does the basin fill?', '10'],
        ['A pail holds 17 ℓ. Which two of 8 ℓ, 6 ℓ, 9 ℓ, 12 ℓ fill it exactly?', '8 ℓ and 9 ℓ'],
      ]),
    ],
  },
]

export const C9: AvTeachDeck[] = [
  {
    title: 'Time',
    blurb: 'Telling the time to the minute, a.m. and p.m., digital clocks, and finding how long something takes.',
    slides: [
      exTrick('t-hands', 'Short hand, hours; long hand, minutes', [
        ['The short hand shows the *hour*. The long hand shows the *minutes*. A short word, hour, for the short hand.', clock(3, 40, 17)],
        ['When the short hand is between two numbers, the hour is the number it has passed: here it has passed 3.'],
      ]),
      exWhy('t-fives', 'Each number is 5 minutes', [
        ['The long hand takes 60 minutes to go round 12 numbers, so each number is 5 minutes.', clock(8, 27, 17)],
        ['Count in fives to the last number passed: 5, 10, 15, 20, 25 at the 5. Then count the small marks: 26, 27.'],
        ['This clock shows 8.27: 27 minutes after 8 o’clock.'],
      ]),
      ex('t-ampm', 'a.m. and p.m.', [
        ['a.m. is from midnight to noon: getting up, recess, the morning. p.m. is from noon to midnight: lunch, after school, dinner.'],
        ['A digital clock shows 3:07. We write 3.07 p.m. if it is in the afternoon.'],
      ]),
      exWhy('t-hour', '1 hour = 60 minutes', [
        ['From 4.15 to 5.15 the long hand goes all the way round once: 1 hour, or 60 minutes.'],
        ['1 h 45 min = 60 min + 45 min = 105 min. And 170 min = 60 + 60 + 50 = 2 h 50 min.', <Lines lines={['170 − 60 = 110', '110 − 60 = 50', '2 h 50 min']} hi={2} />],
      ]),
      tw('t-tw', 'How long? Two ways', 'Leo’s class starts at 10.25 a.m. and ends at 11.50 a.m. How long is it?', ['Hours, then minutes', ['10.25 to 11.25 is 1 h', '11.25 to 11.50 is 25 min', '1 h 25 min']], ['Minutes to the hour first', ['10.25 to 11.00 is 35 min', '11.00 to 11.50 is 50 min', '35 + 50 = 85 min = 1 h 25 min']], 'Both give the same time. Jumping whole hours first is usually quicker.'),
      ex('t-start', 'From start to end', [
        ['Mrs Yeo arrived at 2.15 p.m. and left at 4.50 p.m.', fromTo([2, 15], [4, 50], ['Start', '2.15 p.m.'], ['End', '4.50 p.m.'], 10)],
        ['2.15 to 4.15 is 2 h. 4.15 to 4.50 is 35 min. She was there for 2 h 35 min.'],
      ]),
      wk('t-wk', 'Counting back', 'A family reached Penang at 11.40 a.m. The drive took 3 hours. At what time did they leave?', [
        ['Count back 3 h from 11.40 a.m.', ''],
        ['10.40, 9.40, 8.40', ''],
      ], '8.40 a.m.'),
      wo('t-wo', 'Reading the hour hand too early', ['The short hand is nearly at 9, so it is 9.50'], ['The short hand has not reached 9 yet', 'It is 8.50'], 'Use the number the short hand has passed, not the one it is going to.'),
      rem('t-rem', 'Remember', [
        ['Hands', 'Short for hours, long for minutes.'],
        ['Numbers', 'Each number on the face is 5 minutes.'],
        ['Duration', 'Jump whole hours, then the minutes.'],
      ]),
      chk('t-chk', [
        ['The long hand points at 7. How many minutes past the hour?', '35'],
        ['A stall opens at 6.45 a.m. and closes 4 hours later. When does it close?', '10.45 a.m.'],
        ['How many minutes are in 2 hours?', '120'],
      ]),
    ],
  },
]

export const C10: AvTeachDeck[] = [
  {
    title: '2D and 3D shapes',
    blurb: 'Circles, half circles and quarter circles; straight and curved lines; repeating patterns; and the solids cube, cuboid, cylinder, cone and sphere.',
    slides: [
      exWhy('s-parts', 'Half and quarter circles', [
        ['Cut a circle in half: each piece is a *half circle*, with one straight side and one curve. Cut a half in half again: a *quarter circle*, with two straight sides and a curve.', seq(sh('ci hu qbl', 'ABC'), { size: 22 })],
        ['A quarter circle has a square corner where the two straight sides meet.'],
      ]),
      ex('s-lines', 'Straight lines, curves, or both', [
        ['Squares, rectangles and triangles have only straight lines. A circle has only a curve. Half and quarter circles have both.', seq([...sh('sq tu ci hd qtl', 'ABCDE')], { size: 26 })],
        ['Run your finger round the edge: if it ever bends, there is a curve.'],
      ]),
      exTrick('s-pattern', 'Patterns: find the part that repeats', [
        ['Mark off the shapes that repeat: triangle, square, square | triangle, square, square | ...', seq(sh('tu.* sq. sq. tu.* sq. sq. tu.* sq. sq.'), { box: true, size: 28 })],
        ['The repeating part has 3 shapes. The 10th shape: 9 shapes make 3 full repeats, so the 10th starts a new one: a triangle.'],
        ['In 15 shapes there are 15 ÷ 3 = 5 repeats, each with 2 squares: 10 squares.'],
      ]),
      ex('s-solids', 'Solids we know', [
        ['A cuboid has 6 flat faces, like a tissue box. A cube is a cuboid with all faces square.', cuboid(10, 4, 4, 18)],
        ['A cylinder has 2 flat faces and a curved face, like a candle or a tin.', cyl(3, 7, 7)],
        ['A cone has 1 flat face and a point. A sphere, like a ball, has only a curved face.'],
      ]),
      exReal('s-roll', 'Roll or stack?', [
        ['Solids with a curved face can roll: cylinder, cone, sphere. Solids with flat faces can be stacked: cube, cuboid.'],
        ['A cylinder can do both: it rolls on its side and stacks on its flat ends, like tins in a supermarket.'],
      ]),
      wk('s-wk', 'Counting shapes in a picture', 'Huda made a bus from shapes: a rectangle, 3 square windows, 2 quarter circles at the ends and 2 half circle wheels. How many more squares than half circles?', [
        ['Squares: 3', ''],
        ['Half circles: 2', ''],
        ['3 − 2 = 1', ''],
      ], '1 more'),
      wo('s-wo', 'A half circle is not a quarter circle', ['A shape with a curve and 2 straight sides is a half circle'], ['A half circle has 1 straight side', 'With 2 straight sides it is a quarter circle'], 'Count the straight sides: half circle 1, quarter circle 2.'),
      rem('s-rem', 'Remember', [
        ['Half / quarter', '1 straight side / 2 straight sides.'],
        ['Pattern', 'Find the repeating part, then count in repeats.'],
        ['Faces', 'Cuboid 6, cylinder 2 flat, cone 1 flat, sphere 0 flat.'],
      ]),
      chk('s-chk', [
        ['How many flat faces does a cube have?', '6'],
        ['Which solid has 1 flat face and a curved face?', 'Cone'],
        ['A pattern goes circle, square, circle, square ... What is the 9th shape?', 'Circle'],
      ]),
    ],
  },
]

export const C11: AvTeachDeck[] = [
  {
    title: 'Picture graphs',
    blurb: 'Reading the key, finding totals and differences, and drawing the missing pictures in a picture graph.',
    slides: [
      exWhy('pg-key', 'Read the key first', [
        ['The key says what one picture stands for. Here each book stands for 2 books, so Nadia’s 4 pictures mean 4 × 2 = 8 books.', picG('Books read by four children', [['Ben', 5], ['Mei Ling', 3], ['Ravi', 6], ['Nadia', 4]], 'book', '2 books', { size: 1.3 })],
        ['Without the key we only know the number of pictures, not the number of books.'],
      ]),
      ex('pg-compare', 'Most, fewest and how many more', [
        ['The longest row is the most, the shortest is the fewest. "How many more" can be found in pictures first, then times the key.', picG('Badges collected', [['Leo', 7], ['Huda', 4]], 'star', '5 badges', { size: 1.3 })],
        ['Leo has 3 more stars than Huda. 3 × 5 = 15 more badges.'],
      ]),
      exTrick('pg-diff', 'Count the difference in pictures', [
        ['Comparing two rows, line them up and count only the extra pictures. Then multiply once. It saves working out both totals.'],
        ['Car 7 stars, MRT 3 stars, 2 pupils each: 7 − 3 = 4 stars, 4 × 2 = 8 pupils.'],
      ]),
      ex('pg-draw', 'Drawing the missing pictures', [
        ['To draw a row, divide the number by the key. 10 hamsters, each circle 2 pupils: 10 ÷ 2 = 5 circles.', picG('Pets owned by pupils in 2B', [['Cat', 4], ['Dog', 6], ['Hamster', 5]], 'circle', '2 pupils', { size: 1.2 })],
      ]),
      wk('pg-wk', 'A missing column', '60 pupils chose a favourite hawker food. Chicken rice has 4 triangles, Satay 3, Roti prata 2. Each triangle stands for 5 pupils. How many chose laksa?', [
        ['Chicken rice: 4 × 5 = 20', ''],
        ['Satay: 3 × 5 = 15', ''],
        ['Roti prata: 2 × 5 = 10', ''],
        ['20 + 15 + 10 = 45', ''],
        ['Laksa: 60 − 45 = 15', 'That is 15 ÷ 5 = 3 triangles'],
      ], '15 pupils'),
      wo('pg-wo', 'Forgetting the key', ['Wednesday has 7 pictures, so 7 jackfruits were sold'], ['Each picture stands for 5', '7 × 5 = 35 jackfruits'], 'A picture is only worth 1 when the key says so.'),
      rem('pg-rem', 'Remember', [
        ['Key', 'What one picture stands for.'],
        ['Read', 'Pictures × key.'],
        ['Draw', 'Number ÷ key.'],
      ]),
      chk('pg-chk', [
        ['Each heart stands for 2 kites. How many kites do 6 hearts stand for?', '12'],
        ['Each star stands for 10 children. How many stars stand for 60 children?', '6'],
      ]),
    ],
  },
]
