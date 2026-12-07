import type { SlideDef } from './decks'
import { Cap, Col, Eq, Row, exReal, exWhy, tw } from './teach'
import { B10, Bond, Dots, Frames, NLine, PicGraph, Things, Word } from './teach-vis'
import { ShapeSvg } from './shapes'
import { Sprite } from './pixel'

const RED = '#e8423f'
const BLUE = '#3d7be0'
const YELLOW = '#ffb020'

/** "Why it works", "Where we see it" and "Two ways" slides for Textbook 1A, by section deck. */
export const DEEP_1A: Record<string, SlideDef[]> = {
  'tb1a-c1-count': [
    exReal('count-real', 'Where counting shows up', [
      ['Counting is how we check that nothing is missing. A teacher counts the class before leaving the museum.', <Things key="a" n={10} parts={[[1, 'pip'], [1, 'bolt'], [1, 'jessie'], [1, 'ravi'], [1, 'cat'], [1, 'dog'], [1, 'duck'], [1, 'chick'], [1, 'hen'], [1, 'rabbit']]} cols={10} />],
      ['At the market, the fruit seller counts out the mangoes you asked for, one into the bag at a time.', <Things key="b" n={6} sprite="mango" cols={6} />],
      ['Your fingers are the first counting tool anyone owns, and they go up to 10 — which is exactly why our numbers work in tens.', <Frames key="c" n={10} />],
      ['Some things we count without seeing them: claps, steps up the stairs, days until the holiday. Close your eyes and count 8 claps.', <Word key="d">claps · steps · days · sleeps</Word>],
      ['Counting things we cannot see or move is harder, because we cannot slide them away. We have to keep track in our head.', <Dots key="e" n={8} cols={8} colour={BLUE} />],
    ], { scene: 'market', notes: ['Counting sounds and actions (claps, jumps, drum beats) is the hardest kind, because the objects vanish. It is also the best preparation for counting on in addition.'], ask: ['Who counts things in their job?', 'What can you count without using your eyes?'] }),
  ],
  'tb1a-c1-compare': [
    exWhy('cmp-why', 'Why matching is fair', [
      ['Why can we trust matching? Because a partner is used *once*, by exactly one thing.', <Col key="a"><Dots n={4} cols={5} /><Dots n={4} cols={5} colour={BLUE} /></Col>],
      ['If nothing is left over on either side, the two groups must have the *same* number. There is nowhere for an extra to hide.', <Row key="b"><Eq>4 = 4</Eq></Row>],
      ['If something *is* left over, that side has more — and we can count the leftovers to say *how many* more.', <Col key="c"><Dots n={6} cols={6} /><Dots n={4} cols={6} colour={BLUE} /></Col>],
      ['This works even for groups too big to count: match shoes to children, and you know at once if someone is barefoot.', <Word key="d">no leftovers → equal</Word>],
    ], { notes: ['This is one-to-one correspondence stated plainly. It sounds obvious to an adult; to a six-year-old it is a genuine discovery that equality can be checked without numbers.'] }),
  ],
  'tb1a-c2-bonds': [
    exReal('bond-real', 'Bonds all around the room', [
      ['An egg box holds 10. Some eggs are gone, some are left: that is a bond of 10 sitting on the kitchen shelf.', <Frames key="a" n={6} />],
      ['A packet of 6 buns shared between two plates: 4 and 2, or 3 and 3. The whole stays 6.', <Row key="b"><Things n={4} sprite="bun" cols={4} /><Things n={2} sprite="bun" cols={2} /></Row>],
      ['Your two hands make bonds of 10 all day: 7 fingers up, 3 folded down.', <Frames key="c" n={7} />],
      ['Ten pin bowling: 10 pins, some knocked down, some standing. Players work out the bond without noticing.', <Dots key="d" parts={[[4, RED], [6, '#c9cfe0']]} cols={10} />],
      ['Money works the same way: 10 cents can be 5 and 5, or 6 and 4.', <Things key="e" n={10} sprite="coin" cols={10} />],
    ], { scene: 'kitchen', notes: ['Set the class a hunt: find a bond of 10 somewhere in the room or in your bag before the next lesson. Reporting back makes the idea theirs.'], ask: ['Where else do things come in tens?'] }),
    tw('bond-tw', 'Two ways to find a missing part', '8 is made of 5 and what?', ['Count on from the part', ['Start at 5.', '6, 7, 8 — that is 3 counts.', 'The missing part is 3.'], <NLine from={0} to={10} jumps={[{ from: 5, to: 6 }, { from: 6, to: 7 }, { from: 7, to: 8 }]} />], ['Cover up the part', ['Lay out 8 counters.', 'Cover 5 of them with your hand.', 'Count what is still showing: 3.'], <Dots parts={[[5, '#c9cfe0'], [3, BLUE]]} cols={8} />], 'Counting on is quicker when the two numbers are close. Covering up is better when you want to *see* the answer, and it works for any numbers you can lay out.', {
      notes: ['Children who only ever count on get stuck when the gap is large; children who only ever lay out counters stay slow. Both methods, named and compared, is the goal.'],
    }),
  ],
  'tb1a-c2-stories': [
    exWhy('add-why', 'Why we may start with the bigger number', [
      ['Is 2 + 6 really the same as 6 + 2? Let us check with counters, not with a rule.', <Dots key="a" parts={[[2, RED], [6, BLUE]]} cols={8} />],
      ['Turn the whole row round. Now it reads 6 and 2 — but not one counter was added or taken away.', <Dots key="b" parts={[[6, BLUE], [2, RED]]} cols={8} />],
      ['Same counters, same whole: *2 + 6 = 6 + 2 = 8*. Swapping the parts cannot change the whole.', <Bond key="c" whole={8} a={6} b={2} />],
      ['That is why we are allowed to start from the bigger number. It is not a trick; it is the same sum.', <Row key="d"><Eq>2 + 6</Eq><Cap>=</Cap><Eq>6 + 2</Eq></Row>],
      ['Careful though: this works for adding, *not* for taking away. 8 − 2 and 2 − 8 are not the same at all.', <Word key="e" colour={RED}>adding can swap · taking away cannot</Word>],
    ], { notes: ['This is commutativity, demonstrated rather than asserted. The final beat matters: children over-apply the swap to subtraction constantly, so the limit must be taught at the same time as the rule.'] }),
  ],
  'tb1a-c3-bonds': [
    exWhy('sbond-why', 'Why adding checks a subtraction', [
      ['Take 3 away from 8 and 5 is left. The 3 did not vanish — it is just somewhere else.', <Dots key="a" parts={[[3, '#c9cfe0'], [5, BLUE]]} cols={8} />],
      ['Put the 3 back, and we must get 8 again. We have returned to the whole.', <Dots key="b" parts={[[3, RED], [5, BLUE]]} cols={8} />],
      ['So *5 + 3 = 8* checks *8 − 3 = 5*. Adding undoes subtracting.', <Bond key="c" whole={8} a={3} b={5} />],
      ['This gives every child a way to mark their own work, without asking the teacher.', <Word key="d">answer + part = whole ✓</Word>],
    ], { notes: ['Inverse operations, introduced here and used for the rest of primary school. Make checking a routine from the first day of subtraction, not an extra step for the able.'] }),
  ],
  'tb1a-c3-stories': [
    tw('sub-tw', 'Two ways to do 10 − 8', '10 − 8 = ?', ['Count back', ['Start at 10.', '9, 8, 7, 6, 5, 4, 3, 2 — eight jumps back.', 'Easy to lose count, but it works.'], <NLine from={0} to={10} jumps={[{ from: 10, to: 2, text: '8 jumps back' }]} />], ['Count on', ['Start at the smaller number, 8.', '9, 10 — only two jumps up.', 'The gap from 8 to 10 is 2.'], <NLine from={0} to={10} jumps={[{ from: 8, to: 10, text: '2 jumps' }]} />], 'When the two numbers are close together, counting *on* from the smaller one is much faster and much safer. Count back only when you are taking away a small amount.', {
      notes: ['The idea that subtraction can mean "find the gap" is doing a lot of work here, and it is what makes 1000 − 998 trivial in Primary 4. Plant it now.'],
    }),
  ],
  'tb1a-c4-common': [
    exReal('shape-real', 'Shape hunting', [
      ['Wheels, plates, coins and clock faces are circles, because a circle is the only shape that rolls smoothly.', <Row key="a"><ShapeSvg kind="circle" size={5} /><Things n={3} sprite="coin" cols={3} /></Row>],
      ['Doors, books, screens and tables are rectangles. Flat things that must fit together neatly are usually rectangles.', <Row key="b"><ShapeSvg kind="rectangle" size={6} colour={YELLOW} /><Sprite name="book" size={4} /></Row>],
      ['Warning road signs are triangles, so drivers recognise them from the shape alone, even in the rain.', <ShapeSvg key="c" kind="triangle" size={7} colour={RED} />],
      ['Roof trusses and bridges use triangles because a triangle will not wobble out of shape when it is pushed.', <Row key="d"><ShapeSvg kind="triangle" size={4} colour={RED} /><ShapeSvg kind="triangle" size={4} colour={RED} /><ShapeSvg kind="triangle" size={4} colour={RED} /></Row>],
      ['Shape is not decoration: each shape is chosen for what it can do.', <Word key="e">round rolls · square stacks · triangle holds</Word>],
    ], { scene: 'park', notes: ['Make four cards (circle, triangle, square, rectangle) and send pairs round the room for two minutes. Report back by property, not by name: "4 sides, all equal".'], ask: ['Why are wheels never square?', 'Why do you think signs that warn you are triangles?'] }),
  ],
  'tb1a-c6-count': [
    exWhy('t20-why', 'Why we bother with tens', [
      ['Here are 14 counters, all loose. Count them. Now look away and say how many.', <Dots key="a" n={14} cols={14} size={0.7} />],
      ['Now the same 14, built as a ten and 4 ones. Look for one second and say how many.', <Frames key="b" n={10} n2={4} />],
      ['Nothing was added or taken away. The *number* is the same; the *picture* is easier.', <Bond key="c" whole={14} a={10} b={4} />],
      ['Grouping into tens is how people handle big numbers without counting: eggs in boxes of ten, money in tens.', <Row key="d"><B10 t={1} o={4} /></Row>],
      ['This one idea — group by ten, then count the groups — is the whole of place value, and it never stops being used.', <Word key="e">group by ten · count the groups</Word>],
    ], { notes: ['Do this as a real demonstration with loose counters versus a filled ten frame, timed. The point lands when children feel how much faster the grouped version is.'] }),
  ],
  'tb1a-c7-add': [
    tw('m-add-tw', 'Two ways to add 7 + 5', '7 + 5 = ?', ['Make ten', ['7 needs 3 to make 10.', 'Split 5 into 3 and 2.', '7 + 3 = 10, then 10 + 2 = 12.'], <Frames n={10} n2={2} />], ['Near double', ['5 + 5 = 10, a double I know.', '7 is 2 more than 5.', 'So 7 + 5 = 10 + 2 = 12.'], <Eq size={0.8}>5 + 5 = 10</Eq>], 'Both give 12. Make ten always works, so it is the one to learn properly. Near doubles is faster, but only when the two numbers are close together — which here they are.', {
      notes: ['Ask for a show of hands on which method each child used, and let two children explain. Hearing a classmate describe a different route is what makes a strategy feel optional rather than imposed.'],
    }),
  ],
  'tb1a-c7-sub': [
    tw('m-sub-tw', 'Two ways to do 13 − 5', '13 − 5 = ?', ['Take from the ten', ['13 is 10 and 3.', '10 − 5 = 5.', 'Put the 3 ones back: 5 + 3 = 8.'], <Bond whole={13} a={10} b={3} />], ['Down to ten in two steps', ['13 − 3 = 10, which uses up 3 of the 5.', '2 of the 5 are still to go.', '10 − 2 = 8.'], <NLine from={5} to={15} jumps={[{ from: 13, to: 10, text: '−3' }, { from: 10, to: 8, text: '−2' }]} />], 'Both land on 8 and both use 10 as a resting place. Take-from-the-ten is quicker if you know your bonds of 10; going down in two steps is easier to picture on a number line.', {
      notes: ['Let the class vote on which they prefer, then set the same question with different numbers (16 − 9) and see if the vote changes. It usually does, which is exactly the lesson.'],
    }),
  ],
  'tb1a-c8-graphs': [
    exReal('pg-real', 'Graphs do a job', [
      ['The school canteen counts what children buy, so it knows what to cook more of tomorrow.', <PicGraph key="a" title="Lunches sold" icon="bun" rows={[['rice', 8], ['noodles', 5], ['bread', 2]]} unit="lunch" />],
      ['A weather chart counts rainy days in a month, so we know which month to plan the sports day in.', <PicGraph key="b" title="Rainy days" icon="umbrella" rows={[['May', 4], ['June', 7], ['July', 3]]} unit="day" />],
      ['A graph is quicker to read than a list of numbers. The longest row shouts at you.', <PicGraph key="c" title="Our pets" icon="cat" rows={[['cats', 7], ['dogs', 4], ['fish', 2]]} unit="pet" />],
      ['But a graph can only answer questions about *what was counted*. This one cannot tell us anyone’s favourite colour.', <Word key="d" colour={RED}>a graph only knows what it counted</Word>],
      ['So before reading: what was counted, and who counted it? Those two questions come before any answer.', <Word key="e">what was counted? who counted?</Word>],
    ], { scene: 'class', notes: ['The last beats matter: data has limits. Ask what question this graph cannot answer. It is never too early.'], ask: ['What would you use a graph for?', 'What can this graph not tell us?'] }),
  ],
}
