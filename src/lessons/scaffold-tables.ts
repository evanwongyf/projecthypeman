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
  return {
    [`t${n}-tf`]: [
      t([`4 × ${n} means 4 groups of ${n}.`, `Count in ${n}s: ${[1, 2, 3, 4].map((k) => k * n).join(', ')}.`, `4 × ${n} = ${4 * n}. True.`]),
      t([`Count in ${n}s to the 7th: ${[1, 2, 3, 4, 5, 6, 7].map((k) => k * n).join(', ')}.`, `7 × ${n} = *${7 * n}*.`, `${8 * n} is one group more: 8 × ${n}.`], `7 × ${n} = *${7 * n}*`),
      t([`${n} × 6 is ${n} rows of 6. 6 × ${n} is 6 rows of ${n}.`, 'Turn the array around: the dots do not change.', `Both are ${6 * n}. True.`]),
      t([`10 × ${n} = ${10 * n}.`, `9 × ${n} is one ${n} less: ${10 * n} − ${n} = ${9 * n}.`, `So 9 × ${n} = ${9 * n}, not ${9 * n + 1}.`], `9 × ${n} = *${9 * n}*`),
    ],
    [`t${n}-chk`]: [
      q([`4 × ${n} means 4 groups of ${n}.`, `Count in ${n}s four times: ${[1, 2, 3, 4].map((k) => k * n).join(', ')}.`, `4 × ${n} = *${4 * n}*.`], opts(0, 4 * n, [[4 + n, `That adds 4 and ${n}. × means groups of.`], [5 * n, `That is 5 × ${n}: one group too many.`], [3 * n, `That is 3 × ${n}: one group too few.`], [4 * n + 1, `1 too many. Count in ${n}s again.`]], `Yes! 4 groups of ${n} make ${4 * n}.`), `The answer to 4 × ${n}.`),
      q([`${n} × 6 is the same as 6 × ${n}.`, `Count in ${n}s six times.`, `6 × ${n} = *${6 * n}*.`], opts(2, 6 * n, [[5 * n, `That is 5 × ${n}: one group too few.`], [7 * n, `That is 7 × ${n}: one group too many.`], [6 + n, `That adds 6 and ${n}. × means groups of.`]], `Yes! ${n} × 6 = 6 × ${n} = ${6 * n}.`), `The answer to ${n} × 6.`),
      q([`Start from 10 × ${n} = ${10 * n}.`, `9 groups is one group less: take away ${n}.`, `${10 * n} − ${n} = *${9 * n}*.`], opts(0, 9 * n, [[10 * n, `That is 10 × ${n}. Take away one ${n}.`], [8 * n, `That is 8 × ${n}: one group too few.`], [9 * n + 1, '1 too many. Check the subtraction.']], `Yes! ${10 * n} − ${n} = ${9 * n}.`), `The answer to 9 × ${n}.`),
      q([`Say the table of ${n}: ${[1, 2, 3, 4, 5, 6, 7, 8].map((k) => k * n).join(', ')}.`, `${8 * n} is the 8th one.`, `So *8* groups of ${n} make ${8 * n}.`], [`6 groups make ${6 * n}.`, `7 groups make ${7 * n}.`, `Yes! 8 × ${n} = ${8 * n}.`, `9 groups make ${9 * n}.`], `How many groups of ${n} make ${8 * n}.`),
    ],
    [`m${n}-tf`]: [
      t([`${n} more means add ${n}.`, `${5 * n} + ${n} = ${6 * n}.`, 'True.']),
      t([`${n} less means *take away* ${n}.`, `${3 * n} − ${n} = ${2 * n}.`, `${4 * n} would be ${n} more.`], `${n} less than ${3 * n} is *${2 * n}*.`),
      t([`6 × ${n} is 6 groups of ${n}.`, `7 × ${n} is one more group of ${n}.`, `So it is ${n} more. True.`]),
      t([`${n} less means take away ${n}.`, `${n + 3} − ${n} = 3.`, 'So the answer is 3, not 4.'], `${n} less than ${n + 3} is *3*.`),
    ],
    [`m${n}-chk`]: [
      q([`${n} more means jump forward ${n}.`, `${6 * n + 1} + ${n} = ${7 * n + 1}.`, `The answer is *${7 * n + 1}*.`], opts(1, 7 * n + 1, [[6 * n + 2, 'That is only 1 more.'], [8 * n + 1, `That is ${2 * n} more: two jumps.`], [5 * n + 1, `That is ${n} *less*.`]], `Yes! ${6 * n + 1} + ${n} = ${7 * n + 1}.`), `The number ${n} more than ${6 * n + 1}.`),
      q([`${n} less means jump back ${n}.`, `${5 * n + 2} − ${n} = ${4 * n + 2}.`, `The answer is *${4 * n + 2}*.`], opts(0, 4 * n + 2, [[5 * n + 1, 'That is only 1 less.'], [6 * n + 2, `That is ${n} *more*.`], [4 * n, `That is ${n + 2} less. Keep the ones digit.`]], `Yes! ${5 * n + 2} − ${n} = ${4 * n + 2}.`), `The number ${n} less than ${5 * n + 2}.`),
      q([`6 × ${n} is one more group than 5 × ${n}.`, `Add one ${n}: ${5 * n} + ${n}.`, `6 × ${n} = *${6 * n}*.`], opts(2, 6 * n, [[5 * n + 1, `That adds 1, not one group of ${n}.`], [4 * n, `That is 4 × ${n}: a group was taken away.`], [7 * n, `That is 7 × ${n}: two groups were added.`]], `Yes! ${5 * n} + ${n} = ${6 * n}.`), `The answer to 6 × ${n}.`),
    ],
    [`d${n}-match`]: [`how: For each total, ask: what times ${n} makes it?`, `5 × ${n} = ${5 * n}, so ${5 * n} ÷ ${n} = *5*.`, `9 × ${n} = ${9 * n}, so ${9 * n} ÷ ${n} = *9*.`, `7 × ${n} = ${7 * n}, so ${7 * n} ÷ ${n} = *7*.`, `4 × ${n} = ${4 * n}, so ${4 * n} ÷ ${n} = *4*.`],
    [`d${n}-chk`]: [
      q([`Think: what times ${n} makes ${5 * n}?`, `5 × ${n} = ${5 * n}.`, `So ${5 * n} ÷ ${n} = *5*.`], [`4 × ${n} = ${4 * n}, not ${5 * n}.`, `Yes! 5 × ${n} = ${5 * n}.`, `6 × ${n} = ${6 * n}, not ${5 * n}.`, `${5 * n - n} takes ${n} away. ÷ asks how many groups.`], `How many ${n}s make ${5 * n}.`),
      q([`Share ${7 * n} equally among 7.`, `Think: 7 × ? = ${7 * n}. 7 × ${n} = ${7 * n}.`, `Each child gets *${n}*.`], opts(0, n, [[7, '7 is the number of children.'], [n + 1, `7 × ${n + 1} = ${7 * (n + 1)}: too many.`], [n + 2, `7 × ${n + 2} = ${7 * (n + 2)}: too many.`]], `Yes! 7 × ${n} = ${7 * n}.`), 'How many pencils each child gets.'),
      q([`${n} less means jump back ${n}.`, `${8 * n} − ${n} = ${7 * n}.`, `The answer is *${7 * n}*.`], opts(2, 7 * n, [[9 * n, `That is ${n} *more*.`], [8 * n - 1, 'That is only 1 less.'], [6 * n, `That is ${2 * n} less: two jumps.`]], `Yes! ${8 * n} − ${n} = ${7 * n}.`), `The number ${n} less than ${8 * n}.`),
    ],
  }
}

export const SC_TABLES: Scaffolds = Object.assign({}, ...[2, 3, 4, 5, 6, 7, 8, 9, 10].map(one))
