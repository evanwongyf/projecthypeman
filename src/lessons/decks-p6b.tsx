import type { ReactNode } from 'react'
import type { Chapter, Deck } from './decks'
import { Story, Teach } from './scenes'
import { Quiz } from './comparing'
import { chapter, letsTry, s, section, tool } from './decks-tb'
import { ClaimVote } from './shapes'
import { AskAbout, type AskQ } from './b1b'
import { opts } from './p3'
import { Fig, angleSpec, toward, type FigSpec, type P } from './p5g'
import { Gable, TrussBridge } from './around5'
import { ClockFace } from './b1b'
import { RollTool, SectorStrip, SectorTool, arcPath, circ, circleSpec, gridCircleSpec, sector } from './p6'
import { BigWheel, BikeComputer, Ladder, PizzaMenu, PolySign, Track } from './around6'

/**
 * Primary Mathematics Textbook 6, chapters 4 and 5: Angles in Geometrical
 * Figures, and Circles. Every figure is rebuilt from the book's angles and
 * lengths, so what you see is to scale.
 */

const row = (children: ReactNode) => <div style={{ display: 'flex', gap: '1em', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>{children}</div>
const eq = (text: ReactNode) => <div className="lx-eq">{text}</div>
const w = (ask: ReactNode, answer: string | number, ...wrong: (string | number)[]): AskQ => ({ ask, options: opts(answer, ...wrong), answer })
const fig = (spec: FigSpec, size = 15) => <Fig spec={spec} size={size * 1.5} />

/** Where a ray from p (degrees anticlockwise from east) meets a ray from q. */
function meet(p: P, d1: number, q: P, d2: number): P {
  const u: P = [Math.cos((d1 * Math.PI) / 180), -Math.sin((d1 * Math.PI) / 180)]
  const v: P = [Math.cos((d2 * Math.PI) / 180), -Math.sin((d2 * Math.PI) / 180)]
  const cr = (a: P, b: P) => a[0] * b[1] - a[1] * b[0]
  const qp: P = [q[0] - p[0], q[1] - p[1]]
  const t = cr(qp, v) / cr(u, v)
  return [p[0] + t * u[0], p[1] + t * u[1]]
}
/** The direction from p to q, in degrees anticlockwise from east. */
const dir = (p: P, q: P) => (Math.atan2(-(q[1] - p[1]), q[0] - p[0]) * 180) / Math.PI
/** Turn q about p by deg (anticlockwise). */
const turn = (p: P, q: P, deg: number): P => toward(p, dir(p, q) + deg, Math.hypot(q[0] - p[0], q[1] - p[1]))

type Pts = Record<string, P>

/** Move an SVG path (M, L, H, V, A, Z only) by dx, dy — arc radii and flags stay as they are. */
function shiftPath(d: string, dx: number, dy: number) {
  const tok = d.match(/[MLHVAZ]|-?\d*\.?\d+(?:e-?\d+)?/g) ?? []
  const out: string[] = []
  let cmd = ''
  let k = 0
  for (const t of tok) {
    if (/[MLHVAZ]/.test(t)) {
      cmd = t
      k = 0
      out.push(t)
      continue
    }
    const v = Number(t)
    let r = v
    if (cmd === 'M' || cmd === 'L') r = k % 2 === 0 ? v + dx : v + dy
    else if (cmd === 'H') r = v + dx
    else if (cmd === 'V') r = v + dy
    else if (cmd === 'A') r = k % 7 === 5 ? v + dx : k % 7 === 6 ? v + dy : v
    out.push(String(Math.round(r * 1000) / 1000))
    k++
  }
  return out.join(' ')
}
type ArcDef = [vertex: string, from: string, to: string, text: string, big?: boolean]

/**
 * A figure from named points: polygons and segments by their letters
 * ("ABCD", "EB"), angle arcs as [vertex, from, to, text], right angles as
 * "BAC" (vertex first), equal-side ticks as "AB", parallel arrows as ["AB", 1].
 * Points whose names start with "_" are used but not labelled.
 */
function pf(pts: Pts, o: { polys?: (string | { s: string; fill?: string })[]; segs?: (string | { s: string; dash?: boolean; colour?: string })[]; arcs?: ArcDef[]; rights?: string[]; ticks?: string[]; arrows?: [string, number][]; dims?: [string, string, number?][]; paths?: FigSpec['paths']; box?: [number, number, number, number] } = {}): FigSpec {
  const all = Object.values(pts)
  const [x0, y0, x1, y1] = o.box ?? [Math.min(...all.map((p) => p[0])) - 1, Math.min(...all.map((p) => p[1])) - 1, Math.max(...all.map((p) => p[0])) + 1, Math.max(...all.map((p) => p[1])) + 1]
  const at = (p: P): P => [p[0] - x0, p[1] - y0]
  const g = (k: string) => at(pts[k])
  const parts = (s: string) => (s.includes(',') ? s.split(',') : s.split(''))
  const shift = (d: string) => shiftPath(d, -x0, -y0)
  return {
    w: x1 - x0,
    h: y1 - y0,
    paths: (o.paths ?? []).map((p) => ({ ...p, d: shift(p.d) })),
    polys: (o.polys ?? []).map((p) => (typeof p === 'string' ? { pts: parts(p).map(g), fill: '#ffe9b8' } : { pts: parts(p.s).map(g), fill: p.fill ?? '#ffe9b8' })),
    segs: (o.segs ?? []).map((sg) => {
      const d = typeof sg === 'string' ? { s: sg } : sg
      const [a, b] = parts(d.s)
      return { a: g(a), b: g(b), dash: d.dash, colour: d.colour }
    }),
    arcs: (o.arcs ?? []).map(([v, a, b, text, big]) => ({ at: g(v), a: g(a), b: g(b), text, big })),
    rights: (o.rights ?? []).map((r) => {
      const [v, a, b] = parts(r)
      return { at: g(v), a: g(a), b: g(b) }
    }),
    marks: [...(o.ticks ?? []).map((t) => ({ a: g(parts(t)[0]), b: g(parts(t)[1]), ticks: 1 })), ...(o.arrows ?? []).map(([t, n]) => ({ a: g(parts(t)[0]), b: g(parts(t)[1]), arrows: n }))],
    dims: (o.dims ?? []).map(([a, b, ...rest]) => {
      const [p, q] = parts(a)
      return { a: g(p), b: g(q), text: b, off: rest[0] }
    }),
    pts: Object.entries(pts)
      .filter(([k]) => !k.startsWith('_'))
      .map(([k, p]) => ({ at: at(p), name: k })),
  }
}

// ===========================================================================
// Chapter 4 figures
// ===========================================================================

// Recap: an isosceles triangle with 48° at the top, a right-angled triangle with 35°.
const DEF = (() => {
  const F: P = [0, 8]
  const E: P = [8, 8]
  const D = meet(F, 66, E, 114)
  return pf({ D, E, F }, { polys: ['DEF'], arcs: [['D', 'E', 'F', '48°'], ['F', 'D', 'E', '?'], ['E', 'F', 'D', '?']], ticks: ['DF', 'DE'] })
})()
const JKL = (() => {
  const L: P = [0, 8]
  const K: P = [8, 8]
  const J: P = [8, 8 - 8 * Math.tan((35 * Math.PI) / 180)]
  return pf({ J, K, L }, { polys: ['JKL'], arcs: [['L', 'K', 'J', '35°'], ['J', 'L', 'K', '?']], rights: ['KJL'] })
})()
const WXYZ = (() => {
  const Z: P = [0, 6]
  const Y: P = [9, 6]
  const W = toward(Z, 40, 6)
  const X: P = [W[0] + 9, W[1]]
  return pf({ W, X, Y, Z }, { polys: ['WXYZ'], arcs: [['W', 'Z', 'X', '140°'], ['Z', 'Y', 'W', 'k'], ['X', 'W', 'Y', 'n'], ['Y', 'X', 'Z', 'm']], arrows: [['WX', 1], ['ZY', 1], ['WZ', 2], ['XY', 2]] })
})()
const EFGH = (() => {
  const H: P = [0, 6]
  const G: P = [11, 6]
  const E = toward(H, 68, 5)
  const F = meet(E, 0, G, 180 - 68 - 44)
  return pf({ E, F, G, H }, { polys: ['EFGH'], arcs: [['E', 'F', 'H', '112°'], ['F', 'E', 'G', '68°'], ['G', 'F', 'H', 'n']], arrows: [['EF', 1], ['HG', 1]] })
})()

// PQRS is a trapezium, QR = QT, ∠QTS = 135°.
const PQRS = (() => {
  const S: P = [0, 7]
  const T: P = [5, 7]
  const R: P = [11, 7]
  const Q: P = [8, 4]
  const P_: P = [1.5, 4]
  return pf({ P: P_, Q, R, S, T }, { polys: ['PQRS'], segs: ['QT'], arcs: [['T', 'Q', 'S', '135°'], ['T', 'R', 'Q', 'b'], ['Q', 'T', 'R', 'c']], ticks: ['QT', 'QR'], arrows: [['PQ', 1], ['SR', 1]] })
})()

// Rhombus ABCD, ∠ABC = 98°, E on AC, F on DC, ∠EFD = 58°.
const RHOMBUS_AEF = (() => {
  const D: P = [0, 9]
  const C: P = [8, 9]
  const A = toward(D, 98, 8)
  const B: P = [A[0] + 8, A[1]]
  const F: P = [5.6, 9]
  const E = meet(F, 122, C, dir(C, A))
  return pf({ A, B, C, D, E, F }, { polys: ['ABCD'], segs: ['AC', 'EF'], arcs: [['B', 'A', 'C', '98°'], ['F', 'D', 'E', '58°'], ['E', 'A', 'F', '?']] })
})()

// Rhombus WXYZ, isosceles XVZ (VX = VZ), ∠XWZ = 46°, ∠XVZ = 64°.
const RHOMBUS_V = (() => {
  const W: P = [0, 5]
  const s = 10
  const X = toward(W, 23, s)
  const Z = toward(W, -23, s)
  const Y: P = [W[0] + 2 * s * Math.cos((23 * Math.PI) / 180), 5]
  const h = W[1] - X[1]
  const V: P = [X[0] + h / Math.tan((32 * Math.PI) / 180), 5]
  return pf({ W, X, Y, Z, V }, { polys: ['WXYZ', { s: 'XVZ', fill: '#cfe2ff' }], arcs: [['W', 'Z', 'X', '46°'], ['V', 'X', 'Z', '64°']], ticks: ['VX', 'VZ'] })
})()

// Square ABCD, AE = AF, ∠DAF = 32°, FC = EC.
const SQUARE_J = (() => {
  const A: P = [0, 0]
  const B: P = [10, 0]
  const C: P = [10, 10]
  const D: P = [0, 10]
  const t = 10 * Math.tan((32 * Math.PI) / 180)
  const F: P = [t, 10]
  const E: P = [10, t]
  return pf({ A, B, C, D, E, F }, { polys: ['ABCD', { s: 'AEF', fill: '#cfe2ff' }], arcs: [['A', 'D', 'F', '32°'], ['E', 'F', 'A', 'j']], ticks: ['AF', 'AE'], })
})()

// Math Talk: DEC isosceles, ∠ADE = 62°, ∠DEC = 82°, ∠ABC = 110°.
const TALK_ABCD = (() => {
  const D: P = [2, 9]
  const C = toward(D, 0, 8)
  const A = toward(D, 111, 6)
  const E = meet(D, 49, C, 131)
  const B = meet(A, 0, C, 110)
  return pf({ A, B, C, D, E }, { polys: ['ABCD', { s: 'DEC', fill: '#cfe2ff' }], arcs: [['D', 'A', 'E', '62°'], ['E', 'C', 'D', '82°'], ['B', 'A', 'C', '110°']], ticks: ['ED', 'EC'] })
})()

// Let's Try (a): right-angled triangles ABC and AEF, ADC isosceles with ∠ADC = 96°.
const LT_A = (() => {
  const B: P = [0, 10]
  const A: P = [0, 4]
  const C: P = [6 / Math.tan((42 * Math.PI) / 180), 10]
  const d = (C[0] * C[0] - 36) / (2 * C[0])
  const D: P = [d, 10]
  const E: P = [0, 1]
  const F: P = [A[0] + 0.5 * (A[0] - C[0]), 1]
  return pf({ A, B, C, D, E, F }, { polys: ['ABC'], segs: ['AD', 'EB', 'CF', 'EF'], arcs: [['D', 'C', 'A', '96°']], rights: ['BCA', 'EAF'], ticks: ['DA', 'DC'] })
})()

// Let's Try (b): rhombus KLMN and parallelogram LMPQ.
const LT_B = (() => {
  const L: P = [0, 5]
  const M = toward(L, 40, 6)
  const K = toward(L, -40, 6)
  const N: P = [M[0] + K[0] - L[0], M[1] + K[1] - L[1]]
  const Q: P = [12, 5]
  const P_: P = [M[0] + 12, M[1]]
  return pf({ K, L, M, N, P: P_, Q }, { polys: ['KLMN', { s: 'LMPQ', fill: 'none' }], segs: ['NQ'], arcs: [['M', 'N', 'P', '40°'], ['L', 'Q', 'M', '40°']] })
})()

// Let's Try (c): rhombuses PQRS and TQUS share the diagonal QS.
const LT_C = (() => {
  const Q: P = [6, 0]
  const S: P = [6, 12]
  const T = meet(Q, 211, S, 149)
  const U = meet(Q, 329, S, 31)
  const P_ = meet(Q, 191, S, 169)
  const R = meet(Q, 349, S, 11)
  return pf({ P: P_, Q, R, S, T, U }, { polys: ['PQRS', { s: 'TQUS', fill: '#cfe2ff' }], segs: [{ s: 'QS', dash: true }], arcs: [['Q', 'P', 'T', '20°'], ['S', 'U', 'Q', '59°'], ['R', 'S', 'Q', '?']] })
})()

// Let's Try (d): rhombus ABCD with ∠BCD = 28°, equilateral triangle BEC outside.
const LT_D = (() => {
  const D: P = [4, 8]
  const C: P = [14, 8]
  const B = toward(C, 152, 10)
  const A: P = [B[0] - 10, B[1]]
  const E = turn(B, C, 60)
  return pf({ A, B, C, D, E }, { polys: ['ABCD', { s: 'BEC', fill: '#cfe2ff' }], segs: [{ s: 'AE', colour: '#c0306a' }], arcs: [['C', 'D', 'B', '28°'], ['E', 'A', 'B', '?']], ticks: ['BE', 'EC', 'BC'] })
})()

// Let's Try (f): trapezium ABCD, ADE a straight line, EC = ED.
const LT_F = (() => {
  const A: P = [0, 8]
  const D: P = [8, 8]
  const B = toward(A, 70, 6)
  const C = meet(B, 0, D, 28)
  const E = meet(D, 0, C, 236)
  return pf({ A, B, C, D, E }, { polys: ['ABCD'], segs: ['DE', 'CE'], arcs: [['A', 'D', 'B', '70°'], ['C', 'B', 'D', '28°']], ticks: ['EC', 'ED'], arrows: [['BC', 1], ['AD', 1]] })
})()

// What Have I Learnt: trapezium ABCD, parallelogram EBCD, CDE isosceles.
const LEARNT_4 = (() => {
  const D: P = [3, 8]
  const C: P = [11, 8]
  const E = meet(D, 38, C, 142)
  const B: P = [E[0] + 8, E[1]]
  const A = meet(D, 79 + 38, E, 180)
  return pf({ A, B, C, D, E }, { polys: ['ABCD'], segs: ['DE', 'EC'], arcs: [['B', 'C', 'E', '38°'], ['D', 'E', 'A', '79°']], ticks: ['ED', 'EC'] })
})()

/** Split a regular polygon into triangles from one corner. */
function polySplit(n: number): FigSpec {
  const c: P = [6, 6]
  const v = [...Array(n)].map((_, i) => toward(c, 90 + 180 / n + (i * 360) / n, 5.5))
  const names = 'ABCDEFGH'.slice(0, n).split('')
  const pts: Pts = Object.fromEntries(names.map((k, i) => [k, v[i]]))
  return pf(pts, { polys: [names.join('')], segs: names.slice(2, n - 1).map((k) => ({ s: `A${k}`, dash: true, colour: '#c0306a' })), box: [0, 0, 12, 12] })
}

// ===========================================================================
// Chapter 5 figures
// ===========================================================================

/** A semicircle or quarter circle with its measurements. */
function partCircle(kind: 'semi' | 'quarter' | 'three', label: string): FigSpec {
  const O: P = [6, kind === 'semi' ? 7 : 8]
  const R = kind === 'semi' ? 5.5 : 6
  if (kind === 'semi')
    return pf({ _O: O, _A: toward(O, 180, R), _B: toward(O, 0, R) }, { paths: [{ d: sector(O, R, 0, 180), fill: '#ffe9b8' }], dims: [['_A,_B', label, -0.9]], box: [0, 0, 12, 9] })
  if (kind === 'quarter') return pf({ _O: O, _A: toward(O, 0, R), _B: toward(O, 90, R) }, { paths: [{ d: sector(O, R, 0, 90), fill: '#ffe9b8' }], rights: ['_O,_A,_B'], dims: [['_O,_A', label, -0.9]], box: [4, 0, 14, 10] })
  return pf({ _O: O, _A: toward(O, 0, R), _B: toward(O, 270, R) }, { paths: [{ d: sector(O, R, 0, 270), fill: '#ffe9b8' }], rights: ['_O,_A,_B'], dims: [['_O,_A', label, 0.9]], box: [-1, 1, 13, 15] })
}

/** A circle with a radius or diameter marked. */
function measured(label: string, kind: 'r' | 'd'): FigSpec {
  const O: P = [6, 6]
  const R = 5
  return pf({ O, _A: toward(O, kind === 'd' ? 180 : 0, R), _B: toward(O, 0, R) }, { paths: [{ d: circ(O, R), fill: '#fff3d6' }], segs: [kind === 'd' ? { s: '_A,_B', colour: '#1f6fd0' } : { s: 'O,_B', colour: '#2f8a42' }], dims: [[kind === 'd' ? '_A,_B' : 'O,_B', label, 0.8]], box: [0, 0, 12, 12] })
}

// LT1: name the diameter and the radii.
const NAME_PARTS = (() => {
  const O: P = [6, 6]
  const R = 5
  const T = toward(O, 200, R)
  const U = toward(O, 20, R)
  const P_ = toward(O, 120, R)
  const S = toward(O, 300, R)
  const E = toward(O, 80, R)
  const G = toward(O, 330, R)
  const H = toward(O, 230, R)
  return pf({ O, T, U, P: P_, S, E, G, H }, { paths: [{ d: circ(O, R), fill: '#fff3d6' }], segs: ['TU', 'PH', 'OE', 'OG', 'HS'], box: [0, 0, 12, 12] })
})()

// Quarter circle in a square of side 7: the part outside is shaded.
const SQ_QUARTER = pf({ _a: [0, 0], _b: [7, 0], _c: [7, 7], _d: [0, 7] }, { paths: [{ d: 'M 0 0 H 7 V 7 A 7 7 0 0 0 0 0 Z', fill: '#ff8cb6' }, { d: 'M 0 7 L 7 7 A 7 7 0 0 0 0 0 Z', fill: '#fff' }], polys: [{ s: '_a,_b,_c,_d', fill: 'none' }], dims: [['_d,_c', '7 cm', 1], ['_b,_c', '7 cm', 1]], box: [-1, -1, 8, 8] })

// A quarter circle of radius 14 with a bump added on one side and a dent cut on the other.
const BUMP_DENT = pf({ O: [2, 16], A: [16, 16], B: [2, 2] }, { paths: [{ d: 'M 2 16 A 7 7 0 0 0 16 16 A 14 14 0 0 0 2 2 A 7 7 0 0 1 2 16 Z', fill: '#ff8cb6' }, { d: 'M 2 16 L 16 16 A 14 14 0 0 0 2 2 Z', stroke: '#1f6fd0', dash: true }], dims: [['O,A', '14 cm', 2.2]], box: [0, 0, 18, 24] })

// Two quarter circles and a semicircle (radius 21): the arcs make one whole circle.
const CAP = (() => {
  const P_: P = [0, 21]
  const M: P = [21, 21]
  const Q: P = [42, 21]
  const S_: P = [0, 42]
  const T: P = [42, 42]
  const d = `M 0 21 A 21 21 0 0 1 42 21 L 42 42 A 21 21 0 0 1 21 21 A 21 21 0 0 1 0 42 Z`
  return pf({ _P: P_, _M: M, _Q: Q, _S: S_, _T: T }, { paths: [{ d, fill: '#ffe9b8' }], dims: [['_Q,_T', '21 cm', 1.4], ['_P,_M', '21 cm', -1.2]], box: [-4, -3, 46, 45] })
})()

// Two quarter circles overlapping in a square of side 7: the leaf in the middle.
const LEAF = pf({ _a: [0, 0], _b: [7, 0], _c: [7, 7], _d: [0, 7] }, { paths: [{ d: 'M 0 7 A 7 7 0 0 1 7 0 A 7 7 0 0 1 0 7 Z', fill: '#ff8cb6' }, { d: 'M 0 0 L 7 0 L 7 7 L 0 7 Z' }, { d: arcPath([0, 0], 7, 270, 360), dash: true }], dims: [['_d,_c', '7 cm', 1], ['_b,_c', '7 cm', 1]], box: [-1, -1, 8, 8] })

// A field: a 100 m by 48 m rectangle with a semicircle at each end.
const FIELD = pf({ _a: [24, 0], _b: [124, 0], _c: [124, 48], _d: [24, 48] }, { paths: [{ d: 'M 24 0 H 124 A 24 24 0 0 1 124 48 H 24 A 24 24 0 0 1 24 0 Z', fill: '#c9e7b2' }, { d: 'M 24 0 V 48 M 124 0 V 48', dash: true }], dims: [['_a,_b', '100 m', 1.4], ['_b,_c', '48 m', -2]], box: [-2, -8, 150, 56] })

// Square with four quarter circles at the corners (each radius 5).
const PETALS = pf({ _a: [0, 0], _b: [10, 0], _c: [10, 10], _d: [0, 10] }, { paths: [sector([0, 0], 5, 270, 360), sector([10, 0], 5, 180, 270), sector([10, 10], 5, 90, 180), sector([0, 10], 5, 0, 90)].map((d) => ({ d, fill: '#ff8cb6' })), polys: [{ s: '_a,_b,_c,_d', fill: 'none' }], dims: [['_a,_b', '10 cm', 1]], box: [-1, -1, 11, 11] })

// Square of side 8 minus a quarter circle.
const SQ8 = pf({ _a: [0, 0], _b: [8, 0], _c: [8, 8], _d: [0, 8] }, { paths: [{ d: 'M 0 0 H 8 V 8 A 8 8 0 0 0 0 0 Z', fill: '#ff8cb6' }, { d: 'M 0 8 L 8 8 A 8 8 0 0 0 0 0 Z', fill: '#fff' }], polys: [{ s: '_a,_b,_c,_d', fill: 'none' }], dims: [['_d,_c', '8 cm', 1]], box: [-1, -1, 9, 9] })

// Two circles of radius 10 and the two lines touching them: the part between the centres is shaded.
const TWO_CIRCLES = pf({ _a: [10, 0], _b: [30, 0], _c: [30, 20], _d: [10, 20] }, { paths: [{ d: 'M 10 0 H 30 A 10 10 0 0 0 30 20 H 10 A 10 10 0 0 0 10 0 Z', fill: '#ff8cb6' }, { d: circ([10, 10], 10) }, { d: circ([30, 10], 10) }, { d: 'M 0 0 H 40 M 0 20 H 40' }], dims: [['_a,_b', '20 cm', 1], ['_b,_c', '10 cm + 10 cm', -2.6]], box: [-2, -4, 42, 24] })

// A curved path 7 m wide: two semicircular bands, inner diameter 28 m.
const WAVE = pf({ _a: [0, 21], _b: [7, 21], _c: [35, 21] }, { paths: [{ d: 'M 0 21 A 21 21 0 0 1 42 21 L 35 21 A 14 14 0 0 0 7 21 Z', fill: '#ffd9a0' }, { d: 'M 35 21 A 21 21 0 0 0 77 21 L 70 21 A 14 14 0 0 1 42 21 Z', fill: '#ffd9a0' }], dims: [['_a,_b', '7 m', -1.2], ['_b,_c', '28 m', -1.2]], box: [-2, -2, 79, 44] })

// ===========================================================================
// Chapter 4: Angles in Geometrical Figures
// ===========================================================================

export const P6_CHAPTERS_B: Chapter[] = [
  chapter(4, 'Angles in Geometrical Figures', 'pp. 79–90', [
    ['opener', 'Chapter Opener', 'p. 79'],
    ['unknown', 'Finding Unknown Angles', 'pp. 80–88'],
    ['around', 'Mathematics Around Us', 'p. 89'],
    ['think', 'Thinking Aloud', 'p. 89'],
    ['learnt', 'What Have I Learnt?', 'p. 90'],
  ], '6'),
  chapter(5, 'Circles', 'pp. 91–114', [
    ['opener', 'Chapter Opener', 'p. 91'],
    ['parts', 'Parts of a Circle', 'pp. 92–96'],
    ['circum', 'Circumference of a Circle', 'pp. 97–99'],
    ['semiper', 'Perimeter of a Semicircle and a Quarter Circle', 'pp. 100–102'],
    ['area', 'Area of a Circle', 'pp. 103–106'],
    ['semiarea', 'Area of a Semicircle and a Quarter Circle', 'p. 107'],
    ['comp', 'Area and Perimeter of Composite Figures', 'pp. 108–112'],
    ['around', 'Mathematics Around Us', 'p. 113'],
    ['think', 'Thinking Aloud', 'p. 113'],
    ['learnt', 'What Have I Learnt?', 'p. 114'],
  ], '6'),
]

const [C4, C5] = P6_CHAPTERS_B

const c4: Deck[] = [
  section(C4, 'opener', 'Four-sided figures in a bridge and a house: every angle can be found from the rules we know.', { scene: 'rail', sprites: ['car'] }, [
    s('bridge', 'Shapes in buildings', 'TB 6 p. 79', () => (
      <Story
        scene="rail"
        cast={[{ who: 'jessie', x: 14 }, { who: 'bolt', x: 82, flip: true }]}
        lines={[
          { who: 'jessie', text: 'I can see *4-sided figures* and *triangles* in the design of this bridge.', show: <TrussBridge /> },
          { who: 'bolt', text: 'A roof makes an *isosceles triangle*: two equal sloping sides, two equal angles.', show: <Gable apex="?" base="35°" /> },
          { who: 'jessie', text: 'And a *trapezium*: one pair of parallel sides.', show: fig(EFGH, 11) },
          { who: 'bolt', text: 'Use *every rule we know*, one step at a time, to find any angle.', show: eq('line 180° · point 360° · triangle 180°') },
        ]}
      />
    )),
  ], 10),
  section(C4, 'unknown', 'Combine the angle rules for lines, triangles and four-sided figures to find unknown angles.', { scene: 'paper', sprites: ['pencil'] }, [
    s('rules', 'The rules we know', 'TB 6 pp. 80–82', () => (
      <Teach
        title="Angle rules"
        scene="sky"
        guide={{ who: 'bolt', text: 'Name the rule at every step.' }}
        cards={[
          { head: 'straight line', body: 'Angles on a straight line add up to 180°.', visual: fig(angleSpec({ rays: [0, 65, 180], arcs: [{ from: 0, to: 1, text: 'w' }, { from: 1, to: 2, text: '115°' }], names: ['B', '', 'A'], h: 7, at: [6, 5.8] }), 9) },
          { head: 'vertically opposite', body: 'Vertically opposite angles are equal.', visual: fig(angleSpec({ rays: [0, 41, 180, 221], arcs: [{ from: 0, to: 1, text: '41°' }, { from: 2, to: 3, text: 'x' }], names: ['B', 'D', 'A', 'C'] }), 9) },
          { head: 'at a point', body: 'Angles at a point add up to 360°.', visual: fig(angleSpec({ rays: [0, 150, 223, 293], arcs: [{ from: 0, to: 1, text: '150°' }, { from: 1, to: 2, text: '73°' }, { from: 2, to: 3, text: '70°' }, { from: 3, to: 0, text: 'y' }], o: '' }), 9) },
          { head: 'triangle', body: 'Angles in a triangle add up to 180°. Isosceles: 2 equal angles. Equilateral: 60° each.', visual: fig(DEF, 8) },
          { head: 'parallelogram, rhombus', body: 'Opposite angles are equal. Angles between a pair of parallel sides add up to 180°.', visual: fig(WXYZ, 9) },
          { head: 'trapezium', body: 'Angles between the pair of parallel sides add up to 180°.', visual: fig(EFGH, 9) },
        ]}
      />
    )),
    s('recap', 'Warm up', 'TB 6 pp. 80–82', () => <AskAbout tag="recap" scene="paper" intro="Use one rule each time." visual={(qi) => fig([DEF, JKL, WXYZ, WXYZ, EFGH][Math.min(qi, 4)], 12)} qs={[w('DEF is isosceles with DE = DF. Find ∠DFE.', '66°', '48°', '132°'), w('JKL is right-angled at K. Find ∠LJK.', '55°', '35°', '145°'), w('WXYZ is a parallelogram. Find k.', '40°', '140°', '50°'), w('Find m.', '140°', '40°', '220°'), w('EFGH is a trapezium. Find n.', '112°', '68°', '44°')]} />),
    s('pqrs', 'Trapezium and isosceles triangle', 'TB 6 p. 83', () => <AskAbout tag="unknown angles" scene="paper" intro="PQRS is a trapezium. QRT is isosceles with QR = QT. ∠QTS = 135°." visual={fig(PQRS, 15)} qs={[w('STR is a straight line. b = 180° − 135° = ?', '45°', '55°', '135°'), w('QT = QR, so ∠QRT = ?', '45°', '90°', '135°'), w('Find c (∠TQR).', '90°', '45°', '100°')]} />),
    s('aef', 'Inside a rhombus', 'TB 6 p. 84', () => <AskAbout tag="unknown angles" scene="paper" intro="ABCD is a rhombus. ∠ABC = 98° and ∠EFD = 58°. Find ∠AEF." visual={fig(RHOMBUS_AEF, 15)} qs={[w('∠ADC = ∠ABC = ?', '98°', '82°', '58°'), w('In isosceles triangle ACD, ∠ACD = (180° − 98°) ÷ 2 = ?', '41°', '49°', '82°'), w('∠EFC = 180° − 58° = ?', '122°', '32°', '58°'), w('∠FEC = 180° − 122° − 41° = ?', '17°', '27°', '41°'), w('∠AEF = 180° − 17° = ?', '163°', '153°', '17°')]} />),
    s('vzy', 'Two isosceles triangles', 'TB 6 p. 85', () => <AskAbout tag="unknown angles" scene="paper" intro="WXYZ is a rhombus. XVZ is isosceles. ∠XWZ = 46° and ∠XVZ = 64°. Find ∠VZY." visual={fig(RHOMBUS_V, 15)} qs={[w('∠XYZ = ∠XWZ = ?', '46°', '134°', '64°'), w('∠XZY = (180° − 46°) ÷ 2 = ?', '67°', '58°', '134°'), w('∠XZV = (180° − 64°) ÷ 2 = ?', '58°', '67°', '116°'), w('∠VZY = 67° − 58° = ?', '9°', '19°', '125°')]} />),
    s('square', 'A square and an isosceles triangle', 'TB 6 p. 86', () => <AskAbout tag="unknown angles" scene="paper" intro="ABCD is a square. AE = AF, ∠DAF = 32° and FC = EC. Find j." visual={fig(SQUARE_J, 13)} qs={[w('∠EAB = ∠DAF = ?', '32°', '58°', '26°'), w('∠FAE = 90° − 32° − 32° = ?', '26°', '58°', '32°'), w('j = (180° − 26°) ÷ 2 = ?', '77°', '64°', '58°'), w('Another way: ∠AFD = 58°, ∠EFC = 45°, so ∠AFE = 180° − 58° − 45° = ?', '77°', '13°', '87°')]} />),
    s('talk', 'Is it a parallelogram?', 'TB 6 p. 86', () => <ClaimVote prompt={<>DEC is isosceles (ED = EC). ∠ADE = 62°, ∠DEC = 82°, ∠ABC = 110°. Is ABCD a parallelogram?</>} visual={fig(TALK_ABCD, 14)} claims={[{ who: 'pip', text: 'Yes — it looks like one.', right: false }, { who: 'bolt', text: 'No: ∠ADC = 62° + 49° = 111°, but ∠ABC = 110°.', right: true }]} why="∠EDC = (180° − 82°) ÷ 2 = 49°, so ∠ADC = 111°. In a parallelogram opposite angles are equal; 111° ≠ 110°, so ABCD is not a parallelogram. Never trust how a figure looks!" />),
  ], 35),
  section(C4, 'around', 'Trapezium bridges, A-frame ladders, roof trusses, octagon signs and hexagon tiles.', { scene: 'rail', sprites: ['car'] }, [
    s('bridge', 'A trapezium bridge', 'TB 6 p. 89', () => <AskAbout tag="mathematics around us" scene="rail" intro="Bridges often use trapezium-shaped frames: a broad base spreads the weight." visual={<TrussBridge />} qs={[w('A frame has a base angle of 62°. What is the angle above it, between the same pair of parallel sides?', '118°', '62°', '28°'), w('What shapes can you see inside the trapezium frame?', 'triangles and parallelograms', 'only circles', 'only squares'), w('Why are triangles used in the frames?', 'A triangle keeps its shape', 'Triangles use less paint', 'Triangles look nicer')]} />),
    s('ladder', 'An A-frame ladder', 'TB 6 p. 89', () => <AskAbout tag="mathematics around us" scene="class" intro="The two legs of a step ladder are equal, so ladder and floor make an isosceles triangle." visual={<Ladder apex="34°" foot="?" />} qs={[w('The legs open at 34°. What angle does each leg make with the floor?', '73°', '146°', '56°'), w('For safety the legs should make about 75° with the floor. Angle at the top?', '30°', '15°', '105°')]} />),
    s('roof', 'A roof truss', 'TB 6 p. 89', () => <AskAbout tag="mathematics around us" scene="field" intro="A roof truss is an isosceles triangle with a post from the top straight down to the middle of the base." visual={<Gable apex="?" base="32°" />} qs={[w('Each base angle is 32°. The top angle?', '116°', '148°', '58°'), w('The post splits the top angle equally. Each half?', '58°', '32°', '116°'), w('The post meets the base at …', '90°', '58°', '32°')]} />),
    s('signs', 'Signs and tiles', 'TB 6 p. 89', () => <AskAbout tag="mathematics around us" scene="rail" intro="A STOP sign is a regular octagon; floor tiles are often regular hexagons." visual={row(<><PolySign sides={8} text="STOP" sub="8 equal angles" /><PolySign sides={6} text="" colour="#e7b77a" sub="a hexagon tile" /></>)} qs={[w('Angles in a 6-sided figure add up to 720°. Each angle of the hexagon tile?', '120°', '108°', '135°'), w('An 8-sided figure splits into 6 triangles. Angle sum?', '1080°', '1440°', '720°'), w('Each angle of the STOP sign?', '135°', '120°', '150°'), w('3 hexagon tiles meet at a corner. 3 × 120° = ?', '360°', '180°', '240°')]} />),
  ]),
  section(C4, 'think', 'Split a figure into triangles to find its angle sum.', { scene: 'class', sprites: ['block'] }, [
    s('split', 'Triangles inside', 'TB 6 p. 89', () => <AskAbout tag="thinking aloud" scene="paper" intro="Draw lines from one corner to split the figure into triangles. Each triangle is 180°." visual={(qi) => fig(polySplit([4, 5, 6, 6][Math.min(qi, 3)]), 10)} qs={[w('A trapezium splits into 2 triangles. Angle sum?', '360°', '180°', '540°'), w('A 5-sided figure splits into 3 triangles. Angle sum?', '540°', '360°', '900°'), w('A 6-sided figure splits into 4 triangles. Angle sum?', '720°', '1080°', '600°'), w('A figure with 10 sides would have how many triangles?', '8', '10', '9')]} />),
    s('vote', 'Do you agree?', 'TB 6 p. 89', () => <ClaimVote prompt={<>Find the angle sum of a 5-sided figure.</>} visual={fig(polySplit(5), 10)} claims={[{ who: 'ravi', text: 'Draw lines from the middle: 5 triangles, so 5 × 180° = 900°.', right: false }, { who: 'jessie', text: 'Draw lines from one corner: 3 triangles, so 3 × 180° = 540°.', right: true }]} why="From the middle, the 5 triangles also include the 360° around the centre point, which is not part of the figure’s angles: 900° − 360° = 540°. Both ways agree when you take that off." />),
  ]),
  section(C4, 'learnt', 'Finding unknown angles step by step.', { scene: 'space', sprites: ['trophy'] }, [
    s('learnt', 'What Have I Learnt?', 'TB 6 p. 90', () => <AskAbout tag="what have I learnt?" scene="paper" intro="ABCD is a trapezium. EBCD is a parallelogram; CDE is isosceles with ED = EC. ∠CBE = 38°, ∠EDA = 79°." visual={fig(LEARNT_4, 15)} qs={[w('∠EDC = ∠CBE (parallelogram). ∠EDC = ?', '38°', '79°', '104°'), w('∠ECD = ∠EDC (isosceles). ∠ECD = ?', '38°', '52°', '76°'), w('∠BCE = 180° − 38° − 38° = ?', '104°', '142°', '76°'), w('∠DAE = 180° − 38° − 79° = ?', '63°', '73°', '117°')]} />),
    s('review', 'Review', 'TB 6 p. 90 · review', () => (
      <Quiz
        title="review"
        qs={[
          { prompt: 'In an isosceles triangle the top angle is 40°. Each base angle?', visual: eq('(180° − 40°) ÷ 2'), options: ['70°', '140°', '50°'], answer: '70°' },
          { prompt: 'A rhombus has an angle of 64°. The angle next to it?', visual: eq('64° + ? = 180°'), options: ['116°', '64°', '26°'], answer: '116°' },
          { prompt: 'Angle sum of a 7-sided figure?', visual: eq('(7 − 2) × 180°'), options: ['900°', '1260°', '720°'], answer: '900°' },
        ]}
      />
    )),
  ]),
  letsTry(C4, 1, 'unknown', '87', 'Unknown angles', { scene: 'paper', sprites: ['pencil'] }, [
    s('a', 'Right-angled triangles', 'TB 6 p. 87', () => <AskAbout tag="let’s try" scene="paper" intro="ABC and AEF are right-angled triangles. EB and CF are straight lines. ADC is isosceles (DA = DC) and ∠ADC = 96°." visual={fig(LT_A, 13)} qs={[w('Find ∠ACD.', '42°', '84°', '48°'), w('Find ∠DAB.', '6°', '42°', '12°'), w('Find ∠FAE.', '48°', '42°', '90°')]} />),
    s('b', 'Rhombus and parallelogram', 'TB 6 p. 87', () => <AskAbout tag="let’s try" scene="paper" intro="KLMN is a rhombus and LMPQ is a parallelogram. ∠NMP = ∠MLQ = 40°." visual={fig(LT_B, 15)} qs={[w('Find ∠MPQ.', '40°', '140°', '100°'), w('Find ∠KNQ.', '140°', '40°', '100°')]} />),
    s('c', 'Two rhombuses', 'TB 6 p. 87', () => <AskAbout tag="let’s try" scene="paper" intro="PQRS and TQUS are rhombuses. ∠PQT = 20° and ∠QSU = 59°." visual={fig(LT_C, 12)} qs={[w('∠TQS = ∠QSU = ?', '59°', '20°', '79°'), w('∠PQS = 20° + 59° = ?', '79°', '39°', '101°'), w('Find ∠QRS.', '22°', '79°', '42°')]} />),
    s('d', 'Rhombus and equilateral triangle', 'TB 6 p. 88', () => <AskAbout tag="let’s try" scene="paper" intro="ABCD is a rhombus and BEC is an equilateral triangle. ∠BCD = 28°." visual={fig(LT_D, 15)} qs={[w('∠ABC = 180° − 28° = ?', '152°', '28°', '62°'), w('∠ABE = 360° − 152° − 60° = ?', '148°', '92°', '32°'), w('BA = BC = BE. Find ∠AEB.', '16°', '32°', '74°')]} />),
    s('f', 'Is it a parallelogram?', 'TB 6 p. 88', () => <AskAbout tag="let’s try" scene="paper" intro="ABCD is a trapezium (BC ∥ AD). ADE is a straight line and EC = ED." visual={fig(LT_F, 14)} qs={[w('∠ADC = 180° − 28° = ?', '152°', '62°', '28°'), w('∠CDE = ∠DCE = ?', '28°', '152°', '56°'), w('∠BCE = 28° + 28° = ?', '56°', '28°', '84°'), w('∠BAE = 70°. Is ABCE a parallelogram?', 'No, 70° ≠ 56°', 'Yes')]} />),
  ], [
    s('m1', 'A kite-shaped badge', '', () => <AskAbout tag="try more" scene="paper" intro="ABCD is a parallelogram with ∠DAB = 65°. BE bisects ∠ABC (cuts it in half)." visual={eq('∠ABC = 180° − 65°')} qs={[w('∠ABC = ?', '115°', '65°', '25°'), w('∠ABE = ?', '57.5°', '32.5°', '115°')]} />),
    s('m2', 'Two isosceles triangles', '', () => <AskAbout tag="try more" scene="paper" intro="PQR is isosceles with PQ = PR and ∠QPR = 36°. S is on PR with QS = QR." visual={eq('∠PQR = ∠PRQ = (180° − 36°) ÷ 2')} qs={[w('∠PRQ = ?', '72°', '36°', '54°'), w('∠QSR = ∠QRS = ?', '72°', '36°', '108°'), w('∠SQR = 180° − 72° − 72° = ?', '36°', '72°', '18°')]} />),
  ]),
]

// ===========================================================================
// Chapter 5: Circles
// ===========================================================================

const c5: Deck[] = [
  section(C5, 'opener', 'Plates, coasters, wheels, an amphitheatre and a roundabout: why are they round?', { scene: 'park', sprites: ['car'] }, [
    s('round', 'Round things', 'TB 6 p. 91', () => (
      <Story
        scene="park"
        cast={[{ who: 'pip', x: 14 }, { who: 'ravi', x: 82, flip: true }]}
        lines={[
          { who: 'pip', text: 'A *plate*, some *coasters* and a *wheel*. All circles!', show: fig(circleSpec(['circumference'], { names: false }), 8) },
          { who: 'ravi', text: 'Every point on a circle is the *same distance from the centre*. That is why a wheel rolls smoothly.', show: fig(circleSpec(['centre', 'radii']), 9) },
          { who: 'pip', text: 'A *roundabout* lets cars go round at the same distance from the middle.', show: <ClockFace h={3} m={0} size={7} /> },
          { who: 'ravi', text: 'Let us find the *distance round* a circle, and the *space inside* it.', show: eq('circumference · area') },
        ]}
      />
    )),
  ], 10),
  section(C5, 'parts', 'Semicircles, quarter circles, centre, radius, diameter and circumference.', { scene: 'paper', sprites: ['pencil'] }, [
    s('halves', 'Halves and quarters', 'TB 6 p. 92', () => (
      <Teach
        title="Semicircles and quarter circles"
        scene="paper"
        guide={{ who: 'jessie', text: 'Count the curved and straight sides.' }}
        cards={[
          { head: 'semicircle', body: 'Half a circle: 1 curved side and 1 straight side.', visual: fig(partCircle('semi', ''), 8) },
          { head: 'quarter circle', body: 'A quarter of a circle: 1 curved side and 2 straight sides.', visual: fig(partCircle('quarter', ''), 8) },
          { head: '2 quarters', body: 'A semicircle is made of 2 quarter circles.', visual: fig({ ...partCircle('semi', ''), segs: [{ a: [6, 7], b: [6, 1.5] }] }, 8) },
        ]}
      />
    )),
    s('teach', 'Parts of a circle', 'TB 6 pp. 93–94', () => (
      <Teach
        title="Centre, radius, diameter, circumference"
        scene="paper"
        guide={{ who: 'bolt', text: 'Diameter = 2 × radius.' }}
        cards={[
          { head: 'centre and circumference', body: 'Draw with a pin, string and pencil. The distance round is the circumference.', visual: fig(circleSpec(['centre', 'circumference']), 8) },
          { head: 'diameter', body: 'A straight line through the centre, from side to side: AB.', visual: fig(circleSpec(['diameter']), 8) },
          { head: 'radius', body: 'From the centre to the circle: OA, OB and OC are radii.', visual: fig(circleSpec(['diameter', 'radius']), 8) },
          { head: 'the rule', body: 'Diameter = 2 × Radius · Radius = Diameter ÷ 2', visual: eq('d = 2 × r') },
        ]}
      />
    )),
    s('find', 'Radius and diameter', 'TB 6 p. 95', () => <AskAbout tag="parts of a circle" scene="paper" intro="Use Diameter = 2 × Radius." visual={(qi) => fig(measured(['4 cm', '5.5 m', '10 cm', '15 m'][Math.min(qi, 3)], qi < 2 ? 'r' : 'd'), 9)} qs={[w('Radius 4 cm. Diameter?', '8 cm', '2 cm', '12.56 cm'), w('Radius 5.5 m. Diameter?', '11 m', '2.75 m', '10.5 m'), w('Diameter 10 cm. Radius?', '5 cm', '20 cm', '3.14 cm'), w('Diameter 15 m. Radius?', '7.5 m', '30 m', '7 m')]} />),
    s('talk', 'Is it a diameter?', 'TB 6 p. 94', () => <ClaimVote prompt={<>O is the centre. The bent line P–O–Q is 2 radii long. Is it a diameter?</>} visual={fig(circleSpec(['radii']), 9)} claims={[{ who: 'ravi', text: 'Yes, it is twice the radius.', right: false }, { who: 'pip', text: 'No, a diameter must be a straight line.', right: true }]} why="A diameter is a straight line that passes through the centre from one side of the circle to the other. A bent line made of two radii is not a diameter." />),
  ]),
  section(C5, 'circum', 'Roll a circle along a ruler: the circumference is about 3.14 times the diameter. That number is π.', { scene: 'class', sprites: ['coin'] }, [
    s('roll', 'Roll it', 'TB 6 p. 97', () => <RollTool />),
    s('table', 'Circumference ÷ diameter', 'TB 6 p. 97', () => <AskAbout tag="circumference" scene="class" intro="Three round things rolled one turn." visual={<table className="p6-rtable"><tbody><tr><th>object</th><td>coaster</td><td>paper plate</td><td>clock</td></tr><tr><th>circumference</th><td>18.8 cm</td><td>37.7 cm</td><td>62.8 cm</td></tr><tr><th>diameter</th><td>6 cm</td><td>12 cm</td><td>20 cm</td></tr></tbody></table>} qs={[w('Circumference ÷ diameter for the clock?', '3.14', '3', '42.8'), w('Is it about the same for every circle?', 'Yes, about 3.14', 'No'), w('We call this number …', 'π (pi)', 'the radius', 'the area'), w('We usually take π as 3.14 or …', '22/7', '7/22', '3/14')]} />),
    s('teach', 'Using the formula', 'TB 6 pp. 97–99', () => (
      <Teach
        title="Circumference = π × Diameter"
        scene="class"
        guide={{ who: 'jessie', text: 'Or 2 × π × Radius.' }}
        cards={[
          { head: 'diameter 21 cm, π = 22/7', body: '22/7 × 21 = 66 cm', visual: fig(measured('21 cm', 'd'), 7) },
          { head: 'radius 7 m, π = 22/7', body: '2 × 22/7 × 7 = 44 m', visual: fig(measured('7 m', 'r'), 7) },
          { head: 'hula hoop, 70 cm across', body: '3.14 × 70 = 219.8 cm', visual: fig(measured('70 cm', 'd'), 7) },
          { head: 'bicycle wheel, radius 36 cm', body: '2 × 3.14 × 36 = 226.08 cm', visual: fig(measured('36 cm', 'r'), 7) },
        ]}
      />
    )),
    s('wheels', 'Bigger wheel, further', 'TB 6 p. 99', () => <AskAbout tag="math talk" scene="park" intro="One turn of a wheel moves the bicycle one circumference." visual={row(<>{fig(measured('70 cm', 'd'), 7)}{fig(measured('50 cm', 'd'), 5)}</>)} qs={[w('Which bicycle goes further in one turn?', 'the one with the bigger wheel', 'the one with the smaller wheel', 'the same'), w('Wheel of 70 cm: distance in one turn? (π = 22/7)', '220 cm', '110 cm', '154 cm')]} />),
  ]),
  section(C5, 'semiper', 'Perimeter of a semicircle or quarter circle: the curved part plus the straight sides.', { scene: 'paper', sprites: ['pencil'] }, [
    s('teach', 'Arc + straight sides', 'TB 6 pp. 100–101', () => (
      <Teach
        title="Perimeter = arc + straight sides"
        scene="paper"
        guide={{ who: 'bolt', text: 'Don’t forget the straight sides!' }}
        cards={[
          { head: 'semicircle, diameter 10 cm', body: 'arc = 31.4 ÷ 2 = 15.7 cm · perimeter = 15.7 + 10 = 25.7 cm', visual: fig(partCircle('semi', '10 cm'), 8) },
          { head: 'quarter circle, radius 5 cm', body: 'arc = 31.4 ÷ 4 = 7.85 cm · perimeter = 7.85 + 5 + 5 = 17.85 cm', visual: fig(partCircle('quarter', '5 cm'), 8) },
          { head: 'semicircle, radius 28 cm', body: 'arc = 1/2 × 2 × 22/7 × 28 = 88 · perimeter = 88 + 28 + 28 = 144 cm', visual: fig(partCircle('semi', '56 cm'), 8) },
          { head: 'three-quarter circle, radius 14 cm', body: 'arc = 3/4 × 88 = 66 · perimeter = 66 + 14 + 14 = 94 cm', visual: fig(partCircle('three', '14 cm'), 8) },
        ]}
      />
    )),
    s('try', 'Find the perimeter', 'TB 6 p. 101', () => <AskAbout tag="perimeter" scene="paper" intro="Find the arc first, then add the straight sides." visual={(qi) => fig(qi < 2 ? partCircle('semi', '28 cm + 28 cm') : partCircle('three', '14 cm'), 10)} qs={[w('Semicircle, radius 28 cm: arc length? (π = 22/7)', '88 cm', '176 cm', '44 cm'), w('Its perimeter?', '144 cm', '116 cm', '88 cm'), w('Three-quarter circle, radius 14 cm: perimeter?', '94 cm', '66 cm', '80 cm')]} />),
  ]),
  section(C5, 'area', 'Estimate on a grid, then cut a circle into sectors: Area = π × Radius × Radius.', { scene: 'paper', sprites: ['pencil'] }, [
    s('grid', 'Count the squares', 'TB 6 p. 103', () => {
      const g = gridCircleSpec(4, true)
      return <AskAbout tag="area of a circle" scene="paper" intro="A circle of radius 4 cm on a 1-cm grid. Look at one quarter: dark squares are whole, light ones are more than half." visual={fig(gridCircleSpec(4).spec, 11)} qs={[w(`One quarter has ${g.whole} whole squares and ${g.most} more-than-half squares. About how many squares in the quarter?`, `${g.whole + g.most}`, `${g.whole}`, '16'), w(`So the whole circle is about 4 × ${g.whole + g.most} = ?`, `${4 * (g.whole + g.most)} cm²`, `${g.whole + g.most} cm²`, '64 cm²'), w('Is there a way without counting squares?', 'Yes, a formula', 'No')]} />
    }),
    s('sectors', 'Cut and rearrange', 'TB 6 p. 104', () => <SectorTool />),
    s('teach', 'Using the formula', 'TB 6 p. 105', () => (
      <Teach
        title="Area of circle = π × Radius × Radius"
        scene="paper"
        guide={{ who: 'pip', text: 'Find the radius first!' }}
        cards={[
          { head: 'the rectangle', body: 'length = half the circumference = π × r · breadth = r', visual: <SectorStrip n={16} size={14} labels={false} /> },
          { head: 'radius 7 cm, π = 22/7', body: '22/7 × 7 × 7 = 154 cm²', visual: fig(measured('7 cm', 'r'), 7) },
          { head: 'diameter 20 cm, π = 3.14', body: 'radius = 10 cm · 3.14 × 10 × 10 = 314 cm²', visual: fig(measured('20 cm', 'd'), 7) },
        ]}
      />
    )),
  ]),
  section(C5, 'semiarea', 'Half or a quarter of the whole circle’s area.', { scene: 'paper', sprites: ['pencil'] }, [
    s('teach', 'Half and quarter', 'TB 6 p. 107', () => <AskAbout tag="area" scene="paper" intro="Find the whole circle’s area, then halve it or quarter it." visual={(qi) => fig(qi < 2 ? partCircle('semi', '42 cm') : partCircle('quarter', '4 cm'), 10)} qs={[w('Semicircle, diameter 42 cm. Radius?', '21 cm', '42 cm', '84 cm'), w('Area of the semicircle? (π = 22/7)', '693 cm²', '1386 cm²', '66 cm²'), w('Quarter circle, radius 4 cm. Area? (π = 3.14)', '12.56 cm²', '50.24 cm²', '6.28 cm²')]} />),
  ]),
  section(C5, 'comp', 'Composite figures: add, take away, or move pieces round.', { scene: 'paper', sprites: ['pencil'] }, [
    s('corner', 'Square minus quarter circle', 'TB 6 p. 108', () => <AskAbout tag="composite figures" scene="paper" intro="A quarter circle sits in a square of side 7 cm. The pink part is shaded. (π = 22/7)" visual={fig(SQ_QUARTER, 11)} qs={[w('Arc length = 1/4 × 2 × 22/7 × 7 = ?', '11 cm', '22 cm', '38.5 cm'), w('Perimeter of the shaded part = 11 + 7 + 7 = ?', '25 cm', '18 cm', '39 cm'), w('Area of the quarter circle?', '38.5 cm²', '49 cm²', '154 cm²'), w('Area of the shaded part = 49 − 38.5 = ?', '10.5 cm²', '38.5 cm²', '11 cm²')]} />),
    s('move', 'Fill the dent', 'TB 6 p. 109', () => <AskAbout tag="composite figures" scene="paper" intro="2 identical semicircles and a quarter circle of radius 14 cm. One semicircle bulges out, the other cuts in. (π = 22/7)" visual={fig(BUMP_DENT, 10)} qs={[w('If you move the bump into the dent, what shape is left?', 'the quarter circle', 'a semicircle', 'a square'), w('Shaded area = 1/4 × 22/7 × 14 × 14 = ?', '154 cm²', '616 cm²', '308 cm²')]} />),
    s('cap', 'Arcs that make a circle', 'TB 6 p. 109', () => <AskAbout tag="composite figures" scene="paper" intro="2 quarter circles and a semicircle, all of radius 21 cm. (π = 22/7)" visual={fig(CAP, 11)} qs={[w('The curved parts together make …', 'one whole circle', 'a semicircle', 'two circles'), w('Circumference of a circle of radius 21 cm?', '132 cm', '66 cm', '1386 cm'), w('Perimeter of the figure = 132 + 21 + 21 = ?', '174 cm', '132 cm', '153 cm')]} />),
    s('leaf', 'Two quarter circles overlap', 'TB 6 p. 110', () => <AskAbout tag="composite figures" scene="paper" intro="Two quarter circles of radius 7 cm overlap in a square. (π = 22/7)" visual={fig(LEAF, 11)} qs={[w('The leaf’s perimeter is two arcs: 2 × 11 = ?', '22 cm', '25 cm', '44 cm'), w('Each corner piece outside a quarter circle = 49 − 38.5 = ?', '10.5 cm²', '38.5 cm²', '11 cm²'), w('Leaf = 49 − 10.5 − 10.5 = ?', '28 cm²', '38.5 cm²', '17.5 cm²')]} />),
    s('field', 'A school field', 'TB 6 p. 111', () => <AskAbout tag="composite figures" scene="field" intro="A rectangle 100 m by 48 m with a semicircle at each end. (π = 3.14)" visual={fig(FIELD, 14)} qs={[w('The two semicircles make a circle of radius …', '24 m', '48 m', '50 m'), w('Area of that circle?', '1808.64 m²', '7234.56 m²', '150.72 m²'), w('Area of the rectangle?', '4800 m²', '296 m²', '2400 m²'), w('Area of the whole figure?', '6608.64 m²', '4800 m²', '9408.64 m²')]} />),
  ], 30),
  section(C5, 'around', 'An observation wheel, a bicycle computer, pizza sizes, a running track, a sprinkler and a clock.', { scene: 'park', sprites: ['car'] }, [
    s('flyer', 'An observation wheel', 'TB 6 p. 113', () => <AskAbout tag="mathematics around us" scene="sky" intro="The Singapore Flyer’s wheel is about 150 m across, with 28 capsules spaced equally round it." visual={<BigWheel d="150 m" capsules={28} />} qs={[w('About how far does a capsule travel in one turn? (π = 3.14)', '471 m', '235.5 m', '17 662.5 m'), w('How far apart are neighbouring capsules along the rim?', 'about 16.8 m', 'about 5.4 m', 'about 28 m'), w('A turn takes about 30 minutes. About how many metres a minute?', 'about 16 m', 'about 5 m', 'about 471 m'), w('Why does a bigger wheel give a better view?', 'The top is higher, so you can see further', 'The capsules are bigger')]} />),
    s('bike', 'A bicycle computer', 'TB 6 p. 113', () => <AskAbout tag="mathematics around us" scene="park" intro="A bike computer counts wheel turns. The wheel is 70 cm across. (π = 22/7)" visual={(qi) => <BikeComputer km="2.20" speed="18.5" wheel={qi === 0 ? undefined : "2200 mm"} />} qs={[w('How far does one turn go?', '220 cm', '110 cm', '154 cm'), w('Why is the setting “2200 mm”?', 'That is one circumference', 'That is the diameter', 'That is the radius'), w('The trip shows 2.20 km. How many turns?', '1 000', '100', '10 000')]} />),
    s('pizza', 'Which pizza is better value?', 'TB 6 p. 113', () => <AskAbout tag="mathematics around us" scene="kitchen" intro="Compare the area you get for each dollar. (π = 3.14)" visual={<PizzaMenu shop="Slice of Sun Pizzeria" rows={[{ name: 'Regular', d: 20, price: 12 }, { name: 'Large', d: 30, price: 22 }]} />} qs={[w('Area of the regular pizza (radius 10 cm)?', '314 cm²', '62.8 cm²', '1256 cm²'), w('Area of the large pizza (radius 15 cm)?', '706.5 cm²', '471 cm²', '94.2 cm²'), w('The large is 1.5 times as wide. How many times the area?', '2.25', '1.5', '3'), w('Which is better value?', 'Large: about 32 cm² per $1', 'Regular: about 26 cm² per $1', 'They are the same')]} />),
    s('track', 'A running track', 'TB 6 p. 113', () => <AskAbout tag="mathematics around us" scene="field" intro="The inside line of this track has two 100 m straights and two semicircles 64 m across. (π = 3.14)" visual={<Track straight="100 m" across="64 m" />} qs={[w('The two semicircles make a circle. Its circumference?', '200.96 m', '100.48 m', '401.92 m'), w('Distance round the inside line?', '400.96 m', '300.96 m', '264 m'), w('Why do runners in outer lanes start further ahead?', 'Their curves are longer', 'They are faster', 'The straights are longer')]} />),
    s('sprinkler', 'A garden sprinkler', 'TB 6 p. 113', () => <AskAbout tag="mathematics around us" scene="garden" intro="A sprinkler in the corner of a lawn waters a quarter circle 6 m in radius. (π = 3.14)" visual={fig(partCircle('quarter', '6 m'), 9)} qs={[w('Area watered?', '28.26 m²', '113.04 m²', '9.42 m²'), w('A sprinkler in the middle of the lawn sprays a full circle of the same radius. Area?', '113.04 m²', '28.26 m²', '37.68 m²')]} />),
    s('clock', 'The tip of a minute hand', 'TB 6 p. 113', () => <AskAbout tag="mathematics around us" scene="class" intro="A clock’s minute hand is 14 cm long. (π = 22/7)" visual={<ClockFace h={10} m={10} size={9} />} qs={[w('How far does its tip travel in 1 hour?', '88 cm', '44 cm', '616 cm'), w('In 15 minutes?', '22 cm', '44 cm', '11 cm'), w('In 1 day?', '2112 cm', '88 cm', '1056 cm')]} />),
  ]),
  section(C5, 'think', 'Double the radius: what happens to the circumference and the area?', { scene: 'class', sprites: ['coin'] }, [
    s('vote', 'Who is correct?', 'TB 6 p. 113', () => (
      <ClaimVote
        prompt={<>The radius of a circle is doubled.</>}
        visual={row(<>{fig(measured('r', 'r'), 5)}{fig(measured('2r', 'r'), 10)}</>)}
        claims={[
          { who: 'jessie', text: 'The circumference doubles.', right: true },
          { who: 'bolt', text: 'The area doubles too.', right: false },
        ]}
        why="Circumference = 2 × π × r, so 2r gives twice as much. But area = π × r × r: with 2r it is π × 2r × 2r = 4 × π × r × r, so the area becomes 4 times as big."
      />
    )),
  ]),
  section(C5, 'learnt', 'Parts of a circle, circumference and area.', { scene: 'space', sprites: ['trophy'] }, [
    s('learnt', 'What Have I Learnt?', 'TB 6 p. 114', () => (
      <Teach
        title="What have I learnt?"
        scene="space"
        guide={{ who: 'bolt', text: 'π ≈ 3.14 or 22/7.' }}
        cards={[
          { head: 'parts', body: 'Diameter AB = 2 × radius OC', visual: fig(circleSpec(['diameter', 'radius']), 8) },
          { head: 'circumference', body: 'π × Diameter = 2 × π × Radius', visual: fig(circleSpec(['circumference']), 8) },
          { head: 'area', body: 'π × Radius × Radius', visual: <SectorStrip n={12} size={12} labels={false} /> },
        ]}
      />
    )),
    s('review', 'Review', 'TB 6 p. 114 · review', () => (
      <Quiz
        title="review"
        qs={[
          { prompt: 'Diameter 14 cm. Circumference? (π = 22/7)', visual: fig(measured('14 cm', 'd'), 7), options: ['44 cm', '88 cm', '154 cm'], answer: '44 cm' },
          { prompt: 'Radius 10 m. Area? (π = 3.14)', visual: fig(measured('10 m', 'r'), 7), options: ['314 m²', '62.8 m²', '31.4 m²'], answer: '314 m²' },
          { prompt: 'Semicircle, diameter 20 cm. Perimeter? (π = 3.14)', visual: fig(partCircle('semi', '20 cm'), 8), options: ['51.4 cm', '31.4 cm', '62.8 cm'], answer: '51.4 cm' },
        ]}
      />
    )),
  ]),
  letsTry(C5, 1, 'parts', '96', 'Parts of a circle', { scene: 'paper', sprites: ['pencil'] }, [
    s('a', 'Name the parts', 'TB 6 p. 96', () => <AskAbout tag="let’s try" scene="paper" intro="O is the centre." visual={fig(NAME_PARTS, 10)} qs={[w('Which line is a diameter?', 'TU', 'PH', 'HS'), w('Which lines are radii?', 'OE and OG', 'TU and PH', 'HS and PH')]} />),
    s('b', 'Radius and diameter', 'TB 6 p. 96', () => <AskAbout tag="let’s try" scene="paper" intro="Find the radius and the diameter." visual={(qi) => fig(qi < 2 ? measured('6 cm', 'r') : measured('24 cm', 'd'), 9)} qs={[w('Radius 6 cm. Diameter?', '12 cm', '3 cm', '6 cm'), w('Is the radius 6 cm?', 'Yes', 'No'), w('Diameter 24 cm. Radius?', '12 cm', '48 cm', '24 cm')]} />),
    s('c', 'Missing values', 'TB 6 p. 96', () => <AskAbout tag="let’s try" scene="paper" intro="Complete the table." visual={<table className="p6-rtable"><tbody><tr><th>circle</th><td>W</td><td>X</td></tr><tr><th>radius</th><td>13 cm</td><td>?</td></tr><tr><th>diameter</th><td>?</td><td>13 cm</td></tr></tbody></table>} qs={[w('Diameter of W?', '26 cm', '6.5 cm', '13 cm'), w('Radius of X?', '6.5 cm', '26 cm', '13 cm')]} />),
  ], [
    s('m1', 'Coins and plates', '', () => <AskAbout tag="try more" scene="kitchen" intro="Measure across the middle." visual={fig(measured('2.4 cm', 'd'), 8)} qs={[w('A coin is 2.4 cm across. Radius?', '1.2 cm', '4.8 cm', '2.4 cm'), w('A dinner plate has radius 13.5 cm. Diameter?', '27 cm', '6.75 cm', '26 cm')]} />),
  ]),
  letsTry(C5, 2, 'circum', '99', 'Circumference', { scene: 'class', sprites: ['coin'] }, [
    s('a', 'Find the circumference', 'TB 6 p. 99', () => <AskAbout tag="let’s try" scene="paper" intro="Take π = 22/7." visual={(qi) => fig(qi === 0 ? measured('35 cm', 'd') : measured('21 cm', 'r'), 9)} qs={[w('Diameter 35 cm. Circumference?', '110 cm', '220 cm', '55 cm'), w('Radius 21 cm. Circumference?', '132 cm', '66 cm', '1386 cm')]} />),
    s('b', 'Rolling a wheel', 'TB 6 p. 99', () => <AskAbout tag="let’s try" scene="park" intro="A wheel of radius 20 cm makes 3 complete turns from A to B. (π = 3.14)" visual={fig(measured('20 cm', 'r'), 8)} qs={[w('One turn?', '125.6 cm', '62.8 cm', '1256 cm'), w('Distance from A to B?', '376.8 cm', '188.4 cm', '125.6 cm')]} />),
  ], [
    s('m1', 'Round things', '', () => <AskAbout tag="try more" scene="class" intro="Take π = 3.14." visual={fig(measured('30 cm', 'd'), 8)} qs={[w('A wall clock 30 cm across. Circumference?', '94.2 cm', '47.1 cm', '706.5 cm'), w('A round table of radius 0.6 m. Circumference?', '3.768 m', '1.884 m', '1.1304 m')]} />),
    s('m2', 'Working back', '', () => <AskAbout tag="try more" scene="paper" intro="Take π = 22/7." visual={eq('d = C ÷ π')} qs={[w('A circle has circumference 88 cm. Diameter?', '28 cm', '14 cm', '44 cm'), w('A hoop has circumference 220 cm. Radius?', '35 cm', '70 cm', '110 cm')]} />),
  ]),
  letsTry(C5, 3, 'semiper', '102', 'Perimeter of semicircles and quarter circles', { scene: 'paper', sprites: ['pencil'] }, [
    s('a', 'Semicircles', 'TB 6 p. 102', () => <AskAbout tag="let’s try" scene="paper" intro="Find the perimeter of each semicircle." visual={(qi) => fig(partCircle('semi', qi === 0 ? '35 cm' : '40 m'), 10)} qs={[w('Diameter 35 cm (π = 22/7)?', '90 cm', '55 cm', '145 cm'), w('Radius 20 m (π = 3.14)?', '102.8 m', '62.8 m', '82.8 m')]} />),
    s('b', 'Quarter and three-quarter circles', 'TB 6 p. 102', () => <AskAbout tag="let’s try" scene="paper" intro="Find each perimeter." visual={(qi) => fig(qi === 0 ? partCircle('quarter', '8 m') : partCircle('three', '4.5 cm'), 10)} qs={[w('Quarter circle, radius 8 m (π = 22/7), to the nearest whole number?', '29 m', '13 m', '45 m'), w('Three-quarter circle, radius 4.5 cm (π = 3.14), to 2 decimal places?', '30.20 cm', '21.20 cm', '16.07 cm')]} />),
  ], [
    s('m1', 'A semicircular window', '', () => <AskAbout tag="try more" scene="class" intro="A window is a semicircle 1.4 m across. (π = 22/7)" visual={fig(partCircle('semi', '1.4 m'), 9)} qs={[w('How much edging goes round the whole window?', '3.6 m', '2.2 m', '4.4 m')]} />),
  ]),
  letsTry(C5, 4, 'area', '106', 'Area of a circle', { scene: 'paper', sprites: ['pencil'] }, [
    s('a', 'π = 22/7', 'TB 6 p. 106', () => <AskAbout tag="let’s try" scene="paper" intro="Find the area. Take π = 22/7." visual={(qi) => fig(qi === 0 ? measured('14 cm', 'r') : measured('14 m', 'd'), 9)} qs={[w('Radius 14 cm?', '616 cm²', '88 cm²', '154 cm²'), w('Diameter 14 m?', '154 m²', '616 m²', '44 m²')]} />),
    s('b', 'π = 3.14', 'TB 6 p. 106', () => <AskAbout tag="let’s try" scene="paper" intro="Find the area. Take π = 3.14." visual={(qi) => fig(qi === 0 ? measured('18 cm', 'r') : measured('26 m', 'd'), 9)} qs={[w('Radius 18 cm?', '1017.36 cm²', '113.04 cm²', '254.34 cm²'), w('Diameter 26 m?', '530.66 m²', '2122.64 m²', '81.64 m²')]} />),
  ], [
    s('m1', 'A round rug', '', () => <AskAbout tag="try more" scene="class" intro="A round rug is 2 m across. (π = 3.14)" visual={fig(measured('2 m', 'd'), 8)} qs={[w('Area of the rug?', '3.14 m²', '12.56 m²', '6.28 m²'), w('Fringe sewn all round it?', '6.28 m', '3.14 m', '12.56 m')]} />),
  ]),
  letsTry(C5, 5, 'semiarea', '107', 'Area of semicircles and quarter circles', { scene: 'paper', sprites: ['pencil'] }, [
    s('a', 'Semicircle and quarter circle', 'TB 6 p. 107', () => <AskAbout tag="let’s try" scene="paper" intro="Find each area." visual={(qi) => fig(qi === 0 ? partCircle('semi', '28 cm') : partCircle('quarter', '22 cm'), 10)} qs={[w('Semicircle, diameter 28 cm (π = 22/7)?', '308 cm²', '616 cm²', '44 cm²'), w('Quarter circle, radius 22 cm (π = 3.14)?', '379.94 cm²', '1519.76 cm²', '34.54 cm²')]} />),
  ], [
    s('m1', 'A fan-shaped flower bed', '', () => <AskAbout tag="try more" scene="garden" intro="A flower bed is a quarter circle of radius 3 m. (π = 3.14)" visual={fig(partCircle('quarter', '3 m'), 9)} qs={[w('Area of the bed?', '7.065 m²', '28.26 m²', '4.71 m²'), w('Fencing round the whole bed?', '10.71 m', '4.71 m', '7.71 m')]} />),
  ]),
  letsTry(C5, 6, 'comp', '112', 'Composite figures', { scene: 'paper', sprites: ['pencil'] }, [
    s('a', 'Quarter circles', 'TB 6 p. 112', () => <AskAbout tag="let’s try" scene="paper" intro="Find the shaded area. (π = 3.14)" visual={(qi) => fig(qi === 0 ? PETALS : SQ8, 11)} qs={[w('Four quarter circles of radius 5 cm. Shaded area?', '78.5 cm²', '19.625 cm²', '21.5 cm²'), w('A square of side 8 cm minus a quarter circle. Shaded area?', '13.76 cm²', '50.24 cm²', '14.24 cm²')]} />),
    s('c', 'Two circles and two lines', 'TB 6 p. 112', () => <AskAbout tag="let’s try" scene="paper" intro="Two identical circles of radius 10 cm. Two lines touch both circles. (π = 3.14)" visual={fig(TWO_CIRCLES, 13)} qs={[w('The two curved sides make one circle. Its circumference?', '62.8 cm', '31.4 cm', '125.6 cm'), w('Perimeter of the shaded part?', '102.8 cm', '82.8 cm', '62.8 cm'), w('Area of the shaded part = 400 − 314 = ?', '86 cm²', '314 cm²', '157 cm²')]} />),
    s('d', 'A curved path', 'TB 6 p. 112', () => <AskAbout tag="let’s try" scene="park" intro="A curved path is 7 m wide. The small semicircles are 28 m across. (π = 22/7)" visual={fig(WAVE, 14)} qs={[w('Outer radius of each band?', '21 m', '14 m', '28 m'), w('Area of one band = 1/2 × 22/7 × (21 × 21 − 14 × 14) = ?', '385 m²', '693 m²', '308 m²'), w('Area of the whole path?', '770 m²', '385 m²', '1386 m²')]} />),
  ], [
    s('m1', 'A medal', '', () => <AskAbout tag="try more" scene="class" intro="A medal is a circle of radius 3 cm with a circular hole of radius 1 cm. (π = 3.14)" visual={fig(pf({ _o: [4, 4] }, { paths: [{ d: circ([4, 4], 3), fill: '#ffd23f' }, { d: circ([4, 4], 1), fill: '#fff' }], box: [0, 0, 8, 8] }), 7)} qs={[w('Area of metal?', '25.12 cm²', '28.26 cm²', '12.56 cm²')]} />),
  ]),
  tool(C5, 'p6-roll', 'Roll a circle', 'Roll round things one whole turn along a ruler and compare with the diameter.', 'circum', 'class', ['coin'], () => <RollTool />),
  tool(C5, 'p6-sectors', 'Circle to rectangle', 'Cut a circle into more and more sectors and lay them out into a near-rectangle.', 'area', 'paper', ['pencil'], () => <SectorTool />),
]

export const P6_DECKS_B: Deck[] = [...c4, ...c5]
