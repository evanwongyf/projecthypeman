import { Eq, chk, ex, exReal, exTrick, exWhy, rem, tw, wk, wo } from '../teach'
import { Box } from '../p5g'
import type { AvTeachDeck } from './build'
import { rayPt, type Pt } from './fig'
import { G, N, SH } from './figs-p5'
import { Col, Lines, Table, bar, units } from './vis'

/** P6 teaching decks for chapters 5 to 8: circles, volume, special quadrilaterals, average. */

const circ = (c: Pt, r: number) => `M ${c[0] - r} ${c[1]} A ${r} ${r} 0 1 0 ${c[0] + r} ${c[1]} A ${r} ${r} 0 1 0 ${c[0] - r} ${c[1]} Z`
const r6 = (deg: number) => (deg * Math.PI) / 180

export const C5: AvTeachDeck[] = [
  {
    title: 'Circumference of a circle',
    blurb: 'Radius and diameter, what π really is, the distance round a circle, and the edges of semicircles and quarter circles.',
    slides: [
      ex('o-parts', 'Radius and diameter', [
        ['The *radius* goes from the centre to the edge. The *diameter* goes right across through the centre.', G({ w: 16, h: 16, paths: [{ d: circ([8, 8], 8), fill: 'none' }], segs: [{ a: [8, 8], b: [16, 8] }, { a: [8 - 8 * Math.cos(r6(60)), 8 - 8 * Math.sin(r6(60))], b: [8 + 8 * Math.cos(r6(60)), 8 + 8 * Math.sin(r6(60))], dash: true }], dims: [{ a: [8, 8], b: [16, 8], text: 'radius', off: 1 }], pts: [{ at: [8, 8], name: 'O', dot: true }] }, 11)],
        ['A diameter is two radii end to end.', <Eq>diameter = 2 × radius</Eq>],
      ]),
      exWhy('o-pi', 'π is a ratio', [
        ['Wrap a string round any circle and lay it flat. It is always a little more than *3 diameters* long.', bar([['Round', [[3.14, 'circumference']]], ['Across', [[1, 'd', 1], [1, 'd', 1], [1, 'd', 1], [0.14, '', 1, true]]]])],
        ['That number, about 3.14 or 22/7, is called *π*. So the distance round is π times the distance across.', <Eq>Circumference = π × d = 2 × π × r</Eq>],
      ]),
      exTrick('o-choose', 'Choosing 22/7 or 3.14', [
        ['Use 22/7 when the radius or diameter is a multiple of 7. The 7 cancels and the sum becomes easy.', <Lines lines={['C = 22/7 × 14', '= 22 × 2', '= 44 cm']} hi={2} />],
        ['Otherwise use 3.14, or whatever value the question gives. Always use the one in the question.'],
      ]),
      wk('o-wk1', 'Distance round a circle', 'A circle has a radius of 21 cm. Find its circumference. (Take π = 22/7)', [
        ['Diameter = 2 × 21 = 42 cm', ''],
        ['C = 22/7 × 42', ''],
        ['= 22 × 6', '42 ÷ 7 = 6.'],
        ['= 132 cm', ''],
      ], '132 cm'),
      ex('o-semi', 'The edges of a semicircle', [
        ['The perimeter of a semicircle is *half the circle’s curve plus the straight diameter*. Forgetting the straight edge is the most common slip.', G({ w: 16, h: 8, paths: [{ d: 'M 0 8 A 8 8 0 0 1 16 8 Z', fill: SH }], dims: [{ a: [16, 8], b: [0, 8], text: '14 cm', off: 1 }] }, 11)],
        ['Add the half curve and the straight edge.', <Lines lines={['Curve = 1/2 × 22/7 × 14 = 22 cm', 'Straight edge = 14 cm', 'Perimeter = 22 + 14 = 36 cm']} hi={2} />],
      ]),
      ex('o-quarter', 'The edges of a quarter circle', [
        ['A quarter circle has a curve of 1/4 of the circumference and *two* straight radii.', G({ w: 12, h: 12, paths: [{ d: 'M 0 0 L 0 12 L 12 12 A 12 12 0 0 0 0 0 Z', fill: SH }], dims: [{ a: [0, 12], b: [12, 12], text: '7 cm', off: 1 }] }, 9)],
        ['Add the quarter curve and the two straight radii.', <Lines lines={['Curve = 1/4 × 2 × 22/7 × 7 = 11 cm', 'Two radii = 7 + 7 = 14 cm', 'Perimeter = 11 + 14 = 25 cm']} hi={2} />],
      ]),
      wo('o-wo', 'Radius or diameter?', ['C = 22/7 × 7 when r = 7', 'used the radius as the diameter'], ['C = 2 × 22/7 × 7 = 44', 'π × d needs the full width'], 'Circle the word radius or diameter in the question before you write anything.'),
      rem('o-rem', 'Remember', [
        ['Diameter', '2 × radius.'],
        ['Circumference', 'π × d, or 2 × π × r.'],
        ['Semicircle edge', 'Half the curve + the diameter.'],
        ['Quarter edge', 'A quarter of the curve + 2 radii.'],
      ]),
      chk('o-chk', [
        ['Diameter 35 cm. Find the circumference. (π = 22/7)', '110 cm', '22/7 × 35'],
        ['Radius 10 cm. Find the circumference. (π = 3.14)', '62.8 cm', '2 × 3.14 × 10'],
      ]),
    ],
  },
  {
    title: 'Area of a circle',
    blurb: 'Why the area is π × r × r, semicircles and quarter circles, rings, and shapes built from several pieces.',
    slides: [
      exWhy('q-why', 'Why area = π × r × r', [
        ['Cut a circle into many thin slices and lay them top to tail. They make a shape that is almost a rectangle.', G({ w: 16, h: 6, polys: Array.from({ length: 8 }, (_, i) => ({ pts: i % 2 === 0 ? [[i * 2, 6], [i * 2 + 2, 6], [i * 2 + 1, 0]] as Pt[] : [[i * 2, 0], [i * 2 + 2, 0], [i * 2 + 1, 6]] as Pt[], fill: i % 2 ? SH : '#fff' })) }, 12)],
        ['Its length is half the circumference, π × r, and its height is the radius r.', <Eq>Area = π × r × r</Eq>],
      ]),
      wk('q-wk1', 'Area of a circle', 'A circle has a radius of 14 cm. Find its area. (Take π = 22/7)', [
        ['A = 22/7 × 14 × 14', ''],
        ['= 22 × 2 × 14', '14 ÷ 7 = 2.'],
        ['= 616 cm²', ''],
      ], '616 cm²'),
      ex('q-parts', 'Halves and quarters', [
        ['A semicircle is half a circle, so its area is 1/2 × π × r × r. A quarter circle is 1/4 × π × r × r.', <Table rows={[['Shape', 'Area'], ['Circle', 'π × r × r'], ['Semicircle', '1/2 × π × r × r'], ['Quarter circle', '1/4 × π × r × r']]} />],
        ['The radius is the same in every row. Only the fraction in front changes.'],
      ]),
      ex('q-ring', 'A ring: big minus small', [
        ['A ring is a big circle with a small circle cut out of the middle.', G({ w: 16, h: 16, paths: [{ d: circ([8, 8], 8), fill: SH }, { d: circ([8, 8], 4), fill: '#fff' }] }, 10)],
        ['Work out both circles, then take the small one away.', <Lines lines={['Ring = big circle − small circle', '= 22/7 × 14 × 14 − 22/7 × 7 × 7', '= 616 − 154', '= 462 cm²']} hi={3} />],
      ]),
      exTrick('q-cut', 'Shaded parts: add or take away', [
        ['Every shaded-area question is one of two moves: *add* the pieces you can see, or *take away* the pieces you do not want from a whole.', G({ w: 14, h: 14, polys: [{ pts: [[0, 0], [14, 0], [14, 14], [0, 14]], fill: SH }], paths: [{ d: 'M 0 14 L 0 0 A 14 14 0 0 1 14 14 Z', fill: '#fff' }] }, 9)],
        ['Here: square − quarter circle.', <Lines lines={['14 × 14 = 196 cm²', '1/4 × 22/7 × 14 × 14 = 154 cm²', 'Shaded = 196 − 154 = 42 cm²']} hi={2} />],
      ]),
      wo('q-wo', 'Area is not perimeter', ['A = 2 × π × r', 'that is the distance round'], ['A = π × r × r', 'area counts square units'], 'Area has r twice and cm². Circumference has r once and cm.'),
      rem('q-rem', 'Remember', [
        ['Area', 'π × r × r, in cm².'],
        ['Parts', '1/2 or 1/4 of π × r × r.'],
        ['Ring', 'Big circle − small circle.'],
        ['Shaded', 'Add what you see, or take away what you do not want.'],
      ]),
      chk('q-chk', [
        ['Radius 7 cm. Find the area. (π = 22/7)', '154 cm²'],
        ['Semicircle, diameter 28 cm. Find the area. (π = 22/7)', '308 cm²', '1/2 × 22/7 × 14 × 14'],
      ]),
    ],
  },
]

export const C6: AvTeachDeck[] = [
  {
    title: 'Volume of cubes and cuboids',
    blurb: 'Length × breadth × height, finding a missing side, the edge of a cube from its volume, and water in tanks.',
    slides: [
      ex('v-lbh', 'Volume = base area × height', [
        ['A cuboid is layers of unit cubes. The base area tells you how many cubes are in one layer. The height tells you how many layers.', <Box l={4} b={3} h={2} labels={['4 cm', '3 cm', '2 cm']} size={9} />],
        ['Count one layer, then multiply by the number of layers.', <Lines lines={['One layer = 4 × 3 = 12 cubes', 'Two layers = 12 × 2 = 24 cm³']} hi={1} />],
      ]),
      wk('v-wk1', 'Finding a missing side', 'A cuboid has a volume of 360 cm³. It is 10 cm long and 6 cm wide. Find its height.', [
        ['Base area = 10 × 6 = 60 cm²', ''],
        ['Height = 360 ÷ 60', 'Volume ÷ base area.'],
        ['= 6 cm', ''],
      ], '6 cm'),
      exTrick('v-cube', 'The edge of a cube from its volume', [
        ['A cube’s volume is edge × edge × edge. To go back, find the number that multiplies by itself three times.', <Table rows={[['Edge', 'Volume'], ['5', '125'], ['6', '216'], ['7', '343'], ['8', '512'], ['10', '1000']]} />],
        ['Use the last digit to guess. A volume ending in 4 has an edge ending in 4: 2744 = 14 × 14 × 14.'],
      ]),
      ex('v-litre', 'Litres and cubic centimetres', [
        ['1 litre fills a 10 cm cube exactly.', <Eq>1 ℓ = 1000 cm³</Eq>],
        ['Move the decimal point three places to change between ℓ and cm³.', <Lines lines={['42 000 cm³ = 42 ℓ', '2.5 ℓ = 2500 cm³']} />],
      ]),
      exReal('v-water', 'Water in a tank', [
        ['The water in a tank is a cuboid too. Its height is the *water level*, not the tank’s height.', <Box l={40} b={25} h={30} labels={['40 cm', '25 cm', '30 cm']} water={12} glass size={11} />],
        ['Use the water level as the height.', <Lines lines={['Water = 40 × 25 × 12', '= 12 000 cm³', '= 12 ℓ']} hi={2} />],
      ]),
      wk('v-wk2', 'How high does it rise?', 'A tank 50 cm by 20 cm is empty. 15 ℓ of water is poured in. How deep is the water?', [
        ['15 ℓ = 15 000 cm³', 'Change to cm³ first.'],
        ['Base area = 50 × 20 = 1000 cm²', ''],
        ['Depth = 15 000 ÷ 1000', 'Volume ÷ base area.'],
        ['= 15 cm', ''],
      ], '15 cm'),
      tw('v-two', 'Two ways to find water still needed', 'A tank 30 cm by 20 cm by 25 cm has water 10 cm deep. How much more water fills it?', ['Full minus now', ['30 × 20 × 25 = 15 000', '30 × 20 × 10 = 6000', '15 000 − 6000 = 9000 cm³']], ['Empty part', ['25 − 10 = 15 cm empty', '30 × 20 × 15', '= 9000 cm³']], 'The empty-part way is one multiplication. Use it when the base stays the same.'),
      wo('v-wo', 'Use the water height', ['40 × 25 × 30', 'used the tank height'], ['40 × 25 × 12', 'the water is only 12 cm deep'], 'For the water, the height is how deep the water is.'),
      rem('v-rem', 'Remember', [
        ['Volume', 'Length × breadth × height = base area × height.'],
        ['Missing side', 'Volume ÷ the other two.'],
        ['Litres', '1 ℓ = 1000 cm³.'],
        ['Water', 'Height = water level.'],
      ]),
      chk('v-chk', [
        ['A cube has edge 9 cm. Find its volume.', '729 cm³'],
        ['A cube has volume 512 cm³. Find its edge.', '8 cm'],
        ['Tank 40 cm by 30 cm, 18 ℓ of water. Find the depth.', '15 cm', '18 000 ÷ 1200'],
      ]),
    ],
  },
]

const pg = (k: number) => ({ A: [0, 0] as Pt, B: [12, 0] as Pt, C: [12 + k, 8] as Pt, D: [k, 8] as Pt })

export const C7: AvTeachDeck[] = [
  {
    title: 'Parallelograms, rhombuses and trapeziums',
    blurb: 'What makes each shape special, the angles between parallel sides, and how isosceles triangles hide inside them.',
    slides: [
      ex('s-family', 'The four-sided family', [
        ['Each shape is defined by its parallel sides and equal sides.', <Table rows={[['Shape', 'Parallel sides', 'Equal sides'], ['Trapezium', '1 pair', '—'], ['Parallelogram', '2 pairs', 'opposite sides'], ['Rhombus', '2 pairs', 'all 4 sides'], ['Rectangle', '2 pairs', 'opposite sides, all angles 90°']]} />],
        ['A rhombus is a parallelogram with all sides equal. A square is a rhombus with right angles.'],
      ]),
      exWhy('s-180', 'Angles between parallel sides add to 180°', [
        ['Walk along one side of a parallelogram. The two angles at its ends sit between the same pair of parallel lines.', N({ P: pg(5), polys: ['ABCD'], arrows: [['AB'], ['DC']], arcs: [['DAB', 'a'], ['ABC', 'b', 1.3]], flip: true, size: 12 })],
        ['They make a *C shape*, and angles inside a C always add up to 180°.', <Eq>a + b = 180°</Eq>],
      ]),
      ex('s-opp', 'Opposite angles are equal', [
        ['In a parallelogram and a rhombus, the angles across from each other are equal.', N({ P: pg(5), polys: ['ABCD'], arrows: [['AB'], ['DC'], ['AD', 2], ['BC', 2]], arcs: [['DAB', '58°'], ['BCD', '58°'], ['ABC', '122°', 1.3], ['CDA', '122°', 1.3]], flip: true, size: 12 })],
        ['So once you know one angle, you know all four: 58°, 122°, 58°, 122°.'],
      ]),
      exTrick('s-iso', 'Spot the isosceles triangle', [
        ['A diagonal of a rhombus cuts it into two *isosceles* triangles, because all four sides are equal.', N({ P: { A: [0, 0], B: [10, 0], C: rayPt([10, 0], 70, 10), D: rayPt([0, 0], 70, 10) }, polys: ['ABCD'], segs: ['AC'], ticks: [['AB'], ['BC'], ['CD'], ['DA']], arcs: [['ABC', '110°', 1.3], ['BAC', '?', 2.6], ['BCA', '?', 2.6]], flip: true, size: 12 })],
        ['The two base angles are equal.', <Lines lines={['? = (180° − 110°) ÷ 2', '= 35°']} hi={1} />],
        ['Whenever a question says two lengths are equal, look for the isosceles triangle they make.'],
      ]),
      wk('s-wk1', 'A trapezium angle', 'ABCD is a trapezium with AB parallel to DC. ∠DAB = 64° and ∠ABC = 118°. Find ∠ADC and ∠BCD.', [
        ['∠ADC = 180° − 64° (angles between parallel sides)', ''],
        ['= 116°', ''],
        ['∠BCD = 180° − 118° (angles between parallel sides)', ''],
        ['= 62°', 'Only AB and DC are parallel, so only these pairs add to 180°.'],
      ], '116° and 62°', N({ P: { A: [0, 8], B: [16, 8], C: [16 - 8 / Math.tan(r6(62)), 0], D: [8 / Math.tan(r6(64)), 0] }, polys: ['ABCD'], arrows: [['AB'], ['DC']], arcs: [['DAB', '64°'], ['ABC', '118°', 1.3]], flip: true, size: 12 })),
      wk('s-wk2', 'Rhombus and isosceles triangle together', 'ABCD is a rhombus. ∠BAD = 76°. Find ∠ABD.', [
        ['AB = AD (sides of a rhombus)', ''],
        ['∠ABD = (180° − 76°) ÷ 2 (isosceles triangle ABD)', ''],
        ['= 52°', ''],
      ], '52°'),
      wo('s-wo', 'Which angles add to 180°?', ['In a trapezium all neighbouring angles add to 180°', 'only true next to a parallel side'], ['Only the pairs along AD and BC', 'the ones between AB and DC'], 'Check which sides are parallel. Only angles sitting between those two lines add to 180°.'),
      rem('s-rem', 'Remember', [
        ['C shape', 'Angles between parallel sides add to 180°.'],
        ['Parallelogram', 'Opposite angles equal; neighbours add to 180°.'],
        ['Rhombus', 'All sides equal, so diagonals make isosceles triangles.'],
        ['Trapezium', 'One pair of parallel sides only.'],
      ]),
      chk('s-chk', [
        ['A parallelogram has an angle of 47°. Find the other three.', '133°, 47°, 133°'],
        ['In rhombus PQRS, ∠PQR = 120°. Find ∠QPR.', '30°', '(180° − 120°) ÷ 2'],
      ]),
    ],
  },
]

export const C8: AvTeachDeck[] = [
  {
    title: 'Average',
    blurb: 'Levelling out, total = average × number, what happens when someone joins or leaves, and the "above and below" trick.',
    slides: [
      exWhy('m-level', 'Average means levelling out', [
        ['Three stacks of 4, 7 and 10 coins. Move coins from the tall stack to the short one until all are equal.', bar([['A', units(4)], ['B', units(7, '', 1)], ['C', units(10, '', 2)]])],
        ['Each stack ends with 7. That level is the *average*.', <Lines lines={['Total = 4 + 7 + 10 = 21', 'Average = 21 ÷ 3 = 7']} hi={1} />],
      ]),
      ex('m-tri', 'The average triangle', [
        ['Three quantities, one rule. Cover the one you want.', <Table rows={[['To find', 'Work out'], ['Average', 'Total ÷ number'], ['Total', 'Average × number'], ['Number', 'Total ÷ average']]} />],
        ['Most average problems are solved by turning averages into *totals* first.'],
      ]),
      wk('m-wk1', 'Someone joins', 'The average mass of 5 boys is 42 kg. When Tom joins, the average becomes 43 kg. Find Tom’s mass.', [
        ['Total of 6 = 6 × 43 = 258 kg', ''],
        ['Total of 5 = 5 × 42 = 210 kg', ''],
        ['Tom = 258 − 210 = 48 kg', 'The difference in totals is the new person.'],
      ], '48 kg'),
      exTrick('m-above', 'Above and below the average', [
        ['When Tom joins, he first gives each of the *5 boys* 1 kg to lift them to 43 kg, then keeps 43 kg for himself.', bar([['Boys', units(5, '+1 each')], ['Tom', [[1, '43', 1], [5, '5 × 1', 2]]]])],
        ['So Tom is 43 kg plus the 5 kg he gave away.', <Lines lines={['Tom = 43 + 5 × 1', '= 48 kg']} hi={1} />],
        ['New person = new average + (number of others × the rise).'],
      ]),
      wk('m-wk2', 'Someone leaves', 'The average of 6 numbers is 20. One number is taken away and the average of the rest is 18. What number was taken away?', [
        ['Total of 6 = 6 × 20 = 120', ''],
        ['Total of 5 = 5 × 18 = 90', ''],
        ['Taken away = 120 − 90 = 30', ''],
      ], '30'),
      wk('m-wk3', 'Average with a difference', 'The average age of Ann and Ben is 13. Ben is 4 years older than Ann. How old is Ben?', [
        ['Total = 2 × 13 = 26', ''],
        ['Take away the extra 4: 26 − 4 = 22', 'Now they would be equal.'],
        ['Ann = 22 ÷ 2 = 11', ''],
        ['Ben = 11 + 4 = 15', ''],
      ], '15', bar([['Ann', units(1, '?')], ['Ben', [[1, '?', 1], [0.4, '4', 2]]]], [], { text: '26' })),
      wo('m-wo', 'Averages do not add', ['average of 5 is 42 and Tom makes 43, so Tom = 42 + 43', 'added two averages'], ['6 × 43 − 5 × 42 = 48', 'turn averages into totals'], 'You can add and subtract totals, but not averages.'),
      rem('m-rem', 'Remember', [
        ['Average', 'Total ÷ number of items.'],
        ['Total', 'Average × number of items.'],
        ['Joins or leaves', 'The difference between the two totals.'],
        ['Equal groups', 'Make them equal first, then share.'],
      ]),
      chk('m-chk', [
        ['Find the average of 12, 15, 18 and 23.', '17', '68 ÷ 4'],
        ['The average of 4 numbers is 25. Three are 20, 22 and 30. Find the fourth.', '28', '100 − 72'],
      ]),
    ],
  },
]

void [Col, exReal, tw]
