import type { CSSProperties, ReactNode } from 'react'
import { withFracs } from './math-text'
import { Sprite, type SpriteName } from './pixel'

/**
 * Static pictures for the teaching slides: drawn in SVG in the clean font, so
 * the teacher can point at them while explaining. Nothing here is interactive.
 */

const INK = '#1d2238'
const FONT = "'Segoe UI Variable Display', 'Segoe UI', system-ui, sans-serif"
const RED = '#e8423f'
const BLUE = '#3d7be0'
const YELLOW = '#ffd23f'
const GREEN = '#2f8a42'
const SOFT = '#4b5475'

const T = ({ x, y, children, size = 16, anchor = 'middle', weight = 700, fill = INK }: { x: number; y: number; children: ReactNode; size?: number; anchor?: 'start' | 'middle' | 'end'; weight?: number; fill?: string }) => (
  <text x={x} y={y} fontSize={size} fontFamily={FONT} fontWeight={weight} textAnchor={anchor} dominantBaseline="central" fill={fill}>
    {children}
  </text>
)

const Cross = ({ x, y, r }: { x: number; y: number; r: number }) => (
  <g stroke={INK} strokeWidth={r * 0.28} strokeLinecap="round">
    <line x1={x - r} y1={y - r} x2={x + r} y2={y + r} />
    <line x1={x + r} y1={y - r} x2={x - r} y2={y + r} />
  </g>
)

/** Counters in rows. parts colour them in runs; cross crosses out the last ones. */
export function Dots({ n, cols = 5, colour = RED, parts, cross = 0, size = 1, ring }: { n?: number; cols?: number; colour?: string; parts?: [number, string][]; cross?: number; size?: number; ring?: number[] }) {
  const runs: [number, string][] = parts ?? [[n ?? 0, colour]]
  const fills = runs.flatMap(([k, c]) => Array(k).fill(c) as string[])
  const total = fills.length
  const u = 34
  const rows = Math.max(1, Math.ceil(total / cols))
  const W = Math.min(total, cols) * u
  // ring: sizes of groups to ring, in order, each a run of whole rows or less
  return (
    <svg viewBox={`-6 -6 ${W + 12} ${rows * u + 12}`} style={{ width: `${(W / u) * 2.4 * size}em` }}>
      {ring &&
        ring.reduce<{ at: number; els: ReactNode[] }>(
          (acc, k, gi) => {
            const r0 = Math.floor(acc.at / cols)
            const r1 = Math.floor((acc.at + k - 1) / cols)
            acc.els.push(<rect key={gi} x={-3} y={r0 * u - 3} width={Math.min(k, cols) * u + 6} height={(r1 - r0 + 1) * u + 6} rx={14} fill="none" stroke={BLUE} strokeWidth={2.5} strokeDasharray="6 4" />)
            acc.at += k
            return acc
          },
          { at: 0, els: [] }
        ).els}
      {fills.map((c, i) => {
        const x = (i % cols) * u + u / 2
        const y = Math.floor(i / cols) * u + u / 2
        return (
          <g key={i}>
            <circle cx={x} cy={y} r={u * 0.38} fill={c} stroke={INK} strokeWidth={2} />
            {i >= total - cross && <Cross x={x} y={y} r={u * 0.3} />}
          </g>
        )
      })}
    </svg>
  )
}

/** Ten frames, filled with n counters (then n2 in a second colour). */
export function Frames({ n, n2 = 0, cross = 0, crossAt, colour = RED, colour2 = YELLOW, frames, size = 1 }: { n: number; n2?: number; cross?: number; crossAt?: number; colour?: string; colour2?: string; frames?: number; size?: number }) {
  const total = n + n2
  // Crossed out: the last `cross` counters, or `cross` counters from crossAt (e.g. taken from the ten).
  const c0 = crossAt ?? total - cross
  const f = frames ?? Math.max(1, Math.ceil(total / 10))
  const u = 36
  const fw = 5 * u
  return (
    <svg viewBox={`-4 -4 ${f * (fw + 16) - 16 + 8} ${2 * u + 8}`} style={{ width: `${f * 12 * size}em` }}>
      {[...Array(f)].map((_, fi) => (
        <g key={fi} transform={`translate(${fi * (fw + 16)},0)`}>
          {[...Array(10)].map((__, i) => {
            const k = fi * 10 + i
            const x = (i % 5) * u
            const y = Math.floor(i / 5) * u
            return (
              <g key={i}>
                <rect x={x} y={y} width={u} height={u} fill="#fff" stroke={INK} strokeWidth={2.5} />
                {k < total && <circle cx={x + u / 2} cy={y + u / 2} r={u * 0.34} fill={k < n ? colour : colour2} stroke={INK} strokeWidth={1.6} />}
                {k < total && k >= c0 && k < c0 + cross && <Cross x={x + u / 2} y={y + u / 2} r={u * 0.26} />}
              </g>
            )
          })}
        </g>
      ))}
    </svg>
  )
}

/** A number bond: the whole on top, two parts below. Use '?' for a missing number. */
export function Bond({ whole, a, b, hi, size = 1 }: { whole: ReactNode; a: ReactNode; b: ReactNode; hi?: 'whole' | 'a' | 'b'; size?: number }) {
  const C = ({ x, y, v, on }: { x: number; y: number; v: ReactNode; on?: boolean }) => (
    <g>
      <circle cx={x} cy={y} r={30} fill={on ? '#ffe27a' : '#fff'} stroke={INK} strokeWidth={3} />
      <T x={x} y={y + 1} size={26} weight={800}>
        {v}
      </T>
    </g>
  )
  return (
    <svg viewBox="0 0 200 160" style={{ width: `${11 * size}em` }}>
      <line x1={100} y1={40} x2={45} y2={120} stroke={INK} strokeWidth={3} />
      <line x1={100} y1={40} x2={155} y2={120} stroke={INK} strokeWidth={3} />
      <C x={100} y={36} v={whole} on={hi === 'whole'} />
      <C x={45} y={122} v={a} on={hi === 'a'} />
      <C x={155} y={122} v={b} on={hi === 'b'} />
    </svg>
  )
}

/** A number line with optional jumps (arcs) and marked points. */
export function NLine({
  from,
  to,
  step = 1,
  every = 1,
  jumps = [],
  marks = [],
  size = 1,
}: {
  from: number
  to: number
  step?: number
  every?: number
  jumps?: { from: number; to: number; text?: string; colour?: string }[]
  marks?: { v: number; text?: string; colour?: string }[]
  size?: number
}) {
  const W = 640
  const x = (v: number) => 24 + ((v - from) / (to - from)) * (W - 48)
  const n = Math.round((to - from) / step)
  const fmt = (v: number) => String(Math.round(v * 1000) / 1000)
  return (
    <svg viewBox={`0 0 ${W} 150`} style={{ width: `${30 * size}em` }}>
      <line x1={10} y1={100} x2={W - 10} y2={100} stroke={INK} strokeWidth={3} />
      {[...Array(n + 1)].map((_, i) => {
        const v = from + i * step
        const big = i % every === 0
        return (
          <g key={i}>
            <line x1={x(v)} y1={big ? 90 : 94} x2={x(v)} y2={big ? 110 : 106} stroke={INK} strokeWidth={big ? 3 : 2} />
            {big && (
              <T x={x(v)} y={128} size={17}>
                {fmt(v)}
              </T>
            )}
          </g>
        )
      })}
      {jumps.map((j, i) => {
        const x1 = x(j.from)
        const x2 = x(j.to)
        const h = Math.min(60, 18 + Math.abs(x2 - x1) * 0.35)
        const c = j.colour ?? (j.to >= j.from ? BLUE : RED)
        const dir = Math.sign(x2 - x1) || 1
        return (
          <g key={i}>
            <path d={`M${x1},92 Q${(x1 + x2) / 2},${92 - h * 1.6} ${x2},92`} fill="none" stroke={c} strokeWidth={3} />
            <path d={`M${x2},92 l${-dir * 9},-9 M${x2},92 l${-dir * 2},-12`} stroke={c} strokeWidth={3} strokeLinecap="round" />
            {j.text && (
              <T x={(x1 + x2) / 2} y={92 - h * 0.8 - 12} size={16} fill={c}>
                {j.text}
              </T>
            )}
          </g>
        )
      })}
      {marks.map((m, i) => (
        <g key={i}>
          <circle cx={x(m.v)} cy={100} r={8} fill={m.colour ?? RED} stroke={INK} strokeWidth={2} />
          {m.text && (
            <T x={x(m.v)} y={142} size={15} fill={m.colour ?? RED}>
              {m.text}
            </T>
          )}
        </g>
      ))}
    </svg>
  )
}

/** Base-ten blocks: thousands cubes, hundreds flats, tens rods and ones cubes. */
export function B10({ th = 0, h = 0, t = 0, o = 0, cross, size = 1, colour = BLUE }: { th?: number; h?: number; t?: number; o?: number; cross?: { h?: number; t?: number; o?: number }; size?: number; colour?: string }) {
  const u = 7
  const els: ReactNode[] = []
  let x = 0
  const light = '#9cc0f5'
  for (let i = 0; i < th; i++) {
    const s = 10 * u
    const d = 4 * u
    els.push(
      <g key={`th${i}`} transform={`translate(${x},${d})`}>
        <path d={`M0,0 l${d},${-d} h${s} l${-d},${d} z`} fill={light} stroke={INK} strokeWidth={1.5} />
        <path d={`M${s},0 l${d},${-d} v${s} l${-d},${d} z`} fill="#6f9fe8" stroke={INK} strokeWidth={1.5} />
        <rect x={0} y={0} width={s} height={s} fill={colour} stroke={INK} strokeWidth={1.5} />
        {[...Array(9)].map((_, k) => (
          <g key={k} stroke="rgb(255 255 255 / 0.45)" strokeWidth={1}>
            <line x1={(k + 1) * u} y1={0} x2={(k + 1) * u} y2={s} />
            <line x1={0} y1={(k + 1) * u} x2={s} y2={(k + 1) * u} />
          </g>
        ))}
      </g>
    )
    x += s + d + 14
  }
  for (let i = 0; i < h; i++) {
    const s = 10 * u
    const gone = cross?.h && i >= h - cross.h
    els.push(
      <g key={`h${i}`} transform={`translate(${x},${4 * u})`} opacity={gone ? 0.45 : 1}>
        <rect width={s} height={s} fill={colour} stroke={INK} strokeWidth={1.5} />
        {[...Array(9)].map((_, k) => (
          <g key={k} stroke="rgb(255 255 255 / 0.45)" strokeWidth={1}>
            <line x1={(k + 1) * u} y1={0} x2={(k + 1) * u} y2={s} />
            <line x1={0} y1={(k + 1) * u} x2={s} y2={(k + 1) * u} />
          </g>
        ))}
        {gone && <Cross x={s / 2} y={s / 2} r={s * 0.35} />}
      </g>
    )
    x += s + 12
  }
  for (let i = 0; i < t; i++) {
    const gone = cross?.t && i >= t - cross.t
    els.push(
      <g key={`t${i}`} transform={`translate(${x},${4 * u})`} opacity={gone ? 0.45 : 1}>
        <rect width={u} height={10 * u} fill={colour} stroke={INK} strokeWidth={1.5} />
        {[...Array(9)].map((_, k) => (
          <line key={k} x1={0} y1={(k + 1) * u} x2={u} y2={(k + 1) * u} stroke="rgb(255 255 255 / 0.5)" strokeWidth={1} />
        ))}
        {gone && <Cross x={u / 2} y={5 * u} r={u * 1.1} />}
      </g>
    )
    x += u + 6
  }
  if (t) x += 8
  const oc = Math.ceil(o / 5)
  for (let i = 0; i < o; i++) {
    const gone = cross?.o && i >= o - cross.o
    const cx = x + Math.floor(i / 5) * (u + 5)
    const cy = 4 * u + 10 * u - (5 - (i % 5)) * (u + 5)
    els.push(
      <g key={`o${i}`} opacity={gone ? 0.45 : 1}>
        <rect x={cx} y={cy} width={u} height={u} fill={colour} stroke={INK} strokeWidth={1.5} />
        {gone && <Cross x={cx + u / 2} y={cy + u / 2} r={u * 0.7} />}
      </g>
    )
  }
  x += oc * (u + 5)
  const W = Math.max(x, 10)
  return (
    <svg viewBox={`-4 -4 ${W + 8} ${14 * u + 8}`} style={{ width: `${Math.min(34, (W / 70) * 5.4 * size)}em` }}>
      {els}
    </svg>
  )
}

/** A place-value chart with digits, and optionally the value of each place. */
export function PV({ heads, digits, hi, values, size = 1 }: { heads: string[]; digits: (string | number)[]; hi?: number; values?: string[]; size?: number }) {
  return (
    <table className="tv-pv" style={{ fontSize: `${size}em` }}>
      <thead>
        <tr>
          {heads.map((h, i) => (
            <th key={i} className={i === hi ? 'is-hi' : ''}>
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        <tr>
          {digits.map((d, i) => (
            <td key={i} className={i === hi ? 'is-hi' : ''}>
              {d}
            </td>
          ))}
        </tr>
        {values && (
          <tr className="tv-pv-val">
            {values.map((v, i) => (
              <td key={i} className={i === hi ? 'is-hi' : ''}>
                {v}
              </td>
            ))}
          </tr>
        )}
      </tbody>
    </table>
  )
}

/**
 * Column working. rows are the numbers (right-aligned); op sits by the last.
 * carry is written small above the top row, character for character with the
 * answer's width; over gives renamed digits above the top row and strike marks
 * the digits crossed out ('x'). ans is the answer under the line ('' for none yet).
 */
export function Vert({ rows, op, ans, carry, over, strike, size = 1, hi }: { rows: string[]; op: string; ans?: string; carry?: string | string[]; over?: string | string[]; strike?: string; size?: number; hi?: number }) {
  const cols = (s: string | string[]) => (typeof s === 'string' ? s.split('') : s)
  const W = Math.max(...rows.map((r) => r.length), ans?.length ?? 0, carry ? cols(carry).length : 0, over ? cols(over).length : 0)
  const pad = (s: string | string[]) => {
    const c = cols(s)
    return [...Array(Math.max(0, W - c.length)).fill(' '), ...c] as string[]
  }
  const cell = (ch: string, k: string, cls = '') => (
    <span key={k} className={`tv-c ${cls}`}>
      {ch === ' ' || ch === '' ? '' : ch}
    </span>
  )
  const hiCls = (j: number) => (hi !== undefined && j === W - 1 - hi ? 'is-hi' : '')
  return (
    <div className="tv-vert" style={{ fontSize: `${2.6 * size}em`, gridTemplateColumns: `0.9em repeat(${W}, 0.68em)` }}>
      {(carry || over) && (
        <>
          {cell(' ', 'cop')}
          {pad(over ?? carry ?? '').map((ch, j) => cell(ch, `c${j}`, `tv-small ${over ? 'is-over' : 'is-carry'}`))}
        </>
      )}
      {rows.map((r, i) => (
        <span key={i} style={{ display: 'contents' }}>
          {cell(i === rows.length - 1 ? op : ' ', `op${i}`, 'tv-op')}
          {pad(r).map((ch, j) => cell(ch, `${i}-${j}`, `${i === 0 && strike && strike.padStart(W, ' ')[j] === 'x' ? 'is-struck' : ''} ${hiCls(j)}`))}
        </span>
      ))}
      <span className="tv-rule" style={{ gridColumn: `1 / span ${W + 1}` }} />
      {ans !== undefined && (
        <>
          {cell(' ', 'aop')}
          {pad(ans).map((ch, j) => cell(ch, `a${j}`, `tv-ans ${hiCls(j)}`))}
        </>
      )}
      <span className="tv-rule is-double" style={{ gridColumn: `1 / span ${W + 1}` }} />
    </div>
  )
}

/** Equal groups: g rings with `each` counters (or pictures) in each. */
export function Groups({ g, each, sprite, colour = RED, size = 1, extra = 0, label }: { g: number; each: number; sprite?: SpriteName; colour?: string; size?: number; extra?: number; label?: boolean }) {
  const inner = (k: number) =>
    sprite ? (
      <div className="tv-group-in">
        {[...Array(k)].map((_, i) => (
          <Sprite key={i} name={sprite} size={2 * size} />
        ))}
      </div>
    ) : (
      <Dots n={k} cols={Math.min(k, each <= 4 ? each : Math.ceil(each / 2))} colour={colour} size={0.55 * size} />
    )
  return (
    <div className="tv-groups" style={{ fontSize: `${size}em` }}>
      {[...Array(g)].map((_, i) => (
        <div key={i} className="tv-group">
          {inner(each)}
          {label && <small>{each}</small>}
        </div>
      ))}
      {extra > 0 && (
        <div className="tv-group is-left">
          {inner(extra)}
          <small>left over</small>
        </div>
      )}
    </div>
  )
}

/** An array: rows of equal counters. */
export function Arr({ r, c, colour = BLUE, size = 1, split }: { r: number; c: number; colour?: string; size?: number; split?: number }) {
  const u = 30
  return (
    <svg viewBox={`-4 -4 ${c * u + 8} ${r * u + 8 + (split ? 10 : 0)}`} style={{ width: `${c * 2 * size}em` }}>
      {[...Array(r * c)].map((_, i) => {
        const row = Math.floor(i / c)
        const y = row * u + u / 2 + (split && row >= split ? 10 : 0)
        return <circle key={i} cx={(i % c) * u + u / 2} cy={y} r={u * 0.36} fill={split && row >= split ? YELLOW : colour} stroke={INK} strokeWidth={1.8} />
      })}
    </svg>
  )
}

/** Pictures to count, in rows; the last `cross` are crossed out. */
export function Things({ n, sprite, cols = 5, cross = 0, size = 1, parts }: { n?: number; sprite?: SpriteName; cols?: number; cross?: number; size?: number; parts?: [number, SpriteName][] }) {
  const list: SpriteName[] = parts ? parts.flatMap(([k, s]) => Array(k).fill(s) as SpriteName[]) : (Array(n ?? 0).fill(sprite) as SpriteName[])
  return (
    <div className="tv-things" style={{ gridTemplateColumns: `repeat(${Math.min(cols, list.length)}, auto)`, fontSize: `${size}em` }}>
      {list.map((s, i) => (
        <span key={i} className={i >= list.length - cross ? 'is-gone' : ''}>
          <Sprite name={s} size={3} />
        </span>
      ))}
    </div>
  )
}

/** A fraction bar of d equal parts with `shade` shaded. */
export function FBar({ d, shade = 0, colour = '#ff9a2e', w = 26, label, name, from = 0 }: { d: number; shade?: number; colour?: string; w?: number; label?: boolean; name?: string; from?: number }) {
  const W = 520
  const pw = W / d
  return (
    <div className="tv-fbar" style={{ width: `${w}em` }}>
      {name && <div className="tv-fbar-name">{withFracs(name)}</div>}
      <svg viewBox={`-3 -3 ${W + 6} ${label ? 92 : 66}`}>
        {[...Array(d)].map((_, i) => (
          <g key={i}>
            <rect x={i * pw} y={0} width={pw} height={60} fill={i >= from && i < from + shade ? colour : '#fff'} stroke={INK} strokeWidth={3} />
            {label && (
              <T x={i * pw + pw / 2} y={78} size={d > 8 ? 13 : 17}>
                1/{d}
              </T>
            )}
          </g>
        ))}
      </svg>
    </div>
  )
}

/** A circle cut into d equal parts with `shade` shaded. */
export function FCircle({ d, shade = 0, colour = '#ff9a2e', size = 1 }: { d: number; shade?: number; colour?: string; size?: number }) {
  const r = 70
  const pt = (a: number) => [80 + r * Math.sin(a), 80 - r * Math.cos(a)]
  return (
    <svg viewBox="0 0 160 160" style={{ width: `${9 * size}em` }}>
      {[...Array(d)].map((_, i) => {
        const a0 = (i / d) * Math.PI * 2
        const a1 = ((i + 1) / d) * Math.PI * 2
        const [x0, y0] = pt(a0)
        const [x1, y1] = pt(a1)
        return d === 1 ? (
          <circle key={i} cx={80} cy={80} r={r} fill={shade ? colour : '#fff'} stroke={INK} strokeWidth={3} />
        ) : (
          <path key={i} d={`M80,80 L${x0},${y0} A${r},${r} 0 0 1 ${x1},${y1} Z`} fill={i < shade ? colour : '#fff'} stroke={INK} strokeWidth={3} />
        )
      })}
    </svg>
  )
}

/** A grid of squares, w by h; shade a count or all; perim outlines the edge. */
export function Grid({ w, h, shade, unit, perim, size = 1, cells }: { w: number; h: number; shade?: number | 'all'; unit?: string; perim?: boolean; size?: number; cells?: [number, number][] }) {
  const u = 34
  const on = (x: number, y: number) => (cells ? cells.some(([a, b]) => a === x && b === y) : shade === 'all' ? true : y * w + x < (shade ?? 0))
  return (
    <svg viewBox={`-30 -30 ${w * u + (unit ? 110 : 60)} ${h * u + 60}`} style={{ width: `${Math.min(30, (w + (unit ? 3.2 : 1.8)) * 2 * size)}em` }}>
      {[...Array(w * h)].map((_, i) => {
        const x = i % w
        const y = Math.floor(i / w)
        return <rect key={i} x={x * u} y={y * u} width={u} height={u} fill={on(x, y) ? '#9fd0ff' : '#fff'} stroke="#8a93b0" strokeWidth={1.5} />
      })}
      {perim && <rect x={0} y={0} width={w * u} height={h * u} fill="none" stroke={RED} strokeWidth={5} />}
      {unit && (
        <>
          <T x={(w * u) / 2} y={h * u + 16} size={15}>
            {`${w} ${unit}`}
          </T>
          <T x={w * u + 16} y={(h * u) / 2} size={15} anchor="start">
            {`${h} ${unit}`}
          </T>
        </>
      )}
    </svg>
  )
}

/** A centimetre ruler with a strip laid along it from `start`. */
export function Ruler({ len = 15, obj, start = 0, label, colour = '#ff9a2e' }: { len?: number; obj?: number; start?: number; label?: string; colour?: string }) {
  const u = 36
  return (
    <svg viewBox={`-10 -50 ${len * u + 20} 130`} style={{ width: `${Math.min(34, len * 2.2)}em` }}>
      {obj !== undefined && (
        <g>
          <rect x={start * u} y={-40} width={obj * u} height={26} rx={6} fill={colour} stroke={INK} strokeWidth={2} />
          {label && (
            <T x={start * u + (obj * u) / 2} y={-27} size={14} fill={INK}>
              {label}
            </T>
          )}
          <line x1={start * u} y1={-14} x2={start * u} y2={10} stroke={RED} strokeDasharray="4 3" strokeWidth={2} />
          <line x1={(start + obj) * u} y1={-14} x2={(start + obj) * u} y2={10} stroke={RED} strokeDasharray="4 3" strokeWidth={2} />
        </g>
      )}
      <rect x={-6} y={0} width={len * u + 12} height={64} rx={4} fill="#fff3c4" stroke={INK} strokeWidth={2} />
      {[...Array(len * 2 + 1)].map((_, i) => (
        <line key={i} x1={(i * u) / 2} y1={0} x2={(i * u) / 2} y2={i % 2 ? 12 : 22} stroke={INK} strokeWidth={2} />
      ))}
      {[...Array(len + 1)].map((_, i) => (
        <T key={i} x={i * u} y={36} size={15}>
          {i}
        </T>
      ))}
      <T x={len * u - 10} y={54} size={11} anchor="end" fill={SOFT}>
        cm
      </T>
    </svg>
  )
}

/** A picture graph: one row per category, one picture per `per` things. */
export function PicGraph({ title, rows, icon, per = 1, unit = 'thing', hi }: { title: string; rows: [string, number][]; icon: SpriteName; per?: number; unit?: string; hi?: number }) {
  return (
    <div className="tv-pic">
      <div className="tv-pic-title">{title}</div>
      {rows.map(([label, n], i) => (
        <div key={i} className={`tv-pic-row ${i === hi ? 'is-hi' : ''}`}>
          <span className="tv-pic-label">{label}</span>
          <span className="tv-pic-icons">
            {[...Array(Math.round(n / per))].map((_, k) => (
              <Sprite key={k} name={icon} size={2} />
            ))}
          </span>
        </div>
      ))}
      <div className="tv-pic-key">
        Each <Sprite name={icon} size={1.3} /> stands for {per} {per === 1 ? unit : `${unit}s`}.
      </div>
    </div>
  )
}

/** A word or sentence card, e.g. a vocabulary word. */
export const Word = ({ children, colour = GREEN }: { children: ReactNode; colour?: string }) => (
  <span className="tv-word" style={{ borderColor: colour, color: colour }}>
    {children}
  </span>
)

/** A simple table. */
export function Table({ head, rows, hi }: { head: ReactNode[]; rows: ReactNode[][]; hi?: number }) {
  return (
    <table className="tv-table">
      <thead>
        <tr>
          {head.map((h, i) => (
            <th key={i}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i} className={i === hi ? 'is-hi' : ''}>
            {r.map((c, j) => (
              <td key={j}>{c}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

/**
 * Long division, set out as in the book: the quotient on top, the divisor to
 * the left of the bracket, and the working below. `q` and each line are
 * right-aligned to the dividend's columns, so '6 ' sits under the first digit
 * of 72; a line of '-' (with spaces) draws a rule under those columns.
 */
export function LDiv({ by, n, q = '', lines = [], size = 1, hi }: { by: number; n: string; q?: string; lines?: string[]; size?: number; hi?: number }) {
  const W = n.length
  const pad = (s: string) => s.padStart(W, ' ').slice(-W).split('')
  const byW = String(by).length * 0.68 + 0.5
  const cell = (ch: string, k: string, style: CSSProperties = {}, cls = '') => (
    <span key={k} className={`tv-c ${cls}`} style={style}>
      {ch === ' ' ? '' : ch}
    </span>
  )
  const hiCls = (j: number) => (hi !== undefined && j === hi ? 'is-hi' : '')
  return (
    <div className="tv-vert tv-ldiv" style={{ fontSize: `${2 * size}em`, gridTemplateColumns: `${byW}em repeat(${W}, 0.68em)` }}>
      {cell('', 'q0')}
      {pad(q).map((ch, j) => cell(ch, `q${j}`, {}, `tv-ans ${hiCls(j)}`))}
      <span className="tv-c" style={{ justifyContent: 'flex-end', paddingRight: '0.18em', borderRight: '0.12em solid currentColor', borderRadius: '0 0 0.3em 0' }}>
        {by}
      </span>
      {pad(n).map((ch, j) => cell(ch, `n${j}`, { borderTop: '0.12em solid currentColor' }, hiCls(j)))}
      {lines.map((l, i) => {
        const p = l.padStart(W, ' ').slice(-W)
        if (/^[ -]+$/.test(p) && p.includes('-')) {
          const a = p.indexOf('-')
          const b = p.lastIndexOf('-')
          return (
            <span key={`r${i}`} style={{ display: 'contents' }}>
              <span />
              {p.split('').map((_, j) => (j >= a && j <= b ? <span key={j} className="tv-rule" /> : <span key={j} />))}
            </span>
          )
        }
        return (
          <span key={`l${i}`} style={{ display: 'contents' }}>
            {cell('', `l${i}`)}
            {pad(l).map((ch, j) => cell(ch, `l${i}-${j}`))}
          </span>
        )
      })}
    </div>
  )
}
