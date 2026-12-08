import { useEffect, useState, type ReactNode } from 'react'
import './teach-draw.css'
import type { SlideDef } from './decks'
import { Eq } from './teach'
import { example } from './teach-comic'
import { FCircle, Grid } from './teach-vis'
import { AngleOnProtractor, CellFig, NETS, NamedAngle, NetFlat, NetPiece, Solid, type SCell } from './p4b'
import { angleSpec, figBody, figBox, meet, quadPts, quadSpec, toward, trapPts, tri, type FigSpec, type P } from './p5g'
import { arcPath, circleSpec } from './p6'

/**
 * Drawings that build themselves, for every worked example about shapes,
 * angles, solids, nets, symmetry, area and circles: each panel adds the next
 * part of the figure, and that part draws itself on as the panel appears.
 */

const INK = '#1d2238'
const RED = '#e8423f'
const BLUE = '#1f6fd0'
const GREEN = '#2f8a42'
const PURPLE = '#a03fc0'
const ORANGE = '#d97706'

type Part = Partial<Omit<FigSpec, 'w' | 'h'>>
const LISTS = ['polys', 'paths', 'segs', 'marks', 'rights', 'arcs', 'dims', 'pts', 'texts'] as const

/** Several parts of a figure laid on top of each other, as one figure. */
export function merge(base: FigSpec, ...parts: Part[]): FigSpec {
  const out: FigSpec = { ...base }
  for (const p of parts)
    for (const k of LISTS) {
      const add = p[k] as unknown[] | undefined
      if (add?.length) (out as Record<string, unknown>)[k] = [...(((out as Record<string, unknown>)[k] as unknown[]) ?? []), ...add]
    }
  return out
}

/** Only some of a figure's lists, for splitting a ready-made figure into steps. */
const only = (spec: FigSpec, ...keys: (typeof LISTS)[number][]): Part => Object.fromEntries(keys.map((k) => [k, spec[k]]))
const without = (spec: FigSpec, ...keys: (typeof LISTS)[number][]): FigSpec => ({ ...spec, ...Object.fromEntries(keys.map((k) => [k, []])) })

/**
 * A figure with a new part drawing itself on top. `base` is what is already
 * there; `add` is drawn on, line by line, when the panel appears. The box is
 * the base's, so every panel of one example is drawn at the same scale.
 */
export function Build({ base, add, size = 20 }: { base: FigSpec; add?: Part; size?: number }) {
  const b = figBox(base)
  // The base's shapes go in (unseen) with the new part, so labels sit on the same side as the rest.
  const ghost = (base.polys ?? []).map((p) => ({ ...p, fill: 'none', stroke: 'none' }))
  return (
    <svg className="p5-fig dr-fig" viewBox={`${b.x} ${b.y} ${b.w} ${b.h}`} style={{ width: `${size}em` }} aria-hidden>
      {figBody(base)}
      {add && <g className="dr-new">{figBody({ w: base.w, h: base.h, text: base.text, ...add, polys: [...ghost, ...(add.polys ?? [])] })}</g>}
    </svg>
  )
}

/** The steps of a construction: panel i shows steps 0 … i, with step i drawing itself on. */
const stepsOf = (base: FigSpec, steps: Part[]) => steps.map((add, i) => ({ base: merge(base, ...steps.slice(0, i)), add }))

/** A panel picture: the figure, and the working under it. */
const pic = (key: string, fig: ReactNode, maths?: string) => (
  <div key={key} className="dr-pic">
    {fig}
    {maths && <Eq size={maths.length > 30 ? 0.52 : maths.length > 22 ? 0.6 : 0.7}>{maths}</Eq>}
  </div>
)

const circ = (c: P, r: number) => `M ${c[0] - r} ${c[1]} a ${r} ${r} 0 1 0 ${2 * r} 0 a ${r} ${r} 0 1 0 ${-2 * r} 0`
const dotAt = (c: P, r = 0.28, fill = RED) => ({ d: circ(c, r), fill, stroke: 'none' })

// ===========================================================================
// Isometric drawing: front face, then the depth, then the back edges
// ===========================================================================

type V3 = [number, number, number]

/**
 * A cuboid drawn on isometric dot paper the way the book does it: the front
 * face first (counting dots across and up), then the slanting depth edges,
 * then the back edges. `upto` is how many of those three steps are drawn.
 */
export function IsoBuild({ l, w, h, upto, size = 15 }: { l: number; w: number; h: number; upto: 1 | 2 | 3; size?: number }) {
  const u = 30
  const c = Math.cos(Math.PI / 6) * u
  const s = u / 2
  const pr = ([x, y, z]: V3): P => [(x - y) * c, (x + y) * s - z * u]
  const V: V3[] = [[0, 0, 0], [l, 0, 0], [l, w, 0], [0, w, 0], [0, 0, h], [l, 0, h], [l, w, h], [0, w, h]]
  const ps = V.map(pr)
  // The front face is the one at y = w; the depth goes back along y.
  const steps: [number, number][][] = [
    [[3, 2], [2, 6], [6, 7], [7, 3]],
    [[2, 1], [6, 5], [7, 4]],
    [[1, 5], [5, 4]],
  ]
  const faces = [[3, 2, 6, 7], [4, 5, 6, 7], [1, 2, 6, 5]]
  const A0 = Math.floor(Math.min(...ps.map((p) => p[0] / c))) - 2
  const A1 = Math.ceil(Math.max(...ps.map((p) => p[0] / c))) + 2
  let B0 = Math.floor(Math.min(...ps.map((p) => p[1] / s))) - 3
  const B1 = Math.ceil(Math.max(...ps.map((p) => p[1] / s))) + 3
  if (Math.abs(A0 + B0) % 2) B0 -= 1
  const dots: P[] = []
  for (let a = A0; a <= A1; a++) for (let b = B0; b <= B1; b++) if (Math.abs(a + b) % 2 === 0) dots.push([a * c, b * s])
  // Numbers beside each dot counted: across the front, up the front, back along the depth.
  const counts: { at: P; n: number; colour: string; step: number }[] = []
  const along = (from: V3, d: V3, n: number, off: P, colour: string, step: number) => {
    for (let i = 1; i <= n; i++) {
      const p = pr([from[0] + d[0] * i, from[1] + d[1] * i, from[2] + d[2] * i])
      counts.push({ at: [p[0] + off[0], p[1] + off[1]], n: i, colour, step })
    }
  }
  along([0, w, 0], [1, 0, 0], l, [-6, 20], BLUE, 1)
  along([0, w, 0], [0, 0, 1], h, [-20, 4], RED, 1)
  along([l, w, h], [0, -1, 0], w, [-9, -15], GREEN, 2)
  const colourOf = (step: number) => (step === upto ? [ORANGE, GREEN, PURPLE][step - 1] : INK)
  return (
    <svg className="p4-iso dr-fig" viewBox={`${A0 * c} ${B0 * s} ${(A1 - A0) * c} ${(B1 - B0) * s}`} style={{ width: `${size}em` }} aria-hidden>
      {dots.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="2.4" fill="#9aa3b5" />
      ))}
      {upto === 3 && (
        <g className="dr-new">
          {faces.map((f, i) => (
            <polygon key={i} points={f.map((k) => ps[k].join(',')).join(' ')} fill={['#ffd9a0', '#ffe9c2', '#ffc070'][i]} stroke="none" />
          ))}
        </g>
      )}
      {upto < 3 && (
        <g className={upto === 1 ? 'dr-new' : undefined}>
          <polygon points={faces[0].map((k) => ps[k].join(',')).join(' ')} fill="#ffe9c2" stroke="none" />
        </g>
      )}
      {steps.slice(0, upto).map((edges, si) => (
        <g key={si} className={si === upto - 1 ? 'dr-new' : undefined}>
          {edges.map(([a, b], i) => (
            <line key={i} pathLength={1} x1={ps[a][0]} y1={ps[a][1]} x2={ps[b][0]} y2={ps[b][1]} stroke={colourOf(si + 1)} strokeWidth="4" strokeLinecap="round" />
          ))}
        </g>
      ))}
      {counts
        .filter((t) => t.step === upto)
        .map((t, i) => (
          <g key={`c${i}`} className="dr-new">
            <text x={t.at[0]} y={t.at[1]} fontSize="15" fontWeight="800" textAnchor="middle" dominantBaseline="central" fill={t.colour} stroke="#fff" strokeWidth="4" paintOrder="stroke" style={{ fontFamily: 'var(--lx-clean)' }}>
              {t.n}
            </text>
          </g>
        ))}
    </svg>
  )
}

// ===========================================================================
// Cubes stacked, drawn in 3D, and a net folding up by itself
// ===========================================================================

/** Unit cubes at whole-number places, drawn back to front so near cubes hide far ones. */
export function IsoCubes({ cubes, size = 12, hi }: { cubes: V3[]; size?: number; hi?: V3[] }) {
  const u = 30
  const c = Math.cos(Math.PI / 6) * u
  const s = u / 2
  const pr = ([x, y, z]: V3): P => [(x - y) * c, (x + y) * s - z * u]
  const sorted = [...cubes].sort((a, b) => a[0] + a[1] + a[2] - (b[0] + b[1] + b[2]) || a[2] - b[2])
  const all = cubes.flatMap(([x, y, z]) => [pr([x, y, z]), pr([x + 1, y + 1, z]), pr([x, y, z + 1]), pr([x + 1, y, z]), pr([x, y + 1, z])])
  const x0 = Math.min(...all.map((p) => p[0])) - 6
  const x1 = Math.max(...all.map((p) => p[0])) + 6
  const y0 = Math.min(...all.map((p) => p[1])) - 6
  const y1 = Math.max(...all.map((p) => p[1])) + 6
  const isHi = (q: V3) => hi?.some((h) => h[0] === q[0] && h[1] === q[1] && h[2] === q[2])
  return (
    <svg className="dr-fig" viewBox={`${x0} ${y0} ${x1 - x0} ${y1 - y0}`} style={{ width: `${size}em` }} aria-hidden>
      {sorted.map(([x, y, z], i) => {
        const top = [[x, y, z + 1], [x + 1, y, z + 1], [x + 1, y + 1, z + 1], [x, y + 1, z + 1]] as V3[]
        const right = [[x + 1, y, z], [x + 1, y + 1, z], [x + 1, y + 1, z + 1], [x + 1, y, z + 1]] as V3[]
        const front = [[x, y + 1, z], [x + 1, y + 1, z], [x + 1, y + 1, z + 1], [x, y + 1, z + 1]] as V3[]
        const tint = isHi([x, y, z]) ? ['#9fd0ff', '#5fa8f0', '#7dbbf7'] : ['#ffe2ad', '#f0a94a', '#ffc36e']
        return (
          <g key={i} stroke={INK} strokeWidth="2.2" strokeLinejoin="round">
            <polygon points={top.map((q) => pr(q).join(',')).join(' ')} fill={tint[0]} />
            <polygon points={right.map((q) => pr(q).join(',')).join(' ')} fill={tint[1]} />
            <polygon points={front.map((q) => pr(q).join(',')).join(' ')} fill={tint[2]} />
          </g>
        )
      })}
    </svg>
  )
}

const ease = (x: number) => (x < 0.5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2)

/** A net that folds itself up into its solid, holds, then opens out again, over and over. */
export function NetAuto({ net, spin = -30 }: { net: string; spin?: number }) {
  const [t, setT] = useState(0)
  useEffect(() => {
    let raf = 0
    const t0 = performance.now()
    const loop = (now: number) => {
      const T = ((now - t0) / 1000) % 7
      setT(T < 1.2 ? 0 : T < 3 ? ease((T - 1.2) / 1.8) : T < 5 ? 1 : T < 6.8 ? 1 - ease((T - 5) / 1.8) : 0)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [])
  const n = NETS[net]
  return (
    <div className="p4-netwrap dr-net">
      <div className="p4-netstage" style={{ transform: `rotateX(58deg) rotateZ(${spin}deg)` }}>
        <div className="p4-netroot" style={{ width: `${n.base.w}em`, height: `${n.base.h}em` }}>
          <NetPiece face={n.base} t={t} />
        </div>
      </div>
    </div>
  )
}

// ===========================================================================
// The figures, built step by step
// ===========================================================================

const arc = (from: number, to: number, text: string, colour?: string, big?: boolean) => ({ from, to, text, colour, big })
const T15 = 1.5

/** An angle figure from angleSpec, as a base (lines, letters, the arcs we know) and new arcs to draw on. */
function angleSteps(o: Parameters<typeof angleSpec>[0], known: number[], later: number[][]) {
  const full = { ...angleSpec(o), text: T15 }
  const arcs = full.arcs ?? []
  const base: FigSpec = { ...full, arcs: known.map((i) => arcs[i]), rights: full.rights }
  return { base, adds: later.map((ix) => ({ arcs: ix.map((i) => arcs[i]) })) }
}

/** The same angle figure with some arcs' words changed (a ? becomes its answer). */
const relabel = (o: Parameters<typeof angleSpec>[0], texts: Record<number, [string, string?]>) => ({
  ...o,
  arcs: (o.arcs ?? []).map((a, i) => (texts[i] ? { ...a, text: texts[i][0], colour: texts[i][1] ?? a.colour } : a)),
})

// ---- Angles on a straight line: 55°, x, 70°
const LINE_O = { rays: [0, 55, 110, 180], arcs: [arc(0, 1, '55°', RED), arc(1, 2, 'x', BLUE), arc(2, 3, '70°', PURPLE)], names: ['B', '', '', 'A'], h: 7, at: [6, 5.8] as P }
const LINE_A = angleSteps(LINE_O, [0, 1, 2], [])
const LINE_B = angleSteps(relabel(LINE_O, { 1: ['55°', GREEN] }), [0, 2], [[1]])

// ---- Two lines cross: 35°, then the opposite angle, then the two next to it
const CROSS_O = { rays: [0, 35, 180, 215], arcs: [arc(0, 1, '35°', RED), arc(2, 3, '35°', RED), arc(1, 2, '145°', BLUE), arc(3, 0, '145°', BLUE)], names: ['B', 'C', 'A', 'D'] }
const CROSS = angleSteps(CROSS_O, [0], [[1], [2, 3]])

// ---- Angles at a point: 90°, 110°, x
const POINT_O = { rays: [0, 90, 200], arcs: [arc(1, 2, '110°', BLUE), arc(2, 0, 'x', RED)], rights: [[0, 1]] as [number, number][], o: '' }
const POINT_A = angleSteps(POINT_O, [0, 1], [])
const POINT_B = angleSteps(relabel(POINT_O, { 1: ['160°', GREEN] }), [0], [[1]])

const figOf = (spec: FigSpec, size = 18) => <Build base={{ ...spec, text: spec.text ?? T15 }} size={size} />

// ---- Triangles
const TRI_RI = tri(45, 45, { names: ['B', 'C', 'A'], at: [{ text: '45°', colour: BLUE }, { text: '45°', colour: BLUE }, { right: true }], ticks: [[0, 2], [1, 2]] })
const TRI_SUM = tri(62, 75, { names: ['B', 'C', 'A'], at: [{ text: '62°', colour: RED }, { text: '75°', colour: BLUE }, { text: '?', colour: INK }] })
const TRI_SUM_ANS = tri(62, 75, { names: ['B', 'C', 'A'], at: [undefined, undefined, { text: '43°', colour: GREEN }] })

// ---- Four-sided figures
const PG = quadPts('parallelogram', 55)
const PG_BASE = quadSpec(PG, { kind: 'parallelogram', angles: ['125°', '', '', ''], marks: true })
const PG_D = quadSpec(PG, { angles: ['', '', '', '55°'] })
const PG_BC = quadSpec(PG, { angles: ['', '55°', '125°', ''] })
const RH = quadPts('rhombus', 62)
const RH_BASE = quadSpec(RH, { kind: 'rhombus', angles: false })
const rhSides = (() => {
  const S = RH_BASE.polys![0].pts
  return S.map((p, i) => ({ a: p, b: S[(i + 1) % 4], text: '9 cm', off: 1.1, colour: GREEN }))
})()
const TZ = trapPts(70, 116)
const TZ_BASE = quadSpec(TZ, { kind: 'trapezium', names: ['P', 'Q', 'R', 'S'], angles: ['', '64°', '?', ''] })
const TZ_R = quadSpec(TZ, { names: ['P', 'Q', 'R', 'S'], angles: ['', '', '116°', ''] })

// ---- A square and its four corners; a rectangle's sides
const SQ: P[] = [[2, 2], [10, 2], [10, 10], [2, 10]]
const SQ_BASE: FigSpec = { w: 12, h: 12, text: T15, polys: [{ pts: SQ, fill: '#e6f0ff' }] }
const cornerRights = (pts: P[]) => pts.map((p, i) => ({ at: p, a: pts[(i + 3) % pts.length], b: pts[(i + 1) % pts.length] }))
const cornerNums = (pts: P[], c: P, colour = RED) => pts.map((p, i) => ({ at: [p[0] + (p[0] - c[0]) * 0.22, p[1] + (p[1] - c[1]) * 0.22] as P, text: String(i + 1), colour, bold: true, size: 1.5 }))
const sideNums = (pts: P[], c: P, colour = BLUE) =>
  pts.map((p, i) => {
    const q = pts[(i + 1) % pts.length]
    const m: P = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
    const d = Math.hypot(m[0] - c[0], m[1] - c[1]) || 1
    return { at: [m[0] + ((m[0] - c[0]) / d) * 1.2, m[1] + ((m[1] - c[1]) / d) * 1.2] as P, text: String(i + 1), colour, bold: true, size: 1.5 }
  })

const RECT: P[] = [[1.5, 2], [12.5, 2], [12.5, 8.5], [1.5, 8.5]]
const RECT_BASE: FigSpec = { w: 14, h: 10.5, text: T15, polys: [{ pts: RECT, fill: '#e6f0ff' }], pts: [{ at: RECT[0], name: 'A' }, { at: RECT[1], name: 'B' }, { at: RECT[2], name: 'C' }, { at: RECT[3], name: 'D' }] }
const thick = (a: P, b: P, colour: string) => ({ a, b, colour, sw: 0.32 })

// ---- An obtuse angle and the right-angle checker
const VX: P = [5, 9]
const OBT_BASE: FigSpec = { w: 15, h: 11, text: T15, segs: [{ a: VX, b: [14, 9], sw: 0.2 }, { a: VX, b: toward(VX, 125, 7.5), sw: 0.2 }] }
const CHECKER: Part = { polys: [{ pts: [VX, [VX[0] + 3.4, VX[1]], [VX[0] + 3.4, VX[1] - 3.4], [VX[0], VX[1] - 3.4]], fill: '#bfe3c8', stroke: GREEN, sw: 0.14 }], texts: [{ at: [VX[0] + 4.6, VX[1] - 4.4], text: 'checker', colour: GREEN, size: 0.8 }] }
const OBT_ARC: Part = { arcs: [{ at: VX, a: [14, 9], b: toward(VX, 125, 7.5), text: 'obtuse', colour: RED, r: 1.6 }] }

// ---- A window frame
const WIN_BASE: FigSpec = { w: 12, h: 12, text: T15, polys: [{ pts: [[1, 1], [11, 1], [11, 11], [1, 11]], fill: '#dff1ff', sw: 0.3 }] }
const WIN_H: Part = { segs: [thick([1, 6], [11, 6], BLUE), thick([1, 1], [11, 1], BLUE), thick([1, 11], [11, 11], BLUE)], texts: [{ at: [6, 3.5], text: 'horizontal', colour: BLUE, size: 0.95, bold: true }] }
const WIN_V: Part = { segs: [thick([6, 1], [6, 11], RED), thick([1, 1], [1, 11], RED), thick([11, 1], [11, 11], RED)], texts: [{ at: [3.5, 8.6], text: 'vertical', colour: RED, size: 0.95, bold: true }] }
const WIN_R: Part = { rights: [{ at: [6, 6], a: [11, 6], b: [6, 1] }, { at: [6, 6], a: [1, 6], b: [6, 11] }] }

// ---- A square pyramid: its faces, then its edges, then its corners
const PA: P = [1.5, 10]
const PB: P = [9.5, 10]
const PC: P = [12.5, 7.4]
const PD: P = [4.5, 7.4]
const PE: P = [7, 1]
const PYR_BASE: FigSpec = { w: 14, h: 11.5, text: T15 }
const PYR_FACES: Part = {
  polys: [
    { pts: [PA, PB, PE], fill: '#ffd9a0', sw: 0.12 },
    { pts: [PB, PC, PE], fill: '#ffc070', sw: 0.12 },
    { pts: [PA, PD, PE], fill: 'none', dash: true, sw: 0.08 },
    { pts: [PD, PC, PE], fill: 'none', dash: true, sw: 0.08 },
  ],
}
const PYR_EDGES: Part = {
  segs: [
    { a: PA, b: PB, colour: RED, sw: 0.24 },
    { a: PB, b: PC, colour: RED, sw: 0.24 },
    { a: PA, b: PE, colour: BLUE, sw: 0.24 },
    { a: PB, b: PE, colour: BLUE, sw: 0.24 },
    { a: PC, b: PE, colour: BLUE, sw: 0.24 },
    { a: PA, b: PD, colour: RED, sw: 0.16, dash: true },
    { a: PD, b: PC, colour: RED, sw: 0.16, dash: true },
    { a: PD, b: PE, colour: BLUE, sw: 0.16, dash: true },
  ],
}
const PYR_CORNERS: Part = { paths: [PA, PB, PC, PD, PE].map((p) => dotAt(p, 0.42, GREEN)) }

// ---- Squares and triangles for P1
const TRI1: P[] = [[6, 1.5], [11, 10], [1, 10]]
const TRI1_BASE: FigSpec = { w: 12, h: 11.5, text: T15, polys: [{ pts: TRI1, fill: '#ffe9b8' }] }
const TRI1_C: P = [6, 7.2]

// ---- Copying a square on dot paper
const DOTS_BASE: FigSpec = { w: 6, h: 5, text: 2.4, dotgrid: true }
const D0: P = [2, 4]
const D1: P = [4, 4]
const D2: P = [4, 2]
const D3: P = [2, 2]
const COPY_STEPS: Part[] = [
  { segs: [{ a: D0, b: D1, colour: BLUE, sw: 0.14 }], texts: [{ at: [3, 4.55], text: '1', colour: BLUE, bold: true, size: 0.9 }, { at: [4, 4.55], text: '2', colour: BLUE, bold: true, size: 0.9 }], paths: [dotAt(D0, 0.16, INK)] },
  { segs: [{ a: D1, b: D2, colour: RED, sw: 0.14 }], texts: [{ at: [4.5, 3], text: '1', colour: RED, bold: true, size: 0.9 }, { at: [4.5, 2], text: '2', colour: RED, bold: true, size: 0.9 }] },
  { segs: [{ a: D2, b: D3, colour: GREEN, sw: 0.14 }, { a: D3, b: D0, colour: PURPLE, sw: 0.14 }], polys: [{ pts: [D0, D1, D2, D3], fill: '#ffe9b8', stroke: 'none' }] },
]

// ---- A letter D: one straight side, one curved
const LETTER_D: FigSpec = { w: 10, h: 12, text: T15 }
const D_STRAIGHT: Part = { segs: [{ a: [3, 1.5], b: [3, 10.5], colour: BLUE, sw: 0.5 }], texts: [{ at: [0.4, 6], text: 'straight', colour: BLUE, size: 1.2, anchor: 'middle' }] }
const D_CURVE: Part = { paths: [{ d: 'M 3 1.5 C 10.5 1.5 10.5 10.5 3 10.5', stroke: RED, sw: 0.5 }], texts: [{ at: [9.6, 6], text: 'curved', colour: RED, size: 1.2 }] }

// ---- Areas and perimeters
const box = (x: number, y: number, w: number, h: number): P[] => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]]
const PEN = box(2, 2, 9, 9)
const PEN_BASE: FigSpec = { w: 13, h: 13, text: T15, polys: [{ pts: PEN, fill: '#d9f2c9' }], dims: PEN.map((p, i) => ({ a: p, b: PEN[(i + 1) % 4], text: '9 m', off: 1 })), marks: PEN.map((p, i) => ({ a: p, b: PEN[(i + 1) % 4], ticks: 1 })) }
const ROUND = (pts: P[], colour = RED): Part => ({ polys: [{ pts, fill: 'none', stroke: colour, sw: 0.34 }] })
const FLOOR = box(1.5, 2, 10, 8)
const FLOOR_BASE: FigSpec = { w: 13, h: 11.5, text: T15, polys: [{ pts: FLOOR, fill: '#ffe9c2' }], dims: [{ a: FLOOR[0], b: FLOOR[1], text: '5 m', off: 1 }, { a: FLOOR[1], b: FLOOR[2], text: '4 m', off: 1.3 }] }
const FLOOR_GRID: Part = { segs: [...[1, 2, 3, 4].map((i) => ({ a: [1.5 + 2 * i, 2] as P, b: [1.5 + 2 * i, 10] as P, colour: '#c9a46a', sw: 0.07 })), ...[1, 2, 3].map((i) => ({ a: [1.5, 2 + 2 * i] as P, b: [11.5, 2 + 2 * i] as P, colour: '#c9a46a', sw: 0.07 }))] }
const SQ81 = box(2.5, 2, 9, 9)
const SQ81_BASE: FigSpec = { w: 14, h: 12.5, text: T15, polys: [{ pts: SQ81, fill: '#e6f0ff' }], texts: [{ at: [7, 6.5], text: '81 cm²', bold: true, size: 1.2 }] }
const SQ81_SIDES: Part = { dims: SQ81.map((p, i) => ({ a: p, b: SQ81[(i + 1) % 4], text: '9 cm', off: 1, colour: GREEN })) }
const R54 = box(1.5, 2.5, 11, 7)
const R54_BASE: FigSpec = { w: 14, h: 11.5, text: T15, polys: [{ pts: R54, fill: '#ffe9c2' }], texts: [{ at: [7, 6], text: '54 cm²', bold: true, size: 1.2 }], dims: [{ a: R54[0], b: R54[1], text: '9 cm', off: 1 }] }
const R54_B: Part = { dims: [{ a: R54[1], b: R54[2], text: '6 cm', off: 1.4, colour: GREEN }] }
const L_PTS: P[] = [[1, 1], [7, 1], [7, 4.5], [11, 4.5], [11, 8], [1, 8]]
const L_BASE: FigSpec = { w: 12, h: 9, text: T15, polys: [{ pts: L_PTS, fill: '#ffe9c2' }], dims: [{ a: [1, 8], b: [11, 8], text: '10 cm', off: 1 }, { a: [1, 1], b: [1, 8], text: '7 cm', off: 1.3 }] }
const L_MOVE: Part = {
  polys: [{ pts: [[1, 1], [11, 1], [11, 8], [1, 8]], fill: 'none', stroke: BLUE, dash: true, sw: 0.12 }],
  segs: [thick([7, 4.5], [11, 4.5], RED), thick([7, 1], [7, 4.5], RED)],
  texts: [{ at: [9, 2.7], text: '↗ moved out', colour: RED, size: 0.75 }],
}
const LA: P[] = [[1, 1], [5.5, 1], [5.5, 4], [10, 4], [10, 10], [1, 10]]
const LA_BASE: FigSpec = {
  w: 11.5,
  h: 11,
  text: T15,
  polys: [{ pts: LA, fill: '#fff' }],
  dims: [{ a: [1, 10], b: [10, 10], text: '6 cm', off: 1 }, { a: [10, 4], b: [10, 10], text: '4 cm', off: 1.3 }, { a: [1, 1], b: [5.5, 1], text: '3 cm', off: 1 }, { a: [1, 1], b: [1, 4], text: '2 cm', off: 1.3 }],
}
const LA_A: Part = { polys: [{ pts: box(1, 4, 9, 6), fill: '#ffd9a0', sw: 0.08 }], segs: [{ a: [1, 4], b: [5.5, 4], dash: true, colour: RED, sw: 0.14 }], texts: [{ at: [5.5, 7], text: 'A', bold: true, size: 1.4, colour: ORANGE }] }
const LA_B: Part = { polys: [{ pts: box(1, 1, 4.5, 3), fill: '#bfe3ff', sw: 0.08 }], texts: [{ at: [3.25, 2.5], text: 'B', bold: true, size: 1.4, colour: BLUE }] }

// ---- A triangle's base and height
const HA: P = [4, 1.5]
const HB: P = [1, 9]
const HC: P = [12, 9]
const HD: P = [4, 9]
const BH_BASE: FigSpec = { w: 13, h: 10.5, text: T15, polys: [{ pts: [HA, HB, HC], fill: '#ffe9b8' }], pts: [{ at: HA, name: 'A' }, { at: HB, name: 'B' }, { at: HC, name: 'C' }], segs: [{ a: HB, b: HC, colour: BLUE, sw: 0.3 }], texts: [{ at: [8.5, 9.9], text: 'base', colour: BLUE, size: 0.8 }] }
const BH_H: Part = { segs: [{ a: HA, b: HD, colour: RED, sw: 0.22 }], rights: [{ at: HD, a: HA, b: HC }], pts: [{ at: HD, name: 'D', dx: 0, dy: 1 }], texts: [{ at: [5.6, 5.2], text: 'height', colour: RED, size: 0.8, anchor: 'start' }] }

// ---- Circles
const CO: P = [6, 6]
const QO: P = [1.5, 11]
const Q_BASE: FigSpec = { w: 12.5, h: 12.5, text: T15, paths: [{ d: `M ${QO[0]} ${QO[1]} L ${QO[0] + 9} ${QO[1]} A 9 9 0 0 0 ${QO[0]} ${QO[1] - 9} Z`, fill: '#fff3d6', stroke: 'none', under: true }] }
const Q_ARC: Part = { paths: [{ d: arcPath(QO, 9, 0, 90), stroke: RED, sw: 0.36 }], texts: [{ at: [9.6, 3.6], text: '11 cm', colour: RED, bold: true }] }
const Q_RADII: Part = { segs: [thick(QO, [QO[0] + 9, QO[1]], BLUE), thick(QO, [QO[0], QO[1] - 9], BLUE)], dims: [{ a: QO, b: [QO[0] + 9, QO[1]], text: '7 cm', off: 1, colour: BLUE }, { a: QO, b: [QO[0], QO[1] - 9], text: '7 cm', off: 1.3, colour: BLUE }] }
const SEMI_BASE: FigSpec = { w: 12, h: 8, text: T15, paths: [{ d: `M 1 6.5 A 5 5 0 0 1 11 6.5 Z`, fill: '#fff3d6', stroke: INK }], dims: [{ a: [1, 6.5], b: [11, 6.5], text: '14 cm', off: 1.1 }] }
const SEMI_R: Part = { segs: [thick([6, 6.5], [11, 6.5], GREEN)], texts: [{ at: [8.5, 5.6], text: 'r = 7 cm', colour: GREEN, size: 0.75 }], paths: [dotAt([6, 6.5], 0.2, INK)] }
const SEMI_HALF: Part = { paths: [{ d: `M 1 6.5 A 5 5 0 0 1 11 6.5 Z`, fill: '#ffc070', stroke: RED, sw: 0.24 }], texts: [{ at: [6, 4.2], text: '77 cm²', bold: true, size: 1.1 }] }

// ---- A cuboid in oblique view, with its edges named
const OB = { x: 1.5, y: 4.5, l: 8, h: 5, dx: 3, dy: -2.6 }
const cub = (o = OB) => {
  const f = box(o.x, o.y, o.l, o.h)
  const back = f.map(([x, y]) => [x + o.dx, y + o.dy] as P)
  return { f, back }
}
const { f: CF, back: CB } = cub()
const CUBOID_BASE: FigSpec = {
  w: 13.5,
  h: 11,
  text: T15,
  polys: [
    { pts: [CF[0], CF[1], CB[1], CB[0]], fill: '#ffe9c2' },
    { pts: [CF[1], CF[2], CB[2], CB[1]], fill: '#ffd9a0' },
    { pts: CF, fill: '#fff3d6' },
  ],
  segs: [{ a: CB[3], b: CB[0], dash: true, colour: '#6b7285' }, { a: CB[3], b: CB[2], dash: true, colour: '#6b7285' }, { a: CB[3], b: CF[3], dash: true, colour: '#6b7285' }],
}
const CUBOID_DIMS = (len: string) => [
  { a: CF[3], b: CF[2], text: len, off: 1.1 },
  { a: CF[2], b: CB[2], text: '10 cm', off: 1.1 },
  { a: CF[0], b: CF[3], text: '6 cm', off: 1.3 },
]
const CUBOID_END: Part = { polys: [{ pts: [CF[1], CF[2], CB[2], CB[1]], fill: '#9fd0ff', stroke: BLUE, sw: 0.18 }], texts: [{ at: [11, 5.7], text: '60 cm²', colour: BLUE, bold: true, size: 0.7 }] }
const TANK_BASE: FigSpec = { ...CUBOID_BASE, polys: CUBOID_BASE.polys!.map((p, i) => ({ ...p, fill: ['#cfeaff', '#a9d8ff', '#dff1ff'][i] })), dims: [{ a: CF[0], b: CF[3], text: '30 cm', off: 1.3 }] }
const TANK_FLOOR: Part = { polys: [{ pts: [CF[3], CF[2], CB[2], CB[3]], fill: '#ffd166', stroke: ORANGE, sw: 0.2 }], texts: [{ at: [7.5, 8.4], text: 'base area', colour: ORANGE, bold: true, size: 0.8 }] }

// ---- Sorting shapes
const Shape = ({ kind, colour, size = 2.6 }: { kind: 'circle' | 'triangle'; colour: string; size?: number }) => (
  <svg viewBox="0 0 40 40" style={{ width: `${size}em` }} aria-hidden>
    {kind === 'circle' ? <circle cx="20" cy="20" r="16" fill={colour} stroke={INK} strokeWidth="2.5" /> : <polygon points="20,4 37,35 3,35" fill={colour} stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />}
  </svg>
)
const Group = ({ name, children }: { name: string; children: ReactNode }) => (
  <div className="dr-group dr-in">
    <div className="dr-row">{children}</div>
    <b>{name}</b>
  </div>
)

// ---- Halves and forming shapes
const HALF_APART: FigSpec = { w: 14, h: 8, text: T15, paths: [{ d: 'M 1 4.2 A 3.6 3.6 0 0 1 8.2 4.2 Z', fill: '#ffc070' }, { d: 'M 5.8 4.8 A 3.6 3.6 0 0 0 13 4.8 Z', fill: '#9fd0ff' }] }
const HALF_JOIN: FigSpec = { w: 14, h: 8, text: T15, paths: [{ d: 'M 3.4 4 A 3.6 3.6 0 0 1 10.6 4 Z', fill: '#ffc070' }, { d: 'M 3.4 4 A 3.6 3.6 0 0 0 10.6 4 Z', fill: '#9fd0ff' }] }
const TWO_TRI: FigSpec = { w: 16, h: 8, text: T15, polys: [{ pts: [[1, 1], [7, 1], [1, 7]], fill: '#ffc070' }, { pts: [[7, 1], [7, 7], [1, 7]], fill: '#9fd0ff' }] }
const FOUR_TRI: Part = { polys: [{ pts: [[8.5, 1], [14.5, 1], [8.5, 7]], fill: '#b7e86a' }, { pts: [[14.5, 1], [14.5, 7], [8.5, 7]], fill: '#ff8cb6' }] }

// ---- Symmetry
const H_CELLS: SCell[] = [0, 1, 2, 3, 4].flatMap((y) => [[0, y], [4, y]] as SCell[]).concat([[1, 2], [2, 2], [3, 2]])

/** Every geometry worked example, keyed by section; these replace the text-only ones. */
export const GEO_EX: Record<string, SlideDef> = {
  // ------------------------------------------------------------- P1
  'tb1a-c4-common': example('x-wk', 'Name the shape', 'A shape has 4 sides. All 4 sides are the *same length*. What is it?', [
    ['kai', 'Count the sides: 1, 2, 3, 4.', pic('a', <Build base={SQ_BASE} add={{ texts: sideNums(SQ, [6, 6]) }} size={14} />, '4 sides → square or rectangle'), null, { top: true }],
    ['jessie', 'The marks show all 4 sides are the same length.', pic('b', <Build base={merge(SQ_BASE, { texts: sideNums(SQ, [6, 6]) })} add={{ marks: SQ.map((p, i) => ({ a: p, b: SQ[(i + 1) % 4], ticks: 1, colour: RED })) }} size={14} />, 'equal sides → square'), null, { top: true }],
  ], { payoff: <span>It is a <b>square</b>.</span> }),
  'tb1a-c4-know': example('x-wk', 'Count sides and corners', 'How many sides and corners does a triangle have?', [
    ['kai', 'Trace each straight side: 1, 2, 3.', pic('a', <Build base={TRI1_BASE} add={{ texts: sideNums(TRI1, TRI1_C) }} size={14} />, '3 sides'), null, { top: true }],
    ['jessie', 'Touch each corner, where two sides meet.', pic('b', <Build base={TRI1_BASE} add={{ paths: TRI1.map((p) => dotAt(p, 0.45)), texts: cornerNums(TRI1, TRI1_C) }} size={14} />, '3 corners'), null, { top: true }],
  ], { payoff: <span>A triangle: <b>3 sides, 3 corners</b>.</span> }),
  'tb1a-c4-group': example('x-wk', 'Sort two ways', 'A red circle, a blue circle and a red triangle. Sort them.', [
    ['kai', 'By shape: the circles go together.', pic('a', <div className="dr-row"><Group name="circles"><Shape kind="circle" colour="#ff6b6b" /><Shape kind="circle" colour="#5fa8f0" /></Group><Group name="triangles"><Shape kind="triangle" colour="#ff6b6b" /></Group></div>), null, { top: true }],
    ['jessie', 'By colour: the red ones go together.', pic('b', <div className="dr-row"><Group name="red"><Shape kind="circle" colour="#ff6b6b" /><Shape kind="triangle" colour="#ff6b6b" /></Group><Group name="blue"><Shape kind="circle" colour="#5fa8f0" /></Group></div>), null, { top: true }],
  ], { payoff: <span>The same shapes can be sorted in <b>more than one way</b>.</span> }),
  'tb1a-c4-halfq': example('x-wk', 'Halves make a whole', 'How many half circles make a whole circle?', [
    ['kai', 'A half is 1 of 2 equal parts.', pic('a', <Build base={{ w: 14, h: 8 }} add={only(HALF_APART, 'paths')} size={15} />, '2 halves'), null, { top: true }],
    ['jessie', 'Put the 2 halves back together.', pic('b', <Build base={{ w: 14, h: 8 }} add={only(HALF_JOIN, 'paths')} size={15} />, '1/2 + 1/2 = 1 whole'), null, { top: true }],
  ], { payoff: <span><b>2 halves</b> or <b>4 quarters</b> make a whole circle.</span> }),
  'tb1a-c4-form': example('x-wk', 'Build a rectangle', 'Make a rectangle from triangles.', [
    ['kai', '2 triangles make a square.', pic('a', <Build base={{ w: 16, h: 8, text: T15 }} add={only(TWO_TRI, 'polys')} size={17} />, '2 triangles = 1 square'), null, { top: true }],
    ['jessie', '2 more triangles make another square. Side by side: a rectangle!', pic('b', <Build base={merge({ w: 16, h: 8, text: T15 }, only(TWO_TRI, 'polys'))} add={FOUR_TRI} size={17} />, '4 triangles = 1 rectangle'), null, { top: true }],
  ], { payoff: <span>4 triangles can make a <b>rectangle</b>.</span> }),
  'tb1a-c4-copy': example('x-wk', 'Copy a square', 'Copy a square with sides 2 dots across and 2 dots up.', stepsOf(DOTS_BASE, COPY_STEPS).map((st, i): Parameters<typeof example>[3][number] => [
    (['kai', 'jessie', 'pip'] as const)[i],
    ['Start at a dot. Count 2 dots across.', 'Count 2 dots up.', 'Count 2 dots back, then join to the start.'][i],
    pic(String(i), <Build base={st.base} add={st.add} size={13} />, ['across: 2', 'up: 2', '4 sides, all 2 dots long'][i]),
    null,
    { top: true },
  ])),
  'tb1b-c11-curves': example('x-wk', 'Straight or curved?', 'Does the letter D have straight lines, curves or both?', [
    ['kai', 'The left side does not bend: it is straight.', pic('a', <Build base={LETTER_D} add={D_STRAIGHT} size={11} />), null, { top: true }],
    ['jessie', 'The right side bends round: it is curved.', pic('b', <Build base={merge(LETTER_D, D_STRAIGHT)} add={D_CURVE} size={11} />), null, { top: true }],
  ], { payoff: <span>D has <b>both</b>: 1 straight line and 1 curve.</span> }),

  // ------------------------------------------------------------- P2
  'tb2b-c11-hq': example('x-wk', 'Name the fraction', 'A cake is cut into 4 equal parts. Tom eats 1. What fraction did he eat?', [
    ['kai', '4 equal parts: each part is a quarter.', pic('a', <div className="dr-in"><FCircle d={4} size={1.2} /></div>, '4 equal parts'), null, { top: true }],
    ['jessie', 'Tom eats 1 of the 4 parts.', pic('b', <div className="dr-in"><FCircle d={4} shade={1} size={1.2} /></div>, '1 part of 4 = 1/4'), null, { top: true }],
  ], { payoff: <span>He ate <b>one quarter</b>.</span> }),
  'tb2b-c14-solids': example('x-wk', 'Name the solid', 'It has 2 flat circle faces and 1 curved face. What is it?', [
    ['kai', 'A flat circle face on each end.', pic('a', <div className="dr-in"><Solid kind="cylinder" size={8} /></div>, '2 flat faces + 1 curved face'), null, { top: true }],
    ['jessie', 'Lay it on its curved face and it rolls.', pic('b', <div className="dr-roll"><Solid kind="cylinder" size={6} /></div>, 'cylinder'), null, { top: true }],
  ]),
  'tb2b-c14-know': example('x-wk', 'Stack or roll?', 'Can a cone stack, roll, or both?', [
    ['kai', 'It stands on its flat circle face.', pic('a', <div className="dr-in"><Solid kind="cone" size={7} /></div>, 'stands on its base'), null, { top: true }],
    ['jessie', 'Lay it on its curved face and it rolls.', pic('b', <div className="dr-roll"><Solid kind="cone" size={6} /></div>, 'rolls on its side'), null, { top: true }],
  ], { payoff: <span>A cone can do <b>both</b>, but it stacks only on its base.</span> }),
  'tb2b-c14-build': example('x-wk', 'Count each solid', 'A tower: 2 cubes, a cylinder on top, then a cone.', [
    ['kai', 'Count the cubes first: 1, 2.', pic('a', <div className="dr-tower dr-in"><Solid kind="cone" size={5} /><Solid kind="cylinder" size={5.2} /><Solid kind="cube" size={5.4} colour="#9fd0ff" /><Solid kind="cube" size={5.4} colour="#9fd0ff" /></div>, '2 cubes'), null, { top: true }],
    ['jessie', 'Then the others: 1 cylinder and 1 cone.', pic('b', <div className="dr-tower dr-in"><Solid kind="cone" size={5} colour="#b7e86a" /><Solid kind="cylinder" size={5.2} colour="#ff8cb6" /><Solid kind="cube" size={5.4} /><Solid kind="cube" size={5.4} /></div>, '2 + 1 + 1 = 4 solids'), null, { top: true }],
  ], { payoff: <span><b>4</b> solids in all.</span> }),

  // ------------------------------------------------------------- P3
  'tb3b-c8-concept': example('x-wk', 'Count the angles', 'How many angles are inside a square?', [
    ['kai', 'An angle sits at each corner, where two sides meet.', pic('a', <Build base={SQ_BASE} add={{ rights: cornerRights(SQ) }} size={14} />, 'an angle at every corner'), null, { top: true }],
    ['jessie', 'Count them: 1, 2, 3, 4.', pic('b', <Build base={merge(SQ_BASE, { rights: cornerRights(SQ) })} add={{ texts: cornerNums(SQ, [6, 6]) }} size={14} />, '4 corners → 4 angles'), null, { top: true }],
  ]),
  'tb3b-c8-kinds': example('x-wk', 'Use the checker', 'An angle is wider than the right-angle checker. What kind is it?', [
    ['kai', 'Put the checker in the corner, one edge on an arm.', pic('a', <Build base={OBT_BASE} add={CHECKER} size={16} />, 'the other arm goes past the checker'), null, { top: true }],
    ['jessie', 'Wider than a right angle, less than a straight line: obtuse.', pic('b', <Build base={merge(OBT_BASE, CHECKER)} add={OBT_ARC} size={16} />, '> right angle → obtuse'), null, { top: true }],
  ], { payoff: <span>Narrower than the checker: <b>acute</b>. Wider: <b>obtuse</b>.</span> }),
  'tb3b-c9-perp': example('x-wk', 'Find perpendicular sides', 'Which sides of a rectangle are perpendicular?', [
    ['kai', 'Every corner of a rectangle is a right angle.', pic('a', <Build base={RECT_BASE} add={{ rights: cornerRights(RECT) }} size={16} />, '4 right angles'), null, { top: true }],
    ['jessie', 'Two sides that meet at a right angle are perpendicular.', pic('b', <Build base={merge(RECT_BASE, { rights: cornerRights(RECT) })} add={{ segs: [thick(RECT[0], RECT[1], BLUE), thick(RECT[1], RECT[2], RED)] }} size={16} />, 'AB ⊥ BC'), null, { top: true }],
  ], { payoff: <span>Also <b>BC ⊥ CD</b>, <b>CD ⊥ DA</b> and <b>DA ⊥ AB</b>.</span> }),
  'tb3b-c9-parallel': example('x-wk', 'Find parallel sides', 'Which sides of a rectangle are parallel?', [
    ['kai', 'Opposite sides AB and DC never meet.', pic('a', <Build base={RECT_BASE} add={{ segs: [thick(RECT[0], RECT[1], BLUE), thick(RECT[3], RECT[2], BLUE)], marks: [{ a: RECT[0], b: RECT[1], arrows: 1, colour: BLUE }, { a: RECT[3], b: RECT[2], arrows: 1, colour: BLUE }] }} size={16} />, 'AB // DC'), null, { top: true }],
    ['jessie', 'The other pair, AD and BC, too.', pic('b', <Build base={merge(RECT_BASE, { marks: [{ a: RECT[0], b: RECT[1], arrows: 1 }, { a: RECT[3], b: RECT[2], arrows: 1 }] })} add={{ segs: [thick(RECT[0], RECT[3], RED), thick(RECT[1], RECT[2], RED)], marks: [{ a: RECT[3], b: RECT[0], arrows: 2, colour: RED }, { a: RECT[2], b: RECT[1], arrows: 2, colour: RED }] }} size={16} />, 'AD // BC'), null, { top: true }],
  ], { payoff: <span>A rectangle has <b>2 pairs</b> of parallel sides.</span> }),
  'tb3b-c9-hv': example('x-wk', 'Spot them in a window', 'A window frame has lines across and up and down. Name them.', [
    ['kai', 'Lines across, like the horizon, are horizontal.', pic('a', <Build base={WIN_BASE} add={WIN_H} size={13} />, 'across → horizontal'), null, { top: true }],
    ['jessie', 'Lines straight up and down, like a flagpole, are vertical.', pic('b', <Build base={merge(WIN_BASE, WIN_H)} add={WIN_V} size={13} />, 'up and down → vertical'), null, { top: true }],
    ['pip', 'Where they cross, they make right angles.', pic('c', <Build base={merge(WIN_BASE, WIN_H, WIN_V)} add={WIN_R} size={13} />, 'horizontal ⊥ vertical'), null, { top: true }],
  ]),
  'tb3b-c12-cm2': example('x-wk', 'Area of a rectangle', 'A rectangle is 4 cm long and 3 cm wide. Find its area.', [
    ['kai', 'It is covered by 3 rows of 4 one-centimetre squares.', pic('a', <div className="dr-in"><Grid w={4} h={3} shade="all" unit="cm" size={0.9} /></div>, '3 rows of 4'), null, { top: true }],
    ['jessie', 'Each square is 1 cm².', pic('b', <div className="dr-in"><Grid w={4} h={3} shade="all" unit="cm" size={0.9} /></div>, 'Area = 4 cm × 3 cm = 12 cm²'), null, { top: true }],
  ]),
  'tb3b-c12-m2': example('x-wk', 'Area of a floor', 'A floor is 5 m long and 4 m wide. Find its area.', [
    ['kai', 'Area of a rectangle = length × breadth.', pic('a', <Build base={FLOOR_BASE} add={FLOOR_GRID} size={15} />, 'Area = 5 m × 4 m'), null, { top: true }],
    ['jessie', 'A big surface like a floor is measured in square metres.', pic('b', <Build base={merge(FLOOR_BASE, FLOOR_GRID)} add={{ texts: [{ at: [6.5, 6], text: '20 m²', bold: true, size: 1.5, colour: RED }] }} size={15} />, '= 20 m²'), null, { top: true }],
  ]),
  'tb3b-c12-pm': example('x-wk', 'Fence a square pen', 'A square pen has sides of 9 m. How much fence goes round it?', [
    ['kai', 'The fence goes all the way round: 4 equal sides.', pic('a', <Build base={PEN_BASE} add={ROUND(PEN)} size={14} />, '9 m + 9 m + 9 m + 9 m'), null, { top: true }],
    ['jessie', '4 equal sides of 9 m.', pic('b', <Build base={merge(PEN_BASE, ROUND(PEN))} size={14} />, 'Perimeter = 4 × 9 m = 36 m'), null, { top: true }],
  ]),

  // ------------------------------------------------------------- P4
  'tb4a-c7-naming': example('x-wk', 'Name the angle', 'Arms go from Q to P and from Q to R. Name the angle.', [
    ['kai', 'The vertex is Q, where the two arms meet.', pic('a', <div className="dr-in"><NamedAngle deg={55} letters={['P', 'Q', 'R']} size={11} /></div>, 'vertex: Q'), null, { top: true }],
    ['jessie', 'Write the vertex letter in the middle.', pic('b', <div className="dr-in"><NamedAngle deg={55} letters={['P', 'Q', 'R']} mark="∠PQR" size={11} /></div>, '∠PQR or ∠RQP'), null, { top: true }],
  ]),
  'tb4a-c7-measure': example('x-wk', 'Which scale?', 'One arm is on the left 0°. The other passes 60 and 120. What is the angle?', [
    ['kai', 'One arm lies on the 0° on the left, so read the scale that starts at that 0°.', pic('a', <div className="dr-in"><AngleOnProtractor deg={60} fromLeft size={15} /></div>, 'start at the 0° on the arm'), null, { top: true }],
    ['jessie', 'Count up from that 0°: the arm passes 60.', pic('b', <div className="dr-in"><AngleOnProtractor deg={60} fromLeft size={15} armColour={RED} /></div>, 'the angle = 60°'), null, { top: true }],
  ], { payoff: <span>Check: an acute angle is <b>less than 90°</b>, so 60°, not 120°.</span> }),
  'tb4b-c12-squares': example('x-wk', 'Area to perimeter', 'A square has an area of 81 cm². Find its perimeter.', [
    ['kai', 'Which number times itself makes 81?', pic('a', <Build base={SQ81_BASE} add={SQ81_SIDES} size={14} />, '9 cm × 9 cm = 81 cm²'), null, { top: true }],
    ['jessie', 'Go round the 4 sides of 9 cm.', pic('b', <Build base={merge(SQ81_BASE, SQ81_SIDES)} add={ROUND(SQ81)} size={14} />, 'Perimeter = 4 × 9 cm = 36 cm'), null, { top: true }],
  ]),
  'tb4b-c12-rects': example('x-wk', 'Area to perimeter', 'A rectangle has an area of 54 cm² and a length of 9 cm. Find its perimeter.', [
    ['kai', 'Breadth = area ÷ length.', pic('a', <Build base={R54_BASE} add={R54_B} size={15} />, 'Breadth = 54 cm² ÷ 9 cm = 6 cm'), null, { top: true }],
    ['jessie', 'Go all the way round.', pic('b', <Build base={merge(R54_BASE, R54_B)} add={ROUND(R54)} size={15} />, 'Perimeter = 2 × (9 cm + 6 cm) = 30 cm'), null, { top: true }],
  ]),
  'tb4b-c12-perimeter': example('x-wk', 'An L-shape', 'An L-shape fits in a 10 cm by 7 cm rectangle. Find its perimeter.', [
    ['kai', 'Move the two step sides out: they make the corner of the rectangle.', pic('a', <Build base={L_BASE} add={L_MOVE} size={15} />, 'same perimeter as 10 cm by 7 cm'), null, { top: true }],
    ['jessie', 'Find the perimeter of the rectangle.', pic('b', <Build base={merge(L_BASE, L_MOVE)} add={ROUND([[1, 1], [11, 1], [11, 8], [1, 8]])} size={15} />, 'Perimeter = 2 × (10 cm + 7 cm) = 34 cm'), null, { top: true }],
  ]),
  'tb4b-c12-area': example('x-wk', 'Split an L-shape', 'An L-shape is made of a 6 cm by 4 cm rectangle and a 3 cm by 2 cm rectangle. Find its area.', [
    ['kai', 'Cut it into two rectangles. Area of A.', pic('a', <Build base={LA_BASE} add={LA_A} size={13} />, 'A: 6 cm × 4 cm = 24 cm²'), null, { top: true }],
    ['jessie', 'Area of B.', pic('b', <Build base={merge(LA_BASE, LA_A)} add={LA_B} size={13} />, 'B: 3 cm × 2 cm = 6 cm²'), null, { top: true }],
    ['pip', 'Add the two parts.', pic('c', <Build base={merge(LA_BASE, LA_A, LA_B)} size={13} />, '24 cm² + 6 cm² = 30 cm²'), null, { top: true }],
  ]),
  'tb4b-c13-solids': example('x-wk', 'Count a pyramid', 'A square pyramid: how many faces, edges and vertices?', [
    ['kai', '1 square base and 4 triangles.', pic('a', <Build base={PYR_BASE} add={PYR_FACES} size={13} />, '1 + 4 = 5 faces'), null, { top: true }],
    ['jessie', '4 edges round the base, 4 sloping up to the top.', pic('b', <Build base={merge(PYR_BASE, PYR_FACES)} add={PYR_EDGES} size={13} />, '4 + 4 = 8 edges'), null, { top: true }],
    ['pip', '4 corners on the base, and the top one.', pic('c', <Build base={merge(PYR_BASE, PYR_FACES, PYR_EDGES)} add={PYR_CORNERS} size={13} />, '4 + 1 = 5 vertices'), null, { top: true }],
  ]),
  'tb4b-c13-drawing': example('x-wk', 'Draw a cuboid', 'Draw a 3 × 2 × 2 cuboid on isometric dot paper.', [
    ['kai', 'Draw the front face: count 3 dots across and 2 dots up.', pic('a', <IsoBuild l={3} w={2} h={2} upto={1} size={13} />, 'front face: 3 by 2'), null, { top: true }],
    ['jessie', 'From 3 corners, slope back 2 dots for the depth.', pic('b', <IsoBuild l={3} w={2} h={2} upto={2} size={13} />, 'depth: 2'), null, { top: true }],
    ['pip', 'Join the back edges. Upright edges stay upright.', pic('c', <IsoBuild l={3} w={2} h={2} upto={3} size={13} />, '3 × 2 × 2 cuboid'), null, { top: true }],
  ]),
  'tb4b-c13-nets': example('x-wk', 'Which solid?', 'A net has 1 square and 4 triangles. What solid does it make?', [
    ['kai', 'One base: the square. A triangle on each side.', pic('a', <div className="dr-in"><NetFlat net="pyramid" size={0.9} /></div>, '1 square + 4 triangles'), null, { top: true }],
    ['jessie', 'Fold the triangles up: they meet at one point.', pic('b', <NetAuto net="pyramid" />, 'square pyramid'), null, { top: true }],
  ]),
  'tb4b-c14-lines': example('x-wk', 'Count the lines', 'How many lines of symmetry has the letter H?', [
    ['kai', 'Fold along the up-and-down line: the halves match.', pic('a', <div className="dr-in"><CellFig cells={H_CELLS} cols={5} rows={5} lines={[{ axis: 'v', at: 2.5 }]} size={0.8} /></div>, '1 vertical line'), null, { top: true }],
    ['jessie', 'Fold along the across line: the halves match too.', pic('b', <div className="dr-in"><CellFig cells={H_CELLS} cols={5} rows={5} lines={[{ axis: 'v', at: 2.5 }, { axis: 'h', at: 2.5, colour: BLUE }]} size={0.8} /></div>, '+ 1 horizontal line'), null, { top: true }],
  ], { payoff: <span>H has <b>2</b> lines of symmetry.</span> }),
  'tb4b-c14-complete': example('x-wk', 'Complete the shape', 'A shaded square is 3 squares left of the line, 1 down. Where is its partner?', [
    ['kai', 'Count the squares from the shaded square to the line: 3.', pic('a', <div className="dr-in"><CellFig cells={[[1, 1]]} faded={[[2, 1], [3, 1]]} cols={8} rows={3} lines={[{ axis: 'v', at: 4 }]} size={0.75} /></div>, '3 squares from the line'), null, { top: true }],
    ['jessie', 'Count 3 squares on the other side, in the same row.', pic('b', <div className="dr-in"><CellFig cells={[[1, 1], [6, 1]]} faded={[[4, 1], [5, 1]]} cols={8} rows={3} lines={[{ axis: 'v', at: 4 }]} size={0.75} /></div>, '3 squares right of the line, same row'), null, { top: true }],
  ], { payoff: <span>Each part is the <b>same distance</b> from the line, on the other side.</span> }),

  // ------------------------------------------------------------- P5
  'tb5a-c5-bh': example('x-wk', 'Find the height', 'In triangle ABC, the base is BC. Which line is the height?', [
    ['kai', 'Start at A, the corner opposite the base BC.', pic('a', <Build base={without(BH_BASE, 'segs', 'texts')} add={only(BH_BASE, 'segs', 'texts')} size={15} />, 'base: BC'), null, { top: true }],
    ['jessie', 'Drop a line from A that meets BC at 90°.', pic('b', <Build base={BH_BASE} add={BH_H} size={15} />, 'AD ⊥ BC'), null, { top: true }],
  ], { payoff: <span>The height is <b>AD</b>.</span> }),
  'tb5a-c6-cubic': example('x-wk', 'Count the layers', 'A stack has 3 layers. Each layer is 4 by 2. How many cubes?', [
    ['kai', 'Count one layer: 4 rows of 2.', pic('a', <div className="dr-in"><IsoCubes cubes={layer(1)} size={11} /></div>, '4 × 2 = 8 cubes'), null, { top: true }],
    ['jessie', '3 layers the same.', pic('b', <div className="dr-in"><IsoCubes cubes={layer(3)} hi={layer(1).map(([x, y]) => [x, y, 2] as V3)} size={11} /></div>, '8 × 3 = 24 cubes'), null, { top: true }],
  ]),
  'tb5a-c6-iso': example('x-wk', 'Draw a cube', 'Draw a 2 cm cube on isometric dot paper.', [
    ['kai', 'Front face: 2 dots across, 2 dots up.', pic('a', <IsoBuild l={2} w={2} h={2} upto={1} size={12} />, 'front face: 2 by 2'), null, { top: true }],
    ['jessie', 'Slope back 2 dots from 3 corners.', pic('b', <IsoBuild l={2} w={2} h={2} upto={2} size={12} />, 'depth: 2'), null, { top: true }],
    ['pip', 'Join the back edges. Every edge is 2 dots long.', pic('c', <IsoBuild l={2} w={2} h={2} upto={3} size={12} />, '2 cm cube'), null, { top: true }],
  ]),
  'tb5a-c6-views': example('x-wk', 'Draw the top view', 'Three cubes in a row, one on top of the middle. Draw the top view.', [
    ['kai', 'Look straight down from above.', pic('a', <div className="dr-in"><IsoCubes cubes={[[0, 0, 0], [1, 0, 0], [2, 0, 0], [1, 0, 1]]} hi={[[1, 0, 1]]} size={10} /></div>, 'looking down ↓'), null, { top: true }],
    ['jessie', 'Each column shows one square. The top cube covers the middle one.', pic('b', <div className="dr-in"><Grid w={3} h={1} shade="all" size={1.1} /></div>, 'top view: 3 squares in a row'), null, { top: true }],
  ]),
  'tb5b-c10-line': example('x-wk', 'Three angles on a line', 'On a straight line: 55°, x, 70°. Find x.', [
    ['kai', 'Angles on a straight line add up to 180°.', pic('a', figOf(LINE_A.base), '55° + x + 70° = 180°'), null, { top: true }],
    ['jessie', 'Add the two angles we know.', pic('b', figOf(LINE_A.base), '55° + 70° = 125°'), null, { top: true }],
    ['pip', 'Take that away from 180°.', pic('c', <Build base={LINE_B.base} add={LINE_B.adds[0]} size={18} />, 'x = 180° − 125° = 55°'), null, { top: true }],
  ]),
  'tb5b-c10-vert': example('x-wk', 'Find all four', 'Two straight lines AB and CD cross at O. ∠BOC = 35°. Find the other three angles.', [
    ['kai', 'One angle is 35°.', pic('a', figOf(CROSS.base, 16), '∠BOC = 35°'), null, { top: true }],
    ['jessie', 'Vertically opposite angles are equal.', pic('b', <Build base={CROSS.base} add={CROSS.adds[0]} size={16} />, '∠AOD = 35°'), null, { top: true }],
    ['pip', 'Angles on a straight line add up to 180°, so ∠AOC = ∠BOD.', pic('c', <Build base={merge(CROSS.base, CROSS.adds[0])} add={CROSS.adds[1]} size={16} />, '180° − 35° = 145°'), null, { top: true }],
  ], { payoff: <span><b>35°, 145°, 35°, 145°</b></span> }),
  'tb5b-c10-point': example('x-wk', 'Angles at a point', 'At a point: 90°, 110° and x. Find x.', [
    ['kai', 'Angles at a point add up to 360°.', pic('a', figOf(POINT_A.base, 16), '90° + 110° + x = 360°'), null, { top: true }],
    ['jessie', 'Add the two angles we know.', pic('b', figOf(POINT_A.base, 16), '90° + 110° = 200°'), null, { top: true }],
    ['pip', 'Take that away from 360°.', pic('c', <Build base={POINT_B.base} add={POINT_B.adds[0]} size={16} />, 'x = 360° − 200° = 160°'), null, { top: true }],
  ]),
  'tb5b-c11-types': example('x-wk', 'Name it two ways', 'A triangle has angles 90°, 45° and 45°. Name it.', [
    ['kai', 'One angle is 90°: the square mark.', pic('a', <Build base={{ ...without(TRI_RI, 'arcs', 'rights', 'marks'), text: T15 }} add={only(TRI_RI, 'rights')} size={15} />, 'right-angled'), null, { top: true }],
    ['jessie', 'Two angles are equal, so two sides are equal.', pic('b', <Build base={{ ...without(TRI_RI, 'arcs', 'marks'), text: T15 }} add={only(TRI_RI, 'arcs', 'marks')} size={15} />, 'isosceles'), null, { top: true }],
  ], { payoff: <span>A <b>right-angled isosceles</b> triangle.</span> }),
  'tb5b-c11-sum': example('x-wk', 'Missing angle', 'In triangle ABC, ∠B = 62° and ∠C = 75°. Find ∠A.', [
    ['kai', 'Angles in a triangle add up to 180°.', pic('a', figOf(TRI_SUM, 15), '62° + 75° + ∠A = 180°'), null, { top: true }],
    ['jessie', 'Add the two angles we know.', pic('b', figOf(TRI_SUM, 15), '62° + 75° = 137°'), null, { top: true }],
    ['pip', 'Take that away from 180°.', pic('c', <Build base={{ ...TRI_SUM, arcs: TRI_SUM.arcs!.slice(0, 2), text: T15 }} add={only(TRI_SUM_ANS, 'arcs')} size={15} />, '∠A = 180° − 137° = 43°'), null, { top: true }],
  ]),
  'tb5b-c12-para': example('x-wk', 'Parallelogram angles', 'ABCD is a parallelogram. ∠A = 125°. Find the other three angles.', [
    ['kai', 'One angle is 125°.', pic('a', figOf(PG_BASE, 16), '∠A = 125°'), null, { top: true }],
    ['jessie', 'Interior angles between parallel sides add up to 180°.', pic('b', <Build base={{ ...PG_BASE, text: T15 }} add={only(PG_D, 'arcs')} size={16} />, '∠D = 180° − 125° = 55°'), null, { top: true }],
    ['pip', 'Opposite angles of a parallelogram are equal.', pic('c', <Build base={merge({ ...PG_BASE, text: T15 }, only(PG_D, 'arcs'))} add={only(PG_BC, 'arcs')} size={16} />, '∠C = 125°, ∠B = 55°'), null, { top: true }],
  ]),
  'tb5b-c12-rhombus': example('x-wk', 'Rhombus perimeter', 'A rhombus has a perimeter of 36 cm. Find the length of one side.', [
    ['kai', 'A rhombus has 4 equal sides.', pic('a', figOf(RH_BASE, 15), 'perimeter = 4 equal sides = 36 cm'), null, { top: true }],
    ['jessie', 'Share the perimeter equally among the 4 sides.', pic('b', <Build base={{ ...RH_BASE, text: T15 }} add={{ dims: rhSides }} size={15} />, 'One side = 36 cm ÷ 4 = 9 cm'), null, { top: true }],
  ]),
  'tb5b-c12-trap': example('x-wk', 'Trapezium angles', 'PQRS is a trapezium with PQ // SR. ∠Q = 64°. Find ∠R.', [
    ['kai', '∠Q and ∠R are between the parallel sides PQ and SR.', pic('a', figOf(TZ_BASE, 16), '∠Q + ∠R = 180°'), null, { top: true }],
    ['jessie', 'Interior angles between parallel sides add up to 180°.', pic('b', <Build base={{ ...TZ_BASE, arcs: TZ_BASE.arcs!.filter((a) => a.text !== '?'), text: T15 }} add={only(TZ_R, 'arcs')} size={16} />, '∠R = 180° − 64° = 116°'), null, { top: true }],
  ]),

  // ------------------------------------------------------------- P6
  'tb6-c5-parts': example('x-wk', 'Radius and diameter', 'A circle has a diameter of 26 cm. Find the radius.', [
    ['kai', 'The diameter goes right across, through the centre.', pic('a', figOf(circleSpec(['diameter'], { d: '26 cm' }), 13), 'diameter = 26 cm'), null, { top: true }],
    ['jessie', 'The radius goes from the centre to the edge: half the diameter.', pic('b', <Build base={{ ...circleSpec(['diameter'], { d: '26 cm' }), text: T15 }} add={only(circleSpec(['radius'], { r: '13 cm' }), 'segs', 'dims')} size={13} />, 'Radius = 26 cm ÷ 2 = 13 cm'), null, { top: true }],
  ]),
  'tb6-c5-circum': example('x-wk', 'Circumference from radius', 'A wheel has a radius of 21 cm. Find its circumference. (Take π = 22/7.)', [
    ['kai', 'The diameter is 2 radii.', pic('a', <Build base={{ ...circleSpec(['radius'], { r: '21 cm' }), text: T15 }} add={only(circleSpec(['diameter'], { d: '42 cm' }), 'segs', 'dims')} size={13} />, 'Diameter = 2 × 21 cm = 42 cm'), null, { top: true }],
    ['jessie', 'Circumference = π × diameter: the distance all the way round.', pic('b', <Build base={{ ...circleSpec(['diameter'], { d: '42 cm' }), text: T15 }} add={{ paths: [{ d: circ(CO, 5), stroke: RED, sw: 0.34 }] }} size={13} />, 'Circumference = 22/7 × 42 cm = 132 cm'), null, { top: true }],
  ]),
  'tb6-c5-semiper': example('x-wk', 'Quarter circle', 'A quarter circle has a radius of 7 cm. Find its perimeter. (Take π = 22/7.)', [
    ['kai', 'The curved edge is a quarter of the circumference.', pic('a', <Build base={Q_BASE} add={Q_ARC} size={13} />, 'Arc = 1/4 × 2 × 22/7 × 7 cm = 11 cm'), null, { top: true }],
    ['jessie', 'Add the two straight edges: two radii.', pic('b', <Build base={merge(Q_BASE, Q_ARC)} add={Q_RADII} size={13} />, 'Perimeter = 11 cm + 7 cm + 7 cm = 25 cm'), null, { top: true }],
  ]),
  'tb6-c5-area': example('x-wk', 'Area from diameter', 'A circle has a diameter of 20 cm. Find its area. (Take π = 3.14.)', [
    ['kai', 'Find the radius first: half the diameter.', pic('a', <Build base={{ ...circleSpec(['diameter'], { d: '20 cm' }), text: T15 }} add={only(circleSpec(['radius'], { r: '10 cm' }), 'segs', 'dims')} size={13} />, 'Radius = 20 cm ÷ 2 = 10 cm'), null, { top: true }],
    ['jessie', 'Area of a circle = π × radius × radius.', pic('b', <Build base={{ ...circleSpec(['radius'], { r: '10 cm' }), text: T15 }} add={{ paths: [{ d: circ(CO, 5), fill: 'rgba(255, 170, 70, 0.45)', stroke: RED, sw: 0.2 }] }} size={13} />, 'Area = 3.14 × 10 cm × 10 cm = 314 cm²'), null, { top: true }],
  ]),
  'tb6-c5-semiarea': example('x-wk', 'Semicircle area', 'A semicircle has a diameter of 14 cm. Find its area. (Take π = 22/7.)', [
    ['kai', 'Radius = 14 cm ÷ 2 = 7 cm. Area of the whole circle first.', pic('a', <Build base={SEMI_BASE} add={SEMI_R} size={14} />, 'Circle = 22/7 × 7 cm × 7 cm = 154 cm²'), null, { top: true }],
    ['jessie', 'A semicircle is half of the circle.', pic('b', <Build base={merge(SEMI_BASE, SEMI_R)} add={SEMI_HALF} size={14} />, 'Semicircle = 154 cm² ÷ 2 = 77 cm²'), null, { top: true }],
  ]),
  'tb6-c6-side': example('x-wk', 'Find the length', 'A cuboid has a volume of 900 cm³. Its breadth is 10 cm and its height is 6 cm. Find its length.', [
    ['kai', 'Breadth × height gives the area of the end face.', pic('a', <Build base={{ ...CUBOID_BASE, dims: CUBOID_DIMS('?') }} add={CUBOID_END} size={15} />, '10 cm × 6 cm = 60 cm²'), null, { top: true }],
    ['jessie', 'Length = volume ÷ area of the end face.', pic('b', <Build base={merge(CUBOID_BASE, CUBOID_END)} add={{ dims: CUBOID_DIMS('15 cm') }} size={15} />, 'Length = 900 cm³ ÷ 60 cm² = 15 cm'), null, { top: true }],
  ]),
  'tb6-c6-face': example('x-wk', 'Find the base area', 'A tank holds 24 000 cm³ of water, 30 cm deep. Find its base area.', [
    ['kai', 'Volume = base area × height, so base area = volume ÷ height.', pic('a', <Build base={TANK_BASE} add={TANK_FLOOR} size={15} />, 'Base area = 24 000 cm³ ÷ 30 cm'), null, { top: true }],
    ['jessie', 'Divide.', pic('b', <Build base={merge(TANK_BASE, TANK_FLOOR)} size={15} />, '= 800 cm²'), null, { top: true }],
  ]),
}

/** A layer (or layers) of a 4 by 2 stack of cubes. */
function layer(n: number): V3[] {
  const out: V3[] = []
  for (let z = 0; z < n; z++) for (let x = 0; x < 4; x++) for (let y = 0; y < 2; y++) out.push([x, y, z])
  return out
}

// ===========================================================================
// Constructions for the teaching slides
// ===========================================================================

/** Triangle ABC with BC = 5 cm, ∠B = 50°, ∠C = 45°, drawn the way it is constructed. */
const TB: P = [1.5, 8]
const TC: P = [11.5, 8]
const TA = meet(TB, 50, TC, 180 - 45)
const TRI_DRAW_BASE: FigSpec = { w: 13, h: 9.5, text: T15 }
export const TRI_DRAW: Part[] = [
  { segs: [{ a: TB, b: TC, sw: 0.2 }], pts: [{ at: TB, name: 'B', dx: -0.6, dy: 0.5 }, { at: TC, name: 'C', dx: 0.6, dy: 0.5 }], dims: [{ a: TB, b: TC, text: '5 cm', off: 1, colour: BLUE }] },
  { segs: [{ a: TB, b: toward(TB, 50, 9), sw: 0.12, colour: '#6b7285' }], arcs: [{ at: TB, a: TC, b: toward(TB, 50, 9), text: '50°', colour: RED, r: 1.4 }] },
  { segs: [{ a: TC, b: toward(TC, 135, 8.2), sw: 0.12, colour: '#6b7285' }], arcs: [{ at: TC, a: toward(TC, 135, 8.2), b: TB, text: '45°', colour: BLUE, r: 1.4 }] },
  { polys: [{ pts: [TB, TC, TA], fill: '#ffe9b8', stroke: INK, sw: 0.2 }], pts: [{ at: TA, name: 'A', dx: 0, dy: -0.8 }], arcs: [{ at: TA, a: TB, b: TC, text: '85°', colour: GREEN, r: 1.2 }] },
]
export const triDraw = (i: number, size = 15) => <Build base={merge(TRI_DRAW_BASE, ...TRI_DRAW.slice(0, i))} add={TRI_DRAW[i]} size={size} />

/** Parallelogram ABCD with DC = 6 cm, AD = 4 cm, ∠D = 65°, drawn the way it is constructed. */
const QD: P = [1.5, 8]
const QC: P = [10.5, 8]
const QA = toward(QD, 65, 6)
const QB: P = [QA[0] + 9, QA[1]]
const PARA_DRAW_BASE: FigSpec = { w: 15, h: 9.5, text: T15 }
export const PARA_DRAW: Part[] = [
  { segs: [{ a: QD, b: QC, sw: 0.2 }], pts: [{ at: QD, name: 'D', dx: -0.6, dy: 0.5 }, { at: QC, name: 'C', dx: 0.6, dy: 0.5 }], dims: [{ a: QD, b: QC, text: '6 cm', off: 1, colour: BLUE }] },
  { segs: [{ a: QD, b: QA, sw: 0.2 }], arcs: [{ at: QD, a: QC, b: QA, text: '65°', colour: RED, r: 1.3 }], pts: [{ at: QA, name: 'A', dx: -0.5, dy: -0.6 }], dims: [{ a: QD, b: QA, text: '4 cm', off: 1.2, colour: PURPLE }] },
  { segs: [{ a: QA, b: QB, sw: 0.2 }], marks: [{ a: QD, b: QC, arrows: 1 }, { a: QA, b: QB, arrows: 1 }], pts: [{ at: QB, name: 'B', dx: 0.5, dy: -0.6 }], dims: [{ a: QA, b: QB, text: '6 cm', off: 1, colour: BLUE }] },
  { polys: [{ pts: [QA, QB, QC, QD], fill: '#e6f0ff', stroke: INK, sw: 0.2 }], marks: [{ a: QD, b: QA, arrows: 2 }, { a: QC, b: QB, arrows: 2 }], arcs: [{ at: QB, a: QA, b: QC, text: '65°', colour: GREEN, r: 1.3 }] },
]
export const paraDraw = (i: number, size = 15) => <Build base={merge(PARA_DRAW_BASE, ...PARA_DRAW.slice(0, i))} add={PARA_DRAW[i]} size={size} />

/** Rhombus EFGH with the diagonal EG: ∠EFG = 120°, then the two equal base angles of triangle EFG. */
const RH_D = quadSpec(quadPts('rhombus', 60), { kind: 'rhombus', marks: false, angles: false, names: ['E', 'F', 'G', 'H'], diag: [[0, 2]] })
const [RE, RF, RG] = RH_D.polys![0].pts
const RH_D_BASE: FigSpec = { ...RH_D, text: T15, segs: [{ a: RE, b: RG, colour: '#6b7285', sw: 0.12 }], marks: [{ a: RE, b: RF, ticks: 1 }, { a: RF, b: RG, ticks: 1 }], arcs: [{ at: RF, a: RE, b: RG, text: '120°', colour: RED, r: 0.9 }] }
const RH_D_ANS: Part = { arcs: [{ at: RE, a: RF, b: RG, text: '30°', colour: GREEN, r: 1.3 }, { at: RG, a: RE, b: RF, text: '30°', colour: GREEN, r: 1.3 }] }
export const rhomDiag = (i: 0 | 1, size = 16) => (i ? <Build base={RH_D_BASE} add={RH_D_ANS} size={size} /> : <Build base={RH_D_BASE} size={size} />)

/** Parallelogram ABCD with the diagonal AC: ∠D = 65°, ∠DAC = 40°, then ∠BAC and ∠ACD. */
const PA_D = quadSpec(quadPts('parallelogram', 65), { kind: 'parallelogram', marks: false, angles: false, diag: [[0, 2]] })
const [GA, GB, GC, GD] = PA_D.polys![0].pts
const PA_D_BASE: FigSpec = { ...PA_D, text: T15, segs: [{ a: GA, b: GC, colour: '#6b7285', sw: 0.12 }], arcs: [{ at: GD, a: GC, b: GA, text: '65°', colour: RED, r: 0.9 }, { at: GA, a: GD, b: GC, text: '40°', colour: BLUE, r: 1.4 }] }
const PA_D_STEPS: Part[] = [{ arcs: [{ at: GA, a: GC, b: GB, text: '75°', colour: GREEN, r: 1.1 }] }, { arcs: [{ at: GC, a: GA, b: GD, text: '75°', colour: PURPLE, r: 1.3 }] }]
export const paraDiag = (i: 0 | 1 | 2, size = 16) => (i ? <Build base={merge(PA_D_BASE, ...PA_D_STEPS.slice(0, i - 1))} add={PA_D_STEPS[i - 1]} size={size} /> : <Build base={PA_D_BASE} size={size} />)
