import type { SlideDef } from './decks'
import { Cap, Col, Eq, Row, chk, ex, exReal, exWhy, rem, tw, wk, wo } from './teach'
import { FBar, Grid, Table, Word } from './teach-vis'
import { AngleSvg, Beaker, ClockSec, GridFigure, GridLines, KgDial, TimeLine, rectCells } from './p3'
import { ClockFace } from './b1b'

/** Teaching slides for Textbook 3B. */

type P = [number, number]
const seg = (a: P, b: P, n: string, colour?: string) => ({ a, b, name: [n[0], n[1]] as [string, string], colour })
const m = (h: number, min: number) => h * 60 + min
const BLUE = '#3d7be0'
const RED = '#e8423f'
const GREEN = '#45b864'

export const TEACH_3B: Record<string, SlideDef[]> = {
  // ---------------------------------------------------------------- Ch 8: angles
  'tb3b-c8-concept': [
    ex('an-what', 'What is an angle?', [
      ['When *two straight lines meet* at a point, they make an *angle*.', <AngleSvg key="a" deg={50} size={10} />],
      ['The two lines are the *arms* of the angle. The point where they meet is its *corner*, the vertex.', <AngleSvg key="b" deg={70} size={10} />],
      ['The *size* of an angle is *how far one arm has turned* away from the other. A small turn makes a small angle.', <Row key="c"><AngleSvg deg={30} size={7} /><AngleSvg deg={110} size={7} colour={RED} /></Row>],
      ['So an angle measures *turning*, not length and not area. That idea is new, and worth saying slowly.', <Word key="d" colour="#3d7be0">an angle is an amount of turn</Word>],
      ['Angles are all around us: the corner of a book, the hands of a clock, an open door, a pair of scissors.', <Row key="e"><ClockFace h={2} m={0} size={7} /><AngleSvg deg={40} rot={20} size={7} colour={GREEN} /></Row>],
      ['Count the angles in a shape: a triangle has *3*, a square has *4*. Each corner is one angle.', <Row key="f"><svg viewBox="0 0 120 110" style={{ width: '7em' }}><polygon points="10,100 110,100 60,10" fill="#ffcf4a" stroke="#1d2238" strokeWidth={4} /></svg><svg viewBox="0 0 110 110" style={{ width: '6.5em' }}><rect x={8} y={8} width={94} height={94} fill="#9fd0ff" stroke="#1d2238" strokeWidth={4} /></svg></Row>],
    ], {
      notes: [
        'Open a door or a pair of scissors slowly in front of the class. The angle changes while the arms stay the same length: that is the whole idea in one demonstration.',
        'Children naturally judge an angle by the length of its arms. Expect it, and meet it head-on with the scissors.',
      ],
      ask: ['What is turning when an angle gets bigger?', 'Does making the arms longer change the angle?', 'How many angles has a rectangle? Point to each one.'],
    }),
    exReal('an-real', 'Angles doing a job', [
      ['A ramp with a small angle is easy to push a trolley up. A steep one is not.', <Row key="a"><AngleSvg deg={15} size={7} colour={GREEN} /><AngleSvg deg={55} size={7} colour={RED} /></Row>],
      ['A deckchair, a music stand and a laptop screen are all set by choosing an angle.', <AngleSvg key="b" deg={110} size={9} />],
      ['The hands of a clock make a different angle every minute, which is how we read the time at a glance.', <Row key="c"><ClockFace h={3} m={0} size={7} /><ClockFace h={6} m={0} size={7} /></Row>],
      ['Builders check corners with a set square because a wall that is not square will not stand straight.', <AngleSvg key="d" deg={90} size={8} />],
      ['So angles are not only in exercise books. They decide whether things fit, stand and work.', <Word key="e">fit · stand · work</Word>],
    ], { scene: 'class', ask: ['Find three angles in this room. Which is the biggest?'] }),
    wo('an-wo', 'Longer arms do not make a bigger angle', ['The angle with longer arms is bigger', <AngleSvg key="w" deg={40} size={10} />], ['The angle that turns more is bigger', <AngleSvg key="r" deg={90} size={6} colour={GREEN} />], 'Size is the *amount of turn* between the arms. Drawing the arms longer does not turn them any further.'),
    rem('an-rem', 'Angles', [
      ['angle', 'two arms meeting at a corner'],
      ['arms', 'the two straight lines'],
      ['vertex', 'the corner where they meet'],
      ['size', 'how far one arm has turned'],
      ['not length', 'longer arms, same angle'],
    ]),
    chk('an-chk', [
      ['How many angles does a rectangle have?', '4'],
      ['Which angle is bigger: the one with the bigger turn, or the one with longer arms?', 'the bigger turn'],
      ['Where do the arms of an angle meet?', 'at a point: the corner (vertex)'],
      ['A door opens wider. Does its angle get bigger or smaller?', 'bigger'],
      ['A triangle is drawn twice, once small and once large, with the same shape. Are its angles the same?', 'yes: the turns are the same'],
    ]),
  ],
  'tb3b-c8-kinds': [
    ex('ak-right', 'Right angles, and smaller or bigger', [
      ['A *right angle* is a *quarter turn*: the square corner of a book or a sheet of paper.', <AngleSvg key="a" deg={90} size={9} />],
      ['To test an angle, fold a paper twice to make a *right-angle checker*, then put its corner on the angle’s corner.', <Word key="b">fold once · fold again · square corner</Word>],
      ['An angle *smaller* than a right angle is an *acute angle*. The checker sticks out past it.', <Row key="c"><AngleSvg deg={45} size={8} colour={GREEN} /><Cap>acute</Cap></Row>],
      ['An angle *bigger* than a right angle is an *obtuse angle*. The angle opens wider than the checker.', <Row key="d"><AngleSvg deg={130} size={8} colour={RED} /><Cap>obtuse</Cap></Row>],
      ['Compare all three side by side. The checker fits *exactly* only the right angle.', <Row key="e" gap={0.6}><AngleSvg deg={45} size={7} colour={GREEN} /><AngleSvg deg={90} size={7} /><AngleSvg deg={130} size={7} colour={RED} /></Row>],
      ['Four right angles make a *whole turn*, and two make a *half turn*, which is a straight line.', <Row key="f"><AngleSvg deg={90} size={6} /><AngleSvg deg={180} size={6} colour={BLUE} /></Row>],
    ], {
      notes: [
        'Make the paper checker with the class, not for them. The folding is what explains why the corner is square.',
        'Go hunting for right angles round the room and test each one. Some corners that look square are not, and that is the best part of the lesson.',
      ],
      ask: ['Is this angle acute or obtuse? How can we be sure?', 'How many right angles make a straight line?', 'Find an angle in this room that is not quite a right angle.'],
    }),
    tw('ak-tw', 'Two ways to tell acute from obtuse', 'Is this angle acute or obtuse?',
      ['Test with the paper checker', [<Cap key="a1">Put the checker’s corner on the vertex.</Cap>, <Cap key="a2">Angle opens wider than the checker → obtuse.</Cap>, <Cap key="a3">Angle fits inside the checker → acute.</Cap>], <AngleSvg key="as" deg={90} size={7} />],
      ['Compare with a quarter turn in your head', [<Cap key="b1">Picture the arm turning from one to the other.</Cap>, <Cap key="b2">Less than a quarter turn → acute.</Cap>, <Cap key="b3">More than a quarter turn → obtuse.</Cap>], <AngleSvg key="bs" deg={130} size={7} colour={RED} />],
      'The checker settles any argument and is the method to use when an angle is close to a right angle. Judging by eye is quicker once you have tested enough angles to trust yourself.'),
    wo('ak-wo', 'Turned angles are still the same angle', ['A tilted right angle is not a right angle', <AngleSvg key="w" deg={90} rot={30} size={8} />], ['It still fits the checker: it is a right angle', <AngleSvg key="r" deg={90} rot={30} size={8} colour={GREEN} />], 'Turning the page does not change the amount of turn between the arms. Test it with the checker, which can be tilted too.'),
    rem('ak-rem', 'Kinds of angle', [
      ['right angle', 'a quarter turn, a square corner'],
      ['acute', 'smaller than a right angle'],
      ['obtuse', 'bigger than a right angle'],
      ['half turn', 'two right angles: a straight line'],
      ['whole turn', 'four right angles'],
    ]),
    chk('ak-chk', [
      ['Is the corner of a door a right angle?', 'yes'],
      ['What kind of angle is this?', 'acute', 'Smaller than a right angle.', <AngleSvg key="k39-142" deg={35} size={8} />],
      ['What kind of angle is this?', 'obtuse', 'Bigger than a right angle.', <AngleSvg key="k39-247" deg={140} size={8} />],
      ['How many right angles are there in a whole turn?', '4'],
      ['A tilted angle fits the paper checker exactly. What kind of angle is it?', 'a right angle'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 9: lines
  'tb3b-c9-perp': [
    ex('pp-what', 'Perpendicular lines', [
      ['Two lines that meet at a *right angle* are *perpendicular*.', <GridLines key="a" segs={[seg([1, 5], [8, 5], 'AB'), seg([4, 1], [4, 5], 'CD', RED)]} cols={9} rows={6} size={0.7} />],
      ['We write *AB ⊥ CD*, and read it “AB is perpendicular to CD”.', <Eq key="b">AB ⊥ CD</Eq>],
      ['The lines do not need to cross in the middle. Meeting, or even just touching, at a right angle is enough.', <GridLines key="c" segs={[seg([1, 5], [8, 5], 'AB'), seg([4, 5], [4, 1], 'CD', RED)]} cols={9} rows={6} size={0.7} />],
      ['They can also be *tilted*. What matters is the right angle between them, not which way they point.', <GridLines key="d" segs={[seg([1, 1], [5, 5], 'PQ'), seg([2, 6], [6, 2], 'RS', RED)]} cols={8} rows={7} size={0.7} />],
      ['Perpendicular lines around us: the edges of a door, a window frame, a plus sign, a kerb and a lamp post.', <Word key="e">door edges · window frame · +</Word>],
      ['Always *test* with a set square or the paper checker. “It looks square” is not a reason.', <Word key="f" colour="#e8423f">test, do not guess</Word>],
    ], {
      notes: ['Tilt the page. Children who only see horizontal-and-vertical examples believe perpendicular means upright, and that belief is hard to shift later.'],
      ask: ['What angle do perpendicular lines make?', 'Can tilted lines be perpendicular?', 'How would you check these two lines?'],
    }),
    wo('pp-wo', 'Check with a right angle, not by eye', ['These lines look nearly square: perpendicular', <GridLines key="w" segs={[seg([1, 5], [8, 5], 'AB'), seg([3, 1], [5, 5], 'CD', RED)]} cols={9} rows={6} size={0.6} />], ['Only a right angle makes them perpendicular', <GridLines key="r" segs={[seg([1, 5], [8, 5], 'AB'), seg([4, 1], [4, 5], 'CD', GREEN)]} cols={9} rows={6} size={0.6} />], 'Nearly square is not square. Use a right-angle checker or a set square every time.'),
    chk('pp-chk', [
      ['What angle do perpendicular lines make?', 'a right angle'],
      ['What does PQ ⊥ RS mean?', 'PQ is perpendicular to RS'],
      ['Can two tilted lines be perpendicular?', 'yes, if they meet at a right angle'],
      ['Name two perpendicular lines you can see in this room.', 'e.g. the edges of a door or a window'],
    ]),
  ],
  'tb3b-c9-drawperp': [
    wk('dp-wk', 'Drawing a perpendicular line', 'Draw a line perpendicular to AB through the point C.', [
      ['Place one edge of the set square along AB.', 'Its right-angle corner sits on the line.'],
      ['Slide the set square along AB until its other edge touches C.', 'Sliding keeps the right angle exactly as it was.'],
      ['Draw along that edge, through C, to meet AB.', ''],
      ['Label the new line and check the right angle with the set square.', ''],
    ], 'The new line through C is perpendicular to AB.', <GridLines segs={[seg([1, 5], [9, 5], 'AB'), seg([5, 1], [5, 5], 'CD', RED)]} cols={10} rows={6} size={0.7} />),
    ex('dp-grid', 'Perpendicular lines on a grid', [
      ['On a square grid, a line *across* and a line *up and down* are always perpendicular.', <GridLines key="a" segs={[seg([1, 4], [7, 4], 'AB'), seg([3, 1], [3, 6], 'CD', RED)]} cols={8} rows={7} size={0.7} />],
      ['That is because the grid itself is built from right angles. The squares do the checking for us.', <Grid key="b" w={4} h={3} size={0.8} />],
      ['For a *slanted* line, count its steps: AB goes 2 right and 1 up.', <GridLines key="c" segs={[seg([1, 4], [5, 2], 'AB')]} cols={7} rows={7} size={0.7} />],
      ['Then *swap the steps and turn one round*: a perpendicular goes 1 right and 2 down.', <GridLines key="d" segs={[seg([1, 4], [5, 2], 'AB'), seg([3, 3], [4, 5], 'CD', RED)]} cols={7} rows={7} size={0.7} />],
      ['Check it with the set square. Swapping the steps really does make a right angle.', <Word key="e" colour="#3d7be0">swap the steps</Word>],
    ], { notes: ['The step-swapping rule is best discovered: give a slanted line on squared paper and let the class try steps until the set square agrees.'] }),
    chk('dp-chk', [
      ['What tool helps you draw a right angle?', 'a set square'],
      ['A line goes 3 right and 1 up. How could a perpendicular line go?', '1 right and 3 down (or 1 left and 3 up)'],
      ['Why are the lines of a grid perpendicular?', 'The grid is made of squares, whose corners are right angles.'],
      ['A line goes 2 right and 2 up. How does a perpendicular line go?', '2 right and 2 down'],
    ]),
  ],
  'tb3b-c9-parallel': [
    ex('pl-what', 'Parallel lines', [
      ['*Parallel lines* stay the *same distance apart* and *never meet*, however far they go.', <GridLines key="a" segs={[{ ...seg([0, 2], [9, 2], 'AB'), arrows: true }, { ...seg([0, 4], [9, 4], 'CD', RED), arrows: true }]} cols={9} rows={6} size={0.7} />],
      ['We write *AB // CD*, read “AB is parallel to CD”. Little arrows drawn on lines also mean parallel.', <Eq key="b">AB // CD</Eq>],
      ['Measure the gap in two or three places. If it is the same everywhere, the lines are parallel.', <Word key="c" colour="#3d7be0">same gap all along</Word>],
      ['Parallel lines can slant, as long as they keep that same distance apart.', <GridLines key="d" segs={[seg([1, 5], [4, 1], 'PQ'), seg([4, 6], [7, 2], 'RS', RED)]} cols={9} rows={7} size={0.7} />],
      ['Parallel lines around us: railway tracks, the lines on writing paper, the opposite edges of a ruler.', <Word key="e">tracks · writing lines · ruler edges</Word>],
      ['Perpendicular lines *meet*; parallel lines *never* do. Those are the two words to keep apart.', <Row key="f"><GridLines segs={[seg([1, 4], [6, 4], 'AB'), seg([3, 1], [3, 6], 'CD', RED)]} cols={7} rows={7} size={0.5} /><GridLines segs={[seg([1, 2], [6, 2], 'EF'), seg([1, 5], [6, 5], 'GH', GREEN)]} cols={7} rows={7} size={0.5} /></Row>],
    ], {
      notes: ['Measuring the gap twice is the honest test and takes seconds. Teach it before children start judging parallel lines by eye.'],
      ask: ['Do parallel lines ever meet?', 'How could you check whether these two lines are parallel?', 'Which sides of a rectangle are parallel?'],
    }),
    exReal('pl-real', 'Why parallel matters', [
      ['Railway tracks must stay exactly the same distance apart, or the train comes off.', <GridLines key="a" segs={[{ ...seg([0, 2], [9, 2], 'AB'), arrows: true }, { ...seg([0, 3], [9, 3], 'CD', RED), arrows: true }]} cols={9} rows={6} size={0.6} />],
      ['Writing lines, shelves, road markings and ruled margins are all parallel on purpose.', <Word key="b">shelves · lanes · margins</Word>],
      ['Lines that are *nearly* parallel slowly close up, and over a long distance that matters a great deal.', <GridLines key="c" segs={[seg([0, 2], [9, 2], 'AB'), seg([0, 4], [9, 3], 'CD', RED)]} cols={9} rows={6} size={0.6} />],
      ['So builders and engineers measure the gap in several places, exactly as we do on paper.', <Word key="d" colour="#3d7be0">measure in two places</Word>],
      ['Parallel is a promise about direction, kept all the way along.', <Word key="e">same direction, for ever</Word>],
    ], { scene: 'rail', ask: ['Where have you seen lines that must stay parallel?'] }),
    wo('pl-wo', 'Short lines can still be parallel', ['These lines are short and do not line up, so they are not parallel', <GridLines key="w" segs={[seg([1, 1], [3, 1], 'AB'), seg([4, 3], [8, 3], 'CD', RED)]} cols={9} rows={4} size={0.6} />], ['Extend them: they stay the same distance apart, so they are parallel', <GridLines key="r" segs={[{ ...seg([0, 1], [9, 1], 'AB'), arrows: true }, { ...seg([0, 3], [9, 3], 'CD', GREEN), arrows: true }]} cols={9} rows={4} size={0.6} />], 'Lines go on for ever in our imagination. Parallel depends on *direction*, not on length or on where the lines are drawn.'),
    chk('pl-chk', [
      ['Do parallel lines ever meet?', 'no'],
      ['Which sides of a rectangle are parallel?', 'the opposite sides'],
      ['What does EF // GH mean?', 'EF is parallel to GH'],
      ['How can you check that two lines are parallel?', 'Measure the gap in two or three places.'],
      ['Two lines are perpendicular to the same line. Are they parallel to each other?', 'yes'],
    ]),
  ],
  'tb3b-c9-drawpar': [
    wk('dpl-wk', 'Drawing a parallel line', 'Draw a line parallel to AB through the point P.', [
      ['Place one edge of the set square along AB.', ''],
      ['Lay a ruler firmly against another edge of the set square.', 'The ruler must not move after this.'],
      ['Slide the set square along the ruler until its first edge reaches P.', 'Sliding keeps the direction exactly the same.'],
      ['Draw along that edge through P, then check the gap in two places.', ''],
    ], 'The new line through P is parallel to AB.', <GridLines segs={[{ ...seg([1, 5], [9, 3], 'AB'), arrows: true }, { ...seg([1, 3], [9, 1], 'PQ', RED), arrows: true }]} cols={10} rows={6} size={0.7} />),
    ex('dpl-grid', 'Parallel lines on a grid', [
      ['On a grid, *count the steps* of the line: AB goes 4 right and 2 up.', <GridLines key="a" segs={[seg([1, 5], [5, 3], 'AB')]} cols={9} rows={7} size={0.7} />],
      ['Start at the new point and make the *same steps*: 4 right and 2 up.', <GridLines key="b" segs={[seg([1, 5], [5, 3], 'AB'), seg([3, 6], [7, 4], 'CD', RED)]} cols={9} rows={7} size={0.7} />],
      ['Same steps means same direction, and same direction is what parallel means.', <Word key="c" colour="#3d7be0">same steps · same direction</Word>],
      ['For a *perpendicular* line we *swapped* the steps. For a *parallel* line we *copy* them.', <Table key="d" head={['want', 'steps']} rows={[['parallel', 'copy: 4 right, 2 up'], ['perpendicular', 'swap: 2 right, 4 down']]} />],
      ['Then check: measure the gap in two places for parallel, or use the set square for perpendicular.', <Word key="e">check it either way</Word>],
    ], { ask: ['Copy or swap? Which gives parallel, and which gives perpendicular?'] }),
    chk('dpl-chk', [
      ['Which two tools do you use to draw a parallel line?', 'a set square and a ruler'],
      ['A line goes 2 right and 3 up. How does a parallel line go?', '2 right and 3 up'],
      ['A line goes 2 right and 3 up. How does a perpendicular line go?', '3 right and 2 down', 'Swap the steps.'],
      ['Why must the ruler stay still while you slide the set square?', 'So the direction does not change.'],
    ]),
  ],
  'tb3b-c9-hv': [
    ex('hv-what', 'Horizontal and vertical lines', [
      ['A *horizontal* line goes straight *across*, like the horizon where the sea meets the sky.', <GridLines key="a" segs={[seg([1, 3], [8, 3], 'AB')]} cols={9} rows={6} size={0.7} />],
      ['A *vertical* line goes straight *up and down*, like a flagpole or a hanging rope.', <GridLines key="b" segs={[seg([4, 0], [4, 6], 'CD', RED)]} cols={9} rows={6} size={0.7} />],
      ['A hanging weight on a string shows a vertical line, and water lies in a horizontal surface.', <Word key="c">plumb line · water level</Word>],
      ['A horizontal line and a vertical line are always *perpendicular* to each other.', <GridLines key="d" segs={[seg([1, 3], [8, 3], 'AB'), seg([4, 0], [4, 6], 'CD', RED)]} cols={9} rows={6} size={0.7} />],
      ['Slanted lines are *neither* horizontal nor vertical, even though they may be parallel to one another.', <GridLines key="e" segs={[seg([1, 5], [7, 1], 'EF', GREEN)]} cols={9} rows={6} size={0.7} />],
      ['Two horizontal lines are parallel. So are two vertical lines. But a horizontal and a vertical never are.', <Table key="f" head={['lines', 'relation']} rows={[['two horizontal', 'parallel'], ['two vertical', 'parallel'], ['one of each', 'perpendicular']]} />],
    ], {
      notes: ['Horizontal and vertical are about the *world*, not the page: a plumb line and a water surface are the real definitions. Tilt the paper and ask what has changed.'],
      ask: ['Which way does a horizontal line go?', 'Are two vertical lines parallel or perpendicular?', 'Is a slanted line ever horizontal?'],
    }),
    rem('ln-rem', 'Lines', [
      ['perpendicular ⊥', 'meet at a right angle'],
      ['parallel //', 'same distance apart, never meet'],
      ['horizontal', 'straight across, like the horizon'],
      ['vertical', 'straight up and down, like a plumb line'],
      ['on a grid', 'copy the steps for parallel, swap them for perpendicular'],
    ]),
    chk('hv-chk', [
      ['Is the edge of a table top horizontal or vertical?', 'horizontal'],
      ['Is a lamp post horizontal or vertical?', 'vertical'],
      ['Are two vertical lines parallel or perpendicular?', 'parallel'],
      ['Is a horizontal line perpendicular to a vertical line?', 'yes'],
      ['Can a slanted line be parallel to another slanted line?', 'yes, if they have the same direction'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 10: fractions
  'tb3b-c10-equiv': [
    ex('eq-what', 'Equivalent fractions', [
      ['1/2 of a bar is shaded. Cut each part into 2 and now *2/4* is shaded, but the *amount has not changed*.', <Col key="a"><FBar d={2} shade={1} name="1/2" /><FBar d={4} shade={2} colour={BLUE} name="2/4" /></Col>],
      ['Cut each part into 4: *4/8*. So 1/2, 2/4 and 4/8 are *equivalent fractions*: different names, same amount.', <Col key="b"><FBar d={2} shade={1} name="1/2" /><FBar d={4} shade={2} colour={BLUE} name="2/4" /><FBar d={8} shade={4} colour={GREEN} name="4/8" /></Col>],
      ['To find one, *multiply the numerator and the denominator by the same number*: 1 × 3 = 3 on top, 2 × 3 = 6 below, so 1/2 = *3/6*.', <Eq key="c">1/2 = 3/6</Eq>],
      ['Or *divide both by the same number*: 6 ÷ 3 = 2 on top, 9 ÷ 3 = 3 below, so 6/9 = *2/3*.', <Eq key="d">6/9 = 2/3</Eq>],
      ['Fill in a missing number: 2/3 = ?/12. Since 3 × *4* = 12, the top is 2 × 4 = *8*. So 2/3 = 8/12.', <Eq key="e">2/3 = 8/12</Eq>],
      ['A family of equivalent fractions goes on for ever: 1/2 = 2/4 = 3/6 = 4/8 = 5/10 …', <Eq key="f" size={0.85}>1/2 = 2/4 = 3/6 = 4/8 = 5/10</Eq>],
    ], {
      notes: [
        'Fold paper strips to make 1/2, then 2/4, then 4/8 from the same strip. The shaded length never moves, and that is the proof.',
        'Insist on the words “same amount, different name”. Children who think 2/4 is somehow bigger than 1/2 are reading the numbers, not the amount.',
      ],
      ask: ['Why does 2/4 cover the same amount as 1/2?', 'What must we do to the top if the bottom is multiplied by 4?', 'Name three fractions equal to 1/3.'],
    }),
    exWhy('eq-why', 'Why we do the same to both numbers', [
      ['Cutting each part into 4 makes *4 times as many parts* in the whole, so the bottom is × 4.', <FBar key="a" d={12} shade={0} />],
      ['But each shaded part is also cut into 4, so there are *4 times as many shaded parts* too: the top is × 4.', <FBar key="b" d={12} shade={8} colour={GREEN} />],
      ['Both numbers grow by the same amount because every part was cut the same way.', <Eq key="c">2/3 = 8/12</Eq>],
      ['If only the bottom were multiplied, we would have cut the whole into more parts but shaded no more: a *smaller* fraction.', <FBar key="d" d={12} shade={2} colour={RED} />],
      ['So doing the same to both keeps the amount; doing it to one changes the amount.', <Word key="e" colour="#e8423f">both, or neither</Word>],
    ], { ask: ['What happens to the amount if we only multiply the bottom?'] }),
    wo('eq-wo', 'Do the same to both numbers', ['2/3 = 4/12 (only the bottom × 4)', <Col key="w"><FBar d={3} shade={2} /><FBar d={12} shade={4} colour={RED} /></Col>], ['2/3 = 8/12 (both × 4)', <Col key="r"><FBar d={3} shade={2} /><FBar d={12} shade={8} colour={GREEN} /></Col>], 'Cutting each part into 4 makes 4 times as many parts *and* 4 times as many shaded parts. The bars show that 4/12 is a smaller amount.'),
    rem('eq-rem', 'Equivalent fractions', [
      ['equivalent', 'same amount, different name'],
      ['× both', 'multiply top and bottom by the same number'],
      ['÷ both', 'divide top and bottom by the same number'],
      ['never one', 'changing only one changes the amount'],
      ['families', '1/2 = 2/4 = 3/6 = 4/8 …'],
    ]),
    chk('eq-chk', [
      ['1/3 = ?/6', '2'],
      ['3/4 = ?/12', '9'],
      ['10/15 = 2/?', '3'],
      ['Name two fractions equal to 1/2.', 'e.g. 2/4, 5/10'],
      ['Is 3/5 the same as 6/15? Explain.', 'No: 5 × 3 = 15, so the top should be 9. 3/5 = 9/15.'],
    ]),
  ],
  'tb3b-c10-simplify': [
    ex('sm-how', 'Simplest form', [
      ['A fraction is in its *simplest form* when no number except 1 divides both the numerator and the denominator.', <Eq key="a">3/4 ✓ simplest</Eq>],
      ['To simplify 6/8, find a number that divides both: *2*. Then 6 ÷ 2 = 3 and 8 ÷ 2 = 4, so 6/8 = *3/4*.', <Col key="b"><FBar d={8} shade={6} name="6/8" /><FBar d={4} shade={3} colour={BLUE} name="3/4" /></Col>],
      ['The bars are the same length, so nothing has been lost. Simplifying renames, it does not shrink.', <Word key="c" colour="#3d7be0">same amount, simpler name</Word>],
      ['Keep going until you cannot: 12/16 → ÷ 2 → 6/8 → ÷ 2 → *3/4*.', <Eq key="d">12/16 = 6/8 = 3/4</Eq>],
      ['Faster: divide by the *greatest* number that divides both. 12/16 → ÷ 4 → *3/4* in one step.', <Eq key="e">12/16 = 3/4</Eq>],
      ['How do you know you have finished? Try 2, 3, 5: if none divides both, it is in simplest form.', <Word key="f">try 2, 3, 5</Word>],
    ], {
      notes: ['Knowing when to stop is the part children find hardest. Give them the habit of testing 2, 3 and 5 before declaring a fraction simplified.'],
      ask: ['What number divides both 9 and 12?', 'How do you know 3/4 cannot be simplified?', 'Simplify 8/12 in one step if you can.'],
    }),
    wk('sm-wk', 'Simplify', 'Write 9/12 in its simplest form.', [
      ['3 divides both 9 and 12.', 'From the table of 3: 9 = 3 × 3 and 12 = 3 × 4.'],
      ['9 ÷ 3 = 3 and 12 ÷ 3 = 4', ''],
      ['3/4: only 1 divides both 3 and 4, so it is in simplest form.', 'Try 2, 3, 5: none of them works.'],
    ], '9/12 = 3/4'),
    wo('sm-wo', 'Divide, do not subtract', ['6/8 → take 2 from each → 4/6', <Eq key="w">4/6?</Eq>], ['6/8 → divide each by 2 → 3/4', <Eq key="r">3/4</Eq>], 'Subtracting changes the amount: 6/8 is three quarters, but 4/6 is two thirds. Only *dividing* both by the same number keeps the fraction equal.'),
    rem('sm-rem', 'Simplest form', [
      ['simplest form', 'only 1 divides both numbers'],
      ['how', 'divide top and bottom by the same number'],
      ['fastest', 'divide by the greatest number that divides both'],
      ['when to stop', 'try 2, 3 and 5'],
      ['not subtract', 'subtracting changes the amount'],
    ]),
    chk('sm-chk', [
      ['Simplify 4/10.', '2/5'],
      ['Simplify 8/12.', '2/3', 'Divide both by 4.'],
      ['Is 5/7 in its simplest form?', 'yes'],
      ['Simplify 15/20.', '3/4', 'Divide both by 5.'],
      ['Simplify 6/9 and check that your answer is the same amount.', '2/3'],
    ]),
  ],
  'tb3b-c10-compare': [
    ex('fcm-how', 'Comparing and ordering fractions', [
      ['*Same denominator*: the parts are the same size, so compare the numerators. 5/8 > 3/8.', <Col key="a"><FBar d={8} shade={5} name="5/8" /><FBar d={8} shade={3} colour={BLUE} name="3/8" /></Col>],
      ['*Same numerator*: the smaller denominator means bigger parts, so 2/5 > 2/7.', <Col key="b"><FBar d={5} shade={2} name="2/5" /><FBar d={7} shade={2} colour={BLUE} name="2/7" /></Col>],
      ['*Neither the same*? Then make the denominators match, using equivalent fractions.', <Word key="c" colour="#3d7be0">same bottom, then compare</Word>],
      ['2/3 and 5/6: thirds can be cut into sixths, so 2/3 = *4/6*.', <Col key="d"><FBar d={6} shade={4} name="2/3 = 4/6" /><FBar d={6} shade={5} colour={BLUE} name="5/6" /></Col>],
      ['Now they are easy to compare: 4/6 < 5/6, so *2/3 < 5/6*.', <Eq key="e">2/3 &lt; 5/6</Eq>],
      ['To order 1/2, 3/8 and 3/4, write them all in eighths: 4/8, 3/8, 6/8. Smallest first: *3/8, 1/2, 3/4*.', <Eq key="f">3/8, 1/2, 3/4</Eq>],
    ], {
      notes: [
        'Choose the common denominator by asking which other denominators divide into it. Formal methods come later; for now, 3 and 6 → sixths, 2, 4 and 8 → eighths.',
        'Keep the answers in their original form when ordering. Children who answer 4/8 instead of 1/2 have lost the question.',
      ],
      ask: ['Which denominator could we change to match the other?', 'How many eighths is a half?', 'Which is bigger, 2/3 or 3/4? Convince me.'],
    }),
    tw('fcm-tw', 'Two ways to compare 3/4 and 5/8', 'Which is greater, 3/4 or 5/8?',
      ['Make the denominators the same', [<Eq key="a1">3/4 = 6/8</Eq>, <Eq key="a2">6/8 &gt; 5/8</Eq>, <Eq key="a3">3/4 is greater</Eq>], <Col key="as"><FBar d={8} shade={6} name="6/8" /><FBar d={8} shade={5} colour={BLUE} name="5/8" /></Col>],
      ['Compare each with a half', [<Cap key="b1">3/4 is a half and a quarter more.</Cap>, <Cap key="b2">5/8 is a half and an eighth more.</Cap>, <Cap key="b3">A quarter beats an eighth.</Cap>, <Eq key="b4">3/4 is greater</Eq>]],
      'Matching denominators always works and is the method to practise. Comparing with a half is quick and useful when both fractions sit either side of it, as with 3/7 and 5/9.'),
    chk('fcm-chk', [
      ['Which is greater: 3/4 or 5/8?', '3/4', '3/4 = 6/8.'],
      ['Which is smaller: 1/3 or 2/9?', '2/9', '1/3 = 3/9.'],
      ['Order from greatest: 1/2, 5/12, 2/3', '2/3, 1/2, 5/12', '8/12, 6/12, 5/12.'],
      ['Which is greater: 2/5 or 1/2?', '1/2', '1/2 = 2.5/5, or compare 4/10 with 5/10.'],
      ['Order from smallest: 3/4, 1/4, 1/2', '1/4, 1/2, 3/4'],
    ]),
  ],
  'tb3b-c10-addsub': [
    ex('fa-how', 'Adding and subtracting fractions', [
      ['*Same denominator*: add the numerators and keep the parts the same size. 2/7 + 3/7 = *5/7*.', <FBar key="a" d={7} shade={5} />],
      ['*Related denominators*: change one of them so they match. 1/2 + 1/4 → 1/2 = 2/4 → 2/4 + 1/4 = *3/4*.', <Col key="b"><FBar d={4} shade={3} name="2/4 + 1/4" /></Col>],
      ['Choose the *bigger* denominator to change to, because the smaller parts can hold the larger ones.', <Word key="c" colour="#3d7be0">change to the smaller parts</Word>],
      ['Subtract in just the same way: 5/6 − 1/3 → 1/3 = 2/6 → 5/6 − 2/6 = *3/6*.', <FBar key="d" d={6} shade={3} />],
      ['Then give the answer in *simplest form*: 3/6 = *1/2*.', <Eq key="e">3/6 = 1/2</Eq>],
      ['From 1 whole: write the whole as a fraction first. 1 − 3/8 = 8/8 − 3/8 = *5/8*.', <FBar key="f" d={8} shade={5} />],
    ], {
      notes: [
        'Only related denominators appear at P3: one is a multiple of the other. Say so, so children do not go hunting for common denominators in general.',
        'The habit of simplifying the answer starts here, and so does the habit of sense-checking: half plus a quarter must be more than a half.',
      ],
      ask: ['Which denominator should we change, and why that one?', 'Is your answer in simplest form?', 'Roughly how big should the answer be? More or less than a half?'],
    }),
    wk('fa-wk', 'Add with related denominators', '3/10 + 1/5 = ?', [
      ['1/5 = 2/10', 'Fifths can be cut into tenths: multiply top and bottom by 2.'],
      ['3/10 + 2/10 = 5/10', 'Now both are tenths, so just add the tops.'],
      ['5/10 = 1/2', 'Simplify: divide both by 5.'],
    ], '3/10 + 1/5 = 1/2'),
    wk('fa-wk2', 'A fraction word problem', 'Nia painted 1/2 of a wall and Ben painted 1/6 of it. How much of the wall is left to paint?', [
      [<FBar key="a" d={6} shade={4} />, 'Draw the wall in sixths, since sixths is the smaller part.'],
      ['1/2 = 3/6', 'Change the half into sixths.'],
      ['3/6 + 1/6 = 4/6', 'Step 1: how much is painted.'],
      ['1 − 4/6 = 6/6 − 4/6 = 2/6 = 1/3', 'Step 2: what is left, in simplest form.'],
    ], '1/3 of the wall is left to paint.'),
    wo('fa-wo', 'Do not add the denominators', ['1/2 + 1/4 = 2/6', <Eq key="w">2/6?</Eq>], ['1/2 + 1/4 = 2/4 + 1/4 = 3/4', <FBar key="r" d={4} shade={3} w={16} />], 'A half and a quarter must be *more* than a half, but 2/6 is less than a half, so the answer cannot be right. Match the denominators and add only the tops.'),
    rem('fa-rem', 'Fractions', [
      ['equivalent', 'multiply or divide top and bottom by the same number'],
      ['simplest form', 'only 1 divides both'],
      ['compare', 'make the denominators the same'],
      ['add/subtract', 'match the denominators, add the tops'],
      ['finish', 'simplify, and check the answer makes sense'],
    ]),
    chk('fa-chk', [
      ['1/3 + 1/6 = ?', '1/2', '2/6 + 1/6 = 3/6.'],
      ['7/8 − 1/4 = ?', '5/8'],
      ['1 − 2/5 = ?', '3/5'],
      ['1/2 + 3/8 = ?', '7/8', '4/8 + 3/8.'],
      ['Jo ate 1/4 of a cake and Sam ate 3/8. How much is left?', '3/8', '2/8 + 3/8 = 5/8; 8/8 − 5/8 = 3/8.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 11: length, mass and volume
  'tb3b-c11-mcm': [
    ex('mc-how', 'Metres and centimetres', [
      ['*1 m = 100 cm*. A metre is about one big step; a centimetre is about the width of a fingertip.', <Eq key="a">1 m = 100 cm</Eq>],
      ['2 m 35 cm means 2 metres *and* 35 centimetres. In centimetres: 200 cm + 35 cm = *235 cm*.', <Eq key="b">2 m 35 cm = 235 cm</Eq>],
      ['Each metre is worth 100 cm, so the metres become hundreds of centimetres.', <Table key="c" head={['m', 'cm']} rows={[['1 m', '100 cm'], ['2 m', '200 cm'], ['4 m', '400 cm']]} />],
      ['Back again: 408 cm = 400 cm + 8 cm = *4 m 8 cm*.', <Eq key="d">408 cm = 4 m 8 cm</Eq>],
      ['The centimetres always take *two places*, so 4 m 8 cm is 4*08* cm and not 48 cm.', <Table key="e" head={['cm', 'm and cm']} rows={[['235 cm', '2 m 35 cm'], ['408 cm', '4 m 8 cm'], ['170 cm', '1 m 70 cm'], ['95 cm', '0 m 95 cm']]} />],
      ['It is the same idea as dollars and cents: 100 of the small unit makes 1 of the big one.', <Eq key="f">$1 = 100¢ · 1 m = 100 cm</Eq>],
    ], {
      notes: ['Lean on the money comparison: children are already fluent in 100 cents to a dollar, and metres and centimetres behave identically.'],
      ask: ['How many centimetres in 3 m?', 'Why is 4 m 8 cm not 48 cm?', 'What is 95 cm in metres and centimetres?'],
    }),
    wo('mc-wo', 'Centimetres take two places', ['4 m 8 cm = 48 cm', <Eq key="w">48 cm?</Eq>], ['4 m 8 cm = 400 cm + 8 cm = 408 cm', <Eq key="r">408 cm</Eq>], '4 m is 400 cm, not 40 cm. With only 8 cm, a 0 must hold the tens place: 408 cm.'),
    chk('mc-chk', [
      ['3 m = ? cm', '300 cm'],
      ['5 m 6 cm = ? cm', '506 cm'],
      ['260 cm = ? m ? cm', '2 m 60 cm'],
      ['Which is longer: 190 cm or 2 m?', '2 m', '2 m = 200 cm.'],
      ['A rope is 3 m 40 cm. How many centimetres is that?', '340 cm'],
    ]),
  ],
  'tb3b-c11-kmm': [
    ex('km-how', 'Kilometres and metres', [
      ['Long distances are measured in *kilometres*. *1 km = 1000 m*, which is about 12 minutes of walking.', <Eq key="a">1 km = 1000 m</Eq>],
      ['3 km 250 m = 3000 m + 250 m = *3250 m*.', <Eq key="b">3 km 250 m = 3250 m</Eq>],
      ['Back again: 2050 m = 2000 m + 50 m = *2 km 50 m*.', <Eq key="c">2050 m = 2 km 50 m</Eq>],
      ['Here the metres take *three places*, because there can be up to 999 of them.', <Table key="d" head={['km and m', 'm']} rows={[['2 km 500 m', '2500 m'], ['2 km 50 m', '2050 m'], ['2 km 5 m', '2005 m']]} />],
      ['Two places for centimetres, three for metres: the number of places matches the size of the exchange.', <Table key="e" head={['exchange', 'places']} rows={[['1 m = 100 cm', '2'], ['1 km = 1000 m', '3']]} />],
      ['So always ask first: how many of the small unit make one of the big unit?', <Word key="f" colour="#3d7be0">how many make one?</Word>],
    ], {
      notes: ['The commonest error in this chapter is using two places for metres. Tie the number of zeros to the exchange rather than to a remembered rule.'],
      ask: ['How many metres in 1 km?', 'How many places do the metres take? Why three?', 'What is 2 km 5 m in metres?'],
    }),
    chk('km-chk', [
      ['4 km = ? m', '4000 m'],
      ['1 km 80 m = ? m', '1080 m'],
      ['6300 m = ? km ? m', '6 km 300 m'],
      ['3 km 7 m = ? m', '3007 m', 'Three places for the metres.'],
      ['Which is further: 2500 m or 2 km 400 m?', '2500 m', '2 km 400 m = 2400 m.'],
    ]),
  ],
  'tb3b-c11-kgg': [
    ex('kg-how', 'Kilograms and grams', [
      ['*1 kg = 1000 g*. A bag of sugar is about 1 kg; a paper clip is about 1 g.', <Eq key="a">1 kg = 1000 g</Eq>],
      ['To read a scale, first find what *each mark* stands for. Never assume it is 1.', <Word key="b" colour="#e8423f">what is each mark worth?</Word>],
      ['Between 1 kg and 2 kg this scale is cut into 10 equal parts, so each mark is *100 g*.', <KgDial key="c" grams={1600} maxKg={5} />],
      ['The pointer is 6 marks past 1 kg, so the mass is *1 kg 600 g*.', <KgDial key="d" grams={1600} maxKg={5} />],
      ['In grams: 1 kg 600 g = 1000 g + 600 g = *1600 g*. And 2 kg 45 g = *2045 g*.', <Col key="e"><Eq size={0.85}>1 kg 600 g = 1600 g</Eq><Eq size={0.85}>2 kg 45 g = 2045 g</Eq></Col>],
      ['Grams take *three places*, just like metres inside a kilometre. Same exchange, same number of places.', <Eq key="f">2 kg 45 g = 2045 g</Eq>],
    ], {
      notes: ['Work out the value of one mark out loud every time, by dividing the gap between two labelled numbers. It is the skill that transfers to every scale and graph.'],
      ask: ['How much is each mark worth here? How did you work it out?', 'What is the mass in grams?', 'Why do grams take three places?'],
    }),
    wo('kg-wo', 'Grams take three places', ['2 kg 45 g = 245 g', <Eq key="w">245 g?</Eq>], ['2 kg 45 g = 2000 g + 45 g = 2045 g', <Eq key="r">2045 g</Eq>], '2 kg is 2000 g. With only 45 g, a 0 must hold the hundreds place: 2045 g.'),
    chk('kg-chk', [
      ['3 kg = ? g', '3000 g'],
      ['4 kg 250 g = ? g', '4250 g'],
      ['1080 g = ? kg ? g', '1 kg 80 g'],
      ['What does the scale show?', '3 kg 200 g', '', <KgDial key="k183-161" grams={3200} maxKg={5} />],
      ['A scale is marked 0, 500 g, 1 kg with 5 small marks between each. What is one mark worth?', '100 g'],
    ]),
  ],
  'tb3b-c11-ml': [
    ex('ml-how', 'Millilitres', [
      ['Small amounts of liquid are measured in *millilitres*, written ml. A teaspoon holds about 5 ml.', <Beaker key="a" ml={5} max={50} major={10} minor={5} />],
      ['Read a measuring beaker at the *top of the liquid*, with your eye level with the mark.', <Beaker key="b" ml={350} max={500} major={100} minor={50} />],
      ['Work out the marks first: here each big mark is 100 ml and each small mark is *50 ml*.', <Beaker key="c" ml={350} max={500} major={100} minor={50} label="350 ml" />],
      ['So the water is at 300 ml plus one small mark: *350 ml*.', <Eq key="d">300 + 50 = 350 ml</Eq>],
      ['Useful amounts to remember: a cup is about 250 ml and a can of drink about 330 ml.', <Table key="e" head={['thing', 'about']} rows={[['teaspoon', '5 ml'], ['cup', '250 ml'], ['can of drink', '330 ml']]} />],
      ['Benchmarks like these let you *estimate*, and estimating is what catches a silly reading.', <Word key="f" colour="#3d7be0">estimate, then read</Word>],
    ], {
      notes: ['Pass round a 250 ml cup and a 5 ml spoon. Estimation needs something remembered in the hand, not only a number on a page.'],
      ask: ['What is each small mark worth here?', 'About how many millilitres in a cup?', 'Estimate this beaker before we read it.'],
    }),
    chk('ml-chk', [
      ['How much water is in the beaker?', '600 ml', 'Each mark is 100 ml.', <Beaker key="k192-90" ml={600} max={1000} major={100} minor={50} />],
      ['Would you measure a spoon of medicine in ml or ℓ?', 'ml'],
      ['About how much does a cup hold?', 'about 250 ml'],
      ['A beaker is marked 0 to 500 ml with 10 equal marks. What is one mark worth?', '50 ml'],
    ]),
  ],
  'tb3b-c11-lml': [
    ex('lm-how', 'Litres and millilitres', [
      ['*1 ℓ = 1000 ml*. A big bottle of water holds about 1 ℓ.', <Beaker key="a" ml={1000} max={1000} major={250} minor={50} label="1 ℓ = 1000 ml" />],
      ['1 ℓ 250 ml = 1000 ml + 250 ml = *1250 ml*.', <Eq key="b">1 ℓ 250 ml = 1250 ml</Eq>],
      ['Back again: 3040 ml = 3000 ml + 40 ml = *3 ℓ 40 ml*.', <Eq key="c">3040 ml = 3 ℓ 40 ml</Eq>],
      ['Just like kg and g, and km and m: *1000 of the small unit make 1 of the big unit*.', <Table key="d" head={['big', 'small']} rows={[['1 km', '1000 m'], ['1 kg', '1000 g'], ['1 ℓ', '1000 ml'], ['1 m', '100 cm']]} />],
      ['One row of that table is the odd one out: metres and centimetres use *100*, not 1000.', <Eq key="e" size={0.9}>1 m = 100 cm</Eq>],
      ['So learn the table, not a single rule. Ask every time: how many make one?', <Word key="f" colour="#e8423f">m and cm: 100</Word>],
    ], {
      notes: ['Put the four exchanges on the wall. Children who try to remember one rule for all units go wrong on m and cm every time.'],
      ask: ['Which pair of units does *not* use 1000?', 'How many millilitres in 2 ℓ?', 'What is 4005 ml in litres and millilitres?'],
    }),
    wo('lm-wo', 'Not every unit uses 1000', ['1 m = 1000 cm', <Eq key="w">1000 cm?</Eq>], ['1 m = 100 cm', <Eq key="r">100 cm</Eq>], 'km–m, kg–g and ℓ–ml all use 1000, but m–cm uses 100. Check which exchange you need before you convert.'),
    chk('lm-chk', [
      ['2 ℓ = ? ml', '2000 ml'],
      ['4 ℓ 5 ml = ? ml', '4005 ml'],
      ['1750 ml = ? ℓ ? ml', '1 ℓ 750 ml'],
      ['How many centimetres in 1 m?', '100 cm'],
      ['Which is more: 1 ℓ 50 ml or 1500 ml?', '1500 ml', '1 ℓ 50 ml = 1050 ml.'],
    ]),
  ],
  'tb3b-c11-word': [
    ex('mw-how', 'Adding and subtracting measures', [
      ['Add the *big units*, then the *small units*: 1 m 65 cm + 2 m 50 cm = 3 m 115 cm.', <Eq key="a" size={0.85}>1 m 65 cm + 2 m 50 cm = 3 m 115 cm</Eq>],
      ['But 115 cm is more than a metre, so *rename*: 115 cm = 1 m 15 cm, giving *4 m 15 cm*.', <Eq key="b">3 m 115 cm = 4 m 15 cm</Eq>],
      ['It is the same renaming as 100¢ becoming $1, or 10 ones becoming a ten.', <Word key="c" colour="#3d7be0">100 cm → 1 m</Word>],
      ['Subtracting: 5 kg 200 g − 2 kg 600 g. 200 g − 600 g is not possible, so rename 1 kg as 1000 g.', <Eq key="d" size={0.85}>4 kg 1200 g − 2 kg 600 g</Eq>],
      ['Then 1200 g − 600 g = 600 g and 4 kg − 2 kg = 2 kg, so the answer is *2 kg 600 g*.', <Eq key="e">2 kg 600 g</Eq>],
      ['Or change both to the *small unit* first: 5200 g − 2600 g = 2600 g = 2 kg 600 g. Often the easier road.', <Eq key="f">5200 g − 2600 g = 2600 g</Eq>],
    ], {
      notes: ['Changing everything to the smaller unit turns these into ordinary 4-digit sums, which children can already do. Offer it as a real choice, not a last resort.'],
      ask: ['Why did the metres go up by one?', 'Would you rather work in mixed units or in grams? Why?'],
    }),
    tw('mw-tw', 'Two ways to subtract measures', '5 kg 200 g − 2 kg 600 g = ?',
      ['Work in mixed units', [<Cap key="a1">Rename 1 kg as 1000 g.</Cap>, <Eq key="a2">4 kg 1200 g − 2 kg 600 g</Eq>, <Eq key="a3">= 2 kg 600 g</Eq>]],
      ['Change both to grams', [<Eq key="b1">5 kg 200 g = 5200 g</Eq>, <Eq key="b2">2 kg 600 g = 2600 g</Eq>, <Eq key="b3">5200 − 2600 = 2600 g</Eq>, <Eq key="b4">= 2 kg 600 g</Eq>]],
      'Changing to the small unit uses column subtraction you already know, so it is safer when renaming is needed. Mixed units are quicker when no renaming is required, as in 5 kg 800 g − 2 kg 300 g.'),
    wk('mw-wk', 'A two-step measures problem', 'Arjun’s bottle had 1 ℓ 200 ml of water. He drank 450 ml in the morning and 380 ml in the afternoon. How much was left?', [
      ['1 ℓ 200 ml = 1200 ml', 'Change to millilitres so everything matches.'],
      ['450 ml + 380 ml = 830 ml', 'Step 1: how much he drank in all.'],
      ['1200 ml − 830 ml = 370 ml', 'Step 2: how much was left.'],
      ['Check: 830 + 370 = 1200 ✓', ''],
    ], '370 ml of water was left.'),
    wk('mw-wk2', 'Equal measures', 'A bag of flour weighs 750 g. What do 4 bags weigh, in kilograms and grams?', [
      ['4 × 750 g = 3000 g', 'Equal bags, so multiply.'],
      ['3000 g = 3 kg', '1000 g makes 1 kg.'],
      ['Check: 3 kg ÷ 4 = 750 g ✓', ''],
    ], '4 bags weigh 3 kg.'),
    rem('mw-rem', 'Measures', [
      ['1 m = 100 cm', '1 km = 1000 m'],
      ['1 kg = 1000 g', '1 ℓ = 1000 ml'],
      ['read scales', 'work out what one mark is worth'],
      ['add/subtract', 'same units; rename when the small unit overflows'],
      ['or convert', 'change both to the small unit and use columns'],
    ]),
    chk('mw-chk', [
      ['2 km 600 m + 1 km 700 m = ?', '4 km 300 m'],
      ['A ribbon is 3 m long. 1 m 45 cm is cut off. How much is left?', '1 m 55 cm'],
      ['A bag of flour weighs 750 g. What do 4 bags weigh?', '3 kg', '4 × 750 g = 3000 g.'],
      ['4 ℓ 100 ml − 1 ℓ 350 ml = ?', '2 ℓ 750 ml', 'Or 4100 ml − 1350 ml.'],
      ['6 bottles each hold 250 ml. How many litres altogether?', '1 ℓ 500 ml', '6 × 250 = 1500 ml.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 12: area and perimeter
  'tb3b-c12-units': [
    ex('ar-what', 'What is area?', [
      ['*Area* is the amount of flat surface a figure covers.', <Grid key="a" w={5} h={3} shade="all" size={0.9} />],
      ['To measure it we need a unit that *covers*, so we use *squares*: they tile with no gaps and no overlaps.', <Grid key="b" w={3} h={2} shade="all" size={1.1} />],
      ['Count the square units. This rectangle covers *15 square units*.', <Grid key="c" w={5} h={3} shade="all" size={0.9} />],
      ['Figures of quite different shapes can have the *same area*. Both of these cover 6 square units.', <Row key="d"><GridFigure cells={rectCells(3, 2)} cols={3} rows={3} size={0.85} /><GridFigure cells={[[0, 0], [1, 0], [2, 0], [2, 1], [2, 2], [3, 2]]} cols={4} rows={3} colour={BLUE} size={0.85} /></Row>],
      ['Two half squares make 1 square unit, so count the whole squares first and then pair up the halves.', <GridFigure key="e" cells={[[1, 1], [2, 1], [1, 2], [2, 2], [3, 1, 'tl'], [3, 2, 'tl']]} cols={5} rows={4} size={1.1} />],
      ['So area is a *count of squares*, which is why its units are square units.', <Word key="f" colour="#3d7be0">area counts squares</Word>],
    ], {
      notes: [
        'Ask why we do not measure area with circles or triangles. Squares tile the plane neatly, and seeing that is worth more than being told.',
        'Same area, different shape is the idea children find surprising. Give them six squares of card and let them make several figures.',
      ],
      ask: ['Why do we use squares to measure area?', 'Can two different shapes have the same area?', 'How do you count half squares?'],
    }),
    chk('ar-chk', [
      ['A figure covers 4 whole squares and 2 half squares. What is its area?', '5 square units'],
      ['What does area measure?', 'how much flat surface a figure covers'],
      ['Two figures look different but each covers 8 squares. What can you say about their areas?', 'They are equal.'],
      ['Why are squares used instead of circles?', 'Squares fit together with no gaps.'],
    ]),
  ],
  'tb3b-c12-cm2': [
    ex('cm2-how', 'Square centimetres', [
      ['A square with sides of *1 cm* has an area of *1 square centimetre*, written *1 cm²*.', <Grid key="a" w={1} h={1} shade="all" unit="cm" size={2} />],
      ['Count the 1-cm squares to find the area in cm². This rectangle is *12 cm²*.', <Grid key="b" w={4} h={3} shade="all" unit="cm" />],
      ['The little 2 means *squares*, not “times two”. It is how we say the unit is a square unit.', <Eq key="c">cm² = square centimetres</Eq>],
      ['Small things are measured in cm²: a stamp, a book cover, a phone screen.', <Word key="d">stamp · book cover · phone screen</Word>],
      ['Your fingernail is roughly 1 cm², so you can estimate small areas by eye.', <Grid key="e" w={1} h={1} shade="all" unit="cm" size={1.6} />],
    ], { ask: ['What does the little 2 mean?', 'Estimate the area of this book cover in cm².'] }),
    wo('cm2-wo', 'Area is in square units', ['Area = 12 cm', <Eq key="w">12 cm?</Eq>], ['Area = 12 cm²', <Eq key="r">12 cm²</Eq>], 'cm measures a *length* along a line. cm² counts *squares*, so it measures a surface. Getting the unit wrong says the wrong thing was measured.'),
    chk('cm2-chk', [
      ['How do you write “8 square centimetres”?', '8 cm²'],
      ['What is the area of this rectangle?', '10 cm²', '', <Grid key="k238-129" w={5} h={2} shade="all" unit="cm" />],
      ['Why is area written in cm² and not cm?', 'Because it counts squares, not lengths.'],
      ['Would you measure a postage stamp in cm² or m²?', 'cm²'],
    ]),
  ],
  'tb3b-c12-m2': [
    ex('m2-how', 'Square metres', [
      ['Large areas, like floors, gardens and fields, are measured in *square metres*, written *m²*.', <Grid key="a" w={1} h={1} shade="all" unit="m" size={2} />],
      ['1 m² is a square with sides of 1 m: about the size of a big table top.', <Eq key="b">1 m × 1 m = 1 m²</Eq>],
      ['Measuring a classroom in cm² would give a number in the hundreds of thousands, which nobody can picture.', <Word key="c" colour="#e8423f">600 000 cm²?</Word>],
      ['So we choose the unit to suit the size: a classroom floor is about *60 m²*, a stamp about *6 cm²*.', <Table key="d" head={['thing', 'unit']} rows={[['stamp', 'cm²'], ['exercise book', 'cm²'], ['classroom floor', 'm²'], ['football field', 'm²']]} />],
      ['Choosing a sensible unit is part of measuring well, not an extra question at the end.', <Word key="e" colour="#3d7be0">pick the unit that fits</Word>],
    ], { notes: ['Mark out a square metre on the floor with tape. Children should stand inside it to feel how big the unit is.'], ask: ['Would you measure the playground in cm² or m²? Why?'] }),
    chk('m2-chk', [
      ['Would you measure a carpet in cm² or m²?', 'm²'],
      ['Would you measure a playing card in cm² or m²?', 'cm²'],
      ['How big is 1 m²?', 'a square with sides of 1 m'],
      ['Why not measure a field in cm²?', 'The number would be far too large to picture.'],
    ]),
  ],
  'tb3b-c12-pcm': [
    ex('pe-what', 'Perimeter', [
      ['*Perimeter* is the *total length around* a figure. Imagine walking all the way round its edge.', <Grid key="a" w={5} h={3} perim size={0.9} />],
      ['Add the lengths of *all* the sides. For this rectangle: 5 + 3 + 5 + 3 = *16 cm*.', <Grid key="b" w={5} h={3} perim unit="cm" size={0.9} />],
      ['Perimeter is a *length*, so it is measured in cm or m, *never* in square units.', <Word key="c">perimeter → cm · area → cm²</Word>],
      ['Area is the squares *inside*; perimeter is the distance *around*. Two different questions about the same figure.', <Row key="d"><Grid w={5} h={3} shade="all" size={0.6} /><Grid w={5} h={3} perim size={0.6} /></Row>],
      ['On a grid, count the unit edges around the outside, one at a time, and mark each as you go.', <GridFigure key="e" cells={[[0, 0], [1, 0], [0, 1], [1, 1], [2, 1]]} cols={4} rows={3} size={1.1} />],
      ['Ticking off the sides as you add them is the only reliable way not to miss one.', <Word key="f" colour="#3d7be0">tick each side</Word>],
    ], {
      notes: ['Walk the perimeter of the classroom. Then count the floor tiles for the area. The two activities feel different, which is exactly the point.'],
      ask: ['Which one goes around, and which one fills?', 'What unit does each use?', 'How can you be sure you have added every side?'],
    }),
    wk('pe-wk', 'Perimeter of a figure', 'A figure has sides 6 cm, 4 cm, 3 cm, 2 cm, 3 cm and 2 cm. What is its perimeter?', [
      ['6 + 4 + 3 + 2 + 3 + 2', 'Add every side exactly once.'],
      ['= 20', 'Tick off each side as you add it.'],
      ['Perimeter is a length, so the unit is cm.', ''],
    ], 'The perimeter is 20 cm.'),
    wo('pe-wo', 'Do not mix area and perimeter', ['Perimeter of a 5 cm by 3 cm rectangle = 15 cm', <Grid key="w" w={5} h={3} shade="all" size={0.7} />], ['Perimeter = 5 + 3 + 5 + 3 = 16 cm', <Grid key="r" w={5} h={3} perim size={0.7} />], '15 counts the squares *inside*, which is the area, 15 cm². The perimeter is the distance *around*: 16 cm.'),
    chk('pe-chk', [
      ['A square has sides of 4 cm. What is its perimeter?', '16 cm'],
      ['A triangle has sides 5 cm, 6 cm and 7 cm. What is its perimeter?', '18 cm'],
      ['Is perimeter measured in cm or cm²?', 'cm'],
      ['A rectangle is 6 cm by 2 cm. Give its perimeter and its area.', '16 cm and 12 cm²'],
    ]),
  ],
  'tb3b-c12-pm': [
    ex('pm-how', 'Perimeter in metres', [
      ['Longer perimeters, like a garden fence or a running track, are measured in *metres*.', <Grid key="a" w={8} h={5} perim unit="m" size={0.6} />],
      ['A garden 8 m long and 5 m wide needs 8 + 5 + 8 + 5 = *26 m* of fence.', <Eq key="b">8 + 5 + 8 + 5 = 26 m</Eq>],
      ['Because the opposite sides of a rectangle are equal, we can also do 2 × (8 + 5) = *26 m*.', <Eq key="c">2 × (8 + 5) = 26 m</Eq>],
      ['Fencing, skirting board, edging for a path, ribbon round a parcel: all perimeter questions.', <Word key="d">fence · skirting · edging</Word>],
      ['Each one is answered the same way: find every side, then add.', <Word key="e" colour="#3d7be0">all the way round</Word>],
    ], { scene: 'garden', ask: ['Why can we use 2 × (length + breadth) for a rectangle?'] }),
    chk('pm-chk', [
      ['A field is 40 m long and 25 m wide. What is its perimeter?', '130 m'],
      ['A square room has sides of 6 m. How much skirting board goes around it?', '24 m'],
      ['A rectangle is 12 m by 7 m. Use 2 × (l + b) to find its perimeter.', '38 m'],
      ['A path is edged all round a 9 m by 4 m lawn. How long is the edging?', '26 m'],
    ]),
  ],
  'tb3b-c12-rect': [
    ex('re-area', 'Area of a rectangle', [
      ['A rectangle 4 cm long and 3 cm wide has *3 rows of 4 squares*.', <Grid key="a" w={4} h={3} shade="all" unit="cm" />],
      ['3 rows of 4 is 3 × 4 = 12, so there is no need to count them one by one.', <Eq key="b">3 × 4 = 12</Eq>],
      ['That is the rule: *Area = length × breadth*, and it works because the squares are in equal rows.', <Eq key="c">Area = 4 cm × 3 cm = 12 cm²</Eq>],
      ['A square has equal sides, so a 5 cm square has area 5 × 5 = *25 cm²*.', <Grid key="d" w={5} h={5} shade="all" unit="cm" size={0.8} />],
      ['*Perimeter* is still the four sides added: 4 + 3 + 4 + 3 = *14 cm*, or 2 × (4 + 3).', <Grid key="e" w={4} h={3} perim unit="cm" />],
      ['Two rules, two questions, two units: squares inside in cm², distance around in cm.', <Table key="f" head={['', 'rule', 'unit']} rows={[['area', 'length × breadth', 'cm²'], ['perimeter', 'add all the sides', 'cm']]} />],
    ], {
      notes: [
        'Derive the area rule from the rows, do not announce it. Children who have counted 3 rows of 4 own the formula; children told “length times breadth” forget it by the holidays.',
        'Keep area and perimeter in the same lesson and the same table. Separating them hides the very distinction that needs making.',
      ],
      ask: ['Why does multiplying the sides give the number of squares?', 'Which question needs cm², and which needs cm?'],
    }),
    wk('re-wk', 'Area and perimeter', 'A rectangular garden is 9 m long and 6 m wide. Find (a) its area and (b) its perimeter.', [
      [<Grid key="a" w={9} h={6} perim unit="m" size={0.6} />, ''],
      ['(a) 9 m × 6 m = 54 m²', 'Area = length × breadth. Square units.'],
      ['(b) 9 + 6 + 9 + 6 = 30 m', 'Perimeter = all four sides. A length.'],
    ], '(a) 54 m²  (b) 30 m'),
    wk('re-back', 'Finding a missing side', 'A rectangle has an area of 32 cm². Its length is 8 cm. What is its breadth?', [
      ['length × breadth = area', 'Write the rule first.'],
      ['8 × ? = 32', 'Think of the table of 8.'],
      ['32 ÷ 8 = 4', 'Division undoes multiplication.'],
      ['Check: 8 × 4 = 32 ✓', ''],
    ], 'The breadth is 4 cm.'),
    tw('re-tw', 'Two ways to find a rectangle’s perimeter', 'A rectangle is 9 m by 6 m. What is its perimeter?',
      ['Add all four sides', [<Eq key="a1">9 + 6 + 9 + 6</Eq>, <Eq key="a2">= 30 m</Eq>], <Grid key="as" w={9} h={6} perim unit="m" size={0.45} />],
      ['Add two sides, then double', [<Eq key="b1">9 + 6 = 15</Eq>, <Eq key="b2">2 × 15 = 30 m</Eq>, <Cap key="b3">The opposite sides are equal.</Cap>]],
      'Adding all four sides always works and suits any figure. Doubling is faster for rectangles and squares, and it shows that you have noticed the opposite sides are equal.'),
    rem('re-rem', 'Area and perimeter', [
      ['area', 'squares covered: cm², m²'],
      ['rectangle area', 'length × breadth'],
      ['perimeter', 'distance around: cm, m'],
      ['rectangle perimeter', 'add all four sides, or 2 × (l + b)'],
      ['missing side', 'divide the area by the side you know'],
    ]),
    chk('re-chk', [
      ['Area of a rectangle 7 cm by 5 cm?', '35 cm²'],
      ['Perimeter of a rectangle 7 cm by 5 cm?', '24 cm'],
      ['A square has a perimeter of 20 m. What is its area?', '25 m²', 'Each side is 20 ÷ 4 = 5 m.'],
      ['A rectangle has area 45 cm² and length 9 cm. What is its breadth?', '5 cm'],
      ['Two rectangles both have perimeter 12 cm: 5 by 1 and 4 by 2. Do they have the same area?', 'No: 5 cm² and 8 cm².'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 13: time
  'tb3b-c13-sec': [
    ex('se-how', 'Seconds', [
      ['The thin, fast hand is the *second hand*. It goes once around the clock in *1 minute*.', <ClockSec key="a" h={10} m={10} s={15} size={10} />],
      ['*60 seconds = 1 minute*, and we write seconds as *s*.', <Eq key="b">60 s = 1 min</Eq>],
      ['Each small mark is 1 second for the second hand, so count in fives to the numbers.', <ClockSec key="c" h={10} m={10} s={15} size={10} />],
      ['Here the second hand points to the 3, and 3 × 5 = *15 seconds*.', <Eq key="d">3 × 5 = 15 s</Eq>],
      ['Short things take seconds: a sneeze about 1 s, a 50 m run about 10 s, tying a shoe about 20 s.', <Table key="e" head={['activity', 'about']} rows={[['a sneeze', '1 s'], ['a 50 m run', '10 s'], ['tying a shoe', '20 s']]} />],
      ['Convert as with any unit: 2 min 15 s = 120 s + 15 s = *135 s*, and 90 s = *1 min 30 s*.', <Col key="f"><Eq size={0.85}>2 min 15 s = 135 s</Eq><Eq size={0.85}>90 s = 1 min 30 s</Eq></Col>],
    ], {
      notes: ['Time the class doing something for exactly 30 seconds. Most children badly misjudge it, and the surprise makes the unit real.'],
      ask: ['How many seconds in a minute?', 'How long do you think a minute is? Let us test it.', 'What is 90 seconds in minutes and seconds?'],
    }),
    wo('se-wo', '1 minute is 60 seconds, not 100', ['1 min 20 s = 120 s', <Eq key="w">120 s?</Eq>], ['1 min 20 s = 60 s + 20 s = 80 s', <Eq key="r">80 s</Eq>], 'Time does not count in hundreds. 60 seconds make a minute, and 60 minutes make an hour.'),
    chk('se-chk', [
      ['3 min = ? s', '180 s'],
      ['100 s = ? min ? s', '1 min 40 s'],
      ['Which takes about 5 seconds: brushing your teeth or clapping 5 times?', 'clapping 5 times'],
      ['2 min 5 s = ? s', '125 s'],
      ['How many seconds in a quarter of a minute?', '15 s'],
    ]),
  ],
  'tb3b-c13-h24': [
    ex('h24-how', 'The 24-hour clock', [
      ['A day has *24 hours*, but a clock face shows only 12, so each number comes round twice.', <Row key="a"><ClockFace h={9} m={0} size={7} /><Cap>9.00 a.m. or 9.00 p.m.?</Cap></Row>],
      ['The 12-hour clock sorts this out with *a.m.* (midnight to noon) and *p.m.* (noon to midnight).', <Eq key="b">a.m. · p.m.</Eq>],
      ['The *24-hour clock* counts straight on from midnight: 00 00, 01 00 … 12 00 (noon) … 23 59. No a.m. or p.m. is needed.', <Table key="c" head={['12-hour', '24-hour']} rows={[['12.00 midnight', '00 00'], ['9.00 a.m.', '09 00'], ['12.00 noon', '12 00'], ['9.00 p.m.', '21 00']]} />],
      ['*Morning* times keep their hours, written with two digits: 7.30 a.m. → *07 30*.', <Eq key="d">7.30 a.m. → 07 30</Eq>],
      ['*Afternoon and evening* times *add 12* to the hours: 3.45 p.m. → 3 + 12 = 15 → *15 45*.', <Eq key="e">3.45 p.m. → 15 45</Eq>],
      ['Back again: if the hours are *13 or more*, subtract 12 and write p.m.: 18 20 → *6.20 p.m.*', <Eq key="f">18 20 → 6.20 p.m.</Eq>],
    ], {
      notes: [
        'Timetables are the reason the 24-hour clock exists: no train timetable could risk the ambiguity of 9.00. Bring a real one in.',
        'Midnight as 00 00 and noon as 12 00 are the two cases children get wrong. Practise them separately.',
      ],
      ask: ['Why does the 24-hour clock need no a.m. or p.m.?', 'What is 3.45 p.m. in 24-hour time?', 'What is 00 30 in 12-hour time?'],
    }),
    exReal('h24-real', 'Where the 24-hour clock is used', [
      ['Train, bus and flight timetables use it, because 9.00 could mean two very different departures.', <Table key="a" head={['train', 'leaves']} rows={[['to the city', '07 15'], ['to the coast', '19 15']]} />],
      ['Hospitals, airports and television listings use it for the same reason.', <Word key="b">timetables · listings</Word>],
      ['A digital clock or phone can be set either way, which is why both skills are needed.', <Eq key="c">07 15 = 7.15 a.m.</Eq>],
      ['Reading a timetable is really two skills: the 24-hour clock, and working out durations.', <TimeLine key="d" start={m(7, 15)} end={m(8, 40)} />],
      ['Both of them are in this chapter, which is why it is worth getting right.', <Word key="e" colour="#3d7be0">read it · work it out</Word>],
    ], { scene: 'rail', ask: ['Why would a timetable never print just 9.00?'] }),
    wo('h24-wo', 'Add 12 only after noon', ['8.15 a.m. → 20 15', <Eq key="w">20 15?</Eq>], ['8.15 a.m. → 08 15;  8.15 p.m. → 20 15', <Eq key="r">08 15</Eq>], 'Morning hours stay the same, with a 0 in front if needed. Only p.m. hours get 12 added, and 12 noon is already 12 00.'),
    rem('h24-rem', 'The 24-hour clock', [
      ['00 00', 'midnight'],
      ['12 00', 'noon'],
      ['a.m.', 'keep the hours, use two digits'],
      ['p.m.', 'add 12 to the hours'],
      ['back again', '13 or more: subtract 12 and write p.m.'],
    ]),
    chk('h24-chk', [
      ['Write 4.10 p.m. in 24-hour time.', '16 10'],
      ['Write 06 45 in 12-hour time.', '6.45 a.m.'],
      ['Write 22 30 in 12-hour time.', '10.30 p.m.'],
      ['What is 12.15 a.m. (just after midnight) in 24-hour time?', '00 15'],
      ['Write 12.30 p.m. in 24-hour time.', '12 30', 'Noon is already 12 00, so nothing is added.'],
    ]),
  ],
  'tb3b-c13-dur': [
    ex('du-how', 'Finding durations', [
      ['The *duration* is how long something lasts: from the *start time* to the *end time*.', <TimeLine key="a" start={m(14, 30)} end={m(15, 15)} />],
      ['Times cannot be subtracted like ordinary numbers, because an hour is 60 minutes and not 100.', <Word key="b" colour="#e8423f">60, not 100</Word>],
      ['So use a *timeline*: jump to the next whole hour, then on. 2.30 → 3.00 is 30 min, 3.00 → 3.15 is 15 min, so *45 min*.', <TimeLine key="c" start={m(14, 30)} end={m(15, 15)} />],
      ['*Finding the end time*: a film starts at 10 45 and lasts 1 h 30 min. 10 45 + 1 h = 11 45, + 30 min = *12 15*.', <TimeLine key="d" start={m(10, 45)} end={m(12, 15)} />],
      ['*Finding the start time*: a lesson ends at 09 20 and lasted 50 min. Count back: 09 20 − 20 min = 09 00, − 30 min = *08 30*.', <TimeLine key="e" start={m(8, 30)} end={m(9, 20)} />],
      ['Start time, end time, duration: know any two and the third can always be found.', <Word key="f" colour="#3d7be0">two give the third</Word>],
    ], {
      notes: [
        'Always draw the timeline, even for easy cases. It is the tool that stops children subtracting times as if they were whole numbers.',
        'Practise all three kinds together: find the duration, find the end, find the start. Mixing them is what timetable questions do.',
      ],
      ask: ['Why can we not just subtract the two times?', 'What is the first jump you would make?', 'Which is missing here: the start, the end, or how long?'],
    }),
    wk('du-wk', 'Duration across hours', 'A train leaves at 13 40 and arrives at 16 05. How long is the journey?', [
      [<TimeLine key="a" start={m(13, 40)} end={m(16, 5)} />, 'Draw the timeline first.'],
      ['13 40 → 14 00: 20 min', 'Jump to the next whole hour.'],
      ['14 00 → 16 00: 2 h', 'Then the whole hours.'],
      ['16 00 → 16 05: 5 min', 'Then the last few minutes.'],
      ['2 h + 20 min + 5 min = 2 h 25 min', ''],
    ], 'The journey takes 2 h 25 min.'),
    wk('du-wk2', 'Working back to the start', 'A film lasting 2 h 10 min ended at 21 05. When did it start?', [
      [<TimeLine key="a" start={m(18, 55)} end={m(21, 5)} />, 'The duration and the end are known.'],
      ['21 05 − 5 min = 21 00', 'Step back to the whole hour.'],
      ['21 00 − 2 h = 19 00', 'Then the whole hours.'],
      ['19 00 − 5 min = 18 55', 'Then the last 5 minutes of the 2 h 10 min.'],
      ['Check forwards: 18 55 + 2 h 10 min = 21 05 ✓', ''],
    ], 'The film started at 18 55.'),
    wo('du-wo', 'Times do not subtract like ordinary numbers', ['16 05 − 13 40 = 2 65 → 2 h 65 min', <Eq key="w">265?</Eq>], ['Use a timeline: 20 min + 2 h + 5 min = 2 h 25 min', <Eq key="r">2 h 25 min</Eq>], 'An hour has 60 minutes, not 100, so column subtraction goes wrong. Jump to the whole hours on a timeline instead.'),
    rem('du-rem', 'Time', [
      ['60 s = 1 min', 'the second hand goes round once'],
      ['60 min = 1 h', 'not 100'],
      ['24-hour clock', 'p.m.: add 12 to the hours'],
      ['durations', 'timeline: jump to the whole hour, then on'],
      ['two give the third', 'start, end, duration'],
    ]),
    chk('du-chk', [
      ['From 09 15 to 11 00 is how long?', '1 h 45 min'],
      ['A game starts at 3.50 p.m. and lasts 40 min. When does it end?', '4.30 p.m.'],
      ['A trip of 2 h 15 min ended at 18 00. When did it start?', '15 45'],
      ['From 07 50 to 10 20 is how long?', '2 h 30 min'],
      ['A lesson of 45 min starts at 11 40. When does it end, in 24-hour time?', '12 25'],
    ]),
  ],
}
