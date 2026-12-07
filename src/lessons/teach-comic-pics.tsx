import type { ReactNode } from 'react'
import { Sprite, type SpriteName } from './pixel'
import { ModelSvg, fromLegacy, type ExtraBrace, type LegacyPart, type LegacyTotal } from './bar-model'

/**
 * Big-type pictures for the comic slides. The older pictures (NLine, BarModel,
 * BarGraph, TimeLine) draw small labels across a wide canvas, so in a comic
 * panel their numbers end up tiny. These draw on a compact canvas with large
 * labels, and label only what matters, so the numbers stay big when the panel
 * fits them in.
 */

const INK = '#1d2238'
const RED = '#e8423f'
const FONT = "'Segoe UI Variable Display', 'Segoe UI', system-ui, sans-serif"
const T = ({ x, y, size = 28, colour = INK, anchor = 'middle', weight = 800, children }: { x: number; y: number; size?: number; colour?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number; children: ReactNode }) => (
  <text x={x} y={y} fontSize={size} fontWeight={weight} fill={colour} textAnchor={anchor} fontFamily={FONT} dominantBaseline="middle">
    {children}
  </text>
)

/** 10000 → "10 000", as the textbook writes it. */
const num = (v: number) => (Math.abs(v) >= 10000 ? String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') : String(v))

/** Keeps labels apart: earlier ones in the list win when two would overlap. */
function spaced(xs: { x: number; w: number }[], gap = 8) {
  const kept: { x: number; w: number }[] = []
  return xs.map((a) => {
    const ok = kept.every((b) => Math.abs(a.x - b.x) >= (a.w + b.w) / 2 + gap)
    if (ok) kept.push(a)
    return ok
  })
}

export type Jump = { from: number; to: number; text?: string; colour?: string }
export type Mark = { v: number; text?: string; colour?: string }

/**
 * A number line with jumps drawn as hops. Only the ends, the jump ends and the
 * marks are numbered (or every multiple of `every`), in big type.
 */
export function NumLine({ from, to, step = 1, every, jumps = [], marks = [], labels }: { from: number; to: number; step?: number; every?: number; jumps?: Jump[]; marks?: Mark[]; labels?: number[] }) {
  const W = 520
  const P = 34
  const x = (v: number) => P + ((v - from) / (to - from)) * (W - 2 * P)
  const ticks = [...Array(Math.round((to - from) / step) + 1)].map((_, i) => from + i * step)
  const LY = 150
  const markAt = new Set(marks.map((m) => m.v))
  const wanted = labels ?? [
    ...marks.map((m) => m.v),
    ...jumps.flatMap((j) => [j.from, j.to]),
    ...(every ? ticks.filter((t) => t % every === 0) : ticks.length <= 7 ? ticks : []),
    from,
    to,
  ]
  const uniq = [...new Set(wanted)].filter((v) => v >= from && v <= to)
  const text = (v: number) => marks.find((m) => m.v === v)?.text ?? num(v)
  const show = spaced(uniq.map((v) => ({ x: x(v), w: text(v).length * 16 })))
  const big = Math.max(1, ...jumps.map((j) => Math.abs(x(j.to) - x(j.from))))
  return (
    <svg viewBox={`0 0 ${W} 200`} style={{ width: '26em' }} className="cm-numline">
      <line x1={P - 14} y1={LY} x2={W - P + 14} y2={LY} stroke={INK} strokeWidth={4} strokeLinecap="round" />
      {ticks.map((t) => (
        <line key={t} x1={x(t)} y1={LY - 10} x2={x(t)} y2={LY + 10} stroke={INK} strokeWidth={3} />
      ))}
      {jumps.map((j, i) => {
        const a = x(j.from)
        const b = x(j.to)
        const h = 26 + 70 * (Math.abs(b - a) / big)
        const c = j.colour ?? '#3d7be0'
        const dir = b > a ? 1 : -1
        return (
          <g key={i} className="cm-hop" style={{ animationDelay: `${0.2 + i * 0.25}s` }}>
            <path d={`M${a} ${LY - 6} Q ${(a + b) / 2} ${LY - 6 - 2 * h} ${b} ${LY - 6}`} fill="none" stroke={c} strokeWidth={4} strokeLinecap="round" />
            <path d={`M${b - dir * 12} ${LY - 20} L${b} ${LY - 6} L${b - dir * 2} ${LY - 24}`} fill="none" stroke={c} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
            {j.text && (
              <T x={(a + b) / 2} y={LY - 6 - h - 18} size={30} colour={c}>
                {j.text}
              </T>
            )}
          </g>
        )
      })}
      {uniq.map((v, i) => {
        if (!show[i]) return null
        const m = marks.find((k) => k.v === v)
        return (
          <g key={v}>
            {markAt.has(v) && <circle cx={x(v)} cy={LY} r={8} fill={m?.colour ?? RED} stroke={INK} strokeWidth={2} />}
            <T x={x(v)} y={LY + 34} size={28} colour={m?.colour ?? INK}>
              {text(v)}
            </T>
          </g>
        )
      })}
    </svg>
  )
}

export type BarPart = LegacyPart
/** A bar model for a comic panel, drawn as the books draw it. In a part, label is what is written (a value or a name) and v gives the size. */
export function BarBox({ rows, total, unit = '', braces }: { rows: { name?: string; parts: BarPart[] }[]; total?: LegacyTotal; unit?: string; braces?: ExtraBrace[] }) {
  const fmt = (v: number | string) => (typeof v !== 'number' ? v : unit === '$' ? `$${v}` : unit ? `${v} ${unit}` : String(v))
  const legacy = rows.map((r) => ({ name: r.name, parts: r.parts.map((p) => ({ ...p, v: p.label ?? fmt(p.v), label: p.inside, w: p.w ?? (typeof p.v === 'number' ? p.v : 1) })) }))
  return <ModelSvg spec={fromLegacy(legacy, total, '', braces)} width="26em" />
}

type Series = { name: string; colour: string; values: number[] }

/** A bar graph with big labels: a title, a scale, bars, and a key when there are two sets. focus marks one bar and reads it across to the scale. */
export function Chart({ title, cats, series, step, max: max0, horizontal, focus }: { title: string; cats: string[]; series: Series[]; step: number; max?: number; horizontal?: boolean; axis?: string; catAxis?: string; focus?: { cat: number; series?: number } }) {
  const W = 560
  const Hh = 420
  const top = series.length > 1 ? 96 : 64
  const max = max0 ?? Math.ceil(Math.max(...series.flatMap((s) => s.values)) / step) * step
  const L = horizontal ? 110 : 64
  const R = W - 24
  const B = horizontal ? Hh - 50 : Hh - 50
  const lines = [...Array(max / step + 1)].map((_, i) => i * step)
  const along = (v: number) => (horizontal ? L + (v / max) * (R - L) : B - (v / max) * (B - top))
  const slots = cats.length
  const band = ((horizontal ? B - top : R - L) / slots)
  const bw = (band * 0.62) / series.length
  return (
    <svg viewBox={`0 0 ${W} ${Hh}`} style={{ width: '26em' }} className="cm-chart-svg">
      <T x={W / 2} y={26} size={28} weight={900}>
        {title}
      </T>
      {series.length > 1 &&
        series.map((s, i) => (
          <g key={s.name}>
            <rect x={W / 2 - 150 + i * 160} y={50} width={24} height={24} fill={s.colour} stroke={INK} strokeWidth={2} />
            <T x={W / 2 - 118 + i * 160} y={63} size={24} anchor="start" weight={700}>
              {s.name}
            </T>
          </g>
        ))}
      {lines.map((v) => (
        <g key={v}>
          {horizontal ? (
            <>
              <line x1={along(v)} y1={top} x2={along(v)} y2={B} stroke="#d5d9e6" strokeWidth={2} />
              <T x={along(v)} y={B + 26} size={24}>
                {v}
              </T>
            </>
          ) : (
            <>
              <line x1={L} y1={along(v)} x2={R} y2={along(v)} stroke="#d5d9e6" strokeWidth={2} />
              <T x={L - 10} y={along(v)} size={24} anchor="end">
                {v}
              </T>
            </>
          )}
        </g>
      ))}
      {cats.map((c, ci) => {
        const mid = (horizontal ? top : L) + band * (ci + 0.5)
        return (
          <g key={c}>
            {series.map((s, si) => {
              const v = s.values[ci]
              const off = mid - (bw * series.length) / 2 + si * bw
              const on = focus && focus.cat === ci && (focus.series ?? 0) === si
              return horizontal ? (
                <rect key={si} x={L} y={off} width={along(v) - L} height={bw} fill={s.colour} stroke={INK} strokeWidth={on ? 5 : 2.5} className="cm-grow-x" style={{ animationDelay: `${ci * 0.12}s` }} />
              ) : (
                <rect key={si} x={off} y={along(v)} width={bw} height={B - along(v)} fill={s.colour} stroke={INK} strokeWidth={on ? 5 : 2.5} className="cm-grow-y" style={{ animationDelay: `${ci * 0.12}s` }} />
              )
            })}
            <T x={horizontal ? L - 10 : mid} y={horizontal ? mid : B + 26} size={24} anchor={horizontal ? 'end' : 'middle'}>
              {c}
            </T>
          </g>
        )
      })}
      {focus &&
        (() => {
          const s = series[focus.series ?? 0]
          const v = s.values[focus.cat]
          const mid = (horizontal ? top : L) + band * (focus.cat + 0.5)
          const off = mid - (bw * series.length) / 2 + (focus.series ?? 0) * bw
          return horizontal ? (
            <line x1={along(v)} y1={off} x2={along(v)} y2={B} stroke={RED} strokeWidth={3} strokeDasharray="8 6" />
          ) : (
            <line x1={L} y1={along(v)} x2={off} y2={along(v)} stroke={RED} strokeWidth={3} strokeDasharray="8 6" />
          )
        })()}
      <line x1={L} y1={top - 6} x2={L} y2={B} stroke={INK} strokeWidth={3} />
      <line x1={L} y1={B} x2={R} y2={B} stroke={INK} strokeWidth={3} />
    </svg>
  )
}

const clock24 = (t: number) => `${String(Math.floor(t / 60) % 24).padStart(2, '0')} ${String(t % 60).padStart(2, '0')}`
/** 12-hour time with a dot, as P1 and P2 write it: 3.05. */
const dotTime = (t: number) => `${Math.floor(t / 60) % 12 || 12}.${String(t % 60).padStart(2, '0')}`
const dur = (d: number) => (d < 60 ? `${d} min` : d % 60 ? `${Math.floor(d / 60)} h ${d % 60} min` : `${d / 60} h`)

/** A timeline in 24-hour time: the start, the whole hours between (merged), the end, with a hop and its duration for each part. */
export function TimeBar({ start, end, showEnd = true, showDur = true, dots }: { start: number; end: number; showEnd?: boolean; showDur?: boolean; dots?: boolean }) {
  const clock = dots ? dotTime : clock24
  const W = 520
  const P = 50
  const first = Math.ceil(start / 60) * 60
  const last = Math.floor(end / 60) * 60
  const pts = [start, ...(first > start && first < end ? [first] : []), ...(last > first && last < end ? [last] : []), end]
  const x = (t: number) => P + ((t - start) / (end - start)) * (W - 2 * P)
  const LY = 130
  const lab = pts.map((t, i) => (i === pts.length - 1 && !showEnd ? '?' : clock(t)))
  // Labels too close to the one before drop to a second row.
  let prev = -999
  let row = 0
  const rows = pts.map((t) => {
    row = x(t) - prev < 88 && row === 0 ? 1 : 0
    prev = x(t)
    return row
  })
  return (
    <svg viewBox={`0 0 ${W} 220`} style={{ width: '26em' }} className="cm-timebar">
      <line x1={P - 20} y1={LY} x2={W - P + 20} y2={LY} stroke={INK} strokeWidth={4} strokeLinecap="round" />
      {pts.map((t, i) => (
        <g key={t}>
          <line x1={x(t)} y1={LY - 12} x2={x(t)} y2={LY + 12} stroke={INK} strokeWidth={3} />
          <T x={x(t)} y={LY + 36 + rows[i] * 34} size={28} colour={i === pts.length - 1 && !showEnd ? RED : INK}>
            {lab[i]}
          </T>
        </g>
      ))}
      {showDur &&
        pts.slice(1).map((t, i) => {
          const a = x(pts[i])
          const b = x(t)
          const h = 30 + Math.min(40, (b - a) / 6)
          return (
            <g key={t} className="cm-hop" style={{ animationDelay: `${0.2 + i * 0.3}s` }}>
              <path d={`M${a} ${LY - 6} Q ${(a + b) / 2} ${LY - 6 - 2 * h} ${b} ${LY - 6}`} fill="none" stroke="#3d7be0" strokeWidth={4} />
              <T x={(a + b) / 2} y={LY - h - 22 - (b - a < 90 && i % 2 ? 30 : 0)} size={26} colour="#3d7be0">
                {dur(t - pts[i])}
              </T>
            </g>
          )
        })}
    </svg>
  )
}

/** A curved arrow going forward (left to right), over the top or under the bottom. */
const Hop = ({ under, colour, delay }: { under?: boolean; colour: string; delay: number }) => (
  <svg viewBox="0 0 80 30" className="cm-fs-hop" aria-hidden>
    <path d={under ? 'M8 4 Q40 34 70 6' : 'M8 26 Q40 -4 70 24'} fill="none" stroke={colour} strokeWidth={4} strokeLinecap="round" className="cm-fs-arc" style={{ animationDelay: `${delay}s` }} />
    <path d={under ? 'M60 6 L71 5 L67 16' : 'M60 24 L71 25 L67 14'} fill="none" stroke={colour} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" className="cm-fs-tip" style={{ animationDelay: `${delay + 0.45}s` }} />
  </svg>
)

/**
 * Working on whole numbers or decimals: each number in big type, and between
 * two numbers one curved forward arrow carrying the step. steps alternate
 * number and step: ['245', '×10', '2450', '×10', '24 500'].
 */
export function NumSteps({ steps }: { steps: string[] }) {
  return (
    <div className="cm-ns" style={{ gridTemplateColumns: `repeat(${steps.length}, auto)` }}>
      {steps.map((s, i) => {
        if (i % 2 === 0)
          return (
            <b key={i} className="cm-ns-num">
              {s}
            </b>
          )
        const colour = s.startsWith('÷') ? '#e8423f' : '#3d7be0'
        const delay = 0.3 + (i - 1) * 0.6
        const sign = s.slice(0, 1)
        return (
          <div key={i} className="cm-ns-step">
            <span className="cm-fs-op" style={{ color: colour, animationDelay: `${delay + 0.5}s` }}>
              <span className={sign === '÷' ? 'lx-div' : ''}>{sign}</span>
              {s.slice(1)}
            </span>
            <Hop colour={colour} delay={delay} />
            <i />
          </div>
        )
      })}
    </div>
  )
}

/**
 * Equivalent fractions worked the textbook way: each fraction numerator over
 * denominator, and between two fractions a curved forward arrow over the
 * numerators and another under the denominators, each carrying the step
 * (×3, ÷2). steps alternate fraction and step: ['1/2', '×3', '3/6'].
 */
export function FracSteps({ steps }: { steps: string[] }) {
  return (
    <div className="cm-fs" style={{ gridTemplateColumns: `repeat(${steps.length}, auto)` }}>
      {steps.map((s, i) => {
        if (i % 2 === 0) {
          const [n, d] = s.split('/')
          return (
            <div key={i} className="cm-fs-frac" style={{ gridColumn: i + 1 }}>
              <b>{n}</b>
              <i />
              <b>{d}</b>
            </div>
          )
        }
        const colour = s.startsWith('÷') ? '#e8423f' : '#3d7be0'
        const delay = 0.3 + (i - 1) * 0.6
        const sign = s.slice(0, 1)
        const by = s.slice(1)
        const Label = () => (
          <span className="cm-fs-op" style={{ color: colour, animationDelay: `${delay + 0.5}s` }}>
            <span className={sign === '÷' ? 'lx-div' : ''}>{sign}</span>
            {by}
          </span>
        )
        return (
          <div key={i} className="cm-fs-step" style={{ gridColumn: i + 1 }}>
            <Label />
            <Hop colour={colour} delay={delay} />
            <span className="cm-fs-eq">=</span>
            <Hop under colour={colour} delay={delay} />
            <Label />
          </div>
        )
      })}
    </div>
  )
}

/**
 * Two groups matched one to one: the top row over the bottom row, a line
 * joining each pair, and the things without a partner ringed.
 */
export function PairUp({ a, b, na, nb, size = 2.6 }: { a: SpriteName; b: SpriteName; na: number; nb: number; size?: number }) {
  const n = Math.max(na, nb)
  return (
    <div className="cm-pair" style={{ gridTemplateColumns: `repeat(${n}, ${size + 0.5}em)` }}>
      {[...Array(n)].map((_, i) => (
        <div key={i} className={`cm-pair-col ${i >= Math.min(na, nb) ? 'is-left' : ''}`} style={{ animationDelay: `${i * 0.12}s` }}>
          <span className="cm-pair-cell">{i < na && <Sprite name={a} size={size} />}</span>
          <i className="cm-pair-line">{i < Math.min(na, nb) ? '' : null}</i>
          <span className="cm-pair-cell">{i < nb && <Sprite name={b} size={size} />}</span>
        </div>
      ))}
    </div>
  )
}

/** A centimetre ruler in big type, with a strip laid along it from start. */
export function CmRuler({ len = 10, obj, start = 0, label, colour = '#ff9a2e' }: { len?: number; obj?: number; start?: number; label?: string; colour?: string }) {
  const u = 46
  const W = len * u + 40
  return (
    <svg viewBox={`-20 -64 ${W} 160`} className="cm-svg" style={{ width: `${W / 34}em` }}>
      {obj !== undefined && (
        <g>
          <rect x={start * u} y={-56} width={obj * u} height={38} rx={8} fill={colour} stroke={INK} strokeWidth={2.5} />
          {label && (
            <T x={start * u + (obj * u) / 2} y={-37} size={26}>
              {label}
            </T>
          )}
          <line x1={start * u} y1={-18} x2={start * u} y2={14} stroke={RED} strokeDasharray="5 4" strokeWidth={3} />
          <line x1={(start + obj) * u} y1={-18} x2={(start + obj) * u} y2={14} stroke={RED} strokeDasharray="5 4" strokeWidth={3} />
        </g>
      )}
      <rect x={-12} y={0} width={len * u + 24} height={84} rx={6} fill="#fff3c4" stroke={INK} strokeWidth={2.5} />
      {[...Array(len * 2 + 1)].map((_, i) => (
        <line key={i} x1={(i * u) / 2} y1={0} x2={(i * u) / 2} y2={i % 2 ? 14 : 26} stroke={INK} strokeWidth={2.5} />
      ))}
      {[...Array(len + 1)].map((_, i) => (
        <T key={i} x={i * u} y={48} size={26} colour={i === start || (obj !== undefined && i === start + obj) ? RED : INK}>
          {i}
        </T>
      ))}
      <T x={len * u} y={72} size={24} anchor="end" weight={700}>
        cm
      </T>
    </svg>
  )
}

/** Tally marks for n: bundles of five, the fifth line crossing the four. */
export function Tally({ n, size = 1 }: { n: number; size?: number }) {
  const groups = [...Array(Math.floor(n / 5)).fill(5), ...(n % 5 ? [n % 5] : [])] as number[]
  return (
    <svg viewBox={`0 0 ${Math.max(1, groups.length) * 70} 60`} style={{ width: `${Math.max(1, groups.length) * 3.4 * size}em` }}>
      {groups.map((g, gi) => (
        <g key={gi} transform={`translate(${gi * 70 + 8},5)`} stroke={INK} strokeWidth={4} strokeLinecap="round">
          {[...Array(Math.min(g, 4))].map((_, i) => (
            <line key={i} x1={i * 12} y1={0} x2={i * 12} y2={50} />
          ))}
          {g === 5 && <line x1={-6} y1={40} x2={44} y2={10} stroke={RED} />}
        </g>
      ))}
    </svg>
  )
}

/** A row of shapes or things in a repeating pattern, the next one a ? box. */
export function Pattern({ items, ask = 1 }: { items: ReactNode[]; ask?: number }) {
  return (
    <div className="cm-pattern">
      {items.map((it, i) => (
        <span key={i} className="cm-pattern-it" style={{ animationDelay: `${i * 0.1}s` }}>
          {it}
        </span>
      ))}
      {[...Array(ask)].map((_, i) => (
        <span key={`q${i}`} className="cm-pattern-ask">?</span>
      ))}
    </div>
  )
}

/** A balance: the heavier side goes down. tilt 1 puts the left side down, -1 the right, 0 level. */
export function Balance({ left, right, tilt = 0 }: { left: SpriteName; right: SpriteName; tilt?: -1 | 0 | 1 }) {
  const a = tilt * 12
  return (
    <div className="cm-balance">
      <svg viewBox="0 0 300 190" style={{ width: '15em' }}>
        <polygon points="150,180 128,70 172,70" fill="#c9cfe0" stroke={INK} strokeWidth={3} />
        <rect x={90} y={176} width={120} height={10} rx={4} fill="#8a93b0" />
        <g transform={`rotate(${-a} 150 66)`}>
          <line x1={30} y1={66} x2={270} y2={66} stroke={INK} strokeWidth={7} strokeLinecap="round" />
          <circle cx={150} cy={66} r={9} fill={RED} />
          {[30, 270].map((x) => (
            <g key={x} transform={`rotate(${a} ${x} 66)`}>
              <line x1={x} y1={66} x2={x - 26} y2={112} stroke={INK} strokeWidth={2.5} />
              <line x1={x} y1={66} x2={x + 26} y2={112} stroke={INK} strokeWidth={2.5} />
              <path d={`M${x - 42} 112 h84 a42 14 0 0 1 -84 0 z`} fill="#ffd166" stroke={INK} strokeWidth={3} />
            </g>
          ))}
        </g>
      </svg>
      <span className="cm-balance-it" style={{ left: 0, top: `${27 + tilt * 13}%` }}><Sprite name={left} size={3} /></span>
      <span className="cm-balance-it" style={{ right: 0, top: `${27 - tilt * 13}%` }}><Sprite name={right} size={3} /></span>
    </div>
  )
}

/** A measuring jug marked in litres, in big type, filled to l. */
export function LitreJug({ l, max = 5, colour = '#78c8ff', name }: { l: number; max?: number; colour?: string; name?: string }) {
  const H = 260
  const y = (v: number) => 30 + H - (v / max) * H
  return (
    <svg viewBox="0 0 230 340" style={{ width: '7.5em' }}>
      <rect x={30} y={y(l)} width={110} height={y(0) - y(l)} fill={colour} opacity={0.85} className="cm-grow-y" />
      <line x1={30} y1={y(l)} x2={140} y2={y(l)} stroke={RED} strokeWidth={3} strokeDasharray="6 4" />
      <path d={`M30 14 V${y(0)} H140 V14`} fill="none" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      {[...Array(max * 2 + 1)].map((_, i) => {
        const v = i / 2
        const big = i % 2 === 0
        return (
          <g key={i}>
            <line x1={140} y1={y(v)} x2={big ? 112 : 124} y2={y(v)} stroke={INK} strokeWidth={big ? 3 : 2} />
            {big && v > 0 && <T x={150} y={y(v)} size={28} anchor="start">{`${v} ℓ`}</T>}
          </g>
        )
      })}
      {name && <T x={85} y={330} size={26}>{name}</T>}
    </svg>
  )
}

/**
 * A line graph with big labels. focus is one point, read across to the scale
 * and down to its time, or a pair of points whose line is drawn thick in red.
 */
export function LineChart({ title, cats, values, step, min = 0, max, colour = '#3d7be0', focus }: { title: string; cats: string[]; values: number[]; step: number; min?: number; max: number; colour?: string; focus?: number | [number, number] }) {
  const W = 560
  const Hh = 420
  const top = 64
  const L = 64
  const R = W - 24
  const B = Hh - 50
  const lines = [...Array(Math.round((max - min) / step) + 1)].map((_, i) => min + i * step)
  const y = (v: number) => B - ((v - min) / (max - min)) * (B - top)
  const band = (R - L) / cats.length
  const x = (i: number) => L + band * (i + 0.5)
  const pts = values.map((v, i) => [x(i), y(v)] as const)
  const pair = Array.isArray(focus) ? focus : null
  const one = typeof focus === 'number' ? focus : null
  return (
    <svg viewBox={`0 0 ${W} ${Hh}`} style={{ width: '26em' }} className="cm-chart-svg">
      <T x={W / 2} y={26} size={28} weight={900}>
        {title}
      </T>
      {lines.map((v) => (
        <g key={v}>
          <line x1={L} y1={y(v)} x2={R} y2={y(v)} stroke="#d5d9e6" strokeWidth={2} />
          <T x={L - 10} y={y(v)} size={28} anchor="end">
            {v}
          </T>
        </g>
      ))}
      {cats.map((c, i) => (
        <T key={c} x={x(i)} y={B + 28} size={27} weight={one === i || pair?.includes(i) ? 900 : 700} colour={one === i || pair?.includes(i) ? RED : INK}>
          {c}
        </T>
      ))}
      {one !== null && (
        <g className="cm-fs-tip" style={{ animationDelay: '0.6s' }}>
          <line x1={pts[one][0]} y1={B} x2={pts[one][0]} y2={pts[one][1]} stroke={RED} strokeWidth={3} strokeDasharray="8 6" />
          <line x1={L} y1={pts[one][1]} x2={pts[one][0]} y2={pts[one][1]} stroke={RED} strokeWidth={3} strokeDasharray="8 6" />
        </g>
      )}
      <polyline points={pts.map((p) => p.join(',')).join(' ')} fill="none" stroke={colour} strokeWidth={5} strokeLinejoin="round" />
      {pair && <line x1={pts[pair[0]][0]} y1={pts[pair[0]][1]} x2={pts[pair[1]][0]} y2={pts[pair[1]][1]} stroke={RED} strokeWidth={9} strokeLinecap="round" />}
      {pts.map((p, i) => (
        <circle key={i} cx={p[0]} cy={p[1]} r={one === i ? 11 : 8} fill={one === i || pair?.includes(i) ? RED : '#fff'} stroke={one === i || pair?.includes(i) ? RED : colour} strokeWidth={4} />
      ))}
      <line x1={L} y1={top - 6} x2={L} y2={B} stroke={INK} strokeWidth={3} />
      <line x1={L} y1={B} x2={R} y2={B} stroke={INK} strokeWidth={3} />
    </svg>
  )
}

/**
 * A protractor with big numbers every 30°: the inner scale (red) counts from
 * the right-hand arm, the outer (blue) from the left. show picks the step:
 * the centre on the vertex, the base line on an arm, reading the inner scale,
 * or misreading the outer one. arm = false draws only a dot to join up to.
 */
export function Protractor({ deg, show, arm = true }: { deg: number; show?: 'centre' | 'base' | 'read' | 'outer'; arm?: boolean }) {
  const W = 560
  const cx = 280
  const cy = 300
  const at = (t: number, r: number) => [cx + r * Math.cos((t * Math.PI) / 180), cy - r * Math.sin((t * Math.PI) / 180)] as const
  const BLUE = '#3d7be0'
  const R0 = 250
  const [ax, ay] = at(deg, 270)
  const [dx, dy] = at(deg, R0 - 8)
  return (
    <svg viewBox={`0 0 ${W} 340`} style={{ width: '26em' }} className="cm-chart-svg">
      <path d={`M${cx - R0} ${cy} A${R0} ${R0} 0 0 1 ${cx + R0} ${cy} Z`} fill="#e8f1ff" stroke={BLUE} strokeWidth={4} />
      <path d={`M${cx - 95} ${cy} A95 95 0 0 1 ${cx + 95} ${cy}`} fill="none" stroke={BLUE} strokeWidth={2.5} />
      {[...Array(19)].map((_, i) => {
        const t = i * 10
        const [x1, y1] = at(t, R0)
        const [x2, y2] = at(t, t % 30 ? R0 - 16 : R0 - 26)
        return <line key={t} x1={x1} y1={y1} x2={x2} y2={y2} stroke={BLUE} strokeWidth={t % 30 ? 2.5 : 4} />
      })}
      {[0, 30, 60, 90, 120, 150, 180].map((t) => {
        const [x1, y1] = at(t, 150)
        const [x2, y2] = at(t, 205)
        const lift = t === 0 || t === 180 ? -18 : 0
        return (
          <g key={t}>
            <T x={x1} y={y1 + lift} size={30} colour={RED}>
              {t}
            </T>
            <T x={x2} y={y2 + lift} size={30} colour={BLUE}>
              {180 - t}
            </T>
          </g>
        )
      })}
      <line x1={cx} y1={cy} x2={cx + 275} y2={cy} stroke={show === 'base' ? '#ff9a2e' : INK} strokeWidth={show === 'base' ? 10 : 5} strokeLinecap="round" />
      {arm ? <line x1={cx} y1={cy} x2={ax} y2={ay} stroke={INK} strokeWidth={5} strokeLinecap="round" /> : show === 'read' && <circle cx={dx} cy={dy} r={10} fill={RED} stroke={INK} strokeWidth={2} />}
      {show === 'read' && arm && <path d={`M${cx + 60} ${cy} A60 60 0 0 0 ${at(deg, 60)[0]} ${at(deg, 60)[1]}`} fill="none" stroke={RED} strokeWidth={5} />}
      {(show === 'read' || show === 'outer') && <line x1={at(deg, R0 - 34)[0]} y1={at(deg, R0 - 34)[1]} x2={at(deg, R0 + 6)[0]} y2={at(deg, R0 + 6)[1]} stroke={show === 'read' ? RED : BLUE} strokeWidth={8} strokeLinecap="round" className="cm-fs-tip" style={{ animationDelay: '0.5s' }} />}
      {(show === 'read' || show === 'outer') && (
        <T x={at(deg / 2, 80)[0] + 14} y={at(deg / 2, 80)[1] - 4} size={30} weight={900} colour={show === 'read' ? RED : BLUE}>
          {show === 'read' ? deg : 180 - deg}°
        </T>
      )}
      {show === 'centre' && <circle cx={cx} cy={cy} r={22} fill="none" stroke={RED} strokeWidth={5} className="cm-fs-tip" style={{ animationDelay: '0.4s' }} />}
      <circle cx={cx} cy={cy} r={8} fill={INK} />
    </svg>
  )
}

/** A fraction drawn numerator over denominator inside an svg. */
const SvgFrac = ({ x, y, n, d, size = 26, colour = INK }: { x: number; y: number; n: number; d: number; size?: number; colour?: string }) => (
  <g>
    <T x={x} y={y - size * 0.62} size={size} colour={colour}>
      {n}
    </T>
    <line x1={x - size * 0.55} y1={y} x2={x + size * 0.55} y2={y} stroke={colour} strokeWidth={3} strokeLinecap="round" />
    <T x={x} y={y + size * 0.66} size={size} colour={colour}>
      {d}
    </T>
  </g>
)

const PIE_COLOURS = ['#3f81e8', '#ff9a2e', '#4fc35a', '#ffd23f', '#ff8cb6']
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a)

/**
 * A pie chart with big labels, starting at the top and going clockwise. Each
 * sector shows its name and, as asked, its fraction (stacked), value or
 * percentage. hi pulls one sector out.
 */
export function Pie({ slices, show = 'name', hi }: { slices: { name: string; v: number; colour?: string }[]; show?: 'name' | 'frac' | 'value' | 'pct'; hi?: number }) {
  const S = 380
  const c = S / 2
  const R = 178
  const total = slices.reduce((s, x) => s + x.v, 0)
  const pt = (t: number, r: number) => [c + r * Math.sin(t * 2 * Math.PI), c - r * Math.cos(t * 2 * Math.PI)] as const
  let acc = 0
  return (
    <svg viewBox={`0 0 ${S} ${S}`} style={{ width: '18em' }} className="cm-chart-svg">
      {slices.map((s, i) => {
        const a = acc / total
        acc += s.v
        const b = acc / total
        const m = (a + b) / 2
        const off = hi === i ? 14 : 0
        const [ox, oy] = [Math.sin(m * 2 * Math.PI) * off, -Math.cos(m * 2 * Math.PI) * off]
        const [x1, y1] = pt(a, R)
        const [x2, y2] = pt(b, R)
        const [lx, ly] = pt(m, R * 0.6)
        const g = gcd(s.v, total)
        return (
          <g key={s.name} transform={`translate(${ox} ${oy})`}>
            <path d={`M${c} ${c} L${x1} ${y1} A${R} ${R} 0 ${b - a > 0.5 ? 1 : 0} 1 ${x2} ${y2} Z`} fill={s.colour ?? PIE_COLOURS[i % PIE_COLOURS.length]} stroke={INK} strokeWidth={hi === i ? 5 : 3} />
            {show === 'frac' ? (
              <SvgFrac x={lx} y={ly} n={s.v / g} d={total / g} size={34} />
            ) : (
              <>
                <T x={lx} y={show === 'name' ? ly : ly - 20} size={32}>
                  {s.name}
                </T>
                {show !== 'name' && (
                  <T x={lx} y={ly + 20} size={34} weight={900}>
                    {show === 'pct' ? `${Math.round((s.v / total) * 100)}%` : num(s.v)}
                  </T>
                )}
              </>
            )}
          </g>
        )
      })}
    </svg>
  )
}

/**
 * Dividing fractions on a strip. The amount a is shaded over whole boxes.
 * With piece, the amount is cut into pieces of that size, numbered in big
 * type, and a part piece left over shows what fraction of a piece it is. With
 * share, it is cut into that many equal shares and one share is marked with
 * its size.
 */
export function DivStrip({ a, piece, share }: { a: [number, number]; piece?: [number, number]; share?: number }) {
  const W = 560
  const L = 12
  const R = W - 12
  const av = a[0] / a[1]
  const wholes = Math.max(1, Math.ceil(av - 1e-9))
  const u = (R - L) / wholes
  const x = (v: number) => L + v * u
  const Y = 70
  const H = 70
  const cuts: number[] = []
  let k = 0
  let rest: [number, number] | null = null
  if (piece) {
    const top = a[0] * piece[1]
    const bot = a[1] * piece[0]
    k = Math.floor(top / bot)
    for (let i = 1; i <= k; i++) cuts.push((i * piece[0]) / piece[1])
    const rn = top - k * bot
    if (rn) {
      const g = gcd(rn, bot)
      rest = [rn / g, bot / g]
    }
  }
  if (share) for (let i = 1; i < share; i++) cuts.push((av * i) / share)
  const fine = piece ? piece[1] : a[1]
  const one = share ? (() => { const g = gcd(a[0], a[1] * share); return [a[0] / g, (a[1] * share) / g] as [number, number] })() : null
  return (
    <svg viewBox={`0 0 ${W} ${share ? 230 : 170}`} style={{ width: '26em' }} className="cm-chart-svg">
      <rect x={x(0)} y={Y} width={x(av) - x(0)} height={H} fill="#ffc98a" />
      {share && <rect x={x(0)} y={Y} width={x(av / share) - x(0)} height={H} fill="#ff9a2e" />}
      {[...Array(wholes * fine)].map((_, i) => (i % fine ? <line key={i} x1={x(i / fine)} y1={Y} x2={x(i / fine)} y2={Y + H} stroke={INK} strokeOpacity={0.25} strokeWidth={2} /> : null))}
      {cuts.map((c, i) => (
        <line key={`c${i}`} x1={x(c)} y1={Y - 10} x2={x(c)} y2={Y + H + 10} stroke={RED} strokeWidth={5} strokeLinecap="round" />
      ))}
      {[...Array(wholes)].map((_, i) => (
        <rect key={`w${i}`} x={x(i)} y={Y} width={u} height={H} fill="none" stroke={INK} strokeWidth={4} />
      ))}
      {piece &&
        [...Array(k)].map((_, i) => (
          <T key={`n${i}`} x={x(((i + 0.5) * piece[0]) / piece[1])} y={Y - 30} size={30} weight={900} colour={RED}>
            {i + 1}
          </T>
        ))}
      {piece && rest && <SvgFrac x={x((k * piece[0]) / piece[1] + (av - (k * piece[0]) / piece[1]) / 2)} y={Y + H / 2} n={rest[0]} d={rest[1]} size={24} colour={RED} />}
      {one && <SvgFrac x={x(av / share! / 2)} y={Y + H + 60} n={one[0]} d={one[1]} size={30} colour={RED} />}
    </svg>
  )
}
