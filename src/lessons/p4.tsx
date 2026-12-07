import { useState, type ReactNode } from 'react'
import './p4.css'
import { Sprite, type SpriteName } from './pixel'
import { Act, Btn, Feedback, rand, shuffle, useCheck } from './kit'
import { AskAbout, Frac, type AskQ } from './b1b'
import { BarModel } from './p2'
import { KeyPad, opts } from './p3'
import { sfx } from './sfx'
import { SvgMath, withFracs } from './math-text'
import { ActMore } from './act-more'
import { taskPages } from './teach-scaffold'
import { mulWork } from './act-work'

/**
 * Activities for Primary 4, Textbook 4A: numbers to 100 000 and rounding,
 * factors and multiples, multiplying by a 2-digit number and dividing a
 * 4-digit number, tables and line graphs, mixed numbers and improper
 * fractions, adding and subtracting unlike fractions, and fractions of a set.
 * Textbook 4B's activities are in p4b.tsx.
 */

export const INK = '#1d2238'

// ===========================================================================
// Number helpers
// ===========================================================================

/** 12563 → "12 563", the way the book spaces 5-digit numbers. 4-digit numbers stay together. */
export const sp = (n: number) => (Math.abs(n) >= 10000 ? n.toLocaleString('en-GB').replace(/,/g, ' ') : String(n))

const ONES = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine']
const TEENS = ['ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen']
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety']

function under100(r: number) {
  return r < 10 ? ONES[r] : r < 20 ? TEENS[r - 10] : TENS[Math.floor(r / 10)] + (r % 10 ? `-${ONES[r % 10]}` : '')
}
function under1000(n: number): string {
  const h = Math.floor(n / 100)
  const r = n % 100
  if (!h) return under100(r)
  return `${ONES[h]} hundred${r ? ` and ${under100(r)}` : ''}`
}

/** 74958 → "seventy-four thousand, nine hundred and fifty-eight" (4A p. 25). */
export function words5(n: number): string {
  if (n === 0) return 'zero'
  if (n === 100000) return 'one hundred thousand'
  const th = Math.floor(n / 1000)
  const r = n % 1000
  if (!th) return under1000(r)
  const head = `${under1000(th)} thousand`
  if (!r) return head
  return `${head}${r < 100 ? ' and ' : ', '}${under1000(r)}`
}

/** Greatest common factor and least common multiple. */
export const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : Math.abs(a))
export const lcm = (a: number, b: number) => (a * b) / gcd(a, b)
export const factorsOf = (n: number) => [...Array(n).keys()].map((k) => k + 1).filter((k) => n % k === 0)
export const multiplesOf = (n: number, count = 12) => [...Array(count).keys()].map((k) => n * (k + 1))

/** Round a decimal for display without float noise: fix(0.1 + 0.2, 1) → "0.3". */
export const fix = (x: number, dp: number) => x.toFixed(dp)

/** The digit of n (given as text, so decimals stay exact) at the place 10^e. */
export function digitAt(n: string, e: number): number {
  const [i, f = ''] = n.replace('-', '').split('.')
  if (e >= 0) return Number(i[i.length - 1 - e] ?? 0)
  return Number(f[-e - 1] ?? 0)
}

const PLACE_NAME: Record<number, string> = { 7: 'Ten millions', 6: 'Millions', 5: 'Hundred thousands', 4: 'Ten thousands', 3: 'Thousands', 2: 'Hundreds', 1: 'Tens', 0: 'Ones', [-1]: 'Tenths', [-2]: 'Hundredths', [-3]: 'Thousandths' }
export const placeWord: Record<number, [string, string]> = {
  7: ['ten million', 'ten millions'],
  6: ['million', 'millions'],
  5: ['hundred thousand', 'hundred thousands'],
  4: ['ten thousand', 'ten thousands'],
  3: ['thousand', 'thousands'],
  2: ['hundred', 'hundreds'],
  1: ['ten', 'tens'],
  0: ['one', 'ones'],
  [-1]: ['tenth', 'tenths'],
  [-2]: ['hundredth', 'hundredths'],
  [-3]: ['thousandth', 'thousandths'],
}
/** "3 tens", "1 tenth". */
export const placeOf = (k: number, e: number) => `${k} ${placeWord[e][k === 1 ? 0 : 1]}`
/** The value a digit stands for at place e, as text: (7, -2) → "0.07". */
export const valueAt = (k: number, e: number) => (e >= 0 ? sp(k * 10 ** e) : fix(k / 10 ** -e, -e))

const DISC_COLOUR: Record<number, { bg: string; fg: string; label: string }> = {
  7: { bg: '#1d2238', fg: '#fff', label: '10 000 000' },
  6: { bg: '#e8423f', fg: '#fff', label: '1 000 000' },
  5: { bg: '#3d7be0', fg: '#fff', label: '100 000' },
  4: { bg: '#a565f0', fg: '#fff', label: '10 000' },
  3: { bg: '#ffd23f', fg: INK, label: '1000' },
  2: { bg: '#ff8cb6', fg: INK, label: '100' },
  1: { bg: '#78e4f5', fg: INK, label: '10' },
  0: { bg: '#b7e86a', fg: INK, label: '1' },
  [-1]: { bg: '#ffb36b', fg: INK, label: '0.1' },
  [-2]: { bg: '#9fd0ff', fg: INK, label: '0.01' },
  [-3]: { bg: '#e2c6ff', fg: INK, label: '0.001' },
}

/** The places a number needs, from its biggest digit down to its last decimal. */
export function placesFor(n: string, minTop = 0) {
  const [i, f = ''] = n.split('.')
  const top = Math.max(minTop, i.length - 1)
  return [...Array(top + 1 + f.length).keys()].map((k) => top - k)
}

/** Number discs in place-value columns, from ten thousands down to thousandths. */
export function PVDiscs({ n, places, size = 1 }: { n: string | number; places?: number[]; size?: number }) {
  const s = String(n)
  const ps = places ?? placesFor(s)
  return (
    <div className="lx-discs is-cols p4-discs" style={{ fontSize: `${size}em` }}>
      {ps.map((e) => (
        <div key={e} className={`lx-disc-col ${e === 0 && ps.includes(-1) ? 'p4-disc-ones' : ''}`}>
          {[...Array(digitAt(s, e))].map((_, j) => (
            <span key={j} className="lx-disc p4-disc" style={{ background: DISC_COLOUR[e].bg, color: DISC_COLOUR[e].fg }}>
              {DISC_COLOUR[e].label}
            </span>
          ))}
        </div>
      ))}
    </div>
  )
}

/** A place-value chart with any places, a decimal point after the ones when there are decimals. */
export function PVChart({ n, places, highlight, blank }: { n: string | number; places?: number[]; highlight?: number | number[]; blank?: number[] }) {
  const s = String(n)
  const ps = places ?? placesFor(s)
  const hi = Array.isArray(highlight) ? highlight : highlight === undefined ? [] : [highlight]
  return (
    <div className="lx-thchart p4-pvchart" style={{ gridTemplateColumns: `repeat(${ps.length}, 6.4em)` }}>
      {ps.map((e) => (
        <div key={e} className={`lx-thchart-col ${hi.includes(e) ? 'is-hi' : ''} ${e === 0 && ps.includes(-1) ? 'p4-ones' : ''} ${e < 0 ? 'p4-dec' : ''}`}>
          <span>{PLACE_NAME[e]}</span>
          <b>{blank?.includes(e) ? '?' : digitAt(s, e)}</b>
        </div>
      ))}
    </div>
  )
}

/** Count the discs: ten thousands, the number and its words (4A pp. 2–5). */
export function CountDiscs5({ n, things, intro, sprite }: { n: number; things: string; intro?: ReactNode; sprite?: SpriteName }) {
  const s = String(n)
  const tth = digitAt(s, 4)
  const swap = Number(`${digitAt(s, 4)}${digitAt(s, 2)}${digitAt(s, 3)}${digitAt(s, 1)}${digitAt(s, 0)}`)
  const other = swap === n ? n + 100 : swap
  return (
    <AskAbout
      tag="count to 100 000"
      scene="paper"
      intro={intro ?? `The discs show how many ${things} there are.`}
      qs={[
        { ask: 'Count the ten thousands. How much is that?', options: opts(sp(tth * 10000), sp(tth * 1000), sp((tth + 1) * 10000)), answer: sp(tth * 10000) },
        { ask: `How many ${things} are there?`, options: opts(sp(n), sp(other), sp(n + 1000 < 100000 ? n + 1000 : n - 1000)), answer: sp(n) },
        { ask: 'How do we write it in words?', options: opts(words5(n), words5(other), words5(n + 10000 < 100000 ? n + 10000 : n - 10000)), answer: words5(n) },
      ]}
      visual={
        <div className="lx-pv4">
          {sprite && <Sprite name={sprite} size={4} />}
          <PVDiscs n={n} places={[4, 3, 2, 1, 0]} size={0.8} />
        </div>
      }
    />
  )
}

/** What does each digit of a 5-digit number stand for? (4A pp. 4–5). */
export function PlaceValue5({ n }: { n: number }) {
  const s = String(n)
  const d = [4, 3, 2, 1, 0].map((e) => digitAt(s, e))
  const pick = [3, 2, 1].find((e) => digitAt(s, e) > 0) ?? 2
  const k = digitAt(s, pick)
  const expanded = d.map((x, i) => sp(x * 10 ** (4 - i))).join(' + ')
  const qs: AskQ[] = [
    { ask: 'What number do the discs show?', options: opts(sp(n), sp(Number(d.slice().reverse().join('')) || n + 1), sp(n - d[4] + d[3])), answer: sp(n) },
    { ask: `The digit ${d[0]} is in the ten thousands place. What is its value?`, options: opts(sp(d[0] * 10000), sp(d[0] * 1000), d[0]), answer: sp(d[0] * 10000) },
    { ask: `In ${sp(n)}, what does the digit ${k} stand for?`, options: opts(sp(k * 10 ** pick), sp(k * 10 ** (pick + 1)), k), answer: sp(k * 10 ** pick) },
    { ask: `Which is the same as ${sp(n)}?`, options: opts(expanded, d.join(' + '), d.map((x, i) => sp(x * 10 ** (3 - i < 0 ? 0 : 3 - i))).join(' + ')), answer: expanded },
  ]
  return (
    <AskAbout
      tag="place value"
      scene="paper"
      qs={qs}
      visual={(qi) => (
        <div className="lx-pv4 is-stack">
          <PVDiscs n={n} places={[4, 3, 2, 1, 0]} size={0.72} />
          <PVChart n={n} places={[4, 3, 2, 1, 0]} highlight={qi === 1 ? 4 : qi === 2 ? pick : undefined} />
        </div>
      )}
    />
  )
}

/** > or < ? Compare from the biggest place down (4A pp. 6–9). */
export function Compare5({ pairs, places = [4, 3, 2, 1, 0] }: { pairs: [number, number][]; places?: number[] }) {
  return (
    <AskAbout
      tag="compare"
      scene="paper"
      intro="Compare the ten thousands first. If they are the same, compare the thousands, then the hundreds…"
      qs={pairs.map(([a, b]) => ({ ask: `${sp(a)}  ?  ${sp(b)}`, options: ['>', '<', '='], answer: a > b ? '>' : a < b ? '<' : '=' }))}
      visual={(qi) => {
        const [a, b] = pairs[Math.min(qi, pairs.length - 1)]
        const first = places.find((e) => digitAt(String(a), e) !== digitAt(String(b), e))
        return (
          <div className="lx-pv4 is-stack">
            <PVChart n={a} places={places} highlight={first} />
            <PVChart n={b} places={places} highlight={first} />
          </div>
        )
      }}
    />
  )
}

/** Order three or four numbers, with the chart to compare place by place. */
export function OrderBig({ nums, begin = 'smallest', fmt = sp, places }: { nums: number[]; begin?: 'smallest' | 'greatest'; fmt?: (n: number) => string; places?: number[] }) {
  const up = [...nums].sort((a, b) => a - b)
  const order = (begin === 'smallest' ? up : [...up].reverse()).map(fmt).join(', ')
  const back = (begin === 'smallest' ? [...up].reverse() : up).map(fmt).join(', ')
  const mixed = [...nums].map(fmt).join(', ')
  return (
    <AskAbout
      tag="order"
      scene="paper"
      intro="Line up the places. Compare from the left."
      qs={[
        { ask: 'Which is the greatest?', options: nums.map(fmt), answer: fmt(up[up.length - 1]) },
        { ask: 'Which is the smallest?', options: nums.map(fmt), answer: fmt(up[0]) },
        { ask: `Arrange them in ${begin === 'smallest' ? 'increasing' : 'decreasing'} order.`, options: opts(order, back, mixed === order || mixed === back ? `${fmt(up[1])}, ${fmt(up[0])}, ${fmt(up[2])}` : mixed), answer: order },
      ]}
      visual={
        <div className="lx-pv4 is-stack">
          {nums.map((n) => (
            <PVChart key={n} n={fmt === sp ? n : fmt(n)} places={places} />
          ))}
        </div>
      }
    />
  )
}

// ===========================================================================
// A number line for whole numbers or decimals, exact to the step
// ===========================================================================

/** A number line from `from` to `to` in steps of `step`; dp sets how decimals are written. */
export function NLine({ from, to, step, dp = 0, trim, labelEvery = 1, points = [], labels, mid, width = 40 }: { from: number; to: number; step: number; dp?: number; trim?: number; labelEvery?: number; points?: { v: number; label?: string; colour?: string }[]; labels?: Record<string, string>; mid?: boolean; width?: number }) {
  const u = 10 ** dp
  const F = Math.round(from * u)
  const T = Math.round(to * u)
  const S = Math.round(step * u)
  const n = Math.round((T - F) / S)
  const W = 640
  const x = (v: number) => 30 + ((v * u - F) / (T - F)) * (W - 60)
  const fmtv = (k: number) => {
    const v = (F + k * S) / u
    if (!dp) return sp(v)
    let s = fix(v, dp)
    if (trim !== undefined) while (s.includes('.') && s.split('.')[1].length > trim && s.endsWith('0')) s = s.slice(0, -1)
    return s.endsWith('.') ? s.slice(0, -1) : s
  }
  return (
    <svg className="p4-nline" viewBox={`0 0 ${W} 112`} style={{ width: `${width}em` }}>
      <line x1="8" y1="58" x2={W - 8} y2="58" stroke={INK} strokeWidth="3" />
      <path d={`M${W - 8} 58l-10 -6v12z M8 58l10 -6v12z`} fill={INK} />
      {[...Array(n + 1).keys()].map((i) => {
        const big = i % labelEvery === 0
        const isMid = mid && i === n / 2
        return (
          <g key={i}>
            <line x1={x((F + i * S) / u)} y1={big || isMid ? 47 : 51} x2={x((F + i * S) / u)} y2={big || isMid ? 69 : 65} stroke={INK} strokeWidth={big ? 2.4 : 1.4} />
            {(big || isMid) && (
              <text x={x((F + i * S) / u)} y={88} textAnchor="middle" fontSize="14" fontWeight="700" fill={isMid && !big ? '#6b7490' : INK}>
                {fmtv(i)}
              </text>
            )}
            {labels?.[i] && (
              <text x={x((F + i * S) / u)} y={106} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#6b7490">
                {labels[i]}
              </text>
            )}
          </g>
        )
      })}
      {points.map((p, i) => (
        <g key={i}>
          <path d={`M${x(p.v)} 45l-7 -12h14z`} fill={p.colour ?? '#e8423f'} stroke={INK} strokeWidth="1.2" />
          <SvgMath x={x(p.v)} y={26} size={15} fontWeight={800} fill={p.colour ?? '#e8423f'} color={p.colour ?? '#e8423f'} text={p.label ?? (dp ? fix(p.v, dp) : sp(p.v))} />
        </g>
      ))}
    </svg>
  )
}

// ===========================================================================
// Rounding (4A pp. 12–22, 4B pp. 23–26)
// ===========================================================================

const ROUND_NAME: Record<string, string> = { '10': 'ten', '100': 'hundred', '1000': 'thousand', '1': 'whole number', '0.1': 'tenth', '0.01': 'hundredth' }
const decimalsOf = (x: number) => (String(x).split('.')[1] ?? '').length

/** Round x to the nearest `to`, exactly. */
export function roundTo(x: number, to: number) {
  const dp = Math.max(decimalsOf(to), decimalsOf(x))
  const u = 10 ** dp
  const N = Math.round(x * u)
  const T = Math.round(to * u)
  const lower = Math.floor(N / T) * T
  const r = N - lower >= T / 2 ? lower + T : lower
  return { lower: lower / u, higher: (lower + T) / u, mid: (lower + T / 2) / u, rounded: r / u, dp: decimalsOf(to) }
}

/** The number between its lower and higher neighbours, with the midpoint marked. */
export function RoundLine({ x, to, unit = '' }: { x: number; to: number; unit?: string }) {
  const { lower, higher } = roundTo(x, to)
  const dpx = Math.max(decimalsOf(x), decimalsOf(to))
  const name = ROUND_NAME[String(to)] ?? String(to)
  const dp = to >= 10 ? 0 : decimalsOf(to) + 1
  return (
    <div className="p4-roundline">
      <NLine from={lower} to={higher} step={to / 10} dp={dp} trim={decimalsOf(to)} labelEvery={10} mid points={[{ v: x, label: `${dpx ? fix(x, dpx) : sp(x)}${unit}` }]} labels={{ 0: `lower ${name}`, 5: 'midpoint', 10: `higher ${name}` }} />
    </div>
  )
}

/** Round each number to the nearest 10, 100, 1000, whole number, tenth or hundredth. */
export function RoundIt({ items, intro }: { items: { x: number; to: number; unit?: string; what?: string }[]; intro?: ReactNode }) {
  const show = (v: number, dp: number, unit = '') => `${dp ? fix(v, dp) : sp(v)}${unit}`
  return (
    <AskAbout
      tag="rounding"
      scene="paper"
      intro={intro ?? 'Find the lower and higher numbers. Which one is it nearer to? At the midpoint, we round up.'}
      qs={items.map(({ x, to, unit = '', what }) => {
        const r = roundTo(x, to)
        const name = ROUND_NAME[String(to)] ?? String(to)
        const dpx = Math.max(decimalsOf(x), r.dp)
        const nameWithUnit = unit && to >= 10 ? `${sp(to)}${unit}` : name
        const wrongAway = r.rounded === r.lower ? r.higher : r.lower
        const wrongPlace = roundTo(x, to >= 10 ? to * 10 : to * 10).rounded
        return {
          ask: `Round ${what ? `${what}, ` : ''}${show(x, dpx, unit)}, to the nearest ${nameWithUnit}.`,
          options: opts(show(r.rounded, r.dp, unit), show(wrongAway, r.dp, unit), show(wrongPlace, decimalsOf(wrongPlace), unit)),
          answer: show(r.rounded, r.dp, unit),
        }
      })}
      visual={(qi) => {
        const it = items[Math.min(qi, items.length - 1)]
        return <RoundLine x={it.x} to={it.to} unit={it.unit} />
      }}
    />
  )
}

// ===========================================================================
// Factors and multiples (4A Chapter 2)
// ===========================================================================

/** n dots in rows of k; any left over are red. */
export function DotRows({ n, k, colour = '#3f81e8' }: { n: number; k: number; colour?: string }) {
  const rows = Math.ceil(n / k)
  const size = n > 40 ? 0.62 : n > 24 ? 0.8 : 1
  const left = n % k
  return (
    <div className="p4-dotrows" style={{ fontSize: `${size}em` }}>
      {[...Array(rows).keys()].map((r) => (
        <div key={r} className="p4-dotrow">
          {[...Array(r === rows - 1 && left ? left : k).keys()].map((c) => (
            <i key={c} style={{ background: r === rows - 1 && left ? '#e8423f' : colour }} />
          ))}
        </div>
      ))}
    </div>
  )
}

/** Tap a number: can n things go into equal rows of it? Find every factor of n (4A pp. 28–32). */
export function FactorFinder({ n, things = 'counters' }: { n: number; things?: string }) {
  const [k, setK] = useState<number | null>(null)
  const [found, setFound] = useState<number[]>([])
  const chk = useCheck()
  const all = factorsOf(n)
  const tap = (t: number) => {
    setK(t)
    if (n % t === 0) {
      sfx.yes()
      const next = [...new Set([...found, t, n / t])]
      setFound(next)
      if (next.length === all.length) chk.check(true)
    } else sfx.no()
  }
  const pairs = all.filter((f) => f <= n / f && found.includes(f))
  return (
    <Act
      tag="factors"
      more={<ActMore at={n} pages={() => taskPages({ task: <>Find <b>all</b> the factors of {n}.</>, lines: [...all.filter((f) => f * f <= n).map((f) => `${f} × ${n / f} = ${n} || rows of ${f}: ${n / f} rows, nothing left over`), ...[...Array(Math.max(0, Math.floor(Math.sqrt(n)) - 1)).keys()].map((i) => i + 2).filter((t) => n % t).slice(0, 3).map((t) => `${n} ÷ ${t} = ${Math.floor(n / t)} r ${n % t} || ${t} is not a factor: something is left over`), `Factors of ${n}: *${all.join(', ')}* || each pair gives two factors`], answer: all.join(', '), check: [`Stop when the pairs meet || after ${Math.floor(Math.sqrt(n))} the pairs repeat`] })} />}
      scene="paper"
      prompt={
        <>
          Can <b>{n}</b> {things} go into equal rows? Tap a number to try rows of that many. Find <b>all</b> the factors of {n}.
        </>
      }
      status={<Feedback state={chk.v} right={`All found! The factors of ${n} are ${all.join(', ')}.`} />}
      tools={<Btn onClick={() => (setK(null), setFound([]), chk.reset())}>start again</Btn>}
    >
      <div className="p4-factor">
        <div className="p4-factor-tiles">
          {[...Array(n).keys()].map((i) => {
            const t = i + 1
            const state = found.includes(t) ? 'is-yes' : k === t ? 'is-no' : ''
            return (
              <button type="button" key={t} className={`p4-tile ${state}`} onClick={(e) => (e.stopPropagation(), tap(t))}>
                {t}
              </button>
            )
          })}
        </div>
        <div className="p4-factor-see">
          {k ? (
            <>
              <DotRows n={n} k={k} />
              <p className={`p4-factor-say ${n % k ? 'is-no' : 'is-yes'}`}>
                {n % k ? (
                  <>
                    {n} ÷ {k} = {Math.floor(n / k)} R {n % k}. There is a remainder, so <b>{k} is not a factor</b> of {n}.
                  </>
                ) : (
                  <>
                    {n / k} rows of {k}: {n / k} × {k} = {n}. <b>{k} and {n / k} are factors</b> of {n}.
                  </>
                )}
              </p>
            </>
          ) : (
            <p className="p4-factor-say">Every whole number greater than 1 has at least 2 factors: 1 and itself.</p>
          )}
          <div className="p4-pairs">
            {pairs.map((f) => (
              <span key={f}>
                {f} × {n / f}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Act>
  )
}

/** Is k a factor of n? Is n a multiple of k? Divide and look at the remainder. */
export function IsFactor({ items, intro }: { items: { n: number; k: number; ask?: 'factor' | 'multiple' }[]; intro?: ReactNode }) {
  return (
    <AskAbout
      tag="divide exactly?"
      scene="paper"
      intro={intro ?? 'Divide. No remainder means it divides exactly.'}
      qs={items.map(({ n, k, ask = 'factor' }) => ({
        ask: ask === 'factor' ? `Is ${k} a factor of ${n}?` : `Is ${n} a multiple of ${k}?`,
        options: ['Yes', 'No'],
        answer: n % k === 0 ? 'Yes' : 'No',
      }))}
      visual={(qi, done) => {
        const { n, k } = items[Math.min(qi, items.length - 1)]
        return done ? (
          <div className="lx-eq">Well done!</div>
        ) : (
          <div className="lx-pv4 is-stack">
            <div className="lx-eq">
              {n} ÷ {k} = {Math.floor(n / k)}
              {n % k ? ` R ${n % k}` : ''}
            </div>
            {n <= 60 && <DotRows n={n} k={k} />}
          </div>
        )
      }}
    />
  )
}

/** Two rows of factors or multiples: tap the numbers that are in both (4A pp. 33–38). */
export function CommonPick({ a, b, kind, count = 12 }: { a: number; b: number; kind: 'factors' | 'multiples'; count?: number }) {
  const rowA = kind === 'factors' ? factorsOf(a) : multiplesOf(a, count)
  const rowB = kind === 'factors' ? factorsOf(b) : multiplesOf(b, count)
  const common = rowA.filter((x) => rowB.includes(x))
  const [picked, setPicked] = useState<number[]>([])
  const chk = useCheck()
  const toggle = (x: number) => (setPicked(picked.includes(x) ? picked.filter((p) => p !== x) : [...picked, x]), chk.reset(), sfx.tap(x % 10))
  const ok = picked.length === common.length && common.every((c) => picked.includes(c))
  const row = (n: number, xs: number[]) => (
    <div className="p4-crow">
      <span className="p4-crow-name">
        {kind === 'factors' ? 'Factors' : 'Multiples'} of {n}
      </span>
      <div className="p4-crow-tiles">
        {xs.map((x) => (
          <button type="button" key={x} className={`p4-tile ${picked.includes(x) ? 'is-pick' : ''} ${chk.v === 'right' && common.includes(x) ? 'is-yes' : ''}`} onClick={(e) => (e.stopPropagation(), toggle(x))}>
            {x}
          </button>
        ))}
      </div>
    </div>
  )
  return (
    <Act
      tag={kind === 'factors' ? 'common factors' : 'common multiples'}
      more={<ActMore at={a * 101 + b} pages={() => taskPages({ task: <>Find the {kind === 'factors' ? 'factors' : 'multiples'} of <b>both</b> {a} and {b}.</>, lines: [`${kind === 'factors' ? 'Factors' : 'Multiples'} of ${a}: ${rowA.join(', ')} || ${kind === 'factors' ? 'pairs that multiply to ' + a : 'the table of ' + a}`, `${kind === 'factors' ? 'Factors' : 'Multiples'} of ${b}: ${rowB.join(', ')} || ${kind === 'factors' ? 'pairs that multiply to ' + b : 'the table of ' + b}`, `In both: *${common.join(', ')}* || the common ${kind}`, kind === 'factors' ? `Highest common factor: ${Math.max(...common)} || the biggest in both lists` : `Lowest common multiple: ${Math.min(...common)} || the smallest in both lists`], answer: common.join(', '), check: [`${common[0]} ${kind === 'factors' ? `divides ${a} and ${b}` : `is in the table of ${a} and of ${b}`} || test one of them`] })} />}
      scene="paper"
      prompt={
        <>
          Tap every number that is a {kind === 'factors' ? 'factor' : 'multiple'} of <b>both</b> {a} and {b}.
        </>
      }
      status={<Feedback state={chk.v} right={`Yes! The common ${kind} ${kind === 'multiples' ? `(in these lists) ` : ''}of ${a} and ${b} are ${common.join(', ')}.`} wrong="Not quite. Look for numbers in both rows, and only those." />}
      tools={
        <Btn tone="go" onClick={() => chk.check(ok)}>
          check
        </Btn>
      }
    >
      <div className="p4-common">
        {row(a, rowA)}
        {row(b, rowB)}
      </div>
    </Act>
  )
}

/** A hundred chart with the multiples of some numbers coloured. */
export function MultChart({ marks, upto = 100 }: { marks: { of: number; colour: string }[]; upto?: number }) {
  return (
    <div className="p4-hchart">
      {[...Array(upto).keys()].map((i) => {
        const n = i + 1
        const hit = marks.filter((m) => n % m.of === 0)
        const bg = hit.length === 0 ? '#fff' : hit.length === 1 ? hit[0].colour : `linear-gradient(135deg, ${hit[0].colour} 50%, ${hit[1].colour} 50%)`
        return (
          <span key={n} style={{ background: bg }}>
            {n}
          </span>
        )
      })}
    </div>
  )
}

/** Explore multiples on a hundred chart: pick two numbers and see where they meet. */
export function MultExplore() {
  const [a, setA] = useState(3)
  const [b, setB] = useState(5)
  const c = lcm(a, b)
  return (
    <Act more={<ActMore at={a * 100 + b} pages={() => taskPages({ task: <>Find the first common multiple of {a} and {b}.</>, lines: [`Multiples of ${a}: ${[...Array(Math.min(10, c / a + 1)).keys()].map((i) => a * (i + 1)).join(', ')} || count in ${a}s`, `Multiples of ${b}: ${[...Array(Math.min(10, c / b + 1)).keys()].map((i) => b * (i + 1)).join(', ')} || count in ${b}s`, `First in both lists: *${c}* || the first common multiple`], answer: String(c), check: [`${c} ÷ ${a} = ${c / a}, ${c} ÷ ${b} = ${c / b} || no remainder either way`, `Next: ${c * 2}, ${c * 3} || every multiple of ${c}`] })} />}
      tag="multiples on a hundred chart"
      scene="paper"
      prompt={
        <>
          Multiples of <b style={{ color: '#2a7bd5' }}>{a}</b> are blue, multiples of <b style={{ color: '#d0602a' }}>{b}</b> are orange. Where both, the square is split: a <b>common multiple</b>. The first is <b>{c}</b>.
        </>
      }
      tools={
        <div className="p4-pickers">
          {[2, 3, 4, 5, 6, 8, 9, 10].map((v) => (
            <Btn key={`a${v}`} tone={a === v ? 'blue' : 'plain'} onClick={() => setA(v)}>
              {v}
            </Btn>
          ))}
          <span className="p4-pickers-gap">and</span>
          {[2, 3, 4, 5, 6, 8, 9, 10].map((v) => (
            <Btn key={`b${v}`} tone={b === v ? 'pink' : 'plain'} onClick={() => setB(v)}>
              {v}
            </Btn>
          ))}
        </div>
      }
    >
      <MultChart
        marks={[
          { of: a, colour: '#9fd0ff' },
          { of: b, colour: '#ffc48a' },
        ]}
      />
    </Act>
  )
}

// ===========================================================================
// Multiplying by a 2-digit number (4A pp. 51–53)
// ===========================================================================

/** ×10, ×20, ×30…: multiply by the tens digit, then by 10 (4A pp. 51–52). */
export function TimesTens({ items }: { items: { a: number; b: number }[] }) {
  return (
    <AskAbout
      tag="multiply by tens"
      scene="paper"
      intro="Multiplying by 10 moves every digit one place to the left."
      qs={items.map(({ a, b }) => {
        const r = a * b
        return { ask: `${sp(a)} × ${b} = ?`, options: opts(sp(r), sp(r / 10), sp(r * 10)), answer: sp(r) }
      })}
      visual={(qi, done) => {
        const { a, b } = items[Math.min(qi, items.length - 1)]
        const t = b / 10
        return (
          <div className="p4-tens">
            <span className="p4-tens-n">{sp(a)}</span>
            {t !== 1 && (
              <>
                <span className="p4-tens-op">× {t} →</span>
                <span className="p4-tens-n">{sp(a * t)}</span>
              </>
            )}
            <span className="p4-tens-op">× 10 →</span>
            <span className="p4-tens-n is-end">{done ? sp(a * b) : '?'}</span>
          </div>
        )
      }}
    />
  )
}

/** Long multiplication by a 2-digit number: ones row, tens row, add (4A pp. 52–53). */
export function LongMul({ a: a0, b: b0, story }: { a?: number; b?: number; story?: ReactNode }) {
  const fresh = () => ({ a: rand(12, 399), b: rand(12, 98) })
  const [q, setQ] = useState(() => (a0 !== undefined && b0 !== undefined ? { a: a0, b: b0 } : fresh()))
  const [k, setK] = useState(0)
  const [ans, setAns] = useState('')
  const chk = useCheck()
  const { a, b } = q
  const ones = b % 10
  const tens = b - ones
  const p1 = a * ones
  const p2 = a * tens
  const result = a * b
  const cols = String(result).length + 1
  const cellsOf = (n: number | string, pad = 0) => {
    const s = String(n)
    return [...Array(cols).keys()].map((i) => {
      const j = s.length - 1 - (cols - 1 - i) + pad
      return j >= 0 && j < s.length ? s[j] : ''
    })
  }
  const steps = [
    <>
      Multiply by the ones: {a} × {ones} = <b>{sp(p1)}</b>
    </>,
    <>
      Multiply by the tens: {a} × {tens} = {a} × {tens / 10} × 10 = <b>{sp(p2)}</b>
    </>,
    <>
      Add the two rows: {sp(p1)} + {sp(p2)} = <b>{sp(result)}</b>
    </>,
  ]
  const row = (cells: string[], cls = '', sign = '') => (
    <>
      <span className={cls}>{sign}</span>
      {cells.map((c, i) => (
        <span key={i} className={cls}>
          {c}
        </span>
      ))}
    </>
  )
  return (
    <Act
      tag="multiply by a 2-digit number"
      more={<ActMore at={a * 101 + b} pages={() => taskPages({ task: story ?? <>Work out <b>{a} × {b}</b>.</>, ...mulWork(a, b) })} />}
      scene="paper"
      prompt={story ?? <>Work out <b>{a} × {b}</b>.</>}
      status={<Feedback state={chk.v} right={`Yes! ${a} × ${b} = ${sp(result)}.`} wrong="Not yet. Try “show me how”: the ones row, then the tens row." />}
      tools={
        <>
          <Btn tone="blue" disabled={k >= steps.length} onClick={() => (setK(k + 1), sfx.whoosh())}>
            {k === 0 ? 'show me how' : k >= steps.length ? 'all steps shown' : 'next step'}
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
          <div className="p4-split">
            <span>{b}</span> = <span className="is-t">{tens}</span> + <span className="is-o">{ones}</span>
          </div>
          <div className="lx-col-grid" style={{ gridTemplateColumns: `repeat(${cols + 1}, 2.1em)` }}>
            {row(cellsOf(a))}
            {row(cellsOf(b), '', '×')}
            {row(k >= 1 ? cellsOf(p1) : Array(cols).fill(''), 'lx-col-line p4-o')}
            {row(k >= 2 ? cellsOf(p2) : Array(cols).fill(''), 'p4-t', k >= 2 ? '+' : '')}
            {row(k >= 3 ? cellsOf(result) : Array(cols).fill(''), 'lx-col-line')}
          </div>
          {k > 0 && (
            <ol className="lx-col-steps">
              {steps.slice(0, k).map((s, i) => (
                <li key={i}>{s}</li>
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

/** The area model for a × b: a rectangle split into tens and ones. */
export function AreaMul({ a, b }: { a: number; b: number }) {
  const t = b - (b % 10)
  const o = b % 10
  return (
    <div className="p4-areamul">
      <div className="p4-areamul-top">
        <span style={{ flex: t }}>{t}</span>
        {o > 0 && <span style={{ flex: Math.max(o, t / 5) }}>{o}</span>}
      </div>
      <div className="p4-areamul-row">
        <span className="p4-areamul-side">{a}</span>
        <div className="p4-areamul-box is-t" style={{ flex: t }}>
          {a} × {t}
          <b>{sp(a * t)}</b>
        </div>
        {o > 0 && (
          <div className="p4-areamul-box is-o" style={{ flex: Math.max(o, t / 5) }}>
            {a} × {o}
            <b>{sp(a * o)}</b>
          </div>
        )}
      </div>
    </div>
  )
}

/** Is the answer reasonable? Estimate first (4A pp. 46–49). */
export function Estimate({ items, intro }: { items: { ask: string; exact: string; estimate: string; wrong: string[] }[]; intro?: ReactNode }) {
  return (
    <AskAbout
      tag="estimate"
      scene="paper"
      intro={intro ?? 'Round to an easy number first. The answer should be close to the estimate.'}
      qs={items.flatMap((it) => [
        { ask: `${it.ask} Estimate first.`, options: opts(it.estimate, ...it.wrong.slice(0, 2)), answer: it.estimate },
        { ask: 'Which exact answer is reasonable?', options: opts(it.exact, ...it.wrong.slice(2)), answer: it.exact },
      ])}
      visual={(qi, done) => <div className="lx-eq">{done ? 'Estimate, then check!' : items[Math.min(Math.floor(qi / 2), items.length - 1)].ask}</div>}
    />
  )
}

/** Before and after: two bar models one above the other, for “gave away” problems (4A pp. 65–67). */
export function BeforeAfter({ before, after, note }: { before: ReactNode; after: ReactNode; note?: ReactNode }) {
  return (
    <div className="p4-ba">
      <div className="p4-ba-row">
        <span className="p4-ba-tag">Before</span>
        {before}
      </div>
      <div className="p4-ba-row">
        <span className="p4-ba-tag is-after">After</span>
        {after}
      </div>
      {note && <div className="p4-ba-note">{note}</div>}
    </div>
  )
}

/** Units on a model, step by step: “5 units = 3205, 1 unit = 641…” (4A pp. 62–67). */
export function UnitSteps({ model, steps, text, scene = 'paper' }: { model: ReactNode; steps: { ask: ReactNode; answer: string | number; wrong: (string | number)[] }[]; text: ReactNode; scene?: 'paper' | 'market' | 'park' | 'class' }) {
  return (
    <AskAbout tag="units and models" scene={scene} intro={text} qs={steps.map((s) => ({ ask: s.ask, options: opts(s.answer, ...s.wrong), answer: s.answer }))} visual={model} />
  )
}

// ===========================================================================
// Tables and line graphs (4A Chapter 4)
// ===========================================================================

/** A data table; null cells show “?”, and `hi` picks out a cell. */
export function DataTable({ head, rows, hi, caption }: { head: string[]; rows: (string | number | null)[][]; hi?: [number, number][]; caption?: string }) {
  return (
    <figure className="p4-table">
      {caption && <figcaption>{caption}</figcaption>}
      <table>
        <thead>
          <tr>
            {head.map((h, i) => (
              <th key={i}>{withFracs(h)}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, ri) => (
            <tr key={ri}>
              {r.map((c, ci) =>
                ci === 0 ? (
                  <th key={ci}>{withFracs(c)}</th>
                ) : (
                  <td key={ci} className={`${c === null ? 'is-q' : ''} ${hi?.some(([a, b]) => a === ri && b === ci) ? 'is-hi' : ''}`}>
                    {c === null ? "?" : withFracs(c)}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  )
}

/** Read a table, fill in what is missing (4A pp. 72–75). */
export function ReadTable({ table, qs, intro, scene = 'class' }: { table: Parameters<typeof DataTable>[0]; qs: (AskQ & { fill?: [number, number, string | number] })[]; intro?: ReactNode; scene?: 'class' | 'paper' | 'market' }) {
  return (
    <AskAbout
      tag="tables"
      scene={scene}
      intro={intro}
      qs={qs}
      visual={(qi) => {
        const rows = table.rows.map((r) => [...r])
        qs.slice(0, qi).forEach((q) => q.fill && (rows[q.fill[0]][q.fill[1]] = q.fill[2]))
        const cur = qs[qi]?.fill
        return <DataTable {...table} rows={rows} hi={cur ? [[cur[0], cur[1]]] : undefined} />
      }}
    />
  )
}

export type LineGraphProps = { title: string; cats: string[]; values: number[]; step: number; max?: number; min?: number; axis: string; catAxis: string; focus?: number | [number, number]; colour?: string; unit?: string; second?: { name: string; values: number[]; colour: string }; firstName?: string }

/** A line graph: points joined by straight lines, read across to the axis (4A pp. 76–81). */
export function LineGraph({ title, cats, values, step, max: max0, min = 0, axis, catAxis, focus, colour = '#3f81e8', second, firstName }: LineGraphProps) {
  const max = max0 ?? Math.ceil(Math.max(...values, ...(second?.values ?? [])) / step) * step
  const ticks = Math.round((max - min) / step)
  const W = 580
  const H = 340
  const L = 62
  const B = 62
  const T = 18
  const R = 26
  const pw = W - L - R
  const ph = H - T - B
  const gx = (i: number) => L + (pw * (i + 0.5)) / cats.length
  const gy = (v: number) => T + ph - ((v - min) / (max - min)) * ph
  const foc = focus === undefined ? [] : Array.isArray(focus) ? focus : [focus]
  const line = (vs: number[], c: string) => (
    <>
      <polyline points={vs.map((v, i) => `${gx(i)},${gy(v)}`).join(' ')} fill="none" stroke={c} strokeWidth="3.2" strokeLinejoin="round" />
      {vs.map((v, i) => (
        <circle key={i} cx={gx(i)} cy={gy(v)} r="5.5" fill="#fff" stroke={c} strokeWidth="3" />
      ))}
    </>
  )
  return (
    <figure className="lx-bargraph p4-linegraph">
      <figcaption>{title}</figcaption>
      <svg viewBox={`0 0 ${W} ${H}`}>
        {[...Array(ticks + 1).keys()].map((i) => {
          const v = min + i * step
          return (
            <g key={i}>
              <line x1={L} y1={gy(v)} x2={L + pw} y2={gy(v)} stroke="#d4d9e4" strokeWidth="1" />
              <text x={L - 8} y={gy(v) + 4} textAnchor="end" fontSize="12" fill={INK} fontWeight="700">
                {v}
              </text>
            </g>
          )
        })}
        {cats.map((c, i) => (
          <g key={c}>
            <line x1={gx(i)} y1={T} x2={gx(i)} y2={T + ph} stroke="#eef1f6" strokeWidth="1" />
            <text x={gx(i)} y={T + ph + 18} textAnchor="middle" fontSize="12.5" fill={INK} fontWeight="700">
              {c}
            </text>
          </g>
        ))}
        {foc.map((i) => (
          <g key={`f${i}`}>
            <line x1={L} y1={gy(values[i])} x2={gx(i)} y2={gy(values[i])} stroke="#e8423f" strokeWidth="2" strokeDasharray="5 4" />
            <line x1={gx(i)} y1={gy(values[i])} x2={gx(i)} y2={T + ph} stroke="#e8423f" strokeWidth="2" strokeDasharray="5 4" />
          </g>
        ))}
        {second && line(second.values, second.colour)}
        {line(values, colour)}
        <line x1={L} y1={T} x2={L} y2={T + ph} stroke={INK} strokeWidth="2.4" />
        <line x1={L} y1={T + ph} x2={L + pw} y2={T + ph} stroke={INK} strokeWidth="2.4" />
        <text x={L + pw / 2} y={H - 8} textAnchor="middle" fontSize="13" fill="#4a5470" fontWeight="800">
          {catAxis}
        </text>
        <text transform={`translate(16 ${T + ph / 2}) rotate(-90)`} textAnchor="middle" fontSize="13" fill="#4a5470" fontWeight="800">
          {axis}
        </text>
      </svg>
      {second && (
        <div className="lx-bargraph-key">
          <span>
            <i style={{ background: colour }} />
            {firstName}
          </span>
          <span>
            <i style={{ background: second.colour }} />
            {second.name}
          </span>
        </div>
      )}
    </figure>
  )
}

/** Read a line graph and answer questions about it. */
export function ReadLineGraph({ graph, qs, intro, focus, scene = 'class' }: { graph: LineGraphProps; qs: AskQ[]; intro?: ReactNode; focus?: (number | [number, number] | undefined)[]; scene?: 'class' | 'paper' | 'park' | 'market' | 'beach' }) {
  return <AskAbout tag="line graph" scene={scene} intro={intro} qs={qs} visual={(qi, done) => <LineGraph {...graph} focus={done ? undefined : focus?.[qi]} />} />
}

/** Plot a line graph from a table: tap the grid above each label to place its point. */
export function PlotLine({ title, cats, values, step, max, axis, catAxis }: { title: string; cats: string[]; values: number[]; step: number; max: number; axis: string; catAxis: string }) {
  const [pts, setPts] = useState<(number | null)[]>(cats.map(() => null))
  const chk = useCheck()
  const W = 580
  const H = 340
  const L = 62
  const B = 62
  const T = 18
  const R = 26
  const pw = W - L - R
  const ph = H - T - B
  const half = step / 2
  const ticks = Math.round(max / half)
  const gx = (i: number) => L + (pw * (i + 0.5)) / cats.length
  const gy = (v: number) => T + ph - (v / max) * ph
  const set = (i: number, v: number) => {
    const next = [...pts]
    next[i] = v
    setPts(next)
    chk.reset()
    sfx.tap(i)
  }
  const done = pts.every((p) => p !== null)
  return (
    <Act more={<ActMore at={cats.length} pages={() => taskPages({ task: <>Plot the line graph: <b>{title}</b>.</>, lines: [`Read the scale: each line is ${half} || ${max} at the top, ${step} for each labelled mark`, ...cats.map((c, i) => `${c}: ${values[i]} || go up from ${c} to ${values[i]}${values[i] % step ? `, halfway between ${values[i] - (values[i] % step)} and ${values[i] - (values[i] % step) + step}` : ''}`), `Join the points in order || one straight line from each point to the next`], check: [`Read each point back || ${cats.map((c, i) => `${c} ${values[i]}`).join(', ')}`] })} />}
      tag="draw a line graph"
      scene="paper"
      prompt={
        <>
          Use the table. Tap the grid above each {catAxis.toLowerCase()} to plot its point. The line joins them.
        </>
      }
      status={<Feedback state={chk.v} right="Your line graph matches the table!" wrong="Some points are not at the right height. Read the scale again." />}
      tools={
        <>
          <Btn onClick={() => (setPts(cats.map(() => null)), chk.reset())}>clear</Btn>
          <Btn tone="go" disabled={!done} onClick={() => chk.check(pts.every((p, i) => p === values[i]))}>
            check
          </Btn>
        </>
      }
    >
      <div className="lx-col-wrap">
        <DataTable head={[catAxis, ...cats]} rows={[[axis, ...values]]} />
        <figure className="lx-bargraph p4-linegraph">
          <figcaption>{title}</figcaption>
          <svg viewBox={`0 0 ${W} ${H}`}>
            {[...Array(ticks + 1).keys()].map((i) => {
              const v = i * half
              const major = i % 2 === 0
              return (
                <g key={i}>
                  <line x1={L} y1={gy(v)} x2={L + pw} y2={gy(v)} stroke={major ? '#cfd5e2' : '#eef1f6'} strokeWidth="1" />
                  {major && (
                    <text x={L - 8} y={gy(v) + 4} textAnchor="end" fontSize="12" fill={INK} fontWeight="700">
                      {v}
                    </text>
                  )}
                </g>
              )
            })}
            {cats.map((c, i) => (
              <g key={c}>
                <text x={gx(i)} y={T + ph + 18} textAnchor="middle" fontSize="12.5" fill={INK} fontWeight="700">
                  {c}
                </text>
                {[...Array(ticks + 1).keys()].map((t) => (
                  <rect key={t} x={gx(i) - 18} y={gy(t * half) - ph / ticks / 2} width="36" height={ph / ticks} fill="transparent" style={{ cursor: 'pointer' }} onClick={(e) => (e.stopPropagation(), set(i, t * half))} />
                ))}
              </g>
            ))}
            <polyline points={pts.map((v, i) => (v === null ? '' : `${gx(i)},${gy(v)}`)).filter(Boolean).join(' ')} fill="none" stroke="#3f81e8" strokeWidth="3" pointerEvents="none" />
            {pts.map((v, i) => v !== null && <circle key={i} cx={gx(i)} cy={gy(v)} r="6" fill="#fff" stroke="#3f81e8" strokeWidth="3" pointerEvents="none" />)}
            <line x1={L} y1={T} x2={L} y2={T + ph} stroke={INK} strokeWidth="2.4" />
            <line x1={L} y1={T + ph} x2={L + pw} y2={T + ph} stroke={INK} strokeWidth="2.4" />
            <text x={L + pw / 2} y={H - 8} textAnchor="middle" fontSize="13" fill="#4a5470" fontWeight="800">
              {catAxis}
            </text>
            <text transform={`translate(16 ${T + ph / 2}) rotate(-90)`} textAnchor="middle" fontSize="13" fill="#4a5470" fontWeight="800">
              {axis}
            </text>
          </svg>
        </figure>
      </div>
    </Act>
  )
}

// ===========================================================================
// Fractions: mixed numbers and improper fractions (4A Chapter 5)
// ===========================================================================

/** A fraction as [numerator, denominator]; it may be improper. */
export type F = [number, number]

/** 7/4 → "1 3/4"; 8/4 → "2"; 3/4 → "3/4". `simplify` reduces the fractional part. */
export function mixed([n, d]: F, simplify = true) {
  const w = Math.floor(n / d)
  let r = n - w * d
  let dd = d
  if (simplify && r) {
    const g = gcd(r, d)
    r /= g
    dd /= g
  }
  if (!r) return String(w)
  return w ? `${w} ${r}/${dd}` : `${r}/${dd}`
}
/** Simplest improper form: 12/8 → "3/2". */
export function improper([n, d]: F, simplify = true) {
  const g = simplify ? gcd(n, d) : 1
  return d / g === 1 ? String(n / g) : `${n / g}/${d / g}`
}

/** Circles cut into equal parts: whole ones full, the last one partly shaded. */
export function Pies({ f, colour = '#ff9a2e', size = 4.2 }: { f: F; colour?: string; size?: number }) {
  const [n, d] = f
  const count = Math.max(1, Math.ceil(n / d))
  return (
    <div className="p4-pies">
      {[...Array(count).keys()].map((p) => {
        const shaded = Math.min(d, n - p * d)
        return (
          <svg key={p} viewBox="-52 -52 104 104" style={{ width: `${size}em` }}>
            {[...Array(d).keys()].map((k) => {
              const a0 = (k / d) * 2 * Math.PI - Math.PI / 2
              const a1 = ((k + 1) / d) * 2 * Math.PI - Math.PI / 2
              const big = 1 / d > 0.5 ? 1 : 0
              const path = d === 1 ? 'M-48 0a48 48 0 1 0 96 0a48 48 0 1 0 -96 0' : `M0 0L${48 * Math.cos(a0)} ${48 * Math.sin(a0)}A48 48 0 ${big} 1 ${48 * Math.cos(a1)} ${48 * Math.sin(a1)}Z`
              return <path key={k} d={path} fill={k < shaded ? colour : '#fff'} stroke={INK} strokeWidth="2.2" />
            })}
          </svg>
        )
      })}
    </div>
  )
}

/** Fraction strips: as many whole bars as needed, each cut into d parts, n parts shaded. */
export function FracStrip({ f, colour = '#ff9a2e', width = 16, label }: { f: F; colour?: string; width?: number; label?: ReactNode }) {
  const [n, d] = f
  const count = Math.max(1, Math.ceil(n / d))
  return (
    <div className="p4-fstrip">
      {label && <span className="p4-fstrip-label">{withFracs(label)}</span>}
      {[...Array(count).keys()].map((p) => (
        <div key={p} className="lx-fbar p4-fstrip-bar" style={{ width: `${width}em` }}>
          {[...Array(d).keys()].map((k) => (
            <span key={k} style={{ background: p * d + k < n ? colour : '#fff' }} />
          ))}
        </div>
      ))}
    </div>
  )
}

/** A number line in steps of 1/d, wholes labelled, with fractions marked. */
export function FracLine({ from = 0, to, d, points = [], tickLabels }: { from?: number; to: number; d: number; points?: { f: F; label?: string; colour?: string }[]; tickLabels?: 'improper' | 'none' }) {
  const W = 640
  const n = (to - from) * d
  const x = (num: number, den: number) => 30 + ((num / den - from) / (to - from)) * (W - 60)
  return (
    <svg className="p4-nline" viewBox={`0 0 ${W} 120`} style={{ width: '40em' }}>
      <line x1="10" y1="62" x2={W - 10} y2="62" stroke={INK} strokeWidth="3" />
      {[...Array(n + 1).keys()].map((i) => {
        const whole = i % d === 0
        const num = from * d + i
        return (
          <g key={i}>
            <line x1={x(num, d)} y1={whole ? 50 : 55} x2={x(num, d)} y2={whole ? 74 : 69} stroke={INK} strokeWidth={whole ? 2.6 : 1.5} />
            {whole ? (
              <text x={x(num, d)} y={96} textAnchor="middle" fontSize="16" fontWeight="800" fill={INK}>
                {num / d}
              </text>
            ) : (
              tickLabels === 'improper' && (
                <g fontSize="11" fontWeight="700" fill="#4a5470" textAnchor="middle">
                  <text x={x(num, d)} y={90}>
                    {num}
                  </text>
                  <line x1={x(num, d) - 7} y1={94} x2={x(num, d) + 7} y2={94} stroke="#4a5470" strokeWidth="1.2" />
                  <text x={x(num, d)} y={106}>
                    {d}
                  </text>
                </g>
              )
            )}
          </g>
        )
      })}
      {points.map((p, i) => (
        <g key={i}>
          <path d={`M${x(p.f[0], p.f[1])} 47l-7 -12h14z`} fill={p.colour ?? '#e8423f'} stroke={INK} strokeWidth="1.2" />
          <SvgMath x={x(p.f[0], p.f[1])} y={28} size={15} fontWeight={800} fill={p.colour ?? '#e8423f'} color={p.colour ?? '#e8423f'} text={p.label ?? mixed(p.f)} />
        </g>
      ))}
    </svg>
  )
}

/** Mixed number to improper fraction and back, by counting the pieces (4A pp. 84–91). */
export function MixImp({ items, intro }: { items: { f: F; to: 'improper' | 'mixed'; simplify?: boolean }[]; intro?: ReactNode }) {
  return (
    <AskAbout
      tag="mixed numbers and improper fractions"
      scene="kitchen"
      intro={intro ?? 'Count the pieces. Every d pieces of 1/d make 1 whole.'}
      qs={items.map(({ f: [n, d], to, simplify = true }) => {
        const w = Math.floor(n / d)
        const r = n % d
        if (to === 'improper') {
          return {
            ask: `Express ${w} ${r}/${d} as an improper fraction.`,
            options: opts(improper([n, d], simplify), `${w * r + d}/${d}`, `${w + r}/${d}`, `${n}/${d * w || d + 1}`),
            answer: improper([n, d], simplify),
          }
        }
        return {
          ask: `Express ${n}/${d} as a mixed number${simplify && gcd(r, d) > 1 ? ' in its simplest form' : ''}.`,
          options: opts(mixed([n, d], simplify), mixed([n, d], false) === mixed([n, d], simplify) ? `${w + 1} ${r || 1}/${d}` : mixed([n, d], false), `${w} ${d}/${r || 1}`, `${r || 1} ${w}/${d}`),
          answer: mixed([n, d], simplify),
        }
      })}
      visual={(qi) => {
        const it = items[Math.min(qi, items.length - 1)]
        return (
          <div className="lx-pv4 is-stack">
            <Pies f={it.f} />
            <span className="lx-say">
              {Math.floor(it.f[0] / it.f[1])} whole{Math.floor(it.f[0] / it.f[1]) === 1 ? '' : 's'} = {Math.floor(it.f[0] / it.f[1]) * it.f[1]} pieces of <Frac n={1} d={it.f[1]} />
            </span>
          </div>
        )
      }}
    />
  )
}

/** Compare two fractions (proper, improper or mixed): make the denominators the same (4A pp. 92–94). */
export function FracCompare({ pairs, intro }: { pairs: [F, F][]; intro?: ReactNode }) {
  const show = (f: F) => (f[0] > f[1] ? (f[0] % f[1] ? mixed(f, false) : improper(f, false)) : `${f[0]}/${f[1]}`)
  return (
    <AskAbout
      tag="compare fractions"
      scene="paper"
      intro={intro ?? 'Make the denominators the same, then compare the numerators.'}
      qs={pairs.map(([a, b]) => ({ ask: `${show(a)}  ?  ${show(b)}`, options: ['>', '<', '='], answer: a[0] * b[1] > b[0] * a[1] ? '>' : a[0] * b[1] < b[0] * a[1] ? '<' : '=' }))}
      visual={(qi, done) => {
        const [a, b] = pairs[Math.min(qi, pairs.length - 1)]
        const D = lcm(a[1], b[1])
        const top = Math.max(1, Math.ceil(Math.max(a[0] / a[1], b[0] / b[1])))
        return (
          <div className="lx-pv4 is-stack">
            <span className="lx-say">
              <Frac n={a[0]} d={a[1]} /> = <Frac n={(a[0] * D) / a[1]} d={D} /> &nbsp;·&nbsp; <Frac n={b[0]} d={b[1]} /> = <Frac n={(b[0] * D) / b[1]} d={D} />
            </span>
            {!done && <FracLine to={top} d={D <= 24 ? D : a[1]} points={[{ f: a, label: show(a) }, { f: b, label: show(b), colour: '#3f81e8' }]} />}
          </div>
        )
      }}
    />
  )
}

/** Order fractions, proper, improper and mixed (4A pp. 92–94). */
export function FracOrderX({ fracs, begin = 'smallest', intro }: { fracs: F[]; begin?: 'smallest' | 'greatest'; intro?: ReactNode }) {
  const show = (f: F) => (f[0] > f[1] ? (f[0] % f[1] ? mixed(f, false) : improper(f, false)) : `${f[0]}/${f[1]}`)
  const v = (f: F) => f[0] / f[1]
  const up = [...fracs].sort((a, b) => v(a) - v(b))
  const order = (begin === 'smallest' ? up : [...up].reverse()).map(show).join(', ')
  const back = (begin === 'smallest' ? [...up].reverse() : up).map(show).join(', ')
  const byDen = [...fracs].sort((a, b) => a[1] - b[1]).map(show).join(', ')
  const D = fracs.reduce((m, f) => lcm(m, f[1]), 1)
  const top = Math.max(1, Math.ceil(Math.max(...fracs.map(v))))
  return (
    <AskAbout
      tag="order fractions"
      scene="paper"
      intro={intro ?? 'Compare each with 1 first. Then make the denominators the same.'}
      qs={[
        { ask: 'Which is the greatest?', options: fracs.map(show), answer: show(up[up.length - 1]) },
        { ask: 'Which is the smallest?', options: fracs.map(show), answer: show(up[0]) },
        { ask: `Arrange them in ${begin === 'smallest' ? 'increasing' : 'decreasing'} order.`, options: opts(order, back, byDen === order || byDen === back ? `${show(up[1])}, ${show(up[0])}, ${show(up[2] ?? up[0])}` : byDen), answer: order },
      ]}
      visual={(_, done) => (
        <div className="lx-pv4 is-stack">
          <span className="lx-say">
            {fracs.map((f, i) => (
              <span key={i}>
                {i ? ' · ' : ''}
                <Frac n={f[0]} d={f[1]} /> = <Frac n={(f[0] * D) / f[1]} d={D} />
              </span>
            ))}
          </span>
          {done && <FracLine to={top} d={D <= 24 ? D : 4} points={fracs.map((f, i) => ({ f, label: show(f), colour: ['#e8423f', '#3f81e8', '#2e8a3c', '#a565f0'][i % 4] }))} />}
        </div>
      )}
    />
  )
}

// ===========================================================================
// Adding and subtracting fractions with different denominators (4A Chapter 6)
// ===========================================================================

/** a ± b with any denominators; the answer as a mixed number in its simplest form. */
export function FracAddSub2({ items, intro }: { items: { a: F; b: F; op: '+' | '-'; unit?: string }[]; intro?: ReactNode }) {
  const show = (f: F) => (f[1] === 1 ? String(f[0]) : f[0] > f[1] ? mixed(f, false) : `${f[0]}/${f[1]}`)
  return (
    <AskAbout
      tag="add and subtract fractions"
      scene="paper"
      intro={intro ?? 'Use the first common multiple of the denominators. Give the answer in its simplest form.'}
      qs={items.map(({ a, b, op, unit = '' }) => {
        const D = lcm(a[1], b[1])
        const na = (a[0] * D) / a[1]
        const nb = (b[0] * D) / b[1]
        const n = op === '+' ? na + nb : na - nb
        const ans = mixed([n, D])
        const u = unit ? ` ${unit}` : ''
        const wrongAdd = op === '+' ? `${a[0] + b[0]}/${a[1] + b[1]}` : `${Math.abs(a[0] - b[0]) || 1}/${Math.abs(a[1] - b[1]) || a[1]}`
        const unsimp = `${n}/${D}`
        return {
          ask: `${show(a)}${u} ${op === '+' ? '+' : '−'} ${show(b)}${u} = ?`,
          options: opts(`${ans}${u}`, `${wrongAdd}${u}`, unsimp === ans ? `${mixed([n + 1, D])}${u}` : `${unsimp}${u}`, `${mixed([Math.max(1, n - 1), D])}${u}`),
          answer: `${ans}${u}`,
        }
      })}
      visual={(qi) => {
        const { a, b, op } = items[Math.min(qi, items.length - 1)]
        const D = lcm(a[1], b[1])
        return (
          <div className="lx-pv4 is-stack">
            <FracStrip f={a} width={14} label={show(a)} />
            <FracStrip f={b} width={14} colour="#78e4f5" label={show(b)} />
            <span className="lx-say">
              <Frac n={a[0]} d={a[1]} /> = <Frac n={(a[0] * D) / a[1]} d={D} /> · <Frac n={b[0]} d={b[1]} /> = <Frac n={(b[0] * D) / b[1]} d={D} /> · now {op === '+' ? 'add' : 'subtract'} the numerators
            </span>
          </div>
        )
      }}
    />
  )
}

/** Coloured dots in a set, put into equal groups: what fraction is marked? (4A pp. 108–109). */
export function DotSet({ total, marked, groups, colour = '#3f81e8' }: { total: number; marked: number; groups?: number; colour?: string }) {
  const g = groups ?? total
  const per = total / g
  return (
    <div className="p4-dotset">
      {[...Array(g).keys()].map((k) => (
        <div key={k} className={`p4-dotset-group ${groups ? 'is-ring' : ''}`}>
          {[...Array(per).keys()].map((j) => (
            <i key={j} style={{ background: k * per + j < marked ? colour : '#fff' }} />
          ))}
        </div>
      ))}
    </div>
  )
}

/** What fraction of the set? Simplify by putting into equal groups (4A pp. 108–109). */
export function FracOfSetName({ items }: { items: { total: number; marked: number; things: string }[] }) {
  return (
    <AskAbout
      tag="fraction of a set"
      scene="paper"
      intro="Count the marked ones out of the whole set. Then group them to simplify."
      qs={items.flatMap(({ total, marked, things }) => {
        const g = gcd(total, marked)
        const s = `${marked / g}/${total / g}`
        return [{ ask: `What fraction of the ${things} are coloured? Give it in its simplest form.`, options: opts(s, `${marked}/${total - marked}`, `${total / g}/${marked / g}`, g > 1 ? `${marked}/${total}` : `${marked + 1}/${total}`), answer: s }]
      })}
      visual={(qi, done) => {
        const it = items[Math.min(qi, items.length - 1)]
        const g = gcd(it.total, it.marked)
        return <DotSet total={it.total} marked={it.marked} groups={done || g === 1 ? undefined : it.total / g} />
      }}
    />
  )
}

/** n/d of a set: put the set into d equal groups and take n of them (4A pp. 110–114). */
export function FracOfSet({ total, f, sprite, things, intro, scene = 'kitchen' }: { total: number; f: F; sprite?: SpriteName; things: string; intro?: ReactNode; scene?: 'kitchen' | 'market' | 'paper' | 'park' | 'class' }) {
  const [n, d] = f
  const unit = total / d
  const showSprites = sprite && total <= 40
  return (
    <AskAbout
      tag="fraction of a set"
      scene={scene}
      intro={intro ?? `Find ${n}/${d} of ${total} ${things}.`}
      qs={[
        { ask: `Put the ${total} ${things} into ${d} equal groups. How many are in 1 group (1 unit)?`, options: opts(unit, d, unit + 1, total - d), answer: unit },
        { ask: `${n}/${d} of ${total} = ?`, options: opts(unit * n, unit, total - unit * n === unit * n ? unit * n + unit : total - unit * n, n * d), answer: unit * n },
      ]}
      visual={(qi, done) => (
        <div className="lx-pv4 is-stack">
          {showSprites && (
            <div className="p4-sgroups">
              {[...Array(d).keys()].map((g) => (
                <div key={g} className={`p4-sgroup ${g < n && (qi >= 1 || done) ? 'is-on' : ''}`}>
                  {[...Array(unit).keys()].map((k) => (
                    <Sprite key={k} name={sprite} size={1.4} />
                  ))}
                </div>
              ))}
            </div>
          )}
          <BarModel rows={[{ parts: [...Array(d).keys()].map((g) => ({ v: qi >= 1 || done ? unit : '', w: 1, tone: (g < n ? 1 : 0) as 0 | 1 })) }]} total={{ v: total }} />
          <span className="lx-say">
            {d} units = {total} · 1 unit = {qi >= 1 || done ? unit : '?'} · {n} units = {done ? unit * n : '?'}
          </span>
        </div>
      )}
    />
  )
}

/** Shuffle helper re-exported for the decks. */
export const mix = shuffle
