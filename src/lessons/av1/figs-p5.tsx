import type { ReactNode } from 'react'
import { Box, Cubes, Fig, type Cube, type FigSpec } from '../p5g'
import { BarG, Grid, LineG, Pie, Rope, TableFig, cross, foot, rayPt, type Pt } from './fig'

export const G = (spec: FigSpec, size = 20) => <Fig spec={{ ...spec, text: (spec.text ?? 1) * 1.25 }} size={size} />
const W = 'none'
export const SH = '#b9c9e6'

// chapter 6 corner points
const c6q1 = { P: [11, 0] as Pt, Q: [16, 10] as Pt, T: [0, 10] as Pt }
const c6q1R = foot(c6q1.P, c6q1.Q, c6q1.T)
const c6q2 = { L: [5, 0] as Pt, M: [0, 11] as Pt, N: [16, 11] as Pt }
const c6q2O = foot(c6q2.L, c6q2.N, c6q2.M)
const c6q4 = { D: [9, 0] as Pt, E: [16, 11] as Pt, F: [0, 11] as Pt }
const c6q4V = foot(c6q4.D, c6q4.F, c6q4.E)
const c6q16F = cross([0, 0], [9, 18], [18, 0], [0, 18])

/** Every cube in a block from (0,0,0) to (x,y,z) exclusive. */
export const block = (x: number, y: number, z: number, at: Cube = [0, 0, 0]): Cube[] => {
  const out: Cube[] = []
  for (let k = 0; k < z; k++) for (let j = 0; j < y; j++) for (let i = 0; i < x; i++) out.push([at[0] + i, at[1] + j, at[2] + k])
  return out
}
const C = (cubes: Cube[], size = 11) => <Cubes cubes={cubes} size={size} />

/** Rays from one point: [name, direction in degrees]. Returns the spec parts for lines through the centre. */
const O8: Pt = [8, 8]
const R = (deg: number, r = 7.5) => rayPt(O8, deg, r)
const rays = (list: [string, number][], centre = 'O', r = 7.5): Partial<FigSpec> => ({
  segs: list.map(([, d]) => ({ a: O8, b: R(d, r) })),
  pts: [...list.map(([n, d]) => ({ at: R(d, r), name: n })), ...(centre ? [{ at: O8, name: centre, dx: 0.7, dy: 0.9 }] : [])],
})
const arc = (from: number, to: number, text: string, r = 1.8, big = false) => ({ at: O8, a: R(from), b: R(to), text, r, big })
const A8 = (list: [string, number][], arcs: ReturnType<typeof arc>[], extra: Partial<FigSpec> = {}, centre = 'O') => {
  const base = rays(list, centre)
  return G({ w: 16, h: 16, ...base, ...extra, segs: [...(base.segs ?? []), ...(extra.segs ?? [])], pts: [...(base.pts ?? []), ...(extra.pts ?? [])], arcs }, 19)
}

/** Where the ray from p at angle d1 meets the ray from q at angle d2 (degrees, maths direction). */
export const meet = (p: Pt, d1: number, q: Pt, d2: number): Pt => {
  const u = rayPt([0, 0], d1, 1), v = rayPt([0, 0], d2, 1)
  const den = u[0] * v[1] - u[1] * v[0]
  const t = ((q[0] - p[0]) * v[1] - (q[1] - p[1]) * v[0]) / den
  return [p[0] + t * u[0], p[1] + t * u[1]]
}
/** The point where line ab crosses line cd. */
const xing = (a: Pt, b: Pt, c: Pt, d: Pt): Pt => {
  const den = (a[0] - b[0]) * (c[1] - d[1]) - (a[1] - b[1]) * (c[0] - d[0])
  const t = ((a[0] - c[0]) * (c[1] - d[1]) - (a[1] - c[1]) * (c[0] - d[0])) / den
  return [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]
}
/** A named-point figure: polygons, segments, ticks, rights and arcs written with the point letters ('BAC' = the angle at A). */
export type NamedFig = { P: Record<string, Pt>; polys?: string[]; shade?: string[]; segs?: string[]; dashed?: string[]; ticks?: [string, number?][]; arrows?: [string, number?][]; rights?: string[]; arcs?: [string, string, number?, boolean?][]; flip?: boolean; hide?: string[]; size?: number; grid?: boolean }
export const N = (f: NamedFig) => {
  const raw = Object.entries(f.P).map(([n, q]) => [n, [f.flip ? -q[0] : q[0], q[1]]] as [string, Pt])
  const xs = raw.map(([, q]) => q[0]), ys = raw.map(([, q]) => q[1])
  const x0 = Math.min(...xs), y0 = Math.min(...ys)
  const k = 16 / Math.max(Math.max(...xs) - x0, Math.max(...ys) - y0)
  const P: Record<string, Pt> = Object.fromEntries(raw.map(([n, q]) => [n, [(q[0] - x0) * k, (q[1] - y0) * k]]))
  const at = (n: string) => P[n]
  const two = (s: string) => ({ a: at(s[0]), b: at(s[1]) })
  return G({
    w: (Math.max(...xs) - x0) * k, h: (Math.max(...ys) - y0) * k,
    polys: [...(f.shade ?? []).map((s) => ({ pts: [...s].map(at), fill: SH })), ...(f.polys ?? []).map((s) => ({ pts: [...s].map(at), fill: W }))],
    segs: [...(f.segs ?? []).map(two), ...(f.dashed ?? []).map((d) => ({ ...two(d), dash: true }))],
    marks: [...(f.ticks ?? []).map(([s, t]) => ({ ...two(s), ticks: t ?? 1 })), ...(f.arrows ?? []).map(([s, t]) => ({ ...two(s), arrows: t ?? 1 }))],
    rights: (f.rights ?? []).map((s) => ({ at: at(s[1]), a: at(s[0]), b: at(s[2]) })),
    arcs: (f.arcs ?? []).map(([s, text, r, big]) => ({ at: at(s[1]), a: at(s[0]), b: at(s[2]), text, r: r ?? 1.6, big })),
    pts: Object.keys(P).filter((n) => !(f.hide ?? []).includes(n)).map((n) => ({ at: P[n], name: n })),
  }, f.size ?? 17)
}
// chapter 9 corner points
const c9 = (() => {
  const q1D: Pt = [0, 10], q1C: Pt = [14, 10]
  const q1A = meet(q1C, 115, q1D, 75)
  const q7h = 16 * Math.tan((28 * Math.PI) / 180)
  const q10B: Pt = [0, 0], q10C = rayPt(q10B, 13, 13)
  const q10D = rayPt(q10C, 297, 13), q10A = rayPt(q10B, -107, 13)
  const q12A: Pt = [8, 0], q12C: Pt = [0, 13.86]
  const q15B: Pt = [0, 12], q15C: Pt = [10, 12]
  const q15A = meet(q15B, 71, q15C, 104), q15D = meet(q15B, 71, q15C, 142)
  const q16P: Pt = [6, 0], q16S = rayPt([6, 0], -118, 8)
  return {
    q1: { D: q1D, C: q1C, A: q1A, B: xing(q1A, q1C, q1D, rayPt(q1D, 35, 5)) },
    q7: { Q: [16, 10] as Pt, P: [16, 10 - q7h] as Pt, R: [0, 10] as Pt, S: [(256 + q7h * q7h) / 32, 10] as Pt },
    q10: { A: q10A, B: q10B, C: q10C, D: q10D, F: xing(q10A, q10C, q10B, q10D) },
    q12: { A: q12A, B: [16, 13.86] as Pt, C: q12C, D: meet(q12A, 278, q12C, 22) },
    q15: { A: q15A, B: q15B, C: q15C, D: q15D, E: [q15C[0] + (q15D[0] - q15C[0]) * 1.7, q15C[1] + (q15D[1] - q15C[1]) * 1.7] as Pt, F: [16, 12] as Pt },
    q16: { P: q16P, Q: [14, 0] as Pt, R: [q16S[0] + 8, q16S[1]] as Pt, S: q16S, T: rayPt(q16P, 217, 4 / Math.cos((25 * Math.PI) / 180)) },
  }
})()
// chapter 10 corner points
const c10 = (() => {
  const q8A: Pt = [0, 0], q8B: Pt = [10, 0], q8D = rayPt(q8A, 56, 10)
  const q8C: Pt = [q8B[0] + q8D[0], q8B[1] + q8D[1]]
  const q9D: Pt = [0, 0], q9C: Pt = [10, 0], q9B = rayPt(q9C, 320, 10)
  const q10D: Pt = [0, 0], q10C: Pt = [12, 0], q10A = rayPt(q10D, 290, 11.42)
  const q11B: Pt = [0, 0], q11C = rayPt(q11B, 15, 8), q11D = rayPt(q11C, 255, 7.38)
  const q11F = xing(q11B, rayPt(q11B, -17, 1), q11C, q11D)
  return {
    q8: { A: q8A, B: q8B, C: q8C, D: q8D, E: foot(q8B, q8C, q8D) },
    q9: { A: [q9B[0] - 10, q9B[1]] as Pt, B: q9B, C: q9C, D: q9D },
    q10: { A: q10A, B: [q10A[0] + 12, q10A[1]] as Pt, C: q10C, D: q10D, E: [17, 0] as Pt },
    q11: { A: [q11D[0] - q11C[0], q11D[1] - q11C[1]] as Pt, B: q11B, C: q11C, D: q11D, E: [-0.7 * q11F[0], -0.7 * q11F[1]] as Pt, F: q11F },
  }
})()
// exam paper 2 corner points
const x2q10A: Pt = [9 * Math.cos((68 * Math.PI) / 180), 10 - 9 * Math.sin((68 * Math.PI) / 180)]
const x2q10L = (9 * Math.sin((74 * Math.PI) / 180)) / Math.sin((38 * Math.PI) / 180)
const x2q14E: Pt = [10 * Math.tan((30 * Math.PI) / 180), 0]
const x2q14M = foot([0, 10], x2q14E, [0, 0])
const x2q14F: Pt = [2 * x2q14M[0], 2 * x2q14M[1]]
const border = (n: number) => (i: number, j: number) => i === 0 || j === 0 || i === n - 1 || j === n - 1
// c8-q14: square ABCD (side 10) and rectangle AEFG with G on DC
const q14A: Pt = [0, 10]
const q14E = rayPt(q14A, -22, 11)
const q14G: Pt = [10 / Math.tan((68 * Math.PI) / 180), 0]
const q14F: Pt = [q14E[0] + q14G[0], q14E[1] - 10]

/** Diagrams for P5 practice, redrawn with new letters and shapes. Keyed by question id. */
export const FIGS: Record<string, () => ReactNode> = {
  // chapter 2
  'c2-q1': () => <Grid c={3} r={3} on={[0, 2, 4, 5, 7]} cell={44} />,
  // chapter 3
  'c3-q8': () => <Rope pieces={6} label="3 m" piece="each piece ?" />,
  // chapter 4
  'c4-q1': () => <Grid c={5} r={4} on={[0, 1, 2, 5]} />,
  'c4-q6': () => <Grid c={5} r={5} on={(_, j) => j < 3} />,
  'c4-q8': () => <Grid c={6} r={5} on={(i) => i < 2} />,
  'c4-q14': () => <Pie title="Mr Hamid’s monthly spending" rights={[0]} slices={[{ v: 60, name: 'Utilities', show: '$60' }, { v: 50, name: 'Rent' }, { v: 90, name: 'Food', show: '$90' }, { v: 40, name: 'Transport' }]} />,
  'c4-q16': () => <LineG title="Total scones sold at a bakery" cats={['0900', '1000', '1100', '1200', '1300', '1400', '1500', '1600']} values={[0, 10, 45, 60, 95, 120, 140, 160]} step={20} axis="Scones sold since 0900" catAxis="Time" />,
  'c4-q17': () => <TableFig title="Favourite fruit" rows={[['Fruit', 'Percentage of students'], ['Papaya', '20%'], ['Jackfruit', '35%'], ['Rambutan', '?'], ['Longan', '25%']]} />,
  'c4-q19': () => <Pie title="How Grace spent her money" rights={[1]} slices={[{ v: 50, name: 'Food', show: '1/2' }, { v: 25, name: 'Stationery' }, { v: 15, name: 'Transport', show: '?' }, { v: 10, name: 'Toys', show: '10%' }]} />,
  // chapter 6
  'c6-q1': () => G({ w: 16, h: 10, polys: [{ pts: [c6q1.P, c6q1.Q, c6q1.T], fill: W }], segs: [{ a: c6q1.T, b: c6q1R }], rights: [{ at: c6q1R, a: c6q1.Q, b: c6q1.T }], pts: [{ at: c6q1.P, name: 'P' }, { at: c6q1.Q, name: 'Q' }, { at: c6q1.T, name: 'T' }, { at: c6q1R, name: 'R', dx: 0.9, dy: -0.4 }] }),
  'c6-q2': () => G({ w: 16, h: 11, polys: [{ pts: [c6q2.L, c6q2.M, c6q2.N], fill: W }], segs: [{ a: c6q2.M, b: c6q2O }], rights: [{ at: c6q2O, a: c6q2.N, b: c6q2.M }], pts: [{ at: c6q2.L, name: 'L' }, { at: c6q2.M, name: 'M' }, { at: c6q2.N, name: 'N' }, { at: c6q2O, name: 'O', dx: 0.8, dy: -0.5 }] }),
  'c6-q3': () => G({ w: 16, h: 10, polys: [{ pts: [[9, 0], [0, 10], [16, 10]], fill: W }], segs: [{ a: [9, 0], b: [9, 10] }, { a: [9, 0], b: [4.5, 10] }], rights: [{ at: [9, 10], a: [16, 10], b: [9, 0] }], pts: [{ at: [9, 0], name: 'A' }, { at: [0, 10], name: 'B' }, { at: [16, 10], name: 'C' }, { at: [9, 10], name: 'D', dx: 0, dy: 1 }, { at: [4.5, 10], name: 'E', dx: 0, dy: 1 }] }),
  'c6-q4': () => G({ w: 16, h: 11, polys: [{ pts: [c6q4.D, c6q4.E, c6q4.F], fill: W }], segs: [{ a: c6q4.E, b: c6q4V }], rights: [{ at: c6q4V, a: c6q4.D, b: c6q4.E }], pts: [{ at: c6q4.D, name: 'D' }, { at: c6q4.E, name: 'E' }, { at: c6q4.F, name: 'F' }, { at: c6q4V, name: 'V', dx: -0.9, dy: -0.4 }] }),
  'c6-q6': () => G({ w: 16, h: 9, polys: [{ pts: [[16, 0], [13, 9], [0, 9]], fill: W }], segs: [{ a: [16, 0], b: [16, 9], dash: true }, { a: [13, 9], b: [16, 9], dash: true }], rights: [{ at: [16, 9], a: [13, 9], b: [16, 0] }], pts: [{ at: [16, 0], name: 'P' }, { at: [13, 9], name: 'Q', dx: 0, dy: 1 }, { at: [0, 9], name: 'R' }, { at: [16, 9], name: 'S', dx: 0.9, dy: 0.4 }] }),
  'c6-q7': () => G({ w: 16, h: 6, text: 1.3, polys: [{ pts: [[0, 6], [16, 6], [16, 1.5]], fill: W }], segs: [{ a: [8, 6], b: [16, 1.5] }], rights: [{ at: [16, 6], a: [8, 6], b: [16, 1.5] }], dims: [{ a: [0, 6], b: [8, 6], text: '12 cm' }, { a: [8, 6], b: [16, 1.5], text: '13 cm', off: -1.6 }, { a: [16, 6], b: [16, 1.5], text: '5 cm' }], pts: [{ at: [0, 6], name: 'A' }, { at: [8, 6], name: 'E', dx: 0, dy: 1 }, { at: [16, 6], name: 'C' }, { at: [16, 1.5], name: 'B' }] }),
  'c6-q8': () => G({ w: 16, h: 10, polys: [{ pts: [[16, 0], [13, 10], [0, 10]], fill: W }], segs: [{ a: [16, 0], b: [16, 10], dash: true }, { a: [13, 10], b: [16, 10], dash: true }], rights: [{ at: [16, 10], a: [13, 10], b: [16, 0] }], pts: [{ at: [16, 0], name: 'B' }, { at: [13, 10], name: 'A', dx: 0, dy: 1 }, { at: [0, 10], name: 'D' }, { at: [16, 10], name: 'F', dx: 0.9, dy: 0.4 }] }),
  'c6-q9': () => G({ w: 16, h: 10, polys: [{ pts: [[0, 0], [4, 10], [16, 10]], fill: W }], segs: [{ a: [0, 0], b: [0, 10], dash: true }, { a: [0, 10], b: [4, 10], dash: true }], rights: [{ at: [0, 10], a: [4, 10], b: [0, 0] }], pts: [{ at: [0, 0], name: 'E' }, { at: [4, 10], name: 'C', dx: 0, dy: 1 }, { at: [16, 10], name: 'A' }, { at: [0, 10], name: 'B', dx: -0.9, dy: 0.4 }] }),
  'c6-q11': () => G({ w: 16, h: 11, text: 1.2, polys: [{ pts: [[16, 0], [16, 11], [0, 11]], fill: W }], rights: [{ at: [16, 11], a: [16, 0], b: [0, 11] }], dims: [{ a: [16, 0], b: [16, 11], text: '20 cm' }, { a: [16, 11], b: [0, 11], text: '21 cm' }, { a: [16, 0], b: [0, 11], text: '29 cm' }], pts: [{ at: [16, 0], name: 'B' }, { at: [16, 11], name: 'A' }, { at: [0, 11], name: 'C' }] }),
  'c6-q12': () => G({ w: 16, h: 16, polys: [{ pts: [[0, 0], [16, 0], [16, 16], [0, 16]], fill: W }, { pts: [[16, 0], [0, 16], [8, 16]], fill: SH }], marks: [{ a: [0, 16], b: [8, 16], ticks: 1 }, { a: [8, 16], b: [16, 16], ticks: 1 }], pts: [{ at: [0, 0], name: 'A' }, { at: [16, 0], name: 'B' }, { at: [16, 16], name: 'C' }, { at: [0, 16], name: 'D' }, { at: [8, 16], name: 'G', dx: 0, dy: 1 }] }, 15),
  'c6-q13': () => G({ w: 16, h: 8, polys: [{ pts: [[0, 0], [16, 0], [16, 8], [0, 8]], fill: W }, { pts: [[0, 8], [8, 0], [8, 6.4]], fill: SH }, { pts: [[8, 0], [16, 0], [8, 6.4]], fill: SH }], segs: [{ a: [8, 0], b: [8, 8] }], pts: [{ at: [0, 0], name: 'A' }, { at: [8, 0], name: 'B', dx: 0, dy: -1 }, { at: [16, 0], name: 'C' }, { at: [16, 8], name: 'D' }, { at: [8, 8], name: 'E', dx: 0, dy: 1 }, { at: [0, 8], name: 'F' }, { at: [8, 6.4], name: 'G', dx: 0.8, dy: 0.5 }] }),
  'c6-q14': () => G({ w: 24, h: 8, text: 1.2, polys: [{ pts: [[0, 8], [6, 0], [12, 8]], fill: W }, { pts: [[12, 8], [18, 0], [24, 8]], fill: W }, { pts: [[6, 0], [18, 0], [12, 8]], fill: '#fff4cf' }], segs: [{ a: [0, 8], b: [24, 8] }], dims: [{ a: [0, 8], b: [12, 8], text: '12 cm' }, { a: [24, 0], b: [24, 8], text: '8 cm', off: 1.4 }], paths: [{ d: 'M 6 0 L 18 0', stroke: '#e8423f', dash: true }] }),
  'c6-q15': () => G({ w: 16, h: 16, text: 1.1, polys: [{ pts: [[0, 0], [16, 0], [16, 16], [0, 16]], fill: W }, { pts: [[16, 0], [3, 4], [0, 16]], fill: SH }], segs: [{ a: [16, 0], b: [0, 16] }, { a: [0, 0], b: [3, 4] }, { a: [3, 0], b: [3, 4] }, { a: [0, 4], b: [3, 4] }], rights: [{ at: [3, 0], a: [0, 0], b: [3, 4] }, { at: [0, 4], a: [0, 0], b: [3, 4] }], dims: [{ a: [0, 16], b: [16, 16], text: '16 cm' }], pts: [{ at: [0, 0], name: 'A' }, { at: [16, 0], name: 'B' }, { at: [16, 16], name: 'C' }, { at: [0, 16], name: 'D' }, { at: [3, 0], name: 'E', dx: 0, dy: -1 }, { at: [3, 4], name: 'F', dx: 0.9, dy: 0.5 }, { at: [0, 4], name: 'G', dx: -1, dy: 0 }] }, 15),
  'c6-q16': () => G({ w: 18, h: 18, text: 1.1, polys: [{ pts: [[0, 0], [18, 0], [18, 18], [0, 18]], fill: W }, { pts: [[0, 18], [9, 18], c6q16F], fill: SH }], segs: [{ a: [18, 0], b: [0, 18] }, { a: [0, 0], b: [9, 18] }], marks: [{ a: [0, 18], b: [9, 18], ticks: 1 }, { a: [9, 18], b: [18, 18], ticks: 1 }], dims: [{ a: [0, 0], b: [18, 0], text: '18 cm' }], pts: [{ at: [0, 0], name: 'A' }, { at: [18, 0], name: 'B' }, { at: [18, 18], name: 'C' }, { at: [0, 18], name: 'D' }, { at: [9, 18], name: 'E', dx: 0, dy: 1 }, { at: c6q16F, name: 'F', dx: 1, dy: -0.2 }] }, 15),
  'c6-q17': () => G({ w: 16, h: 13.4, polys: [{ pts: [[0, 0], [16, 0], [16, 8], [0, 8]], fill: W }, { pts: [[0, 8], [16, 8], [8, 13.4]], fill: W }], segs: [{ a: [8, 8], b: [8, 13.4] }], rights: [{ at: [8, 8], a: [16, 8], b: [8, 13.4] }], pts: [{ at: [0, 0], name: 'G' }, { at: [16, 0], name: 'F' }, { at: [16, 8], name: 'E' }, { at: [0, 8], name: 'A' }, { at: [8, 8], name: 'B', dx: 0, dy: -1 }, { at: [8, 13.4], name: 'C' }] }),
  'c6-q18': () => G({ w: 18, h: 10, polys: [{ pts: [[5, 0], [0, 10], [18, 10]], fill: W }], segs: [{ a: [5, 0], b: [5, 10], dash: true }, { a: [5, 0], b: [9, 10] }], rights: [{ at: [5, 10], a: [18, 10], b: [5, 0] }], dims: [{ a: [0, 10], b: [18, 10], text: '18 cm', off: 2 }], pts: [{ at: [5, 0], name: 'A' }, { at: [0, 10], name: 'B' }, { at: [18, 10], name: 'C' }, { at: [5, 10], name: 'D', dx: 0, dy: 1 }, { at: [9, 10], name: 'E', dx: 0, dy: 1 }] }),
  'c6-q19': () => G({ w: 24, h: 10, text: 1.3, polys: [{ pts: [[0, 0], [24, 0], [24, 10], [0, 10]], fill: W }], segs: [{ a: [10, 0], b: [10, 10] }, { a: [12, 0], b: [12, 10] }, { a: [14, 0], b: [14, 10] }], dims: [{ a: [0, 10], b: [24, 10], text: '48 cm' }, { a: [0, 0], b: [0, 10], text: '20 cm' }], texts: [{ at: [5, 5], text: 'A', bold: true }, { at: [11, 5], text: 'B', bold: true, size: 0.8 }, { at: [13, 5], text: 'D', bold: true, size: 0.8 }, { at: [19, 5], text: 'C', bold: true }] }),
  'c6-q20': () => G({ w: 24, h: 6.4, text: 1.3, polys: [{ pts: [[0, 0], [24, 0], [24, 6.4], [0, 6.4]], fill: W }, { pts: [[0, 6.4], [8, 0], [16, 6.4]], fill: SH }, { pts: [[8, 0], [24, 0], [16, 6.4]], fill: SH }], segs: [{ a: [8, 0], b: [8, 6.4] }, { a: [16, 0], b: [16, 6.4] }], dims: [{ a: [0, 6.4], b: [8, 6.4], text: '15 cm' }, { a: [24, 0], b: [24, 6.4], text: '12 cm' }] }),
  // chapter 7
  'c7-q1': () => <Box l={5} b={5} h={12} labels={['5 cm', '5 cm', '12 cm']} size={12} />,
  'c7-q2': () => <Box l={12} b={5} h={4} labels={['12 cm', '5 cm', '4 cm']} size={14} />,
  'c7-q3': () => C([[0, 0, 0], [1, 0, 0], [2, 0, 0], [2, 1, 0], [2, 2, 0], [0, 0, 1], [2, 2, 1]]),
  'c7-q4': () => C([...block(3, 2, 2), ...block(3, 1, 1, [0, 0, 2])]),
  'c7-q5': () => C([[0, 0, 0], [1, 0, 0], [2, 0, 0], [0, 1, 0], [1, 1, 0], [0, 2, 0], [0, 0, 1], [1, 0, 1], [0, 1, 1], [0, 0, 2]]),
  'c7-q6': () => <Box l={8} b={5} h={20} labels={['8 cm', '5 cm', '20 cm']} water={5} glass size={12} />,
  'c7-q7': () => C([...block(2, 3, 1), [0, 0, 1], [1, 0, 1]]),
  'c7-q8': () => <Box l={9} b={9} h={9} labels={['9 cm', '9 cm', '9 cm']} size={12} />,
  'c7-q11': () => C([...block(3, 2, 1), ...block(3, 1, 1, [0, 0, 1])]),
  'c7-q12': () => <Box l={20} b={12} h={9} labels={['20 cm', '12 cm', '9 cm']} glass size={14} />,
  'c7-q13': () => <Box l={90} b={30} h={50} labels={['90 cm', '30 cm', '50 cm']} water={15} glass size={14} />,
  'c7-q15': () => C(block(4, 2, 2)),
  // exam paper 2
  'x2-q3': () => G({ w: 16, h: 9, polys: [{ pts: [[16, 0], [0, 5], [0, 9], [16, 9]], fill: SH }, { pts: [[0, 0], [16, 0], [16, 9], [0, 9]], fill: 'none' }], dims: [{ a: [16, 0], b: [0, 0], text: '16 cm', off: 1 }, { a: [0, 0], b: [0, 5], text: '5 cm', off: 1 }, { a: [16, 9], b: [16, 0], text: '9 cm', off: 1 }], pts: [{ at: [16, 0], name: 'A' }, { at: [0, 0], name: 'B' }, { at: [0, 5], name: 'E', dx: -0.9, dy: 0 }, { at: [0, 9], name: 'C' }, { at: [16, 9], name: 'D' }] }),
  'x2-q7': () => <TableFig title="Bicycle rental" rows={[['Time', 'Charge'], ['First hour', '$4.00'], ['Every additional 30 min or part thereof', '$1.50']]} />,
  'x2-q10': () => N({ P: { D: [0, 10], A: x2q10A, B: [x2q10A[0] + x2q10L, x2q10A[1]], C: [x2q10L, 10], E: [2 * x2q10A[0], 10] }, polys: ['ABCD'], segs: ['AE', 'BE'], ticks: [['AD'], ['AE']], arcs: [['ADC', '68°'], ['EBC', '30°', 3]], flip: true }),
  'x2-q11': () => <Box l={30} b={20} h={24} labels={['30 cm', '20 cm', '24 cm']} water={18} glass size={14} />,
  'x2-q14': () => N({ P: { A: [0, 0], B: [18, 0], C: [18, 10], D: [0, 10], E: x2q14E, F: x2q14F }, shade: ['DEF'], polys: ['EBCD'], dashed: ['AE', 'AD'], arcs: [['CDF', '30°', 3]], flip: true }),
  'x2-q15': () => (
    <div style={{ display: 'flex', gap: '1.2em', alignItems: 'flex-end', justifyContent: 'center' }}>
      {[3, 4, 5].map((n, i) => (
        <div key={n} style={{ textAlign: 'center' }}>
          <Grid c={n} r={n} on={border(n)} cell={26} />
          <div>Figure {i + 1}</div>
        </div>
      ))}
    </div>
  ),
  // exam paper 1
  'x1-q7': () => <Grid c={5} r={5} on={[0, 1, 2, 3, 5, 6, 10, 18, 24]} />,
  'x1-q9': () => N({ P: { C: [0, 10], B: [11, 10], D: [15, 10], A: [15, 0], E: foot([15, 0], [0, 10], [11, 10]) }, polys: ['ABC'], segs: ['AD', 'BD', 'BE'], rights: ['ADB', 'BEC'] }),
  'x1-q10': () => A8([['A', 30], ['B', 210], ['D', 105], ['C', 285], ['E', 345]], [arc(345, 390, 'a', 2.2), arc(285, 345, 'b', 1.8), arc(210, 285, 'c', 1.8), arc(105, 210, 'd', 1.6), arc(30, 105, 'e', 1.8)]),
  'x1-q13': () => N({ P: { X: [8, 0], Y: [13.2, 12], Z: [2.8, 12] }, polys: ['XYZ'], ticks: [['XY'], ['XZ']], arcs: [['YXZ', '48°', 2], ['XYZ', 'y']], size: 14 }),
  'x1-q14': () => <Box l={30} b={20} h={25} labels={['30 cm', '20 cm', '25 cm']} water={10} glass size={14} />,
  'x1-q15': () => <TableFig title="Parking charges" rows={[['Time parked', 'Charge'], ['First hour', '$1.20'], ['Every additional 30 min or part thereof', '$0.80']]} />,
  'x1-q17': () => N({ P: { P: [0, 10], Q: [10, 10], R: rayPt([10, 10], 70, 10), S: rayPt([0, 10], 70, 10) }, polys: ['PQRS'], segs: ['PR'], arrows: [['PQ'], ['SR'], ['PS', 2], ['QR', 2]], arcs: [['PQR', '110°', 1.4], ['SRP', 'y', 2.6]], flip: true }),
  'x1-q25': () => G({ w: 16, h: 12, polys: [{ pts: [[16, 0], [16, 12], [0, 12]], fill: W }], rights: [{ at: [16, 12], a: [16, 0], b: [0, 12] }], dims: [{ a: [16, 0], b: [16, 12], text: '15 cm' }, { a: [16, 12], b: [0, 12], text: '20 cm' }, { a: [0, 12], b: [16, 0], text: '25 cm' }], pts: [{ at: [16, 0], name: 'A' }, { at: [16, 12], name: 'B' }, { at: [0, 12], name: 'C' }] }),
  'x1-q26': () => A8([['A', 0], ['', 38], ['', 128], ['', 153], ['B', 180]], [arc(0, 38, '38°', 2.4), arc(128, 153, 'x', 2.6), arc(153, 180, '27°', 2.4)], { rights: [{ at: O8, a: R(38), b: R(128) }] }, ''),
  'x1-q27': () => N({ P: { A: [0, 8], B: [14, 8], C: [14 + 7 / Math.tan((70 * Math.PI) / 180), 1], D: [7 / Math.tan((75 * Math.PI) / 180), 1] }, polys: ['ABCD'], arrows: [['AB'], ['DC']], arcs: [['DAB', '75°'], ['ABC', '110°', 1.3]], flip: true }),
  'x1-q28': () => C([...block(3, 2, 1), ...block(3, 1, 1, [0, 1, 1]), [0, 1, 2]], 12),
  'x1-q30': () => G({ w: 18, h: 10, polys: [{ pts: [[18, 0], [12, 0], [18, 10]], fill: SH }, { pts: [[12, 0], [0, 0], [0, 10]], fill: SH }, { pts: [[0, 0], [18, 0], [18, 10], [0, 10]], fill: 'none' }], segs: [{ a: [12, 0], b: [18, 10] }, { a: [12, 0], b: [0, 10] }], dims: [{ a: [18, 0], b: [12, 0], text: '6 cm', off: 1 }, { a: [0, 10], b: [0, 0], text: '10 cm', off: 1 }, { a: [0, 10], b: [18, 10], text: '18 cm', off: 1 }], pts: [{ at: [18, 0], name: 'D' }, { at: [0, 0], name: 'C' }, { at: [12, 0], name: 'E', dx: 0, dy: -1 }, { at: [18, 10], name: 'A' }, { at: [0, 10], name: 'B' }] }),
  // chapter 10
  'c10-q8': () => N({ P: c10.q8, polys: ['ABCD'], segs: ['BD', 'DE'], arrows: [['AB'], ['DC'], ['AD', 2], ['BC', 2]], rights: ['DEB'], arcs: [['BAD', '56°', 2], ['BDE', '?', 2.6]], flip: true }),
  'c10-q9': () => N({ P: c10.q9, polys: ['ABCD'], segs: ['BD'], arrows: [['AB'], ['DC'], ['AD', 2], ['BC', 2]], arcs: [['DCB', '140°', 1.2], ['ADB', '?', 3]], flip: true }),
  'c10-q10': () => N({ P: c10.q10, polys: ['ABCD'], segs: ['BD', 'CE'], arrows: [['AB'], ['DC'], ['AD', 2], ['BC', 2]], arcs: [['ADB', '36°', 2.2], ['ABD', '34°', 2.6], ['BCE', '70°', 1.6], ['BCD', '?', 1.3]], flip: true }),
  'c10-q11': () => N({ P: c10.q11, polys: ['ABCD'], segs: ['EF', 'BD'], arcs: [['CBE', '148°', 1], ['BCD', '60°', 1.6], ['DBF', '24°', 2.6], ['BDA', '?', 2]] }),
  'c10-q12': () => N({ P: { A: [0, 10], B: [16, 10], C: [16, 0], D: [0, 0], E: [0, 1.49] }, polys: ['ABCD'], segs: ['AC', 'BE'], rights: ['DAB', 'ABC', 'BCD', 'CDA'], arcs: [['AEB', '62°', 1.6], ['ABE', '?', 3.4]], flip: true }),
  'c10-q13': () => N({ P: { W: [0, 10], X: [16, 10], Y: [16 - 8 / Math.tan((72 * Math.PI) / 180), 2], Z: [8 / Math.tan((70 * Math.PI) / 180), 2] }, polys: ['WXYZ'], arrows: [['WX'], ['ZY']], arcs: [['ZWX', '70°'], ['WXY', '72°'], ['XYZ', '?']], flip: true }),
  'c10-q14': () => N({ P: { A: [0, 10], B: [12, 10], C: [16.04, 3], D: [11.26, 3], E: [0.74, 3] }, polys: ['ABCE'], segs: ['BD'], arrows: [['AB'], ['EC']], arcs: [['ABC', '120°', 1.2], ['BAE', '96°'], ['BDC', '84°', 1.4], ['DBC', '?', 2.6]], flip: true }),
  // chapter 9
  'c9-q1': () => N({ P: c9.q1, polys: ['ACD'], segs: ['BD'], ticks: [['AB'], ['BD']], arcs: [['CAD', '40°', 2], ['ACD', '65°'], ['BDC', '?', 2.6]] }),
  'c9-q2': () => N({ P: { P: [0, 10], Q: [10, 0], R: [14, 10], S: [10, 10] }, polys: ['PQR'], segs: ['QS'], rights: ['QSP'] }),
  'c9-q3': () => G({ w: 17, h: 12, grid: true, polys: [{ pts: [[1, 1], [1, 4], [5, 1]], fill: W, sw: 0.16 }, { pts: [[10, 1], [16, 1], [12, 4]], fill: W, sw: 0.16 }, { pts: [[1, 10], [6, 10], [6, 7]], fill: W, sw: 0.16 }, { pts: [[10, 7], [13, 7], [16, 10]], fill: W, sw: 0.16 }], texts: [{ at: [2.3, 4.9], text: 'C', bold: true }, { at: [12.7, 4.9], text: 'D', bold: true }, { at: [4.3, 10.9], text: 'A', bold: true }, { at: [13, 10.9], text: 'B', bold: true }] }, 20),
  'c9-q4': () => G({ w: 17, h: 12, grid: true, polys: [{ pts: [[1, 1], [4, 1], [2, 4]], fill: W, sw: 0.16 }, { pts: [[9, 1], [14, 1], [9, 4]], fill: W, sw: 0.16 }, { pts: [[1, 7], [5, 7], [3, 10]], fill: W, sw: 0.16 }, { pts: [[9, 10], [14, 10], [14, 7]], fill: W, sw: 0.16 }], texts: [{ at: [2.3, 4.9], text: 'W', bold: true }, { at: [10.7, 4.9], text: 'X', bold: true }, { at: [3, 10.9], text: 'Y', bold: true }, { at: [12.3, 10.9], text: 'Z', bold: true }] }, 20),
  'c9-q6': () => N({ P: { D: [0, 10], C: [5, 10], B: [15, 10], A: [10, 1.34] }, polys: ['ABC'], segs: ['DC'], ticks: [['AB'], ['BC'], ['CA']], arcs: [['ACD', '?']] }),
  'c9-q7': () => N({ P: c9.q7, polys: ['PQR'], segs: ['PS'], ticks: [['PS'], ['SR']], rights: ['PQR'], arcs: [['QRP', '28°', 3], ['QPS', '?', 2.4]] }),
  'c9-q8': () => N({ P: { X: [8, 0], Y: [13.52, 13], Z: [2.48, 13] }, polys: ['XYZ'], ticks: [['XY'], ['XZ']], arcs: [['YXZ', '46°', 2], ['XYZ', '?']], size: 14 }),
  'c9-q10': () => N({ P: c9.q10, polys: ['ABC'], segs: ['BD', 'CD'], ticks: [['AB'], ['BC'], ['CD']], arcs: [['BFC', '112°', 1.2], ['CDB', '38°', 2.4], ['ABC', '?', 1.4]], flip: true }),
  'c9-q11': () => N({ P: { Y: [14, 10], Z: [0, 10], X: meet([14, 10], 104, [0, 10], 39) }, polys: ['XYZ'], arcs: [['XYZ', '76°'], ['YZX', '39°', 2.6], ['ZXY', '?']] }),
  'c9-q12': () => N({ P: c9.q12, polys: ['ABC'], segs: ['AD', 'DC'], ticks: [['AD'], ['DC']], arcs: [['ADC', '104°', 1.2], ['BAD', '?', 2.6]] }),
  'c9-q13': () => N({ P: { C: [0, 10], D: [4.7, 10], E: [14.7, 10], B: [2.35, 5.93], A: [9.7, 1.34] }, polys: ['ADE', 'BCD'], segs: ['AB'], arcs: [['DAB', '28°', 3], ['ABD', '?', 1.4]] }),
  'c9-q14': () => N({ P: { D: [0, 12], C: [10, 12], B: [16.84, 12], A: [13.42, 2.6] }, polys: ['ABC'], segs: ['DC', 'AD'], ticks: [['AB'], ['AC'], ['CD']], arcs: [['BAC', '40°', 2.2], ['CAD', '?', 3]] }),
  'c9-q15': () => N({ P: c9.q15, polys: ['ABC'], segs: ['EC', 'CF'], ticks: [['DC', 2], ['BC', 2]], arcs: [['EDB', '109°', 1.2], ['ACF', '104°', 1.2], ['BAC', '?', 2]], flip: true }),
  'c9-q16': () => N({ P: c9.q16, polys: ['PQRS', 'PST'], ticks: [['PT'], ['TS']], arcs: [['TPS', '25°', 2.4], ['QPS', '118°', 1.4], ['PTS', '?', 1]], flip: true }),
  'c9-q17': () => N({ P: { Q: [14, 12], R: [0, 12], P: meet([14, 12], 108, [0, 12], 53) }, polys: ['PQR'], arcs: [['RPQ', '55°', 2], ['PQR', '72°'], ['QRP', 'x', 2]] }),
  'c9-q18': () => N({ P: { A: [8, 0], B: [3.27, 13], C: [12.73, 13] }, polys: ['ABC'], ticks: [['AB'], ['AC']], arcs: [['BAC', '40°', 2], ['ABC', 'y'], ['ACB', 'y']], size: 14 }),
  'c9-q20': () => N({ P: { B: [14, 10], C: [0, 10], A: meet([14, 10], 105, [0, 10], 37) }, polys: ['ABC'], arcs: [['BAC', '68°'], ['ABC', '75°'], ['ACB', '?', 2.6]] }),
  'c9-q21': () => N({ P: { A: [8, 0], B: [3.45, 14], C: [12.55, 14] }, polys: ['ABC'], ticks: [['AB'], ['AC']], arcs: [['BAC', '36°', 2.4], ['ABC', 'y'], ['ACB', 'y']], size: 14 }),
  'c9-q22': () => N({ P: { Y: [16, 10], Z: [0, 10], X: meet([16, 10], 145, [0, 10], 55) }, polys: ['XYZ'], rights: ['YXZ'], arcs: [['XYZ', '35°', 2.6], ['YZX', '?']] }),
  'c9-q23': () => N({ P: { D: [0, 10], C: [5, 10], B: [16, 10], A: meet([16, 10], 105, [5, 10], 43) }, shade: ['ABC'], segs: ['DC'], arcs: [['BAC', '62°', 2], ['ABC', '75°'], ['ACD', '?', 1.2]] }),
  'c9-q24': () => N({ P: { D: [0, 10], C: [8, 10], B: [16, 10], A: [12, 3.07] }, shade: ['ABC', 'ACD'], ticks: [['BC'], ['CD'], ['AC'], ['AB']], arcs: [['ACD', '120°', 1.2], ['BAD', '?', 1.6]] }),
  // chapter 8
  'c8-q3': () => A8([['A', 40], ['D', 90], ['C', 220], ['F', 270], ['E', 238]], [arc(40, 90, '50°'), arc(220, 238, '18°', 2.6), arc(238, 270, 'x', 1.9)], {}, 'B'),
  'c8-q6': () => A8([['W', 30], ['Y', 90], ['X', 210], ['Z', 270]], [arc(30, 90, 'a', 1.6), arc(90, 210, 'b', 1.6), arc(210, 270, 'c', 1.6), arc(270, 390, 'd', 1.6)]),
  'c8-q7': () => G({ w: 16, h: 10, text: 1.1, polys: [{ pts: [[0, 0], [16, 0], [16, 10], [0, 10]], fill: W }], segs: [{ a: [0, 10], b: rayPt([0, 10], 53, 10) }, { a: [0, 10], b: rayPt([0, 10], 15, 13) }], arcs: [{ at: [0, 10], a: [0, 0], b: rayPt([0, 10], 53, 10), text: 'a', r: 2.6 }, { at: [0, 10], a: rayPt([0, 10], 53, 10), b: rayPt([0, 10], 15, 13), text: '38°', r: 3.6 }, { at: [0, 10], a: rayPt([0, 10], 15, 13), b: [16, 10], text: '15°', r: 5.2 }], pts: [{ at: [0, 0], name: 'K' }, { at: [16, 0], name: 'L' }, { at: [16, 10], name: 'M' }, { at: [0, 10], name: 'N' }, { at: rayPt([0, 10], 53, 10), name: 'P', dx: 0.6, dy: -0.6 }, { at: rayPt([0, 10], 15, 13), name: 'Q', dx: 0.8, dy: -0.4 }] }, 18),
  'c8-q8': () => A8([['Q', 88], ['R', 206], ['P', 26], ['S', 268], ['T', 295]], [arc(88, 206, '118°', 1.6), arc(268, 295, '27°', 2.4), arc(295, 386, '?', 1.9)], {}, 'F'),
  'c8-q11': () => A8([['F', 90], ['D', 0], ['C', 180], ['B', 68], ['A', 248]], [arc(68, 90, '22°', 3), arc(180, 248, 'x', 1.8)], { rights: [{ at: O8, a: R(0), b: R(90) }] }, 'E'),
  'c8-q12': () => A8([['P', 20], ['Q', 140], ['R', 185], ['S', 295], ['T', 340]], [arc(20, 140, 'a', 1.6), arc(140, 185, 'b', 2.2), arc(185, 295, 'c', 1.6), arc(295, 340, 'd', 2.2), arc(340, 380, 'e', 2.2)]),
  'c8-q13': () => A8([['A', 0], ['D', 180], ['E', 146], ['B', 326], ['C', 34], ['F', 214]], [arc(0, 146, '146°', 1.5), arc(214, 326, '112°', 1.5), arc(146, 180, '?', 2.6)]),
  'c8-q14': () => G({ w: 15, h: 15, text: 1.05, polys: [{ pts: [[0, 0], [10, 0], [10, 10], [0, 10]], fill: W }, { pts: [q14A, q14E, q14F, q14G], fill: 'none' }], arcs: [{ at: q14A, a: [0, 0], b: q14E, text: '248°', r: 1.6, big: true }, { at: q14A, a: q14G, b: [10, 10], text: '?', r: 2.4 }], pts: [{ at: [0, 0], name: 'D' }, { at: [10, 0], name: 'C' }, { at: [10, 10], name: 'B', dx: 0.8, dy: -0.6 }, { at: q14A, name: 'A', dx: -1, dy: -0.6 }, { at: q14E, name: 'E' }, { at: q14F, name: 'F' }, { at: q14G, name: 'G', dx: 0, dy: -0.9 }] }, 15),
  // chapter 5
  'c5-q14': () => <LineG title="Bottles filled by a machine" cats={['0', '2', '4', '6', '8', '10', '12']} values={[0, 200, 400, 600, 800, 1000, 1200]} step={200} axis="Bottles filled" catAxis="Time (min)" />,
  'c5-q16': () => <TableFig title="Taxi fares" rows={[['Distance', 'Fare'], ['First 1 km', '$3.60'], ['Every additional 350 m or part of it', '$0.20']]} />,
  'c5-q17': () => <TableFig title="Water charges" rows={[['Water used', 'Rate'], ['First 40 m³', '$1.17 per m³'], ['Above 40 m³', '$1.49 per m³']]} />,
  'c5-q18': () => <TableFig rows={[['Item', 'Sold in boxes of'], ['Pens', '10 pens for $8.00'], ['Markers', '6 markers for $4.20']]} />,
  'c5-q22': () => <TableFig rows={[['Item', 'Price'], ['Big waffles', '3 for $8'], ['Mini waffles', '4 for $5']]} />,
}

void BarG
