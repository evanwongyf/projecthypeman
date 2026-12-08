import { Eq, chk, ex, exReal, exTrick, exWhy, rem, wk, wo } from '../teach'
import type { AvTeachDeck } from './build'
import { BarG, LineG, Pie, TableFig, rayPt, type Pt } from './fig'
import { compass, net, protractor, pyrNet, prismNet, sq, sqPyr, symGrid, triPrism, cylinder, cone } from './figs-p4'
import { G, N, SH } from './figs-p5'
import { Lines, Side, Table, Tag } from './vis'

/** P4 teaching decks for chapters 9 to 13: angles, rectangles and squares, symmetry, nets, tables and graphs. */

const W = 'none'
const r4 = (d: number) => (d * Math.PI) / 180

export const C9: AvTeachDeck[] = [
  {
    title: 'Naming and measuring angles',
    blurb: 'What an angle is, naming with three letters, comparing with a right angle, and using a protractor.',
    slides: [
      exWhy('g-what', 'An angle is an amount of turn', [
        ['Open a pair of scissors a little, then wider. The blades stay the same length; the *turn* between them grows. That turn is the angle.', N({ P: { A: rayPt([0, 0], 0, 12), O: [0, 0], B: rayPt([0, 0], 50, 12) }, segs: ['OA', 'OB'], arcs: [['AOB', '', 3]], size: 14 })],
        ['Longer arms do not make a bigger angle. Only the opening counts.'],
      ]),
      exTrick('g-name', 'Vertex in the middle', [
        ['Name an angle with 3 letters: one on each arm, and the corner (the *vertex*) in the middle.', N({ P: { E: [0, 9], F: [9, 9], G: [16, 9], H: [13, 1] }, segs: ['EG', 'FH'], arcs: [['HFG', '', 1.6]], size: 15 })],
        ['The marked angle is ∠HFG or ∠GFH. The F must be in the middle. ∠FHG would be a different corner altogether.'],
        ['When only one angle is at a point, a single letter will do: ∠F. When several lines meet there, you need all three.'],
      ]),
      ex('g-right', 'Smaller or bigger than a right angle', [
        ['Hold the corner of a sheet of paper in the angle. If the angle fits inside, it is smaller than a right angle. If it opens past the edge, it is bigger.', <Side><Tag big="< 90°" small="smaller" /><Tag big="90°" small="right angle" tone="#9fd3ff" /><Tag big="> 90°" small="bigger" tone="#b7f0a0" /></Side>],
        ['A straight line is two right angles: 180°.'],
      ]),
      ex('g-pro', 'Using a protractor', [
        ['Put the centre on the vertex. Line up the baseline with one arm.', protractor([[38, '']], [{ from: 0, to: 38, text: '' }])],
        ['Start from the *0 on the arm you lined up*. Here the arm is on the right, so read the inner scale from its 0: 38°.'],
      ]),
      exTrick('g-scale', 'Inner or outer? Check with your eyes', [
        ['Each mark has two numbers, like 38 and 142. Ask first: is the angle smaller or bigger than a right angle?', protractor([[142, '']], [{ from: 142, to: 180, text: '' }])],
        ['This angle opens from the *left* arm and is clearly small, so it is 38°, not 142°. Read the outer scale, which starts at 0 on the left.'],
      ]),
      wk('g-draw', 'Drawing an angle', 'Draw ∠DEF = 124°. DE is drawn, with E on the right.', [
        ['Centre on E, baseline along ED', ''],
        ['ED points left: use the scale with 0 on the left', ''],
        ['Mark a dot at 124', ''],
        ['Join E to the dot and label the end F', ''],
        ['124° is more than a right angle: check that EF opens wide', ''],
      ], '∠DEF = 124°'),
      wo('g-wo', 'Wrong scale', ['∠a reads 142°', 'but it is clearly smaller than a right angle'], ['∠a = 38°', 'counted from 0 on the arm it sits on'], 'Always guess first: small or big? Then pick the number that agrees.'),
      rem('g-rem', 'Remember', [
        ['Name', 'Vertex in the middle: ∠EFH.'],
        ['Right angle', '90°. Straight line: 180°.'],
        ['Protractor', 'Centre on the vertex, 0 on one arm.'],
        ['Check', 'Small or big? Then choose 38 or 142.'],
      ]),
      chk('g-chk', [
        ['An angle opens a little wider than a right angle. Is it 75° or 115°?', '115°'],
        ['Three lines meet at O. Why is ∠O not a good name?', 'There are several angles at O', 'Use 3 letters'],
      ]),
    ],
  },
  {
    title: 'Finding angles and turns',
    blurb: 'Parts of a right angle, units for "twice as big", two shapes at one corner, folding, and turns on a compass.',
    slides: [
      ex('t-part', 'Parts of a right angle', [
        ['At the corner of a square or rectangle the angles add up to 90°. Take away the angles you know.', N({ P: { K: [0, 0], J: [16, 0], M: [16, 16], L: [0, 16], P: [16, 16 * Math.tan(r4(23))], Q: [16 * Math.tan(r4(31)), 16] }, polys: ['JKLM'], segs: ['KP', 'KQ'], rights: ['KJM', 'JML', 'MLK'], arcs: [['JKP', '23°', 4], ['PKQ', 'v', 3], ['QKL', '31°', 4]], hide: ['P', 'Q'], size: 13 })],
        ['∠v = 90° − 23° − 31° = 36°.', <Eq>∠v = 90° − 23° − 31° = 36°</Eq>],
      ]),
      exTrick('t-units', 'Twice as big: use units', [
        ['∠x is twice ∠y and together they make 60°. ∠y is 1 unit, ∠x is 2 units.', <Lines lines={['3 units = 60°', '1 unit = 20°', '∠x = 40°']} hi={2} />],
        ['The same bar models you use for numbers work for angles.'],
      ]),
      ex('t-two', 'Two shapes at one corner', [
        ['A rectangle and a square share corner C. Each has 90° at C. Look for the angle that belongs to both.', <Lines lines={['∠DCE + ∠ECB = 90°', '∠ECB + ∠BCG = 90°']} />],
        ['If ∠DCE = 62°, then ∠ECB = 28°, and ∠BCG = 90° − 28° = 62°. The two outer angles are equal.'],
      ]),
      exWhy('t-fold', 'Folding makes equal angles', [
        ['When paper is folded along a line, the part that moves lands on an exact copy of itself. Angles on the fold line are copied too.', G({ w: 16, h: 16, polys: [{ pts: [[0, 0], [16, 0], [16, 16], [0, 16]], fill: W }, { pts: [[0, 0], [16, 0], rayPt([16, 0], 246, 16)], fill: SH }], segs: [{ a: [0, 0], b: [16, 7.1], dash: true }], size: 12 })],
        ['So the angle between the fold and the old edge equals the angle between the fold and the new edge.'],
      ]),
      exTrick('t-compass', 'The 8-point compass', [
        ['N, E, S, W clockwise. *Never Eat Soggy Waffles* keeps them in order. Halfway between are NE, SE, SW, NW.', compass()],
        ['From one point to the next is 45°. A right angle (1/4 turn) is 2 points; a half turn is 4 points.', <Table rows={[['Turn', '1/8', '1/4', '1/2', '3/4'], ['Degrees', '45°', '90°', '180°', '270°'], ['Points', '1', '2', '4', '6']]} />],
      ]),
      wk('t-wk', 'Working backwards from a turn', 'Kang Wei made a 135° turn anticlockwise and is now facing north-east. Which way was he facing at first?', [
        ['135° = 3 points', '135 ÷ 45 = 3.'],
        ['Undo it: turn 3 points clockwise from NE', ''],
        ['NE → E → SE → S', ''],
      ], 'South'),
      rem('t-rem', 'Remember', [
        ['Corner', 'Angles at a rectangle corner add up to 90°.'],
        ['Units', '"Twice as big": 1 unit and 2 units.'],
        ['Fold', 'The folded angle is copied exactly.'],
        ['Compass', 'Each point is 45°. Undo a turn by going the other way.'],
      ]),
      chk('t-chk', [
        ['Facing N, you turn 3/4 clockwise. Which way do you face?', 'W'],
        ['∠a + ∠b = 48° and ∠b is twice ∠a. Find ∠a.', '16°'],
      ]),
    ],
  },
]

export const C10: AvTeachDeck[] = [
  {
    title: 'Rectangles and squares',
    blurb: 'Their properties, unknown sides and angles, figures made of both, and drawing them on a square grid.',
    slides: [
      ex('rs-props', 'What makes a rectangle, what makes a square', [
        ['A rectangle has 4 right angles and opposite sides equal and parallel.', <Table rows={[['', 'Rectangle', 'Square'], ['4 right angles', '✓', '✓'], ['Opposite sides equal', '✓', '✓'], ['All 4 sides equal', '', '✓'], ['2 pairs of parallel sides', '✓', '✓']]} />],
        ['A square is a rectangle with all 4 sides equal. So every square is a rectangle, but not every rectangle is a square.'],
      ]),
      exWhy('rs-tf', 'True, false or not possible to tell', [
        ['A statement that must hold for *every* square or rectangle is True. One that can never hold is False.', <Side><Tag big="True" small="always" /><Tag big="False" small="never" tone="#ffb4a8" /><Tag big="?" small="sometimes: not possible to tell" tone="#9fd3ff" /></Side>],
        ['If a figure is "not drawn to scale" and no lengths are given, you cannot tell which side is longer just by looking.'],
      ]),
      ex('rs-sides', 'Unknown sides in joined figures', [
        ['A square of side 6 cm sits beside a rectangle 5 cm taller. The rectangle’s height is the square’s side plus 5.', G({ w: 10, h: 11, polys: [{ pts: sq(0, 5, 6, 6), fill: SH }, { pts: sq(6, 0, 4, 11), fill: W }], dims: [{ a: [6, 11], b: [0, 11], text: '6 cm', off: 1 }, { a: [6, 5], b: [6, 0], text: '5 cm', off: 1 }] }, 11)],
        ['Height = 6 + 5 = 11 cm. Squares give you free lengths: every side is the same.'],
      ]),
      ex('rs-angles', 'Unknown angles in a rectangle', [
        ['Lines from one corner split the 90° there. The pieces add up to 90°.', N({ P: { D: [20, 10], A: [20, 0], B: [0, 0], C: [0, 10], E: [20 - 10 / Math.tan(r4(50)), 0], F: [0, 10 - 20 * Math.tan(r4(20))] }, polys: ['ABCD'], segs: ['DE', 'DF'], rights: ['DAB', 'ABC', 'BCD'], arcs: [['ADE', '40°', 2.6], ['EDF', 'x', 3.6], ['FDC', '20°', 5]], size: 14 })],
        ['∠x = 90° − 40° − 20° = 30°.'],
      ]),
      exTrick('rs-grid', 'Drawing a tilted square on a grid', [
        ['Count the move along one side: 3 right and 1 down. For the next side, *swap the numbers and turn*: 1 right and 3 up.', symGrid(8, 7, [], { path: [[1, 4], [4, 5], [5, 2], [2, 1], [1, 4]], size: 13 })],
        ['Make the same moves from each corner. Opposite sides make the same move, so they are equal and parallel.'],
      ]),
      wk('rs-wk', 'Three identical squares', 'ABGH, BCFG and CDEF are 3 identical squares. The perimeter of each square is 36 cm. Find HE.', [
        ['Side of a square = 36 ÷ 4 = 9 cm', ''],
        ['HE goes along 3 sides', ''],
        ['HE = 3 × 9 = 27 cm', ''],
      ], '27 cm'),
      rem('rs-rem', 'Remember', [
        ['Rectangle', '4 right angles, opposite sides equal and parallel.'],
        ['Square', 'A rectangle with 4 equal sides.'],
        ['Angles', 'Pieces at a corner add up to 90°.'],
        ['Grid', 'Next side: swap the moves and turn.'],
      ]),
      chk('rs-chk', [
        ['True or false: a square has 2 pairs of parallel sides.', 'True'],
        ['In rectangle ABCD, ∠BAE = 52°. Find ∠DAE.', '38°'],
      ]),
    ],
  },
]

export const C11: AvTeachDeck[] = [
  {
    title: 'Line symmetry',
    blurb: 'The fold test, lines going down, across or slanting, completing a figure, and counting lines of symmetry.',
    slides: [
      exWhy('y-fold', 'The fold test', [
        ['A line of symmetry is a fold line. Fold along it and the two halves land exactly on top of each other.', G({ w: 12, h: 10.5, polys: [{ pts: [[6, 0], [12, 4.5], [11, 4.5], [11, 10.5], [1, 10.5], [1, 4.5], [0, 4.5]], fill: SH }], segs: [{ a: [6, -0.8], b: [6, 11.3], dash: true }] }, 11)],
        ['Two halves that are the same size are not enough. They must be *mirror images*.'],
      ]),
      ex('y-dirs', 'Down, across or slanting', [
        ['The line can go straight down, straight across, or corner to corner. Test each one.', symGrid(6, 6, [[3, 0], [4, 0], [5, 0], [3, 1], [5, 1], [2, 2], [4, 2], [5, 2], [1, 3], [3, 3], [2, 4], [0, 5]], { lines: [[[6, 0], [0, 6]]], size: 11 })],
        ['Here a down line fails and an across line fails. The slanted line from top right to bottom left works.'],
      ]),
      exTrick('y-point', 'Where does a point land?', [
        ['Count how far a point is from the line, then count the *same distance* on the other side.', <Lines lines={['2 squares left of the line', '→ 2 squares right of the line']} />],
        ['For a slanted line, count squares *diagonally* from the corner to the line, and the same number beyond. Or swap across and down: a point 1 across and 3 down lands 3 across and 1 down.'],
      ]),
      ex('y-complete', 'Completing a figure', [
        ['Reflect one corner at a time, then join the new corners in the same order as the old ones.', symGrid(10, 7, [], { lines: [[[5, -0.5], [5, 7.5]]], path: [[5, 1], [3, 1], [1, 3], [3, 3], [3, 6], [5, 6]], size: 14 })],
        ['Each new corner is the same distance from the dashed line as its partner.'],
      ]),
      ex('y-count', 'Counting lines of symmetry', [
        ['Try all four directions: down, across and both slants.', <Side>{G({ w: 6, h: 6, polys: [{ pts: sq(0, 0, 6, 6), fill: SH }], segs: [{ a: [3, -0.6], b: [3, 6.6], dash: true }, { a: [-0.6, 3], b: [6.6, 3], dash: true }, { a: [0, 0], b: [6, 6], dash: true }, { a: [6, 0], b: [0, 6], dash: true }] }, 8)}{G({ w: 8, h: 5, polys: [{ pts: sq(0, 0, 8, 5), fill: SH }], segs: [{ a: [4, -0.6], b: [4, 5.6], dash: true }, { a: [-0.6, 2.5], b: [8.6, 2.5], dash: true }] }, 10)}</Side>],
        ['A square has 4. A rectangle has only 2: its diagonal is not a fold line, because the corners do not land on each other.'],
      ]),
      exReal('y-real', 'Symmetry in letters', [
        ['A, M, T, U, V, W, Y have a line going down. B, C, D, E, K have a line across. H, I, O, X have both.', <Side><Tag big="A" small="down" /><Tag big="E" small="across" tone="#9fd3ff" /><Tag big="H" small="both" tone="#b7f0a0" /><Tag big="R" small="none" tone="#ffb4a8" /></Side>],
      ]),
      wo('y-wo', 'Equal halves are not enough', ['The diagonal of a rectangle is a line of symmetry: both halves are equal triangles'], ['Fold it: the triangles do not land on each other'], 'Always picture the fold. The halves must match point for point, not just in size.'),
      rem('y-rem', 'Remember', [
        ['Test', 'Fold along the line: halves match exactly.'],
        ['Directions', 'Down, across, or corner to corner.'],
        ['Reflect', 'Same distance on the other side.'],
        ['Count', 'Square 4, rectangle 2.'],
      ]),
      chk('y-chk', [
        ['How many lines of symmetry does the letter X have?', '2'],
        ['A point is 3 squares left of a line going down. Where is its partner?', '3 squares right of the line'],
      ]),
    ],
  },
]

export const C12: AvTeachDeck[] = [
  {
    title: 'Solids and nets',
    blurb: 'Faces, edges and vertices, prisms and pyramids, nets of a cube, opposite faces, and nets of other solids.',
    slides: [
      ex('s-solids', 'Solids we know', [
        ['A *prism* has the same shape all the way through, with two matching ends. A *pyramid* rises from a base to one tip.', <Side>{triPrism(6.5)}{sqPyr(6.5)}{cylinder(5)}{cone(4.4)}</Side>],
        ['Name a prism or pyramid by its end or base: triangular prism, square pyramid. A cylinder and a cone have curved faces.'],
      ]),
      ex('s-count', 'Faces, edges and vertices', [
        ['Faces are the flat surfaces. Edges are where two faces meet. Vertices are the corners.', <Table rows={[['', 'Faces', 'Edges', 'Vertices'], ['Cube', '6', '12', '8'], ['Triangular prism', '5', '9', '6'], ['Square pyramid', '5', '8', '5']]} />],
      ]),
      exWhy('s-net', 'A net is a solid unfolded', [
        ['Cut a box along some edges and lay it flat: that flat shape is a *net*. Folding it back makes the box.', net([[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]], { size: 12 })],
        ['A cube has 11 different nets. Each one has exactly 6 squares, and they fold with no gaps and no overlap.'],
      ]),
      exTrick('s-not', 'Quick ways to spot a non-net', [
        ['A 2 by 2 block of squares can never fold into a cube: the 4 squares meet at one corner and cannot all bend.', net([[0, 0], [1, 0], [0, 1], [1, 1], [2, 1], [3, 1]], { size: 11 })],
        ['A row of 5 squares wraps past itself. And two squares stuck to the same side of a column fold onto the same face.'],
      ]),
      exTrick('s-opp', 'Opposite faces: skip one', [
        ['In a straight row of 3, the two ends are opposite: they have one square between them.', net([[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [2, 2]], { names: ['1', '2', '3', '4', '5', '6'], size: 12 })],
        ['Here 2 and 4 are opposite, 3 and 5 are opposite. The two squares at the ends of a Z shape, 1 and 6, are opposite too.'],
      ]),
      ex('s-others', 'Nets of prisms and pyramids', [
        ['A triangular prism: 3 rectangles in a row, with one triangle on each end, one up and one down.', <Side>{prismNet([['t', 1], ['b', 1]], 3, 0, 9)}{pyrNet([0, 1, 2, 3], [], 8)}</Side>],
        ['A square pyramid: a square with a triangle on every side. Both triangles of a prism on the same side would leave one end open.'],
      ]),
      wk('s-wk', 'Completing a net', 'A cube net is missing one square. Five squares are in a T: a row of 3 on top and 2 more below the middle. Where can the 6th go?', [
        ['A column of 3 already wraps 3 faces', ''],
        ['The row on top gives left and right faces', ''],
        ['One face is still open: the end of the column', ''],
        ['Put it below the column, or beside the top row', 'Any place that folds onto the open face works.'],
      ], 'Any square that folds onto the open face'),
      rem('s-rem', 'Remember', [
        ['Prism', 'Same shape all through. Pyramid: base to a tip.'],
        ['Net', 'The faces laid flat, joined at edges.'],
        ['Not a net', '2 by 2 block, or 5 in a row.'],
        ['Opposite', 'Skip one square in a straight line.'],
      ]),
      chk('s-chk', [
        ['How many faces does a triangular prism have?', '5'],
        ['Net: A / B C D / E F (A above B, E below D). Which face is opposite B?', 'D'],
      ]),
    ],
  },
]

export const C13: AvTeachDeck[] = [
  {
    title: 'Tables, graphs and pie charts',
    blurb: 'Reading tables, bar and line graphs, increases and decreases, and pie charts with fractions.',
    slides: [
      exTrick('tg-table', '"Or more" and "fewer than"', [
        ['Read the words carefully. "2 or more" includes 2. "Fewer than 2" means 0 and 1 only.', <TableFig title="Siblings" rows={[['Siblings', '0', '1', '2', '3', '4'], ['Pupils', '9', '17', '12', '5', '2']]} />],
        ['2 or more: 12 + 5 + 2 = 19 pupils. Fewer than 2: 9 + 17 = 26 pupils.'],
      ]),
      ex('tg-missing', 'Missing numbers in a table', [
        ['A row or column that has a total is a little sum. Total minus the others gives the missing one.', <TableFig rows={[['', 'Library', 'Canteen', 'Total'], ['Boys', '142', '?', '327']]} />],
        ['327 − 142 = 185.'],
      ]),
      ex('tg-bar', 'Bar graphs: read the scale first', [
        ['Check what one gridline is worth before reading a bar. Here each line is 6 books.', <BarG title="Books donated" cats={['4A', '4B', '4C', '4D', '4E']} values={[36, 18, 42, 27, 54]} step={6} max={60} axis="Books" />],
        ['A bar halfway between lines is worth half a step more: 4D is 24 + 3 = 27.'],
      ]),
      exWhy('tg-line', 'Line graphs: the steepest piece', [
        ['A line graph shows how something changes. The steeper a piece of the line, the bigger the change.', <LineG title="Visitors" cats={['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']} values={[1400, 1100, 1600, 900, 1200, 1000]} step={200} max={1800} axis="Visitors" />],
        ['Going down is a decrease, up is an increase. The biggest drop here is March to April: 1600 − 900 = 700.'],
      ]),
      ex('tg-pie', 'A pie chart is one whole', [
        ['The whole circle stands for everything. A right angle is 1/4, a straight line across is 1/2.', <Pie size={9} rights={[0]} slices={[{ v: 2, name: 'Jackfruit' }, { v: 3, name: 'Mango', show: '?' }, { v: 3, name: 'Papaya', show: '3/8' }]} />],
        ['The fractions add up to 1, so a missing one is 1 minus the rest: 1 − 1/4 − 3/8 = 3/8.'],
      ]),
      wk('tg-wk', 'From a part to the total', 'In the pie chart above, 30 pupils chose mango. How many pupils were there altogether?', [
        ['Mango = 3/8', ''],
        ['3 units = 30', ''],
        ['1 unit = 10', ''],
        ['8 units = 80', ''],
      ], '80 pupils'),
      wo('tg-wo', 'Not possible to tell', ['In 4Q, more boys than girls chose football: True'], ['The table shows classes, not boys and girls: Not possible to tell'], 'Only use what the table or graph actually shows. If it does not show it, you cannot tell.'),
      rem('tg-rem', 'Remember', [
        ['Table', '"Or more" includes the number.'],
        ['Bar graph', 'Find the value of one gridline first.'],
        ['Line graph', 'Steepest piece = biggest change.'],
        ['Pie chart', 'The whole is 1. Right angle = 1/4.'],
      ]),
      chk('tg-chk', [
        ['$520 was collected. One class’s sector is a right angle. How much did it collect?', '$130'],
        ['A line goes from 210 in 2024 to 190 in 2025. Is that an increase or a decrease, and by how much?', 'A decrease of 20'],
      ]),
    ],
  },
]

