import type { ReactNode } from 'react'
import { Sprite, type SpriteName } from '../pixel'
import { TableFig, type Pt } from './fig'
import { G3, beaker, boxes, clock, coins, colSum, dial, digital, notes, ring } from './figs-p3'
import { sq } from './figs-p4'
import { SH } from './figs-p5'

/** Diagrams for P2 practice, redrawn with new letters and shapes. Keyed by question id. */

const W = 'none'
const DARK = '#22263a'

/** Base-ten blocks: hundreds as flats, tens as rods, ones as small cubes. */
const blocks = (h: number, t: number, o: number, size?: number) => {
  const flats = Array.from({ length: h }, (_, i) => i * 5.6)
  const x0 = h * 5.6, rods = Array.from({ length: t }, (_, i) => x0 + i * 0.9), x1 = x0 + t * 0.9 + (t ? 0.3 : 0)
  const w = x1 + (o ? Math.ceil(o / 5) * 0.8 : 0)
  return G3({
    w, h: 5,
    polys: [
      ...flats.map((x) => ({ pts: sq(x, 0, 5, 5), fill: '#ffe2a8' })),
      ...rods.map((x) => ({ pts: sq(x, 0, 0.5, 5), fill: '#b9e3a6' })),
      ...Array.from({ length: o }, (_, i) => ({ pts: sq(x1 + Math.floor(i / 5) * 0.8, i % 5 * 0.8 + 1, 0.5, 0.5), fill: '#bcd6ff' })),
    ],
    segs: [
      ...flats.flatMap((x) => Array.from({ length: 9 }, (_, k) => [{ a: [x + (k + 1) * 0.5, 0] as Pt, b: [x + (k + 1) * 0.5, 5] as Pt, colour: '#d9b56a' }, { a: [x, (k + 1) * 0.5] as Pt, b: [x + 5, (k + 1) * 0.5] as Pt, colour: '#d9b56a' }]).flat()),
      ...rods.flatMap((x) => Array.from({ length: 9 }, (_, k) => ({ a: [x, (k + 1) * 0.5] as Pt, b: [x + 0.5, (k + 1) * 0.5] as Pt, colour: '#7fb06c' }))),
    ],
  }, size ?? Math.min(26, w * 1.25))
}

/** Digit cards, big enough to read. */
const dcards = (ds: number[]) => G3({ w: ds.length * 4 - 0.8, h: 4.4, polys: ds.map((_, i) => ({ pts: sq(i * 4, 0, 3.2, 4.4), fill: '#fff' })), texts: ds.map((d, i) => ({ at: [i * 4 + 1.6, 2.2] as Pt, text: String(d), size: 2.2, bold: true })) }, ds.length * 3.6)
/** A number bond: the whole on top, two parts below; '' leaves a circle empty. */
const bond = (whole: string, a: string, b: string) => G3({ w: 10, h: 8, polys: [{ pts: ring([5, 1.6], 1.5), fill: '#fff' }, { pts: ring([1.6, 6.4], 1.5), fill: '#fff' }, { pts: ring([8.4, 6.4], 1.5), fill: '#fff' }], segs: [{ a: [4.2, 2.9], b: [2.4, 5.1] }, { a: [5.8, 2.9], b: [7.6, 5.1] }], texts: [{ at: [5, 1.6], text: whole, bold: true }, { at: [1.6, 6.4], text: a, bold: true }, { at: [8.4, 6.4], text: b, bold: true }] }, 9)

/** Sprites in rows. */
const row = (name: SpriteName, n: number, size = 1.6) => <span style={{ display: 'inline-flex', gap: '0.25em', flexWrap: 'wrap', justifyContent: 'center' }}>{Array.from({ length: n }, (_, i) => <Sprite key={i} name={name} size={size} />)}</span>
/** Equal groups of sprites, each in a ring or a box. */
const groups = (name: SpriteName, g: number, n: number, o: { box?: boolean; per?: number; size?: number } = {}) => (
  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8em', justifyContent: 'center', maxWidth: '30em', margin: '0 auto' }}>
    {Array.from({ length: g }, (_, i) => (
      <div key={i} style={{ border: '2px solid #22263a', borderRadius: o.box ? '0.4em' : '50%', padding: o.box ? '0.4em 0.6em' : '0.7em 1em', display: 'grid', gridTemplateColumns: `repeat(${o.per ?? Math.ceil(n / 2)}, auto)`, gap: '0.2em', background: '#fff' }}>
        {Array.from({ length: n }, (_, k) => <Sprite key={k} name={name} size={o.size ?? 1.5} />)}
      </div>
    ))}
  </div>
)
/** An array: r rows of c sprites. */
const array = (name: SpriteName, r: number, c: number, size = 1.6) => <div style={{ display: 'grid', gridTemplateColumns: `repeat(${c}, auto)`, gap: '0.35em', justifyContent: 'center' }}>{Array.from({ length: r * c }, (_, i) => <Sprite key={i} name={name} size={size} />)}</div>
/** Price tags: [name, price]. */
const tags = (items: [string, string, SpriteName?][]) => (
  <div style={{ display: 'flex', gap: '0.8em', justifyContent: 'center', flexWrap: 'wrap' }}>
    {items.map(([n, p, s]) => (
      <div key={n} style={{ border: '2px solid #22263a', borderRadius: '0.5em', padding: '0.4em 0.9em', textAlign: 'center', background: '#fff', minWidth: '6em' }}>
        {s && <Sprite name={s} size={2} />}
        <div style={{ fontWeight: 700 }}>{n}</div>
        <div>{p}</div>
      </div>
    ))}
  </div>
)
/** Notes on top, coins underneath. */
const money = (ns: number[], cs: number[], label?: string) => <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.4em', border: label ? '2px solid #22263a' : undefined, borderRadius: '0.5em', padding: label ? '0.6em' : 0 }}>{ns.length > 0 && notes(ns, ns.length * 5.4)}{cs.length > 0 && coins(cs, cs.length * 3.2)}{label && <b>{label}</b>}</div>
/** A bar of n equal squares in r rows, the listed cells shaded. */
const cells = (c: number, r: number, on: number[], size?: number) => G3({ w: c, h: r, polys: Array.from({ length: c * r }, (_, k) => ({ pts: sq(k % c, Math.floor(k / c), 1, 1), fill: on.includes(k) ? SH : '#fff' })) }, size ?? Math.min(18, c * 2.6))
/** A circle cut into n equal slices, the listed ones shaded. */
const pie = (n: number, on: number[], size = 7, start = 0) => {
  const c: Pt = [5, 5], R = 4.8, p = (k: number): Pt => [c[0] + R * Math.sin((2 * Math.PI * k) / n + start), c[1] - R * Math.cos((2 * Math.PI * k) / n + start)]
  return G3({ w: 10, h: 10, polys: Array.from({ length: n }, (_, k) => ({ pts: [c, ...Array.from({ length: 13 }, (_, j) => { const a = (2 * Math.PI * (k + j / 12)) / n + start; return [c[0] + R * Math.sin(a), c[1] - R * Math.cos(a)] as Pt })], fill: on.includes(k) ? SH : '#fff' })), segs: Array.from({ length: n }, (_, k) => ({ a: c, b: p(k) })) }, size)
}
const labelled = (figs: ReactNode[], names: string[]) => <div style={{ display: 'flex', gap: '1.4em', justifyContent: 'center', alignItems: 'flex-end', flexWrap: 'wrap' }}>{figs.map((f, i) => <div key={i} style={{ textAlign: 'center' }}>{f}<p style={{ margin: '0.2em 0 0', fontWeight: 700 }}>{names[i]}</p></div>)}</div>
const shape = (polys: Pt[][], w: number, h: number, size = 5, shade: number[] = []) => G3({ w, h, polys: polys.map((pts, i) => ({ pts, fill: shade.includes(i) ? SH : '#fff' })) }, size)

/** A ruler in cm with each object on its own row above it: [from, to, name]. */
const ruler2 = (len: number, things: [number, number, string][], size?: number) => {
  const n = things.length, top = n * 1.9, w = len + 2.6, h = top + 3.6
  return G3({
    w, h,
    polys: [{ pts: sq(0, top, w, 2.4), fill: '#fff' }, ...things.map(([a, b], i) => ({ pts: sq(0.7 + a, top - (n - i) * 1.9 + 0.5, b - a, 1.1), fill: i % 2 ? '#fde7b0' : SH }))],
    segs: [...Array.from({ length: len * 2 + 1 }, (_, i) => ({ a: [0.7 + i * 0.5, top] as Pt, b: [0.7 + i * 0.5, i % 2 ? top + 0.5 : top + 0.9] as Pt })), ...things.flatMap(([a, b], i) => [a, b].map((x) => ({ a: [0.7 + x, top - (n - i) * 1.9 + 1.6] as Pt, b: [0.7 + x, top] as Pt, dash: true })))],
    texts: [...Array.from({ length: len + 1 }, (_, i) => ({ at: [0.7 + i, top + 1.7] as Pt, text: String(i), size: 0.7, anchor: 'middle' as const })), { at: [w - 0.3, top + 1.7], text: 'cm', size: 0.65, anchor: 'end' }, ...things.map(([a, b, nm], i) => { const y = top - (n - i) * 1.9 + 1.05, fits = b - a >= nm.length * 0.55; return { at: [fits ? 0.7 + (a + b) / 2 : 0.7 + b + 0.3, y] as Pt, text: nm, size: 0.75, bold: true, anchor: (fits ? 'middle' : 'start') as 'middle' | 'start' } }).filter((t) => t.text)],
  }, size ?? Math.min(26, w * 1.45))
}
/** A pan balance. tilt 1: left pan down; -1: right pan down; 0: level. Items are letters or weights. */
const balance = (left: string[], right: string[], tilt: number, size = 22) => {
  const P: Pt = [19, 10.4], half = 12.4, dy = tilt * 1.4
  const L: Pt = [P[0] - half, P[1] + dy], R: Pt = [P[0] + half, P[1] - dy]
  const bowl = (e: Pt): Pt[] => Array.from({ length: 25 }, (_, i) => { const a = (Math.PI * i) / 24; return [e[0] + 6.8 * Math.cos(a), e[1] - 2.6 + 2.6 * Math.sin(a)] as Pt })
  const items = (e: Pt, its: string[]) => { const bw = its.map((t) => (t.length > 1 ? 4.4 : 2.6)), tot = bw.reduce((a, b) => a + b, 0) + (its.length - 1) * 0.2; let x = e[0] - tot / 2; return its.map((t, i) => { const r = { x, w: bw[i], y: e[1] - 2.6 - 2.4, t }; x += bw[i] + 0.2; return r }) }
  const all = [...items(L, left), ...items(R, right)]
  return G3({
    w: 38, h: 15.6,
    polys: [{ pts: [P, [17.4, 14.8], [20.6, 14.8]], fill: '#d9dde6' }, { pts: sq(15, 14.8, 8, 0.7), fill: '#d9dde6' }, { pts: [[L[0], L[1] - 0.25], [R[0], R[1] - 0.25], [R[0], R[1] + 0.25], [L[0], L[1] + 0.25]], fill: '#fff' }, { pts: bowl(L), fill: '#fff' }, { pts: bowl(R), fill: '#fff' }, ...all.map((b) => ({ pts: sq(b.x, b.y, b.w, 2.4), fill: b.t.length > 1 ? '#e3e6ec' : '#fff4cf' }))],
    texts: all.map((b) => ({ at: [b.x + b.w / 2, b.y + 1.2] as Pt, text: b.t, size: b.t.length > 1 ? 0.6 : 0.95, bold: true, anchor: 'middle' as const })),
  }, size)
}
/** A thing sitting on top of a scale. */
const onScale = (thing: ReactNode, d: ReactNode) => <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center' }}><div style={{ marginBottom: '-0.3em' }}>{thing}</div>{d}</div>

/** A small water bottle. */
const bottleIcon = (size = 1.1) => <svg viewBox="-0.3 -0.3 3.6 6.6" style={{ width: `${size}em`, height: `${size * 1.83}em` }} aria-hidden><path d="M 0.4 6 L 0.4 2.4 L 1 1.6 L 1 0.6 L 2 0.6 L 2 1.6 L 2.6 2.4 L 2.6 6 Z" fill="#9fd0f5" stroke="#22263a" strokeWidth="0.28" strokeLinejoin="round" /><rect x="0.4" y="3.4" width="2.2" height="1.2" fill="#fff" stroke="#22263a" strokeWidth="0.2" /></svg>
type Pour = 'cup' | 'bottle'
const pourIcon = (k: Pour) => (k === 'cup' ? <Sprite name="cup" size={1.5} /> : bottleIcon(1.1))
/** How many cups (or bottles) each container fills: [name, count, icon]. */
const cupTable = (rows: [string, number, Pour?][]) => (
  <table style={{ borderCollapse: 'collapse', margin: '0 auto' }}><tbody>{rows.map(([t, n, k], i) => (
    <tr key={i}><td style={{ border: '2px solid #22263a', padding: '0.4em 0.8em', fontWeight: 700 }}>{t}</td><td style={{ border: '2px solid #22263a', padding: '0.4em 0.6em' }}><span style={{ display: 'inline-flex', gap: '0.35em', alignItems: 'center' }}>{Array.from({ length: n }, (_, j) => <span key={j}>{pourIcon(k ?? 'cup')}</span>)}</span></td></tr>
  ))}</tbody></table>
)
/** Two clocks with an arrow between them. */
const fromTo = (a: [number, number], b: [number, number], la: string[], lb: string[], size = 7) => {
  const cap = (ls: string[]) => <p style={{ margin: '0.2em 0 0', textAlign: 'center' }}>{ls.map((l, i) => <span key={i} style={{ display: 'block', fontWeight: i ? 500 : 700 }}>{l}</span>)}</p>
  return <div style={{ display: 'flex', gap: '1em', alignItems: 'center', justifyContent: 'center' }}><div>{clock(a[0], a[1], size)}{cap(la)}</div><span style={{ fontSize: '1.6em', fontWeight: 800 }}>→</span><div>{clock(b[0], b[1], size)}{cap(lb)}</div></div>
}

/** Shape kinds for pattern rows: sq square, rc rectangle, ci circle, t* triangles pointing u/d/r, h* half circles with the curve u/d/l/r, q* quarter circles by corner (bl, tl, tr, br), '' empty. */
type Sh = { k: string; on?: boolean; s?: number; label?: string }
const deg = (c: Pt, d: number, r: number): Pt => [c[0] + r * Math.sin((d * Math.PI) / 180), c[1] - r * Math.cos((d * Math.PI) / 180)]
const arcPts = (c: Pt, a: number, b: number, r: number, n = 24): Pt[] => Array.from({ length: n + 1 }, (_, i) => deg(c, a + ((b - a) * i) / n, r))
const shapePts = (k: string, c: Pt, s = 1): Pt[] => {
  const [x, y] = c, u = 1.25 * s
  switch (k) {
    case 'sq': return sq(x - 1.1 * s, y - 1.1 * s, 2.2 * s, 2.2 * s)
    case 'rc': return sq(x - 1.5 * s, y - 0.9 * s, 3 * s, 1.8 * s)
    case 'ci': return ring(c, 1.2 * s)
    case 'tu': return [[x, y - u], [x + u, y + 0.95 * u], [x - u, y + 0.95 * u]]
    case 'td': return [[x, y + u], [x + u, y - 0.95 * u], [x - u, y - 0.95 * u]]
    case 'tr': return [[x + u, y], [x - 0.95 * u, y - u], [x - 0.95 * u, y + u]]
    case 'hu': return arcPts([x, y + 0.6 * s], -90, 90, 1.35 * s)
    case 'hd': return arcPts([x, y - 0.6 * s], 90, 270, 1.35 * s)
    case 'hl': return arcPts([x + 0.6 * s, y], 180, 360, 1.35 * s)
    case 'hr': return arcPts([x - 0.6 * s, y], 0, 180, 1.35 * s)
    case 'qbl': { const o: Pt = [x - 1.1 * s, y + 1.1 * s]; return [o, ...arcPts(o, 0, 90, 2.2 * s)] }
    case 'qtl': { const o: Pt = [x - 1.1 * s, y - 1.1 * s]; return [o, ...arcPts(o, 90, 180, 2.2 * s)] }
    case 'qtr': { const o: Pt = [x + 1.1 * s, y - 1.1 * s]; return [o, ...arcPts(o, 180, 270, 2.2 * s)] }
    case 'qbr': { const o: Pt = [x + 1.1 * s, y + 1.1 * s]; return [o, ...arcPts(o, 270, 360, 2.2 * s)] }
    default: return []
  }
}
/** A row (or rows of `cols`) of shapes, each in a box if `box`, with letters under if given. */
const seq = (items: Sh[], o: { box?: boolean; cols?: number; size?: number } = {}) => {
  const cols = o.cols ?? items.length, cw = 3.6, lab = items.some((it) => it.label), ch = lab ? 5 : 3.6
  const rows = Math.ceil(items.length / cols), w = cols * cw, h = rows * ch
  const cen = (i: number): Pt => [(i % cols) * cw + cw / 2, Math.floor(i / cols) * ch + 1.8]
  return G3({
    w, h,
    polys: [...(o.box ? items.map((_, i) => ({ pts: sq(cen(i)[0] - 1.6, cen(i)[1] - 1.6, 3.2, 3.2), fill: '#fff' })) : []), ...items.filter((it) => it.k).map((it) => ({ pts: shapePts(it.k, cen(items.indexOf(it)), it.s ?? 1), fill: it.on ? (o.box ? DARK : SH) : '#fff' }))],
    texts: items.flatMap((it, i) => (it.label ? [{ at: [cen(i)[0], cen(i)[1] + 2.5] as Pt, text: it.label, bold: true }] : [])),
  }, o.size ?? Math.min(24, w * 0.95))
}
const sh = (spec: string, labels?: string): Sh[] => spec.split(' ').map((t, i) => ({ k: t.replace(/[*.^]/g, '').replace('_', ''), on: t.includes('*'), s: t.includes('.') ? 0.7 : t.includes('^') ? 1.25 : 1, label: labels?.[i] }))
/** Text boxes in a row; '' is an empty box. */
const wordRow = (ws: string[]) => <div style={{ display: 'flex', gap: '0.3em', justifyContent: 'center', flexWrap: 'wrap' }}>{ws.map((t, i) => <span key={i} style={{ border: '2px solid #22263a', borderRadius: '0.3em', padding: '0.25em 0.5em', minWidth: '3.4em', textAlign: 'center', fontWeight: 700 }}>{t || '\u00a0'}</span>)}</div>
/** An oblique cuboid with hidden edges dashed. */
const cuboid = (l: number, h: number, d: number, size = 11) => {
  const dx = d * 0.8, dy = d * 0.55, f: Pt[] = [[0, dy], [l, dy], [l, dy + h], [0, dy + h]]
  return G3({ w: l + dx, h: h + dy, polys: [{ pts: f, fill: '#fff' }, { pts: [[0, dy], [dx, 0], [l + dx, 0], [l, dy]], fill: '#fff' }, { pts: [[l, dy], [l + dx, 0], [l + dx, h], [l, dy + h]], fill: '#fff' }], segs: [{ a: [dx, 0], b: [dx, h], dash: true }, { a: [dx, h], b: [l + dx, h], dash: true }, { a: [dx, h], b: [0, dy + h], dash: true }] }, size)
}
const ell = (c: Pt, rx: number, ry: number, a: number, b: number, n = 24): Pt[] => Array.from({ length: n + 1 }, (_, i) => { const t = a + ((b - a) * i) / n; return [c[0] + rx * Math.cos(t), c[1] + ry * Math.sin(t)] as Pt })
/** An upright cylinder with the hidden back of the base dashed. */
const cyl = (rx: number, ht: number, size = 5, fill = '#fde7b0') => { const ry = rx * 0.36, t: Pt = [rx + 0.2, ry + 0.2], b: Pt = [rx + 0.2, ry + 0.2 + ht], back = ell(b, rx, ry, Math.PI, 2 * Math.PI, 12); return G3({ w: 2 * rx + 0.4, h: ht + 2 * ry + 0.4, polys: [{ pts: [...ell(t, rx, ry, Math.PI, 0), ...ell(b, rx, ry, 0, Math.PI)], fill }, { pts: ell(t, rx, ry, 0, 2 * Math.PI, 36), fill: '#fff' }], segs: back.slice(0, -1).map((p, k) => ({ a: p, b: back[k + 1], dash: true })) }, size) }

/** Picture-graph icons: a sprite name, or one of the drawn ones. */
const DRAWN: Record<string, ReactNode> = {
  star: <path d="M 5 0.4 L 6.2 3.6 L 9.6 3.7 L 6.9 5.8 L 7.9 9.2 L 5 7.2 L 2.1 9.2 L 3.1 5.8 L 0.4 3.7 L 3.8 3.6 Z" fill="#fff" stroke="#22263a" strokeWidth="0.6" strokeLinejoin="round" />,
  person: <g fill="#fff" stroke="#22263a" strokeWidth="0.6" strokeLinejoin="round"><circle cx="5" cy="2.2" r="1.7" /><path d="M 2.4 9.4 L 3.2 4.6 L 6.8 4.6 L 7.6 9.4 Z" /><path d="M 3.6 9.4 L 3.6 7 M 6.4 9.4 L 6.4 7" /></g>,
  fish: <g fill="#fff" stroke="#22263a" strokeWidth="0.6" strokeLinejoin="round"><path d="M 1.2 5 Q 4.6 1.6 7.6 5 Q 4.6 8.4 1.2 5 Z" /><path d="M 7.6 5 L 9.6 3 L 9.6 7 Z" /><circle cx="3.4" cy="4.4" r="0.4" fill="#22263a" /></g>,
  bowl: <g fill="#fff" stroke="#22263a" strokeWidth="0.6" strokeLinejoin="round"><path d="M 0.6 4.4 L 9.4 4.4 Q 9 8.6 5 8.6 Q 1 8.6 0.6 4.4 Z" /><path d="M 3.4 8.6 L 3.8 9.4 L 6.2 9.4 L 6.6 8.6" /><path d="M 3 4.2 Q 4 2.4 5 4.2 Q 6 2.4 7 4.2" fill="none" /></g>,
  circle: <circle cx="5" cy="5" r="4" fill="#fff" stroke="#22263a" strokeWidth="0.6" />,
  jackfruit: <g stroke="#22263a" strokeWidth="0.5"><ellipse cx="5" cy="5.4" rx="3.6" ry="4.2" fill="#c9d97a" />{[[3.6, 3.6], [6.2, 3.4], [4.9, 5.4], [3.4, 7], [6.4, 7]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="0.45" fill="#7a8a2e" strokeWidth="0" />)}<path d="M 5 1.2 L 5 0.2" /></g>,
  triangle: <path d="M 5 0.8 L 9.4 9 L 0.6 9 Z" fill="#fff" stroke="#22263a" strokeWidth="0.6" strokeLinejoin="round" />,
}
const ic = (k: string, size = 1.5) => (k in DRAWN ? <svg viewBox="0 0 10 10" style={{ width: `${size}em`, height: `${size}em`, display: 'inline-block', verticalAlign: 'middle' }} aria-hidden>{DRAWN[k]}</svg> : <Sprite name={k as SpriteName} size={size} />)
const icons = (k: string, n: number, size = 1.5) => Array.from({ length: n }, (_, j) => <span key={j}>{ic(k, size)}</span>)
const BD = '2px solid #22263a'
/** A picture graph: rows of [label, count]. `per` sets the key, e.g. '2 books'. */
const picG = (title: string, rows: [string, number][], k: string, per: string, o: { vertical?: boolean; size?: number } = {}) => {
  const z = o.size ?? 1.5, max = Math.max(...rows.map((r) => r[1]), 1)
  return (
    <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: '0.5em' }}>
      {title && <b style={{ fontSize: '1.05em' }}>{title}</b>}
      {o.vertical ? (
        <table style={{ borderCollapse: 'collapse' }}><tbody>
          <tr>{rows.map(([l, n]) => <td key={l} style={{ border: BD, borderBottom: 'none', verticalAlign: 'bottom', padding: '0.3em 0.6em', height: `${max * (z + 0.35) + 0.4}em` }}><div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.35em' }}>{icons(k, n, z)}</div></td>)}</tr>
          <tr>{rows.map(([l]) => <td key={l} style={{ border: BD, padding: '0.25em 0.6em', textAlign: 'center', fontWeight: 700, whiteSpace: 'nowrap' }}>{l}</td>)}</tr>
        </tbody></table>
      ) : (
        <table style={{ borderCollapse: 'collapse' }}><tbody>{rows.map(([l, n]) => (
          <tr key={l}><td style={{ border: BD, padding: '0.3em 0.8em', fontWeight: 700, whiteSpace: 'nowrap' }}>{l}</td><td style={{ border: BD, padding: '0.3em 0.6em', minWidth: `${max * (z + 0.35) + 0.6}em` }}><span style={{ display: 'inline-flex', gap: '0.35em', alignItems: 'center' }}>{icons(k, n, z)}</span></td></tr>
        ))}</tbody></table>
      )}
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4em' }}>Each {ic(k, z)} stands for {per}.</span>
    </div>
  )
}

export const FIGS: Record<string, () => ReactNode> = {
  // chapter 1
  'c1-q1': () => blocks(4, 0, 9),
  'c1-q6': () => boxes(['724', '714', '704', '', '684']),
  'c1-q9': () => dcards([8, 1, 3]),
  'c1-q15': () => boxes(['896', '689', '698', '869']),
  'c1-q17': () => boxes(['380', '390', '', '410', '']),
  'c1-q18': () => blocks(6, 1, 3),
  'c1-q21': () => <TableFig rows={[['Boxes of 100', 'Bags of 10', 'Loose buttons'], ['4', '7', '3']]} />,
  'c1-q24': () => dcards([9, 6, 0]),
  // chapter 2
  'c2-q8': () => colSum(['7□3', '258', '465'], '−'),
  'c2-q10': () => boxes(['436', '554', '346', '564']),
  'c2-q11': () => colSum(['427', '352', '□□□'], '+'),
  'c2-q12': () => colSum(['563', '247', '□□□'], '−'),
  'c2-q15': () => bond('', '356', '278'),
  'c2-q18': () => colSum(['3□6', '23□', '614'], '+'),
  'c2-q19': () => boxes(['560', '270', '830']),
  // chapter 3
  'c3-q1': () => groups('apple', 3, 5),
  'c3-q6': () => groups('cupcake', 5, 2, { box: true, per: 2 }),
  'c3-q12': () => array('heart', 3, 7),
  'c3-q15': () => row('grapes', 20, 1.7),
  'c3-q16': () => groups('orange', 6, 4, { per: 2 }),
  'c3-q17': () => groups('butterfly', 3, 6, { per: 3 }),
  'c3-q19': () => <div style={{ textAlign: 'center' }}>{array('egg', 2, 8, 1.5)}<div style={{ display: 'flex', gap: '0.8em', justifyContent: 'center', marginTop: '0.8em' }}>{Array.from({ length: 4 }, (_, i) => <div key={i} style={{ width: '4em', height: '2.6em', border: '2px solid #22263a', borderRadius: '0.5em', background: '#fff' }} />)}</div></div>,
  // chapter 4
  'c4-q1': () => labelled([
    G3({ w: 10, h: 10, polys: [{ pts: ring([5, 5], 4.8), fill: '#fff' }], segs: [{ a: [5, 5], b: [5, 0.2] }, { a: [5, 5], b: [9.8, 5] }, { a: [5, 5], b: [3.36, 9.51] }] }, 7),
    G3({ w: 8, h: 8, polys: [{ pts: sq(0, 0, 8, 8), fill: '#fff' }], segs: [{ a: [1.6, 0], b: [1.6, 8] }, { a: [4.2, 0], b: [4.2, 8] }, { a: [5.6, 0], b: [5.6, 8] }] }, 7),
    (() => { const hx = Array.from({ length: 6 }, (_, k): Pt => [5 + 4.8 * Math.cos((k * Math.PI) / 3), 5 + 4.8 * Math.sin((k * Math.PI) / 3)]); return G3({ w: 10, h: 10, polys: [{ pts: hx, fill: '#fff' }], segs: [{ a: hx[0], b: hx[3] }, { a: hx[1], b: hx[4] }, { a: hx[2], b: hx[5] }] }, 7) })(),
    G3({ w: 10, h: 9, polys: [{ pts: [[5, 0], [10, 9], [0, 9]], fill: '#fff' }], segs: [{ a: [2.2, 5], b: [7.8, 5] }, { a: [1, 7.2], b: [9, 7.2] }] }, 7),
  ], ['P', 'Q', 'R', 'S']),
  'c4-q2': () => pie(8, [1, 4, 6], 8),
  'c4-q7': () => cells(5, 2, [1, 4, 7]),
  'c4-q8': () => labelled([
    G3({ w: 8, h: 5, polys: [0, 1, 2, 3].map((i) => ({ pts: sq(i * 2, 0, 2, 5), fill: i === 2 ? SH : '#fff' })) }, 7),
    pie(3, [0], 7),
    G3({ w: 10, h: 5, polys: [0, 1, 2, 3, 4].map((i) => ({ pts: sq(i * 2, 0, 2, 5), fill: i === 0 ? SH : '#fff' })) }, 7),
    G3({ w: 6, h: 6, polys: [{ pts: [[0, 0], [6, 0], [3, 3]], fill: SH }, { pts: [[6, 0], [6, 6], [3, 3]], fill: '#fff' }, { pts: [[6, 6], [0, 6], [3, 3]], fill: SH }, { pts: [[0, 6], [0, 0], [3, 3]], fill: '#fff' }] }, 6),
  ], ['P', 'Q', 'R', 'S']),
  'c4-q9': () => labelled([cells(10, 1, [3, 7], 14), cells(10, 1, [0, 1, 2, 4, 5, 8], 14), cells(10, 1, [0, 1, 3, 4, 5, 6, 7, 9], 14), cells(10, 1, [1, 2, 5, 6, 8], 14)], ['P', 'Q', 'R', 'S']),
  'c4-q11': () => cells(3, 3, [1, 2, 3, 4, 8], 9),
  'c4-q17': () => cells(4, 2, [], 12),
  // chapter 5
  'c5-q1': () => coins([50, 20, 50, 10, 5, 10], 20),
  'c5-q5': () => <TableFig title="Bookshop prices" rows={[['Item', 'Price'], ['Ruler', '$2.35'], ['Sharpener', '$2.53'], ['Glue', '$2.05'], ['Pencils', '$2.50']]} />,
  'c5-q6': () => money([50, 10, 2, 2], [100, 20, 20, 5]),
  'c5-q15': () => tags([['Teddy bear', '$14.20', 'teddy'], ['Robot', '$21.04'], ['Kite', '$12.40', 'kite']]),
  'c5-q16': () => money([100, 5, 2], [100, 100, 50, 10, 10, 5]),
  'c5-q17': () => labelled([money([5, 5, 2], [100, 50, 20, 20, 5]), money([10, 2], [100, 50, 20, 10])], ['Set A', 'Set B']),
  'c5-q20': () => tags([['Football', '$28', 'soccer'], ['Comic', '$15', 'book'], ['Cap', '$19', 'cap'], ['Watch', '$36']]),
  // chapter 6
  'c6-q2': () => ruler2(12, [[2, 8, 'Pencil']]),
  'c6-q4': () => <TableFig rows={[['Rope', 'Length'], ['W', '98 m'], ['X', '109 m'], ['Y', '190 m'], ['Z', '91 m']]} />,
  'c6-q5': () => G3({
    w: 24, h: 10.4,
    polys: [{ pts: [[2.4, 10], [2.4, 4], [3.2, 3], [3.2, 2.2], [4.8, 2.2], [4.8, 3], [5.6, 4], [5.6, 10]], fill: '#cfe6fb' }, { pts: sq(3.1, 1.6, 1.8, 0.7), fill: '#e8423f' }, ...[0, 1, 2, 3].map((i) => ({ pts: sq(7, 8 - i * 2, 2, 2), fill: '#fde7b0' })),
      { pts: [[15, 10], [14.6, 8], [17.4, 8], [17, 10]], fill: '#f3b07c' }, ...[0, 72, 144, 216, 288].map((a) => ({ pts: ring([16 + 1.1 * Math.sin((a * Math.PI) / 180), 4.6 - 1.1 * Math.cos((a * Math.PI) / 180)], 0.9), fill: '#f8c8dc' })), { pts: ring([16, 4.6], 0.7), fill: '#ffd34d' }, ...[0, 1, 2].map((i) => ({ pts: sq(19.4, 8 - i * 2, 2, 2), fill: '#fde7b0' }))],
    segs: [{ a: [0, 10], b: [24, 10], dash: true }, { a: [16, 5.4], b: [16, 8], colour: '#3a8f4a' }],
    texts: [{ at: [6, 0.6], text: 'Bottle', bold: true }, { at: [18, 0.6], text: 'Flower', bold: true }],
  }, 18),
  'c6-q6': () => ruler2(15, [[3, 7, 'Key'], [1, 12, 'Crayon']]),
  'c6-q8': () => G3({
    w: 10, h: 8, grid: true,
    polys: ([[2, 8, 'A'], [0, 3, 'B'], [5, 9, 'C'], [1, 10, 'D']] as [number, number, string][]).map(([a, b], i) => ({ pts: sq(a, i * 2 + 0.7, b - a, 0.6), fill: SH })),
    texts: ([[2, 8, 'A'], [0, 3, 'B'], [5, 9, 'C'], [1, 10, 'D']] as [number, number, string][]).map(([a, b, t], i) => ({ at: [(a + b) / 2, i * 2 + 0.25] as Pt, text: t, bold: true, anchor: 'middle' as const })),
  }, 16),
  'c6-q13': () => ruler2(15, [[3, 12, 'Straw']]),
  'c6-q14': () => G3({
    w: 24, h: 12.6,
    polys: [{ pts: sq(1, 8.6, 4, 2), fill: '#d9dde6' }, { pts: sq(17, 9.6, 4, 1), fill: '#d9dde6' },
      ...[[3, 8.6, 6], [11, 10.6, 7], [19, 9.6, 5]].flatMap(([x, y, n]) => [{ pts: sq(x - 0.6, y - n + 2.4, 1.2, n - 2.4), fill: '#9bd18f' }, ...[0, 72, 144, 216, 288].map((a) => ({ pts: ring([x + 1 * Math.sin((a * Math.PI) / 180), y - n + 1.2 - 1 * Math.cos((a * Math.PI) / 180)], 0.8), fill: '#f8c8dc' })), { pts: ring([x, y - n + 1.2], 0.6), fill: '#ffd34d' }, ...Array.from({ length: n }, (_, i) => ({ pts: sq(x + 2.2, y - 1 - i, 1, 1), fill: '#fde7b0' }))])],
    segs: [{ a: [0, 10.6], b: [24, 10.6], dash: true }],
    texts: [{ at: [4, 11.8], text: 'Plant A', bold: true }, { at: [12, 11.8], text: 'Plant B', bold: true }, { at: [20, 11.8], text: 'Plant C', bold: true }],
  }, 18),
  'c6-q16': () => ruler2(15, [[9, 13, 'Sharpener'], [2, 9, 'Pencil']]),
  'c6-q17': () => <TableFig rows={[['Name', 'Height'], ['Ahmad', '128 cm'], ['Mei Ling', '135 cm'], ['Ravi', '119 cm'], ['Sarah', '131 cm']]} />,
  'c6-q19': () => <TableFig rows={[['From', 'To', 'Distance'], ['Home', 'MRT station', '365 m'], ['MRT station', 'Library', '248 m'], ['Home', 'Library', '520 m']]} />,
  'c6-q25': () => G3({
    w: 31, h: 7,
    polys: [...[0, 1, 2, 3, 4].map((i) => ({ pts: sq(i * 4, 2.4, 4, 2), fill: '#cfe6fb' })), { pts: sq(20, 2.4, 11, 2), fill: '#fde7b0' }],
    segs: [{ a: [0, 1.4], b: [31, 1.4] }, { a: [0, 1.4], b: [0, 2.1] }, { a: [31, 1.4], b: [31, 2.1] }, { a: [0, 5.4], b: [4, 5.4] }, { a: [0, 4.7], b: [0, 5.4] }, { a: [4, 4.7], b: [4, 5.4] }, { a: [20, 5.4], b: [31, 5.4] }, { a: [20, 4.7], b: [20, 5.4] }, { a: [31, 4.7], b: [31, 5.4] }],
    texts: [{ at: [15.5, 0.5], text: '31 m', bold: true }, { at: [2, 6.4], text: '4 m', bold: true }, { at: [25.5, 6.4], text: '?', bold: true }, ...[0, 1, 2, 3, 4].map((i) => ({ at: [i * 4 + 2, 3.4] as Pt, text: 'car', size: 0.8, anchor: 'middle' as const })), { at: [25.5, 3.4], text: 'lorry', size: 0.8, anchor: 'middle' }],
  }, 22),
  // chapter 7
  'c7-q2': () => onScale(<Sprite name="melon" size={2.2} />, dial(5, 12, 2, 1, 'kg')),
  'c7-q3': () => <TableFig rows={[['Thing', 'Mass'], ['bread', '415 g'], ['cheese', '154 g'], ['butter', '451 g'], ['jam', '145 g']]} />,
  'c7-q4': () => balance(['J'], ['K'], -1),
  'c7-q6': () => dial(230, 500, 100, 10, 'g'),
  'c7-q7': () => dial(650, 1000, 100, 50, 'g'),
  'c7-q8': () => labelled([balance(['K'], ['L'], 1, 11), balance(['L'], ['M'], -1, 11), balance(['K'], ['M'], -1, 11)], ['Balance 1', 'Balance 2', 'Balance 3']),
  'c7-q9': () => dial(16, 20, 5, 1, 'kg'),
  'c7-q12': () => balance(['R'], ['T'], 1),
  'c7-q13': () => dial(13, 20, 5, 1, 'kg'),
  'c7-q16': () => (dial(750, 1000, 200, 50, 'g')),
  'c7-q17': () => balance(['C'], ['500 g', '200 g', '100 g'], 0),
  'c7-q18': () => balance(['P', 'P'], ['5 kg', '2 kg', '1 kg'], 0),
  'c7-q19': () => <TableFig rows={[['', 'Left pan', 'Right pan'], ['Balance 1', '1 pencil case', '6 cubes'], ['Balance 2', '1 book', '3 pencil cases']]} />,
  // chapter 8
  'c8-q2': () => labelled([beaker(6, 10, 5, 1, 'ℓ', String, 7), beaker(2, 10, 5, 1, 'ℓ', String, 7), beaker(7, 10, 5, 1, 'ℓ', String, 7), beaker(4, 10, 5, 1, 'ℓ', String, 7)], ['P', 'Q', 'R', 'S']),
  'c8-q3': () => cupTable([['flask', 7], ['teapot', 5], ['vase', 8], ['pot', 9]]),
  'c8-q4': () => beaker(8, 10, 5, 1, 'ℓ'),
  'c8-q6': () => cupTable([['1 flask', 5]]),
  'c8-q8': () => labelled([beaker(6, 10, 5, 1, 'ℓ', String, 7.5), beaker(9, 10, 5, 1, 'ℓ', String, 7.5), beaker(4, 10, 5, 1, 'ℓ', String, 7.5)], ['X', 'Y', 'Z']),
  'c8-q10': () => labelled([beaker(14, 20, 10, 2, 'ℓ', String, 7), beaker(8, 20, 10, 2, 'ℓ', String, 7)], ['M', 'N']),
  'c8-q11': () => <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, auto)', gap: '0.6em 1em', justifyContent: 'center' }}>{Array.from({ length: 12 }, (_, i) => <span key={i}>{bottleIcon(1.6)}</span>)}</div>,
  'c8-q12': () => beaker(26, 40, 10, 2, 'ℓ'),
  'c8-q13': () => cupTable([['bottle', 3], ['jug', 7]]),
  'c8-q14': () => <TableFig rows={[['Tank', 'A', 'B', 'C'], ['Volume of water', '281 ℓ', '218 ℓ', '812 ℓ']]} />,
  'c8-q16': () => cupTable([['1 bottle', 2], ['1 basin', 5, 'bottle']]),
  'c8-q18': () => beaker(7, 12, 2, 1, 'ℓ'),
  'c8-q19': () => <TableFig rows={[['Container', 'A', 'B', 'C', 'D'], ['Volume', '8 ℓ', '6 ℓ', '9 ℓ', '12 ℓ']]} />,
  // chapter 9
  'c9-q1': () => clock(8, 27),
  'c9-q4': () => digital('3:07 pm'),
  'c9-q6': () => labelled([clock(8, 25, 6), clock(5, 40, 6), clock(4, 40, 6), clock(8, 5, 6)], ['Clock A', 'Clock B', 'Clock C', 'Clock D']),
  'c9-q8': () => fromTo([2, 15], [4, 50], ['Start', '2.15 p.m.'], ['End', '4.50 p.m.']),
  'c9-q11': () => clock(11, 14),
  'c9-q12': () => clock(9, 23),
  'c9-q16': () => clock(0, -1, 10, false),
  'c9-q18': () => G3({
    w: 30, h: 7.4,
    segs: [{ a: [0.6, 4.4], b: [29.4, 4.4] }, ...[2.4, 17, 27.2].map((x) => ({ a: [x, 3.8] as Pt, b: [x, 5] as Pt }))],
    paths: [{ d: 'M 2.6 3.8 Q 9.7 -0.6 16.8 3.8', fill: 'none' }, { d: 'M 17.2 3.8 Q 22.1 0.4 27 3.8', fill: 'none' }],
    texts: [{ at: [9.7, 0.9], text: '?', bold: true }, { at: [22.1, 1.2], text: '?', bold: true }, { at: [2.4, 6.3], text: '10.25 a.m.', size: 0.8 }, { at: [17, 6.3], text: '11.25 a.m.', size: 0.8 }, { at: [27.2, 6.3], text: '11.50 a.m.', size: 0.8 }],
  }, 22),
  'c9-q20': () => fromTo([4, 15], [4, 55], ['Start'], ['End']),
  'c9-q24': () => clock(6, 45),
  // chapter 10
  'c10-q1': () => { const c: Pt = [5, 11]; return G3({ w: 10, h: 12.6, polys: [{ pts: [[0.5, 11], [5, 0.4], [9.5, 11], ...ell(c, 4.5, 1.4, 0, Math.PI)], fill: '#fde7b0', sw: 0.2 }], segs: ell(c, 4.5, 1.4, Math.PI, 2 * Math.PI, 12).slice(0, -1).map((p, i) => ({ a: p, b: ell(c, 4.5, 1.4, Math.PI, 2 * Math.PI, 12)[i + 1], dash: true, sw: 0.16 })) }, 8) },
  'c10-q2': () => G3({ w: 8, h: 8, polys: [{ pts: shapePts('qtr', [4, 4], 3.6), fill: '#fff', sw: 0.15 }] }, 8),
  'c10-q5': () => seq(sh('hr qtl ci td', 'ABCD'), { size: 16 }),
  'c10-q6': () => seq(sh('sq* sq ci* ci sq* sq ci* ci sq* sq _'), { box: true, size: 26 }),
  'c10-q7': () => seq(sh('ci^ tu.* tu.* ci^ tu.* tu.* ci^ tu.*'), { size: 22 }),
  'c10-q8': () => G3({ w: 10, h: 17, polys: [{ pts: [[1, 6.4], [9, 6.4], [5, 16.6]], fill: '#f3d29b' }, { pts: arcPts([5, 6.4], -90, 90, 4), fill: '#f8c8dc' }, { pts: ring([5, 1.6], 1.3), fill: SH }] }, 6),
  'c10-q9': () => cuboid(12, 4, 4, 13),
  'c10-q11': () => cuboid(8, 6, 3.6, 10),
  'c10-q13': () => seq([...sh('hu qtl hd ci', 'ABCD'), { k: 'rc', s: 1, label: 'E' }], { size: 18 }),
  'c10-q14': () => seq(sh('tu tr td tu tr td tu tr'), { size: 22 }),
  'c10-q15': () => G3({ w: 14, h: 13, polys: [{ pts: sq(3.2, 10.6, 1.6, 2.4), fill: '#d9b48a' }, { pts: [[4, 6.4], [8, 10.6], [0, 10.6]], fill: '#9bd18f' }, { pts: [[4, 3.4], [7.2, 7], [0.8, 7]], fill: '#9bd18f' }, { pts: [[4, 0.4], [6.4, 3.6], [1.6, 3.6]], fill: '#9bd18f' }, { pts: ring([11.4, 2], 1.6), fill: '#ffd34d' }] }, 9),
  'c10-q16': () => wordRow(['cone', 'cube', 'cube', 'sphere', 'cone', 'cube', 'cube', 'sphere', 'cone', '']),
  'c10-q17': () => seq(sh('tu td* tu td* tu td tu td*', 'ABCDEFGH'), { cols: 4, size: 16 }),
  'c10-q18': () => seq([...sh('ci sq hd tu qtl', 'ABCDE'), { k: 'rc', label: 'F' }], { cols: 4, size: 16 }),
  'c10-q20': () => G3({ w: 26, h: 11, polys: [{ pts: shapePts('qbr', [3.2, 6], 2), fill: '#fde7b0' }, { pts: shapePts('qbl', [22.8, 6], 2), fill: '#fde7b0' }, { pts: sq(5.4, 1.4, 15.2, 6.8), fill: '#cfe6fb' }, ...[7.4, 11.6, 15.8].map((x) => ({ pts: sq(x, 2.6, 2.8, 2.8), fill: '#fff' })), { pts: arcPts([9, 8.2], 90, 270, 2.2), fill: SH }, { pts: arcPts([17, 8.2], 90, 270, 2.2), fill: SH }] }, 16),
  'c10-q21': () => seq(sh('tu.* sq. sq. tu.* sq. sq. tu.* sq. sq.'), { box: true, size: 24 }),
  'c10-q22': () => <TableFig title="Solids in Mani's model" rows={[['Solid', 'Number'], ['cube', '4'], ['cuboid', '3'], ['cylinder', '5'], ['cone', '2'], ['sphere', '1']]} />,
  'c10-q23': () => cyl(2.8, 12.6, 4.5),
  'c10-q24': () => G3({ w: 24, h: 15, polys: [{ pts: sq(2.4, 0.4, 2.4, 5), fill: '#d9dde6' }, { pts: sq(0.4, 5.4, 11.4, 5), fill: '#cfe6fb' }, { pts: sq(11.8, 1.4, 6.6, 6.6), fill: '#f8d3d3' }, { pts: sq(13.4, 3, 3.4, 3.4), fill: '#fff' }, { pts: sq(11.8, 8, 6.6, 4.4), fill: '#fde7b0' }, { pts: [[18.4, 8.4], [23.4, 10.2], [18.4, 12]], fill: '#fff' }, ...[3.2, 8.4, 15.2].map((x) => ({ pts: ring([x, 12.6], 2), fill: '#fff' }))] }, 15),
  'c10-q25': () => seq(sh('qbl qtl qtr qbr qbl qtl qtr qbr', 'ABCDEFGH'), { cols: 4, size: 16 }),
  // chapter 11
  'c11-q1': () => <span style={{ display: 'inline-flex', gap: '0.6em' }}>{icons('star', 4, 3)}</span>,
  'c11-q2': () => picG('Books read by four children', [['Ben', 5], ['Mei Ling', 3], ['Ravi', 6], ['Nadia', 4]], 'book', '2 books'),
  'c11-q4': () => picG('Drinks sold at a canteen stall', [['Milo', 4], ['Soya milk', 2], ['Orange', 5], ['Water', 3]], 'cup', '10 cups', { vertical: true }),
  'c11-q6': () => picG('Badges collected', [['Leo', 7], ['Huda', 4], ['Kumar', 6], ['Siti', 2]], 'star', '5 badges'),
  'c11-q8': () => picG('Fish caught at a fishing pond', [['Arif', 3], ['Daniel', 5], ['Wei Jie', 4]], 'fish', '2 fish', { vertical: true }),
  'c11-q9': () => picG('Visitors to the school library', [['Monday', 6], ['Tuesday', 3], ['Wednesday', 8], ['Thursday', 5], ['Friday', 4]], 'person', '10 visitors'),
  'c11-q11': () => <span style={{ display: 'inline-flex', gap: '0.6em' }}>{icons('heart', 6, 2.2)}</span>,
  'c11-q12': () => picG('Favourite ice cream flavours', [['Chocolate', 3], ['Vanilla', 5], ['Mango', 2], ['Strawberry', 6]], 'icecream', '5 pupils'),
  'c11-q16': () => picG('Beads Pei Shan has', [['Red', 7], ['Blue', 4], ['Green', 6], ['Yellow', 3]], 'marble', '2 beads'),
  'c11-q18': () => picG('Muffins sold at a bake sale', [['Monday', 4], ['Tuesday', 6], ['Wednesday', 2], ['Thursday', 6]], 'cupcake', '5 muffins', { vertical: true, size: 1.3 }),
  'c11-q19': () => picG('Favourite colours of some pupils', [['Red', 4], ['Blue', 6], ['Green', 3], ['Yellow', 2]], 'person', '10 pupils'),
  'c11-q20': () => picG('Books collected for a book drive', [['2A', 8], ['2B', 5], ['2C', 6]], 'book', '5 books'),
  'c11-q21': () => picG('Children at each activity at recess', [['Skipping', 6], ['Football', 9], ['Reading', 4], ['Drawing', 5]], 'person', '5 children'),
  'c11-q22': () => picG('Bowls of noodles sold at a food court', [['Stall A', 6], ['Stall B', 8], ['Stall C', 3]], 'bowl', '10 bowls'),
  'c11-q23': () => <div style={{ display: 'flex', gap: '2em', alignItems: 'flex-start', justifyContent: 'center', flexWrap: 'wrap' }}><TableFig title="Pets owned by pupils in 2B" rows={[['Pet', 'Number'], ['Cat', '8'], ['Dog', '12'], ['Rabbit', '6'], ['Hamster', '10']]} />{picG('Pets owned by pupils in 2B', [['Cat', 4], ['Dog', 6], ['Rabbit', 0], ['Hamster', 0]], 'circle', '2 pupils', { size: 1.3 })}</div>,
  'c11-q24': () => picG('Favourite hawker food of 60 pupils', [['Chicken rice', 4], ['Laksa', 0], ['Satay', 3], ['Roti prata', 2]], 'triangle', '5 pupils', { vertical: true }),
  // revision paper 1
  'x1-q5': () => coins([50, 20, 20, 10, 5], 16),
  'x1-q6': () => groups('cupcake', 4, 3),
  'x1-q9': () => cells(7, 1, [0, 1, 2], 16),
  'x1-q10': () => notes([10, 10, 5, 2], 18),
  'x1-q11': () => blocks(4, 0, 7),
  'x1-q16': () => dcards([6, 0, 9]),
  // revision paper 2
  'x2-q3': () => clock(3, 40),
  'x2-q4': () => cyl(4.4, 8, 7, '#cfe6fb'),
  'x2-q5': () => beaker(5, 10, 2, 1, 'ℓ'),
  'x2-q6': () => ruler2(15, [[3, 11, 'Ribbon']]),
  'x2-q7': () => dial(140, 500, 100, 10, 'g'),
  'x2-q9': () => seq(sh('sq ci ci tu sq ci ci'), { size: 20 }),
  'x2-q10': () => picG('How pupils travel to school', [['Bus', 5], ['Car', 7], ['MRT', 3], ['Walk', 4]], 'star', '2 pupils'),
  'x2-q14': () => dial(7, 10, 2, 1, 'kg'),
  'x2-q15': () => ruler2(15, [[0, 3, 'Sharpener'], [5, 14, 'Straw']]),
  'x2-q16': () => clock(10, 35),
  'x2-q17': () => beaker(13, 20, 2, 1, 'ℓ'),
  'x2-q18': () => G3({ w: 24, h: 13, polys: [{ pts: arcPts([9.6, 5], -90, 90, 4.4), fill: '#f8d3d3' }, { pts: ring([9.6, 2.8], 1.1), fill: SH }, { pts: sq(0.4, 5, 18.4, 4.4), fill: '#cfe6fb' }, { pts: [[18.8, 9.4], [21, 5], [23.4, 9.4]], fill: '#fde7b0' }, { pts: ring([4.4, 9.8], 1.9), fill: '#fff' }, { pts: ring([14.6, 9.8], 1.9), fill: '#fff' }] }, 15),
  'x2-q22': () => picG('Jackfruits sold', [['Monday', 6], ['Tuesday', 4], ['Wednesday', 7], ['Thursday', 3]], 'jackfruit', '5 jackfruits'),
}

export { W, DARK, cyl, ic, icons, picG, arcPts, cuboid, ell, seq, sh, shapePts, wordRow, balance, bond, bottleIcon, cupTable, fromTo, onScale, ruler2, blocks, cells, dcards, groups, array, row, pie, tags, money, labelled, shape }
