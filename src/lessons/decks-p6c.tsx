import type { ReactNode } from 'react'
import type { Chapter, Deck } from './decks'
import { Story, Teach } from './scenes'
import { Quiz } from './comparing'
import { chapter, letsTry, s, section, tool } from './decks-tb'
import { ClaimVote } from './shapes'
import { AskAbout, type AskQ } from './b1b'
import { opts } from './p3'
import { Sprite } from './pixel'
import { Box, Cubes, cuboidCubes } from './p5g'
import { DataBoard, Receipt } from './around'
import { FitApp, PackLabel, Phone } from './around5'
import { AvgBars, Balance, CubeTool, EvalTool, LevelTool, MagicSquare, MysteryBox, SolveTool, TankTool, Terms, UnitBars } from './p6'
import { Forecast, Matchsticks, ParcelRates, Sheet, StepWeek, TaxiMeter, Till } from './around6'

/**
 * Primary Mathematics Textbook 6, chapters 6 to 8: Volume of Cube and
 * Cuboid, Average, and Algebra. The book's maths in the book's order; the
 * book's numbers in the Let's Try decks; our own people, shops and places.
 */

const row = (children: ReactNode) => <div style={{ display: 'flex', gap: '1em', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>{children}</div>
const eq = (text: ReactNode) => <div className="lx-eq">{text}</div>
const w = (ask: ReactNode, answer: string | number, ...wrong: (string | number)[]): AskQ => ({ ask, options: opts(answer, ...wrong), answer })
const cm = (a: number | string, b: number | string, c: number | string, u = 'cm'): [string, string, string] => [`${a} ${u}`, `${b} ${u}`, `${c} ${u}`]

export const P6_CHAPTERS_C: Chapter[] = [
  chapter(6, 'Volume of Cube and Cuboid', 'pp. 115–136', [
    ['opener', 'Chapter Opener', 'p. 115'],
    ['side', 'Finding the Side of a Cube or Cuboid', 'pp. 116–124'],
    ['face', 'Finding the Area of One Face of a Cube or Cuboid', 'pp. 125–127'],
    ['word', 'Word Problems', 'pp. 128–133'],
    ['around', 'Mathematics Around Us', 'p. 134'],
    ['think', 'Thinking Aloud', 'p. 134'],
    ['learnt', 'What Have I Learnt?', 'pp. 135–136'],
  ], '6'),
  chapter(7, 'Average', 'pp. 137–152', [
    ['opener', 'Chapter Opener', 'p. 137'],
    ['find', 'Finding Average', 'pp. 138–143'],
    ['total', 'Finding Total Value', 'p. 144'],
    ['number', 'Finding Number of Data', 'p. 145'],
    ['word', 'Word Problems', 'pp. 146–150'],
    ['around', 'Mathematics Around Us', 'p. 151'],
    ['think', 'Thinking Aloud', 'p. 151'],
    ['learnt', 'What Have I Learnt?', 'p. 152'],
  ], '6'),
  chapter(8, 'Algebra', 'pp. 153–172', [
    ['opener', 'Chapter Opener', 'p. 153'],
    ['expr', 'Algebraic Expressions', 'pp. 154–159'],
    ['simp', 'Simplifying and Evaluating Algebraic Expressions', 'pp. 160–165'],
    ['solve', 'Solving Algebraic Equations', 'pp. 166–169'],
    ['around', 'Mathematics Around Us', 'p. 170'],
    ['think', 'Thinking Aloud', 'p. 171'],
    ['learnt', 'What Have I Learnt?', 'p. 172'],
  ], '6'),
]

const [C6, C7, C8] = P6_CHAPTERS_C

// ===========================================================================
// Chapter 6: Volume of Cube and Cuboid
// ===========================================================================

const c6: Deck[] = [
  section(C6, 'opener', '27 one-centimetre cubes: a cube, or many different cuboids. How tall is each?', { scene: 'toyshop', sprites: ['cube'] }, [
    s('cubes', '27 cubes', 'TB 6 p. 115', () => (
      <Story
        scene="toyshop"
        cast={[{ who: 'pip', x: 14 }, { who: 'bolt', x: 82, flip: true }]}
        lines={[
          { who: 'pip', text: 'I have *27 one-centimetre cubes*. I can make a *cube* with them.', show: <Cubes cubes={cuboidCubes(3, 3, 3)} size={7} /> },
          { who: 'bolt', text: 'I make a *cuboid*: 9 cm long and 1 cm wide. How tall is it?', show: <Cubes cubes={cuboidCubes(9, 1, 3)} size={8} /> },
          { who: 'pip', text: 'Volume = length × breadth × height, so *27 = 9 × 1 × ?*. The height is *3 cm*.', show: eq('27 ÷ (9 × 1) = 3') },
          { who: 'bolt', text: 'Working backwards from the volume finds *any side*.', show: eq('side = volume ÷ (the other two sides)') },
        ]}
      />
    )),
  ], 10),
  section(C6, 'side', 'Find an edge from the volume: divide by the other two edges, or the area of a face. For a cube, use the cube root.', { scene: 'paper', sprites: ['cube'] }, [
    s('recap', 'Recap: area and volume', 'TB 6 pp. 116–117', () => <AskAbout tag="recap" scene="paper" intro="Area of a square = length × length; volume = length × breadth × height." visual={(qi) => (qi < 4 ? eq(['square: area 25 cm²', 'square: perimeter 32 m', 'rectangle: area 48 m², one side 6 m', 'rectangle: perimeter 34 cm, length 10 cm'][qi]) : qi === 4 ? <Box l={8} b={4} h={3} labels={cm(8, 4, 3, 'm')} size={8} /> : <Box l={32} b={18} h={20} glass water={13.33} labels={cm(32, 18, 20)} size={8} />)} qs={[w('Length of the square?', '5 cm', '6.25 cm', '12.5 cm'), w('Length of the square?', '8 m', '16 m', '4 m'), w('The other side?', '8 m', '42 m', '7 m'), w('The breadth?', '7 cm', '24 cm', '14 cm'), w('Volume of the cuboid?', '96 m³', '15 m³', '48 m³'), w('The tank is 2/3 full. Volume of water?', '7680 cm³', '11 520 cm³', '3840 cm³')]} />),
    s('teach', 'Working backwards', 'TB 6 pp. 118–121', () => (
      <Teach
        title="Finding the missing side"
        scene="paper"
        guide={{ who: 'jessie', text: 'Divide the volume by what you know.' }}
        cards={[
          { head: 'height of a cuboid', body: '24 cm³, 4 cm by 3 cm: height = 24 ÷ (4 × 3) = 2 cm', visual: <Box l={4} b={3} h={2} labels={['4 cm', '3 cm', '?']} size={7} /> },
          { head: 'length of a box', body: '480 cm³, 8 cm wide, 6 cm high: length = 480 ÷ (8 × 6) = 10 cm', visual: <Box l={10} b={8} h={6} labels={['?', '8 cm', '6 cm']} size={7} /> },
          { head: 'edge of a cube', body: '729 cm³ = 9 × 9 × 9, so the edge is ∛729 = 9 cm (the cube root)', visual: <Box l={9} b={9} h={9} labels={['?', '', '']} size={6} /> },
          { head: 'from the base area', body: 'base 70 cm², volume 1050 cm³: height = 1050 ÷ 70 = 15 cm', visual: <Box l={10} b={7} h={15} shade="top" labels={['', '', '?']} size={7} /> },
        ]}
      />
    )),
    s('find', 'Find the edge', 'TB 6 pp. 119–121', () => <AskAbout tag="finding a side" scene="paper" intro="Volume ÷ the product of the other two edges." visual={(qi) => [<Box key={0} l={15} b={12} h={6} labels={['15 cm', '?', '6 cm']} size={8} label="first-aid box: 1080 cm³" />, <Box key={1} l={12} b={12} h={12} labels={['?', '', '']} size={7} label="1728 m³" />, <Box key={2} l={14} b={5} h={17} shade="front" labels={['?', '', '']} size={7} label="shaded face 85 cm² · volume 1190 cm³" />, <Box key={3} l={11} b={11} h={10.7} shade="front" labels={['', '?', '']} size={7} label="shaded face 118 m² · volume 1298 m³" />][Math.min(qi, 3)]} qs={[w('Breadth of the first-aid box?', '12 cm', '90 cm', '72 cm'), w('A cube of 1728 m³. ∛1728 = ?', '12 m', '576 m', '41.6 m'), w('Volume 1190 cm³, shaded face 85 cm². The edge at right angles to that face?', '14 cm', '1105 cm', '13 cm'), w('Volume 1298 m³, shaded face 118 m². The missing edge?', '11 m', '1180 m', '12 m')]} />),
    s('roots', 'Square roots and cube roots', 'TB 6 pp. 120–123', () => <AskAbout tag="roots" scene="paper" intro="√ undoes × itself; ∛ undoes × itself × itself." visual={(qi) => eq(['√36', '√196', '∛729', '∛1728'][Math.min(qi, 3)])} qs={[w('√36 = ? (each face of a cube is 36 cm²)', '6', '18', '9'), w('√196 = ?', '14', '98', '16'), w('∛729 = ?', '9', '243', '27'), w('∛1728 = ?', '12', '576', '14')]} />),
    s('tool', 'Resize a cube', 'TB 6 pp. 120–123', () => <CubeTool />),
  ], 25),
  section(C6, 'face', 'Find the area of a face from the volume and one edge: volume ÷ the edge at right angles to that face.', { scene: 'paper', sprites: ['cube'] }, [
    s('teach', 'The area of one face', 'TB 6 p. 125', () => (
      <Teach
        title="Area of a face = volume ÷ the third edge"
        scene="paper"
        guide={{ who: 'pip', text: 'The edge you divide by sticks out of the face.' }}
        cards={[
          { head: 'base of a container', body: '960 m³, height 8 m: base = 960 ÷ 8 = 120 m²', visual: <Box l={12} b={10} h={8} shade="top" labels={['', '', '8 m']} size={7} /> },
          { head: 'shaded face', body: '3840 cm³, breadth 10 cm: face = 3840 ÷ 10 = 384 cm²', visual: <Box l={24} b={10} h={16} shade="front" labels={['', '10 cm', '']} size={7} /> },
          { head: 'face of a cube', body: '5832 cm³: edge = ∛5832 = 18 cm, face = 18 × 18 = 324 cm²', visual: <Box l={18} b={18} h={18} shade="front" labels={['18 cm', '', '']} size={6} /> },
        ]}
      />
    )),
    s('talk', 'Who is correct?', 'TB 6 p. 126', () => <ClaimVote prompt={<>Cuboid C: volume 189 cm³, the shaded top face is 27 cm². Cuboid A: volume 320 cm³, the shaded front face is 32 cm², and the unknown edge is the length — an edge of that same face.</>} visual={row(<><Box l={3} b={9} h={7} shade="top" labels={['', '', '?']} size={6} label="C" /><Box l={8} b={10} h={4} shade="front" labels={['?', '', '']} size={6} label="A" /></>)} claims={[{ who: 'ravi', text: 'For C, the unknown edge is 189 ÷ 27 = 7 cm.', right: true }, { who: 'jessie', text: 'For A, the unknown edge is 320 ÷ 32 = 10 cm.', right: false }]} why="Volume ÷ area of a face gives the edge at right angles to that face. In C the height sticks out of the top face, so 7 cm is right. In A the unknown length lies along the front face, so dividing by that face’s area does not give it." />),
  ]),
  section(C6, 'word', 'Tanks of water: heights, litres and how long a tap takes.', { scene: 'garden', sprites: ['juice'] }, [
    s('level', 'How high is the water?', 'TB 6 p. 128', () => <AskAbout tag="word problem" scene="garden" intro="A tank 40 cm by 25 cm by 60 cm has 45 ℓ of water. (1 ℓ = 1000 cm³)" visual={<Box l={40} b={25} h={60} glass water={45} labels={cm(40, 25, 60)} size={8} />} qs={[w('45 ℓ = ? cm³', '45 000', '4500', '450'), w('Height of water = 45 000 ÷ (40 × 25) = ?', '45 cm', '15 cm', '18 cm'), w('How much more water fills the tank?', '15 ℓ', '60 ℓ', '45 ℓ')]} />),
    s('pour', 'Pouring some away', 'TB 6 p. 129', () => <AskAbout tag="word problem" scene="kitchen" intro="A tank 38 cm long and 24 cm wide has water 15 cm deep. Mrs Teo pours away 5472 cm³." visual={<Box l={38} b={24} h={20} glass water={9} labels={cm(38, 24, '')} size={8} />} qs={[w('Fall in height = 5472 ÷ (38 × 24) = ?', '6 cm', '9 cm', '3 cm'), w('New height of the water?', '9 cm', '6 cm', '21 cm')]} />),
    s('cube', 'Into a cube-shaped container', 'TB 6 p. 130', () => <AskAbout tag="word problem" scene="kitchen" intro="Tank A (48 cm by 18 cm by 40 cm) is 3/4 full. All its water goes into an empty cube-shaped container, filling it to 20 cm." visual={row(<><Box l={48} b={18} h={40} glass water={30} labels={cm(48, 18, 40)} size={7} /><Box l={36} b={36} h={36} glass water={20} labels={['?', '', '']} size={6} /></>)} qs={[w('Volume of water?', '25 920 cm³', '34 560 cm³', '8640 cm³'), w('Base area of the cube = 25 920 ÷ 20 = ?', '1296 cm²', '518 400 cm²', '1728 cm²'), w('Edge of the cube = √1296 = ?', '36 cm', '648 cm', '32 cm')]} />),
    s('tap', 'How long to fill?', 'TB 6 p. 131', () => <AskAbout tag="word problem" scene="garden" intro="An empty tank 50 cm by 40 cm by 100 cm. A tap runs at 20 ℓ a minute." visual={<Box l={50} b={40} h={100} glass water={40} labels={cm(50, 40, 100)} size={8} />} qs={[w('Capacity in cm³?', '200 000 cm³', '20 000 cm³', '2 000 000 cm³'), w('In litres?', '200 ℓ', '2000 ℓ', '20 ℓ'), w('Time to fill it to the brim?', '10 min', '4000 min', '100 min')]} />),
    s('tool', 'Turn on the tap', 'TB 6 pp. 128–131', () => <TankTool />),
  ], 25),
  section(C6, 'around', 'Courier boxes, a fish tank, a milk carton, a swimming pool and rain on a roof.', { scene: 'market', sprites: ['bag'] }, [
    s('parcel', 'Sending a parcel', 'TB 6 p. 134', () => <AskAbout tag="mathematics around us" scene="market" intro="Couriers price parcels by size. Your box is 40 cm by 30 cm by 25 cm." visual={<ParcelRates company="Swift Box Couriers" rows={[{ size: 'S', max: '30 cm × 20 cm × 15 cm', price: 6.5 }, { size: 'M', max: '45 cm × 35 cm × 30 cm', price: 9.9 }, { size: 'L', max: '60 cm × 45 cm × 40 cm', price: 14.9 }]} note="All parcels up to 10 kg." />} qs={[w('Volume of your box?', '30 000 cm³', '95 cm³', '3000 cm³'), w('Which size do you pay for?', 'M', 'S', 'L'), w('Volume of the size M limit?', '47 250 cm³', '110 cm³', '30 000 cm³'), w('Why do couriers like boxes, not round parcels?', 'Boxes stack with no gaps', 'Boxes are lighter', 'Round parcels cost more to make')]} />),
    s('aquarium', 'A fish tank', 'TB 6 p. 134', () => <AskAbout tag="mathematics around us" scene="sea" intro="A fish tank is 60 cm by 30 cm by 36 cm. It is filled to 4 cm below the top." visual={<Box l={60} b={30} h={36} glass water={32} labels={cm(60, 30, 36)} size={8} />} qs={[w('Volume of water?', '57 600 cm³', '64 800 cm³', '7200 cm³'), w('In litres?', '57.6 ℓ', '576 ℓ', '5.76 ℓ'), w('Each week 1/4 of the water is changed. How many litres?', '14.4 ℓ', '16.2 ℓ', '19.2 ℓ')]} />),
    s('carton', 'A one-litre carton', 'TB 6 p. 134', () => <AskAbout tag="mathematics around us" scene="kitchen" intro="A 1-litre milk carton is about 7 cm by 7 cm at the base." visual={row(<><Box l={7} b={7} h={20.5} labels={cm(7, 7, '?')} size={7} colour="#d9ecff" /><PackLabel name="Fresh Milk" size="1 litre" tone="#1f6fd0" note="keep chilled" /></>)} qs={[w('1 ℓ = ? cm³', '1000', '100', '10 000'), w('Height needed = 1000 ÷ (7 × 7) ≈ ?', '20.4 cm', '14.3 cm', '49 cm'), w('Why is the real carton a little taller (about 20.5 cm)?', 'Room for the cap and the folded top', 'Milk expands a lot', 'It holds 2 ℓ')]} />),
    s('pool', 'A swimming pool', 'TB 6 p. 134', () => <AskAbout tag="mathematics around us" scene="beach" intro="A pool is 25 m long, 12 m wide and 1.5 m deep. A pump fills it at 500 ℓ a minute. (1 m³ = 1000 ℓ)" visual={<Box l={25} b={12} h={1.5} glass water={1.5} labels={cm(25, 12, 1.5, 'm')} size={10} />} qs={[w('Volume of the pool?', '450 m³', '38.5 m³', '45 m³'), w('In litres?', '450 000 ℓ', '45 000 ℓ', '4500 ℓ'), w('How many hours to fill it?', '15 h', '900 h', '9 h')]} />),
    s('rain', 'Rain on a roof', 'TB 6 p. 134', () => <AskAbout tag="mathematics around us" scene="sky" intro="30 mm of rain falls on a flat roof 10 m by 8 m. All of it runs into a tank." visual={<Box l={10} b={8} h={0.6} colour="#9fd0ff" labels={['10 m', '8 m', '30 mm of rain']} size={9} />} qs={[w('30 mm = ? m', '0.03 m', '0.3 m', '3 m'), w('Volume of rain = 10 × 8 × 0.03 = ?', '2.4 m³', '24 m³', '0.24 m³'), w('How many litres?', '2400 ℓ', '240 ℓ', '24 000 ℓ')]} />),
  ]),
  section(C6, 'think', 'Can you divide the volumes to find how many blocks fit in a box?', { scene: 'toyshop', sprites: ['block'] }, [
    s('vote', 'Is it correct?', 'TB 6 p. 134', () => <ClaimVote prompt={<>A box is 10 cm by 8 cm by 5 cm. Blocks are 4 cm by 2 cm by 2 cm. How many blocks fit?</>} visual={row(<><Box l={10} b={8} h={5} glass labels={cm(10, 8, 5)} size={7} /><Box l={4} b={2} h={2} labels={cm(4, 2, 2)} size={4} /></>)} claims={[{ who: 'bolt', text: '400 ÷ 16 = 25 blocks.', right: false }, { who: 'pip', text: 'Fewer than 25: the 5 cm height wastes 1 cm. 20 blocks fit.', right: true }]} why="Every side of a block is even, but the box is 5 cm high. Two layers 2 cm high leave a 1 cm gap. Each layer holds 10 blocks (4 cm by 2 cm faces down: 10 ÷ 2 = 5, 8 ÷ 4 = 2), so 2 layers hold 20 blocks." />),
  ]),
  section(C6, 'learnt', 'Find an edge, a cube’s edge, or a face’s area.', { scene: 'space', sprites: ['trophy'] }, [
    s('learnt', 'What Have I Learnt?', 'TB 6 pp. 135–136', () => (
      <Teach
        title="What have I learnt?"
        scene="space"
        guide={{ who: 'bolt', text: '÷, √ and ∛.' }}
        cards={[
          { head: 'an edge of a cuboid', body: '72 cm³: length = 72 ÷ (4 × 3) = 6 cm', visual: <Box l={6} b={4} h={3} labels={['?', '4 cm', '3 cm']} size={6} /> },
          { head: 'an edge of a cube', body: 'face 81 cm²: √81 = 9 cm · volume 512 cm³: ∛512 = 8 cm', visual: <Box l={8} b={8} h={8} labels={['?', '', '']} size={5} /> },
          { head: 'the area of a face', body: '300 cm³, edge 5 cm at right angles: 300 ÷ 5 = 60 cm²', visual: <Box l={12} b={5} h={5} shade="front" labels={['', '5 cm', '']} size={6} /> },
        ]}
      />
    )),
    s('review', 'Review', 'TB 6 pp. 135–136 · review', () => (
      <Quiz
        title="review"
        qs={[
          { prompt: 'A cuboid has volume 360 cm³, length 10 cm, breadth 6 cm. Height?', visual: <Box l={10} b={6} h={6} labels={['10 cm', '6 cm', '?']} size={6} />, options: ['6 cm', '36 cm', '60 cm'], answer: '6 cm' },
          { prompt: '∛343 = ?', visual: eq('∛343'), options: ['7', '114', '49'], answer: '7' },
          { prompt: 'Volume 600 cm³, height 12 cm. Base area?', visual: <Box l={10} b={5} h={12} shade="top" labels={['', '', '12 cm']} size={6} />, options: ['50 cm²', '7200 cm²', '588 cm²'], answer: '50 cm²' },
        ]}
      />
    )),
  ]),
  letsTry(C6, 1, 'side', '123', 'Finding the side', { scene: 'paper', sprites: ['cube'] }, [
    s('a', 'Unknown edges', 'TB 6 p. 123', () => <AskAbout tag="let’s try" scene="paper" intro="Each cuboid has a volume of 144 cm³." visual={(qi) => (qi === 0 ? <Box l={16} b={3} h={3} labels={['16 cm', '3 cm', '?']} size={8} /> : <Box l={8} b={6} h={3} labels={['8 cm', '6 cm', '?']} size={8} />)} qs={[w('16 cm by 3 cm. Missing edge?', '3 cm', '125 cm', '48 cm'), w('8 cm by 6 cm. Missing edge?', '3 cm', '4 cm', '130 cm')]} />),
    s('b', 'A container', 'TB 6 p. 123', () => <AskAbout tag="let’s try" scene="market" intro="A rectangular container has a volume of 240 m³. It is 8 m long and 6 m high." visual={<Box l={8} b={5} h={6} labels={['8 m', '?', '6 m']} size={8} />} qs={[w('Breadth?', '5 m', '226 m', '30 m')]} />),
    s('c', 'Cube roots', 'TB 6 p. 124', () => <AskAbout tag="let’s try" scene="paper" intro="Use a calculator if you need to." visual={eq('∛')} qs={[w('∛2744 = ?', '14', '52', '24'), w('∛3375 = ?', '15', '58', '25'), w('A cube has volume 4913 cm³. Height?', '17 cm', '70 cm', '13 cm')]} />),
    s('e', 'From a face', 'TB 6 p. 124', () => <AskAbout tag="let’s try" scene="paper" intro="Each cuboid has a volume of 4800 m³." visual={(qi) => (qi === 0 ? <Box l={20} b={16} h={15} shade="top" labels={['', '', '?']} size={7} label="area 320 m²" /> : <Box l={40} b={10} h={12} shade="side" labels={['?', '', '']} size={7} label="area 120 m²" />)} qs={[w('Top face 320 m². Height?', '15 m', '4480 m', '20 m'), w('Side face 120 m². Length?', '40 m', '4680 m', '12 m')]} />),
    s('f', 'Square roots', 'TB 6 p. 124', () => <AskAbout tag="let’s try" scene="paper" intro="Which number times itself?" visual={eq('√')} qs={[w('√121 = ?', '11', '60.5', '12'), w('√289 = ?', '17', '144.5', '19'), w('Each face of a cube is 225 m². Edge?', '15 m', '56.25 m', '25 m')]} />),
  ], [
    s('m1', 'A gift box', '', () => <AskAbout tag="try more" scene="toyshop" intro="A gift box holds 2400 cm³. Its base is 20 cm by 15 cm." visual={<Box l={20} b={15} h={8} labels={['20 cm', '15 cm', '?']} size={8} />} qs={[w('How tall is it?', '8 cm', '80 cm', '2365 cm')]} />),
    s('m2', 'Roots', '', () => <AskAbout tag="try more" scene="paper" intro="Square roots and cube roots." visual={eq('√ · ∛')} qs={[w('√400 = ?', '20', '200', '40'), w('∛1000 = ?', '10', '100', '333')]} />),
  ]),
  letsTry(C6, 2, 'face', '127', 'Area of one face', { scene: 'paper', sprites: ['cube'] }, [
    s('a', 'Shaded faces', 'TB 6 p. 127', () => <AskAbout tag="let’s try" scene="paper" intro="Volume ÷ the edge at right angles to the face." visual={(qi) => [<Box key={0} l={8} b={7} h={3} shade="top" labels={['', '', '3 cm']} size={7} label="168 cm³" />, <Box key={1} l={15} b={10} h={5} shade="top" labels={['', '', '5 cm']} size={7} label="750 cm³" />, <Box key={2} l={30} b={14} h={10} shade="side" labels={['30 cm', '', '']} size={7} label="shoebox · 4200 cm³" />][Math.min(qi, 2)]} qs={[w('Height 3 cm, volume 168 cm³. Shaded area?', '56 cm²', '504 cm²', '165 cm²'), w('Height 5 cm, volume 750 cm³. Base area?', '150 cm²', '3750 cm²', '745 cm²'), w('Length 30 cm, volume 4200 cm³. Shaded face?', '140 cm²', '126 000 cm²', '4170 cm²')]} />),
    s('d', 'A cube', 'TB 6 p. 127', () => <AskAbout tag="let’s try" scene="paper" intro="A cube has a volume of 512 m³." visual={<Box l={8} b={8} h={8} shade="front" size={6} />} qs={[w('Edge?', '8 m', '256 m', '22.6 m'), w('Area of each face?', '64 m²', '8 m²', '85.3 m²')]} />),
    s('e', 'Two square faces', 'TB 6 p. 127', () => <AskAbout tag="let’s try" scene="paper" intro="A cuboid 10 m long has a volume of 250 m³ and two opposite square faces." visual={<Box l={10} b={5} h={5} shade="side" labels={['10 m', '?', '']} size={7} />} qs={[w('Area of each square face?', '25 m²', '2500 m²', '240 m²'), w('Side of the square face?', '5 m', '12.5 m', '25 m')]} />),
  ], [
    s('m1', 'A drawer', '', () => <AskAbout tag="try more" scene="class" intro="A drawer holds 18 000 cm³ and is 12 cm deep." visual={<Box l={50} b={30} h={12} shade="top" labels={['', '', '12 cm']} size={8} />} qs={[w('Area of its base?', '1500 cm²', '216 000 cm²', '150 cm²')]} />),
  ]),
  letsTry(C6, 3, 'word', '132', 'Word problems', { scene: 'garden', sprites: ['juice'] }, [
    s('a', 'Three cubes', 'TB 6 p. 132', () => <AskAbout tag="let’s try" scene="toyshop" intro="A cuboid of 2187 cm³ is cut into 3 identical cubes." visual={<Cubes cubes={cuboidCubes(3, 1, 1)} size={7} />} qs={[w('Volume of one cube?', '729 cm³', '6561 cm³', '243 cm³'), w('Edge of a cube?', '9 cm', '27 cm', '243 cm')]} />),
    s('b', 'Water in a tank', 'TB 6 p. 132', () => <AskAbout tag="let’s try" scene="garden" intro="A tank is 35 cm by 28 cm by 24 cm. It holds 5.88 ℓ of water." visual={<Box l={35} b={28} h={24} glass water={6} labels={cm(35, 28, 24)} size={8} />} qs={[w('Height of the water?', '6 cm', '60 cm', '0.6 cm'), w('How much more water fills it, in litres?', '17.64 ℓ', '23.52 ℓ', '18 ℓ')]} />),
    s('c', 'Adding water', 'TB 6 p. 132', () => <AskAbout tag="let’s try" scene="garden" intro="A tank’s base is 45 cm by 35 cm. The water was 18 cm deep. 4725 cm³ more is added." visual={<Box l={45} b={35} h={30} glass water={21} labels={cm(45, 35, '')} size={8} />} qs={[w('Rise in height?', '3 cm', '105 cm', '30 cm'), w('New height?', '21 cm', '18 cm', '15 cm')]} />),
    s('d', 'From X into Y', 'TB 6 p. 133', () => <AskAbout tag="let’s try" scene="kitchen" intro="Container X (40 cm by 20 cm by 30 cm) is 5/8 full. Container Y has a 20 cm by 20 cm base and water 42 cm deep. All of X is poured into Y." visual={row(<><Box l={40} b={20} h={30} glass water={18.75} labels={cm(40, 20, 30)} size={6} /><Box l={20} b={20} h={90} glass water={42} labels={['20 cm', '20 cm', '']} size={7} /></>)} qs={[w('Water in X?', '15 000 cm³', '24 000 cm³', '9000 cm³'), w('Rise in Y = 15 000 ÷ 400 = ?', '37.5 cm', '42 cm', '20 cm'), w('New height in Y?', '79.5 cm', '37.5 cm', '84 cm')]} />),
    s('e', 'Half full', 'TB 6 p. 133', () => <AskAbout tag="let’s try" scene="garden" intro="A tank has a base of 9600 cm² and is 60 cm high. It is half full. A tap adds 32 ℓ a minute." visual={<Box l={120} b={80} h={60} glass water={30} labels={['', '', '60 cm']} size={8} />} qs={[w('Water still needed, in litres?', '288 ℓ', '576 ℓ', '28.8 ℓ'), w('Time to fill?', '9 min', '18 min', '90 min')]} />),
    s('f', 'Same height', 'TB 6 p. 133', () => <AskAbout tag="let’s try" scene="kitchen" intro="Tank A (base 5 cm by 10 cm, 40 cm high) is full. Water is poured into empty Tank B (base 5 cm by 15 cm) until both are the same height." visual={row(<><Box l={5} b={10} h={40} glass water={16} labels={cm(5, 10, 40)} size={6} /><Box l={5} b={15} h={40} glass water={16} labels={['5 cm', '15 cm', '?']} size={6} /></>)} qs={[w('Water in Tank A?', '2000 cm³', '600 cm³', '3000 cm³'), w('Total base area of the two tanks?', '125 cm²', '50 cm²', '75 cm²'), w('Height in Tank B?', '16 cm', '20 cm', '26.7 cm')]} />),
  ], [
    s('m1', 'Ice cubes', '', () => <AskAbout tag="try more" scene="kitchen" intro="An ice tray makes 12 cubes with 3 cm edges." visual={<Cubes cubes={cuboidCubes(4, 3, 1)} size={7} colour="#bfe6ff" />} qs={[w('Volume of one ice cube?', '27 cm³', '9 cm³', '36 cm³'), w('Water for the whole tray?', '324 cm³', '108 cm³', '36 cm³')]} />),
  ]),
  tool(C6, 'p6-tank', 'Filling a tank', 'Watch the water rise minute by minute: height = volume ÷ base area.', 'word', 'garden', ['juice'], () => <TankTool />),
  tool(C6, 'p6-cube', 'Cube roots', 'Resize a cube and read its face area and volume backwards with √ and ∛.', 'side', 'paper', ['cube'], () => <CubeTool />),
]

// ===========================================================================
// Chapter 7: Average
// ===========================================================================

const c7: Deck[] = [
  section(C7, 'opener', 'Even out towers of cubes or water in beakers: the level they reach is the average.', { scene: 'class', sprites: ['block'] }, [
    s('even', 'Evening out', 'TB 6 p. 137', () => (
      <Story
        scene="class"
        cast={[{ who: 'jessie', x: 14 }, { who: 'ravi', x: 82, flip: true }]}
        lines={[
          { who: 'jessie', text: 'If I move some cubes so the *4 towers are the same height*, how many in each?', show: <AvgBars title="Cubes in each tower" cats={['A', 'B', 'C', 'D']} values={[3, 7, 6, 4]} step={1} max={8} mean={false} /> },
          { who: 'ravi', text: 'Move 2 from B to A and 1 from C to D: *5 in each tower*.', show: <AvgBars title="Evened out" cats={['A', 'B', 'C', 'D']} values={[5, 5, 5, 5]} step={1} max={8} mean={false} /> },
          { who: 'jessie', text: 'That level is the *average*. It is the *total shared equally*.', show: <AvgBars title="Cubes in each tower" cats={['A', 'B', 'C', 'D']} values={[3, 7, 6, 4]} step={1} max={8} /> },
          { who: 'ravi', text: '*Average = Total ÷ Number of data*: 20 ÷ 4 = 5.', show: <div className="lx-eq">(3 + 7 + 6 + 4) ÷ 4 = 5</div> },
        ]}
      />
    )),
  ], 10),
  section(C7, 'find', 'Average = Total value ÷ Number of data.', { scene: 'class', sprites: ['block'] }, [
    s('level', 'Level the towers', 'TB 6 p. 138', () => <LevelTool />),
    s('beakers', 'Water in beakers', 'TB 6 p. 139', () => <AskAbout tag="average" scene="kitchen" intro="Beaker A has 40 ml, B has 80 ml and C has 30 ml." visual={<AvgBars title="Water in each beaker" cats={['A', 'B', 'C']} values={[40, 80, 30]} step={10} max={100} unit=" ml" />} qs={[w('Total water?', '150 ml', '120 ml', '80 ml'), w('Average = 150 ÷ 3 = ?', '50 ml', '450 ml', '40 ml'), w('Which beaker gives water away when we even out?', 'B', 'A', 'C')]} />),
    s('teach', 'Average = total ÷ number', 'TB 6 pp. 140–141', () => (
      <Teach
        title="Finding the average"
        scene="class"
        guide={{ who: 'pip', text: 'An average can be a decimal.' }}
        cards={[
          { head: '4 quiz scores', body: '24 + 30 + 12 + 20 = 86 · 86 ÷ 4 = 21.5', visual: <AvgBars title="Quiz scores" cats={['1', '2', '3', '4']} values={[24, 30, 12, 20]} step={10} max={40} /> },
          { head: '4 children’s masses', body: '38 + 40 + 37 + 42 = 157 kg · 157 ÷ 4 = 39.25 kg', visual: eq('157 kg ÷ 4 = 39.25 kg') },
          { head: 'books a month', body: '6 + 11 + 10 + 13 = 40 · 40 ÷ 4 = 10 books', visual: <AvgBars title="Books read" cats={['Sep', 'Oct', 'Nov', 'Dec']} values={[6, 11, 10, 13]} step={2} max={14} /> },
          { head: 'watermelons', body: '69 in 3 crates: 69 ÷ 3 = 23 each on average', visual: eq('69 ÷ 3 = 23') },
        ]}
      />
    )),
    s('talk', 'Does 0 count?', 'TB 6 p. 142', () => <ClaimVote prompt={<>Find the average of the numbers on the cards: 0, 3, 4, 6, 7, 10.</>} visual={eq('0 · 3 · 4 · 6 · 7 · 10')} claims={[{ who: 'bolt', text: 'The average of the five numbers is 6.', right: false }, { who: 'jessie', text: 'The average of the six numbers is 5.', right: true }]} why="0 is one of the data. The total is 30, and there are 6 numbers, so the average is 30 ÷ 6 = 5." />),
    s('pattern', 'The middle number', 'TB 6 p. 142', () => <AskAbout tag="math talk" scene="paper" intro="When the numbers go up by the same step, the average is the middle value." visual={eq('2, 4 → 3 · 8, 9, 10 → 9 · 10, 20, 30, 40 → 25')} qs={[w('Average of 6 and 8?', '7', '14', '6'), w('Average of 17, 19 and 21?', '19', '57', '18'), w('Average of 50, 60, 70 and 80?', '65', '60', '70'), w('Average of 4 and 5?', '4.5', '9', '4'), w('Does the trick work for 10, 19, 22?', 'No, the steps are not equal', 'Yes')]} />),
  ]),
  section(C7, 'total', 'Total value = Average × Number of data.', { scene: 'class', sprites: ['juice'] }, [
    s('teach', 'Back to the total', 'TB 6 p. 144', () => <AskAbout tag="finding the total" scene="kitchen" intro="Multiply the average by how many there are." visual={(qi) => (qi < 1 ? <UnitBars rows={[{ name: 'packet 1', units: 1, unitText: '18' }, { name: 'packet 2', units: 1, unitText: '18' }, { name: 'packet 3', units: 1, unitText: '18' }]} size={10} /> : eq('120 ml × 5'))} qs={[w('3 packets average 18 stickers. Total?', '54', '6', '21'), w('5 cups average 120 ml. Total?', '600 ml', '24 ml', '125 ml'), w('Does every cup hold exactly 120 ml?', 'Not always — only the average is 120 ml', 'Yes, always')]} />),
  ]),
  section(C7, 'number', 'Number of data = Total value ÷ Average.', { scene: 'market', sprites: ['shirt'] }, [
    s('teach', 'How many?', 'TB 6 p. 145', () => <AskAbout tag="finding the number of data" scene="market" intro="Divide the total by the average." visual={(qi) => (qi < 1 ? <Receipt shop="Threadline Apparel" lines={[{ item: '? T-shirts', each: 'about $9', amount: '$45.00' }]} total="$45.00" note="average $9 each" /> : eq('24 tarts ÷ 6'))} qs={[w('$45 on T-shirts averaging $9. How many?', '5', '405', '36'), w('24 tarts, an average of 6 a box. How many boxes?', '4', '144', '18'), w('Must every box hold 6 tarts?', 'No — some may have more, some fewer', 'Yes')]} />),
  ]),
  section(C7, 'word', 'Average word problems: always go back to the total.', { scene: 'class', sprites: ['coin'] }, [
    s('fourth', 'The fourth number', 'TB 6 p. 146', () => <AskAbout tag="word problem" scene="paper" intro="The average of 4 numbers is 20. Three of them add up to 69." visual={eq('total = 20 × 4')} qs={[w('Total of the 4 numbers?', '80', '24', '89'), w('The fourth number?', '11', '89', '20')]} />),
    s('torn', 'A torn bar graph', 'TB 6 p. 146', () => <AskAbout tag="word problem" scene="market" intro="A drinks seller sold an average of 48 packets a day over 4 days. Thursday’s bar is torn off." visual={<AvgBars title="Packet drinks sold" cats={['Mon', 'Tue', 'Wed', 'Thu']} values={[56, 44, 52, 40]} step={10} max={60} hide={[3]} />} qs={[w('Total over 4 days?', '192', '152', '52'), w('Sold on Thursday?', '40', '48', '52')]} />),
    s('scale', 'Boxes on a balance', 'TB 6 p. 147', () => <AskAbout tag="word problem" scene="class" intro="Boxes X and Y balance Box Z. The average mass of X and Y is 15 kg." visual={<Balance left={{ boxes: 2, n: 0 }} right={{ boxes: 1, n: 0 }} letter="kg?" />} qs={[w('X + Y = ?', '30 kg', '15 kg', '45 kg'), w('Z = ?', '30 kg', '15 kg', '60 kg'), w('Average mass of all 3 boxes?', '20 kg', '15 kg', '30 kg')]} />),
    s('join', 'Someone joins', 'TB 6 p. 147', () => <AskAbout tag="word problem" scene="class" intro="4 children average 1.45 m tall. A child 1.55 m tall joins them." visual={eq('total of 4 = 1.45 m × 4')} qs={[w('Total height of the 4?', '5.8 m', '5.6 m', '1.8 m'), w('Total of the 5?', '7.35 m', '7.25 m', '3 m'), w('New average?', '1.47 m', '1.5 m', '1.45 m')]} />),
    s('container', 'A fourth container', 'TB 6 p. 148', () => <AskAbout tag="word problem" scene="kitchen" intro="3 containers average 9.6 ℓ. With a fourth, the average is 10.2 ℓ." visual={eq('10.2 × 4 − 9.6 × 3')} qs={[w('Total in 4 containers?', '40.8 ℓ', '30.6 ℓ', '19.8 ℓ'), w('Total in 3?', '28.8 ℓ', '38.4 ℓ', '30.6 ℓ'), w('The fourth container?', '12 ℓ', '0.6 ℓ', '10.2 ℓ')]} />),
    s('ink', 'Ink on the scorecard', 'TB 6 p. 148', () => <AskAbout tag="word problem" scene="night" intro="3 rounds averaged 89. Round 1 was 89. Ink covers the others: Round 2 is 9_ and Round 3 is _7." visual={<DataBoard title="Scorecard" head={['round', 'score']} rows={[['1', '89'], ['2', '9▒'], ['3', '▒7']]} />} qs={[w('Total of 3 rounds?', '267', '178', '89'), w('Rounds 2 and 3 add up to?', '178', '267', '89'), w('The ones digits must add to end in 8. Round 3 = ?', '87', '97', '77'), w('Round 2 = ?', '91', '81', '89')]} />),
    s('groups', 'Boys and girls', 'TB 6 p. 149', () => <AskAbout tag="word problem" scene="class" intro="3 boys and 2 girls saved an average of $10. The boys averaged $7." visual={eq('$10 × 5 − $7 × 3')} qs={[w('Total for all 5?', '$50', '$17', '$70'), w('Total for the boys?', '$21', '$10', '$7'), w('Total for the 2 girls?', '$29', '$14.50', '$40')]} />),
  ], 25),
  section(C7, 'around', 'A step counter, a weather forecast, a family’s electricity, bowling scores and fuel.', { scene: 'park', sprites: ['sun'] }, [
    s('steps', 'A step counter', 'TB 6 p. 151', () => <AskAbout tag="mathematics around us" scene="park" intro="Steps in one week:" visual={<Phone app="StepUp" sub="this week" tone="#2f8a42" width={17}><StepWeek steps={[7200, 9100, 6500, 10400, 8800, 12300, 5700]} /></Phone>} qs={[w('Total steps this week?', '60 000', '58 000', '62 300'), w('Daily average?', '8571 (to the nearest step)', '8000', '10 000'), w('The goal is an average of 8000 a day. Was it met?', 'Yes', 'No'), w('Next week’s goal: average 9000. Total needed?', '63 000', '9000', '56 000')]} />),
    s('weather', 'A week’s weather', 'TB 6 p. 151', () => <AskAbout tag="mathematics around us" scene="sky" intro="The forecast for the week:" visual={<Forecast place="Tampines" days={[{ day: 'Mon', hi: 33, lo: 26, sky: 'sun' }, { day: 'Tue', hi: 32, lo: 25, sky: 'part' }, { day: 'Wed', hi: 30, lo: 25, sky: 'rain' }, { day: 'Thu', hi: 31, lo: 26, sky: 'storm' }, { day: 'Fri', hi: 33, lo: 26, sky: 'sun' }, { day: 'Sat', hi: 34, lo: 27, sky: 'sun' }, { day: 'Sun', hi: 31, lo: 25, sky: 'cloud' }]} />} qs={[w('Average high temperature?', '32 °C', '31 °C', '33 °C'), w('Average low temperature, to 1 decimal place?', '25.7 °C', '26 °C', '25 °C'), w('Which day was furthest above the average high?', 'Sat', 'Mon', 'Fri')]} />),
    s('fit', 'Heart rate', 'TB 6 p. 151', () => <AskAbout tag="mathematics around us" scene="park" intro="A fitness tracker after a 30-minute jog." visual={<FitApp bpm={142} steps={4800} km="3.9" mins={30} kcal={290} />} qs={[w('Average distance a minute, in metres?', '130 m', '3.9 m', '160 m'), w('Average steps a minute?', '160', '48', '130'), w('Average length of one step, to the nearest cm?', '81 cm', '1 m 23 cm', '62 cm')]} />),
    s('bowling', 'Bowling', 'TB 6 p. 151', () => <AskAbout tag="mathematics around us" scene="night" intro="A bowling league uses each player’s average to make teams fair." visual={<DataBoard title="Bowling scores" head={['player', 'game 1', 'game 2', 'game 3']} rows={[['Mira', '142', '118', '133'], ['Rahul', '96', '155', '128'], ['Kenji', '121', '127', '125']]} />} qs={[w('Mira’s average?', '131', '133', '393'), w('Rahul’s average?', '126.3 (to 1 d.p.)', '128', '125'), w('Who is the most steady player?', 'Kenji', 'Rahul', 'Mira'), w('What must Kenji score in game 4 to average 130?', '147', '130', '124')]} />),
  ]),
  section(C7, 'think', 'Three ropes average 10 m and none is shorter than 5 m. What could they be?', { scene: 'park', sprites: ['kite'] }, [
    s('ropes', 'Possible lengths', 'TB 6 p. 151', () => <AskAbout tag="thinking aloud" scene="park" intro="3 ropes average 10 m. No rope is shorter than 5 m." visual={<UnitBars rows={[{ name: 'rope 1', units: 10, tone: 0 }, { name: 'rope 2', units: 10, tone: 1 }, { name: 'rope 3', units: 10, tone: 2 }]} total="30 m" size={20} />} qs={[w('Total length?', '30 m', '10 m', '15 m'), w('Could they be 5 m, 5 m and 20 m?', 'Yes', 'No'), w('Could they be 4 m, 12 m and 14 m?', 'No, 4 m is shorter than 5 m', 'Yes'), w('The longest a rope could be?', '20 m', '25 m', '30 m')]} />),
  ]),
  section(C7, 'learnt', 'Average, total value and number of data.', { scene: 'space', sprites: ['trophy'] }, [
    s('learnt', 'What Have I Learnt?', 'TB 6 p. 152', () => (
      <Teach
        title="What have I learnt?"
        scene="space"
        guide={{ who: 'jessie', text: 'Total, average, number: know two, find the third.' }}
        cards={[
          { head: 'average', body: 'Average = Total value ÷ Number of data: (2 + 4 + 6) ÷ 3 = 4', visual: <AvgBars title="" cats={['', '', '']} values={[2, 4, 6]} step={2} max={6} /> },
          { head: 'total value', body: 'Total = Average × Number of data: 1.4 m × 4 = 5.6 m', visual: eq('1.4 × 4') },
          { head: 'number of data', body: 'Number = Total ÷ Average: 200 kg ÷ 40 kg = 5 students', visual: eq('200 ÷ 40') },
        ]}
      />
    )),
    s('review', 'Review', 'TB 6 p. 152 · review', () => (
      <Quiz
        title="review"
        qs={[
          { prompt: 'Average of 15, 22, 19 and 28?', visual: eq('15 + 22 + 19 + 28'), options: ['21', '84', '20'], answer: '21' },
          { prompt: '6 parcels average 2.5 kg. Total mass?', visual: eq('2.5 × 6'), options: ['15 kg', '8.5 kg', '2.4 kg'], answer: '15 kg' },
          { prompt: 'Total $96, average $12 a book. How many books?', visual: eq('96 ÷ 12'), options: ['8', '84', '1152'], answer: '8' },
        ]}
      />
    )),
  ]),
  letsTry(C7, 1, 'find', '143', 'Finding average', { scene: 'class', sprites: ['block'] }, [
    s('a', 'Average of a set', 'TB 6 p. 143', () => <AskAbout tag="let’s try" scene="paper" intro="Total ÷ number of data." visual={eq('total ÷ number')} qs={[w('12, 18, 45', '25', '75', '18'), w('13.2 kg, 7.1 kg, 4.36 kg, 10.02 kg', '8.67 kg', '34.68 kg', '11.56 kg')]} />),
    s('b', 'Ribbons', 'TB 6 p. 143', () => <AskAbout tag="let’s try" scene="market" intro="6 ribbons have a total length of 13.8 m." visual={eq('13.8 ÷ 6')} qs={[w('Average length?', '2.3 m', '82.8 m', '7.8 m')]} />),
    s('c', 'Savings', 'TB 6 p. 143', () => <AskAbout tag="let’s try" scene="class" intro="Isaac’s savings from January to May." visual={<AvgBars title="Isaac’s savings ($)" cats={['Jan', 'Feb', 'Mar', 'Apr', 'May']} values={[60, 80, 55, 90, 70]} step={10} max={100} mean={false} />} qs={[w('Average savings for the 5 months?', '$71', '$355', '$70')]} />),
    s('d', 'Quiz averages', 'TB 6 p. 143', () => <AskAbout tag="let’s try" scene="class" intro="Three students’ quiz scores." visual={<DataBoard title="Quiz scores" head={['name', 'quiz 1', 'quiz 2', 'quiz 3']} rows={[['Mira', '72', '76', '74'], ['Rahul', '74', '81', '70'], ['Kenji', '90', '63', '78']]} />} qs={[w('Mira’s average?', '74', '76', '222'), w('Rahul’s average?', '75', '77', '74'), w('Kenji’s average?', '77', '78', '76'), w('Who has the highest average?', 'Kenji', 'Rahul', 'Mira')]} />),
  ], [
    s('m1', 'Hawker spending', '', () => <AskAbout tag="try more" scene="market" intro="Lunch cost $4.50, $6.20, $3.80, $5.00 and $5.50 this week." visual={eq('$4.50 + $6.20 + $3.80 + $5.00 + $5.50')} qs={[w('Average cost of lunch?', '$5', '$25', '$4.80')]} />),
  ]),
  letsTry(C7, 2, 'total', '144', 'Finding total value', { scene: 'class', sprites: ['juice'] }, [
    s('a', 'Totals', 'TB 6 p. 144', () => <AskAbout tag="let’s try" scene="class" intro="Average × number of data." visual={eq('average × number')} qs={[w('6 numbers average 25. Sum?', '150', '31', '19'), w('2 hours a day on average, Monday to Thursday. Total time?', '8 h', '2 h', '10 h'), w('8 phones average $315.75. Total cost?', '$2526', '$323.75', '$39.47')]} />),
  ], [
    s('m1', 'Rainfall', '', () => <AskAbout tag="try more" scene="sky" intro="It rained an average of 8.5 mm a day for a week." visual={eq('8.5 × 7')} qs={[w('Total rainfall?', '59.5 mm', '15.5 mm', '1.2 mm')]} />),
  ]),
  letsTry(C7, 3, 'number', '145', 'Finding number of data', { scene: 'market', sprites: ['book'] }, [
    s('a', 'How many?', 'TB 6 p. 145', () => <AskAbout tag="let’s try" scene="market" intro="Total ÷ average." visual={eq('total ÷ average')} qs={[w('Books cost $72 at an average of $8. How many books?', '9', '576', '64'), w('70 kg of papayas average 2 kg each. How many papayas?', '35', '140', '68')]} />),
  ], [
    s('m1', 'Bus trips', '', () => <AskAbout tag="try more" scene="rail" intro="Bus fares came to $14.40 at an average of $1.20 a trip." visual={eq('14.40 ÷ 1.20')} qs={[w('How many trips?', '12', '17.28', '13')]} />),
  ]),
  letsTry(C7, 4, 'word', '149', 'Average word problems', { scene: 'class', sprites: ['coin'] }, [
    s('a', 'The fifth number', 'TB 6 p. 149', () => <AskAbout tag="let’s try" scene="paper" intro="5 numbers average 50. Four of them add up to 192." visual={eq('50 × 5 − 192')} qs={[w('The fifth number?', '58', '42', '250')]} />),
    s('b', 'Patients at a clinic', 'TB 6 p. 149', () => <AskAbout tag="let’s try" scene="class" intro="Patients at a clinic from Monday to Friday." visual={<AvgBars title="Patients each day" cats={['Mon', 'Tue', 'Wed', 'Thu', 'Fri']} values={[44, 32, 28, 36, 42]} step={4} max={48} mean={false} />} qs={[w('Average a day, Monday to Friday?', '36.4', '182', '36'), w('Monday to Saturday averaged 38. Patients on Saturday?', '46', '38', '228')]} />),
    s('c', 'Four boxes', 'TB 6 p. 150', () => <AskAbout tag="let’s try" scene="class" intro="Boxes A, B and C average 20 kg. Box D balances A, B and C together." visual={<Balance left={{ boxes: 3, n: 0 }} right={{ boxes: 1, n: 0 }} letter="kg?" />} qs={[w('Mass of D?', '60 kg', '20 kg', '80 kg'), w('Average of all 4?', '30 kg', '20 kg', '40 kg')]} />),
    s('d', 'Another ribbon', 'TB 6 p. 150', () => <AskAbout tag="let’s try" scene="market" intro="3 ribbons average 8.5 m. A 7.5 m ribbon is added." visual={eq('(8.5 × 3 + 7.5) ÷ 4')} qs={[w('New average?', '8.25 m', '8 m', '16 m')]} />),
    s('e', 'A torn receipt', 'TB 6 p. 150', () => <AskAbout tag="let’s try" scene="market" intro="3 items averaged $12. Part of the receipt is torn. The cheapest item cost a whole number of dollars." visual={<Receipt shop="Kampong Mart" lines={[{ item: 'Cooking oil', amount: '$10.50' }, { item: 'Detergent', amount: '$18.▒▒' }, { item: 'Kaya', amount: '$▒▒' }]} total="$▒▒" />} qs={[w('Total spent?', '$36', '$12', '$28.50'), w('Detergent + kaya = ?', '$25.50', '$36', '$18.50'), w('How much was the kaya?', '$7', '$7.50', '$6')]} />),
    s('f', 'Fruit', 'TB 6 p. 150', () => <AskAbout tag="let’s try" scene="market" intro="4 men and 6 women bought an average of 12 fruits. The men averaged 10." visual={eq('12 × 10 − 10 × 4')} qs={[w('Fruits the 6 women bought in total?', '80', '72', '120')]} />),
    s('g', 'The teacher', 'TB 6 p. 150', () => <AskAbout tag="let’s try" scene="class" intro="39 students average 40 kg. With the teacher, the average is 41 kg." visual={eq('41 × 40 − 40 × 39')} qs={[w('The teacher’s mass?', '80 kg', '41 kg', '81 kg')]} />),
  ], [
    s('m1', 'Test scores', '', () => <AskAbout tag="try more" scene="class" intro="Kavya averaged 84 in 4 tests. What must she score in the 5th test to average 86?" visual={eq('86 × 5 − 84 × 4')} qs={[w('Score needed?', '94', '86', '88')]} />),
  ]),
  tool(C7, 'p6-level', 'Level the towers', 'Move cubes between towers until they are the same height: that is the average.', 'find', 'class', ['block'], () => <LevelTool />),
]

// ===========================================================================
// Chapter 8: Algebra
// ===========================================================================

const cupcakes = (n: number) => (
  <span style={{ display: 'inline-flex', gap: '0.2em' }}>
    {[...Array(n)].map((_, i) => (
      <Sprite key={i} name="cupcake" size={2.2} />
    ))}
  </span>
)

const c8: Deck[] = [
  section(C8, 'opener', 'A box of cupcakes we cannot see into: a letter stands for the unknown number.', { scene: 'kitchen', sprites: ['cupcake'] }, [
    s('box', 'How many cupcakes?', 'TB 6 p. 153', () => (
      <Story
        scene="kitchen"
        cast={[{ who: 'ravi', x: 14 }, { who: 'pip', x: 82, flip: true }]}
        lines={[
          { who: 'ravi', text: 'There are *some cupcakes in the box* and *3 on the plate*. How many altogether?', show: <MysteryBox letter="?">{cupcakes(3)}</MysteryBox> },
          { who: 'pip', text: 'I do not know how many are in the box, so I call that number *n*.', show: <MysteryBox letter="n">{cupcakes(3)}</MysteryBox> },
          { who: 'ravi', text: 'Altogether: *n + 3*. That is an *algebraic expression*.', show: eq('n + 3') },
          { who: 'pip', text: 'A bag has *p* buns. I take out 2. There are *p − 2* left!', show: eq('p − 2') },
        ]}
      />
    )),
  ], 10),
  section(C8, 'expr', 'Letters stand for unknown numbers: n + 3, p − 2, 8m, p/3.', { scene: 'kitchen', sprites: ['cupcake'] }, [
    s('guess', 'Guess and see the pattern', 'TB 6 p. 154', () => <AskAbout tag="algebraic expressions" scene="kitchen" intro="Some cupcakes in the box, 3 on the plate." visual={<DataBoard title="Possible totals" head={['in the box', 'total']} rows={[['5', '5 + 3 = 8'], ['6', '6 + 3 = 9'], ['10', '10 + 3 = 13'], ['n', '?']]} hiRow={3} />} qs={[w('n cupcakes in the box. Total?', 'n + 3', '3n', 'n − 3'), w('h cupcakes in the box. Total?', 'h + 3', '3h', 'h'), w('Must we use the letter n?', 'No, any letter will do', 'Yes, always n')]} />),
    s('teach', 'Writing expressions', 'TB 6 pp. 155–158', () => (
      <Teach
        title="Algebraic expressions"
        scene="kitchen"
        guide={{ who: 'jessie', text: 'We write 8 × m as 8m.' }}
        cards={[
          { head: '7 cookies, then y more', body: '7 + y cookies', visual: <Terms groups={[{ n: 7, name: '7' }, { k: 1, letter: 'y', name: 'y' }]} /> },
          { head: 'eats k oranges, 3 left', body: 'at first: k + 3 oranges', visual: <Terms groups={[{ k: 1, letter: 'k', name: 'eaten', gone: true }, { n: 3, name: 'left' }]} /> },
          { head: 'p buns, takes out 2', body: 'p − 2 buns left', visual: <MysteryBox letter="p" /> },
          { head: 'm shirts, 8 buttons each', body: 'm × 8 = 8m buttons', visual: <DataBoard title="Buttons" head={['shirts', 'buttons']} rows={[['1', '8'], ['2', '16'], ['5', '40'], ['m', '8m']]} /> },
          { head: '$p shared among 3', body: 'each gets $p/3', visual: eq('p ÷ 3 = p/3') },
        ]}
      />
    )),
    s('ages', 'Ages over time', 'TB 6 p. 156', () => <AskAbout tag="algebraic expressions" scene="class" intro="Haziq is 12 years old now." visual={<DataBoard title="Haziq’s age" head={['time', 'age (years)']} rows={[['now', '12'], ['in 3 years’ time', '15'], ['in p years’ time', '?'], ['5 years ago', '7'], ['r years ago', '?']]} />} qs={[w('In p years’ time?', '12 + p', '12p', 'p − 12'), w('r years ago?', '12 − r', 'r − 12', '12 + r')]} />),
    s('words', 'Words to algebra', 'TB 6 p. 158', () => <AskAbout tag="algebraic expressions" scene="paper" intro="Write each as an expression." visual={eq('add · more than · subtract · less than · groups of · divide')} qs={[w('Add 10 to a', 'a + 10', '10a', 'a − 10'), w('12 more than b', 'b + 12', '12b', 'b − 12'), w('Subtract c from 20', '20 − c', 'c − 20', '20c'), w('15 less than d', 'd − 15', '15 − d', 'd + 15'), w('3 groups of x', '3x', 'x + 3', 'x/3'), w('Divide y by 6', 'y/6', '6/y', '6y')]} />),
  ]),
  section(C8, 'simp', 'Collect like terms, then put a number in for the letter.', { scene: 'class', sprites: ['pencil'] }, [
    s('clips', 'Boxes of clips', 'TB 6 p. 160', () => <AskAbout tag="simplifying" scene="class" intro="6 boxes of blue clips and 2 boxes of red clips, y clips in each box." visual={(qi) => <Terms groups={[{ k: 6, letter: 'y', colour: '#9fd0ff', name: 'blue' }, { k: 2, letter: 'y', colour: '#ff8cb6', name: 'red' }, ...(qi >= 2 ? [{ n: 7, name: '2 + 5 found' }] : [])]} />} qs={[w('How many clips altogether?', '8y', '6y', '12y'), w('How many more blue than red?', '4y', '8y', '3y'), w('He finds 2 blue and 5 red clips. Total now?', '8y + 7', '15y', '8y + 2')]} />),
    s('teach', 'Like terms', 'TB 6 p. 161', () => (
      <Teach
        title="Simplifying"
        scene="paper"
        guide={{ who: 'bolt', text: 'Letters with letters, numbers with numbers.' }}
        cards={[
          { head: 'q + q', body: '= 2q', visual: <Terms groups={[{ k: 2, letter: 'q' }]} /> },
          { head: '5q − q + 3q', body: '= 4q + 3q = 7q', visual: <Terms groups={[{ k: 7, letter: 'q' }]} /> },
          { head: 'q + 3q + 1', body: '= 4q + 1', visual: <Terms groups={[{ k: 4, letter: 'q' }, { n: 1 }]} /> },
          { head: '5q + 3 − 2q − 1', body: '= 3q + 2', visual: <Terms groups={[{ k: 3, letter: 'q' }, { n: 2 }]} /> },
        ]}
      />
    )),
    s('evaluate', 'Put the number in', 'TB 6 pp. 162–164', () => <AskAbout tag="evaluating" scene="class" intro="Simplify first, then replace the letter with its value." visual={(qi) => eq(['(w − 2) ÷ 4, w = 22', '5z + 2 − 3z, z = 10', '8z + 7 + 2z − 3, z = 10', '(z − 2) ÷ 3, z = 8', '(4 + 3z) ÷ 4, z = 8'][Math.min(qi, 4)])} qs={[w('Stickers each child gets when w = 22?', '5', '20', '4.5'), w('5z + 2 − 3z = 2z + 2. Value?', '22', '52', '20'), w('= 10z + 4. Value?', '104', '74', '110'), w('Value?', '2', '6', '22/3'), w('Value?', '7', '28', '25')]} />),
    s('stories', 'Expressions in stories', 'TB 6 pp. 163–164', () => <AskAbout tag="evaluating" scene="class" intro="Write the expression, then find its value." visual={(qi) => [<Terms key={0} groups={[{ n: 20, name: 'stick 20 cm' }, { k: 1, letter: 'y', name: 'y cm more' }]} />, <Terms key={1} groups={[{ k: 1, letter: 'x', name: 'Box A' }, { k: 3, letter: 'x', name: 'Box B' }, { n: 9, name: 'Box C' }]} />, <UnitBars key={2} rows={[{ name: 'Darius', units: 5 }, { name: 'Felix', units: 1, tone: 1 }]} total="$q" size={14} />, eq('$30 + $6 × p')][Math.min(qi, 3)]} qs={[w('A rod is y cm longer than a 20 cm stick. y = 9: rod?', '29 cm', '180 cm', '11 cm'), w('x + 3x + 9 cherries, x = 15?', '69', '54', '609'), w('Total $q, one has 5 times the other. q = 84: the smaller share?', '$14', '$16.80', '$70'), w('Bus: $30 plus $6 a student. p = 20?', '$150', '$720', '$56')]} />),
    s('tool', 'Try values', 'TB 6 p. 165', () => <EvalTool letter="m" values={[3, 5, 8, 12]} exprs={[{ show: '7m', calc: '7*m' }, { show: '40 − 3m', calc: '40-3*m' }, { show: '8 + 4m', calc: '8+4*m' }, { show: '6 × 2m', calc: '6*2*m' }, { show: '2m/3', calc: '2*m/3' }, { show: '(8m − 6) ÷ 2', calc: '(8*m-6)/2' }]} />),
  ], 25),
  section(C8, 'solve', 'Solve an equation: undo the steps, keeping both sides equal.', { scene: 'class', sprites: ['pencil'] }, [
    s('teach', 'Equations are balances', 'TB 6 pp. 166–167', () => (
      <Teach
        title="Solving equations"
        scene="class"
        guide={{ who: 'pip', text: 'Do the same to both sides.' }}
        cards={[
          { head: '7 + j = 18', body: 'take 7 from both sides: j = 11', visual: <Balance left={{ boxes: 1, n: 7 }} right={{ boxes: 0, n: 18 }} letter="j" /> },
          { head: 'k + k + 4 = 20', body: '2k = 16, so k = 8', visual: <Balance left={{ boxes: 2, n: 4 }} right={{ boxes: 0, n: 20 }} letter="k" /> },
          { head: 'x + x + 14 = 70', body: '2x = 56, x = 28: just like finding 1 unit', visual: <UnitBars rows={[{ name: 'table tennis', units: 2, unitText: 'x' }, { name: 'badminton', units: 3, unitText: '' }]} size={12} /> },
          { head: '5p = 60', body: 'p = 60 ÷ 5 = 12', visual: <Balance left={{ boxes: 5, n: 0 }} right={{ boxes: 0, n: 60 }} letter="p" /> },
        ]}
      />
    )),
    s('balance', 'Solve on the scale', 'TB 6 pp. 166–169', () => <SolveTool eqs={[{ a: 1, b: 7, c: 18, letter: 'j' }, { a: 2, b: 4, c: 20, letter: 'k' }, { a: 2, b: 14, c: 70, letter: 'x' }, { a: 5, b: 0, c: 60, letter: 'p' }, { a: 3, b: 8, c: 44, letter: 'k', story: 'A tank had 44 ℓ. 3 containers of k ℓ were filled and 8 ℓ was left.' }]} />),
    s('ages', 'Ages', 'TB 6 p. 168', () => <AskAbout tag="equations" scene="class" intro="Omar is m years old. Nora is twice as old. Elena is 4 years older than Nora." visual={<UnitBars rows={[{ name: 'Omar', units: 1, unitText: 'm' }, { name: 'Nora', units: 2, unitText: 'm', tone: 1 }, { name: 'Elena', units: 2, unitText: 'm', tone: 2, label: '+ 4' }]} size={14} />} qs={[w('Elena’s age in terms of m?', '2m + 4', 'm + 4', '2m + 2'), w('Omar is 7. Nora?', '14', '9', '18'), w('Omar is 10. Elena?', '24', '14', '20')]} />),
    s('sum', 'Two numbers', 'TB 6 p. 167', () => <AskAbout tag="equations" scene="paper" intro="Two numbers add up to 60. The smaller is p; the greater is 4 times as big." visual={<UnitBars rows={[{ name: 'smaller', units: 1, unitText: 'p' }, { name: 'greater', units: 4, unitText: 'p', tone: 1 }]} total="60" size={14} />} qs={[w('5p = 60, so p = ?', '12', '15', '55'), w('The greater number?', '48', '12', '56')]} />),
  ], 25),
  section(C8, 'around', 'A cash register, a taxi meter, a spreadsheet formula, a phone plan and matchstick patterns.', { scene: 'market', sprites: ['coin'] }, [
    s('till', 'The cash register', 'TB 6 p. 170', () => <AskAbout tag="mathematics around us" scene="market" intro="Pens cost $2. A boy pays with a $10 note for p pens. Change = $(10 − 2p)." visual={<Till item="pen" price={2} qty="p" paid={10} change="$(10 − 2p)" />} qs={[w('Change for 2 pens?', '$6', '$8', '$4'), w('Change for 4 pens?', '$2', '$6', '$4'), w('Can p be more than 5?', 'No, the pens would cost more than $10', 'Yes'), w('Erasers at $d each: change for p erasers?', '$(10 − dp)', '$(10 − d − p)', '$(10 + dp)')]} />),
    s('taxi', 'A taxi fare', 'TB 6 p. 170', () => <AskAbout tag="mathematics around us" scene="rail" intro="A taxi company charges $4.40 to start plus $0.65 for each km (our own made-up rates)." visual={<TaxiMeter fare="$11.55" km="11" flag={4.4} perKm={0.65} />} qs={[w('Fare for k km?', '$(4.40 + 0.65k)', '$(4.40k + 0.65)', '$5.05k'), w('Fare for 11 km?', '$11.55', '$7.15', '$55.55'), w('A ride cost $17.40. How many km?', '20', '26.8', '30')]} />),
    s('sheet', 'A spreadsheet formula', 'TB 6 p. 170', () => <AskAbout tag="mathematics around us" scene="class" intro="A class fun-fair sheet works out each stall’s takings: $3 a ticket plus $5 in tips." visual={<Sheet cell="C3" formula="=B3*3+5" cols={['stall', 'tickets sold', 'takings ($)']} rows={[['popcorn', 42, 131], ['ring toss', 'n', '?'], ['photo booth', 25, 80]]} hi={[1, 2]} />} qs={[w('In algebra, the takings for n tickets?', '3n + 5', '3 + 5n', '8n'), w('Popcorn sold 42 tickets. Check: 3 × 42 + 5 = ?', '131', '126', '135'), w('Ring toss sold 30 tickets. Takings?', '$95', '$90', '$240')]} />),
    s('plan', 'A phone plan', 'TB 6 p. 170', () => <AskAbout tag="mathematics around us" scene="night" intro="A plan costs $12 a month, plus $2 for each extra GB of data." visual={<Phone app="SimpleMobile" sub="this month" tone="#7b3fe4"><div style={{ display: 'grid', gap: '0.3em', padding: '0.4em' }}><span>plan: <b>$12.00</b></span><span>extra data: <b>g GB × $2.00</b></span><span style={{ borderTop: '1px solid #ccc', paddingTop: '0.3em' }}>total: <b>$(12 + 2g)</b></span></div></Phone>} qs={[w('Total for g extra GB?', '$(12 + 2g)', '$14g', '$(2 + 12g)'), w('g = 5?', '$22', '$70', '$17'), w('The bill was $30. How many extra GB?', '9', '15', '21')]} />),
    s('match', 'Matchstick squares', 'TB 6 p. 170', () => <AskAbout tag="mathematics around us" scene="paper" intro="Squares in a row made of matchsticks." visual={row(<><Matchsticks n={1} /><Matchsticks n={2} /><Matchsticks n={3} /></>)} qs={[w('Sticks for 1, 2, 3 squares?', '4, 7, 10', '4, 8, 12', '4, 6, 8'), w('Sticks for n squares?', '3n + 1', '4n', 'n + 3'), w('Sticks for 20 squares?', '61', '80', '23'), w('100 sticks make how many squares? (3n + 1 = 100)', '33', '25', '34')]} />),
  ]),
  section(C8, 'think', 'A magic square written with x: does it work for every x?', { scene: 'space', sprites: ['star'] }, [
    s('magic', 'A magic square', 'TB 6 p. 171', () => <MagicSquare />),
    s('check', 'Why it works', 'TB 6 p. 171', () => <AskAbout tag="thinking aloud" scene="space" intro="The square 8 1 6 / 3 5 7 / 4 9 2 has every line adding to 15." visual={eq('x + 3 · x − 4 · x + 1')} qs={[w('Top row: (x + 3) + (x − 4) + (x + 1) = ?', '3x', '3x + 8', 'x'), w('When x = 8, each line adds up to …', '24', '15', '8'), w('Does it work for every x?', 'Yes, every line is 3x', 'Only for x = 8')]} />),
  ]),
  section(C8, 'learnt', 'Expressions, simplifying, evaluating and solving.', { scene: 'space', sprites: ['trophy'] }, [
    s('learnt', 'What Have I Learnt?', 'TB 6 p. 172', () => (
      <Teach
        title="What have I learnt?"
        scene="space"
        guide={{ who: 'jessie', text: 'A letter is just a number we don’t know yet.' }}
        cards={[
          { head: 'expressions', body: '6 + x · 9 − 7b · 15q · h/4', visual: eq('6 + x') },
          { head: 'simplifying', body: '5m + 2m = 7m · 10p − 4p + 3 = 6p + 3 · 2b + b + 9 = 3b + 9', visual: <Terms groups={[{ k: 3, letter: 'b' }, { n: 9 }]} /> },
          { head: 'evaluating', body: 'a = 2: 4a + 9 = 4 × 2 + 9 = 17', visual: eq('4 × 2 + 9 = 17') },
          { head: 'solving', body: '44 ℓ, 3 containers of k ℓ, 8 ℓ left: 3k = 36, k = 12', visual: <Balance left={{ boxes: 3, n: 8 }} right={{ boxes: 0, n: 44 }} letter="k" /> },
        ]}
      />
    )),
    s('review', 'Review', 'TB 6 p. 172 · review', () => (
      <Quiz
        title="review"
        qs={[
          { prompt: 'Simplify 9k + 4 − 3k + 2.', visual: eq('9k + 4 − 3k + 2'), options: ['6k + 6', '12k + 6', '6k + 2'], answer: '6k + 6' },
          { prompt: 'Find 5n − 7 when n = 4.', visual: eq('5n − 7'), options: ['13', '27', '−2'], answer: '13' },
          { prompt: 'Solve 4y + 6 = 30.', visual: <Balance left={{ boxes: 4, n: 6 }} right={{ boxes: 0, n: 30 }} letter="y" />, options: ['6', '9', '24'], answer: '6' },
        ]}
      />
    )),
  ]),
  letsTry(C8, 1, 'expr', '159', 'Algebraic expressions', { scene: 'kitchen', sprites: ['cupcake'] }, [
    s('a', 'Write the expression', 'TB 6 p. 159', () => <AskAbout tag="let’s try" scene="paper" intro="Write each as an algebraic expression." visual={eq('+ · − · × · ÷')} qs={[w('Add 7 to q', 'q + 7', '7q', 'q − 7'), w('10 less than r', 'r − 10', '10 − r', 'r + 10'), w('Product of 12 and h', '12h', 'h + 12', 'h/12'), w('Divide k by 9', 'k/9', '9/k', '9k')]} />),
    s('b', 'In stories', 'TB 6 p. 159', () => <AskAbout tag="let’s try" scene="kitchen" intro="Answer with an expression." visual={eq('?')} qs={[w('A pizza costs $20. A cake costs $x more. The cake?', '$(20 + x)', '$20x', '$(x − 20)'), w('6 cans in a carton, y cartons. Cans?', '6y', 'y + 6', 'y/6'), w('Ana had $p, bought a pencil case and got $2 change. The pencil case?', '$(p − 2)', '$(2 − p)', '$2p'), w('j stickers shared equally among 4 girls. Each?', 'j/4', '4j', 'j − 4')]} />),
  ], [
    s('m1', 'Hawker centre', '', () => <AskAbout tag="try more" scene="market" intro="A plate of chicken rice costs $c." visual={eq('$c')} qs={[w('5 plates?', '$5c', '$(c + 5)', '$c/5'), w('A drink costs $1.50 less than the chicken rice. The drink?', '$(c − 1.50)', '$(1.50 − c)', '$1.50c')]} />),
  ]),
  letsTry(C8, 2, 'simp', '161', 'Simplifying', { scene: 'class', sprites: ['pencil'] }, [
    s('a', 'Missing parts', 'TB 6 p. 161', () => <AskAbout tag="let’s try" scene="paper" intro="Fill in the missing number or expression." visual={eq('like terms')} qs={[w('? = 4p + 5p', '9p', '20p', '9'), w('7h = 7 × ?', 'h', '7', 'h/7'), w('15r = ? × r', '15', 'r', '1')]} />),
    s('b', 'Simplify', 'TB 6 p. 161', () => <AskAbout tag="let’s try" scene="paper" intro="Simplify." visual={eq('letters with letters, numbers with numbers')} qs={[w('2k + 5k', '7k', '10k', '7'), w('15q − 6q', '9q', '21q', '9'), w('9d − 5d + 10', '4d + 10', '14d', '4d − 10'), w('c + 9 + 12c', '13c + 9', '22c', '12c + 9'), w('30 + h − 1 + 6h', '7h + 29', '6h + 29', '7h + 31'), w('20a + 8 − 14a − 3 + a', '7a + 5', '6a + 5', '7a + 11')]} />),
  ], [
    s('m1', 'Simplify', '', () => <AskAbout tag="try more" scene="paper" intro="Simplify." visual={eq('like terms')} qs={[w('3t + 8 + 5t − 2', '8t + 6', '8t + 10', '14t'), w('11x − 4 − 2x + 9', '9x + 5', '13x + 5', '9x − 13')]} />),
  ]),
  letsTry(C8, 3, 'simp', '165', 'Evaluating', { scene: 'class', sprites: ['pencil'] }, [
    s('a', 'm = 3', 'TB 6 p. 165', () => <AskAbout tag="let’s try" scene="paper" intro="Find each value when m = 3." visual={eq('m = 3')} qs={[w('7m', '21', '73', '10'), w('40 − 3m', '31', '111', '37'), w('8 + 4m', '20', '36', '15'), w('6 × 2m', '36', '18', '12'), w('2m/3', '2', '6', '1'), w('(8m − 6) ÷ 2', '9', '15', '21'), w('m/3 + 2', '3', '5/3', '1')]} />),
    s('b', 'A sticker album', 'TB 6 p. 165', () => <AskAbout tag="let’s try" scene="class" intro="An album has x pages, 5 stickers on each, and 3 stickers left over." visual={<Terms groups={[{ k: 5, letter: 'x', name: '5 on each page' }, { n: 3, name: 'left over' }]} />} qs={[w('Total stickers?', '5x + 3', '8x', '5 + 3x'), w('x = 7?', '38', '56', '36')]} />),
    s('c', 'Coins', 'TB 6 p. 165', () => <AskAbout tag="let’s try" scene="class" intro="Tariq has 4 times as many coins as Wen. Together they have 6w coins." visual={<UnitBars rows={[{ name: 'Tariq', units: 4 }, { name: 'Wen', units: 1, tone: 1 }]} total="6w" size={14} />} qs={[w('Wen’s coins in terms of w?', '6w/5', '6w/4', 'w'), w('w = 20: Tariq’s coins?', '96', '24', '120')]} />),
    s('d', 'Sisters', 'TB 6 p. 165', () => <AskAbout tag="let’s try" scene="class" intro="Huda is t years old, 4 years younger than her sister." visual={eq('sister: t + 4')} qs={[w('Her sister’s age?', '(t + 4) years', '(t − 4) years', '4t years'), w('t = 8: her sister’s age in 7 years’ time?', '19', '12', '15')]} />),
    s('e', 'Plate and cup', 'TB 6 p. 165', () => <AskAbout tag="let’s try" scene="market" intro="A plate costs $w. A cup costs $2 less than the plate." visual={eq('cup: $(w − 2)')} qs={[w('1 plate and 1 cup?', '$(2w − 2)', '$(w − 2)', '$2w'), w('w = 10?', '$18', '$20', '$8')]} />),
  ], [
    s('m1', 'Temperature', '', () => <AskAbout tag="try more" scene="sky" intro="To change °C to °F, use 9c/5 + 32." visual={eq('9c/5 + 32')} qs={[w('c = 30?', '86', '62', '54'), w('c = 100?', '212', '180', '132')]} />),
  ]),
  letsTry(C8, 4, 'solve', '169', 'Solving equations', { scene: 'class', sprites: ['pencil'] }, [
    s('a', 'Find the letter', 'TB 6 p. 169', () => <AskAbout tag="let’s try" scene="paper" intro="Find the number for each letter." visual={(qi) => (qi === 0 ? <Balance left={{ boxes: 9, n: 0 }} right={{ boxes: 0, n: 72 }} letter="g" /> : <Balance left={{ boxes: 3, n: 0 }} right={{ boxes: 0, n: 12 }} letter="h" />)} qs={[w('9g = 72', '8', '63', '81'), w('3h = 16 − 4', '4', '12', '20/3')]} />),
    s('b', 'Coins in a jar', 'TB 6 p. 169', () => <AskAbout tag="let’s try" scene="class" intro="A jar had 18 coins. Sofia added p coins and then there were 35." visual={<Balance left={{ boxes: 1, n: 18 }} right={{ boxes: 0, n: 35 }} letter="p" />} qs={[w('p = ?', '17', '53', '18')]} />),
    s('c', 'Cookies', 'TB 6 p. 169', () => <AskAbout tag="let’s try" scene="kitchen" intro="Aisyah baked n chocolate cookies, 30 coconut cookies and 2n peanut cookies: 75 in all." visual={<Balance left={{ boxes: 3, n: 30 }} right={{ boxes: 0, n: 75 }} letter="n" />} qs={[w('3n = ?', '45', '105', '75'), w('Chocolate cookies?', '15', '30', '25')]} />),
    s('d', 'Money', 'TB 6 p. 169', () => <AskAbout tag="let’s try" scene="market" intro="Joel has $x, $14 less than Ivy. Together they have $50." visual={<UnitBars rows={[{ name: 'Joel', units: 1, unitText: 'x' }, { name: 'Ivy', units: 1, unitText: 'x', tone: 1, label: '+ $14' }]} total="$50" size={12} />} qs={[w('2x + 14 = 50, so x = ?', '18', '32', '25')]} />),
    s('e', 'Seven times', 'TB 6 p. 169', () => <AskAbout tag="let’s try" scene="paper" intro="Two numbers add up to 96. The first is r, which is 7 times the second." visual={<UnitBars rows={[{ name: 'first', units: 7 }, { name: 'second', units: 1, tone: 1 }]} total="96" size={14} />} qs={[w('The first number?', '84', '12', '89')]} />),
    s('f', 'Two boys', 'TB 6 p. 169', () => <AskAbout tag="let’s try" scene="class" intro="Farhan weighs (j + 3) kg. Owen weighs j kg more than Farhan. Together they weigh 45 kg." visual={eq('(j + 3) + (j + 3 + j) = 45')} qs={[w('3j + 6 = 45, so j = ?', '13', '15', '17')]} />),
  ], [
    s('m1', 'Concert seats', '', () => <AskAbout tag="try more" scene="night" intro="A hall has r rows of 24 seats and 16 extra chairs: 400 seats in all." visual={<Balance left={{ boxes: 24, n: 16 }} right={{ boxes: 0, n: 400 }} letter="r" />} qs={[w('r = ?', '16', '17', '24')]} />),
  ]),
  tool(C8, 'p6-solve', 'Balance and solve', 'Solve equations on a balance scale: take away the same from both sides, then share equally.', 'solve', 'class', ['pencil'], () => <SolveTool eqs={[{ a: 1, b: 7, c: 18, letter: 'j' }, { a: 2, b: 4, c: 20, letter: 'k' }, { a: 3, b: 8, c: 44, letter: 'k' }, { a: 9, b: 0, c: 72, letter: 'g' }, { a: 3, b: 30, c: 75, letter: 'n' }, { a: 5, b: 12, c: 47, letter: 'y' }]} />),
  tool(C8, 'p6-eval', 'Put in a value', 'Choose a value for the letter and work out every expression.', 'simp', 'paper', ['pencil'], () => <EvalTool letter="x" values={[2, 5, 10, 15]} exprs={[{ show: '4x + 9', calc: '4*x+9' }, { show: '50 − 3x', calc: '50-3*x' }, { show: 'x/5', calc: 'x/5' }, { show: '(x + 6) ÷ 2', calc: '(x+6)/2' }, { show: '3x + 1 (matchsticks)', calc: '3*x+1' }]} />),
  tool(C8, 'p6-magic', 'Magic square', 'Choose x and check every row, column and diagonal of the magic square.', 'think', 'space', ['star'], () => <MagicSquare />),
]

export const P6_DECKS_C: Deck[] = [...c6, ...c7, ...c8]
