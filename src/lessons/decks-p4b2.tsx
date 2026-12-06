import type { ReactNode } from 'react'
import type { Chapter, Deck } from './decks'
import { Story, Teach } from './scenes'
import { Quiz } from './comparing'
import { chapter, letsTry, s, section, tool } from './decks-tb'
import { ClaimVote } from './shapes'
import { AskAbout, type AskQ } from './b1b'
import { opts } from './p3'
import { DataTable } from './p4'
import { CellFig, FigAsk, FoldTest, GlyphLine, IsoDraw, NetFlat, NetFold, RectSide, RectiFig, SOLID_FACTS, Solid, SquareSide, SymComplete, isoBox, mirror, rectFig, type Fig, type SCell } from './p4b'

/**
 * Primary Mathematics Textbook 4B, chapters 12 to 14: Area and Perimeter,
 * Nets, and Symmetry. The book's maths and numbers; our own people, things
 * and stories.
 */

const row = (children: ReactNode) => <div style={{ display: 'flex', gap: '1em', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>{children}</div>
const eq = (text: ReactNode) => <div className="lx-eq">{text}</div>
const w = (ask: ReactNode, answer: string | number, ...wrong: (string | number)[]): AskQ => ({ ask, options: opts(answer, ...wrong), answer })

export const P4_CHAPTERS_B2: Chapter[] = [
  chapter(12, 'Area and Perimeter', 'pp. 71–90', [
    ['opener', 'Chapter Opener', 'p. 71'],
    ['squares', 'Length of Squares', 'pp. 72–74'],
    ['rects', 'Unknown Sides of Rectangles', 'pp. 75–76'],
    ['perimeter', 'Perimeter of Composite Figures', 'pp. 77–78'],
    ['area', 'Area of Composite Figures', 'pp. 79–82'],
    ['word', 'Word Problems', 'pp. 83–86'],
    ['around', 'Mathematics Around Us', 'p. 87'],
    ['think', 'Thinking Aloud', 'p. 88'],
    ['learnt', 'What Have I Learnt?', 'pp. 89–90'],
  ], '4B'),
  chapter(13, 'Nets', 'pp. 91–104', [
    ['opener', 'Chapter Opener', 'p. 91'],
    ['solids', 'Prisms and Pyramids', 'pp. 92–96'],
    ['drawing', 'Drawing Solids', 'pp. 97–98'],
    ['nets', 'Nets', 'pp. 99–101'],
    ['around', 'Mathematics Around Us', 'p. 102'],
    ['think', 'Thinking Aloud', 'pp. 102–103'],
    ['learnt', 'What Have I Learnt?', 'p. 104'],
  ], '4B'),
  chapter(14, 'Symmetry', 'pp. 105–112', [
    ['opener', 'Chapter Opener', 'p. 105'],
    ['lines', 'Symmetric Figures and Lines of Symmetry', 'pp. 106–107'],
    ['complete', 'Completing Symmetric Figures', 'pp. 108–109'],
    ['around', 'Mathematics Around Us', 'p. 110'],
    ['think', 'Thinking Aloud', 'p. 111'],
    ['learnt', 'What Have I Learnt?', 'p. 112'],
  ], '4B'),
]

const [C12, C13, C14] = P4_CHAPTERS_B2

// ===========================================================================
// Chapter 12: Area and Perimeter
// ===========================================================================

/** An L-shape: 4 by 8 with a 3 by 4 piece added (44 m², 30 m). */
const L44: Fig = { pts: [[0, 0], [4, 0], [4, 4], [7, 4], [7, 8], [0, 8]], labels: ['4 m', '4 m', '3 m', '4 m', '7 m', '8 m'] }
/** A 6 by 6 square with a 2 by 4 notch (28 cm², 24 cm). */
const NOTCH: Fig = { pts: [[0, 0], [6, 0], [6, 2], [4, 2], [4, 6], [0, 6]], labels: ['6 cm', '2 cm', '2 cm', '4 cm', '4 cm', '6 cm'] }
/** A staircase figure (perimeter 48 cm). */
const STAIRS: Fig = { pts: [[0, 0], [6, 0], [6, 4], [12, 4], [12, 12], [0, 12]], labels: ['6 cm', null, null, null, '12 cm', '12 cm'] }
/** A T-shape. */
const TEE: Fig = { pts: [[0, 0], [9, 0], [9, 3], [6, 3], [6, 8], [3, 8], [3, 3], [0, 3]], labels: ['9 m', '3 m', '3 m', '5 m', '3 m', '5 m', '3 m', '3 m'] }

const c12: Deck[] = [
  section(C12, 'opener', 'Tiling a floor, fencing a garden, framing a picture: when do we need area and when do we need perimeter?', { scene: 'garden', sprites: ['flower', 'tree'] }, [
    s('garden', 'A garden plot', 'TB 4B p. 71', () => (
      <Story
        scene="garden"
        cast={[{ who: 'jessie', x: 16 }, { who: 'bolt', x: 80, flip: true }]}
        lines={[
          { who: 'jessie', text: 'The school garden is a rectangle *7 m* by *3 m*. How much fencing goes all round?', show: <RectiFig fig={rectFig(7, 3, ['7 m', '3 m', null, null], { grid: true })} /> },
          { who: 'bolt', text: 'That is the *perimeter*: 7 + 3 + 7 + 3 = *20 m*.', show: eq('Perimeter = 20 m') },
          { who: 'jessie', text: 'And how much soil covers the ground? That is the *area*: 7 × 3 = *21 m²*.', show: eq('Area = 7 m × 3 m = 21 m²') },
          { who: 'bolt', text: 'Now: if I know the area or perimeter, can I work *backwards* to find a side?', show: eq('? × 4 = 16') },
        ]}
      />
    ), ['Perimeter: the distance around (fences, borders, skirting). Area: the space covered (carpets, paint, grass).']),
  ], 10),
  section(C12, 'squares', 'Find the side of a square from its perimeter (divide by 4) or its area (which number times itself?).', { scene: 'paper', sprites: ['gem'] }, [
    s('recap', 'Recap', 'TB 4B p. 72', () => <AskAbout tag="recap" scene="paper" visual={row(<><RectiFig fig={rectFig(3, 3, ['3 cm', '3 cm', null, null], { grid: true })} size={10} /><RectiFig fig={rectFig(7, 3, ['7 m', '3 m', null, null])} size={14} /></>)} qs={[w('Perimeter of the square of side 3 cm?', '12 cm', '9 cm', '6 cm'), w('Area of the square?', '9 cm²', '12 cm²', '6 cm²'), w('Area of the rectangle 7 m by 3 m?', '21 m²', '20 m²', '10 m²'), w('Perimeter of the rectangle?', '20 m', '21 m', '10 m')]} />),
    s('teach', 'Working backwards', 'TB 4B pp. 73–74', () => (
      <Teach
        title="The side of a square"
        scene="sky"
        guide={{ who: 'pip', text: 'A square has 4 equal sides.' }}
        cards={[
          { head: 'from the perimeter', body: 'Perimeter 20 cm. 4 equal sides: 20 ÷ 4 = 5 cm.', visual: <RectiFig fig={rectFig(5, 5, ['?', null, null, null])} size={10} /> },
          { head: 'from the area', body: 'Area 16 cm². Which number times itself makes 16? 4 × 4 = 16, so the side is 4 cm.', visual: <RectiFig fig={rectFig(4, 4, ['?', null, null, null], { grid: true })} size={10} /> },
          { head: 'square numbers', body: '1, 4, 9, 16, 25, 36, 49, 64, 81, 100: these are the areas of squares with whole-number sides.', visual: eq('9 × 9 = 81') },
        ]}
      />
    )),
    s('try', 'Find the side', 'TB 4B p. 74', () => <SquareSide items={[{ perimeter: 20, unit: 'cm' }, { area: 16, unit: 'cm' }, { perimeter: 24, unit: 'cm' }, { area: 81, unit: 'm' }]} />),
  ]),
  section(C12, 'rects', 'Find an unknown side of a rectangle from its area or perimeter.', { scene: 'paper', sprites: ['book'] }, [
    s('teach', 'Unknown sides', 'TB 4B p. 75', () => (
      <Teach
        title="Length and breadth"
        scene="sky"
        guide={{ who: 'ravi', text: 'Half the perimeter is one length plus one breadth.' }}
        cards={[
          { head: 'from the perimeter', body: 'Perimeter 28 cm, length 8 cm. Length + breadth = 28 ÷ 2 = 14 cm. Breadth = 14 − 8 = 6 cm.', visual: <RectiFig fig={rectFig(8, 6, ['8 cm', '?', null, null])} size={14} /> },
          { head: 'from the area', body: 'Area 56 cm², breadth 7 cm. Length × 7 = 56, so length = 56 ÷ 7 = 8 cm.', visual: <RectiFig fig={rectFig(8, 7, ['?', '7 cm', null, null], { grid: true })} size={14} /> },
        ]}
      />
    )),
    s('try', 'Find the side', 'TB 4B p. 76', () => <RectSide items={[{ known: 8, perimeter: 28, unit: 'cm', find: 'breadth' }, { known: 7, area: 56, unit: 'cm', find: 'length' }, { known: 5, area: 45, unit: 'm', find: 'length' }, { known: 7, perimeter: 20, unit: 'cm', find: 'breadth' }]} />),
  ]),
  section(C12, 'perimeter', 'The perimeter of a composite figure: find any missing sides first, then add all the sides.', { scene: 'paper', sprites: ['pencil'] }, [
    s('teach', 'Missing sides', 'TB 4B p. 77', () => (
      <Teach
        title="Find the missing sides"
        scene="sky"
        guide={{ who: 'jessie', text: 'Opposite directions must balance!' }}
        cards={[
          { head: 'the figure', body: 'Only some sides are labelled.', visual: <RectiFig fig={STAIRS} /> },
          { head: 'across', body: 'The top steps across: 6 cm + ? = 12 cm, so ? = 6 cm.', visual: <RectiFig fig={{ ...STAIRS, labels: ['6 cm', null, '6 cm', null, '12 cm', '12 cm'] }} /> },
          { head: 'down', body: 'The right side: ? + 8 cm = 12 cm. The step is 4 cm and the right side is 8 cm.', visual: <RectiFig fig={{ ...STAIRS, labels: ['6 cm', '4 cm', '6 cm', '8 cm', '12 cm', '12 cm'] }} /> },
          { head: 'add', body: '6 + 4 + 6 + 8 + 12 + 12 = 48 cm', visual: eq('Perimeter = 48 cm') },
        ]}
      />
    )),
    s('L', 'Perimeter of an L', 'TB 4B p. 78', () => <FigAsk fig={{ ...NOTCH, labels: ['6 cm', '2 cm', null, '4 cm', '4 cm', '6 cm'] }} qs={[w('What is the missing side?', '2 cm', '4 cm', '6 cm'), w('What is the perimeter?', '24 cm', '22 cm', '28 cm'), w('Is it the same as the perimeter of the 6 cm square?', 'Yes: 24 cm too', 'No')]} />, ['Cutting a corner out of a rectangle does not change the perimeter. Why?']),
    s('T', 'Perimeter of a T', 'TB 4B p. 78 · more', () => <FigAsk fig={TEE} qs={[w('What is the perimeter of the T-shape?', '34 m', '30 m', '27 m')]} />),
  ]),
  section(C12, 'area', 'The area of a composite figure: split it into rectangles and add, or take a part away from a bigger rectangle.', { scene: 'paper', sprites: ['pencil'] }, [
    s('split', 'Split and add', 'TB 4B p. 79', () => <FigAsk fig={L44} intro="Split the figure into rectangles." methods={[{ name: 'split', add: { cuts: [[0, 4, 4, 4], [4, 4, 4, 8]], tags: [{ at: [2, 2], text: 'A' }, { at: [2, 6], text: 'B' }, { at: [5.5, 6], text: 'C' }] } }, { name: 'another way', add: { cuts: [[4, 4, 4, 8]], tags: [{ at: [2, 4], text: 'P' }, { at: [5.5, 6], text: 'Q' }] } }]} qs={[w('A is 4 m by 4 m. Area of A?', '16 m²', '8 m²', '12 m²'), w('C is 3 m by 4 m. Area of C?', '12 m²', '7 m²', '16 m²'), w('Total area = 16 + 16 + 12 = ?', '44 m²', '40 m²', '30 m²'), w('Check: P (4 by 8) + Q (3 by 4) = ?', '44 m²', '32 m²', '56 m²')]} />),
    s('takeaway', 'Take away', 'TB 4B p. 80', () => <FigAsk fig={NOTCH} methods={[{ name: 'split', add: { cuts: [[4, 0, 4, 2]], tags: [{ at: [2, 3], text: 'A' }, { at: [5, 1], text: 'B' }] } }, { name: 'take away', add: { ghost: [0, 0, 6, 6], tags: [{ at: [5, 4], text: 'cut out' }] } }]} qs={[w('Split: A is 4 by 6, B is 2 by 2. Total?', '28 cm²', '24 cm²', '32 cm²'), w('Take away: 6 × 6 − 2 × 4 = ?', '28 cm²', '36 cm²', '8 cm²')]} />, ['Two methods, one answer. Choose the one with fewer steps.']),
    s('frame', 'A picture frame', 'TB 4B p. 81', () => <FigAsk fig={rectFig(25, 20, ['25 cm', '20 cm', null, null], { holes: [{ r: [5, 5, 15, 10], text: 'photo', labels: ['15 cm', '10 cm', null, null] }] })} intro="A photo frame is 25 cm by 20 cm. The border is 5 cm wide all round." qs={[w('Area of the whole frame?', '500 cm²', '450 cm²', '90 cm²'), w('Area of the photo (15 cm by 10 cm)?', '150 cm²', '200 cm²', '50 cm²'), w('Area of the border?', '350 cm²', '300 cm²', '650 cm²')]} />),
  ]),
  section(C12, 'word', 'Area and perimeter in real problems: cloth, paths around ponds, floors with furniture.', { scene: 'garden', sprites: ['flower'] }, [
    s('cloth', 'Cutting cloth', 'TB 4B p. 83', () => <FigAsk fig={rectFig(12, 7, ['12 m', '7 m', null, null], { holes: [{ r: [0, 0, 8, 3], fill: '#d7e3ff', text: 'cut off', labels: [null, '3 m', '8 m', null] }] })} intro="A piece of cloth is 12 m by 7 m. A piece 8 m by 3 m is cut off from a corner." qs={[w('Area of the whole cloth?', '84 m²', '38 m²', '19 m²'), w('Area of the piece cut off?', '24 m²', '11 m²', '22 m²'), w('Area left?', '60 m²', '84 m²', '48 m²')]} />),
    s('path', 'A path around a pond', 'TB 4B p. 84', () => <FigAsk scene="park" fig={rectFig(10, 9, ['10 m', '9 m', null, null], { fill: '#d9c9a8', holes: [{ r: [3, 3, 4, 3], fill: '#9fd0ff', text: 'pond', labels: ['4 m', '3 m', null, null] }] })} intro="A rectangular garden is 10 m by 9 m. A path 3 m wide goes all round a pond in the middle." qs={[w('The pond is 10 − 3 − 3 = ? m long', '4 m', '7 m', '6 m'), w('The pond is ? m wide', '3 m', '6 m', '4 m'), w('Area of the path?', '78 m²', '90 m²', '12 m²'), w('Perimeter of the pond?', '14 m', '12 m', '24 m')]} />),
    s('room', 'Carpeting a bedroom', 'TB 4B p. 85', () => <FigAsk scene="class" fig={rectFig(5, 3, ['5 m', '3 m', null, null], { grid: true, holes: [{ r: [0, 0, 3, 2], fill: '#c9b089', text: 'bed and desk' }] })} intro="A bedroom floor is 5 m by 3 m. The bed and desk cover 6 m². The rest is carpeted." qs={[w('Area of the floor?', '15 m²', '16 m²', '8 m²'), w('Area to carpet?', '9 m²', '15 m²', '6 m²'), w('Carpet costs $20 per m². What is the cost?', '$180', '$300', '$120')]} />),
  ]),
  section(C12, 'around', 'Budgeting for flooring, painting walls and fencing a farm: area and perimeter cost money.', { scene: 'class', sprites: ['coin', 'bag'] }, [
    s('flooring', 'Renovating a flat', 'TB 4B p. 87', () => <AskAbout tag="mathematics around us" scene="class" intro="A family has $9000 to put new flooring in their living room (8 m by 6 m) and two bedrooms (4 m by 3 m each)." visual={<DataTable head={['Flooring', 'Price per m²']} rows={[['Vinyl', '$45'], ['Wood', '$120'], ['Tiles', '$80']]} />} qs={[w('Total floor area?', '72 m²', '60 m²', '54 m²'), w('Cost of vinyl for all of it?', '$3240', '$2700', '$4500'), w('Can they afford wood everywhere ($120 × 72)?', 'Yes: $8640 is less than $9000', 'No: it costs more than $9000'), w('Tiles for all of it would cost …', '$5760', '$4800', '$7200')]} />, ['120 × 72 = 8640, which is under $9000.']),
    s('fence', 'Fencing a field', 'TB 4B p. 87 · more', () => <AskAbout tag="mathematics around us" scene="farm" intro="A farmer has 36 m of fencing for a rectangular goat pen." visual={<DataTable head={['Length', 'Breadth', 'Area']} rows={[['16 m', '2 m', '32 m²'], ['12 m', '6 m', '72 m²'], ['10 m', '8 m', '80 m²'], ['9 m', '9 m', '?']]} />} qs={[w('Length + breadth = ?', '18 m', '36 m', '9 m'), w('Area of the 9 m by 9 m pen?', '81 m²', '36 m²', '18 m²'), w('Which pen gives the goats the most room?', 'the 9 m square', 'the 16 m by 2 m', 'they are all the same')]} />, ['Same perimeter, different areas: the square gives the most.']),
  ]),
  section(C12, 'think', 'Cut a rectangle into two parts: what happens to the perimeters?', { scene: 'paper', sprites: ['dice'] }, [
    s('cut', 'Who is right?', 'TB 4B p. 88', () => <ClaimVote prompt={<>A 6 cm by 4 cm rectangle is cut into parts A and B. Is the total perimeter of A and B the same as the rectangle’s?</>} visual={<RectiFig fig={rectFig(6, 4, ['6 cm', '4 cm', null, null], { cuts: [[2, 0, 2, 4]], tags: [{ at: [1, 2], text: 'A' }, { at: [4, 2], text: 'B' }] })} size={14} />} claims={[{ who: 'ravi', text: 'Same: the pieces use the same edges.', right: false }, { who: 'jessie', text: 'More: the cut makes two new 4 cm edges.', right: true }]} why="Rectangle: 20 cm. A (2 by 4) = 12 cm, B (4 by 4) = 16 cm; total 28 cm = 20 + 4 + 4. The total area stays 24 cm², but the perimeter grows." />),
  ]),
  section(C12, 'learnt', 'Unknown sides, composite perimeters and areas: a summary and a review.', { scene: 'space', sprites: ['trophy', 'star'] }, [
    s('learnt', 'What Have I Learnt?', 'TB 4B pp. 89–90', () => (
      <Teach
        title="What have I learnt?"
        scene="sky"
        guide={{ who: 'bolt', text: 'Draw it, label it, then work it out.' }}
        cards={[
          { head: 'squares', body: 'Area 25 cm² → side 5 cm · perimeter 36 m → side 9 m', visual: eq('5 × 5 = 25 · 36 ÷ 4 = 9') },
          { head: 'rectangles', body: 'Area 10 cm², side 5 cm → 2 cm · perimeter 28 cm, side 4 cm → 10 cm', visual: eq('28 ÷ 2 − 4 = 10') },
          { head: 'composite area', body: 'Split and add, or take away.', visual: <RectiFig fig={{ ...NOTCH, ghost: [0, 0, 6, 6] }} size={10} /> },
        ]}
      />
    )),
    s('review', 'Review', 'TB 4B p. 90 · review', () => <Quiz title="review" qs={[{ prompt: 'A square has an area of 49 cm². What is its perimeter?', visual: eq('? × ? = 49'), options: ['28 cm', '49 cm', '14 cm'], answer: '28 cm' }, { prompt: 'A rectangle has perimeter 18 m and length 5 m. Find the breadth.', visual: <RectiFig fig={rectFig(5, 4, ['5 m', '?', null, null])} size={12} />, options: ['4 m', '13 m', '8 m'], answer: '4 m' }, { prompt: 'Area of the L-shape?', visual: <RectiFig fig={L44} size={12} />, options: ['44 m²', '30 m²', '56 m²'], answer: '44 m²' }, { prompt: 'Perimeter of the L-shape?', visual: <RectiFig fig={L44} size={12} />, options: ['30 m', '44 m', '26 m'], answer: '30 m' }]} />),
  ]),
]

const c12Tries: Deck[] = [
  letsTry(C12, 1, 'squares', '74', 'Squares', { scene: 'paper', sprites: ['gem'] },
    [s('a', 'Let’s Try 1', 'TB 4B p. 74', () => <SquareSide items={[{ perimeter: 24, unit: 'cm' }, { area: 81, unit: 'm' }]} />)],
    [s('m1', 'more', 'more', () => <SquareSide items={[{ area: 64, unit: 'cm' }, { perimeter: 44, unit: 'm' }, { area: 100, unit: 'm' }]} />)]),
  letsTry(C12, 2, 'rects', '76', 'Rectangles', { scene: 'paper', sprites: ['book'] },
    [s('a', 'Let’s Try 2', 'TB 4B p. 76', () => <RectSide items={[{ known: 5, area: 45, unit: 'm', find: 'length' }, { known: 7, perimeter: 20, unit: 'cm', find: 'breadth' }, { known: 3, area: 24, unit: 'cm', find: 'length' }, { known: 5, perimeter: 18, unit: 'm', find: 'breadth' }]} />)],
    [s('m1', 'more', 'more', () => <RectSide items={[{ known: 9, area: 72, unit: 'cm', find: 'breadth' }, { known: 12, perimeter: 40, unit: 'm', find: 'breadth' }]} />)]),
  letsTry(C12, 3, 'perimeter', '78', 'Perimeter', { scene: 'paper', sprites: ['pencil'] },
    [s('a', 'Let’s Try 3', 'TB 4B p. 78', () => <FigAsk fig={{ pts: [[0, 0], [5, 0], [5, 3], [8, 3], [8, 7], [0, 7]], labels: ['5 cm', null, '3 cm', '4 cm', '8 cm', '7 cm'] }} qs={[w('What is the missing side?', '3 cm', '4 cm', '2 cm'), w('What is the perimeter?', '30 cm', '27 cm', '32 cm')]} />)],
    [s('m1', 'a T', 'more', () => <FigAsk fig={TEE} qs={[w('Perimeter?', '34 m', '27 m', '36 m'), w('Area?', '42 m²', '45 m²', '27 m²')]} />)]),
  letsTry(C12, 4, 'area', '82', 'Area', { scene: 'paper', sprites: ['pencil'] },
    [s('a', 'Let’s Try 4', 'TB 4B p. 82', () => <FigAsk fig={{ pts: [[0, 0], [5, 0], [5, 3], [8, 3], [8, 7], [0, 7]], labels: ['5 cm', '3 cm', '3 cm', '4 cm', '8 cm', '7 cm'] }} methods={[{ name: 'split', add: { cuts: [[5, 3, 5, 7]] } }, { name: 'take away', add: { ghost: [0, 0, 8, 7] } }]} qs={[w('Split: 5 × 7 + 3 × 4 = ?', '47 cm²', '56 cm²', '35 cm²'), w('Take away: 8 × 7 − 3 × 3 = ?', '47 cm²', '56 cm²', '9 cm²')]} />)],
    [s('m1', 'more', 'more', () => <FigAsk fig={TEE} methods={[{ name: 'split', add: { cuts: [[3, 3, 6, 3]] } }]} qs={[w('Top bar 9 × 3 = ?', '27 m²', '12 m²', '18 m²'), w('Stem 3 × 5 = ?', '15 m²', '9 m²', '18 m²'), w('Total area?', '42 m²', '45 m²', '36 m²')]} />)]),
  letsTry(C12, 5, 'word', '86', 'Word problems', { scene: 'class', sprites: ['book'] },
    [s('a', 'Let’s Try 5(a)', 'TB 4B p. 86', () => <FigAsk fig={rectFig(25, 20, ['25 cm', '20 cm', null, null], { holes: [{ r: [3, 3, 19, 14], text: 'picture', labels: ['?', '?', null, null] }] })} intro="A cardboard is 25 cm by 20 cm. A picture is pasted on it, leaving a 3 cm border all round." qs={[w('Length of the picture?', '19 cm', '22 cm', '17 cm'), w('Breadth of the picture?', '14 cm', '17 cm', '12 cm'), w('Area of the border?', '234 cm²', '266 cm²', '500 cm²')]} />), s('b', 'Let’s Try 5(b)', 'TB 4B p. 86', () => <FigAsk fig={{ pts: [[0, 0], [56, 0], [56, 86], [0, 86]], labels: ['56 cm', '86 cm', null, null], cuts: [[28, 0, 28, 86], [0, 43, 56, 43]] }} intro="4 posters, each 28 cm by 43 cm, are put together to make one big rectangle." qs={[w('Area of one poster?', '1204 cm²', '71 cm²', '142 cm²'), w('Area of the big rectangle?', '4816 cm²', '1204 cm²', '2408 cm²'), w('Perimeter of the big rectangle?', '284 cm', '142 cm', '568 cm')]} />)],
    [s('m1', 'painting', 'more', () => <FigAsk fig={rectFig(6, 3, ['6 m', '3 m', null, null], { holes: [{ r: [1, 1, 2, 2], text: 'door' }, { r: [4, 1, 1, 1], text: 'window' }] })} intro="A wall 6 m by 3 m has a door 2 m by 2 m and a window 1 m by 1 m. The rest is painted." qs={[w('Area of the wall?', '18 m²', '9 m²', '12 m²'), w('Area to paint?', '13 m²', '15 m²', '17 m²')]} />)]),
]

const c12Tools: Deck[] = [
  tool(C12, 'p4-composite', 'Composite figures', 'Split and add, or take away.', 'area', 'paper', ['pencil'], () => <FigAsk fig={L44} methods={[{ name: 'split', add: { cuts: [[4, 4, 4, 8]] } }, { name: 'take away', add: { ghost: [0, 0, 7, 8], tags: [{ at: [5.5, 2], text: 'cut out' }] } }]} qs={[w('Area?', '44 m²', '56 m²', '30 m²'), w('Perimeter?', '30 m', '44 m', '26 m')]} />),
  tool(C12, 'p4-sides', 'Unknown sides', 'From an area or perimeter back to a side.', 'rects', 'paper', ['book'], () => <RectSide items={[{ known: 6, area: 54, unit: 'cm', find: 'length' }, { known: 11, perimeter: 30, unit: 'm', find: 'breadth' }]} />),
]

// ===========================================================================
// Chapter 13: Nets
// ===========================================================================

const c13: Deck[] = [
  section(C13, 'opener', 'A cereal box, a tent, a pyramid-shaped tea bag: what flat shapes fold up to make them?', { scene: 'market', sprites: ['bag', 'cube'] }, [
    s('box', 'Unfolding a box', 'TB 4B p. 91', () => (
      <Story
        scene="market"
        cast={[{ who: 'ravi', x: 16 }, { who: 'jessie', x: 80, flip: true }]}
        lines={[
          { who: 'ravi', text: 'I cut open a cereal box along some edges and laid it flat.', show: <Solid kind="cuboid" /> },
          { who: 'jessie', text: 'The flat shape is a *net*. Fold it up and the box comes back!', show: <NetFlat net="cuboid" /> },
          { who: 'ravi', text: 'A cuboid has *6 faces*, so its net has 6 rectangles.', show: row(<><NetFlat net="cuboid" size={0.7} /><Solid kind="cuboid" size={6} /></>) },
        ]}
      />
    )),
  ], 10),
  section(C13, 'solids', 'Prisms have two identical bases joined by rectangles; pyramids have one base and triangles meeting at a point.', { scene: 'paper', sprites: ['cube'] }, [
    s('teach', 'Prisms and pyramids', 'TB 4B pp. 92–94', () => (
      <Teach
        title="Faces, edges and vertices"
        scene="sky"
        guide={{ who: 'pip', text: 'A prism is named after its base.' }}
        cards={[
          { head: 'cube and cuboid', body: '6 faces, 12 edges, 8 vertices. A cuboid is a rectangular prism.', visual: row(<><Solid kind="cube" size={7} /><Solid kind="cuboid" size={7} /></>) },
          { head: 'triangular prism', body: '2 triangle bases and 3 rectangles: 5 faces, 9 edges, 6 vertices.', visual: <Solid kind="triPrism" /> },
          { head: 'square pyramid', body: '1 square base and 4 triangles meeting at the apex: 5 faces, 8 edges, 5 vertices.', visual: <Solid kind="sqPyramid" /> },
          { head: 'triangular pyramid', body: 'All 4 faces are triangles.', visual: <Solid kind="triPyramid" /> },
        ]}
      />
    )),
    s('count', 'Count them', 'TB 4B pp. 95–96', () => <AskAbout tag="prisms and pyramids" scene="paper" visual={(qi) => <Solid kind={(['triPrism', 'sqPyramid', 'hexPrism', 'pentPrism'] as const)[Math.min(qi, 3)]} />} qs={[w('How many faces does a triangular prism have?', SOLID_FACTS.triPrism.faces, 6, 9), w('How many edges does a square pyramid have?', SOLID_FACTS.sqPyramid.edges, 5, 12), w('What is this solid?', 'hexagonal prism', 'hexagonal pyramid', 'cylinder'), w('How many vertices does a pentagonal prism have?', SOLID_FACTS.pentPrism.vertices, 5, 15)]} />),
    s('which', 'Prism or pyramid?', 'TB 4B p. 96 · more', () => <AskAbout tag="prisms and pyramids" scene="paper" visual={row(<><Solid kind="cone" size={6} /><Solid kind="cylinder" size={6} /></>)} qs={[w('A tent with two triangle ends is a …', 'triangular prism', 'triangular pyramid', 'cone'), w('A cylinder has a curved surface. Is it a prism?', 'No: prisms have only flat faces', 'Yes'), w('A Toblerone-style chocolate box is a …', 'triangular prism', 'square pyramid', 'cuboid')]} />),
  ]),
  section(C13, 'drawing', 'Draw solids on isometric dot paper: vertical edges stay vertical; other edges slope along the dots.', { scene: 'paper', sprites: ['cube'] }, [
    s('teach', 'Isometric drawing', 'TB 4B pp. 97–98', () => (
      <Teach
        title="Drawing on dot paper"
        scene="sky"
        guide={{ who: 'bolt', text: 'Join dots: never draw between them.' }}
        cards={[
          { head: 'a cube', body: '2 units on every edge.', visual: <IsoDraw {...isoBox(2, 2, 2)} /> },
          { head: 'a cuboid', body: '3 by 2 by 1 units.', visual: <IsoDraw {...isoBox(3, 2, 1)} /> },
          { head: 'a tall cuboid', body: '1 by 1 by 3 units.', visual: <IsoDraw {...isoBox(1, 1, 3)} /> },
        ]}
      />
    )),
    s('which', 'Which cuboid?', 'TB 4B p. 98', () => <AskAbout tag="drawing solids" scene="paper" visual={(qi) => <IsoDraw {...[isoBox(4, 1, 2), isoBox(2, 2, 3), isoBox(3, 3, 1)][Math.min(qi, 2)]} />} qs={[w('How long are the edges (length, breadth, height)?', '4, 1, 2', '4, 2, 1', '2, 1, 4'), w('How many unit cubes would make this cuboid?', 12, 7, 9), w('How many unit cubes make this one?', 9, 7, 3)]} />),
  ]),
  section(C13, 'nets', 'A net folds up to make a solid. Not every arrangement of faces is a net.', { scene: 'paper', sprites: ['cube'] }, [
    s('fold', 'Fold a net', 'TB 4B pp. 99–100', () => <NetFold nets={['cross', 'stairs', 'tshape', 'cuboid', 'prism', 'pyramid']} />, ['Slide to fold. Turn it around. Which face is opposite which?']),
    s('isnet', 'Net or not?', 'TB 4B p. 101', () => <NetFold nets={['row', 'cross', 'block', 'stairs']} ask />, ['A row of 6 squares overlaps; a 2 by 3 block cannot close the box.']),
    s('match', 'Which solid?', 'TB 4B p. 101', () => <AskAbout tag="nets" scene="paper" visual={(qi) => <NetFlat net={['prism', 'pyramid', 'cuboid'][Math.min(qi, 2)]} />} qs={[w('This net folds into a …', 'triangular prism', 'square pyramid', 'cuboid'), w('This net folds into a …', 'square pyramid', 'triangular prism', 'cube'), w('This net folds into a …', 'cuboid', 'cube', 'triangular prism')]} />),
  ]),
  section(C13, 'around', 'Packaging design: boxes for food, gifts and medicine all start as nets.', { scene: 'market', sprites: ['bag', 'gem'] }, [
    s('pack', 'Designing a box', 'TB 4B p. 102', () => <AskAbout tag="mathematics around us" scene="market" intro="A bakery wants a box for a single cupcake: a cube with 8 cm edges. The box maker prints the net on a big sheet of card." visual={<NetFlat net="cross" />} qs={[w('How many squares are in the net?', 6, 4, 8), w('Area of the card for one box (6 squares of 8 cm by 8 cm)?', '384 cm²', '64 cm²', '512 cm²'), w('Why do real nets have extra flaps?', 'to glue the box together', 'to make it heavier', 'for decoration')]} />),
    s('tent', 'A camping tent', 'TB 4B p. 102 · more', () => <AskAbout tag="mathematics around us" scene="park" intro="A ridge tent is a triangular prism." visual={<Solid kind="triPrism" />} qs={[w('How many triangle pieces of fabric?', 2, 3, 1), w('How many rectangle pieces (including the floor)?', 3, 2, 4), w('Which solid is a pyramid tent?', 'square pyramid', 'cube', 'cylinder')]} />),
  ]),
  section(C13, 'think', 'Predict before you fold.', { scene: 'paper', sprites: ['dice'] }, [
    s('opposite', 'Opposite faces', 'TB 4B p. 102', () => <AskAbout tag="thinking aloud" scene="paper" intro="On a dice, opposite faces add up to 7." visual={<NetFlat net="cross" />} qs={[w('If the centre square is 1, the face at the bottom of the cross (furthest down) is …', 6, 2, 5), w('If the left face is 3, the right face is …', 4, 3, 6)]} />, ['Fold the cross net in your head: the square two below the centre lands opposite it.']),
    s('claim', 'Who is right?', 'TB 4B p. 103', () => <ClaimVote prompt={<>Any 6 squares joined edge to edge make a net of a cube.</>} visual={<NetFlat net="row" />} claims={[{ who: 'bolt', text: 'True: 6 faces, 6 squares.', right: false }, { who: 'jessie', text: 'False: a row of 6 squares wraps around and overlaps.', right: true }]} why="There are exactly 11 different nets of a cube. A row of 6, or a 2 by 3 block, cannot fold into a cube." />),
  ]),
  section(C13, 'learnt', 'Prisms, pyramids, drawings and nets: a summary and a review.', { scene: 'space', sprites: ['trophy', 'star'] }, [
    s('learnt', 'What Have I Learnt?', 'TB 4B p. 104', () => (
      <Teach
        title="What have I learnt?"
        scene="sky"
        guide={{ who: 'ravi', text: 'Flat net, folded solid.' }}
        cards={[
          { head: 'prisms', body: 'Two identical bases, joined by rectangles.', visual: <Solid kind="triPrism" size={7} /> },
          { head: 'pyramids', body: 'One base, triangles meeting at the apex.', visual: <Solid kind="sqPyramid" size={7} /> },
          { head: 'nets', body: 'A net folds to make the solid.', visual: <NetFlat net="pyramid" /> },
        ]}
      />
    )),
    s('review', 'Review', 'TB 4B p. 104 · review', () => <Quiz title="review" qs={[{ prompt: 'Which solid does this net make?', visual: <NetFlat net="prism" />, options: ['triangular prism', 'triangular pyramid', 'cuboid'], answer: 'triangular prism' }, { prompt: 'How many edges does a cube have?', visual: <Solid kind="cube" size={6} />, options: [12, 8, 6], answer: 12 }, { prompt: 'Is a row of 6 squares a net of a cube?', visual: <NetFlat net="row" size={0.7} />, options: ['No', 'Yes'], answer: 'No' }]} />),
  ]),
]

const c13Tries: Deck[] = [
  letsTry(C13, 1, 'solids', '96', 'Prisms and pyramids', { scene: 'paper', sprites: ['cube'] },
    [s('a', 'Let’s Try 1', 'TB 4B p. 96', () => <AskAbout tag="prisms and pyramids" scene="paper" visual={(qi) => <Solid kind={(['cuboid', 'triPyramid', 'triPrism'] as const)[Math.min(qi, 2)]} />} qs={[w('Name this solid.', 'cuboid', 'cube', 'square pyramid'), w('Name this solid.', 'triangular pyramid', 'triangular prism', 'cone'), w('How many rectangular faces does it have?', 3, 2, 5)]} />)],
    [s('m1', 'more', 'more', () => <AskAbout tag="prisms and pyramids" scene="paper" visual={<Solid kind="hexPrism" />} qs={[w('How many faces?', 8, 6, 12), w('How many edges?', 18, 12, 6)]} />)]),
  letsTry(C13, 2, 'drawing', '98', 'Drawing solids', { scene: 'paper', sprites: ['cube'] },
    [s('a', 'Let’s Try 2', 'TB 4B p. 98', () => <AskAbout tag="drawing solids" scene="paper" visual={(qi) => <IsoDraw {...[isoBox(2, 1, 1), isoBox(3, 1, 2)][Math.min(qi, 1)]} />} qs={[w('This cuboid is ? units long, 1 wide, 1 high', 2, 3, 1), w('How many unit cubes?', 6, 5, 3)]} />)],
    [s('m1', 'more', 'more', () => <IsoDraw {...isoBox(4, 2, 2)} />)]),
  letsTry(C13, 3, 'nets', '101', 'Nets', { scene: 'paper', sprites: ['cube'] },
    [s('a', 'Let’s Try 3', 'TB 4B p. 101', () => <NetFold nets={['tshape', 'block', 'stairs', 'row']} ask />)],
    [s('m1', 'fold them all', 'more', () => <NetFold nets={['cuboid', 'prism', 'pyramid']} />)]),
]

const c13Tools: Deck[] = [
  tool(C13, 'p4-netfold', 'Fold a net', 'Fold nets of cubes, cuboids, prisms and pyramids in 3D.', 'nets', 'paper', ['cube'], () => <NetFold nets={['cross', 'stairs', 'tshape', 'row', 'block', 'cuboid', 'prism', 'pyramid']} />),
]

// ===========================================================================
// Chapter 14: Symmetry
// ===========================================================================

/** Cells plus their mirror image in the vertical line x = at. */
const symV = (cells: SCell[], at: number): SCell[] => [...cells, ...mirror(cells, 'v', at)]
const symH = (cells: SCell[], at: number): SCell[] => [...cells, ...mirror(cells, 'h', at)]

const HEART = symV([[2, 1], [3, 1], [1, 2], [2, 2], [3, 2], [1, 3], [2, 3], [3, 3], [2, 4], [3, 4], [3, 5], [1, 1, 'br'], [2, 0, 'br'], [3, 0, 'bl'], [3, 6, 'tr']], 4)
const BUTTERFLY = symV([[1, 1], [2, 1], [1, 2], [2, 2], [3, 2], [2, 3], [3, 3], [1, 4], [2, 4], [3, 4], [1, 5], [3, 1, 'bl']], 4)
const ARROW = symH([[0, 3], [1, 3], [2, 3], [3, 3], [4, 3], [5, 2], [4, 2, 'br'], [5, 1, 'br'], [6, 3, 'tl']], 4)
const LSHAPE: SCell[] = [[1, 1], [1, 2], [1, 3], [1, 4], [2, 4], [3, 4]]
const STEP: SCell[] = [[1, 1], [2, 1], [2, 2], [3, 2], [3, 3], [4, 3]]

const c14: Deck[] = [
  section(C14, 'opener', 'Butterflies, leaves, faces and buildings: one half is a mirror image of the other.', { scene: 'garden', sprites: ['butterfly', 'leaf'] }, [
    s('butterfly', 'A butterfly', 'TB 4B p. 105', () => (
      <Story
        scene="garden"
        cast={[{ who: 'jessie', x: 16 }, { who: 'pip', x: 80, flip: true }]}
        lines={[
          { who: 'jessie', text: 'If I fold a picture of a butterfly down the middle, the two wings match exactly.', show: <CellFig cells={BUTTERFLY} cols={8} rows={7} colour="#a565f0" /> },
          { who: 'pip', text: 'It is a *symmetric figure*. The fold line is a *line of symmetry*.', show: <CellFig cells={BUTTERFLY} cols={8} rows={7} colour="#a565f0" lines={[{ axis: 'v', at: 4 }]} /> },
          { who: 'jessie', text: 'Each point on one side has a partner the *same distance* from the line on the other side.', show: <CellFig cells={BUTTERFLY} cols={8} rows={7} colour="#a565f0" lines={[{ axis: 'v', at: 4 }]} /> },
        ]}
      />
    )),
  ], 10),
  section(C14, 'lines', 'Test for symmetry by folding: the two halves must match exactly. The line of symmetry can be vertical, horizontal or slanting.', { scene: 'paper', sprites: ['star'] }, [
    s('fold', 'Fold to test', 'TB 4B pp. 106–107', () => <FoldTest figs={[{ name: 'heart', cells: HEART, cols: 8, rows: 7, axis: 'v', at: 4 }, { name: 'L-shape', cells: LSHAPE, cols: 5, rows: 6, axis: 'v', at: 2 }, { name: 'arrow', cells: ARROW, cols: 8, rows: 8, axis: 'h', at: 4 }, { name: 'staircase', cells: STEP, cols: 6, rows: 5, axis: 'h', at: 2 }]} />, ['A dashed line drawn in the wrong place is NOT a line of symmetry, even if the halves are the same size.']),
    s('letters', 'Letters and numbers', 'TB 4B p. 107', () => <AskAbout tag="lines of symmetry" scene="paper" visual={(qi) => row(<><GlyphLine text={['A', 'B', 'H', 'S'][Math.min(qi, 3)]} axis={(['v', 'h', 'v', undefined] as const)[Math.min(qi, 3)]} /></>)} qs={[w('Is the dashed line a line of symmetry of A?', 'Yes', 'No'), w('Is the dashed line a line of symmetry of B?', 'Yes', 'No'), w('Does H have another line of symmetry, across the middle?', 'Yes', 'No'), w('Does S have a line of symmetry?', 'No', 'Yes, vertical', 'Yes, horizontal')]} />, ['S looks the same when turned upside down, but it has no fold line.']),
    s('shapes', 'Shapes we know', 'TB 4B p. 107 · more', () => <AskAbout tag="lines of symmetry" scene="paper" visual={row(<><CellFig cells={[[0, 0], [1, 0], [0, 1], [1, 1]]} cols={2} rows={2} lines={[{ axis: 'v', at: 1 }, { axis: 'h', at: 1 }, { axis: 'd' }, { axis: 'a' }]} colour="#78c8ff" size={1.6} /><CellFig cells={[[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]]} cols={3} rows={2} lines={[{ axis: 'v', at: 1.5 }, { axis: 'h', at: 1 }]} colour="#ffd23f" size={1.4} /></>)} qs={[w('How many lines of symmetry does a square have?', 4, 2, 1), w('How many lines of symmetry does a (non-square) rectangle have?', 2, 4, 1), w('Is a diagonal of a rectangle a line of symmetry?', 'No', 'Yes')]} />),
  ]),
  section(C14, 'complete', 'Complete a symmetric figure: each square is matched the same distance away on the other side of the line.', { scene: 'paper', sprites: ['star'] }, [
    s('v', 'About a vertical line', 'TB 4B p. 108', () => <SymComplete cells={[[1, 1], [2, 1], [3, 1], [3, 2], [2, 3], [3, 3], [3, 4]]} cols={8} rows={6} axis="v" at={4} name="rocket" />),
    s('h', 'About a horizontal line', 'TB 4B p. 109', () => <SymComplete cells={[[1, 0], [2, 1], [3, 1], [4, 2], [1, 2], [5, 2]]} cols={7} rows={6} axis="h" at={3} name="figure" />),
    s('v2', 'Another', 'TB 4B p. 109 · more', () => <SymComplete cells={[[0, 2], [1, 1], [1, 2], [1, 3], [2, 0], [2, 2], [2, 4], [3, 2]]} cols={8} rows={5} axis="v" at={4} name="snowflake" />),
  ]),
  section(C14, 'around', 'Logos, flags, buildings and nature: symmetry in design.', { scene: 'class', sprites: ['flower', 'star'] }, [
    s('design', 'Designs around us', 'TB 4B p. 110', () => <AskAbout tag="mathematics around us" scene="class" intro="Designers use symmetry because it looks balanced." visual={row(<><CellFig cells={HEART} cols={8} rows={7} colour="#e8423f" size={0.8} /><CellFig cells={ARROW} cols={8} rows={8} colour="#3f81e8" size={0.8} /></>)} qs={[w('A road sign arrow pointing right has a line of symmetry that is …', 'horizontal', 'vertical', 'slanting'), w('Which word has a vertical line of symmetry when written in capitals?', 'MOM', 'DAD', 'CAT'), w('Which number has a horizontal line of symmetry?', '3', '7', '4')]} />),
    s('nature', 'In nature', 'TB 4B p. 110 · more', () => <AskAbout tag="mathematics around us" scene="garden" visual={<CellFig cells={BUTTERFLY} cols={8} rows={7} colour="#a565f0" lines={[{ axis: 'v', at: 4 }]} />} qs={[w('A human face is roughly symmetric about a … line.', 'vertical', 'horizontal'), w('Which has a line of symmetry?', 'a leaf', 'a shoelace knot', 'a splash of paint'), w('Why might animals be symmetric?', 'to move in a straight line and balance', 'to look like letters', 'no reason')]} />),
  ]),
  section(C14, 'think', 'Is it symmetric, or just the same size on both sides?', { scene: 'paper', sprites: ['dice'] }, [
    s('claim', 'Who is right?', 'TB 4B p. 111', () => <ClaimVote prompt={<>Is the dashed line a line of symmetry?</>} visual={<CellFig cells={STEP} cols={6} rows={5} colour="#ffb36b" lines={[{ axis: 'v', at: 2.5 }]} />} claims={[{ who: 'ravi', text: 'Yes: there are 3 squares on each side.', right: false }, { who: 'jessie', text: 'No: fold it and the halves do not land on each other.', right: true }]} why="Having the same number of squares on each side is not enough. Every square must land on a square when folded." />),
  ]),
  section(C14, 'learnt', 'Symmetric figures, lines of symmetry and completing figures: a summary and a review.', { scene: 'space', sprites: ['trophy', 'star'] }, [
    s('learnt', 'What Have I Learnt?', 'TB 4B p. 112', () => (
      <Teach
        title="What have I learnt?"
        scene="sky"
        guide={{ who: 'pip', text: 'Fold, and the halves match.' }}
        cards={[
          { head: 'symmetric figure', body: 'Fold along a line; the two halves match exactly.', visual: <CellFig cells={HEART} cols={8} rows={7} colour="#e8423f" lines={[{ axis: 'v', at: 4 }]} /> },
          { head: 'completing', body: 'Count the squares from the line; match them on the other side.', visual: <CellFig cells={ARROW} cols={8} rows={8} colour="#3f81e8" lines={[{ axis: 'h', at: 4 }]} /> },
        ]}
      />
    )),
    s('review', 'Review', 'TB 4B p. 112 · review', () => <Quiz title="review" qs={[{ prompt: 'Is the dashed line a line of symmetry?', visual: <CellFig cells={HEART} cols={8} rows={7} colour="#e8423f" lines={[{ axis: 'v', at: 4 }]} />, options: ['Yes', 'No'], answer: 'Yes' }, { prompt: 'Is the dashed line a line of symmetry?', visual: <CellFig cells={LSHAPE} cols={5} rows={6} colour="#2e8a3c" lines={[{ axis: 'v', at: 2 }]} />, options: ['No', 'Yes'], answer: 'No' }, { prompt: 'Which letter has a horizontal line of symmetry?', visual: <GlyphLine text="E" axis="h" />, options: ['E', 'A', 'N'], answer: 'E' }]} />),
  ]),
]

const c14Tries: Deck[] = [
  letsTry(C14, 1, 'lines', '107', 'Lines of symmetry', { scene: 'paper', sprites: ['star'] },
    [s('a', 'Let’s Try 1', 'TB 4B p. 107', () => <FoldTest figs={[{ name: 'butterfly', cells: BUTTERFLY, cols: 8, rows: 7, axis: 'v', at: 4 }, { name: 'staircase', cells: STEP, cols: 6, rows: 5, axis: 'v', at: 3 }, { name: 'arrow', cells: ARROW, cols: 8, rows: 8, axis: 'h', at: 4 }]} />)],
    [s('m1', 'letters', 'more', () => <AskAbout tag="lines of symmetry" scene="paper" visual={(qi) => <GlyphLine text={['T', 'D', 'X'][Math.min(qi, 2)]} axis={(['v', 'h', 'v'] as const)[Math.min(qi, 2)]} />} qs={[w('Is the dashed line a line of symmetry of T?', 'Yes', 'No'), w('Of D?', 'Yes', 'No'), w('Of X?', 'Yes', 'No')]} />)]),
  letsTry(C14, 2, 'complete', '109', 'Complete the figures', { scene: 'paper', sprites: ['star'] },
    [s('a', 'Let’s Try 2(a)', 'TB 4B p. 109', () => <SymComplete cells={[[2, 0], [3, 0], [1, 1], [3, 1], [3, 2], [2, 3], [3, 3]]} cols={8} rows={5} axis="v" at={4} name="figure" />), s('b', 'Let’s Try 2(b)', 'TB 4B p. 109', () => <SymComplete cells={[[0, 0], [1, 0], [2, 1], [3, 1], [3, 2]]} cols={5} rows={6} axis="h" at={3} name="figure" />)],
    [s('m1', 'more', 'more', () => <SymComplete cells={[[1, 0], [2, 1], [3, 2], [2, 2], [3, 3]]} cols={8} rows={5} axis="v" at={4} name="crown" />)]),
]

const c14Tools: Deck[] = [
  tool(C14, 'p4-fold', 'Fold test', 'Fold a figure along a line to test for symmetry.', 'lines', 'paper', ['star'], () => <FoldTest figs={[{ name: 'heart', cells: HEART, cols: 8, rows: 7, axis: 'v', at: 4 }, { name: 'L-shape', cells: LSHAPE, cols: 5, rows: 6, axis: 'v', at: 2 }, { name: 'butterfly', cells: BUTTERFLY, cols: 8, rows: 7, axis: 'v', at: 4 }]} />),
  tool(C14, 'p4-symcomplete', 'Complete a symmetric figure', 'Tap squares to finish the mirror image.', 'complete', 'paper', ['star'], () => <SymComplete cells={[[1, 1], [2, 1], [2, 2], [3, 2], [3, 3], [1, 4], [2, 4], [3, 4]]} cols={8} rows={6} axis="v" at={4} name="figure" />),
]

export const P4_DECKS_B2: Deck[] = [...c12, ...c12Tries, ...c12Tools, ...c13, ...c13Tries, ...c13Tools, ...c14, ...c14Tries, ...c14Tools]
