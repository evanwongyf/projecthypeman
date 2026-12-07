import type { SlideDef } from './decks'
import { Eq, exReal, exWhy, tw } from './teach'
import { Arr, B10, Groups, NLine, PV, Vert, Word } from './teach-vis'
import { ClockFace } from './b1b'

const BLUE = '#3d7be0'

const HTO = ['Hundreds', 'Tens', 'Ones']

/** "Why it works", "Where we see it" and "Two ways" slides for Textbook 2A, by section deck. */
export const DEEP_2A: Record<string, SlideDef[]> = {
  'tb2a-c1-count': [
    exReal('c-real', 'Where hundreds come in handy', [
      ['A school hall holds a few hundred children. Nobody counts them one by one — they count rows.', <Arr key="a" r={5} c={10} size={0.7} />],
      ['Money is counted in hundreds all the time: 100 cents is a dollar, and a hundred-dollar note exists for a reason.', <Eq key="b">100¢ = $1</Eq>],
      ['Pages in a book, metres round a running track, days until the holidays: all easier in hundreds.', <Word key="c">pages · metres · days</Word>],
      ['Grouping into hundreds is the same trick as grouping into tens, done once more. Big numbers are tamed by grouping, not by counting harder.', <B10 key="d" h={3} t={4} o={2} size={0.7} />],
      ['That is why a 3-digit number can be read at a glance: the digits already tell you the groups.', <PV key="e" heads={HTO} digits={[3, 4, 2]} values={['300', '40', '2']} />],
    ], { scene: 'class', notes: ['Ask how the class would count the whole school at assembly. Someone will suggest counting rows, which is grouping, and that is the lesson.'], ask: ['How would you count all the children in the school?'] }),
  ],
  'tb2a-c1-oddeven': [
    exWhy('oe-why', 'Why only the last digit matters', [
      ['Take 358. The 300 is 3 hundreds — and every hundred pairs up perfectly: 100 is 50 pairs.', <B10 key="a" h={3} size={0.7} />],
      ['The 50 is 5 tens — and every ten pairs up too: 10 is 5 pairs.', <B10 key="b" t={5} size={0.7} />],
      ['So the hundreds and tens *never* leave anything over. Only the ones can.', <Eq key="c" size={0.8}>300 ✓ pairs · 50 ✓ pairs · 8 ?</Eq>],
      ['8 ones make 4 pairs with none left over, so 358 is even. The ones digit decided it all on its own.', <Groups key="d" g={4} each={2} />],
      ['That is the whole reason behind the digit rule — and it works for numbers of any size, however long.', <Word key="e" colour={BLUE}>only the ones can be left over</Word>],
    ], { notes: ['This is a genuine proof at Primary 2 level, and children enjoy it. Try it on a six-digit number afterwards and watch them use it confidently.'] }),
  ],
  'tb2a-c2-steps': [
    tw('st-tw', 'Two ways to do 298 + 40', '298 + 40 = ?', ['Add the tens', ['9 tens + 4 tens = 13 tens.', '13 tens is 1 hundred and 3 tens.', 'So 2 hundreds becomes 3 hundreds, 3 tens, 8 ones: 338.'], <PV heads={HTO} digits={[3, 3, 8]} />], ['Add 40 in two easy jumps', ['298 + 2 = 300, a round number.', '40 − 2 = 38 still to add.', '300 + 38 = 338.'], <NLine from={290} to={350} step={10} every={1} jumps={[{ from: 298, to: 300, text: '+2' }, { from: 300, to: 338, text: '+38' }]} />], 'Both give 338. Jumping to the next hundred first is often easier in your head, especially when a number is close to a round one. Adding the tens straight off is the method the written column follows, so it matters for later.', {
      notes: ['Compensation ("get to the round number first") is a genuinely useful mental strategy and rarely taught explicitly. Try it on 403 − 198 and watch how much easier it becomes.'],
    }),
  ],
  'tb2a-c2-subr': [
    tw('sr-tw', 'Two ways to do 400 − 126', '400 − 126 = ?', ['Rename twice', ['No tens to borrow, so rename a hundred: 3 H, 10 T.', 'Now rename a ten: 3 H, 9 T, 10 O.', '10 − 6 = 4, 9 − 2 = 7, 3 − 1 = 2 → 274.'], <Vert rows={['400', '126']} op="−" over={['3', '9', '10']} strike="xxx" ans="274" />], ['Count on to find the gap', ['From 126 up to 130 is 4.', '130 up to 400 is 270.', '4 + 270 = 274.'], <NLine from={100} to={400} step={50} every={2} jumps={[{ from: 126, to: 130, text: '+4' }, { from: 130, to: 400, text: '+270' }]} />], 'Both give 274. Counting on avoids all the crossing out and is often quicker when one number is round — which is exactly when renaming is hardest. The written method always works, so learn it properly; but having two routes means you can check yourself.', {
      notes: ['Children who find renaming across zeros painful often become confident subtracters through the counting-on route. Teach both and let them choose, as long as they can do the written method when asked.'],
    }),
  ],
  'tb2a-c7-minute': [
    tw('tm-tw', 'Two ways to say the same time', 'The clock shows 7.45. Say the time two ways.', ['Minutes past', ['Count the long hand forwards from 12.', '5, 10, 15 … 45 minutes.', '"45 minutes past 7", or 7.45.'], <ClockFace h={7} m={45} size={9} fives />], ['Minutes to', ['Count the long hand on to the next 12.', '15 minutes still to go.', '"Quarter to 8", or "15 minutes to 8".'], <ClockFace h={7} m={45} size={9} fives />], 'Both describe the same moment. "Past" is easier to count and safer in writing. "To" is what people usually say out loud once the time is past the half hour — and it is the one that appears in bus timetables and conversation.', {
      notes: ['Children must be able to switch between the two, because questions use both. Ask for both forms every time a clock is read for a fortnight.'],
    }),
  ],
}
