import type { ReactNode } from 'react'
import { BarG, TableFig, type Pt } from './fig'
import { cards, numLine, sq, symGrid } from './figs-p4'
import { G, SH } from './figs-p5'

/** Diagrams for P3 practice, redrawn with new letters and shapes. Keyed by question id. */

const W = 'none'
const DARK = '#22263a'
const r3 = (d: number) => (d * Math.PI) / 180
/** A point at a clock-style angle: 0 at the top, clockwise. */
const at = (c: Pt, deg: number, r: number): Pt => [c[0] + r * Math.sin(r3(deg)), c[1] - r * Math.cos(r3(deg))]
/** A circle as polygon points, so it can sit under other polygons. */
const ring = (c: Pt, r: number, n = 72): Pt[] => Array.from({ length: n }, (_, i) => at(c, (i * 360) / n, r))
const circle = (c: Pt, r: number) => `M ${c[0] - r} ${c[1]} A ${r} ${r} 0 1 0 ${c[0] + r} ${c[1]} A ${r} ${r} 0 1 0 ${c[0] - r} ${c[1]} Z`
/** A thin pointed hand from the centre, as a filled shape. */
const hand = (c: Pt, deg: number, len: number, wide: number): Pt[] => [at(c, deg + 90, wide), at(c, deg, len), at(c, deg - 90, wide), at(c, deg + 180, wide * 1.6)]
/** Text size that comes out about `u` figure units tall. */
const fs = (w: number, h: number, u: number) => u / (0.78 * (Math.max(w, h) / 16) * 1.25)

/** A clock face showing h:m. */
const clock = (h: number, m: number, size = 9, hourHand = true, minHand = true) => {
  const c: Pt = [10, 10], s = fs(20, 20, 1.5)
  return G({
    w: 20, h: 20,
    segs: Array.from({ length: 60 }, (_, i) => ({ a: at(c, i * 6, i % 5 ? 9.2 : 8.6), b: at(c, i * 6, 9.8) })),
    texts: Array.from({ length: 12 }, (_, i) => ({ at: at(c, (i + 1) * 30, 7.4), text: String(i + 1), size: s, anchor: 'middle' as const, bold: true })),
    polys: [{ pts: ring(c, 9.8), fill: '#fff' }, ...(hourHand ? [{ pts: hand(c, ((h % 12) + m / 60) * 30, 4.8, 0.45), fill: DARK }] : []), ...(m >= 0 && minHand ? [{ pts: hand(c, m * 6, 7.3, 0.3), fill: DARK }] : []), ...(m < 0 || !minHand ? [{ pts: ring(c, 0.4, 16), fill: DARK }] : [])],
  }, size)
}
/** A digital clock reading. */
const digital = (text: string) => G({ w: 16, h: 6, polys: [{ pts: sq(0, 0, 16, 6), fill: '#fff' }, { pts: sq(1, 1, 14, 4), fill: '#eef1f7' }], texts: [{ at: [8, 3], text, size: fs(16, 6, 3), bold: true, anchor: 'middle' }] }, 9)

/** A kitchen scale: one full turn is `max`, numbers every `label`, small marks every `minor`. */
const dial = (value: number, max: number, label: number, minor: number, unit: string, show = (v: number) => String(v), size = 11, load = 0) => {
  const oy = load ? 4.2 : 0, H = 22 + oy
  const c: Pt = [10, 11 + oy], R = 7.4, s = fs(20, H, max / label >= 8 && max >= 1000 ? 1.15 : 1.6)
  const ang = (v: number) => (v / max) * 360
  const jx = (i: number) => 10 - load * 2.1 + i * 4.2 + 0.4
  const jarPolys = Array.from({ length: load }, (_, i) => [{ pts: sq(jx(i), 1.2, 3.4, 3.4), fill: '#fff' }, { pts: sq(jx(i) + 0.4, 0.6, 2.6, 0.7), fill: '#d9dde6' }, { pts: sq(jx(i) + 0.4, 2.2, 2.6, 1.3), fill: '#f8d3d3' }]).flat()
  return G({
    w: 20, h: H,
    polys: [...jarPolys, { pts: sq(1.2, 0.6 + oy, 17.6, 0.8), fill: '#fff' }, { pts: [[2.4, 1.4 + oy], [17.6, 1.4 + oy], [18.6, 21.6 + oy], [1.4, 21.6 + oy]], fill: '#e8ebf2' }, { pts: ring(c, R), fill: '#fff' }, { pts: hand(c, ang(value), R - 0.6, 0.35), fill: DARK }],
    segs: Array.from({ length: Math.round(max / minor) }, (_, i) => ({ a: at(c, ang(i * minor), (i * minor) % label ? R - 0.6 : R - 1.1), b: at(c, ang(i * minor), R) })),
    texts: [...Array.from({ length: load }, (_, i) => ({ at: [jx(i) + 1.7, 2.85] as Pt, text: 'JAM', size: fs(20, H, 0.7), bold: true, anchor: 'middle' as const })), ...Array.from({ length: Math.round(max / label) }, (_, i) => ({ at: at(c, ang(i * label), R - 2.5), text: show(i * label), size: s, anchor: 'middle' as const })), { at: [10, 8.2 + oy], text: unit, size: s, bold: true, anchor: 'middle' as const }],
  }, size)
}
/** A measuring beaker filled to `value`, numbers every `label`, small marks every `minor`. */
const beaker = (value: number, max: number, label: number, minor: number, unit: string, show = (v: number) => String(v), size = 8) => {
  const H = 18, y = (v: number) => H - (v / (max * 1.12)) * H, s = fs(12, H, 1.35)
  return G({
    w: 12, h: H,
    polys: [{ pts: [[0, y(value)], [8, y(value)], [8, H], [0, H]], fill: '#cfe6fb' }, { pts: [[0, 0], [0, H], [8, H], [8, 0]], fill: W, open: true }],
    segs: Array.from({ length: Math.round(max / minor) }, (_, i) => { const v = (i + 1) * minor; return { a: [v % label ? 7 : 6.2, y(v)] as Pt, b: [8, y(v)] as Pt } }),
    texts: [...Array.from({ length: Math.round(max / label) }, (_, i) => ({ at: [8.6, y((i + 1) * label)] as Pt, text: show((i + 1) * label), size: s, anchor: 'start' as const })), { at: [4, 1.2], text: unit, size: s * 1.1, bold: true, anchor: 'middle' as const }],
  }, size)
}
/** A ruler in cm with objects lying above it: [from, to, name]. */
const ruler = (len: number, things: [number, number, string][]) => {
  const u = 1, w = len + 1.4, s = fs(w, 7, 0.62)
  return G({
    w, h: 7,
    polys: [{ pts: sq(0, 3.6, w, 2.6), fill: '#fff' }, ...things.map(([a, b]) => ({ pts: sq(0.7 + a * u, things.length > 1 ? 1.6 : 1.8, (b - a) * u, 1.2), fill: SH }))],
    segs: [...Array.from({ length: len * 2 + 1 }, (_, i) => ({ a: [0.7 + i * 0.5, 3.6] as Pt, b: [0.7 + i * 0.5, i % 2 ? 4.1 : 4.5] as Pt })), ...things.flatMap(([a, b]) => [{ a: [0.7 + a, 2.8] as Pt, b: [0.7 + a, 3.6] as Pt, dash: true }, { a: [0.7 + b, 2.8] as Pt, b: [0.7 + b, 3.6] as Pt, dash: true }])],
    texts: [...Array.from({ length: len + 1 }, (_, i) => ({ at: [0.7 + i, 5.3] as Pt, text: String(i), size: s, anchor: 'middle' as const })), ...things.filter((t) => t[2]).map(([a, b, n]) => ({ at: [0.7 + (a + b) / 2, 0.8] as Pt, text: n, size: s * 1.3, bold: true, anchor: 'middle' as const }))],
  }, Math.min(26, w * 1.15))
}
/** Coins: values in cents. */
const coins = (cs: number[], size = cs.length * 2.4) => G({ w: cs.length * 3.2, h: 3.2, paths: cs.map((v, i) => ({ d: circle([i * 3.2 + 1.6, 1.6], v >= 100 ? 1.5 : v >= 20 ? 1.35 : 1.15), fill: v >= 100 || v === 5 ? '#f6dd8f' : '#e3e6ec' })), texts: cs.map((v, i) => ({ at: [i * 3.2 + 1.6, 1.6] as Pt, text: v >= 100 ? `$${v / 100}` : `${v}¢`, size: fs(cs.length * 3.2, 3.2, 0.85), bold: true, anchor: 'middle' as const })) }, size)
/** Notes: dollar values. */
const notes = (ns: number[], size = ns.length * 4.6) => G({ w: ns.length * 7, h: 3.6, polys: ns.map((v, i) => ({ pts: sq(i * 7 + 0.2, 0.2, 6.4, 3.2), fill: v >= 10 ? '#f8d3d3' : v >= 5 ? '#d6ecd2' : '#e4d7f2' })), texts: ns.map((v, i) => ({ at: [i * 7 + 3.4, 1.8] as Pt, text: `$${v}`, size: fs(ns.length * 7, 3.6, 1.4), bold: true, anchor: 'middle' as const })) }, size)
/** A column sum; '□' draws an empty box. The last row is under the line. */
const colSum = (rows: string[], op: string) => {
  const n = Math.max(...rows.map((r) => r.length)), w = n + 1.6, h = rows.length * 1.6 + 0.6, s = fs(w, h, 1)
  const cells = rows.flatMap((r, ri) => [...r.padStart(n, ' ')].map((ch, ci) => ({ ch, x: 1.6 + ci, y: ri * 1.6 + 0.9, ri })))
  return G({
    w, h,
    polys: cells.filter((c) => c.ch === '□').map((c) => ({ pts: sq(c.x - 0.42, c.y - 0.62, 0.84, 1.24), fill: '#fff' })),
    segs: [{ a: [0, (rows.length - 1) * 1.6 + 0.05], b: [w, (rows.length - 1) * 1.6 + 0.05] }, { a: [0, h], b: [w, h] }],
    texts: [{ at: [0.5, 1.6 * (rows.length - 2) + 0.9], text: op, size: s, anchor: 'middle' }, ...cells.filter((c) => c.ch !== ' ' && c.ch !== '□').map((c) => ({ at: [c.x, c.y] as Pt, text: c.ch, size: s, anchor: 'middle' as const }))],
  }, w * 1.6)
}
/** Number boxes in a row; '' is an empty box. */
const boxes = (ns: string[]) => G({ w: ns.length * 5.4, h: 3, polys: ns.map((_, i) => ({ pts: sq(i * 5.4 + 0.2, 0.2, 4.8, 2.6), fill: '#fff' })), texts: ns.map((t, i) => ({ at: [i * 5.4 + 2.6, 1.5] as Pt, text: t, size: fs(ns.length * 5.4, 3, 1.3), bold: true, anchor: 'middle' as const })) }, ns.length * 4.6)
/** Place-value discs. */
const discs = (vs: number[]) => {
  // one row per value, as children lay place-value discs out
  const rows: number[][] = []
  vs.forEach(v => { const r = rows.find(r => r[0] === v); if (r) r.push(v); else rows.push([v]) })
  const n = Math.max(...rows.map(r => r.length)), w = n * 3, h = rows.length * 3
  const at = (i: number, j: number): Pt => [i * 3 + 1.5, j * 3 + 1.5]
  return G({ w, h, paths: rows.flatMap((r, j) => r.map((_, i) => ({ d: circle(at(i, j), 1.35), fill: '#fff' }))), texts: rows.flatMap((r, j) => r.map((v, i) => ({ at: at(i, j), text: String(v), size: fs(w, h, v >= 1000 ? 0.75 : 0.95), bold: true, anchor: 'middle' as const }))) }, n * 3)
}
/** A bar cut into n equal parts with the first k shaded. */
const fbar = (n: number, k: number) => G({ w: n * 2, h: 2, polys: Array.from({ length: n }, (_, i) => ({ pts: sq(i * 2, 0, 2, 2), fill: i < k ? SH : '#fff' })) }, Math.min(18, n * 2))
/** Boxes of fruit: b boxes, each with n small fruit. */
const fruitBoxes = (b: number, n: number) => G({ w: 3 * 6.4, h: Math.ceil(b / 3) * 6.4, polys: Array.from({ length: b }, (_, i) => ({ pts: sq((i % 3) * 6.4 + 0.2, Math.floor(i / 3) * 6.4 + 0.2, 6, 6), fill: '#fff' })), paths: Array.from({ length: b * n }, (_, k) => { const i = Math.floor(k / n), j = k % n, x = (i % 3) * 6.4 + 1.4 + (j % 3) * 1.8, y = Math.floor(i / 3) * 6.4 + 1.4 + Math.floor(j / 3) * 1.8; return { d: circle([x + 0.3, y + 0.4], 0.62), fill: '#ffc27a' } }) }, 13)

/** A shaded shape on a square grid, the grid lines showing through. */
const cellShape = (c: number, r: number, poly: Pt[], inner: [Pt, Pt][] = [], size?: number) => G({ w: c, h: r, polys: [{ pts: poly, fill: SH }, ...Array.from({ length: c * r }, (_, k) => ({ pts: sq(k % c, Math.floor(k / c), 1, 1), fill: W, stroke: '#9aa3b5' })), { pts: poly, fill: W }], segs: inner.map(([a, b]) => ({ a, b })) }, size ?? c * 1.7)
/** G with labels about 13px tall whatever width the figure is drawn at. */
const G3 = (spec: Parameters<typeof G>[0], size = 20) => {
  const k = Math.max(spec.w, spec.h) / 16
  const t = spec.text ?? Math.min(2.2, Math.max(1, (13 * (spec.w + 3.6 * k)) / (size * 16 * 0.975 * k)))
  return G({ ...spec, text: t }, size)
}
/** Arcs at every corner of a polygon (reflex ones drawn the long way), with optional letters set just inside. */
const corners = (poly: Pt[], names: string[] = [], r = 0.55) => {
  const n = poly.length
  const area = poly.reduce((t, p, i) => t + p[0] * poly[(i + 1) % n][1] - poly[(i + 1) % n][0] * p[1], 0)
  const arcs: { at: Pt; a: Pt; b: Pt; r: number; big?: boolean }[] = [], texts: { at: Pt; text: string; anchor: 'middle' }[] = []
  poly.forEach((p, i) => {
    const a = poly[(i + n - 1) % n], b = poly[(i + 1) % n]
    const ua = [a[0] - p[0], a[1] - p[1]], ub = [b[0] - p[0], b[1] - p[1]]
    const la = Math.hypot(ua[0], ua[1]), lb = Math.hypot(ub[0], ub[1])
    const turn = ua[0] * ub[1] - ua[1] * ub[0]
    const reflex = Math.sign(turn) === Math.sign(area)
    arcs.push({ at: p, a, b, r, big: reflex })
    if (names[i]) {
      let bx = ua[0] / la + ub[0] / lb, by = ua[1] / la + ub[1] / lb
      if (Math.hypot(bx, by) < 1e-6) { bx = -ua[1] / la; by = ua[0] / la }
      const m = Math.hypot(bx, by) * (reflex ? -1 : 1)
      texts.push({ at: [p[0] + (bx / m) * (r + 0.75), p[1] + (by / m) * (r + 0.75)], text: names[i], anchor: 'middle' })
    }
  })
  return { arcs, texts }
}
/** A shape on a square grid with every corner marked. */
const gridAngles = (c: number, r: number, poly: Pt[], names: string[] = [], size?: number, fill = W) => { const k = corners(poly, names); return G3({ w: c, h: r, grid: true, polys: [{ pts: poly, fill }], ...k }, size ?? c * 1.5) }
/** Named straight lines on a square grid (or a dot grid). Each line: [from, to, name at from, name at to]. */
type Ln = [Pt, Pt, string?, string?]
const lineGrid = (c: number, r: number, ls: Ln[], o: { dots?: boolean; marks?: [Pt, string][]; size?: number; thick?: boolean; polys?: Pt[][] } = {}) => {
  const away = (p: Pt, q: Pt): [number, number] => { const d = Math.hypot(p[0] - q[0], p[1] - q[1]) || 1; return [((p[0] - q[0]) / d) * 0.75, ((p[1] - q[1]) / d) * 0.75] }
  const pts = ls.flatMap(([a, b, na, nb]) => [...(na ? [{ at: a, name: na, dx: away(a, b)[0], dy: away(a, b)[1], dot: o.dots }] : []), ...(nb ? [{ at: b, name: nb, dx: away(b, a)[0], dy: away(b, a)[1], dot: o.dots }] : [])])
  const dots = o.dots ? Array.from({ length: (c + 1) * (r + 1) }, (_, k) => ({ pts: ring([k % (c + 1), Math.floor(k / (c + 1))], 0.08, 12), fill: DARK })) : []
  return G3({ w: c, h: r, grid: !o.dots, polys: [...dots, ...(o.polys ?? []).map((pp) => ({ pts: pp, fill: W }))], segs: ls.map(([a, b]) => ({ a, b })), pts: [...pts, ...(o.marks ?? []).map(([at, name]) => ({ at, name, dot: true, dx: 0.6, dy: 0.6 }))] }, o.size ?? c * 1.3)
}
/** An outlined figure with side labels: [from, to, text]. */
const fig = (poly: Pt[], dims: [Pt, Pt, string][], size = 11, extra: Partial<Parameters<typeof G>[0]> = {}) => { const xs = poly.map((p) => p[0]), ys = poly.map((p) => p[1]); return G3({ w: Math.max(...xs), h: Math.max(...ys), polys: [{ pts: poly, fill: W }], dims: dims.map(([a, b, text]) => ({ a, b, text, off: 1 })), ...extra }, size) }
const row4 = (figs: ReactNode[], names = ['(1)', '(2)', '(3)', '(4)']) => <div style={{ display: 'flex', gap: '1.6em', justifyContent: 'center', alignItems: 'flex-end', flexWrap: 'wrap' }}>{figs.map((f, i) => <div key={i} style={{ textAlign: 'center' }}>{f}<p style={{ margin: '0.2em 0 0', fontWeight: 700 }}>{names[i]}</p></div>)}</div>

export const FIGS: Record<string, () => ReactNode> = {
  // chapter 1
  'c1-q8': () => boxes(['7215', '6915', '6615', '', '6015']),
  'c1-q9': () => cards([6, 0, 3, 8]),
  'c1-q12': () => discs([1000, 1000, 1000, 1000, 100, 10, 10, 10, 10, 10, 1, 1]),
  'c1-q15': () => numLine(10, [[0, '5000'], [10, '6000']], [[3, 'A'], [8, 'B']]),
  'c1-q17': () => boxes(['1460', '1660', '1860', '', '2260', '']),
  'c1-q18': () => cards([5, 2, 9, 0]),
  // chapter 2
  'c2-q6': () => colSum(['2687', '3□45', '6232'], '+'),
  'c2-q14': () => colSum(['8□32', '35□6', '4876'], '−'),
  // chapter 3
  'c3-q16': () => fruitBoxes(6, 7),
  // chapter 4
  'c4-q2': () => fbar(10, 4),
  'c4-q7': () => numLine(10, [[0, '0'], [10, '1']], [[6, 'A']]),
  'c4-q12': () => symGrid(6, 2, [[0, 0], [3, 0], [1, 1], [5, 1]], { size: 10 }),
  'c4-q13': () => fbar(8, 3),
  // chapter 5
  'c5-q5': () => coins([100, 100, 50, 20, 20, 10, 5]),
  'c5-q9': () => notes([10, 2, 2]),
  'c5-q14': () => <TableFig title="Price list" rows={[['Item', 'Price'], ['Plate of chicken rice', '$4.50'], ['Bowl of fishball noodles', '$4.20'], ['Cup of iced Milo', '$1.60'], ['Cup of soya bean drink', '$1.30']]} />,
  'c5-q20': () => <TableFig title="Bookshop price list" rows={[['Item', 'Price'], ['Pen', '$2'], ['Sketchbook', '$3.40'], ['Glue stick', '$1.85'], ['Ruler', '$0.95']]} />,
  // chapter 6
  'c6-q4': () => beaker(360, 500, 100, 20, 'ml'),
  'c6-q5': () => dial(3.6, 5, 1, 0.1, 'kg'),
  'c6-q7': () => G3({ w: 20, h: 6, polys: [{ pts: sq(0, 2, 14, 2), fill: '#fff' }, { pts: sq(14, 2, 6, 2), fill: '#fff' }], texts: [{ at: [7, 3], text: '?', anchor: 'middle' }, { at: [17, 3], text: '780 m', anchor: 'middle' }, { at: [2, 1], text: 'Home', anchor: 'middle', bold: true }, { at: [14, 1], text: 'Park', anchor: 'middle', bold: true }, { at: [19, 1], text: 'MRT', anchor: 'middle', bold: true }], dims: [{ a: [20, 4], b: [0, 4], text: '3 km 40 m', off: 1 }] }, 16),
  'c6-q8': () => dial(1.6, 3, 1, 0.1, 'kg'),
  'c6-q10': () => ruler(20, [[3, 17, '']]),
  'c6-q13': () => beaker(2.6, 3, 1, 0.2, 'ℓ'),
  'c6-q14': () => dial(750, 1000, 200, 50, 'g'),
  'c6-q16': () => ruler(20, [[1, 7, 'Pencil'], [8, 19, 'Crayon']]),
  'c6-q18': () => dial(1.4, 5, 1, 0.1, 'kg'),
  // chapter 7
  'c7-q3': () => clock(4, 50),
  'c7-q11': () => digital('18:05'),
  'c7-q12': () => clock(6, 40),
  'c7-q18': () => clock(10, 50),
  // chapter 8
  'c8-q1': () => cellShape(8, 6, [[1, 1], [7, 1], [7, 2], [5, 2], [5, 5], [4, 5], [4, 2], [1, 2]]),
  'c8-q5': () => cellShape(7, 6, [[1, 3], [2, 2], [3, 1], [4, 2], [5, 3], [5, 5], [1, 5]], [[[2, 2], [2, 3]], [[4, 2], [4, 3]], [[2, 2], [4, 2]], [[3, 1], [3, 2]]]),
  'c8-q7': () => fig([[0, 0], [5, 0], [5, 3], [8, 3], [8, 6], [0, 6]], [[[0, 0], [5, 0], '5 cm'], [[0, 6], [0, 0], '6 cm'], [[8, 6], [0, 6], '8 cm'], [[8, 3], [8, 6], '3 cm']], 10),
  'c8-q10': () => cellShape(8, 5, [[1, 1], [5, 1], [5, 2], [6, 2], [6, 4], [2, 4], [2, 3], [1, 3]]),
  'c8-q11': () => cellShape(7, 5, [[1, 1], [4, 1], [5, 2], [5, 4], [2, 4], [1, 3]], [[[4, 1], [4, 2]], [[4, 2], [5, 2]], [[1, 3], [2, 3]], [[2, 3], [2, 4]]]),
  'c8-q15': () => fig([[0, 0], [2, 0], [2, 7], [7, 7], [7, 9], [0, 9]], [[[7, 9], [0, 9], '7 cm'], [[7, 7], [7, 9], '2 cm']], 9, { segs: [{ a: [0, 7], b: [2, 7] }] }),
  'c8-q16': () => fig([[0, 0], [4, 0], [4, 3], [9, 3], [9, 8], [0, 8]], [[[0, 0], [4, 0], '4 cm'], [[0, 8], [0, 0], '8 cm'], [[9, 8], [0, 8], '9 cm'], [[9, 3], [9, 8], '5 cm']], 10),
  'c8-q17': () => symGrid(10, 6, [], { size: 15 }),
  'c8-q18': () => G3({ w: 24, h: 9, polys: [{ pts: sq(0, 0, 9, 9), fill: W }, { pts: sq(11, 4, 13, 5), fill: W }], texts: [{ at: [4.5, 4.5], text: 'Figure 1', anchor: 'middle' }, { at: [17.5, 6.5], text: 'Figure 2', anchor: 'middle' }], dims: [{ a: [9, 9], b: [0, 9], text: '9 cm', off: 1 }, { a: [24, 4], b: [24, 9], text: '5 cm', off: 1 }, { a: [24, 9], b: [11, 9], text: '?', off: 1 }] }, 16),
  'c8-q20': () => G3({ w: 8, h: 6, polys: [{ pts: sq(0, 0, 8, 6), fill: W }, { pts: sq(1.5, 1, 5, 4), fill: SH }], texts: [{ at: [3.8, 3.2], text: 'carpet', anchor: 'middle' }], dims: [{ a: [8, 6], b: [0, 6], text: '8 m', off: 1 }, { a: [0, 6], b: [0, 0], text: '6 m', off: 1 }, { a: [1.5, 1], b: [6.5, 1], text: '5 m', off: -0.9 }, { a: [6.5, 1], b: [6.5, 5], text: '4 m', off: 0.75 }] }, 11),
  'c8-q21': () => fig([[0, 4], [3, 4], [3, 0], [7, 0], [7, 4], [10, 4], [10, 8], [0, 8]], [[[3, 0], [7, 0], '4 cm'], [[10, 4], [10, 8], '4 cm'], [[10, 8], [0, 8], '10 cm']], 11, { segs: [{ a: [3, 4], b: [7, 4] }] }),
  'c8-q22': () => G3({ w: 12, h: 8, polys: [{ pts: [[0, 0], [9, 0], [9, 3], [12, 3], [12, 8], [0, 8]], fill: SH }, { pts: [[9, 0], [12, 0], [12, 3]], fill: W, open: true, dash: true }], dims: [{ a: [9, 0], b: [12, 0], text: '3 cm', off: 1 }, { a: [0, 8], b: [0, 0], text: '8 cm', off: 1 }, { a: [12, 8], b: [0, 8], text: '12 cm', off: 1 }] }, 12),
  // chapter 9
  'c9-q1': () => row4([G3({ w: 6, h: 5, paths: [{ d: 'M 0 5 Q 1.2 1 5.6 0', fill: 'none' }], segs: [{ a: [0, 5], b: [6, 5] }] }, 7), G3({ w: 6, h: 5, segs: [{ a: [0, 4.4], b: [2.6, 0] }, { a: [0.6, 5], b: [6, 5] }] }, 7), G3({ w: 6, h: 5, segs: [{ a: [0, 5], b: [3.4, 0] }, { a: [0, 5], b: [6, 5] }], pts: [{ at: [0, 5], name: '', dot: true }] }, 7), G3({ w: 5, h: 5, paths: [{ d: circle([2.5, 2.5], 2.5), fill: 'none' }] }, 5.8)], ['P', 'Q', 'R', 'S']),
  'c9-q2': () => G3({ w: 16, h: 11, polys: [{ pts: [[3, 0], [0, 11], [16, 11]], fill: W }], arcs: [{ at: [0, 11], a: [16, 11], b: [3, 0], r: 1.6 }], pts: [{ at: [3, 0], name: 'X' }, { at: [0, 11], name: 'Y' }, { at: [16, 11], name: 'Z' }] }, 11),
  'c9-q3': () => G3({ w: 18, h: 10, polys: [{ pts: [[0, 3], [10, 3], [10, 0], [18, 5], [10, 10], [10, 7], [0, 7]], fill: W }] }, 12),
  'c9-q6': () => gridAngles(9, 6, [[0, 0], [3, 0], [4, 2], [8, 2], [6, 6], [0, 6]]),
  'c9-q7': () => row4([
    G3({ w: 6, h: 4, segs: [{ a: [2, 3.5], b: [0, 1.8] }, { a: [2, 3.5], b: [6, 2.6] }], arcs: [{ at: [2, 3.5], a: [0, 1.8], b: [6, 2.6], r: 0.6 }] }, 7.5),
    G3({ w: 6, h: 4, segs: [{ a: [1, 3.5], b: [6, 3.5] }, { a: [1, 3.5], b: [4, 0.5] }], arcs: [{ at: [1, 3.5], a: [6, 3.5], b: [4, 0.5], r: 0.8 }] }, 7.5),
    G3({ w: 6, h: 4, segs: [{ a: [1, 3.5], b: [1, 0] }, { a: [1, 3.5], b: [6, 3.5] }], arcs: [{ at: [1, 3.5], a: [1, 0], b: [6, 3.5], r: 0.6 }] }, 7.5),
    G3({ w: 6, h: 4, segs: [{ a: [4, 3.5], b: [6, 3.5] }, { a: [4, 3.5], b: [0, 1] }], arcs: [{ at: [4, 3.5], a: [6, 3.5], b: [0, 1], r: 0.6 }] }, 7.5),
  ], ['p', 'q', 'r', 's']),
  'c9-q8': () => clock(0, 5, 10, false),
  'c9-q9': () => G3({ w: 10, h: 13, polys: [{ pts: [[0, 13], [10, 13], [10, 6], [5, 0], [0, 6]], fill: W }], pts: [{ at: [0, 13], name: 'A' }, { at: [10, 13], name: 'B' }, { at: [10, 6], name: 'C' }, { at: [5, 0], name: 'D' }, { at: [0, 6], name: 'E' }] }, 8),
  'c9-q10': () => G3({ w: 14, h: 7, segs: [{ a: [1, 0], b: [4, 7] }, { a: [4, 7], b: [14, 3] }], arcs: [{ at: [4, 7], a: [1, 0], b: [14, 3], r: 1.2 }], pts: [{ at: [1, 0], name: 'J', dot: true }, { at: [4, 7], name: 'K', dot: true }, { at: [14, 3], name: 'L', dot: true }] }, 12),
  'c9-q11': () => clock(8, 0, 10),
  'c9-q13': () => gridAngles(8, 6, [[6, 1], [1, 1], [3, 4], [1, 6], [8, 6], [8, 4]], ['e', 'd', 'c', 'b', 'a', 'f'], 12),
  'c9-q14': () => row4([
    G3({ w: 6, h: 5, grid: true, segs: [{ a: [1, 3], b: [4, 3] }], pts: [{ at: [1, 3], name: 'B', dot: true, dx: -0.6, dy: 0.6 }, { at: [4, 3], name: 'A', dot: true, dx: 0.6, dy: 0.6 }] }, 9),
    G3({ w: 6, h: 5, grid: true, segs: [{ a: [2, 4], b: [5, 1] }], pts: [{ at: [2, 4], name: 'Q', dot: true, dx: -0.6, dy: 0.6 }, { at: [5, 1], name: 'P', dot: true, dx: 0.6, dy: -0.4 }] }, 9),
  ], ['(a)', '(b)']),
  'c9-q15': () => G3({ w: 12, h: 10, polys: [{ pts: [[4, 0], [8, 0], [8, 6], [12, 6], [12, 10], [0, 10], [0, 6], [4, 6]], fill: W }] }, 10),
  'c9-q16': () => clock(4, 10, 10),
  'c9-q17': () => G3({ w: 12, h: 12, polys: [{ pts: [[0, 0], [6, 0], [12, 5], [12, 12], [0, 12]], fill: W }], pts: [{ at: [0, 0], name: 'T' }, { at: [6, 0], name: 'S' }, { at: [12, 5], name: 'R' }, { at: [12, 12], name: 'Q' }, { at: [0, 12], name: 'P' }] }, 9),
  'c9-q19': () => gridAngles(10, 5, [[0, 2], [2, 0], [9, 0], [7, 3], [5, 3], [5, 5], [0, 5]], [], 14),
  'c9-q20': () => G3({ w: 10, h: 6, grid: false, polys: [...Array.from({ length: 36 }, (_, k) => ({ pts: sq(k % 6, Math.floor(k / 6), 1, 1), fill: W, stroke: '#9aa3b5' })), { pts: [[3, 0], [6, 0], [6, 2]], fill: '#c9ccd3' }, { pts: [[3, 0], [0, 0], [0, 6], [6, 6], [6, 2]], fill: W, open: true }], segs: [{ a: [3, 0], b: [6, 2], dash: true }, { a: [5.4, 0.6], b: [7, 0.6] }], texts: [{ at: [7.2, 0.6], text: 'cut off', anchor: 'start' }] }, 14),
  'c9-q21': () => G3({ w: 18, h: 14, text: 1.15, polys: [{ pts: sq(0, 0, 18, 14), fill: W }, { pts: sq(5.5, 0.6, 7, 2), fill: '#eef1f7' }, { pts: sq(5.5, 11.4, 7, 2), fill: '#eef1f7' }, { pts: sq(0.5, 5.9, 5, 2), fill: '#eef1f7' }, { pts: sq(12.5, 5.9, 5, 2), fill: '#eef1f7' }, { pts: [[9, 4.4], [10, 4.8], [9, 5.2]], fill: DARK }, { pts: ring([9, 7.4], 0.9), fill: '#fff' }], segs: [{ a: [9, 6.5], b: [9, 4.4] }], texts: [{ at: [9, 1.6], text: 'whiteboard' }, { at: [9, 12.4], text: 'cupboard' }, { at: [3, 6.9], text: 'door' }, { at: [15, 6.9], text: 'window' }, { at: [9, 9.2], text: 'robot' }] }, 14),
  // chapter 10
  'c10-q1': () => lineGrid(16, 6, [[[1, 1], [3, 1]], [[2, 1], [2, 5]], [[5, 1], [6, 5]], [[6, 5], [7, 1]], [[9, 1], [9, 5]], [[11, 1], [9, 3]], [[9, 3], [11, 5]], [[13, 5], [13, 1]], [[13, 1], [15, 5]], [[15, 5], [15, 1]]], { size: 16 }),
  'c10-q3': () => row4([
    lineGrid(4, 4, [[[0, 1], [4, 3]], [[0, 4], [4, 0]]], { size: 6 }),
    lineGrid(4, 4, [[[0, 0], [2, 4]], [[2, 4], [4, 0]]], { size: 6 }),
    lineGrid(4, 4, [[[1, 0], [1, 3]], [[1, 3], [4, 3]]], { size: 6 }),
    lineGrid(4, 4, [[[0, 0], [2, 4]], [[2, 0], [4, 4]]], { size: 6 }),
  ], ['Pair A', 'Pair B', 'Pair C', 'Pair D']),
  'c10-q4': () => G3({ w: 7, h: 5, grid: true, polys: [{ pts: [[2, 1], [6, 1], [6, 4], [1, 4]], fill: W }], pts: [{ at: [2, 1], name: 'A' }, { at: [6, 1], name: 'B' }, { at: [6, 4], name: 'C' }, { at: [1, 4], name: 'D' }] }, 10),
  'c10-q5': () => lineGrid(10, 8, [[[1, 1], [4, 3], 'E', 'F'], [[6, 0], [9, 1], 'A', 'B'], [[6, 3], [9, 5], 'C', 'D'], [[0, 7], [3, 5], 'G', 'H'], [[5, 5], [7, 8], 'J', 'K']], { size: 13 }),
  'c10-q6': () => lineGrid(10, 7, [[[9, 5], [5, 3], 'P', 'Q'], [[8, 2], [6, 6], 'R', 'S'], [[4, 0], [0, 2], 'T', 'U'], [[3, 3], [3, 7], 'V', 'W'], [[1, 4], [2, 6], 'X', 'Y']], { size: 13 }),
  'c10-q7': () => G3({ w: 6, h: 8, grid: true, polys: [{ pts: [[1, 3], [3, 1], [5, 3], [5, 7], [1, 7]], fill: W }], pts: [{ at: [1, 3], name: 'A' }, { at: [3, 1], name: 'B' }, { at: [5, 3], name: 'C' }, { at: [5, 7], name: 'D' }, { at: [1, 7], name: 'E' }] }, 8),
  'c10-q8': () => lineGrid(6, 4, [[[0, 3], [2, 0], 'A', 'B']], { dots: true, marks: [[[4, 1], 'S'], [[5, 1], 'R'], [[6, 1], 'P'], [[5, 2], 'Q'], [[3, 4], 'C']], size: 11 }),
  'c10-q9': () => G3({ w: 8, h: 5, grid: true, polys: [{ pts: [[2, 1], [6, 1], [7, 4], [3, 4]], fill: W }], pts: [{ at: [2, 1], name: 'P' }, { at: [6, 1], name: 'Q' }, { at: [7, 4], name: 'R' }, { at: [3, 4], name: 'S' }] }, 11),
  'c10-q11': () => lineGrid(20, 5, [[[1, 1], [1, 4]], [[3, 1], [3, 4]], [[1, 2.5], [3, 2.5]], [[5, 1], [7, 1]], [[7, 1], [5, 4]], [[5, 4], [7, 4]], [[9, 4], [9, 1]], [[9, 1], [11, 1]], [[9, 2.5], [10.5, 2.5]], [[13, 1], [13, 4]], [[13, 4], [15, 4]], [[17, 4], [17, 1]], [[17, 1], [19, 4]], [[19, 4], [19, 1]]], { size: 18 }),
  'c10-q12': () => lineGrid(9, 6, [[[0, 1], [6, 1], 'A', 'B'], [[4, 0], [4, 6], 'C', 'D'], [[2, 4], [8, 4], 'E', 'F'], [[0, 5], [2, 2], 'G', 'H']], { size: 12 }),
  'c10-q13': () => lineGrid(10, 6, [[[1, 4], [5, 2], 'J', 'K']], { marks: [[[2, 6], 'M']], size: 13 }),
  'c10-q14': () => lineGrid(8, 6, [[[1, 2], [7, 4], 'U', 'V']], { marks: [[[3, 6], 'P']], size: 12 }),
  'c10-q15': () => lineGrid(6, 4, [[[0, 4], [4, 0], 'R', 'S']], { dots: true, marks: [[[5, 3], 'T']], size: 11 }),
  'c10-q17': () => G3({ w: 6, h: 6, grid: true, polys: [{ pts: [[1, 1], [5, 1], [5, 3], [3, 3], [3, 5], [1, 5]], fill: W }], pts: [{ at: [1, 1], name: 'A' }, { at: [5, 1], name: 'B' }, { at: [5, 3], name: 'C' }, { at: [3, 3], name: 'D', dx: 0.6, dy: 0.6 }, { at: [3, 5], name: 'E' }, { at: [1, 5], name: 'F' }] }, 9),
  'c10-q18': () => lineGrid(10, 7, [[[0, 3], [4, 1], 'P', 'Q']], { marks: [[[5, 4], 'R']], size: 13 }),
  'c10-q19': () => G3({ w: 14, h: 7, grid: true, segs: [{ a: [0, 1], b: [14, 1] }, { a: [0, 5], b: [14, 5] }, { a: [2, 0], b: [2, 7] }, { a: [6, 7], b: [8, 0] }], texts: [{ at: [13.8, 0.5], text: 'Cedar Road', anchor: 'end' }, { at: [13.8, 4.5], text: 'River Road', anchor: 'end' }, { at: [2.3, 3], text: 'Lake Road', anchor: 'start' }, { at: [7.6, 3], text: 'Bay Road', anchor: 'start' }] }, 16),
  'c10-q20': () => lineGrid(7, 6, [[[1, 3], [4, 1], 'A', 'B'], [[1, 3], [3, 6], '', 'D']], { dots: true, size: 11 }),
  'c10-q21': () => lineGrid(10, 8, [[[1, 1], [9, 1], 'K', 'L'], [[1, 4], [9, 2], 'M', 'N'], [[1, 7], [3, 5], 'P', 'Q'], [[5, 7], [7, 5], 'R', 'S'], [[5, 4], [8, 7], 'T', 'U']], { size: 13 }),
  // chapter 11
  'c11-q1': () => <BarG title="Favourite fruits" cats={['Pear', 'Banana', 'Mango', 'Papaya']} values={[8, 14, 10, 6]} step={2} max={16} axis="Number of pupils" catAxis="Fruit" />,
  'c11-q2': () => <BarG horizontal title="Books borrowed in May" cats={['Arjun', 'Nadia', 'Wei Jie', 'Mei Hua']} values={[15, 25, 10, 20]} step={5} max={30} axis="Number of books" catAxis="Child" />,
  'c11-q3': () => <BarG title="Visitors to a library" cats={['Mon', 'Tue', 'Wed', 'Thu']} values={[60, 80, 40, 100]} step={20} max={100} axis="Number of visitors" catAxis="Day" />,
  'c11-q4': () => <BarG horizontal title="Cans collected for recycling" cats={['3 Faith', '3 Hope', '3 Love', '3 Care']} values={[35, 45, 30, 50]} step={10} max={60} axis="Number of cans" catAxis="Class" />,
  'c11-q5': () => <BarG title="Badges collected" cats={['Arif', 'Huda', 'Leo', 'Mei Lin']} values={[45, 30, 55, 20]} step={10} max={60} axis="Number of badges" catAxis="Child" />,
  'c11-q6': () => <BarG title="Jackfruits sold at a stall" cats={['Mon', 'Tue', 'Wed', 'Thu']} values={[15, 20, 35, 25]} step={5} max={40} axis="Number of jackfruits" catAxis="Day" />,
  'c11-q7': () => <BarG horizontal title="Tickets sold at a funfair" cats={['Thu', 'Fri', 'Sat', 'Sun']} values={[250, 350, 700, 600]} step={100} max={800} axis="Number of tickets" catAxis="Day" />,
  'c11-q8': () => <BarG title="Bottles collected for recycling" cats={['Block 101', 'Block 102', 'Block 103', 'Block 104']} values={[150, 300, 250, 125]} step={50} max={350} axis="Number of bottles" catAxis="Block" />,
  'c11-q9': () => <BarG title="Goals scored by four teams" cats={['Falcons', 'Tigers', 'Panthers', 'Dolphins']} values={[6, 9, 12, 4]} step={2} max={14} axis="Number of goals" catAxis="Team" />,
  'c11-q10': () => <BarG horizontal title="Pupils in each CCA" cats={['Robotics', 'Chess', 'Football', 'Art Club']} values={[80, 40, 100, 70]} step={20} max={120} axis="Number of pupils" catAxis="CCA" />,
  'c11-q11': () => <BarG title="Paper cranes folded" cats={['Mon', 'Tue', 'Wed', 'Thu']} values={[20, 35, 15, 25]} step={5} max={40} axis="Number of cranes" catAxis="Day" />,
  'c11-q12': () => <BarG horizontal title="Pages read in a week" cats={['Pei Shan', 'Rizal', 'Kumar', 'Grace']} values={[200, 150, 275, 100]} step={50} max={300} axis="Number of pages" catAxis="Child" />,
  'c11-q13': () => <TableFig title="Postcards collected" rows={[['Name', 'Number of postcards'], ['Jun Kai', '48'], ['Amira', '?'], ['Marcus', '?'], ['Total', '150']]} />,
  'c11-q14': () => <BarG title="Pupils who walked to school" cats={['Mon', 'Tue', 'Wed', 'Thu', 'Fri']} values={[25, 30, 20, 0, 15]} step={5} max={40} axis="Number of pupils" catAxis="Day" />,
  'c11-q15': () => <BarG horizontal title="Curry puffs sold" cats={['Mon', 'Tue', 'Wed', 'Thu']} values={[40, 25, 60, 35]} step={10} max={70} axis="Number of curry puffs" catAxis="Day" />,
  'c11-q16': () => <BarG title="Pupils at sports day" cats={['Red', 'Blue', 'Green', 'Yellow']} values={[12, 16, 10, 14]} values2={[14, 9, 18, 11]} legend={['Boys', 'Girls']} step={2} max={20} axis="Number of pupils" catAxis="House" />,
  'c11-q17': () => <BarG title="Cups of bubble tea sold" cats={['Mon', 'Tue', 'Wed', 'Thu']} values={[45, 30, 0, 60]} step={10} max={70} axis="Number of cups" catAxis="Day" />,
  'c11-q18': () => <BarG title="Plates of food sold on Saturday" cats={['Chicken rice', 'Laksa', 'Mee goreng', 'Nasi lemak']} values={[120, 70, 90, 50]} step={20} max={140} axis="Number of plates" catAxis="Food" />,
  'c11-q19': () => <BarG title="Jackfruits sold at a farm" cats={['Jun', 'Jul', 'Aug', 'Sep']} values={[450, 800, 600, 250]} step={100} max={900} axis="Number of jackfruits" catAxis="Month" />,
  'c11-q20': () => <BarG horizontal title="Sandwiches sold at a canteen" cats={['Mon', 'Tue', 'Wed', 'Thu']} values={[40, 55, 30, 70]} values2={[25, 40, 45, 40]} legend={['Tuna', 'Egg']} step={10} max={80} axis="Number of sandwiches" catAxis="Day" />,
  'c11-q21': () => <BarG title="Beads owned by four boys" cats={['Farid', 'Suresh', 'Kang Wei', 'Rajesh']} values={[35, 20, 45, 15]} step={5} max={50} axis="Number of beads" catAxis="Boy" />,
  // practice papers
  'x1-q5': () => { const poly: Pt[] = [[0, 7], [5, 0], [11, 0], [11, 7]]; return G3({ w: 11, h: 7, polys: [{ pts: poly, fill: W }], ...corners(poly, ['a', 'd', 'c', 'b'], 1) }, 13) },
  'x1-q8': () => clock(3, 20, 10),
  'x1-q9': () => dial(1300, 2000, 200, 50, 'g', String, 14, 4),
  'x1-q14': () => lineGrid(10, 7, [[[1, 5], [5, 3], 'A', 'B']], { marks: [[[4, 6], 'C']], size: 13 }),
  'x1-q15': () => <BarG horizontal title="Books borrowed from the library" cats={['Jia Hui', 'Suresh', 'Devi', 'Arun']} values={[18, 12, 24, 22]} step={4} max={28} axis="Number of books" catAxis="Pupil" />,
  'x1-q16': () => cards([9, 4, 0, 7]),
  'x1-q18': () => row4([beaker(360, 500, 100, 20, 'ml'), beaker(750, 1000, 200, 50, 'ml')], ['Beaker A', 'Beaker B']),
  'x1-q20': () => <BarG title="Pupils who walk to school" cats={['3A', '3B', '3C', '3D']} values={[12, 16, 10, 14]} values2={[8, 8, 14, 10]} legend={['Boys', 'Girls']} step={2} max={18} axis="Number of pupils" catAxis="Class" />,
  'x1-q24': () => fig([[0, 0], [11, 0], [11, 5], [0, 5]], [[[11, 0], [11, 5], '5 cm'], [[11, 5], [0, 5], '11 cm']], 12),
  'x1-q25': () => <div style={{ border: '2px dashed #22263a', borderRadius: '0.8em', background: '#fff7da', padding: '0.7em 1.4em', textAlign: 'center', maxWidth: '22em', margin: '0 auto' }}><p style={{ margin: 0, fontWeight: 800, fontSize: '1.25em', letterSpacing: '0.04em' }}>SPECIAL OFFER</p><p style={{ margin: '0.3em 0' }}>Crackers: $4 per packet</p><p style={{ margin: 0, fontWeight: 700 }}>Buy 3 packets, get 1 packet FREE!</p></div>,
  'x2-q5': () => lineGrid(10, 7, [[[0, 1], [4, 2], 'A', 'B'], [[1, 4], [4, 6], 'C', 'D'], [[6, 5], [7, 1], 'E', 'F'], [[8, 2], [9, 6], 'G', 'H']], { size: 13 }),
  'x2-q9': () => <div style={{ textAlign: 'center' }}>{fig([[5, 0], [12, 0], [12, 9], [0, 9], [0, 4], [5, 4]], [[[5, 0], [12, 0], '7 cm'], [[12, 0], [12, 9], '9 cm'], [[12, 9], [0, 9], '12 cm'], [[5, 0], [5, 4], '4 cm']], 12)}<p style={{ margin: '0.2em 0 0', fontSize: '0.9em' }}>The figure is not drawn to scale.</p></div>,
  'x2-q10': () => G3({ w: 24, h: 7, segs: [{ a: [0, 4.6], b: [24, 4.6] }, ...Array.from({ length: 6 }, (_, i) => ({ a: [1.5 + i * 3.6, 0.9] as Pt, b: [1.5 + i * 3.6, 4.6] as Pt })), { a: [1.5, 4.6], b: [1.5, 6], dash: true }, { a: [15.9, 4.6], b: [15.9, 6], dash: true }, { a: [1.5, 5.6], b: [15.9, 5.6], arrow: true }, { a: [15.9, 5.6], b: [1.5, 5.6], arrow: true }], polys: Array.from({ length: 6 }, (_, i) => ({ pts: ring([1.5 + i * 3.6, 0.6], 0.5, 20), fill: '#fff4cf' })), texts: [{ at: [8.7, 6.6], text: '48 m', bold: true }, { at: [23, 3.2], text: '. . .', bold: true }] }, 16),
  'x2-q15': () => { const poly: Pt[] = [[8, 7], [2, 7], [0, 5], [1, 0], [6, 3]]; return G3({ w: 8, h: 7, polys: [{ pts: poly, fill: W }], ...corners(poly, ['p', 'q', 'r', 's', 't'], 0.7) }, 12) },
  'x2-q16': () => cards([6, 9, 2, 5]),
  'x2-q19': () => G3({ w: 8, h: 7, grid: true, polys: [{ pts: [[1, 2], [3, 2], [4, 1], [5, 2], [7, 2], [7, 3], [6, 4], [5, 4], [5, 6], [3, 6], [3, 4], [2, 4], [1, 3]], fill: SH }] }, 12),
  'x2-q20': () => <BarG title="Drinks sold at a stall" cats={['Mon', 'Tue', 'Wed', 'Thu']} values={[30, 25, 20, 35]} values2={[45, 40, 40, 25]} legend={['Hot drinks', 'Cold drinks']} step={5} max={50} axis="Number of drinks" catAxis="Day" />,
}

export { G3, beaker, boxes, cellShape, clock, coins, colSum, corners, dial, digital, discs, fbar, fig, gridAngles, lineGrid, notes, ring, ruler }
