import type { SlideDef } from './decks'
import type { SpriteName } from './pixel'
import { Col, Eq, Row } from './teach'
import { Arr, Groups, Table } from './teach-vis'
import { cheat, learn, match, oops, quiz, Scrawl, truefalse } from './teach-comic'
import { NumLine } from './teach-comic-pics'

/**
 * Comic teaching slides for the times tables: 2, 3, 4, 5 and 10 (P2) and 6, 7,
 * 8 and 9 (P3). The table and its trick; n more and n less; dividing by n.
 * P3 uses table and md (n more and n less, then dividing); P2 has a deck for
 * each of table, more and div.
 */

type Info = {
  /** "One egg box holds 6 eggs." */
  one: string
  things: string
  sprite?: SpriteName
  pattern: string
  /** The trick in words, and a fact worked with it. */
  trick: [string, string]
  /** An array that shows the trick: rows of n split after `split` rows (see Arr). */
  arr: { r: number; c: number; split?: number }
}

const INFO: Record<number, Info> = {
  2: { one: 'A pair has 2 socks.', things: 'socks', sprite: 'sock', pattern: 'Every answer is *even*.', trick: ['×2 is a *double*.', '7 × 2 = 7 + 7 = 14'], arr: { r: 2, c: 7, split: 1 } },
  3: { one: 'Each bag holds 3 marbles.', things: 'marbles', sprite: 'marble', pattern: 'Answers go *odd, even, odd, even*.', trick: ['×3 is a double and one more group.', '6 × 3 = 12 + 6 = 18'], arr: { r: 3, c: 6, split: 2 } },
  4: { one: 'Each vase holds 4 tulips.', things: 'tulips', sprite: 'tulip', pattern: 'Every answer is *even*.', trick: ['×4 is double, then double again.', '6 × 4: 12 → 24'], arr: { r: 4, c: 6, split: 2 } },
  5: { one: 'A plate holds 5 dumplings.', things: 'dumplings', sprite: 'dumpling', pattern: 'The ones digits go *5, 0, 5, 0*.', trick: ['×5 is half of ×10.', '6 × 5: 60 → 30'], arr: { r: 10, c: 6, split: 5 } },
  10: { one: 'A box holds 10 pencils.', things: 'pencils', sprite: 'pencil', pattern: 'Every answer ends in *0*.', trick: ['×10: count in *tens*.', '7 × 10 = 7 tens = 70'], arr: { r: 7, c: 10 } },
  6: { one: 'An egg box holds 6 eggs.', things: 'eggs', sprite: 'egg', pattern: 'Every answer is *even*.', trick: ['×6 is ×5 and one more group.', '7 × 6 = 35 + 7 = 42'], arr: { r: 6, c: 7, split: 5 } },
  7: { one: 'A week has 7 days.', things: 'days', pattern: 'The ones digits use *every digit once*.', trick: ['×7 is ×5 and ×2 together.', '8 × 7 = 40 + 16 = 56'], arr: { r: 7, c: 8, split: 5 } },
  8: { one: 'An octopus has 8 arms.', things: 'arms', pattern: 'The ones digits go *8, 6, 4, 2, 0*.', trick: ['×8 is double, double, double.', '6 × 8: 12 → 24 → 48'], arr: { r: 8, c: 6, split: 4 } },
  9: { one: 'A row has 9 seats.', things: 'seats', pattern: 'The digits of each answer *add up to 9*.', trick: ['×9 is ×10, take away one group.', '7 × 9 = 70 − 7 = 63'], arr: { r: 10, c: 7, split: 9 } },
}

/** Quiz choices: the right answer at pos among up to three different wrong ones. */
function choices(pos: number, right: number, wrong: number[]): [string[], number] {
  const w = [...new Set(wrong)].filter((x) => x !== right && x >= 0).slice(0, 3)
  const at = Math.min(pos, w.length)
  return [[...w.slice(0, at), right, ...w.slice(at)].map(String), at]
}

const facts = (n: number) => [...Array(10)].map((_, i) => [`${i + 1} × ${n}`, `${(i + 1) * n}`])
const TableOf = ({ n, hi }: { n: number; hi?: number }) => <Table head={['fact', '=', 'fact', '=']} rows={facts(n).slice(0, 5).map((r, i) => [...r, ...facts(n)[i + 5]])} hi={hi} />

export function comicTables(n: number): { table: SlideDef[]; more: SlideDef[]; div: SlideDef[]; md: SlideDef[] } {
  const f = INFO[n]
  const table: SlideDef[] = [
    learn(`t${n}-build`, `The table of ${n}`, [
      ['kai', `${f.one} How many in 3?`, <Groups key="a" g={3} each={n} sprite={f.sprite} size={0.8} />, null, { top: true }],
      ['pip', `Count in ${n}s: ${n}, ${2 * n}, ${3 * n}.`, <NumLine key="b" from={0} to={n * 5} step={n} jumps={[0, 1, 2].map((k) => ({ from: k * n, to: (k + 1) * n, text: `+${n}` }))} />, null, { top: true, left: true }],
      ['bolt', `3 groups of ${n}: 3 × ${n} = *${3 * n}*.`, <Groups key="c" g={3} each={n} label size={0.8} />],
    ], { intro: `Each answer is *${n} more* than the one before.`, payoff: <span>{facts(n).slice(0, 5).map((r) => r[1]).join(', ')} …</span> }),
    learn(`t${n}-trick`, `A trick for × ${n}`, [
      ['jessie', f.trick[0], <Arr key="a" {...f.arr} size={0.6} />, null, { top: true }],
      ['kai', 'No need to count every dot!', <Eq key="b" size={0.8}>{f.trick[1]}</Eq>, null, { left: true }],
      ['pip', `Turn it around: 4 × ${n} is ${n} × 4.`, <Row key="c" gap={0.8}><Arr r={4} c={n} size={0.55} /><Arr r={n} c={4} size={0.55} /></Row>, null, { top: true }],
    ], { intro: 'Build a hard fact from facts you *already know*.' }),
    oops(`t${n}-wo`, 'Groups of, not add', [
      ['bolt', `5 × ${n} = 5 + ${n} = ${5 + n}!`, <Scrawl key="a">{5 + n}</Scrawl>, 'wrong'],
      ['pip', `× means groups of. 5 groups of ${n} = *${5 * n}*.`, <Groups key="b" g={5} each={n} size={0.6} />, 'right', { left: true }],
    ], { intro: `5 × ${n} means *${n} added 5 times*.` }),
    cheat(`t${n}-rem`, `The table of ${n}`, [
      [<TableOf key="a" n={n} />, `1 × ${n} to 10 × ${n}`],
      [<Eq key="b" size={0.6}>{facts(n).map((r) => r[1]).join(' ')}</Eq>, f.pattern],
      [<Eq key="c" size={0.7}>{f.trick[1]}</Eq>, f.trick[0]],
    ], `Say the table of ${n} out loud!`),
    truefalse(`t${n}-tf`, 'Is it true?', [
      [`4 × ${n} = ${4 * n}`, true, `4 groups of ${n} make ${4 * n}.`],
      [`7 × ${n} = ${8 * n}`, false, `${8 * n} is 8 × ${n}. 7 × ${n} = ${7 * n}.`],
      [`${n} × 6 is the same as 6 × ${n}.`, true, 'Turn the array around. Same number of dots.'],
      [`9 × ${n} = ${9 * n + 1}`, false, `10 × ${n} = ${10 * n}, take away ${n}: ${9 * n}.`],
    ]),
    quiz(`t${n}-chk`, [
      [`4 × ${n} = ?`, ...choices(0, 4 * n, [4 + n, 5 * n, 3 * n, 4 * n + 1]), `Count in ${n}s four times.`],
      [`${n} × 6 = ?`, ...choices(2, 6 * n, [5 * n, 7 * n, 6 + n]), `The same as 6 × ${n}.`],
      [`9 × ${n} = ?`, ...choices(0, 9 * n, [10 * n, 8 * n, 9 * n + 1]), `10 × ${n} = ${10 * n}. Take away one ${n}.`],
      [`How many groups of ${n} make ${8 * n}?`, ['6', '7', '8', '9'], 2, `Say the table of ${n} until ${8 * n}.`],
    ]),
  ]

  const s = 4 * n + 1
  const moreLearn =
    learn(`m${n}-more`, `${n} more and ${n} less`, [
      ['kai', `${n} more than ${s}? Jump forward ${n}.`, <NumLine key="a" from={3 * n} to={5 * n + 2} every={n} jumps={[{ from: s, to: s + n, text: `+${n}` }]} marks={[{ v: s + n, text: `${s + n}`, colour: '#2f8a42' }]} />, null, { top: true }],
      ['pip', `${n} less? Jump back ${n}: *${s - n}*.`, <NumLine key="b" from={3 * n} to={5 * n + 2} every={n} jumps={[{ from: s, to: s - n, text: `−${n}`, colour: '#e8423f' }]} marks={[{ v: s - n, text: `${s - n}`, colour: '#e8423f' }]} />, null, { left: true }],
      ['bolt', `Forgot 7 × ${n}? Add ${n} to 6 × ${n}.`, <Eq key="c" size={0.8}>{`${6 * n} + ${n} = ${7 * n}`}</Eq>, null, { top: true }],
    ], { intro: `Neighbours in the table are *${n} apart*.` })
  const more: SlideDef[] = [
    moreLearn,
    oops(`m${n}-wo`, `${n} more, not 1 more`, [
      ['bolt', `${n} more than ${3 * n}? ${3 * n + 1}!`, <Scrawl key="a">{3 * n + 1}</Scrawl>, 'wrong'],
      ['pip', `${n} more is a jump of ${n}: *${4 * n}*.`, <NumLine key="b" from={2 * n} to={5 * n} every={n} jumps={[{ from: 3 * n, to: 4 * n, text: `+${n}` }]} marks={[{ v: 4 * n, text: `${4 * n}`, colour: '#2f8a42' }]} />, 'right', { left: true }],
    ], { intro: `${n} more means *add ${n}*. ${n} less means *take away ${n}*.` }),
    truefalse(`m${n}-tf`, 'Is it true?', [
      [`${n} more than ${5 * n} is ${6 * n}.`, true, `${5 * n} + ${n} = ${6 * n}.`],
      [`${n} less than ${3 * n} is ${4 * n}.`, false, `Less means take away: ${3 * n} − ${n} = ${2 * n}.`],
      [`7 × ${n} is ${n} more than 6 × ${n}.`, true, `One more group of ${n}.`],
      [`${n} less than ${n + 3} is 4.`, false, `${n + 3} − ${n} = 3.`],
    ]),
    quiz(`m${n}-chk`, [
      [`${n} more than ${6 * n + 1} = ?`, ...choices(1, 7 * n + 1, [6 * n + 2, 8 * n + 1, 5 * n + 1]), `Jump forward ${n}.`],
      [`${n} less than ${5 * n + 2} = ?`, ...choices(0, 4 * n + 2, [5 * n + 1, 6 * n + 2, 4 * n]), `Jump back ${n}.`],
      [`5 × ${n} = ${5 * n}. So 6 × ${n} = ?`, ...choices(2, 6 * n, [5 * n + 1, 4 * n, 7 * n]), `Add one more ${n}.`],
    ]),
  ]
  const div: SlideDef[] = [
    learn(`d${n}-div`, `Dividing by ${n}`, [
      ['kai', `${6 * n} ${f.things} in groups of ${n}. How many groups?`, <Groups key="a" g={6} each={n} size={0.6} />, null, { top: true }],
      ['jessie', `Think: what times ${n} makes ${6 * n}?`, <Eq key="b">{`? × ${n} = ${6 * n}`}</Eq>, null, { top: true, left: true }],
      ['pip', `6 × ${n} = ${6 * n}, so the answer is *6*.`, <Eq key="c" size={0.8}>{`${6 * n} ÷ ${n} = 6`}</Eq>],
    ], { intro: `To divide by ${n}, use the *table of ${n}*.`, payoff: <span>{`${6 * n} ÷ ${n} = 6`}</span> }),
    learn(`d${n}-fam`, 'A family of facts', [
      ['bolt', 'One array, four facts.', <Arr key="a" r={3} c={n} size={0.6} />, null, { top: true }],
      ['kai', 'Multiply either way. Divide by either number.', <Col key="b" gap={0.3}><Eq size={0.6}>{`3 × ${n} = ${3 * n}`}</Eq><Eq size={0.6}>{`${n} × 3 = ${3 * n}`}</Eq><Eq size={0.6}>{`${3 * n} ÷ ${n} = 3`}</Eq><Eq size={0.6}>{`${3 * n} ÷ 3 = ${n}`}</Eq></Col>, null, { left: true }],
    ], { intro: '× and ÷ are a *family*: they use the same three numbers.' }),
    oops(`d${n}-wo`, 'The total comes first', [
      ['bolt', `${n} ÷ ${3 * n} = 3`, <Scrawl key="a">{`${n} ÷ ${3 * n}`}</Scrawl>, 'wrong'],
      ['pip', `Start with the total: ${3 * n} ÷ ${n} = *3*.`, <Groups key="b" g={3} each={n} size={0.6} />, 'right', { left: true }],
    ], { intro: 'In division, the *total* is written first.' }),
    match(`d${n}-match`, `Dividing by ${n}`, [
      [`${5 * n} ÷ ${n}`, '5'],
      [`${9 * n} ÷ ${n}`, '9'],
      [`${7 * n} ÷ ${n}`, '7'],
      [`${4 * n} ÷ ${n}`, '4'],
    ], [3, 1, 0, 2], `Which ${n}s-fact makes each total?`, `Say the table of ${n}.`),
    quiz(`d${n}-chk`, [
      [`${5 * n} ÷ ${n} = ?`, ['4', '5', '6', `${5 * n - n}`], 1, `What times ${n} makes ${5 * n}?`],
      [`${7 * n} pencils, shared equally by 7 children. How many each?`, ...choices(0, n, [7, n + 1, n + 2]), `7 × ? = ${7 * n}.`],
      [`${n} less than ${8 * n}?`, ...choices(2, 7 * n, [9 * n, 8 * n - 1, 6 * n]), `Jump back ${n}.`],
    ]),
  ]
  return { table, more, div, md: [moreLearn, ...div] }
}
