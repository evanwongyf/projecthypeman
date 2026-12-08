import type { QuizRow, Scaffolds, TFRow } from './teach-scaffold'

/**
 * Find out more for the times-table slides that teach-comic-tables.tsx builds
 * for each table. They are keyed by slide id alone, because the same slides
 * sit in different decks. The options are worked out the way that file orders
 * them, so each reason lines up with its option.
 */

/** The same order as choices() in teach-comic-tables: right at pos among up to three wrong. */
function opts(pos: number, right: number, wrong: [number, string][], yes: string): string[] {
  const seen = new Set<number>()
  const w = wrong.filter(([x]) => x !== right && x >= 0 && !seen.has(x) && seen.add(x)).slice(0, 3)
  const at = Math.min(pos, w.length)
  return [...w.slice(0, at).map((x) => x[1]), yes, ...w.slice(at).map((x) => x[1])]
}

function one(n: number): Scaffolds {
  const q = (steps: string[], why: string[], find?: string): QuizRow => (find ? [steps, why, find] : [steps, why])
  const t = (steps: string[], fix?: string): TFRow => (fix ? [steps, fix] : [steps])
  const upTo = (k: number) => Array.from({ length: k }, (_, i) => (i + 1) * n).join(', ')
  return {
    [`t${n}-tf`]: [
      t([`Count in ${n}s: ${upTo(4)}`, `4 × ${n} = *${4 * n}* || 4 groups of ${n}`]),
      t([`Count in ${n}s: ${upTo(7)}`, `7 × ${n} = *${7 * n}* || 7 groups of ${n}`, `8 × ${n} = ${8 * n} || ${8 * n} is one group too many`], `7 × ${n} = *${7 * n}*`),
      t([`${n} × 6 = 6 × ${n} || turn the array around: the dots do not change`, `= *${6 * n}*`]),
      t([`10 × ${n} = ${10 * n}`, `9 × ${n} = ${10 * n} − ${n} || one group of ${n} less than 10 × ${n}`, `= *${9 * n}*`], `9 × ${n} = *${9 * n}*`),
    ],
    [`t${n}-chk`]: [
      q([`Count in ${n}s: ${upTo(4)}`, `4 × ${n} = *${4 * n}* || 4 groups of ${n}`], opts(0, 4 * n, [[4 + n, `${4 + n} adds 4 and ${n}. × means groups of.`], [5 * n, `${5 * n} is 5 × ${n}: one group too many.`], [3 * n, `${3 * n} is 3 × ${n}: one group too few.`], [4 * n + 1, `${4 * n + 1} is 1 too many. Count in ${n}s again.`]], `4 groups of ${n} make ${4 * n}.`), `The answer to 4 × ${n}.`),
      q([`Count in ${n}s: ${upTo(6)}`, `${n} × 6 = 6 × ${n} || the order of multiplying does not matter`, `= *${6 * n}*`], opts(2, 6 * n, [[5 * n, `${5 * n} is 5 × ${n}: one group too few.`], [7 * n, `${7 * n} is 7 × ${n}: one group too many.`], [6 + n, `${6 + n} adds 6 and ${n}. × means groups of.`]], `${n} × 6 = 6 × ${n} = ${6 * n}.`), `The answer to ${n} × 6.`),
      q([`10 × ${n} = ${10 * n}`, `9 × ${n} = ${10 * n} − ${n} || one group of ${n} less than 10 × ${n}`, `= *${9 * n}*`], opts(0, 9 * n, [[10 * n, `${10 * n} is 10 × ${n}. Take away one group of ${n}.`], [8 * n, `${8 * n} is 8 × ${n}: one group too few.`], [9 * n + 1, `${9 * n + 1} is 1 too many. Check the subtraction.`]], `${10 * n} − ${n} = ${9 * n}.`), `The answer to 9 × ${n}.`),
      q([`Count in ${n}s: ${upTo(8)}`, `8 × ${n} = ${8 * n} || ${8 * n} is the 8th number`, `*8* groups of ${n} make ${8 * n}.`], [`6 groups of ${n} make ${6 * n}.`, `7 groups of ${n} make ${7 * n}.`, `8 × ${n} = ${8 * n}.`, `9 groups of ${n} make ${9 * n}.`], `How many groups of ${n} make ${8 * n}.`),
    ],
    [`m${n}-tf`]: [
      t([`${5 * n} + ${n} = *${6 * n}* || ${n} more means add ${n}`]),
      t([`${3 * n} − ${n} = *${2 * n}* || ${n} less means take away ${n}`, `${3 * n} + ${n} = ${4 * n} || ${4 * n} is ${n} more, not ${n} less`], `${n} less than ${3 * n} is *${2 * n}*.`),
      t([`6 × ${n} = ${6 * n}`, `7 × ${n} = ${6 * n} + ${n} || one more group of ${n}`, `= *${7 * n}*`]),
      t([`${n + 3} − ${n} = *3* || ${n} less means take away ${n}`], `${n} less than ${n + 3} is *3*.`),
    ],
    [`m${n}-chk`]: [
      q([`${6 * n + 1} + ${n} = *${7 * n + 1}* || ${n} more means add ${n}`], opts(1, 7 * n + 1, [[6 * n + 2, `${6 * n + 2} is only 1 more.`], [8 * n + 1, `${8 * n + 1} is ${2 * n} more: two jumps of ${n}.`], [5 * n + 1, `${5 * n + 1} is ${n} *less*, not ${n} more.`]], `${6 * n + 1} + ${n} = ${7 * n + 1}.`), `The number ${n} more than ${6 * n + 1}.`),
      q([`${5 * n + 2} − ${n} = *${4 * n + 2}* || ${n} less means take away ${n}`], opts(0, 4 * n + 2, [[5 * n + 1, `${5 * n + 1} is only 1 less.`], [6 * n + 2, `${6 * n + 2} is ${n} *more*, not ${n} less.`], [4 * n, `${4 * n} takes away ${n + 2}, not ${n}.`]], `${5 * n + 2} − ${n} = ${4 * n + 2}.`), `The number ${n} less than ${5 * n + 2}.`),
      q([`5 × ${n} = ${5 * n}`, `6 × ${n} = ${5 * n} + ${n} || one more group of ${n}`, `= *${6 * n}*`], opts(2, 6 * n, [[5 * n + 1, `${5 * n + 1} adds 1, not one group of ${n}.`], [4 * n, `${4 * n} is 4 × ${n}: a group was taken away.`], [7 * n, `${7 * n} is 7 × ${n}: two groups were added.`]], `${5 * n} + ${n} = ${6 * n}.`), `The answer to 6 × ${n}.`),
    ],
    [`d${n}-match`]: [`how: For each total, ask: what times ${n} makes it?`, `5 × ${n} = ${5 * n}, so ${5 * n} ÷ ${n} = *5*.`, `9 × ${n} = ${9 * n}, so ${9 * n} ÷ ${n} = *9*.`, `7 × ${n} = ${7 * n}, so ${7 * n} ÷ ${n} = *7*.`, `4 × ${n} = ${4 * n}, so ${4 * n} ÷ ${n} = *4*.`],
    [`d${n}-chk`]: [
      q([`5 × ${n} = ${5 * n} || what times ${n} makes ${5 * n}?`, `${5 * n} ÷ ${n} = *5*`], [`4 is too few. Check: 4 × ${n} = ${4 * n}, not ${5 * n}.`, `5 × ${n} = ${5 * n}.`, `6 is too many. Check: 6 × ${n} = ${6 * n}, not ${5 * n}.`, `${4 * n} takes ${n} away. ÷ asks how many groups of ${n}.`], `How many ${n}s make ${5 * n}.`),
      q([`7 × ${n} = ${7 * n} || 7 times what makes ${7 * n}?`, `${7 * n} ÷ 7 = *${n}* || share equally among 7 children`], opts(0, n, [[7, '7 is the number of children.'], [n + 1, `${n + 1} is too many. Check: 7 × ${n + 1} = ${7 * (n + 1)}.`], [n + 2, `${n + 2} is too many. Check: 7 × ${n + 2} = ${7 * (n + 2)}.`]], `7 × ${n} = ${7 * n}.`), 'How many pencils each child gets.'),
      q([`${8 * n} − ${n} = *${7 * n}* || ${n} less means take away ${n}`], opts(2, 7 * n, [[9 * n, `${9 * n} is ${n} *more*, not ${n} less.`], [8 * n - 1, `${8 * n - 1} is only 1 less.`], [6 * n, `${6 * n} is ${2 * n} less: two jumps of ${n}.`]], `${8 * n} − ${n} = ${7 * n}.`), `The number ${n} less than ${8 * n}.`),
    ],
  }
}

export const SC_TABLES: Scaffolds = Object.assign({}, ...[2, 3, 4, 5, 6, 7, 8, 9, 10].map(one))
