import { chk, ex, exReal, exTrick, exWhy, rem, wk, wo } from '../teach'
import type { AvTeachDeck } from './build'
import { BarG, type Pt } from './fig'
import { G3, clock, corners, gridAngles, lineGrid } from './figs-p3'
import { Lines } from './vis'

/** P3 teaching decks for chapters 9 to 11: angles, perpendicular and parallel lines, bar graphs. */

const W = 'none'
const angle = (a: Pt, o: Pt, b: Pt, size = 13) => G3({ w: 8, h: 6, segs: [{ a: o, b: a }, { a: o, b }], arcs: [{ at: o, a, b, r: 1 }] }, size)

export const C9: AvTeachDeck[] = [
  {
    title: 'Angles and turns',
    blurb: 'What an angle is, naming angles, comparing with a right angle, angles in figures, and turns on a clock.',
    slides: [
      exWhy('an-turn', 'An angle is an amount of turn', [
        ['Two straight lines meeting at a point make an angle. Open a book a little, then wider: the *turn* between the covers is the angle.', angle([1, 1], [1, 5], [7, 5])],
        ['Longer arms do not make a bigger angle. Only how wide it opens counts.'],
        ['A curved line or a circle has no angle: there is no corner where two straight lines meet.'],
      ]),
      exTrick('an-corner', 'Test with a paper corner', [
        ['Fold a piece of paper twice to make a square corner. That is a *right angle*.', angle([1, 0.5], [1, 5.5], [7, 5.5])],
        ['Hold it in the angle. If the angle hides inside the corner it is smaller. If it pokes out, it is greater.'],
        ['On a square grid, lines along the grid lines meet at right angles.'],
      ]),
      ex('an-name', 'Naming an angle with 3 letters', [
        ['Name the angle at K as ∠JKL or ∠LKJ: one letter from each arm, with the corner letter in the *middle*.', G3({ w: 14, h: 7, segs: [{ a: [1, 0], b: [4, 7] }, { a: [4, 7], b: [14, 3] }], arcs: [{ at: [4, 7], a: [1, 0], b: [14, 3], r: 1.2 }], pts: [{ at: [1, 0], name: 'J', dot: true }, { at: [4, 7], name: 'K', dot: true }, { at: [14, 3], name: 'L', dot: true }] }, 17)],
        ['∠KJL would be the angle at J: a different corner altogether.'],
      ]),
      ex('an-figure', 'Angles inside a figure', [
        ['Every corner of a figure has an angle inside it, including a corner that points *inwards*. An inward corner is always greater than a right angle.', gridAngles(9, 6, [[0, 0], [3, 0], [4, 2], [8, 2], [6, 6], [0, 6]], [], 18)],
        ['Count corners one by one and tick each so none is counted twice.'],
      ]),
      exWhy('an-clock', 'Right angles on a clock', [
        ['The minute hand turns a full circle in 60 minutes. A right angle is a quarter of that: 15 minutes, or 3 numbers on the face.', clock(0, 15, 15, false)],
        ['Half turn = 2 right angles = 6 numbers. Full turn = 4 right angles.'],
        ['From 1 to 7 is 6 numbers: 2 right angles.'],
      ]),
      exReal('an-robot', 'Turning to face something', [
        ['A robot facing the whiteboard turns 1 right angle clockwise, then 3 more: 4 right angles is a full turn, so it faces the whiteboard again.'],
        ['A half turn always makes you face the opposite way.'],
      ]),
      wk('an-wk', 'Counting angles after a cut', 'A corner is cut off a square card. How many angles does the card have now, and how many are right angles?', [
        ['The square had 4 corners', ''],
        ['The cut removes 1 corner and makes 2 new ones: 4 − 1 + 2 = 5', ''],
        ['The 3 uncut corners are still right angles', ''],
      ], '5 angles, 3 right angles', (() => { const poly: Pt[] = [[0, 0], [4, 0], [6, 2], [6, 6], [0, 6]]; return G3({ w: 6, h: 6, grid: true, polys: [{ pts: poly, fill: W }], ...corners(poly) }, 17) })()),
      wo('an-wo', 'Corner letter on the end', ['The angle at K is ∠KJL'], ['The angle at K is ∠JKL'], 'The middle letter is always the corner.'),
      rem('an-rem', 'Remember', [
        ['Right angle', 'A square corner: a quarter turn.'],
        ['Name', 'Corner letter in the middle.'],
        ['Clock', '3 numbers = 1 right angle = 15 min.'],
      ]),
      chk('an-chk', [
        ['How many right angles are in a half turn?', '2'],
        ['The minute hand moves from 2 to 5. How many right angles?', '1'],
      ]),
    ],
  },
]

export const C10: AvTeachDeck[] = [
  {
    title: 'Perpendicular and parallel lines',
    blurb: 'Perpendicular lines meet at right angles; parallel lines never meet. Spotting them on a grid and drawing them.',
    slides: [
      exWhy('pl-perp', 'Perpendicular: meeting at a right angle', [
        ['Two lines are *perpendicular* when they meet or cross at a right angle. We write AB ⊥ CD.', lineGrid(6, 5, [[[0, 3], [6, 3], 'A', 'B'], [[3, 0], [3, 5], 'C', 'D']], { size: 14 })],
        ['When perpendicular lines cross, they make 4 right angles.'],
        ['Crossing is not enough: two lines that cross at a slant are not perpendicular.'],
      ]),
      exWhy('pl-par', 'Parallel: always the same distance apart', [
        ['Two lines are *parallel* when they stay the same distance apart, so they never meet, however long they are drawn. We write AB // CD.', lineGrid(8, 4, [[[0, 1], [8, 1], 'A', 'B'], [[0, 3], [8, 3], 'C', 'D']], { size: 16 })],
        ['Railway tracks are parallel. Lines that only "do not meet yet" but come closer are not.'],
      ]),
      exTrick('pl-steps', 'Slanted lines: count the steps', [
        ['On a grid, describe a slanted line by its steps: JK goes 2 right and 1 up.', lineGrid(10, 6, [[[1, 4], [5, 2], 'J', 'K'], [[2, 6], [8, 3], 'M', '']], { size: 17 })],
        ['A parallel line takes the *same* steps: 2 right, 1 up, from any starting point.'],
        ['A perpendicular line *swaps* the numbers and turns one round: 1 left, 2 up (or 1 right, 2 down).'],
      ]),
      ex('pl-figure', 'Parallel and perpendicular sides of a figure', [
        ['In this figure the sides going straight across are parallel to each other, and so are the upright sides. Every across side meets an upright side at a right angle.', G3({ w: 6, h: 6, grid: true, polys: [{ pts: [[1, 1], [5, 1], [5, 3], [3, 3], [3, 5], [1, 5]], fill: W }], pts: [{ at: [1, 1], name: 'A' }, { at: [5, 1], name: 'B' }, { at: [5, 3], name: 'C' }, { at: [3, 3], name: 'D', dx: 0.6, dy: 0.6 }, { at: [3, 5], name: 'E' }, { at: [1, 5], name: 'F' }] }, 18)],
        ['AB // CD // EF and BC // DE // FA.'],
      ]),
      exReal('pl-real', 'Roads on a map', [
        ['Two streets that run side by side the same distance apart are parallel. A street that crosses them squarely is perpendicular to both.'],
        ['A slanted road that crosses them is neither.'],
      ]),
      wk('pl-wk', 'Drawing a parallel line', 'Draw a line through M parallel to JK. JK goes 2 squares right and 1 square up.', [
        ['Start at M', ''],
        ['Count 2 right and 1 up: mark a dot', ''],
        ['Do it again, then join the dots with a ruler', 'The more dots, the straighter the line.'],
      ], 'The line through M going 2 right, 1 up each step', lineGrid(10, 6, [[[1, 4], [5, 2], 'J', 'K']], { marks: [[[2, 6], 'M']], size: 17 })),
      wo('pl-wo', '"They do not meet, so they are parallel"', ['KL and MN do not touch, so KL // MN'], ['KL and MN get closer: 3 squares apart, then 1', 'not parallel'], 'Parallel lines must stay the same distance apart all the way along.'),
      rem('pl-rem', 'Remember', [
        ['⊥', 'Meet at a right angle.'],
        ['//', 'Same distance apart, never meet.'],
        ['Grid', 'Parallel: same steps. Perpendicular: swap and turn round.'],
      ]),
      chk('pl-chk', [
        ['Two perpendicular lines cross. How many right angles are there?', '4'],
        ['A line goes 3 right and 1 down. What steps does a perpendicular line take?', '1 right and 3 up'],
      ]),
    ],
  },
]

export const C11: AvTeachDeck[] = [
  {
    title: 'Bar graphs',
    blurb: 'Reading the scale, reading bars between lines, comparing bars, and solving problems from a graph.',
    slides: [
      exWhy('bg-scale', 'Read the scale first', [
        ['Before reading any bar, find what each line on the scale stands for. Here the lines go 0, 20, 40, 60: each line is 20.', <BarG title="Visitors to a library" cats={['Mon', 'Tue', 'Wed', 'Thu']} values={[60, 80, 40, 100]} step={20} max={100} axis="Number of visitors" />],
        ['The title and the axis labels tell you what is being counted.'],
      ]),
      exTrick('bg-half', 'Between two lines? Take half a step', [
        ['A bar ending halfway between 60 and 80 is 60 + half of 20 = 70.', <BarG horizontal title="Pupils in each CCA" cats={['Robotics', 'Chess', 'Football', 'Art Club']} values={[80, 40, 100, 70]} step={20} max={120} axis="Number of pupils" />],
        ['Slide a ruler across from the end of the bar to the scale so your eye does not drift.'],
      ]),
      ex('bg-compare', 'Comparing and combining bars', [
        ['"How many more?" Take the shorter bar from the longer. "Altogether?" Add the bars.', <Lines lines={['Leo 55, Huda 30', '55 − 30 = 25 more']} hi={1} />],
        ['"Twice as many as Block 101 (150)": look for the bar at 2 × 150 = 300.'],
      ]),
      ex('bg-two', 'Two bars for each group', [
        ['A key tells you which bar is which. Read both bars of a group before comparing.', <BarG title="Pupils at sports day" cats={['Red', 'Blue', 'Green', 'Yellow']} values={[12, 16, 10, 14]} values2={[14, 9, 18, 11]} legend={['Boys', 'Girls']} step={2} max={20} axis="Number of pupils" />],
        ['Blue: 16 boys and 9 girls, 7 more boys.'],
      ]),
      wk('bg-wk', 'A missing bar', 'A shop sold 185 cups in 4 days: Mon 45, Tue 30, Thu 60. How many on Wednesday? Draw the bar.', [
        ['45 + 30 + 60 = 135', ''],
        ['185 − 135 = 50', ''],
        ['Draw the Wednesday bar up to 50', 'Halfway between 40 and 60 if the lines go up in 20s.'],
      ], '50 cups'),
      exReal('bg-limit', 'What a graph cannot tell you', [
        ['A graph of drinks sold each day shows the day’s total only. It cannot say whether more were sold in the morning or the afternoon.'],
        ['When the graph has no information, the answer is "not possible to tell".'],
      ]),
      wo('bg-wo', 'Counting lines instead of reading values', ['The bar reaches the 4th line, so 4'], ['Each line is 20, so the 4th line is 80'], 'A line is only worth 1 when the scale goes up in 1s.'),
      rem('bg-rem', 'Remember', [
        ['Scale', 'Find what one line stands for.'],
        ['Halfway', 'Add half a step.'],
        ['Key', 'Tells which bar is which.'],
      ]),
      chk('bg-chk', [
        ['Each line is 50. A bar ends halfway between 250 and 300. What is it?', '275'],
        ['Each curry puff is $2 and 60 were sold. How much money?', '$120'],
      ]),
    ],
  },
]
