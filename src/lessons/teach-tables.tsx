import type { SlideDef } from './decks'
import { Cap, Col, Eq, Row, chk, ex, exReal, exWhy, rem, tw, wk, wo } from './teach'
import { Arr, Groups, NLine, Table } from './teach-vis'
import type { ReactNode } from 'react'

/**
 * Teaching slides for a multiplication table, shared by P2 (2, 3, 4, 5, 10)
 * and P3 (6, 7, 8, 9).
 *
 * A table is not a list to chant. Each one is taught as: build it from equal
 * groups, see why it is allowed to be turned round, find its patterns and the
 * fact you can lean on when memory fails, meet it in the world, use it in
 * words, and then divide with it. The hardest fact in each table is named and
 * rebuilt from an easier one, because that is the fact a class actually loses.
 */

type TableInfo = {
  thing: string
  many: string
  things: string
  pattern: string
  /** A second pattern or observation, for the beat after the first. */
  pattern2: string
  trick: [string, string]
  /** The table you lean on to build this one. */
  known: string
  /** Where this table turns up away from the maths lesson. */
  where: [string, string, string]
  /** The fact classes forget, and how to rebuild it from one they know. */
  hard: [string, string]
}

const INFO: Record<number, TableInfo> = {
  2: {
    thing: 'pair of socks',
    many: 'pairs of socks',
    things: 'socks',
    pattern: 'Every answer is *even*: it ends in 0, 2, 4, 6 or 8.',
    pattern2: 'The answers are exactly the numbers you say when counting in twos, which is why skip counting and the table of 2 are the same thing.',
    trick: ['×2 is double', '7 × 2 is double 7 = 14'],
    known: '',
    where: ['socks, shoes and gloves come in twos', 'wheels on a bicycle', 'eyes, ears and hands on every person in the room'],
    hard: ['9 × 2', '10 × 2 = 20, take away one 2: 18'],
  },
  3: {
    thing: 'tricycle',
    many: 'tricycles',
    things: 'wheels',
    pattern: 'The digits of each answer add up to 3, 6 or 9: 12 → 1 + 2 = 3, 27 → 2 + 7 = 9.',
    pattern2: 'The answers go odd, even, odd, even: 3, 6, 9, 12, 15, 18. Multiplying by an odd number does not always give an odd answer.',
    trick: ['×3 is double and one more group', '6 × 3 = (6 × 2) + 6 = 12 + 6 = 18'],
    known: '2',
    where: ['wheels on a tricycle', 'sides and corners of a triangle', 'three meals a day: how many meals in a week?'],
    hard: ['7 × 3', '7 × 2 = 14, and one more 7 makes 21'],
  },
  4: {
    thing: 'chair',
    many: 'chairs',
    things: 'legs',
    pattern: 'Every answer is even. The ones digits repeat 4, 8, 2, 6, 0.',
    pattern2: 'Every answer in the table of 4 is also in the table of 2, because 4 is two 2s. The table of 4 is every *other* answer in the table of 2.',
    trick: ['×4 is double, then double again', '7 × 4: 7 × 2 = 14, 14 × 2 = 28'],
    known: '2',
    where: ['legs on a chair, a table or a dog', 'wheels on a car', 'sides of a square, and quarters in a whole'],
    hard: ['7 × 4', 'double 7 is 14, and double 14 is 28'],
  },
  5: {
    thing: 'hand',
    many: 'hands',
    things: 'fingers',
    pattern: 'Answers end in *5 or 0*, in turn: 5, 10, 15, 20 …',
    pattern2: 'An odd number of fives ends in 5; an even number of fives ends in 0. 3 × 5 = 15, 4 × 5 = 20.',
    trick: ['×5 is half of ×10', '8 × 5 is half of 80 = 40'],
    known: '10',
    where: ['fingers on a hand and toes on a foot', 'five-cent coins, and the five-minute marks on a clock', 'tally marks, which are bundled in fives'],
    hard: ['7 × 5', '7 × 10 = 70, and half of 70 is 35'],
  },
  6: {
    thing: 'egg box',
    many: 'egg boxes',
    things: 'eggs',
    pattern: 'Every answer is even. 6 × an even number ends in the same digit: 6 × 4 = 24, 6 × 6 = 36, 6 × 8 = 48.',
    pattern2: 'Every answer is in the table of 3 as well, because 6 is double 3. The table of 6 is every other answer of the table of 3.',
    trick: ['×6 is ×5 and one more group', '7 × 6 = (7 × 5) + 7 = 35 + 7 = 42'],
    known: '5',
    where: ['eggs in a box', 'legs on an insect', 'faces on a dice, and sides of a honeycomb cell'],
    hard: ['7 × 6', '7 × 5 = 35, and one more 7 makes 42'],
  },
  7: {
    thing: 'week',
    many: 'weeks',
    things: 'days',
    pattern: 'The ones digits run 7, 4, 1, 8, 5, 2, 9, 6, 3, 0: every digit once.',
    pattern2: 'There is no easy pattern to lean on, which is why the table of 7 must be built from the tables of 5 and 2.',
    trick: ['×7 is ×5 and ×2 together', '8 × 7 = (8 × 5) + (8 × 2) = 40 + 16 = 56'],
    known: '5 and 2',
    where: ['days in a week: how many days in 6 weeks?', 'colours in a rainbow', 'notes in a musical scale'],
    hard: ['7 × 7', '7 × 5 = 35 and 7 × 2 = 14; 35 + 14 = 49'],
  },
  8: {
    thing: 'octopus',
    many: 'octopuses',
    things: 'arms',
    pattern: 'The ones digits go down by 2: 8, 6, 4, 2, 0, 8, 6, 4, 2, 0.',
    pattern2: 'Every answer is in the table of 4, and in the table of 2: 8 is double 4, and 4 is double 2.',
    trick: ['×8 is double, double, double', '6 × 8: 6 → 12 → 24 → 48'],
    known: '4',
    where: ['arms on an octopus and legs on a spider', 'eight notes in an octave', 'bits in a byte, in a computer'],
    hard: ['7 × 8', 'double 7 is 14, double 14 is 28, double 28 is 56'],
  },
  9: {
    thing: 'row of seats',
    many: 'rows',
    things: 'seats',
    pattern: 'The digits of each answer add up to 9: 18, 27, 36, 45 …; the tens digit is one less than the number multiplied.',
    pattern2: 'Read the answers down and up: 09, 18, 27, 36, 45, 54, 63, 72, 81, 90. The tens climb while the ones fall.',
    trick: ['×9 is ×10 take away one group', '7 × 9 = 70 − 7 = 63'],
    known: '10',
    where: ['players in a baseball team', 'squares along the side of a Sudoku grid', 'nine lives, nine planets once upon a time'],
    hard: ['7 × 9', '7 × 10 = 70, take away one 7: 63'],
  },
  10: {
    thing: 'box of crayons',
    many: 'boxes',
    things: 'crayons',
    pattern: 'Every answer ends in *0*: it is the number with a 0 written after it.',
    pattern2: 'That is not a trick but place value: multiplying by 10 turns ones into tens, so every digit moves one place to the left.',
    trick: ['×10 moves every digit one place left', '6 × 10 = 60: 6 ones become 6 tens'],
    known: '',
    where: ['fingers, and the whole way we write numbers', 'ten-cent coins and ten-dollar notes', 'ten years in a decade'],
    hard: ['the easiest table of all', 'write the number, then a 0 after it'],
  },
}

const facts = (n: number) => [...Array(10)].map((_, i) => [`${i + 1} × ${n}`, `${(i + 1) * n}`])

export function tableTeach(n: number): { table: SlideDef[]; more: SlideDef[]; md: SlideDef[] } {
  const f = INFO[n]
  const ans = facts(n).map((r) => r[1])

  const table: SlideDef[] = [
    ex(
      `t${n}-build`,
      `Building the table of ${n}`,
      [
        [`One ${f.thing} has ${n} ${f.things}. How many ${f.things} do 1, 2, 3 … ${f.many} have?`, <Groups key="a" g={3} each={n} />, `pip: One ${f.thing}, ${n} ${f.things}. Let us build it up.`],
        [`Count in ${n}s: ${[1, 2, 3, 4, 5].map((k) => k * n).join(', ')} …`, <NLine key="b" from={0} to={n * 5} step={n} jumps={[0, 1, 2, 3, 4].map((k) => ({ from: k * n, to: (k + 1) * n, text: `+${n}` }))} />, `kai: Every jump is the same size. That is what makes it a table.`],
        [`Each fact says *how many groups × how many in each*. 3 groups of ${n}: 3 × ${n} = ${3 * n}.`, <Groups key="c" g={3} each={n} label />, `bolt: Two numbers, always: how many groups, and how many in each.`],
        [`Each answer is *${n} more* than the one before: ${n} × 4 = ${4 * n}, so ${n} × 5 = ${4 * n} + ${n} = ${5 * n}.`, <Table key="d" head={['fact', 'answer']} rows={facts(n).slice(0, 5)} />, `jessie: Forgot one? Start from the fact above it and add ${n}.`],
        [`The whole table, from 1 × ${n} to 10 × ${n}.`, <Table key="e" head={['fact', 'answer', 'fact', 'answer']} rows={facts(n).slice(0, 5).map((r, i) => [...r, ...facts(n)[i + 5]])} />, `pip: Ten facts. But turning them round gives us twenty for free!`],
        [`Learn them, but never *only* learn them. A table you can rebuild is a table you can never lose.`, <Eq key="g" size={0.7}>{`${ans.join(', ')}`}</Eq>, `bolt: Memory fades. Reasoning does not.`],
      ],
      {
        notes: [
          `Build the table from equal groups every time it is revisited, even once the class is fluent. A child who can rebuild 7 × ${n} from 5 × ${n} is safe; a child who can only recall it is one bad night's sleep from being stuck.`,
          `Chanting has its place for speed, but chant only after the table has been built. Chanting first produces children who cannot tell you what 3 × ${n} means.`,
          `Watch for pupils who count in ${n}s on their fingers and lose track of how many jumps they have made. Keeping both numbers (the running total and the number of groups) is the difficult part.`,
        ],
        ask: [`How many groups? How many in each?`, `If you forgot 6 × ${n}, how could you work it out from 5 × ${n}?`, `What is the same about every jump on the number line?`],
      }
    ),
    exWhy(
      `t${n}-why`,
      `Why ${n} × 4 and 4 × ${n} match`,
      [
        [`Here are 4 rows of ${n}. Count them: ${4 * n}.`, <Arr key="a" r={4} c={n} />, `bolt: Four rows. Count the dots: ${4 * n}.`],
        [`Now turn the same picture a quarter turn. It reads ${n} rows of 4.`, <Arr key="b" r={n} c={4} colour="#3d7be0" />, `bolt: I turned the card. I did not add a single dot.`],
        [`Not one dot was added or taken away, so the total *must* be the same: *4 × ${n} = ${n} × 4*.`, <Eq key="c">{`4 × ${n} = ${n} × 4 = ${4 * n}`}</Eq>, `kai: Same dots, same answer. It has to be.`],
        [`That is useful: learning ten facts in this table gives you ten more in other tables, free.`, <Row key="d"><Arr r={2} c={n} size={0.7} /><Arr r={n} c={2} size={0.7} /></Row>, `jessie: Ten facts, twenty answers. A bargain!`],
        [`And it means a hard fact can be turned round into an easy one. If ${n} × 8 is hard, try 8 × ${n}.`, <Eq key="e" size={0.8}>{`${n} × 8 = 8 × ${n} = ${8 * n}`}</Eq>, `pip: Stuck? Turn it round and look again.`],
      ],
      {
        notes: [
          'Give each child a rectangular array printed on card and let them rotate it. The conviction comes from turning it themselves, not from watching.',
          'Say clearly that the two facts have the same answer but describe different situations: 4 bags of ' + n + ' is not the same shopping as ' + n + ' bags of 4.',
        ],
        ask: ['Did any dots move in or out?', 'Which way round is easier to count? Why?'],
      }
    ),
    ex(
      `t${n}-pattern`,
      `Patterns and tricks in the table of ${n}`,
      [
        [f.pattern, <Eq key="a" size={0.7}>{ans.join(', ')}</Eq>, 'kai: Patterns are not decoration. They are a way to check yourself.'],
        [f.pattern2, <Table key="b" head={['fact', 'answer']} rows={facts(n)} />, 'jessie: Another pattern hiding in the same list!'],
        [`*${f.trick[0]}*: ${f.trick[1]}.`, <Eq key="c">{f.trick[1]}</Eq>, `bolt: This is the one to remember. ${f.trick[0]}.`],
        [`The fact classes forget most is *${f.hard[0]}*. Rebuild it: ${f.hard[1]}.`, <Eq key="d" size={0.8}>{f.hard[1]}</Eq>, 'pip: Everybody forgets this one. Nobody needs to be stuck on it.'],
        ...(f.known
          ? ([[`Lean on what you already know: the table of ${f.known} builds the table of ${n}.`, <Eq key="e">{f.trick[1]}</Eq>, `kai: Old facts build new ones. Nothing is wasted.`]] as [string, ReactNode, string][])
          : ([[`This table is the one every other table leans on, so it is worth knowing perfectly.`, <Table key="e" head={['fact', 'answer']} rows={facts(n).slice(5)} />, `kai: Know this one cold and the others get easier.`]] as [string, ReactNode, string][])),
        [`A pattern can also *catch a mistake*: if an answer does not fit the pattern, it is wrong.`, <Eq key="f" size={0.8}>{`does your answer fit the pattern?`}</Eq>, 'bolt: Answer breaks the pattern? Check it again.'],
      ],
      {
        notes: [
          'Patterns do two jobs: they help recall and they catch errors. Spend time on the second — ask the class to spot the wrong answer in a list where one number breaks the pattern.',
          `The "forgotten fact" beat is worth repeating in every lesson until the class can rebuild ${f.hard[0]} without help.`,
        ],
        ask: ['What do you notice about the answers?', 'Could 37 be in this table? How do you know?', `Rebuild ${f.hard[0]} for me without saying the table.`],
      }
    ),
    exReal(
      `t${n}-real`,
      `Where the table of ${n} turns up`,
      [
        [`${f.where[0].charAt(0).toUpperCase()}${f.where[0].slice(1)}.`, <Groups key="a" g={4} each={n} size={0.7} />, `jessie: ${f.where[0]}!`],
        [`${f.where[1].charAt(0).toUpperCase()}${f.where[1].slice(1)}.`, <Groups key="b" g={6} each={n} size={0.6} />, 'pip: Once you look, groups are everywhere.'],
        [`${f.where[2].charAt(0).toUpperCase()}${f.where[2].slice(1)}.`, <Arr key="c" r={5} c={n} size={0.7} />, 'kai: Rows and rows. That is an array in real life.'],
        [`Knowing the table means you can answer these *without counting*. That is the whole point of learning it.`, <Eq key="d">{`8 × ${n} = ${8 * n}`}</Eq>, 'bolt: Counting takes a minute. Knowing takes a second.'],
        [`So when you meet equal groups, ask: *what is one group, and how many are there?* Then reach for the table.`, <Cap key="e">one group × how many groups</Cap>, 'kai: Find the group first. Always.'],
      ],
      {
        notes: [`Send the class to find groups of ${n} at home or around the school and report back. A table that has been spotted in the world is remembered differently from one that has only been chanted.`],
        ask: [`Where else do things come in ${n}s?`, 'What is one group in that example?'],
      }
    ),
    wk(
      `t${n}-wk`,
      `Using the table of ${n}`,
      `Each ${f.thing} has ${n} ${f.things}. How many ${f.things} are there in 7 ${f.many}?`,
      [
        [`7 groups of ${n}`, 'Name the group before writing anything down.', <Groups key="a" g={7} each={n} size={0.75} />],
        [`7 × ${n} = ${7 * n}`, `Say the table: … 6 × ${n} = ${6 * n}, 7 × ${n} = ${7 * n}.`],
        [`${7 * n} ${f.things}`, `Sensible? More than 6 ${f.many} would give, and less than 8 would. ✓`],
      ],
      `There are ${7 * n} ${f.things}.`,
      undefined,
      { notes: ['Insist on the answer as a sentence with its unit, and on a quick sense check against a neighbouring fact.'] }
    ),
    wk(
      `t${n}-wk2`,
      'The other way round',
      `A shop has ${6 * n} ${f.things}, arranged in groups of ${n}. How many groups are there?`,
      [
        [`We know the total and the group size, not the number of groups.`, 'This is the reverse of the last question.', <Groups key="a" g={6} each={n} size={0.7} />],
        [`Ask the table: *what* × ${n} = ${6 * n}?`, 'A missing-number multiplication.'],
        [`6 × ${n} = ${6 * n}, so there are 6 groups.`, `Count up the table if you must: ${ans.slice(0, 6).join(', ')}.`],
        [`Check: 6 groups of ${n} is ${6 * n}. ✓`, 'Multiply back to be sure.'],
      ],
      `There are 6 groups.`,
      undefined,
      {
        notes: [
          'This is division without the word division, and it is how children should first meet it: as a missing number in a multiplication they already know.',
          'Children who count up the table are not wrong, only slow. Praise the method, then show the recall route.',
        ],
        ask: ['What do we know, and what is missing?', `What times ${n} gives ${6 * n}?`],
      }
    ),
    tw(
      `t${n}-tw`,
      `Two ways to find ${f.hard[0] === 'the easiest table of all' ? `8 × ${n}` : f.hard[0]}`,
      `${f.hard[0] === 'the easiest table of all' ? `8 × ${n}` : f.hard[0]} = ?`,
      [
        'Count up the table',
        [`Start from a fact you are sure of.`, `Add ${n} each time until you arrive.`, `Slow, but it never fails.`],
        <NLine from={0} to={n * 10} step={n} every={2} jumps={[{ from: n * 5, to: n * 6, text: `+${n}` }, { from: n * 6, to: n * 7, text: `+${n}` }]} />,
      ],
      ['Build it from a known fact', [`${f.trick[0]}.`, `${f.hard[1]}.`, 'Two easy steps instead of a long count.'], <Eq size={0.8}>{f.hard[1]}</Eq>],
      `Both get there. Counting up works when you remember nothing at all, so it is a good safety net. Building from a fact you know is far quicker and far less likely to go wrong — and it is how fluent people really do it.`,
      {
        notes: ['Time both methods on the board. The second wins clearly, which is a better argument for learning key facts than any amount of telling.'],
      }
    ),
    wo(
      `t${n}-wo`,
      'Groups first, then how many in each',
      [`5 × ${n}: 5 + ${n} = ${5 + n}`, <Eq key="w">{`5 + ${n}`}</Eq>],
      [`5 × ${n}: 5 groups of ${n} = ${5 * n}`, <Groups key="r" g={5} each={n} size={0.6} />],
      `× means groups of. 5 × ${n} is ${n} added 5 times, not 5 and ${n} added together. Draw the groups whenever you are unsure — a picture cannot be added by mistake.`,
      { notes: ['This slip appears under time pressure, not from ignorance. Build in the habit of a quick sense check: a product should be much bigger than a sum.'] }
    ),
    rem(`t${n}-rem`, `The table of ${n}`, [
      ['count on', `Each answer is ${n} more than the one before.`],
      ['pattern', f.pattern],
      ['trick', `${f.trick[0]}.`],
      ['turn it round', `4 × ${n} = ${n} × 4. One fact, two answers.`],
      ['the hard one', `${f.hard[0]}: ${f.hard[1]}.`],
      ['check', 'Does your answer fit the pattern?'],
    ]),
    chk(`t${n}-chk`, [
      [`4 × ${n} = ?`, `${4 * n}`],
      [`${n} × 6 = ?`, `${6 * n}`, `The same as 6 × ${n}. Turn it round.`],
      [`9 × ${n} = ?`, `${9 * n}`, `10 × ${n} = ${10 * n}, take away one ${n}: ${9 * n}.`],
      [`How many groups of ${n} make ${8 * n}?`, '8', `8 × ${n} = ${8 * n}.`],
      [`Could ${7 * n + 1} be an answer in the table of ${n}? How do you know?`, `No. ${7 * n} and ${8 * n} are in the table, and ${7 * n + 1} is between them.`, 'Use the pattern to rule it out, not a guess.'],
    ]),
  ]

  const more: SlideDef[] = [
    ex(
      `m${n}-what`,
      `${n} more and ${n} less`,
      [
        [`*${n} more* than a number: add ${n}. ${n} more than ${4 * n + 1} is ${5 * n + 1}.`, <NLine key="a" from={4 * n - n} to={5 * n + n + 2} step={1} every={n} jumps={[{ from: 4 * n + 1, to: 5 * n + 1, text: `+${n}` }]} />, `pip: One jump of ${n} forwards.`],
        [`*${n} less* than a number: take away ${n}. ${n} less than ${4 * n + 1} is ${3 * n + 1}.`, <NLine key="b" from={2 * n} to={5 * n + 2} step={1} every={n} jumps={[{ from: 4 * n + 1, to: 3 * n + 1, text: `−${n}` }]} />, `kai: And one jump back the other way.`],
        [`In the table of ${n}, each answer is ${n} more than the one before. ${n} more than 6 × ${n} is 7 × ${n}.`, <Eq key="c">{`${6 * n} + ${n} = ${7 * n}`}</Eq>, 'bolt: The table is a staircase, and every step is the same height.'],
        [`So if you forget 7 × ${n}, start from a fact you know and step up or down.`, <Eq key="d" size={0.8}>{`5 × ${n} = ${5 * n} → 6 × ${n} = ${6 * n} → 7 × ${n} = ${7 * n}`}</Eq>, 'jessie: Never stuck. Just step along from a fact you trust.'],
        [`Stepping *down* works too, and is often shorter: from 10 × ${n} = ${10 * n}, step back once for 9 × ${n} = ${9 * n}.`, <NLine key="e" from={n * 7} to={n * 10} step={n} every={1} jumps={[{ from: n * 10, to: n * 9, text: `−${n}` }]} />, 'bolt: Coming down from ten is often the quickest road of all.'],
      ],
      {
        notes: [
          'Stepping along the table from a secure fact is the single most useful recovery strategy a child can own. Make it explicit and practise it as a skill in its own right.',
          'Stepping down from 10 × n is under-used and very powerful, especially for the tables of 9 and 5.',
        ],
        ask: [`Which fact near this one are you sure of?`, `Would you step up or step down to get there?`],
      }
    ),
    wk(
      `m${n}-wk`,
      'Stepping to a fact you forgot',
      `You are sure that 5 × ${n} = ${5 * n}, but you cannot remember 8 × ${n}. Work it out.`,
      [
        [`Start from the fact you trust: 5 × ${n} = ${5 * n}.`, 'Never start from nothing.'],
        [`Step up: 6 × ${n} = ${6 * n}, 7 × ${n} = ${7 * n}, 8 × ${n} = ${8 * n}.`, `Three steps of ${n}.`, <NLine key="a" from={n * 5} to={n * 8} step={n} every={1} jumps={[{ from: n * 5, to: n * 6, text: `+${n}` }, { from: n * 6, to: n * 7, text: `+${n}` }, { from: n * 7, to: n * 8, text: `+${n}` }]} />],
        [`Or come down from 10: 10 × ${n} = ${10 * n}, 9 × ${n} = ${9 * n}, 8 × ${n} = ${8 * n}.`, 'Two steps instead of three — shorter.'],
        [`Both give ${8 * n}, so we can be confident.`, 'Two routes agreeing is a proof you can use yourself.'],
      ],
      `8 × ${n} = ${8 * n}`,
      undefined,
      { notes: ['Two routes to the same answer is how children learn to trust their own work instead of waiting to be marked.'] }
    ),
    chk(`m${n}-chk`, [
      [`What is ${n} more than ${3 * n}?`, `${4 * n}`],
      [`What is ${n} less than ${8 * n}?`, `${7 * n}`],
      [`10 × ${n} = ${10 * n}. What is 9 × ${n}?`, `${9 * n}`, `${n} less than ${10 * n}.`],
      [`You are sure of 5 × ${n}. How would you reach 7 × ${n}?`, `Step up twice: ${5 * n} + ${n} = ${6 * n}, then + ${n} = ${7 * n}.`],
    ]),
  ]

  const md: SlideDef[] = [
    ex(
      `d${n}-what`,
      `Multiplying and dividing by ${n}`,
      [
        [`${6 * n} ${f.things} are put into groups of ${n}. How many groups? ${6 * n} ÷ ${n} = ?`, <Groups key="a" g={6} each={n} size={0.75} />, 'pip: We know the group size. We want the number of groups.'],
        [`Think of the table: what times ${n} makes ${6 * n}? 6 × ${n} = ${6 * n}. So ${6 * n} ÷ ${n} = *6*.`, <Eq key="b">{`6 × ${n} = ${6 * n} → ${6 * n} ÷ ${n} = 6`}</Eq>, 'bolt: Every division is a times question in disguise.'],
        [`Multiplication and division are a *family of facts*: 6 × ${n}, ${n} × 6, ${6 * n} ÷ ${n} and ${6 * n} ÷ 6.`, <Table key="c" head={['×', '÷']} rows={[[`6 × ${n} = ${6 * n}`, `${6 * n} ÷ ${n} = 6`], [`${n} × 6 = ${6 * n}`, `${6 * n} ÷ 6 = ${n}`]]} />, 'kai: Four facts from three numbers. Learn one, get four.'],
        [`Sharing works the same: ${6 * n} shared equally among ${n} people gives 6 each.`, <Groups key="d" g={n} each={6} size={0.6} />, 'jessie: Sharing or grouping, the sum is the same.'],
        [`So knowing the table of ${n} well means every division by ${n} is already answered.`, <Table key="e" head={['÷', '=']} rows={[[`${3 * n} ÷ ${n}`, '3'], [`${7 * n} ÷ ${n}`, '7'], [`${9 * n} ÷ ${n}`, '9']]} />, 'bolt: This is the real reason tables are worth the effort.'],
        [`And division will *not* always come out exactly: ${6 * n + 1} ÷ ${n} gives 6 groups with 1 left over.`, <Groups key="f" g={6} each={n} extra={1} size={0.65} />, 'pip: Sometimes one is left over. That is allowed!'],
      ],
      {
        notes: [
          'Reading a division as a missing-number multiplication ("what times ' + n + ' makes …?") is the method to establish. It converts an unfamiliar operation into facts the class already has.',
          'The remainder in the last beat is a glimpse ahead. Let the class see it and name it; the full treatment comes later.',
        ],
        ask: [`What times ${n} makes ${6 * n}?`, 'Is this sharing or grouping?', `What happens with ${6 * n + 1} ÷ ${n}?`],
      }
    ),
    exWhy(
      `d${n}-why`,
      'Why multiplying checks a division',
      [
        [`${6 * n} ${f.things} go into 6 groups of ${n}. Nothing is thrown away.`, <Groups key="a" g={6} each={n} size={0.7} />, 'bolt: Six groups. Nothing lost, nothing added.'],
        [`Push the groups back together and we must get ${6 * n} again.`, <Eq key="b">{`6 × ${n} = ${6 * n}`}</Eq>, 'bolt: Back together: the total we started with.'],
        [`So multiplying *undoes* dividing, the way adding undoes subtracting.`, <Table key="c" head={['÷', 'check ×']} rows={[[`${6 * n} ÷ ${n} = 6`, `6 × ${n} = ${6 * n}`]]} />, 'kai: One operation undoes the other. Every time.'],
        [`That gives you a way to mark your own work, with no one else involved.`, <Cap key="d">answer × group size = total ✓</Cap>, 'jessie: Check it yourself. No hand in the air needed.'],
        [`If the multiplication does not give the total back, the division was wrong — and you have found it before anyone else did.`, <Eq key="e" size={0.8}>{`${6 * n} ÷ ${n} = 5? → 5 × ${n} = ${5 * n} ✗`}</Eq>, 'bolt: Does not match? Then try again. No shame in it.'],
      ],
      { notes: ['Make checking routine from the first division lesson, not an extra for the fast finishers.'] }
    ),
    wk(
      `d${n}-wk`,
      'A division story',
      `${n * 4} ${f.things} are shared out. Each group gets ${n}. How many groups are there?`,
      [
        [`${n * 4} ÷ ${n} = ?`, 'We know the size of each group, so this is grouping.'],
        [`Ask: what × ${n} = ${4 * n}? From the table, 4 × ${n} = ${4 * n}.`, `Say the table of ${n} until you reach ${4 * n}.`],
        [`${n * 4} ÷ ${n} = 4`, `Check: 4 groups of ${n} is ${4 * n}. ✓`],
      ],
      'There are 4 groups.'
    ),
    wk(
      `d${n}-wk2`,
      'A multiplication story',
      `A packet holds ${n} stickers. Kavya buys 8 packets. How many stickers does she get?`,
      [
        [`One packet is one group of ${n}. There are 8 groups.`, 'Name the group first.'],
        [`8 × ${n} = ?`, `${f.trick[0]}: ${f.trick[1]}.`],
        [`8 × ${n} = ${8 * n}`, `Sensible? More than 7 packets (${7 * n}) and fewer than 9 (${9 * n}). ✓`],
      ],
      `She gets ${8 * n} stickers.`
    ),
    wk(
      `d${n}-wk3`,
      'Two steps',
      `${n * 5} ${f.things} are shared equally into 5 groups. Then 2 more ${f.things} are added to one group. How many are in that group?`,
      [
        [`First share: ${n * 5} ÷ 5 = ${n}.`, `5 × ${n} = ${5 * n}, so each group gets ${n}.`, <Groups key="a" g={5} each={n} size={0.65} />],
        [`One group then gets 2 more: ${n} + 2 = ${n + 2}.`, 'Divide first, then add. The order matters.'],
        [`That group has ${n + 2}; the others still have ${n}.`, 'Read the question again: it asks only about that one group.'],
      ],
      `That group has ${n + 2} ${f.things}.`,
      undefined,
      {
        notes: ['Two-step problems with a mixture of operations are where careful reading pays. Many children will add the 2 before sharing, or will give the answer for every group.'],
        ask: ['Which do we do first, and why?', 'Does the question ask about every group or one group?'],
      }
    ),
    wo(
      `d${n}-wo`,
      'Division starts with the total',
      [`${n} ÷ ${3 * n}`, <Eq key="w">{`${n} ÷ ${3 * n}`}</Eq>],
      [`${3 * n} ÷ ${n} = 3`, <Eq key="r">{`${3 * n} ÷ ${n} = 3`}</Eq>],
      `In division, the total comes first: we divide the total into groups. Multiplication can be turned round, but division cannot — ${n} ÷ ${3 * n} would mean splitting ${n} things into ${3 * n} groups, and there are not enough to go round.`,
      { notes: ['Children transfer the "turn it round" rule from multiplication. Name the limit out loud whenever commutativity is taught.'] }
    ),
    rem(`d${n}-rem`, `× and ÷ by ${n}`, [
      ['use the table', `To divide by ${n}, find which ${n}s-fact gives the total.`],
      ['family of facts', `a × ${n} = b, ${n} × a = b, b ÷ ${n} = a, b ÷ a = ${n}`],
      ['total first', `${3 * n} ÷ ${n}, never ${n} ÷ ${3 * n}.`],
      ['leftovers', 'A division need not come out exactly.'],
      ['check', 'Multiply the answer back to get the total.'],
    ]),
    chk(`d${n}-chk`, [
      [`${5 * n} ÷ ${n} = ?`, '5'],
      [`${9 * n} ÷ ${n} = ?`, '9'],
      [`${n * 7} pencils are shared equally among 7 children. How many each?`, `${n}`, `${7 * n} ÷ 7 = ${n}.`],
      [`Write the family of facts for 3, ${n} and ${3 * n}.`, `3 × ${n} = ${3 * n}, ${n} × 3 = ${3 * n}, ${3 * n} ÷ 3 = ${n}, ${3 * n} ÷ ${n} = 3`],
      [`${2 * n + 1} ${f.things} are put into groups of ${n}. How many full groups, and how many left over?`, `2 full groups, with 1 left over`, `2 × ${n} = ${2 * n}, and one more makes ${2 * n + 1}.`],
    ]),
  ]
  return { table, more, md }
}

/** A short visual reminder of a table, for other slides. */
export const TableCard = ({ n }: { n: number }) => (
  <Col>
    <Cap>{`table of ${n}`}</Cap>
    <Table head={['×', '=']} rows={facts(n)} />
  </Col>
)
