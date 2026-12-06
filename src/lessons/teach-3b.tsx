import type { SlideDef } from './decks'
import { Cap, Col, Eq, Row, chk, ex, rem, wk, wo } from './teach'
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
      ['The two lines are the *arms* of the angle. The point where they meet is its *corner* (the vertex).', <AngleSvg key="b" deg={70} size={10} />],
      ['The *size* of an angle is *how far one arm turns* away from the other. A small turn makes a small angle.', <Row key="c"><AngleSvg deg={30} size={7} /><AngleSvg deg={110} size={7} colour={RED} /></Row>],
      ['Angles are all around us: the corner of a book, the hands of a clock, an open door, a pair of scissors.', <Row key="d"><ClockFace h={2} m={0} size={7} /><AngleSvg deg={40} rot={20} size={7} colour={GREEN} /></Row>],
      ['Count the angles in a shape: a triangle has *3* angles, a square has *4*.', <Row key="e"><svg viewBox="0 0 120 110" style={{ width: '7em' }}><polygon points="10,100 110,100 60,10" fill="#ffcf4a" stroke="#1d2238" strokeWidth={4} /></svg><svg viewBox="0 0 110 110" style={{ width: '6.5em' }}><rect x={8} y={8} width={94} height={94} fill="#9fd0ff" stroke="#1d2238" strokeWidth={4} /></svg></Row>],
    ]),
    wo('an-wo', 'Longer arms do not make a bigger angle', ['The angle with longer arms is bigger', <AngleSvg key="w" deg={40} size={10} />], ['The angle that turns more is bigger', <AngleSvg key="r" deg={90} size={6} colour={GREEN} />], 'Size is the amount of turn between the arms. Making the arms longer does not change the turn.'),
    chk('an-chk', [['How many angles does a rectangle have?', '4'], ['Which angle is bigger: the one with the bigger turn, or the one with longer arms?', 'the bigger turn'], ['Where do the arms of an angle meet?', 'at a point: the corner (vertex)']]),
  ],
  'tb3b-c8-kinds': [
    ex('ak-right', 'Right angles, and smaller or bigger', [
      ['A *right angle* is a *quarter turn*: the square corner of a book or a sheet of paper.', <AngleSvg key="a" deg={90} size={9} />],
      ['To test an angle, fold a paper to make a *right-angle checker*, and put its corner on the angle’s corner.', <Word key="b">fold once · fold again · square corner</Word>],
      ['An angle *smaller* than a right angle is an *acute angle*.', <Row key="c"><AngleSvg deg={45} size={8} colour={GREEN} /><Cap>acute</Cap></Row>],
      ['An angle *bigger* than a right angle is an *obtuse angle*.', <Row key="d"><AngleSvg deg={130} size={8} colour={RED} /><Cap>obtuse</Cap></Row>],
      ['Compare all three side by side. The checker fits *exactly* only the right angle.', <Row key="e" gap={0.6}><AngleSvg deg={45} size={7} colour={GREEN} /><AngleSvg deg={90} size={7} /><AngleSvg deg={130} size={7} colour={RED} /></Row>],
    ]),
    wo('ak-wo', 'Turned angles are still the same angle', ['A tilted right angle is not a right angle', <AngleSvg key="w" deg={90} rot={30} size={8} />], ['It still fits the checker: it is a right angle', <AngleSvg key="r" deg={90} rot={30} size={8} colour={GREEN} />], 'Turning the page does not change the size of the angle. Test with the checker.'),
    rem('ak-rem', 'Angles', [['angle', 'two arms meeting at a corner'], ['right angle', 'a quarter turn, a square corner'], ['acute', 'smaller than a right angle'], ['obtuse', 'bigger than a right angle']]),
    chk('ak-chk', [['Is the corner of a door a right angle?', 'yes'], ['What kind of angle is this?', 'acute', 'Smaller than a right angle.', <AngleSvg key="k39-142" deg={35} size={8} />], ['What kind of angle is this?', 'obtuse', 'Bigger than a right angle.', <AngleSvg key="k39-247" deg={140} size={8} />]]),
  ],

  // ---------------------------------------------------------------- Ch 9: lines
  'tb3b-c9-perp': [
    ex('pp-what', 'Perpendicular lines', [
      ['Two lines that meet at a *right angle* are *perpendicular*.', <GridLines key="a" segs={[seg([1, 5], [8, 5], 'AB'), seg([4, 1], [4, 5], 'CD', RED)]} cols={9} rows={6} size={0.7} />],
      ['We write *AB ⊥ CD*: "AB is perpendicular to CD".', <Eq key="b">AB ⊥ CD</Eq>],
      ['The lines can be tilted. They are perpendicular as long as the angle between them is a right angle.', <GridLines key="c" segs={[seg([1, 1], [5, 5], 'PQ'), seg([2, 6], [6, 2], 'RS', RED)]} cols={8} rows={7} size={0.7} />],
      ['Perpendicular lines around us: the edges of a door, the lines of a window frame, a plus sign.', <Word key="d">door edges · window frame · +</Word>],
    ]),
    wo('pp-wo', 'Check with a right angle, not by eye', ['These lines look nearly square: perpendicular', <GridLines key="w" segs={[seg([1, 5], [8, 5], 'AB'), seg([3, 1], [5, 5], 'CD', RED)]} cols={9} rows={6} size={0.6} />], ['Only a right angle makes them perpendicular', <GridLines key="r" segs={[seg([1, 5], [8, 5], 'AB'), seg([4, 1], [4, 5], 'CD', GREEN)]} cols={9} rows={6} size={0.6} />], 'Use a right-angle checker or a set square to test.'),
    chk('pp-chk', [['What angle do perpendicular lines make?', 'a right angle'], ['What does PQ ⊥ RS mean?', 'PQ is perpendicular to RS']]),
  ],
  'tb3b-c9-drawperp': [
    wk('dp-wk', 'Drawing a perpendicular line', 'Draw a line perpendicular to AB through the point C.', [
      ['Place one edge of the set square along AB.', 'The right-angle corner of the set square is at the line.'],
      ['Slide the set square along AB until its other edge touches C.', ''],
      ['Draw along that edge, through C, to meet AB.', ''],
      ['Label the new line and check the right angle.', ''],
    ], 'The new line through C is perpendicular to AB.', <GridLines segs={[seg([1, 5], [9, 5], 'AB'), seg([5, 1], [5, 5], 'CD', RED)]} cols={10} rows={6} size={0.7} />),
    ex('dp-grid', 'Perpendicular lines on a grid', [
      ['On a square grid, a line *across* and a line *up and down* are always perpendicular.', <GridLines key="a" segs={[seg([1, 4], [7, 4], 'AB'), seg([3, 1], [3, 6], 'CD', RED)]} cols={8} rows={7} size={0.7} />],
      ['For a slanted line, *swap the steps*: if AB goes 2 right and 1 up, a perpendicular goes 1 right and 2 down.', <GridLines key="b" segs={[seg([1, 4], [5, 2], 'AB'), seg([3, 3], [4, 5], 'CD', RED)]} cols={7} rows={7} size={0.7} />],
    ]),
    chk('dp-chk', [['What tool helps you draw a right angle?', 'a set square'], ['A line goes 3 right and 1 up. How could a perpendicular line go?', '1 right and 3 down (or 1 left and 3 up)']]),
  ],
  'tb3b-c9-parallel': [
    ex('pl-what', 'Parallel lines', [
      ['*Parallel lines* stay the *same distance apart* and *never meet*, however far they go.', <GridLines key="a" segs={[{ ...seg([0, 2], [9, 2], 'AB'), arrows: true }, { ...seg([0, 4], [9, 4], 'CD', RED), arrows: true }]} cols={9} rows={6} size={0.7} />],
      ['We write *AB // CD*: "AB is parallel to CD". Little arrows on lines also mean parallel.', <Eq key="b">AB // CD</Eq>],
      ['Parallel lines can slant, as long as they keep the same distance apart.', <GridLines key="c" segs={[seg([1, 5], [4, 1], 'PQ'), seg([4, 6], [7, 2], 'RS', RED)]} cols={9} rows={7} size={0.7} />],
      ['Parallel lines around us: railway tracks, lines on writing paper, the opposite edges of a ruler.', <Word key="d">tracks · writing lines · ruler edges</Word>],
    ]),
    wo('pl-wo', 'Short lines can still be parallel', ['These lines are short and do not look the same, so they are not parallel', <GridLines key="w" segs={[seg([1, 1], [3, 1], 'AB'), seg([4, 3], [8, 3], 'CD', RED)]} cols={9} rows={4} size={0.6} />], ['Extend them: they stay the same distance apart. They are parallel', <GridLines key="r" segs={[{ ...seg([0, 1], [9, 1], 'AB'), arrows: true }, { ...seg([0, 3], [9, 3], 'CD', GREEN), arrows: true }]} cols={9} rows={4} size={0.6} />], 'Lines go on forever. Parallel depends on direction, not length.'),
    chk('pl-chk', [['Do parallel lines ever meet?', 'no'], ['Which sides of a rectangle are parallel?', 'the opposite sides'], ['What does EF // GH mean?', 'EF is parallel to GH']]),
  ],
  'tb3b-c9-drawpar': [
    wk('dpl-wk', 'Drawing a parallel line', 'Draw a line parallel to AB through the point P.', [
      ['Place one edge of the set square along AB.', ''],
      ['Lay a ruler firmly against another edge of the set square.', 'The ruler must not move.'],
      ['Slide the set square along the ruler until its first edge reaches P.', 'Sliding keeps the direction the same.'],
      ['Draw along that edge through P.', ''],
    ], 'The new line through P is parallel to AB.', <GridLines segs={[{ ...seg([1, 5], [9, 3], 'AB'), arrows: true }, { ...seg([1, 3], [9, 1], 'PQ', RED), arrows: true }]} cols={10} rows={6} size={0.7} />),
    ex('dpl-grid', 'Parallel lines on a grid', [
      ['On a grid, *count the steps* of the line: AB goes 4 right and 2 up.', <GridLines key="a" segs={[seg([1, 5], [5, 3], 'AB')]} cols={9} rows={7} size={0.7} />],
      ['Start at the new point and make the *same steps*: 4 right and 2 up. The line is parallel.', <GridLines key="b" segs={[seg([1, 5], [5, 3], 'AB'), seg([3, 6], [7, 4], 'CD', RED)]} cols={9} rows={7} size={0.7} />],
    ]),
    chk('dpl-chk', [['Which two tools do you use to draw a parallel line?', 'a set square and a ruler'], ['A line goes 2 right and 3 up. How does a parallel line go?', '2 right and 3 up']]),
  ],
  'tb3b-c9-hv': [
    ex('hv-what', 'Horizontal and vertical lines', [
      ['A *horizontal* line goes straight *across*, like the horizon where the sea meets the sky.', <GridLines key="a" segs={[seg([1, 3], [8, 3], 'AB')]} cols={9} rows={6} size={0.7} />],
      ['A *vertical* line goes straight *up and down*, like a flagpole or a hanging rope.', <GridLines key="b" segs={[seg([4, 0], [4, 6], 'CD', RED)]} cols={9} rows={6} size={0.7} />],
      ['A horizontal line and a vertical line are always *perpendicular*.', <GridLines key="c" segs={[seg([1, 3], [8, 3], 'AB'), seg([4, 0], [4, 6], 'CD', RED)]} cols={9} rows={6} size={0.7} />],
      ['Slanted lines are neither horizontal nor vertical.', <GridLines key="d" segs={[seg([1, 5], [7, 1], 'EF', GREEN)]} cols={9} rows={6} size={0.7} />],
    ]),
    rem('ln-rem', 'Lines', [['perpendicular ⊥', 'meet at a right angle'], ['parallel //', 'same distance apart, never meet'], ['horizontal', 'straight across'], ['vertical', 'straight up and down']]),
    chk('hv-chk', [['Is the edge of a table top horizontal or vertical?', 'horizontal'], ['Is a lamp post horizontal or vertical?', 'vertical'], ['Are two vertical lines parallel or perpendicular?', 'parallel']]),
  ],

  // ---------------------------------------------------------------- Ch 10: fractions
  'tb3b-c10-equiv': [
    ex('eq-what', 'Equivalent fractions', [
      ['1/2 of a bar is shaded. Cut each part into 2: now *2/4* is shaded. It is the *same amount*.', <Col key="a"><FBar d={2} shade={1} name="1/2" /><FBar d={4} shade={2} colour={BLUE} name="2/4" /></Col>],
      ['Cut each part into 4: *4/8*. 1/2, 2/4 and 4/8 are *equivalent fractions*.', <Col key="b"><FBar d={2} shade={1} name="1/2" /><FBar d={4} shade={2} colour={BLUE} name="2/4" /><FBar d={8} shade={4} colour={GREEN} name="4/8" /></Col>],
      ['To find one, *multiply the numerator and the denominator by the same number*: 1 × 3 = 3 on top, 2 × 3 = 6 below, so 1/2 = *3/6*.', <Eq key="c">1/2 = 3/6</Eq>],
      ['Or *divide both by the same number*: 6 ÷ 3 = 2 on top, 9 ÷ 3 = 3 below, so 6/9 = *2/3*.', <Eq key="d">6/9 = 2/3</Eq>],
      ['Fill in a missing number: 2/3 = ?/12. 3 × *4* = 12, so 2 × 4 = *8*. 2/3 = 8/12.', <Eq key="e">2/3 = 8/12</Eq>],
    ]),
    wo('eq-wo', 'Do the same to both numbers', ['2/3 = 4/12 (only the bottom × 4)', <Col key="w"><FBar d={3} shade={2} /><FBar d={12} shade={4} colour={RED} /></Col>], ['2/3 = 8/12 (both × 4)', <Col key="r"><FBar d={3} shade={2} /><FBar d={12} shade={8} colour={GREEN} /></Col>], 'Cutting each part into 4 makes 4 times as many parts and 4 times as many shaded parts.'),
    chk('eq-chk', [['1/3 = ?/6', '2'], ['3/4 = ?/12', '9'], ['10/15 = 2/?', '3'], ['Name two fractions equal to 1/2.', 'e.g. 2/4, 5/10']]),
  ],
  'tb3b-c10-simplify': [
    ex('sm-how', 'Simplest form', [
      ['A fraction is in its *simplest form* when no number except 1 divides both the numerator and the denominator.', <Eq key="a">3/4 ✓ simplest</Eq>],
      ['To simplify 6/8, find a number that divides both: *2*. 6 ÷ 2 = 3, 8 ÷ 2 = 4. 6/8 = *3/4*.', <Col key="b"><FBar d={8} shade={6} name="6/8" /><FBar d={4} shade={3} colour={BLUE} name="3/4" /></Col>],
      ['Keep going until you cannot: 12/16 → ÷ 2 → 6/8 → ÷ 2 → *3/4*.', <Eq key="c">12/16 = 6/8 = 3/4</Eq>],
      ['Faster: divide by the *greatest* number that divides both: 12/16 → ÷ 4 → *3/4* in one step.', <Eq key="d">12/16 = 3/4</Eq>],
    ]),
    wk('sm-wk', 'Simplify', 'Write 9/12 in its simplest form.', [
      ['3 divides 9 and 12.', 'Tables of 3: 9 = 3 × 3, 12 = 3 × 4.'],
      ['9 ÷ 3 = 3, 12 ÷ 3 = 4', ''],
      ['3/4: only 1 divides both 3 and 4.', 'So it is in simplest form.'],
    ], '9/12 = 3/4'),
    wo('sm-wo', 'Divide, do not subtract', ['6/8 → take 2 from each → 4/6', <Eq key="w">4/6?</Eq>], ['6/8 → divide each by 2 → 3/4', <Eq key="r">3/4</Eq>], 'Subtracting changes the amount. Dividing both by the same number keeps it equal.'),
    chk('sm-chk', [['Simplify 4/10.', '2/5'], ['Simplify 8/12.', '2/3', 'Divide both by 4.'], ['Is 5/7 in its simplest form?', 'yes']]),
  ],
  'tb3b-c10-compare': [
    ex('fcm-how', 'Comparing and ordering fractions', [
      ['*Same denominator*: compare the numerators. 5/8 > 3/8.', <Col key="a"><FBar d={8} shade={5} name="5/8" /><FBar d={8} shade={3} colour={BLUE} name="3/8" /></Col>],
      ['*Same numerator*: the smaller denominator means bigger parts. 2/5 > 2/7.', <Col key="b"><FBar d={5} shade={2} name="2/5" /><FBar d={7} shade={2} colour={BLUE} name="2/7" /></Col>],
      ['*Different*: make the denominators the same first. 2/3 and 5/6 → 2/3 = *4/6*.', <Col key="c"><FBar d={6} shade={4} name="2/3 = 4/6" /><FBar d={6} shade={5} colour={BLUE} name="5/6" /></Col>],
      ['Now compare: 4/6 < 5/6, so *2/3 < 5/6*.', <Eq key="d">2/3 &lt; 5/6</Eq>],
      ['To order 1/2, 3/8, 3/4: use eighths: 4/8, 3/8, 6/8. Smallest first: *3/8, 1/2, 3/4*.', <Eq key="e">3/8, 1/2, 3/4</Eq>],
    ]),
    chk('fcm-chk', [['Which is greater: 3/4 or 5/8?', '3/4', '3/4 = 6/8.'], ['Which is smaller: 1/3 or 2/9?', '2/9', '1/3 = 3/9.'], ['Order from greatest: 1/2, 5/12, 2/3', '2/3, 1/2, 5/12', '8/12, 6/12, 5/12.']]),
  ],
  'tb3b-c10-addsub': [
    ex('fa-how', 'Adding and subtracting fractions', [
      ['*Same denominator*: add the numerators. 2/7 + 3/7 = *5/7*.', <FBar key="a" d={7} shade={5} />],
      ['*Related denominators*: change one so they match. 1/2 + 1/4 → 1/2 = 2/4 → 2/4 + 1/4 = *3/4*.', <Col key="b"><FBar d={4} shade={3} name="2/4 + 1/4" /></Col>],
      ['Subtract the same way: 5/6 − 1/3 → 1/3 = 2/6 → 5/6 − 2/6 = *3/6*.', <FBar key="c" d={6} shade={3} />],
      ['Give the answer in *simplest form*: 3/6 = *1/2*.', <Eq key="d">3/6 = 1/2</Eq>],
      ['From 1 whole: 1 − 3/8 = 8/8 − 3/8 = *5/8*.', <FBar key="e" d={8} shade={5} />],
    ]),
    wk('fa-wk', 'Add with related denominators', '3/10 + 1/5 = ?', [
      ['1/5 = 2/10', 'Multiply the numerator and denominator by 2.'],
      ['3/10 + 2/10 = 5/10', 'Now add tenths.'],
      ['5/10 = 1/2', 'Simplify: divide both by 5.'],
    ], '3/10 + 1/5 = 1/2'),
    wo('fa-wo', 'Do not add the denominators', ['1/2 + 1/4 = 2/6', <Eq key="w">2/6?</Eq>], ['1/2 + 1/4 = 2/4 + 1/4 = 3/4', <FBar key="r" d={4} shade={3} w={16} />], 'Half and a quarter is more than a half. 2/6 is less than a half, so it cannot be right.'),
    rem('fa-rem', 'Fractions', [['equivalent', 'multiply or divide top and bottom by the same number'], ['simplest form', 'only 1 divides both'], ['compare', 'make the denominators the same'], ['add/subtract', 'same denominators, then simplify']]),
    chk('fa-chk', [['1/3 + 1/6 = ?', '1/2', '2/6 + 1/6 = 3/6.'], ['7/8 − 1/4 = ?', '5/8'], ['1 − 2/5 = ?', '3/5']]),
  ],

  // ---------------------------------------------------------------- Ch 11: length, mass and volume
  'tb3b-c11-mcm': [
    ex('mc-how', 'Metres and centimetres', [
      ['*1 m = 100 cm*. A metre is about one big step; a centimetre is about the width of a fingertip.', <Eq key="a">1 m = 100 cm</Eq>],
      ['2 m 35 cm means 2 metres and 35 centimetres. In centimetres: 200 cm + 35 cm = *235 cm*.', <Eq key="b">2 m 35 cm = 235 cm</Eq>],
      ['Back again: 408 cm = 400 cm + 8 cm = *4 m 8 cm*.', <Eq key="c">408 cm = 4 m 8 cm</Eq>],
      ['A table helps: the hundreds of centimetres become metres.', <Table key="d" head={['cm', 'm and cm']} rows={[['235 cm', '2 m 35 cm'], ['408 cm', '4 m 8 cm'], ['170 cm', '1 m 70 cm'], ['95 cm', '0 m 95 cm']]} />],
    ]),
    wo('mc-wo', 'Centimetres take two places', ['4 m 8 cm = 48 cm', <Eq key="w">48 cm?</Eq>], ['4 m 8 cm = 400 cm + 8 cm = 408 cm', <Eq key="r">408 cm</Eq>], '4 m is 400 cm, not 40 cm.'),
    chk('mc-chk', [['3 m = ? cm', '300 cm'], ['5 m 6 cm = ? cm', '506 cm'], ['260 cm = ? m ? cm', '2 m 60 cm']]),
  ],
  'tb3b-c11-kmm': [
    ex('km-how', 'Kilometres and metres', [
      ['Long distances are measured in *kilometres*. *1 km = 1000 m*: about 12 minutes of walking.', <Eq key="a">1 km = 1000 m</Eq>],
      ['3 km 250 m = 3000 m + 250 m = *3250 m*.', <Eq key="b">3 km 250 m = 3250 m</Eq>],
      ['2050 m = 2000 m + 50 m = *2 km 50 m*.', <Eq key="c">2050 m = 2 km 50 m</Eq>],
      ['Metres take *three places* after the kilometres: 2 km 50 m is 2*050* m, and 2 km 5 m is 2*005* m.', <Table key="d" head={['km and m', 'm']} rows={[['2 km 500 m', '2500 m'], ['2 km 50 m', '2050 m'], ['2 km 5 m', '2005 m']]} />],
    ]),
    chk('km-chk', [['4 km = ? m', '4000 m'], ['1 km 80 m = ? m', '1080 m'], ['6300 m = ? km ? m', '6 km 300 m']]),
  ],
  'tb3b-c11-kgg': [
    ex('kg-how', 'Kilograms and grams', [
      ['*1 kg = 1000 g*. A bag of sugar is about 1 kg; a paper clip is about 1 g.', <Eq key="a">1 kg = 1000 g</Eq>],
      ['Read a scale: find what *each mark* stands for. Between 1 kg and 2 kg the scale is cut into 10 equal parts, so each mark is *100 g*.', <KgDial key="b" grams={1600} maxKg={5} />],
      ['The pointer is 6 marks past 1 kg: *1 kg 600 g*.', <KgDial key="c" grams={1600} maxKg={5} />],
      ['In grams: 1 kg 600 g = 1000 g + 600 g = *1600 g*. And 2 kg 45 g = *2045 g*.', <Col key="d"><Eq size={0.85}>1 kg 600 g = 1600 g</Eq><Eq size={0.85}>2 kg 45 g = 2045 g</Eq></Col>],
    ]),
    wo('kg-wo', 'Grams take three places', ['2 kg 45 g = 245 g', <Eq key="w">245 g?</Eq>], ['2 kg 45 g = 2000 g + 45 g = 2045 g', <Eq key="r">2045 g</Eq>], '2 kg is 2000 g. Write a 0 in the hundreds place for 45 g.'),
    chk('kg-chk', [['3 kg = ? g', '3000 g'], ['4 kg 250 g = ? g', '4250 g'], ['1080 g = ? kg ? g', '1 kg 80 g'], ['What does the scale show?', '3 kg 200 g', '', <KgDial key="k183-161" grams={3200} maxKg={5} />]]),
  ],
  'tb3b-c11-ml': [
    ex('ml-how', 'Millilitres', [
      ['Small amounts of liquid are measured in *millilitres* (ml). A teaspoon holds about 5 ml.', <Beaker key="a" ml={5} max={50} major={10} minor={5} />],
      ['Read a measuring beaker at the *top of the liquid*. Find what each mark stands for first.', <Beaker key="b" ml={350} max={500} major={100} minor={50} />],
      ['Here each big mark is 100 ml and each small mark is 50 ml. The water is at *350 ml*.', <Beaker key="c" ml={350} max={500} major={100} minor={50} label="350 ml" />],
      ['A cup holds about 250 ml. A can of drink holds about 330 ml.', <Table key="d" head={['thing', 'about']} rows={[['teaspoon', '5 ml'], ['cup', '250 ml'], ['can of drink', '330 ml']]} />],
    ]),
    chk('ml-chk', [['How much water is in the beaker?', '600 ml', 'Each mark is 100 ml.', <Beaker key="k192-90" ml={600} max={1000} major={100} minor={50} />], ['Would you measure a spoon of medicine in ml or ℓ?', 'ml']]),
  ],
  'tb3b-c11-lml': [
    ex('lm-how', 'Litres and millilitres', [
      ['*1 ℓ = 1000 ml*. A big bottle of water holds 1 ℓ.', <Beaker key="a" ml={1000} max={1000} major={250} minor={50} label="1 ℓ = 1000 ml" />],
      ['1 ℓ 250 ml = 1000 ml + 250 ml = *1250 ml*.', <Eq key="b">1 ℓ 250 ml = 1250 ml</Eq>],
      ['3040 ml = 3000 ml + 40 ml = *3 ℓ 40 ml*.', <Eq key="c">3040 ml = 3 ℓ 40 ml</Eq>],
      ['Just like kg and g, and km and m: *1000 of the small unit make 1 of the big unit*.', <Table key="d" head={['big', 'small']} rows={[['1 km', '1000 m'], ['1 kg', '1000 g'], ['1 ℓ', '1000 ml'], ['1 m', '100 cm']]} />],
    ]),
    wo('lm-wo', 'Not every unit uses 1000', ['1 m = 1000 cm', <Eq key="w">1000 cm?</Eq>], ['1 m = 100 cm', <Eq key="r">100 cm</Eq>], 'km–m, kg–g and ℓ–ml use 1000. m–cm uses 100.'),
    chk('lm-chk', [['2 ℓ = ? ml', '2000 ml'], ['4 ℓ 5 ml = ? ml', '4005 ml'], ['1750 ml = ? ℓ ? ml', '1 ℓ 750 ml']]),
  ],
  'tb3b-c11-word': [
    ex('mw-how', 'Adding and subtracting measures', [
      ['Add the *big units*, then the *small units*: 1 m 65 cm + 2 m 50 cm = 3 m 115 cm.', <Eq key="a" size={0.85}>1 m 65 cm + 2 m 50 cm = 3 m 115 cm</Eq>],
      ['Rename: 115 cm = 1 m 15 cm. So the answer is *4 m 15 cm*.', <Eq key="b">3 m 115 cm = 4 m 15 cm</Eq>],
      ['Subtracting: 5 kg 200 g − 2 kg 600 g. 200 g − 600 g? Not enough: rename 1 kg as 1000 g → 4 kg 1200 g.', <Eq key="c" size={0.85}>4 kg 1200 g − 2 kg 600 g</Eq>],
      ['1200 g − 600 g = 600 g; 4 kg − 2 kg = 2 kg. *2 kg 600 g*.', <Eq key="d">2 kg 600 g</Eq>],
      ['Or change both to the small unit: 5200 g − 2600 g = 2600 g = 2 kg 600 g.', <Eq key="e">5200 g − 2600 g = 2600 g</Eq>],
    ]),
    wk('mw-wk', 'A two-step measures problem', 'Arjun’s bottle had 1 ℓ 200 ml of water. He drank 450 ml in the morning and 380 ml in the afternoon. How much water was left?', [
      ['1 ℓ 200 ml = 1200 ml', 'Change to millilitres.'],
      ['450 ml + 380 ml = 830 ml', 'Step 1: how much he drank.'],
      ['1200 ml − 830 ml = 370 ml', 'Step 2: how much was left.'],
    ], '370 ml of water was left.'),
    rem('mw-rem', 'Measures', [['1 m = 100 cm', '1 km = 1000 m'], ['1 kg = 1000 g', 'read each mark of the scale'], ['1 ℓ = 1000 ml', 'read the top of the liquid'], ['add/subtract', 'same units; rename when needed']]),
    chk('mw-chk', [['2 km 600 m + 1 km 700 m = ?', '4 km 300 m'], ['A ribbon is 3 m long. 1 m 45 cm is cut off. How much is left?', '1 m 55 cm'], ['A bag of flour weighs 750 g. What do 4 bags weigh?', '3 kg', '4 × 750 g = 3000 g.']]),
  ],

  // ---------------------------------------------------------------- Ch 12: area and perimeter
  'tb3b-c12-units': [
    ex('ar-what', 'What is area?', [
      ['*Area* is the amount of flat surface a figure covers.', <Grid key="a" w={5} h={3} shade="all" size={0.9} />],
      ['Measure area by counting *square units*. This rectangle covers *15 square units*.', <Grid key="b" w={5} h={3} shade="all" size={0.9} />],
      ['Figures with different shapes can have the *same area*. Both of these cover 6 square units.', <Row key="c"><GridFigure cells={rectCells(3, 2)} cols={3} rows={3} size={0.85} /><GridFigure cells={[[0, 0], [1, 0], [2, 0], [2, 1], [2, 2], [3, 2]]} cols={4} rows={3} colour={BLUE} size={0.85} /></Row>],
      ['Two half squares make 1 square unit. Count whole squares, then pair up the halves.', <GridFigure key="d" cells={[[1, 1], [2, 1], [1, 2], [2, 2], [3, 1, 'tl'], [3, 2, 'tl']]} cols={5} rows={4} size={1.1} />],
    ]),
    chk('ar-chk', [['A figure covers 4 whole squares and 2 half squares. What is its area?', '5 square units'], ['What does area measure?', 'how much flat surface a figure covers']]),
  ],
  'tb3b-c12-cm2': [
    ex('cm2-how', 'Square centimetres', [
      ['A square with sides of *1 cm* has an area of *1 square centimetre*, written *1 cm²*.', <Grid key="a" w={1} h={1} shade="all" unit="cm" size={2} />],
      ['Count the 1-cm squares to find the area in cm². This rectangle is *12 cm²*.', <Grid key="b" w={4} h={3} shade="all" unit="cm" />],
      ['Small things are measured in cm²: a stamp, a book cover, a phone screen.', <Word key="c">stamp · book cover · phone screen</Word>],
    ]),
    wo('cm2-wo', 'Area is in square units', ['Area = 12 cm', <Eq key="w">12 cm?</Eq>], ['Area = 12 cm²', <Eq key="r">12 cm²</Eq>], 'cm measures a length. cm² counts squares, so it measures area.'),
    chk('cm2-chk', [['How do you write "8 square centimetres"?', '8 cm²'], ['What is the area of this rectangle?', '10 cm²', '', <Grid key="k238-129" w={5} h={2} shade="all" unit="cm" />]]),
  ],
  'tb3b-c12-m2': [
    ex('m2-how', 'Square metres', [
      ['Large areas, like floors, gardens and fields, are measured in *square metres*, *m²*.', <Grid key="a" w={1} h={1} shade="all" unit="m" size={2} />],
      ['1 m² is a square with sides of 1 m: about the size of a big table top.', <Eq key="b">1 m × 1 m = 1 m²</Eq>],
      ['A classroom floor might be about *60 m²*. A stamp is about *6 cm²*. Choose the unit that fits.', <Table key="c" head={['thing', 'unit']} rows={[['stamp', 'cm²'], ['exercise book', 'cm²'], ['classroom floor', 'm²'], ['football field', 'm²']]} />],
    ]),
    chk('m2-chk', [['Would you measure a carpet in cm² or m²?', 'm²'], ['Would you measure a playing card in cm² or m²?', 'cm²']]),
  ],
  'tb3b-c12-pcm': [
    ex('pe-what', 'Perimeter', [
      ['*Perimeter* is the *total length around* a figure. Walk all the way round its edge.', <Grid key="a" w={5} h={3} perim size={0.9} />],
      ['Add the lengths of *all the sides*. This rectangle: 5 + 3 + 5 + 3 = *16 cm*.', <Grid key="b" w={5} h={3} perim unit="cm" size={0.9} />],
      ['Perimeter is a *length*: cm or m, *not* square units.', <Word key="c">perimeter → cm · area → cm²</Word>],
      ['On a grid, count the unit edges around the outside, one by one.', <GridFigure key="d" cells={[[0, 0], [1, 0], [0, 1], [1, 1], [2, 1]]} cols={4} rows={3} size={1.1} />],
    ]),
    wk('pe-wk', 'Perimeter of a figure', 'A figure has sides 6 cm, 4 cm, 3 cm, 2 cm, 3 cm and 2 cm. What is its perimeter?', [
      ['6 + 4 + 3 + 2 + 3 + 2', 'Add every side once.'],
      ['= 20', 'Tick off each side as you add it.'],
    ], 'The perimeter is 20 cm.'),
    wo('pe-wo', 'Do not mix area and perimeter', ['Perimeter of a 5 cm by 3 cm rectangle = 15 cm', <Grid key="w" w={5} h={3} shade="all" size={0.7} />], ['Perimeter = 5 + 3 + 5 + 3 = 16 cm', <Grid key="r" w={5} h={3} perim size={0.7} />], '15 counts the squares inside (the area). Perimeter is the distance around.'),
    chk('pe-chk', [['A square has sides of 4 cm. What is its perimeter?', '16 cm'], ['A triangle has sides 5 cm, 6 cm and 7 cm. What is its perimeter?', '18 cm']]),
  ],
  'tb3b-c12-pm': [
    ex('pm-how', 'Perimeter in metres', [
      ['Longer perimeters, like a garden fence or a running track, are measured in *metres*.', <Grid key="a" w={8} h={5} perim unit="m" size={0.6} />],
      ['A garden 8 m long and 5 m wide needs 8 + 5 + 8 + 5 = *26 m* of fence.', <Eq key="b">8 + 5 + 8 + 5 = 26 m</Eq>],
    ]),
    chk('pm-chk', [['A field is 40 m long and 25 m wide. What is its perimeter?', '130 m'], ['A square room has sides of 6 m. How much skirting board goes around it?', '24 m']]),
  ],
  'tb3b-c12-rect': [
    ex('re-area', 'Area of a rectangle', [
      ['A rectangle 4 cm long and 3 cm wide has *3 rows of 4 squares*.', <Grid key="a" w={4} h={3} shade="all" unit="cm" />],
      ['3 rows of 4 = 3 × 4 = 12. So we do not need to count: *Area = length × breadth*.', <Eq key="b">Area = 4 cm × 3 cm = 12 cm²</Eq>],
      ['A square has equal sides: a 5 cm square has area 5 × 5 = *25 cm²*.', <Grid key="c" w={5} h={5} shade="all" unit="cm" size={0.8} />],
      ['*Perimeter* of a rectangle: add the four sides: 4 + 3 + 4 + 3 = *14 cm*. Or 2 × (4 + 3) = 14 cm.', <Grid key="d" w={4} h={3} perim unit="cm" />],
    ]),
    wk('re-wk', 'Area and perimeter', 'A rectangular garden is 9 m long and 6 m wide. Find (a) its area and (b) its perimeter.', [
      [<Grid key="a" w={9} h={6} perim unit="m" size={0.6} />, ''],
      ['(a) 9 m × 6 m = 54 m²', 'Area = length × breadth. Square units.'],
      ['(b) 9 + 6 + 9 + 6 = 30 m', 'Perimeter = all four sides. A length.'],
    ], '(a) 54 m²  (b) 30 m'),
    wk('re-back', 'Finding a missing side', 'A rectangle has an area of 32 cm². Its length is 8 cm. What is its breadth?', [
      ['length × breadth = area', ''],
      ['8 × ? = 32', 'Think of the table of 8.'],
      ['32 ÷ 8 = 4', ''],
    ], 'The breadth is 4 cm.'),
    rem('re-rem', 'Area and perimeter', [['area', 'squares covered: cm², m²'], ['rectangle area', 'length × breadth'], ['perimeter', 'distance around: cm, m'], ['rectangle perimeter', 'add all four sides']]),
    chk('re-chk', [['Area of a rectangle 7 cm by 5 cm?', '35 cm²'], ['Perimeter of a rectangle 7 cm by 5 cm?', '24 cm'], ['A square has a perimeter of 20 m. What is its area?', '25 m²', 'Each side is 20 ÷ 4 = 5 m.']]),
  ],

  // ---------------------------------------------------------------- Ch 13: time
  'tb3b-c13-sec': [
    ex('se-how', 'Seconds', [
      ['The thin, fast hand is the *second hand*. It goes once around the clock in *1 minute*.', <ClockSec key="a" h={10} m={10} s={15} size={10} />],
      ['*60 seconds = 1 minute*. We write seconds as *s*.', <Eq key="b">60 s = 1 min</Eq>],
      ['Each small mark is 1 second for the second hand. The second hand here points to the 3: 3 × 5 = *15 seconds*.', <ClockSec key="c" h={10} m={10} s={15} size={10} />],
      ['Short things take seconds: a sneeze (1 s), a 50 m run (about 10 s), tying a shoe (about 20 s).', <Table key="d" head={['activity', 'about']} rows={[['a sneeze', '1 s'], ['a 50 m run', '10 s'], ['tying a shoe', '20 s']]} />],
      ['Convert: 2 min 15 s = 120 s + 15 s = *135 s*. 90 s = 60 s + 30 s = *1 min 30 s*.', <Col key="e"><Eq size={0.85}>2 min 15 s = 135 s</Eq><Eq size={0.85}>90 s = 1 min 30 s</Eq></Col>],
    ]),
    wo('se-wo', '1 minute is 60 seconds, not 100', ['1 min 20 s = 120 s', <Eq key="w">120 s?</Eq>], ['1 min 20 s = 60 s + 20 s = 80 s', <Eq key="r">80 s</Eq>], 'Time does not count in hundreds. 60 seconds make a minute.'),
    chk('se-chk', [['3 min = ? s', '180 s'], ['100 s = ? min ? s', '1 min 40 s'], ['Which takes about 5 seconds: brushing your teeth or clapping 5 times?', 'clapping 5 times']]),
  ],
  'tb3b-c13-h24': [
    ex('h24-how', 'The 24-hour clock', [
      ['A day has *24 hours*. The 12-hour clock uses *a.m.* (midnight to noon) and *p.m.* (noon to midnight).', <Row key="a"><ClockFace h={9} m={0} size={7} /><Cap>9.00 a.m. or 9.00 p.m.?</Cap></Row>],
      ['The *24-hour clock* counts the hours from midnight: 00 00, 01 00 … 12 00 (noon) … 23 59. No a.m. or p.m. needed.', <Table key="b" head={['12-hour', '24-hour']} rows={[['12.00 midnight', '00 00'], ['9.00 a.m.', '09 00'], ['12.00 noon', '12 00'], ['9.00 p.m.', '21 00']]} />],
      ['*Morning* (a.m.): keep the hours, write 2 digits: 7.30 a.m. → *07 30*.', <Eq key="c">7.30 a.m. → 07 30</Eq>],
      ['*Afternoon and evening* (p.m.): *add 12* to the hours: 3.45 p.m. → 3 + 12 = 15 → *15 45*.', <Eq key="d">3.45 p.m. → 15 45</Eq>],
      ['Back again: hours *13 or more*, subtract 12 and write p.m.: 18 20 → *6.20 p.m.*', <Eq key="e">18 20 → 6.20 p.m.</Eq>],
    ]),
    wo('h24-wo', 'Add 12 only after noon', ['8.15 a.m. → 20 15', <Eq key="w">20 15?</Eq>], ['8.15 a.m. → 08 15;  8.15 p.m. → 20 15', <Eq key="r">08 15</Eq>], 'Morning hours stay the same. Only p.m. hours (except 12 noon) get 12 added.'),
    chk('h24-chk', [['Write 4.10 p.m. in 24-hour time.', '16 10'], ['Write 06 45 in 12-hour time.', '6.45 a.m.'], ['Write 22 30 in 12-hour time.', '10.30 p.m.'], ['What is 12.15 a.m. (just after midnight) in 24-hour time?', '00 15']]),
  ],
  'tb3b-c13-dur': [
    ex('du-how', 'Finding durations', [
      ['The *duration* is how long something lasts: from the *start time* to the *end time*.', <TimeLine key="a" start={m(14, 30)} end={m(15, 15)} />],
      ['Use a *timeline*: jump to the next hour, then on. 2.30 p.m. → 3.00 p.m. is 30 min; 3.00 → 3.15 is 15 min. *45 min*.', <TimeLine key="b" start={m(14, 30)} end={m(15, 15)} />],
      ['*Finding the end*: a film starts at 10 45 and lasts 1 h 30 min. 10 45 + 1 h = 11 45; + 30 min = *12 15*.', <TimeLine key="c" start={m(10, 45)} end={m(12, 15)} />],
      ['*Finding the start*: a lesson ends at 09 20 and lasted 50 min. Count back: 09 20 − 20 min = 09 00; − 30 min = *08 30*.', <TimeLine key="d" start={m(8, 30)} end={m(9, 20)} />],
    ]),
    wk('du-wk', 'Duration across hours', 'A train leaves at 13 40 and arrives at 16 05. How long is the journey?', [
      [<TimeLine key="a" start={m(13, 40)} end={m(16, 5)} />, ''],
      ['13 40 → 14 00: 20 min', 'Jump to the next hour.'],
      ['14 00 → 16 00: 2 h', 'Whole hours.'],
      ['16 00 → 16 05: 5 min', ''],
      ['2 h + 20 min + 5 min = 2 h 25 min', ''],
    ], 'The journey takes 2 h 25 min.'),
    wo('du-wo', 'Times do not subtract like ordinary numbers', ['16 05 − 13 40 = 2 65 → 2 h 65 min', <Eq key="w">265?</Eq>], ['Use a timeline: 20 min + 2 h + 5 min = 2 h 25 min', <Eq key="r">2 h 25 min</Eq>], 'An hour has 60 minutes, not 100. Jump to whole hours on a timeline.'),
    rem('du-rem', 'Time', [['60 s = 1 min', 'the second hand'], ['60 min = 1 h', 'not 100'], ['24-hour clock', 'p.m.: add 12'], ['durations', 'timeline: jump to the hour']]),
    chk('du-chk', [['From 09 15 to 11 00 is how long?', '1 h 45 min'], ['A game starts at 3.50 p.m. and lasts 40 min. When does it end?', '4.30 p.m.'], ['A trip of 2 h 15 min ended at 18 00. When did it start?', '15 45']]),
  ],
}
