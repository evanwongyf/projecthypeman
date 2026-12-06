import type { SlideDef } from './decks'
import { Cap, Col, Eq, Row, chk, ex, rem, wk, wo } from './teach'
import { Arr, Groups, NLine, Table } from './teach-vis'
import type { ReactNode } from 'react'

/**
 * Teaching slides for a multiplication table, shared by P2 (2, 3, 4, 5, 10)
 * and P3 (6, 7, 8, 9): the table itself, n more and n less, and multiplying
 * and dividing by n.
 */

type TableInfo = { thing: string; many: string; things: string; pattern: string; trick: [string, string]; known: string }

const INFO: Record<number, TableInfo> = {
  2: { thing: 'pair of socks', many: 'pairs of socks', things: 'socks', pattern: 'Every answer is *even*: it ends in 0, 2, 4, 6 or 8.', trick: ['×2 is double', '7 × 2 is double 7 = 14'], known: '' },
  3: { thing: 'tricycle', many: 'tricycles', things: 'wheels', pattern: 'The digits of each answer add up to 3, 6 or 9: 12 → 1 + 2 = 3, 27 → 2 + 7 = 9.', trick: ['×3 is double and one more group', '6 × 3 = (6 × 2) + 6 = 12 + 6 = 18'], known: '2' },
  4: { thing: 'chair', many: 'chairs', things: 'legs', pattern: 'Every answer is even. The ones digits repeat 4, 8, 2, 6, 0.', trick: ['×4 is double, then double again', '7 × 4: 7 × 2 = 14, 14 × 2 = 28'], known: '2' },
  5: { thing: 'hand', many: 'hands', things: 'fingers', pattern: 'Answers end in *5 or 0*, in turn: 5, 10, 15, 20 …', trick: ['×5 is half of ×10', '8 × 5 is half of 80 = 40'], known: '10' },
  6: { thing: 'egg box', many: 'egg boxes', things: 'eggs', pattern: 'Every answer is even. 6 × an even number ends in the same digit: 6 × 4 = 24, 6 × 6 = 36, 6 × 8 = 48.', trick: ['×6 is ×5 and one more group', '7 × 6 = (7 × 5) + 7 = 35 + 7 = 42'], known: '5' },
  7: { thing: 'week', many: 'weeks', things: 'days', pattern: 'The ones digits run 7, 4, 1, 8, 5, 2, 9, 6, 3, 0: every digit once.', trick: ['×7 is ×5 and ×2 together', '8 × 7 = (8 × 5) + (8 × 2) = 40 + 16 = 56'], known: '5 and 2' },
  8: { thing: 'octopus', many: 'octopuses', things: 'arms', pattern: 'The ones digits go down by 2: 8, 6, 4, 2, 0, 8, 6, 4, 2, 0.', trick: ['×8 is double, double, double', '6 × 8: 6 → 12 → 24 → 48'], known: '4' },
  9: { thing: 'row of seats', many: 'rows', things: 'seats', pattern: 'The digits of each answer add up to 9: 18, 27, 36, 45 …; the tens digit is one less than the number multiplied.', trick: ['×9 is ×10 take away one group', '7 × 9 = 70 − 7 = 63'], known: '10' },
  10: { thing: 'box of crayons', many: 'boxes', things: 'crayons', pattern: 'Every answer ends in *0*: it is the number with a 0 written after it.', trick: ['×10 moves every digit one place left', '6 × 10 = 60: 6 ones become 6 tens'], known: '' },
}

const facts = (n: number) => [...Array(10)].map((_, i) => [`${i + 1} × ${n}`, `${(i + 1) * n}`])

export function tableTeach(n: number): { table: SlideDef[]; more: SlideDef[]; md: SlideDef[] } {
  const f = INFO[n]
  const table: SlideDef[] = [
    ex(`t${n}-build`, `Building the table of ${n}`, [
      [`One ${f.thing} has ${n} ${f.things}. How many ${f.things} do 1, 2, 3 … ${f.many} have?`, <Groups key="a" g={3} each={n} />],
      [`Count in ${n}s: ${[1, 2, 3, 4, 5].map((k) => k * n).join(', ')} …`, <NLine key="b" from={0} to={n * 5} step={n} jumps={[0, 1, 2, 3, 4].map((k) => ({ from: k * n, to: (k + 1) * n, text: `+${n}` }))} />],
      [`Each fact says *how many groups × how many in each*. 3 groups of ${n}: 3 × ${n} = ${3 * n}.`, <Groups key="c" g={3} each={n} label />],
      [`Each answer is *${n} more* than the one before: ${n} × 4 = ${4 * n}, so ${n} × 5 = ${4 * n} + ${n} = ${5 * n}.`, <Table key="d" head={['fact', 'answer']} rows={facts(n).slice(0, 5)} />],
      [`The whole table, from 1 × ${n} to 10 × ${n}.`, <Table key="e" head={['fact', 'answer', 'fact', 'answer']} rows={facts(n).slice(0, 5).map((r, i) => [...r, ...facts(n)[i + 5]])} />],
    ]),
    ex(`t${n}-pattern`, `Patterns and tricks in the table of ${n}`, [
      [f.pattern, <Eq key="a">{facts(n).map((r) => r[1]).join(', ')}</Eq>],
      [`*${f.trick[0]}*: ${f.trick[1]}.`, <Eq key="b">{f.trick[1]}</Eq>],
      [`*Turn it around*: 4 × ${n} is the same as ${n} × 4. An array shows why: turn it and the number of dots stays the same.`, <Row key="c"><Arr r={4} c={n} size={0.8} /><Arr r={n} c={4} size={0.8} /></Row>],
      ...(f.known ? ([[`Use facts you know: the table of ${f.known} helps you find the table of ${n}.`, <Eq key="d">{f.trick[1]}</Eq>]] as [string, ReactNode][]) : []),
    ]),
    wk(`t${n}-wk`, `Using the table of ${n}`, `Each ${f.thing} has ${n} ${f.things}. How many ${f.things} are there in 7 ${f.many}?`, [
      [`7 groups of ${n}`, 'Each one is a group.', <Groups key="a" g={7} each={n} size={0.75} />],
      [`7 × ${n} = ${7 * n}`, `Say the table: … 6 × ${n} = ${6 * n}, 7 × ${n} = ${7 * n}.`],
    ], `There are ${7 * n} ${f.things}.`),
    wo(`t${n}-wo`, 'Groups first, then how many in each', [`5 × ${n}: 5 + ${n} = ${5 + n}`, <Eq key="w">{`5 + ${n}`}</Eq>], [`5 × ${n}: 5 groups of ${n} = ${5 * n}`, <Groups key="r" g={5} each={n} size={0.6} />], `× means groups of. 5 × ${n} is ${n} added 5 times, not 5 and ${n} added together.`),
    rem(`t${n}-rem`, `The table of ${n}`, [
      ['count on', `Each answer is ${n} more than the one before.`],
      ['pattern', f.pattern],
      ['trick', `${f.trick[0]}.`],
    ]),
    chk(`t${n}-chk`, [
      [`4 × ${n} = ?`, `${4 * n}`],
      [`${n} × 6 = ?`, `${6 * n}`, `The same as 6 × ${n}.`],
      [`9 × ${n} = ?`, `${9 * n}`, `10 × ${n} = ${10 * n}, take away one ${n}: ${9 * n}.`],
      [`How many groups of ${n} make ${8 * n}?`, '8', `8 × ${n} = ${8 * n}.`],
    ]),
  ]

  const more: SlideDef[] = [
    ex(`m${n}-what`, `${n} more and ${n} less`, [
      [`*${n} more* than a number: add ${n}. ${n} more than ${4 * n + 1} is ${5 * n + 1}.`, <NLine key="a" from={4 * n - n} to={5 * n + n + 2} step={1} every={n} jumps={[{ from: 4 * n + 1, to: 5 * n + 1, text: `+${n}` }]} />],
      [`*${n} less* than a number: take away ${n}. ${n} less than ${4 * n + 1} is ${3 * n + 1}.`, <NLine key="b" from={2 * n} to={5 * n + 2} step={1} every={n} jumps={[{ from: 4 * n + 1, to: 3 * n + 1, text: `−${n}` }]} />],
      [`In the table of ${n}, each answer is ${n} more than the one before. ${n} more than 6 × ${n} is 7 × ${n}.`, <Eq key="c">{`${6 * n} + ${n} = ${7 * n}`}</Eq>],
      [`So if you forget 7 × ${n}, start from a fact you know and add or take away ${n}.`, <Eq key="d">{`5 × ${n} = ${5 * n} → 6 × ${n} = ${6 * n} → 7 × ${n} = ${7 * n}`}</Eq>],
    ]),
    chk(`m${n}-chk`, [
      [`What is ${n} more than ${3 * n}?`, `${4 * n}`],
      [`What is ${n} less than ${8 * n}?`, `${7 * n}`],
      [`10 × ${n} = ${10 * n}. What is 9 × ${n}?`, `${9 * n}`, `${n} less than ${10 * n}.`],
    ]),
  ]

  const md: SlideDef[] = [
    ex(`d${n}-what`, `Multiplying and dividing by ${n}`, [
      [`${6 * n} ${f.things} are put into groups of ${n}. How many groups? ${6 * n} ÷ ${n} = ?`, <Groups key="a" g={6} each={n} size={0.75} />],
      [`Think of the table: what times ${n} makes ${6 * n}? 6 × ${n} = ${6 * n}. So ${6 * n} ÷ ${n} = *6*.`, <Eq key="b">{`6 × ${n} = ${6 * n} → ${6 * n} ÷ ${n} = 6`}</Eq>],
      [`Multiplication and division are a *family of facts*: 6 × ${n}, ${n} × 6, ${6 * n} ÷ ${n} and ${6 * n} ÷ 6.`, <Table key="c" head={['×', '÷']} rows={[[`6 × ${n} = ${6 * n}`, `${6 * n} ÷ ${n} = 6`], [`${n} × 6 = ${6 * n}`, `${6 * n} ÷ 6 = ${n}`]]} />],
      [`Sharing works the same: ${6 * n} shared equally among ${n} people gives 6 each.`, <Groups key="d" g={n} each={6} size={0.6} />],
    ]),
    wk(`d${n}-wk`, 'A division story', `${n * 4} ${f.things} are shared equally. Each group gets ${n}. How many groups are there?`, [
      [`${n * 4} ÷ ${n} = ?`, 'We know the size of each group: grouping.'],
      [`4 × ${n} = ${4 * n}`, `Say the table of ${n} until you reach ${4 * n}.`],
      [`${n * 4} ÷ ${n} = 4`, 'Check: 4 groups of ' + n + ' is ' + 4 * n + '.'],
    ], 'There are 4 groups.'),
    wk(`d${n}-wk2`, 'A multiplication story', `A packet holds ${n} stickers. Kavya buys 8 packets. How many stickers does she get?`, [
      [`8 × ${n} = ?`, '8 groups of ' + n + '.'],
      [`8 × ${n} = ${8 * n}`, f.trick[0] + '.'],
    ], `She gets ${8 * n} stickers.`),
    wo(`d${n}-wo`, 'Division starts with the total', [`${n} ÷ ${3 * n}`, <Eq key="w">{`${n} ÷ ${3 * n}`}</Eq>], [`${3 * n} ÷ ${n} = 3`, <Eq key="r">{`${3 * n} ÷ ${n} = 3`}</Eq>], 'In division, the total (the biggest number) comes first. We divide the total into groups.'),
    rem(`d${n}-rem`, `× and ÷ by ${n}`, [
      ['use the table', `To divide by ${n}, find which ${n}s-fact gives the total.`],
      ['family of facts', `a × ${n} = b, ${n} × a = b, b ÷ ${n} = a, b ÷ a = ${n}`],
      ['check', 'Multiply the answer back to get the total.'],
    ]),
    chk(`d${n}-chk`, [
      [`${5 * n} ÷ ${n} = ?`, '5'],
      [`${9 * n} ÷ ${n} = ?`, '9'],
      [`${n * 7} pencils are shared equally among 7 children. How many each?`, `${n}`, `${7 * n} ÷ 7 = ${n}.`],
      [`Write the family of facts for 3, ${n} and ${3 * n}.`, `3 × ${n} = ${3 * n}, ${n} × 3 = ${3 * n}, ${3 * n} ÷ 3 = ${n}, ${3 * n} ÷ ${n} = 3`],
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
