import type { SlideDef } from './decks'
import { Cap, Col, Eq, Row, exReal, exWhy, tw } from './teach'
import { FBar, Grid, Table, Word } from './teach-vis'
import { AngleSvg, GridLines, TimeLine } from './p3'
import { ClockFace } from './b1b'

type P = [number, number]
const seg = (a: P, b: P, n: string, colour?: string) => ({ a, b, name: [n[0], n[1]] as [string, string], colour })
const m = (h: number, min: number) => h * 60 + min
const BLUE = '#3d7be0'
const RED = '#e8423f'
const GREEN = '#45b864'

/** "Why it works", "Where we see it" and "Two ways" slides for Textbook 3B, by section deck. */
export const DEEP_3B: Record<string, SlideDef[]> = {
  'tb3b-c8-concept': [
    exReal('an-real', 'Angles doing a job', [
      ['A ramp with a small angle is easy to push a trolley up. A steep one is not.', <Row key="a"><AngleSvg deg={15} size={7} colour={GREEN} /><AngleSvg deg={55} size={7} colour={RED} /></Row>],
      ['A deckchair, a music stand and a laptop screen are all set by choosing an angle.', <AngleSvg key="b" deg={110} size={9} />],
      ['The hands of a clock make a different angle every minute, which is how we read the time at a glance.', <Row key="c"><ClockFace h={3} m={0} size={7} /><ClockFace h={6} m={0} size={7} /></Row>],
      ['Builders check corners with a set square because a wall that is not square will not stand straight.', <AngleSvg key="d" deg={90} size={8} />],
      ['So angles are not only in exercise books. They decide whether things fit, stand and work.', <Word key="e">fit · stand · work</Word>],
    ], { scene: 'class', ask: ['Find three angles in this room. Which is the biggest?'] }),
  ],
  'tb3b-c8-kinds': [
    tw('ak-tw', 'Two ways to tell acute from obtuse', 'Is this angle acute or obtuse?',
      ['Test with the paper checker', [<Cap key="a1">Put the checker’s corner on the vertex.</Cap>, <Cap key="a2">Angle opens wider than the checker → obtuse.</Cap>, <Cap key="a3">Angle fits inside the checker → acute.</Cap>], <AngleSvg key="as" deg={90} size={7} />],
      ['Compare with a quarter turn in your head', [<Cap key="b1">Picture the arm turning from one to the other.</Cap>, <Cap key="b2">Less than a quarter turn → acute.</Cap>, <Cap key="b3">More than a quarter turn → obtuse.</Cap>], <AngleSvg key="bs" deg={130} size={7} colour={RED} />],
      'The checker settles any argument and is the method to use when an angle is close to a right angle. Judging by eye is quicker once you have tested enough angles to trust yourself.'),
  ],
  'tb3b-c9-parallel': [
    exReal('pl-real', 'Why parallel matters', [
      ['Railway tracks must stay exactly the same distance apart, or the train comes off.', <GridLines key="a" segs={[{ ...seg([0, 2], [9, 2], 'AB'), arrows: true }, { ...seg([0, 3], [9, 3], 'CD', RED), arrows: true }]} cols={9} rows={6} size={0.6} />],
      ['Writing lines, shelves, road markings and ruled margins are all parallel on purpose.', <Word key="b">shelves · lanes · margins</Word>],
      ['Lines that are *nearly* parallel slowly close up, and over a long distance that matters a great deal.', <GridLines key="c" segs={[seg([0, 2], [9, 2], 'AB'), seg([0, 4], [9, 3], 'CD', RED)]} cols={9} rows={6} size={0.6} />],
      ['So builders and engineers measure the gap in several places, exactly as we do on paper.', <Word key="d" colour="#3d7be0">measure in two places</Word>],
      ['Parallel is a promise about direction, kept all the way along.', <Word key="e">same direction, for ever</Word>],
    ], { scene: 'rail', ask: ['Where have you seen lines that must stay parallel?'] }),
  ],
  'tb3b-c10-equiv': [
    exWhy('eq-why', 'Why we do the same to both numbers', [
      ['Cutting each part into 4 makes *4 times as many parts* in the whole, so the bottom is × 4.', <FBar key="a" d={12} shade={0} />],
      ['But each shaded part is also cut into 4, so there are *4 times as many shaded parts* too: the top is × 4.', <FBar key="b" d={12} shade={8} colour={GREEN} />],
      ['Both numbers grow by the same amount because every part was cut the same way.', <Eq key="c">2/3 = 8/12</Eq>],
      ['If only the bottom were multiplied, we would have cut the whole into more parts but shaded no more: a *smaller* fraction.', <FBar key="d" d={12} shade={2} colour={RED} />],
      ['So doing the same to both keeps the amount; doing it to one changes the amount.', <Word key="e" colour="#e8423f">both, or neither</Word>],
    ], { ask: ['What happens to the amount if we only multiply the bottom?'] }),
  ],
  'tb3b-c10-compare': [
    tw('fcm-tw', 'Two ways to compare 3/4 and 5/8', 'Which is greater, 3/4 or 5/8?',
      ['Make the denominators the same', [<Eq key="a1">3/4 = 6/8</Eq>, <Eq key="a2">6/8 &gt; 5/8</Eq>, <Eq key="a3">3/4 is greater</Eq>], <Col key="as"><FBar d={8} shade={6} name="6/8" /><FBar d={8} shade={5} colour={BLUE} name="5/8" /></Col>],
      ['Compare each with a half', [<Cap key="b1">3/4 is a half and a quarter more.</Cap>, <Cap key="b2">5/8 is a half and an eighth more.</Cap>, <Cap key="b3">A quarter beats an eighth.</Cap>, <Eq key="b4">3/4 is greater</Eq>]],
      'Matching denominators always works and is the method to practise. Comparing with a half is quick and useful when both fractions sit either side of it, as with 3/7 and 5/9.'),
  ],
  'tb3b-c11-word': [
    tw('mw-tw', 'Two ways to subtract measures', '5 kg 200 g − 2 kg 600 g = ?',
      ['Work in mixed units', [<Cap key="a1">Rename 1 kg as 1000 g.</Cap>, <Eq key="a2">4 kg 1200 g − 2 kg 600 g</Eq>, <Eq key="a3">= 2 kg 600 g</Eq>]],
      ['Change both to grams', [<Eq key="b1">5 kg 200 g = 5200 g</Eq>, <Eq key="b2">2 kg 600 g = 2600 g</Eq>, <Eq key="b3">5200 − 2600 = 2600 g</Eq>, <Eq key="b4">= 2 kg 600 g</Eq>]],
      'Changing to the small unit uses column subtraction you already know, so it is safer when renaming is needed. Mixed units are quicker when no renaming is required, as in 5 kg 800 g − 2 kg 300 g.'),
  ],
  'tb3b-c12-rect': [
    tw('re-tw', 'Two ways to find a rectangle’s perimeter', 'A rectangle is 9 m by 6 m. What is its perimeter?',
      ['Add all four sides', [<Eq key="a1">9 + 6 + 9 + 6</Eq>, <Eq key="a2">= 30 m</Eq>], <Grid key="as" w={9} h={6} perim unit="m" size={0.45} />],
      ['Add two sides, then double', [<Eq key="b1">9 + 6 = 15</Eq>, <Eq key="b2">2 × 15 = 30 m</Eq>, <Cap key="b3">The opposite sides are equal.</Cap>]],
      'Adding all four sides always works and suits any figure. Doubling is faster for rectangles and squares, and it shows that you have noticed the opposite sides are equal.'),
  ],
  'tb3b-c13-h24': [
    exReal('h24-real', 'Where the 24-hour clock is used', [
      ['Train, bus and flight timetables use it, because 9.00 could mean two very different departures.', <Table key="a" head={['train', 'leaves']} rows={[['to the city', '07 15'], ['to the coast', '19 15']]} />],
      ['Hospitals, airports and television listings use it for the same reason.', <Word key="b">timetables · listings</Word>],
      ['A digital clock or phone can be set either way, which is why both skills are needed.', <Eq key="c">07 15 = 7.15 a.m.</Eq>],
      ['Reading a timetable is really two skills: the 24-hour clock, and working out durations.', <TimeLine key="d" start={ m(7, 15)} end={m(8, 40)} />],
      ['Both of them are in this chapter, which is why it is worth getting right.', <Word key="e" colour="#3d7be0">read it · work it out</Word>],
    ], { scene: 'rail', ask: ['Why would a timetable never print just 9.00?'] }),
  ],
}
