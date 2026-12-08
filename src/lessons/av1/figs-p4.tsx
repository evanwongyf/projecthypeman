import type { ReactNode } from 'react'
import { Box } from '../p5g'
import { BarG, LineG, Pie, TableFig, rayPt, xingPt, type Pt } from './fig'
import { G, N, SH } from './figs-p5'

/** Diagrams for P4 practice, redrawn with new letters and shapes. Keyed by question id. */

const W = 'none'
const sq = (x: number, y: number, w: number, h: number): Pt[] => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]]
const circ = (c: Pt, r: number) => `M ${c[0] - r} ${c[1]} A ${r} ${r} 0 1 0 ${c[0] + r} ${c[1]} A ${r} ${r} 0 1 0 ${c[0] - r} ${c[1]} Z`
const star = (c: Pt, r: number) => Array.from({ length: 10 }, (_, i) => rayPt(c, 90 + i * 36, i % 2 ? r * 0.42 : r))
const tri = (x: number, y: number, s: number): Pt[] => [[x + s / 2, y], [x + s, y + s * 0.87], [x, y + s * 0.87]]

/** Digit cards in a row. */
const cards = (ds: (number | string)[]) => G({ w: ds.length * 3 - 0.6, h: 3.4, polys: ds.map((_, i) => ({ pts: sq(i * 3, 0, 2.4, 3.4), fill: '#fff' })), texts: ds.map((d, i) => ({ at: [i * 3 + 1.2, 1.9] as Pt, text: String(d), size: 1.8, bold: true, anchor: 'middle' as const })) }, ds.length * 2.6)

/** A number line from 0 to `parts` steps, with labels under some ticks and lettered arrows above others. */
const numLine = (parts: number, labels: [number, string][], arrows: [number, string][], big: number[] = []) => {
  const w = 16, s = w / parts
  return G({
    w, h: 4,
    segs: [{ a: [-0.8, 2], b: [w + 0.8, 2] }, { a: [w + 0.8, 2], b: [-0.8, 2] },
      ...Array.from({ length: parts + 1 }, (_, i) => ({ a: [i * s, big.includes(i) || labels.some(([j]) => j === i) ? 1.4 : 1.65] as Pt, b: [i * s, big.includes(i) || labels.some(([j]) => j === i) ? 2.6 : 2.35] as Pt })),
      ...arrows.map(([i]) => ({ a: [i * s, -0.4] as Pt, b: [i * s, 1.5] as Pt, arrow: true }))],
    texts: [...labels.map(([i, t]) => ({ at: [i * s, 3.8] as Pt, text: t, anchor: 'middle' as const })), ...arrows.map(([i, t]) => ({ at: [i * s, -0.8] as Pt, text: t, bold: true, anchor: 'middle' as const }))],
  }, 18)
}

/** Shapes laid out in rows inside an optional box: each item [kind, shaded]. */
type Shape = ['o' | 't' | 's' | '*', boolean?]
const shapes = (rows: Shape[][], boxed = false, caption?: string) => {
  const cols = Math.max(...rows.map((r) => r.length))
  const paths: { d: string; fill?: string }[] = [], polys: { pts: Pt[]; fill?: string }[] = []
  rows.forEach((row, j) => {
    const off = (cols - row.length) * 1.1
    row.forEach(([k, on], i) => {
      const x = off + i * 2.2 + 0.2, y = j * 2.3 + 0.2, f = on ? SH : '#fff'
      if (k === 'o') paths.push({ d: circ([x + 0.9, y + 0.9], 0.9), fill: f })
      else if (k === 't') polys.push({ pts: tri(x, y + 0.1, 1.9), fill: f })
      else if (k === 's') polys.push({ pts: sq(x + 0.1, y + 0.1, 1.6, 1.6), fill: f })
      else polys.push({ pts: star([x + 0.9, y + 1], 1), fill: f })
    })
  })
  const w = cols * 2.2, h = rows.length * 2.3 + (caption ? 1.4 : 0)
  return G({ w, h, polys: [...(boxed ? [{ pts: sq(-0.5, -0.5, w + 0.6, h + 0.6), fill: W }] : []), ...polys], paths, texts: caption ? [{ at: [w / 2, h - 0.5] as Pt, text: caption, anchor: 'middle' as const }] : [] }, Math.min(18, cols * 1.8))
}
const row = (k: Shape[0], n: number, shaded: number[] = []): Shape[] => Array.from({ length: n }, (_, i) => [k, shaded.includes(i)])

/** A plus-shaped tile figure with arms of length n. */
const plus = (n: number, x0: number): Pt[][] => {
  const c: [number, number][] = [[0, 0]]
  for (let k = 1; k <= n; k++) c.push([k, 0], [-k, 0], [0, k], [0, -k])
  return c.map(([i, j]) => sq(x0 + i, j, 1, 1))
}


/** A protractor centred on c: ticks every 5°, outer numbers from the left, inner from the right; extra rays at the given angles. */
const protractor = (rays: [number, string][], arcs: { from: number; to: number; text: string }[] = [], base: [string, string] = ['', ''], centre = 'B') => {
  const c: Pt = [10, 10], R = 9
  const P = (deg: number, r: number): Pt => [c[0] + r * Math.cos((deg * Math.PI) / 180), c[1] - r * Math.sin((deg * Math.PI) / 180)]
  const segs = [{ a: [-1.5, 10] as Pt, b: [21.5, 10] as Pt }]
  for (let d = 0; d <= 180; d += 5) segs.push({ a: P(d, R), b: P(d, d % 10 ? R - 0.4 : R - 0.8) })
  const texts: { at: Pt; text: string; size: number; anchor: 'middle' }[] = []
  for (let d = 0; d <= 180; d += 10) {
    texts.push({ at: P(d, R - 1.4), text: String(180 - d), size: 0.55, anchor: 'middle' })
    texts.push({ at: P(d, R - 2.6), text: String(d), size: 0.5, anchor: 'middle' })
  }
  const rayEnds = rays.map(([d, n]) => ({ d, n, end: P(d, R + 2.2) }))
  return G({
    w: 20, h: 12,
    paths: [{ d: `M ${c[0] - R} ${c[1]} A ${R} ${R} 0 0 1 ${c[0] + R} ${c[1]} Z`, fill: '#f4f6fb' }, { d: `M ${c[0] - 1.6} ${c[1]} A 1.6 1.6 0 0 1 ${c[0] + 1.6} ${c[1]}`, fill: 'none' }],
    segs: [...segs, ...rayEnds.map((r) => ({ a: c, b: r.end }))],
    arcs: arcs.map((a) => ({ at: c, a: P(a.from, 3), b: P(a.to, 3), text: a.text, r: 2.2 })),
    texts,
    pts: [...rayEnds.filter((r) => r.n).map((r) => ({ at: r.end, name: r.n })), ...(base[0] || rays.some((r) => r[1]) ? [{ at: c, name: centre, dy: 1 }] : []), ...(base[0] ? [{ at: [-1.5, 10] as Pt, name: base[0] }] : []), ...(base[1] ? [{ at: [21.5, 10] as Pt, name: base[1] }] : [])],
  }, 18)
}

/** An eight-point compass with optional places written beside each direction. */
const compass = (places: string[] = []) => {
  const c: Pt = [10, 10], names = ['E', 'NE', 'N', 'NW', 'W', 'SW', 'S', 'SE']
  return G({
    w: 20, h: 20,
    segs: names.map((_, i) => ({ a: c, b: rayPt(c, i * 45, i % 2 ? 4.2 : 6) })),
    texts: names.flatMap((n, i) => [{ at: rayPt(c, i * 45, i % 2 ? 5.4 : 7), text: n, bold: true, size: i % 2 ? 0.9 : 1.2, anchor: 'middle' as const }, ...(places[i] ? [{ at: rayPt(c, i * 45, i % 2 ? 7.4 : 9.1), text: places[i], size: 0.9, anchor: 'middle' as const }] : [])]),
  }, 14)
}
const r4 = (d: number) => (d * Math.PI) / 180
const c9q19 = (() => { const A: Pt = [0, 10], B: Pt = [14, 10], D = rayPt(A, 68, 9); return { A, B, C: xingPt(B, rayPt(B, 65, 1), D, rayPt(D, -1, 1)), D } })()
const c9q21 = (() => { const B: Pt = [16, 0]; return { A: [0, 0] as Pt, B, C: [16, 16] as Pt, D: [0, 16] as Pt, E: [0, 16 * Math.tan(r4(33))] as Pt, F: rayPt(B, 246, 16) } })()
const c9q22 = (() => { const C: Pt = [12, 9], E = rayPt(C, 118, 7), G2 = rayPt(C, 28, 7), F: Pt = [E[0] + G2[0] - C[0], E[1] + G2[1] - C[1]]; return { A: [0, 0] as Pt, B: [12, 0] as Pt, C, D: [0, 9] as Pt, E, F, G: G2, H: xingPt(C, rayPt(C, 53, 1), F, G2) } })()
const c9q9 = (() => { const S: Pt = [4, 14], T = rayPt(S, 28, 9), V = rayPt(S, 118, 4); return { P: [4, 6] as Pt, Q: [18, 6] as Pt, R: [18, 14] as Pt, S, T, V, U: [T[0] + V[0] - S[0], T[1] + V[1] - S[1]] as Pt } })()

/** Dots on a square grid: c columns, r rows, points [x, y, name]. Segments join named points. */
const gridPts = (c: number, r: number, ptsList: [number, number, string][], joins: [string, string][] = []) => {
  const at = Object.fromEntries(ptsList.map(([x, y, n]) => [n, [x, y] as Pt]))
  return G({ w: c, h: r, grid: true, segs: joins.map(([a, b]) => ({ a: at[a], b: at[b] })), pts: ptsList.map(([x, y, n]) => ({ at: [x, y] as Pt, name: n, dot: true })) }, Math.max(c, r) * 2.2)
}
const c10q18 = (() => { const C: Pt = [12, 7], E = rayPt(C, 50, 7), G2 = rayPt(C, -40, 7), F: Pt = [E[0] + G2[0] - C[0], E[1] + G2[1] - C[1]]; return { A: [0, 0] as Pt, B: [12, 0] as Pt, C, D: [0, 7] as Pt, E, F, G: G2, H: xingPt(C, rayPt(C, -12, 1), F, G2) } })()
const c10q19 = (() => { const A: Pt = [0, 0], E: Pt = [16, 16 * Math.tan(r4(35))], B2 = rayPt(A, -70, 16); return { A, E, B2 } })()

/** A square grid with shaded cells [col, row], dashed lines, an optional outline path and labels. */
const symGrid = (c: number, r: number, cells: [number, number][], o: { lines?: [Pt, Pt][]; path?: Pt[]; labels?: { at: Pt; name: string }[]; size?: number } = {}) =>
  G({ w: c, h: r, polys: [...Array.from({ length: c * r }, (_, k) => ({ pts: sq(k % c, Math.floor(k / c), 1, 1), fill: cells.some(([x, y]) => x === k % c && y === Math.floor(k / c)) ? SH : '#fff', stroke: '#9aa3b5' })), ...(o.path ? [{ pts: o.path, fill: W, open: true }] : [])], segs: (o.lines ?? []).map(([a, b]) => ({ a, b, dash: true })), pts: o.labels }, o.size ?? Math.max(c, r) * 1.7)
const row4 = (figs: ReactNode[], names = ['(1)', '(2)', '(3)', '(4)']) => <div style={{ display: 'flex', gap: '1.6em', justifyContent: 'center', alignItems: 'flex-end', flexWrap: 'wrap' }}>{figs.map((f, i) => <div key={i} style={{ textAlign: 'center' }}>{f}<p style={{ margin: '0.2em 0 0', fontWeight: 700 }}>{names[i]}</p></div>)}</div>
const shape = (spec: Parameters<typeof G>[0]) => G(spec, 5)

/** Text size that comes out about `u` figure units tall, whatever the figure's size. */
const fsz = (w: number, h: number, u = 0.5) => u / (0.78 * (Math.max(w, h) / 16) * 1.25)
/** A net of squares [col, row]; names go in the squares, dashed squares carry a label. */
const net = (cells: [number, number][], o: { names?: string[]; dashed?: [number, number, string][]; shade?: boolean; size?: number } = {}) => {
  const all = [...cells, ...(o.dashed ?? []).map(([x, y]) => [x, y] as [number, number])]
  const w = Math.max(...all.map((p) => p[0])) + 1, h = Math.max(...all.map((p) => p[1])) + 1, s = fsz(w, h)
  return G({
    w, h,
    polys: [...cells.map(([x, y]) => ({ pts: sq(x, y, 1, 1), fill: o.shade ? SH : '#fff' })), ...(o.dashed ?? []).map(([x, y]) => ({ pts: sq(x, y, 1, 1), fill: '#fff', dash: true }))],
    texts: [...(o.names ?? []).map((n, i) => ({ at: [cells[i][0] + 0.5, cells[i][1] + 0.5] as Pt, text: n, size: s, anchor: 'middle' as const, bold: true })), ...(o.dashed ?? []).map(([x, y, n]) => ({ at: [x + 0.5, y + 0.5] as Pt, text: n, size: s, anchor: 'middle' as const, bold: true }))],
  }, o.size ?? w * 1.9)
}
/** The far corner of an equilateral triangle on side a→b, outside a polygon listed clockwise on screen. */
const tipOut = (a: Pt, b: Pt, k = 0.866): Pt => { const dx = b[0] - a[0], dy = b[1] - a[1]; return [(a[0] + b[0]) / 2 + dy * k, (a[1] + b[1]) / 2 - dx * k] }
/** A spec made of plain outlined shapes, fitted to a box from (0,0). */
const outl = (shapes: Pt[][], size: number, extra: Partial<Parameters<typeof G>[0]> = {}) => {
  const xs = shapes.flat().map((p) => p[0]), ys = shapes.flat().map((p) => p[1]), x0 = Math.min(...xs), y0 = Math.min(...ys)
  const mv = (p: Pt): Pt => [p[0] - x0, p[1] - y0]
  return G({ w: Math.max(...xs) - x0, h: Math.max(...ys) - y0, polys: shapes.map((s) => ({ pts: s.map(mv), fill: '#fff' })), ...extra }, size)
}
/** A triangular-prism net: 3 upright rectangles with triangles on chosen sides ['t'|'b', rect index]. */
const prismNet = (tris: ['t' | 'b', number][], n = 3, extraRight = 0, size?: number) => {
  const rects = Array.from({ length: n + extraRight }, (_, i) => sq(i, 0, 1, 1.6))
  const t = tris.map(([s, i]) => (s === 't' ? [[i, 0], [i + 1, 0], tipOut([i, 0], [i + 1, 0])] : [[i + 1, 1.6], [i, 1.6], tipOut([i + 1, 1.6], [i, 1.6])]) as Pt[])
  return outl([...rects, ...t], size ?? (n + extraRight) * 1.9)
}
const prismNet0 = (tris: ['t' | 'b', number][]) => [...Array.from({ length: 3 }, (_, i) => sq(i, 0, 1, 1.6)), ...tris.map(([s, i]) => (s === 't' ? [[i, 0], [i + 1, 0], tipOut([i, 0], [i + 1, 0])] : [[i + 1, 1.6], [i, 1.6], tipOut([i + 1, 1.6], [i, 1.6])]) as Pt[])]
/** A square with triangles on chosen sides (0 top, 1 right, 2 bottom, 3 left), plus extra triangles on the outer sides of others. */
const pyrNet = (sides: number[], more: [number, 0 | 1][] = [], size = 4.6) => {
  const c: Pt[] = [[0, 0], [1, 0], [1, 1], [0, 1]]
  const tris = new Map<number, Pt[]>(sides.map((s) => [s, [c[s], c[(s + 1) % 4], tipOut(c[s], c[(s + 1) % 4])]]))
  const extra = more.map(([s, which]) => { const [a, b, p] = tris.get(s)!; return which ? [p, b, tipOut(p, b)] : [a, p, tipOut(a, p)] })
  return outl([c, ...tris.values(), ...extra], size)
}
/** Points along an ellipse, angles in degrees, 0 to 180 is the front (lower) half. */
const ell = (cx: number, cy: number, rx: number, ry: number, a0: number, a1: number, n = 28): Pt[] => Array.from({ length: n + 1 }, (_, i) => { const a = r4(a0 + ((a1 - a0) * i) / n); return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)] })
const solid = (parts: { pts: Pt[]; dash?: boolean; closed?: boolean }[], w: number, h: number, size: number) => G({ w, h, polys: parts.map((p) => ({ pts: p.pts, fill: p.closed ? '#fff' : W, open: !p.closed, dash: p.dash })) }, size)
const cone = (size = 4) => solid([{ pts: [[0, 4], [1.3, 0], [2.6, 4]] }, { pts: ell(1.3, 4, 1.3, 0.4, 0, 180) }, { pts: ell(1.3, 4, 1.3, 0.4, 180, 360), dash: true }], 2.6, 4.4, size)
const cylinder = (size = 4) => solid([{ pts: ell(1.4, 0.45, 1.4, 0.45, 0, 360), closed: true }, { pts: [[0, 0.45], [0, 3.6]] }, { pts: [[2.8, 0.45], [2.8, 3.6]] }, { pts: ell(1.4, 3.6, 1.4, 0.45, 0, 180) }, { pts: ell(1.4, 3.6, 1.4, 0.45, 180, 360), dash: true }], 2.8, 4.05, size)
const triPrism = (size = 4.6) => { const a: Pt = [0, 4], b: Pt = [2.2, 4], c: Pt = [0.9, 1.4], d: Pt = [1.8, -1.1], A = [a[0] + d[0], a[1] + d[1]] as Pt, B = [b[0] + d[0], b[1] + d[1]] as Pt, C = [c[0] + d[0], c[1] + d[1]] as Pt
  return solid([{ pts: [a, b, c, a] }, { pts: [c, C, B, b] }, { pts: [a, A], dash: true }, { pts: [A, B], dash: true }, { pts: [A, C], dash: true }], 4, 4, size) }
const sqPyr = (size = 4.6) => { const p: Pt[] = [[0, 4.4], [3, 4.4], [4.2, 3.4], [1.2, 3.4]], t: Pt = [2.1, 0.3]
  return solid([{ pts: [p[0], p[1], p[2]] }, { pts: [p[0], t, p[1]] }, { pts: [t, p[2]] }, { pts: [p[2], p[3], p[0]], dash: true }, { pts: [t, p[3]], dash: true }], 4.2, 4.4, size) }
const longBox = (size = 6) => { const d: Pt = [1, -0.8], f: Pt[] = [[0, 0.8], [5, 0.8], [5, 2.6], [0, 2.6]], m = (p: Pt): Pt => [p[0] + d[0], p[1] + d[1]]
  return solid([{ pts: [...f, f[0]] }, { pts: [f[0], m(f[0]), m(f[1]), m(f[2]), f[2]] }, { pts: [f[1], m(f[1])] }, { pts: [f[3], m(f[3]), m(f[2])], dash: true }, { pts: [m(f[0]), m(f[3])], dash: true }], 6, 2.6, size) }
/** Isometric dot paper: columns 0.866 apart, odd columns shifted half a unit. */
const isoDots = (cols: number, rows: number) => Array.from({ length: cols * rows }, (_, k) => { const i = k % cols, j = Math.floor(k / cols); return [i * 0.866, j + (i % 2 ? 0.5 : 0)] as Pt }).filter((p) => p[1] <= rows - 0.5)
const isoPaper = (lines: Pt[][] = []) => G({ w: 6.06, h: 6.5, polys: lines.map((l) => ({ pts: l, fill: W, open: true })), pts: isoDots(8, 7).map((at) => ({ at, name: '', dot: true })) }, 8)
const u = (p: Pt, a: number, b: number, c: number): Pt => [p[0] + 0.866 * (a - b), p[1] - 0.5 * (a + b) - c]

export const FIGS: Record<string, () => ReactNode> = {
  // chapter 1
  'c1-q16': () => cards([9, 5, 0, 7, 2]),
  'c1-q21': () => G({ w: 21, h: 9, polys: [...plus(1, 1.5), ...plus(2, 7.5), ...plus(3, 16.5)].map((pts) => ({ pts: pts.map(([x, y]) => [x, y + 3.5] as Pt), fill: SH })), texts: [{ at: [2, 8.8], text: 'Figure 1', anchor: 'middle' }, { at: [8, 8.8], text: 'Figure 2', anchor: 'middle' }, { at: [17, 8.8], text: 'Figure 3', anchor: 'middle' }] }, 18),
  'c1-q22': () => G({ w: 20.6, h: 2.2, paths: Array.from({ length: 9 }, (_, i) => ({ d: circ([i * 2.3 + 1.1, 1.1], 0.9), fill: '#fff' })), texts: 'RRBYYYRRB'.split('').map((t, i) => ({ at: [i * 2.3 + 1.1, 1.05] as Pt, text: t, bold: true, anchor: 'middle' as const })) }, 18),
  'c1-q23': () => cards([5, 1, 8, 3, 6]),
  // chapter 2
  'c2-q17': () => <TableFig rows={[['Statement', 'True', 'False', 'Not possible to tell'], ['(i)', '', '', ''], ['(ii)', '', '', ''], ['(iii)', '', '', '']]} />,
  // chapter 3
  'c3-q22': () => <TableFig title="Bird park tickets" rows={[['Ticket', 'Price'], ['Adult', '$42'], ['Child', '$25'], ['Family Package (2 adults and 2 children)', '$120']]} />,
  // chapter 4
  'c4-q4': () => numLine(10, [[0, '2'], [5, '3'], [10, '4']], [[7, 'A']]),
  'c4-q5': () => G({ w: 15, h: 10, polys: [0, 1, 2].flatMap((i) => [0, 1].flatMap((j) => { const x = i * 5, y = j * 5, on = [[0, 0, 1], [1, 0, 0], [1, 1, 1], [2, 0, 0], [2, 1, 1]].filter(([a, b]) => a === i && b === j).map(([, , c]) => c); return [{ pts: [[x, y], [x + 5, y], [x, y + 5]] as Pt[], fill: on.includes(0) ? SH : '#fff' }, { pts: [[x + 5, y], [x + 5, y + 5], [x, y + 5]] as Pt[], fill: on.includes(1) ? SH : '#fff' }] })) }, 12),
  'c4-q18': () => numLine(8, [[0, '1'], [4, '2'], [8, '3']], [[7, 'B']]),
  // chapter 5
  'c5-q1': () => shapes([row('s', 8), row('t', 5)], true, 'shapes'),
  'c5-q7': () => shapes([row('t', 10, [0, 2, 3, 5, 7, 8]), row('t', 10)]),
  'c5-q9': () => shapes([row('*', 5, [1, 3]), row('*', 5, [0, 2, 4]), row('*', 5, [2])]),
  'c5-q12': () => <TableFig title="Favourite drinks" rows={[['Drink', 'Number of pupils'], ['Milo', '30'], ['Bandung', '?'], ['Soya bean milk', '18'], ['Lime juice', '15']]} />,
  // chapter 6
  'c6-q8': () => numLine(10, [[0, '3.2'], [10, '3.3']], [[7, 'P']]),
  'c6-q13': () => numLine(20, [[0, '6.4'], [10, '6.5'], [20, '6.6']], [[7, 'A'], [18, 'B']]),
  'c6-q24': () => numLine(5, [[0, '0.3'], [5, '0.4']], [[2, 'M'], [4, 'N']]),
  // chapter 8
  'c8-q4': () => G({ w: 16, h: 8.7, polys: [{ pts: sq(0, 0, 16, 8.7), fill: W }], texts: [{ at: [8, 4.4], text: 'Perimeter = 34 cm', anchor: 'middle' }], dims: [{ a: [16, 8.7], b: [0, 8.7], text: '11 cm', off: 1 }, { a: [16, 0], b: [16, 8.7], text: '?', off: 1 }] }, 16),
  'c8-q5': () => G({ w: 15, h: 13, polys: [{ pts: sq(8, 0, 7, 7), fill: W }, { pts: sq(0, 7, 15, 6), fill: W }], dims: [{ a: [8, 0], b: [15, 0], text: '7 cm', off: 1 }, { a: [15, 7], b: [15, 13], text: '6 cm', off: 1 }, { a: [15, 13], b: [0, 13], text: '15 cm', off: 1 }] }, 15),
  'c8-q6': () => G({ w: 15, h: 5, polys: [{ pts: sq(0, 0, 15, 5), fill: W }], segs: [{ a: [5, 0], b: [5, 5], dash: true }, { a: [10, 0], b: [10, 5], dash: true }], dims: [{ a: [15, 5], b: [0, 5], text: '?', off: 1 }] }, 15),
  'c8-q7': () => G({ w: 14, h: 16, polys: [{ pts: sq(0, 0, 5, 16), fill: W }, { pts: sq(5, 7, 9, 9), fill: W }], texts: [{ at: [2.5, 8], text: 'B', anchor: 'middle' }, { at: [9.5, 11.5], text: 'A', anchor: 'middle' }], dims: [{ a: [5, 0], b: [5, 7], text: '7 cm', off: 1 }, { a: [5, 16], b: [0, 16], text: '5 cm', off: 1 }, { a: [14, 16], b: [5, 16], text: '9 cm', off: 1 }] }, 13),
  'c8-q8': () => G({ w: 16, h: 8, polys: [4, 8, 12].map((x) => ({ pts: sq(x, 0, 4, 4), fill: W })).concat([0, 4, 8].map((x) => ({ pts: sq(x, 4, 4, 4), fill: W }))) }, 12),
  'c8-q10': () => G({ w: 17, h: 9, polys: [{ pts: [[0, 0], [17, 0], [17, 9], [10, 9], [10, 6], [4, 6], [4, 9], [0, 9]], fill: W }], dims: [{ a: [0, 0], b: [17, 0], text: '17 cm', off: 1 }, { a: [17, 0], b: [17, 9], text: '9 cm', off: 1 }, { a: [4, 6], b: [10, 6], text: '6 cm', off: -1 }, { a: [10, 6], b: [10, 9], text: '3 cm', off: -1 }] }, 16),
  'c8-q11': () => G({ w: 9, h: 14, polys: [{ pts: sq(4, 0, 5, 9), fill: W }, { pts: sq(0, 9, 9, 5), fill: W }], dims: [{ a: [4, 0], b: [9, 0], text: '5 cm', off: 1 }, { a: [9, 14], b: [0, 14], text: '?', off: 1 }] }, 11),
  'c8-q12': () => G({ w: 30, h: 12, polys: [{ pts: sq(0, 0, 12, 12), fill: W }, { pts: sq(15, 3, 15, 9), fill: W }], texts: [{ at: [6, 6], text: 'X', anchor: 'middle', bold: true }, { at: [22.5, 7.5], text: 'Y', anchor: 'middle', bold: true }], dims: [{ a: [30, 12], b: [15, 12], text: '15 cm', off: 1 }, { a: [30, 3], b: [30, 12], text: '9 cm', off: 1 }] }, 16),
  'c8-q15': () => G({ w: 24, h: 10, polys: [{ pts: sq(0, 0, 8, 8), fill: W }, { pts: sq(10, 4, 8, 4), fill: W }, { pts: sq(20, 4, 4, 4), fill: W }], segs: [{ a: [0, 4], b: [8, 4], dash: true }, { a: [14, 4], b: [14, 8], dash: true }], texts: [{ at: [4, 9.6], text: 'Figure 1', anchor: 'middle' }, { at: [14, 9.6], text: 'Figure 2', anchor: 'middle' }, { at: [22, 9.6], text: 'Figure 3', anchor: 'middle' }] }, 16),
  'c8-q16': () => G({ w: 10, h: 7, grid: true, segs: [{ a: [2, 5], b: [8, 5] }], pts: [{ at: [2, 5], name: 'D', dot: true, dy: 0.8 }, { at: [8, 5], name: 'E', dot: true, dy: 0.8 }] }, 12),
  'c8-q17': () => G({ w: 18, h: 14, polys: [{ pts: [[0, 0], [18, 0], [18, 4], [12, 4], [12, 14], [6, 14], [6, 4], [0, 4]], fill: W }], dims: [{ a: [0, 0], b: [18, 0], text: '18 cm', off: 1 }, { a: [18, 0], b: [18, 4], text: '4 cm', off: 1 }, { a: [12, 4], b: [12, 14], text: '10 cm', off: 1 }, { a: [12, 14], b: [6, 14], text: '6 cm', off: 1 }] }, 15),
  'c8-q18': () => G({ w: 22, h: 17, polys: [{ pts: sq(0, 0, 22, 17), fill: SH }, { pts: sq(3, 3, 16, 11), fill: '#fff' }], texts: [{ at: [10, 10], text: 'photograph', anchor: 'middle' }], dims: [{ a: [3, 3], b: [19, 3], text: '16 cm', off: -1 }, { a: [19, 3], b: [19, 14], text: '11 cm', off: -1 }, { a: [5, 0], b: [5, 3], text: '3 cm', off: 1 }] }, 16),
  'c8-q19': () => G({ w: 15, h: 20, polys: [{ pts: sq(0, 0, 5, 15), fill: W }, { pts: sq(5, 0, 5, 15), fill: W }, { pts: sq(10, 0, 5, 15), fill: W }, { pts: sq(0, 15, 15, 5), fill: W }], pts: [{ at: [0, 0], name: 'W' }, { at: [15, 0], name: 'X' }, { at: [15, 20], name: 'Y' }, { at: [0, 20], name: 'Z' }], dims: [{ a: [0, 20], b: [0, 0], text: '?', off: 1 }] }, 12),
  'c8-q20': () => G({ w: 20, h: 13, polys: [{ pts: [[0, 0], [16, 0], [16, 4], [20, 4], [20, 13], [10, 13], [10, 10], [7, 10], [7, 13], [0, 13]], fill: SH }], segs: [{ a: [16, 0], b: [20, 0], dash: true }, { a: [20, 0], b: [20, 4], dash: true }, { a: [7, 13], b: [10, 13], dash: true }], dims: [{ a: [16, 4], b: [20, 4], text: '4 cm', off: -1 }, { a: [7, 10], b: [10, 10], text: '3 cm', off: -1 }, { a: [0, 13], b: [0, 0], text: '13 cm', off: 1 }, { a: [20, 13], b: [0, 13], text: '20 cm', off: 1.6 }] }, 16),
  'c8-q21': () => G({ w: 14, h: 14, polys: [{ pts: sq(10, 0, 4, 10), fill: W }, { pts: sq(0, 0, 10, 4), fill: W }, { pts: sq(0, 4, 4, 10), fill: W }, { pts: sq(4, 10, 10, 4), fill: W }, { pts: sq(4, 4, 6, 6), fill: '#c9ccd4' }], dims: [{ a: [4, 4], b: [10, 4], text: '6 cm', off: -1.2 }, { a: [14, 14], b: [4, 14], text: '10 cm', off: 1 }] }, 14),
  // chapter 9
  'c9-q1': () => N({ P: { E: [0, 9], F: [9, 9], G: [16, 9], H: [13, 1] }, segs: ['EG', 'FH'], arcs: [['EFH', ' ', 1.4]] }),
  'c9-q2': () => N({ P: { A: [0, 12], B: [16, 12], C: [13, 0], D: [4, 6] }, polys: ['ABCD'], arcs: [['DAB', 'a'], ['ABC', 'b'], ['BCD', 'c'], ['CDA', 'd', 1.3]], hide: ['A', 'B', 'C', 'D'] }),
  'c9-q3': () => N({ P: { A: [16, 12], B: [0, 12], C: [3, 0], D: [12, 6] }, polys: ['ABCD'], arcs: [['DAB', ' '], ['BCD', ' '], ['CDA', ' ', 1.3]], hide: ['A', 'B', 'C', 'D'] }),
  'c9-q4': () => N({ P: { J: [2, 3], K: [2, 13], L: [11, 13], M: [16, 8], N: [14, 1], O: [7, 0] }, polys: ['JKLMNO'] }),
  'c9-q5': () => protractor([[142, '']], [{ from: 142, to: 180, text: 'a' }]),
  'c9-q6': () => N({ P: { K: [0, 0], J: [16, 0], M: [16, 16], L: [0, 16], P: [16, 16 * Math.tan(r4(23))], Q: [16 * Math.tan(r4(31)), 16] }, polys: ['JKLM'], segs: ['KP', 'KQ'], rights: ['KJM', 'JML', 'MLK'], arcs: [['JKP', '23°', 4], ['PKQ', 'v', 3], ['QKL', '31°', 4]], hide: ['P', 'Q'] }),
  'c9-q7': () => N({ P: { C: [0, 10], B: [0, 0], A: [16, 0], D: [16, 10], P: [10 * Math.tan(r4(23)), 0], Q: [16, 10 - 16 * Math.tan(r4(23))] }, polys: ['ABCD'], segs: ['CP', 'CQ'], rights: ['DAB', 'ABC', 'CDA'], arcs: [['BCP', 'x', 3.4], ['PCQ', '44°', 4.6], ['QCD', 'y', 5.6]], hide: ['P', 'Q'] }),
  'c9-q8': () => N({ P: { A: [0, 9], O: [8, 9], D: [16, 9], B: rayPt([8, 9], 115, 8), C: rayPt([8, 9], 60, 8) }, segs: ['AD', 'OB', 'OC'] }),
  'c9-q9': () => N({ P: c9q9, polys: ['PQRS', 'STUV'], rights: ['SPQ', 'PQR', 'QRS', 'TUV', 'UVS', 'STU'], arcs: [['PST', '62°', 2.6], ['RSV', '?', 1.4]] }),
  'c9-q10': () => compass(['Library', 'Park', 'MRT station', 'Bus stop', 'School', 'Pool', 'Market', 'Clinic']),
  'c9-q11': () => N({ P: { O: [16, 9], A: [0, 9], B: rayPt([16, 9], 143, 14) }, segs: ['OA', 'OB'], arcs: [['AOB', 'x', 3]], hide: ['O', 'A', 'B'] }),
  'c9-q12': () => N({ P: { O: [6, 10], A: [16, 10], B: rayPt([6, 10], 128, 10) }, segs: ['OA', 'OB'], arcs: [['AOB', 'y', 1.6]], hide: ['O', 'A', 'B'] }),
  'c9-q13': () => G({ w: 16, h: 9, polys: [{ pts: sq(0, 0, 16, 9), fill: W }], segs: [{ a: [2, 7], b: [10, 7] }], pts: [{ at: [2, 7], name: 'D', dot: true }, { at: [10, 7], name: 'E', dot: true }] }, 14),
  'c9-q14': () => N({ P: { O: [8, 10], A: [0, 10], B: [16, 10], W: rayPt([8, 10], 128, 7), X: rayPt([8, 10], 100, 8), Y: rayPt([8, 10], 40, 7) }, segs: ['AB', 'OW', 'OX', 'OY'], arcs: [['AOW', 's', 2], ['WOX', 'q', 2.6], ['XOY', 'r', 2], ['YOB', 'p', 2]], hide: ['A', 'B', 'W', 'X', 'Y'] }),
  'c9-q15': () => N({ P: { K: [0, 9], L: [12, 9], N: rayPt([0, 9], 62, 9), M: [rayPt([0, 9], 62, 9)[0] + 12, rayPt([0, 9], 62, 9)[1]] }, polys: ['KLMN'], arrows: [['KL'], ['NM'], ['KN', 2], ['LM', 2]] }),
  'c9-q16': () => N({ P: { Q: [0, 0], P: [20, 0], S: [20, 10], R: [0, 10], T: [10 * Math.tan(r4(58)), 10] }, polys: ['PQRS'], segs: ['QT'], rights: ['QPS', 'PSR', 'SRQ'], arcs: [['TQR', '58°', 2.4], ['PQT', '?', 2.4]] }),
  'c9-q17': () => N({ P: { A: [0, 0], B: [16, 0], C: [16, 16], D: [0, 16], E: [16, 16 * Math.tan(r4(16))], F: [16 / Math.tan(r4(58)), 16] }, polys: ['ABCD'], segs: ['AE', 'AF'], rights: ['ABC', 'BCD', 'CDA'], arcs: [['BAE', 'a', 5], ['EAF', '42°', 3.2], ['FAD', 'b', 2.4]] }),
  'c9-q18': () => protractor([[25, 'D'], [70, 'E'], [140, 'F']], [], ['C', 'A']),
  'c9-q19': () => N({ P: c9q19, polys: ['ABCD'], flip: true }),
  'c9-q20': () => { const C: Pt = [22, 8]; return N({ P: { A: [0, 0], B: [22, 0], C, D: [0, 8], E: [22 - 8 / Math.tan(r4(26)), 0], F: rayPt(C, 58, 8) }, polys: ['ABCD'], segs: ['CE', 'CF'], rights: ['DAB', 'ABC', 'CDA'], arcs: [['ECD', '26°', 3.6], ['BCE', 'x', 2], ['BCF', 'y', 2.6]] }) },
  'c9-q21': () => N({ P: c9q21, polys: ['EBCD'], shade: ['EBF'], segs: ['BF', 'FE'], dashed: ['EA', 'AB'], rights: ['BCD', 'CDE'], arcs: [['FBC', '24°', 3]] }),
  'c9-q22': () => N({ P: c9q22, polys: ['ABCD', 'CEFG'], segs: ['CH'], rights: ['DAB', 'ABC', 'CDA', 'CEF', 'EFG', 'FGC'], arcs: [['DCE', '62°', 2.2], ['GCH', '25°', 3], ['HCB', 'y', 2]] }),
  'c9-q23': () => compass(),
  // chapter 10
  'c10-q1': () => <TableFig rows={[['Property', 'P', 'Q', 'R', 'S'], ['Has 4 equal sides', 'Yes', 'No', 'Yes', 'No'], ['Has 2 pairs of parallel sides', 'Yes', 'Yes', 'Yes', 'Yes'], ['Has 4 right angles', 'No', 'Yes', 'Yes', 'No']]} />,
  'c10-q2': () => N({ P: { A: [16, 0], B: [0, 0], C: [0, 8], D: [16, 8], E: [16 - 8 * Math.tan(r4(52)), 8] }, polys: ['ABCD'], segs: ['AE'], rights: ['ABC', 'BCD', 'CDA'], arcs: [['DAE', '52°', 2.4], ['BAE', '?', 2.4]] }),
  'c10-q3': () => G({ w: 10, h: 11, polys: [{ pts: sq(0, 5, 6, 6), fill: W }, { pts: sq(6, 0, 4, 11), fill: W }], texts: [{ at: [3, 8], text: 'P', anchor: 'middle', bold: true }, { at: [8, 5.5], text: 'Q', anchor: 'middle', bold: true }], dims: [{ a: [6, 11], b: [0, 11], text: '6 cm', off: 1 }, { a: [10, 11], b: [6, 11], text: '4 cm', off: 1 }, { a: [6, 5], b: [6, 0], text: '5 cm', off: 1 }] }, 14),
  'c10-q4': () => N({ P: { P: [16, 0], Q: [16, 16], R: [0, 16], S: [0, 0], X: [16 - 16 * Math.tan(r4(23)), 0], Y: [0, 16 - 16 * Math.tan(r4(31))] }, polys: ['PQRS'], segs: ['QX', 'QY'], rights: ['QRS', 'RSP', 'SPQ'], arcs: [['PQX', '23°', 4], ['XQY', 'v', 3], ['YQR', '31°', 4]], hide: ['X', 'Y'] }),
  'c10-q5': () => gridPts(7, 7, [[6, 4, 'A'], [3, 5, 'B'], [2, 2, 'C'], [6, 1, 'W'], [5, 1, 'X'], [5, 2, 'Y'], [6, 2, 'Z']], [['A', 'B'], ['B', 'C']]),
  'c10-q6': () => G({ w: 25, h: 10, polys: [{ pts: sq(0, 0, 20, 10), fill: W }, { pts: sq(20, 0, 5, 5), fill: W }, { pts: sq(20, 5, 5, 5), fill: W }], dims: [{ a: [25, 0], b: [25, 5], text: '5 cm', off: 1 }, { a: [20, 10], b: [0, 10], text: '?', off: 1 }] }, 15),
  'c10-q7': () => N({ P: { D: [20, 10], C: [0, 10], B: [0, 0], A: [20, 0], E: [20 - 10 / Math.tan(r4(50)), 0], F: [0, 10 - 20 * Math.tan(r4(20))] }, polys: ['ABCD'], segs: ['DE', 'DF'], rights: ['DAB', 'ABC', 'BCD'], arcs: [['ADE', 'x', 2.6], ['EDF', '30°', 3.6], ['FDC', 'y', 5]] }),
  'c10-q9': () => N({ P: { W: [0, 0], X: [16, 0], Y: [16, 9], Z: [0, 9] }, polys: ['WXYZ'], rights: ['ZWX', 'WXY', 'XYZ', 'YZW'] }),
  'c10-q10': () => N({ P: { A: [0, 0], B: [6, 0], C: [12, 0], D: [18, 0], E: [18, 6], F: [12, 6], G: [6, 6], H: [0, 6] }, polys: ['ADEH'], segs: ['BG', 'CF'] }),
  'c10-q11': () => N({ P: { C: [0, 10], D: [20, 10], A: [20, 0], B: [0, 0], E: [10 / Math.tan(r4(44)), 0], F: [20, 10 - 20 * Math.tan(r4(22))] }, polys: ['ABCD'], segs: ['CE', 'CF'], rights: ['DAB', 'ABC', 'CDA'], arcs: [['BCE', '46°', 2.4], ['ECF', 'x', 3.6], ['FCD', 'y', 5]] }),
  'c10-q12': () => gridPts(8, 9, [[1, 7, 'A'], [4, 8, 'B'], [6, 2, 'C']], [['A', 'B'], ['B', 'C']]),
  'c10-q13': () => G({ w: 21, h: 8, polys: [{ pts: sq(0, 0, 8, 8), fill: W }, { pts: sq(8, 0, 9, 8), fill: W }, { pts: sq(17, 4, 4, 4), fill: W }], texts: [{ at: [4, 4], text: 'P', anchor: 'middle', bold: true }, { at: [12.5, 4], text: 'Q', anchor: 'middle', bold: true }, { at: [19, 6], text: 'R', anchor: 'middle', bold: true }] }, 16),
  'c10-q14': () => gridPts(9, 9, [[3, 8, 'A'], [5, 7, 'B']], [['A', 'B']]),
  'c10-q15': () => G({ w: 15, h: 11, polys: [{ pts: [[15, 0], [15, 11], [0, 11], [0, 7], [9, 7], [9, 0]], fill: W }], dims: [{ a: [9, 0], b: [15, 0], text: '6 cm', off: 1 }, { a: [15, 0], b: [15, 11], text: '11 cm', off: 1 }, { a: [15, 11], b: [0, 11], text: '15 cm', off: 1 }, { a: [0, 11], b: [0, 7], text: '4 cm', off: 1 }, { a: [0, 7], b: [9, 7], text: 'p', off: 1 }, { a: [9, 7], b: [9, 0], text: 'q', off: 1 }] }, 16),
  'c10-q16': () => N({ P: { S: [0, 0], T: [14, 0], U: [14, 14], V: [0, 14], A: [5, 0], B: [5, 14], C: [0, 5], D: [14, 5] }, polys: ['STUV'], segs: ['AB', 'CD'], hide: ['A', 'B', 'C', 'D'] }),
  'c10-q17': () => N({ P: { D: [20, 10], A: [20, 0], B: [0, 0], C: [0, 10], E: [20 - 10 / Math.tan(r4(50)), 0], F: [0, 10 - 20 * Math.tan(r4(20))] }, polys: ['ABCD'], segs: ['DE', 'DF'], rights: ['DAB', 'ABC', 'BCD'], arcs: [['ADE', '40°', 2.6], ['FDC', '20°', 5]] }),
  'c10-q18': () => N({ P: c10q18, polys: ['ABCD', 'CEFG'], segs: ['CH'], rights: ['DAB', 'ABC', 'CDA', 'CEF', 'EFG', 'FGC'], arcs: [['DCE', 'x', 1.2], ['BCE', '40°', 2.4], ['ECH', 'y', 3], ['HCG', '28°', 3.4]] }),
  'c10-q19': () => { const q = c10q19; return G({ w: 16, h: 16, polys: [{ pts: [q.A, q.B2, q.E, [16, 16], [0, 16]], fill: W }, { pts: [q.A, q.B2, q.E], fill: SH }], segs: [{ a: q.A, b: [16, 0], dash: true }, { a: [16, 0], b: q.E, dash: true }], arcs: [{ at: q.A, a: [0, 16], b: q.B2, text: '20°', r: 3.4 }], rights: [{ at: [16, 16], a: q.E, b: [0, 16] }, { at: [0, 16], a: [16, 16], b: q.A }], pts: [{ at: q.A, name: 'A' }, { at: [16, 0], name: 'B' }, { at: [16, 16], name: 'C' }, { at: [0, 16], name: 'D' }, { at: q.E, name: 'E' }, { at: q.B2, name: 'B′' }] }, 15) },
  'c10-q20': () => N({ P: { A: [20, 0], B: [0, 0], C: [0, 12], D: [20, 12], E: [0, 20 * Math.tan(r4(16))], F: [20 - 12 / Math.tan(r4(64)), 12] }, polys: ['ABCD'], segs: ['AE', 'AF'], rights: ['ABC', 'BCD', 'CDA'], arcs: [['FAD', '26°', 3], ['BAE', '?', 6], ['EAF', '?', 4.4]] }),
  'c10-q21': () => G({ w: 18, h: 12, polys: [{ pts: sq(0, 0, 18, 12), fill: '#e3f1d9' }], segs: [{ a: [12, 0], b: [12, 12] }, { a: [12, 6], b: [18, 6] }], pts: [{ at: [0, 0], name: 'A' }, { at: [18, 0], name: 'B' }, { at: [18, 12], name: 'C' }, { at: [0, 12], name: 'D' }, { at: [12, 0], name: 'E' }, { at: [12, 12], name: 'F' }, { at: [12, 6], name: 'G', dx: -0.8 }, { at: [18, 6], name: 'H' }], dims: [{ a: [0, 0], b: [18, 0], text: '18 m', off: 1.6 }, { a: [0, 12], b: [0, 0], text: '12 m', off: 1.6 }] }, 14),
  // chapter 11
  'c11-q1': () => row4([symGrid(3, 3, [[0, 0], [0, 1], [0, 2], [1, 2]], { size: 5 }), symGrid(3, 3, [[1, 0], [2, 0], [0, 1], [1, 1]], { size: 5 }), symGrid(3, 3, [[0, 0], [1, 0], [2, 0], [1, 1], [1, 2]], { size: 5 }), symGrid(3, 3, [[0, 0], [1, 0], [0, 1], [1, 1], [0, 2]], { size: 5 })]),
  'c11-q2': () => row4([shape({ w: 8, h: 5, polys: [{ pts: sq(0, 0, 8, 5), fill: SH }], segs: [{ a: [-1, 0], b: [9, 5], dash: true }] }), shape({ w: 6, h: 6, polys: [{ pts: sq(0, 0, 6, 6), fill: SH }], segs: [{ a: [-1, 1.5], b: [7, 4.5], dash: true }] }), shape({ w: 8, h: 5, polys: [{ pts: [[2, 0], [8, 0], [6, 5], [0, 5]], fill: SH }], segs: [{ a: [4, -1], b: [4, 6], dash: true }] }), shape({ w: 7, h: 6, polys: [{ pts: [[3.5, 0], [7, 6], [0, 6]], fill: SH }], segs: [{ a: [3.5, -1], b: [3.5, 7], dash: true }] })]),
  'c11-q3': () => row4([symGrid(3, 5, [[0, 0], [1, 0], [2, 0], [0, 1], [0, 2], [1, 2], [2, 2], [0, 3], [0, 4], [1, 4], [2, 4]], { size: 4 }), symGrid(4, 5, [[0, 0], [0, 1], [0, 2], [0, 3], [0, 4], [3, 0], [3, 1], [3, 2], [3, 3], [3, 4], [1, 1], [1, 2], [2, 2], [2, 3]], { size: 5 }), symGrid(3, 5, [[0, 0], [1, 0], [2, 0], [1, 1], [1, 2], [1, 3], [1, 4]], { size: 4 }), symGrid(3, 5, [[0, 0], [0, 1], [0, 2], [0, 3], [0, 4], [2, 0], [2, 1], [2, 2], [2, 3], [2, 4], [1, 2]], { size: 4 })]),
  'c11-q4': () => row4([shape({ w: 7, h: 5, polys: [{ pts: [[0, 0], [7, 5], [0, 5]], fill: SH }] }), shape({ w: 7, h: 3.5, paths: [{ d: 'M 0 3.5 A 3.5 3.5 0 0 1 7 3.5 Z', fill: SH }] }), shape({ w: 5, h: 5, paths: [{ d: 'M 0 0 A 5 5 0 0 1 5 5 L 0 5 Z', fill: SH }] }), shape({ w: 5, h: 6, polys: [{ pts: [[2.5, 0], [5, 2], [2.5, 6], [0, 2]], fill: SH }] })]),
  'c11-q5': () => symGrid(6, 6, [[1, 1], [2, 1], [3, 1], [1, 2], [2, 2], [1, 3]], { lines: [[[2, -0.6], [2, 6]], [[0, 2], [6.6, 2]], [[0, 0], [6.4, 6.4]], [[4.6, -0.6], [0, 4]]], labels: [{ at: [2, -0.6], name: 'P' }, { at: [6.4, 6.4], name: 'Q' }, { at: [6.6, 2], name: 'R' }, { at: [4.6, -0.6], name: 'S' }], size: 13 }),
  'c11-q6': () => row4([shape({ w: 6, h: 6, polys: [{ pts: sq(0, 0, 6, 6), fill: SH }], segs: [{ a: [-0.8, -0.8], b: [6.8, 6.8], dash: true }] }), shape({ w: 5, h: 7, polys: [{ pts: [[2.5, 0], [5, 3], [3.5, 3], [3.5, 7], [1.5, 7], [1.5, 3], [0, 3]], fill: SH }], segs: [{ a: [2.5, -1], b: [2.5, 8], dash: true }] }), shape({ w: 8, h: 4, polys: [{ pts: [[2, 0], [6, 0], [8, 4], [0, 4]], fill: SH }], segs: [{ a: [-1, 2], b: [9, 2], dash: true }] }), shape({ w: 5, h: 7, polys: [{ pts: [[2.5, 0], [5, 2.5], [2.5, 7], [0, 2.5]], fill: SH }], segs: [{ a: [2.5, -1], b: [2.5, 8], dash: true }] })]),
  'c11-q7': () => G({ w: 12, h: 10.5, polys: [{ pts: [[6, 0], [12, 4.5], [11, 4.5], [11, 10.5], [1, 10.5], [1, 4.5], [0, 4.5]], fill: SH }], segs: [{ a: [6, -0.8], b: [6, 11.3], dash: true }], dims: [{ a: [0, 4.5], b: [6, 0], text: '7 cm', off: 1 }, { a: [0, 4.5], b: [1, 4.5], text: '1 cm', off: 1 }, { a: [1, 4.5], b: [1, 10.5], text: '6 cm', off: 1 }, { a: [11, 10.5], b: [1, 10.5], text: '10 cm', off: 1 }] }, 13),
  'c11-q8': () => symGrid(8, 6, [[2, 1], [3, 1], [4, 1], [5, 1], [1, 2], [2, 2], [3, 2], [4, 2], [5, 2], [6, 2], [1, 3], [2, 3], [3, 3], [4, 3], [5, 3], [6, 3], [2, 4], [3, 4], [4, 4], [5, 4]]),
  'c11-q9': () => symGrid(6, 6, [[3, 0], [4, 0], [5, 0], [3, 1], [5, 1], [2, 2], [4, 2], [5, 2], [1, 3], [3, 3], [2, 4], [0, 5]]),
  'c11-q10': () => symGrid(6, 5, [[2, 0], [3, 0], [1, 1], [2, 1], [3, 1], [4, 1], [2, 2], [0, 3], [5, 3], [3, 4]], { lines: [[[3, -0.5], [3, 5.5]]] }),
  'c11-q11': () => symGrid(10, 7, [], { lines: [[[5, -0.5], [5, 7.5]]], path: [[5, 1], [3, 1], [1, 3], [3, 3], [3, 6], [5, 6]] }),
  'c11-q12': () => symGrid(9, 6, [], { lines: [[[-0.5, 3], [9.5, 3]]], path: [[1, 3], [1, 1], [3, 1], [4, 0], [5, 1], [7, 1], [8, 2], [8, 3]] }),
  'c11-q13': () => symGrid(7, 7, [[1, 1], [2, 1], [1, 2], [2, 2], [4, 2], [3, 3], [2, 4], [4, 5]], { lines: [[[0, 7], [7, 0]]], labels: [{ at: [0, 7], name: 'Q' }, { at: [7, 0], name: 'R' }] }),
  'c11-q14': () => symGrid(6, 6, [[1, 0], [2, 0], [1, 1], [3, 1], [0, 2], [2, 2], [3, 3], [4, 3]], { lines: [[[0, 0], [6, 6]]] }),
  'c11-q15': () => symGrid(7, 7, [], { lines: [[[0, 0], [7, 7]]], path: [[1, 1], [4, 1], [4, 3], [6, 4], [6, 6]] }),
  'c11-q16': () => symGrid(8, 6, [[3, 0], [4, 0], [2, 1], [3, 1], [4, 1], [1, 2], [2, 2], [3, 2], [2, 3], [3, 3], [0, 4], [1, 4], [3, 4], [3, 5]], { lines: [[[4, -0.5], [4, 6.5]]] }),
  'c11-q17': () => symGrid(6, 6, [[0, 0], [1, 0], [2, 1], [1, 2], [2, 2], [3, 3], [4, 3], [5, 4], [4, 5], [5, 5]], { lines: [[[0, 0], [6, 6]]], labels: [{ at: [0, 0], name: 'X' }, { at: [6, 6], name: 'Y' }] }),
  'c11-q18': () => symGrid(8, 7, [], { lines: [[[4, -0.5], [4, 7.5]]], path: [[4, 0], [2, 0], [2, 2], [0, 2], [0, 5], [3, 5], [3, 7], [4, 7]] }),
  'c11-q19': () => symGrid(6, 6, [[2, 1], [0, 2], [1, 2], [2, 2], [3, 2], [1, 3], [2, 3]], { lines: [[[0, 6], [6, 0]]] }),
  'c11-q20': () => symGrid(5, 5, [[1, 1], [3, 1], [0, 2], [2, 2], [4, 2], [1, 3], [3, 3]], { lines: [[[2.5, -0.8], [2.5, 5]], [[0, 2.5], [5.8, 2.5]], [[0, 0], [5.4, 5.4]]], labels: [{ at: [2.5, -0.8], name: 'P' }, { at: [5.8, 2.5], name: 'Q' }, { at: [5.4, 5.4], name: 'R' }], size: 12 }),
  // chapter 12
  'c12-q1': () => row4([cone(3), cylinder(3.2), triPrism(4.2), sqPyr(4.2)]),
  'c12-q2': () => row4([net([[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]]), net([[2, 0], [3, 0], [0, 1], [1, 1], [2, 1], [1, 2]]), net([[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [3, 1]]), net([[2, 0], [3, 0], [0, 1], [1, 1], [2, 1], [3, 1]])]),
  'c12-q3': () => row4([net([[3, 0], [0, 1], [1, 1], [2, 1], [3, 1], [3, 2]]), net([[2, 0], [3, 0], [1, 1], [2, 1], [0, 2], [1, 2]]), net([[2, 0], [0, 1], [1, 1], [2, 1], [3, 1], [3, 2]]), net([[0, 0], [1, 0], [1, 1], [2, 1], [0, 2], [1, 2]])]),
  'c12-q4': () => row4([pyrNet([0, 1, 2]), pyrNet([0, 1, 2], [[0, 1]]), (() => { const O: Pt = [0, 0], v = [240, 300, 0, 60, 120].map((a) => rayPt(O, a, 1)); const b0 = v[0], b1 = v[1]; return outl([[b1, b0, [b0[0], b0[1] + 1], [b1[0], b1[1] + 1]], ...[0, 1, 2, 3].map((i) => [O, v[i], v[i + 1]])], 4.6) })(), outl([[[1, 0], [1.5, 0.866], [0.5, 0.866]], [[0.5, 0.866], [1.5, 0.866], [1, 1.732]], [[0, 1.732], [0.5, 0.866], [1, 1.732]], [[1, 1.732], [1.5, 0.866], [2, 1.732]]], 4.6)]),
  'c12-q5': () => row4([prismNet([['t', 1], ['b', 1]]), prismNet([['t', 0], ['t', 2]]), prismNet([['t', 0], ['b', 2]]), prismNet([['t', 2], ['b', 2]])]),
  'c12-q6': () => { const L = (i: number) => sq(i, 0, 1, 2), S2 = (x: number, y: number) => sq(x, y, 1, 1), band = [0, 1, 2, 3].map(L)
    return row4([outl([...band, S2(0, -1), S2(2, -1)], 4.4), outl([...band.slice(0, 3), S2(1, -1), S2(1, 2), S2(3, 0)], 4.4), outl([...band, S2(1, -1), S2(2, 2)], 4.4), outl([...band, S2(-1, 0.5), S2(4, 0.5)], 5.4)]) },
  'c12-q7': () => net([[3, 0], [3, 1], [2, 1], [1, 1], [1, 2]], { shade: true, dashed: [[2, 0, 'A'], [0, 1, 'C'], [2, 2, 'D'], [1, 3, 'B']], size: 9 }),
  'c12-q8': () => outl([[[0.5, 0], [1, 0.866], [0, 0.866]], [[0.5, 0], [1.5, 0], [1, 0.866]], [[1.5, 0], [2, 0.866], [1, 0.866]], [[1.5, 0], [2.5, 0], [2, 0.866]]], 11),
  'c12-q9': () => net([[0, 0], [1, 0], [1, 1], [2, 1], [3, 1], [3, 2]], { names: ['K', 'L', 'M', 'N', 'P', 'Q'], size: 8 }),
  'c12-q10': () => cylinder(6),
  'c12-q11': () => row4([net([[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [3, 2]]), net([[0, 0], [1, 0], [2, 0], [3, 0], [1, 1], [2, 1]]), net([[2, 0], [1, 1], [2, 1], [3, 1], [0, 2], [1, 2]]), net([[0, 0], [1, 0], [2, 0], [2, 1], [2, 2], [2, 3]])], ['A', 'B', 'C', 'D']),
  'c12-q12': () => net([[0, 0], [1, 0], [1, 1], [2, 1], [3, 1], [2, 2], [2, 3], [3, 3]], { size: 7 }),
  'c12-q13': () => pyrNet([1, 2, 3], [[1, 0], [2, 0]], 9),
  'c12-q14': () => symGrid(6, 5, [[1, 1], [2, 1], [3, 1], [2, 2], [2, 3]], { size: 10 }),
  'c12-q15': () => outl(prismNet0([['t', 1], ['b', 1]]), 9),
  'c12-q16': () => net([[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [2, 2]], { names: ['1', '2', '3', '4', '5', '6'], size: 8 }),
  'c12-q17': () => <div>{row4([net([[0, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]], { size: 5 }), outl([sq(1, 0, 3, 1), sq(1, 1, 3, 1), sq(1, 2, 3, 1), sq(1, 3, 3, 1), sq(0, 1, 1, 1), sq(4, 1, 1, 1)], 5), prismNet([['t', 1], ['b', 1]]), pyrNet([0, 1, 2, 3], [], 4.4)], ['A', 'B', 'C', 'D'])}<div style={{ height: '0.8em' }} />{row4([longBox(6), triPrism(4), sqPyr(4.2)], ['X', 'Y', 'Z'])}</div>,
  'c12-q18': () => { const F: Pt = [1.732, 6], R = u(F, 3, 0, 0), L = u(F, 0, 2, 0), Ft = u(F, 0, 0, 2), Rt = u(R, 0, 0, 2), Lt = u(L, 0, 0, 2)
    return row4([isoPaper([[L, F, R], [F, Ft], [R, Rt], [L, Lt], [Ft, Rt, Lt, Ft]]), isoPaper(), prismNet([['t', 0], ['b', 0]], 3, 1)], ['Prism', 'Copy it here', 'Figure for (b)']) },
  'c12-q19': () => net([[0, 0], [0, 1], [1, 1], [2, 1], [2, 2], [3, 2]], { names: ['A', 'B', 'C', 'D', 'E', 'F'], size: 8 }),
  'c12-q20': () => { const face = (x: number, y: number, w: number, h: number) => ({ pts: sq(x, y, w, h), fill: SH }), s = fsz(8, 6, 0.6)
    return G({ w: 8, h: 6, polys: [...Array.from({ length: 48 }, (_, k) => ({ pts: sq(k % 8, Math.floor(k / 8), 1, 1), fill: '#fff', stroke: '#9aa3b5' })), face(2, 0, 3, 2), face(0, 2, 2, 1), face(2, 2, 3, 1), face(2, 3, 3, 2), face(2, 5, 3, 1)],
      texts: ([[3.5, 1, 'P'], [1, 2.5, 'T'], [3.5, 2.5, 'Q'], [3.5, 4, 'R'], [3.5, 5.5, 'S']] as [number, number, string][]).map(([x, y, t]) => ({ at: [x, y] as Pt, text: t, size: s, bold: true, anchor: 'middle' as const })) }, 11) },
  'c12-q21': () => net([[0, 0], [0, 1], [1, 1], [2, 1], [1, 2], [2, 2], [3, 2]], { names: ['A', 'B', 'C', 'D', 'E', 'F', 'G'], size: 8 }),
  // chapter 13
  'c13-q1': () => <TableFig title="Siblings of pupils in Class 4K" rows={[['Number of siblings', '0', '1', '2', '3', '4'], ['Number of pupils', '9', '17', '12', '5', '2']]} />,
  'c13-q2': () => <TableFig title="How pupils travel to school" rows={[['', '4A', '4B', '4C'], ['Bus', '18', '?', '21'], ['MRT', '14', '16', '13']]} />,
  'c13-q3': () => <TableFig title="Postcards collected" rows={[['Name', 'Number of postcards'], ['Pei Shan', '68'], ['Rizal', '136'], ['Siva', '95'], ['Tasha', '47'], ['Wen Jie', '204']]} />,
  'c13-q4': () => <TableFig title="Bird park ticket prices" rows={[['', 'Monday to Friday', 'Saturday and Sunday'], ['Adult', '$28.50', '$34.00'], ['Child (12 years and below)', '$14.50', '$19.00']]} />,
  'c13-q5': () => <BarG title="Books donated" cats={['4A', '4B', '4C', '4D', '4E']} values={[36, 18, 42, 27, 54]} step={6} max={60} axis="Number of books" catAxis="Class" />,
  'c13-q6': () => <LineG title="Visitors to a library" cats={['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']} values={[1400, 1100, 1600, 900, 1200, 1000]} step={200} max={1800} axis="Number of visitors" catAxis="Month" />,
  'c13-q7': () => { const pie = (m: number, b: number, j: number, w: number, r: number[]) => <Pie size={8} rights={r} slices={[{ v: m, name: 'Milo' }, { v: b, name: 'Bandung' }, { v: j, name: 'Juice' }, { v: w, name: 'Water' }]} />
    return row4([pie(10, 20, 6, 4, [0]), pie(20, 10, 6, 4, [1]), pie(20, 10, 4, 6, [1]), pie(20, 8, 8, 4, [])]) },
  'c13-q8': () => <Pie title="How Kumar used his pocket money" slices={[{ v: 3, name: 'Savings' }, { v: 2, name: 'Food', show: '1/3' }, { v: 1, name: 'Transport', show: '?' }]} />,
  'c13-q9': () => <LineG title="Plants sold" cats={['Jan', 'Feb', 'Mar', 'Apr', 'May']} values={[30, 90, 60, 150, 120]} step={10} max={150} axis="Number of plants" catAxis="Month" />,
  'c13-q10': () => <TableFig title="Pupils at recess" rows={[['', 'Library', 'Canteen', 'Total'], ['Boys', '142', '(a)', '327'], ['Girls', '186', '61', '(b)']]} />,
  'c13-q11': () => <BarG title="CCAs chosen by pupils" cats={['Chess', 'Choir', 'Football', 'Robotics', 'Wushu']} values={[16, 26, 38, 32, 12]} step={4} max={40} axis="Number of pupils" catAxis="CCA" />,
  'c13-q12': () => <LineG title="Members of a swimming club" cats={['2020', '2021', '2022', '2023', '2024', '2025']} values={[120, 150, 110, 140, 210, 190]} step={20} max={220} axis="Number of members" catAxis="Year" />,
  'c13-q13': () => <LineG title="Curry puffs left at the stall" cats={['10 am', '11 am', '12 pm', '1 pm', '2 pm', '3 pm']} values={[240, 200, 130, 70, 50, 30]} step={20} max={260} axis="Curry puffs left" catAxis="Time" />,
  'c13-q14': () => <TableFig title="Favourite sports" rows={[['Sport', '4P', '4Q'], ['Badminton', '12', '9'], ['Football', '15', '17'], ['Swimming', '11', '8']]} />,
  'c13-q15': () => <Pie title="Money collected for charity" rights={[0]} slices={[{ v: 130, name: '4A' }, { v: 139, name: '4B', show: '$139' }, { v: 176, name: '4C', show: '$176' }, { v: 75, name: '4D', show: '?' }]} />,
  'c13-q16': () => <TableFig title="Favourite fruits" rows={[['Fruit', 'Number of pupils'], ['Apple', '?'], ['Pear', '28'], ['Grapes', '19'], ['Watermelon', '36']]} />,
  'c13-q17': () => <TableFig title="Kueh sold" rows={[['Day', 'Ondeh-ondeh', 'Kueh lapis'], ['Friday', '64', '57'], ['Saturday', '58', '66'], ['Sunday', '71', '49']]} />,
  'c13-q18': () => <BarG title="Visitors to a farm" cats={['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']} values={[450, 350, 500, 300, 400, 0]} step={100} max={600} axis="Number of visitors" catAxis="Month" />,
  'c13-q19': () => <LineG title="Volume of water in a tank" cats={['8 am', '9 am', '10 am', '11 am', '12 pm', '1 pm']} values={[64, 56, 44, 32, 24, 16]} step={8} max={72} axis="Volume of water (ℓ)" catAxis="Time" />,
  'c13-q20': () => row4([<BarG title="Money spent" cats={['Jan', 'Feb', 'Mar', 'Apr']} values={[48, 39, 51, 42]} step={6} max={60} axis="Amount spent ($)" catAxis="Month" />, <Pie size={10} title="Pocket money, Jan to Apr" rights={[0]} slices={[{ v: 1, name: 'Savings' }, { v: 3, name: 'Spending' }]} />], ['', '']),
  'c13-q21': () => <LineG title="Visitors to a carnival" cats={['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']} values={[750, 1000, 1500, 1250, 1750, 2250]} step={250} max={2500} axis="Number of visitors" catAxis="Day" />,
  // end-of-year paper, booklet A
  'x1-q5': () => symGrid(4, 3, [[0, 0], [2, 0], [3, 0], [0, 1], [1, 1], [3, 1], [1, 2], [2, 2]], { size: 9 }),
  'x1-q9': () => <TableFig title="Books read in a week" rows={[['Number of books', '0', '1', '2', '3', '4'], ['Number of pupils', '5', '9', '12', '8', '6']]} />,
  'x1-q11': () => N({ P: { P: [0, 12], Q: [9, 12], R: [16, 5], S: [3, 0] }, polys: ['PQRS'], arcs: [['QPS', 'a', 1.8], ['RQP', 'b', 1.8], ['SRQ', 'c', 1.8], ['PSR', 'd', 1.8]] }),
  'x1-q12': () => G({ w: 17, h: 6, polys: [...Array.from({ length: 102 }, (_, k) => ({ pts: sq(k % 17, Math.floor(k / 17), 1, 1), fill: ([[2, 1], [1, 2], [2, 2], [3, 2], [2, 3], [2, 4], [5, 1], [6, 1], [7, 1], [6, 2], [6, 3], [6, 4], [9, 1], [10, 1], [9, 2], [10, 2], [9, 3], [9, 4], [12, 1], [13, 1], [13, 2], [14, 2], [14, 3], [15, 3]] as [number, number][]).some(([x, y]) => x === k % 17 && y === Math.floor(k / 17)) ? SH : '#fff', stroke: '#9aa3b5' }))],
    texts: ([[2, 'P'], [6, 'Q'], [9.5, 'R'], [13.5, 'S']] as [number, string][]).map(([x, t]) => ({ at: [x + 0.5, 5.5] as Pt, text: t, bold: true, anchor: 'middle' as const, size: fsz(17, 6, 0.6) })) }, 20),
  'x1-q14': () => <LineG title="Raincoats sold" cats={['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']} values={[120, 160, 80, 120, 60, 140]} step={20} max={180} axis="Number of raincoats" catAxis="Month" />,
  // end-of-year paper, booklet B
  'x2-q22': () => numLine(10, [[0, '6.2'], [10, '6.3']], [[7, 'P']]),
  'x2-q28': () => protractor([[142, 'R']], [], ['', 'P'], 'Q'),
  'x2-q29': () => N({ P: { D: [0, 0], C: [20, 0], B: [20, 11], A: [0, 11], E: [11 * Math.tan(r4(24)), 11], F: [11 * Math.tan(r4(53)), 11] }, polys: ['ABCD'], segs: ['DE', 'DF'], rights: ['DAB', 'ABC', 'BCD'], arcs: [['ADE', '24°', 4.4], ['EDF', 'x', 3.2], ['FDC', '37°', 2.4]] }),
  'x2-q30': () => G({ w: 18, h: 16, polys: [{ pts: [[0, 0], [18, 0], [18, 16], [9, 16], [9, 7], [0, 7]], fill: W }], segs: [{ a: [9, 7], b: [18, 7], dash: true }], dims: [{ a: [0, 0], b: [18, 0], text: '18 cm', off: 1 }, { a: [0, 7], b: [0, 0], text: '7 cm', off: 1 }, { a: [18, 16], b: [9, 16], text: '9 cm', off: 1 }] }, 13),
  'x2-q33': () => symGrid(6, 6, [[1, 0], [2, 0], [0, 1], [4, 1], [2, 2], [3, 2], [2, 3], [3, 3], [5, 3], [4, 4]], { lines: [[[0, 0], [6, 6]]], size: 10 }),
  'x2-q34': () => G({ w: 8, h: 7, grid: true, segs: [{ a: [1, 3], b: [4, 2] }] }, 12),
  'x2-q35': () => <Pie title="Favourite fruit" rights={[0]} slices={[{ v: 2, name: 'Jackfruit' }, { v: 3, name: 'Mango', show: '30 pupils' }, { v: 3, name: 'Papaya', show: '3/8' }]} />,
  'x2-q36': () => <BarG title="Tickets sold for the school carnival" cats={['4A', '4B', '4C', '4D']} values={[40, 80, 60, 70]} step={10} max={90} axis="Number of tickets" catAxis="Class" />,
  'x2-q38': () => G({ w: 30, h: 18, polys: [{ pts: sq(0, 0, 30, 18), fill: SH }, { pts: sq(2, 2, 26, 14), fill: '#e3f1d9' }], texts: [{ at: [15, 9], text: 'grass', anchor: 'middle' }], dims: [{ a: [30, 18], b: [0, 18], text: '30 m', off: 1.4 }, { a: [30, 0], b: [30, 18], text: '18 m', off: 1.4 }] }, 15),
  'x2-q40': () => G({ w: 24, h: 18, polys: [{ pts: sq(0, 0, 6, 12), fill: W }, { pts: sq(6, 0, 6, 12), fill: W }, { pts: sq(0, 12, 12, 6), fill: W }, { pts: sq(12, 12, 12, 6), fill: W }] }, 12),
  // chapter 7
  'c7-q24': () => <TableFig title="Packets of juice" rows={[['How it is sold', 'Price'], ['Pack of 4 packets', '$3.60'], ['1 single packet', '$1.15']]} />,
}
void [Box, N]

/** Drawing helpers the P4 teaching decks reuse. */
export { cards, numLine, protractor, compass, symGrid, net, sq, cone, cylinder, triPrism, sqPyr, prismNet, pyrNet, isoPaper, u as isoStep }
