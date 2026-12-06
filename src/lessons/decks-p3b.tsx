import type { ReactNode } from 'react'
import type { Chapter, Deck } from './decks'
import { Sprite } from './pixel'
import { Story, Teach } from './scenes'
import { Quiz } from './comparing'
import { chapter, letsTry, s, section, tool } from './decks-tb'
import { ClaimVote } from './shapes'
import { AskAbout, Frac, type AskQ } from './b1b'
import { AngleMaker, AngleSort, AngleSvg, EquivFind, FracAddSub, FracBars, FracOrder, GridLines, LinePairs, SimplifyIt, WhichLine, opts } from './p3'
import { ClockFace } from './b1b'
import { FracShape } from './p2'
import {
  AngleHunt,
  Bottles,
  DataBoard,
  ESTATE_MAP,
  FLAT_PLAN,
  MapAsk,
  MapPairHunt,
  PLAYGROUND_ANGLES,
  PLAYGROUND_ART,
  PlanAsk,
  RecipeCard,
  SCHOOL_PLAN,
  STREET_ANGLES,
  STREET_ART,
  ShelfLabel,
  ShelfRow,
  Snap,
  TOWN_MAP,
} from './around'

/**
 * Primary Mathematics Textbook 3B, chapters 8 to 10: Angles, Perpendicular
 * and Parallel Lines, and Fractions (equivalent fractions, simplest form,
 * comparing and ordering, adding and subtracting). The book's maths in the
 * book's order; our own people, objects and pictures.
 */

const row = (children: ReactNode) => <div style={{ display: 'flex', gap: '1em', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>{children}</div>
const eq = (text: string) => <div className="lx-eq">{text}</div>
const w = (ask: ReactNode, answer: string | number, ...wrong: (string | number)[]): AskQ => ({ ask, options: opts(answer, ...wrong), answer })

type P = [number, number]
const seg = (a: P, b: P, n: string) => ({ a, b, name: [n[0], n[1]] as [string, string] })

export const P3_CHAPTERS_B: Chapter[] = [
  chapter(8, 'Angles', 'pp. 2–9', [
    ['opener', 'Chapter Opener', 'pp. 2–3'],
    ['concept', 'Concept of Angles', 'pp. 4–5'],
    ['kinds', 'Acute Angle, Right Angle and Obtuse Angle', 'pp. 6–7'],
    ['around', 'Mathematics Around Us', 'p. 7'],
    ['think', 'Thinking Aloud', 'p. 8'],
    ['learnt', 'What Have I Learnt?', 'p. 9'],
  ], '3B'),
  chapter(9, 'Perpendicular and Parallel Lines', 'pp. 10–21', [
    ['opener', 'Chapter Opener', 'pp. 10–11'],
    ['perp', 'Perpendicular Lines', 'pp. 12–13'],
    ['drawperp', 'Drawing Perpendicular Lines', 'p. 14'],
    ['parallel', 'Parallel Lines', 'pp. 15–16'],
    ['drawpar', 'Drawing Parallel Lines', 'p. 17'],
    ['hv', 'Horizontal and Vertical Lines', 'p. 18'],
    ['around', 'Mathematics Around Us', 'p. 19'],
    ['think', 'Thinking Aloud', 'p. 20'],
    ['learnt', 'What Have I Learnt?', 'p. 21'],
  ], '3B'),
  chapter(10, 'Fractions', 'pp. 22–45', [
    ['opener', 'Chapter Opener', 'pp. 22–23'],
    ['equiv', 'Equivalent Fractions', 'pp. 24–29'],
    ['simplify', 'Simplifying Fractions', 'pp. 30–31'],
    ['compare', 'Comparing and Ordering Fractions', 'pp. 32–37'],
    ['addsub', 'Addition and Subtraction of Fractions', 'pp. 38–40'],
    ['around', 'Mathematics Around Us', 'p. 41'],
    ['think', 'Thinking Aloud', 'pp. 42–43'],
    ['learnt', 'What Have I Learnt?', 'pp. 44–45'],
  ], '3B'),
]

const [C8, C9, C10] = P3_CHAPTERS_B

// ===========================================================================
// Chapter 8: Angles
// ===========================================================================

const c8: Deck[] = [
  section(C8, 'opener', 'Scissors, clock hands, a door opening: where do two lines meet at a point?', { scene: 'class', sprites: ['paintbrush', 'book'] }, [
    s('craft', 'Craft time', 'TB 3B pp. 2–3', () => (
      <Story
        scene="class"
        cast={[{ who: 'jessie', x: 16 }, { who: 'pip', x: 78, flip: true }]}
        lines={[
          { who: 'jessie', text: 'When I open my scissors, the two blades make an *angle*.', show: <AngleSvg deg={35} size={9} /> },
          { who: 'pip', text: 'Open them wider and the angle gets *bigger*. The blades do not need to be longer!', show: <AngleSvg deg={100} size={9} colour="#e06f16" /> },
          { who: 'jessie', text: 'Where else can we see angles? The corner of a book, a clock’s hands, a door opening…', show: row(<><Sprite name="book" size={3.4} /><AngleSvg deg={90} size={5} colour="#2f8a42" /></>) },
        ]}
      />
    )),
  ], 10),
  section(C8, 'concept', 'An angle is made by two lines meeting at a point. Its size is how far one arm turns from the other.', { scene: 'paper', sprites: ['star'] }, [
    s('what', 'What is an angle?', 'TB 3B p. 4', () => (
      <Teach
        title="An angle"
        scene="sky"
        guide={{ who: 'bolt', text: 'The size is the turn, not the length of the arms.' }}
        cards={[
          { head: 'two lines meet', body: 'Two straight lines meeting at a point make an angle.', visual: <AngleSvg deg={50} size={7} /> },
          { head: 'a bigger turn', body: 'The more one arm turns, the bigger the angle.', visual: <AngleSvg deg={120} size={7} colour="#e06f16" /> },
          { head: 'arms do not matter', body: 'Short arms or long arms: the same turn is the same angle.', visual: row(<><AngleSvg deg={50} size={4.5} /><AngleSvg deg={50} size={7} /></>) },
        ]}
      />
    )),
    s('bigger', 'Which angle is bigger?', 'TB 3B p. 5', () => <AskAbout tag="angles" scene="paper" visual={row(<><div><AngleSvg deg={40} size={7} /><b>A</b></div><div><AngleSvg deg={75} rot={30} size={5} colour="#e8423f" /><b>B</b></div><div><AngleSvg deg={110} rot={10} size={6} colour="#2f8a42" /><b>C</b></div></>)} qs={[w('Which angle is the biggest?', 'C', 'A', 'B'), w('Which angle is the smallest?', 'A', 'B', 'C'), w('Does a longer arm make a bigger angle?', 'no', 'yes')]} />),
    s('shapes', 'Angles in shapes', 'TB 3B p. 5', () => <AskAbout tag="angles in shapes" scene="paper" visual={row(<><svg viewBox="0 0 120 100" width="120"><polygon points="10,90 110,90 60,10" fill="#ffd9a0" stroke="#1d2238" strokeWidth="3" /></svg><svg viewBox="0 0 120 100" width="120"><rect x="10" y="20" width="100" height="60" fill="#c9e7ff" stroke="#1d2238" strokeWidth="3" /></svg><svg viewBox="0 0 120 120" width="110"><polygon points="60,8 112,46 92,108 28,108 8,46" fill="#c8f0c0" stroke="#1d2238" strokeWidth="3" /></svg></>)} qs={[w('How many angles does a triangle have?', 3, 4, 2), w('How many angles does a rectangle have?', 4, 3, 5), w('How many angles does a 5-sided shape have?', 5, 4, 6)]} />, ['A shape has as many angles as sides.']),
  ]),
  section(C8, 'kinds', 'Compare with a right angle: smaller is acute, bigger is obtuse.', { scene: 'paper', sprites: ['book'] }, [
    s('kinds', 'Three kinds of angle', 'TB 3B p. 6', () => (
      <Teach
        title="Acute, right and obtuse"
        scene="sky"
        guide={{ who: 'jessie', text: 'Fold a paper into a right angle to check.' }}
        cards={[
          { head: 'right angle', body: 'A quarter turn, like the corner of a book. Marked with a small square.', visual: <AngleSvg deg={90} size={7} colour="#2f8a42" /> },
          { head: 'acute angle', body: 'Smaller than a right angle.', visual: <AngleSvg deg={45} size={7} /> },
          { head: 'obtuse angle', body: 'Bigger than a right angle.', visual: <AngleSvg deg={130} size={7} colour="#e06f16" /> },
        ]}
      />
    )),
    s('sort', 'Sort the angles', 'TB 3B pp. 6–7', () => <AngleSort items={[{ deg: 90, rot: 20 }, { deg: 30, rot: 60 }, { deg: 150 }, { deg: 70, rot: 200 }, { deg: 90, rot: 135 }, { deg: 115, rot: 40 }]} />, ['Turning the page does not change the angle.']),
    s('maker', 'Make an angle', 'TB 3B p. 6', () => <AngleMaker />),
  ]),
  section(C8, 'around', 'Angles are everywhere once you look: in the playground, on the street, on a clock and in a staircase.', { scene: 'park', sprites: ['kite', 'book'] }, [
    s('playground', 'Angle hunt: the playground', 'TB 3B p. 7', () => (
      <AngleHunt
        title="Rise Park playground"
        art={PLAYGROUND_ART}
        spots={PLAYGROUND_ANGLES}
        caption="Seven corners are ringed. Tap one and say what kind of angle it makes."
      />
    ), ['Give each pair a paper right-angle tester: fold a scrap of paper twice and the corner is a right angle.', 'The lamp post is the one everybody is sure about. The see-saw changes as it tips — ask why that is.']),
    s('street', 'Angle hunt: the street corner', 'TB 3B p. 7', () => (
      <AngleHunt
        title="Mango Road at Fig Street"
        art={STREET_ART}
        spots={STREET_ANGLES}
        caption="A shophouse roof, a window, a railing, a traffic-light post and a ladder leaning on a wall."
      />
    ), ['The leaning ladder makes an acute angle on one side and an obtuse angle on the other: both are there.']),
    s('clock', 'Angles on the clock', 'TB 3B p. 7', () => (
      <AskAbout
        tag="mathematics around us"
        scene="class"
        intro="The two hands of a clock make an angle, and it changes all day."
        visual={(qi) => {
          const times: [number, number][] = [[3, 0], [4, 0], [1, 0], [6, 0], [9, 0]]
          const [h, m] = times[Math.min(qi, times.length - 1)]
          return (
            <Snap title="classroom clock" kicker={`${h}:${String(m).padStart(2, '0')}`} caption="Look at the angle between the hour hand and the minute hand.">
              <div style={{ display: 'grid', placeItems: 'center', padding: '0.6em' }}>
                <ClockFace h={h} m={m} size={12} />
              </div>
            </Snap>
          )
        }}
        qs={[
          w('At 3 o’clock the hands make …', 'a right angle', 'an acute angle', 'an obtuse angle'),
          w('At 4 o’clock the hands make …', 'an obtuse angle', 'a right angle', 'an acute angle'),
          w('At 1 o’clock the hands make …', 'an acute angle', 'a right angle', 'an obtuse angle'),
          w('At 6 o’clock the hands make …', 'a straight line', 'a right angle', 'an acute angle'),
          w('At 9 o’clock the hands make …', 'a right angle', 'an acute angle', 'an obtuse angle'),
        ]}
      />
    ), ['Every hour mark is 30°. Children do not need the number, but counting hour marks is a good check.']),
    s('ramp', 'Steps, ramps and roofs', 'TB 3B p. 7', () => (
      <AskAbout
        tag="mathematics around us"
        scene="paper"
        intro="Builders choose angles on purpose."
        visual={
          <Snap title="three things a builder makes" caption="A wheelchair ramp, a staircase and a roof.">
            <svg viewBox="0 0 160 66" style={{ width: '100%' }}>
              <rect x={0} y={0} width={160} height={66} fill="#eaf3fb" />
              <rect x={0} y={54} width={160} height={12} fill="#cfd6e6" />
              {/* ramp */}
              <path d="M6 54 L48 54 L48 44 Z" fill="#d7d2c4" stroke="#1d2238" strokeWidth={1} />
              <text x={27} y={62} fontSize={5} fontWeight={800} textAnchor="middle" fill="#3a4466">ramp</text>
              {/* stairs */}
              {[0, 1, 2, 3].map((i) => (
                <rect key={i} x={62 + i * 7} y={54 - (i + 1) * 5} width={7} height={(i + 1) * 5} fill="#e4ddcc" stroke="#1d2238" strokeWidth={0.9} />
              ))}
              <text x={76} y={62} fontSize={5} fontWeight={800} textAnchor="middle" fill="#3a4466">steps</text>
              {/* roof */}
              <rect x={110} y={34} width={40} height={20} fill="#f0e3cd" stroke="#1d2238" strokeWidth={1} />
              <path d="M106 34 L130 20 L154 34 Z" fill="#c8705a" stroke="#1d2238" strokeWidth={1} />
              <text x={130} y={62} fontSize={5} fontWeight={800} textAnchor="middle" fill="#3a4466">roof</text>
            </svg>
          </Snap>
        }
        qs={[
          w('The slope of the ramp meets the ground at …', 'an acute angle', 'a right angle', 'an obtuse angle'),
          w('Each step meets the next at …', 'a right angle', 'an acute angle', 'an obtuse angle'),
          w('The two slopes of the roof meet at …', 'an obtuse angle', 'a right angle', 'an acute angle'),
          w('A gentler ramp would make an angle that is …', 'smaller', 'bigger', 'the same'),
        ]}
      />
    ), ['A ramp has to be gentle, so its angle is small. A staircase can be steep, so its angles are right angles.']),
  ]),
  section(C8, 'think', 'Tangram pieces: how many right angles?', { scene: 'paper', sprites: ['gem'] }, [
    s('tangram', 'Thinking aloud', 'TB 3B p. 8', () => <ClaimVote prompt={<>A square is cut into two triangles along a diagonal. <b>How many right angles do the two triangles have altogether?</b></>} visual={<svg viewBox="0 0 120 120" width="160"><rect x="10" y="10" width="100" height="100" fill="#ffd9a0" stroke="#1d2238" strokeWidth="3" /><line x1="10" y1="110" x2="110" y2="10" stroke="#e8423f" strokeWidth="3" strokeDasharray="6 4" /></svg>} claims={[{ who: 'pip', text: '4, like the square.', right: false }, { who: 'ravi', text: '2: one in each triangle. The other corners are cut in half.', right: true }]} why="Each triangle keeps one whole corner of the square. The two cut corners become acute angles." />),
  ]),
  section(C8, 'learnt', 'Angles: what they are, and acute, right and obtuse. A review.', { scene: 'space', sprites: ['trophy'] }, [
    s('learnt', 'What Have I Learnt?', 'TB 3B p. 9', () => (
      <Teach
        title="What have I learnt?"
        scene="sky"
        guide={{ who: 'bolt', text: 'Compare with a right angle.' }}
        cards={[
          { head: 'acute', body: 'smaller than a right angle', visual: <AngleSvg deg={40} size={5} /> },
          { head: 'right', body: 'a quarter turn', visual: <AngleSvg deg={90} size={5} colour="#2f8a42" /> },
          { head: 'obtuse', body: 'bigger than a right angle', visual: <AngleSvg deg={140} size={5} colour="#e06f16" /> },
        ]}
      />
    )),
    s('review', 'Review', 'TB 3B p. 9 · review', () => <Quiz title="review" qs={[{ prompt: 'What kind of angle is this?', visual: <AngleSvg deg={160} size={7} />, options: ['acute', 'right', 'obtuse'], answer: 'obtuse' }, { prompt: 'What kind of angle is this?', visual: <AngleSvg deg={90} rot={45} size={7} />, options: ['acute', 'right', 'obtuse'], answer: 'right' }, { prompt: 'How many angles does a square have?', visual: <AngleSvg deg={90} size={5} />, options: [4, 2, 3], answer: 4 }]} />),
  ]),
]

const c8Tries: Deck[] = [
  letsTry(C8, 1, 'kinds', '7', 'Acute, right or obtuse?', { scene: 'paper', sprites: ['star'] },
    [s('a', 'Let’s Try 1', 'TB 3B p. 7', () => <AngleSort items={[{ deg: 60, label: 'a' }, { deg: 90, rot: 30, label: 'b' }, { deg: 120, rot: 10, label: 'c' }, { deg: 20, rot: 100, label: 'd' }]} />)],
    [s('m1', 'more', 'more', () => <AngleSort items={[{ deg: 100, rot: 250 }, { deg: 85, rot: 0 }, { deg: 90, rot: 180 }]} />)]),
]

const c8Tools: Deck[] = [tool(C8, 'p3-angle', 'Make an angle', 'Turn an arm; name the angle.', 'kinds', 'paper', ['star'], () => <AngleMaker />)]

// ===========================================================================
// Chapter 9: Perpendicular and Parallel Lines
// ===========================================================================

const PERP_PAIRS: [ReturnType<typeof seg>, ReturnType<typeof seg>][] = [
  [seg([1, 1], [1, 5], 'AB'), seg([1, 5], [6, 5], 'BC')],
  [seg([2, 2], [5, 5], 'PQ'), seg([5, 1], [2, 4], 'RS')],
  [seg([1, 3], [8, 3], 'KL'), seg([4, 1], [6, 6], 'MN')],
  [seg([1, 1], [7, 1], 'EF'), seg([1, 4], [7, 4], 'GH')],
]
const PAR_PAIRS: [ReturnType<typeof seg>, ReturnType<typeof seg>][] = [
  [seg([1, 1], [4, 4], 'AB'), seg([4, 1], [7, 4], 'CD')],
  [seg([1, 2], [1, 6], 'EF'), seg([5, 1], [5, 5], 'GH')],
  [seg([1, 5], [6, 3], 'JK'), seg([2, 1], [7, 4], 'LM')],
  [seg([2, 1], [4, 5], 'PQ'), seg([5, 1], [7, 5], 'RS')],
]

const c9: Deck[] = [
  section(C9, 'opener', 'Rail tracks, window frames, road crossings: lines that meet at right angles, and lines that never meet.', { scene: 'rail', sprites: ['tram', 'tram'] }, [
    s('rail', 'At the station', 'TB 3B pp. 10–11', () => (
      <Story
        scene="rail"
        cast={[{ who: 'ravi', x: 16 }, { who: 'bolt', x: 78, flip: true }]}
        lines={[
          { who: 'ravi', text: 'The two rails of a track never meet, however far they go. They are *parallel*.', show: <GridLines segs={[{ ...seg([0, 2], [9, 2], 'AB'), arrows: true }, { ...seg([0, 4], [9, 4], 'CD'), arrows: true }]} rows={6} cols={9} size={0.7} /> },
          { who: 'bolt', text: 'The sleepers cross the rails at *right angles*. They are *perpendicular* to the rails.', show: <GridLines segs={[seg([0, 2], [9, 2], 'AB'), seg([4, 0], [4, 6], 'PQ')]} rows={6} cols={9} size={0.7} /> },
          { who: 'ravi', text: 'Look for parallel and perpendicular lines on windows, floors and roads.', show: row(<><Sprite name="tram" size={3.4} /><Sprite name="bus" size={3.4} /></>) },
        ]}
      />
    )),
  ], 10),
  section(C9, 'perp', 'Perpendicular lines meet at a right angle. We write AB ⊥ BC.', { scene: 'paper', sprites: ['star'] }, [
    s('what', 'Perpendicular lines', 'TB 3B p. 12', () => (
      <Teach
        title="Perpendicular lines"
        scene="sky"
        guide={{ who: 'jessie', text: 'Check with the corner of a set square.' }}
        cards={[
          { head: 'a right angle', body: 'AB and BC meet at a right angle.', visual: <GridLines segs={[PERP_PAIRS[0][0], PERP_PAIRS[0][1]]} cols={7} rows={6} size={0.6} /> },
          { head: 'we write', body: 'AB ⊥ BC, read “AB is perpendicular to BC”.', visual: eq('AB ⊥ BC') },
          { head: 'slanted too', body: 'Perpendicular lines need not be across and up.', visual: <GridLines segs={[PERP_PAIRS[1][0], PERP_PAIRS[1][1]]} cols={7} rows={6} size={0.6} /> },
        ]}
      />
    )),
    s('pairs', 'Perpendicular or not?', 'TB 3B pp. 12–13', () => <LinePairs pairs={PERP_PAIRS} intro="Do they meet at a right angle?" />),
    s('shape', 'In a shape', 'TB 3B p. 13', () => <AskAbout tag="perpendicular lines" scene="paper" intro="ABCD is a rectangle." visual={<GridLines segs={[seg([1, 1], [7, 1], 'AB'), seg([7, 1], [7, 5], 'BC'), seg([7, 5], [1, 5], 'CD'), seg([1, 5], [1, 1], 'DA')]} cols={8} rows={6} />} qs={[w('Which line is perpendicular to AB?', 'BC', 'CD', 'AB'), w('How many pairs of perpendicular lines are in a rectangle?', 4, 2, 1)]} />),
  ]),
  section(C9, 'drawperp', 'Draw a perpendicular line with a set square, or on a square grid.', { scene: 'paper', sprites: ['pencil'] }, [
    s('steps', 'Using a set square', 'TB 3B p. 14', () => (
      <Teach
        title="Draw a line perpendicular to AB through C"
        scene="sky"
        guide={{ who: 'bolt', text: 'Keep the ruler still; slide the set square.' }}
        cards={[
          { head: 'step 1', body: 'Place one edge of the set square along AB.', visual: eq('edge on AB') },
          { head: 'step 2', body: 'Put a ruler against the other edge, then slide the set square along it until it reaches C.', visual: eq('slide to C') },
          { head: 'step 3', body: 'Draw the line through C along the set square. Label it.', visual: eq('CD ⊥ AB') },
        ]}
      />
    )),
    s('which', 'Which is drawn correctly?', 'TB 3B p. 14', () => <WhichLine base={seg([1, 5], [9, 5], 'AB')} through={[4, 1]} candidates={[[6, 5], [4, 5], [2, 5]]} kind="perpendicular" />),
    s('slant', 'On a slant', 'TB 3B p. 14', () => <WhichLine base={seg([1, 1], [5, 5], 'PQ')} through={[6, 1]} candidates={[[3, 4], [6, 5], [8, 4]]} kind="perpendicular" />),
  ]),
  section(C9, 'parallel', 'Parallel lines stay the same distance apart and never meet. We write AB // CD.', { scene: 'paper', sprites: ['star'] }, [
    s('what', 'Parallel lines', 'TB 3B p. 15', () => (
      <Teach
        title="Parallel lines"
        scene="sky"
        guide={{ who: 'pip', text: 'Arrows on the lines show they are parallel.' }}
        cards={[
          { head: 'never meet', body: 'However far we draw them, AB and CD never meet.', visual: <GridLines segs={[{ ...PAR_PAIRS[0][0], arrows: true }, { ...PAR_PAIRS[0][1], arrows: true }]} cols={8} rows={6} size={0.6} /> },
          { head: 'we write', body: 'AB // CD, read “AB is parallel to CD”.', visual: eq('AB // CD') },
          { head: 'count the squares', body: 'On a grid, both lines go the same number across for the same number up.', visual: eq('3 across, 3 up') },
        ]}
      />
    )),
    s('pairs', 'Parallel or not?', 'TB 3B pp. 15–16', () => <LinePairs pairs={PAR_PAIRS} intro="Will they ever meet?" />),
    s('letters', 'Parallel lines in letters', 'TB 3B p. 16', () => <AskAbout tag="parallel lines" scene="paper" visual={row(<>{eq('E')}{eq('H')}{eq('N')}{eq('Z')}{eq('V')}</>)} qs={[w('Which letter has no parallel lines?', 'V', 'H', 'E'), w('How many lines parallel to each other does E have?', 3, 2, 4), w('Which letter has both parallel and perpendicular lines?', 'H', 'V', 'Z')]} />),
  ]),
  section(C9, 'drawpar', 'Draw a parallel line with a set square and a ruler, or on a square grid.', { scene: 'paper', sprites: ['pencil'] }, [
    s('steps', 'Using a set square', 'TB 3B p. 17', () => (
      <Teach
        title="Draw a line parallel to AB through C"
        scene="sky"
        guide={{ who: 'jessie', text: 'Slide, do not turn!' }}
        cards={[
          { head: 'step 1', body: 'Place one edge of the set square along AB.', visual: eq('edge on AB') },
          { head: 'step 2', body: 'Put a ruler against another edge. Slide the set square along the ruler to C.', visual: eq('slide to C') },
          { head: 'step 3', body: 'Draw the line through C. Label it CD.', visual: eq('CD // AB') },
        ]}
      />
    )),
    s('which', 'Which is drawn correctly?', 'TB 3B p. 17', () => <WhichLine base={seg([1, 1], [4, 4], 'AB')} through={[5, 1]} candidates={[[8, 3], [8, 4], [7, 4]]} kind="parallel" />),
  ]),
  section(C9, 'hv', 'Horizontal lines go across like the horizon; vertical lines go straight up and down.', { scene: 'park', sprites: ['tree'] }, [
    s('what', 'Horizontal and vertical', 'TB 3B p. 18', () => (
      <Teach
        title="Horizontal and vertical lines"
        scene="sky"
        guide={{ who: 'ravi', text: 'A horizontal line is perpendicular to a vertical line.' }}
        cards={[
          { head: 'horizontal', body: 'Across, like the line where the sea meets the sky.', visual: <GridLines segs={[seg([1, 3], [7, 3], 'AB')]} cols={8} rows={6} size={0.6} /> },
          { head: 'vertical', body: 'Straight up and down, like a hanging plumb line.', visual: <GridLines segs={[seg([4, 1], [4, 5], 'CD')]} cols={8} rows={6} size={0.6} /> },
        ]}
      />
    )),
    s('which', 'Horizontal, vertical or neither?', 'TB 3B p. 18', () => <AskAbout tag="horizontal and vertical" scene="paper" visual={<GridLines segs={[seg([1, 1], [5, 1], 'AB'), seg([7, 1], [7, 5], 'CD'), seg([1, 3], [4, 5], 'EF')]} cols={9} rows={6} />} qs={[w('Line AB is …', 'horizontal', 'vertical', 'neither'), w('Line CD is …', 'vertical', 'horizontal', 'neither'), w('Line EF is …', 'neither', 'horizontal', 'vertical'), w('AB and CD are …', 'perpendicular', 'parallel', 'neither')]} />),
  ]),
  section(C9, 'around', 'Real maps and real plans: the roads of an estate, a town centre, a flat and a school block.', { scene: 'rail', sprites: ['car', 'bus'] }, [
    s('estate', 'The estate map', 'TB 3B p. 19', () => (
      <MapAsk
        spec={ESTATE_MAP}
        title="Nutmeg Rise"
        kicker="estate map · 1 square = 100 m"
        caption="The road you are asked about is traced in red; the one you compare it with is blue."
        intro="This is the map at the foot of the block."
        keyItems={[
          { swatch: '#e8423f', text: 'the road in the question' },
          { swatch: '#1f6fd0', text: 'the road you compare it with' },
          { swatch: '#e8423f', dash: true, text: 'a right angle where they cross' },
        ]}
        qs={[
          { ...w('Which road is parallel to Mango Road?', 'Clove Road', 'Fig Street', 'Kopi Lane'), trace: ['mango', 'clove'], marks: { parallel: [['mango', 'clove']] } },
          { ...w('Which road is perpendicular to Mango Road?', 'Fig Street', 'Clove Road', 'Nutmeg Walk'), trace: ['mango', 'fig'], marks: { perpendicular: [['mango', 'fig']] } },
          { ...w('Fig Street and Durian Avenue are …', 'parallel', 'perpendicular', 'neither'), trace: ['fig', 'durian'], marks: { parallel: [['fig', 'durian']] } },
          { ...w('Kopi Lane and Clove Road are …', 'neither', 'parallel', 'perpendicular'), trace: ['kopi', 'clove'] },
          { ...w('Nutmeg Walk is parallel to Mango Road and to …', 'Clove Road', 'Durian Avenue', 'Kopi Lane'), trace: ['nutmeg', 'clove', 'mango'], marks: { parallel: [['nutmeg', 'clove']] } },
          { ...w('Walking up Fig Street you cross Mango Road at …', 'a right angle', 'an acute angle', 'an obtuse angle'), trace: ['fig', 'mango'], marks: { perpendicular: [['fig', 'mango']] } },
        ]}
      />
    ), ['Bring up a map of the school’s own estate afterwards. Which roads are parallel? Which cross at right angles?']),
    s('hunt', 'Find the pairs yourself', 'TB 3B p. 19', () => (
      <MapPairHunt
        spec={ESTATE_MAP}
        title="Nutmeg Rise"
        kicker="tap two roads"
        caption="Tap a road to trace it. Tap a second one and the map tells you how the pair is related."
        want={{ parallel: 3, perpendicular: 3, neither: 1 }}
      />
    ), ['There are three roads running across and two running up and down, so there are plenty of pairs.', 'Kopi Lane is the only road on the slant: every pair with it is “neither”.']),
    s('town', 'A town centre', 'TB 3B p. 19', () => (
      <MapAsk
        spec={TOWN_MAP}
        title="Riverside"
        kicker="town centre · 1 square = 200 m"
        caption="A railway line, a river, three straight roads and one on the slant."
        intro="Riverside is the next stop up the line."
        qs={[
          { ...w('The railway line and Station Road are …', 'parallel', 'perpendicular', 'neither'), trace: ['rail', 'station'], marks: { parallel: [['rail', 'station']] } },
          { ...w('Which road crosses Station Road at a right angle?', 'Bridge Road', 'Market Street', 'Old Mill Road'), trace: ['station', 'bridge'], marks: { perpendicular: [['station', 'bridge']] } },
          { ...w('Old Mill Road and Station Road are …', 'neither', 'parallel', 'perpendicular'), trace: ['mill', 'station'] },
          { ...w('Temple Street is parallel to …', 'Bridge Road', 'Market Street', 'the railway line'), trace: ['temple', 'bridge'], marks: { parallel: [['temple', 'bridge']] } },
          { ...w('Market Street and Temple Street are …', 'perpendicular', 'parallel', 'neither'), trace: ['market', 'temple'], marks: { perpendicular: [['market', 'temple']] } },
        ]}
      />
    )),
    s('flat', 'The plan of a flat', 'TB 3B p. 19', () => (
      <PlanAsk
        plan={FLAT_PLAN}
        title="Blk 101 Mango Road, #05-12"
        kicker="floor plan · 12 m by 8 m"
        caption="The outside walls are AB, BC, CD and DA. Inside, PQ divides the flat and RS and TU make the rooms."
        intro="Builders draw a flat from above."
        qs={[
          { ...w('Wall AB is parallel to …', 'CD', 'BC', 'PQ'), trace: ['AB', 'CD'], marks: { parallel: [['AB', 'CD']] } },
          { ...w('Wall PQ is perpendicular to …', 'AB', 'BC', 'DA'), trace: ['PQ', 'AB'], marks: { perpendicular: [['PQ', 'AB']] } },
          { ...w('How many pairs of parallel walls does the outside of the flat have?', 2, 1, 4), trace: ['AB', 'CD', 'BC', 'DA'], marks: { parallel: [['AB', 'CD'], ['BC', 'DA']] } },
          { ...w('Wall RS is parallel to AB and to …', 'TU', 'PQ', 'BC'), trace: ['RS', 'TU'], marks: { parallel: [['RS', 'TU']] } },
          { ...w('A wall that is perpendicular to AB must be perpendicular to …', 'CD', 'DA', 'nothing else'), trace: ['PQ', 'AB', 'CD'], marks: { perpendicular: [['PQ', 'CD']] } },
        ]}
      />
    ), ['A plan is just a view from above. Parallel walls on the plan really are parallel in the flat.']),
    s('school', 'Our own classroom block', 'TB 3B p. 19', () => (
      <PlanAsk
        plan={SCHOOL_PLAN}
        title="Level 3 classroom block"
        kicker="floor plan"
        caption="The corridor runs between walls CD and EF. GH and JK divide the three rooms."
        intro="This is the level the Primary 3 classes are on."
        qs={[
          { ...w('The corridor walls CD and EF are …', 'parallel', 'perpendicular', 'neither'), trace: ['CD', 'EF'], marks: { parallel: [['CD', 'EF']] } },
          { ...w('Wall GH meets wall AB at …', 'a right angle', 'an acute angle', 'an obtuse angle'), trace: ['GH', 'AB'], marks: { perpendicular: [['GH', 'AB']] } },
          { ...w('Walls GH and JK are …', 'parallel', 'perpendicular', 'neither'), trace: ['GH', 'JK'], marks: { parallel: [['GH', 'JK']] } },
          { ...w('Wall LM is perpendicular to AB, CD and …', 'EF', 'GH', 'JK'), trace: ['LM', 'EF'], marks: { perpendicular: [['LM', 'EF']] } },
        ]}
      />
    ), ['Walk the corridor afterwards and point at the real walls the plan is showing.']),
  ]),
  section(C9, 'think', 'Cracks in a wall: are the lines parallel?', { scene: 'class', sprites: ['brick'] }, [
    s('cracks', 'Thinking aloud', 'TB 3B p. 20', () => <ClaimVote prompt={<>Two lines look like they will not meet on the page. <b>Are they parallel?</b></>} visual={<GridLines segs={[seg([0, 1], [9, 2], 'AB'), seg([0, 5], [9, 4], 'CD')]} cols={9} rows={6} />} claims={[{ who: 'pip', text: 'Yes: they do not touch.', right: false }, { who: 'jessie', text: 'No: they get closer, so drawn longer they would meet.', right: true }]} why="Parallel lines stay the same distance apart. These come closer together, so they would meet if drawn longer." />),
  ]),
  section(C9, 'learnt', 'Perpendicular, parallel, horizontal and vertical lines: a review.', { scene: 'space', sprites: ['trophy'] }, [
    s('learnt', 'What Have I Learnt?', 'TB 3B p. 21', () => (
      <Teach
        title="What have I learnt?"
        scene="sky"
        guide={{ who: 'bolt', text: '⊥ means perpendicular. // means parallel.' }}
        cards={[
          { head: 'perpendicular', body: 'meet at a right angle: AB ⊥ BC', visual: <GridLines segs={[PERP_PAIRS[0][0], PERP_PAIRS[0][1]]} cols={7} rows={6} size={0.5} /> },
          { head: 'parallel', body: 'never meet: AB // CD', visual: <GridLines segs={[PAR_PAIRS[1][0], PAR_PAIRS[1][1]]} cols={7} rows={7} size={0.5} /> },
          { head: 'horizontal and vertical', body: 'across, and straight up and down', visual: eq('— |') },
        ]}
      />
    )),
    s('review', 'Review', 'TB 3B p. 21 · review', () => <LinePairs pairs={[PERP_PAIRS[2], PAR_PAIRS[2], PERP_PAIRS[1], PAR_PAIRS[3]]} />),
  ]),
]

const c9Tries: Deck[] = [
  letsTry(C9, 1, 'perp', '13', 'Perpendicular lines', { scene: 'paper', sprites: ['star'] },
    [s('a', 'Let’s Try 1', 'TB 3B p. 13', () => <LinePairs pairs={[PERP_PAIRS[0], PERP_PAIRS[2], PERP_PAIRS[1]]} />)],
    [s('m1', 'more', 'more', () => <LinePairs pairs={[[seg([1, 1], [3, 5], 'AB'), seg([1, 5], [5, 3], 'CD')], [seg([2, 1], [2, 6], 'EF'), seg([4, 2], [8, 2], 'GH')]]} />)]),
  letsTry(C9, 2, 'drawpar', '17', 'Parallel lines', { scene: 'paper', sprites: ['star'] },
    [s('a', 'Let’s Try 2(a)', 'TB 3B p. 17', () => <LinePairs pairs={PAR_PAIRS} />), s('b', 'Let’s Try 2(b)', 'TB 3B p. 17', () => <WhichLine base={seg([1, 5], [4, 1], 'AB')} through={[5, 5]} candidates={[[8, 2], [8, 1], [9, 2]]} kind="parallel" />)],
    [s('m1', 'more', 'more', () => <WhichLine base={seg([1, 2], [7, 2], 'AB')} through={[2, 5]} candidates={[[7, 4], [8, 5], [8, 6]]} kind="parallel" />)]),
  letsTry(C9, 3, 'hv', '18', 'Horizontal and vertical', { scene: 'park', sprites: ['tree'] },
    [s('a', 'Let’s Try 3', 'TB 3B p. 18', () => <AskAbout tag="horizontal and vertical" scene="paper" visual={<GridLines segs={[seg([1, 5], [8, 5], 'PQ'), seg([2, 1], [2, 4], 'RS'), seg([4, 1], [8, 3], 'TU')]} cols={9} rows={6} />} qs={[w('Which line is horizontal?', 'PQ', 'RS', 'TU'), w('Which line is vertical?', 'RS', 'PQ', 'TU'), w('Which line is neither?', 'TU', 'PQ', 'RS')]} />)],
    [s('m1', 'flagpole', 'more', () => <AskAbout tag="horizontal and vertical" scene="park" visual={<Sprite name="tree" size={5} />} qs={[w('A flagpole standing straight is …', 'vertical', 'horizontal'), w('The top of a table is …', 'horizontal', 'vertical')]} />)]),
]

const c9Tools: Deck[] = [tool(C9, 'p3-lines', 'Perpendicular or parallel?', 'Pairs of lines on a grid.', 'perp', 'paper', ['star'], () => <LinePairs pairs={[...PERP_PAIRS, ...PAR_PAIRS]} />)]

// ===========================================================================
// Chapter 10: Fractions
// ===========================================================================

const c10: Deck[] = [
  section(C10, 'opener', 'A cake roll in 10 slices: 7 eaten. Different fractions, same amount?', { scene: 'kitchen', sprites: ['cupcake', 'tart'] }, [
    s('roll', 'Tea time', 'TB 3B pp. 22–23', () => (
      <Story
        scene="kitchen"
        cast={[{ who: 'jessie', x: 16 }, { who: 'ravi', x: 78, flip: true }]}
        lines={[
          { who: 'jessie', text: 'Mum cut a cake roll into *10* equal slices. We ate *7*. That is *7/10* of the roll.', show: <FracBars rows={[{ d: 10, shaded: 7 }]} /> },
          { who: 'ravi', text: 'I ate *1/2* of my pizza. My sister ate *2/4* of hers. Did we eat the same amount?', show: <FracBars rows={[{ d: 2, shaded: 1 }, { d: 4, shaded: 2, colour: '#78e4f5' }]} /> },
          { who: 'jessie', text: 'The bars line up! *1/2 = 2/4*. They are *equivalent fractions*.', show: eq('1/2 = 2/4') },
        ]}
      />
    )),
  ], 10),
  section(C10, 'equiv', 'Equivalent fractions name the same amount. Multiply or divide the numerator and denominator by the same number.', { scene: 'paper', sprites: ['tart', 'tart'] }, [
    s('bars', 'Fraction bars', 'TB 3B pp. 24–25', () => (
      <Teach
        title="1/3 = 2/6 = 3/9 = 4/12"
        scene="sky"
        guide={{ who: 'pip', text: 'Same length, different names!' }}
        cards={[
          { head: 'thirds', body: '1 out of 3 equal parts', visual: <FracBars rows={[{ d: 3, shaded: 1 }]} width={20} /> },
          { head: 'sixths', body: '2 out of 6 equal parts', visual: <FracBars rows={[{ d: 6, shaded: 2 }]} width={20} /> },
          { head: 'ninths', body: '3 out of 9 equal parts', visual: <FracBars rows={[{ d: 9, shaded: 3 }]} width={20} /> },
          { head: 'twelfths', body: '4 out of 12 equal parts', visual: <FracBars rows={[{ d: 12, shaded: 4 }]} width={20} /> },
        ]}
      />
    )),
    s('find', 'Find equivalent fractions', 'TB 3B pp. 25–26', () => <EquivFind items={[{ from: [1, 2], to: 4, by: 'den' }, { from: [1, 2], to: 8, by: 'den' }, { from: [1, 4], to: 8, by: 'den' }, { from: [2, 3], to: 6, by: 'den' }]} />),
    s('rule', 'Multiply or divide', 'TB 3B pp. 27–28', () => (
      <Teach
        title="The rule"
        scene="sky"
        guide={{ who: 'bolt', text: 'Do the same to the top and the bottom.' }}
        cards={[
          { head: 'multiply', body: '2/5: × 2 on top and bottom gives 4/10.', visual: <FracBars rows={[{ d: 5, shaded: 2 }, { d: 10, shaded: 4, colour: '#78e4f5' }]} width={20} /> },
          { head: 'divide', body: '6/8: ÷ 2 on top and bottom gives 3/4.', visual: <FracBars rows={[{ d: 8, shaded: 6 }, { d: 4, shaded: 3, colour: '#78e4f5' }]} width={20} /> },
        ]}
      />
    )),
    s('missing', 'Missing numbers', 'TB 3B p. 29', () => <EquivFind items={[{ from: [3, 4], to: 12, by: 'den' }, { from: [2, 5], to: 10, by: 'den' }, { from: [2, 3], to: 6, by: 'num' }, { from: [5, 6], to: 10, by: 'num' }]} />),
  ]),
  section(C10, 'simplify', 'A fraction is in its simplest form when no number except 1 divides both the numerator and the denominator.', { scene: 'paper', sprites: ['tart'] }, [
    s('what', 'Simplest form', 'TB 3B p. 30', () => (
      <Teach
        title="Simplify 8/12"
        scene="sky"
        guide={{ who: 'jessie', text: 'Keep dividing until you cannot.' }}
        cards={[
          { head: '÷ 2', body: '8/12 = 4/6', visual: <FracBars rows={[{ d: 12, shaded: 8 }, { d: 6, shaded: 4, colour: '#78e4f5' }]} width={20} /> },
          { head: '÷ 2 again', body: '4/6 = 2/3', visual: <FracBars rows={[{ d: 6, shaded: 4 }, { d: 3, shaded: 2, colour: '#b7e86a' }]} width={20} /> },
          { head: 'or ÷ 4 at once', body: '8/12 = 2/3 in its simplest form.', visual: eq('8/12 = 2/3') },
        ]}
      />
    )),
    s('do', 'Simplify', 'TB 3B pp. 30–31', () => <SimplifyIt items={[[6, 8], [4, 12], [9, 12], [8, 10], [5, 10]]} />),
  ]),
  section(C10, 'compare', 'Compare fractions with the same denominator, the same numerator, or by making the denominators the same.', { scene: 'paper', sprites: ['tart', 'cupcake'] }, [
    s('same-d', 'Same denominator', 'TB 3B p. 32', () => <FracOrder fracs={[[3, 8], [5, 8], [1, 8]]} intro="Same size parts: more parts is more." />, ['5/8 > 3/8 > 1/8.']),
    s('same-n', 'Same numerator', 'TB 3B p. 33', () => <FracOrder fracs={[[1, 3], [1, 5], [1, 2]]} intro="Same number of parts: bigger parts is more." />, ['The more parts the whole is cut into, the smaller each part.']),
    s('half', 'Compare with a half', 'TB 3B p. 34', () => <AskAbout tag="compare fractions" scene="paper" intro="Is it more or less than a half?" visual={<FracBars rows={[{ d: 2, shaded: 1, colour: '#b7e86a' }, { d: 5, shaded: 2 }, { d: 7, shaded: 4, colour: '#78e4f5' }]} />} qs={[w('Is 2/5 more or less than 1/2?', 'less', 'more'), w('Is 4/7 more or less than 1/2?', 'more', 'less'), w('So which is greater, 2/5 or 4/7?', '4/7', '2/5')]} />),
    s('make-same', 'Make the denominators the same', 'TB 3B pp. 35–36', () => <AskAbout tag="compare fractions" scene="paper" visual={<FracBars rows={[{ d: 4, shaded: 3 }, { d: 8, shaded: 5, colour: '#78e4f5' }]} />} qs={[w('3/4 = ?/8', 6, 3, 5), w('Which is greater, 3/4 or 5/8?', '3/4', '5/8'), w('Which is smaller, 2/3 or 5/6?', '2/3', '5/6')]} />, ['3/4 = 6/8, and 6/8 > 5/8.']),
    s('order', 'Order fractions', 'TB 3B p. 37', () => <FracOrder fracs={[[1, 2], [3, 8], [3, 4]]} begin="greatest" />),
  ]),
  section(C10, 'addsub', 'Add and subtract fractions with the same or related denominators. Give the answer in simplest form.', { scene: 'kitchen', sprites: ['tart', 'tart'] }, [
    s('brownie', 'Add like parts', 'TB 3B p. 38', () => (
      <Teach
        title="3/6 + 1/6"
        scene="sky"
        guide={{ who: 'pip', text: 'Add the parts; the size of each part stays the same.' }}
        cards={[
          { head: 'add the sixths', body: '3 sixths + 1 sixth = 4 sixths', visual: <FracBars rows={[{ d: 6, shaded: 4 }]} width={20} /> },
          { head: 'simplify', body: '4/6 = 2/3', visual: <FracBars rows={[{ d: 6, shaded: 4 }, { d: 3, shaded: 2, colour: '#b7e86a' }]} width={20} /> },
          { head: 'take away', body: '5/6 − 1/6 = 4/6 = 2/3', visual: eq('5/6 − 1/6 = 2/3') },
        ]}
      />
    )),
    s('same', 'Same denominators', 'TB 3B p. 38', () => <FracAddSub items={[{ a: [3, 6], b: [1, 6], op: '+' }, { a: [2, 8], b: [4, 8], op: '+' }, { a: [7, 10], b: [2, 10], op: '-' }, { a: [5, 9], b: [2, 9], op: '-' }]} />),
    s('related', 'Related denominators', 'TB 3B pp. 39–40', () => <FracAddSub items={[{ a: [1, 4], b: [1, 8], op: '+' }, { a: [1, 2], b: [1, 6], op: '+' }, { a: [3, 4], b: [1, 2], op: '-' }, { a: [5, 6], b: [1, 3], op: '-' }]} />, ['1/4 = 2/8, so 1/4 + 1/8 = 3/8.']),
    s('one', 'Make a whole', 'TB 3B p. 40', () => <AskAbout tag="add and subtract fractions" scene="kitchen" visual={<FracBars rows={[{ d: 5, shaded: 3 }]} />} qs={[w('3/5 of a pizza is eaten. What fraction is left?', '2/5', '3/5', '1/5'), w('1 − 3/8 = ?', '5/8', '3/8', '4/8'), w('1/2 + 1/2 = ?', '1', '2/4', '1/4')]} />),
  ]),
  section(C10, 'around', 'Fractions on a recipe card, on a shelf label, on a drink bottle and in a class survey.', { scene: 'kitchen', sprites: ['cup', 'egg'] }, [
    s('recipe', 'The recipe card', 'TB 3B p. 41', () => (
      <AskAbout
        tag="mathematics around us"
        scene="kitchen"
        intro="Every amount on this card is a fraction of a cup."
        visual={
          <RecipeCard
            title="Pandan pancakes"
            serves="makes 8 · 20 minutes"
            items={[
              { amount: <>3/4 cup</>, what: 'plain flour' },
              { amount: <>1/4 cup</>, what: 'sugar' },
              { amount: <>1/2 cup</>, what: 'coconut milk' },
              { amount: <>1/4 cup</>, what: 'pandan juice' },
              { amount: <>2</>, what: 'eggs' },
            ]}
            steps={['Mix the flour and the sugar.', 'Pour in the coconut milk and the pandan juice.', 'Fry one ladle at a time.']}
          />
        }
        qs={[
          w('How much flour and sugar altogether?', '1 cup', '4/8 cup', '3/4 cup'),
          w('How much more flour than sugar?', '1/2 cup', '1 cup', '1/4 cup'),
          w('How much liquid altogether: coconut milk and pandan juice?', '3/4 cup', '2/6 cup', '1/2 cup'),
          w('Half a recipe would need how much sugar?', '1/8 cup', '1/2 cup', '1/4 cup'),
          w('Which two amounts on the card are the same?', 'sugar and pandan juice', 'flour and sugar', 'flour and coconut milk'),
        ]}
      />
    ), ['2/4 is right too, but give it in simplest form: 1/2.', 'Cooks like quarters and halves because a measuring cup is marked that way.']),
    s('jug', 'What is left in the bottle?', 'TB 3B p. 41', () => (
      <AskAbout
        tag="mathematics around us"
        scene="kitchen"
        intro="Three drinks on the kitchen shelf, each part used up."
        visual={
          <Snap title="the kitchen shelf" caption="Shade in your head: how much of each bottle is left?">
            <div style={{ padding: '0.8em', background: '#fff' }}>
              <Bottles
                items={[
                  { label: 'barley water', ml: 1000, of: 750, tone: '#f0c35a' },
                  { label: 'soya milk', ml: 1000, of: 500, tone: '#f3ead3', shape: 'carton' },
                  { label: 'sugar cane', ml: 1000, of: 250, tone: '#9fd16a' },
                ]}
              />
            </div>
          </Snap>
        }
        qs={[
          w('The barley water bottle holds 1 litre and 750 ml is left. What fraction is left?', '3/4', '1/4', '1/2'),
          w('What fraction of the soya milk is left?', '1/2', '1/4', '3/4'),
          w('What fraction of the sugar cane juice is left?', '1/4', '1/2', '3/4'),
          w('Barley water and sugar cane together: how much of a litre?', '1', '3/4', '1/2'),
          w('How much more barley water than sugar cane, as a fraction of a bottle?', '1/2', '1/4', '3/4'),
        ]}
      />
    )),
    s('label', 'Half price at the mini-mart', 'TB 3B p. 41', () => (
      <AskAbout
        tag="mathematics around us"
        scene="market"
        intro="The shelf labels use fractions of a pack and fractions off the price."
        visual={
          <Snap title="Nutmeg Mini-Mart" kicker="shelf labels" caption="Fractions turn up on price tickets as often as in exercise books.">
            <div style={{ padding: '0.8em', background: '#fff' }}>
              <ShelfRow>
                <ShelfLabel item="Wholemeal loaf" size="800 g" price="$2.40" unit="$0.30 per 100 g" />
                <ShelfLabel item="Kaya" size="400 g jar" price="$1.60" offer="1/2 price" was="$3.20" unit="$0.40 per 100 g" />
                <ShelfLabel item="Orange juice" size="1 litre" price="$2.70" unit="$0.27 per 100 ml" />
              </ShelfRow>
            </div>
          </Snap>
        }
        qs={[
          w('The kaya was $3.20 and is now half price. How much is it?', '$1.60', '$2.20', '$0.80'),
          w('A quarter of the 800 g loaf is …', '200 g', '400 g', '100 g'),
          w('Half the litre of juice is …', '500 ml', '250 ml', '750 ml'),
          w('1/2 of the jar is 200 g. 1/4 of the jar is …', '100 g', '200 g', '50 g'),
          w('Is 1/2 price the same as 2/4 price?', 'yes', 'no'),
        ]}
      />
    ), ['“Half price” and “2/4 price” mean the same thing; shops write the simplest form.']),
    s('survey', 'A fraction of the class', 'TB 3B p. 41', () => (
      <AskAbout
        tag="mathematics around us"
        scene="class"
        intro="3 Resilience has 24 pupils. This is how they come to school."
        visual={(qi, done) => (
          <div style={{ display: 'grid', gap: '0.7em', justifyItems: 'center' }}>
            <DataBoard
              title="How 3 Resilience comes to school"
              sub="24 pupils, counted on Monday"
              head={['how', 'pupils', 'fraction of the class']}
              rows={[
                ['walk', 12, '12/24 = 1/2'],
                ['bus', 6, '6/24 = 1/4'],
                ['car', 4, '4/24 = 1/6'],
                ['bicycle', 2, '2/24 = 1/12'],
              ]}
              hiRow={done ? undefined : Math.min(qi, 3)}
              foot="every fraction is written in its simplest form"
            />
            <FracShape n={24} shaded={12} kind="bar" size={18} colour="#4fc35a" />
          </div>
        )}
        qs={[
          w('What fraction of the class walks?', '1/2', '1/4', '1/3'),
          w('What fraction comes by bus?', '1/4', '1/2', '1/6'),
          w('What fraction comes by bus or by car?', '5/12', '1/4', '1/2'),
          w('Walking and bus together make what fraction?', '3/4', '1/2', '2/3'),
          w('What fraction does not walk?', '1/2', '1/4', '3/4'),
        ]}
      />
    ), ['Count your own class the same way tomorrow and write each answer in its simplest form.']),
  ]),
  section(C10, 'think', 'Is 1/2 of a small pizza the same as 1/2 of a big one?', { scene: 'kitchen', sprites: ['tart'] }, [
    s('pizza', 'Thinking aloud', 'TB 3B pp. 42–43', () => <ClaimVote prompt={<>Dev ate <Frac n={1} d={2} /> of a small pizza. Zara ate <Frac n={1} d={4} /> of a big pizza. <b>Did Dev eat more?</b></>} visual={row(<><FracBars rows={[{ d: 2, shaded: 1 }]} width={10} /><FracBars rows={[{ d: 4, shaded: 1, colour: '#78e4f5' }]} width={24} /></>)} claims={[{ who: 'pip', text: 'Yes, 1/2 is always more than 1/4.', right: false }, { who: 'jessie', text: 'Not always: we can only compare fractions of the same whole.', right: true }]} why="Fractions compare fairly only when the wholes are the same size. 1/4 of a big pizza can be more than 1/2 of a small one." />),
  ]),
  section(C10, 'learnt', 'Equivalent fractions, simplest form, comparing, adding and subtracting: a review.', { scene: 'space', sprites: ['trophy'] }, [
    s('learnt', 'What Have I Learnt?', 'TB 3B pp. 44–45', () => (
      <Teach
        title="What have I learnt?"
        scene="sky"
        guide={{ who: 'ravi', text: 'Same denominators first, simplest form last.' }}
        cards={[
          { head: 'equivalent', body: '1/3 = 2/6 = 3/9 = 4/12', visual: eq('1/3 = 2/6') },
          { head: 'simplest form', body: '8/12 = 2/3', visual: eq('8/12 = 2/3') },
          { head: 'compare', body: '3/4 = 6/8 > 5/8', visual: eq('3/4 > 5/8') },
          { head: 'add and subtract', body: '1/4 + 1/8 = 3/8', visual: eq('1/4 + 1/8 = 3/8') },
        ]}
      />
    )),
    s('review', 'Review', 'TB 3B pp. 44–45 · review', () => <Quiz title="review" qs={[{ prompt: '2/3 = ?/12', visual: <FracBars rows={[{ d: 3, shaded: 2 }]} width={18} />, options: [8, 6, 4], answer: 8 }, { prompt: 'Simplest form of 6/10?', visual: <FracBars rows={[{ d: 10, shaded: 6 }]} width={18} />, options: ['3/5', '6/10', '2/5'], answer: '3/5' }, { prompt: 'Which is greatest?', visual: eq('1/2  2/5  7/10'), options: ['7/10', '1/2', '2/5'], answer: '7/10' }, { prompt: '1/2 − 1/4 = ?', visual: <FracBars rows={[{ d: 2, shaded: 1 }, { d: 4, shaded: 1, colour: '#78e4f5' }]} width={18} />, options: ['1/4', '0', '1/2'], answer: '1/4' }]} />),
  ]),
]

const c10Tries: Deck[] = [
  letsTry(C10, 1, 'equiv', '24', 'Same amount, different names', { scene: 'paper', sprites: ['tart'] },
    [s('a', 'Let’s Try 1', 'TB 3B p. 24', () => <EquivFind items={[{ from: [1, 2], to: 4, by: 'den' }, { from: [1, 2], to: 6, by: 'den' }, { from: [1, 2], to: 10, by: 'den' }]} />)],
    [s('m1', 'more', 'more', () => <EquivFind items={[{ from: [1, 5], to: 10, by: 'den' }]} />)]),
  letsTry(C10, 2, 'equiv', '27', 'Fraction bars', { scene: 'paper', sprites: ['tart'] },
    [s('a', 'Let’s Try 2', 'TB 3B p. 27', () => <EquivFind items={[{ from: [1, 3], to: 6, by: 'den' }, { from: [1, 3], to: 9, by: 'den' }, { from: [1, 3], to: 12, by: 'den' }, { from: [2, 3], to: 12, by: 'den' }]} />)],
    [s('m1', 'quarters', 'more', () => <EquivFind items={[{ from: [3, 4], to: 8, by: 'den' }, { from: [1, 4], to: 12, by: 'den' }]} />)]),
  letsTry(C10, 3, 'equiv', '29', 'Multiply or divide', { scene: 'paper', sprites: ['tart'] },
    [s('a', 'Let’s Try 3', 'TB 3B p. 29', () => <EquivFind items={[{ from: [3, 4], to: 12, by: 'den' }, { from: [2, 5], to: 10, by: 'den' }, { from: [3, 4], to: 6, by: 'num' }, { from: [5, 6], to: 10, by: 'num' }]} />)],
    [s('m1', 'more', 'more', () => <EquivFind items={[{ from: [4, 5], to: 10, by: 'den' }, { from: [1, 6], to: 2, by: 'num' }]} />)]),
  letsTry(C10, 4, 'simplify', '31', 'Simplest form', { scene: 'paper', sprites: ['tart'] },
    [s('a', 'Let’s Try 4', 'TB 3B p. 31', () => <SimplifyIt items={[[2, 4], [6, 9], [10, 12], [4, 8]]} />)],
    [s('m1', 'more', 'more', () => <SimplifyIt items={[[3, 12], [6, 10]]} />)]),
  letsTry(C10, 5, 'compare', '32', 'Same denominator', { scene: 'paper', sprites: ['tart'] },
    [s('a', 'Let’s Try 5', 'TB 3B p. 32', () => <FracOrder fracs={[[4, 9], [7, 9], [2, 9]]} />)],
    [s('m1', 'more', 'more', () => <FracOrder fracs={[[5, 12], [11, 12], [7, 12]]} begin="greatest" />)]),
  letsTry(C10, 6, 'compare', '35', 'Compare', { scene: 'paper', sprites: ['tart'] },
    [s('a', 'Let’s Try 6', 'TB 3B p. 35', () => <AskAbout tag="compare fractions" scene="paper" visual={<FracBars rows={[{ d: 3, shaded: 1 }, { d: 6, shaded: 3, colour: '#78e4f5' }, { d: 2, shaded: 1, colour: '#b7e86a' }]} />} qs={[w('Which is greater, 1/3 or 3/6?', '3/6', '1/3'), w('Which is smaller, 1/2 or 5/12?', '5/12', '1/2'), w('Which is greater, 3/5 or 7/10?', '7/10', '3/5')]} />)],
    [s('m1', 'more', 'more', () => <AskAbout tag="compare fractions" scene="paper" visual={<FracBars rows={[{ d: 4, shaded: 1 }, { d: 8, shaded: 3, colour: '#78e4f5' }]} />} qs={[w('Which is greater, 1/4 or 3/8?', '3/8', '1/4')]} />)]),
  letsTry(C10, 7, 'compare', '37', 'Order fractions', { scene: 'paper', sprites: ['tart'] },
    [s('a', 'Let’s Try 7(a)', 'TB 3B p. 37', () => <FracOrder fracs={[[2, 3], [1, 6], [1, 2]]} />), s('b', 'Let’s Try 7(b)', 'TB 3B p. 37', () => <FracOrder fracs={[[3, 5], [9, 10], [1, 2]]} begin="greatest" />)],
    [s('m1', 'more', 'more', () => <FracOrder fracs={[[5, 8], [1, 4], [1, 2], [7, 8]]} />)]),
  letsTry(C10, 8, 'addsub', '38', 'Add and subtract', { scene: 'kitchen', sprites: ['tart'] },
    [s('a', 'Let’s Try 8', 'TB 3B p. 38', () => <FracAddSub items={[{ a: [2, 5], b: [1, 5], op: '+' }, { a: [3, 10], b: [5, 10], op: '+' }, { a: [7, 8], b: [3, 8], op: '-' }, { a: [11, 12], b: [5, 12], op: '-' }]} />)],
    [s('m1', 'more', 'more', () => <FracAddSub items={[{ a: [1, 6], b: [3, 6], op: '+' }, { a: [8, 9], b: [2, 9], op: '-' }]} />)]),
  letsTry(C10, 9, 'addsub', '40', 'Related denominators', { scene: 'kitchen', sprites: ['tart'] },
    [s('a', 'Let’s Try 9', 'TB 3B p. 40', () => <FracAddSub items={[{ a: [1, 3], b: [1, 6], op: '+' }, { a: [2, 5], b: [3, 10], op: '+' }, { a: [7, 8], b: [1, 4], op: '-' }, { a: [2, 3], b: [5, 12], op: '-' }]} />)],
    [s('m1', 'more', 'more', () => <FracAddSub items={[{ a: [1, 2], b: [3, 8], op: '+' }, { a: [9, 10], b: [1, 2], op: '-' }]} />)]),
]

const c10Tools: Deck[] = [
  tool(C10, 'p3-fwall', 'Fraction wall', 'Halves to twelfths, lined up.', 'equiv', 'paper', ['tart'], () => <FracBars rows={[2, 3, 4, 6, 8, 12].map((d) => ({ d, shaded: 0 }))} width={34} />),
  tool(C10, 'p3-forder', 'Compare fractions', 'Bars side by side.', 'compare', 'paper', ['tart'], () => <FracOrder fracs={[[2, 3], [3, 4], [5, 6]]} />),
]

export const P3_DECKS_B: Deck[] = [...c8, ...c8Tries, ...c8Tools, ...c9, ...c9Tries, ...c9Tools, ...c10, ...c10Tries, ...c10Tools]
