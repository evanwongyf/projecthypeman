import type { ReactNode } from 'react'
import type { Chapter, Deck } from './decks'
import { Sprite } from './pixel'
import { BondDiagram, NumCard, SpriteRow, rand, shuffle } from './kit'
import { Story, Teach } from './scenes'
import { NumberTrain } from './counting'
import { Quiz } from './comparing'
import { chapter, letsTry, s, section, tool } from './decks-tb'
import { COLOURS, CircleCut, ClaimVote, FigureParts, GridCopy, ShapeAnatomy, ShapeHunt, ShapeSort, ShapeSvg, type Figure, type GridFigure, type ShapeItem, type ShapePicture } from './shapes'
import { CompareNumbers, FloorsPuzzle, Gallery20, GroupTen, LiftPuzzle, MoreFewer, OrderNumbers, OrdinalGallery, Podium, Positions, Rods, TensOnesBuild, Track20, TwoFrames, ordShort, type Person, type PosQ } from './twenty'

/**
 * Primary Mathematics Textbook 1A, chapters 4 to 6: Shapes, Ordinal Numbers
 * and Numbers to 20. Same structure as chapters 1 to 3: an opener, a deck per
 * section, every Let's Try on its own with "try more" questions, and a toolkit.
 */

const row = (children: ReactNode) => <div style={{ display: 'flex', gap: '1em', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>{children}</div>

export const TB_CHAPTERS_2: Chapter[] = [
  chapter(4, 'Shapes', 'pp. 46–63', [
    ['opener', 'Chapter Opener', 'pp. 46–47'],
    ['common', 'Common Shapes', 'pp. 48–49'],
    ['know', 'Getting to Know the Shapes', 'pp. 50–51'],
    ['group', 'Grouping Shapes', 'pp. 52–54'],
    ['halfq', 'Half Circle and Quarter Circle', 'p. 55'],
    ['form', 'Forming Shapes', 'pp. 56–58'],
    ['copy', 'Copying Figures', 'pp. 59–60'],
    ['around', 'Mathematics Around Us', 'p. 61'],
    ['think', 'Thinking Aloud', 'p. 62'],
    ['learnt', 'What Have I Learnt?', 'p. 63'],
  ]),
  chapter(5, 'Ordinal Numbers', 'pp. 64–73', [
    ['opener', 'Chapter Opener', 'pp. 64–65'],
    ['naming', 'Naming Positions', 'pp. 66–69'],
    ['around', 'Mathematics Around Us', 'p. 70'],
    ['think', 'Thinking Aloud', 'pp. 71–72'],
    ['learnt', 'What Have I Learnt?', 'p. 73'],
  ]),
  chapter(6, 'Numbers to 20', 'pp. 74–93', [
    ['opener', 'Chapter Opener', 'pp. 74–75'],
    ['count', 'Counting to 20', 'pp. 76–81'],
    ['compare', 'Comparing and Ordering Numbers', 'pp. 82–89'],
    ['around', 'Mathematics Around Us', 'p. 90'],
    ['think', 'Thinking Aloud', 'p. 91'],
    ['learnt', 'What Have I Learnt?', 'pp. 92–93'],
  ]),
]

const [C4, C5, C6] = TB_CHAPTERS_2

// ===========================================================================
// Chapter 4: Shapes (TB pp. 46–63)
// ===========================================================================

const P = (kind: ShapeItem['kind'], colour: ShapeItem['colour'], big: boolean, rot = 0): ShapeItem => ({ kind, colour, big, rot })

const LIGHTHOUSE: ShapePicture = {
  name: 'lighthouse',
  parts: [
    { kind: 'triangle', x: 36, y: 0, w: 28, h: 14, colour: COLOURS.red },
    { kind: 'square', x: 40, y: 14, w: 20, h: 12, colour: '#9ee8ff' },
    { kind: 'circle', x: 45, y: 16, w: 10, h: 8, colour: COLOURS.yellow },
    { kind: 'rectangle', x: 38, y: 26, w: 24, h: 36, colour: '#f2f2f2' },
    { kind: 'rectangle', x: 38, y: 34, w: 24, h: 6, colour: COLOURS.red },
    { kind: 'rectangle', x: 38, y: 48, w: 24, h: 6, colour: COLOURS.red },
    { kind: 'rectangle', x: 46, y: 54, w: 8, h: 8, colour: '#8a5a32' },
    { kind: 'circle', x: 78, y: 4, w: 12, h: 12, colour: COLOURS.yellow },
  ],
}
const CASTLE: ShapePicture = {
  name: 'castle',
  parts: [
    { kind: 'rectangle', x: 8, y: 20, w: 16, h: 42, colour: '#b9c3d6' },
    { kind: 'rectangle', x: 76, y: 20, w: 16, h: 42, colour: '#b9c3d6' },
    { kind: 'triangle', x: 6, y: 4, w: 20, h: 16, colour: COLOURS.red },
    { kind: 'triangle', x: 74, y: 4, w: 20, h: 16, colour: COLOURS.red },
    { kind: 'rectangle', x: 24, y: 30, w: 52, h: 32, colour: '#cfd6e6' },
    { kind: 'square', x: 11, y: 28, w: 10, h: 10, colour: '#9ee8ff' },
    { kind: 'square', x: 79, y: 28, w: 10, h: 10, colour: '#9ee8ff' },
    { kind: 'circle', x: 45, y: 34, w: 10, h: 10, colour: '#9ee8ff' },
    { kind: 'rectangle', x: 43, y: 46, w: 14, h: 16, colour: '#8a5a32' },
  ],
}
const HOUSE: ShapePicture = {
  name: 'house',
  parts: [
    { kind: 'triangle', x: 20, y: 0, w: 56, h: 26, colour: COLOURS.red },
    { kind: 'square', x: 28, y: 24, w: 40, h: 40, colour: COLOURS.yellow },
    { kind: 'rectangle', x: 43, y: 42, w: 11, h: 22, colour: '#8a5a32' },
    { kind: 'square', x: 32, y: 30, w: 8, h: 8, colour: '#9ee8ff' },
    { kind: 'square', x: 56, y: 30, w: 8, h: 8, colour: '#9ee8ff' },
    { kind: 'circle', x: 44, y: 9, w: 8, h: 8, colour: '#9ee8ff' },
    { kind: 'circle', x: 82, y: 3, w: 12, h: 12, colour: COLOURS.yellow },
  ],
}
const ROCKET: ShapePicture = {
  name: 'rocket',
  parts: [
    { kind: 'triangle', x: 38, y: 0, w: 24, h: 16, colour: COLOURS.red },
    { kind: 'rectangle', x: 38, y: 16, w: 24, h: 38, colour: '#cfd6e6' },
    { kind: 'circle', x: 44, y: 20, w: 12, h: 12, colour: '#9ee8ff' },
    { kind: 'circle', x: 44, y: 36, w: 12, h: 12, colour: '#9ee8ff' },
    { kind: 'triangle', x: 24, y: 40, w: 14, h: 18, colour: COLOURS.blue },
    { kind: 'triangle', x: 62, y: 40, w: 14, h: 18, colour: COLOURS.blue },
    { kind: 'square', x: 44, y: 54, w: 12, h: 10, colour: COLOURS.orange },
  ],
}

const FORMED: Figure[] = [
  {
    name: 'this figure',
    outline: 'M5,70 L35,30 L65,30 L95,70 Z',
    pieces: [
      { d: 'M35,30 L65,30 L65,70 L35,70 Z', kind: 'square', fill: '#a57bc9' },
      { d: 'M5,70 L35,30 L35,70 Z', kind: 'triangle', fill: '#a57bc9' },
      { d: 'M65,30 L95,70 L65,70 Z', kind: 'triangle', fill: '#a57bc9' },
    ],
  },
  {
    name: 'this gem',
    outline: 'M50,15 L65,40 L65,70 L50,95 L35,70 L35,40 Z',
    pieces: [
      { d: 'M35,40 L65,40 L50,15 Z', kind: 'triangle', fill: '#2fa3e0' },
      { d: 'M35,40 L65,40 L65,70 L35,70 Z', kind: 'square', fill: '#2fa3e0' },
      { d: 'M35,70 L65,70 L50,95 Z', kind: 'triangle', fill: '#2fa3e0' },
    ],
  },
  {
    name: 'this figure',
    outline: 'M10,30 L50,30 A40,40 0 0 1 90,70 L10,70 Z',
    pieces: [
      { d: 'M10,30 L50,30 L50,70 L10,70 Z', kind: 'square', fill: '#a57bc9' },
      { d: 'M50,70 L50,30 A40,40 0 0 1 90,70 Z', kind: 'quarter', fill: '#a57bc9' },
    ],
  },
]

const TRIANGLES4: Figure[] = [
  {
    name: 'the diamond',
    outline: 'M10,50 L50,25 L90,50 L50,75 Z',
    pieces: [
      { d: 'M50,50 L10,50 L50,25 Z', kind: 'triangle', fill: '#8cc63f' },
      { d: 'M50,50 L50,25 L90,50 Z', kind: 'triangle', fill: '#8cc63f' },
      { d: 'M50,50 L90,50 L50,75 Z', kind: 'triangle', fill: '#8cc63f' },
      { d: 'M50,50 L50,75 L10,50 Z', kind: 'triangle', fill: '#8cc63f' },
    ],
  },
  {
    name: 'the arrow',
    outline: 'M15,20 L55,20 L80,50 L55,80 L15,80 L40,50 Z',
    pieces: [
      { d: 'M15,20 L55,20 L40,50 Z', kind: 'triangle', fill: '#8cc63f' },
      { d: 'M55,20 L80,50 L40,50 Z', kind: 'triangle', fill: '#8cc63f' },
      { d: 'M40,50 L80,50 L55,80 Z', kind: 'triangle', fill: '#8cc63f' },
      { d: 'M40,50 L55,80 L15,80 Z', kind: 'triangle', fill: '#8cc63f' },
    ],
  },
]

const TWO_SHAPES: Figure[] = [
  {
    name: 'figure (a)',
    outline: 'M15,25 L60,25 A25,25 0 0 1 60,75 L15,75 Z',
    pieces: [
      { d: 'M15,25 L60,25 L60,75 L15,75 Z', kind: 'square', fill: '#2fa3e0' },
      { d: 'M60,25 A25,25 0 0 1 60,75 Z', kind: 'half', fill: '#2fa3e0' },
    ],
  },
  {
    name: 'figure (b)',
    outline: 'M10,50 A40,40 0 0 1 90,50 L50,50 L50,90 A40,40 0 0 1 10,50 Z',
    pieces: [
      { d: 'M10,50 A40,40 0 0 1 90,50 Z', kind: 'half', fill: '#8cc63f' },
      { d: 'M50,50 L10,50 A40,40 0 0 0 50,90 Z', kind: 'quarter', fill: '#8cc63f' },
    ],
  },
  {
    name: 'figure (c)',
    outline: 'M15,15 L45,15 L45,50 L80,50 L80,85 L15,85 Z',
    pieces: [
      { d: 'M15,15 L45,15 L45,85 L15,85 Z', kind: 'rectangle', fill: '#e8423f' },
      { d: 'M45,50 L80,50 L80,85 L45,85 Z', kind: 'square', fill: '#e8423f' },
    ],
  },
  {
    name: 'figure (d)',
    outline: 'M30,10 L85,45 L55,90 L20,80 Z',
    answer: ['triangle'],
    pieces: [
      { d: 'M30,10 L85,45 L55,90 Z', kind: 'triangle', fill: '#d062a8' },
      { d: 'M30,10 L55,90 L20,80 Z', kind: 'triangle', fill: '#d062a8' },
    ],
  },
]

const TOAST: Figure[] = [
  { name: 'cut into 4 squares', pieces: [0, 1, 2, 3].map((k) => ({ d: `M${10 + (k % 2) * 40},${10 + Math.floor(k / 2) * 40} l40,0 l0,40 l-40,0 Z`, kind: 'square' as const, fill: '#e8b06a' })) },
  { name: 'cut into 2 rectangles', pieces: [0, 1].map((k) => ({ d: `M${10 + k * 40},10 L${50 + k * 40},10 L${50 + k * 40},90 L${10 + k * 40},90 Z`, kind: 'rectangle' as const, fill: '#e8b06a' })) },
  { name: 'cut into 2 triangles', pieces: [{ d: 'M10,10 L90,10 L10,90 Z', kind: 'triangle', fill: '#e8b06a' }, { d: 'M90,10 L90,90 L10,90 Z', kind: 'triangle', fill: '#e8b06a' }] },
  { name: 'cut into 4 triangles', pieces: [{ d: 'M10,10 L90,10 L50,50 Z', kind: 'triangle', fill: '#e8b06a' }, { d: 'M90,10 L90,90 L50,50 Z', kind: 'triangle', fill: '#e8b06a' }, { d: 'M90,90 L10,90 L50,50 Z', kind: 'triangle', fill: '#e8b06a' }, { d: 'M10,90 L10,10 L50,50 Z', kind: 'triangle', fill: '#e8b06a' }] },
]

const GRIDS: GridFigure[] = [
  { name: 'triangle', points: [[1, 1], [4, 1], [4, 4]] },
  { name: 'rectangle', points: [[1, 1], [5, 1], [5, 3], [1, 3]] },
  { name: 'L-shape', points: [[1, 1], [2, 1], [2, 3], [4, 3], [4, 4], [1, 4]] },
]
const DOTS: GridFigure[] = [
  { name: 'house', points: [[1, 4], [1, 2], [2, 1], [3, 2], [3, 4]] },
  { name: 'square', points: [[1, 1], [3, 1], [3, 3], [1, 3]] },
  { name: 'arrow', points: [[1, 2], [3, 0], [5, 2], [4, 2], [4, 4], [2, 4], [2, 2]] },
]

const c4: Deck[] = [
  section(C4, 'opener', 'Pancakes, cheese slices and crackers: what shapes can you see?', { scene: 'kitchen', sprites: ['gem', 'dice', 'gem'] }, [
    s('opener', 'Shapes at teatime', 'TB pp. 46–47', () => (
      <Story
        scene="kitchen"
        cast={[{ who: 'jessie', x: 16 }, { who: 'ravi', x: 78, flip: true }]}
        lines={[
          { who: 'jessie', text: 'These pancakes are in the shape of a *circle*.', show: row(<><ShapeSvg kind="circle" colour="#e8b06a" size={4} /><ShapeSvg kind="circle" colour="#e8b06a" size={4} /></>) },
          { who: 'ravi', text: 'The cheese slices are in the shape of a *triangle*.', show: row(<><ShapeSvg kind="triangle" colour="#ffd23f" size={4} /><ShapeSvg kind="triangle" colour="#ffd23f" size={4} rot={180} /></>) },
          { who: 'jessie', text: 'The crackers are in the shape of a *square*. What shapes can you see?', show: <ShapeSvg kind="square" colour="#e0b070" size={5} /> },
        ]}
      />
    )),
  ], 10),
  section(C4, 'common', 'Circle, triangle, square and rectangle in objects around us.', { scene: 'kitchen', sprites: ['gem', 'dice', 'drum'] }, [
    s('common', 'Shapes around us', 'TB pp. 48–49', () => (
      <Teach
        title="Common shapes"
        scene="sky"
        guide={{ who: 'bolt', text: 'Can you find these shapes around you?' }}
        cards={[
          { head: 'circle', body: 'a ring, a round lamp, a drum top', visual: <ShapeSvg kind="circle" colour={COLOURS.blue} size={6} /> },
          { head: 'triangle', body: 'a cheese slice, a road sign', visual: <ShapeSvg kind="triangle" colour={COLOURS.green} size={6} /> },
          { head: 'square', body: 'a cracker, a dice face', visual: <ShapeSvg kind="square" colour={COLOURS.red} size={6} /> },
          { head: 'rectangle', body: 'a microwave, a door', visual: <ShapeSvg kind="rectangle" colour={COLOURS.yellow} size={6} /> },
        ]}
      />
    )),
    s('hunt-more', 'More: find the shapes', 'TB pp. 48–49 · more', () => <ShapeHunt pictures={[HOUSE, ROCKET]} />),
  ]),
  section(C4, 'know', 'A circle is round. Triangles, squares and rectangles: sides and vertices.', { scene: 'sky', sprites: ['gem'] }, [
    s('facts', 'Getting to know the shapes', 'TB pp. 50–51', () => (
      <Teach
        title="Sides and vertices"
        scene="sky"
        guide={{ who: 'pip', text: 'A vertex is a corner. Two or more are vertices!' }}
        cards={[
          { head: 'circle', body: 'A circle is round.', visual: <ShapeSvg kind="circle" colour={COLOURS.red} size={6} /> },
          { head: 'triangle', body: '3 sides and 3 vertices.', visual: <ShapeSvg kind="triangle" colour={COLOURS.yellow} size={6} marks={{ sides: 3, vertices: 3 }} /> },
          { head: 'square', body: '4 equal sides and 4 vertices.', visual: <ShapeSvg kind="square" colour={COLOURS.green} size={6} marks={{ sides: 4, vertices: 4 }} /> },
          { head: 'rectangle', body: '4 sides and 4 vertices.', visual: <ShapeSvg kind="rectangle" colour={COLOURS.blue} size={6} marks={{ sides: 4, vertices: 4 }} /> },
        ]}
      />
    )),
    s('anatomy', 'Count the sides and vertices', 'TB pp. 50–51', () => <ShapeAnatomy />),
  ]),
  section(C4, 'group', 'Group shapes by shape, by size and by colour.', { scene: 'paper', sprites: ['dice'] }, [
    s('by-shape', 'Group by shape', 'TB p. 52', () => <ShapeSort rule="shape" examples={[P('circle', 'blue', true), P('circle', 'yellow', false), P('circle', 'red', true), P('triangle', 'green', false), P('triangle', 'yellow', true), P('triangle', 'purple', false, 20), P('square', 'purple', false, 45), P('square', 'green', true), P('rectangle', 'orange', false), P('rectangle', 'red', true)]} items={[P('square', 'blue', false), P('triangle', 'red', false), P('circle', 'green', false)]} />, ['The shapes already in the groups are the book’s example. Drag the new ones.']),
    s('by-size', 'Group by size', 'TB p. 53', () => <ShapeSort rule="size" examples={[P('square', 'orange', true), P('circle', 'blue', true), P('rectangle', 'red', true), P('circle', 'purple', false), P('square', 'green', false), P('triangle', 'yellow', false)]} items={[P('triangle', 'red', true), P('rectangle', 'blue', false)]} />),
    s('by-colour', 'Group by colour', 'TB p. 54', () => <ShapeSort rule="colour" examples={[P('triangle', 'red', true), P('circle', 'red', true), P('triangle', 'blue', false), P('square', 'blue', true, 45), P('circle', 'yellow', true), P('square', 'yellow', true)]} items={[P('rectangle', 'red', false), P('rectangle', 'blue', true), P('triangle', 'yellow', false)]} />),
  ]),
  section(C4, 'halfq', 'Cut a circle into half circles and quarter circles.', { scene: 'kitchen', sprites: ['drum', 'lemon'] }, [
    s('cut', 'Half circle and quarter circle', 'TB p. 55', () => <CircleCut />, ['Ask the three questions on the page, then check by cutting.']),
    s('quiz', 'How many?', 'TB p. 55', () => (
      <Quiz
        qs={[
          { prompt: 'How many quarter circles are there in one circle?', visual: <ShapeSvg kind="circle" colour={COLOURS.orange} size={7} />, options: [2, 4, 3], answer: 4 },
          { prompt: 'How many half circles are there in one circle?', visual: <ShapeSvg kind="circle" colour={COLOURS.orange} size={7} />, options: [2, 4, 1], answer: 2 },
          { prompt: 'How many quarter circles are there in one half circle?', visual: <ShapeSvg kind="half" colour={COLOURS.purple} size={7} />, options: [1, 2, 4], answer: 2 },
        ]}
      />
    )),
  ]),
  section(C4, 'form', 'Shapes can be cut into pieces and put together to form other shapes.', { scene: 'paper', sprites: ['gem', 'gem'] }, [
    s('formed', 'Forming shapes', 'TB pp. 56–57', () => <FigureParts figures={FORMED} ask="which" />, ['A square and two triangles make the first two figures. The third is a square and a quarter circle.']),
  ]),
  section(C4, 'copy', 'Copy figures onto square grid paper and dot grid paper: mark the vertices, then join them.', { scene: 'paper', sprites: ['paintbrush', 'stamp'] }, [
    s('square-grid', 'Copying onto square grid paper', 'TB p. 59', () => <GridCopy figures={GRIDS} />, ['First mark out the vertices. Then join them. Count the squares from a corner.']),
    s('dot-grid', 'Copying onto dot grid paper', 'TB p. 60', () => <GridCopy figures={DOTS} dots />),
  ]),
  section(C4, 'around', 'A square cracker: how can it be cut?', { scene: 'kitchen', sprites: ['dice', 'dice'] }, [
    s('toast', 'Cutting a cracker', 'TB p. 61', () => <FigureParts figures={TOAST} ask="explore" prompt={<>Zhiwei has a square cracker at snack time. How can the square cracker be cut?</>} />, ['Into squares, rectangles or triangles. Press “next figure” for each way.']),
  ]),
  section(C4, 'think', 'Is a square also a rectangle? What shape was cut out?', { scene: 'class', sprites: ['jessie', 'ravi'] }, [
    s('square-rect', 'Squares and rectangles', 'TB p. 62', () => (
      <ClaimVote
        prompt={<>How is a square similar to a rectangle? How is it different? <b>Is a square also a rectangle?</b></>}
        visual={row(<><ShapeSvg kind="square" colour="#b9d4ff" size={7} /><ShapeSvg kind="rectangle" colour="#cfe6c8" size={9} /></>)}
        claims={[
          { who: 'jessie', text: 'Both have 4 sides and 4 vertices.', right: true },
          { who: 'ravi', text: 'A square is not a rectangle at all.', right: false },
          { who: 'bolt', text: 'A square is a rectangle with 4 equal sides.', right: true },
        ]}
        why="Yes! A square has 4 sides and 4 vertices like a rectangle, and its sides are all equal."
      />
    )),
    s('cut-out', 'One cut', 'TB p. 62', () => <FigureParts ask="which" prompt={<>Arjun makes one cut on a rectangle of paper. <b>What is the shape of the paper that was cut out?</b></>} figures={[{ name: 'the cut-out piece', answer: ['triangle'], pieces: [{ d: 'M10,25 L65,25 L90,50 L90,80 L10,80 Z', kind: 'square', fill: '#ff8a5c' }, { d: 'M65,25 L90,25 L90,50 Z', kind: 'triangle', fill: '#e9ecf3' }] }]} />, ['The grey corner is the piece that was cut out: a triangle.']),
  ]),
  section(C4, 'learnt', 'Shapes, sides and vertices, half and quarter circles, grouping: a summary and a quick review.', { scene: 'space', sprites: ['trophy', 'heart'] }, [
    s('learnt', 'What Have I Learnt?', 'TB p. 63', () => (
      <Teach
        title="What have I learnt?"
        scene="sky"
        guide={{ who: 'bolt', text: 'Group by shape, size or colour!' }}
        cards={[
          { head: 'triangle', body: '3 sides, 3 vertices', visual: <ShapeSvg kind="triangle" colour={COLOURS.yellow} size={4.5} /> },
          { head: 'square, rectangle', body: '4 sides, 4 vertices', visual: row(<><ShapeSvg kind="square" colour={COLOURS.green} size={4} /><ShapeSvg kind="rectangle" colour={COLOURS.blue} size={4.5} /></>) },
          { head: 'circle pieces', body: 'half circle, quarter circle', visual: row(<><ShapeSvg kind="half" colour={COLOURS.red} size={4} /><ShapeSvg kind="quarter" colour={COLOURS.purple} size={4} /></>) },
        ]}
      />
    )),
    s('review', 'Review', 'TB p. 63 · review', () => (
      <Quiz
        title="review"
        qs={[
          { prompt: 'What shape is this?', visual: <ShapeSvg kind="triangle" colour={COLOURS.green} size={7} rot={25} />, options: ['square', 'triangle', 'circle'], answer: 'triangle' },
          { prompt: 'How many vertices does a rectangle have?', visual: <ShapeSvg kind="rectangle" colour={COLOURS.yellow} size={8} />, options: [3, 4, 0], answer: 4 },
          { prompt: 'What shape is this?', visual: <ShapeSvg kind="quarter" colour={COLOURS.orange} size={7} />, options: ['half circle', 'quarter circle', 'triangle'], answer: 'quarter circle' },
          { prompt: 'Which shape has 4 equal sides?', visual: row(<><ShapeSvg kind="square" colour={COLOURS.red} size={4} /><ShapeSvg kind="rectangle" colour={COLOURS.blue} size={5} /></>), options: ['square', 'rectangle'], answer: 'square' },
        ]}
      />
    )),
  ]),
]

const c4Tries: Deck[] = [
  letsTry(C4, 1, 'common', '49', 'What shapes can you see?', { scene: 'park', sprites: ['dice'] },
    [s('a', 'Let’s Try 1(a): lighthouse', 'TB p. 49', () => <ShapeHunt pictures={[LIGHTHOUSE]} />), s('b', 'Let’s Try 1(b): castle', 'TB p. 49', () => <ShapeHunt pictures={[CASTLE]} />)],
    [s('m1', 'a house', 'more', () => <ShapeHunt pictures={[HOUSE]} />), s('m2', 'a rocket', 'more', () => <ShapeHunt pictures={[ROCKET]} />)]),
  letsTry(C4, 2, 'group', '52', 'Group by shape', { scene: 'paper', sprites: ['gem'] },
    [s('a', 'Let’s Try 2', 'TB p. 52', () => <ShapeSort rule="shape" items={[P('square', 'red', true, 45), P('triangle', 'green', true, 15), P('rectangle', 'blue', true, 90), P('circle', 'purple', true)]} />)],
    [s('m1', 'more shapes', 'more', () => <ShapeSort rule="shape" random />)]),
  letsTry(C4, 3, 'group', '53', 'Group by size', { scene: 'paper', sprites: ['gem'] },
    [s('a', 'Let’s Try 3', 'TB p. 53', () => <ShapeSort rule="size" items={[P('square', 'purple', false), P('circle', 'red', false), P('triangle', 'blue', true, 160), P('circle', 'green', true)]} />)],
    [s('m1', 'more shapes', 'more', () => <ShapeSort rule="size" random />)]),
  letsTry(C4, 4, 'group', '54', 'Group by colour', { scene: 'paper', sprites: ['gem'] },
    [s('a', 'Let’s Try 4', 'TB p. 54', () => <ShapeSort rule="colour" items={[P('square', 'yellow', true, 45), P('rectangle', 'red', true, 90), P('triangle', 'blue', true)]} />)],
    [s('m1', 'more shapes', 'more', () => <ShapeSort rule="colour" random />)]),
  letsTry(C4, 5, 'form', '57', 'Four triangles', { scene: 'paper', sprites: ['gem', 'gem'] },
    [s('a', 'Let’s Try 5', 'TB p. 57', () => <FigureParts figures={TRIANGLES4} ask="count" />, ['These 4 triangles are the same size. Show how each figure is formed: press “show the pieces”.'])],
    [s('m1', 'which shapes?', 'more', () => <FigureParts figures={FORMED} ask="which" />)]),
  letsTry(C4, 6, 'form', '58', 'Which two shapes?', { scene: 'paper', sprites: ['gem', 'gem'] },
    [s('a', 'Let’s Try 6', 'TB p. 58', () => <FigureParts figures={TWO_SHAPES} ask="which" />, ['Press “next figure” for (b), (c) and (d).'])],
    [s('m1', 'cracker pieces', 'more', () => <FigureParts figures={TOAST} ask="which" />)]),
]

const c4Tools: Deck[] = [
  tool(C4, 'shapehunt', 'Shape hunt', 'Tap the shapes in four pictures.', 'common', 'park', ['dice'], () => <ShapeHunt pictures={[LIGHTHOUSE, CASTLE, HOUSE, ROCKET]} />),
  tool(C4, 'anatomy', 'Sides and vertices', 'Count the sides and vertices of each shape.', 'know', 'sky', ['heart'], () => <ShapeAnatomy />),
  tool(C4, 'sortshape', 'Sort by shape', 'Random shapes to group by shape.', 'group', 'paper', ['dice'], () => <ShapeSort rule="shape" random />),
  tool(C4, 'sortsize', 'Sort by size', 'Random shapes to group by size.', 'group', 'paper', ['dice'], () => <ShapeSort rule="size" random />),
  tool(C4, 'sortcolour', 'Sort by colour', 'Random shapes to group by colour.', 'group', 'paper', ['dice'], () => <ShapeSort rule="colour" random />),
  tool(C4, 'cut', 'Cut a circle', 'Whole, halves and quarters.', 'halfq', 'kitchen', ['drum'], () => <CircleCut />),
  tool(C4, 'figures', 'Forming shapes', 'Every figure from the chapter: pull apart and name the pieces.', 'form', 'paper', ['heart'], () => <FigureParts figures={[...FORMED, ...TWO_SHAPES, ...TRIANGLES4]} ask="which" />),
  tool(C4, 'grid', 'Copy on a grid', 'Square grid and dot grid figures to copy.', 'copy', 'paper', ['paintbrush'], () => <GridCopy figures={[...GRIDS, ...DOTS]} />),
]

// ===========================================================================
// Chapter 5: Ordinal Numbers (TB pp. 64–73)
// ===========================================================================

const kid = (name: string, k: number): Person => {
  const girls = ['Nora', 'Grace', 'Nurul', 'Aisha', 'Yuna', 'Clara', 'Priya', 'Dina', 'Mrs Goh']
  const hair = ['#4a2c1a', '#1d1d1d', '#8a5a2a', '#2b1a10']
  const shirt = ['#3d7be0', '#e8423f', '#4fc35a', '#a565f0', '#ff9a2e', '#2fa3e0']
  return girls.includes(name) ? { sprite: 'jessie', name, pal: { H: hair[k % 4], B: shirt[k % 6] } } : { sprite: 'ravi', name, pal: { K: hair[(k + 1) % 4], W: shirt[(k + 2) % 6] } }
}
const people = (names: string[]) => names.map(kid)
const animal = (sprite: Person['sprite'], name: string): Person => ({ sprite, name })

const RACE = [animal('panda', 'panda'), animal('dog', 'dog'), animal('owl', 'owl'), animal('pig', 'pig'), animal('snail', 'snail')]
const QUEUE = people(['Nora', 'Owen', 'Grace', 'Nurul', 'Aisha', 'Zhiwei', 'Arjun', 'Yuna', 'Faris'])
const ROW = [animal('sheep', 'sheep'), animal('owl', 'owl'), animal('panda', 'panda'), animal('chick', 'chick'), animal('dog', 'dog'), animal('pig', 'pig'), animal('snail', 'snail')]
const FOOD = [animal('lemon', 'lemon'), animal('starfruit', 'starfruit'), animal('grapes', 'bunch of grapes'), animal('plum', 'plum'), animal('pretzel', 'pretzel'), animal('dumpling', 'dumpling')]
const TICKETS = people(['Zhiwei', 'Arjun', 'Owen', 'Aisha', 'Nora'])

const tap = (ask: string, answer: number, from: PosQ['from']): PosQ => ({ ask, answer, kind: 'tap', from })
const pos = (ask: string, index: number, from: PosQ['from']): PosQ => ({ ask, answer: index, kind: 'pos', from })

/** Random position questions for the toolkit. */
function randomQs(items: Person[]): PosQ[] {
  return shuffle([...Array(items.length).keys()])
    .slice(0, 4)
    .map((i, k) => {
      const side = k % 2 ? 'right' : 'left'
      const n = side === 'left' ? i + 1 : items.length - i
      return k < 2 ? tap(`What is ${ordShort(n)} from the ${side}?`, n, side) : pos(`What is the position of the ${items[i].name} from the ${side}?`, i, side)
    })
}

const c5: Deck[] = [
  section(C5, 'opener', 'First, second, third… tenth. Ordinal numbers tell us about order and position.', { scene: 'park', sprites: ['jessie', 'ravi', 'jessie'] }, [
    s('gallery', '1st to 10th', 'TB pp. 64–65', () => <OrdinalGallery people={people(['Clara', 'Owen', 'Nurul', 'Arjun', 'Aisha', 'Faris', 'Nora', 'Sam', 'Yuna', 'Leo'])} />, ['Turn around and stand in line: say each position aloud.']),
  ], 10),
  section(C5, 'naming', 'A race, a queue, and things in a row: positions from the front, from the left and from the right.', { scene: 'field', sprites: ['panda', 'owl', 'snail'] }, [
    s('race', 'The animal race', 'TB pp. 66–67', () => <Positions items={RACE} front="left" frontLabel="finish" scene="field" title={<>There are 5 animals in a race. The panda is first.</>} questions={[tap('Which animal is third?', 3, 'front'), pos('In which position is the pig?', 3, 'front'), tap('Which animal is fifth?', 5, 'front')]} />, ['The panda is first. The owl is third. The snail is fifth.'], ['In which position is the pig?']),
    s('left-right', 'From the left, from the right', 'TB pp. 68–69', () => <Positions items={ROW} front="left" scene="sky" title={<>Count from the <b>left</b> or from the <b>right</b>.</>} questions={[tap('Which animal is 3rd from the left?', 3, 'left'), tap('Which animal is 2nd from the right?', 2, 'right'), tap('Which animal is 5th from the left?', 5, 'left'), tap('Which animal is 6th from the right?', 6, 'right'), pos('What is the position of the chick from the left?', 3, 'left')]} />, ['The panda is 3rd from the left. The pig is 2nd from the right. The dog is 5th from the left. The owl is 6th from the right.']),
  ]),
  section(C5, 'around', 'On the prize steps the top 3 winners stand 2nd, 1st, 3rd.', { scene: 'park', sprites: ['trophy', 'ravi'] }, [
    s('podium', 'The prize steps', 'TB p. 70', () => <Podium stand="prize steps" people={[kid('Arjun', 1), kid('Nurul', 2), kid('Owen', 3)]} />, undefined, ['Why do the children stand in this order: 2nd, 1st, 3rd?', 'What are the positions of the runners-up?']),
  ]),
  section(C5, 'think', 'A queue where Nora leaves, and the floors puzzle.', { scene: 'sky', sprites: ['heart', 'heart'] }, [
    s('tickets', 'The carousel queue', 'TB p. 71', () => <Positions items={TICKETS} front="right" frontLabel="carousel" scene="park" title={<>5 children are waiting in line for a ride on the carousel.</>} questions={[pos('What is the position of Zhiwei?', 0, 'front'), pos('What is the position of Arjun?', 1, 'front')]} leave={{ name: 'Nora', questions: [pos('After Nora leaves, what is Zhiwei’s position?', 0, 'front'), pos('And Arjun’s?', 1, 'front')] }} />, ['Nora gets on the carousel and leaves the queue. Everyone moves up one place.']),
    s('floors', 'Which floor do they live on?', 'TB p. 72', () => (
      <FloorsPuzzle
        decor={{ 3: <Sprite name="heart" size={1.2} />, 6: <Sprite name="cactus" size={1.3} /> }}
        residents={[
          { name: 'Clara', clue: 'I live on the 2nd floor.', floor: 2, face: kid('Clara', 0) },
          { name: 'Priya', clue: 'I have a heart-shaped light on the wall of my balcony.', floor: 3, face: kid('Priya', 1) },
          { name: 'Dina', clue: 'I have a cactus on my balcony.', floor: 6, face: kid('Dina', 2) },
          { name: 'Leo', clue: 'I live two floors above Clara.', floor: 4, face: kid('Leo', 3) },
          { name: 'Mrs Goh', clue: 'I need to go down 4 floors from my home to visit Leo.', floor: 8, face: kid('Mrs Goh', 4) },
          { name: 'Mr Rahman', clue: 'I live on the highest floor.', floor: 10, face: kid('Mr Rahman', 5) },
          { name: 'Sam', clue: 'I live one floor below Mrs Goh and one floor above Dina.', floor: 7, face: kid('Sam', 6) },
        ]}
      />
    ), ['Start with Clara (2nd), then Leo (2 above Clara), Mrs Goh (4 above Leo), Sam and Dina.']),
  ]),
  section(C5, 'learnt', 'Ordinal numbers, from the left and from the right: a summary and a quick review.', { scene: 'space', sprites: ['trophy', 'heart'] }, [
    s('learnt', 'What Have I Learnt?', 'TB p. 73', () => (
      <Teach
        title="What have I learnt?"
        scene="sky"
        guide={{ who: 'pip', text: 'Always check: from the left or from the right?' }}
        cards={[
          { head: '1st to 10th', body: 'Ordinal numbers tell us about order and position.', visual: row([1, 2, 3].map((n) => <span key={n} className="lx-plate-count">{ordShort(n)}</span>)) },
          { head: 'from the left', body: 'The panda is 4th from the left.', visual: <SpriteRow name="panda" n={4} size={1.8} /> },
          { head: 'from the right', body: 'The dog is 3rd from the right.', visual: <SpriteRow name="dog" n={3} size={1.8} /> },
        ]}
      />
    )),
    s('review', 'Review', 'TB p. 73 · review', () => (
      <Quiz
        title="review"
        qs={[
          { prompt: 'Which comes after 3rd?', visual: <span className="lx-plate-count">3rd</span>, options: ['2nd', '4th', '5th'], answer: '4th' },
          { prompt: 'The owl is in which position from the left?', visual: row(<><Sprite name="dog" size={2.6} /><Sprite name="chick" size={2.6} /><Sprite name="owl" size={2.6} /><Sprite name="pig" size={2.6} /></>), options: ['2nd', '3rd', '4th'], answer: '3rd' },
          { prompt: 'Which word means 8th?', visual: <span className="lx-plate-count">8th</span>, options: ['eighth', 'eight', 'eighteen'], answer: 'eighth' },
        ]}
      />
    )),
  ]),
]

const c5Tries: Deck[] = [
  letsTry(C5, 1, 'naming', '66', 'The popsicle queue', { scene: 'park', sprites: ['jessie', 'ravi', 'jessie'] },
    [s('a', 'Let’s Try 1', 'TB pp. 66–67', () => <Positions items={QUEUE} front="right" frontLabel="popsicle cart" scene="park" title={<>The children are queuing to buy a popsicle.</>} questions={[pos('(a) In which position is Zhiwei?', 5, 'front'), pos('(b) In which position is Aisha?', 4, 'front'), tap('(c) Who is in the eighth position?', 8, 'front')]} />)],
    [s('m1', 'the race', 'more', () => <Positions items={RACE} front="left" frontLabel="finish" scene="field" title={<>The animal race.</>} questions={[pos('In which position is the snail?', 4, 'front'), tap('Who is second?', 2, 'front'), pos('In which position is the owl?', 2, 'front')]} />)]),
  letsTry(C5, 2, 'naming', '68', 'From the left, from the right', { scene: 'kitchen', sprites: ['lemon', 'starfruit', 'dumpling'] },
    [s('a', 'Let’s Try 2', 'TB p. 68', () => <Positions items={FOOD} front="left" scene="kitchen" title={<>Food on the table.</>} questions={[tap('(a) What is 4th from the left?', 4, 'left'), tap('(b) What is 5th from the right?', 5, 'right'), pos('What is the position of the dumpling from the right?', 5, 'right'), pos('What is its position from the left?', 5, 'left')]} />)],
    [s('m1', 'animals in a row', 'more', () => <Positions items={ROW} front="left" scene="sky" title={<>Animals in a row.</>} questions={[tap('What is 1st from the right?', 1, 'right'), pos('What is the position of the panda from the right?', 2, 'right'), tap('What is 7th from the left?', 7, 'left')]} />)]),
]

const c5Tools: Deck[] = [
  tool(C5, 'gallery', '1st to 10th', 'Name each position in a line of 10.', 'opener', 'park', ['jessie', 'ravi'], () => <OrdinalGallery people={people(['Clara', 'Owen', 'Nurul', 'Arjun', 'Aisha', 'Faris', 'Nora', 'Sam', 'Yuna', 'Leo'])} />),
  tool(C5, 'race', 'Positions: animals', 'Random questions about animals in a row. Press R for new ones.', 'naming', 'sky', ['panda', 'owl'], () => <Positions items={ROW} front="left" scene="sky" title={<>Count from the left or the right.</>} questions={randomQs(ROW)} />),
  tool(C5, 'veg', 'Positions: food', 'Random questions about food in a row. Press R for new ones.', 'naming', 'kitchen', ['lemon', 'dumpling'], () => <Positions items={FOOD} front="left" scene="kitchen" title={<>Count from the left or the right.</>} questions={randomQs(FOOD)} />),
  tool(C5, 'queue', 'Positions: a queue', 'The popsicle queue with random questions.', 'naming', 'park', ['ravi', 'jessie'], () => <Positions items={QUEUE} front="right" frontLabel="popsicle cart" scene="park" title={<>Count from the front of the queue.</>} questions={shuffle([...Array(QUEUE.length).keys()]).slice(0, 4).map((i) => pos(`In which position is ${QUEUE[i].name}?`, i, 'front'))} />),
  tool(C5, 'floors', 'Floors puzzle', 'Which floor do they live on?', 'think', 'sky', ['heart'], () => (
    <FloorsPuzzle
      decor={{ 3: <Sprite name="heart" size={1.2} />, 6: <Sprite name="cactus" size={1.3} /> }}
      residents={[
        { name: 'Clara', clue: 'I live on the 2nd floor.', floor: 2, face: kid('Clara', 0) },
        { name: 'Leo', clue: 'I live two floors above Clara.', floor: 4, face: kid('Leo', 3) },
        { name: 'Mrs Goh', clue: 'I go down 4 floors to visit Leo.', floor: 8, face: kid('Mrs Goh', 4) },
        { name: 'Mr Rahman', clue: 'I live on the highest floor.', floor: 10, face: kid('Mr Rahman', 5) },
      ]}
    />
  )),
]

// ===========================================================================
// Chapter 6: Numbers to 20 (TB pp. 74–93)
// ===========================================================================

const GEM = (c: string, d: string) => ({ C: c, b: d })
const BLUE = GEM('#4ec9ff', '#1f8fd0')
const ORANGE = GEM('#ffb04d', '#d07a1a')
const GREEN = GEM('#7be07b', '#2e8a3c')
const PINK = GEM('#ff9ccf', '#d0508a')
const RED_DICE = { W: '#ffb3b3' }

const train20 = () => {
  const up = Math.random() < 0.5
  const start = up ? rand(1, 15) : rand(6, 20)
  const seq = [...Array(5)].map((_, i) => (up ? start + i : start - i))
  return <NumberTrain look="caterpillar" seq={seq} hidden={[1 + rand(0, 1), 4]} />
}

const c6: Deck[] = [
  section(C6, 'opener', '14 dumplings: 10 and 4 make 14. 10 lemons here and 1 more there.', { scene: 'market', sprites: ['dumpling', 'dumpling', 'lemon'] }, [
    s('buns', 'At the food stall', 'TB pp. 74–75', () => (
      <Story
        scene="market"
        cast={[{ who: 'ravi', x: 16 }, { who: 'jessie', x: 78, flip: true }]}
        lines={[
          { who: 'ravi', text: 'There are *14* dumplings. *10* and *4* make *14*.', show: <TwoFrames n={14} size={2} /> },
          { who: 'jessie', text: 'There are *10* lemons here and *1* more lemon there. What can we count?', show: row(<><SpriteRow name="lemon" n={10} size={1.6} gap={0.15} /><Sprite name="lemon" size={1.6} /></>) },
        ]}
      />
    )),
    s('count', 'Count the dumplings', 'TB p. 74', () => <GroupTen sprite="dumpling" n={14} />),
  ], 10),
  section(C6, 'count', 'Numbers 11 to 20 as 10 and some more, counting on and back, and making a group of 10.', { scene: 'sky', sprites: ['acorn', 'whistle', 'gem'] }, [
    s('gallery', '11 to 20', 'TB pp. 76–77', () => <Gallery20 />, ['10 and 3 make 13: 1 ten 3 ones. Read the numeral and the word.']),
    s('build', 'Show it on two ten-frames', 'TB pp. 76–77 · more', () => <TensOnesBuild />),
    s('track', 'Count on and back to 20', 'TB p. 78', () => <Track20 />, ['1 more than 10 is 11. 1 less than 18 is 17.'], ['What is 1 more than 15?', 'What is 1 less than 20?']),
    s('tarts', 'Make a group of 10 and count on', 'TB p. 80', () => <GroupTen sprite="acorn" n={13} />, ['10, 11, 12, 13. There are 13 acorns.']),
    s('cakes', '10 in a pack', 'TB p. 81', () => <GroupTen sprite="whistle" n={15} pack="10 whistles" />, ['10 and 5 make 15. 10 + 5 = 15.']),
  ]),
  section(C6, 'compare', 'How many more, how many fewer; greater and smaller; greatest and smallest; putting numbers in order.', { scene: 'toyshop', sprites: ['gem', 'gem', 'gem'] }, [
    s('bags', 'Count and compare: 1 more', 'TB p. 82', () => <MoreFewer a={{ sprite: 'hat', n: 3 }} b={{ sprite: 'sock', n: 4 }} />, ['There is 1 more sock than hats. There is 1 fewer hat than socks.']),
    s('cubes', 'Count and compare: 3 more', 'TB p. 83', () => <MoreFewer a={{ sprite: 'gem', n: 12, pal: BLUE }} b={{ sprite: 'gem', n: 9, pal: ORANGE }} names={['blue gems', 'orange gems']} />),
    s('egg-tarts', 'Count and compare: sets', 'TB p. 84', () => <MoreFewer a={{ sprite: 'plum', n: 3 }} b={{ sprite: 'plum', n: 6 }} names={['plums in Set A', 'plums in Set B']} />),
    s('greater', 'Which number is greater?', 'TB p. 85', () => <CompareNumbers a={13} b={16} rel="greater" />, ['16 is greater than 13: both have 1 ten; 6 ones is more than 3 ones.']),
    s('smaller', 'Which number is smaller?', 'TB p. 85', () => <CompareNumbers a={15} b={12} rel="smaller" />),
    s('cupcake-sets', 'The greatest and the smallest', 'TB p. 86', () => <OrderNumbers sets={[{ sprite: 'acorn', n: 8 }, { sprite: 'acorn', n: 11 }, { sprite: 'acorn', n: 4 }]} labels={['X', 'Y', 'Z']} />, ['Set Y has the greatest number. Set Z has the smallest number.']),
    s('6-8-13', 'Greatest and smallest numbers', 'TB p. 87', () => <OrderNumbers numbers={[6, 8, 13]} />),
    s('6-5-8', 'Arrange in order', 'TB p. 88', () => <OrderNumbers numbers={[6, 5, 8]} begin="smallest" />),
  ]),
  section(C6, 'around', 'The tram: how many places to sit? More than 10 people? More than 20?', { scene: 'park', sprites: ['tram', 'ravi'] }, [
    s('bus', 'The tram', 'TB p. 90', () => (
      <Story
        scene="park"
        cast={[{ who: 'jessie', x: 16 }, { who: 'ravi', x: 78, flip: true }]}
        lines={[
          { who: 'jessie', text: 'Look at the tram from the top. How many places are there to sit?', show: <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 2.4em)', gap: '0.4em' }}>{[...Array(24)].map((_, i) => <Sprite key={i} name="seat" size={2} />)}</div> },
          { who: 'jessie', text: 'Can this tram take *more than 10* people?', show: <div style={{ display: 'grid', gap: '0.4em' }}>{[10, 10, 4].map((k, r) => <div key={r} style={{ display: 'flex', gap: '0.3em', alignItems: 'center' }}>{[...Array(k)].map((_, i) => <Sprite key={i} name="seat" size={1.8} />)}<b style={{ marginLeft: '0.6em', fontSize: '1.4em' }}>{r === 0 ? 10 : ''}</b></div>)}</div> },
          { who: 'ravi', text: 'Can it take *more than 20* people? Make groups of 10 and count on!', show: <div style={{ display: 'grid', gap: '0.4em' }}>{[10, 10, 4].map((k, r) => <div key={r} style={{ display: 'flex', gap: '0.3em', alignItems: 'center' }}>{[...Array(k)].map((_, i) => <Sprite key={i} name="seat" size={1.8} />)}<b style={{ marginLeft: '0.6em', fontSize: '1.4em' }}>{[10, 20, 24][r]}</b></div>)}</div> },
          { who: 'ravi', text: 'Look around you. Do you see things where the numbers are from *11 to 20*?', show: row(<>{[11, 12, 13, 14, 15, 16, 17, 18, 19, 20].map((n) => <NumCard key={n} n={n} size={3} />)}</>) },
        ]}
      />
    ), ['Our tram has 24 places to sit. Count by making groups of 10.']),
  ]),
  section(C6, 'think', 'Up and down the climbing tower: which level was Faris on?', { scene: 'park', sprites: ['ravi', 'heart'] }, [
    s('lift', 'The climbing tower', 'TB p. 91', () => (
      <LiftPuzzle
        start={13}
        moves={[4, -9]}
        unit="level"
        mover="climber"
        prompt={<>Faris is on Level {13} of the climbing tower. He climbs up 4 levels, then down 9 levels, then slides down to Level 1. <b>Which level was he on just before he slid down to Level 1?</b></>}
      />
    ), ['13 → up 4 → 17 → down 9 → 8. Then down the slide to Level 1.']),
  ]),
  section(C6, 'learnt', 'Counting to 20, making a group of 10, comparing and ordering: a summary and a quick review.', { scene: 'space', sprites: ['trophy', 'heart'] }, [
    s('learnt', 'What Have I Learnt?', 'TB pp. 92–93', () => (
      <Teach
        title="What have I learnt?"
        scene="sky"
        guide={{ who: 'bolt', text: 'Make a group of 10 first!' }}
        cards={[
          { head: 'count to 20', body: '16 is 1 ten 6 ones: sixteen.', visual: <Rods n={16} /> },
          { head: 'group of 10', body: '10 + 2 = 12 whistles.', visual: <BondDiagram a={10} b={2} whole={12} size={0.85} /> },
          { head: 'compare', body: '8 fewer yellow than purple: 10 and 18.', visual: row(<><Rods n={10} colour="#ffd23f" /><Rods n={18} colour="#a565f0" /></>) },
          { head: 'order', body: '19, 15, 10, 7 or 7, 10, 15, 19', visual: row([7, 10, 15, 19].map((n) => <NumCard key={n} n={n} size={3.2} />)) },
        ]}
      />
    )),
    s('review', 'Review', 'TB pp. 92–93 · review', () => (
      <Quiz
        title="review"
        qs={[
          { prompt: '10 and 6 make…', visual: <TwoFrames n={16} size={1.8} />, options: [15, 16, 17], answer: 16 },
          { prompt: 'Which word is 12?', visual: <NumCard n={12} size={6} />, options: ['twenty', 'twelve', 'eleven'], answer: 'twelve' },
          { prompt: 'Which is the greatest?', visual: row([14, 19, 11].map((n) => <NumCard key={n} n={n} size={5} />)), options: [14, 19, 11], answer: 19 },
          { prompt: '1 less than 17 is…', visual: <NumCard n={17} size={6} />, options: [16, 18, 15], answer: 16 },
        ]}
      />
    )),
  ]),
]

const c6Tries: Deck[] = [
  letsTry(C6, 1, 'count', '79', 'Missing numbers', { scene: 'garden', sprites: ['bolt', 'heart'] },
    [s('a', 'Let’s Try 1(a)', 'TB p. 79', () => <NumberTrain look="caterpillar" seq={[9, 10, 11, 12, 13, 14]} hidden={[1, 2, 4]} />), s('b', 'Let’s Try 1(b)', 'TB p. 79', () => <NumberTrain look="caterpillar" seq={[15, 16, 17, 18, 19]} hidden={[1, 4]} />)],
    [s('m1', 'count on', 'more', () => <NumberTrain look="caterpillar" seq={[11, 12, 13, 14, 15, 16]} hidden={[2, 3, 5]} />)]),
  letsTry(C6, 2, 'count', '79', 'Counting back', { scene: 'garden', sprites: ['pip', 'heart'] },
    [s('a', 'Let’s Try 2(a)', 'TB p. 79', () => <NumberTrain look="caterpillar" seq={[20, 19, 18, 17, 16]} hidden={[0, 3]} />), s('b', 'Let’s Try 2(b)', 'TB p. 79', () => <NumberTrain look="caterpillar" seq={[15, 14, 13, 12, 11]} hidden={[1, 2, 4]} />)],
    [s('m1', 'count back', 'more', () => <NumberTrain look="caterpillar" seq={[18, 17, 16, 15, 14, 13]} hidden={[1, 3, 5]} />)]),
  letsTry(C6, 3, 'count', '80', 'How many lemons?', { scene: 'kitchen', sprites: ['lemon', 'lemon'] },
    [s('a', 'Let’s Try 3', 'TB p. 80', () => <GroupTen sprite="lemon" n={14} />)],
    [s('m1', 'acorns', 'more', () => <GroupTen sprite="acorn" n={18} />, undefined, undefined, 'garden'), s('m2', 'gems', 'more', () => <GroupTen sprite="gem" n={12} />, undefined, undefined, 'night')]),
  letsTry(C6, 4, 'count', '81', 'How many whistles?', { scene: 'class', sprites: ['whistle', 'whistle'] },
    [s('a', 'Let’s Try 4', 'TB p. 81', () => <GroupTen sprite="whistle" n={17} pack="10 whistles" />, ['10 + 7 = 17.'])],
    [s('m1', 'plums', 'more', () => <GroupTen sprite="plum" n={13} pack="10 plums" />)]),
  letsTry(C6, 5, 'compare', '82', 'Boys and hats', { scene: 'class', sprites: ['ravi', 'hat'] },
    [s('a', 'Let’s Try 5', 'TB p. 82', () => <MoreFewer a={{ sprite: 'ravi', n: 5 }} b={{ sprite: 'hat', n: 7 }} names={['boys', 'hats']} />)],
    [s('m1', 'dogs and socks', 'more', () => <MoreFewer a={{ sprite: 'dog', n: 9 }} b={{ sprite: 'sock', n: 6 }} />, undefined, undefined, 'park')]),
  letsTry(C6, 6, 'compare', '83', 'Green and pink gems', { scene: 'toyshop', sprites: ['gem', 'gem'] },
    [s('a', 'Let’s Try 6', 'TB p. 83', () => <MoreFewer a={{ sprite: 'gem', n: 17, pal: GREEN }} b={{ sprite: 'gem', n: 12, pal: PINK }} names={['green gems', 'pink gems']} />)],
    [s('m1', 'more sets', 'more', () => <MoreFewer random />)]),
  letsTry(C6, 7, 'compare', '84', 'Dice', { scene: 'toyshop', sprites: ['dice', 'dice'] },
    [s('a', 'Let’s Try 7', 'TB p. 84', () => <MoreFewer a={{ sprite: 'dice', n: 12 }} b={{ sprite: 'dice', n: 7, pal: RED_DICE }} names={['dice in Set C', 'dice in Set D']} />)],
    [s('m1', 'jellies and popsicles', 'more', () => <MoreFewer a={{ sprite: 'jelly', n: 8 }} b={{ sprite: 'popsicle', n: 15 }} />)]),
  letsTry(C6, 8, 'compare', '85', 'Greater or smaller?', { scene: 'paper', sprites: ['gem', 'gem'] },
    [s('a', 'Let’s Try 8(a)', 'TB p. 85', () => <CompareNumbers a={18} b={11} rel="smaller" />), s('b', 'Let’s Try 8(b)', 'TB p. 85', () => <CompareNumbers a={14} b={17} rel="greater" />)],
    [s('m1', 'more numbers', 'more', () => <CompareNumbers random />)]),
  letsTry(C6, 9, 'compare', '86', 'Marble sets', { scene: 'toyshop', sprites: ['marble', 'marble'] },
    [s('a', 'Let’s Try 9', 'TB p. 86', () => <OrderNumbers sets={[{ sprite: 'marble', n: 6 }, { sprite: 'marble', n: 7 }, { sprite: 'marble', n: 13 }, { sprite: 'marble', n: 3 }]} labels={['W', 'X', 'Y', 'Z']} />)],
    [s('m1', 'piles of hats', 'more', () => <OrderNumbers sets={[{ sprite: 'hat', n: 15 }, { sprite: 'hat', n: 9 }, { sprite: 'hat', n: 18 }]} labels={['A', 'B', 'C']} />, undefined, undefined, 'toyshop')]),
  letsTry(C6, 10, 'compare', '87', 'Greatest and smallest', { scene: 'toyshop', sprites: ['gem'] },
    [s('a', 'Let’s Try 10', 'TB p. 87', () => <OrderNumbers numbers={[11, 14, 15]} />)],
    [s('m1', 'more numbers', 'more', () => <OrderNumbers numbers={[17, 12, 20]} />)]),
  letsTry(C6, 11, 'compare', '88', 'Order: begin with the greatest', { scene: 'toyshop', sprites: ['gem'] },
    [s('a', 'Let’s Try 11', 'TB p. 88', () => <OrderNumbers numbers={[10, 19, 12]} begin="greatest" />)],
    [s('m1', 'more numbers', 'more', () => <OrderNumbers numbers={[16, 8, 13]} begin="greatest" />)]),
  letsTry(C6, 12, 'compare', '89', 'Order: begin with the smallest', { scene: 'toyshop', sprites: ['gem'] },
    [s('a', 'Let’s Try 12', 'TB p. 89', () => <OrderNumbers numbers={[9, 20, 11, 15]} begin="smallest" />)],
    [s('m1', 'more numbers', 'more', () => <OrderNumbers numbers={[14, 6, 19, 10]} begin="smallest" />)]),
  letsTry(C6, 13, 'compare', '89', 'Arrange quickly', { scene: 'toyshop', sprites: ['gem'] },
    [s('a', 'Let’s Try 13', 'TB p. 89', () => <OrderNumbers numbers={[9, 20, 12, 17]} begin="greatest" />, ['How do you arrange these numbers from the greatest to the smallest quickly?'])],
    [s('m1', 'more numbers', 'more', () => <OrderNumbers random begin="greatest" />)]),
]

const c6Tools: Deck[] = [
  tool(C6, 'gallery20', '11 to 20', 'Each number as 10 and some more, with words.', 'count', 'sky', ['heart'], () => <Gallery20 />),
  tool(C6, 'tensones', 'Two ten-frames', 'Build any number from 11 to 20.', 'count', 'paper', ['counterRed'], () => <TensOnesBuild targets={shuffle([11, 12, 13, 14, 15, 16, 17, 18, 19, 20])} />),
  tool(C6, 'track20', 'Number track to 20', '1 more, 1 less, hide numbers.', 'count', 'sky', ['pip'], () => <Track20 />),
  tool(C6, 'train20', 'Number caterpillar to 20', 'Random missing numbers to 20. Press R for a new caterpillar.', 'count', 'garden', ['bolt'], train20),
  tool(C6, 'group10', 'Group of 10', 'Random things to group in 10 and count on.', 'count', 'kitchen', ['acorn', 'dumpling'], () => <GroupTen random />),
  tool(C6, 'morefewer', 'How many more?', 'Random sets to compare.', 'compare', 'class', ['gem', 'hat'], () => <MoreFewer random />),
  tool(C6, 'compare20', 'Greater or smaller', 'Random numbers 10 to 20 with ten rods.', 'compare', 'paper', ['gem'], () => <CompareNumbers random />),
  tool(C6, 'order20', 'Order numbers', 'Random numbers: greatest, smallest, then in order.', 'compare', 'toyshop', ['heart'], () => <OrderNumbers random />),
]

export const TB_DECKS_2: Deck[] = [...c4, ...c4Tries, ...c4Tools, ...c5, ...c5Tries, ...c5Tools, ...c6, ...c6Tries, ...c6Tools]
