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

const WASHER: ShapePicture = {
  name: 'washing machine',
  parts: [
    { kind: 'square', x: 22, y: 4, w: 56, h: 56, colour: '#cfd6e6' },
    { kind: 'rectangle', x: 26, y: 8, w: 48, h: 8, colour: '#9aa3b5' },
    { kind: 'circle', x: 64, y: 9, w: 6, h: 6, colour: '#1d2238' },
    { kind: 'circle', x: 33, y: 20, w: 34, h: 34, colour: '#9aa3b5' },
    { kind: 'circle', x: 39, y: 26, w: 22, h: 22, colour: '#6fb6e8' },
  ],
}
const CABINET: ShapePicture = {
  name: 'cabinet',
  parts: [
    { kind: 'rectangle', x: 14, y: 2, w: 72, h: 60, colour: '#f2f2f2' },
    { kind: 'square', x: 18, y: 6, w: 30, h: 30, colour: '#dfe3ec' },
    { kind: 'square', x: 52, y: 6, w: 30, h: 30, colour: '#dfe3ec' },
    { kind: 'triangle', x: 21, y: 9, w: 24, h: 24, colour: COLOURS.purple },
    { kind: 'triangle', x: 55, y: 9, w: 24, h: 24, colour: COLOURS.purple, rot: 180 },
    { kind: 'rectangle', x: 18, y: 40, w: 64, h: 18, colour: '#dfe3ec' },
    { kind: 'circle', x: 46, y: 46, w: 7, h: 7, colour: '#1d2238' },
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
const ROBOT: ShapePicture = {
  name: 'robot',
  parts: [
    { kind: 'triangle', x: 45, y: 0, w: 10, h: 8, colour: COLOURS.red },
    { kind: 'square', x: 36, y: 7, w: 28, h: 28, colour: COLOURS.blue },
    { kind: 'circle', x: 40, y: 13, w: 8, h: 8, colour: '#fff' },
    { kind: 'circle', x: 52, y: 13, w: 8, h: 8, colour: '#fff' },
    { kind: 'rectangle', x: 42, y: 26, w: 16, h: 4, colour: '#1d2238' },
    { kind: 'rectangle', x: 30, y: 36, w: 40, h: 22, colour: '#cfd6e6' },
    { kind: 'half', x: 42, y: 40, w: 16, h: 12, colour: COLOURS.yellow },
    { kind: 'square', x: 34, y: 58, w: 8, h: 6, colour: '#1d2238' },
    { kind: 'square', x: 58, y: 58, w: 8, h: 6, colour: '#1d2238' },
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
  section(C4, 'opener', 'Cookies, sandwiches and waffles: what shapes can you see?', { scene: 'kitchen', sprites: ['biscuit', 'sandwich', 'biscuit'] }, [
    s('opener', 'Shapes at teatime', 'TB pp. 46–47', () => (
      <Story
        scene="kitchen"
        cast={[{ who: 'jessie', x: 16 }, { who: 'ravi', x: 78, flip: true }]}
        lines={[
          { who: 'jessie', text: 'These cookies are in the shape of a *circle*.', show: row(<><ShapeSvg kind="circle" colour="#d9a05b" size={4} /><ShapeSvg kind="circle" colour="#d9a05b" size={4} /></>) },
          { who: 'ravi', text: 'The sandwiches are in the shape of a *triangle*.', show: row(<><ShapeSvg kind="triangle" colour="#f5deb3" size={4} /><ShapeSvg kind="triangle" colour="#f5deb3" size={4} rot={180} /></>) },
          { who: 'jessie', text: 'The waffles are in the shape of a *square*. What shapes can you see?', show: <ShapeSvg kind="square" colour="#e8a85a" size={5} /> },
        ]}
      />
    )),
  ], 10),
  section(C4, 'common', 'Circle, triangle, square and rectangle in objects around us.', { scene: 'kitchen', sprites: ['biscuit', 'book', 'sandwich'] }, [
    s('common', 'Shapes around us', 'TB pp. 48–49', () => (
      <Teach
        title="Common shapes"
        scene="sky"
        guide={{ who: 'bolt', text: 'Can you find these shapes around you?' }}
        cards={[
          { head: 'circle', body: 'a clock, a cookie, a wheel', visual: <ShapeSvg kind="circle" colour={COLOURS.blue} size={6} /> },
          { head: 'triangle', body: 'a sandwich, a road sign', visual: <ShapeSvg kind="triangle" colour={COLOURS.green} size={6} /> },
          { head: 'square', body: 'a waffle, a photo frame', visual: <ShapeSvg kind="square" colour={COLOURS.red} size={6} /> },
          { head: 'rectangle', body: 'a microwave, a door', visual: <ShapeSvg kind="rectangle" colour={COLOURS.yellow} size={6} /> },
        ]}
      />
    )),
    s('hunt-more', 'More: find the shapes', 'TB pp. 48–49 · more', () => <ShapeHunt pictures={[HOUSE, ROBOT]} />),
  ]),
  section(C4, 'know', 'A circle is round. Triangles, squares and rectangles: sides and vertices.', { scene: 'sky', sprites: ['star'] }, [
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
  section(C4, 'group', 'Group shapes by shape, by size and by colour.', { scene: 'paper', sprites: ['block'] }, [
    s('by-shape', 'Group by shape', 'TB p. 52', () => <ShapeSort rule="shape" examples={[P('circle', 'blue', true), P('circle', 'yellow', false), P('circle', 'red', true), P('triangle', 'green', false), P('triangle', 'yellow', true), P('triangle', 'purple', false, 20), P('square', 'purple', false, 45), P('square', 'green', true), P('rectangle', 'orange', false), P('rectangle', 'red', true)]} items={[P('square', 'blue', false), P('triangle', 'red', false), P('circle', 'green', false)]} />, ['The shapes already in the groups are the book’s example. Drag the new ones.']),
    s('by-size', 'Group by size', 'TB p. 53', () => <ShapeSort rule="size" examples={[P('square', 'orange', true), P('circle', 'blue', true), P('rectangle', 'red', true), P('circle', 'purple', false), P('square', 'green', false), P('triangle', 'yellow', false)]} items={[P('triangle', 'red', true), P('rectangle', 'blue', false)]} />),
    s('by-colour', 'Group by colour', 'TB p. 54', () => <ShapeSort rule="colour" examples={[P('triangle', 'red', true), P('circle', 'red', true), P('triangle', 'blue', false), P('square', 'blue', true, 45), P('circle', 'yellow', true), P('square', 'yellow', true)]} items={[P('rectangle', 'red', false), P('rectangle', 'blue', true), P('triangle', 'yellow', false)]} />),
  ]),
  section(C4, 'halfq', 'Cut a circle into half circles and quarter circles.', { scene: 'kitchen', sprites: ['donut', 'tart'] }, [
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
  section(C4, 'form', 'Shapes can be cut into pieces and put together to form other shapes.', { scene: 'paper', sprites: ['star', 'star'] }, [
    s('formed', 'Forming shapes', 'TB pp. 56–57', () => <FigureParts figures={FORMED} ask="which" />, ['A square and two triangles make the first two figures. The third is a square and a quarter circle.']),
  ]),
  section(C4, 'copy', 'Copy figures onto square grid paper and dot grid paper: mark the vertices, then join them.', { scene: 'paper', sprites: ['pencil', 'book'] }, [
    s('square-grid', 'Copying onto square grid paper', 'TB p. 59', () => <GridCopy figures={GRIDS} />, ['First mark out the vertices. Then join them. Count the squares from a corner.']),
    s('dot-grid', 'Copying onto dot grid paper', 'TB p. 60', () => <GridCopy figures={DOTS} dots />),
  ]),
  section(C4, 'around', 'Kaya toast: how can the square toast be cut?', { scene: 'kitchen', sprites: ['sandwich', 'sandwich'] }, [
    s('toast', 'Cutting kaya toast', 'TB p. 61', () => <FigureParts figures={TOAST} ask="explore" prompt={<>Jiahao ordered kaya toast for breakfast. How can the square toast be cut?</>} />, ['Into squares, rectangles or triangles. Press “next figure” for each way.']),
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
    s('cut-out', 'One cut', 'TB p. 62', () => <FigureParts ask="which" prompt={<>Raju makes one cut on a rectangle of paper. <b>What is the shape of the paper that was cut out?</b></>} figures={[{ name: 'the cut-out piece', answer: ['triangle'], pieces: [{ d: 'M10,25 L65,25 L90,50 L90,80 L10,80 Z', kind: 'square', fill: '#ff8a5c' }, { d: 'M65,25 L90,25 L90,50 Z', kind: 'triangle', fill: '#e9ecf3' }] }]} />, ['The grey corner is the piece that was cut out: a triangle.']),
  ]),
  section(C4, 'learnt', 'Shapes, sides and vertices, half and quarter circles, grouping: a summary and a quick review.', { scene: 'space', sprites: ['trophy', 'star'] }, [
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
  letsTry(C4, 1, 'common', '49', 'What shapes can you see?', { scene: 'kitchen', sprites: ['block'] },
    [s('a', 'Let’s Try 1(a): washing machine', 'TB p. 49', () => <ShapeHunt pictures={[WASHER]} />), s('b', 'Let’s Try 1(b): cabinet', 'TB p. 49', () => <ShapeHunt pictures={[CABINET]} />)],
    [s('m1', 'a house', 'more', () => <ShapeHunt pictures={[HOUSE]} />), s('m2', 'a robot', 'more', () => <ShapeHunt pictures={[ROBOT]} />)]),
  letsTry(C4, 2, 'group', '52', 'Group by shape', { scene: 'paper', sprites: ['star'] },
    [s('a', 'Let’s Try 2', 'TB p. 52', () => <ShapeSort rule="shape" items={[P('square', 'red', true, 45), P('triangle', 'green', true, 15), P('rectangle', 'blue', true, 90), P('circle', 'purple', true)]} />)],
    [s('m1', 'more shapes', 'more', () => <ShapeSort rule="shape" random />)]),
  letsTry(C4, 3, 'group', '53', 'Group by size', { scene: 'paper', sprites: ['star'] },
    [s('a', 'Let’s Try 3', 'TB p. 53', () => <ShapeSort rule="size" items={[P('square', 'purple', false), P('circle', 'red', false), P('triangle', 'blue', true, 160), P('circle', 'green', true)]} />)],
    [s('m1', 'more shapes', 'more', () => <ShapeSort rule="size" random />)]),
  letsTry(C4, 4, 'group', '54', 'Group by colour', { scene: 'paper', sprites: ['star'] },
    [s('a', 'Let’s Try 4', 'TB p. 54', () => <ShapeSort rule="colour" items={[P('square', 'yellow', true, 45), P('rectangle', 'red', true, 90), P('triangle', 'blue', true)]} />)],
    [s('m1', 'more shapes', 'more', () => <ShapeSort rule="colour" random />)]),
  letsTry(C4, 5, 'form', '57', 'Four triangles', { scene: 'paper', sprites: ['star', 'star'] },
    [s('a', 'Let’s Try 5', 'TB p. 57', () => <FigureParts figures={TRIANGLES4} ask="count" />, ['These 4 triangles are the same size. Show how each figure is formed: press “show the pieces”.'])],
    [s('m1', 'which shapes?', 'more', () => <FigureParts figures={FORMED} ask="which" />)]),
  letsTry(C4, 6, 'form', '58', 'Which two shapes?', { scene: 'paper', sprites: ['star', 'star'] },
    [s('a', 'Let’s Try 6', 'TB p. 58', () => <FigureParts figures={TWO_SHAPES} ask="which" />, ['Press “next figure” for (b), (c) and (d).'])],
    [s('m1', 'toast pieces', 'more', () => <FigureParts figures={TOAST} ask="which" />)]),
]

const c4Tools: Deck[] = [
  tool(C4, 'shapehunt', 'Shape hunt', 'Tap the shapes in four pictures.', 'common', 'kitchen', ['block'], () => <ShapeHunt pictures={[WASHER, CABINET, HOUSE, ROBOT]} />),
  tool(C4, 'anatomy', 'Sides and vertices', 'Count the sides and vertices of each shape.', 'know', 'sky', ['star'], () => <ShapeAnatomy />),
  tool(C4, 'sortshape', 'Sort by shape', 'Random shapes to group by shape.', 'group', 'paper', ['block'], () => <ShapeSort rule="shape" random />),
  tool(C4, 'sortsize', 'Sort by size', 'Random shapes to group by size.', 'group', 'paper', ['block'], () => <ShapeSort rule="size" random />),
  tool(C4, 'sortcolour', 'Sort by colour', 'Random shapes to group by colour.', 'group', 'paper', ['block'], () => <ShapeSort rule="colour" random />),
  tool(C4, 'cut', 'Cut a circle', 'Whole, halves and quarters.', 'halfq', 'kitchen', ['donut'], () => <CircleCut />),
  tool(C4, 'figures', 'Forming shapes', 'Every figure from the chapter: pull apart and name the pieces.', 'form', 'paper', ['star'], () => <FigureParts figures={[...FORMED, ...TWO_SHAPES, ...TRIANGLES4]} ask="which" />),
  tool(C4, 'grid', 'Copy on a grid', 'Square grid and dot grid figures to copy.', 'copy', 'paper', ['pencil'], () => <GridCopy figures={[...GRIDS, ...DOTS]} />),
]

// ===========================================================================
// Chapter 5: Ordinal Numbers (TB pp. 64–73)
// ===========================================================================

const kid = (name: string, k: number): Person => {
  const girls = ['Anna', 'Wendy', 'Siti', 'Leila', 'Xinyi', 'Mary', 'Neila', 'Firah', 'Mrs Tan']
  const hair = ['#4a2c1a', '#1d1d1d', '#8a5a2a', '#2b1a10']
  const shirt = ['#3d7be0', '#e8423f', '#4fc35a', '#a565f0', '#ff9a2e', '#2fa3e0']
  return girls.includes(name) ? { sprite: 'jessie', name, pal: { H: hair[k % 4], B: shirt[k % 6] } } : { sprite: 'ravi', name, pal: { K: hair[(k + 1) % 4], W: shirt[(k + 2) % 6] } }
}
const people = (names: string[]) => names.map(kid)
const animal = (sprite: Person['sprite'], name: string): Person => ({ sprite, name })

const RACE = [animal('lion', 'lion'), animal('croc', 'crocodile'), animal('giraffe', 'giraffe'), animal('elephant', 'elephant'), animal('hippo', 'hippo')]
const QUEUE = people(['Anna', 'Ken', 'Wendy', 'Siti', 'Leila', 'Jiahao', 'Raju', 'Xinyi', 'Hassan'])
const ROW = [animal('elephant', 'elephant'), animal('skunk', 'skunk'), animal('tiger', 'tiger'), animal('zebra', 'zebra'), animal('fox', 'fox'), animal('deer', 'deer'), animal('giraffe', 'giraffe')]
const VEG = [animal('pumpkin', 'pumpkin'), animal('tomato', 'tomato'), animal('carrot', 'carrot'), animal('mushroom', 'mushroom'), animal('chilli', 'red chilli'), animal('corn', 'corn')]
const TICKETS = people(['Jiahao', 'Raju', 'Ken', 'Leila', 'Anna'])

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
    s('gallery', '1st to 10th', 'TB pp. 64–65', () => <OrdinalGallery people={people(['Mary', 'Ken', 'Siti', 'Raju', 'Leila', 'Hassan', 'Anna', 'Tim', 'Xinyi', 'Jay'])} />, ['Turn around and stand in line: say each position aloud.']),
  ], 10),
  section(C5, 'naming', 'A race, a queue, and things in a row: positions from the front, from the left and from the right.', { scene: 'field', sprites: ['lion', 'croc', 'giraffe'] }, [
    s('race', 'The animal race', 'TB pp. 66–67', () => <Positions items={RACE} front="left" frontLabel="finish" scene="field" title={<>There are 5 animals in a race. The lion is first.</>} questions={[tap('Which animal is third?', 3, 'front'), pos('In which position is the elephant?', 3, 'front'), tap('Which animal is fifth?', 5, 'front')]} />, ['The lion is first. The giraffe is third. The hippo is fifth.'], ['In which position is the elephant?']),
    s('left-right', 'From the left, from the right', 'TB pp. 68–69', () => <Positions items={ROW} front="left" scene="sky" title={<>Count from the <b>left</b> or from the <b>right</b>.</>} questions={[tap('Which animal is 3rd from the left?', 3, 'left'), tap('Which animal is 2nd from the right?', 2, 'right'), tap('Which animal is 5th from the left?', 5, 'left'), tap('Which animal is 6th from the right?', 6, 'right'), pos('What is the position of the zebra from the left?', 3, 'left')]} />, ['The tiger is 3rd from the left. The deer is 2nd from the right. The fox is 5th from the left. The skunk is 6th from the right.']),
  ]),
  section(C5, 'around', 'On the podium the top 3 winners stand 2nd, 1st, 3rd.', { scene: 'park', sprites: ['trophy', 'ravi'] }, [
    s('podium', 'The podium', 'TB p. 70', () => <Podium people={[kid('Raju', 1), kid('Siti', 2), kid('Ken', 3)]} />, undefined, ['Why do the children stand in this order: 2nd, 1st, 3rd?', 'What are the positions of the runners-up?']),
  ]),
  section(C5, 'think', 'A queue where Anna leaves, and the floors puzzle.', { scene: 'sky', sprites: ['block', 'block'] }, [
    s('tickets', 'Buying tickets', 'TB p. 71', () => <Positions items={TICKETS} front="right" frontLabel="tickets" scene="park" title={<>5 children are queuing to buy tickets for a show.</>} questions={[pos('What is the position of Jiahao?', 0, 'front'), pos('What is the position of Raju?', 1, 'front')]} leave={{ name: 'Anna', questions: [pos('After Anna leaves, what is Jiahao’s position?', 0, 'front'), pos('And Raju’s?', 1, 'front')] }} />, ['Anna leaves after buying her ticket. Everyone moves up one place.']),
    s('floors', 'Which floor do they live on?', 'TB p. 72', () => (
      <FloorsPuzzle
        decor={{ 3: <ShapeSvg kind="triangle" colour="#ffd23f" size={1.2} />, 6: <Sprite name="shirt" size={1.3} /> }}
        residents={[
          { name: 'Mary', clue: 'I live on the 2nd floor.', floor: 2, face: kid('Mary', 0) },
          { name: 'Neila', clue: 'I have a triangle-shaped light on the wall of my balcony.', floor: 3, face: kid('Neila', 1) },
          { name: 'Firah', clue: 'I have some clothes hanging in my balcony.', floor: 6, face: kid('Firah', 2) },
          { name: 'Jay', clue: 'I live two floors above Mary.', floor: 4, face: kid('Jay', 3) },
          { name: 'Mrs Tan', clue: 'I need to go down 4 floors from my home to visit Jay.', floor: 8, face: kid('Mrs Tan', 4) },
          { name: 'Mr Mark', clue: 'I live on the highest floor.', floor: 10, face: kid('Mr Mark', 5) },
          { name: 'Tim', clue: 'I live one floor below Mrs Tan and one floor above Firah.', floor: 7, face: kid('Tim', 6) },
        ]}
      />
    ), ['Start with Mary (2nd), then Jay (2 above Mary), Mrs Tan (4 above Jay), Tim and Firah.']),
  ]),
  section(C5, 'learnt', 'Ordinal numbers, from the left and from the right: a summary and a quick review.', { scene: 'space', sprites: ['trophy', 'star'] }, [
    s('learnt', 'What Have I Learnt?', 'TB p. 73', () => (
      <Teach
        title="What have I learnt?"
        scene="sky"
        guide={{ who: 'pip', text: 'Always check: from the left or from the right?' }}
        cards={[
          { head: '1st to 10th', body: 'Ordinal numbers tell us about order and position.', visual: row([1, 2, 3].map((n) => <span key={n} className="lx-plate-count">{ordShort(n)}</span>)) },
          { head: 'from the left', body: 'The tiger is 4th from the left.', visual: <SpriteRow name="tiger" n={4} size={1.8} /> },
          { head: 'from the right', body: 'The fox is 3rd from the right.', visual: <SpriteRow name="fox" n={3} size={1.8} /> },
        ]}
      />
    )),
    s('review', 'Review', 'TB p. 73 · review', () => (
      <Quiz
        title="review"
        qs={[
          { prompt: 'Which comes after 3rd?', visual: <span className="lx-plate-count">3rd</span>, options: ['2nd', '4th', '5th'], answer: '4th' },
          { prompt: 'The duck is in which position from the left?', visual: row(<><Sprite name="fish" size={2.6} /><Sprite name="chick" size={2.6} /><Sprite name="duck" size={2.6} /><Sprite name="pig" size={2.6} /></>), options: ['2nd', '3rd', '4th'], answer: '3rd' },
          { prompt: 'Which word means 8th?', visual: <span className="lx-plate-count">8th</span>, options: ['eighth', 'eight', 'eighteen'], answer: 'eighth' },
        ]}
      />
    )),
  ]),
]

const c5Tries: Deck[] = [
  letsTry(C5, 1, 'naming', '66', 'The drinks queue', { scene: 'park', sprites: ['jessie', 'ravi', 'jessie'] },
    [s('a', 'Let’s Try 1', 'TB pp. 66–67', () => <Positions items={QUEUE} front="right" frontLabel="drink stall" scene="park" title={<>The children are queuing to buy a drink.</>} questions={[pos('(a) In which position is Jiahao?', 5, 'front'), pos('(b) In which position is Leila?', 4, 'front'), tap('(c) Who is in the eighth position?', 8, 'front')]} />)],
    [s('m1', 'the race', 'more', () => <Positions items={RACE} front="left" frontLabel="finish" scene="field" title={<>The animal race.</>} questions={[pos('In which position is the hippo?', 4, 'front'), tap('Who is second?', 2, 'front'), pos('In which position is the giraffe?', 2, 'front')]} />)]),
  letsTry(C5, 2, 'naming', '68', 'From the left, from the right', { scene: 'kitchen', sprites: ['pumpkin', 'tomato', 'corn'] },
    [s('a', 'Let’s Try 2', 'TB p. 68', () => <Positions items={VEG} front="left" scene="kitchen" title={<>Vegetables on the table.</>} questions={[tap('(a) What is 4th from the left?', 4, 'left'), tap('(b) What is 5th from the right?', 5, 'right'), pos('What is the position of the corn from the right?', 5, 'right'), pos('What is its position from the left?', 5, 'left')]} />)],
    [s('m1', 'animals in a row', 'more', () => <Positions items={ROW} front="left" scene="sky" title={<>Animals in a row.</>} questions={[tap('What is 1st from the right?', 1, 'right'), pos('What is the position of the tiger from the right?', 2, 'right'), tap('What is 7th from the left?', 7, 'left')]} />)]),
]

const c5Tools: Deck[] = [
  tool(C5, 'gallery', '1st to 10th', 'Name each position in a line of 10.', 'opener', 'park', ['jessie', 'ravi'], () => <OrdinalGallery people={people(['Mary', 'Ken', 'Siti', 'Raju', 'Leila', 'Hassan', 'Anna', 'Tim', 'Xinyi', 'Jay'])} />),
  tool(C5, 'race', 'Positions: animals', 'Random questions about animals in a row. Press R for new ones.', 'naming', 'sky', ['zebra', 'fox'], () => <Positions items={ROW} front="left" scene="sky" title={<>Count from the left or the right.</>} questions={randomQs(ROW)} />),
  tool(C5, 'veg', 'Positions: vegetables', 'Random questions about vegetables in a row. Press R for new ones.', 'naming', 'kitchen', ['pumpkin', 'corn'], () => <Positions items={VEG} front="left" scene="kitchen" title={<>Count from the left or the right.</>} questions={randomQs(VEG)} />),
  tool(C5, 'queue', 'Positions: a queue', 'The drinks queue with random questions.', 'naming', 'park', ['ravi', 'jessie'], () => <Positions items={QUEUE} front="right" frontLabel="drink stall" scene="park" title={<>Count from the front of the queue.</>} questions={shuffle([...Array(QUEUE.length).keys()]).slice(0, 4).map((i) => pos(`In which position is ${QUEUE[i].name}?`, i, 'front'))} />),
  tool(C5, 'floors', 'Floors puzzle', 'Which floor do they live on?', 'think', 'sky', ['block'], () => (
    <FloorsPuzzle
      decor={{ 3: <ShapeSvg kind="triangle" colour="#ffd23f" size={1.2} />, 6: <Sprite name="shirt" size={1.3} /> }}
      residents={[
        { name: 'Mary', clue: 'I live on the 2nd floor.', floor: 2, face: kid('Mary', 0) },
        { name: 'Jay', clue: 'I live two floors above Mary.', floor: 4, face: kid('Jay', 3) },
        { name: 'Mrs Tan', clue: 'I go down 4 floors to visit Jay.', floor: 8, face: kid('Mrs Tan', 4) },
        { name: 'Mr Mark', clue: 'I live on the highest floor.', floor: 10, face: kid('Mr Mark', 5) },
      ]}
    />
  )),
]

// ===========================================================================
// Chapter 6: Numbers to 20 (TB pp. 74–93)
// ===========================================================================

const CUBE = (c: string, d: string) => ({ R: c, r: d })
const BLUE = CUBE('#3d7be0', '#1f4fa8')
const ORANGE = CUBE('#ff9a2e', '#c96a0a')
const GREEN = CUBE('#4fc35a', '#2e8a3c')
const PINK = CUBE('#ff8fb8', '#c95a85')
const CHOC = { P: '#6b3e1f', W: '#a86a3a' }

const train20 = () => {
  const up = Math.random() < 0.5
  const start = up ? rand(1, 15) : rand(6, 20)
  const seq = [...Array(5)].map((_, i) => (up ? start + i : start - i))
  return <NumberTrain seq={seq} hidden={[1 + rand(0, 1), 4]} />
}

const c6: Deck[] = [
  section(C6, 'opener', '14 buns: 10 and 4 make 14. 10 tarts here and 1 more there.', { scene: 'market', sprites: ['bun', 'bun', 'tart'] }, [
    s('buns', 'At the bakery', 'TB pp. 74–75', () => (
      <Story
        scene="market"
        cast={[{ who: 'ravi', x: 16 }, { who: 'jessie', x: 78, flip: true }]}
        lines={[
          { who: 'ravi', text: 'There are *14* buns. *10* and *4* make *14*.', show: <TwoFrames n={14} size={2} /> },
          { who: 'jessie', text: 'There are *10* tarts here and *1* more tart there. What can we count?', show: row(<><SpriteRow name="tart" n={10} size={1.6} gap={0.15} /><Sprite name="tart" size={1.6} /></>) },
        ]}
      />
    )),
    s('count', 'Count the buns', 'TB p. 74', () => <GroupTen sprite="bun" n={14} />),
  ], 10),
  section(C6, 'count', 'Numbers 11 to 20 as 10 and some more, counting on and back, and making a group of 10.', { scene: 'sky', sprites: ['tart', 'cupcake', 'biscuit'] }, [
    s('gallery', '11 to 20', 'TB pp. 76–77', () => <Gallery20 />, ['10 and 3 make 13: 1 ten 3 ones. Read the numeral and the word.']),
    s('build', 'Show it on two ten-frames', 'TB pp. 76–77 · more', () => <TensOnesBuild />),
    s('track', 'Count on and back to 20', 'TB p. 78', () => <Track20 />, ['1 more than 10 is 11. 1 less than 18 is 17.'], ['What is 1 more than 15?', 'What is 1 less than 20?']),
    s('tarts', 'Make a group of 10 and count on', 'TB p. 80', () => <GroupTen sprite="tart" n={13} />, ['10, 11, 12, 13. There are 13 tarts.']),
    s('cakes', '10 in a box', 'TB p. 81', () => <GroupTen sprite="cupcake" n={15} pack="10 cakes" />, ['10 and 5 make 15. 10 + 5 = 15.']),
  ]),
  section(C6, 'compare', 'How many more, how many fewer; greater and smaller; greatest and smallest; putting numbers in order.', { scene: 'toyshop', sprites: ['cube', 'cube', 'cube'] }, [
    s('bags', 'Count and compare: 1 more', 'TB p. 82', () => <MoreFewer a={{ sprite: 'bag', n: 3 }} b={{ sprite: 'burger', n: 4 }} />, ['There is 1 more burger than bags. There is 1 fewer bag than burgers.']),
    s('cubes', 'Count and compare: 3 more', 'TB p. 83', () => <MoreFewer a={{ sprite: 'cube', n: 12, pal: BLUE }} b={{ sprite: 'cube', n: 9, pal: ORANGE }} names={['blue cubes', 'orange cubes']} />),
    s('egg-tarts', 'Count and compare: sets', 'TB p. 84', () => <MoreFewer a={{ sprite: 'tart', n: 3 }} b={{ sprite: 'tart', n: 6 }} names={['egg tarts in Set A', 'egg tarts in Set B']} />),
    s('greater', 'Which number is greater?', 'TB p. 85', () => <CompareNumbers a={13} b={16} rel="greater" />, ['16 is greater than 13: both have 1 ten; 6 ones is more than 3 ones.']),
    s('smaller', 'Which number is smaller?', 'TB p. 85', () => <CompareNumbers a={15} b={12} rel="smaller" />),
    s('cupcake-sets', 'The greatest and the smallest', 'TB p. 86', () => <OrderNumbers sets={[{ sprite: 'cupcake', n: 8 }, { sprite: 'cupcake', n: 11 }, { sprite: 'cupcake', n: 4 }]} labels={['X', 'Y', 'Z']} />, ['Set Y has the greatest number. Set Z has the smallest number.']),
    s('6-8-13', 'Greatest and smallest numbers', 'TB p. 87', () => <OrderNumbers numbers={[6, 8, 13]} />),
    s('6-5-8', 'Arrange in order', 'TB p. 88', () => <OrderNumbers numbers={[6, 5, 8]} begin="smallest" />),
  ]),
  section(C6, 'around', 'The tour bus: how many seats? More than 10 people? More than 20?', { scene: 'park', sprites: ['bus', 'seat'] }, [
    s('bus', 'The tour bus', 'TB p. 90', () => (
      <Story
        scene="park"
        cast={[{ who: 'jessie', x: 16 }, { who: 'ravi', x: 78, flip: true }]}
        lines={[
          { who: 'jessie', text: 'Look at the tour bus from the top. How many seats are there?', show: <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 2.4em)', gap: '0.4em' }}>{[...Array(24)].map((_, i) => <Sprite key={i} name="seat" size={2} />)}</div> },
          { who: 'jessie', text: 'Can this tour bus take *more than 10* people?' },
          { who: 'ravi', text: 'Can it take *more than 20* people? Make groups of 10 and count on!' },
          { who: 'ravi', text: 'Look around you. Do you see things where the numbers are from *11 to 20*?' },
        ]}
      />
    ), ['The book’s bus has 24 seats. Count by making groups of 10.']),
  ]),
  section(C6, 'think', 'The lift goes up and down: which floor was Hassan on?', { scene: 'class', sprites: ['ravi', 'block'] }, [
    s('lift', 'The lift', 'TB p. 91', () => <LiftPuzzle start={13} moves={[4, -9]} />, ['13 → up 4 → 17 → down 9 → 8. Then down to the 1st floor.']),
  ]),
  section(C6, 'learnt', 'Counting to 20, making a group of 10, comparing and ordering: a summary and a quick review.', { scene: 'space', sprites: ['trophy', 'star'] }, [
    s('learnt', 'What Have I Learnt?', 'TB pp. 92–93', () => (
      <Teach
        title="What have I learnt?"
        scene="sky"
        guide={{ who: 'bolt', text: 'Make a group of 10 first!' }}
        cards={[
          { head: 'count to 20', body: '16 is 1 ten 6 ones: sixteen.', visual: <Rods n={16} /> },
          { head: 'group of 10', body: '10 + 2 = 12 cakes.', visual: <BondDiagram a={10} b={2} whole={12} size={0.85} /> },
          { head: 'compare', body: '8 fewer yellow cubes than purple: 10 and 18.', visual: row(<><Rods n={10} colour="#ffd23f" /><Rods n={18} colour="#a565f0" /></>) },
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
  letsTry(C6, 1, 'count', '79', 'Missing numbers', { scene: 'rail', sprites: ['bolt', 'star'] },
    [s('a', 'Let’s Try 1(a)', 'TB p. 79', () => <NumberTrain seq={[9, 10, 11, 12, 13, 14]} hidden={[1, 2, 4]} />), s('b', 'Let’s Try 1(b)', 'TB p. 79', () => <NumberTrain seq={[15, 16, 17, 18, 19]} hidden={[1, 4]} />)],
    [s('m1', 'count on', 'more', () => <NumberTrain seq={[11, 12, 13, 14, 15, 16]} hidden={[2, 3, 5]} />)]),
  letsTry(C6, 2, 'count', '79', 'Counting back', { scene: 'rail', sprites: ['pip', 'star'] },
    [s('a', 'Let’s Try 2(a)', 'TB p. 79', () => <NumberTrain seq={[20, 19, 18, 17, 16]} hidden={[0, 3]} />), s('b', 'Let’s Try 2(b)', 'TB p. 79', () => <NumberTrain seq={[15, 14, 13, 12, 11]} hidden={[1, 2, 4]} />)],
    [s('m1', 'count back', 'more', () => <NumberTrain seq={[18, 17, 16, 15, 14, 13]} hidden={[1, 3, 5]} />)]),
  letsTry(C6, 3, 'count', '80', 'How many cupcakes?', { scene: 'kitchen', sprites: ['cupcake', 'cupcake'] },
    [s('a', 'Let’s Try 3', 'TB p. 80', () => <GroupTen sprite="cupcake" n={14} />)],
    [s('m1', 'eggs', 'more', () => <GroupTen sprite="egg" n={18} />, undefined, undefined, 'farm'), s('m2', 'stars', 'more', () => <GroupTen sprite="star" n={12} />, undefined, undefined, 'night')]),
  letsTry(C6, 4, 'count', '81', 'How many cookies?', { scene: 'kitchen', sprites: ['biscuit', 'biscuit'] },
    [s('a', 'Let’s Try 4', 'TB p. 81', () => <GroupTen sprite="biscuit" n={17} pack="10 cookies" />, ['10 + 7 = 17.'])],
    [s('m1', 'oranges', 'more', () => <GroupTen sprite="orange" n={13} pack="10 oranges" />)]),
  letsTry(C6, 5, 'compare', '82', 'Boys and buns', { scene: 'class', sprites: ['ravi', 'bun'] },
    [s('a', 'Let’s Try 5', 'TB p. 82', () => <MoreFewer a={{ sprite: 'ravi', n: 5 }} b={{ sprite: 'bun', n: 7 }} names={['boys', 'buns']} />)],
    [s('m1', 'dogs and balls', 'more', () => <MoreFewer a={{ sprite: 'dog', n: 9 }} b={{ sprite: 'ball', n: 6 }} />, undefined, undefined, 'park')]),
  letsTry(C6, 6, 'compare', '83', 'Green and pink cubes', { scene: 'toyshop', sprites: ['cube', 'cube'] },
    [s('a', 'Let’s Try 6', 'TB p. 83', () => <MoreFewer a={{ sprite: 'cube', n: 17, pal: GREEN }} b={{ sprite: 'cube', n: 12, pal: PINK }} names={['green cubes', 'pink cubes']} />)],
    [s('m1', 'more cubes', 'more', () => <MoreFewer random />)]),
  letsTry(C6, 7, 'compare', '84', 'Doughnuts', { scene: 'market', sprites: ['donut', 'donut'] },
    [s('a', 'Let’s Try 7', 'TB p. 84', () => <MoreFewer a={{ sprite: 'donut', n: 12 }} b={{ sprite: 'donut', n: 7, pal: CHOC }} names={['doughnuts in Set C', 'doughnuts in Set D']} />)],
    [s('m1', 'lollipops and ice creams', 'more', () => <MoreFewer a={{ sprite: 'lollipop', n: 8 }} b={{ sprite: 'icecream', n: 15 }} />)]),
  letsTry(C6, 8, 'compare', '85', 'Greater or smaller?', { scene: 'paper', sprites: ['cube', 'cube'] },
    [s('a', 'Let’s Try 8(a)', 'TB p. 85', () => <CompareNumbers a={18} b={11} rel="smaller" />), s('b', 'Let’s Try 8(b)', 'TB p. 85', () => <CompareNumbers a={14} b={17} rel="greater" />)],
    [s('m1', 'more numbers', 'more', () => <CompareNumbers random />)]),
  letsTry(C6, 9, 'compare', '86', 'Biscuit sets', { scene: 'kitchen', sprites: ['biscuit', 'biscuit'] },
    [s('a', 'Let’s Try 9', 'TB p. 86', () => <OrderNumbers sets={[{ sprite: 'biscuit', n: 6 }, { sprite: 'biscuit', n: 7 }, { sprite: 'biscuit', n: 13 }, { sprite: 'biscuit', n: 3 }]} labels={['W', 'X', 'Y', 'Z']} />)],
    [s('m1', 'egg baskets', 'more', () => <OrderNumbers sets={[{ sprite: 'egg', n: 15 }, { sprite: 'egg', n: 9 }, { sprite: 'egg', n: 18 }]} labels={['A', 'B', 'C']} />, undefined, undefined, 'farm')]),
  letsTry(C6, 10, 'compare', '87', 'Greatest and smallest', { scene: 'toyshop', sprites: ['star'] },
    [s('a', 'Let’s Try 10', 'TB p. 87', () => <OrderNumbers numbers={[11, 14, 15]} />)],
    [s('m1', 'more numbers', 'more', () => <OrderNumbers numbers={[17, 12, 20]} />)]),
  letsTry(C6, 11, 'compare', '88', 'Order: begin with the greatest', { scene: 'toyshop', sprites: ['star'] },
    [s('a', 'Let’s Try 11', 'TB p. 88', () => <OrderNumbers numbers={[10, 19, 12]} begin="greatest" />)],
    [s('m1', 'more numbers', 'more', () => <OrderNumbers numbers={[16, 8, 13]} begin="greatest" />)]),
  letsTry(C6, 12, 'compare', '89', 'Order: begin with the smallest', { scene: 'toyshop', sprites: ['star'] },
    [s('a', 'Let’s Try 12', 'TB p. 89', () => <OrderNumbers numbers={[9, 20, 11, 15]} begin="smallest" />)],
    [s('m1', 'more numbers', 'more', () => <OrderNumbers numbers={[14, 6, 19, 10]} begin="smallest" />)]),
  letsTry(C6, 13, 'compare', '89', 'Arrange quickly', { scene: 'toyshop', sprites: ['star'] },
    [s('a', 'Let’s Try 13', 'TB p. 89', () => <OrderNumbers numbers={[9, 20, 12, 17]} begin="greatest" />, ['How do you arrange these numbers from the greatest to the smallest quickly?'])],
    [s('m1', 'more numbers', 'more', () => <OrderNumbers random begin="greatest" />)]),
]

const c6Tools: Deck[] = [
  tool(C6, 'gallery20', '11 to 20', 'Each number as 10 and some more, with words.', 'count', 'sky', ['star'], () => <Gallery20 />),
  tool(C6, 'tensones', 'Two ten-frames', 'Build any number from 11 to 20.', 'count', 'paper', ['counterRed'], () => <TensOnesBuild targets={shuffle([11, 12, 13, 14, 15, 16, 17, 18, 19, 20])} />),
  tool(C6, 'track20', 'Number track to 20', '1 more, 1 less, hide numbers.', 'count', 'sky', ['pip'], () => <Track20 />),
  tool(C6, 'train20', 'Number train to 20', 'Random missing numbers to 20. Press R for a new train.', 'count', 'rail', ['bolt'], train20),
  tool(C6, 'group10', 'Group of 10', 'Random things to group in 10 and count on.', 'count', 'kitchen', ['tart', 'egg'], () => <GroupTen random />),
  tool(C6, 'morefewer', 'How many more?', 'Random sets to compare.', 'compare', 'class', ['cube', 'ball'], () => <MoreFewer random />),
  tool(C6, 'compare20', 'Greater or smaller', 'Random numbers 10 to 20 with ten rods.', 'compare', 'paper', ['cube'], () => <CompareNumbers random />),
  tool(C6, 'order20', 'Order numbers', 'Random numbers: greatest, smallest, then in order.', 'compare', 'toyshop', ['star'], () => <OrderNumbers random />),
]

export const TB_DECKS_2: Deck[] = [...c4, ...c4Tries, ...c4Tools, ...c5, ...c5Tries, ...c5Tools, ...c6, ...c6Tries, ...c6Tools]
