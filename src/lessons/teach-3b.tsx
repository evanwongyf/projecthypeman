import type { SlideDef } from './decks'
import { Cap, Col, Eq, Row } from './teach'
import { Word } from './teach-vis'
import { AngleSvg, GridLines } from './p3'
import { ClockFace } from './b1b'
import { FracBar, Scrawl, Stack, cheat, example, learn, match, oops, quiz, truefalse } from './teach-comic'
import { FracSteps } from './teach-comic-pics'

/**
 * Teaching slides for Textbook 3B, chapters 8 to 10, as comic strips. Chapters
 * 11 to 13 are in teach-3b2.tsx.
 */

type P = [number, number]
const seg = (a: P, b: P, n: string, colour?: string, arrows?: boolean) => ({ a, b, name: [n[0], n[1]] as [string, string], colour, arrows })
const RED = '#e8423f'
const GREEN = '#2f8a42'
const BLUE = '#3d7be0'
const INK = '#1d2238'

const Tri = () => (
  <svg viewBox="0 0 120 110" style={{ width: '6em' }}>
    <polygon points="10,100 110,100 60,10" fill="#ffcf4a" stroke={INK} strokeWidth={4} />
  </svg>
)
const Sq = () => (
  <svg viewBox="0 0 110 110" style={{ width: '5.5em' }}>
    <rect x={8} y={8} width={94} height={94} fill="#9fd0ff" stroke={INK} strokeWidth={4} />
  </svg>
)

/**
 * A set square on a line AB, for drawing a perpendicular or a parallel line.
 * perp: the square's upright edge slides along AB to the point C at x = 150.
 * par: a ruler holds the square's side; the square slides up until its base
 * reaches P, 55 units above AB. drawn adds the new line.
 */
function SetSquare({ kind, at, drawn, ruler }: { kind: 'perp' | 'par'; at: number; drawn?: boolean; ruler?: boolean }) {
  const ab = 100
  const sq = kind === 'perp' ? `${at},${ab} ${at + 70},${ab} ${at},${ab - 75}` : `${60},${ab - at} ${150},${ab - at} ${60},${ab - at - 75}`
  return (
    <svg viewBox="0 0 260 120" style={{ width: '15em' }}>
      <line x1={10} y1={ab} x2={250} y2={ab} stroke={INK} strokeWidth={3} />
      <text x={4} y={ab + 16} fontSize={13} fontWeight={800} fill={INK}>A</text>
      <text x={244} y={ab + 16} fontSize={13} fontWeight={800} fill={INK}>B</text>
      {kind === 'perp' ? (
        <g>
          <circle cx={150} cy={20} r={4} fill={RED} />
          <text x={158} y={18} fontSize={13} fontWeight={800} fill={RED}>C</text>
        </g>
      ) : (
        <g>
          <circle cx={200} cy={ab - 55} r={4} fill={RED} />
          <text x={206} y={ab - 60} fontSize={13} fontWeight={800} fill={RED}>P</text>
        </g>
      )}
      {ruler && <rect x={44} y={4} width={14} height={112} fill="#ffe7a8" stroke={INK} strokeWidth={2} />}
      <polygon points={sq} fill="#9fd0ff" fillOpacity={0.75} stroke={BLUE} strokeWidth={2.5} style={{ transition: 'all 0.6s' }} />
      {drawn && kind === 'perp' && <line x1={150} y1={ab} x2={150} y2={14} stroke={RED} strokeWidth={3.5} className="cm-draw" />}
      {drawn && kind === 'par' && <line x1={10} y1={ab - 55} x2={250} y2={ab - 55} stroke={RED} strokeWidth={3.5} className="cm-draw" />}
    </svg>
  )
}

/** Three bars, one under another, each with its fraction name. */
const Bars = ({ bars }: { bars: [number, number, string?][] }) => (
  <Stack gap={0.5}>
    {bars.map(([d, s, c], i) => (
      <FracBar key={i} d={d} shade={s} colour={c} />
    ))}
  </Stack>
)

export const TEACH_3B: Record<string, SlideDef[]> = {
  // ---------------------------------------------------------------- Ch 8: angles
  'tb3b-c8-concept': [
    learn('an-what', 'What is an angle?', [
      ['kai', 'Two straight lines meet at a point.', <AngleSvg key="a" deg={50} size={9} />, null, { top: true }],
      ['pip', 'They make an *angle*. The lines are its *arms*.', <Col key="b" gap={0.3}><AngleSvg deg={70} size={9} /><Cap>arm · corner · arm</Cap></Col>, null, { left: true }],
    ], { intro: 'An *angle* is made where two straight lines meet.' }),
    learn('an-size', 'The size of an angle', [
      ['bolt', 'Which angle is bigger?', <Row key="a"><AngleSvg deg={30} size={7} /><AngleSvg deg={110} size={7} colour={RED} /></Row>, null, { top: true }],
      ['jessie', 'The red one! Its arms *turn* further apart.', <Row key="b"><AngleSvg deg={30} size={7} /><AngleSvg deg={110} size={7} colour={RED} /></Row>, null, { left: true }],
    ], { intro: 'The size of an angle is *how far one arm turns* from the other.' }),
    learn('an-around', 'Angles around us', [
      ['kai', 'Look for angles in a clock and in shapes.', <Row key="a"><ClockFace h={2} m={0} size={7} /><AngleSvg deg={40} rot={20} size={7} colour={GREEN} /></Row>, null, { top: true }],
      ['pip', 'A triangle has *3* angles. A square has *4*.', <Row key="b"><Tri /><Sq /></Row>, null, { left: true }],
    ], { intro: 'Count the *corners* to count the angles.' }),
    oops('an-wo', 'Longer arms, bigger angle?', [
      ['bolt', 'This angle has longer arms, so it is bigger!', <AngleSvg key="a" deg={40} size={10} />, 'wrong'],
      ['pip', 'Size is the *turn*, not the arm length. 90° turns more.', <Row key="b"><AngleSvg deg={40} size={9} /><AngleSvg deg={90} size={5} colour={GREEN} /></Row>, 'right', { left: true }],
    ], { intro: 'Making the arms longer does *not* change the turn.' }),
    truefalse('an-tf', 'Is it true?', [
      ['An angle is made by two lines that meet.', true, 'The meeting point is the corner.'],
      ['A rectangle has 4 angles.', true, 'It has 4 corners.'],
      ['Longer arms make a bigger angle.', false, 'The size is the turn between the arms.'],
    ]),
    quiz('an-chk', [
      ['How many angles does a triangle have?', ['2', '3', '4', '6'], 1, 'Count the corners.', <Tri key="a" />],
      ['Which angle is *bigger*?', ['the blue one', 'the red one'], 1, 'Which arms turn further apart?', <Row key="b"><AngleSvg deg={45} size={8} /><AngleSvg deg={80} size={5} colour={RED} /></Row>],
      ['Where do the arms of an angle meet?', ['at the corner', 'at the ends', 'never'], 0, 'Find the point where the lines meet.'],
    ]),
  ],
  'tb3b-c8-kinds': [
    learn('ak-right', 'Right angles', [
      ['kai', 'The corner of a book is a *right angle*.', <AngleSvg key="a" deg={90} size={9} />, null, { top: true }],
      ['pip', 'Fold paper twice to make a *right-angle checker*.', <Word key="b">fold · fold again · square corner</Word>, null, { top: true, left: true }],
    ], { intro: 'A *right angle* is a quarter turn: a square corner.' }),
    learn('ak-kinds', 'Smaller or bigger', [
      ['bolt', 'Smaller than a right angle: *acute*.', <AngleSvg key="a" deg={45} size={8} colour={GREEN} />, null, { top: true }],
      ['jessie', 'Bigger than a right angle: *obtuse*.', <AngleSvg key="b" deg={130} size={8} colour={RED} />, null, { top: true, left: true }],
      ['kai', 'The checker fits *only* the right angle exactly.', <Row key="c" gap={0.6}><AngleSvg deg={45} size={6} colour={GREEN} /><AngleSvg deg={90} size={6} /><AngleSvg deg={130} size={6} colour={RED} /></Row>],
    ], { intro: 'Compare each angle with a *right angle*.', payoff: <span>acute &lt; right angle &lt; obtuse</span> }),
    oops('ak-wo', 'A turned right angle', [
      ['bolt', 'It is tilted, so it is not a right angle.', <AngleSvg key="a" deg={90} rot={30} size={8} />, 'wrong'],
      ['pip', 'It still fits the checker. It is a *right angle*!', <AngleSvg key="b" deg={90} rot={30} size={8} colour={GREEN} />, 'right', { left: true }],
    ], { intro: 'Turning the page does *not* change the size of an angle.' }),
    match('ak-match', 'Name the angle', [
      [<AngleSvg key="a" deg={40} size={3} colour={GREEN} />, 'acute'],
      [<AngleSvg key="b" deg={90} size={3} />, 'right angle'],
      [<AngleSvg key="c" deg={140} size={3} colour={RED} />, 'obtuse'],
    ], [2, 0, 1], 'Compare each angle with a right angle.', 'Is it smaller or bigger than a square corner?'),
    quiz('ak-chk', [
      ['What kind of angle is this?', ['acute', 'right angle', 'obtuse'], 0, 'Smaller than a square corner?', <AngleSvg key="a" deg={35} size={8} />],
      ['What kind of angle is this?', ['acute', 'right angle', 'obtuse'], 2, 'Bigger than a square corner?', <AngleSvg key="b" deg={140} size={8} />],
      ['Is the corner of a door a right angle?', ['yes', 'no'], 0, 'It is a square corner.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 9: lines
  'tb3b-c9-perp': [
    learn('pp-what', 'Perpendicular lines', [
      ['kai', 'These two lines meet at a right angle.', <GridLines key="a" segs={[seg([1, 5], [8, 5], 'AB'), seg([4, 1], [4, 5], 'CD', RED)]} cols={9} rows={6} size={0.9} />, null, { top: true }],
      ['pip', 'They are *perpendicular*. We write AB ⊥ CD.', <Eq key="b">AB ⊥ CD</Eq>, null, { left: true }],
      ['bolt', 'Tilted lines can be perpendicular too.', <GridLines key="c" segs={[seg([1, 1], [5, 5], 'PQ'), seg([2, 6], [6, 2], 'RS', RED)]} cols={8} rows={7} size={0.9} />, null, { top: true }],
    ], { intro: 'Lines that meet at a *right angle* are *perpendicular*.', payoff: <span>⊥ means “is perpendicular to”</span> }),
    oops('pp-wo', 'Check, don’t guess', [
      ['bolt', 'They look nearly square. Perpendicular!', <GridLines key="a" segs={[seg([1, 5], [8, 5], 'AB'), seg([3, 1], [5, 5], 'CD', RED)]} cols={9} rows={6} size={0.8} />, 'wrong'],
      ['jessie', 'Test with a checker. Only a right angle counts.', <GridLines key="b" segs={[seg([1, 5], [8, 5], 'AB'), seg([4, 1], [4, 5], 'CD', GREEN)]} cols={9} rows={6} size={0.8} />, 'right', { left: true }],
    ], { intro: 'Use a right-angle checker or a *set square* to test.' }),
    truefalse('pp-tf', 'Is it true?', [
      ['Perpendicular lines meet at a right angle.', true, 'That is what perpendicular means.'],
      ['PQ ⊥ RS means PQ is parallel to RS.', false, '⊥ means perpendicular.'],
      ['The edges of a door are perpendicular.', true, 'They meet at a square corner.'],
    ]),
    quiz('pp-chk', [
      ['What angle do perpendicular lines make?', ['an acute angle', 'a right angle', 'an obtuse angle'], 1, 'Think of a square corner.'],
      ['Are AB and CD perpendicular?', ['yes', 'no'], 0, 'Do they meet at a right angle?', <GridLines key="b" segs={[seg([1, 4], [7, 4], 'AB'), seg([3, 1], [3, 6], 'CD', RED)]} cols={8} rows={7} size={0.8} />],
    ]),
  ],
  'tb3b-c9-drawperp': [
    example('dp-wk', 'Drawing a perpendicular line', 'Draw a line perpendicular to AB through the point C.', [
      ['kai', 'Put one edge of the set square along AB.', <SetSquare key="a" kind="perp" at={60} />, null, { top: true }],
      ['pip', 'Slide it along AB until the other edge touches C.', <SetSquare key="b" kind="perp" at={150} />, null, { top: true, left: true }],
      ['bolt', 'Draw along that edge, through C. Done!', <SetSquare key="c" kind="perp" at={150} drawn />],
    ], { intro: 'A *set square* has a right angle. Use it to draw one.', payoff: <span>The new line through C is perpendicular to AB.</span> }),
    learn('dp-grid', 'On a square grid', [
      ['jessie', 'A line across and a line up are perpendicular.', <GridLines key="a" segs={[seg([1, 4], [7, 4], 'AB'), seg([3, 1], [3, 6], 'CD', RED)]} cols={8} rows={7} size={0.9} />, null, { top: true }],
      ['kai', 'Slanted line? *Swap* the steps, and turn one around.', <GridLines key="b" segs={[seg([1, 4], [5, 2], 'AB'), seg([3, 3], [4, 5], 'CD', RED)]} cols={7} rows={7} size={0.9} />, null, { top: true, left: true }],
    ], { intro: 'Grid squares have *right-angle corners*.' }),
    quiz('dp-chk', [
      ['Which tool helps you draw a right angle?', ['a set square', 'a protractor cap', 'an eraser'], 0, 'It has a square corner.'],
      ['A line goes 3 right and 1 up. A perpendicular line goes?', ['3 right, 1 up', '1 right, 3 down', '3 left, 1 up'], 1, 'Swap the steps and turn one round.'],
    ]),
  ],
  'tb3b-c9-parallel': [
    learn('pl-what', 'Parallel lines', [
      ['kai', 'These lines never meet, however far they go.', <GridLines key="a" segs={[seg([0, 2], [9, 2], 'AB', undefined, true), seg([0, 4], [9, 4], 'CD', RED, true)]} cols={9} rows={6} size={0.9} />, null, { top: true }],
      ['pip', 'They are *parallel*. We write AB // CD.', <Eq key="b">AB // CD</Eq>, null, { left: true }],
      ['bolt', 'Slanted lines can be parallel too.', <GridLines key="c" segs={[seg([1, 5], [4, 1], 'PQ'), seg([4, 6], [7, 2], 'RS', RED)]} cols={9} rows={7} size={0.9} />, null, { top: true }],
    ], { intro: '*Parallel* lines stay the *same distance apart*.', payoff: <span>// means “is parallel to”</span> }),
    oops('pl-wo', 'Short lines can be parallel', [
      ['bolt', 'Different lengths, so they are not parallel.', <GridLines key="a" segs={[seg([1, 1], [3, 1], 'AB'), seg([4, 3], [8, 3], 'CD', RED)]} cols={9} rows={4} size={0.8} />, 'wrong'],
      ['jessie', 'Extend them. They never meet, so they *are* parallel.', <GridLines key="b" segs={[seg([0, 1], [9, 1], 'AB', undefined, true), seg([0, 3], [9, 3], 'CD', GREEN, true)]} cols={9} rows={4} size={0.8} />, 'right', { left: true }],
    ], { intro: 'Parallel is about *direction*, not length.' }),
    truefalse('pl-tf', 'Is it true?', [
      ['Parallel lines never meet.', true, 'They stay the same distance apart.'],
      ['The opposite sides of a rectangle are parallel.', true, 'Top and bottom, left and right.'],
      ['EF // GH means EF is perpendicular to GH.', false, '// means parallel.'],
    ]),
    quiz('pl-chk', [
      ['Which are parallel?', ['railway tracks', 'the hands at 3 o’clock', 'a plus sign'], 0, 'Which stay the same distance apart?'],
      ['Which sides of a rectangle are parallel?', ['the opposite sides', 'the sides that meet', 'none'], 0, 'They never meet.'],
    ]),
  ],
  'tb3b-c9-drawpar': [
    example('dpl-wk', 'Drawing a parallel line', 'Draw a line parallel to AB through the point P.', [
      ['kai', 'Put one edge of the set square along AB.', <SetSquare key="a" kind="par" at={0} />, null, { top: true }],
      ['jessie', 'Hold a ruler firmly against its other edge.', <SetSquare key="b" kind="par" at={0} ruler />, null, { top: true, left: true }],
      ['pip', 'Slide it up the ruler to P, then draw!', <SetSquare key="c" kind="par" at={55} ruler drawn />],
    ], { intro: 'Sliding along a ruler *keeps the direction the same*.', payoff: <span>The new line through P is parallel to AB.</span> }),
    learn('dpl-grid', 'On a square grid', [
      ['bolt', 'Count the steps: AB goes 4 right and 2 up.', <GridLines key="a" segs={[seg([1, 5], [5, 3], 'AB')]} cols={9} rows={7} size={0.9} />, null, { top: true }],
      ['kai', 'Make the *same steps* from C. Parallel!', <GridLines key="b" segs={[seg([1, 5], [5, 3], 'AB'), seg([3, 6], [7, 4], 'CD', RED)]} cols={9} rows={7} size={0.9} />, null, { left: true }],
    ], { intro: 'Same steps → same direction → *parallel*.' }),
    quiz('dpl-chk', [
      ['Which two tools draw a parallel line?', ['set square and ruler', 'ruler and eraser', 'two rulers crossed'], 0, 'One slides along the other.'],
      ['A line goes 2 right and 3 up. A parallel line goes?', ['3 right, 2 up', '2 right, 3 up', '2 right, 3 down'], 1, 'Same steps, same direction.'],
    ]),
  ],
  'tb3b-c9-hv': [
    learn('hv-what', 'Horizontal and vertical', [
      ['kai', 'Straight across, like the horizon: *horizontal*.', <GridLines key="a" segs={[seg([1, 3], [8, 3], 'AB')]} cols={9} rows={6} size={0.9} />, null, { top: true }],
      ['pip', 'Straight up and down, like a flagpole: *vertical*.', <GridLines key="b" segs={[seg([4, 0], [4, 6], 'CD', RED)]} cols={9} rows={6} size={0.9} />, null, { top: true, left: true }],
      ['bolt', 'Together they are always *perpendicular*!', <GridLines key="c" segs={[seg([1, 3], [8, 3], 'AB'), seg([4, 0], [4, 6], 'CD', RED)]} cols={9} rows={6} size={0.9} />],
    ], { intro: 'Slanted lines are *neither* horizontal nor vertical.' }),
    match('hv-match', 'Lines', [
      ['perpendicular', 'meet at a right angle'],
      ['parallel', 'never meet'],
      ['horizontal', 'straight across'],
      ['vertical', 'straight up and down'],
    ], [2, 0, 3, 1], 'Match each word to what it means.', 'Picture the line in your head.'),
    cheat('ln-rem', 'Lines', [
      [<GridLines key="a" segs={[seg([0, 3], [5, 3], 'AB'), seg([2, 0], [2, 3], 'CD', RED)]} cols={5} rows={4} size={0.5} />, '*⊥ perpendicular*: a right angle'],
      [<GridLines key="b" segs={[seg([0, 1], [5, 1], 'AB', undefined, true), seg([0, 3], [5, 3], 'CD', RED, true)]} cols={5} rows={4} size={0.5} />, '*// parallel*: never meet'],
      [<GridLines key="c" segs={[seg([0, 2], [5, 2], 'EF', GREEN)]} cols={5} rows={4} size={0.5} />, '*horizontal*: across'],
      [<GridLines key="d" segs={[seg([2, 0], [2, 4], 'GH', BLUE)]} cols={5} rows={4} size={0.5} />, '*vertical*: up and down'],
    ], 'Look for these lines all around you!'),
    quiz('hv-chk', [
      ['A table top is…', ['horizontal', 'vertical'], 0, 'It goes straight across.'],
      ['A lamp post is…', ['horizontal', 'vertical'], 1, 'It goes straight up.'],
      ['Two vertical lines are…', ['parallel', 'perpendicular'], 0, 'Do they ever meet?'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 10: fractions
  'tb3b-c10-equiv': [
    learn('eq-cut', 'Equivalent fractions', [
      ['kai', '1/2 of the bar is shaded. Cut each part in 2.', <Bars key="a" bars={[[2, 1]]} />, null, { top: true }],
      ['pip', 'Now 2/4 is shaded. The *same amount*!', <Bars key="b" bars={[[2, 1], [4, 2, BLUE]]} />, null, { left: true }],
      ['bolt', 'Cut again: 4/8. They are *equivalent fractions*.', <Bars key="c" bars={[[2, 1], [4, 2, BLUE], [8, 4, GREEN]]} />],
    ], { intro: 'Different names, *same amount*.', payoff: <span>1/2 = 2/4 = 4/8</span> }),
    learn('eq-rule', 'Finding equivalent fractions', [
      ['jessie', 'Multiply the top and bottom by the same number.', <FracSteps key="a" steps={['1/2', '×3', '3/6']} />, null, { top: true }],
      ['kai', 'Or divide both by the same number.', <FracSteps key="b" steps={['6/9', '÷3', '2/3']} />, null, { top: true, left: true }],
      ['pip', '3 × 4 = 12, so multiply 2 by 4 too: *8*.', <FracSteps key="c" steps={['2/3', '×4', '8/12']} />],
    ], { intro: 'Do the *same* to the numerator and the denominator.' }),
    oops('eq-wo', 'Do the same to both', [
      ['bolt', '2/3 = 4/12. I multiplied the bottom by 4.', <Bars key="a" bars={[[3, 2], [12, 4, RED]]} />, 'wrong'],
      ['pip', 'Multiply *both* by 4: *8/12*. Same amount!', <Bars key="b" bars={[[3, 2], [12, 8, GREEN]]} />, 'right', { left: true }],
    ], { intro: '4 times as many parts → 4 times as many *shaded* parts.' }),
    match('eq-match', 'Equivalent pairs', [
      ['1/2', '4/8'],
      ['1/3', '2/6'],
      ['3/4', '9/12'],
      ['2/5', '4/10'],
    ], [3, 0, 2, 1], 'Match each fraction to its equivalent.', 'Multiply the top and bottom by the same number.'),
    quiz('eq-chk', [
      ['1/3 = ?/6', ['1', '2', '3', '6'], 1, '3 × 2 = 6, so 1 × 2.'],
      ['3/4 = ?/12', ['3', '6', '9', '12'], 2, '4 × 3 = 12, so 3 × 3.'],
      ['10/15 = 2/?', ['3', '5', '13', '10'], 0, '10 ÷ 5 = 2, so 15 ÷ 5.'],
    ]),
  ],
  'tb3b-c10-simplify': [
    learn('sm-how', 'Simplest form', [
      ['kai', '6/8: what number divides both 6 and 8?', <Bars key="a" bars={[[8, 6]]} />, null, { top: true }],
      ['pip', '2! Divide both by 2: *3/4*.', <Bars key="b" bars={[[8, 6], [4, 3, BLUE]]} />, null, { left: true }],
      ['bolt', 'Only 1 divides 3 and 4. It is in *simplest form*.', <Eq key="c">3/4 ✓</Eq>],
    ], { intro: '*Simplest form*: no number except 1 divides the top and the bottom.' }),
    example('sm-wk', 'Simplify', 'Write 12/16 in its simplest form.', [
      ['jessie', 'Divide both by 2, again and again.', <FracSteps key="a" steps={['12/16', '÷2', '6/8', '÷2', '3/4']} />, null, { top: true }],
      ['kai', 'Faster: divide by 4 in one step!', <FracSteps key="b" steps={['12/16', '÷4', '3/4']} />, null, { top: true, left: true }],
    ], { intro: 'Divide by the *greatest* number that divides both.', payoff: <span>12/16 = 3/4</span> }),
    oops('sm-wo', 'Divide, don’t subtract', [
      ['bolt', '6/8: take 2 from each. So 4/6!', <Bars key="a" bars={[[8, 6], [6, 4, RED]]} />, 'wrong'],
      ['pip', 'Subtracting changes the amount. Divide both by 2: *3/4*.', <Bars key="b" bars={[[8, 6], [4, 3, GREEN]]} />, 'right', { left: true }],
    ], { intro: 'Dividing both by the same number keeps the fraction *equal*.' }),
    truefalse('sm-tf', 'Is it true?', [
      ['4/10 in simplest form is 2/5.', true, 'Divide both by 2.'],
      ['5/7 is in simplest form.', true, 'Only 1 divides 5 and 7.'],
      ['8/12 in simplest form is 4/6.', false, '2 still divides 4 and 6. It is 2/3.'],
    ]),
    quiz('sm-chk', [
      ['Simplify 4/10.', ['2/5', '1/5', '4/5', '2/10'], 0, 'Divide both by 2.'],
      ['Simplify 8/12.', ['4/6', '2/3', '3/4', '1/2'], 1, 'Divide both by 4.'],
      ['Simplify 9/12.', ['3/4', '3/6', '1/3', '9/4'], 0, 'Both are in the table of 3.'],
    ]),
  ],
  'tb3b-c10-compare': [
    learn('fcm-same', 'Comparing fractions', [
      ['kai', 'Same denominator? Compare the numerators.', <Bars key="a" bars={[[8, 5], [8, 3, BLUE]]} />, null, { top: true }],
      ['pip', 'Same numerator? Smaller denominator means *bigger parts*.', <Bars key="b" bars={[[5, 2], [7, 2, BLUE]]} />, null, { top: true, left: true }],
      ['bolt', 'Different? Make the denominators the *same* first.', <Stack key="c" gap={0.5}><FracBar d={6} shade={4} name="2/3 = 4/6" w={16} /><FracBar d={6} shade={5} colour={BLUE} name="5/6" w={16} /></Stack>, null, { top: true }],
    ], { intro: 'Compare equal-sized parts.', payoff: <span>5/8 &gt; 3/8 · 2/5 &gt; 2/7 · 2/3 &lt; 5/6</span> }),
    example('fcm-order', 'Ordering fractions', 'Order 1/2, 3/8 and 3/4, smallest first.', [
      ['jessie', 'Change them all to eighths.', <Eq key="a" size={0.8}>4/8 · 3/8 · 6/8</Eq>, null, { top: true }],
      ['kai', 'Compare the numerators: 3, 4, 6.', <Bars key="b" bars={[[8, 3], [8, 4, BLUE], [8, 6, GREEN]]} />, null, { left: true }],
    ], { intro: 'Same denominators make ordering easy.', payoff: <span>3/8, 1/2, 3/4</span> }),
    truefalse('fcm-tf', 'Is it true?', [
      ['3/4 is greater than 5/8.', true, '3/4 = 6/8, and 6/8 > 5/8.'],
      ['2/7 is greater than 2/5.', false, 'Sevenths are smaller parts. 2/5 is greater.'],
      ['1/3 is smaller than 2/9.', false, '1/3 = 3/9, and 3/9 > 2/9.'],
    ]),
    quiz('fcm-chk', [
      ['Which is greater?', ['3/4', '5/8'], 0, 'Change 3/4 into eighths.'],
      ['Which is smaller?', ['1/3', '2/9'], 1, 'Change 1/3 into ninths.'],
      ['Which is the greatest?', ['1/2', '5/12', '2/3'], 2, 'Use twelfths: 6/12, 5/12, 8/12.'],
    ]),
  ],
  'tb3b-c10-addsub': [
    learn('fa-same', 'Adding and subtracting fractions', [
      ['kai', 'Same denominator? Add the numerators.', <FracBar key="a" d={7} shade={5} name="2/7 + 3/7 = 5/7" w={20} />, null, { top: true }],
      ['pip', 'Related denominators? Change one first: 1/2 = 2/4.', <FracBar key="b" d={4} shade={3} name="2/4 + 1/4 = 3/4" w={20} />, null, { top: true, left: true }],
      ['bolt', 'Subtract the same way. Then *simplify*!', <Eq key="c" size={0.8}>5/6 − 2/6 = 3/6 = 1/2</Eq>],
    ], { intro: 'Make the *denominators the same*, then add or subtract the numerators.' }),
    example('fa-wk', 'Related denominators', '3/10 + 1/5 = ?', [
      ['jessie', 'Change 1/5 into tenths.', <FracSteps key="a" steps={['1/5', '×2', '2/10']} />, null, { top: true }],
      ['kai', 'Add the tenths: 3/10 + 2/10 = 5/10.', <FracBar key="b" d={10} shade={5} w={20} />, null, { top: true, left: true }],
      ['pip', 'Simplify: 5/10 = *1/2*.', <FracSteps key="c" steps={['5/10', '÷5', '1/2']} />],
    ], { intro: 'Change, add, simplify.', payoff: <span>3/10 + 1/5 = 1/2</span> }),
    oops('fa-wo', 'Don’t add the denominators', [
      ['bolt', '1/2 + 1/4 = 2/6. Add the tops and the bottoms!', <Scrawl key="a" note="less than 1/2?">2/6</Scrawl>, 'wrong'],
      ['pip', '1/2 = 2/4. So 2/4 + 1/4 = *3/4*.', <FracBar key="b" d={4} shade={3} w={18} />, 'right', { left: true }],
    ], { intro: 'A half and a quarter must be *more than a half*.' }),
    cheat('fa-rem', 'Fractions', [
      [<FracSteps key="a" steps={['1/2', '×3', '3/6']} />, '*Equivalent*: × or ÷ both'],
      [<FracSteps key="b" steps={['6/8', '÷2', '3/4']} />, '*Simplest form*: only 1 divides both'],
      [<Eq key="c" size={0.7}>2/3 &lt; 5/6</Eq>, '*Compare*: same denominators'],
      [<Eq key="d" size={0.7}>2/7 + 3/7 = 5/7</Eq>, '*Add*: add the numerators'],
    ], 'Same denominators make fractions easy!'),
    quiz('fa-chk', [
      ['1/3 + 1/6 = ?', ['2/9', '1/2', '2/6', '1/9'], 1, '1/3 = 2/6. Then simplify.'],
      ['7/8 − 1/4 = ?', ['6/4', '5/8', '6/8', '3/4'], 1, '1/4 = 2/8.'],
      ['1 − 2/5 = ?', ['3/5', '1/5', '2/5', '4/5'], 0, '1 whole = 5/5.'],
    ]),
  ],
}
