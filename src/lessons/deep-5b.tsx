import type { SlideDef } from './decks'
import { Cap, Col, Eq, exReal, exWhy, tw } from './teach'
import { Word } from './teach-vis'
import { PercentBar } from './p5'

/** "Why it works", "Where we see it" and "Two ways" slides for Textbook 5B, by section deck. */
export const DEEP_5B: Record<string, SlideDef[]> = {
  'tb5b-c7-convert': [
    exReal('cv-real', 'Why we convert at all', [
      ['A recipe says 250 g; the packet says 1.5 kg. You cannot compare them until the units match.', <Eq key="a">1.5 kg = 1500 g</Eq>],
      ['A race is 1500 m; a map shows 2.1 km. Same question again.', <Eq key="b">2.1 km = 2100 m</Eq>],
      ['Rule of thumb: *change everything to the smaller unit*, then it is whole numbers.', <Word key="c" colour="#3d7be0">work in the smaller unit</Word>],
      ['Then change back at the end, if the question asks for the bigger unit.', <Eq key="d">1600 g = 1.6 kg</Eq>],
      ['Always answer in the unit the question used, even when you worked in another.', <Word key="e">answer in the unit asked</Word>],
    ], { scene: 'kitchen', ask: ['Which is heavier, 250 g or 0.3 kg?', 'Which unit will you work in?'] }),
  ],
  'tb5b-c7-word': [
    tw('dw-tw', 'Two ways round a conversion', 'Arjun runs 2.4 km a day. How many metres in 20 days?',
      ['Multiply, then convert', [<Eq key="a1">2.4 × 20 = 48 km</Eq>, <Eq key="a2">48 km = 48 000 m</Eq>, <Cap key="a3">Smaller numbers to multiply.</Cap>]],
      ['Convert, then multiply', [<Eq key="b1">2.4 km = 2400 m</Eq>, <Eq key="b2">2400 × 20 = 48 000 m</Eq>, <Cap key="b3">Whole numbers throughout.</Cap>]],
      'Converting first keeps you in whole numbers, which is safer under pressure. Multiplying first keeps the numbers small. Either way, check at the end that the unit matches the question.'),
  ],
  'tb5b-c8-word': [
    tw('rw-tw', 'Two ways at a stepped charge', '$15 for the first hour, $8 for each extra hour, for 4 hours.',
      ['First hour apart', [<Eq key="a1">$15 + 3 × $8</Eq>, <Eq key="a2">= $15 + $24 = $39</Eq>, <Cap key="a3">Follows the wording exactly.</Cap>]],
      ['All at the low rate, then top up', [<Eq key="b1">4 × $8 = $32</Eq>, <Eq key="b2">+ $7 extra for hour 1</Eq>, <Eq key="b3">= $39</Eq>]],
      'The first method mirrors the wording, so it is the one to write down. The second is a quick mental check, and it makes clear that the first hour simply costs $7 more than the rest.'),
  ],
  'tb5b-c9-percent': [
    exWhy('pc-why', 'Why out of 100 is so useful', [
      ['Priya scored 17 out of 20; Daniel scored 22 out of 25. Who did better?', <Eq key="a">17/20 or 22/25?</Eq>],
      ['The fractions cannot be compared at a glance, because the wholes differ.', <Word key="b" colour="#e8423f">different wholes</Word>],
      ['Put both out of 100: 17/20 = *85%* and 22/25 = *88%*.', <Col key="c"><Eq size={0.85}>17/20 = 85/100</Eq><Eq size={0.85}>22/25 = 88/100</Eq></Col>],
      ['Now it is obvious: Daniel did better, by 3 percentage points.', <PercentBar key="d" whole="each test" segs={[{ pct: 85, label: '85%' }, { pct: 15, label: '' }]} />],
      ['That is the whole point of per cent: one scale, so anything can be compared with anything.', <Word key="e">one scale for everything</Word>],
    ], { ask: ['Which test was harder to score on?', 'Why not just compare 17 and 22?'] }),
  ],
  'tb5b-c9-part': [
    tw('pp-tw', 'Two ways to the part that is left', '25% of 40 pupils wear glasses. How many do not?',
      ['Find the other percentage', [<Eq key="a1">100% − 25% = 75%</Eq>, <Eq key="a2">75% of 40 = 30</Eq>, <Cap key="a3">One calculation.</Cap>]],
      ['Find the part, then subtract', [<Eq key="b1">25% of 40 = 10</Eq>, <Eq key="b2">40 − 10 = 30</Eq>, <Cap key="b3">Two easier steps.</Cap>]],
      'When the percentage is awkward, finding the small part and subtracting is usually easier. When it is simple, go straight for the percentage you want. Each checks the other.'),
  ],
  'tb5b-c10-unknown': [
    tw('au-tw', 'Two routes through the same figure', 'Two lines cross; one angle is 75°. Find the angle next to it.',
      ['Along the straight line', [<Eq key="a1">75° + ? = 180°</Eq>, <Eq key="a2">? = 105°</Eq>, <Cap key="a3">One fact, one step.</Cap>]],
      ['Round the point', [<Eq key="b1">75° + 75° = 150°</Eq>, <Eq key="b2">360° − 150° = 210°</Eq>, <Eq key="b3">210° ÷ 2 = 105°</Eq>]],
      'The straight-line route is shorter, so use it. The point route is longer but shows the figure hangs together — and in a crowded diagram, the long way round is sometimes the only way through.'),
  ],
}
