import type { ReactNode } from 'react'
import { md } from '../teach'

/**
 * Figure kit for Additional V1 questions: grids, pie charts, cut ropes,
 * bar and line charts, scales. Each draws a clean SVG that fills the
 * question's figure box. Geometry uses the shared Fig from p5g.
 */

const INK = '#22263a'
const SHADE = '#9db4d9'
export const TONES = ['#ffb36b', '#7fbff5', '#9be38a', '#ffd23f', '#ff9fc4', '#c9a6ff', '#7fe3d4']

const svgStyle = { fontFamily: 'var(--lx-clean)' }

/** A rectangle of squares, some shaded. `on` lists cell numbers (row by row from 0) or decides per cell. */
export function Grid({ c, r, on, cell = 30, fill = SHADE }: { c: number; r: number; on: number[] | ((i: number, j: number) => boolean); cell?: number; fill?: string }) {
  const lit = (i: number, j: number) => (typeof on === 'function' ? on(i, j) : on.includes(i * c + j))
  return (
    <svg className="avf" viewBox={`-4 -4 ${c * cell + 8} ${r * cell + 8}`} style={{ maxWidth: `${c * 2.2}em` }}>
      {Array.from({ length: r }, (_, i) =>
        Array.from({ length: c }, (_, j) => <rect key={`${i}-${j}`} x={j * cell} y={i * cell} width={cell} height={cell} fill={lit(i, j) ? fill : '#fff'} stroke={INK} strokeWidth="1.6" />)
      )}
      <rect x="0" y="0" width={c * cell} height={r * cell} fill="none" stroke={INK} strokeWidth="2.6" />
    </svg>
  )
}

export type PieSlice = { v: number; name: string; show?: string; tone?: number }

/** A pie chart starting at 12 o'clock, clockwise. `rights` puts a right-angle mark in those slices. */
export function Pie({ slices, title, rights = [], size = 15 }: { slices: PieSlice[]; title?: string; rights?: number[]; size?: number }) {
  const total = slices.reduce((s, x) => s + x.v, 0)
  const R = 110
  const P = (a: number, r: number): [number, number] => [Math.sin((a * Math.PI) / 180) * r, -Math.cos((a * Math.PI) / 180) * r]
  let acc = 0
  const arcs = slices.map((s) => {
    const a0 = (acc / total) * 360
    acc += s.v
    return { ...s, a0, a1: (acc / total) * 360 }
  })
  return (
    <svg className="avf" viewBox={`-215 ${title ? -162 : -140} 430 ${title ? 302 : 280}`} style={{ ...svgStyle, maxWidth: `${size * 1.5}em` }}>
      {title && (
        <text x="0" y="-136" textAnchor="middle" fontSize="16" fontWeight="800" fill={INK}>
          {title}
        </text>
      )}
      {arcs.map((s, i) => {
        const [x0, y0] = P(s.a0, R)
        const [x1, y1] = P(s.a1, R)
        const big = s.a1 - s.a0 > 180 ? 1 : 0
        return <path key={i} d={`M0 0L${x0} ${y0}A${R} ${R} 0 ${big} 1 ${x1} ${y1}Z`} fill={TONES[s.tone ?? i % TONES.length]} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      })}
      {rights.map((i) => {
        const s = arcs[i]
        const q = 14
        const [ax, ay] = P(s.a0, q)
        const [bx, by] = P(s.a1, q)
        return <path key={`r${i}`} d={`M${ax} ${ay}L${ax + bx} ${ay + by}L${bx} ${by}`} fill="none" stroke={INK} strokeWidth="2" />
      })}
      {arcs.map((s, i) => {
        const mid = (s.a0 + s.a1) / 2
        const narrow = s.a1 - s.a0 < 62
        if (narrow) {
          // a thin slice: the label sits outside with a leader line
          const [ex, ey] = P(mid, R * 0.82)
          const [lx, ly] = P(mid, R * 1.12)
          const right = lx >= 0
          return (
            <g key={`t${i}`} fill={INK} textAnchor={right ? 'start' : 'end'}>
              <path d={`M${ex} ${ey}L${lx} ${ly}h${right ? 8 : -8}`} fill="none" stroke={INK} strokeWidth="1.5" />
              <text x={lx + (right ? 11 : -11)} y={s.show ? ly - 3 : ly + 5} fontSize="14" fontWeight="800">
                {s.name}
              </text>
              {s.show && <SvgFracText x={lx + (right ? 11 : -11)} y={ly + 15} text={s.show} size={13.5} anchor={right ? 'start' : 'end'} />}
            </g>
          )
        }
        const [x, y] = P(mid, R * 0.56)
        return (
          <g key={`t${i}`} textAnchor="middle" fill={INK}>
            <text x={x} y={s.show ? y - 4 : y + 5} fontSize="15" fontWeight="800">
              {s.name}
            </text>
            {s.show && <SvgFracText x={x} y={y + 15} text={s.show} size={14.5} />}
          </g>
        )
      })}
    </svg>
  )
}

/** Text in an SVG with a/b set as a small stacked fraction. */
export function SvgFracText({ x, y, text, size = 14, weight = 700, anchor = 'middle', fill = INK }: { x: number; y: number; text: string; size?: number; weight?: number; anchor?: 'start' | 'middle' | 'end'; fill?: string }) {
  const m = /^(.*?)(\d+)\/(\d+)(.*)$/.exec(text)
  if (!m) {
    return (
      <text x={x} y={y} fontSize={size} fontWeight={weight} textAnchor={anchor} fill={fill}>
        {text}
      </text>
    )
  }
  const [, pre, n, d, post] = m
  const fw = Math.max(n.length, d.length) * size * 0.62
  const pw = pre.length * size * 0.55
  const qw = post.length * size * 0.55
  const total = pw + fw + qw
  const x0 = anchor === 'middle' ? x - total / 2 : anchor === 'end' ? x - total : x
  return (
    <g fill={fill} fontWeight={weight}>
      {pre && (
        <text x={x0} y={y} fontSize={size} textAnchor="start">
          {pre}
        </text>
      )}
      <text x={x0 + pw + fw / 2} y={y - size * 0.45} fontSize={size * 0.82} textAnchor="middle">
        {n}
      </text>
      <line x1={x0 + pw} x2={x0 + pw + fw} y1={y - size * 0.3} y2={y - size * 0.3} stroke={fill} strokeWidth={size * 0.09} />
      <text x={x0 + pw + fw / 2} y={y + size * 0.55} fontSize={size * 0.82} textAnchor="middle">
        {d}
      </text>
      {post && (
        <text x={x0 + pw + fw} y={y} fontSize={size} textAnchor="start">
          {post}
        </text>
      )}
    </g>
  )
}

/** A rope or strip cut into equal pieces, with its whole length above. */
export function Rope({ pieces, label, piece = '?', tone = 1 }: { pieces: number; label: string; piece?: string; tone?: number }) {
  const W = 520
  const w = W / pieces
  return (
    <svg className="avf" viewBox={`-10 -40 ${W + 20} 110`} style={{ ...svgStyle, maxWidth: '24em' }}>
      <path d={`M0 -8 v-8 H${W} v8`} fill="none" stroke={INK} strokeWidth="2" />
      <text x={W / 2} y="-22" textAnchor="middle" fontSize="18" fontWeight="800" fill={INK}>
        {label}
      </text>
      {Array.from({ length: pieces }, (_, i) => (
        <rect key={i} x={i * w + 3} y="4" width={w - 6} height="22" rx="10" fill={TONES[tone]} stroke={INK} strokeWidth="2" />
      ))}
      <text x={w / 2} y="54" textAnchor="middle" fontSize="16" fontWeight="800" fill={INK}>
        {piece}
      </text>
    </svg>
  )
}

/** A simple table, as on a question paper. */
export function TableFig({ title, rows }: { title?: string; rows: ReactNode[][] }) {
  return (
    <div className="avf-table">
      {title && <p>{title}</p>}
      <table>
        <thead>
          <tr>
            {rows[0].map((c, i) => (
              <th key={i}>{typeof c === 'string' ? md(c) : c}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.slice(1).map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => (
                <td key={j}>{typeof c === 'string' ? md(c) : c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** A bar graph with a value axis. Bars may be vertical (default) or horizontal. */
export function BarG({ title, cats, values, values2, legend, step, max, axis, catAxis, horizontal, tone = 1, show }: { title?: string; cats: string[]; values: number[]; values2?: number[]; legend?: [string, string]; step: number; max?: number; axis?: string; catAxis?: string; horizontal?: boolean; tone?: number; show?: boolean }) {
  const top = max ?? Math.ceil(Math.max(...values, ...(values2 ?? [])) / step) * step
  const two = !!values2
  const HATCH = 'url(#avf-hatch)'
  const hatchDef = two && <defs><pattern id="avf-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="#fff" /><line x1="0" y1="0" x2="0" y2="6" stroke={INK} strokeWidth="1.2" /></pattern></defs>
  const key = (x0: number, y0: number) => legend && <g>{legend.map((t, i) => <g key={t}><rect x={x0} y={y0 + i * 20} width="13" height="13" fill={i ? HATCH : TONES[tone]} stroke={INK} strokeWidth="1.4" /><text x={x0 + 19} y={y0 + i * 20 + 11} fontSize="12.5" fontWeight="700" fill={INK}>{t}</text></g>)}</g>
  const ticks = Math.round(top / step)
  if (horizontal) {
    const W = 300
    const rowH = two ? 52 : 46
    const H = cats.length * rowH
    const x = (v: number) => (v / top) * W
    return (
      <svg className="avf" viewBox={`-110 ${title ? -40 : -14} ${W + 140} ${H + (title ? 92 : 66) + (legend ? 46 : 0)}`} style={{ ...svgStyle, maxWidth: '26em' }}>
        {hatchDef}
        {title && <text x={W / 2} y="-18" textAnchor="middle" fontSize="16" fontWeight="800" fill={INK}>{title}</text>}
        {Array.from({ length: ticks + 1 }, (_, i) => (
          <g key={i}>
            <line x1={x(i * step)} x2={x(i * step)} y1="0" y2={H} stroke="#cfd6e4" strokeWidth="1" />
            <text x={x(i * step)} y={H + 18} textAnchor="middle" fontSize="13" fontWeight="700" fill={INK}>{i * step}</text>
          </g>
        ))}
        {cats.map((c, i) => (
          <g key={c}>
            <text x="-8" y={i * rowH + rowH / 2 + 5} textAnchor="end" fontSize="14" fontWeight="700" fill={INK}>{c}</text>
            {two ? <>
              {values[i] > 0 && <rect x="0" y={i * rowH + 5} width={x(values[i])} height={(rowH - 10) / 2} fill={TONES[tone]} stroke={INK} strokeWidth="1.6" />}
              {values2![i] > 0 && <rect x="0" y={i * rowH + 5 + (rowH - 10) / 2} width={x(values2![i])} height={(rowH - 10) / 2} fill={HATCH} stroke={INK} strokeWidth="1.6" />}
            </> : values[i] > 0 && <rect x="0" y={i * rowH + 7} width={x(values[i])} height={rowH - 14} fill={TONES[tone]} stroke={INK} strokeWidth="1.8" />}
          </g>
        ))}
        <path d={`M0 0V${H}H${W + 6}`} fill="none" stroke={INK} strokeWidth="2.2" />
        {axis && <text x={W / 2} y={H + 40} textAnchor="middle" fontSize="13" fontWeight="700" fill={INK}>{axis}</text>}
        {catAxis && <text transform={`translate(-96 ${H / 2}) rotate(-90)`} textAnchor="middle" fontSize="12.5" fontWeight="700" fill={INK}>{catAxis}</text>}
        {key(W - 70, H + 52)}
      </svg>
    )
  }
  const H = 220
  const colW = Math.min(cats.some((c) => c.length > 8) ? 92 : 76, 400 / cats.length)
  const W = colW * cats.length
  const y = (v: number) => H - (v / top) * H
  return (
    <svg className="avf" viewBox={`-62 ${title ? -40 : -16} ${W + 80} ${H + (title ? 100 : 76) + (legend ? 46 : 0)}`} style={{ ...svgStyle, maxWidth: '24em' }}>
      {hatchDef}
      {title && <text x={W / 2} y="-18" textAnchor="middle" fontSize="16" fontWeight="800" fill={INK}>{title}</text>}
      {Array.from({ length: ticks + 1 }, (_, i) => (
        <g key={i}>
          <line x1="0" x2={W} y1={y(i * step)} y2={y(i * step)} stroke="#cfd6e4" strokeWidth="1" />
          <text x="-8" y={y(i * step) + 4} textAnchor="end" fontSize="12" fontWeight="700" fill={INK}>{i * step}</text>
        </g>
      ))}
      {cats.map((c, i) => (
        <g key={c}>
          {two ? <>
            {values[i] > 0 && <rect x={i * colW + colW * 0.14} y={y(values[i])} width={colW * 0.36} height={H - y(values[i])} fill={TONES[tone]} stroke={INK} strokeWidth="1.6" />}
            {values2![i] > 0 && <rect x={i * colW + colW * 0.5} y={y(values2![i])} width={colW * 0.36} height={H - y(values2![i])} fill={HATCH} stroke={INK} strokeWidth="1.6" />}
          </> : values[i] > 0 && <rect x={i * colW + colW * 0.18} y={y(values[i])} width={colW * 0.64} height={H - y(values[i])} fill={TONES[tone]} stroke={INK} strokeWidth="1.8" />}
          <text x={i * colW + colW / 2} y={H + 18} textAnchor="middle" fontSize="12.5" fontWeight="700" fill={INK}>{c}</text>
          {show && <text x={i * colW + colW / 2} y={y(values[i]) - 6} textAnchor="middle" fontSize="12.5" fontWeight="800" fill={INK}>{values[i]}</text>}
        </g>
      ))}
      <path d={`M0 0V${H}H${W + 6}`} fill="none" stroke={INK} strokeWidth="2.2" />
      {axis && <text transform={`translate(-46 ${H / 2}) rotate(-90)`} textAnchor="middle" fontSize="12.5" fontWeight="700" fill={INK}>{axis}</text>}
      {catAxis && <text x={W / 2} y={H + 42} textAnchor="middle" fontSize="13" fontWeight="700" fill={INK}>{catAxis}</text>}
      {key(W - 70, H + 56)}
    </svg>
  )
}

/** A line graph: points joined by straight lines on a grid. */
export function LineG({ title, cats, values, step, max, axis, catAxis, show }: { title?: string; cats: string[]; values: number[]; step: number; max?: number; axis?: string; catAxis?: string; show?: boolean }) {
  const top = max ?? Math.ceil(Math.max(...values) / step) * step
  const ticks = Math.round(top / step)
  const H = 220
  const colW = Math.min(60, 420 / (cats.length - 1 || 1))
  const W = colW * (cats.length - 1)
  const y = (v: number) => H - (v / top) * H
  const x = (i: number) => i * colW
  return (
    <svg className="avf" viewBox={`-62 ${title ? -40 : -16} ${W + 90} ${H + (title ? 100 : 76)}`} style={{ ...svgStyle, maxWidth: '26em' }}>
      {title && <text x={W / 2} y="-18" textAnchor="middle" fontSize="16" fontWeight="800" fill={INK}>{title}</text>}
      {Array.from({ length: ticks + 1 }, (_, i) => (
        <g key={i}>
          <line x1="0" x2={W} y1={y(i * step)} y2={y(i * step)} stroke="#cfd6e4" strokeWidth="1" />
          <text x="-8" y={y(i * step) + 4} textAnchor="end" fontSize="12" fontWeight="700" fill={INK}>{i * step}</text>
        </g>
      ))}
      {cats.map((c, i) => (
        <g key={i}>
          <line x1={x(i)} x2={x(i)} y1="0" y2={H} stroke="#cfd6e4" strokeWidth="1" />
          <text x={x(i)} y={H + 18} textAnchor="middle" fontSize="11.5" fontWeight="700" fill={INK}>{c}</text>
        </g>
      ))}
      <polyline points={values.map((v, i) => `${x(i)},${y(v)}`).join(' ')} fill="none" stroke="#3f81e8" strokeWidth="3" strokeLinejoin="round" />
      {values.map((v, i) => <circle key={i} cx={x(i)} cy={y(v)} r="4.5" fill="#3f81e8" stroke={INK} strokeWidth="1.5" />)}
      {show && values.map((v, i) => <text key={i} x={x(i)} y={y(v) - 10} textAnchor="middle" fontSize="12" fontWeight="800" fill={INK} stroke="#fff" strokeWidth="3" paintOrder="stroke">{v}</text>)}
      <path d={`M0 0V${H}H${W + 6}`} fill="none" stroke={INK} strokeWidth="2.2" />
      {axis && <text transform={`translate(-46 ${H / 2}) rotate(-90)`} textAnchor="middle" fontSize="12.5" fontWeight="700" fill={INK}>{axis}</text>}
      {catAxis && <text x={W / 2} y={H + 42} textAnchor="middle" fontSize="13" fontWeight="700" fill={INK}>{catAxis}</text>}
      {key(W - 70, H + 56)}
    </svg>
  )
}

// ---------------------------------------------------------------------------
// Geometry helpers for p5g figures
// ---------------------------------------------------------------------------

export type Pt = [number, number]

/** The foot of the perpendicular from p onto the line through a and b. */
export function foot(a: Pt, b: Pt, p: Pt): Pt {
  const dx = b[0] - a[0]
  const dy = b[1] - a[1]
  const t = ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy)
  return [a[0] + t * dx, a[1] + t * dy]
}

/** Where the lines ab and cd cross. */
export function cross(a: Pt, b: Pt, c: Pt, d: Pt): Pt {
  const d1x = b[0] - a[0], d1y = b[1] - a[1], d2x = d[0] - c[0], d2y = d[1] - c[1]
  const den = d1x * d2y - d1y * d2x
  const t = ((c[0] - a[0]) * d2y - (c[1] - a[1]) * d2x) / den
  return [a[0] + t * d1x, a[1] + t * d1y]
}

/** A point part of the way from a to b. */
export const along = (a: Pt, b: Pt, t: number): Pt => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]

/** The point r units from c in the direction deg (anticlockwise from east, as in maths; the figure's y goes down). */
export const rayPt = (c: Pt, deg: number, r: number): Pt => [c[0] + r * Math.cos((deg * Math.PI) / 180), c[1] - r * Math.sin((deg * Math.PI) / 180)]

/** The point where line ab crosses line cd. */
export const xingPt = (a: Pt, b: Pt, c: Pt, d: Pt): Pt => {
  const den = (a[0] - b[0]) * (c[1] - d[1]) - (a[1] - b[1]) * (c[0] - d[0])
  const t = ((a[0] - c[0]) * (c[1] - d[1]) - (a[1] - c[1]) * (c[0] - d[0])) / den
  return [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]
}
