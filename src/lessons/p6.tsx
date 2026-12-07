import { useState, type ReactNode } from 'react'
import './p6.css'
import { Act, Btn, Feedback, useCheck } from './kit'
import { Frac, withFracs } from './b1b'
import { sfx } from './sfx'
import { taskPages } from './teach-scaffold'
import { ActMore } from './act-more'
import { evaluate, opSteps } from './p5'
import { Box, Fig, toward, type FigSpec, type P } from './p5g'
import { sp } from './p4'
import { MODEL_TONES, MText, ModelSvg, hBrace, type MBrace, type MSpec } from './bar-model'

/**
 * Activities for Primary 6. Fraction division as "share it out" and "how
 * many fit"; ratio as units, mixing tables and chains of equivalent ratios;
 * percentage change as before-and-after bars; circles rolled out along a
 * ruler, cut into sectors and laid out as a near-rectangle, and counted on a
 * grid; tanks that fill minute by minute; cube roots and square roots from a
 * cube you can resize; averages found by levelling towers of cubes; and
 * algebra with boxes of unknowns, a balance scale and a magic square.
 * The real-world artefacts for P6 are in around6.tsx.
 */

const INK = '#1d2238'
export type F = [number, number]
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : Math.abs(a))
export const simp = ([n, d]: F): F => {
  const g = gcd(n, d) || 1
  return [n / g, d / g]
}
/** 9/4 → "2 1/4", 3/4 → "3/4", 8/4 → "2" — as text that withFracs can stack. */
export const ftext = (f: F): string => {
  const [n, d] = simp(f)
  if (d === 1) return `${n}`
  if (n > d) return `${Math.floor(n / d)} ${n % d}/${d}`
  return `${n}/${d}`
}
const FT = ({ f }: { f: F }) => <>{withFracs(ftext(f))}</>
const COLS = ['#ff9a2e', '#3f81e8', '#4fc35a', '#ffd23f', '#ff8cb6', '#a06ee0']

// ===========================================================================
// Fractions: sharing a fraction, and how many pieces fit
// ===========================================================================

/**
 * One bar per whole. `piece`: cut the shaded amount into pieces of that size
 * and number them (2 ÷ 1/4 = 8). `share`: split the shaded amount into that
 * many equal parts and colour one (1/2 ÷ 3 = 1/6).
 */
export function DivBar({ a, piece, share, unit = '', caption = true, width = 26 }: { a: F; piece?: F; share?: number; unit?: string; caption?: boolean; width?: number }) {
  // As the book draws it: the wholes side by side, the amount shaded with a curly brace above it,
  // a brace under each whole, and the pieces numbered (or the shares, with the first one red).
  const av = a[0] / a[1]
  const wholes = Math.max(1, Math.ceil(av - 1e-9))
  const W = 560
  const ww = W / wholes
  const H = 58
  const TOP = 74
  const x = (v: number) => v * ww
  const fstr = (f: F) => {
    const [n, d] = simp(f)
    return d === 1 ? `${n}` : n > d ? `${Math.floor(n / d)} ${n % d}/${d}` : `${n}/${d}`
  }
  const u = unit ? ` ${unit.trim()}` : ''
  const els: ReactNode[] = []
  for (let i = 0; i < wholes; i++) {
    els.push(<rect key={`w${i}`} x={x(i)} y={TOP} width={ww} height={H} fill="#fff" />)
    for (let k = 1; k < a[1]; k++) els.push(<line key={`d${i}-${k}`} x1={x(i + k / a[1])} x2={x(i + k / a[1])} y1={TOP} y2={TOP + H} stroke="#9aa3b8" strokeWidth={1.5} strokeDasharray="5 4" />)
  }
  els.push(<rect key="shade" x={0} y={TOP} width={x(av)} height={H} fill={MODEL_TONES[0]} />)
  let result: F = [0, 1]
  let leftover: ReactNode = null
  if (piece) {
    const pv = piece[0] / piece[1]
    const n = Math.min(60, Math.ceil(av / pv - 1e-9))
    result = simp([a[0] * piece[1], a[1] * piece[0]])
    for (let j = 0; j < n; j++) {
      const x0 = j * pv
      const x1 = Math.min(av, (j + 1) * pv)
      const full = x1 - x0 > pv - 1e-9
      els.push(<rect key={`p${j}`} x={x(x0)} y={TOP} width={Math.max(0, x(x1) - x(x0))} height={H} fill={full ? (j % 2 ? MODEL_TONES[3] : MODEL_TONES[0]) : '#fff'} stroke={INK} strokeWidth={2.5} strokeDasharray={full ? undefined : '7 5'} />)
      if (full && x(x1) - x(x0) > 14) els.push(<MText key={`t${j}`} x={(x(x0) + x(x1)) / 2} y={TOP + H / 2 + 1} s={`${j + 1}`} size={Math.min(26, (x(x1) - x(x0)) * 0.62)} />)
      if (!full) {
        // Only part of a piece is left: say which fraction of a piece.
        const left = simp([a[0] * piece[1] - j * piece[0] * a[1], piece[0] * a[1]])
        leftover = <MText x={(x(x0) + x(x1)) / 2} y={TOP + H + 62} s={`${left[0]}/${left[1]} of a piece`} size={22} colour="#c0306a" />
      }
    }
  }
  if (share) {
    result = simp([a[0], a[1] * share])
    const part = av / share
    for (let j = 0; j < share; j++) els.push(<rect key={`s${j}`} x={x(j * part)} y={TOP} width={x(part)} height={H} fill={j === 0 ? '#f08a84' : MODEL_TONES[0]} stroke={INK} strokeWidth={2.5} />)
  }
  for (let i = 0; i <= wholes; i++) els.push(<line key={`b${i}`} x1={x(i)} x2={x(i)} y1={TOP} y2={TOP + H} stroke={INK} strokeWidth={3.5} />)
  els.push(<rect key="out" x={0} y={TOP} width={W} height={H} fill="none" stroke={INK} strokeWidth={3.5} />)
  // The amount, on a brace above; each whole, on a brace below.
  els.push(<path key="ba" d={hBrace(2, x(av) - 2, TOP - 6, -1)} fill="none" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />)
  els.push(<MText key="ta" x={x(av) / 2} y={TOP - 46} s={`${fstr(a)}${u}`} size={28} />)
  for (let i = 0; i < wholes; i++) {
    els.push(<path key={`bw${i}`} d={hBrace(x(i) + 3, x(i + 1) - 3, TOP + H + 6, 1)} fill="none" stroke="#6a7390" strokeWidth={2} strokeLinecap="round" />)
    els.push(<MText key={`tw${i}`} x={x(i + 0.5)} y={TOP + H + 36} s={`1 whole`} size={20} colour="#6a7390" weight={700} />)
  }
  if (leftover) els.push(<g key="left">{leftover}</g>)
  return (
    <figure className="p6-divbar" style={{ width: `min(${Math.max(width, 22)}em, 90vw)` }}>
      <svg viewBox={`-6 0 ${W + 12} ${TOP + H + (leftover ? 84 : 56)}`} aria-hidden>
        {els}
      </svg>
      {caption && (
        <figcaption>
          {piece ? (
            <>
              <FT f={a} />
              {unit} ÷ <FT f={piece} />
              {unit} = <FT f={a} /> × <FT f={[piece[1], piece[0]]} /> = <b><FT f={result} /></b>
              <small>How many pieces of <FT f={piece} />{unit} fit? Count them.</small>
            </>
          ) : share ? (
            <>
              <FT f={a} />
              {unit} ÷ {share} = <FT f={a} /> × <Frac n={1} d={share} /> = <b><FT f={result} />{unit}</b>
              <small>one of the {share} equal parts is red</small>
            </>
          ) : (
            <FT f={a} />
          )}
        </figcaption>
      )}
    </figure>
  )
}

function Stepper({ label, f, set, min = 1, max = 12, den = true }: { label: string; f: F; set: (f: F) => void; min?: number; max?: number; den?: boolean }) {
  const bump = (i: 0 | 1, d: number) => {
    const nx: F = [...f] as F
    nx[i] = Math.max(min, Math.min(max, nx[i] + d))
    set(nx)
    sfx.tap()
  }
  return (
    <div className="p6-step">
      <span>{label}</span>
      <div>
        <Btn onClick={() => bump(0, -1)}>−</Btn>
        <b>{f[0]}</b>
        <Btn onClick={() => bump(0, 1)}>+</Btn>
      </div>
      {den && (
        <>
          <hr />
          <div>
            <Btn onClick={() => bump(1, -1)}>−</Btn>
            <b>{f[1]}</b>
            <Btn onClick={() => bump(1, 1)}>+</Btn>
          </div>
        </>
      )}
    </div>
  )
}

/** Share a fraction among some people, or see how many pieces of one fraction fit into another. */
export function FracDivTool() {
  const [mode, setMode] = useState<'share' | 'fit'>('fit')
  const [a, setA] = useState<F>([2, 1])
  const [p, setP] = useState<F>([1, 4])
  const [n, setN] = useState<F>([3, 1])
  const av = a[0] / a[1]
  const ok = av <= 4 && (mode === 'share' || av / (p[0] / p[1]) <= 40)
  return (
    <Act more={<ActMore at={a[0] * 1000 + a[1] * 100 + (mode === 'fit' ? p[0] * 10 + p[1] : n[0])} pages={() => { const fr = (f: F) => (f[1] === 1 ? `${f[0]}` : `${f[0]}/${f[1]}`); const by = mode === 'fit' ? p : n; const rec: F = [by[1], by[0]]; const res: F = [a[0] * rec[0], a[1] * rec[1]]; return taskPages({ task: <>{mode === 'fit' ? 'How many' : 'Share'} {withFracs(fr(a))} {mode === 'fit' ? <>÷ {withFracs(fr(p))}?</> : <>equally into {n[0]}: {withFracs(fr(a))} ÷ {n[0]}</>}</>, lines: [`${fr(a)} ÷ ${fr(by)} || ${mode === 'fit' ? `how many ${fr(p)}s fit into ${fr(a)}` : `${fr(a)} shared into ${fr(by)} equal parts`}`, `= ${fr(a)} × ${rec[1] === 1 ? rec[0] : `${rec[0]}/${rec[1]}`} || dividing by ${fr(by)} is multiplying by its reciprocal`, `= ${a[0]} × ${rec[0]} over ${a[1]} × ${rec[1]} = ${res[0]}/${res[1]} || numerator × numerator, denominator × denominator`, `= *${ftext(res)}* || simplest form`], answer: ftext(res), check: [`${ftext(res)} × ${fr(by)} = ${ftext(a)} || multiply back to get the amount`] }) }} />} tag="dividing fractions" scene="paper" prompt={mode === 'fit' ? <>How many pieces of this size fit? Dividing by a fraction is multiplying by its reciprocal (flip it over).</> : <>Share the amount equally. Dividing by a whole number is multiplying by 1 over that number.</>}>
      <div className="p6-tool">
        <div className="p6-modes">
          <button className={mode === 'fit' ? 'is-on' : ''} onClick={() => setMode('fit')}>
            how many fit?
          </button>
          <button className={mode === 'share' ? 'is-on' : ''} onClick={() => setMode('share')}>
            share equally
          </button>
        </div>
        <div className="p6-steps">
          <Stepper label="amount" f={a} set={setA} max={12} />
          <span className="p6-op">÷</span>
          {mode === 'fit' ? <Stepper label="each piece" f={p} set={setP} max={12} /> : <Stepper label="people" f={n} set={setN} max={8} den={false} />}
        </div>
        {ok ? <DivBar a={a} piece={mode === 'fit' ? p : undefined} share={mode === 'share' ? n[0] : undefined} width={30} /> : <p className="p6-note">Keep the amount to 4 wholes or less, and not too many tiny pieces.</p>}
      </div>
    </Act>
  )
}

// ===========================================================================
// Ratio
// ===========================================================================

export type UnitRow = { name: string; units: number; tone?: number; label?: string; unitText?: string; hi?: boolean }

/**
 * The book's unit model: each row is so many equal boxes. A brace on the
 * right shows the total; `diff` marks the extra units of one row over another.
 */
export function UnitBars({ rows, unit, total, diff, partial }: { rows: UnitRow[]; unit?: string; total?: string; diff?: { a: number; b: number; text: string }; size?: number; partial?: { row: number; units: number; text: string } }) {
  // The book's unit model: equal boxes per row, values on curly braces, a total on the right.
  const braces: MBrace[] = []
  rows.forEach((r, i) => r.label && braces.push({ row: i, from: 0, to: r.units - 1, text: r.label, side: i === 0 ? 'above' : 'below' }))
  if (diff) braces.push({ row: diff.a, from: rows[diff.b].units, to: rows[diff.a].units - 1, text: diff.text, side: diff.a === 0 && !rows[0].label ? 'above' : 'below' })
  if (partial) braces.push({ row: partial.row, from: 0, to: partial.units - 1, text: partial.text, side: partial.row === 0 && !rows[0].label ? 'above' : 'below' })
  const spec: MSpec = {
    rows: rows.map((r, i) => ({ name: r.name, parts: [...Array(r.units)].map(() => ({ w: 1, fill: MODEL_TONES[(r.tone ?? i) % MODEL_TONES.length], text: r.unitText ?? unit })) })),
    braces,
    right: total ? { text: total } : undefined,
  }
  return (
    <figure className="p6-units">
      <ModelSvg spec={spec} />
    </figure>
  )
}

/** Equivalent ratios stacked, with the × or ÷ that takes each line to the next: 72 : 48 → ÷8 → 9 : 6 → ÷3 → 3 : 2. */
export function RatioChain({ heads, rows, ops, hi }: { heads?: string[]; rows: (string | number)[][]; ops: string[]; hi?: number }) {
  const n = rows[0].length
  return (
    <div className="p6-rchain" style={{ gridTemplateColumns: `repeat(${2 * n - 1}, auto)` }}>
      {heads &&
        heads.flatMap((h, i) => [
          <span key={`h${i}`} className="p6-rc-head">
            {h}
          </span>,
          ...(i < n - 1 ? [<span key={`hc${i}`} />] : []),
        ])}
      {rows.map((r, ri) => [
        ...(ri > 0
          ? [...Array(n)].flatMap((_, i) => [
              <span key={`o${ri}-${i}`} className="p6-rc-op">
                {ops[ri - 1]}
              </span>,
              ...(i < n - 1 ? [<span key={`oc${ri}-${i}`} />] : []),
            ])
          : []),
        ...r.flatMap((v, i) => [
          <b key={`v${ri}-${i}`} className={`p6-rc-v ${v === '?' ? 'is-q' : ''} ${hi === ri ? 'is-hi' : ''}`}>
            {v}
          </b>,
          ...(i < n - 1 ? [<b key={`c${ri}-${i}`} className="p6-rc-colon">:</b>] : []),
        ]),
      ])}
    </div>
  )
}

/** A ratio table: one row per quantity, one column per equivalent ratio. */
export function RatioTable({ heads, cols, hi }: { heads: string[]; cols: (string | number)[][]; hi?: number }) {
  return (
    <table className="p6-rtable">
      <tbody>
        {heads.map((h, r) => (
          <tr key={r}>
            <th>{h}</th>
            {cols.map((c, i) => (
              <td key={i} className={`${c[r] === '?' ? 'is-q' : ''} ${hi === i ? 'is-hi' : ''}`}>
                {typeof c[r] === 'number' ? sp(c[r] as number) : c[r]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

type MixPart = { name: string; colour: string }
const MIXES: { name: string; what: string; scoop: string; parts: MixPart[]; start: number[] }[] = [
  { name: 'Rose syrup drink', what: 'drink', scoop: 'cup', parts: [{ name: 'rose syrup', colour: '#e8487a' }, { name: 'water', colour: '#8fd3ff' }], start: [1, 4] },
  { name: 'Green paint', what: 'paint', scoop: 'tin', parts: [{ name: 'blue paint', colour: '#2f6fd8' }, { name: 'yellow paint', colour: '#ffd23f' }], start: [2, 3] },
  { name: 'Concrete for a path', what: 'mix', scoop: 'bucket', parts: [{ name: 'cement', colour: '#8a8f99' }, { name: 'sand', colour: '#e2c27a' }, { name: 'stones', colour: '#6b5a4a' }], start: [1, 2, 3] },
  { name: 'Teh peng for a party', what: 'drink', scoop: 'cup', parts: [{ name: 'tea', colour: '#a0612f' }, { name: 'milk', colour: '#fff1d6' }, { name: 'ice', colour: '#d9f1ff' }], start: [3, 1, 2] },
]

/** Mix in a ratio, then make more batches: the amounts change, the ratio does not. */
export function MixTool() {
  const [mi, setMi] = useState(0)
  const mix = MIXES[mi]
  const [parts, setParts] = useState<number[]>(mix.start)
  const [k, setK] = useState(1)
  const pick = (i: number) => {
    setMi(i)
    setParts(MIXES[i].start)
    setK(1)
  }
  const g = parts.reduce((a, b) => gcd(a, b))
  const total = parts.reduce((a, b) => a + b, 0)
  return (
    <Act more={<ActMore at={mi * 100 + k} pages={() => taskPages({ task: <>{mix.name}: {mix.parts.map((p, i) => `${parts[i]} ${mix.scoop}${parts[i] === 1 ? '' : 's'} of ${p.name}`).join(', ')}. Make {k} batch{k === 1 ? '' : 'es'}.</>, lines: [`Ratio ${mix.parts.map((p) => p.name).join(' : ')} = ${parts.join(' : ')} || one batch`, ...(g > 1 ? [`= ${parts.map((x) => x / g).join(' : ')} || simplest form: divide by ${g}`] : []), `× ${k}: ${parts.map((x) => x * k).join(' : ')} || ${k} batch${k === 1 ? '' : 'es'}: multiply every part by ${k}`, `Total: ${parts.map((x) => x * k).join(' + ')} = *${total * k}* ${mix.scoop}s || all the parts together`], answer: `${parts.map((x) => x * k).join(' : ')}`, check: [`${parts.map((x) => x * k).join(' : ')} ÷ ${k} = ${parts.join(' : ')} || the ratio stays the same`] })} />} tag="ratio" scene="kitchen" prompt={<>Set the recipe, then make more batches. What changes, and what stays the same?</>}>
      <div className="p6-tool">
        <div className="p6-modes">
          {MIXES.map((m, i) => (
            <button key={m.name} className={i === mi ? 'is-on' : ''} onClick={() => pick(i)}>
              {m.name}
            </button>
          ))}
        </div>
        <div className="p6-mix">
          {mix.parts.map((p, i) => (
            <div key={p.name} className="p6-mix-row">
              <span className="p6-mix-name">{p.name}</span>
              <Btn onClick={() => (setParts(parts.map((v, j) => (j === i ? Math.max(1, v - 1) : v))), sfx.tap())}>−</Btn>
              <Btn onClick={() => (setParts(parts.map((v, j) => (j === i ? Math.min(6, v + 1) : v))), sfx.tap())}>+</Btn>
              <div className="p6-mix-scoops">
                {[...Array(k)].map((_, b) => (
                  <span key={b} className="p6-mix-batch">
                    {[...Array(parts[i])].map((__, s) => (
                      <i key={s} style={{ background: p.colour }} />
                    ))}
                  </span>
                ))}
              </div>
              <b>
                {parts[i] * k} {mix.scoop}
                {parts[i] * k === 1 ? '' : 's'}
              </b>
            </div>
          ))}
          <div className="p6-mix-row">
            <span className="p6-mix-name">batches</span>
            <Btn onClick={() => (setK(Math.max(1, k - 1)), sfx.tap())}>−</Btn>
            <Btn onClick={() => (setK(Math.min(5, k + 1)), sfx.tap())}>+</Btn>
            <b className="p6-mix-k">× {k}</b>
          </div>
        </div>
        <div className="p6-mix-facts">
          <span>
            {mix.parts.map((p) => p.name).join(' : ')} = <b>{parts.map((v) => v * k).join(' : ')}</b>
            {k > 1 && <> = {parts.join(' : ')}</>}
            {g > 1 && <> = {parts.map((v) => v / g).join(' : ')} (simplest form)</>}
          </span>
          <span>
            {mix.parts[0].name} is <b>{withFracs(`${parts[0] * k}/${total * k}`)}</b>
            {k > 1 || gcd(parts[0], total) > 1 ? <> = {withFracs(ftext([parts[0], total]))}</> : null} of the {mix.what}
          </span>
        </div>
      </div>
    </Act>
  )
}

// ===========================================================================
// Percentage change
// ===========================================================================

/** Before and after as two bars: the change is the pink piece (added) or the dashed piece (taken away). */
export function ChangeBars({ before, after, names = ['before', 'after'], labels = {} }: { before: number; after: number; names?: [string, string]; labels?: { before?: string; after?: string; change?: string; pct?: string }; width?: number }) {
  // Before and after, as the book draws them: the increase is a dashed-off piece of the after bar,
  // a decrease a dashed empty box; values on curly braces, the percentage inside the change.
  const up = after >= before
  const ch = Math.abs(after - before)
  const pct = labels.pct ?? `${Math.round((ch / before) * 1000) / 10}%`
  const change = labels.change ?? `${up ? '+' : '−'}${sp(ch)}`
  const B = MODEL_TONES[0]
  const A = MODEL_TONES[2]
  const spec: MSpec = {
    rows: [
      { name: names[0], parts: [{ w: before, fill: B }] },
      {
        name: names[1],
        parts: ch === 0 ? [{ w: after, fill: A }] : up ? [{ w: before, fill: A }, { w: ch, fill: A, dashed: true, text: `${up ? '+' : '−'}${pct}` }] : [{ w: after, fill: A }, { w: ch, fill: null, text: `−${pct}` }],
      },
    ],
    braces: [
      { row: 0, from: 0, to: 0, text: `${labels.before ?? sp(before)} (100%)`, side: 'above' },
      ...(ch === 0
        ? [{ row: 1, from: 0, to: 0, text: labels.after ?? sp(after), side: 'below' as const }]
        : up
          ? [
              { row: 1, from: 0, to: 1, text: labels.after ?? sp(after), side: 'below' as const },
              { row: 1, from: 1, to: 1, text: change, side: 'above' as const },
            ]
          : [
              { row: 1, from: 0, to: 0, text: labels.after ?? sp(after), side: 'below' as const },
              { row: 1, from: 1, to: 1, text: change, side: 'below' as const },
            ]),
    ],
  }
  return (
    <figure className="p6-change">
      <ModelSvg spec={spec} />
    </figure>
  )
}

const r2 = (x: number) => Math.round(x * 100) / 100
const show2 = (x: number) => sp(r2(x))

/** Pick a starting amount and a percentage: increase it, decrease it, or work back to the start. */
export function ChangeTool() {
  const starts = [50, 80, 250, 280, 600, 2200]
  const pcts = [5, 10, 15, 20, 25, 30, 40, 50, 75]
  const [b, setB] = useState(80)
  const [p, setP] = useState(20)
  const [up, setUp] = useState(true)
  const [back, setBack] = useState(false)
  const ch = (b * p) / 100
  const a = up ? b + ch : b - ch
  const newPct = up ? 100 + p : 100 - p
  return (
    <Act more={<ActMore at={b * 1000 + p * 2 + (up ? 1 : 0)} pages={() => back ? taskPages({ task: <>After a {p}% {up ? 'increase' : 'decrease'} the amount is ${sp(a)}. What was it at first?</>, lines: [`At first = 100% || the percentage is of the amount at first`, `${up ? `100% + ${p}%` : `100% − ${p}%`} = ${newPct}% → $${sp(a)} || the new amount`, `1% → $${sp(a)} ÷ ${newPct} = $${sp(Math.round((a / newPct) * 1e4) / 1e4)} || divide by ${newPct}`, `100% → *$${sp(b)}* || multiply by 100`], answer: `$${sp(b)}`, check: [`${p}% of $${sp(b)} = $${sp(ch)}; $${sp(b)} ${up ? '+' : '−'} $${sp(ch)} = $${sp(a)} || forward again`] }) : taskPages({ task: <>{up ? 'Increase' : 'Decrease'} ${sp(b)} by {p}%.</>, lines: [`100% = $${sp(b)} || the amount at first`, `1% = $${sp(b)} ÷ 100 = $${sp(b / 100)} || one hundredth`, `${p}% = ${p} × $${sp(b / 100)} = $${sp(ch)} || the change`, `$${sp(b)} ${up ? '+' : '−'} $${sp(ch)} = *$${sp(a)}* || ${up ? 'add' : 'take away'} the change`], answer: `$${sp(a)}`, check: [`${newPct}% of $${sp(b)} = $${sp(a)} || one step: ${up ? `100% + ${p}%` : `100% − ${p}%`}`] })} />} tag="percentage change" scene="market" prompt={back ? <>You know the new amount and the percentage change. Work back to the amount at first.</> : <>Change an amount by a percentage. The percentage is always of the amount at first.</>}>
      <div className="p6-tool">
        <div className="p6-modes">
          {starts.map((x) => (
            <button key={x} className={x === b ? 'is-on' : ''} onClick={() => setB(x)}>
              {sp(x)}
            </button>
          ))}
        </div>
        <div className="p6-modes">
          {pcts.map((x) => (
            <button key={x} className={x === p ? 'is-on' : ''} onClick={() => setP(x)}>
              {x}%
            </button>
          ))}
        </div>
        <div className="p6-modes">
          <button className={up ? 'is-on' : ''} onClick={() => setUp(true)}>
            increase
          </button>
          <button className={!up ? 'is-on' : ''} onClick={() => setUp(false)}>
            decrease
          </button>
          <span className="p6-sep" />
          <button className={!back ? 'is-on' : ''} onClick={() => setBack(false)}>
            find the new amount
          </button>
          <button className={back ? 'is-on' : ''} onClick={() => setBack(true)}>
            find the amount at first
          </button>
        </div>
        <ChangeBars before={b} after={a} names={['at first', 'now']} labels={back ? { before: '?', after: show2(a) } : { after: '?' }} />
        {back ? (
          <ol className="p6-lines">
            <li>
              now = 100% {up ? '+' : '−'} {p}% = {newPct}% of the amount at first
            </li>
            <li>
              {newPct}% → {show2(a)}
            </li>
            <li>
              1% → {show2(a)} ÷ {newPct} = {show2(a / newPct)}
            </li>
            <li>
              100% → {show2(a / newPct)} × 100 = <b>{show2(b)}</b>
            </li>
          </ol>
        ) : (
          <ol className="p6-lines">
            <li>
              {up ? 'increase' : 'decrease'} = {p}% of {sp(b)} = {p}/100 × {sp(b)} = {show2(ch)}
            </li>
            <li>
              now = {sp(b)} {up ? '+' : '−'} {show2(ch)} = <b>{show2(a)}</b>
            </li>
            <li>
              or: {newPct}% of {sp(b)} = {show2(a)}
            </li>
          </ol>
        )}
      </div>
    </Act>
  )
}

// ===========================================================================
// Circles
// ===========================================================================

/** A whole circle as a path. */
export const circ = (c: P, r: number) => `M ${c[0] - r} ${c[1]} A ${r} ${r} 0 1 0 ${c[0] + r} ${c[1]} A ${r} ${r} 0 1 0 ${c[0] - r} ${c[1]} Z`
/** A sector from angle a0 to a1 (degrees anticlockwise from east). */
export const sector = (c: P, r: number, a0: number, a1: number) => {
  const p0 = toward(c, a0, r)
  const p1 = toward(c, a1, r)
  return `M ${c[0]} ${c[1]} L ${p0[0]} ${p0[1]} A ${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 0 ${p1[0]} ${p1[1]} Z`
}
/** Just the curved edge, from a0 to a1. */
export const arcPath = (c: P, r: number, a0: number, a1: number) => {
  const p0 = toward(c, a0, r)
  const p1 = toward(c, a1, r)
  return `M ${p0[0]} ${p0[1]} A ${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 0 ${p1[0]} ${p1[1]}`
}

export type CirclePart = 'centre' | 'radius' | 'diameter' | 'circumference' | 'radii'

/** A circle with its parts named: centre O, radius OC, diameter AB, the circumference in red. */
export function circleSpec(show: CirclePart[], o: { r?: string; d?: string; names?: boolean } = {}): FigSpec {
  const c: P = [6, 6]
  const R = 5
  const A = toward(c, 180, R)
  const B = toward(c, 0, R)
  const C = toward(c, 60, R)
  const D = toward(c, 125, R)
  const names = o.names ?? true
  return {
    w: 12,
    h: 12,
    paths: [{ d: circ(c, R), fill: '#fff3d6', stroke: show.includes('circumference') ? '#e8423f' : INK, sw: show.includes('circumference') ? 0.28 : 0.15 }],
    segs: [
      ...(show.includes('diameter') ? [{ a: A, b: B, colour: '#1f6fd0', sw: 0.2 }] : []),
      ...(show.includes('radius') ? [{ a: c, b: C, colour: '#2f8a42', sw: 0.2 }] : []),
      ...(show.includes('radii') ? [{ a: c, b: C, colour: '#2f8a42', sw: 0.2 }, { a: c, b: D, colour: '#2f8a42', sw: 0.2 }] : []),
    ],
    pts: [
      ...(show.includes('centre') || show.includes('radius') || show.includes('diameter') || show.includes('radii') ? [{ at: c, name: names ? 'O' : '', dot: true, dx: 0, dy: 0.9 }] : []),
      ...(names && show.includes('diameter') ? [{ at: A, name: 'A', dx: -0.6, dy: 0 }, { at: B, name: 'B', dx: 0.6, dy: 0 }] : []),
      ...(names && (show.includes('radius') || show.includes('radii')) ? [{ at: C, name: 'C', dot: true }] : []),
      ...(names && show.includes('radii') ? [{ at: D, name: 'D', dot: true }] : []),
    ],
    dims: [...(show.includes('diameter') && o.d ? [{ a: B, b: A, text: o.d, off: 0.7, colour: '#1f6fd0' }] : []), ...(show.includes('radius') && o.r ? [{ a: c, b: C, text: o.r, off: 0.8, colour: '#2f8a42' }] : [])],
  }
}

const ROLL = [
  { name: 'coaster', d: 6 },
  { name: 'mug', d: 8 },
  { name: 'paper plate', d: 12 },
  { name: 'wall clock', d: 20 },
]

/** Roll a circle one whole turn along a ruler: the red line it paints is its circumference, a little over 3 diameters. */
export function RollTool() {
  const [oi, setOi] = useState(0)
  const [t, setT] = useState(0)
  const d = ROLL[oi].d
  const r = d / 2
  const C = Math.PI * d
  const th = (t / 100) * 2 * Math.PI
  const cx = r + th * r
  const groundY = 22
  const cy = groundY - r
  const dot: P = [cx - r * Math.sin(th), cy + r * Math.cos(th)]
  const L = 70
  return (
    <Act more={<ActMore at={oi} pages={() => taskPages({ task: <>Roll the {ROLL[oi].name} (diameter {d} cm) one whole turn. How far does it go?</>, lines: [`One turn = the circumference || the whole edge touches the ground once`, `Circumference = π × d || π ≈ 3.14`, `= 3.14 × ${d} = *${sp(Math.round(3.14 * d * 100) / 100)} cm* || multiply by the diameter`], answer: `${sp(Math.round(3.14 * d * 100) / 100)} cm`, check: [`${sp(Math.round(3.14 * d * 100) / 100)} ÷ ${d} ≈ 3.14 || a little over 3 diameters, for every circle`] })} />} tag="circumference" scene="class" prompt={<>Pick something round and roll it one whole turn. How far does it go? Compare that with its diameter.</>}>
      <div className="p6-tool">
        <div className="p6-modes">
          {ROLL.map((o, i) => (
            <button key={o.name} className={i === oi ? 'is-on' : ''} onClick={() => (setOi(i), setT(0))}>
              {o.name} · {o.d} cm across
            </button>
          ))}
        </div>
        <svg className="p6-roll" viewBox={`-2 0 ${L + 4} ${groundY + 7}`} aria-hidden>
          <rect x={0} y={groundY} width={L} height={4} fill="#ffe9a8" stroke={INK} strokeWidth={0.15} />
          {[...Array(L + 1)].map((_, i) => (
            <g key={i}>
              <line x1={i} x2={i} y1={groundY} y2={groundY + (i % 10 === 0 ? 2 : i % 5 === 0 ? 1.4 : 0.8)} stroke={INK} strokeWidth={0.12} />
              {i % 10 === 0 && (
                <text x={i} y={groundY + 3.4} fontSize={1.3} textAnchor="middle" fill={INK} fontWeight={700}>
                  {i}
                </text>
              )}
            </g>
          ))}
          <line x1={0} x2={Math.min(th * r, L)} y1={groundY - 0.15} y2={groundY - 0.15} stroke="#e8423f" strokeWidth={0.45} />
          <g transform={`rotate(${(th * 180) / Math.PI} ${cx} ${cy})`}>
            <circle cx={cx} cy={cy} r={r} fill="#fff3d6" stroke={INK} strokeWidth={0.2} />
            <path d={`M ${cx} ${cy} L ${cx} ${cy + r}`} stroke="#c9d0e0" strokeWidth={0.12} />
            <line x1={cx - r} x2={cx + r} y1={cy} y2={cy} stroke="#1f6fd0" strokeWidth={0.15} strokeDasharray="0.5 0.3" />
          </g>
          <circle cx={dot[0]} cy={dot[1]} r={0.45} fill="#e8423f" />
          <text x={cx} y={cy - r - 0.8} fontSize={1.5} textAnchor="middle" fontWeight={800} fill="#1f6fd0">
            diameter {d} cm
          </text>
        </svg>
        <input className="p6-range" type="range" min={0} max={100} value={t} onChange={(e) => setT(Number(e.target.value))} aria-label="how much of a turn" />
        <div className="p6-roll-read">
          <span>
            turned: <b>{t}%</b> of a turn
          </span>
          <span>
            rolled: <b>{((th * r * 10) / 10).toFixed(1)} cm</b>
          </span>
          {t === 100 && (
            <span className="is-hi">
              circumference ≈ {C.toFixed(1)} cm · {C.toFixed(1)} ÷ {d} ≈ <b>3.14</b> = π
            </span>
          )}
        </div>
      </div>
    </Act>
  )
}

/** Cut a circle into equal sectors and lay them top-to-tail: a near-rectangle, half the circumference long and one radius high. */
export function SectorStrip({ n, r = 10, labels = true, size = 30 }: { n: number; r?: number; labels?: boolean; size?: number }) {
  const a = 360 / n
  const half = n / 2
  const c = 2 * r * Math.sin(((a / 2) * Math.PI) / 180)
  const hy = r * Math.cos(((a / 2) * Math.PI) / 180)
  const ox = 2 * r + 8
  const els: ReactNode[] = []
  // The circle, cut up: top half yellow, bottom half blue, one blue piece green.
  for (let i = 0; i < n; i++) {
    const fill = i < half ? '#ffd23f' : i === n - 1 ? '#4fc35a' : '#5fa8ff'
    els.push(<path key={`c${i}`} d={sector([r, r + 2], r, i * a, (i + 1) * a)} fill={fill} stroke={INK} strokeWidth={0.12} />)
  }
  // The strip: yellow pieces point up, blue pieces point down, green split at the ends.
  const y0 = 2
  for (let i = 0; i < half; i++) {
    const apex: P = [ox + i * c + c / 2, y0]
    els.push(<path key={`u${i}`} d={sector(apex, r, 270 - a / 2, 270 + a / 2)} fill="#ffd23f" stroke={INK} strokeWidth={0.12} />)
  }
  for (let i = 1; i < half; i++) {
    const apex: P = [ox + i * c, y0 + hy]
    els.push(<path key={`d${i}`} d={sector(apex, r, 90 - a / 2, 90 + a / 2)} fill="#5fa8ff" stroke={INK} strokeWidth={0.12} />)
  }
  els.push(<path key="gl" d={sector([ox, y0 + hy], r, 90 - a / 2, 90)} fill="#4fc35a" stroke={INK} strokeWidth={0.12} />)
  els.push(<path key="gr" d={sector([ox + half * c, y0 + hy], r, 90, 90 + a / 2)} fill="#4fc35a" stroke={INK} strokeWidth={0.12} />)
  const W = ox + half * c + 4
  return (
    <svg className="p6-sectors" viewBox={`-1 -1 ${W + 2} ${2 * r + 9}`} style={{ width: `min(${size}em, 92vw)` }} aria-hidden>
      {els}
      <text x={r * 2 + 4} y={r + 2} fontSize={2.6} textAnchor="middle" dominantBaseline="central" fill={INK}>
        →
      </text>
      {labels && (
        <>
          <path d={`M ${ox} ${y0 + r + 1.2} H ${ox + half * c}`} stroke="#c0306a" strokeWidth={0.2} markerEnd="" />
          <text x={ox + (half * c) / 2} y={y0 + r + 3.4} fontSize={1.7} textAnchor="middle" fontWeight={800} fill="#c0306a">
            half the circumference = π × radius
          </text>
          <path d={`M ${ox + half * c + 1.2} ${y0} V ${y0 + r}`} stroke="#2f8a42" strokeWidth={0.2} />
          <text x={ox + half * c + 1.8} y={y0 + r / 2} fontSize={1.7} fontWeight={800} fill="#2f8a42" dominantBaseline="central">
            radius
          </text>
        </>
      )}
    </svg>
  )
}

/** Change how many sectors: the more there are, the more the strip looks like a rectangle. */
export function SectorTool() {
  const ns = [4, 8, 12, 16, 24, 36]
  const [n, setN] = useState(12)
  return (
    <Act more={<ActMore at={n} pages={() => taskPages({ task: <>Cut a circle into {n} equal pieces and line them up. What shape do they make? Find its area.</>, lines: [`Cut into ${n} equal sectors || each has angle 360° ÷ ${n} = ${360 / n}°`, `Point up, point down, side by side || it looks like a parallelogram, nearly a rectangle`, `Length = half the circumference = π × r || half the curved edges are on top, half below`, `Height = r || the radius stands up`, `Area = π × r × r = *πr²* || length × height`], answer: 'πr²', check: [`More pieces → straighter edges || ${n} pieces is ${n >= 24 ? 'very close to' : 'close to'} a rectangle`] })} />} tag="area of a circle" scene="paper" prompt={<>Cut the circle into more and more equal pieces. What shape do the pieces make?</>}>
      <div className="p6-tool">
        <div className="p6-modes">
          {ns.map((x) => (
            <button key={x} className={x === n ? 'is-on' : ''} onClick={() => setN(x)}>
              {x} pieces
            </button>
          ))}
        </div>
        <SectorStrip n={n} />
        <ol className="p6-lines">
          <li>Area of circle ≈ area of rectangle = length × breadth</li>
          <li>= (half the circumference) × radius</li>
          <li>= (π × radius) × radius</li>
          <li>
            <b>Area of circle = π × radius × radius</b>
          </li>
        </ol>
      </div>
    </Act>
  )
}

/** A circle on a 1-cm grid: whole squares dark, part squares light, so you can estimate its area. */
export function gridCircleSpec(r: number, quarter = false): { spec: FigSpec; whole: number; most: number } {
  const c: P = [r, r]
  const polys: NonNullable<FigSpec['polys']> = []
  let whole = 0
  let most = 0
  for (let i = 0; i < 2 * r; i++) {
    for (let j = 0; j < 2 * r; j++) {
      if (quarter && (i < r || j < r)) continue
      let inside = 0
      const N = 8
      for (let a = 0; a < N; a++) for (let b = 0; b < N; b++) if (Math.hypot(i + (a + 0.5) / N - c[0], j + (b + 0.5) / N - c[1]) <= r) inside++
      const f = inside / (N * N)
      if (f > 0.999) whole++
      else if (f >= 0.5) most++
      if (f > 0.001) polys.push({ pts: [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]], fill: f > 0.999 ? '#ffb35c' : f >= 0.5 ? '#ffe0a8' : '#fff4dc', stroke: 'none' })
    }
  }
  return {
    spec: { w: 2 * r, h: 2 * r, grid: true, polys, paths: [{ d: circ(c, r), stroke: '#e8423f', sw: 0.08 }, ...(quarter ? [{ d: `M ${r} 0 V ${2 * r} M 0 ${r} H ${2 * r}`, stroke: '#1f6fd0', sw: 0.07 }] : [])] },
    whole,
    most,
  }
}

// ===========================================================================
// Volume
// ===========================================================================

const TANKS = [
  { name: 'fish tank', l: 50, b: 40, h: 100, rate: 20 },
  { name: 'garden tank', l: 40, b: 25, h: 60, rate: 6 },
  { name: 'big tank', l: 120, b: 80, h: 60, rate: 32 },
]

/** Turn on the tap: the water rises by the same height every minute, because volume ÷ base area = height. */
export function TankTool() {
  const [ti, setTi] = useState(0)
  const tank = TANKS[ti]
  const cap = (tank.l * tank.b * tank.h) / 1000
  const full = cap / tank.rate
  const [m, setM] = useState(0)
  const mins = Math.min(m, full)
  const vol = mins * tank.rate
  const height = (vol * 1000) / (tank.l * tank.b)
  return (
    <Act more={<ActMore at={ti * 1000 + m} pages={() => taskPages({ task: <>The {tank.name} is {tank.l} cm × {tank.b} cm × {tank.h} cm. The tap fills {tank.rate} ℓ a minute. How high is the water after {sp(mins)} min?</>, lines: [`Water in: ${sp(mins)} × ${tank.rate} ℓ = ${sp(vol)} ℓ || minutes × litres per minute`, `${sp(vol)} ℓ = ${sp(vol * 1000)} cm³ || 1 ℓ = 1000 cm³`, `Base area: ${tank.l} × ${tank.b} = ${sp(tank.l * tank.b)} cm² || length × breadth`, `Height = ${sp(vol * 1000)} ÷ ${sp(tank.l * tank.b)} = *${sp(Math.round(height * 100) / 100)} cm* || volume ÷ base area`, `Full: ${sp(cap)} ℓ ÷ ${tank.rate} = ${sp(Math.round(full * 100) / 100)} min || capacity ÷ rate`], answer: `${sp(Math.round(height * 100) / 100)} cm`, check: [`${tank.l} × ${tank.b} × ${sp(Math.round(height * 100) / 100)} ≈ ${sp(Math.round(vol * 1000))} cm³ || base × height gives the volume back`] })} />} tag="volume and capacity" scene="garden" prompt={<>The tap fills the tank at {tank.rate} ℓ a minute. Move the time. How high is the water?</>}>
      <div className="p6-tool p6-tank">
        <div className="p6-modes">
          {TANKS.map((t, i) => (
            <button key={t.name} className={i === ti ? 'is-on' : ''} onClick={() => (setTi(i), setM(0))}>
              {t.name}: {t.l} cm × {t.b} cm × {t.h} cm
            </button>
          ))}
        </div>
        <div className="p6-tank-row">
          <Box l={tank.l} b={tank.b} h={tank.h} glass water={height} size={9} labels={[`${tank.l} cm`, `${tank.b} cm`, `${tank.h} cm`]} />
          <ol className="p6-lines">
            <li>
              capacity = {tank.l} × {tank.b} × {tank.h} = {sp(tank.l * tank.b * tank.h)} cm³ = {sp(cap)} ℓ
            </li>
            <li>
              after {sp(r2(mins))} min: {tank.rate} × {sp(r2(mins))} = <b>{sp(r2(vol))} ℓ</b> = {sp(r2(vol * 1000))} cm³
            </li>
            <li>
              height = {sp(r2(vol * 1000))} ÷ ({tank.l} × {tank.b}) = <b>{sp(r2(height))} cm</b>
            </li>
            <li>
              full after {sp(cap)} ÷ {tank.rate} = <b>{sp(r2(full))} min</b>
            </li>
          </ol>
        </div>
        <input className="p6-range" type="range" min={0} max={Math.ceil(full)} step={0.5} value={m} onChange={(e) => setM(Number(e.target.value))} aria-label="minutes" />
        <span className="p6-note">{sp(r2(mins))} minutes</span>
      </div>
    </Act>
  )
}

/** Resize a cube: its face area is edge × edge, its volume edge × edge × edge — and back again with √ and ∛. */
export function CubeTool() {
  const [e, setE] = useState(9)
  return (
    <Act more={<ActMore at={e} pages={() => taskPages({ task: <>A cube has edges of {e} cm. Find the area of a face and the volume. Then go backwards.</>, lines: [`Face area = ${e} × ${e} = ${e * e} cm² || ${e} squared`, `Volume = ${e} × ${e} × ${e} = ${e ** 3} cm³ || ${e} cubed`, `√${e * e} = *${e}* || which number times itself makes ${e * e}?`, `∛${e ** 3} = *${e}* || which number, used 3 times, makes ${e ** 3}?`], answer: `${e * e} cm², ${e ** 3} cm³`, check: [`${e} × ${e} = ${e * e} and ${e * e} × ${e} = ${e ** 3} || multiply back up`] })} />} tag="square roots and cube roots" scene="paper" prompt={<>Change the edge of the cube. Then read it backwards: from the area to the edge, from the volume to the edge.</>}>
      <div className="p6-tool p6-tank">
        <div className="p6-tank-row">
          <Box l={e} b={e} h={e} size={8} shade="front" labels={[`${e} cm`, `${e} cm`, `${e} cm`]} />
          <ol className="p6-lines">
            <li>
              area of a face = {e} × {e} = <b>{sp(e * e)} cm²</b>
            </li>
            <li>
              volume = {e} × {e} × {e} = <b>{sp(e ** 3)} cm³</b>
            </li>
            <li>
              √{sp(e * e)} = {e} <small>(the square root: which number times itself is {sp(e * e)}?)</small>
            </li>
            <li>
              ∛{sp(e ** 3)} = {e} <small>(the cube root: which number, used 3 times, makes {sp(e ** 3)}?)</small>
            </li>
          </ol>
        </div>
        <input className="p6-range" type="range" min={1} max={20} value={e} onChange={(ev) => (setE(Number(ev.target.value)), sfx.tap())} aria-label="edge" />
      </div>
    </Act>
  )
}

// ===========================================================================
// Average
// ===========================================================================

/** Towers of cubes. Tap a tower to lift its top cube, tap another to drop it: even them out to find the average. */
export function LevelTool({ sets = [[3, 7, 6, 4], [8, 7, 6], [2, 9, 4, 6, 9], [5, 1, 6, 4]] }: { sets?: number[][] }) {
  const [si, setSi] = useState(0)
  const [v, setV] = useState(sets[0])
  const [held, setHeld] = useState<number | null>(null)
  const total = v.reduce((a, b) => a + b, 0)
  const avg = total / v.length
  const even = v.every((x) => x === v[0])
  const max = Math.max(9, ...v)
  const tap = (i: number) => {
    if (held === null) {
      if (v[i] === 0) return
      setHeld(i)
      sfx.tap()
    } else {
      if (i !== held) setV(v.map((x, j) => (j === held ? x - 1 : j === i ? x + 1 : x)))
      setHeld(null)
      sfx.blip()
    }
  }
  return (
    <Act more={<ActMore at={si} pages={() => taskPages({ task: <>Towers: {sets[si].join(', ')}. Make them all the same height. What is the average?</>, lines: [`Total: ${sets[si].join(' + ')} = ${sets[si].reduce((a, b) => a + b, 0)} || moving cubes keeps the total the same`, `${sets[si].length} towers || share the total equally`, `Average = ${sets[si].reduce((a, b) => a + b, 0)} ÷ ${sets[si].length} = *${sp(Math.round((sets[si].reduce((a, b) => a + b, 0) / sets[si].length) * 100) / 100)}* || total ÷ number of towers`, ...sets[si].filter((h) => h > sets[si].reduce((a, b) => a + b, 0) / sets[si].length).map((h) => `Tower of ${h}: move ${sp(Math.round((h - sets[si].reduce((a, b) => a + b, 0) / sets[si].length) * 100) / 100)} off || to a shorter tower`)], answer: sp(Math.round((sets[si].reduce((a, b) => a + b, 0) / sets[si].length) * 100) / 100), check: [`${sets[si].length} × ${sp(Math.round((sets[si].reduce((a, b) => a + b, 0) / sets[si].length) * 100) / 100)} = ${sets[si].reduce((a, b) => a + b, 0)} || average × number of towers gives the total back`] })} />} tag="average" scene="class" prompt={<>Tap a tower to lift its top cube, then tap another tower to drop it. Make all the towers the same height.</>}>
      <div className="p6-tool">
        <div className="p6-modes">
          {sets.map((s, i) => (
            <button key={i} className={i === si ? 'is-on' : ''} onClick={() => (setSi(i), setV(s), setHeld(null))}>
              {s.join(', ')}
            </button>
          ))}
        </div>
        <div className="p6-towers" style={{ ['--rows' as string]: max }}>
          <i className="p6-avg-line" style={{ bottom: `calc(${(avg / max) * 100}% )` }}>
            <span>average {sp(r2(avg))}</span>
          </i>
          {v.map((x, i) => (
            <button key={i} className={`p6-tower ${held === i ? 'is-held' : ''}`} onClick={() => tap(i)}>
              {[...Array(x)].map((_, k) => (
                <i key={k} style={{ background: COLS[i % COLS.length] }} className={held === i && k === x - 1 ? 'is-up' : ''} />
              ))}
              <b>{x}</b>
            </button>
          ))}
        </div>
        <ol className="p6-lines">
          <li>
            total = {v.join(' + ')} = {total}
          </li>
          <li>
            average = total ÷ number of towers = {total} ÷ {v.length} = <b>{sp(r2(avg))}</b>
          </li>
        </ol>
        <Btn onClick={() => (setV(sets[si]), setHeld(null))}>start again</Btn>
        {even && v.join() !== sets[si].join() && <Feedback state="right" right={`All ${v.length} towers have ${v[0]} cubes: the average is ${v[0]}.`} />}
        {!Number.isInteger(avg) && <p className="p6-note">The total does not share equally into whole cubes, so the average is a decimal.</p>}
      </div>
    </Act>
  )
}

/** A bar graph with the average drawn as a dashed line across it. */
/** A bar stump with a zigzag top, for a bar torn off a graph. */
function torn(x: number, w: number, base: number, top: number) {
  const n = 6
  const pts = [`${x},${base}`]
  for (let k = 0; k <= n; k++) pts.push(`${x + (w * k) / n},${top + (k % 2 ? 6 : -4)}`)
  pts.push(`${x + w},${base}`)
  return pts.join(' ')
}

export function AvgBars({ title, cats, values, step, max, unit = '', mean = true, hide = [] }: { title: string; cats: string[]; values: number[]; step: number; max: number; unit?: string; mean?: boolean; hide?: number[] }) {
  const W = 520
  const H = 260
  const L = 50
  const B = 40
  const T = 14
  const pw = W - L - 14
  const ph = H - T - B
  const slot = pw / cats.length
  const yv = (v: number) => T + ph - (v / max) * ph
  const avg = values.reduce((a, b) => a + b, 0) / values.length
  return (
    <figure className="p6-avgbars">
      <figcaption>{title}</figcaption>
      <svg viewBox={`0 0 ${W} ${H}`} aria-hidden>
        {[...Array(Math.floor(max / step) + 1)].map((_, i) => (
          <g key={i}>
            <line x1={L} x2={W - 14} y1={yv(i * step)} y2={yv(i * step)} stroke="#d4d9e4" />
            <text x={L - 6} y={yv(i * step)} textAnchor="end" dominantBaseline="central" fontSize={12} fontWeight={700} fill={INK}>
              {sp(i * step)}
            </text>
          </g>
        ))}
        {values.map((v, i) => (
          <g key={i}>
            {hide.includes(i) ? (
              <polygon points={torn(L + i * slot + slot * 0.2, slot * 0.6, yv(0), yv(max * 0.18))} fill="#e7eaf1" stroke={INK} strokeWidth={1.5} strokeDasharray="5 4" />
            ) : (
              <rect x={L + i * slot + slot * 0.2} y={yv(v)} width={slot * 0.6} height={yv(0) - yv(v)} fill={COLS[1]} stroke={INK} strokeWidth={1.5} />
            )}
            <text x={L + i * slot + slot / 2} y={(hide.includes(i) ? yv(max * 0.18) - 6 : yv(v)) - 7} textAnchor="middle" fontSize={hide.includes(i) ? 16 : 12} fontWeight={800} fill="#1f4f8f">
              {hide.includes(i) ? '?' : `${sp(v)}${unit}`}
            </text>
            <text x={L + i * slot + slot / 2} y={H - B + 16} textAnchor="middle" fontSize={12} fontWeight={700} fill={INK}>
              {cats[i]}
            </text>
          </g>
        ))}
        <line x1={L} x2={L} y1={T} y2={yv(0)} stroke={INK} strokeWidth={2} />
        <line x1={L} x2={W - 14} y1={yv(0)} y2={yv(0)} stroke={INK} strokeWidth={2} />
        {mean && (
          <g>
            <line x1={L} x2={W - 14} y1={yv(avg)} y2={yv(avg)} stroke="#e8423f" strokeWidth={2.2} strokeDasharray="8 5" />
            <text x={W - 16} y={yv(avg) - 8} textAnchor="end" fontSize={13} fontWeight={800} fill="#c0302c">
              average {sp(r2(avg))}
              {unit}
            </text>
          </g>
        )}
      </svg>
    </figure>
  )
}

// ===========================================================================
// Algebra
// ===========================================================================

/** Boxes with a letter on them (each holds the same unknown number) and loose ones: 6y + 2 shows as 6 boxes and 2 dots. */
export function Terms({ groups, size = 1 }: { groups: { k?: number; letter?: string; n?: number; colour?: string; name?: string; gone?: boolean }[]; size?: number }) {
  return (
    <div className="p6-terms" style={{ fontSize: `${size}em` }}>
      {groups.map((g, i) => (
        <div key={i} className={`p6-term ${g.gone ? 'is-gone' : ''}`}>
          <div className="p6-term-items">
            {g.letter &&
              [...Array(g.k ?? 1)].map((_, k) => (
                <span key={k} className="p6-xbox" style={{ background: g.colour ?? '#ffd23f' }}>
                  {g.letter}
                </span>
              ))}
            {g.n !== undefined && g.n <= 12 && [...Array(g.n)].map((_, k) => <i key={k} className="p6-one" style={{ background: g.colour ?? '#ff8cb6' }} />)}
            {g.n !== undefined && g.n > 12 && <span className="p6-weight">{g.n}</span>}
          </div>
          {g.name && <small>{g.name}</small>}
        </div>
      ))}
    </div>
  )
}

type Pan = { boxes: number; n: number }

/** A balance: boxes of x and a weight on the left, a weight on the right. Level means the two sides are equal. */
export function Balance({ left, right, letter = 'x', tilt = 0 }: { left: Pan; right: Pan; letter?: string; tilt?: number }) {
  const rot = Math.max(-8, Math.min(8, tilt))
  const pan = (p: Pan, x: number) => {
    const items: ReactNode[] = []
    const per = 22
    const all = p.boxes + (p.n ? 1 : 0)
    const start = x - (all * per) / 2 + per / 2
    for (let k = 0; k < p.boxes; k++)
      items.push(
        <g key={`b${k}`}>
          <rect x={start + k * per - 10} y={-22} width={20} height={20} rx={2} fill="#ffd23f" stroke={INK} strokeWidth={1.6} />
          <text x={start + k * per} y={-11.5} textAnchor="middle" dominantBaseline="central" fontSize={13} fontWeight={800} fontStyle="italic" fill={INK}>
            {letter}
          </text>
        </g>
      )
    if (p.n)
      items.push(
        <g key="w">
          <path d={`M ${start + p.boxes * per - 12} -2 L ${start + p.boxes * per - 8} -24 H ${start + p.boxes * per + 8} L ${start + p.boxes * per + 12} -2 Z`} fill="#8a93a8" stroke={INK} strokeWidth={1.6} />
          <text x={start + p.boxes * per} y={-12} textAnchor="middle" dominantBaseline="central" fontSize={12} fontWeight={800} fill="#fff">
            {p.n}
          </text>
        </g>
      )
    return items
  }
  const panW = Math.max(70, (left.boxes + 1) * 22 + 10, (right.boxes + 1) * 22 + 10)
  const arm = panW / 2 + 40
  return (
    <svg className="p6-balance" viewBox={`${-arm - panW / 2 - 6} -70 ${2 * arm + panW + 12} 150`} aria-hidden>
      <path d="M -26 76 L 0 4 L 26 76 Z" fill="#c9d0e0" stroke={INK} strokeWidth={2} />
      <g transform={`rotate(${rot})`}>
        <line x1={-arm} x2={arm} y1={0} y2={0} stroke={INK} strokeWidth={5} strokeLinecap="round" />
        <circle r={5} fill="#ffd23f" stroke={INK} strokeWidth={2} />
        {[-1, 1].map((sgn) => (
          <g key={sgn} transform={`translate(${sgn * arm} 0) rotate(${-rot})`}>
            <line x1={-panW / 2 + 6} x2={0} y1={30} y2={0} stroke={INK} strokeWidth={1.4} />
            <line x1={panW / 2 - 6} x2={0} y1={30} y2={0} stroke={INK} strokeWidth={1.4} />
            <path d={`M ${-panW / 2} 30 H ${panW / 2} q -6 10 -18 10 H ${-panW / 2 + 18} q -12 0 -18 -10 Z`} fill="#e7eaf1" stroke={INK} strokeWidth={2} />
            <g transform="translate(0 30)">{pan(sgn < 0 ? left : right, 0)}</g>
          </g>
        ))}
      </g>
    </svg>
  )
}

type Eqn = { a: number; b: number; c: number; letter: string; story?: string }

/** Solve ax + b = c on a balance: take the same away from both sides, then share both sides equally. */
export function SolveTool({ eqs }: { eqs: Eqn[] }) {
  const [ei, setEi] = useState(0)
  const e = eqs[ei]
  const [st, setSt] = useState<Pan[]>([{ boxes: e.a, n: e.b }, { boxes: 0, n: e.c }])
  const [lines, setLines] = useState<string[]>([])
  const chk = useCheck()
  const [l, r] = st
  const L = e.letter
  const show = (p: Pan) => [p.boxes ? `${p.boxes === 1 ? '' : p.boxes}${L}` : '', p.n ? `${p.n}` : ''].filter(Boolean).join(' + ') || '0'
  const solved = l.boxes === 1 && l.n === 0
  const go = (i: number) => {
    setEi(i)
    setSt([{ boxes: eqs[i].a, n: eqs[i].b }, { boxes: 0, n: eqs[i].c }])
    setLines([])
    chk.reset()
  }
  const takeAway = () => {
    const nx: Pan[] = [{ boxes: l.boxes, n: 0 }, { boxes: 0, n: r.n - l.n }]
    setLines([...lines, `${show(l)} − ${l.n} = ${r.n} − ${l.n}  →  ${show(nx[0])} = ${nx[1].n}`])
    setSt(nx)
    sfx.blip()
  }
  const share = () => {
    const nx: Pan[] = [{ boxes: 1, n: 0 }, { boxes: 0, n: r.n / l.boxes }]
    setLines([...lines, `${show(l)} ÷ ${l.boxes} = ${r.n} ÷ ${l.boxes}  →  ${L} = ${sp(r.n / l.boxes)}`])
    setSt(nx)
    sfx.blip()
    chk.check(true)
  }
  return (
    <Act more={<ActMore at={ei} pages={() => { const show2 = (bx: number, n: number) => [bx ? `${bx === 1 ? '' : bx}${L}` : '', n ? `${n}` : ''].filter(Boolean).join(' + ') || '0'; const x = (e.c - e.b) / e.a; return taskPages({ task: <>{e.story ?? ''} Solve {show2(e.a, e.b)} = {e.c}. Find {L}.</>, lines: [`${show2(e.a, e.b)} = ${e.c} || the scale is level`, ...(e.b ? [`${show2(e.a, 0)} = ${e.c} − ${e.b} = ${e.c - e.b} || take ${e.b} from both sides`] : []), ...(e.a !== 1 ? [`${L} = ${e.c - e.b} ÷ ${e.a} = *${sp(x)}* || share both sides into ${e.a}`] : [`${L} = *${sp(x)}* || one ${L} on its own`])], answer: `${L} = ${sp(x)}`, check: [`${e.a === 1 ? '' : `${e.a} × `}${sp(x)}${e.b ? ` + ${e.b}` : ''} = ${e.c} || put ${L} back in`] }) }} />} tag="solving equations" scene="class" prompt={<>{e.story ?? 'Keep the scale level: whatever you do to one side, do to the other.'} Find {L}.</>}>
      <div className="p6-tool">
        <div className="p6-modes">
          {eqs.map((q, i) => (
            <button key={i} className={i === ei ? 'is-on' : ''} onClick={() => go(i)}>
              {q.a === 1 ? '' : q.a}
              {q.letter}
              {q.b ? ` + ${q.b}` : ''} = {q.c}
            </button>
          ))}
        </div>
        <Balance left={l} right={r} letter={L} />
        <div className="p6-eqn">
          {show(l)} = {sp(r.n)}
        </div>
        <div className="p6-modes">
          <Btn tone="blue" disabled={l.n === 0} onClick={takeAway}>
            take {l.n || 'it'} away from both sides
          </Btn>
          {e.a > 1 && (
            <Btn tone="go" disabled={l.n !== 0 || l.boxes === 1} onClick={share}>
              share both sides into {e.a} equal groups
            </Btn>
          )}
        </div>
        <ol className="p6-lines">
          {lines.map((x, i) => (
            <li key={i}>{x}</li>
          ))}
        </ol>
        {solved && <Feedback state="right" right={`${L} = ${sp(r.n)}. Check: ${e.a === 1 ? '' : `${e.a} × `}${sp(r.n)}${e.b ? ` + ${e.b}` : ''} = ${e.c} ✓`} />}
      </div>
    </Act>
  )
}

/** Put a number in for the letter and work out every expression. */
export function EvalTool({ letter, exprs, values }: { letter: string; exprs: { show: string; calc: string }[]; values: number[] }) {
  const [v, setV] = useState(values[0])
  const sub = (calc: string) => calc.replace(new RegExp(letter, 'g'), String(v))
  return (
    <Act more={<ActMore at={v} pages={() => taskPages({ task: <>{letter} = {v}. Work out each expression.</>, lines: exprs.flatMap((ex) => { const s = sub(ex.calc); const w = opSteps(s); return [`${ex.show} → ${s.replace(/\*/g, ' × ').replace(/-/g, ' − ').replace(/\+/g, ' + ')} || put ${v} in place of ${letter}`, ...w.lines.slice(1)] }), answer: exprs.map((ex) => sp(r2(evaluate(sub(ex.calc)) ?? NaN))).join(', '), check: [`Brackets first, then × and ÷, then + and − || the same order every time`] })} />} tag="evaluating expressions" scene="paper" prompt={<>Choose the value of {letter}. Put it in place of the letter, then work it out.</>}>
      <div className="p6-tool">
        <div className="p6-modes">
          {values.map((x) => (
            <button key={x} className={x === v ? 'is-on' : ''} onClick={() => setV(x)}>
              {letter} = {x}
            </button>
          ))}
        </div>
        <table className="p6-evtable">
          <tbody>
            {exprs.map((ex, i) => (
              <tr key={i}>
                <th>{withFracs(ex.show)}</th>
                <td>{withFracs(sub(ex.calc).replace(/\*/g, ' × ').replace(/\//g, '/'))}</td>
                <td>
                  <b>{sp(r2(evaluate(sub(ex.calc)) ?? NaN))}</b>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Act>
  )
}

const MAGIC = [
  [3, -4, 1],
  [-2, 0, 2],
  [-1, 4, -3],
]

/** The magic square in x: every row, column and diagonal adds up to 3x, whatever x is. */
export function MagicSquare() {
  const [x, setX] = useState(8)
  const t = (k: number) => (k === 0 ? 'x' : k > 0 ? `x + ${k}` : `x − ${-k}`)
  const sums = [...MAGIC.map((r) => r.reduce((a, b) => a + b + x, 0)), ...[0, 1, 2].map((c) => MAGIC.reduce((a, r) => a + r[c] + x, 0)), MAGIC[0][0] + MAGIC[1][1] + MAGIC[2][2] + 3 * x, MAGIC[0][2] + MAGIC[1][1] + MAGIC[2][0] + 3 * x]
  return (
    <Act more={<ActMore at={x} pages={() => taskPages({ task: <>x = {x}. Does every row, column and diagonal add up to the same total?</>, lines: [`Each box is x plus a number || ${MAGIC.map((r) => r.map(t).join(', ')).join(' / ')}`, ...MAGIC.map((r, i) => `Row ${i + 1}: ${r.map(t).join(' + ')} = 3x || the numbers ${r.join(', ').replace(/-/g, '−')} add up to 0`), `Every line has 3 boxes, and the extra numbers cancel || so every line = 3x`, `3x = 3 × ${x} = *${3 * x}* || put x = ${x} in`], answer: String(3 * x), check: [`${MAGIC[0].map((k) => x + k).join(' + ')} = ${MAGIC[0].reduce((a, k) => a + x + k, 0)} || check the top row with numbers`] })} />} tag="magic square" scene="space" prompt={<>Choose x. Does every row, column and diagonal still add up to the same total?</>}>
      <div className="p6-tool">
        <div className="p6-modes">
          {[5, 8, 10, 12, 20, 100].map((k) => (
            <button key={k} className={k === x ? 'is-on' : ''} onClick={() => setX(k)}>
              x = {k}
            </button>
          ))}
        </div>
        <div className="p6-magic">
          {MAGIC.flat().map((k, i) => (
            <div key={i}>
              <small>{t(k)}</small>
              <b>{x + k}</b>
            </div>
          ))}
        </div>
        <p className="p6-note p6-card-note">
          Every line adds up to <b>{sums[0]}</b> = 3 × {x}: {sums.every((s) => s === sums[0]) ? 'all 8 lines match ✓' : 'not all match'}. In x: (x + 3) + (x − 4) + (x + 1) = 3x.
        </p>
      </div>
    </Act>
  )
}

/** A closed box with a letter on it — we cannot see how many are inside — next to some we can count. */
export function MysteryBox({ letter, children }: { letter: string; children?: ReactNode }) {
  return (
    <div className="p6-mystery">
      <div className="p6-mbox">
        <i />
        <b>{letter}</b>
      </div>
      {children && <span className="p6-mplus">+</span>}
      {children}
    </div>
  )
}

/** Simple figure helper for the decks: draw a spec at 1.5 × the size given. */
export const fig6 = (spec: FigSpec, size = 15) => <Fig spec={spec} size={size * 1.5} />
