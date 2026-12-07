/**
 * The working behind the hands-on activities, from each activity's own
 * numbers, for Find out more. Every line is "working || reason": the
 * walk-through shows the reason beside the working, in brackets.
 */

const WHOLE = ['ones', 'tens', 'hundreds', 'thousands', 'ten thousands', 'hundred thousands', 'millions']
const DEC = ['tenths', 'hundredths', 'thousandths']
const MONEY = ['1¢', '10¢', '$1', '$10', '$100', '$1000', '$10 000']

/** Place names from the right for a number with dp decimal places (or money in cents). */
export function placeNames(dp = 0, money = false): string[] {
  if (money) return MONEY
  return [...DEC.slice(0, dp).reverse(), ...WHOLE]
}

const digit = (n: number, i: number) => Math.floor(n / 10 ** i) % 10
const len = (n: number) => String(Math.abs(n)).length

/** Seven ones → "ones"; for money "1¢ coins". */
const unit = (name: string, money: boolean) => (money ? `${name} place` : name)

/**
 * Column addition or subtraction, place by place from the right, with
 * carrying and renaming. A and B are whole numbers: for decimals, scaled by
 * 10^dp; for money, in cents. fmt writes a scaled number back out.
 */
export function columnWork(A: number, B: number, op: '+' | '-', { dp = 0, money = false, fmt = String }: { dp?: number; money?: boolean; fmt?: (n: number) => string } = {}) {
  const names = placeNames(dp, money)
  const R = op === '+' ? A + B : A - B
  const cols = Math.max(len(A), len(B), len(R), money ? 3 : dp + 1)
  const sign = op === '+' ? '+' : '−'
  const lines = [`${fmt(A)} ${sign} ${fmt(B)} || ${dp || money ? 'line up the decimal points' : 'line up the digits by place'}: ones under ones`]
  let carry = 0
  for (let i = 0; i < cols; i++) {
    const a = digit(A, i)
    const b = digit(B, i)
    const name = unit(names[i] ?? `place ${i + 1}`, money)
    const next = names[i + 1] ?? 'next place'
    if (i >= len(A) && i >= len(B) && !carry && i >= (money ? 3 : dp + 1)) break
    if (op === '+') {
      const s = a + b + carry
      const sum = `${a} + ${b}${carry ? ' + 1' : ''} = ${s}`
      lines.push(`${sum} || ${name}: ${s >= 10 ? `write ${s % 10}, carry 1 to the ${next}` : `write ${s}`}`)
      carry = s >= 10 ? 1 : 0
    } else {
      const top = a - carry
      if (top < b) {
        lines.push(`${top + 10} − ${b} = ${top + 10 - b} || ${name}: ${top} is less than ${b}, so rename 1 of the ${next} as 10 ${names[i] ?? ''}`)
        carry = 1
      } else {
        lines.push(`${top} − ${b} = ${top - b} || ${name}${carry ? `: ${a} became ${top} after renaming` : ''}`)
        carry = 0
      }
    }
  }
  if (op === '+' && carry) lines.push(`1 || the carried 1 is the ${names[cols] ?? 'next place'} digit`)
  lines.push(`${fmt(A)} ${sign} ${fmt(B)} = *${fmt(R)}* || read the answer row from the left`)
  const check = op === '+' ? [`${fmt(R)} − ${fmt(B)} = ${fmt(A)} || take one number away from the total: you get the other`] : [`${fmt(R)} + ${fmt(B)} = ${fmt(A)} || add back what was taken away: you get the first number`]
  return { lines, answer: fmt(R), check }
}

/** Short multiplication: a whole number × a 1-digit or 2-digit number, place by place. */
export function mulWork(a: number, b: number) {
  const names = WHOLE
  const row = (m: number) => {
    const lines: string[] = []
    let carry = 0
    for (let i = 0; i < len(a); i++) {
      const d = digit(a, i)
      const v = d * m + carry
      lines.push(`${d} × ${m}${carry ? ` + ${carry}` : ''} = ${v} || ${names[i]}: ${i === len(a) - 1 ? `write ${v}` : v >= 10 ? `write ${v % 10}, carry ${Math.floor(v / 10)}` : `write ${v}`}`)
      carry = Math.floor(v / 10)
    }
    return lines
  }
  if (b < 10) {
    return {
      lines: [`${a} × ${b} || multiply each digit by ${b}, starting with the ones`, ...row(b), `${a} × ${b} = *${a * b}*`],
      answer: String(a * b),
      check: [`${a * b} ÷ ${b} = ${a} || divide by one factor: you get the other`, `about ${Math.round(a / 10 ** (len(a) - 1)) * 10 ** (len(a) - 1)} × ${b} = ${Math.round(a / 10 ** (len(a) - 1)) * 10 ** (len(a) - 1) * b} || estimate: the answer should be close`],
    }
  }
  const o = b % 10
  const t = Math.floor(b / 10)
  return {
    lines: [
      `${a} × ${b} = ${a} × ${o} + ${a} × ${t * 10} || split ${b} into ${t * 10} and ${o}`,
      `${a} × ${o} = ${a * o} || first row: multiply by the ones`,
      `${a} × ${t * 10} = ${a * t * 10} || second row: write a 0 in the ones, then multiply by ${t}`,
      `${a * o} + ${a * t * 10} = *${a * b}* || add the two rows`,
    ],
    answer: String(a * b),
    check: [`${a * b} ÷ ${b} = ${a} || divide by one factor: you get the other`],
  }
}

/** Long division, digit by digit from the left: divide, multiply, subtract, bring down. */
export function divWork(n: number, d: number) {
  const digits = String(n).split('').map(Number)
  const names = WHOLE.slice(0, digits.length).reverse()
  const lines = [`${n} ÷ ${d} || start with the biggest place on the left`]
  let rem = 0
  let q = ''
  digits.forEach((g, i) => {
    const cur = rem * 10 + g
    const k = Math.floor(cur / d)
    const place = names[i]
    if (k === 0 && !q) lines.push(`${cur} ÷ ${d} → 0 || ${place}: ${cur} is less than ${d}, so take it with the next digit`)
    else lines.push(`${cur} ÷ ${d} = ${k} r ${cur - k * d} || ${place}: ${k} × ${d} = ${k * d}, ${cur} − ${k * d} = ${cur - k * d}${i < digits.length - 1 ? ', bring down the next digit' : ''}`)
    if (k || q) q += String(k)
    rem = cur - k * d
  })
  const Q = q || '0'
  const answer = rem ? `${Q} R ${rem}` : Q
  lines.push(`${n} ÷ ${d} = *${answer}* || ${rem ? `the remainder ${rem} is less than ${d}` : 'nothing left over'}`)
  return { lines, answer, check: [`${Q} × ${d}${rem ? ` + ${rem}` : ''} = ${n} || quotient × divisor${rem ? ' + remainder' : ''} gives the number back`] }
}

/** Dividing a decimal by a whole number: divide each place from the left, renaming what is left into the next place. */
export function decDivWork(a: string, b: number, round?: number) {
  const [ip, fp = ''] = a.split('.')
  const digits = [...ip.split('').map((c, i) => ({ d: Number(c), e: ip.length - 1 - i })), ...fp.split('').map((c, i) => ({ d: Number(c), e: -1 - i }))]
  const name = (e: number) => (e >= 0 ? WHOLE[e] : DEC[-e - 1] ?? `10^${e}`)
  const maxDp = round !== undefined ? round + 1 : 3
  const lines = [`${a} ÷ ${b} || divide place by place from the left, keeping the decimal point in line`]
  let rem = 0
  let q = ''
  for (let at = 0; at < 14; at++) {
    if (at >= digits.length) {
      const e = digits[digits.length - 1].e - 1
      if (rem === 0 || -e > maxDp) break
      digits.push({ d: 0, e })
      lines.push(`0 || write a 0 in the ${name(e)} place so we can go on`)
    }
    const { d, e } = digits[at]
    const cur = rem * 10 + d
    const k = Math.floor(cur / b)
    lines.push(`${cur} ${name(e)} ÷ ${b} = ${k}${cur - k * b ? ` r ${cur - k * b}` : ''} || ${rem ? `${rem} ${name(e + 1)} renamed as ${rem * 10} ${name(e)}, plus ${d}; ` : ''}${k} in the ${name(e)} place`)
    q += String(k) + (e === 0 && digits.some((x) => x.e < 0) ? '.' : '')
    rem = cur - k * b
  }
  const exact = Number(q.replace(/^0+(?=\d)/, ''))
  const answer = round !== undefined ? exact.toFixed(round) : String(exact)
  if (round !== undefined) lines.push(`${exact} ≈ *${answer}* || round to ${round} decimal place${round === 1 ? '' : 's'}: look at the next digit`)
  else lines.push(`${a} ÷ ${b} = *${answer}*`)
  return { lines, answer, check: [`${answer} × ${b} ${round !== undefined ? '≈' : '='} ${a} || multiply back`] }
}

/** Ordering numbers: compare place by place from the left. */
export function orderWork(nums: number[], begin: 'smallest' | 'greatest', labels?: string[]) {
  const name = (n: number) => (labels ? `${labels[nums.indexOf(n)]} (${n})` : String(n))
  const sorted = [...nums].sort((x, y) => (begin === 'smallest' ? x - y : y - x))
  const most = Math.max(...nums.map(len))
  const lines = [`${nums.map(name).join(', ')} || the numbers to order`]
  if (most > 1 && nums.some((n) => len(n) !== most)) lines.push(`More digits = bigger || ${nums.filter((n) => len(n) === most).join(', ')} ${nums.filter((n) => len(n) === most).length === 1 ? 'has' : 'have'} the most digits`)
  if (most > 1) lines.push(`Compare the ${WHOLE[most - 1]} first || ${nums.map((n) => `${n}: ${digit(n, most - 1)}`).join(', ')}`)
  lines.push(`Greatest: *${name(Math.max(...nums))}* || Smallest: *${name(Math.min(...nums))}*`)
  lines.push(`${sorted.map(name).join(begin === 'smallest' ? ' < ' : ' > ')} || begin with the ${begin}`)
  return { lines, answer: sorted.map(name).join(', '), check: [`Read the order back || each number is ${begin === 'smallest' ? 'bigger' : 'smaller'} than the one before`] }
}

/** A number pattern with gaps: find the step, then fill each gap. */
export function seqWork(seq: number[], hidden: number[]) {
  const known = seq.map((v, i) => (hidden.includes(i) ? null : { v, i })).filter(Boolean) as { v: number; i: number }[]
  const pair = known.find((k, j) => known[j + 1] && known[j + 1].i === k.i + 1)
  const step = seq[1] - seq[0]
  const sign = step >= 0 ? '+' : '−'
  const lines = [
    pair ? `${seq[pair.i + 1]} − ${pair.v} = ${step} || two numbers next to each other: the step is ${Math.abs(step)}` : `The step is ${Math.abs(step)} || each number is ${Math.abs(step)} ${step >= 0 ? 'more' : 'less'}`,
    ...hidden.map((h) => (h > 0 ? `${seq[h - 1]} ${sign} ${Math.abs(step)} = *${seq[h]}* || gap ${h + 1}: the number before ${sign} the step` : `${seq[1]} ${step >= 0 ? '−' : '+'} ${Math.abs(step)} = *${seq[0]}* || the first gap: go back one step`)),
  ]
  return { lines, answer: hidden.map((h) => seq[h]).join(', '), check: [`${seq.join(', ')} || the step is the same all the way along`] }
}

/** A number story as an equation: the whole and its parts. */
export function eqStoryWork(a: number, b: number, sub: boolean, part?: [string, string]) {
  if (!sub) return { lines: [`Parts: ${a} and ${b} || the two groups in the story`, `${a} + ${b} = *${a + b}* || altogether means put the parts together`], answer: `${a} + ${b} = ${a + b}`, check: [`${b} + ${a} = ${a + b} || the same parts in the other order`, `${a + b} − ${a} = ${b} || take one part away: the other part is left`] }
  return {
    lines: [`Whole: ${a} || start with all of them`, part ? `${b} are ${part[0]} || one part` : `${b} go away || the part taken away`, `${a} − ${b} = *${a - b}* || whole − part = the other part`],
    answer: `${a} − ${b} = ${a - b}`,
    check: [`${a - b} + ${b} = ${a} || the two parts make the whole again`],
  }
}

/** Chapter 7's four ways to add and subtract within 20, with the bond that does the work. */
export function methodWork(method: 'make10' | 'addOnes' | 'subOnes' | 'sub10', a: number, b: number, other = false) {
  const o = a % 10
  if (method === 'make10') {
    const [big, small] = other ? [b, a] : [a, b]
    const need = 10 - big
    return { lines: [`${small} = ${need} + ${small - need} || split ${small}: ${big} needs ${need} more to make 10`, `${big} + ${need} = 10 || make 10 first`, `10 + ${small - need} = *${a + b}* || then add what is left`], answer: String(a + b), check: [`${a + b} − ${b} = ${a} || subtract to check`] }
  }
  if (method === 'addOnes') return { lines: [`${a} = 10 + ${o} || split ${a} into a ten and ones`, `${o} + ${b} = ${o + b} || add the ones first`, `10 + ${o + b} = *${a + b}* || then add the ten`], answer: String(a + b), check: [`${a + b} − ${b} = ${a} || subtract to check`] }
  if (method === 'subOnes') return { lines: [`${a} = 10 + ${o} || split ${a} into a ten and ones`, `${o} − ${b} = ${o - b} || take ${b} from the ones`, `10 + ${o - b} = *${a - b}* || put the ten back`], answer: String(a - b), check: [`${a - b} + ${b} = ${a} || add back to check`] }
  return { lines: [`${a} = 10 + ${o} || split ${a} into 10 and ${o}`, `${o} is less than ${b} || so take ${b} from the 10`, `10 − ${b} = ${10 - b} || subtract from 10 first`, `${10 - b} + ${o} = *${a - b}* || then add the ${o} ones`], answer: String(a - b), check: [`${a - b} + ${b} = ${a} || add back to check`] }
}

/** Mental adding and subtracting: split a number, or count on or back. */
export function splitWork(a: number, b: number, op: '+' | '-', how: 'ones' | 'tens' | 'count' | 'count10' | 'make10' | 'from10') {
  const r = op === '+' ? a + b : a - b
  const s = op === '+' ? '+' : '−'
  const at = Math.floor(a / 10) * 10
  const ao = a % 10
  const f = (x: number, y: number) => (op === '+' ? x + y : x - y)
  const lines =
    how === 'ones'
      ? [`${a} = ${at} + ${ao} || split ${a} into tens and ones`, `${ao} ${s} ${b} = ${f(ao, b)} || work on the ones first`, `${at} + ${f(ao, b)} = *${r}* || put the tens back`]
      : how === 'tens'
        ? [`${a} = ${at} + ${ao} || split ${a} into tens and ones`, `${at} ${s} ${b} = ${f(at, b)} || work on the tens first`, `${f(at, b)} + ${ao} = *${r}* || put the ones back`]
        : how === 'make10'
          ? [`${b} = ${10 - ao} + ${b - (10 - ao)} || ${a} needs ${10 - ao} more to reach the next ten`, `${a} + ${10 - ao} = ${a + 10 - ao} || make the ten first`, `${a + 10 - ao} + ${b - (10 - ao)} = *${r}* || then add the rest`]
          : how === 'from10'
            ? [`${a} = 10 + ${a - 10} || split ${a} into 10 and ${a - 10}`, `10 − ${b} = ${10 - b} || subtract from 10 first`, `${10 - b} + ${a - 10} = *${r}* || then add the rest back`]
            : (() => {
                const step = how === 'count10' ? 10 : 1
                const hops = [...Array(b / step).keys()].map((i) => f(a, (i + 1) * step))
                return [`Start at ${a} || the first number`, `${hops.join(', ')} || count ${op === '+' ? 'on' : 'back'} ${b / step} ${step === 10 ? 'tens' : 'ones'}`, `${a} ${s} ${b} = *${r}* || where we stop`]
              })()
  return { lines, answer: String(r), check: [op === '+' ? `${r} − ${b} = ${a} || subtract to check` : `${r} + ${b} = ${a} || add back to check`] }
}

/** Every way to split a whole into two parts. */
export function bondWork(whole: number) {
  const pairs = [...Array(Math.floor(whole / 2)).keys()].map((i) => i + 1)
  return {
    lines: [`Whole: ${whole} || all the counters`, ...pairs.map((p) => `${p} + ${whole - p} = ${whole} || ${p} and ${whole - p} make ${whole}${p !== whole - p ? ` (and ${whole - p} + ${p} too)` : ''}`)],
    answer: `${pairs.length} ways`,
    check: [`Start at 1 and go up by 1 || then no way is missed`],
  }
}

/** How many more or fewer: match one to one, then count the extras. */
export function moreFewerWork(x: number, y: number, nx: string, ny: string) {
  const [more, fewer, nm, nf] = x > y ? [x, y, nx, ny] : [y, x, ny, nx]
  return {
    lines: [`${nx}: ${x}, ${ny}: ${y} || count each group`, `Match ${fewer} pairs || one ${nf.replace(/s$/, '')} to one ${nm.replace(/s$/, '')}`, `${more} − ${fewer} = *${more - fewer}* || ${more - fewer} ${nm} have no partner`, `${more - fewer} more ${nm} || and ${more - fewer} fewer ${nf}`],
    answer: `${more - fewer} more ${nm}`,
    check: [`${fewer} + ${more - fewer} = ${more} || the fewer group and the extras make the bigger group`],
  }
}

/** Which is greater or smaller: tens first, then ones. */
export function compareWork(a: number, b: number, rel: 'greater' | 'smaller') {
  const ta = Math.floor(a / 10)
  const tb = Math.floor(b / 10)
  const pick = rel === 'greater' ? Math.max(a, b) : Math.min(a, b)
  const lines = [`${a}: ${ta} tens ${a % 10} ones; ${b}: ${tb} tens ${b % 10} ones || split each number`, ta !== tb ? `${Math.max(ta, tb)} tens > ${Math.min(ta, tb)} tens || the tens are different: they decide` : `${a % 10} and ${b % 10} ones || the tens are the same, so compare the ones`, `${Math.max(a, b)} > ${Math.min(a, b)} || so the ${rel} is *${pick}*`]
  return { lines, answer: String(pick), check: [`${Math.min(a, b)} comes before ${Math.max(a, b)} when we count || so it is smaller`] }
}

/** A decimal × a whole number: multiply as whole numbers, then put the point back. */
export function decMulWork(a: string, b: number) {
  const dp = (a.split('.')[1] ?? '').length
  const A = Math.round(Number(a) * 10 ** dp)
  const R = A * b
  const out = dp ? (R / 10 ** dp).toFixed(dp) : String(R)
  const names = placeNames(dp)
  const lines = [`${a} × ${b} || multiply the smallest place first; the decimal point stays in line`]
  let carry = 0
  for (let i = 0; i < len(A); i++) {
    const d = digit(A, i)
    const v = d * b + carry
    lines.push(`${d} × ${b}${carry ? ` + ${carry}` : ''} = ${v} || ${names[i]}: ${i === len(A) - 1 ? `write ${v}` : v >= 10 ? `write ${v % 10}, rename ${Math.floor(v / 10)} to the ${names[i + 1]}` : `write ${v}`}`)
    carry = Math.floor(v / 10)
  }
  lines.push(`${a} × ${b} = *${out}* || ${dp} decimal place${dp === 1 ? '' : 's'} in ${a}, so ${dp} in the answer`)
  return { lines, answer: out, check: [`about ${Math.round(Number(a))} × ${b} = ${Math.round(Number(a)) * b} || estimate: the answer should be close`] }
}
