import type { ReactNode } from 'react'
import { Sprite, type SpriteName } from '../pixel'
import type { Pt } from './fig'
import { TableFig } from './fig'
import { arcPts, blocks, bond, groups, ic, ruler2, seq, sh } from './figs-p2'
import { G3, boxes, clock, coins, colSum, digital, notes, ring, ruler } from './figs-p3'
import { sq } from './figs-p4'
import { SH } from './figs-p5'

/** Diagrams for P1 practice, redrawn with new names and things. Keyed by question id. */

const DARK = '#22263a'
const BD = '2px solid #22263a'

/** A ten frame: `n` filled counters, then `h` hollow ones. */
const frame = (n: number, h = 0, size = 11) => G3({
  w: 10, h: 4,
  polys: [...Array.from({ length: 10 }, (_, k) => ({ pts: sq((k % 5) * 2, Math.floor(k / 5) * 2, 2, 2), fill: '#fff' })), ...Array.from({ length: n + h }, (_, k) => ({ pts: ring([(k % 5) * 2 + 1, Math.floor(k / 5) * 2 + 1], 0.7, 24), fill: k < n ? DARK : '#fff' }))],
}, size)
const frames = (...fs: ReactNode[]) => <div style={{ display: 'flex', gap: '1.2em', justifyContent: 'center', flexWrap: 'wrap' }}>{fs.map((f, i) => <span key={i}>{f}</span>)}</div>

/** A number track: a line with ticks, numbers under, an empty box for null. */
const track = (vals: (number | null)[], size?: number, hops?: [number, number, number?]) => {
  const n = vals.length, st = vals.some((v) => v !== null && v >= 10) ? 2.8 : 2, w = n * st + 1, x = (i: number) => i * st + 0.5 + st / 2, top = hops ? 2 : 0
  const hs = hops?.[2] ?? 1, arcs = hops ? Array.from({ length: (hops[1] - hops[0]) / hs }, (_, k) => { const a = x(hops[0] + k * hs), b = x(hops[0] + (k + 1) * hs); return { d: `M ${a} ${top + 0.6} Q ${(a + b) / 2} ${-1.2} ${b} ${top + 0.6}`, fill: 'none' } }) : []
  return G3({
    w, h: 3.6 + top,
    paths: arcs,
    segs: [{ a: [0, top + 1], b: [w, top + 1], arrow: true }, ...vals.map((_, i) => ({ a: [x(i), top + 0.5] as Pt, b: [x(i), top + 1.5] as Pt }))],
    polys: vals.flatMap((v, i) => (v === null ? [{ pts: sq(x(i) - 0.75, top + 2, 1.5, 1.5), fill: '#fff' }] : [])),
    texts: vals.flatMap((v, i) => (v === null ? [] : [{ at: [x(i), top + 2.75] as Pt, text: String(v), bold: true }])),
  }, size ?? Math.min(30, n * st * 1.25))
}
/** Children saying something: [name, words]. */
const talk = (ps: [string, string][]) => (
  <div style={{ display: 'flex', gap: '1.6em', justifyContent: 'center', alignItems: 'flex-end', flexWrap: 'wrap' }}>
    {ps.map(([name, said]) => (
      <div key={name} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.3em' }}>
        <div style={{ border: BD, borderRadius: '0.8em', padding: '0.4em 0.7em', background: '#fff', maxWidth: '9em', textAlign: 'center', fontWeight: 600, position: 'relative' }}>{said}</div>
        {ic('person', 3)}
        <b>{name}</b>
      </div>
    ))}
  </div>
)

/** Rows of pictures with a label in front: [label, sprite, count]. */
const rows = (rs: [string, SpriteName, number][], size = 1.5) => (
  <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '0.5em 0.8em', alignItems: 'center', justifyContent: 'center' }}>
    {rs.map(([l, s, n]) => [<b key={l + 'l'} style={{ textAlign: 'right' }}>{l}</b>, <span key={l + 'r'} style={{ display: 'flex', gap: '0.3em' }}>{Array.from({ length: n }, (_, i) => <Sprite key={i} name={s} size={size} />)}</span>])}
  </div>
)

/** Boxes holding pictures, named underneath: [name, sprite, count]. */
const inBoxes = (bs: [string, SpriteName, number][], size = 1.4, per = 4) => (
  <div style={{ display: 'flex', gap: '1em', justifyContent: 'center', alignItems: 'stretch', flexWrap: 'wrap' }}>
    {bs.map(([l, s, n], bi) => (
      <div key={bi} style={{ border: BD, borderRadius: '0.5em', padding: '0.5em', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', minWidth: '5em', gap: '0.4em' }}>
        <div style={{ display: 'grid', gridTemplateColumns: `repeat(${Math.min(per, Math.max(n, 1))}, auto)`, gap: '0.25em', minHeight: `${size}em` }}>{Array.from({ length: n }, (_, i) => <Sprite key={i} name={s} size={size} />)}</div>
        {l && <b>{l}</b>}
      </div>
    ))}
  </div>
)

/** A row of pictures, wrapping after `per`. */
const many = (s: SpriteName, n: number, per = 10, size = 1.6) => <div style={{ display: 'grid', gridTemplateColumns: `repeat(${Math.min(per, n)}, auto)`, gap: '0.35em', justifyContent: 'center' }}>{Array.from({ length: n }, (_, i) => <Sprite key={i} name={s} size={size} />)}</div>

const starPts = (c: Pt, r: number): Pt[] => Array.from({ length: 10 }, (_, i) => { const a = (i * Math.PI) / 5 - Math.PI / 2, rr = i % 2 ? r * 0.45 : r; return [c[0] + rr * Math.cos(a), c[1] + rr * Math.sin(a)] as Pt })
/** Stars in a row, the first `on` shaded; `box` draws a frame round them. */
const stars = (n: number, on = 0, o: { per?: number; box?: boolean; size?: number } = {}) => {
  const per = o.per ?? n, r = Math.ceil(n / per), w = per * 2.4 + (o.box ? 1 : 0), h = r * 2.4 + (o.box ? 1 : 0), p = o.box ? 0.5 : 0
  const at = (i: number): Pt => { const row = Math.floor(i / per), inRow = Math.min(per, n - row * per); return [p + (per - inRow) * 1.2 + (i % per) * 2.4 + 1.2, p + row * 2.4 + 1.2] }
  return G3({ w, h, polys: [...(o.box ? [{ pts: sq(0, 0, w, h), fill: '#fff' }] : []), ...Array.from({ length: n }, (_, i) => ({ pts: starPts(at(i), 1.05), fill: i < on ? SH : '#fff' }))] }, o.size ?? Math.min(22, w * 1.1))
}
/** Coloured beads: [count, colour] runs. */
const beads = (runs: [number, string][], per = 6, size?: number) => {
  const all = runs.flatMap(([n, c]) => Array<string>(n).fill(c)), r = Math.ceil(all.length / per), w = per * 2.4, h = r * 2.4
  return G3({ w, h, polys: all.map((c, i) => { const row = Math.floor(i / per), inRow = Math.min(per, all.length - row * per); return { pts: ring([(per - inRow) * 1.2 + (i % per) * 2.4 + 1.2, row * 2.4 + 1.2], 1, 32), fill: c } }) }, size ?? w * 1.1)
}
const RED = '#e8615f', BLUE = '#5b7fd6'

/** A picture that may be crossed out. */
const pic = (s: SpriteName, size: number, crossed = false, key?: number) => <span key={key} style={{ position: 'relative', display: 'inline-block', lineHeight: 0 }}><Sprite name={s} size={size} />{crossed && <svg viewBox="0 0 10 10" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} aria-hidden><path d="M 1 1 L 9 9 M 9 1 L 1 9" stroke={DARK} strokeWidth="1.3" strokeLinecap="round" /></svg>}</span>
/** n pictures in rows of `per`, the last k crossed out. */
const crossed = (s: SpriteName, n: number, k: number, per = 7, size = 1.7) => <div style={{ display: 'grid', gridTemplateColumns: `repeat(${per}, auto)`, gap: '0.4em', justifyContent: 'center' }}>{Array.from({ length: n }, (_, i) => pic(s, size, i >= n - k, i))}</div>
const ladybird = (size = 1.6) => <svg viewBox="0 0 10 10" style={{ width: `${size}em`, height: `${size}em` }} aria-hidden><circle cx="5" cy="2.4" r="1.6" fill={DARK} /><circle cx="5" cy="5.8" r="3.8" fill="#e8423f" stroke={DARK} strokeWidth="0.5" /><path d="M 5 2 L 5 9.6" stroke={DARK} strokeWidth="0.5" />{[[3.4, 4.6], [6.6, 4.6], [3.3, 7], [6.7, 7]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="0.6" fill={DARK} />)}</svg>
type Who = SpriteName | 'person' | 'fish' | 'ladybird'
/** Things in a row, with Left/Right at the ends, names under, an arrow over one, and where the front of a queue is. */
const lineUp = (who: Who, n: number, o: { names?: string[]; arrow?: number; front?: 'left' | 'right'; size?: number; ends?: boolean } = {}) => {
  const z = o.size ?? 1.7, one = () => (who === 'person' || who === 'fish' ? ic(who, z) : who === 'ladybird' ? ladybird(z) : <Sprite name={who} size={z} />)
  const end = (t: string, side: 'left' | 'right') => <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', fontWeight: 700, fontSize: '0.9em' }}>{o.front === side && <span>Front {side === 'left' ? '←' : '→'}</span>}<span>{t}</span></div>
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: '0.5em', justifyContent: 'center' }}>
      {o.ends !== false && end('Left', 'left')}
      {Array.from({ length: n }, (_, i) => (
        <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.15em' }}>
          <span style={{ fontWeight: 800, visibility: o.arrow === i ? 'visible' : 'hidden' }}>↓</span>
          {one()}
          {o.names && <span style={{ fontSize: '0.85em', fontWeight: 600 }}>{o.names[i]}</span>}
        </div>
      ))}
      {o.ends !== false && end('Right', 'right')}
    </div>
  )
}

/** n groups of ten (in boxes or bags) and some loose ones. */
const tens = (n: number, loose: number, s: SpriteName, size = 1.1) => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.6em' }}>
    {loose > 0 && <div style={{ display: 'flex', gap: '0.25em' }}>{Array.from({ length: loose }, (_, i) => <Sprite key={i} name={s} size={size * 1.1} />)}</div>}
    <div style={{ display: 'flex', gap: '0.6em', flexWrap: 'wrap', justifyContent: 'center', maxWidth: '30em' }}>{Array.from({ length: n }, (_, b) => <div key={b} style={{ border: BD, borderRadius: '0.4em', padding: '0.3em', display: 'grid', gridTemplateColumns: 'repeat(5, auto)', gap: '0.15em' }}>{Array.from({ length: 10 }, (_, i) => <Sprite key={i} name={s} size={size} />)}</div>)}</div>
  </div>
)
/** Part of a hundred chart starting at `from`, with some numbers left blank. */
const chart = (from: number, r: number, blank: number[]) => G3({
  w: 20, h: r * 2,
  polys: Array.from({ length: r * 10 }, (_, k) => ({ pts: sq((k % 10) * 2, Math.floor(k / 10) * 2, 2, 2), fill: blank.includes(from + k) ? '#fff4cf' : '#fff' })),
  texts: Array.from({ length: r * 10 }, (_, k) => from + k).filter((v) => !blank.includes(v)).map((v) => ({ at: [((v - from) % 10) * 2 + 1, Math.floor((v - from) / 10) * 2 + 1] as Pt, text: String(v), size: 0.9 })),
}, 24)

const bike = (size = 2.4) => <svg viewBox="0 0 20 12" style={{ width: `${size}em`, height: `${size * 0.6}em` }} aria-hidden><g fill="none" stroke={DARK} strokeWidth="1.2" strokeLinejoin="round"><circle cx="4.5" cy="7.5" r="3.6" /><circle cx="15.5" cy="7.5" r="3.6" /><path d="M 4.5 7.5 L 8 2.6 L 14 2.6 L 15.5 7.5 M 8 2.6 L 10 7.5 L 14 2.6 M 10 7.5 L 4.5 7.5 M 7 1.4 L 9.4 1.4 M 14 2.6 L 13.4 0.8 L 15.4 0.8" /></g></svg>
/** Empty containers to share into. */
const empties = (n: number, label: string, round = false) => <div style={{ display: 'flex', gap: '0.8em', justifyContent: 'center', flexWrap: 'wrap' }}>{Array.from({ length: n }, (_, i) => <div key={i} style={{ width: '4.4em', height: '3em', border: BD, borderRadius: round ? '50%' : '0.4em', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', fontSize: '0.9em', fontWeight: 700, paddingBottom: '0.15em', background: '#fff' }}>{label}</div>)}</div>
const share = (top: ReactNode, bottom: ReactNode) => <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9em', alignItems: 'center' }}>{top}<span style={{ fontSize: '1.4em', fontWeight: 800 }}>↓</span>{bottom}</div>
const money = (cs: number[], ns: number[] = []) => <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5em', alignItems: 'center' }}>{ns.length > 0 && notes(ns, Math.min(28, Math.max(7, ns.length * 6)))}{cs.length > 0 && coins(cs, Math.min(26, Math.max(5, cs.length * 4)))}</div>

/** Strips on a 1 cm square grid, one to a row with a gap row between: [start, length, label, kind]. p = crayon with a tip, r = ribbon with notched ends. */
type Strip = [number, number, string, ('p' | 'r' | 'b')?]
const strips = (cols: number, ss: Strip[], size?: number) => {
  const shape = ([a, n, , k]: Strip, i: number): Pt[] => {
    const y0 = i * 2 + 0.15, y1 = i * 2 + 0.85, m = i * 2 + 0.5, b = a + n
    if (k === 'p') return [[a, y0], [b - 0.8, y0], [b, m], [b - 0.8, y1], [a, y1]]
    if (k === 'r') return [[a, y0], [b, y0], [b - 0.3, m], [b, y1], [a, y1], [a + 0.3, m]]
    return sq(a, y0, n, 0.7)
  }
  return G3({ w: cols, h: ss.length * 2 - 1, grid: true, polys: ss.map((s, i) => ({ pts: shape(s, i), fill: s[3] === 'r' ? '#fde7b0' : SH })), texts: ss.map(([a, n, l], i) => ({ at: [a + n / 2, i * 2 + 0.5] as Pt, text: l, bold: true })) }, size ?? cols * 1.5)
}
/** A bottle standing on y = base. */
const bottlePts = (x: number, w: number, h: number, base: number): Pt[] => { const n = w * 0.38, a = x + (w - n) / 2, b = x + (w + n) / 2; return [[x, base], [x, base - h * 0.66], [a, base - h * 0.84], [a, base - h], [b, base - h], [b, base - h * 0.84], [x + w, base - h * 0.66], [x + w, base]] }
const bottles = (bs: [string, number, number][], size = 18) => {
  let x = 0.5
  const at = bs.map(([, w]) => { const r = x; x += w + 1.6; return r }), H = Math.max(...bs.map((b) => b[2])) + 0.5
  return G3({ w: x - 1.1, h: H + 1.6, polys: bs.flatMap(([, w, h], i) => [{ pts: bottlePts(at[i], w, h, H), fill: '#fff' }, { pts: sq(at[i], H - h * 0.55, w, h * 0.2), fill: SH }]), segs: [{ a: [0, H], b: [x - 1.1, H], dash: true }], texts: bs.map(([l, w], i) => ({ at: [at[i] + w / 2, H + 1] as Pt, text: l, bold: true })) }, size)
}
/** Children of different heights; one can stand on a box. */
const heights = (ks: [string, number, boolean?][]) => (
  <div style={{ display: 'flex', gap: '1.4em', justifyContent: 'center', alignItems: 'flex-end', borderBottom: '2px dashed #22263a', paddingBottom: 0, width: 'fit-content', margin: '0 auto' }}>
    {ks.map(([n, z, box]) => (
      <div key={n} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        {ic('person', z)}
        {box && <div style={{ width: '3.2em', height: '1.6em', border: BD, borderBottom: 'none', background: '#e3e6ec' }} />}
        <b style={{ position: 'relative', top: '1.6em', height: 0 }}>{n}</b>
      </div>
    ))}
  </div>
)
/** Shapes drawn on a G3 canvas: each [kind, points]. */
const shapes = (w: number, h: number, ps: Pt[][], shade: number[] = [], size?: number, extra: Partial<Parameters<typeof G3>[0]> = {}) => G3({ w, h, polys: ps.map((pts, i) => ({ pts, fill: shade.includes(i) ? SH : '#fff' })), ...extra }, size ?? Math.max(w, h) * 1.2)
const circ = (c: Pt, r: number) => ring(c, r, 48)
const tri = (a: Pt, b: Pt, c: Pt): Pt[] => [a, b, c]
const half = (c: Pt, r: number, from = -90): Pt[] => arcPts(c, from, from + 180, r)
/** Solid dots at every grid point. */
const dotPolys = (c: number, r: number) => Array.from({ length: (c + 1) * (r + 1) }, (_, k) => ({ pts: ring([k % (c + 1), Math.floor(k / (c + 1))], 0.09, 12), fill: DARK }))
/** A figure on a dot (or square) grid with an empty grid to copy it on. */
const copy = (c: number, r: number, pts: Pt[], dots = true) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: '1.2em', justifyContent: 'center' }}>
    {G3({ w: c, h: r, grid: !dots, polys: [...(dots ? dotPolys(c, r) : []), { pts, fill: 'none' }] }, c * 2)}
    <span style={{ fontSize: '1.6em', fontWeight: 800 }}>→</span>
    {G3({ w: c, h: r, grid: !dots, polys: dots ? dotPolys(c, r) : [] }, c * 2)}
  </div>
)
/** A picture graph. Rows are [label, count, icon]; with no icon the graph's icon is used. */
const pg = (title: string, rs: [string, number, string?][], icon: string, unit: string, o: { vertical?: boolean; size?: number } = {}) => {
  const z = o.size ?? 1.4, max = Math.max(...rs.map((r) => r[1]), 1), same = rs.every((r) => !r[2] || r[2] === icon)
  const ics = (n: number, k?: string) => Array.from({ length: n }, (_, j) => <span key={j}>{ic(k ?? icon, z)}</span>)
  const cell = { border: BD, padding: '0.3em 0.6em' }
  return (
    <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: '0.5em' }}>
      <b style={{ fontSize: '1.05em' }}>{title}</b>
      {o.vertical ? (
        <table style={{ borderCollapse: 'collapse' }}><tbody>
          <tr>{rs.map(([l, n, k]) => <td key={l} style={{ ...cell, borderBottom: 'none', verticalAlign: 'bottom', height: `${max * (z + 0.35) + 0.4}em` }}><div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.35em' }}>{ics(n, k)}</div></td>)}</tr>
          <tr>{rs.map(([l]) => <td key={l} style={{ ...cell, textAlign: 'center', fontWeight: 700, whiteSpace: 'nowrap' }}>{l}</td>)}</tr>
        </tbody></table>
      ) : (
        <table style={{ borderCollapse: 'collapse' }}><tbody>{rs.map(([l, n, k]) => (
          <tr key={l}><td style={{ ...cell, fontWeight: 700, whiteSpace: 'nowrap' }}>{l}</td><td style={{ ...cell, minWidth: `${max * (z + 0.35) + 0.6}em`, height: `${z + 0.6}em` }}><span style={{ display: 'inline-flex', gap: '0.35em', alignItems: 'center' }}>{ics(n, k)}</span></td></tr>
        ))}</tbody></table>
      )}
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4em' }}>Each {same ? ic(icon, z) : 'picture'} stands for 1 {unit}.</span>
    </div>
  )
}
/** Number cards; '' is an empty card. */
const cardsRow = (ts: string[]) => <div style={{ display: 'flex', gap: '0.5em', justifyContent: 'center', flexWrap: 'wrap' }}>{ts.map((t, i) => <span key={i} style={{ border: BD, borderRadius: '0.4em', padding: '0.35em 0.6em', minWidth: '2.6em', textAlign: 'center', fontWeight: 700, background: '#fff' }}>{t || '\u00a0'}</span>)}</div>
/** A robot made of shapes: squares, circles, a triangle, rectangles and half circles. */
const robot = () => shapes(14, 15, [sq(5, 0, 4, 4), circ([6.2, 1.3], 0.6), circ([7.8, 1.3], 0.6), tri([7, 2.2], [7.7, 3.3], [6.3, 3.3]), sq(3.5, 4.4, 7, 5), sq(6, 5.6, 2, 2), sq(0.6, 5, 2.8, 1.2), sq(10.6, 5, 2.8, 1.2), sq(4.6, 9.4, 1.8, 3.6), sq(7.6, 9.4, 1.8, 3.6), half([5.5, 14.6], 1.6), half([8.5, 14.6], 1.6)], [], 9)

export const FIGS: Record<string, () => ReactNode> = {
  // chapter 1
  'c1-q1': () => many('duck', 9, 5),
  'c1-q3': () => frames(frame(10), frame(6)),
  'c1-q4': () => blocks(0, 1, 8, 7),
  'c1-q5': () => boxes(['11', '13', '15', '20']),
  'c1-q6': () => track([10, 11, 12, null, 14, 15, 16]),
  'c1-q7': () => frames(frame(10), frame(10)),
  'c1-q8': () => rows([['umbrellas', 'umbrella', 8], ['hats', 'hat', 8]]),
  'c1-q9': () => beads([[13, BLUE]], 7),
  'c1-q11': () => blocks(0, 1, 9, 7),
  'c1-q13': () => talk([['Arvind', '18 is greater than 15.'], ['Lena', '12 is greater than 20.']]),
  'c1-q14': () => boxes(['12', '20', '8', '16']),
  'c1-q15': () => inBoxes([['Box A', 'marble', 7], ['Box B', 'marble', 10], ['Box C', 'marble', 5]]),
  'c1-q16': () => track([5, 6, null, 8, 9, 10, 11, null, 13, 14, null, 16, 17], 30),
  'c1-q17': () => rows([['pears', 'pear', 12], ['apples', 'apple', 8]], 1.4),
  'c1-q18': () => stars(9, 0, { per: 5, box: true }),
  'c1-q19': () => talk([['Irfan', 'I have 14 badges.'], ['Jade', 'I have 11 badges.'], ['Chen', 'I have 17 badges.']]),
  'c1-q20': () => rows([['Xin Yi', 'marble', 10], ['Jun', 'marble', 13]], 1.3),
  'c1-q21': () => <div style={{ display: 'flex', gap: '1.4em', alignItems: 'center', justifyContent: 'center' }}><div style={{ border: BD, borderRadius: '0.6em', padding: '0.5em', background: '#f3e2c4' }}>{many('egg', 10, 5, 1.6)}</div>{many('egg', 4, 4, 1.6)}</div>,
  // chapter 2
  'c2-q1': () => <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5em', alignItems: 'center' }}>{many('car', 4, 4, 2)}{many('bus', 3, 3, 2)}</div>,
  'c2-q2': () => bond('10', '6', ''),
  'c2-q3': () => frame(8),
  'c2-q4': () => bond('', '7', '0'),
  'c2-q5': () => bond('12', '', '4'),
  'c2-q7': () => bond('6', '2', '4'),
  'c2-q8': () => beads([[3, RED], [8, BLUE]], 6),
  'c2-q9': () => bond('7', '3', ''),
  'c2-q10': () => bond('', '5', '4'),
  'c2-q11': () => stars(8, 6),
  'c2-q12': () => frames(frame(10), frame(0, 7)),
  'c2-q13': () => frame(1),
  'c2-q14': () => inBoxes([['Box A', 'ball', 9], ['Box B', 'ball', 0]], 1.4, 5),
  'c2-q15': () => bond('9', '7', '2'),
  'c2-q16': () => bond('13', '', '8'),
  'c2-q17': () => bond('10', '7', '3'),
  'c2-q18': () => boxes(['4', '9', '3', '5', '1']),
  'c2-q19': () => bond('14', '10', ''),
  'c2-q20': () => <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5em', alignItems: 'center' }}>{many('pear', 6, 6, 1.8)}{many('orange', 7, 7, 1.8)}</div>,
  'c2-q21': () => bond('15', '8', ''),
  'c2-q22': () => bond('12', '', '5'),
  // chapter 3
  'c3-q1': () => inBoxes([['', 'chick', 5], ['', 'chick', 4]], 1.5, 5),
  'c3-q2': () => track([5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], 30, [3, 8]),
  'c3-q3': () => frames(frame(7, 3), frame(0, 2)),
  'c3-q4': () => crossed('cupcake', 14, 6),
  'c3-q8': () => bond('11', '7', '4'),
  'c3-q10': () => crossed('apple', 16, 7, 8),
  'c3-q11': () => frames(frame(9, 1), frame(0, 5)),
  'c3-q12': () => track([10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20], 30),
  'c3-q13': () => rows([['boats', 'boat', 13], ['cars', 'car', 8]], 1.4),
  'c3-q14': () => bond('17', '9', '8'),
  'c3-q16': () => inBoxes([['Jar A', 'sweet', 6], ['Jar B', 'sweet', 4], ['Jar C', 'sweet', 7]], 1.4, 3),
  'c3-q17': () => boxes(['4', '9', '2', '6', '3']),
  'c3-q18': () => talk([['Elena', '6 + 9 = 15'], ['Yusof', '16 − 9 = 8']]),
  'c3-q19': () => inBoxes([['hens', 'hen', 8], ['ducks', 'duck', 9]], 1.5, 5),
  'c3-q20': () => crossed('biscuit', 16, 9, 8),
  'c3-q21': () => rows([['Lena', 'book', 14], ['Elena', 'book', 6]], 1.4),
  'c3-q22': () => bond('', '9', '5'),
  // chapter 4
  'c4-q1': () => boxes(['6th']),
  'c4-q2': () => lineUp('car', 8, { names: ['Abu', 'Bea', 'Cai', 'Ian', 'Eli', 'Fei', 'Gus', 'Hal'] }),
  'c4-q3': () => lineUp('fish', 6, { size: 2.4, names: ['Bob', 'Coco', 'Dot', 'Finn', 'Goldie', 'Nemo'] }),
  'c4-q4': () => lineUp('butterfly', 8, { arrow: 4 }),
  'c4-q5': () => lineUp('person', 7, { names: ['Ivy', 'Jun', 'Kai', 'Lina', 'Max', 'Nur', 'Oli'], front: 'right' }),
  'c4-q7': () => lineUp('person', 10, { arrow: 2, size: 1.5 }),
  'c4-q10': () => lineUp('tulip', 8),
  'c4-q11': () => lineUp('ladybird', 9),
  'c4-q12': () => lineUp('person', 6, { names: ['Aisha', 'Leo', 'Chloe', 'Dev', 'Ella', 'Faiz'] }),
  'c4-q13': () => boxes(['S', 'I', 'N', 'G', 'A', 'P', 'O', 'R', 'E']),
  'c4-q14': () => lineUp('person', 8, { names: ['Gina', 'Hari', 'Iris', 'Jay', 'Kim', 'Lee', 'Mona', 'Ned'], front: 'left', size: 1.5 }),
  'c4-q15': () => lineUp('person', 7, { arrow: 2 }),
  'c4-q16': () => lineUp('person', 6, { names: ['Uma', 'Vic', 'Gwen', 'Wen', 'Xia', 'Yan'], front: 'right' }),
  'c4-q17': () => boxes(['12', '7', '19', '4', '15', '10']),
  'c4-q18': () => boxes(['fifth', 'second', 'fourth', 'first', 'third']),
  'c4-q20': () => lineUp('stool', 10, { arrow: 6, size: 1.5 }),
  'c4-q21': () => lineUp('person', 8),
  // chapter 5
  'c5-q1': () => tens(3, 4, 'ball'),
  'c5-q3': () => blocks(0, 5, 2, 9),
  'c5-q5': () => boxes(['69', '17', '71', '70']),
  'c5-q7': () => boxes(['20', '25', '30', '', '40']),
  'c5-q9': () => tens(6, 5, 'marble', 1),
  'c5-q13': () => boxes(['54', '47', '40', '51']),
  'c5-q14': () => boxes(['63', '36', '60', '39']),
  'c5-q15': () => blocks(0, 7, 9, 11),
  'c5-q16': () => track([60, 65, null, 75, 80, null, 90, null, 100], 28),
  'c5-q17': () => boxes(['58', '56', '54', '', '50', '48', '']),
  'c5-q18': () => chart(61, 3, [74, 86, 90]),
  'c5-q19': () => tens(6, 8, 'biscuit', 1),
  'c5-q20': () => boxes(['4', '7', '2']),
  'c5-q21': () => talk([['Irfan', 'I have 4 tens and 5 ones.'], ['Leo', 'I have 54 beads.']]),
  'c5-q22': () => boxes(['61', '63', '65', '67', '']),
  // chapter 6
  'c6-q1': () => blocks(0, 3, 4, 8),
  'c6-q5': () => colSum(['27', '46', '□□'], '+'),
  'c6-q6': () => colSum(['64', '28', '□□'], '−'),
  'c6-q9': () => blocks(0, 5, 2, 9),
  'c6-q10': () => colSum(['46', '38', '□□'], '+'),
  'c6-q11': () => colSum(['80', '36', '□□'], '−'),
  'c6-q14': () => colSum(['3□', '□8', '82'], '+'),
  'c6-q17': () => boxes(['26', '39', '44', '15', '52']),
  'c6-q18': () => talk([['Lin', '56 + 3 = 86'], ['Kiran', '56 + 30 = 86']]),
  'c6-q19': () => tens(3, 8, 'marble', 1),
  'c6-q20': () => tens(7, 2, 'tart', 1),
  'c6-q21': () => talk([['Nadia', 'I have 64 badges.'], ['Jun Kai', 'I have 31 badges.']]),
  'c6-q22': () => bond('', '54', '20'),
  // chapter 7
  'c7-q1': () => groups('tulip', 3, 6, { per: 3 }),
  'c7-q2': () => inBoxes([['Jar A', 'sweet', 6], ['Jar B', 'sweet', 6], ['Jar C', 'sweet', 5], ['Jar D', 'sweet', 6]], 1.3, 3),
  'c7-q4': () => groups('bee', 2, 7, { per: 3 }),
  'c7-q5': () => <div style={{ display: 'flex', gap: '0.6em', justifyContent: 'center', flexWrap: 'wrap' }}>{Array.from({ length: 6 }, (_, i) => <span key={i}>{bike()}</span>)}</div>,
  'c7-q7': () => share(many('apple', 12, 6), empties(4, 'basket')),
  'c7-q8': () => many('soccer', 14, 7, 1.8),
  'c7-q9': () => groups('mushroom', 4, 4, { per: 2 }),
  'c7-q10': () => groups('duck', 3, 7, { per: 3 }),
  'c7-q11': () => groups('book', 8, 3, { per: 1 }),
  'c7-q12': () => empties(3, '', true),
  'c7-q13': () => beads([[20, BLUE]], 10),
  'c7-q14': () => many('kite', 18, 9),
  'c7-q15': () => share(many('sweet', 16, 8), empties(4, 'bag')),
  'c7-q16': () => groups('chick', 5, 3),
  'c7-q17': () => track(Array.from({ length: 25 }, (_, i) => i), 32, [0, 24, 4]),
  'c7-q18': () => inBoxes([['', 'plum', 4], ['', 'plum', 4], ['', 'plum', 3], ['', 'plum', 3]], 1.5, 2),
  'c7-q19': () => inBoxes(Array.from({ length: 5 }, (): [string, SpriteName, number] => ['', 'mango', 6]), 1.3, 3),
  'c7-q20': () => inBoxes(Array.from({ length: 8 }, (): [string, SpriteName, number] => ['', 'bun', 4]), 1.3, 2),
  'c7-q21': () => share(many('biscuit', 20, 5), empties(5, 'plate', true)),
  'c7-q22': () => <div style={{ display: 'grid', gridTemplateColumns: 'repeat(9, auto)', gap: '0.4em', justifyContent: 'center' }}>{Array.from({ length: 18 }, (_, i) => <span key={i}>{ic('person', 2)}</span>)}</div>,
  // chapter 8
  'c8-q1': () => money([50]),
  'c8-q3': () => money([20, 10, 5]),
  'c8-q4': () => money([100]),
  'c8-q5': () => money([], [10, 10, 2]),
  'c8-q7': () => money([50]),
  'c8-q9': () => money([50, 20, 20, 5]),
  'c8-q10': () => money([], [10, 10, 5, 2, 2]),
  'c8-q11': () => money([100]),
  'c8-q12': () => money([5, 5, 5, 5, 5, 5]),
  'c8-q13': () => money([], [50]),
  'c8-q14': () => money([50, 20, 5, 20, 10]),
  'c8-q15': () => money([], [10]),
  'c8-q16': () => money([50, 20, 10]),
  'c8-q17': () => money([], [10, 10, 10, 10, 5]),
  'c8-q18': () => money([], [50, 10, 5, 5, 2]),
  'c8-q19': () => money([50, 20, 5]),
  'c8-q20': () => money([], [10, 10, 5, 2]),
  'c8-q21': () => money([], [10, 10]),
  'c8-q22': () => money([], [10, 10, 10, 10, 5, 5, 2, 2]),
  // chapter 9
  'c9-q1': () => strips(12, [[0, 6, 'A', 'p'], [0, 9, 'B', 'p'], [0, 10, 'C', 'p'], [0, 4, 'D', 'p']]),
  'c9-q2': () => heights([['Ivy', 2.6], ['Leo', 2.2, true], ['Cal', 3.6], ['Dee', 2.2]]),
  'c9-q3': () => ruler(8, [[0, 4, '']]),
  'c9-q5': () => ruler(10, [[2, 8, '']]),
  'c9-q7': () => strips(10, [[1, 7, 'A'], [3, 4, 'B'], [0, 6, 'C'], [4, 5, 'D']]),
  'c9-q8': () => ruler(10, [[0, 7.8, '']]),
  'c9-q9': () => ruler(12, [[0, 9, '']]),
  'c9-q10': () => ruler(8, [[1, 6, '']]),
  'c9-q11': () => strips(10, [[0, 9, 'ribbon', 'r'], [0, 6, 'crayon', 'p']]),
  'c9-q12': () => bottles([['P', 2.2, 4.2], ['Q', 1.4, 2.4], ['R', 3, 6], ['S', 2, 4.6]]),
  'c9-q13': () => ruler2(12, [[0, 7, 'crayon'], [8, 11, 'clip']]),
  'c9-q14': () => strips(10, [[2, 8, 'E', 'r'], [0, 5, 'F', 'r'], [4, 6, 'G', 'r']]),
  'c9-q16': () => <TableFig rows={[['Name', 'Length of crayon'], ['Ravi', '14 cm'], ['Nur', '11 cm'], ['Hong', '16 cm']]} />,
  'c9-q17': () => ruler(14, [[4, 12, '']]),
  'c9-q18': () => strips(12, [[0, 10, 'X'], [2, 7, 'Y']]),
  'c9-q19': () => ruler(16, [[0, 15, '']]),
  'c9-q20': () => ruler2(13, [[0, 7, 'crayon'], [2, 12, 'ribbon']]),
  'c9-q21': () => ruler2(14, [[0, 13, "Irfan's crayon"]]),
  'c9-q22': () => G3({
    w: 15, h: 13.6,
    polys: [{ pts: bottlePts(0.2, 5, 11, 12), fill: '#fff' }, { pts: sq(0.2, 6.5, 5, 2.4), fill: SH }, ...Array.from({ length: 11 }, (_, i) => ({ pts: sq(5.8, 11 - i, 1, 1), fill: '#fff' })), { pts: bottlePts(8.6, 3.6, 7, 12), fill: '#fff' }, { pts: sq(8.6, 8.6, 3.6, 1.6), fill: SH }, ...Array.from({ length: 7 }, (_, i) => ({ pts: sq(12.8, 11 - i, 1, 1), fill: '#fff' }))],
    segs: [{ a: [0, 12], b: [15, 12], dash: true }],
    texts: [{ at: [2.7, 13.1], text: 'A', bold: true }, { at: [10.4, 13.1], text: 'B', bold: true }],
  }, 15),
  // chapter 10
  'c10-q1': () => clock(4, 0),
  'c10-q2': () => clock(7, 30),
  'c10-q3': () => clock(0, 45, 9, false),
  'c10-q4': () => <Sprite name="sun" size={3.4} />,
  'c10-q5': () => clock(1, 40),
  'c10-q6': () => digital('4:05'),
  'c10-q7': () => clock(11, 20),
  'c10-q9': () => clock(3, 25),
  'c10-q10': () => clock(0, -1, 9, false),
  'c10-q11': () => clock(2, 35, 9, true, false),
  'c10-q13': () => digital('10:20'),
  'c10-q14': () => clock(5, 0),
  'c10-q15': () => clock(4, 30),
  'c10-q16': () => <TableFig title="TV shows" rows={[['Show', 'Starts at'], ['Cartoons', '4:00 pm'], ['News', '5:00 pm'], ['Quiz Time', '5:30 pm'], ['Movie', '6:30 pm']]} />,
  'c10-q18': () => clock(3, 55),
  'c10-q19': () => clock(2, 0),
  'c10-q21': () => clock(8, 15),
  'c10-q22': () => clock(0, -1, 9, false),
  // chapter 11
  'c11-q1': () => shapes(3, 5, [sq(0, 0, 3, 5)], [], 5),
  'c11-q2': () => shapes(5, 5, [[[0, 0], ...arcPts([0, 0], 90, 180, 5)]], [], 6),
  'c11-q3': () => seq(sh('sq rc td sq ci rc sq hu'), { cols: 4, size: 16 }),
  'c11-q4': () => shapes(6, 6, [sq(0, 0, 6, 6), tri([0, 0], [6, 0], [6, 6])], [1], 6),
  'c11-q6': () => shapes(10, 5, [[[5, 5], ...arcPts([5, 5], 270, 360, 5)], [[5, 5], ...arcPts([5, 5], 0, 90, 5)]], [0], 9),
  'c11-q7': () => shapes(12, 14.6, [tri([6, 0], [8, 4], [4, 4]), tri([4, 8], [4, 12], [1, 12]), tri([8, 8], [8, 12], [11, 12]), tri([4.8, 12], [7.2, 12], [6, 14.6]), sq(4, 4, 4, 8), circ([6, 6], 1.1), sq(5.2, 8.4, 1.6, 1.6)], [], 9),
  'c11-q8': () => robot(),
  'c11-q9': () => robot(),
  'c11-q10': () => seq(sh('ci qtr tu hr', 'ABCD'), { size: 13 }),
  'c11-q11': () => shapes(8, 4, [sq(0, 0, 8, 4)], [], 8),
  'c11-q12': () => seq(sh('qbl hu sq qbr ci'), { size: 16 }),
  'c11-q13': () => seq(sh('ci tu hd rc qtl', 'ABCDE'), { size: 16 }),
  'c11-q14': () => shapes(12, 13, [half([6, 8], 5, 90), sq(5.6, 0, 0.8, 8), tri([5.5, 1.5], [5.5, 7], [1.5, 7]), tri([6.5, 1], [6.5, 7], [10.5, 7]), circ([8.6, 9.6], 0.6)], [], 9),
  'c11-q15': () => shapes(10, 10, [sq(3.2, 5, 3.6, 5), half([5, 5], 5)], [], 7),
  'c11-q16': () => G3({ w: 4, h: 2, polys: [{ pts: sq(0, 0, 4, 2), fill: 'none' }, ...dotPolys(4, 2)] }, 10),
  'c11-q17': () => copy(4, 4, [[0, 1], [2, 1], [2, 0], [4, 2], [2, 4], [2, 3], [0, 3]]),
  'c11-q18': () => copy(4, 4, [[1, 4], [1, 1], [2, 0], [3, 1], [3, 4]], false),
  'c11-q19': () => shapes(14, 14, [sq(0, 4, 3, 10), sq(11, 4, 3, 10), tri([1.5, 0], [3, 4], [0, 4]), tri([12.5, 0], [14, 4], [11, 4]), sq(3, 6, 8, 8), sq(0.75, 6.5, 1.5, 1.5), sq(11.75, 6.5, 1.5, 1.5), half([7, 14], 1.6)], [], 10),
  'c11-q20': () => shapes(19, 4.4, [0, 1, 2, 3].flatMap((i) => [half([2.2 + i * 4.8, 2.2], 2.1), half([2.2 + i * 4.8, 2.2], 2.1, 90)]), [1, 3, 5, 7], 16),
  'c11-q21': () => seq(sh('ci*^ tu. hu. sq*^ ci*. tu^ qbl.', 'ABCDEFG'), { size: 20 }),
  'c11-q22': () => shapes(13.4, 9.8, [sq(1.4, 1.4, 1.4, 2.6), sq(0, 4, 7, 4), sq(7, 1, 4, 4), sq(8, 2, 2, 2), sq(7, 5, 4, 3), tri([11, 5.5], [13.4, 6.5], [11, 7.5]), circ([2, 8.6], 1.2), circ([5, 8.6], 1.2), circ([9, 8.6], 1.2)], [], 11),
  // chapter 12
  'c12-q1': () => pg('Things in the lost-and-found box', [['Hat', 5, 'hat'], ['Mitten', 3, 'mitten'], ['Sock', 7, 'sock'], ['Cap', 4, 'cap']], 'hat', 'thing'),
  'c12-q2': () => pg('Favourite games of Class 1A', [['Football', 6], ['Badminton', 4], ['Tennis', 3]], 'star', 'pupil'),
  'c12-q3': () => pg('Animals in a picture book', [['Lion', 4], ['Zebra', 6], ['Monkey', 8], ['Elephant', 3]], 'star', 'animal', { vertical: true, size: 1.2 }),
  'c12-q4': () => pg('Children playing each game', [['Skipping', 5], ['Hopscotch', 3], ['Catching', 7], ['Beads', 4]], 'person', 'child'),
  'c12-q5': () => pg('Eggs laid by three hens', [['Hen A', 6], ['Hen B', 9], ['Hen C', 4]], 'egg', 'egg'),
  'c12-q6': () => pg('Snacks at a party', [['Muffin', 5, 'cupcake'], ['Waffle', 4, 'bread'], ['Cookie', 8, 'biscuit']], 'cupcake', 'snack'),
  'c12-q7': () => pg('Fruits Ann ate this week', [['Pear', 3, 'pear'], ['Apple', 6, 'apple'], ['Orange', 3, 'orange'], ['Banana', 5, 'banana']], 'pear', 'fruit', { vertical: true }),
  'c12-q8': () => pg('Vehicles that passed the school', [['Bus', 5], ['Lorry', 9], ['Van', 2], ['Bicycle', 6]], 'star', 'vehicle', { size: 1.2 }),
  'c12-q9': () => pg("Things on Mrs Ho's table", [['Book', 6, 'book'], ['Cup', 2, 'cup'], ['Pear', 9, 'pear'], ['Bell', 1, 'bell']], 'book', 'thing', { size: 1.2 }),
  'c12-q10': () => pg('Favourite colours of Class 1D', [['Red', 7], ['Blue', 9], ['Green', 4], ['Yellow', 6]], 'star', 'pupil', { vertical: true, size: 1.1 }),
  'c12-q11': () => pg('Badges Lena got', [['Monday', 3], ['Tuesday', 5], ['Wednesday', 2], ['Thursday', 6], ['Friday', 4]], 'heart', 'badge'),
  'c12-q12': () => pg('Animals in a garden', [['Snail', 8, 'snail'], ['Rabbit', 6, 'rabbit'], ['Ladybird', 10, 'ladybug'], ['Butterfly', 3, 'butterfly']], 'snail', 'animal', { size: 1.2 }),
  'c12-q13': () => pg('Balloons Mrs Teo sold', [['Red', 4], ['Yellow', 5], ['Blue', 0], ['Green', 0]], 'balloon', 'balloon', { size: 1.5 }),
  'c12-q14': () => pg('Balls in the PE store', [['Football', 5, 'soccer'], ['Basketball', 4, 'basketball'], ['Tennis ball', 8, 'ball']], 'soccer', 'ball', { size: 1.2 }),
  'c12-q15': () => pg('Fruits sold in the morning', [['Mango', 4], ['Durian', 2], ['Pineapple', 6], ['Watermelon', 3]], 'star', 'fruit'),
  'c12-q16': () => pg('Children who walk to school', [['1A', 5], ['1B', 8], ['1C', 3], ['1D', 6]], 'person', 'child'),
  'c12-q17': () => pg('Toys in the toy box', [['Robot', 6], ['Puppet', 4], ['Teddy bear', 6], ['Ball', 2]], 'star', 'toy'),
  'c12-q18': () => pg('Biscuits baked by four children', [['Mia', 5], ['Leo', 7], ['Tessa', 0], ['Ian', 4]], 'biscuit', 'biscuit'),
  'c12-q19': () => pg("Animals in Noah's comic", [['Rabbit', 9, 'rabbit'], ['Pig', 6, 'pig'], ['Owl', 3, 'owl']], 'rabbit', 'animal', { size: 1.2 }),
  'c12-q20': () => pg('Pupils who borrowed library books', [['Monday', 7], ['Tuesday', 4], ['Wednesday', 9], ['Thursday', 5]], 'star', 'pupil', { vertical: true, size: 1.1 }),
  'c12-q21': () => pg('Popsicles four children have', [['Ali', 8], ['Nisha', 5], ['Prakash', 9], ['Dina', 4]], 'popsicle', 'popsicle', { size: 1.2 }),
  'c12-q22': () => pg('Animals on the farm', [['Hen', 6, 'hen'], ['Cow', 3, 'cow'], ['Sheep', 5, 'sheep']], 'hen', 'animal'),
  // paper 1
  'x1-q1': () => many('ladybug', 17, 9, 1.5),
  'x1-q2': () => blocks(0, 4, 9, 10),
  'x1-q3': () => lineUp('person', 6, { names: ['Amira', 'Bella', 'Chen', 'Nisha', 'Eli', 'Farah'] }),
  'x1-q4': () => frames(frame(8, 2), frame(0, 5)),
  'x1-q5': () => shapes(6, 12, [sq(2.3, 5, 1.4, 7), circ([3, 3], 3)], [], 4.5),
  'x1-q6': () => clock(7, 25),
  'x1-q7': () => money([50, 20, 10, 10, 5]),
  'x1-q8': () => share(beads([[14, BLUE]], 7), empties(2, 'plate', true)),
  'x1-q9': () => frames(frame(10), frame(6)),
  'x1-q10': () => bond('12', '7', ''),
  'x1-q12': () => blocks(0, 5, 7, 11),
  'x1-q13': () => copy(4, 4, [[0, 1], [2, 1], [2, 0], [4, 2], [2, 4], [2, 3], [0, 3]]),
  'x1-q14': () => colSum(['46', '27', '□□'], '+'),
  'x1-q15': () => money([], [10, 10, 5, 2, 2]),
  'x1-q16': () => ruler2(15, [[2, 13, 'crayon']]),
  'x1-q17': () => clock(10, 30),
  'x1-q18': () => pg('Animals Elena saw', [['Butterfly', 6, 'butterfly'], ['Ladybird', 4, 'ladybug'], ['Snail', 7, 'snail'], ['Bee', 2, 'bee']], 'butterfly', 'animal', { size: 1.2 }),
  'x1-q19': () => crossed('turtle', 13, 6, 7),
  'x1-q21': () => inBoxes(Array.from({ length: 5 }, (): [string, SpriteName, number] => ['', 'orange', 4]), 1.3, 2),
  'x1-q22': () => ruler2(13, [[2, 11, 'green ribbon']]),
  // paper 2
  'x2-q2': () => frames(frame(10), frame(3)),
  'x2-q3': () => lineUp('rabbit', 9, { arrow: 2, size: 1.5 }),
  'x2-q4': () => blocks(0, 5, 6, 11),
  'x2-q5': () => many('crayon', 15, 8, 1.5),
  'x2-q6': () => clock(6, 45),
  'x2-q7': () => strips(12, [[0, 9, 'A', 'r'], [0, 6, 'B', 'r'], [0, 11, 'C', 'r']]),
  'x2-q8': () => ruler2(12, [[4, 10, 'pencil']]),
  'x2-q9': () => blocks(0, 8, 3, 13),
  'x2-q10': () => cardsRow(['81', '79', '77', '', '73', '', '69']),
  'x2-q11': () => bond('17', '9', ''),
  'x2-q12': () => cardsRow(['17 − 3', '8 + 7', '20 − 6', '6 + 9']),
  'x2-q13': () => colSum(['72', '38', '□□'], '−'),
  'x2-q14': () => money([20, 20, 20, 10, 5]),
  'x2-q15': () => shapes(10, 13, [sq(0, 7.5, 7, 5.5), [[7, 13], ...arcPts([7, 13], 0, 90, 3)], sq(1, 2, 5, 5.5), tri([1, 2], [1.6, 0], [2.8, 2]), tri([4.2, 2], [5.4, 0], [6, 2]), circ([2.4, 4], 0.55), circ([4.6, 4], 0.55), tri([3, 5.2], [4, 5.2], [3.5, 6])], [], 8),
  'x2-q16': () => clock(9, 20),
  'x2-q17': () => many('ball', 15, 5, 1.8),
  'x2-q18': () => pg('Snacks we like best', [['Scone', 5], ['Pizza', 7], ['Sandwich', 4], ['Ice cream', 2]], 'star', 'pupil'),
  'x2-q20': () => <TableFig rows={[['Time', 'Kites sold'], ['Morning', '25'], ['Afternoon', '18']]} />,
  'x2-q21': () => inBoxes(Array.from({ length: 5 }, (): [string, SpriteName, number] => ['', 'cupcake', 8]), 1.2, 4),
  'x2-q22': () => money([], [10, 10, 5, 2]),
}

export { bike, empties, money, share, chart, tens, crossed, lineUp, pic, beads, frame, frames, inBoxes, many, rows, stars, talk, track, strips, bottles, heights, shapes, circ, tri, half, copy, pg, cardsRow, robot, RED, BLUE }
