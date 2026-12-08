import { Eq, chk, ex, exReal, exTrick, exWhy, rem, wk, wo } from '../teach'
import { Box, Cubes } from '../p5g'
import type { AvTeachDeck } from './build'
import { rayPt, type Pt } from './fig'
import { G, N, SH, block, meet } from './figs-p5'
import { Lines, Side, Table, Tag } from './vis'

/** P5 teaching decks for chapters 6 to 10: area of triangles, volume, angles, triangles, four-sided figures. */

const O: Pt = [8, 8]
/** Lines from a centre point O: [letter, direction]. */
const fan = (list: [string, number][], arcs: [string, string, number?][], extra: { rights?: string[]; size?: number } = {}) =>
  N({ P: { O, ...Object.fromEntries(list.filter(([n]) => n).map(([n, d]) => [n, rayPt(O, d, 7)])) }, segs: list.filter(([n]) => n).map(([n]) => 'O' + n), arcs, rights: extra.rights, size: extra.size ?? 15 })

const RED = '#e8505b', BLUE = '#3d7be0', GREEN = '#2fa35a'

export const C6: AvTeachDeck[] = [
  {
    title: 'Area of a triangle',
    blurb: 'Base and height, why a triangle is half a rectangle, heights that fall outside, and working backwards from the area.',
    slides: [
      ex('t-bh', 'Base and height', [
        ['Any side of a triangle can be the *base*. The *height* is the straight-down distance from the opposite corner to the base.', N({ P: { A: [5, 0], B: [0, 10], C: [14, 10], D: [5, 10] }, polys: ['ABC'], dashed: ['AD'], rights: ['ADC'], hide: ['D'] })],
        ['The height always meets the base at a *right angle*. Look for the little square.'],
      ]),
      exWhy('t-half', 'A triangle is half a rectangle', [
        ['Draw a rectangle around the triangle, with the same base and the same height.', G({ w: 14, h: 10, polys: [{ pts: [[0, 0], [14, 0], [14, 10], [0, 10]], fill: 'none', dash: true }, { pts: [[5, 0], [0, 10], [14, 10]], fill: SH }] })],
        ['The height cuts the rectangle into two smaller rectangles. The triangle takes exactly *half* of each one.', G({ w: 14, h: 10, polys: [{ pts: [[0, 0], [14, 0], [14, 10], [0, 10]], fill: 'none', dash: true }, { pts: [[5, 0], [0, 10], [14, 10]], fill: SH }], segs: [{ a: [5, 0], b: [5, 10], dash: true }] })],
        ['So the triangle is half the rectangle.', <Eq>Area of triangle = 1/2 × base × height</Eq>],
      ]),
      wk('t-wk1', 'Using the formula', 'A triangle has a base of 18 cm and a height of 7 cm. Find its area.', [
        ['Area = 1/2 × base × height', ''],
        ['= 1/2 × 18 × 7', 'Half of 18 is 9.'],
        ['= 63 cm²', 'Area is in square units.'],
      ], '63 cm²'),
      ex('t-out', 'When the height is outside', [
        ['In a triangle with a wide, obtuse angle, the height from the top corner falls *outside* the triangle.', N({ P: { A: [0, 0], B: [6, 10], C: [16, 10], D: [0, 10] }, polys: ['ABC'], dashed: ['AD', 'DB'], rights: ['ADB'] })],
        ['Extend the base with a dotted line. The height AD meets that line at a right angle. The base is still only BC.', <Eq>Area = 1/2 × BC × AD</Eq>],
      ]),
      exTrick('t-L', 'Base and height make an L', [
        ['Whichever side you call the base, the matching height stands on it at a right angle. Together they make an *L* shape.', N({ P: { A: [16, 0], B: [16, 12], C: [0, 12] }, polys: ['ABC'], rights: ['ABC'] })],
        ['In a right-angled triangle the two sides at the right angle already make the L. Use them, never the long sloping side.', <Eq>Area = 1/2 × 16 × 12 = 96</Eq>],
      ]),
      ex('t-same', 'Same base, same height, same area', [
        ['These three triangles share the base and sit between the same two parallel lines, so they have the same height.', G({ w: 16, h: 10, segs: [{ a: [0, 0], b: [16, 0], dash: true }, { a: [0, 10], b: [16, 10], dash: true }], polys: [{ pts: [[5, 10], [11, 10], [1, 0]], fill: 'none', stroke: RED }, { pts: [[5, 10], [11, 10], [8, 0]], fill: 'none', stroke: BLUE }, { pts: [[5, 10], [11, 10], [15, 0]], fill: 'none', stroke: GREEN }] })],
        ['1/2 × base × height is the same for all three, so their *areas are equal*, even though their shapes look very different.'],
      ]),
      wk('t-back', 'Finding the base from the area', 'A triangle has an area of 54 cm² and a height of 9 cm. Find its base.', [
        ['1/2 × base × 9 = 54', 'Put what we know into the formula.'],
        ['base × 9 = 108', 'Double both sides.'],
        ['base = 108 ÷ 9 = 12', ''],
      ], '12 cm'),
      wk('t-shade', 'A shaded part by subtracting', 'A rectangle is 14 cm by 10 cm. A triangle with a base of 14 cm and a height of 10 cm is cut out of it. Find the area that is left.', [
        ['Rectangle = 14 × 10 = 140 cm²', 'The whole.'],
        ['Triangle = 1/2 × 14 × 10 = 70 cm²', 'The part cut out.'],
        ['Left = 140 − 70 = 70 cm²', 'Whole minus part.'],
      ], '70 cm²', G({ w: 14, h: 10, polys: [{ pts: [[0, 0], [14, 0], [14, 10], [0, 10]], fill: SH }, { pts: [[4, 0], [0, 10], [14, 10]], fill: '#fff' }] })),
      wo('t-wo', 'The sloping side is not the height', ['1/2 × 10 × 13', 'used the sloping side'], ['1/2 × 10 × 12', 'the height meets the base at a right angle'], 'The height must be *perpendicular* to the base. A sloping side is always longer than the height.'),
      rem('t-rem', 'Remember', [
        ['Area', '1/2 × base × height, in cm² or m².'],
        ['Height', 'Meets the base at a right angle, even outside the triangle.'],
        ['Right-angled', 'Use the two sides at the right angle.'],
        ['Backwards', 'Base = area × 2 ÷ height.'],
        ['Shaded parts', 'Whole minus the parts you do not want.'],
      ]),
      chk('t-chk', [
        ['Base 16 cm, height 5 cm. Find the area.', '40 cm²'],
        ['A right-angled triangle has sides 9 cm, 12 cm and 15 cm. Find its area.', '54 cm²', '1/2 × 9 × 12'],
        ['Area 45 cm², base 10 cm. Find the height.', '9 cm', '45 × 2 ÷ 10'],
      ]),
    ],
  },
]

export const C7: AvTeachDeck[] = [
  {
    title: 'Volume of cubes and cuboids',
    blurb: 'Counting unit cubes, why length × breadth × height works, litres and cubic centimetres, and water in tanks.',
    slides: [
      ex('v-what', 'Volume is the space inside', [
        ['*Volume* is how much space a solid takes up. We measure it by counting *unit cubes*.', <Cubes cubes={block(3, 2, 2)} size={10} />],
        ['A cube with edges of 1 cm has a volume of *1 cubic centimetre*, written 1 cm³. This solid has 12 of them: 12 cm³.'],
        ['Big things are measured in *cubic metres*, m³: cubes with edges of 1 m.', <Side><Tag big="1 cm³" small="a sugar cube" /><Tag big="1 m³" small="a big carton" tone="#7fd3ff" /></Side>],
      ]),
      exWhy('v-layers', 'Why length × breadth × height', [
        ['Build a cuboid 4 cm long and 3 cm wide. One layer on the bottom holds 4 × 3 = *12 cubes*.', <Cubes cubes={block(4, 3, 1)} size={11} />],
        ['Stack 2 layers and there are 2 × 12 cubes. Stack 5 layers and there are 5 × 12.', <Cubes cubes={block(4, 3, 3)} size={11} />],
        ['The height tells us how many layers. So volume = cubes in one layer × number of layers.', <Eq>Volume = length × breadth × height</Eq>],
      ]),
      ex('v-cube', 'A cube', [
        ['A cube has all edges equal, so its volume is edge × edge × edge.', <Box l={6} b={6} h={6} labels={['6 cm', '6 cm', '6 cm']} size={9} />],
        ['6 × 6 × 6 = 216 cm³. Working backwards, a cube of 125 cm³ has edges of 5 cm, because 5 × 5 × 5 = 125.', <Eq>6 × 6 × 6 = 216</Eq>],
      ]),
      exReal('v-litre', 'Litres and cubic centimetres', [
        ['A cube 10 cm by 10 cm by 10 cm holds exactly *1 litre* of water: 1000 cm³.', <Box l={10} b={10} h={10} labels={['10 cm', '10 cm', '10 cm']} water={10} glass size={9} />],
        ['So 1 ml is 1 cm³. To change cm³ to litres, divide by 1000.', <Lines lines={['1 ℓ = 1000 cm³', '1 ml = 1 cm³', '4500 cm³ = 4.5 ℓ']} hi={2} />],
      ]),
      wk('v-tank', 'Water in a tank', 'A tank 40 cm long and 25 cm wide has water 18 cm deep. How many litres of water are in it?', [
        ['Volume = 40 × 25 × 18', 'The water is a cuboid too. Its height is the water level.'],
        ['= 18 000 cm³', ''],
        ['= 18 ℓ', '÷ 1000'],
      ], '18 ℓ', <Box l={40} b={25} h={30} labels={['40 cm', '25 cm', '30 cm']} water={18} glass size={12} />),
      exTrick('v-only', 'Only the height changes', [
        ['When water goes in or out of a tank, its length and breadth stay the same. *Only the water level changes.*'],
        ['To fill the tank above from 18 cm to the top at 30 cm, we need a layer 12 cm high.', <Lines lines={['30 − 18 = 12 cm', '40 × 25 × 12 = 12 000 cm³', '= 12 ℓ more']} hi={2} />],
        ['Working backwards: height = volume ÷ (length × breadth).', <Eq>height = 24 000 ÷ (40 × 25) = 24 cm</Eq>],
      ]),
      wo('v-wo', 'Changing cm³ to litres', ['4500 cm³ = 45 ℓ', 'divided by 100'], ['4500 cm³ = 4.5 ℓ', 'divide by 1000'], '1 litre is 1000 cm³, so divide by 1000. A litre is a carton of milk, and 45 cartons is far too much for 4500 cm³.'),
      rem('v-rem', 'Remember', [
        ['Cuboid', 'length × breadth × height.'],
        ['Cube', 'edge × edge × edge.'],
        ['Units', 'cm³ or m³. 1 ℓ = 1000 cm³, 1 ml = 1 cm³.'],
        ['Water', 'Use the water level as the height.'],
        ['More water', 'Only the height changes.'],
      ]),
      chk('v-chk', [
        ['Find the volume of a cuboid 8 cm by 5 cm by 3 cm.', '120 cm³'],
        ['A cube has a volume of 64 cm³. How long is each edge?', '4 cm'],
        ['Write 2750 cm³ in litres.', '2.75 ℓ'],
      ]),
    ],
  },
]

export const C8: AvTeachDeck[] = [
  {
    title: 'Angles on lines and at a point',
    blurb: 'Naming angles, angles on a straight line, angles at a point, vertically opposite angles, and writing the reason.',
    slides: [
      ex('a-name', 'Naming an angle', [
        ['An angle is the turn between two lines that meet. The meeting point is the *vertex*.', fan([['A', 100], ['C', 10]], [['AOC', '', 2]])],
        ['We name it with three letters, the *vertex in the middle*: ∠AOC or ∠COA. Never ∠OAC: that is a different angle.', <Eq>∠AOC</Eq>],
      ]),
      ex('a-kinds', 'Kinds of angles', [
        ['A *right angle* is 90°, a quarter turn. *Acute* angles are smaller. *Obtuse* angles are between 90° and 180°.', <Side><Tag big="acute" small="less than 90°" /><Tag big="right" small="90°" tone="#7fd3ff" /><Tag big="obtuse" small="90° to 180°" tone="#9be38a" /></Side>],
        ['A *straight* angle is 180°, a half turn. A *reflex* angle is more than 180°.', <Side><Tag big="straight" small="180°" /><Tag big="reflex" small="more than 180°" tone="#7fd3ff" /></Side>],
      ]),
      exWhy('a-line', 'Angles on a straight line add up to 180°', [
        ['A straight line is a half turn: *180°*. Lines drawn from a point on it split that half turn into parts.', fan([['A', 0], ['B', 180], ['C', 130]], [['AOC', 'a', 1.6], ['COB', 'b', 2.2]])],
        ['However it is split, the parts still make the same half turn.', <Eq>a + b = 180°</Eq>],
        ['Three parts? Still 180°. To find one, take the others away from 180°.', <Eq>180° − 35° − 62° = 83°</Eq>],
      ]),
      exWhy('a-point', 'Angles at a point add up to 360°', [
        ['All the way around a point is one *full turn*: 360°.', fan([['A', 20], ['B', 140], ['C', 250]], [['AOB', 'p', 1.6], ['BOC', 'q', 1.6], ['COA', 'r', 1.6]])],
        ['So the angles around a point always add up to 360°.', <Eq>p + q + r = 360°</Eq>],
        ['A *reflex angle* is the big way round. Reflex ∠ = 360° − the small angle.', <Eq>360° − 110° = 250°</Eq>],
      ]),
      exWhy('a-vert', 'Vertically opposite angles are equal', [
        ['When two straight lines cross, the angles opposite each other are called *vertically opposite*.', fan([['A', 30], ['B', 210], ['C', 120], ['D', 300]], [['AOC', 'a', 1.6], ['COB', 'b', 1.6], ['BOD', 'c', 1.6]])],
        ['a and b sit on a straight line, so a + b = 180°. b and c also sit on a straight line, so b + c = 180°.', <Lines lines={['a + b = 180°', 'b + c = 180°']} />],
        ['Both a and c are "180° take away b". So *a = c*.', <Eq>a = c</Eq>],
      ]),
      exTrick('a-x', 'The X trick', [
        ['Where two lines cross they make an *X*. The angles facing each other across the X are always equal: top with bottom, left with right.', fan([['A', 30], ['B', 210], ['C', 150], ['D', 330]], [['COA', '70°', 1.6], ['BOD', '70°', 1.6]])],
        ['The X only works for *straight* lines that cross. If a line bends at the point, there is no X.'],
      ]),
      wk('a-units', 'Angles in units', 'AOB is a straight line. ∠AOC is 4 times ∠COB. Find ∠COB.', [
        ['∠AOC + ∠COB = 180° (angles on a straight line)', ''],
        ['4 units + 1 unit = 5 units', '∠COB is 1 unit and ∠AOC is 4 units.'],
        ['5 units = 180°', ''],
        ['1 unit = 180° ÷ 5 = 36°', ''],
      ], '36°'),
      ex('a-reason', 'Write the reason', [
        ['Every step with an angle fact needs its reason in brackets. It shows *why* the step is true.', <Lines lines={['x = 180° − 48° (angles on a straight line)', 'y = 360° − 90° − 145° (angles at a point)', 'z = 48° (vertically opposite angles)']} />],
      ]),
      wo('a-wo', 'Reflex angles go the long way round', ['reflex ∠ = 180° − 120° = 60°', 'a reflex angle is more than 180°'], ['reflex ∠ = 360° − 120° = 240°', 'full turn take away the small angle'], 'A reflex angle and the small angle make a *full turn*, so use 360°.'),
      rem('a-rem', 'Remember', [
        ['Straight line', 'Angles add up to 180°.'],
        ['At a point', 'Angles add up to 360°.'],
        ['Crossing lines', 'Vertically opposite angles are equal.'],
        ['Reflex', '360° − the small angle.'],
        ['Reasons', 'Write the angle fact in brackets.'],
      ]),
      chk('a-chk', [
        ['Two angles on a straight line are 74° and x. Find x.', '106°'],
        ['Angles at a point are 90°, 120° and y. Find y.', '150°'],
        ['Two straight lines cross. One angle is 58°. What is the angle opposite it?', '58°'],
      ]),
    ],
  },
]

export const C9: AvTeachDeck[] = [
  {
    title: 'Properties of triangles',
    blurb: 'The angles of a triangle add up to 180°, isosceles, equilateral and right-angled triangles, and triangles next to straight lines.',
    slides: [
      exWhy('tr-180', 'The angles of a triangle add up to 180°', [
        ['Draw any triangle and colour its three corners.', G({ w: 14, h: 9, polys: [{ pts: [[4, 0], [0, 9], [14, 9]], fill: 'none' }], arcs: [{ at: [4, 0], a: [0, 9], b: [14, 9], r: 1.6, colour: RED, fill: '#f6b9bd' }, { at: [0, 9], a: [4, 0], b: [14, 9], r: 1.8, colour: BLUE, fill: '#b9cff6' }, { at: [14, 9], a: [0, 9], b: [4, 0], r: 2.4, colour: GREEN, fill: '#b9e6c6' }] })],
        ['Tear off the three corners and put them side by side. They always fit together into a *straight line*.', G({ w: 14, h: 6, segs: [{ a: [0, 5], b: [14, 5] }, { a: [7, 5], b: rayPt([7, 5], 42, 5) }, { a: [7, 5], b: rayPt([7, 5], 114, 5) }], arcs: [{ at: [7, 5], a: [14, 5], b: rayPt([7, 5], 42, 5), r: 2.4, colour: GREEN, fill: '#b9e6c6' }, { at: [7, 5], a: rayPt([7, 5], 42, 5), b: rayPt([7, 5], 114, 5), r: 1.6, colour: RED, fill: '#f6b9bd' }, { at: [7, 5], a: rayPt([7, 5], 114, 5), b: [0, 5], r: 1.8, colour: BLUE, fill: '#b9cff6' }] })],
        ['A straight line is 180°, so the three angles of *every* triangle add up to 180°.', <Eq>∠A + ∠B + ∠C = 180°</Eq>],
      ]),
      ex('tr-third', 'Finding the third angle', [
        ['Two angles of a triangle are 48° and 67°. The third is what is left of 180°.', <Eq>180° − 48° − 67° = 65°</Eq>],
        ['In a right-angled triangle one angle is 90°, so the other two add up to 90°.', <Eq>90° − 35° = 55°</Eq>],
      ]),
      ex('tr-iso', 'Isosceles triangles', [
        ['An *isosceles* triangle has two equal sides, marked with little ticks.', N({ P: { A: [6, 0], B: [0, 13], C: [12, 13] }, polys: ['ABC'], ticks: [['AB'], ['AC']], arcs: [['ABC', '', 1.6], ['ACB', '', 1.6]], size: 12 })],
        ['The two angles at the bottom of the equal sides, the *base angles*, are also equal.'],
        ['It works backwards too: if two angles of a triangle are equal, the sides opposite them are equal.'],
      ]),
      exTrick('tr-odd', 'The odd one out sits at the top', [
        ['In an isosceles triangle, two angles match and one is the odd one out, at the top where the equal sides meet.', N({ P: { A: [6, 0], B: [0, 13], C: [12, 13] }, polys: ['ABC'], ticks: [['AB'], ['AC']], arcs: [['BAC', 'top', 2.4], ['ABC', 'b', 1.6], ['ACB', 'b', 1.6]], size: 12 })],
        ['Know the top? Halve what is left. Know a base angle? Double it and take it away from 180°.', <Lines lines={['base = (180° − top) ÷ 2', 'top = 180° − 2 × base']} />],
      ]),
      ex('tr-eq', 'Equilateral and right-angled isosceles', [
        ['An *equilateral* triangle has three equal sides, so all three angles are equal: 180° ÷ 3 = 60°.', N({ P: { A: [6, 0], B: [0, 10.4], C: [12, 10.4] }, polys: ['ABC'], ticks: [['AB'], ['BC'], ['CA']], arcs: [['BAC', '60°', 2], ['ABC', '60°', 2], ['ACB', '60°', 2]], size: 12 })],
        ['A *right-angled isosceles* triangle has a 90° angle and two equal angles of (180° − 90°) ÷ 2 = 45°.', N({ P: { A: [0, 0], B: [0, 10], C: [10, 10] }, polys: ['ABC'], rights: ['ABC'], ticks: [['AB'], ['BC']], arcs: [['BAC', '45°', 2.4], ['ACB', '45°', 2.4]], size: 10 })],
      ]),
      wk('tr-line', 'A triangle next to a straight line', 'In triangle ABC, ∠A = 58° and ∠B = 64°. BCD is a straight line. Find ∠ACD.', [
        ['∠ACB = 180° − 58° − 64° (angles in a triangle)', ''],
        ['= 58°', ''],
        ['∠ACD = 180° − 58° (angles on a straight line)', ''],
        ['= 122°', ''],
      ], '122°', N({ P: { B: [0, 10], C: [10, 10], D: [16, 10], A: meet([0, 10], 64, [10, 10], 122) }, polys: ['ABC'], segs: ['CD'], arcs: [['BAC', '58°', 2], ['ABC', '64°', 2], ['ACD', '?', 1.4]] })),
      wo('tr-wo', 'Which two angles are equal?', ['the angle between the equal sides equals a base angle', 'mixed up the top and the base'], ['the two angles at the ends of the third side are equal', 'they face the equal sides'], 'Follow the ticks: each equal side *faces* one of the equal angles. The angle where the two equal sides meet is the odd one out.'),
      rem('tr-rem', 'Remember', [
        ['Any triangle', 'Angles add up to 180°.'],
        ['Isosceles', 'Two equal sides, two equal base angles.'],
        ['Equilateral', 'Three equal sides, every angle 60°.'],
        ['Right-angled', 'The other two angles add up to 90°.'],
        ['Reasons', '(angles in a triangle), (isosceles triangle).'],
      ]),
      chk('tr-chk', [
        ['Two angles of a triangle are 72° and 39°. Find the third.', '69°'],
        ['An isosceles triangle has a top angle of 50°. Find each base angle.', '65°'],
        ['An isosceles triangle has a base angle of 38°. Find the top angle.', '104°'],
      ]),
    ],
  },
]

export const C10: AvTeachDeck[] = [
  {
    title: 'Parallelogram, rhombus and trapezium',
    blurb: 'Which four-sided figure is which, opposite angles, the C-shape rule between parallel sides, and diagonals of a rhombus.',
    slides: [
      ex('q-family', 'The four-sided family', [
        ['Four-sided figures are sorted by their *parallel sides*, their sides and their angles.', <Table rows={[['Shape', 'Parallel sides', 'Equal sides'], ['Trapezium', '1 pair', '–'], ['Parallelogram', '2 pairs', 'opposite sides'], ['Rhombus', '2 pairs', 'all 4'], ['Rectangle', '2 pairs, right angles', 'opposite sides'], ['Square', '2 pairs, right angles', 'all 4']]} />],
        ['A rectangle is a special parallelogram, and a square is a special rhombus. Everything true of a parallelogram is also true of them.'],
      ]),
      ex('q-para', 'The parallelogram', [
        ['A *parallelogram* has two pairs of parallel sides, shown by arrows. Its opposite sides are equal.', N({ P: { A: [0, 9], B: [11, 9], C: [16, 0], D: [5, 0] }, polys: ['ABCD'], arrows: [['AB'], ['DC'], ['AD', 2], ['BC', 2]] })],
        ['Its *opposite angles are equal*.', N({ P: { A: [0, 9], B: [11, 9], C: [16, 0], D: [5, 0] }, polys: ['ABCD'], arrows: [['AB'], ['DC'], ['AD', 2], ['BC', 2]], arcs: [['DAB', '61°'], ['BCD', '61°'], ['ABC', '119°', 1.3], ['CDA', '119°', 1.3]] })],
      ]),
      exTrick('q-C', 'The C-shape rule', [
        ['Between two parallel lines, the two angles inside a *C shape* add up to 180°.', N({ P: { A: [0, 9], B: [11, 9], C: [16, 0], D: [5, 0] }, polys: ['ABCD'], arrows: [['AB'], ['DC']], arcs: [['DAB', 'a'], ['CDA', 'b', 1.3]] })],
        ['In the parallelogram, ∠A and ∠D sit inside a C, so a + b = 180°. That is why neighbouring angles add up to 180°.', <Eq>61° + 119° = 180°</Eq>],
        ['Know one angle of a parallelogram and you know all four: the opposite one is the same, the neighbours are 180° minus it.'],
      ]),
      ex('q-rhombus', 'The rhombus', [
        ['A *rhombus* is a parallelogram with *all four sides equal*. It can lean, so its angles need not be 90°.', N({ P: { A: [0, 8], B: [10, 8], C: rayPt([10, 8], 53, 10), D: rayPt([0, 8], 53, 10) }, polys: ['ABCD'], ticks: [['AB'], ['BC'], ['CD'], ['DA']] })],
        ['A diagonal cuts a rhombus into two *isosceles* triangles, and it cuts the corner angles exactly in half.', N({ P: { A: [0, 8], B: [10, 8], C: rayPt([10, 8], 53, 10), D: rayPt([0, 8], 53, 10) }, polys: ['ABCD'], segs: ['AC'], ticks: [['AB'], ['BC'], ['CD'], ['DA']], arcs: [['BAC', '', 3], ['CAD', '', 3.4]] })],
      ]),
      ex('q-trap', 'The trapezium', [
        ['A *trapezium* has only *one* pair of parallel sides.', N({ P: { A: [0, 9], B: [16, 9], C: [12, 1], D: [3, 1] }, polys: ['ABCD'], arrows: [['AB'], ['DC']], arcs: [['DAB', '70°'], ['CDA', '110°', 1.3], ['ABC', '63°'], ['BCD', '117°', 1.3]] })],
        ['The C-shape rule still works along each slanted side: 70° + 110° = 180° and 63° + 117° = 180°. But opposite angles are *not* equal.'],
      ]),
      wk('q-wk', 'All four angles', 'PQRS is a parallelogram and ∠P = 74°. Find ∠Q, ∠R and ∠S.', [
        ['∠R = ∠P = 74° (opposite angles)', ''],
        ['∠Q = 180° − 74° (angles between parallel sides)', ''],
        ['= 106°', ''],
        ['∠S = ∠Q = 106° (opposite angles)', ''],
      ], '∠Q = 106°, ∠R = 74°, ∠S = 106°'),
      wk('q-diag', 'A diagonal of a rhombus', 'ABCD is a rhombus with ∠ABC = 112°. Find ∠BAC.', [
        ['AB = BC (sides of a rhombus)', 'So triangle ABC is isosceles.'],
        ['∠BAC = (180° − 112°) ÷ 2', ''],
        ['= 34°', ''],
      ], '34°'),
      wo('q-wo', 'Opposite angles of a trapezium', ['∠A = ∠C because they are opposite', 'that is only true for a parallelogram'], ['∠A + ∠D = 180° along the slanted side', 'the C-shape rule'], 'A trapezium has only one pair of parallel sides, so only the C-shape rule works. Opposite angles need not be equal.'),
      rem('q-rem', 'Remember', [
        ['Parallelogram', 'Opposite sides equal, opposite angles equal.'],
        ['C-shape rule', 'Angles between parallel sides add up to 180°.'],
        ['Rhombus', 'All sides equal. A diagonal makes isosceles triangles.'],
        ['Trapezium', 'One pair of parallel sides.'],
      ]),
      chk('q-chk', [
        ['One angle of a parallelogram is 65°. Find the angle next to it.', '115°'],
        ['ABCD is a trapezium with AB parallel to DC. ∠A = 82°. Find ∠D.', '98°'],
        ['A rhombus has an angle of 130°. What are its other three angles?', '50°, 130°, 50°'],
      ]),
    ],
  },
]

