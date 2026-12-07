import { useEffect, useRef, useState, type ReactNode } from 'react'
import './p3.css'
import { Sprite, type SpriteName } from './pixel'
import { Act, Btn, Feedback, rand, shuffle, useCheck } from './kit'
import { AskAbout, Frac, type AskQ } from './b1b'
import { sfx } from './sfx'
import { ActMore } from './act-more'
import { taskPages } from './teach-scaffold'
import { columnWork, divWork, mulWork } from './act-work'

/**
 * Activities for Primary 3 (Textbooks 3A and 3B): numbers to 10 000 with
 * number discs, the column method to 4 digits and in dollars and cents,
 * multiplying and dividing by a 1-digit number (with remainders), bar
 * graphs, angles, perpendicular and parallel lines, equivalent fractions,
 * kilometres, kilograms and millilitres, area and perimeter, and time to
 * the second and on the 24-hour clock.
 */

const INK = '#1d2238'

/** Three options around an answer, always including it, never negative. */
export const around = (n: number, step = 1) => shuffle([...new Set([n, n + step, Math.max(0, n - step)])])

/** Options made from an answer and some likely mistakes, de-duplicated. */
export const opts = (answer: string | number, ...wrong: (string | number)[]) => shuffle([...new Set([answer, ...wrong])].slice(0, 4))

// ===========================================================================
// Numbers to 10 000 (3A Chapter 1)
// ===========================================================================

const ONES = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine']
const TEENS = ['ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen']
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety']

function under1000(n: number): string {
  const h = Math.floor(n / 100)
  const r = n % 100
  const two = r < 10 ? ONES[r] : r < 20 ? TEENS[r - 10] : TENS[Math.floor(r / 10)] + (r % 10 ? `-${ONES[r % 10]}` : '')
  if (!h) return two
  return `${ONES[h]} hundred${r ? ` and ${two}` : ''}`
}

/** 2634 → "two thousand, six hundred and thirty-four", the way the book writes it. */
export function words4(n: number): string {
  if (n === 0) return 'zero'
  if (n === 10000) return 'ten thousand'
  const th = Math.floor(n / 1000)
  const r = n % 1000
  if (!th) return under1000(r)
  if (!r) return `${ONES[th]} thousand`
  return `${ONES[th]} thousand${r < 100 ? ' and ' : ', '}${under1000(r)}`
}

/** The digits of n, thousands first. */
const th4 = (n: number) => [Math.floor(n / 1000) % 10, Math.floor(n / 100) % 10, Math.floor(n / 10) % 10, n % 10]

const DISC = [
  { v: 1000, bg: '#ffd23f', fg: INK },
  { v: 100, bg: '#ff8cb6', fg: INK },
  { v: 10, bg: '#78e4f5', fg: INK },
  { v: 1, bg: '#b7e86a', fg: INK },
]

/** Number discs, in columns of thousands, hundreds, tens and ones (3A pp. 5–9). */
export function Discs({ n, size = 1, cols = true }: { n: number; size?: number; cols?: boolean }) {
  const d = th4(n)
  return (
    <div className={`lx-discs ${cols ? 'is-cols' : ''}`} style={{ fontSize: `${size}em` }}>
      {DISC.map((k, i) =>
        d[i] || cols ? (
          <div key={k.v} className="lx-disc-col">
            {[...Array(d[i])].map((_, j) => (
              <span key={j} className={`lx-disc is-${k.v}`} style={{ background: k.bg, color: k.fg }}>
                {k.v}
              </span>
            ))}
          </div>
        ) : null,
      )}
    </div>
  )
}

const PLACE4 = ['Thousands', 'Hundreds', 'Tens', 'Ones']

/** A thousands-hundreds-tens-ones chart. */
export function ThChart({ n, highlight, digits = 4 }: { n: number; highlight?: number; digits?: 3 | 4 }) {
  const d = th4(n).slice(4 - digits)
  const heads = PLACE4.slice(4 - digits)
  return (
    <div className="lx-thchart" style={{ gridTemplateColumns: `repeat(${digits}, 5.6em)` }}>
      {heads.map((h, i) => (
        <div key={h} className={`lx-thchart-col ${highlight === i + (4 - digits) ? 'is-hi' : ''}`}>
          <span>{h}</span>
          <b>{d[i]}</b>
        </div>
      ))}
    </div>
  )
}

/** Count the discs: how many, in numerals and in words (3A pp. 4–7). */
export function CountDiscs({ n, things, sprite, intro }: { n: number; things: string; sprite?: SpriteName; intro?: ReactNode }) {
  const d = th4(n)
  const swap = d[0] * 1000 + d[2] * 100 + d[1] * 10 + d[3]
  return (
    <AskAbout
      tag="count in thousands, hundreds, tens and ones"
      scene="paper"
      intro={intro ?? `The discs show how many ${things} there are.`}
      qs={[
        { ask: 'Count the thousands. How much is that?', options: around(d[0] * 1000, 1000), answer: d[0] * 1000 },
        { ask: `How many ${things} are there?`, options: opts(n, swap === n ? n + 10 : swap, n + 100 <= 9999 ? n + 100 : n - 100), answer: n },
        { ask: 'How do we write it in words?', options: opts(words4(n), words4(swap === n ? n + 10 : swap), words4(n + 1000 <= 9999 ? n + 1000 : n - 1000)), answer: words4(n) },
      ]}
      visual={
        <div className="lx-pv4">
          {sprite && <Sprite name={sprite} size={4} />}
          <Discs n={n} />
        </div>
      }
    />
  )
}

/** What does each digit stand for? (3A pp. 7–9). */
export function PlaceValue4({ n }: { n: number }) {
  const d = th4(n)
  const pick = d.findIndex((x, i) => i > 0 && x > 0)
  const p = pick === -1 ? 1 : pick
  const value = d[p] * 10 ** (3 - p)
  const qs: AskQ[] = [
    { ask: 'What number do the discs show?', options: opts(n, d[3] * 1000 + d[2] * 100 + d[1] * 10 + d[0] || n + 1, n + 1000 <= 9999 ? n + 1000 : n - 1000), answer: n },
    { ask: `The digit ${d[0]} is in the thousands place. What does it stand for?`, options: opts(d[0] * 1000, d[0] * 100, d[0]), answer: d[0] * 1000 },
    { ask: `What is the value of the digit ${d[p]} in ${n}?`, options: opts(value, d[p], value * 10), answer: value },
    { ask: `Which is the same as ${n}?`, options: opts(`${d[0] * 1000} + ${d[1] * 100} + ${d[2] * 10} + ${d[3]}`, `${d[0]} + ${d[1]} + ${d[2]} + ${d[3]}`, `${d[0] * 100} + ${d[1] * 10} + ${d[2]} + ${d[3]}`), answer: `${d[0] * 1000} + ${d[1] * 100} + ${d[2] * 10} + ${d[3]}` },
  ]
  return (
    <AskAbout
      tag="thousands, hundreds, tens and ones"
      scene="paper"
      qs={qs}
      visual={(qi) => (
        <div className="lx-pv4">
          <Discs n={n} size={0.85} />
          <ThChart n={n} highlight={qi === 1 ? 0 : qi === 2 ? p : undefined} />
        </div>
      )}
    />
  )
}

/** > or < ? Charts side by side; compare from the thousands down (3A pp. 10–14). */
export function Compare4({ pairs }: { pairs: [number, number][] }) {
  return (
    <AskAbout
      tag="compare with > and <"
      scene="paper"
      intro="Compare the thousands first. If they are the same, compare the hundreds, then the tens, then the ones."
      qs={pairs.map(([a, b]) => ({ ask: `${a}  ?  ${b}`, options: ['>', '<', '='], answer: a > b ? '>' : a < b ? '<' : '=' }))}
      visual={(qi) => {
        const [a, b] = pairs[Math.min(qi, pairs.length - 1)]
        const first = th4(a).findIndex((x, i) => x !== th4(b)[i])
        return (
          <div className="lx-pv4 is-stack">
            <ThChart n={a} highlight={first === -1 ? undefined : first} />
            <ThChart n={b} highlight={first === -1 ? undefined : first} />
          </div>
        )
      }}
    />
  )
}

/** A number line with marked points (3A pp. 15–16). */
export function NumberLine({ from, to, step, points = [], labelEvery = 1 }: { from: number; to: number; step: number; points?: { v: number; label?: string; colour?: string }[]; labelEvery?: number }) {
  const n = Math.round((to - from) / step)
  const W = 640
  const x = (v: number) => 20 + ((v - from) / (to - from)) * (W - 40)
  return (
    <svg className="lx-nline" viewBox={`0 0 ${W} 96`}>
      <line x1="8" y1="54" x2={W - 8} y2="54" stroke={INK} strokeWidth="3" />
      <path d={`M${W - 8} 54l-10 -6v12z M8 54l10 -6v12z`} fill={INK} />
      {[...Array(n + 1).keys()].map((i) => {
        const v = from + i * step
        return (
          <g key={i}>
            <line x1={x(v)} y1={46} x2={x(v)} y2={62} stroke={INK} strokeWidth={i % labelEvery ? 1.4 : 2.4} />
            {i % labelEvery === 0 && (
              <text x={x(v)} y={82} textAnchor="middle" fontSize="13" fontWeight="700" fill={INK}>
                {v}
              </text>
            )}
          </g>
        )
      })}
      {points.map((p, i) => (
        <g key={i}>
          <path d={`M${x(p.v)} 44l-7 -12h14z`} fill={p.colour ?? '#e8423f'} stroke={INK} strokeWidth="1.2" />
          <text x={x(p.v)} y={24} textAnchor="middle" fontSize="13" fontWeight="800" fill={p.colour ?? '#e8423f'}>
            {p.label ?? p.v}
          </text>
        </g>
      ))}
    </svg>
  )
}

/** 1, 10, 100 and 1000 more or less (3A pp. 17–18). */
export function MoreLess({ n, steps = [1, 10, 100, 1000] }: { n: number; steps?: number[] }) {
  const qs: AskQ[] = steps.flatMap((s, i) => {
    const up = i % 2 === 0
    const r = up ? n + s : n - s
    return [{ ask: `What is ${s} ${up ? 'more' : 'less'} than ${n}?`, options: opts(r, up ? n - s : n + s, r + (s === 1 ? 10 : 1)), answer: r }]
  })
  return (
    <AskAbout
      tag="more and less"
      scene="paper"
      intro={`Start at ${n}. Only one digit changes each time.`}
      qs={qs}
      visual={(qi) => {
        const s = steps[Math.min(qi, steps.length - 1)]
        return (
          <div className="lx-pv4 is-stack">
            <ThChart n={n} highlight={3 - Math.round(Math.log10(s))} />
            <NumberLine from={n - 5 * s} to={n + 5 * s} step={s} labelEvery={s === 1 ? 1 : 2} points={[{ v: n, label: `${n}` }]} />
          </div>
        )
      }}
    />
  )
}

// ===========================================================================
// The column method to 4 digits, and in dollars and cents (3A Ch 2, 3, 6)
// ===========================================================================

const PLACE = ['ones', 'tens', 'hundreds', 'thousands', 'ten thousands']
const ONE = ['one', 'ten', 'hundred', 'thousand', 'ten thousand']
/** “1 ten”, “3 tens”. */
const pl = (n: number, i: number) => (n === 1 ? ONE[i] : PLACE[i])
const MPLACE = ['1¢ column', '10¢ column', '$1 column', '$10 column', '$100 column']

const digitsOf = (n: number, k: number) => [...Array(k).keys()].map((i) => Math.floor(n / 10 ** i) % 10)
const lenOf = (n: number) => String(Math.abs(n)).length

/** Money in cents → "$41.30". */
export const dollars = (c: number) => `$${Math.floor(c / 100)}.${String(c % 100).padStart(2, '0')}`

type Snap = { say: ReactNode; top: number[]; res: (number | null)[]; carry: number[]; renamed: boolean[] }

function moneyRename(i: number, s: number) {
  if (i === 0) return `${s}¢ = 10¢ + ${s - 10}¢`
  if (i === 1) return `${s * 10}¢ = $1 + ${(s - 10) * 10}¢`
  if (i === 2) return `$${s} = $10 + $${s - 10}`
  return `$${s * 10 ** (i - 2)} = $${10 ** (i - 1)} + $${(s - 10) * 10 ** (i - 2)}`
}

/** Every step of the column method, with renaming and renaming across zeros, in the book's words. */
export function colSnaps(a: number, b: number, op: '+' | '-', money = false): Snap[] {
  const k = Math.max(lenOf(a), lenOf(b), lenOf(op === '+' ? a + b : a), money ? 3 : 1)
  const P = money ? MPLACE : PLACE
  const da = digitsOf(a, k)
  const db = digitsOf(b, k)
  const snaps: Snap[] = []
  const res: (number | null)[] = Array(k).fill(null)
  const carry = Array(k + 1).fill(0)
  const top = [...da]
  const renamed = Array(k).fill(false)
  const push = (say: ReactNode) => snaps.push({ say, top: [...top], res: [...res], carry: [...carry], renamed: [...renamed] })
  if (op === '+') {
    for (let i = 0; i < k; i++) {
      const s = da[i] + db[i] + carry[i]
      if (i === k - 1 && s === 0 && i > 0) break
      push(
        money ? (
          <>
            Add the {P[i]}: {da[i]} + {db[i]}
            {carry[i] ? ' + 1' : ''} = <b>{s}</b>
          </>
        ) : (
          <>
            Add the {P[i]}: {carry[i] ? `1 ${ONE[i]} + ` : ''}
            {da[i]} {pl(da[i], i)} + {db[i]} {pl(db[i], i)} = <b>{s} {pl(s, i)}</b>
          </>
        ),
      )
      if (s >= 10 && i < k - 1) {
        res[i] = s - 10
        carry[i + 1] = 1
        push(
          money ? (
            <>
              Rename: <b>{moneyRename(i, s)}</b>. Write {s - 10}, carry 1 to the {P[i + 1]}.
            </>
          ) : (
            <>
              Rename {s} {pl(s, i)} as{' '}
              <b>
                1 {ONE[i + 1]} {s - 10} {pl(s - 10, i)}
              </b>
            </>
          ),
        )
      } else res[i] = s
      snaps[snaps.length - 1].res = [...res]
      snaps[snaps.length - 1].carry = [...carry]
    }
    return snaps
  }
  for (let i = 0; i < k; i++) {
    if (top[i] < db[i]) {
      let j = i + 1
      while (top[j] === 0 && j < k - 1) j++
      for (let m = j; m > i; m--) {
        const before = [top[m], top[m - 1]]
        top[m] -= 1
        top[m - 1] += 10
        renamed[m] = true
        renamed[m - 1] = true
        push(
          money ? (
            <>
              Not enough to subtract. Take 1 from the {P[m]} and make it 10 in the {P[m - 1]}: <b>{before[1]} becomes {top[m - 1]}</b>.
            </>
          ) : (
            <>
              Rename {before[0]} {pl(before[0], m)} {before[1]} {pl(before[1], m - 1)} as{' '}
              <b>
                {top[m]} {pl(top[m], m)} {top[m - 1]} {pl(top[m - 1], m - 1)}
              </b>
            </>
          ),
        )
      }
    }
    res[i] = top[i] - db[i]
    if (i === k - 1 && res[i] === 0 && i > 0 && !money) res[i] = null
    push(
      money ? (
        <>
          Subtract the {P[i]}: {top[i]} − {db[i]} = <b>{top[i] - db[i]}</b>
        </>
      ) : (
        <>
          Subtract from the {P[i]}: {top[i]} {pl(top[i], i)} − {db[i]} {pl(db[i], i)} = <b>{top[i] - db[i]} {pl(top[i] - db[i], i)}</b>
        </>
      ),
    )
  }
  return snaps
}

/** A number keypad: type the answer digit by digit. Money shows as dollars and cents. */
export function KeyPad({ value, onChange, money, label, dot }: { value: string; onChange: (v: string) => void; money?: boolean; label?: string; dot?: boolean }) {
  const show = value === '' ? '?' : money ? dollars(Number(value)) : value
  const room = value.length < (dot ? 9 : 6)
  return (
    <div className="lx-keypad">
      {label && <span className="lx-keypad-label">{label}</span>}
      <span className="lx-keypad-show">{show}</span>
      <div className="lx-keypad-keys">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => (
          <button type="button" key={d} className="lx-pad-key" onClick={(e) => (e.stopPropagation(), room && onChange(value === '0' && dot ? `${d}` : value + d), sfx.tap(d))}>
            {d}
          </button>
        ))}
        <button type="button" className="lx-pad-key is-soft" onClick={(e) => (e.stopPropagation(), onChange(''))}>
          C
        </button>
        <button type="button" className="lx-pad-key" onClick={(e) => (e.stopPropagation(), room && (value !== '' || dot) && value !== '0' && onChange(value + 0), sfx.tap(0))}>
          0
        </button>
        <button type="button" className="lx-pad-key is-soft" onClick={(e) => (e.stopPropagation(), onChange(value.slice(0, -1)))}>
          ⌫
        </button>
        {dot && (
          <button type="button" className="lx-pad-key is-dotkey" onClick={(e) => (e.stopPropagation(), room && !value.includes('.') && onChange((value === '' ? '0' : value) + '.'))}>
            .
          </button>
        )}
      </div>
    </div>
  )
}

function newSum(op: '+' | '-', renaming: 'yes' | 'no' | 'any', digits: number, money: boolean) {
  const hi = money ? 9999 : 10 ** digits - 1
  const lo = money ? 105 : 10 ** (digits - 1)
  for (let t = 0; t < 600; t++) {
    let a = rand(lo, hi)
    let b = op === '+' ? rand(Math.max(10, lo / 10), hi - a) : rand(Math.max(10, lo / 10), a - 1)
    if (money) {
      a = a - (a % 5)
      b = b - (b % 5)
    }
    if (b <= 0 || (op === '+' && a + b > hi) || (op === '-' && b >= a)) continue
    const da = digitsOf(a, 4)
    const db = digitsOf(b, 4)
    const r = op === '+' ? da.some((x, i) => x + db[i] >= 10) : da.some((x, i) => x < db[i])
    if (renaming === 'any' || (renaming === 'yes') === r) return { a, b }
  }
  return { a: 2487, b: 328 }
}

/**
 * The column method for whole numbers to 10 000 (3A pp. 29–44) or for
 * money in dollars and cents (3A pp. 58–66): answer first, then "show me
 * how" steps through it the way the book does. Money is passed in cents.
 */
export function ColumnN({ a: a0, b: b0, op = '+', story, renaming = 'any', digits = 4, money = false }: { a?: number; b?: number; op?: '+' | '-'; story?: ReactNode; renaming?: 'yes' | 'no' | 'any'; digits?: number; money?: boolean }) {
  const [q, setQ] = useState(() => (a0 !== undefined && b0 !== undefined ? { a: a0, b: b0 } : newSum(op, renaming, digits, money)))
  const [k, setK] = useState(0)
  const [ans, setAns] = useState('')
  const chk = useCheck()
  const { a, b } = q
  const result = op === '+' ? a + b : a - b
  const snaps = colSnaps(a, b, op, money)
  const cur = k ? snaps[k - 1] : null
  const cols = Math.max(lenOf(a), lenOf(b), lenOf(result), money ? 3 : 1)
  const da = digitsOf(a, cols)
  const db = digitsOf(b, cols)
  const idx = [...Array(cols).keys()].reverse()
  const sign = op === '+' ? '+' : '−'
  const fmt = (n: number) => (money ? dollars(n) : String(n))
  const blank = (n: number, i: number) => i >= lenOf(n) && !(money && i <= 2)
  const heads = money ? ['1¢', '10¢', '$1', '$10', '$100'] : ['O', 'T', 'H', 'Th', 'TTh']
  const cell = (key: string, content: ReactNode, i: number, cls = '') => (
    <span key={key} className={`${cls} ${money && i === 2 ? 'is-dot' : ''}`}>
      {content}
    </span>
  )
  return (
    <Act
      tag={money ? (op === '+' ? 'add money' : 'subtract money') : op === '+' ? 'add in columns' : 'subtract in columns'}
      scene="paper"
      more={<ActMore at={a * 7 + b} pages={() => taskPages({ task: story ?? <>Work out <b>{fmt(a)} {sign} {fmt(b)}</b>.</>, ...columnWork(a, b, op, { money, fmt }) })} />}
      prompt={story ?? <>Work out <b>{fmt(a)} {sign} {fmt(b)}</b>.</>}
      status={<Feedback state={chk.v} right={`Yes! ${fmt(a)} ${sign} ${fmt(b)} = ${fmt(result)}.`} wrong="Not yet. Try “show me how”, one step at a time." />}
      tools={
        <>
          <Btn tone="blue" disabled={k >= snaps.length} onClick={() => (setK(k + 1), sfx.whoosh())}>
            {k === 0 ? 'show me how' : k >= snaps.length ? 'all steps shown' : 'next step'}
          </Btn>
          {k > 0 && <Btn onClick={() => setK(0)}>hide steps</Btn>}
          {a0 === undefined && (
            <Btn tone="pink" onClick={() => (setQ(newSum(op, renaming, digits, money)), setK(0), setAns(''), chk.reset())}>
              new sum
            </Btn>
          )}
        </>
      }
    >
      <div className="lx-col-wrap">
        <div className="lx-col">
          <div className={`lx-col-grid ${money ? 'is-money' : ''}`} style={{ gridTemplateColumns: `repeat(${cols + 1}, 2.3em)` }}>
            <span />
            {idx.map((i) => <span key={`h${i}`} className="lx-col-h">{heads[i]}</span>)}
            <span />
            {idx.map((i) => <span key={`c${i}`} className="lx-col-small">{op === '+' ? (cur?.carry[i] ? '1' : '') : cur?.renamed[i] ? cur.top[i] : ''}</span>)}
            <span>{money ? '$' : ''}</span>
            {idx.map((i) => cell(`a${i}`, blank(a, i) ? '' : da[i], i, op === '-' && cur?.renamed[i] ? 'is-crossed' : ''))}
            <span>{sign}{money ? '$' : ''}</span>
            {idx.map((i) => cell(`b${i}`, blank(b, i) ? '' : db[i], i))}
            <span className="lx-col-line">{money ? '$' : ''}</span>
            {idx.map((i) => cell(`r${i}`, cur?.res[i] ?? '', i, 'lx-col-line'))}
          </div>
          {k > 0 && (
            <ol className="lx-col-steps">
              {snaps.slice(0, k).map((s, i) => (
                <li key={i}>{s.say}</li>
              ))}
            </ol>
          )}
        </div>
        <div className="lx-answer-col">
          <KeyPad value={ans} onChange={(v) => (setAns(v), chk.reset())} money={money} />
          <Btn tone="go" disabled={ans === ''} onClick={() => chk.check(Number(ans) === result)}>
            check
          </Btn>
        </div>
      </div>
    </Act>
  )
}

// ===========================================================================
// Money: making up $1, $10, $100 (3A pp. 52–55)
// ===========================================================================

/** Count on to make $1, $10 or $100: the jumps, then how much more is needed. */
export function MakeUp({ items }: { items: { have: number; to: number; what?: string }[] }) {
  const jumps = (have: number, to: number) => {
    const out: { from: number; add: number }[] = []
    let c = have
    for (const unit of [10, 100, 1000]) {
      if (c % unit && to - c > 0) {
        const add = Math.min(unit - (c % unit), to - c)
        out.push({ from: c, add })
        c += add
      }
    }
    if (to - c > 0) out.push({ from: c, add: to - c })
    return out
  }
  const amt = (c: number) => (c >= 100 ? dollars(c) : `${c}¢`)
  return (
    <AskAbout
      tag="make up the amount"
      scene="market"
      intro="Count on: make the next ten first, then the next dollar, then the rest."
      qs={items.map((it) => {
        const need = it.to - it.have
        return { ask: `${it.what ? `${it.what} has ${amt(it.have)}. ` : `There is ${amt(it.have)}. `}How much more is needed to make ${amt(it.to)}?`, options: opts(amt(need), amt(need + 10), amt(Math.max(5, need - 100))), answer: amt(need) }
      })}
      visual={(qi, done) => {
        const it = items[Math.min(qi, items.length - 1)]
        return (
          <div className="lx-jumps">
            {jumps(it.have, it.to).map((j, i) => (
              <div key={i} className="lx-jump">
                <span className="lx-jump-at">{amt(j.from)}</span>
                <span className="lx-jump-add">+ {done || i === 0 ? amt(j.add) : '?'}</span>
              </div>
            ))}
            <span className="lx-jump-at is-end">{amt(it.to)}</span>
          </div>
        )
      }}
    />
  )
}

// ===========================================================================
// Multiplying and dividing by a 1-digit number (3A Chapter 5)
// ===========================================================================

function mulSnaps(a: number, b: number): { say: ReactNode; res: (number | null)[]; carry: number[] }[] {
  const k = lenOf(a)
  const d = digitsOf(a, k)
  const res: (number | null)[] = Array(k + 1).fill(null)
  const carry = Array(k + 1).fill(0)
  const out: { say: ReactNode; res: (number | null)[]; carry: number[] }[] = []
  for (let i = 0; i < k; i++) {
    const p = d[i] * b
    const s = p + carry[i]
    const last = i === k - 1
    if (last) {
      res[i] = s % 10
      if (s >= 10) res[i + 1] = Math.floor(s / 10)
    } else {
      res[i] = s % 10
      carry[i + 1] = Math.floor(s / 10)
    }
    out.push({
      say: (
        <>
          Multiply the {PLACE[i]} by {b}: {d[i]} {pl(d[i], i)} × {b} = {p} {pl(p, i)}
          {carry[i] ? (
            <>
              ; {p} {pl(p, i)} + {carry[i]} {pl(carry[i], i)} = {s} {pl(s, i)}
            </>
          ) : null}
          {s >= 10 ? (
            <>
              {' '}
              → <b>
                {s} {pl(s, i)} = {Math.floor(s / 10)} {pl(Math.floor(s / 10), i + 1)} {s % 10} {pl(s % 10, i)}
              </b>
            </>
          ) : (
            <b> → {s} {pl(s, i)}</b>
          )}
        </>
      ),
      res: [...res],
      carry: [...carry],
    })
  }
  return out
}

/** 2- and 3-digit numbers times a 1-digit number, in columns (3A pp. 96–104). */
export function MulColumn({ a: a0, b: b0, story, digits = 3 }: { a?: number; b?: number; story?: ReactNode; digits?: 2 | 3 }) {
  const fresh = () => ({ a: rand(digits === 3 ? 102 : 12, digits === 3 ? 899 : 99), b: rand(2, 9) })
  const [q, setQ] = useState(() => (a0 !== undefined && b0 !== undefined ? { a: a0, b: b0 } : fresh()))
  const [k, setK] = useState(0)
  const [ans, setAns] = useState('')
  const chk = useCheck()
  const { a, b } = q
  const result = a * b
  const snaps = mulSnaps(a, b)
  const cur = k ? snaps[k - 1] : null
  const cols = lenOf(result)
  const da = digitsOf(a, cols)
  const idx = [...Array(cols).keys()].reverse()
  const near100 = Math.round(a / 10 ** (lenOf(a) - 1)) * 10 ** (lenOf(a) - 1)
  return (
    <Act
      tag="multiply in columns"
      scene="paper"
      more={<ActMore at={a * 7 + b} pages={() => taskPages({ task: story ?? <>Work out <b>{a} × {b}</b>.</>, ...mulWork(a, b) })} />}
      prompt={story ?? <>Work out <b>{a} × {b}</b>.</>}
      status={<Feedback state={chk.v} right={`Yes! ${a} × ${b} = ${result}. It is about ${near100} × ${b} = ${near100 * b}.`} wrong="Not yet. Try “show me how”." />}
      tools={
        <>
          <Btn tone="blue" disabled={k >= snaps.length} onClick={() => (setK(k + 1), sfx.whoosh())}>
            {k === 0 ? 'show me how' : k >= snaps.length ? 'all steps shown' : 'next step'}
          </Btn>
          {k > 0 && <Btn onClick={() => setK(0)}>hide steps</Btn>}
          {a0 === undefined && (
            <Btn tone="pink" onClick={() => (setQ(fresh()), setK(0), setAns(''), chk.reset())}>
              new one
            </Btn>
          )}
        </>
      }
    >
      <div className="lx-col-wrap">
        <div className="lx-col">
          <div className="lx-col-grid" style={{ gridTemplateColumns: `repeat(${cols + 1}, 2.3em)` }}>
            <span />
            {idx.map((i) => (
              <span key={`h${i}`} className="lx-col-h">
                {['O', 'T', 'H', 'Th', 'TTh'][i]}
              </span>
            ))}
            <span />
            {idx.map((i) => (
              <span key={`c${i}`} className="lx-col-small">
                {cur?.carry[i] ? cur.carry[i] : ''}
              </span>
            ))}
            <span />
            {idx.map((i) => (
              <span key={`a${i}`}>{i >= lenOf(a) ? '' : da[i]}</span>
            ))}
            <span>×</span>
            {idx.map((i) => (
              <span key={`b${i}`}>{i === 0 ? b : ''}</span>
            ))}
            <span className="lx-col-line" />
            {idx.map((i) => (
              <span key={`r${i}`} className="lx-col-line">
                {cur?.res[i] ?? ''}
              </span>
            ))}
          </div>
          {k > 0 && (
            <ol className="lx-col-steps">
              {snaps.slice(0, k).map((s, i) => (
                <li key={i}>{s.say}</li>
              ))}
            </ol>
          )}
        </div>
        <div className="lx-answer-col">
          <KeyPad value={ans} onChange={(v) => (setAns(v), chk.reset())} />
          <Btn tone="go" disabled={ans === ''} onClick={() => chk.check(Number(ans) === result)}>
            check
          </Btn>
        </div>
      </div>
    </Act>
  )
}

type DivStep = { place: number; cur: number; q: number; prod: number; rem: number }

function divSteps(a: number, b: number): DivStep[] {
  const k = lenOf(a)
  const d = digitsOf(a, k).reverse()
  const out: DivStep[] = []
  let rem = 0
  for (let i = 0; i < k; i++) {
    const cur = rem * 10 + d[i]
    const q = Math.floor(cur / b)
    rem = cur - q * b
    out.push({ place: k - 1 - i, cur, q, prod: q * b, rem })
  }
  return out
}

/**
 * Long division by a 1-digit number, with or without a remainder (3A pp.
 * 105–118): the book's bracket layout, filled in one place at a time.
 */
export function LongDiv({ a: a0, b: b0, story, remainder = 'any', digits = 3 }: { a?: number; b?: number; story?: ReactNode; remainder?: 'yes' | 'no' | 'any'; digits?: 2 | 3 | 4 }) {
  const fresh = () => {
    for (let t = 0; t < 200; t++) {
      const b = rand(2, 9)
      const a = rand(10 ** (digits - 1) * 2, 10 ** digits - 1)
      if (a < b * 2) continue
      if (remainder === 'any' || (remainder === 'yes') === a % b > 0) return { a, b }
    }
    return { a: 515, b: 4 }
  }
  const [q, setQ] = useState(() => (a0 !== undefined && b0 !== undefined ? { a: a0, b: b0 } : fresh()))
  const [k, setK] = useState(0)
  const [qa, setQa] = useState('')
  const [ra, setRa] = useState('')
  const chk = useCheck()
  const { a, b } = q
  const steps = divSteps(a, b)
  const quo = Math.floor(a / b)
  const r = a % b
  const n = lenOf(a)
  const digits3 = String(a).split('')
  /** A first step that gives 0 (1 hundred ÷ 3) is skipped, as the book does: the hundreds are renamed straight away. */
  const lead = 0
  // Build the rows of the layout for the steps shown so far.
  const rows: { cells: string[]; line?: boolean }[] = []
  steps.slice(0, k).forEach((s, i) => {
    if (i === lead && s.q === 0 && steps[i + 1]) return
    const col = n - 1 - s.place
    const pc = Array(n).fill('')
    String(s.prod)
      .split('')
      .reverse()
      .forEach((ch, j) => col - j >= 0 && (pc[col - j] = ch))
    rows.push({ cells: pc.map((c, j) => (j === col - String(s.prod).length + 1 ? `−${c}` : c)), line: true })
    const next = steps[i + 1]
    const rc = Array(n).fill('')
    const show = next ? String(next.cur) : String(s.rem)
    const endCol = next ? col + 1 : col
    show
      .split('')
      .reverse()
      .forEach((ch, j) => endCol - j >= 0 && (rc[endCol - j] = ch))
    rows.push({ cells: rc })
  })
  const say = (s: DivStep, i: number) => {
    const P = PLACE[s.place]
    const next = steps[i + 1]
    return (
      <>
        Divide the {P} by {b}: {s.cur} {pl(s.cur, s.place)} ÷ {b} = <b>{s.q} {pl(s.q, s.place)}</b>
        {s.rem ? (
          <>
            {' '}
            with remainder {s.rem} {s.rem === 1 ? ONE[s.place] : P}
            {next ? (
              <>
                . {s.rem} {pl(s.rem, s.place)} {next.cur % 10} {pl(next.cur % 10, next.place)} = <b>{next.cur} {pl(next.cur, next.place)}</b>
              </>
            ) : null}
          </>
        ) : null}
        .
      </>
    )
  }
  return (
    <Act
      tag={r ? 'divide with remainder' : 'divide'}
      scene="paper"
      more={<ActMore at={a * 7 + b} pages={() => taskPages({ task: story ?? <>Work out <b>{a} ÷ {b}</b>.</>, ...divWork(a, b) })} />}
      prompt={story ?? <>Work out <b>{a} ÷ {b}</b>.</>}
      status={<Feedback state={chk.v} right={`Yes! ${a} ÷ ${b} = ${quo}${r ? ` R ${r}` : ''}. Check: ${quo} × ${b}${r ? ` + ${r}` : ''} = ${a}.`} wrong="Not yet. Try “show me how”." />}
      tools={
        <>
          <Btn tone="blue" disabled={k >= steps.length} onClick={() => (setK(k + 1), sfx.whoosh())}>
            {k === 0 ? 'show me how' : k >= steps.length ? 'all steps shown' : 'next step'}
          </Btn>
          {k > 0 && <Btn onClick={() => setK(0)}>hide steps</Btn>}
          {a0 === undefined && (
            <Btn tone="pink" onClick={() => (setQ(fresh()), setK(0), setQa(''), setRa(''), chk.reset())}>
              new one
            </Btn>
          )}
        </>
      }
    >
      <div className="lx-col-wrap">
        <div className="lx-col">
          <div className="lx-ldiv" style={{ gridTemplateColumns: `2.2em repeat(${n}, 2.2em) 3.2em` }}>
            <span />
            {digits3.map((_, j) => {
              const st = steps[j]
              return (
                <span key={`q${j}`} className="lx-ldiv-q">
                  {j < k && !(st.q === 0 && j === lead) ? st.q : ''}
                </span>
              )
            })}
            <span className="lx-ldiv-q">{k >= steps.length && r ? `R ${r}` : ''}</span>
            <span className="lx-ldiv-by">{b}</span>
            {digits3.map((ch, j) => (
              <span key={`d${j}`} className={`lx-ldiv-top ${j === 0 ? 'is-first' : ''}`}>
                {ch}
              </span>
            ))}
            <span />
            {rows.map((row, i) => (
              <RowCells key={i} cells={row.cells} line={row.line} />
            ))}
          </div>
          {k > 0 && (
            <ol className="lx-col-steps">
              {steps.slice(0, k).map((s, i) => (
                <li key={i}>{say(s, i)}</li>
              ))}
            </ol>
          )}
        </div>
        <div className="lx-answer-col lx-answer-two">
          <KeyPad value={qa} onChange={(v) => (setQa(v), chk.reset())} label="quotient" />
          <KeyPad value={ra} onChange={(v) => (setRa(v), chk.reset())} label="remainder (0 if none)" />
          <Btn tone="go" disabled={qa === '' || ra === ''} onClick={() => chk.check(Number(qa) === quo && Number(ra) === r)}>
            check
          </Btn>
        </div>
      </div>
    </Act>
  )
}

function RowCells({ cells, line }: { cells: string[]; line?: boolean }) {
  return (
    <>
      <span />
      {cells.map((c, j) => (
        <span key={j} className={line && c ? 'lx-ldiv-sub' : ''}>
          {c}
        </span>
      ))}
      <span />
    </>
  )
}

/** Share things out: how many each, how many left (3A pp. 114–115). */
export function ShareLeft({ total, by, sprite, things, holder = 'friend', mode = 'share' }: { total: number; by: number; sprite: SpriteName; things: string; holder?: string; mode?: 'share' | 'group' }) {
  const q = Math.floor(total / by)
  const r = total % by
  const groups = mode === 'share' ? by : q
  const each = mode === 'share' ? q : by
  return (
    <AskAbout
      tag="division with remainder"
      scene="kitchen"
      intro={mode === 'share' ? `${total} ${things} are shared equally among ${by} ${holder === 'child' ? 'children' : `${holder}s`}.` : `${total} ${things} are put into groups of ${by}.`}
      qs={[
        mode === 'share'
          ? { ask: `How many ${things} does each ${holder} get?`, options: around(q), answer: q }
          : { ask: `How many groups are there?`, options: around(q), answer: q },
        { ask: `How many ${things} are left?`, options: around(r), answer: r },
        { ask: 'Which division sentence is it?', options: opts(`${total} ÷ ${by} = ${q} R ${r}`, `${total} ÷ ${by} = ${q + 1} R ${r}`, `${total} ÷ ${q} = ${by}`), answer: `${total} ÷ ${by} = ${q} R ${r}` },
      ]}
      visual={(_, done) => (
        <div className="lx-share">
          {[...Array(groups)].map((_, g) => (
            <div key={g} className="lx-share-group">
              {[...Array(each)].map((_, i) => (
                <Sprite key={i} name={sprite} size={1.5} />
              ))}
            </div>
          ))}
          {r > 0 && (
            <div className={`lx-share-left ${done ? 'is-done' : ''}`}>
              <small>left</small>
              {[...Array(r)].map((_, i) => (
                <Sprite key={i} name={sprite} size={1.5} />
              ))}
            </div>
          )}
        </div>
      )}
    />
  )
}

// ===========================================================================
// Bar graphs (3A Chapter 7)
// ===========================================================================

export type BarSeries = { name: string; colour: string; values: number[] }

/**
 * A bar graph, vertical or horizontal, with one series or two (the book's
 * side-by-side "composite" bars). `focus` draws the dotted reading line.
 */
export function BarGraph({ title, cats, series, step, max: max0, horizontal, axis, catAxis, focus }: { title: string; cats: string[]; series: BarSeries[]; step: number; max?: number; horizontal?: boolean; axis: string; catAxis: string; focus?: { cat: number; series?: number } }) {
  const max = max0 ?? Math.ceil(Math.max(...series.flatMap((s) => s.values)) / step) * step
  const ticks = max / step
  const W = 560
  const H = 340
  const L = horizontal ? 130 : 56
  const B = horizontal ? 40 : 66
  const T = 20
  const R = 20
  const pw = W - L - R
  const ph = H - T - B
  const slot = (horizontal ? ph : pw) / cats.length
  const bw = (slot * 0.62) / series.length
  const val = (v: number) => (v / max) * (horizontal ? pw : ph)
  return (
    <figure className="lx-bargraph">
      <figcaption>{title}</figcaption>
      <svg viewBox={`0 0 ${W} ${H}`}>
        {[...Array(ticks + 1).keys()].map((i) => {
          const v = i * step
          return horizontal ? (
            <g key={i}>
              <line x1={L + val(v)} y1={T} x2={L + val(v)} y2={T + ph} stroke="#d4d9e4" strokeWidth="1" />
              <text x={L + val(v)} y={T + ph + 16} textAnchor="middle" fontSize="12" fill={INK} fontWeight="700">
                {v}
              </text>
            </g>
          ) : (
            <g key={i}>
              <line x1={L} y1={T + ph - val(v)} x2={L + pw} y2={T + ph - val(v)} stroke="#d4d9e4" strokeWidth="1" />
              <text x={L - 8} y={T + ph - val(v) + 4} textAnchor="end" fontSize="12" fill={INK} fontWeight="700">
                {v}
              </text>
            </g>
          )
        })}
        {cats.map((_, ci) =>
          series.map((s, si) => {
            const v = s.values[ci]
            const off = ci * slot + slot * 0.19 + si * bw
            const isFocus = focus && focus.cat === ci && (focus.series ?? 0) === si
            return horizontal ? (
              <g key={`${ci}-${si}`}>
                <rect x={L} y={T + off} width={val(v)} height={bw} fill={s.colour} stroke={INK} strokeWidth="1.6" />
                {isFocus && <line x1={L + val(v)} y1={T + off} x2={L + val(v)} y2={T + ph} stroke="#e8423f" strokeWidth="2" strokeDasharray="5 4" />}
              </g>
            ) : (
              <g key={`${ci}-${si}`}>
                <rect x={L + off} y={T + ph - val(v)} width={bw} height={val(v)} fill={s.colour} stroke={INK} strokeWidth="1.6" />
                {isFocus && <line x1={L} y1={T + ph - val(v)} x2={L + off} y2={T + ph - val(v)} stroke="#e8423f" strokeWidth="2" strokeDasharray="5 4" />}
              </g>
            )
          }),
        )}
        {cats.map((c, ci) =>
          horizontal ? (
            <text key={c} x={L - 8} y={T + ci * slot + slot / 2 + 4} textAnchor="end" fontSize="12.5" fill={INK} fontWeight="700">
              {c}
            </text>
          ) : (
            <text key={c} x={L + ci * slot + slot / 2} y={T + ph + 18} textAnchor="middle" fontSize="12.5" fill={INK} fontWeight="700">
              {c}
            </text>
          ),
        )}
        <line x1={L} y1={T} x2={L} y2={T + ph} stroke={INK} strokeWidth="2.4" />
        <line x1={L} y1={T + ph} x2={L + pw} y2={T + ph} stroke={INK} strokeWidth="2.4" />
        <text x={horizontal ? L + pw / 2 : L + pw / 2} y={H - 6} textAnchor="middle" fontSize="13" fill="#4a5470" fontWeight="800">
          {horizontal ? axis : catAxis}
        </text>
        <text transform={`translate(14 ${T + ph / 2}) rotate(-90)`} textAnchor="middle" fontSize="13" fill="#4a5470" fontWeight="800">
          {horizontal ? catAxis : axis}
        </text>
      </svg>
      {series.length > 1 && (
        <div className="lx-bargraph-key">
          {series.map((s) => (
            <span key={s.name}>
              <i style={{ background: s.colour }} />
              {s.name}
            </span>
          ))}
        </div>
      )}
    </figure>
  )
}

/** Read a bar graph and answer questions about it (3A pp. 141–152). */
export function ReadBarGraph({ graph, qs, intro, focus }: { graph: Omit<Parameters<typeof BarGraph>[0], 'focus'>; qs: AskQ[]; intro?: ReactNode; focus?: ({ cat: number; series?: number } | undefined)[] }) {
  return <AskAbout tag="bar graph" scene="class" intro={intro} qs={qs} visual={(qi, done) => <BarGraph {...graph} focus={done ? undefined : focus?.[qi]} />} />
}

// ===========================================================================
// Angles (3B Chapter 8)
// ===========================================================================

export const angleKind = (deg: number) => (deg === 90 ? 'right angle' : deg < 90 ? 'acute angle' : 'obtuse angle')

/** Two arms from a vertex, `deg` apart, turned by `rot`. A right angle gets its square mark. */
export function AngleSvg({ deg, rot = 0, size = 8, colour = '#3f81e8', arc = true }: { deg: number; rot?: number; size?: number; colour?: string; arc?: boolean }) {
  const r = 70
  const a1 = (rot * Math.PI) / 180
  const a2 = ((rot + deg) * Math.PI) / 180
  const p = (a: number, l: number) => [Math.cos(a) * l, -Math.sin(a) * l]
  const [x1, y1] = p(a1, r)
  const [x2, y2] = p(a2, r)
  const [s1x, s1y] = p(a1, 14)
  const [s2x, s2y] = p(a2, 14)
  const [cx, cy] = [s1x + s2x, s1y + s2y]
  const [ar1x, ar1y] = p(a1, 22)
  const [ar2x, ar2y] = p(a2, 22)
  return (
    <svg className="lx-angle" viewBox="-90 -90 180 180" style={{ width: `${size}em`, height: `${size}em` }}>
      {arc && deg !== 90 && <path d={`M${ar1x} ${ar1y} A22 22 0 0 0 ${ar2x} ${ar2y}`} fill={`${colour}33`} stroke={colour} strokeWidth="2.4" />}
      {deg === 90 && <path d={`M${s1x} ${s1y} L${cx} ${cy} L${s2x} ${s2y}`} fill="none" stroke={colour} strokeWidth="2.4" />}
      <line x1="0" y1="0" x2={x1} y2={y1} stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <line x1="0" y1="0" x2={x2} y2={y2} stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <circle r="4.5" fill={INK} />
    </svg>
  )
}

/** Acute, right or obtuse? (3B pp. 6–7). */
export function AngleSort({ items, intro }: { items: { deg: number; rot?: number; label?: string }[]; intro?: ReactNode }) {
  return (
    <AskAbout
      tag="angles"
      scene="paper"
      intro={intro ?? 'Compare it with a right angle, a quarter turn.'}
      qs={items.map((it) => ({ ask: `${it.label ? `${it.label}: ` : ''}what kind of angle is this?`, options: ['acute angle', 'right angle', 'obtuse angle'], answer: angleKind(it.deg) }))}
      visual={(qi) => {
        const it = items[Math.min(qi, items.length - 1)]
        return (
          <div className="lx-angle-row">
            <AngleSvg deg={it.deg} rot={it.rot ?? 0} size={11} />
            <div className="lx-angle-ref">
              <AngleSvg deg={90} size={4.5} colour="#9aa3b5" />
              <small>right angle</small>
            </div>
          </div>
        )
      }}
    />
  )
}

/** Turn an arm and watch the angle change name (3B pp. 4–7). */
export function AngleMaker() {
  const [deg, setDeg] = useState(60)
  const kind = angleKind(deg)
  return (
    <Act more={<ActMore at={deg} pages={() => taskPages({ task: <>The arm has turned {deg}°. What kind of angle is it?</>, lines: [`A right angle is a square corner: 90° || the one to compare with`, deg === 90 ? `${deg}° = 90° || exactly a square corner` : `${deg}° is ${deg < 90 ? 'less' : 'more'} than 90° || ${deg < 90 ? 'narrower' : 'wider'} than a square corner`, `So it is *${kind}* || ${deg < 90 ? 'smaller than a right angle' : deg === 90 ? 'a square corner' : 'bigger than a right angle'}`], answer: kind, check: [`Hold a paper corner against it || ${deg < 90 ? 'the arm is inside the corner' : deg === 90 ? 'it fits exactly' : 'the arm is outside the corner'}`] })} />} tag="make an angle" scene="paper" prompt={<>Turn the arm. The more it turns, the bigger the angle. This is an <b>{kind}</b>.</>}>
      <div className="lx-angle-row">
        <AngleSvg deg={deg} size={13} colour={deg === 90 ? '#2f8a42' : deg < 90 ? '#3f81e8' : '#e06f16'} />
        <div className="lx-angle-ctl">
          <input type="range" min={10} max={170} step={5} value={deg} onChange={(e) => setDeg(Number(e.target.value))} onClick={(e) => e.stopPropagation()} />
          <div className="lx-angle-chips">
            {[30, 90, 135].map((v) => (
              <Btn key={v} onClick={() => setDeg(v)} tone={v === 90 ? 'go' : v < 90 ? 'blue' : 'pink'}>
                {angleKind(v)}
              </Btn>
            ))}
          </div>
          <span className={`lx-angle-name is-${kind.split(' ')[0]}`}>{kind}</span>
        </div>
      </div>
    </Act>
  )
}

// ===========================================================================
// Perpendicular and parallel lines on a square grid (3B Chapter 9)
// ===========================================================================

type Seg = { a: [number, number]; b: [number, number]; name: [string, string]; colour?: string; arrows?: boolean }

/** Lines drawn on a square grid, with lettered ends. */
export function GridLines({ segs, cols = 10, rows = 7, dots, size = 1 }: { segs: Seg[]; cols?: number; rows?: number; dots?: { at: [number, number]; name: string }[]; size?: number }) {
  const u = 36
  return (
    <svg className="lx-gridlines" viewBox={`-20 -20 ${cols * u + 40} ${rows * u + 40}`} style={{ width: `${(cols * 2.3 + 2.6) * size}em` }}>
      {[...Array(cols + 1).keys()].map((i) => (
        <line key={`v${i}`} x1={i * u} y1="0" x2={i * u} y2={rows * u} stroke="#cfd6e6" strokeWidth="1" />
      ))}
      {[...Array(rows + 1).keys()].map((i) => (
        <line key={`h${i}`} x1="0" y1={i * u} x2={cols * u} y2={i * u} stroke="#cfd6e6" strokeWidth="1" />
      ))}
      {segs.map((s, i) => {
        const seen = segs.slice(0, i).flatMap((o) => [`${o.a}:${o.name[0]}`, `${o.b}:${o.name[1]}`])
        const showA = !seen.includes(`${s.a}:${s.name[0]}`)
        const showB = !seen.includes(`${s.b}:${s.name[1]}`)
        const [ax, ay] = [s.a[0] * u, s.a[1] * u]
        const [bx, by] = [s.b[0] * u, s.b[1] * u]
        const dx = bx - ax
        const dy = by - ay
        const len = Math.hypot(dx, dy)
        const ux = dx / len
        const uy = dy / len
        const off = (p: number, side: number) => [ax + dx * p - uy * 12 * side, ay + dy * p + ux * 12 * side]
        const lab = (x: number, y: number, ex: number, ey: number) => [x + ex * 14, y + ey * 14]
        const [l1x, l1y] = lab(ax, ay, -ux, -uy)
        const [l2x, l2y] = lab(bx, by, ux, uy)
        const mid = off(0.5, 0)
        return (
          <g key={i}>
            <line x1={ax} y1={ay} x2={bx} y2={by} stroke={s.colour ?? INK} strokeWidth="4" strokeLinecap="round" />
            {s.arrows && <path d={`M${mid[0] - ux * 7 - uy * 6} ${mid[1] - uy * 7 + ux * 6} L${mid[0] + ux * 3} ${mid[1] + uy * 3} L${mid[0] - ux * 7 + uy * 6} ${mid[1] - uy * 7 - ux * 6}`} fill="none" stroke={s.colour ?? INK} strokeWidth="2.6" />}
            <circle cx={ax} cy={ay} r="4" fill={s.colour ?? INK} />
            <circle cx={bx} cy={by} r="4" fill={s.colour ?? INK} />
            {showA && (
              <text x={l1x} y={l1y + 5} textAnchor="middle" fontSize="15" fontWeight="800" fill={INK}>
                {s.name[0]}
              </text>
            )}
            {showB && (
              <text x={l2x} y={l2y + 5} textAnchor="middle" fontSize="15" fontWeight="800" fill={INK}>
                {s.name[1]}
              </text>
            )}
          </g>
        )
      })}
      {dots?.map((d) => (
        <g key={d.name}>
          <circle cx={d.at[0] * u} cy={d.at[1] * u} r="5.5" fill="#e8423f" />
          <text x={d.at[0] * u + 10} y={d.at[1] * u - 8} fontSize="15" fontWeight="800" fill="#e8423f">
            {d.name}
          </text>
        </g>
      ))}
    </svg>
  )
}

/** Is a pair of lines perpendicular, parallel or neither? Worked out from the grid, not typed in. */
export function lineRelation(p: Seg, q: Seg): 'perpendicular' | 'parallel' | 'neither' {
  const v1 = [p.b[0] - p.a[0], p.b[1] - p.a[1]]
  const v2 = [q.b[0] - q.a[0], q.b[1] - q.a[1]]
  if (v1[0] * v2[1] - v1[1] * v2[0] === 0) return 'parallel'
  if (v1[0] * v2[0] + v1[1] * v2[1] === 0) return 'perpendicular'
  return 'neither'
}

/** Name the pair: perpendicular, parallel, or neither (3B pp. 12–17). */
export function LinePairs({ pairs, intro }: { pairs: [Seg, Seg][]; intro?: ReactNode }) {
  return (
    <AskAbout
      tag="perpendicular and parallel"
      scene="paper"
      intro={intro ?? 'Perpendicular lines meet at a right angle. Parallel lines never meet, however long they are drawn.'}
      qs={pairs.map(([p, q]) => {
        const rel = lineRelation(p, q)
        const n1 = `${p.name[0]}${p.name[1]}`
        const n2 = `${q.name[0]}${q.name[1]}`
        return { ask: `Lines ${n1} and ${n2} are …`, options: ['perpendicular', 'parallel', 'neither'], answer: rel }
      })}
      visual={(qi, done) => {
        const [p, q] = pairs[Math.min(qi, pairs.length - 1)]
        const rel = lineRelation(p, q)
        return (
          <div className="lx-pv4 is-stack">
            <GridLines segs={[{ ...p, colour: '#e8423f', arrows: done && rel === 'parallel' }, { ...q, colour: '#3f81e8', arrows: done && rel === 'parallel' }]} />
            {done && <span className="lx-say">{rel === 'perpendicular' ? `${p.name.join('')} ⊥ ${q.name.join('')}` : rel === 'parallel' ? `${p.name.join('')} // ${q.name.join('')}` : 'neither'}</span>}
          </div>
        )
      }}
    />
  )
}

/** Which of the drawn lines is perpendicular (or parallel) to AB through C? (3B pp. 14, 17). */
export function WhichLine({ base, through, candidates, kind }: { base: Seg; through: [number, number]; candidates: [number, number][]; kind: 'perpendicular' | 'parallel' }) {
  const segs: Seg[] = candidates.map((end, i) => ({ a: through, b: end, name: ['', String(i + 1)], colour: ['#e8423f', '#2f8a42', '#a565f0'][i] }))
  const right = segs.findIndex((s) => lineRelation(base, s) === kind)
  return (
    <AskAbout
      tag={`drawing ${kind} lines`}
      scene="paper"
      intro={`A line is drawn through point C, ${kind} to Line ${base.name.join('')}.`}
      qs={[{ ask: 'Which line is drawn correctly?', options: candidates.map((_, i) => `Line ${i + 1}`), answer: `Line ${right + 1}` }]}
      visual={<GridLines segs={[base, ...segs]} dots={[{ at: through, name: 'C' }]} />}
    />
  )
}

// ===========================================================================
// Fractions (3B Chapter 10)
// ===========================================================================

/** Fraction bars, one row per denominator, so equal lengths line up (3B pp. 26–29). */
export function FracBars({ rows, width = 30, colour = '#ff9a2e' }: { rows: { d: number; shaded: number; colour?: string }[]; width?: number; colour?: string }) {
  return (
    <div className="lx-fbars" style={{ width: `${width}em` }}>
      <div className="lx-fbar is-whole">
        <span>1 whole</span>
      </div>
      {rows.map((r, i) => (
        <div key={i} className="lx-fbar">
          {[...Array(r.d)].map((_, k) => (
            <span key={k} style={{ background: k < r.shaded ? (r.colour ?? colour) : '#fff' }}>
              <Frac n={1} d={r.d} />
            </span>
          ))}
        </div>
      ))}
    </div>
  )
}

const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a)
export const simplest = (n: number, d: number) => {
  const g = gcd(n, d) || 1
  return [n / g, d / g] as const
}
export const fstr = (n: number, d: number) => (n === d ? '1' : n === 0 ? '0' : `${n}/${d}`)

/** Missing numerator or denominator in a pair of equivalent fractions (3B pp. 26–31). */
export function EquivFind({ items }: { items: { from: [number, number]; to: number; by: 'den' | 'num' }[] }) {
  return (
    <AskAbout
      tag="equivalent fractions"
      scene="paper"
      intro="Multiply or divide the numerator and the denominator by the same number."
      qs={items.map(({ from: [n, d], to, by }) => {
        if (by === 'den') {
          const ans = (n * to) / d
          return { ask: <><Frac n={n} d={d} /> = <Frac n="?" d={to} /></>, options: around(ans), answer: ans }
        }
        const ans = (d * to) / n
        return { ask: <><Frac n={n} d={d} /> = <Frac n={to} d="?" /></>, options: around(ans, 2), answer: ans }
      })}
      visual={(qi, done) => {
        const it = items[Math.min(qi, items.length - 1)]
        const [n, d] = it.from
        const d2 = it.by === 'den' ? it.to : (d * it.to) / n
        return <FracBars rows={[{ d, shaded: n }, { d: d2, shaded: done || qi > items.indexOf(it) ? (n * d2) / d : 0, colour: '#78e4f5' }]} />
      }}
    />
  )
}

/** Simplest form: divide by the same number until you cannot (3B pp. 30–31). */
export function SimplifyIt({ items }: { items: [number, number][] }) {
  return (
    <AskAbout
      tag="simplest form"
      scene="paper"
      intro="Divide the numerator and the denominator by the same number. Stop when no number divides both."
      qs={items.map(([n, d]) => {
        const [a, b] = simplest(n, d)
        const half = n % 2 === 0 && d % 2 === 0 ? `${n / 2}/${d / 2}` : `${n}/${d + 1}`
        return { ask: `What is ${n}/${d} in its simplest form?`, options: opts(fstr(a, b), half === fstr(a, b) ? `${a}/${b + 1}` : half, `${a + 1}/${b}`), answer: fstr(a, b) }
      })}
      visual={(qi, done) => {
        const [n, d] = items[Math.min(qi, items.length - 1)]
        const [a, b] = simplest(n, d)
        return <FracBars rows={[{ d, shaded: n }, ...(done ? [] : [{ d: b, shaded: a, colour: '#b7e86a' }])]} />
      }}
    />
  )
}

/** Compare and order fractions with bars (3B pp. 32–37). */
export function FracOrder({ fracs, begin = 'smallest', intro }: { fracs: [number, number][]; begin?: 'smallest' | 'greatest'; intro?: ReactNode }) {
  const val = ([n, d]: [number, number]) => n / d
  const sorted = [...fracs].sort((x, y) => (begin === 'smallest' ? val(x) - val(y) : val(y) - val(x)))
  const s = (f: [number, number]) => `${f[0]}/${f[1]}`
  const order = sorted.map(s).join(', ')
  const wrong1 = [...sorted].reverse().map(s).join(', ')
  const wrong2 = [...fracs].sort((x, y) => x[1] - y[1]).map(s).join(', ')
  return (
    <AskAbout
      tag="compare and order fractions"
      scene="paper"
      intro={intro ?? 'Look at the bars. Compare each fraction with one half, or make the denominators the same.'}
      qs={[
        { ask: 'Which is the greatest?', options: fracs.map(s), answer: s([...fracs].sort((x, y) => val(y) - val(x))[0]) },
        { ask: 'Which is the smallest?', options: fracs.map(s), answer: s([...fracs].sort((x, y) => val(x) - val(y))[0]) },
        { ask: `Arrange them in order, beginning with the ${begin}.`, options: opts(order, wrong1, wrong2 === order ? s(fracs[0]) + ', ' + wrong1 : wrong2), answer: order },
      ]}
      visual={<FracBars rows={fracs.map(([n, d], i) => ({ d, shaded: n, colour: ['#ff9a2e', '#78e4f5', '#b7e86a', '#ff8cb6'][i % 4] }))} />}
    />
  )
}

/** Add or subtract fractions (related denominators), shown on bars, answer in simplest form (3B pp. 38–40). */
export function FracAddSub({ items }: { items: { a: [number, number]; b: [number, number]; op: '+' | '-' }[] }) {
  return (
    <AskAbout
      tag="add and subtract fractions"
      scene="paper"
      intro="Make the denominators the same first. Give the answer in its simplest form."
      qs={items.map(({ a, b, op }) => {
        const D = Math.max(a[1], b[1])
        const na = (a[0] * D) / a[1]
        const nb = (b[0] * D) / b[1]
        const n = op === '+' ? na + nb : na - nb
        const [x, y] = simplest(n, D)
        const wrongAdd = `${a[0] + (op === '+' ? b[0] : -b[0])}/${a[1] + b[1]}`
        const sign = op === '+' ? '+' : '−'
        const how = [
          ...(a[1] !== D ? [`${a[0]}/${a[1]} = ${na}/${D} || multiply the numerator and the denominator by ${D / a[1]}`] : []),
          ...(b[1] !== D ? [`${b[0]}/${b[1]} = ${nb}/${D} || multiply the numerator and the denominator by ${D / b[1]}`] : []),
          `${na}/${D} ${sign} ${nb}/${D} = ${n}/${D} || same denominators: ${op === '+' ? 'add' : 'subtract'} the numerators only`,
          ...(fstr(x, y) !== `${n}/${D}` ? [`${n}/${D} = ${fstr(x, y)} || simplest form`] : []),
        ]
        return { ask: `${a[0]}/${a[1]} ${sign} ${b[0]}/${b[1]} = ?`, options: opts(fstr(x, y), wrongAdd.startsWith('-') || wrongAdd.startsWith('0') ? `${n}/${D + 1}` : wrongAdd, `${n + 1}/${D}`), answer: fstr(x, y), how }
      })}
      visual={(qi) => {
        const { a, b, op } = items[Math.min(qi, items.length - 1)]
        const D = Math.max(a[1], b[1])
        const na = (a[0] * D) / a[1]
        const nb = (b[0] * D) / b[1]
        return (
          <div className="lx-pv4 is-stack">
            <FracBars rows={[{ d: a[1], shaded: a[0] }, { d: b[1], shaded: b[0], colour: '#78e4f5' }]} />
            <span className="lx-say">
              <Frac n={a[0]} d={a[1]} /> = <Frac n={na} d={D} /> · <Frac n={b[0]} d={b[1]} /> = <Frac n={nb} d={D} /> · {op === '+' ? 'add' : 'subtract'} the {D === 2 ? 'halves' : `${D}ths`}
            </span>
          </div>
        )
      }}
    />
  )
}

// ===========================================================================
// Length, mass and volume (3B Chapter 11)
// ===========================================================================

type UnitPair = 'm-cm' | 'km-m' | 'kg-g' | 'l-ml'
const UNITS: Record<UnitPair, { big: string; small: string; per: number }> = {
  'm-cm': { big: 'm', small: 'cm', per: 100 },
  'km-m': { big: 'km', small: 'm', per: 1000 },
  'kg-g': { big: 'kg', small: 'g', per: 1000 },
  'l-ml': { big: 'ℓ', small: 'ml', per: 1000 },
}

export const compound = (v: number, u: UnitPair) => {
  const { big, small, per } = UNITS[u]
  const b = Math.floor(v / per)
  const s = v % per
  return b ? `${b} ${big}${s ? ` ${s} ${small}` : ''}` : `${s} ${small}`
}

/** Convert between units, with the book's part-whole bar (3B pp. 49–67). */
export function Convert({ items, intro }: { items: { v: number; u: UnitPair; dir: 'toSmall' | 'toBig' }[]; intro?: ReactNode }) {
  return (
    <AskAbout
      tag="convert measures"
      scene="paper"
      intro={intro}
      qs={items.map(({ v, u, dir }) => {
        const { small, per } = UNITS[u]
        if (dir === 'toSmall') return { ask: `${compound(v, u)} = ? ${small}`, options: opts(`${v} ${small}`, `${Math.floor(v / per) * (per / 10) + (v % per)} ${small}`, `${v + per} ${small}`), answer: `${v} ${small}` }
        return { ask: `${v} ${small} = ?`, options: opts(compound(v, u), compound(v + per, u), compound(Math.floor(v / per) * per + Math.floor((v % per) / 10), u)), answer: compound(v, u) }
      })}
      visual={(qi, done) => {
        const { v, u } = items[Math.min(qi, items.length - 1)]
        const { big, small, per } = UNITS[u]
        const b = Math.floor(v / per)
        const s = v % per
        return (
          <div className="lx-pwbar">
            <div className="lx-pwbar-total">{done ? `${v} ${small} = ${compound(v, u)}` : '?'}</div>
            <div className="lx-pwbar-row">
              <span style={{ flex: Math.max(b * per, per * 0.6) }}>
                <b>{b * per} {small}</b>
                <small>({b} {big})</small>
              </span>
              {s > 0 && (
                <span className="is-part" style={{ flex: Math.max(s, per * 0.35) }}>
                  <b>{s} {small}</b>
                </span>
              )}
            </div>
          </div>
        )
      }}
    />
  )
}

/** A measuring tape in centimetres, read at the arrow (3B p. 49). */
export function Tape({ cm, from }: { cm: number; from?: number }) {
  const start = from ?? Math.max(0, Math.floor((cm - 40) / 10) * 10)
  const W = 620
  const span = 60
  const x = (v: number) => 20 + ((v - start) / span) * (W - 40)
  return (
    <svg className="lx-tape" viewBox={`0 0 ${W} 110`}>
      <rect x="6" y="40" width={W - 12} height="46" rx="4" fill="#ffd23f" stroke={INK} strokeWidth="2.4" />
      {[...Array(span + 1).keys()].map((i) => {
        const v = start + i
        const big = v % 10 === 0
        return (
          <g key={i}>
            <line x1={x(v)} y1="40" x2={x(v)} y2={big ? 64 : v % 5 === 0 ? 56 : 50} stroke={INK} strokeWidth={big ? 2 : 1} />
            {big && (
              <text x={x(v)} y="80" textAnchor="middle" fontSize="13" fontWeight="800" fill={INK}>
                {v}
              </text>
            )}
          </g>
        )
      })}
      <path d={`M${x(cm)} 36l-9 -18h18z`} fill="#e8423f" stroke={INK} strokeWidth="1.4" />
    </svg>
  )
}

/** A weighing scale with 100 g markings up to a few kilograms (3B pp. 54–58). */
export function KgDial({ grams, maxKg = 5, sprite }: { grams: number; maxKg?: number; sprite?: SpriteName }) {
  const total = maxKg * 1000
  const angle = (g: number) => (g / total) * 360
  return (
    <div className="lx-dial-wrap">
      {sprite && <div className="lx-dial-top"><Sprite name={sprite} size={3.4} /></div>}
      <svg className="lx-dial" viewBox="-60 -60 120 120">
        <circle r="56" fill="#fff" stroke={INK} strokeWidth="4" />
        {[...Array(maxKg * 10).keys()].map((i) => {
          const g = i * 100
          const big = g % 1000 === 0
          const mid = g % 500 === 0 && !big
          return <line key={i} x1="0" y1={big ? -40 : mid ? -44 : -47} x2="0" y2="-52" stroke={INK} strokeWidth={big ? 2 : mid ? 1.3 : 0.8} transform={`rotate(${angle(g)})`} />
        })}
        {[...Array(maxKg).keys()].map((i) => {
          const a = (angle(i * 1000) * Math.PI) / 180
          return (
            <text key={i} x={Math.sin(a) * 31} y={-Math.cos(a) * 31 + 3.5} textAnchor="middle" fontSize="9" fontWeight="800" fill={INK}>
              {i === 0 ? `0` : i}
            </text>
          )
        })}
        <text y="-12" textAnchor="middle" fontSize="7" fontWeight="700" fill="#5a6478">kg</text>
        <line x1="0" y1="6" x2="0" y2="-47" stroke="#e8423f" strokeWidth="2.6" strokeLinecap="round" transform={`rotate(${angle(grams)})`} />
        <circle r="4" fill={INK} />
      </svg>
    </div>
  )
}

/** A measuring beaker in millilitres (3B pp. 61–67). */
export function Beaker({ ml, max = 1000, major = 100, minor = 50, colour = '#78c8ff', label }: { ml: number; max?: number; major?: number; minor?: number; colour?: string; label?: string }) {
  const H = 220
  const y = (v: number) => 20 + H - (v / max) * H
  return (
    <div className="lx-beaker-wrap">
      <svg className="lx-beaker" viewBox="0 0 170 260">
        <rect x="30" y={y(ml)} width="80" height={y(0) - y(ml)} fill={colour} opacity="0.85" />
        <path d={`M30 10 V${y(0)} H110 V10`} fill="none" stroke={INK} strokeWidth="3.2" />
        {[...Array(Math.round(max / minor) + 1).keys()].map((i) => {
          const v = i * minor
          const big = v % major === 0
          return (
            <g key={i}>
              <line x1="110" y1={y(v)} x2={big ? 92 : 100} y2={y(v)} stroke={INK} strokeWidth={big ? 2 : 1.2} />
              {big && v > 0 && (
                <text x="116" y={y(v) + 4} fontSize="11" fontWeight="700" fill={INK}>
                  {v} ml
                </text>
              )}
            </g>
          )
        })}
      </svg>
      {label && <span className="lx-say">{label}</span>}
    </div>
  )
}

/** Read the beakers (3B pp. 61–64). */
export function ReadBeaker({ items, intro }: { items: { ml: number; max?: number; major?: number; minor?: number; what: string; colour?: string }[]; intro?: ReactNode }) {
  return (
    <AskAbout
      tag="volume in millilitres"
      scene="kitchen"
      intro={intro ?? 'What does each marking stand for? Count up to the top of the liquid.'}
      qs={items.map((it) => ({ ask: `How much ${it.what} is there?`, options: opts(`${it.ml} ml`, `${it.ml + (it.minor ?? 50)} ml`, `${Math.max(it.minor ?? 50, it.ml - (it.minor ?? 50))} ml`), answer: `${it.ml} ml` }))}
      visual={(qi) => {
        const it = items[Math.min(qi, items.length - 1)]
        return <Beaker ml={it.ml} max={it.max} major={it.major} minor={it.minor} colour={it.colour} />
      }}
    />
  )
}

// ===========================================================================
// Area and perimeter (3B Chapter 12)
// ===========================================================================

type Cell = [number, number] | [number, number, 'tl' | 'tr' | 'bl' | 'br']

/** Area in squares (halves count half) and perimeter in unit edges, both counted from the cells. */
export function measureCells(cells: Cell[]) {
  const full = cells.filter((c) => c.length === 2)
  const halves = cells.length - full.length
  const key = (x: number, y: number) => `${x},${y}`
  const set = new Set(full.map(([x, y]) => key(x, y)))
  let per = 0
  for (const [x, y] of full) {
    if (!set.has(key(x - 1, y))) per++
    if (!set.has(key(x + 1, y))) per++
    if (!set.has(key(x, y - 1))) per++
    if (!set.has(key(x, y + 1))) per++
  }
  return { area: full.length + halves / 2, perimeter: halves ? null : per }
}

/** A figure on a square grid. */
export function GridFigure({ cells, cols, rows, colour = '#ff9a2e', name, unit, size = 1 }: { cells: Cell[]; cols: number; rows: number; colour?: string; name?: string; unit?: string; size?: number }) {
  const u = 34
  const tri = (x: number, y: number, c: string) => {
    const [x0, y0, x1, y1] = [x * u, y * u, x * u + u, y * u + u]
    const pts = c === 'tl' ? [[x0, y0], [x1, y0], [x0, y1]] : c === 'tr' ? [[x0, y0], [x1, y0], [x1, y1]] : c === 'bl' ? [[x0, y0], [x0, y1], [x1, y1]] : [[x1, y0], [x1, y1], [x0, y1]]
    return pts.map((p) => p.join(',')).join(' ')
  }
  return (
    <figure className="lx-gridfig" style={{ fontSize: `${size}em` }}>
      <svg viewBox={`-6 -6 ${cols * u + 12} ${rows * u + 12}`} style={{ width: `${cols * 1.9}em` }}>
        {cells.map((c, i) =>
          c.length === 2 ? (
            <rect key={i} x={c[0] * u} y={c[1] * u} width={u} height={u} fill={colour} />
          ) : (
            <polygon key={i} points={tri(c[0], c[1], c[2])} fill={colour} />
          ),
        )}
        {[...Array(cols + 1).keys()].map((i) => (
          <line key={`v${i}`} x1={i * u} y1="0" x2={i * u} y2={rows * u} stroke="#9aa3b5" strokeWidth="1" />
        ))}
        {[...Array(rows + 1).keys()].map((i) => (
          <line key={`h${i}`} x1="0" y1={i * u} x2={cols * u} y2={i * u} stroke="#9aa3b5" strokeWidth="1" />
        ))}
      </svg>
      {(name || unit) && (
        <figcaption>
          {name && <b>{name}</b>} {unit && <small>each square is {unit}</small>}
        </figcaption>
      )}
    </figure>
  )
}

/** A rectangle from its length and breadth, as cells. */
export const rectCells = (l: number, b: number, x = 0, y = 0): Cell[] => [...Array(b).keys()].flatMap((j) => [...Array(l).keys()].map((i) => [x + i, y + j] as Cell))

/** Find the area or the perimeter of figures on a grid (3B pp. 82–92). */
export function AreaPerim({ figures, ask, unit = 'square units', intro }: { figures: { name: string; cells: Cell[]; cols: number; rows: number; colour?: string }[]; ask: 'area' | 'perimeter' | 'both'; unit?: string; intro?: ReactNode }) {
  const areaUnit = unit === 'cm' ? 'cm²' : unit === 'm' ? 'm²' : 'square units'
  const lenUnit = unit === 'cm' ? 'cm' : unit === 'm' ? 'm' : 'units'
  const qs: AskQ[] = figures.flatMap((f) => {
    const { area, perimeter } = measureCells(f.cells)
    const out: AskQ[] = []
    if (ask !== 'perimeter') out.push({ ask: `What is the area of Figure ${f.name}?`, options: opts(`${area} ${areaUnit}`, `${area + 1} ${areaUnit}`, `${perimeter ?? area + 2} ${areaUnit}`), answer: `${area} ${areaUnit}` })
    if (ask !== 'area' && perimeter !== null) out.push({ ask: `What is the perimeter of Figure ${f.name}?`, options: opts(`${perimeter} ${lenUnit}`, `${area} ${lenUnit}`, `${perimeter + 2} ${lenUnit}`), answer: `${perimeter} ${lenUnit}` })
    return out
  })
  const owner = figures.flatMap((f) => {
    const { perimeter } = measureCells(f.cells)
    return ask === 'both' && perimeter !== null ? [f, f] : [f]
  })
  return (
    <AskAbout
      tag={ask === 'perimeter' ? 'perimeter' : ask === 'area' ? 'area' : 'area and perimeter'}
      scene="paper"
      intro={intro ?? (ask === 'perimeter' ? 'Count the sides all the way round. Start at one corner and go one way.' : 'Count the squares. Two half squares make one square.')}
      qs={qs}
      visual={(qi) => {
        const f = owner[Math.min(qi, owner.length - 1)]
        return <GridFigure cells={f.cells} cols={f.cols} rows={f.rows} colour={f.colour} name={`Figure ${f.name}`} unit={unit === 'cm' ? '1 cm by 1 cm' : unit === 'm' ? '1 m by 1 m' : '1 square unit'} />
      }}
    />
  )
}

/** A labelled rectangle or square: area = length × breadth, perimeter = all the sides (3B pp. 93–95). */
export function RectAP({ items }: { items: { l: number; b: number; unit: 'cm' | 'm'; what?: string; ask?: 'area' | 'perimeter' | 'both' }[] }) {
  const qs = items.flatMap((it) => {
    const A = it.l * it.b
    const P = 2 * (it.l + it.b)
    const out: AskQ[] = []
    const name = it.what ?? (it.l === it.b ? 'the square' : 'the rectangle')
    if ((it.ask ?? 'both') !== 'perimeter') out.push({ ask: `What is the area of ${name}?`, options: opts(`${A} ${it.unit}²`, `${P} ${it.unit}²`, `${it.l + it.b} ${it.unit}²`), answer: `${A} ${it.unit}²` })
    if ((it.ask ?? 'both') !== 'area') out.push({ ask: `What is the perimeter of ${name}?`, options: opts(`${P} ${it.unit}`, `${A} ${it.unit}`, `${it.l + it.b} ${it.unit}`), answer: `${P} ${it.unit}` })
    return out.map((q) => ({ ...q, it }))
  })
  return (
    <AskAbout
      tag="area and perimeter"
      scene="paper"
      intro="Area = length × breadth. Perimeter = length + breadth + length + breadth."
      qs={qs}
      visual={(qi) => {
        const it = (qs[Math.min(qi, qs.length - 1)] as AskQ & { it: (typeof items)[number] }).it
        const max = Math.max(it.l, it.b)
        const w = (it.l / max) * 18
        const h = (it.b / max) * 18
        return (
          <div className="lx-rectap">
            <div className="lx-rectap-box" style={{ width: `${Math.max(w, 3)}em`, height: `${Math.max(h, 3)}em` }}>
              <span className="is-top">{it.l} {it.unit}</span>
              <span className="is-side">{it.b} {it.unit}</span>
            </div>
          </div>
        )
      }}
    />
  )
}

/** Tap squares to build a figure; the area and perimeter count themselves (3B pp. 82–96). */
export function AreaBuilder({ cols = 10, rows = 7 }: { cols?: number; rows?: number }) {
  const [on, setOn] = useState<Set<string>>(() => new Set(['3,2', '4,2', '5,2', '3,3', '4,3', '5,3']))
  const cells = [...on].map((k) => k.split(',').map(Number) as Cell)
  const { area, perimeter } = measureCells(cells)
  const u = 34
  const toggle = (x: number, y: number) => {
    const n = new Set(on)
    const k = `${x},${y}`
    if (n.has(k)) n.delete(k)
    else n.add(k)
    setOn(n)
    sfx.tap(n.size % 10)
  }
  return (
    <Act more={<ActMore at={area * 100 + (perimeter ?? 0)} pages={() => taskPages({ task: <>Find the area and the perimeter of the figure.</>, lines: [`Area: count the squares inside || ${area} squares`, `Area = *${area} square units* || each square is 1 square unit`, `Perimeter: walk round the outside and count the edges || ${perimeter ?? "?"} edges`, `Perimeter = *${perimeter ?? "?"} units* || each edge is 1 unit`], answer: `${area} square units, ${perimeter ?? "?"} units`, check: [`Count again from a different corner || the same ${perimeter ?? "?"}`] })} />}
      tag="area and perimeter"
      scene="paper"
      prompt={
        <>
          Tap squares to make a figure. Area <b>{area} square units</b> · perimeter <b>{perimeter} units</b>.
        </>
      }
      tools={
        <>
          <Btn onClick={() => setOn(new Set())}>clear</Btn>
          <Btn tone="blue" onClick={() => setOn(new Set(rectCells(4, 3, 2, 2).map((c) => `${c[0]},${c[1]}`)))}>
            4 by 3 rectangle
          </Btn>
          <Btn tone="pink" onClick={() => setOn(new Set(rectCells(3, 3, 3, 2).map((c) => `${c[0]},${c[1]}`)))}>
            3 by 3 square
          </Btn>
        </>
      }
    >
      <svg className="lx-areabuild" viewBox={`-6 -6 ${cols * u + 12} ${rows * u + 12}`}>
        {[...Array(rows).keys()].flatMap((y) =>
          [...Array(cols).keys()].map((x) => (
            <rect key={`${x},${y}`} x={x * u} y={y * u} width={u} height={u} fill={on.has(`${x},${y}`) ? '#ff9a2e' : '#fff'} stroke="#9aa3b5" strokeWidth="1" onClick={(e) => (e.stopPropagation(), toggle(x, y))} style={{ cursor: 'pointer' }} />
          )),
        )}
      </svg>
    </Act>
  )
}

// ===========================================================================
// Time (3B Chapter 13)
// ===========================================================================

/** A clock with a second hand (3B pp. 104–105). */
export function ClockSec({ h, m, s, size = 12 }: { h: number; m: number; s: number; size?: number }) {
  const sa = (s / 60) * 360
  const ma = ((m + s / 60) / 60) * 360
  const ha = (((h % 12) + m / 60) / 12) * 360
  return (
    <svg className="lx-clock" viewBox="-50 -50 100 100" style={{ width: `${size}em`, height: `${size}em` }}>
      <circle r="47" fill="#fff" stroke={INK} strokeWidth="3" />
      {[...Array(60).keys()].map((i) => (
        <line key={i} x1="0" y1={i % 5 ? -42 : -39} x2="0" y2="-44" stroke={INK} strokeWidth={i % 5 ? 0.6 : 1.4} transform={`rotate(${i * 6})`} />
      ))}
      {[...Array(12).keys()].map((i) => {
        const a = ((i + 1) / 12) * Math.PI * 2
        return (
          <text key={i} x={Math.sin(a) * 31} y={-Math.cos(a) * 31 + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill={INK}>
            {i + 1}
          </text>
        )
      })}
      <line x1="0" y1="4" x2="0" y2="-22" stroke="#e8423f" strokeWidth="4.5" strokeLinecap="round" transform={`rotate(${ha})`} />
      <line x1="0" y1="6" x2="0" y2="-37" stroke="#2a7bd5" strokeWidth="3" strokeLinecap="round" transform={`rotate(${ma})`} />
      <line x1="0" y1="9" x2="0" y2="-42" stroke="#2f8a42" strokeWidth="1.3" strokeLinecap="round" transform={`rotate(${sa})`} />
      <circle r="3.5" fill={INK} />
    </svg>
  )
}

const pad2 = (n: number) => String(n).padStart(2, '0')
/** 24-hour time as the book prints it: "14 30". */
export const t24 = (h: number, m: number) => `${pad2(h)} ${pad2(m)}`
/** 12-hour time with am/pm: "2:30 pm". 00 00 is 12:00 am, 12 00 is 12:00 pm. */
export const t12 = (h: number, m: number) => `${h % 12 === 0 ? 12 : h % 12}:${pad2(m)} ${h < 12 ? 'am' : 'pm'}`
/** "fourteen thirty hours". */
const NUMW = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty', 'twenty-one', 'twenty-two', 'twenty-three']
const minW = (m: number) => (m === 0 ? 'hundred' : m < 10 ? `zero ${NUMW[m]}` : m < 24 ? NUMW[m] : `${['', '', 'twenty', 'thirty', 'forty', 'fifty'][Math.floor(m / 10)]}${m % 10 ? `-${NUMW[m % 10]}` : ''}`)
export const say24 = (h: number, m: number) => `${h < 10 ? `zero ${NUMW[h]}` : NUMW[h]} ${minW(m)} hours`

/** 12-hour and 24-hour clock (3B pp. 106–107). */
export function Clock24({ items }: { items: { h: number; m: number; to: '24' | '12'; what?: string }[] }) {
  return (
    <AskAbout
      tag="24-hour clock"
      scene="class"
      intro="After 12 noon, add 12 to the hour. Midnight is 00 00."
      qs={items.map((it) =>
        it.to === '24'
          ? { ask: `${it.what ? `${it.what} at ` : ''}${t12(it.h, it.m)}. What is it in 24-hour clock?`, options: opts(t24(it.h, it.m), t24((it.h + 12) % 24, it.m), t24(it.h % 12, it.m) === t24(it.h, it.m) ? t24(it.h, (it.m + 30) % 60) : t24(it.h % 12, it.m)), answer: t24(it.h, it.m) }
          : { ask: `${it.what ? `${it.what} at ` : ''}${t24(it.h, it.m)}. What is it in 12-hour clock?`, options: opts(t12(it.h, it.m), t12((it.h + 12) % 24, it.m), `${it.h % 12 === 0 ? 12 : it.h % 12}:${pad2(it.m)} ${it.h < 12 ? 'pm' : 'am'}` === t12((it.h + 12) % 24, it.m) ? t12(it.h, (it.m + 15) % 60) : `${it.h}:${pad2(it.m)} pm`), answer: t12(it.h, it.m) },
      )}
      visual={(qi, done) => {
        const it = items[Math.min(qi, items.length - 1)]
        return (
          <div className="lx-clock-pair">
            <ClockSec h={it.h} m={it.m} s={0} size={9} />
            <div className="lx-digital">
              <span>{it.to === '24' ? t12(it.h, it.m) : t24(it.h, it.m)}</span>
              {done && <small>{say24(it.h, it.m)}</small>}
            </div>
          </div>
        )
      }}
    />
  )
}

const toMin = (h: number, m: number) => h * 60 + m
const fromMin = (t: number) => [Math.floor(((t % 1440) + 1440) % 1440 / 60), (((t % 1440) + 1440) % 1440) % 60] as const
export const hmin = (mins: number) => {
  const h = Math.floor(mins / 60)
  const m = mins % 60
  return h ? `${h} h${m ? ` ${m} min` : ''}` : `${m} min`
}

/** A timeline from a starting time to a finishing time, jumping to the next hour first (3B pp. 108–110). */
export function TimeLine({ start, end, showEnd = true, showDur = true }: { start: number; end: number; showEnd?: boolean; showDur?: boolean }) {
  const marks: number[] = [start]
  let t = start
  if (t % 60 && end - t > 60 - (t % 60)) {
    t += 60 - (t % 60)
    marks.push(t)
  }
  while (end - t >= 60) {
    t += 60
    marks.push(t)
  }
  if (t !== end) marks.push(end)
  const W = 620
  const x = (v: number) => 30 + ((v - start) / Math.max(1, end - start)) * (W - 60)
  return (
    <svg className="lx-timeline" viewBox={`0 0 ${W} 120`}>
      <line x1="20" y1="64" x2={W - 20} y2="64" stroke={INK} strokeWidth="3" />
      {marks.map((v, i) => {
        const [h, m] = fromMin(v)
        const last = i === marks.length - 1
        return (
          <g key={i}>
            <line x1={x(v)} y1="54" x2={x(v)} y2="74" stroke={INK} strokeWidth="2.6" />
            <text x={x(v)} y="96" textAnchor="middle" fontSize="14" fontWeight="800" fill={last && !showEnd ? '#e8423f' : INK}>
              {last && !showEnd ? '?' : t24(h, m)}
            </text>
            {i > 0 && showDur && (
              <>
                <path d={`M${x(marks[i - 1]) + 4} 50 Q${(x(marks[i - 1]) + x(v)) / 2} 18 ${x(v) - 4} 50`} fill="none" stroke="#3f81e8" strokeWidth="2.4" />
                <text x={(x(marks[i - 1]) + x(v)) / 2} y="26" textAnchor="middle" fontSize="13" fontWeight="800" fill="#3f81e8">
                  {hmin(v - marks[i - 1])}
                </text>
              </>
            )}
          </g>
        )
      })}
    </svg>
  )
}

/**
 * Starting time, finishing time and duration (3B pp. 108–110). `find` says
 * which of the three is asked; the other two are given in the story.
 */
export function TimeProblem({ items }: { items: { text: ReactNode; start: [number, number]; mins: number; find: 'end' | 'start' | 'duration' }[] }) {
  return (
    <AskAbout
      tag="starting time, finishing time, duration"
      scene="class"
      intro="Draw a timeline. Jump to the next hour first, then on in hours and minutes."
      qs={items.map((it) => {
        const s = toMin(...it.start)
        const e = s + it.mins
        const [eh, em] = fromMin(e)
        const [sh, sm] = it.start
        if (it.find === 'end') return { ask: it.text, options: opts(t24(eh, em), t24(...fromMin(e + 60)), t24(...fromMin(e - 10))), answer: t24(eh, em) }
        if (it.find === 'start') return { ask: it.text, options: opts(t24(sh, sm), t24(...fromMin(s + 60)), t24(...fromMin(s - 10))), answer: t24(sh, sm) }
        return { ask: it.text, options: opts(hmin(it.mins), hmin(it.mins + 60), hmin(Math.max(5, it.mins - 15))), answer: hmin(it.mins) }
      })}
      visual={(qi, done) => {
        const it = items[Math.min(qi, items.length - 1)]
        const s = toMin(...it.start)
        return <TimeLine start={s} end={s + it.mins} showEnd={done || it.find !== 'end'} showDur={done || it.find !== 'duration'} />
      }}
    />
  )
}

/** A stopwatch: what can you do in 10 seconds? (3B pp. 104–105). */
export function Stopwatch() {
  const [ms, setMs] = useState(0)
  const [run, setRun] = useState(false)
  const t0 = useRef(0)
  useEffect(() => {
    if (!run) return
    t0.current = performance.now() - ms
    const id = setInterval(() => setMs(performance.now() - t0.current), 50)
    return () => clearInterval(id)
    // ms is read once when the watch starts.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [run])
  const s = Math.floor(ms / 1000)
  return (
    <Act more={<ActMore at={s} pages={() => taskPages({ task: <>How long is {s} seconds? How many seconds in a minute?</>, lines: [`60 seconds = 1 minute || the long hand goes once round the seconds dial`, s >= 60 ? `${s} s = ${Math.floor(s / 60)} min ${s % 60} s || ${Math.floor(s / 60)} × 60 = ${Math.floor(s / 60) * 60}, and ${s % 60} left` : `${s} s is less than 1 minute || 60 − ${s} = ${60 - s} more seconds to make a minute`, `10 seconds: count "one thousand, two thousand…" to ten || a steady count for one second each`], answer: `${s} s`, check: [`6 lots of 10 seconds = 60 s = 1 min || 6 × 10 = 60`] })} />}
      tag="seconds"
      scene="field"
      prompt={<>How many times can you clap, hop or write your name in <b>10 seconds</b>? 60 seconds make 1 minute.</>}
      tools={
        <>
          <Btn tone={run ? 'warn' : 'go'} onClick={() => (setRun(!run), sfx.whoosh())}>
            {run ? 'stop' : 'start'}
          </Btn>
          <Btn onClick={() => (setRun(false), setMs(0))}>reset</Btn>
        </>
      }
    >
      <div className="lx-clock-pair">
        <ClockSec h={0} m={Math.floor(s / 60)} s={s % 60} size={12} />
        <div className="lx-digital">
          <span>
            {Math.floor(s / 60)} min {pad2(s % 60)} s
          </span>
          <small>{(ms / 1000).toFixed(1)} seconds</small>
        </div>
      </div>
    </Act>
  )
}
