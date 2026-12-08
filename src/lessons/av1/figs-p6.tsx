import type { ReactNode } from 'react'
import { Box, Cubes, type Cube } from '../p5g'
import { BarG, Grid, LineG, Pie, TableFig, foot, rayPt, type Pt } from './fig'
import { G, N, SH, block, meet } from './figs-p5'
import { xingPt } from './fig'

/** Diagrams for P6 practice, redrawn with new letters and shapes. Keyed by question id. */
const C = (cubes: Cube[], size = 11) => <Cubes cubes={cubes} size={size} />
const W = 'none'

// SVG path pieces for circles, in figure units (y down, angles anticlockwise from east)
const M = (p: Pt) => `M ${p[0]} ${p[1]}`
const L = (p: Pt) => `L ${p[0]} ${p[1]}`
/** An arc about c of radius r from angle a0 to a1 (the pen is already at the a0 point). */
const A = (c: Pt, r: number, a0: number, a1: number) => {
  const e = rayPt(c, a1, r)
  return `A ${r} ${r} 0 ${Math.abs(a1 - a0) > 180 ? 1 : 0} ${a1 > a0 ? 0 : 1} ${e[0]} ${e[1]}`
}
const at = (c: Pt, r: number, a: number) => M(rayPt(c, a, r))
const circ = (c: Pt, r: number) => `M ${c[0] - r} ${c[1]} A ${r} ${r} 0 1 0 ${c[0] + r} ${c[1]} A ${r} ${r} 0 1 0 ${c[0] - r} ${c[1]} Z`
const sq = (x: number, y: number, w: number, h: number): Pt[] => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]]

// chapter 7 corner points
const r7 = (deg: number) => (deg * Math.PI) / 180
const c7 = (() => {
  const q1S: Pt = [0, 8], q1P = rayPt(q1S, 64, 9)
  const q5B: Pt = [0, 10], q5A = rayPt(q5B, 108, 10)
  const q9B: Pt = [0, 10], q9A = rayPt(q9B, 112, 10)
  const q16A: Pt = [2.9, 0], q16E = xingPt(q16A, rayPt(q16A, -26, 1), [14.9, 0], [12, 8])
  const q17O: Pt = [10, 10], q17D: Pt = [18.66, 5], q17F = rayPt(q17O, -80, 10)
  const q18A = rayPt([0, 10], 64, 10)
  const q19A: Pt = [0, 8], q19B = rayPt(q19A, -84, 10)
  const q21s = 14 / (2 * Math.cos(r7(68)) + Math.sin(r7(25)) / Math.sin(r7(43))), q21B = rayPt([0, 9], 68, q21s)
  const q22E = rayPt([0, 10], 50, 10)
  const q25B: Pt = [0, 10], q25A = rayPt(q25B, 76, 10), q25D: Pt = [q25A[0] + 10, q25A[1]]
  const q26A: Pt = [0, 10], q26B: Pt = [16, 10], q26C: Pt = [16 - 14 / Math.tan(r7(58)), -4]
  const q28C: Pt = [9, 8], q28A = rayPt([0, 8], 62, 9), q28G = rayPt(q28C, 20, 7), q28E = rayPt(q28C, -40, 7)
  const q29Q: Pt = [0, 10]
  const q30B: Pt = [10, 10], q30E = rayPt(q30B, 100, 8), q30F = rayPt(q30B, 122, 8 * Math.sin(r7(88)) / Math.sin(r7(70)))
  return {
    q1: { P: q1P, Q: [q1P[0] + 12, q1P[1]] as Pt, R: [12, 8] as Pt, S: q1S },
    q5: { A: q5A, B: q5B, C: [10, 10] as Pt, D: [q5A[0] + 10, q5A[1]] as Pt },
    q8: { A: [4.04, 0] as Pt, B: [0, 10] as Pt, C: [14.83 + 10 / Math.tan(r7(70)), 10] as Pt, D: [14.83, 0] as Pt },
    q9: { A: q9A, B: q9B, C: [10, 10] as Pt, D: [q9A[0] + 10, q9A[1]] as Pt, E: rayPt(q9B, 44, 10) },
    q10: { A: [4, 14] as Pt, B: [16, 14] as Pt, C: [16, 6] as Pt, D: [4, 6] as Pt, E: rayPt([4, 6], 118, 6), F: [rayPt([4, 6], 118, 6)[0] + 12, rayPt([4, 6], 118, 6)[1]] as Pt },
    q14: { A: [0, 0] as Pt, B: [15.46, 0] as Pt, C: [15.46, 11] as Pt, D: [0, 11] as Pt, E: [11 / Math.tan(r7(52)), 0] as Pt },
    q15: { A: [0, 8] as Pt, B: [20, 8] as Pt, C: [8 / Math.tan(r7(56)) + 8 / Math.sin(r7(56)), 0] as Pt, D: [8 / Math.tan(r7(56)), 0] as Pt },
    q16: { A: q16A, B: [0, 8] as Pt, C: [12, 8] as Pt, D: [14.9, 0] as Pt, E: q16E, F: [2.9 + 8 / Math.tan(r7(26)), 8] as Pt },
    q17: { O: q17O, A: [0, 10] as Pt, B: [0, 0] as Pt, C: [10, 0] as Pt, D: q17D, F: q17F, E: [q17D[0] + q17F[0] - 10, q17D[1] + q17F[1] - 10] as Pt },
    q18: { A: q18A, B: [0, 10] as Pt, C: [10, 10] as Pt, D: [q18A[0] + 10, q18A[1]] as Pt, E: [20, 10] as Pt },
    q19: { A: q19A, D: [10, 8] as Pt, E: [5, 8 - 8.66] as Pt, B: q19B, C: [q19B[0] + 10, q19B[1]] as Pt },
    q21: { A: [0, 9] as Pt, D: [14, 9] as Pt, B: q21B, C: [q21B[0] + 14, q21B[1]] as Pt, E: [2 * q21s * Math.cos(r7(68)), 9] as Pt },
    q22: { A: [0, 20] as Pt, B: [10, 20] as Pt, C: [10, 10] as Pt, D: [0, 10] as Pt, E: q22E, F: [q22E[0] + 10, q22E[1]] as Pt },
    q23: { A: [5, 0] as Pt, B: [14, 0] as Pt, C: [14 + 8 / Math.tan(r7(64)), 8] as Pt, E: [5 + 8 / Math.tan(r7(64)), 8] as Pt, D: [5 - 8 / Math.tan(r7(64)), 8] as Pt },
    q24: { A: [0, 0] as Pt, B: [9 * Math.tan(r7(28)) + 9 / Math.cos(r7(28)), 0] as Pt, C: [9 * Math.tan(r7(28)) + 9 / Math.cos(r7(28)), 9] as Pt, D: [0, 9] as Pt, E: [9 * Math.tan(r7(28)), 0] as Pt, F: [9 / Math.cos(r7(28)), 9] as Pt },
    q25: { A: q25A, B: q25B, C: [10, 10] as Pt, D: q25D, E: xingPt(q25D, rayPt(q25D, 214, 1), q25A, [10, 10]) },
    q26: { A: q26A, B: q26B, C: q26C, D: [14 / Math.tan(r7(74)), -4] as Pt, E: xingPt(q26A, rayPt(q26A, 38, 1), q26B, q26C) },
    q28: { A: q28A, B: [0, 8] as Pt, C: q28C, D: [q28A[0] + 9, q28A[1]] as Pt, G: q28G, E: q28E, F: [q28G[0] + q28E[0] - 9, q28G[1] + q28E[1] - 8] as Pt },
    q29: { P: rayPt(q29Q, 76, 7 / Math.sin(r7(52))), Q: q29Q, R: [14 * Math.sin(r7(76)) / Math.sin(r7(66)), 10] as Pt, S: rayPt(q29Q, 38, 14) },
    q30: { A: [2, 10] as Pt, B: q30B, C: [18, 10] as Pt, D: [q30E[0] + 8, q30E[1]] as Pt, E: q30E, F: q30F, G: [q30F[0] - 8, q30F[1]] as Pt },
  }
})()

// chapter 8 and exam helpers
const cells = (on: [number, number][], name: string, x0 = 0): FigPoly[] => on.map(([i, j]) => ({ pts: sq(x0 + i * 2, j * 2, 2, 2), fill: SH }))
type FigPoly = { pts: Pt[]; fill?: string }
const named = (figs: [[number, number][], string][], size = 22, gap = 1.6) => {
  let x = 0
  const polys: FigPoly[] = [], texts: { at: Pt; text: string; size: number }[] = []
  let h = 0
  for (const [on, name] of figs) {
    const w = Math.max(...on.map((c) => c[0])) + 1
    h = Math.max(h, ...on.map((c) => c[1] + 1))
    polys.push(...cells(on, name, x))
    texts.push({ at: [x + w, 0], text: name, size: 1 })
    x += w * 2 + gap
  }
  return G({ w: x - gap, h: h * 2 + 2, polys, texts: texts.map((t) => ({ ...t, at: [t.at[0], h * 2 + 1.6] as Pt })) }, size)
}
const mirrorPt = (p: Pt, a: Pt, b: Pt): Pt => { const f = foot(a, b, p); return [2 * f[0] - p[0], 2 * f[1] - p[1]] }
const edgeTiles = (n: number) => (i: number, j: number) => i === 0 || j === 0 || i === n - 1 || j === n - 1
const Cap = ({ name, w = 7, children }: { name: string; w?: number; children: ReactNode }) => <div style={{ textAlign: 'center', width: `${w}em` }}>{children}<p style={{ margin: '0.3em 0 0', fontWeight: 700 }}>{name}</p></div>
const x1q25 = (() => {
  const E: Pt = [3, 9], F: Pt = [0, 9 - 3 * Math.tan(r7(66))], B: Pt = [0, 9]
  return { A: [16, 9] as Pt, B, C: [0, 0] as Pt, D: [16, 0] as Pt, E, F, G: mirrorPt(B, E, F) }
})()
const x1q29 = (() => {
  const A: Pt = [0, 16], B: Pt = [16, 16], C: Pt = [16, 0], D: Pt = [0, 0], E: Pt = [12, 0], F: Pt = [6.67, 16]
  return { A, B, C, D, E, F, X: xingPt(A, E, D, F), Y: xingPt(B, E, C, F) }
})()
const x2q8 = (() => {
  const Q: Pt = [0, 0], T: Pt = [8 / Math.tan(r7(56)), 8], R: Pt = [2, 8], U: Pt = [2 + 8 / Math.tan(r7(42)), 0]
  return { P: [16, 0] as Pt, Q, R, S: [14, 8] as Pt, T, U, X: xingPt(Q, T, R, U) }
})()
const x2q12 = (() => {
  const B: Pt = [10, 0], C = rayPt(B, 112, 10)
  return { A: [20, 0] as Pt, B, C, D: [C[0] + 10, C[1]] as Pt, E: [C[0] - 10, C[1]] as Pt }
})()
const Two = ({ children }: { children: ReactNode }) => <div style={{ display: 'flex', gap: '1.4em', alignItems: 'flex-end', justifyContent: 'center', flexWrap: 'wrap' }}>{children}</div>
void [Box, C, BarG, Grid, Pie, TableFig, foot, rayPt, G, N, SH, block, meet, W]

export const FIGS: Record<string, () => ReactNode> = {
  // chapter 8
  'c8-q11': () => <BarG title="Number of tarts sold" cats={['Mon', 'Tue', 'Wed', 'Thu']} values={[30, 50, 70, 80]} step={10} max={80} axis="Number of tarts" catAxis="Day" show />,
  'c8-q14': () => <BarG title="Number of pebbles collected" cats={['Yong Jie', 'Marcus', 'Haziq']} values={[90, 230, 130]} step={50} max={250} axis="Number of pebbles" show />,
  'c8-q17': () => <TableFig title="Heights of three boys" rows={[['Name', 'Height (cm)'], ['Adam', '150'], ['Brandon', '?'], ['Calvin', '?']]} />,
  'c8-q24': () => <TableFig title="Jun Kai’s scores" rows={[['Category', 'Score'], ['Content', '58'], ['Audience Engagement', '82'], ['Body Language', '?'], ['Delivery', '?']]} />,
  'c8-q28': () => <LineG title="Number of kaya puffs sold" cats={['Jan', 'Feb', 'Mar', 'Apr']} values={[420, 360, 540, 480]} step={60} max={600} axis="Number of kaya puffs" catAxis="Month" show />,
  'c8-q30': () => <BarG title="Library books borrowed last week" cats={['0', '1', '2', '3']} values={[35, 35, 0, 30]} step={5} max={50} axis="Number of pupils" catAxis="Number of books borrowed" />,
  // exam paper 1
  'x1-q6': () => G({ w: 8, h: 5, grid: true, segs: [{ a: [8, 4], b: [6, 1] }, { a: [6, 1], b: [3, 1] }, { a: [3, 1], b: [2, 4] }, { a: [2, 4], b: [0, 1] }], pts: [{ at: [8, 4], name: 'P', dy: 0.9 }, { at: [6, 1], name: 'Q', dy: -0.9 }, { at: [3, 1], name: 'R', dy: -0.9 }, { at: [2, 4], name: 'S', dy: 0.9 }, { at: [0, 1], name: 'T', dy: -0.9 }] }, 16),
  'x1-q7': () => named([[[[1, 0], [0, 1], [1, 1], [2, 1], [1, 2]], 'A'], [[[0, 0], [1, 0], [2, 0], [1, 1]], 'B'], [[[0, 0], [2, 0], [0, 1], [1, 1], [2, 1], [0, 2], [2, 2]], 'C']]),
  'x1-q9': () => named([[[[2, 0], [3, 0], [0, 1], [1, 1], [2, 1], [3, 1]], 'P'], [[[2, 0], [0, 1], [1, 1], [2, 1], [3, 1], [4, 1]], 'Q'], [[[3, 0], [0, 1], [1, 1], [2, 1], [3, 1], [0, 2]], 'R'], [[[0, 0], [0, 1], [0, 2], [1, 2], [2, 2], [3, 2]], 'S']], 34),
  'x1-q10': () => <BarG title="Books read in June" cats={['Prakash', 'Rajesh', 'Elaine', 'Leo', 'Zara']} values={[16, 10, 20, 8, 14]} step={2} max={22} axis="Number of books" horizontal />,
  'x1-q11': () => N({ P: { A: [10, 0], B: [0, 0], C: [0, 10], D: [10, 10], E: [8.66, 5] }, polys: ['ABCD', 'BCE'], segs: ['EA', 'ED'], ticks: [['AB'], ['BC'], ['CD'], ['DA'], ['BE'], ['CE']], rights: ['DAB'], arcs: [['AED', 'x', 1.4]], flip: true, size: 14 }),
  'x1-q16': () => G({ w: 16, h: 8, paths: [{ d: 'M 0 8 A 8 8 0 0 1 16 8 Z', fill: SH }, { d: 'M 8 8 A 4 4 0 0 1 16 8 Z', fill: '#fff' }], dims: [{ a: [16, 8], b: [0, 8], text: '28 cm', off: 1 }] }, 14),
  'x1-q17': () => { const k = 4 / 3; return G({ w: 16, h: 12, polys: [{ pts: [[0, 0], [16, 12], [16 - 8 * k, 12]], fill: W }], segs: [{ a: [0, 0], b: [0, 12] }, { a: [0, 12], b: [16 - 8 * k, 12], dash: true }], rights: [{ at: [0, 12], a: [0, 0], b: [16, 12] }], dims: [{ a: [16, 12], b: [16 - 8 * k, 12], text: '8 cm', off: 1 }, { a: [16 - 8 * k, 12], b: [0, 12], text: '4 cm', off: 1 }, { a: [0, 0], b: [0, 12], text: '9 cm', off: 1 }], pts: [{ at: [0, 0], name: 'A' }, { at: [16, 12], name: 'B' }, { at: [16 - 8 * k, 12], name: 'C' }, { at: [0, 12], name: 'D' }] }, 14) },
  'x1-q18': () => <Two>{[3, 4, 5].map((n, i) => <Cap key={n} name={`Figure ${i + 1}`} w={n * 1.7}><Grid c={n} r={n} on={edgeTiles(n)} cell={22} /></Cap>)}</Two>,
  'x1-q25': () => N({ P: x1q25, polys: ['ADCFGE'], segs: ['EF'], dashed: ['FB', 'BE'], rights: ['EAD', 'ADC', 'DCF'], arcs: [['AEG', '48°', 2], ['CFG', 'x', 1.4]], hide: [], size: 15 }),
  'x1-q27': () => <LineG title="Height of a plant" cats={['0', '1', '2', '3', '4', '5']} values={[8, 16, 20, 28, 40, 44]} step={4} max={48} axis="Height (cm)" catAxis="Week" show />,
  'x1-q29': () => { const p = x1q29; return G({ w: 16, h: 16, polys: [{ pts: [p.A, p.B, p.C, p.D], fill: '#fff' }, { pts: [p.A, p.B, p.E], fill: SH }, { pts: [p.D, p.C, p.F], fill: SH }, { pts: [p.E, p.X, p.F, p.Y], fill: '#fff' }], dims: [{ a: p.A, b: p.D, text: '12 cm', off: 1 }], pts: [{ at: p.A, name: 'A' }, { at: p.B, name: 'B' }, { at: p.C, name: 'C' }, { at: p.D, name: 'D' }, { at: p.E, name: 'E' }, { at: p.F, name: 'F' }] }, 14) },
  // exam paper 2
  'x2-q2': () => G({ w: 14, h: 14, polys: [{ pts: sq(10, 0, 4, 10), fill: W }, { pts: sq(0, 0, 10, 4), fill: W }, { pts: sq(0, 4, 4, 10), fill: W }, { pts: sq(4, 10, 10, 4), fill: W }, { pts: sq(4, 4, 6, 6), fill: SH }] }, 12),
  'x2-q3': () => <TableFig title="Parking charges" rows={[['Parking time', 'Charge'], ['First hour', '$2.50'], ['Every additional half hour or part of it', '$1.10']]} />,
  'x2-q7': () => <Pie title="Favourite fruit" rights={[3]} slices={[{ v: 35, name: 'Jackfruit', show: '35%' }, { v: 10, name: 'Grapes' }, { v: 30, name: 'Pear', show: '30%' }, { v: 25, name: 'Banana' }]} />,
  'x2-q8': () => N({ P: x2q8, polys: ['PQRS'], segs: ['QT', 'RU'], arrows: [['RS'], ['QP']], arcs: [['TQP', '56°', 2], ['UXT', '98°', 1.3]], flip: true }),
  'x2-q11': () => <LineG title="Volume of water in the tank" cats={['0', '1', '2', '3', '4', '5', '6']} values={[0, 10, 20, 30, 60, 90, 120]} step={10} max={120} axis="Volume (ℓ)" catAxis="Time (min)" show />,
  'x2-q12': () => N({ P: x2q12, polys: ['ABCD'], segs: ['BD', 'BE', 'CE'], ticks: [['AB'], ['BC'], ['CD'], ['DA'], ['CE']], arcs: [['BEC', '34°', 2.6]], flip: true }),
  'x2-q13': () => G({ w: 15, h: 12.5, paths: [{ d: 'M 15 7.5 A 7.5 7.5 0 0 0 0 7.5 L 0 12.5 A 5 5 0 0 0 5 7.5 A 2.5 2.5 0 0 1 10 7.5 Z', fill: SH }], pts: [{ at: [15, 7.5], name: 'A' }, { at: [10, 7.5], name: 'B', dot: true }, { at: [5, 7.5], name: 'C', dot: true }, { at: [0, 7.5], name: 'D' }, { at: [0, 12.5], name: 'E' }] }, 14),
  'x2-q14': () => <Box l={45} b={25} h={20} labels={['45 cm', '25 cm', '20 cm']} water={15} glass size={14} label="Tank S" />,
  // chapter 7
  'c7-q1': () => N({ P: c7.q1, polys: ['PQRS'], arrows: [['PQ'], ['SR'], ['PS', 2], ['QR', 2]], arcs: [['PSR', '64°'], ['QRS', 'x', 1.3]], flip: true }),
  'c7-q2': () => N({ P: { A: [0, 0], B: [16, 0], C: [16, 9], D: [0, 9], E: [9 / Math.tan(r7(34)), 9] }, polys: ['ABCD'], segs: ['AE'], rights: ['DAB', 'ABC', 'BCD', 'CDA'], arcs: [['BAE', '34°', 3], ['AED', 'x', 2.4]], flip: true }),
  'c7-q3': () => N({ P: { A: [0, 8], B: [16, 8], C: [11.5, 0], D: [3.5, 0] }, polys: ['ABCD'], arrows: [['AB'], ['DC']], arcs: [['DAB', 'w'], ['ABC', 'x'], ['BCD', 'y', 1.3], ['CDA', 'z', 1.3]], flip: true }),
  'c7-q5': () => N({ P: c7.q5, polys: ['ABCD'], segs: ['AC'], ticks: [['AB'], ['BC'], ['CD'], ['DA']], arcs: [['ABC', '108°', 1.3], ['BAC', 'x', 2.6]], flip: true }),
  'c7-q7': () => N({ P: { A: [0, 16], B: [10, 16], C: [10, 6], D: [0, 6], E: [5, 6 - 8.66] }, polys: ['ABCD', 'DCE'], segs: ['AE'], ticks: [['AB'], ['BC'], ['CD'], ['DA'], ['DE'], ['CE']], rights: ['DAB', 'ABC'], arcs: [['DEA', 'x', 3]], flip: true, size: 13 }),
  'c7-q8': () => N({ P: c7.q8, polys: ['ABCD'], segs: ['BD'], ticks: [['AB'], ['AD']], arrows: [['AD'], ['BC']], arcs: [['BAD', '112°', 1.3], ['BCD', '70°'], ['BDC', 'x', 2.2]], flip: true }),
  'c7-q9': () => N({ P: c7.q9, polys: ['ABCD'], segs: ['BE'], ticks: [['AB'], ['BC'], ['CD'], ['DA'], ['BE']], arcs: [['BAD', '68°'], ['EBC', 'x', 2.6]], flip: true }),
  'c7-q10': () => N({ P: c7.q10, polys: ['ABCD', 'DCFE'], arrows: [['ED', 2], ['FC', 2], ['EF'], ['DC']], rights: ['DAB', 'ABC', 'BCD'], arcs: [['DEF', '62°'], ['ADE', 'x', 1.4]], flip: true }),
  'c7-q12': () => N({ P: { P: [0, 0], Q: [10, 0], R: [10, 10], S: [0, 10], T: [10 + 5 / Math.tan(r7(25)), 5] }, polys: ['PQRS', 'QTR'], ticks: [['PQ'], ['QR'], ['RS'], ['SP'], ['QT', 2], ['RT', 2]], rights: ['SPQ', 'RSP'], arcs: [['QTR', '50°', 2.6], ['PQT', 'x', 1.3]], flip: true }),
  'c7-q14': () => N({ P: c7.q14, polys: ['ABCD'], segs: ['DE', 'EC'], rights: ['DAB', 'ABC', 'BCD', 'CDA'], arcs: [['AED', '52°', 2], ['DEC', '70°', 2.8], ['ECB', 'x', 2.6]], flip: true }),
  'c7-q15': () => N({ P: c7.q15, polys: ['ABCD'], segs: ['AC'], ticks: [['AD'], ['DC']], arrows: [['AB'], ['DC']], arcs: [['ADC', '124°', 1.3], ['CAB', 'x', 3.4]], flip: true }),
  'c7-q16': () => N({ P: c7.q16, polys: ['ABCD'], segs: ['AF', 'CF'], arrows: [['AD'], ['BC'], ['AB', 2], ['DC', 2]], arcs: [['ABC', '70°'], ['DAE', '26°', 3], ['CEF', 'x', 1.6]], flip: true }),
  'c7-q17': () => N({ P: c7.q17, polys: ['OABC', 'OCD', 'ODEF'], ticks: [['OA'], ['AB'], ['BC'], ['CO'], ['CD'], ['DO'], ['DE'], ['EF'], ['FO']], rights: ['OAB', 'ABC', 'BCO'], arcs: [['DEF', '110°', 1.4], ['AOF', 'x', 1.4]], flip: true }),
  'c7-q18': () => N({ P: c7.q18, polys: ['ABCD'], segs: ['CE', 'DE'], ticks: [['AB'], ['BC'], ['CD'], ['DA'], ['CE']], arcs: [['ABC', '64°'], ['CED', 'x', 2.4]], flip: true }),
  'c7-q19': () => N({ P: c7.q19, polys: ['ABCD', 'ADE'], segs: ['BE'], ticks: [['AB'], ['BC'], ['CD'], ['DA'], ['AE'], ['DE']], arcs: [['BCD', '84°'], ['ABE', 'x', 3]], flip: true, size: 13 }),
  'c7-q20': () => N({ P: { A: [0, 10], B: [10, 10], C: [10, 0], D: [0, 0], E: [1.34, 5] }, polys: ['ABCD', 'BCE'], segs: ['EA', 'ED'], ticks: [['AB'], ['BC'], ['CD'], ['DA'], ['BE'], ['CE']], rights: ['DAB', 'CDA'], flip: true, size: 14 }),
  'c7-q21': () => N({ P: c7.q21, polys: ['ABCD'], segs: ['BE', 'CE'], ticks: [['BA'], ['BE']], arrows: [['AD'], ['BC'], ['AB', 2], ['DC', 2]], arcs: [['ADC', '112°', 1.3], ['DCE', '25°', 3], ['BEC', 'x', 1.6]], flip: true }),
  'c7-q22': () => N({ P: c7.q22, polys: ['ABCD', 'DCFE'], segs: ['BF'], ticks: [['AB'], ['BC'], ['CD'], ['DA'], ['DE'], ['EF'], ['FC']], rights: ['DAB', 'ABC'], arcs: [['EDC', '50°', 2], ['BFE', '?', 2]], flip: true, size: 14 }),
  'c7-q23': () => N({ P: c7.q23, polys: ['ABCD'], segs: ['AE'], ticks: [['AD'], ['AE']], arrows: [['AB'], ['DC'], ['AE', 2], ['BC', 2]], arcs: [['ABC', '116°', 1.3], ['DAE', 'x', 2]], flip: true }),
  'c7-q24': () => N({ P: c7.q24, polys: ['ABCD', 'DEBF'], segs: ['DB'], ticks: [['DE'], ['EB'], ['BF'], ['FD']], rights: ['DAB', 'ABC', 'BCD', 'CDA'], arcs: [['ADE', '28°', 3]], flip: true }),
  'c7-q25': () => N({ P: c7.q25, polys: ['ABCD'], segs: ['AC', 'DE'], ticks: [['AB'], ['BC'], ['CD'], ['DA']], arcs: [['ABC', '76°'], ['ADE', '34°', 3], ['DEC', 'x', 1.4]], flip: true }),
  'c7-q26': () => N({ P: c7.q26, polys: ['ABCD'], segs: ['AE'], arrows: [['AB'], ['DC']], arcs: [['ADC', '106°', 1.3], ['ABC', '58°'], ['AEC', '96°', 1.3], ['DAE', 'x', 2.6]], flip: true }),
  'c7-q27': () => N({ P: { A: [0, 8], B: [16, 8], C: [16 - 8 / Math.tan(r7(75)), 0], D: [8 / Math.tan(r7(68)), 0] }, polys: ['ABCD'], arrows: [['AB'], ['DC']], arcs: [['DAB', '68°'], ['BCD', '105°', 1.3]], flip: true }),
  'c7-q28': () => N({ P: c7.q28, polys: ['ABCD', 'CEFG'], segs: ['CF'], ticks: [['AB'], ['BC'], ['CD'], ['DA'], ['CE', 2], ['EF', 2], ['FG', 2], ['GC', 2]], arcs: [['ABC', '62°'], ['DCG', '42°', 2.4], ['DCE', '258°', 1, true], ['CFG', 'x', 2.4]] }),
  'c7-q29': () => N({ P: c7.q29, polys: ['PQRS'], segs: ['QS'], ticks: [['PQ'], ['PS']], arcs: [['QPS', '104°', 1.3], ['QSR', '76°', 2.4], ['QRS', '66°']], flip: true }),
  'c7-q30': () => N({ P: c7.q30, polys: ['ABFG', 'BCDE'], segs: ['CE'], arrows: [['GF'], ['AB'], ['AG', 2], ['BF', 2]], ticks: [['BC'], ['CD'], ['DE'], ['EB']], arcs: [['AGF', '58°'], ['BFE', '70°', 2], ['CED', '40°', 2.4]] }),
  // chapter 6
  'c6-q1': () => <Box l={5} b={5} h={12} labels={['5 cm', '5 cm', '12 cm']} size={9} />,
  'c6-q3': () => C(block(5, 4, 4).filter(([x, y, z]) => !(x >= 3 && y >= 2 && z >= 2)), 12),
  'c6-q7': () => <Box l={40} b={25} h={30} labels={['40 cm', '25 cm', '30 cm']} water={18} glass size={13} />,
  'c6-q9': () => <Box l={20} b={15} h={25} labels={['20 cm', '15 cm', '25 cm']} water={12} glass size={12} />,
  'c6-q12': () => <Box l={25} b={15} h={32} labels={['25 cm', '15 cm', '32 cm']} water={20} glass size={12} label="Tank P" />,
  'c6-q13': () => <Box l={24} b={20} h={25} labels={['24 cm', '20 cm', '25 cm']} water={14} glass size={12} />,
  'c6-q15': () => <Box l={35} b={12} h={20} labels={['35 cm', '12 cm', '20 cm']} water={8} glass size={13} label="Tank A" />,
  'c6-q18': () => <Box l={96} b={30} h={20} labels={['96 cm', '30 cm', '20 cm']} size={15} />,
  'c6-q20': () => { const k = 16 / 45; return G({ w: 30 * k, h: 16, polys: [{ pts: [[0, 16 - 17 * k], [30 * k, 16 - 17 * k], [30 * k, 16], [0, 16]], fill: W }, { pts: [[2.4, 0], [2.4 + 6 * k, 0], [2.4 + 6 * k, 28 * k], [2.4, 28 * k]], fill: W }], dims: [{ a: [0, 16], b: [30 * k, 16], text: '30 cm' }, { a: [2.4, 0], b: [2.4 + 6 * k, 0], text: '6 cm' }, { a: [2.4 + 6 * k, 0], b: [2.4 + 6 * k, 28 * k], text: '28 cm' }, { a: [0, 0], b: [0, 16], text: '45 cm', off: 1.6 }], segs: [{ a: [0, 0], b: [0, 16], dash: true }] }, 11) },
  'c6-q23': () => <Box l={20} b={20} h={20} labels={['20 cm', '20 cm', '20 cm']} water={15} glass size={11} />,
  'c6-q25': () => C(block(5, 5, 5), 11),
  'c6-q26': () => <Two><figure style={{ margin: 0, textAlign: 'center' }}>{C(block(3, 2, 2), 6)}<figcaption>Smaller box</figcaption></figure><Box l={9} b={6} h={6} size={11} label="Larger box" /></Two>,
  'c6-q27': () => <Box l={8} b={8} h={13} shade="front" size={9} label="Top face: 64 cm². Shaded face: 104 cm²." />,
  'c6-q28': () => { const k = 16 / 50; return G({ w: 16, h: 30 * k, polys: [{ pts: [[0, 30 * k - 18 * k], [20 * k, 30 * k - 18 * k], [20 * k, 30 * k], [0, 30 * k]], fill: '#cfe6fb' }, { pts: [[20 * k, 30 * k - 12 * k], [16, 30 * k - 12 * k], [16, 30 * k], [20 * k, 30 * k]], fill: '#cfe6fb' }, { pts: [[0, 0], [16, 0], [16, 30 * k], [0, 30 * k]], fill: 'none' }], segs: [{ a: [20 * k, 0], b: [20 * k, 30 * k], sw: 0.25 }], texts: [{ at: [10 * k, 1.3], text: 'Section B' }, { at: [35 * k, 1.3], text: 'Section A' }], dims: [{ a: [0, 0], b: [0, 30 * k], text: '30 cm' }, { a: [0, 30 * k], b: [16, 30 * k], text: '50 cm' }, { a: [16, 30 * k - 12 * k], b: [16, 30 * k], text: '12 cm' }, { a: [20 * k, 30 * k - 18 * k], b: [20 * k, 30 * k], text: '18 cm', off: 1 }] }, 18) },
  'c6-q29': () => <Two><Box l={30} b={20} h={40} labels={['30 cm', '20 cm', '40 cm']} water={35} glass size={10} label="Tank X" /><Box l={25} b={16} h={45} labels={['25 cm', '16 cm', '45 cm']} glass size={10} label="Tank Y" /></Two>,
  'c6-q30': () => <Two><Box l={40} b={15} h={30} labels={['40 cm', '15 cm', '30 cm']} water={20} glass size={10} label="Tank A" /><Box l={50} b={24} h={40} labels={['50 cm', '24 cm', '40 cm']} water={30} glass size={11} label="Tank B" /></Two>,
  // chapter 5
  'c5-q3': () => G({ w: 16, h: 16, paths: [{ d: `M 8 4 ${A([4, 4], 4, 0, -90)} ${A([4, 12], 4, 90, 0)} ${A([12, 12], 4, 180, 90)} ${A([12, 4], 4, 270, 180)} Z`, fill: SH }, ...[[4, 4], [12, 4], [4, 12], [12, 12]].map((c) => ({ d: circ(c as Pt, 4), fill: 'none' }))], polys: [{ pts: sq(0, 0, 16, 16), fill: W }], dims: [{ a: [0, 16], b: [16, 16], text: '84 cm', off: 1 }] }, 15),
  'c5-q4': () => G({ w: 16, h: 4, paths: [{ d: `M 12 4 L 12 0 ${A([12, 4], 4, 90, 0)} Z`, fill: SH }], polys: [{ pts: sq(0, 0, 12, 4), fill: SH }], pts: [{ at: [12, 4], name: 'A', dy: 1, dx: 0 }, { at: [12, 0], name: 'B', dy: -1, dx: 0 }, { at: [0, 4], name: 'C', dy: 1, dx: 0 }] }, 18),
  'c5-q9': () => G({ w: 16, h: 16, paths: [{ d: `M 0 0 L 16 0 ${A([16, 16], 16, 90, 180)} Z`, fill: SH }], polys: [{ pts: sq(0, 0, 16, 16), fill: W }], dims: [{ a: [0, 16], b: [16, 16], text: '14 cm', off: 1 }] }, 14),
  'c5-q12': () => G({ w: 24, h: 16, paths: [{ d: `M 16 0 ${A([16, 8], 8, 90, -90)} ${A([8, 16], 8, 0, 180)} ${A([16, 16], 16, 180, 90)} Z`, fill: SH }], segs: [{ a: [16, 0], b: [16, 16] }, { a: [0, 16], b: [16, 16] }], dims: [{ a: [0, 16], b: [16, 16], text: '28 cm', off: 1 }] }, 17),
  'c5-q13': () => G({ w: 16, h: 9, paths: [0, 1, 2, 3, 4].map((i) => { const x = 3.2 * i, c: Pt = [x + 3.2, 3.2]; return { d: i % 2 === 0 ? `M ${c[0]} 3.2 L ${x} 3.2 ${A(c, 3.2, 180, 90)} Z` : `M ${c[0]} 3.2 L ${x} 3.2 ${A(c, 3.2, 180, 270)} Z`, fill: SH } }), segs: [{ a: [0, 3.2], b: [16, 3.2] }], dims: [{ a: [0, 7.6], b: [16, 7.6], text: '60 cm', off: 1 }] }, 17),
  'c5-q15': () => G({ w: 16, h: 16, paths: [{ d: `M 8 8 L 8 16 ${A([8, 8], 8, 270, 540)} Z`, fill: SH }], polys: [{ pts: sq(0, 8, 8, 8), fill: SH }], dims: [{ a: [0, 16], b: [8, 16], text: '10 cm', off: 1 }] }, 14),
  'c5-q16': () => G({ w: 17.6, h: 16, paths: [{ d: `M 12.8 0 ${A([12.8, 4.8], 4.8, 90, -90)} Z`, fill: SH }, { d: `M 0 9.6 ${A([6.4, 9.6], 6.4, 180, 360)} Z`, fill: SH }], polys: [{ pts: [[12.8, 0], [12.8, 9.6], [0, 9.6]], fill: '#fff' }], rights: [{ at: [12.8, 9.6], a: [12.8, 0], b: [0, 9.6] }], texts: [{ at: [15, 4.8], text: '12 cm' }, { at: [6.4, 12.6], text: '16 cm' }] }, 16),
  'c5-q17': () => G({ w: 17, h: 12, paths: [{ d: `M 5 0 ${A([17, 0], 12, 180, 270)} L 0 12 L 0 7 L 5 7 Z`, fill: SH }], polys: [{ pts: sq(5, 0, 12, 12), fill: W }, { pts: [[5, 7], [0, 7], [0, 12], [5, 12]], fill: W, open: true }], segs: [{ a: [5, 7], b: [5, 12], dash: true }], dims: [{ a: [5, 12], b: [17, 12], text: '12 cm', off: 1 }, { a: [0, 12], b: [5, 12], text: '5 cm', off: 1 }] }, 16),
  'c5-q18': () => G({ w: 16.2, h: 8.4, paths: [{ d: `M 4.2 0 ${A([4.2, 4.2], 4.2, 90, 270)} Z`, fill: 'none' }], polys: [{ pts: sq(4.2, 0, 12, 8.4), fill: W }], dims: [{ a: [16.2, 0], b: [16.2, 8.4], text: '14 cm', off: 1 }, { a: [4.2, 8.4], b: [16.2, 8.4], text: '20 cm', off: 1 }] }, 17),
  'c5-q19': () => G({ w: 16, h: 5.33, paths: [{ d: `M 10.66 0 ${A([13.33, 0], 2.67, 180, 360)} Z`, fill: SH }, { d: `M 10.66 5.33 ${A([5.33, 5.33], 5.33, 0, 180)} Z`, fill: SH }], polys: [{ pts: sq(0, 0, 16, 5.33), fill: W }], dims: [{ a: [0, 0], b: [16, 0], text: '24 cm', off: 1 }, { a: [16, 0], b: [16, 5.33], text: '8 cm', off: 1 }] }, 18),
  'c5-q22': () => G({ w: 7.7, h: 16, paths: [{ d: `M 0 3.85 ${A([3.85, 3.85], 3.85, 180, 0)} L 7.7 12.1 ${A([3.85, 12.1], 3.85, 0, -180)} Z`, fill: SH }], segs: [{ a: [0, 3.85], b: [7.7, 3.85] }, { a: [0, 12.1], b: [7.7, 12.1] }], dims: [{ a: [0, 3.85], b: [7.7, 3.85], text: '14 m', off: 1 }, { a: [7.7, 3.85], b: [7.7, 12.1], text: '15 m', off: 1 }] }, 10),
  'c5-q23': () => G({ w: 16, h: 16, paths: [{ d: `M 8 0 ${A([16, 0], 8, 180, 270)} ${A([16, 16], 8, 90, 180)} ${A([0, 16], 8, 0, 90)} ${A([0, 0], 8, 270, 360)} Z`, fill: SH }], polys: [{ pts: sq(0, 0, 16, 16), fill: W, dash: true }], dims: [{ a: [0, 16], b: [16, 16], text: '20 cm', off: 1 }] }, 14),
  'c5-q24': () => G({ w: 18, h: 12, paths: [{ d: `M 6 0 L 18 0 ${A([18, 12], 12, 90, 180)} ${A([6, 6], 6, 270, 90)} Z`, fill: SH }], segs: [{ a: [6, 0], b: [6, 12], dash: true }], dims: [{ a: [6, 0], b: [18, 0], text: '14 cm', off: 1 }] }, 16),
  'c5-q25': () => G({ w: 18, h: 18, paths: [{ d: circ([12, 12], 6), fill: 'none' }, { d: circ([6, 6], 6), fill: 'none' }], polys: [{ pts: sq(6, 6, 6, 6), fill: W }], pts: [{ at: [6, 12], name: 'J', dx: -0.8, dy: 0.8 }, { at: [12, 12], name: 'K', dot: true, dx: 0.8, dy: 0.8 }, { at: [12, 6], name: 'L', dx: 0.8, dy: -0.8 }, { at: [6, 6], name: 'M', dot: true, dx: -0.8, dy: -0.8 }] }, 14),
  'c5-q26': () => G({ w: 16, h: 8, paths: [{ d: `M 0 0 L 0 8 L 8 8 ${A([8, 0], 8, 270, 180)} Z`, fill: SH }, { d: `M 16 0 L 16 8 L 8 8 ${A([8, 0], 8, 270, 360)} Z`, fill: SH }], polys: [{ pts: sq(0, 0, 16, 8), fill: W }], segs: [{ a: [8, 0], b: [8, 8] }], dims: [{ a: [0, 8], b: [8, 8], text: '14 cm', off: 1 }] }, 17),
  'c5-q27': () => { const k = 16 / 34, r = 7 * k, y = 4; return G({ w: 16, h: 8, paths: [{ d: `M 0 ${y} ${A([r, y], r, 180, 360)} Z`, fill: SH }, { d: `M ${10 * k} ${y} ${A([17 * k, y], r, 180, 0)} Z`, fill: SH }, { d: `M ${20 * k} ${y} ${A([27 * k, y], r, 180, 360)} Z`, fill: SH }], segs: [{ a: [0, y], b: [16, y] }], dims: [{ a: [10 * k, y], b: [14 * k, y], text: '4 cm', off: 0.9 }, { a: [20 * k, y], b: [24 * k, y], text: '4 cm', off: 0.9 }], texts: [{ at: [8, 8.6], text: '34 cm' }], pts: [{ at: [0, y], name: 'A', dx: -0.9, dy: 0 }, { at: [16, y], name: 'B', dx: 0.9, dy: 0 }] }, 18) },
  'c5-q28': () => G({ w: 16, h: 4, segs: [{ a: [0, 4], b: [16, 4] }], paths: [{ d: circ([2, 2.2], 1.8), fill: '#fde3a7' }, { d: circ([4.6, 3.4], 0.6), fill: '#fde3a7' }], texts: [{ at: [2, -0.4], text: 'Wheel A' }, { at: [5.6, 2.2], text: 'Wheel B', anchor: 'start' }], pts: [{ at: [0, 4], name: 'X', dx: 0, dy: 0.9 }, { at: [16, 4], name: 'Y', dx: 0, dy: 0.9 }] }, 18),
  'c5-q29': () => G({ w: 10, h: 14, paths: [{ d: `M 10 0 L 0 0 L 0 14 L 10 14 ${A([10, 7], 7, 270, 90)} Z`, fill: SH }], polys: [{ pts: sq(0, 0, 10, 14), fill: W }], pts: [{ at: [10, 0], name: 'A' }, { at: [0, 0], name: 'B' }, { at: [0, 14], name: 'C' }, { at: [10, 14], name: 'D' }] }, 11),
  'c5-q30': () => G({ w: 16, h: 16, polys: [{ pts: sq(0, 0, 16, 16), fill: SH }, { pts: sq(4, 4, 8, 8), fill: 'none', dash: true }], paths: [{ d: `M 8 4 ${A([4, 4], 4, 0, 270)} ${A([4, 12], 4, 90, 360)} ${A([12, 12], 4, 180, 450)} ${A([12, 4], 4, 270, 540)} Z`, fill: '#fff' }], dims: [{ a: [0, 16], b: [16, 16], text: '56 cm', off: 1 }] }, 15),
  // chapter 4
  'c4-q4': () => <TableFig title="Pastries sold" rows={[['Day', 'Number sold'], ['Monday', 'n'], ['Tuesday', 'n + 10'], ['Wednesday', '56']]} />,
  'c4-q14': () => G({ w: 16, h: 8, polys: [{ pts: [[16, 0], [11, 8], [0, 8]], fill: W }], dims: [{ a: [16, 0], b: [11, 8], text: '(4p − 3) cm', off: 1 }, { a: [11, 8], b: [0, 8], text: '(2p + 10) cm', off: 1 }, { a: [0, 8], b: [16, 0], text: '33 cm', off: 1 }], pts: [{ at: [16, 0], name: 'E' }, { at: [11, 8], name: 'F' }, { at: [0, 8], name: 'G' }] }),
  'c4-q15': () => <TableFig title="Pouches sold on Monday" rows={[['Type of pouch', 'Number sold'], ['Plastic', '10'], ['Paper', 'k'], ['Cloth', '5 + 4k']]} />,
  'c4-q17': () => <TableFig title="Dots and lines in figures" rows={[['Figure', 'Dots', 'Lines'], ['1', '4', '3'], ['2', '7', '6'], ['3', '10', '9'], ['4', '13', '12']]} />,
  'c4-q23': () => <TableFig title="Daily salary" rows={[['Day', 'Salary ($)'], ['Monday to Friday (each day)', 'm'], ['Saturday', '2m + 5']]} />,
  'c4-q27': () => G({ w: 12, h: 14, polys: [{ pts: [[7, 0], [0, 14], [12, 14]], fill: W }], dims: [{ a: [0, 14], b: [7, 0], text: '(3m + 3) cm', off: 1 }, { a: [7, 0], b: [12, 14], text: '(4m − 3) cm', off: 1 }, { a: [12, 14], b: [0, 14], text: '2m cm', off: 1 }], pts: [{ at: [7, 0], name: 'A' }, { at: [0, 14], name: 'B' }, { at: [12, 14], name: 'C' }] }, 16),
  // chapter 3
  'c3-q11': () => <TableFig title="Heights of plants (cm)" rows={[['Plant', 'January (cm)', 'February (cm)'], ['W', '8', '30'], ['X', '12', '33'], ['Y', '20', '45'], ['Z', '24', '40']]} />,
  'c3-q15': () => <TableFig title="Price list" rows={[['Item', 'Price'], ['Sharpeners', '4 for $1.49'], ['Crayons', '5 for $2.49']]} />,
  'c3-q17': () => <TableFig title="Statements" rows={[['Statement', 'True', 'False', 'Not possible to tell'], ['(1) There are more girls in Team Orange than in Team Green.', '', '', ''], ['(2) The total number of boys in both teams is a multiple of 5.', '', '', ''], ['(3) There are 72 participants at the carnival.', '', '', '']]} />,
  // chapter 2
  'c2-q5': () => <TableFig title="Marbles in two boxes" rows={[['Box', 'Number of marbles', 'Percentage of marbles that are red'], ['P', '150', '6%'], ['Q', '300', '9%']]} />,
  'c2-q13': () => <LineG title="Electricity used by the Tan family" cats={['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']} values={[180, 300, 225, 270, 330, 240]} step={50} max={350} axis="Amount (units)" catAxis="Month" show />,
  'c2-q14': () => <BarG title="Biscuits sold" cats={['Oct', 'Nov', 'Dec']} values={[500, 450, 400]} step={100} max={600} axis="Number of biscuits" catAxis="Month" show />,
  'c2-q17': () => <BarG title="Tour packages sold" cats={['Mon', 'Tue', 'Wed']} values={[36, 70, 50]} step={10} max={80} axis="Number of packages" catAxis="Day" show />,
  'c2-q26': () => <Pie title="CCAs chosen by P6 pupils" slices={[{ v: 28, name: 'Choir' }, { v: 35, name: 'Football', show: '35%' }, { v: 15, name: 'Drama', show: '15%' }, { v: 22, name: 'Robotics' }]} />,
  'c2-q30': () => <LineG title="Pairs of headphones left unsold" cats={['Start', 'Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5', 'Day 6']} values={[80, 70, 40, 30, 20, 20, 10]} step={10} max={80} axis="Number of pairs" catAxis="Day" />,
  // chapter 1
  'c1-q16': () => <LineG title="Water left in a tank" cats={['13 00', '13 30', '14 00', '14 30', '15 00']} values={[90, 75, 60, 40, 20]} step={10} axis="Volume (ℓ)" catAxis="Time" />,
}
export type { Pt }
