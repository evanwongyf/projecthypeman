import type { SlideDef } from './decks'
import { Cap, Col, Eq, Row } from './teach'
import { Grid, Table, Word } from './teach-vis'
import { Beaker, ClockSec, GridFigure, KgDial, rectCells } from './p3'
import { ClockFace } from './b1b'
import { Scrawl, cheat, example, learn, match, oops, quiz, truefalse } from './teach-comic'
import { TimeBar } from './teach-comic-pics'

/** Teaching slides for Textbook 3B, chapters 11 to 13, as comic strips. */

const m = (h: number, min: number) => h * 60 + min
const BLUE = '#3d7be0'

export const TEACH_3B2: Record<string, SlideDef[]> = {
  // ---------------------------------------------------------------- Ch 11: length, mass and volume
  'tb3b-c11-mcm': [
    learn('mc-how', 'Metres and centimetres', [
      ['kai', 'A metre is about one big step. How many centimetres?', <Eq key="a">1 m = 100 cm</Eq>, null, { top: true }],
      ['pip', 'Change 2 m 35 cm into centimetres.', <Eq key="b" size={0.8}>2 m 35 cm = 200 cm + 35 cm = 235 cm</Eq>, null, { top: true, left: true }],
      ['bolt', 'Back again: 408 cm is *4 m 8 cm*.', <Eq key="c" size={0.8}>408 cm = 400 cm + 8 cm = 4 m 8 cm</Eq>],
    ], { intro: '*1 m = 100 cm*. Each metre is 100 centimetres.' }),
    oops('mc-wo', 'Each metre is 100 cm', [
      ['bolt', '4 m 8 cm = 48 cm.', <Scrawl key="a">48 cm</Scrawl>, 'wrong'],
      ['pip', '4 m is 400 cm. Add 8 cm: *408 cm*.', <Eq key="b">4 m 8 cm = 408 cm</Eq>, 'right', { left: true }],
    ], { intro: 'Change the metres to centimetres *first*.' }),
    match('mc-match', 'Centimetres and metres', [
      ['235 cm', '2 m 35 cm'],
      ['408 cm', '4 m 8 cm'],
      ['170 cm', '1 m 70 cm'],
      ['95 cm', '0 m 95 cm'],
    ], [1, 3, 0, 2], 'Every 100 cm makes 1 m.', 'How many hundreds of centimetres?'),
    quiz('mc-chk', [
      ['3 m = ? cm', ['30 cm', '300 cm', '3000 cm', '3 cm'], 1, '1 m = 100 cm.'],
      ['5 m 6 cm = ? cm', ['56 cm', '560 cm', '506 cm', '5006 cm'], 2, '5 m = 500 cm. Then add 6 cm.'],
      ['260 cm = ?', ['2 m 60 cm', '26 m', '2 m 6 cm', '20 m 60 cm'], 0, '200 cm = 2 m.'],
    ]),
  ],
  'tb3b-c11-kmm': [
    learn('km-how', 'Kilometres and metres', [
      ['kai', 'Long distances use kilometres. 1 km = 1000 m.', <Eq key="a">1 km = 1000 m</Eq>, null, { top: true }],
      ['pip', 'Change 3 km 250 m into metres: *3250 m*.', <Eq key="b" size={0.8}>3000 m + 250 m = 3250 m</Eq>, null, { left: true }],
      ['bolt', 'Metres take *three places*. Watch the zeros!', <Table key="c" head={['km and m', 'm']} rows={[['2 km 500 m', '2500 m'], ['2 km 50 m', '2050 m'], ['2 km 5 m', '2005 m']]} />, null, { top: true }],
    ], { intro: '*1 km = 1000 m*: about 12 minutes of walking.' }),
    oops('km-wo', 'Three places for metres', [
      ['bolt', '2 km 50 m = 250 m.', <Scrawl key="a">250 m</Scrawl>, 'wrong'],
      ['jessie', '2 km is 2000 m. Add 50 m: *2050 m*.', <Eq key="b">2 km 50 m = 2050 m</Eq>, 'right', { left: true }],
    ], { intro: 'Write a 0 to hold the hundreds place.' }),
    quiz('km-chk', [
      ['4 km = ? m', ['40 m', '400 m', '4000 m', '4 m'], 2, '1 km = 1000 m.'],
      ['1 km 80 m = ? m', ['180 m', '1080 m', '1800 m', '1008 m'], 1, '1000 m + 80 m.'],
      ['6300 m = ?', ['6 km 300 m', '63 km', '6 km 30 m', '630 km'], 0, '6000 m = 6 km.'],
    ]),
  ],
  'tb3b-c11-kgg': [
    learn('kg-how', 'Kilograms and grams', [
      ['kai', '1 kg = 1000 g. How heavy is this?', <KgDial key="a" grams={1600} maxKg={5} />, null, { top: true }],
      ['pip', '10 marks from 1 kg to 2 kg. Each is 100 g.', <KgDial key="b" grams={1600} maxKg={5} />, null, { top: true, left: true }],
      ['bolt', '6 marks past 1 kg: *1 kg 600 g*.', <Eq key="c" size={0.8}>1 kg 600 g = 1600 g</Eq>],
    ], { intro: 'Read a scale: find what *each mark* stands for first.' }),
    oops('kg-wo', 'Three places for grams', [
      ['bolt', '2 kg 45 g = 245 g.', <Scrawl key="a">245 g</Scrawl>, 'wrong'],
      ['pip', '2 kg is 2000 g. Add 45 g: *2045 g*.', <Eq key="b">2 kg 45 g = 2045 g</Eq>, 'right', { left: true }],
    ], { intro: '*1 kg = 1000 g*. Write a 0 in the hundreds place.' }),
    truefalse('kg-tf', 'Is it true?', [
      ['3 kg = 3000 g', true, '3 × 1000 g.'],
      ['4 kg 250 g = 4025 g', false, '4000 g + 250 g = 4250 g.'],
      ['1080 g = 1 kg 80 g', true, '1000 g is 1 kg.'],
    ]),
    quiz('kg-chk', [
      ['What does the scale show?', ['3 kg 2 g', '3 kg 200 g', '2 kg 300 g', '32 kg'], 1, 'Each small mark is 100 g.', <KgDial key="a" grams={3200} maxKg={5} />],
      ['4 kg 250 g = ? g', ['425 g', '4250 g', '4025 g', '4205 g'], 1, '4000 g + 250 g.'],
      ['1080 g = ?', ['1 kg 80 g', '1 kg 800 g', '10 kg 80 g', '108 kg'], 0, '1000 g = 1 kg.'],
    ]),
  ],
  'tb3b-c11-ml': [
    learn('ml-how', 'Millilitres', [
      ['kai', 'Small amounts of liquid use millilitres. A teaspoon holds 5 ml.', <Beaker key="a" ml={5} max={50} major={10} minor={5} />, null, { top: true }],
      ['pip', 'Read the beaker at the *top of the water*.', <Beaker key="b" ml={350} max={500} major={100} minor={50} />, null, { top: true, left: true }],
      ['bolt', 'Each small mark is 50 ml. It shows *350 ml*.', <Beaker key="c" ml={350} max={500} major={100} minor={50} label="350 ml" />],
    ], { intro: 'Check what *each mark* stands for, then read the level.' }),
    truefalse('ml-tf', 'Is it true?', [
      ['A cup holds about 250 ml.', true, 'A can of drink holds about 330 ml.'],
      ['A spoon of medicine is measured in ml.', true, 'It is a small amount.'],
      ['We read a beaker at the bottom of the water.', false, 'Read at the top of the water.'],
    ]),
    quiz('ml-chk', [
      ['How much water is in the beaker?', ['6 ml', '60 ml', '600 ml', '650 ml'], 2, 'Each big mark is 100 ml.', <Beaker key="a" ml={600} max={1000} major={100} minor={50} />],
      ['How much water is in the beaker?', ['250 ml', '200 ml', '300 ml', '25 ml'], 0, 'Each small mark is 50 ml.', <Beaker key="b" ml={250} max={500} major={100} minor={50} />],
    ]),
  ],
  'tb3b-c11-lml': [
    learn('lm-how', 'Litres and millilitres', [
      ['kai', 'A big bottle holds 1 litre. That is 1000 ml.', <Beaker key="a" ml={1000} max={1000} major={250} minor={50} label="1 ℓ" />, null, { top: true }],
      ['pip', 'Change 1 ℓ 250 ml into millilitres: *1250 ml*.', <Eq key="b" size={0.8}>1000 ml + 250 ml = 1250 ml</Eq>, null, { left: true }],
      ['bolt', 'Back again: 3040 ml is *3 ℓ 40 ml*.', <Eq key="c" size={0.8}>3040 ml = 3 ℓ 40 ml</Eq>],
    ], { intro: '*1 ℓ = 1000 ml*, just like 1 kg = 1000 g.' }),
    oops('lm-wo', 'Not every unit uses 1000', [
      ['bolt', '1 kg = 1000 g, so 1 m = 1000 cm!', <Scrawl key="a">1000 cm</Scrawl>, 'wrong'],
      ['pip', 'Metres and centimetres use 100: *1 m = 100 cm*.', <Eq key="b">1 m = 100 cm</Eq>, 'right', { left: true }],
    ], { intro: 'km–m, kg–g and ℓ–ml use *1000*. m–cm uses *100*.' }),
    match('lm-match', 'Big and small units', [
      ['1 km', '1000 m'],
      ['1 kg', '1000 g'],
      ['1 ℓ', '1000 ml'],
      ['1 m', '100 cm'],
    ], [3, 0, 2, 1], 'Match each big unit to the small units it makes.', 'Which small unit goes with it?'),
    quiz('lm-chk', [
      ['2 ℓ = ? ml', ['200 ml', '2000 ml', '20 ml', '2100 ml'], 1, '1 ℓ = 1000 ml.'],
      ['4 ℓ 5 ml = ? ml', ['45 ml', '4500 ml', '4005 ml', '4050 ml'], 2, 'Three places for millilitres.'],
      ['1750 ml = ?', ['1 ℓ 750 ml', '17 ℓ 50 ml', '1 ℓ 75 ml', '175 ℓ'], 0, '1000 ml = 1 ℓ.'],
    ]),
  ],
  'tb3b-c11-word': [
    example('mw-add', 'Adding measures', '1 m 65 cm + 2 m 50 cm = ?', [
      ['kai', 'Add the metres, then the centimetres.', <Eq key="a" size={0.8}>3 m 115 cm</Eq>, null, { top: true }],
      ['pip', '115 cm is more than 1 m! Rename: *4 m 15 cm*.', <Eq key="b" size={0.8}>3 m 115 cm = 4 m 15 cm</Eq>, null, { left: true }],
    ], { intro: 'Add like units. *Rename* when the small unit is too big.', payoff: <span>1 m 65 cm + 2 m 50 cm = 4 m 15 cm</span> }),
    example('mw-sub', 'Subtracting measures', '5 kg 200 g − 2 kg 600 g = ?', [
      ['jessie', '200 g − 600 g? Not enough. Rename 1 kg.', <Eq key="a" size={0.75}>4 kg 1200 g − 2 kg 600 g</Eq>, null, { top: true }],
      ['kai', 'Subtract: *2 kg 600 g*.', <Eq key="b" size={0.8}>2 kg 600 g</Eq>, null, { left: true }],
      ['bolt', 'Or use grams only: 5200 − 2600 = 2600 g.', <Eq key="c" size={0.75}>5200 g − 2600 g = 2600 g</Eq>, null, { top: true }],
    ], { intro: 'Rename *1 kg as 1000 g*, like renaming in place value.' }),
    example('mw-wk', 'A two-step problem', 'Arjun had 1 ℓ 200 ml of water. He drank 450 ml, then 380 ml. How much was left?', [
      ['pip', 'Change to millilitres: 1200 ml.', <Eq key="a" size={0.8}>1 ℓ 200 ml = 1200 ml</Eq>, null, { top: true }],
      ['kai', 'Step 1: how much he drank.', <Eq key="b" size={0.8}>450 + 380 = 830 ml</Eq>, null, { top: true, left: true }],
      ['bolt', 'Step 2: what is left. *370 ml*.', <Eq key="c" size={0.8}>1200 − 830 = 370 ml</Eq>],
    ], { intro: 'Use *one unit* all the way through.', payoff: <span>370 ml of water was left.</span> }),
    cheat('mw-rem', 'Measures', [
      [<Eq key="a" size={0.7}>1 m = 100 cm</Eq>, 'Length: *1 km = 1000 m*'],
      [<KgDial key="b" grams={1600} maxKg={5} />, 'Mass: *1 kg = 1000 g*'],
      [<Beaker key="c" ml={350} max={500} major={100} minor={50} />, 'Volume: *1 ℓ = 1000 ml*'],
    ], 'Same units, then add or subtract!'),
    quiz('mw-chk', [
      ['2 km 600 m + 1 km 700 m = ?', ['3 km 1300 m', '4 km 300 m', '4 km 1300 m', '3 km 300 m'], 1, '1300 m = 1 km 300 m.'],
      ['A ribbon is 3 m long. 1 m 45 cm is cut off. What is left?', ['2 m 45 cm', '1 m 55 cm', '1 m 65 cm', '2 m 55 cm'], 1, '3 m = 2 m 100 cm.'],
      ['A bag of flour weighs 750 g. What do 4 bags weigh?', ['3 kg', '2 kg 800 g', '30 kg', '3 kg 750 g'], 0, '4 × 750 g = 3000 g.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 12: area and perimeter
  'tb3b-c12-units': [
    learn('ar-what', 'What is area?', [
      ['kai', 'How much flat surface does this rectangle cover?', <Grid key="a" w={5} h={3} shade="all" size={0.9} />, null, { top: true }],
      ['pip', 'Count the squares: *15 square units*.', <Grid key="b" w={5} h={3} shade="all" size={0.9} />, null, { left: true }],
      ['bolt', 'Different shapes can have the *same area*: 6 each!', <Row key="c"><GridFigure cells={rectCells(3, 2)} cols={3} rows={3} size={0.8} /><GridFigure cells={[[0, 0], [1, 0], [2, 0], [2, 1], [2, 2], [3, 2]]} cols={4} rows={3} colour={BLUE} size={0.8} /></Row>],
    ], { intro: '*Area* is the amount of flat surface a figure covers.' }),
    learn('ar-half', 'Half squares', [
      ['jessie', 'Some squares are cut in half. How do we count them?', <GridFigure key="a" cells={[[1, 1], [2, 1], [1, 2], [2, 2], [3, 1, 'tl'], [3, 2, 'tl']]} cols={5} rows={4} size={1} />, null, { top: true }],
      ['kai', '2 halves make 1 square. 4 + 1 = *5 square units*.', <Eq key="b">4 + 1 = 5</Eq>, null, { left: true }],
    ], { intro: 'Count the whole squares, then *pair up* the halves.' }),
    truefalse('ar-tf', 'Is it true?', [
      ['Area tells how much flat surface a figure covers.', true, 'We count square units.'],
      ['4 whole squares and 2 half squares make 6 square units.', false, '2 halves make 1. That is 5 square units.'],
      ['Two figures with different shapes can have the same area.', true, 'They can cover the same number of squares.'],
    ]),
    quiz('ar-chk', [
      ['What is the area?', ['8 square units', '6 square units', '12 square units', '4 square units'], 0, 'Count every square.', <Grid key="a" w={4} h={2} shade="all" size={0.8} />],
      ['3 whole squares and 4 half squares make…', ['7 square units', '5 square units', '4 square units', '3 square units'], 1, '4 halves make 2 whole squares.'],
    ]),
  ],
  'tb3b-c12-cm2': [
    learn('cm2-how', 'Square centimetres', [
      ['kai', 'This square has sides of 1 cm.', <Grid key="a" w={1} h={1} shade="all" unit="cm" size={1.8} />, null, { top: true }],
      ['pip', 'Its area is *1 square centimetre*: 1 cm².', <Eq key="b">1 cm²</Eq>, null, { left: true }],
      ['bolt', 'Count the 1-cm squares. This one is *12 cm²*.', <Grid key="c" w={4} h={3} shade="all" unit="cm" />],
    ], { intro: 'Small areas are measured in *cm²*: a stamp, a book cover.' }),
    oops('cm2-wo', 'Area uses square units', [
      ['bolt', 'The area is 12 cm.', <Scrawl key="a">12 cm</Scrawl>, 'wrong'],
      ['pip', 'cm is a length. Squares are counted in *cm²*.', <Eq key="b">12 cm²</Eq>, 'right', { left: true }],
    ], { intro: 'Write the little *²*: it means square units.' }),
    quiz('cm2-chk', [
      ['How do we write *8 square centimetres*?', ['8 cm', '8 cm²', '8² cm', '8 m²'], 1, 'Square units have a little 2.'],
      ['What is the area?', ['7 cm²', '10 cm²', '10 cm', '14 cm²'], 1, 'Count the 1-cm squares.', <Grid key="b" w={5} h={2} shade="all" unit="cm" />],
    ]),
  ],
  'tb3b-c12-m2': [
    learn('m2-how', 'Square metres', [
      ['kai', 'Floors and fields are big. We measure them in m².', <Grid key="a" w={1} h={1} shade="all" unit="m" size={1.8} />, null, { top: true }],
      ['pip', '1 m² is a square with 1-m sides: a big table top!', <Eq key="b">1 m × 1 m = 1 m²</Eq>, null, { left: true }],
    ], { intro: 'Large areas are measured in *square metres*, *m²*.' }),
    match('m2-match', 'Choose the unit', [
      ['a stamp', 'cm²'],
      ['a classroom floor', 'm²'],
      ['an exercise book', 'cm²'],
      ['a football field', 'm²'],
    ], [1, 0, 3, 2], 'Small things use cm². Big things use m².', 'Is it small or big?'),
    quiz('m2-chk', [
      ['A carpet is measured in…', ['cm²', 'm²'], 1, 'Is a carpet small or big?'],
      ['A playing card is measured in…', ['cm²', 'm²'], 0, 'Is a card small or big?'],
    ]),
  ],
  'tb3b-c12-pcm': [
    learn('pe-what', 'Perimeter', [
      ['kai', 'Walk all the way round the edge.', <Grid key="a" w={5} h={3} perim size={0.9} />, null, { top: true }],
      ['pip', 'Add all four sides. The perimeter is *16 cm*.', <Grid key="b" w={5} h={3} perim unit="cm" size={0.9} />, null, { left: true }],
      ['bolt', 'On a grid, count the edges around the outside.', <GridFigure key="c" cells={[[0, 0], [1, 0], [0, 1], [1, 1], [2, 1]]} cols={4} rows={3} size={1} />, null, { top: true }],
    ], { intro: '*Perimeter* is the total length *around* a figure.', payoff: <span>perimeter → cm · area → cm²</span> }),
    example('pe-wk', 'Perimeter of a figure', 'A figure has sides 6 cm, 4 cm, 3 cm, 2 cm, 3 cm and 2 cm. What is its perimeter?', [
      ['jessie', 'Add every side once. Tick each one off.', <Eq key="a" size={0.8}>6 + 4 + 3 + 2 + 3 + 2</Eq>, null, { top: true }],
      ['kai', 'The perimeter is *20 cm*.', <Eq key="b">= 20 cm</Eq>, null, { left: true }],
    ], { intro: 'Count *every* side, even the short ones.' }),
    oops('pe-wo', 'Area or perimeter?', [
      ['bolt', 'A 5 cm by 3 cm rectangle: perimeter is 15 cm.', <Grid key="a" w={5} h={3} shade="all" size={0.7} />, 'wrong'],
      ['pip', '15 counts the squares inside. Around it: *16 cm*.', <Grid key="b" w={5} h={3} perim size={0.7} />, 'right', { left: true }],
    ], { intro: '*Area* is inside. *Perimeter* is around.' }),
    quiz('pe-chk', [
      ['A square has sides of 4 cm. Its perimeter is?', ['16 cm', '8 cm', '16 cm²', '12 cm'], 0, 'A square has 4 equal sides.'],
      ['A triangle has sides 5 cm, 6 cm and 7 cm. Its perimeter is?', ['17 cm', '18 cm', '210 cm', '11 cm'], 1, 'Add all three sides.'],
    ]),
  ],
  'tb3b-c12-pm': [
    learn('pm-how', 'Perimeter in metres', [
      ['kai', 'This garden is 8 m by 5 m. How much fence?', <Grid key="a" w={8} h={5} perim unit="m" size={0.85} />, null, { top: true }],
      ['pip', 'Go all the way round: *26 m* of fence.', <Eq key="b">8 + 5 + 8 + 5 = 26 m</Eq>, null, { left: true }],
    ], { intro: 'Long perimeters, like fences and tracks, are measured in *metres*.' }),
    quiz('pm-chk', [
      ['A field is 40 m long and 25 m wide. Its perimeter is?', ['65 m', '130 m', '1000 m', '105 m'], 1, '40 + 25 + 40 + 25.'],
      ['A square room has sides of 6 m. The perimeter is?', ['24 m', '36 m', '12 m', '36 m²'], 0, '4 equal sides.'],
    ]),
  ],
  'tb3b-c12-rect': [
    learn('re-area', 'Area of a rectangle', [
      ['kai', '4 cm long, 3 cm wide. How many squares?', <Grid key="a" w={4} h={3} shade="all" unit="cm" />, null, { top: true }],
      ['pip', '3 rows of 4: 3 × 4 = 12. No counting needed!', <Eq key="b" size={0.8}>4 cm × 3 cm = 12 cm²</Eq>, null, { left: true }],
      ['bolt', 'A square: 5 cm × 5 cm = *25 cm²*.', <Grid key="c" w={5} h={5} shade="all" unit="cm" size={0.7} />],
    ], { intro: '*Area of a rectangle = length × breadth*.', payoff: <span>area = length × breadth</span> }),
    example('re-wk', 'Area and perimeter', 'A garden is 9 m long and 6 m wide. Find its area and its perimeter.', [
      ['jessie', 'Draw it and label the sides.', <Grid key="a" w={9} h={6} perim unit="m" size={0.8} />, null, { top: true, wide: true }],
      ['kai', 'Area: 9 m × 6 m = *54 m²*.', <Eq key="b" size={0.8}>9 × 6 = 54 m²</Eq>, null, { left: true }],
      ['pip', 'Perimeter: all four sides, *30 m*.', <Eq key="c" size={0.8}>9 + 6 + 9 + 6 = 30 m</Eq>],
    ], { intro: 'Area in *square units*, perimeter in *units of length*.', payoff: <span>area 54 m² · perimeter 30 m</span> }),
    example('re-back', 'A missing side', 'A rectangle has an area of 32 cm². Its length is 8 cm. What is its breadth?', [
      ['bolt', 'length × breadth = area.', <Eq key="a">8 × ? = 32</Eq>, null, { top: true }],
      ['kai', 'Think of the table of 8: 32 ÷ 8 = *4 cm*.', <Eq key="b">32 ÷ 8 = 4</Eq>, null, { left: true }],
    ], { intro: 'Know the area? *Divide* by the length.' }),
    cheat('re-rem', 'Area and perimeter', [
      [<Grid key="a" w={4} h={3} shade="all" size={0.6} />, '*Area*: squares inside, cm² or m²'],
      [<Eq key="b" size={0.7}>4 × 3 = 12</Eq>, 'length × breadth'],
      [<Grid key="c" w={4} h={3} perim size={0.6} />, '*Perimeter*: around, cm or m'],
      [<Eq key="d" size={0.6}>4 + 3 + 4 + 3</Eq>, 'add all four sides'],
    ], 'Inside is area. Around is perimeter!'),
    quiz('re-chk', [
      ['Area of a rectangle 7 cm by 5 cm?', ['35 cm²', '24 cm²', '12 cm²', '35 cm'], 0, 'length × breadth.'],
      ['Perimeter of a rectangle 7 cm by 5 cm?', ['35 cm', '24 cm', '12 cm', '24 cm²'], 1, 'Add all four sides.'],
      ['A square has a perimeter of 20 m. Its area is?', ['20 m²', '16 m²', '25 m²', '100 m²'], 2, 'Each side is 20 ÷ 4 = 5 m.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 13: time
  'tb3b-c13-sec': [
    learn('se-how', 'Seconds', [
      ['kai', 'See the thin, fast hand? It is the *second hand*.', <ClockSec key="a" h={10} m={10} s={15} size={9} />, null, { top: true }],
      ['pip', 'It goes round once in a minute: *60 seconds*.', <Eq key="b">60 s = 1 min</Eq>, null, { left: true }],
      ['bolt', 'It points to 3: 3 × 5 = *15 seconds*.', <ClockSec key="c" h={10} m={10} s={15} size={9} />],
    ], { intro: 'Short things take *seconds*: a sneeze takes about 1 s.' }),
    example('se-conv', 'Changing units', 'Change 2 min 15 s into seconds, and 90 s into minutes and seconds.', [
      ['jessie', '2 min is 120 s. Add 15 s.', <Eq key="a" size={0.8}>2 min 15 s = 135 s</Eq>, null, { top: true }],
      ['kai', '90 s is 60 s and 30 s.', <Eq key="b" size={0.8}>90 s = 1 min 30 s</Eq>, null, { top: true, left: true }],
    ], { intro: 'Every *60 seconds* make a minute.' }),
    oops('se-wo', '60, not 100', [
      ['bolt', '1 min 20 s = 120 s.', <Scrawl key="a">120 s</Scrawl>, 'wrong'],
      ['pip', '1 min is 60 s. Add 20 s: *80 s*.', <Eq key="b">1 min 20 s = 80 s</Eq>, 'right', { left: true }],
    ], { intro: 'Time does *not* count in hundreds.' }),
    quiz('se-chk', [
      ['3 min = ? s', ['300 s', '180 s', '30 s', '160 s'], 1, '3 × 60.'],
      ['100 s = ?', ['1 min 40 s', '1 min', '10 min', '1 min 0 s'], 0, '60 s is 1 min.'],
      ['Which takes about 5 seconds?', ['brushing your teeth', 'clapping 5 times', 'eating lunch'], 1, 'Which is very quick?'],
    ]),
  ],
  'tb3b-c13-h24': [
    learn('h24-how', 'The 24-hour clock', [
      ['kai', '9 o’clock: in the morning or at night?', <Row key="a"><ClockFace h={9} m={0} size={7} /><Cap>a.m. or p.m.?</Cap></Row>, null, { top: true }],
      ['pip', 'The 24-hour clock counts every hour from midnight.', <Table key="b" head={['12-hour', '24-hour']} rows={[['12.00 midnight', '00 00'], ['9.00 a.m.', '09 00'], ['12.00 noon', '12 00'], ['9.00 p.m.', '21 00']]} />, null, { top: true, left: true }],
    ], { intro: 'A day has *24 hours*. No a.m. or p.m. needed.' }),
    learn('h24-change', 'Changing times', [
      ['jessie', 'Morning? Keep the hours, with 2 digits.', <Eq key="a">7.30 a.m. → 07 30</Eq>, null, { top: true }],
      ['kai', 'Afternoon or evening? *Add 12* to the hours.', <Eq key="b">3.45 p.m. → 15 45</Eq>, null, { top: true, left: true }],
      ['bolt', '13 or more? Take away 12 and write p.m.', <Eq key="c">18 20 → 6.20 p.m.</Eq>, null, { top: true }],
    ], { intro: 'After noon, the 24-hour clock keeps counting: 13, 14, 15 …' }),
    oops('h24-wo', 'Add 12 only after noon', [
      ['bolt', '8.15 a.m. → add 12 → 20 15.', <Scrawl key="a">20 15</Scrawl>, 'wrong'],
      ['pip', 'a.m. hours stay the same: *08 15*.', <Eq key="b">8.15 a.m. → 08 15</Eq>, 'right', { left: true }],
    ], { intro: 'Only *p.m.* hours (after 12 noon) get 12 added.' }),
    match('h24-match', '12-hour and 24-hour', [
      ['4.10 p.m.', '16 10'],
      ['6.45 a.m.', '06 45'],
      ['10.30 p.m.', '22 30'],
      ['12.15 a.m.', '00 15'],
    ], [2, 0, 3, 1], 'p.m.: add 12. Just after midnight: 00.', 'Is it morning or afternoon?'),
    quiz('h24-chk', [
      ['4.10 p.m. in 24-hour time?', ['04 10', '16 10', '14 10', '41 0'], 1, 'p.m.: add 12 to the hours.'],
      ['06 45 in 12-hour time?', ['6.45 a.m.', '6.45 p.m.', '18.45 p.m.', '4.45 p.m.'], 0, 'Before 12: it is a.m.'],
      ['22 30 in 12-hour time?', ['2.30 p.m.', '10.30 a.m.', '10.30 p.m.', '12.30 p.m.'], 2, '22 − 12 = 10.'],
    ]),
  ],
  'tb3b-c13-dur': [
    learn('du-how', 'Finding durations', [
      ['kai', 'From 2.30 p.m. to 3.15 p.m. How long?', <TimeBar key="a" start={m(14, 30)} end={m(15, 15)} showDur={false} />, null, { top: true }],
      ['pip', 'Jump to the hour: 30 min. Then 15 min more: *45 min*.', <TimeBar key="b" start={m(14, 30)} end={m(15, 15)} />, null, { left: true }],
    ], { intro: 'The *duration* is how long something lasts. Use a *timeline*.', payoff: <span>30 min + 15 min = 45 min</span> }),
    learn('du-end', 'Finding the end or the start', [
      ['jessie', 'A film starts at 10 45 and lasts 1 h 30 min.', <TimeBar key="a" start={m(10, 45)} end={m(12, 15)} showEnd={false} />, null, { top: true }],
      ['kai', 'Add 1 h, then 30 min. It ends at *12 15*.', <TimeBar key="b" start={m(10, 45)} end={m(12, 15)} />, null, { left: true }],
    ], { intro: 'Count *forward* for the end time, *back* for the start time.' }),
    example('du-wk', 'Across the hours', 'A train leaves at 13 40 and arrives at 16 05. How long is the journey?', [
      ['pip', 'Jump to the next hour, 14 00: 20 min.', <TimeBar key="a" start={m(13, 40)} end={m(16, 5)} showDur={false} />, null, { top: true }],
      ['kai', 'Then 2 h, then 5 min. It takes *2 h 25 min*.', <TimeBar key="b" start={m(13, 40)} end={m(16, 5)} />, null, { left: true }],
    ], { intro: 'Jump to *whole hours* on the timeline.', payoff: <span>20 min + 2 h + 5 min = 2 h 25 min</span> }),
    oops('du-wo', 'Times don’t subtract like numbers', [
      ['bolt', '1605 − 1340 = 265. So 2 h 65 min!', <Scrawl key="a" note="65 min?">2 h 65 min</Scrawl>, 'wrong'],
      ['pip', 'An hour has 60 min, not 100. Use a timeline!', <Eq key="b">2 h 25 min</Eq>, 'right', { left: true }],
    ], { intro: 'Don’t subtract clock times like ordinary numbers.' }),
    cheat('du-rem', 'Time', [
      [<ClockSec key="a" h={10} m={10} s={15} size={5} />, '*60 s = 1 min*'],
      [<Eq key="b" size={0.7}>60 min = 1 h</Eq>, 'Not 100!'],
      [<Eq key="c" size={0.6}>3.45 p.m. → 15 45</Eq>, 'p.m.: *add 12*'],
      [<Col key="d"><Word>jump to the hour</Word></Col>, 'Durations: use a *timeline*'],
    ], 'Clocks count in 60s!'),
    quiz('du-chk', [
      ['From 09 15 to 11 00 is how long?', ['1 h 45 min', '1 h 85 min', '2 h 15 min', '1 h 15 min'], 0, '09 15 → 10 00 is 45 min.'],
      ['A game starts at 3.50 p.m. and lasts 40 min. When does it end?', ['4.30 p.m.', '3.90 p.m.', '4.10 p.m.', '4.40 p.m.'], 0, '10 min to 4.00 p.m., then 30 min more.'],
      ['A 2 h 15 min trip ended at 18 00. When did it start?', ['16 15', '15 45', '20 15', '15 15'], 1, 'Count back 2 h, then 15 min.'],
    ]),
  ],
}
