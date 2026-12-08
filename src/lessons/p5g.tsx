import { useRef, useState, type PointerEvent, type ReactNode } from 'react'
import './p5.css'
import { Act, Btn, useSlide } from './kit'
import { sfx } from './sfx'
import { taskPages } from './teach-scaffold'
import { ActMore } from './act-more'

/**
 * Primary 5 geometry: one figure-drawer (`Fig`) that every triangle, angle,
 * composite figure and four-sided figure in the decks is drawn with — sides,
 * dashed heights, right-angle squares, equal-side ticks, parallel arrows,
 * angle arcs and measurements — plus the hands-on labs: slide a triangle's
 * apex, drag a triangle into every type, turn rays on a straight line or at a
 * point, bend a parallelogram, and build cuboids out of unit cubes.
 */

const INK = '#1d2238'
export type P = [number, number]

const sub = (a: P, b: P): P => [a[0] - b[0], a[1] - b[1]]
const add = (a: P, b: P): P => [a[0] + b[0], a[1] + b[1]]
const mul = (a: P, k: number): P => [a[0] * k, a[1] * k]
const len = (a: P) => Math.hypot(a[0], a[1])
const unit = (a: P): P => {
  const l = len(a) || 1
  return [a[0] / l, a[1] / l]
}
const dot = (a: P, b: P) => a[0] * b[0] + a[1] * b[1]
export const dist = (a: P, b: P) => len(sub(a, b))

/** The angle at `at` between the arms towards a and b, in degrees. */
export function angleAt(at: P, a: P, b: P) {
  const u = unit(sub(a, at))
  const v = unit(sub(b, at))
  return (Math.acos(Math.max(-1, Math.min(1, dot(u, v)))) * 180) / Math.PI
}

/** A point `l` along the direction `deg` from o (degrees anticlockwise from east, the way a protractor reads). */
export const toward = (o: P, deg: number, l: number): P => [o[0] + l * Math.cos((deg * Math.PI) / 180), o[1] - l * Math.sin((deg * Math.PI) / 180)]

/** Where the perpendicular from p meets the line through a and b. */
export function foot(p: P, a: P, b: P): P {
  const d = sub(b, a)
  const t = dot(sub(p, a), d) / dot(d, d)
  return add(a, mul(d, t))
}

export type FigSpec = {
  /** Size of the drawing area in units (y goes down). */
  w: number
  h: number
  /** Scales the letters and labels (1 = normal), for figures shown small. */
  text?: number
  /** Draw a square grid of 1 unit. */
  grid?: boolean
  dotgrid?: boolean
  polys?: { pts: P[]; fill?: string; stroke?: string; dash?: boolean; sw?: number; open?: boolean }[]
  /** Any SVG path (circles, arcs, sectors), drawn in order; `under` ones go before the polygons. */
  paths?: { d: string; fill?: string; stroke?: string; dash?: boolean; sw?: number; under?: boolean }[]
  segs?: { a: P; b: P; colour?: string; dash?: boolean; sw?: number; arrow?: boolean }[]
  /** Equal-side ticks and parallel arrows on a side. */
  marks?: { a: P; b: P; ticks?: number; arrows?: number; colour?: string }[]
  rights?: { at: P; a: P; b: P }[]
  arcs?: { at: P; a: P; b: P; text?: string; colour?: string; r?: number; big?: boolean; fill?: string }[]
  /** A measurement written beside a side. `off` pushes it away (negative: the other side). */
  dims?: { a: P; b: P; text: string; off?: number; colour?: string }[]
  /** Letters at the corners. */
  pts?: { at: P; name: string; dx?: number; dy?: number; dot?: boolean }[]
  texts?: { at: P; text: string; size?: number; colour?: string; bold?: boolean; anchor?: 'start' | 'middle' | 'end' }[]
  pad?: number
}

/** The viewBox a figure needs. */
export function figBox(spec: FigSpec) {
  const k = Math.max(spec.w, spec.h) / 16
  const pad = spec.pad ?? 1.6 * k * Math.sqrt(spec.text ?? 1)
  return { x: -pad, y: -pad, w: spec.w + 2 * pad, h: spec.h + 2 * pad }
}

/** Draw a figure from a spec. `size` is its width in em. */
export function Fig({ spec, size = 16, className = '' }: { spec: FigSpec; size?: number; className?: string }) {
  const b = figBox(spec)
  return (
    <svg className={`p5-fig ${className}`} viewBox={`${b.x} ${b.y} ${b.w} ${b.h}`} style={{ width: `${size}em`, maxWidth: '100%' }} aria-hidden>
      {figBody(spec)}
    </svg>
  )
}

/** The drawing itself, to put inside any svg. */
export function figBody(spec: FigSpec) {
  const { w, h } = spec
  const k = Math.max(w, h) / 16
  const sw = 0.12 * k
  const fs = 0.78 * k * (spec.text ?? 1)
  const allPts = (spec.polys ?? []).flatMap((p) => p.pts)
  const centre: P = allPts.length ? [allPts.reduce((s, p) => s + p[0], 0) / allPts.length, allPts.reduce((s, p) => s + p[1], 0) / allPts.length] : [w / 2, h / 2]
  const arcPath = (at: P, a: P, b: P, r: number, big?: boolean) => {
    const ta = Math.atan2(a[1] - at[1], a[0] - at[0])
    const tb = Math.atan2(b[1] - at[1], b[0] - at[0])
    let d = tb - ta
    while (d <= -Math.PI) d += 2 * Math.PI
    while (d > Math.PI) d -= 2 * Math.PI
    if (big) d = d > 0 ? d - 2 * Math.PI : d + 2 * Math.PI
    const p0: P = [at[0] + r * Math.cos(ta), at[1] + r * Math.sin(ta)]
    const p1: P = [at[0] + r * Math.cos(ta + d), at[1] + r * Math.sin(ta + d)]
    const mid = ta + d / 2
    return { d: `M ${p0[0]} ${p0[1]} A ${r} ${r} 0 ${Math.abs(d) > Math.PI ? 1 : 0} ${d > 0 ? 1 : 0} ${p1[0]} ${p1[1]}`, mid, sweep: Math.abs(d) }
  }
  return (
    <g>
      {spec.grid && (
        <g stroke="#c9d3e6" strokeWidth={sw * 0.5}>
          {[...Array(Math.floor(w) + 1)].map((_, i) => (
            <line key={`gx${i}`} x1={i} x2={i} y1={0} y2={h} />
          ))}
          {[...Array(Math.floor(h) + 1)].map((_, i) => (
            <line key={`gy${i}`} x1={0} x2={w} y1={i} y2={i} />
          ))}
        </g>
      )}
      {spec.dotgrid && (
        <g fill="#9aa6c0">
          {[...Array(Math.floor(w) + 1)].flatMap((_, i) => [...Array(Math.floor(h) + 1)].map((__, j) => <circle key={`d${i}-${j}`} cx={i} cy={j} r={sw * 0.7} />))}
        </g>
      )}
      {(spec.paths ?? []).filter((p) => p.under).map((p, i) => (
        <path key={`pu${i}`} pathLength={p.dash ? undefined : 1} d={p.d} fill={p.fill ?? 'none'} stroke={p.stroke ?? INK} strokeWidth={p.sw ?? sw} strokeDasharray={p.dash ? `${3 * sw} ${2 * sw}` : undefined} strokeLinejoin="round" />
      ))}
      {(spec.polys ?? []).map((p, i) =>
        p.open ? (
          <polyline key={`p${i}`} pathLength={p.dash ? undefined : 1} points={p.pts.map((q) => q.join(',')).join(' ')} fill="none" stroke={p.stroke ?? INK} strokeWidth={p.sw ?? sw} strokeDasharray={p.dash ? `${3 * sw} ${2 * sw}` : undefined} strokeLinejoin="round" />
        ) : (
          <polygon key={`p${i}`} pathLength={p.dash ? undefined : 1} points={p.pts.map((q) => q.join(',')).join(' ')} fill={p.fill ?? '#ffe9b8'} stroke={p.stroke ?? INK} strokeWidth={p.sw ?? sw} strokeDasharray={p.dash ? `${3 * sw} ${2 * sw}` : undefined} strokeLinejoin="round" />
        )
      )}
      {(spec.paths ?? []).filter((p) => !p.under).map((p, i) => (
        <path key={`pa${i}`} pathLength={p.dash ? undefined : 1} d={p.d} fill={p.fill ?? 'none'} stroke={p.stroke ?? INK} strokeWidth={p.sw ?? sw} strokeDasharray={p.dash ? `${3 * sw} ${2 * sw}` : undefined} strokeLinejoin="round" />
      ))}
      {(spec.arcs ?? []).map((a, i) => {
        const r = a.r ?? 1.1 * k
        const arc = arcPath(a.at, a.a, a.b, r, a.big)
        // Push the label out along the bisector until its whole box clears both arms.
        const n = (a.text ?? '').replace(/°/g, '').length + ((a.text ?? '').includes('°') ? 0.4 : 0)
        const rho = Math.hypot(0.3 * fs * 0.95 * n, 0.45 * fs * 0.95)
        const half = arc.sweep / 2
        const clear = half < Math.PI / 2 ? (rho + 0.2 * k) / Math.sin(half) : 0
        const lr = Math.max(r + rho + 0.15 * k, clear)
        const lp: P = [a.at[0] + lr * Math.cos(arc.mid), a.at[1] + lr * Math.sin(arc.mid)]
        return (
          <g key={`a${i}`}>
            {a.fill && <path d={`M ${a.at[0]} ${a.at[1]} L ${arc.d.slice(2)} Z`} fill={a.fill} stroke="none" />}
            <path pathLength={1} d={arc.d} fill="none" stroke={a.colour ?? '#e8423f'} strokeWidth={sw * 1.1} />
            {a.text && (
              <text x={lp[0]} y={lp[1]} fontSize={fs * 0.95} textAnchor="middle" dominantBaseline="central" fill={a.colour ?? '#c0302c'} style={{ strokeWidth: fs * 0.3 }} className="p5-fig-t is-arc">
                {a.text}
              </text>
            )}
          </g>
        )
      })}
      {(spec.segs ?? []).map((s, i) => (
        <line key={`s${i}`} pathLength={s.dash ? undefined : 1} x1={s.a[0]} y1={s.a[1]} x2={s.b[0]} y2={s.b[1]} stroke={s.colour ?? INK} strokeWidth={s.sw ?? sw} strokeDasharray={s.dash ? `${3 * sw} ${2 * sw}` : undefined} strokeLinecap="round" />
      ))}
      {(spec.rights ?? []).map((r, i) => {
        const q = 0.6 * k
        const u = mul(unit(sub(r.a, r.at)), q)
        const v = mul(unit(sub(r.b, r.at)), q)
        const p1 = add(r.at, u)
        const p2 = add(add(r.at, u), v)
        const p3 = add(r.at, v)
        return <polyline key={`r${i}`} pathLength={1} points={`${p1.join(',')} ${p2.join(',')} ${p3.join(',')}`} fill="none" stroke={INK} strokeWidth={sw * 0.8} />
      })}
      {(spec.marks ?? []).map((m, i) => {
        const mid = mul(add(m.a, m.b), 0.5)
        const d = unit(sub(m.b, m.a))
        const n: P = [-d[1], d[0]]
        const t = 0.35 * k
        const out: ReactNode[] = []
        for (let j = 0; j < (m.ticks ?? 0); j++) {
          const c = add(mid, mul(d, (j - ((m.ticks ?? 1) - 1) / 2) * 0.3 * k))
          const a1 = add(c, mul(n, t))
          const a2 = sub(c, mul(n, t))
          out.push(<line key={`t${j}`} x1={a1[0]} y1={a1[1]} x2={a2[0]} y2={a2[1]} stroke={m.colour ?? INK} strokeWidth={sw} />)
        }
        for (let j = 0; j < (m.arrows ?? 0); j++) {
          const c = add(mid, mul(d, (j - ((m.arrows ?? 1) - 1) / 2) * 0.4 * k))
          const tip = add(c, mul(d, 0.25 * k))
          const b1 = add(sub(c, mul(d, 0.15 * k)), mul(n, t))
          const b2 = sub(sub(c, mul(d, 0.15 * k)), mul(n, t))
          out.push(<polyline key={`ar${j}`} points={`${b1.join(',')} ${tip.join(',')} ${b2.join(',')}`} fill="none" stroke={m.colour ?? '#1f6fd0'} strokeWidth={sw * 1.1} strokeLinejoin="round" />)
        }
        return <g key={`m${i}`}>{out}</g>
      })}
      {(spec.dims ?? []).map((d, i) => {
        const mid = mul(add(d.a, d.b), 0.5)
        const dir = unit(sub(d.b, d.a))
        let n: P = [-dir[1], dir[0]]
        if (dot(n, sub(mid, centre)) < 0) n = mul(n, -1)
        // Far enough from the side that the whole label clears it, however big the text is.
        const want = (d.off ?? 1) * 0.9 * k
        const need = Math.abs(n[0]) * 0.3 * fs * d.text.length + Math.abs(n[1]) * 0.62 * fs + 0.4 * k
        const p = add(mid, mul(n, Math.sign(want || 1) * Math.max(Math.abs(want), need)))
        return (
          <text key={`d${i}`} x={p[0]} y={p[1]} fontSize={fs} textAnchor="middle" dominantBaseline="central" fill={d.colour ?? '#1f4f8f'} className="p5-fig-t is-dim">
            {d.text}
          </text>
        )
      })}
      {(spec.pts ?? []).map((p, i) => {
        const away = unit(sub(p.at, centre))
        const at: P = p.dx !== undefined || p.dy !== undefined ? [p.at[0] + (p.dx ?? 0) * k, p.at[1] + (p.dy ?? 0) * k] : add(p.at, mul(away, 0.85 * k))
        return (
          <g key={`n${i}`}>
            {p.dot && <circle cx={p.at[0]} cy={p.at[1]} r={sw * 1.6} fill={INK} />}
            <text x={at[0]} y={at[1]} fontSize={fs * 1.05} textAnchor="middle" dominantBaseline="central" className="p5-fig-t is-pt">
              {p.name}
            </text>
          </g>
        )
      })}
      {(spec.texts ?? []).map((t, i) => (
        <text key={`x${i}`} x={t.at[0]} y={t.at[1]} fontSize={fs * (t.size ?? 1)} textAnchor={t.anchor ?? 'middle'} dominantBaseline="central" fill={t.colour ?? INK} fontWeight={t.bold ? 800 : 600} className="p5-fig-t">
          {t.text}
        </text>
      ))}
    </g>
  )
}

// ===========================================================================
// Triangles: base and height
// ===========================================================================

/**
 * A triangle ABC with the side `base` (two corner indexes) as its base, the
 * height dashed from the opposite corner down to that base — outside the
 * triangle, along the base made longer, when the triangle leans over.
 */
export function triSpec(pts: [P, P, P], o: { names?: [string, string, string]; base?: [number, number]; height?: boolean; related?: boolean; grid?: boolean; dims?: FigSpec['dims']; fill?: string; w?: number; h?: number; foot?: string; extra?: Partial<FigSpec> } = {}): FigSpec {
  const [i, j] = o.base ?? [1, 2]
  const kk = 3 - i - j
  const A = pts[i]
  const B = pts[j]
  const C = pts[kk]
  const F = foot(C, A, B)
  const segs: FigSpec['segs'] = []
  const rights: FigSpec['rights'] = []
  const polys: FigSpec['polys'] = []
  const xs = pts.map((p) => p[0])
  const ys = pts.map((p) => p[1])
  if (o.related) {
    // The rectangle on the base, as tall as the height.
    const up = sub(C, F)
    polys.push({ pts: [A, B, add(B, up), add(A, up)], fill: 'none', stroke: '#3d7be0', dash: true })
  }
  polys.push({ pts, fill: o.fill ?? '#ffe9b8' })
  if (o.height !== false && o.base) {
    segs.push({ a: C, b: F, dash: true, colour: '#e8423f' })
    const onBase = dot(sub(F, A), sub(B, A)) >= -1e-6 && dot(sub(F, B), sub(A, B)) >= -1e-6
    if (!onBase) {
      const near = dist(F, A) < dist(F, B) ? A : B
      segs.push({ a: near, b: F, dash: true, colour: '#8b93a6' })
    }
    if (dist(C, F) > 1e-6) rights.push({ at: F, a: C, b: dist(F, A) > 1e-6 ? A : B })
    segs.push({ a: A, b: B, colour: '#1f6fd0', sw: 0.22 * (Math.max(o.w ?? Math.max(...xs) + 1, o.h ?? Math.max(...ys) + 1) / 16) })
  }
  return {
    w: o.w ?? Math.max(...xs, 1) + 0.5,
    h: o.h ?? Math.max(...ys, 1) + 0.5,
    grid: o.grid,
    polys,
    segs,
    rights,
    dims: o.dims,
    pts: [...(o.names ?? ['A', 'B', 'C']).map((n, q) => ({ at: pts[q], name: n })), ...(o.foot && o.base ? [{ at: F, name: o.foot, dy: 0.95 }] : [])],
    ...o.extra,
  }
}

/**
 * Slide the top corner along: the base stays 6 cm and the height stays 4 cm,
 * so the area never changes — even when the triangle leans right over.
 */
export function ApexSlide() {
  const [x, setX] = useState(5)
  const [h, setH] = useState(4)
  const [rect, setRect] = useState(true)
  const base = 6
  const A: P = [2, 8]
  const B: P = [8, 8]
  const C: P = [x, 8 - h]
  const spec = triSpec([C, A, B], { names: ['C', 'A', 'B'], base: [1, 2], related: rect, grid: true, w: 12, h: 9, dims: [{ a: A, b: B, text: `${base} cm`, off: -1 }] })
  spec.dims!.push({ a: C, b: [x, 8], text: `${h} cm`, off: x > 6 ? -1.2 : 1.2, colour: '#c0302c' })
  return (
    <Act more={<ActMore at={x * 100 + h} pages={() => taskPages({ task: <>The base is {base} cm and the height is {h} cm. Find the area of the triangle.</>, visual: <Fig spec={spec} />, lines: [`Base = ${base} cm || AB`, `Height = ${h} cm || from C straight down to the base line, at a right angle`, `The triangle is half of the ${base} cm × ${h} cm rectangle || the related rectangle`, `Area = ½ × ${base} × ${h} = *${(base * h) / 2} cm²* || ½ × base × height`], answer: `${(base * h) / 2} cm²`, check: [`Slide C sideways: base and height stay the same || so the area stays ${(base * h) / 2} cm²`] })} />} tag="area of a triangle" scene="paper" prompt={<>Slide the top corner. Does the area change?</>} tools={<Btn onClick={() => setRect(!rect)}>{rect ? 'hide' : 'show'} the related rectangle</Btn>}>
      <div className="p5-apex">
        <Fig spec={spec} size={22} />
        <div className="p5-apex-ctl">
          <label>
            move the top corner
            <input type="range" min={0} max={12} step={1} value={x} onChange={(e) => (setX(Number(e.target.value)), sfx.tap())} />
          </label>
          <label>
            height
            <input type="range" min={1} max={7} step={1} value={h} onChange={(e) => (setH(Number(e.target.value)), sfx.tap())} />
          </label>
          <div className="p5-apex-sum">
            Area = ½ × base × height = ½ × {base} cm × {h} cm = <b>{(base * h) / 2} cm²</b>
          </div>
          <small>The related rectangle is {base} cm × {h} cm = {base * h} cm². The triangle is always half of it.</small>
        </div>
      </div>
    </Act>
  )
}

// ===========================================================================
// Triangle types: drag a corner
// ===========================================================================

const round1 = (x: number) => Math.round(x)

export function triKinds(a: P, b: P, c: P) {
  const angs = [angleAt(a, b, c), angleAt(b, c, a), angleAt(c, a, b)]
  const sides = [dist(b, c), dist(c, a), dist(a, b)]
  const max = Math.max(...angs)
  const byAngle = Math.abs(max - 90) < 0.6 ? 'right-angled' : max > 90 ? 'obtuse-angled' : 'acute-angled'
  const eq = (x: number, y: number) => Math.abs(x - y) < 0.02 * Math.max(x, y)
  const pairs = [eq(sides[0], sides[1]), eq(sides[1], sides[2]), eq(sides[2], sides[0])]
  const bySide = pairs.every(Boolean) ? 'equilateral' : pairs.some(Boolean) ? 'isosceles' : 'no equal sides'
  return { angs, sides, byAngle, bySide, pairs }
}

/** Drag corner C anywhere. The angles, the equal sides and the triangle's names update as you go. */
export function TriLab() {
  const ref = useRef<SVGSVGElement>(null)
  const A: P = [2, 10]
  const B: P = [10, 10]
  const [C, setC] = useState<P>([4, 4])
  const [drag, setDrag] = useState(false)
  const { angs, byAngle, bySide, pairs } = triKinds(A, B, C)
  const toUnits = (e: PointerEvent) => {
    const svg = ref.current!
    const pt = svg.createSVGPoint()
    pt.x = e.clientX
    pt.y = e.clientY
    const q = pt.matrixTransform(svg.getScreenCTM()!.inverse())
    return [Math.max(0, Math.min(12, Math.round(q.x * 2) / 2)), Math.max(0, Math.min(9.5, Math.round(q.y * 2) / 2))] as P
  }
  const sideMarks: FigSpec['marks'] = []
  const ticks = bySide === 'equilateral' ? [1, 1, 1] : pairs[0] ? [1, 1, 0] : pairs[1] ? [0, 1, 1] : pairs[2] ? [1, 0, 1] : [0, 0, 0]
  ;([[B, C], [C, A], [A, B]] as [P, P][]).forEach(([p, q], i) => ticks[i] && sideMarks.push({ a: p, b: q, ticks: 1 }))
  const spec: FigSpec = {
    w: 12,
    h: 10.5,
    grid: true,
    polys: [{ pts: [A, B, C], fill: byAngle === 'right-angled' ? '#cdf0cf' : byAngle === 'obtuse-angled' ? '#ffd9d6' : '#dbe9ff' }],
    marks: sideMarks,
    arcs: [
      { at: A, a: B, b: C, text: `${round1(angs[0])}°`, r: 1 },
      { at: B, a: C, b: A, text: `${round1(angs[1])}°`, r: 1 },
      { at: C, a: A, b: B, text: `${round1(angs[2])}°`, r: 1 },
    ],
    pts: [
      { at: A, name: 'A' },
      { at: B, name: 'B' },
      { at: C, name: 'C' },
    ],
  }
  const box = figBox(spec)
  const preset = (p: P) => (setC(p), sfx.whoosh())
  return (
    <Act more={<ActMore at={Math.round(C[0] * 100 + C[1])} pages={() => taskPages({ task: <>What kind of triangle is ABC?</>, visual: <Fig spec={spec} />, lines: [`Angles: ${angs.map((a) => `${Math.round(a)}°`).join(', ')} || read each corner`, `${angs.map((a) => `${Math.round(a)}°`).join(' + ')} = 180° || angles in a triangle add up to 180°`, `By angles: *${byAngle}* || ${byAngle.includes('right') ? 'one angle is 90°' : byAngle.includes('obtuse') ? 'one angle is more than 90°' : 'every angle is less than 90°'}`, `By sides: *${bySide}* || ${bySide === 'equilateral' ? 'all three sides are equal' : bySide === 'isosceles' ? 'two sides are equal (same tick marks)' : 'no two sides are equal'}`], answer: `${byAngle}, ${bySide}`, check: [`Look at the tick marks || equal ticks mean equal sides`] })} />}
      tag="types of triangles"
      scene="paper"
      prompt={<>Drag corner C. What kind of triangle have you made?</>}
      tools={
        <>
          <Btn onClick={() => preset([6, 10 - 6.928])}>equilateral</Btn>
          <Btn onClick={() => preset([6, 4])}>isosceles</Btn>
          <Btn onClick={() => preset([2, 4])}>right-angled</Btn>
          <Btn onClick={() => preset([0, 7])}>obtuse-angled</Btn>
        </>
      }
    >
      <div className="p5-trilab">
        <svg
          ref={ref}
          className="p5-fig p5-trilab-svg"
          viewBox={`${box.x} ${box.y} ${box.w} ${box.h}`}
          onPointerMove={(e) => drag && setC(toUnits(e))}
          onPointerUp={() => setDrag(false)}
          onPointerLeave={() => setDrag(false)}
        >
          {figBody(spec)}
          <circle cx={C[0]} cy={C[1]} r={0.55} className="p5-trilab-handle" onPointerDown={(e) => ((e.target as Element).setPointerCapture?.(e.pointerId), setDrag(true))} />
        </svg>
        <div className="p5-trilab-say">
          <b className={`is-${byAngle.split('-')[0]}`}>{byAngle} triangle</b>
          <b className="is-side">{bySide === 'no equal sides' ? 'no sides equal' : `${bySide} triangle`}</b>
          <span>
            {round1(angs[0])}° + {round1(angs[1])}° + {round1(angs[2])}° = <b>{round1(angs[0]) + round1(angs[1]) + round1(angs[2])}°</b>
          </span>
        </div>
      </div>
    </Act>
  )
}

/** Tear the three corners off a triangle and put them side by side: they make a straight line. */
export function TearCorners({ angles = [50, 60, 70] as [number, number, number] }: { angles?: [number, number, number] }) {
  const [torn, setTorn] = useState(false)
  const { report } = useSlide()
  const [a, b] = angles
  const c = 180 - a - b
  const A: P = [1, 7]
  const B: P = [11, 7]
  // C from the angles at A and B.
  const ta = Math.tan((a * Math.PI) / 180)
  const tb = Math.tan((b * Math.PI) / 180)
  const x = (10 * tb) / (ta + tb)
  const C: P = [1 + x, 7 - x * ta]
  const COLS = ['#ff9a2e', '#3f81e8', '#4fc35a']
  const tri: FigSpec = {
    w: 12,
    h: 8,
    polys: [{ pts: [A, B, C], fill: '#fff6e6' }],
    arcs: [
      { at: A, a: B, b: C, text: 'a', colour: COLS[0], fill: COLS[0] + '66', r: 1.4 },
      { at: B, a: C, b: A, text: 'b', colour: COLS[1], fill: COLS[1] + '66', r: 1.4 },
      { at: C, a: A, b: B, text: 'c', colour: COLS[2], fill: COLS[2] + '66', r: 1.4 },
    ],
  }
  const O: P = [6, 6]
  const line: FigSpec = {
    w: 12,
    h: 8,
    segs: [{ a: [0.5, 6], b: [11.5, 6], sw: 0.15 }],
    arcs: [
      { at: O, a: toward(O, 0, 3), b: toward(O, a, 3), text: `a`, colour: COLS[0], fill: COLS[0] + '88', r: 3 },
      { at: O, a: toward(O, a, 3), b: toward(O, a + c, 3), text: `c`, colour: COLS[2], fill: COLS[2] + '88', r: 3 },
      { at: O, a: toward(O, a + c, 3), b: toward(O, 180, 3), text: `b`, colour: COLS[1], fill: COLS[1] + '88', r: 3 },
    ],
  }
  line.segs!.push({ a: O, b: toward(O, a, 4) }, { a: O, b: toward(O, a + c, 4) })
  return (
    <Act more={<ActMore at={a * 1000 + b} pages={() => taskPages({ task: <>A triangle has angles {a}° and {b}°. Find the third angle.</>, lines: [`Tear off the three corners and put them side by side: they make a straight line`, `${a}° + ${b}° = ${a + b}° || add the angles we know`, `∠c = 180° − ${a + b}° = *${c}°* || angles in a triangle add up to 180°`], answer: `${c}°`, check: [`${a}° + ${b}° + ${c}° = 180° || angles in a triangle add up to 180°`] })} />}
      tag="angle sum of a triangle"
      scene="paper"
      prompt={torn ? <>The three corners fit together on a straight line. So a + b + c = <b>180°</b>.</> : <>Cut off the three corners of the triangle. What do they make together?</>}
      tools={
        <Btn tone={torn ? 'plain' : 'go'} onClick={() => (setTorn(!torn), sfx.whoosh(), !torn && report(1))}>
          {torn ? 'put them back' : 'tear off the corners'}
        </Btn>
      }
    >
      <div className="p5-tear">
        <Fig spec={tri} size={17} className={torn ? 'is-faded' : ''} />
        {torn && <Fig spec={line} size={17} className="is-pop" />}
        {torn && (
          <div className="p5-tear-sum">
            {a}° + {b}° + {c}° = 180°
          </div>
        )}
      </div>
    </Act>
  )
}

// ===========================================================================
// Angles at a point, on a straight line, vertically opposite
// ===========================================================================

/** The direction (degrees) through the middle of the widest gap between rays (unmarked ones first), where the vertex letter can sit clear of every line and arc. */
function gapMid(rays: number[], arcs: { from: number; to: number; big?: boolean }[]) {
  const ds = [...new Set(rays.map((d) => ((d % 360) + 360) % 360))].sort((a, b) => a - b)
  const marked = (lo: number, hi: number) => arcs.some((a) => {
    const f = ((rays[a.from] % 360) + 360) % 360
    const t = ((rays[a.to] % 360) + 360) % 360
    return (f === lo && t === hi) || (a.big && f === hi && t === lo)
  })
  let best = { size: -1, mid: 270, open: false }
  ds.forEach((lo, i) => {
    const hi = ds[(i + 1) % ds.length]
    const size = ((hi - lo + 360) % 360) || 360
    // An unmarked gap wins over a marked one of any size.
    const score = size + (marked(lo, hi) ? 0 : 1000)
    if (score > best.size) best = { size: score, mid: lo + size / 2, open: !marked(lo, hi) }
  })
  return best
}

/**
 * Rays out of one point O. `rays` are directions in degrees (anticlockwise
 * from east); `arcs` mark the angle between two of them; `lines` join two
 * rays into one straight line drawn through O.
 */
export function angleSpec({ rays, arcs = [], names, o = 'O', r = 5, rights = [], w = 12, h = 10, at }: { rays: number[]; arcs?: { from: number; to: number; text?: string; colour?: string; big?: boolean }[]; names?: string[]; o?: string; r?: number; rights?: [number, number][]; w?: number; h?: number; at?: P }): FigSpec {
  const O: P = at ?? [w / 2, h / 2]
  const ends = rays.map((d) => toward(O, d, r))
  const COL = ['#e8423f', '#1f6fd0', '#2f8a42', '#a03fc0', '#d97706']
  return {
    w,
    h,
    segs: ends.map((e) => ({ a: O, b: e, sw: 0.16 * (Math.max(w, h) / 16) })),
    arcs: arcs.map((a, i) => ({ at: O, a: ends[a.from], b: ends[a.to], text: a.text, colour: a.colour ?? COL[i % COL.length], r: 1.15 + (i % 2) * 0.45, big: a.big })),
    rights: rights.map(([i, j]) => ({ at: O, a: ends[i], b: ends[j] })),
    pts: [{ at: toward(O, gapMid(rays, arcs).mid, gapMid(rays, arcs).open ? 0.95 : 0.62), name: o, dx: 0, dy: 0 }, ...(names ?? []).map((n, i) => ({ at: toward(O, rays[i], r + 0.7), name: n, dx: 0, dy: 0 }))].filter((p) => p.name),
  }
}

/** Three kinds of angle facts you can play with: on a straight line, at a point, and where two lines cross. */
export function AngleLab({ mode = 'line' }: { mode?: 'line' | 'cross' | 'point' }) {
  const [m, setM] = useState(mode)
  const [p, setP] = useState(40)
  const [q, setQ] = useState(115)
  const [s, setS] = useState(250)
  let spec: FigSpec
  let sum: ReactNode
  if (m === 'line') {
    const a = Math.min(p, q - 5)
    const rays = [0, a, q, 180]
    spec = angleSpec({ rays, arcs: [{ from: 0, to: 1, text: `${a}°` }, { from: 1, to: 2, text: `${q - a}°` }, { from: 2, to: 3, text: `${180 - q}°` }], names: ['B', '', '', 'A'], h: 7, at: [6, 5.5] })
    sum = (
      <>
        {a}° + {q - a}° + {180 - q}° = <b>180°</b>
        <small>angles on a straight line add up to 180°</small>
      </>
    )
  } else if (m === 'cross') {
    const t = Math.max(15, Math.min(165, p))
    const rays = [0, t, 180, 180 + t]
    spec = angleSpec({ rays, arcs: [{ from: 0, to: 1, text: `${t}°`, colour: '#e8423f' }, { from: 1, to: 2, text: `${180 - t}°`, colour: '#1f6fd0' }, { from: 2, to: 3, text: `${t}°`, colour: '#e8423f' }, { from: 3, to: 0, text: `${180 - t}°`, colour: '#1f6fd0' }] })
    sum = (
      <>
        the two red angles are equal, and so are the two blue ones
        <small>vertically opposite angles are equal</small>
      </>
    )
  } else {
    const a = Math.min(p, q - 10)
    const b = Math.min(q, s - 10)
    const rays = [0, a, b, s]
    spec = angleSpec({ rays, arcs: [{ from: 0, to: 1, text: `${a}°` }, { from: 1, to: 2, text: `${b - a}°` }, { from: 2, to: 3, text: `${s - b}°` }, { from: 3, to: 0, text: `${360 - s}°` }] })
    sum = (
      <>
        {a}° + {b - a}° + {s - b}° + {360 - s}° = <b>360°</b>
        <small>angles at a point add up to 360°</small>
      </>
    )
  }
  return (
    <Act more={<ActMore at={m.length * 1000 + p + q + s} pages={() => { if (m === 'line') { const a = Math.min(p, q - 5); return taskPages({ task: <>Angles on a straight line: {a}°, {q - a}° and {180 - q}°. What do they add up to?</>, visual: <Fig spec={spec} />, lines: [`${a}° + ${q - a}° + ${180 - q}° = *180°* || angles on a straight line add up to 180°`], answer: '180°', check: [`180° − ${a}° − ${q - a}° = ${180 - q}° || angles on a straight line add up to 180°`] }) } if (m === 'cross') { const t = Math.max(15, Math.min(165, p)); return taskPages({ task: <>Two lines cross. One angle is {t}°. Find the other three.</>, visual: <Fig spec={spec} />, lines: [`180° − ${t}° = *${180 - t}°* || angles on a straight line add up to 180°`, `angle opposite ${t}° = *${t}°* || vertically opposite angles are equal`, `angle opposite ${180 - t}° = *${180 - t}°* || vertically opposite angles are equal`], check: [`${t}° + ${180 - t}° + ${t}° + ${180 - t}° = 360° || angles at a point add up to 360°`] }) } const a = Math.min(p, q - 10); const b = Math.min(q, s - 10); return taskPages({ task: <>Angles at a point: {a}°, {b - a}°, {s - b}° and {360 - s}°. What do they add up to?</>, visual: <Fig spec={spec} />, lines: [`${a}° + ${b - a}° + ${s - b}° + ${360 - s}° = *360°* || angles at a point add up to 360°`], answer: '360°', check: [`360° − ${a}° − ${b - a}° − ${s - b}° = ${360 - s}° || angles at a point add up to 360°`] }) }} />}
      tag="angle facts"
      scene="paper"
      prompt={<>Move the sliders. What always stays true?</>}
      tools={
        <>
          <Btn tone={m === 'line' ? 'blue' : 'plain'} onClick={() => setM('line')}>
            straight line
          </Btn>
          <Btn tone={m === 'cross' ? 'blue' : 'plain'} onClick={() => setM('cross')}>
            two lines cross
          </Btn>
          <Btn tone={m === 'point' ? 'blue' : 'plain'} onClick={() => setM('point')}>
            at a point
          </Btn>
        </>
      }
    >
      <div className="p5-anglab">
        <Fig spec={spec} size={18} />
        <div className="p5-anglab-ctl">
          <input type="range" min={10} max={m === 'cross' ? 170 : 160} value={p} onChange={(e) => setP(Number(e.target.value))} />
          {m !== 'cross' && <input type="range" min={30} max={m === 'line' ? 175 : 300} value={q} onChange={(e) => setQ(Number(e.target.value))} />}
          {m === 'point' && <input type="range" min={60} max={350} value={s} onChange={(e) => setS(Number(e.target.value))} />}
          <div className="p5-anglab-sum">{sum}</div>
        </div>
      </div>
    </Act>
  )
}

// ===========================================================================
// Four-sided figures
// ===========================================================================

export type QuadKind = 'parallelogram' | 'rhombus' | 'trapezium' | 'rectangle' | 'square'

export function quadPts(kind: QuadKind, ang = 65, side = 7, top = 3): [P, P, P, P] {
  // D bottom left, C bottom right, B top right, A top left (the book's lettering: ABCD going round from top left).
  const t = (ang * Math.PI) / 180
  const D: P = [1, 7]
  if (kind === 'trapezium') {
    const h = 4
    const C: P = [1 + side + 2, 7]
    const A: P = [1 + h / Math.tan(t), 7 - h]
    const B: P = [A[0] + top + 1, 7 - h]
    return [A, B, C, D]
  }
  const a = kind === 'rectangle' || kind === 'square' ? Math.PI / 2 : t
  const s = kind === 'rhombus' || kind === 'square' ? 4.6 : 4
  const C: P = [D[0] + (kind === 'rhombus' || kind === 'square' ? 4.6 : side), 7]
  const A: P = [D[0] + s * Math.cos(a), 7 - s * Math.sin(a)]
  const B: P = [A[0] + (C[0] - D[0]), A[1]]
  return [A, B, C, D]
}

export function quadSpec(pts: [P, P, P, P], o: { names?: string[]; angles?: boolean | string[]; marks?: boolean; kind?: QuadKind; fill?: string; dims?: FigSpec['dims']; diag?: [number, number][] } = {}): FigSpec {
  const [A, B, C, D] = pts
  const xs = pts.map((p) => p[0])
  const ys = pts.map((p) => p[1])
  const minX = Math.min(...xs) - 0.2
  const minY = Math.min(...ys) - 0.2
  const sh = (p: P): P => [p[0] - minX, p[1] - minY]
  const S = pts.map(sh) as [P, P, P, P]
  const angs = [angleAt(A, D, B), angleAt(B, A, C), angleAt(C, B, D), angleAt(D, C, A)]
  const labels = Array.isArray(o.angles) ? o.angles : angs.map((x) => `${Math.round(x)}°`)
  const marks: FigSpec['marks'] = []
  const k = o.kind
  if (o.marks !== false && k) {
    const par1 = k !== 'trapezium'
    marks.push({ a: S[0], b: S[1], arrows: 1 }, { a: S[3], b: S[2], arrows: 1 })
    if (par1) marks.push({ a: S[3], b: S[0], arrows: 2 }, { a: S[2], b: S[1], arrows: 2 })
    if (k === 'rhombus' || k === 'square') S.forEach((p, i) => marks.push({ a: p, b: S[(i + 1) % 4], ticks: 1 }))
    else if (par1) marks.push({ a: S[0], b: S[1], ticks: 1 }, { a: S[3], b: S[2], ticks: 1 }, { a: S[3], b: S[0], ticks: 2 }, { a: S[2], b: S[1], ticks: 2 })
  }
  const rights: FigSpec['rights'] = []
  const arcs: FigSpec['arcs'] = []
  if (o.angles !== false) {
    S.forEach((p, i) => {
      const prev = S[(i + 3) % 4]
      const next = S[(i + 1) % 4]
      if (Math.abs(angs[i] - 90) < 0.5 && !Array.isArray(o.angles)) rights.push({ at: p, a: prev, b: next })
      else if (labels[i]) arcs.push({ at: p, a: prev, b: next, text: labels[i], r: 0.9 })
    })
  }
  return {
    w: Math.max(...S.map((p) => p[0])) + 0.2,
    h: Math.max(...S.map((p) => p[1])) + 0.2,
    polys: [{ pts: S, fill: o.fill ?? '#e6f0ff' }],
    segs: (o.diag ?? []).map(([i, j]) => ({ a: S[i], b: S[j], dash: true, colour: '#6b7285' })),
    marks,
    rights,
    arcs,
    dims: o.dims?.map((d) => ({ ...d, a: sh(d.a), b: sh(d.b) })),
    pts: (o.names ?? ['A', 'B', 'C', 'D']).map((n, i) => ({ at: S[i], name: n })),
  }
}

/** Pick a four-sided figure and bend it. Its properties are checked live, from the drawing. */
export function QuadLab() {
  const [kind, setKind] = useState<QuadKind>('parallelogram')
  const [ang, setAng] = useState(65)
  const [top, setTop] = useState(3)
  const pts = quadPts(kind, ang, 7, top)
  const [A, B, C, D] = pts
  const angs = [angleAt(A, D, B), angleAt(B, A, C), angleAt(C, B, D), angleAt(D, C, A)].map(Math.round)
  const par = (p: P, q: P, r: P, s: P) => {
    const u = unit(sub(q, p))
    const v = unit(sub(s, r))
    return Math.abs(u[0] * v[1] - u[1] * v[0]) < 0.01
  }
  const eq = (x: number, y: number) => Math.abs(x - y) < 0.05
  const facts = [
    ['one pair of parallel sides (AB // DC)', par(A, B, D, C)],
    ['a second pair of parallel sides (AD // BC)', par(A, D, B, C)],
    ['opposite sides are equal', eq(dist(A, B), dist(D, C)) && eq(dist(A, D), dist(B, C))],
    ['all four sides are equal', eq(dist(A, B), dist(B, C)) && eq(dist(B, C), dist(C, D)) && eq(dist(C, D), dist(D, A))],
    ['opposite angles are equal', angs[0] === angs[2] && angs[1] === angs[3]],
    [`∠A + ∠D = ${angs[0] + angs[3]}°`, angs[0] + angs[3] === 180],
    [`∠A + ∠B = ${angs[0] + angs[1]}°`, angs[0] + angs[1] === 180],
  ] as [string, boolean][]
  return (
    <Act more={<ActMore at={kind.length * 1000 + ang} pages={() => taskPages({ task: <>Which properties does this <b>{kind}</b> have?</>, lines: [`Its angles: ∠A = ${angs[0]}°, ∠B = ${angs[1]}°, ∠C = ${angs[2]}°, ∠D = ${angs[3]}° || read each corner`, `${angs.join('° + ')}° = ${angs.reduce((x, y) => x + y, 0)}° || angles in a four-sided figure add up to 360°`, ...facts.map(([f, ok]) => `${ok ? '✓' : '✗'} ${f} || ${ok ? `true for this ${kind}` : `not true here`}`)], answer: facts.filter(([, ok]) => ok).map(([f]) => f).join('; '), check: [`Bend it again || the ticks stay the same for every ${kind}`] })} />}
      tag="four-sided figures"
      scene="paper"
      prompt={<>Choose a figure and bend it. Which properties always stay true?</>}
      tools={
        <>
          {(['parallelogram', 'rhombus', 'trapezium', 'rectangle', 'square'] as QuadKind[]).map((q) => (
            <Btn key={q} tone={q === kind ? 'blue' : 'plain'} onClick={() => (setKind(q), sfx.tap())}>
              {q}
            </Btn>
          ))}
        </>
      }
    >
      <div className="p5-quadlab">
        <Fig spec={quadSpec(pts, { kind })} size={19} />
        <div className="p5-quadlab-ctl">
          {kind !== 'rectangle' && kind !== 'square' && (
            <label>
              bend it
              <input type="range" min={40} max={kind === 'trapezium' ? 120 : 140} value={ang} onChange={(e) => setAng(Number(e.target.value))} />
            </label>
          )}
          {kind === 'trapezium' && (
            <label>
              top side
              <input type="range" min={1} max={6} step={0.5} value={top} onChange={(e) => setTop(Number(e.target.value))} />
            </label>
          )}
          <ul className="p5-quadlab-facts">
            {facts.map(([t, ok]) => (
              <li key={t} className={ok ? 'is-yes' : 'is-no'}>
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Act>
  )
}

// ===========================================================================
// Volume: unit cubes, cuboids, tanks and views
// ===========================================================================

export type Cube = [number, number, number]
const C30 = Math.cos(Math.PI / 6)

const iso = (x: number, y: number, z: number): P => [(x - y) * C30, (x + y) * 0.5 - z]

/** Solids built from unit cubes, drawn on the isometric. x goes right and down, y goes left and down, z goes up. */
export function Cubes({ cubes, size = 9, colour = '#ffb347', hi = [], front = false }: { cubes: Cube[]; size?: number; colour?: string; hi?: number[]; front?: boolean }) {
  const sorted = cubes.map((c, i) => ({ c, i })).sort((p, q) => p.c[0] + p.c[1] + p.c[2] - (q.c[0] + q.c[1] + q.c[2]) || p.c[2] - q.c[2])
  const all = cubes.flatMap(([x, y, z]) => [iso(x, y, z), iso(x + 1, y + 1, z + 1), iso(x + 1, y, z), iso(x, y + 1, z), iso(x, y, z + 1)])
  const minX = Math.min(...all.map((p) => p[0])) - 0.3
  const maxX = Math.max(...all.map((p) => p[0])) + 0.3
  const minY = Math.min(...all.map((p) => p[1])) - 0.3
  const maxY = Math.max(...all.map((p) => p[1])) + (front ? 1.4 : 0.3)
  const face = (pts: P[]) => pts.map((p) => p.join(',')).join(' ')
  const shade = (c: string, k: number) => `color-mix(in srgb, ${c} ${k}%, ${k > 100 ? 'white' : 'black'})`
  const span = Math.max(maxX - minX, maxY - minY)
  return (
    <svg className="p5-cubes" viewBox={`${minX} ${minY} ${maxX - minX} ${maxY - minY}`} style={{ width: `${(size * (maxX - minX)) / span}em`, height: `${(size * (maxY - minY)) / span}em` }} aria-hidden>
      {sorted.map(({ c: [x, y, z], i }) => {
        const col = hi.includes(i) ? '#7cc0ff' : colour
        return (
          <g key={i} stroke={INK} strokeWidth={0.04} strokeLinejoin="round">
            <polygon points={face([iso(x, y, z + 1), iso(x + 1, y, z + 1), iso(x + 1, y + 1, z + 1), iso(x, y + 1, z + 1)])} fill={`color-mix(in srgb, ${col} 70%, white)`} />
            <polygon points={face([iso(x + 1, y, z), iso(x + 1, y + 1, z), iso(x + 1, y + 1, z + 1), iso(x + 1, y, z + 1)])} fill={shade(col, 78)} />
            <polygon points={face([iso(x, y + 1, z), iso(x + 1, y + 1, z), iso(x + 1, y + 1, z + 1), iso(x, y + 1, z + 1)])} fill={col} />
          </g>
        )
      })}
      {front &&
        (() => {
          const xs = cubes.map((c) => c[0])
          const ys = cubes.map((c) => c[1])
          const fx = (Math.min(...xs) + Math.max(...xs) + 1) / 2
          const fy = Math.max(...ys) + 1
          const sx = Math.max(...xs) + 1
          const sy = (Math.min(...ys) + Math.max(...ys) + 1) / 2
          const pf = iso(fx, fy + 0.9, 0)
          const ps = iso(sx + 0.9, sy, 0)
          return (
            <g className="p5-cubes-dir">
              <text x={pf[0]} y={pf[1] + 0.35} textAnchor="middle" fontSize={0.42}>
                front ↗
              </text>
              <text x={ps[0]} y={ps[1] + 0.35} textAnchor="middle" fontSize={0.42}>
                ↖ side
              </text>
            </g>
          )
        })()}
    </svg>
  )
}

/** Cubes for a full l × b × h cuboid, optionally only the first `upto` of them. */
export const cuboidCubes = (l: number, b: number, h: number, upto = Infinity): Cube[] => {
  const out: Cube[] = []
  for (let z = 0; z < h; z++) for (let y = 0; y < b; y++) for (let x = 0; x < l; x++) if (out.length < upto) out.push([x, y, z])
  return out
}

/**
 * A cuboid (or a glass tank) on the isometric with its measurements written
 * along the edges. `water` fills it to that height; `layers` draws the unit
 * lines on the faces.
 */
export function Box({ l, b, h, labels, water, size = 11, colour = '#ffd9a0', glass = false, grid = false, dots = false, label, shade }: { l: number; b: number; h: number; labels?: [ReactNode, ReactNode, ReactNode]; water?: number; size?: number; colour?: string; glass?: boolean; grid?: boolean; dots?: boolean; label?: ReactNode; shade?: 'top' | 'front' | 'side' }) {
  const pts = [iso(0, 0, 0), iso(l, 0, 0), iso(l, b, 0), iso(0, b, 0), iso(0, 0, h), iso(l, 0, h), iso(l, b, h), iso(0, b, h)]
  const k = Math.max(l, b, h) / 10
  const sw = Math.max(0.05, 0.07 * k)
  const fs = Math.max(0.7, 1.45 * k)
  const minX = Math.min(...pts.map((p) => p[0])) - (labels ? 3.2 * fs : 1.6)
  const maxX = Math.max(...pts.map((p) => p[0])) + (labels ? 3.6 * fs : 1.6)
  const minY = Math.min(...pts.map((p) => p[1])) - 0.9
  const maxY = Math.max(...pts.map((p) => p[1])) + (labels ? 1.9 * fs : 1.1)
  const face = (ps: P[]) => ps.map((p) => p.join(',')).join(' ')
  const top = [iso(0, 0, h), iso(l, 0, h), iso(l, b, h), iso(0, b, h)]
  const right = [iso(l, 0, 0), iso(l, b, 0), iso(l, b, h), iso(l, 0, h)]
  const front = [iso(0, b, 0), iso(l, b, 0), iso(l, b, h), iso(0, b, h)]
  const lines: ReactNode[] = []
  if (grid) {
    for (let i = 1; i < l; i++) lines.push(<polyline key={`gl${i}`} points={face([iso(i, b, 0), iso(i, b, h), iso(i, 0, h)])} />)
    for (let j = 1; j < b; j++) lines.push(<polyline key={`gb${j}`} points={face([iso(l, j, 0), iso(l, j, h), iso(0, j, h)])} />)
    for (let z = 1; z < h; z++) lines.push(<polyline key={`gh${z}`} points={face([iso(0, b, z), iso(l, b, z), iso(l, 0, z)])} />)
  }
  const wl = water ?? 0
  const wt = water !== undefined ? [iso(0, 0, wl), iso(l, 0, wl), iso(l, b, wl), iso(0, b, wl)] : []
  const mid = (a: P, c: P): P => [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2]
  const lp1 = mid(iso(0, b, 0), iso(l, b, 0))
  const lp2 = mid(iso(l, b, 0), iso(l, 0, 0))
  const lp3 = mid(iso(l, 0, 0), iso(l, 0, h))
  const W = maxX - minX
  const H = maxY - minY
  return (
    <figure className="p5-box">
      <svg viewBox={`${minX} ${minY} ${W} ${H}`} style={{ width: `${(1.5 * size * W) / Math.max(W, H)}em`, height: `${(1.5 * size * H) / Math.max(W, H)}em` }} aria-hidden>
        {dots && (
          <g fill="#aab4ca">
            {[...Array(l + 2 * h + 8)].flatMap((_, i) =>
              [...Array(b + 2 * h + 8)].map((__, j) => {
                const [x, y] = iso(i - h - 4, j - h - 4, 0)
                return x > minX && x < maxX && y > minY && y < maxY ? <circle key={`${i}-${j}`} cx={x} cy={y} r={0.07} /> : null
              })
            )}
          </g>
        )}
        {glass ? (
          <g strokeLinejoin="round">
            <polygon points={face([iso(0, 0, 0), iso(l, 0, 0), iso(l, b, 0), iso(0, b, 0)])} fill="#e6f4fb" stroke="#9ab8c8" strokeWidth={sw * 0.6} />
            <polyline points={face([iso(0, 0, 0), iso(0, 0, h)])} stroke="#9ab8c8" strokeWidth={sw * 0.6} strokeDasharray={`${sw * 3} ${sw * 2}`} />
            {water !== undefined && (
              <>
                <polygon points={face([iso(l, 0, 0), iso(l, b, 0), iso(l, b, wl), iso(l, 0, wl)])} fill="#5fb4e8" fillOpacity={0.55} />
                <polygon points={face([iso(0, b, 0), iso(l, b, 0), iso(l, b, wl), iso(0, b, wl)])} fill="#3f9ad8" fillOpacity={0.55} />
                <polygon points={face(wt)} fill="#a9dcf7" fillOpacity={0.8} stroke="#3f9ad8" strokeWidth={sw * 0.6} />
              </>
            )}
            <polygon points={face(right)} fill="#d9eef8" fillOpacity={0.35} stroke={INK} strokeWidth={sw} />
            <polygon points={face(front)} fill="#d9eef8" fillOpacity={0.3} stroke={INK} strokeWidth={sw} />
            <polygon points={face(top)} fill="none" stroke={INK} strokeWidth={sw} />
          </g>
        ) : (
          <g stroke={INK} strokeWidth={sw} strokeLinejoin="round">
            <polygon points={face(top)} fill={`color-mix(in srgb, ${colour} 70%, white)`} />
            <polygon points={face(right)} fill={`color-mix(in srgb, ${colour} 80%, black)`} />
            <polygon points={face(front)} fill={colour} />
            {shade && <polygon points={face(shade === 'top' ? top : shade === 'front' ? front : right)} fill="#ff8cb6" fillOpacity={0.85} />}
            <g stroke={INK} strokeWidth={sw * 0.5} fill="none" opacity={0.7}>
              {lines}
            </g>
          </g>
        )}
        {labels && (
          <g className="p5-box-t" fontSize={fs}>
            <text x={lp1[0] - 0.5 * k} y={lp1[1] + 1.1 * fs} textAnchor="end">
              {labels[0]}
            </text>
            <text x={lp2[0] + 0.5 * k} y={lp2[1] + 1.1 * fs} textAnchor="start">
              {labels[1]}
            </text>
            <text x={lp3[0] + 0.4 * k} y={lp3[1]} textAnchor="start" dominantBaseline="central">
              {labels[2]}
            </text>
          </g>
        )}
      </svg>
      {label && <figcaption>{label}</figcaption>}
    </figure>
  )
}

/** Set the length, breadth and height, then fill the cuboid layer by layer with 1-cm cubes. */
export function CuboidBuild({ unitName = 'cm' }: { unitName?: string }) {
  const [l, setL] = useState(4)
  const [b, setB] = useState(2)
  const [h, setH] = useState(3)
  const [layers, setLayers] = useState(1)
  const per = l * b
  const shown = Math.min(layers, h)
  const st = (v: number, set: (x: number) => void, name: string) => (
    <div className="p5-cb-step">
      <span>{name}</span>
      <Btn onClick={() => (set(Math.max(1, v - 1)), setLayers(1))}>−</Btn>
      <b>
        {v} {unitName}
      </b>
      <Btn onClick={() => (set(Math.min(6, v + 1)), setLayers(1))}>+</Btn>
    </div>
  )
  return (
    <Act more={<ActMore at={l * 100 + b * 10 + h} pages={() => taskPages({ task: <>How many 1-{unitName} cubes fill a {l} {unitName} × {b} {unitName} × {h} {unitName} cuboid?</>, lines: [`One layer: ${l} × ${b} = ${per} cubes || length × breadth`, `${h} layers || the height is ${h} ${unitName}`, `${per} × ${h} = *${per * h}* cubes || cubes in a layer × number of layers`, `Volume = ${l} × ${b} × ${h} = ${per * h} ${unitName}³ || length × breadth × height`], answer: `${per * h} ${unitName}³`, check: [`${b} × ${h} × ${l} = ${per * h} || any order gives the same volume`] })} />}
      tag="volume of a cuboid"
      scene="paper"
      prompt={<>How many 1-{unitName} cubes fill the cuboid? Count one layer, then the layers.</>}
      tools={
        <>
          <Btn tone="go" disabled={shown >= h} onClick={() => (setLayers(layers + 1), sfx.drop())}>
            add a layer
          </Btn>
          <Btn onClick={() => setLayers(1)}>start again</Btn>
        </>
      }
    >
      <div className="p5-cb">
        <div className="p5-cb-steps">
          {st(l, setL, 'length')}
          {st(b, setB, 'breadth')}
          {st(h, setH, 'height')}
        </div>
        <Cubes cubes={cuboidCubes(l, b, shown)} size={10} />
        <ol className="p5-cb-say">
          <li>
            cubes in one layer = {l} × {b} = <b>{per}</b>
          </li>
          <li>
            layers so far = <b>{shown}</b> of {h}
          </li>
          <li>
            cubes so far = {per} × {shown} = <b>{per * shown}</b>
          </li>
          {shown >= h && (
            <li className="is-done">
              Volume = {l} {unitName} × {b} {unitName} × {h} {unitName} = <b>{l * b * h} {unitName}³</b>
            </li>
          )}
        </ol>
      </div>
    </Act>
  )
}

/** The top, front and side views of a solid of unit cubes, worked out from the cubes themselves. */
export function viewsOf(cubes: Cube[]) {
  const xs = cubes.map((c) => c[0])
  const ys = cubes.map((c) => c[1])
  const zs = cubes.map((c) => c[2])
  const [x0, x1, y0, y1, z1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys), Math.max(...zs)]
  const has = (f: (c: Cube) => boolean) => cubes.some(f)
  const grid = (cols: number[], rows: number[], f: (c: number, r: number) => boolean) => rows.map((r) => cols.map((c) => f(c, r)))
  const rng = (a: number, b: number, rev = false) => {
    const out = [...Array(b - a + 1)].map((_, i) => a + i)
    return rev ? out.reverse() : out
  }
  return {
    top: grid(rng(x0, x1), rng(y0, y1), (x, y) => has((c) => c[0] === x && c[1] === y)),
    front: grid(rng(x0, x1), rng(0, z1, true), (x, z) => has((c) => c[0] === x && c[2] === z)),
    side: grid(rng(y0, y1, true), rng(0, z1, true), (y, z) => has((c) => c[1] === y && c[2] === z)),
  }
}

export const viewCount = (g: boolean[][]) => g.flat().filter(Boolean).length

function ViewGrid({ g, name }: { g: boolean[][]; name: string }) {
  return (
    <figure className="p5-view">
      <div className="p5-view-grid" style={{ gridTemplateColumns: `repeat(${g[0].length}, 1.3em)` }}>
        {g.flat().map((on, i) => (
          <i key={i} className={on ? 'is-on' : ''} />
        ))}
      </div>
      <figcaption>{name}</figcaption>
    </figure>
  )
}

export function Views({ cubes, which = ['top', 'front', 'side'] }: { cubes: Cube[]; which?: ('top' | 'front' | 'side')[] }) {
  const v = viewsOf(cubes)
  return (
    <div className="p5-views">
      {which.map((k) => (
        <ViewGrid key={k} g={v[k]} name={`${k} view`} />
      ))}
    </div>
  )
}

/** Where a ray from p (degrees anticlockwise from east) meets a ray from q. */
export function meet(p: P, d1: number, q: P, d2: number): P {
  const u: P = [Math.cos((d1 * Math.PI) / 180), -Math.sin((d1 * Math.PI) / 180)]
  const v: P = [Math.cos((d2 * Math.PI) / 180), -Math.sin((d2 * Math.PI) / 180)]
  const cr = (a: P, b: P) => a[0] * b[1] - a[1] * b[0]
  const qp: P = [q[0] - p[0], q[1] - p[1]]
  const t = cr(qp, v) / cr(u, v)
  return [p[0] + t * u[0], p[1] + t * u[1]]
}

/** Move a list of points so the figure starts at (pad, pad), and give its size. */
export function fit(pts: P[], pad = 1): { at: (p: P) => P; w: number; h: number } {
  const xs = pts.map((p) => p[0])
  const ys = pts.map((p) => p[1])
  const x0 = Math.min(...xs) - pad
  const y0 = Math.min(...ys) - pad
  return { at: (p) => [p[0] - x0, p[1] - y0], w: Math.max(...xs) - x0 + pad, h: Math.max(...ys) - y0 + pad }
}

export type Corner = { text?: string; right?: boolean; colour?: string }

/**
 * A triangle drawn from two of its angles: base corners first, top corner last.
 * Corner labels are arcs; `right` draws the square mark; `ticks` marks equal sides.
 */
export function tri(a: number, b: number, o: { names?: [string, string, string]; L?: number; at?: [Corner?, Corner?, Corner?]; ticks?: [number, number][]; fill?: string; extra?: (at: (p: P) => P, pts: [P, P, P]) => Partial<FigSpec> } = {}): FigSpec {
  const L = o.L ?? 10
  const A: P = [0, 0]
  const B: P = [L, 0]
  const C = meet(A, a, B, 180 - b)
  const f = fit([A, B, C])
  const pts = [A, B, C].map(f.at) as [P, P, P]
  const [pa, pb, pc] = pts
  const nb = [[pb, pc], [pc, pa], [pa, pb]] as [P, P][]
  const corners = o.at ?? []
  const arcs: NonNullable<FigSpec['arcs']> = []
  const rights: NonNullable<FigSpec['rights']> = []
  corners.forEach((c, i) => {
    if (!c) return
    if (c.right) rights.push({ at: pts[i], a: nb[i][0], b: nb[i][1] })
    else arcs.push({ at: pts[i], a: nb[i][0], b: nb[i][1], text: c.text, colour: c.colour, r: 1.1 })
  })
  const ex = o.extra?.(f.at, pts) ?? {}
  return {
    w: f.w,
    h: f.h,
    polys: [{ pts, fill: o.fill ?? '#ffe9b8' }, ...(ex.polys ?? [])],
    arcs: [...arcs, ...(ex.arcs ?? [])],
    rights: [...rights, ...(ex.rights ?? [])],
    marks: [...(o.ticks ?? []).map(([i, j]) => ({ a: pts[i], b: pts[j], ticks: 1 })), ...(ex.marks ?? [])],
    pts: [...(o.names ?? ['A', 'B', 'C']).map((n, i) => ({ at: pts[i], name: n })), ...(ex.pts ?? [])],
    segs: ex.segs,
    dims: ex.dims,
    texts: ex.texts,
  }
}

/** A trapezium with its top parallel to its base, drawn from its two base angles. */
export function trapPts(dAng: number, cAng: number, base = 10, h = 4): [P, P, P, P] {
  const D: P = [1, h + 1]
  const C: P = [1 + base, h + 1]
  const A: P = [D[0] + h / Math.tan((dAng * Math.PI) / 180), 1]
  const B: P = [C[0] - h / Math.tan((cAng * Math.PI) / 180), 1]
  return [A, B, C, D]
}
