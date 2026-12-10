/**
 * Scene figures: a figure written out item by item at its printed size, so a
 * figure from a past paper can be coded exactly and then edited — change a
 * label, a length, a price, move a point — and still print cleanly.
 *
 * Coordinates are millimetres on the page, x to the right, y DOWN, origin at
 * the figure's top left. Items are drawn in order (later ones on top).
 *
 *   { "kind": "scene", "w": 90, "h": 60, "items": [ … ] }
 *
 * Items ("type" picks one):
 *   line    { "type":"line", "from":[x,y], "to":[x,y], "dash"?:true|[on,off], "arrow"?:"start"|"end"|"both", "head"?:mm (arrowhead length), "width"?:mm }
 *   poly    { "type":"poly", "points":[[x,y],…], "closed"?:true, "fill"?:Fill, "dash"?, "width"? }
 *   rect    { "type":"rect", "at":[x,y], "size":[w,h], "fill"?:Fill, "dash"?, "width"? }
 *   circle  { "type":"circle", "centre":[x,y], "r":mm, "fill"?:Fill, "dash"?, "width"? }
 *   arc     { "type":"arc", "centre":[x,y], "r":mm, "from":deg, "to":deg, "dash"?, "width"? }  (degrees clockwise from 3 o'clock)
 *   curve   { "type":"curve", "d":"M x y C …", "fill"?:Fill, "dash"?, "width"? }  (an SVG path in mm, for free-hand outlines; "evenodd":true makes inner rings holes)
 *   dots    { "type":"dots", "points":[[x,y],…], "r"?:mm, "hollow"?:true }
 *   text    { "type":"text", "text":"40°", "at":[x,y], "size"?:mm, "anchor"?:"start"|"middle"|"end", "bold"?, "italic"?, "rotate"?:deg }  (at = the middle of the text's height)
 *   angle   { "type":"angle", "at":[x,y], "from":deg, "to":deg, "r"?:mm, "right"?:true }  (an angle mark between two directions)
 *   table   { "type":"table", "at":[x,y], "cols":[mm,…], "rows":[mm,…], "cells":[{ "row":0, "col":0, "text":"Age", "rowSpan"?:2, "colSpan"?:1, "align"?:"left"|"centre"|"right", "bold"?, "fill"?:Fill }], "size"?:mm }
 *   cubes   { "type":"cubes", "at":[x,y], "unit":mm, "cubes":[[x,y,z],[x,y,z,Fill],…], "fill"?:Fill, "view"?:"oblique"|"iso", "depth"?:0.5, "angle"?:37, "axes"?:{"x":[dx,dy],"y":[dx,dy],"z":[dx,dy]}, "shade"?:false, "top"?:Fill, "side"?:Fill }
 *           (unit cubes drawn in 3D; x right, y back, z up; "at" is the front-bottom-left corner of cube [0,0,0]. Oblique (default) draws
 *            front faces square with depth at "angle" degrees, "depth" × unit long; "iso" draws them isometric. Top and side faces are
 *            shaded a little darker than the front unless "shade" is false, or take their own "top" and "side" fills. "axes" copies a printed drawing's projection exactly:
 *            the page offset in mm of one unit along x, y and z; it overrides "unit", "view", "depth" and "angle".)
 *   asset   { "type":"asset", "name":"tap", "at":[x,y], "w":mm, "flip"?:true }  (a picture from the asset library, top left at "at")
 *
 * Fill: "none" (default for shapes), "white", "light", "grey", "dark", "black" or "#rrggbb".
 * Any drawn item also takes "stroke": a Fill colour for its line ("none" for no outline), e.g. a light grid line.
 */

type P = [number, number]
type Rec = Record<string, unknown>

const PAPER_FONT = `Arial, Helvetica, sans-serif`
const LINE = 0.3
const TEXT = 3.4

const FILLS: Record<string, string> = { none: 'none', white: '#fff', light: '#e6e6e6', grey: '#bdbdbd', dark: '#7d7d7d', black: '#000' }

const esc = (s: unknown) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const n = (v: unknown, d = 0) => (typeof v === 'number' && Number.isFinite(v) ? v : typeof v === 'string' && v.trim() !== '' && Number.isFinite(Number(v)) ? Number(v) : d)
const f = (v: number) => (Math.round(v * 100) / 100).toString()
const pt = (v: unknown): P | null => (Array.isArray(v) && v.length >= 2 ? [n(v[0]), n(v[1])] : null)
const pts = (v: unknown): P[] => (Array.isArray(v) ? v.map(pt).filter((p): p is P => p !== null) : [])
const fill = (v: unknown, d = 'none') => {
  const s = typeof v === 'string' ? v.trim() : ''
  return /^#[0-9a-f]{3,8}$/i.test(s) ? s : FILLS[s] ?? FILLS[d]
}

function strokeAttrs(it: Rec, fillDefault = 'none') {
  const w = n(it.width, LINE)
  const dash = it.dash === true ? [2, 1.2] : Array.isArray(it.dash) ? it.dash.map((x) => n(x)).filter((x) => x > 0) : null
  const stroke = it.stroke === 'none' ? 'none' : it.stroke ? fill(it.stroke, 'black') : '#000'
  return `fill="${fill(it.fill, fillDefault)}" stroke="${stroke}" stroke-width="${f(w)}"${dash?.length ? ` stroke-dasharray="${dash.map(f).join(' ')}"` : ''}`
}

const headLen = (w: number, head: number) => (head > 0 ? head : Math.max(1.6, w * 6))

function arrowHead(tip: P, from: P, w: number, head = 0, colour = '#000') {
  const dx = tip[0] - from[0]
  const dy = tip[1] - from[1]
  const l = Math.hypot(dx, dy) || 1
  const ux = dx / l
  const uy = dy / l
  const L = headLen(w, head)
  const W = L * 0.42
  const b: P = [tip[0] - ux * L, tip[1] - uy * L]
  return `<polygon points="${f(tip[0])},${f(tip[1])} ${f(b[0] - uy * W)},${f(b[1] + ux * W)} ${f(b[0] + uy * W)},${f(b[1] - ux * W)}" fill="${colour}" stroke="none"/>`
}

const rad = (d: number) => (d * Math.PI) / 180
const polar = (c: P, r: number, deg: number): P => [c[0] + r * Math.cos(rad(deg)), c[1] + r * Math.sin(rad(deg))]
function arcPath(c: P, r: number, a0: number, a1: number) {
  let sweep = a1 - a0
  while (sweep <= 0) sweep += 360
  if (sweep >= 359.99) return `M ${f(c[0] + r)} ${f(c[1])} A ${f(r)} ${f(r)} 0 1 1 ${f(c[0] - r)} ${f(c[1])} A ${f(r)} ${f(r)} 0 1 1 ${f(c[0] + r)} ${f(c[1])}`
  const s = polar(c, r, a0)
  const e = polar(c, r, a0 + sweep)
  return `M ${f(s[0])} ${f(s[1])} A ${f(r)} ${f(r)} 0 ${sweep > 180 ? 1 : 0} 1 ${f(e[0])} ${f(e[1])}`
}

function text(s: string, at: P, it: Rec, size = TEXT) {
  const anchor = it.anchor === 'start' || it.anchor === 'end' ? it.anchor : 'middle'
  const rot = n(it.rotate)
  const attrs = [
    `x="${f(at[0])}"`,
    `y="${f(at[1] + size * 0.35)}"`,
    `font-size="${f(size)}"`,
    `text-anchor="${anchor}"`,
    it.bold ? 'font-weight="700"' : '',
    it.italic ? 'font-style="italic"' : '',
    rot ? `transform="rotate(${f(rot)} ${f(at[0])} ${f(at[1])})"` : '',
  ]
  return `<text ${attrs.filter(Boolean).join(' ')}>${esc(s)}</text>`
}

function table(it: Rec) {
  const at = pt(it.at) ?? [0, 0]
  const cols = Array.isArray(it.cols) ? it.cols.map((x) => n(x, 10)) : []
  const rows = Array.isArray(it.rows) ? it.rows.map((x) => n(x, 7)) : []
  if (!cols.length || !rows.length) return ''
  const xs = [at[0]]
  for (const c of cols) xs.push(xs[xs.length - 1] + c)
  const ys = [at[1]]
  for (const r of rows) ys.push(ys[ys.length - 1] + r)
  const size = n(it.size, TEXT)
  const w = n(it.width, LINE)
  const out: string[] = []
  // Which inner edges a merged cell hides.
  const cover: number[][] = rows.map(() => cols.map(() => -1))
  const cells = Array.isArray(it.cells) ? (it.cells as Rec[]) : []
  cells.forEach((c, i) => {
    const r0 = n(c.row)
    const c0 = n(c.col)
    const rs = Math.max(1, n(c.rowSpan, 1))
    const cs = Math.max(1, n(c.colSpan, 1))
    for (let r = r0; r < Math.min(rows.length, r0 + rs); r++) for (let k = c0; k < Math.min(cols.length, c0 + cs); k++) cover[r][k] = i
  })
  for (const c of cells) {
    const r0 = n(c.row)
    const c0 = n(c.col)
    if (r0 >= rows.length || c0 >= cols.length) continue
    const r1 = Math.min(rows.length, r0 + Math.max(1, n(c.rowSpan, 1)))
    const c1 = Math.min(cols.length, c0 + Math.max(1, n(c.colSpan, 1)))
    const x0 = xs[c0]
    const x1 = xs[c1]
    const y0 = ys[r0]
    const y1 = ys[r1]
    if (c.fill && c.fill !== 'none') out.push(`<rect x="${f(x0)}" y="${f(y0)}" width="${f(x1 - x0)}" height="${f(y1 - y0)}" fill="${fill(c.fill)}" stroke="none"/>`)
    const lines = String(c.text ?? '').split('\n')
    const align = c.align === 'left' ? 'start' : c.align === 'right' ? 'end' : 'middle'
    const tx = align === 'start' ? x0 + 1.2 : align === 'end' ? x1 - 1.2 : (x0 + x1) / 2
    const cs = n(c.size, size)
    const lh = cs * 1.15
    lines.forEach((l, k) => out.push(text(l, [tx, (y0 + y1) / 2 + (k - (lines.length - 1) / 2) * lh], { anchor: align, bold: c.bold, italic: c.italic }, cs)))
  }
  // Grid lines, skipping the edges inside a merged cell.
  const seg = (a: P, b: P) => `<line x1="${f(a[0])}" y1="${f(a[1])}" x2="${f(b[0])}" y2="${f(b[1])}"/>`
  const g: string[] = []
  for (let r = 0; r <= rows.length; r++)
    for (let k = 0; k < cols.length; k++) if (r === 0 || r === rows.length || cover[r - 1][k] === -1 || cover[r - 1][k] !== cover[r][k]) g.push(seg([xs[k], ys[r]], [xs[k + 1], ys[r]]))
  for (let k = 0; k <= cols.length; k++)
    for (let r = 0; r < rows.length; r++) if (k === 0 || k === cols.length || cover[r][k - 1] === -1 || cover[r][k - 1] !== cover[r][k]) g.push(seg([xs[k], ys[r]], [xs[k], ys[r + 1]]))
  out.unshift(`<g stroke="#000" stroke-width="${f(w)}" stroke-linecap="square">${g.join('')}</g>`)
  return out.join('')
}

/** Unit cubes in the book's 3D view: front face square, depth going up and right. */
function cubes(it: Rec) {
  const at = pt(it.at) ?? [0, 0]
  const u = n(it.unit, 6)
  const iso = it.view === 'iso'
  // oblique: the front face is square and depth goes back up to the right ("depth" × unit at "angle" degrees)
  const k = n(it.depth, 0.5)
  const ang = rad(n(it.angle, 37))
  const dx = u * k * Math.cos(ang)
  const dy = -u * k * Math.sin(ang)
  type Cube = { x: number; y: number; z: number; fill?: unknown }
  const list: Cube[] = (Array.isArray(it.cubes) ? it.cubes : [])
    .map((c): Cube | null => (Array.isArray(c) ? { x: n(c[0]), y: n(c[1]), z: n(c[2]), fill: c[3] } : null))
    .filter((c): c is Cube => c !== null)
  const has = new Set(list.map((c) => `${c.x},${c.y},${c.z}`))
  // Back to front, bottom to top, left to right, so nearer faces cover farther ones.
  list.sort((a, b) => b.y - a.y || a.z - b.z || a.x - b.x)
  const front = fill(it.fill, 'white')
  const shade = (hex: string, k: number) => {
    if (hex === 'none') return 'none'
    const m = /^#?([0-9a-f]{6})$/i.exec(hex.length === 4 ? '#' + [...hex.slice(1)].map((c) => c + c).join('') : hex)
    if (!m) return hex
    const v = parseInt(m[1], 16)
    const ch = (s: number) => Math.round(((v >> s) & 255) * k)
    return `rgb(${ch(16)},${ch(8)},${ch(0)})`
  }
  const out: string[] = []
  // isometric: x goes right and down, y (back) right and up, z up; "at" is the corner of cube [0,0,0] nearest the viewer's left
  const C = Math.cos(Math.PI / 6)
  // "axes" gives the drawing's own projection: where one unit along x, y and z goes on the page, in mm
  const ax = it.axes && typeof it.axes === 'object' ? (it.axes as Rec) : null
  const X = ax && pt(ax.x), Y = ax && pt(ax.y), Z = ax && pt(ax.z)
  const P2 = (x: number, y: number, z: number): P =>
    X && Y && Z
      ? [at[0] + x * X[0] + y * Y[0] + z * Z[0], at[1] + x * X[1] + y * Y[1] + z * Z[1]]
      : iso
        ? [at[0] + (x + y) * C * u, at[1] + (x - y) * 0.5 * u - z * u]
        : [at[0] + x * u + y * dx, at[1] - z * u + y * dy]
  const poly = (ps: P[], fl: string) => `<polygon points="${ps.map((p) => `${f(p[0])},${f(p[1])}`).join(' ')}" fill="${fl}"/>`
  const flat = it.shade === false
  const topFill = it.top ? fill(it.top, 'white') : null
  const sideFill = it.side ? fill(it.side, 'white') : null
  for (const { x, y, z, fill: cf } of list) {
    const fr = cf ? fill(cf, 'white') : front
    if (!has.has(`${x},${y - 1},${z}`)) out.push(poly([P2(x, y, z), P2(x + 1, y, z), P2(x + 1, y, z + 1), P2(x, y, z + 1)], fr))
    if (!has.has(`${x},${y},${z + 1}`)) out.push(poly([P2(x, y, z + 1), P2(x + 1, y, z + 1), P2(x + 1, y + 1, z + 1), P2(x, y + 1, z + 1)], !cf && topFill ? topFill : flat ? fr : shade(fr, 0.92)))
    if (!has.has(`${x + 1},${y},${z}`)) out.push(poly([P2(x + 1, y, z), P2(x + 1, y + 1, z), P2(x + 1, y + 1, z + 1), P2(x + 1, y, z + 1)], !cf && sideFill ? sideFill : flat ? fr : shade(fr, 0.82)))
  }
  return `<g stroke="#000" stroke-width="${f(n(it.width, LINE))}" stroke-linejoin="round">${out.join('')}</g>`
}

/** The asset library's address for a picture; the page serves the files. */
export const assetUrl = (name: string) => `/fig-assets/${encodeURIComponent(name)}.svg`

function item(it: Rec): string {
  switch (it.type) {
    case 'line': {
      const a = pt(it.from)
      const b = pt(it.to)
      if (!a || !b) return ''
      const w = n(it.width, LINE)
      const hd = n(it.head)
      const col = it.stroke && it.stroke !== 'none' ? fill(it.stroke, 'black') : '#000'
      const atStart = it.arrow === 'start' || it.arrow === 'both'
      const atEnd = it.arrow === 'end' || it.arrow === 'both'
      // the shaft stops inside the head, so a thick line's round end does not poke past the point
      const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
      const cut = Math.min(headLen(w, hd) * 0.7, L / 2)
      const s0: P = atStart ? [a[0] + ((b[0] - a[0]) / L) * cut, a[1] + ((b[1] - a[1]) / L) * cut] : a
      const s1: P = atEnd ? [b[0] - ((b[0] - a[0]) / L) * cut, b[1] - ((b[1] - a[1]) / L) * cut] : b
      const heads = (atStart ? arrowHead(a, b, w, hd, col) : '') + (atEnd ? arrowHead(b, a, w, hd, col) : '')
      return `<line x1="${f(s0[0])}" y1="${f(s0[1])}" x2="${f(s1[0])}" y2="${f(s1[1])}" ${strokeAttrs(it)}/>${heads}`
    }
    case 'poly': {
      const ps = pts(it.points)
      if (ps.length < 2) return ''
      return `<${it.closed ? 'polygon' : 'polyline'} points="${ps.map((p) => `${f(p[0])},${f(p[1])}`).join(' ')}" ${strokeAttrs(it)}/>`
    }
    case 'rect': {
      const a = pt(it.at)
      const s = pt(it.size)
      if (!a || !s) return ''
      return `<rect x="${f(a[0])}" y="${f(a[1])}" width="${f(s[0])}" height="${f(s[1])}"${it.radius ? ` rx="${f(n(it.radius))}"` : ''} ${strokeAttrs(it)}/>`
    }
    case 'circle': {
      const c = pt(it.centre)
      if (!c) return ''
      return `<circle cx="${f(c[0])}" cy="${f(c[1])}" r="${f(n(it.r, 1))}" ${strokeAttrs(it)}/>`
    }
    case 'arc': {
      const c = pt(it.centre)
      if (!c) return ''
      return `<path d="${arcPath(c, n(it.r, 3), n(it.from), n(it.to, 360))}" ${strokeAttrs({ ...it, fill: 'none' })}/>`
    }
    case 'curve': {
      const d = typeof it.d === 'string' ? it.d.replace(/[^MLCQAZHVSTmlcqazhvst0-9.,\s-]/g, '') : ''
      return d ? `<path d="${d}" ${strokeAttrs(it)}${it.evenodd ? ' fill-rule="evenodd"' : ''}/>` : ''
    }
    case 'dots': {
      const r = n(it.r, 0.6)
      return pts(it.points)
        .map((p) => `<circle cx="${f(p[0])}" cy="${f(p[1])}" r="${f(r)}" fill="${it.hollow ? '#fff' : '#000'}"${it.hollow ? ` stroke="#000" stroke-width="${f(LINE)}"` : ' stroke="none"'}/>`)
        .join('')
    }
    case 'text': {
      const a = pt(it.at)
      return a ? text(String(it.text ?? '').slice(0, 80), a, it, n(it.size, TEXT)) : ''
    }
    case 'angle': {
      const c = pt(it.at)
      if (!c) return ''
      const a0 = n(it.from)
      const a1 = n(it.to)
      const r = n(it.r, it.right ? 2 : 3)
      if (it.right) {
        const p1 = polar(c, r, a0)
        const p3 = polar(c, r, a1)
        const p2: P = [p1[0] + p3[0] - c[0], p1[1] + p3[1] - c[1]]
        return `<polyline points="${f(p1[0])},${f(p1[1])} ${f(p2[0])},${f(p2[1])} ${f(p3[0])},${f(p3[1])}" fill="none" stroke="#000" stroke-width="${f(n(it.width, LINE))}"/>`
      }
      return `<path d="${arcPath(c, r, a0, a1)}" fill="none" stroke="#000" stroke-width="${f(n(it.width, LINE))}"/>`
    }
    case 'table':
      return table(it)
    case 'cubes':
      return cubes(it)
    case 'asset': {
      const a = pt(it.at)
      const name = typeof it.name === 'string' ? it.name.replace(/[^a-z0-9-]/gi, '') : ''
      if (!a || !name) return ''
      const w = n(it.w, 10)
      const h = n(it.h, w)
      const flip = it.flip ? ` transform="translate(${f(2 * a[0] + w)} 0) scale(-1 1)"` : ''
      return `<image href="${assetUrl(name)}" x="${f(a[0])}" y="${f(a[1])}" width="${f(w)}" height="${f(h)}" preserveAspectRatio="xMinYMin meet"${flip}/>`
    }
    default:
      return ''
  }
}

/** Draw a scene description at its own size (mm). */
export function scene(d: Rec): string {
  const W = Math.max(1, Math.min(200, n(d.w, 100)))
  const H = Math.max(1, Math.min(280, n(d.h, 60)))
  const items = Array.isArray(d.items) ? (d.items as Rec[]) : []
  const body = items.map((it) => (it && typeof it === 'object' ? item(it) : '')).join('')
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${f(W)} ${f(H)}" data-w="${f(W)}" data-h="${f(H)}" font-family="${esc(PAPER_FONT)}" fill="#000" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`
}
