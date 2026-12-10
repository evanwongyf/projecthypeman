/**
 * Worksheet diagrams: the writer gives a small JSON description, this draws
 * it as clean black-and-white SVG in the worksheet's pixel font.
 *
 * Everything is laid out in millimetres on the printed page, so text is the
 * same real size in every diagram. Every label goes through one placer that
 * tries spots in order and takes the first that touches no line, no shape
 * edge and no other label, so labels never overlap.
 *
 * The drawing ideas (named-point geometry, angle arcs pushed clear of their
 * arms, textbook bar models with curly braces) come from the lesson figure
 * kit in src/lessons; this is a print-only, dependency-free version of it.
 */

type P = [number, number]
type Box = { x: number; y: number; w: number; h: number }

const FONT = `'Lx Digits', 'Pixelify Sans', monospace`
const FS = 4 // label size, mm (about 11pt)
const SW = 0.45 // line width, mm
const GREY = '#d6d6d6'
const PIE_GREYS = ['#ffffff', '#d6d6d6', '#a9a9a9', '#efefef', '#bdbdbd', '#8f8f8f']

const esc = (s: unknown) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const num = (v: unknown, d = 0) => (typeof v === 'number' && Number.isFinite(v) ? v : typeof v === 'string' && v.trim() !== '' && Number.isFinite(Number(v)) ? Number(v) : d)
const str = (v: unknown) => (v === null || v === undefined ? '' : String(v)).slice(0, 60)
const arr = <T = unknown>(v: unknown): T[] => (Array.isArray(v) ? (v as T[]) : [])
const f = (n: number) => (Math.round(n * 100) / 100).toString()

/** Text width in mm for the pixel font, slightly generous so boxes never undercount. */
function textW(s: string, size = FS) {
  let w = 0
  for (const c of s) w += /[0-9]/.test(c) ? 0.62 : /[A-Z]/.test(c) ? 0.66 : /[mwMW%]/.test(c) ? 0.8 : /[ .,:;'!|il]/.test(c) ? 0.32 : c === '°' ? 0.45 : /[a-z]/.test(c) ? 0.56 : 0.62
  return w * size
}

// ---------------------------------------------------------------------------
// Geometry helpers
// ---------------------------------------------------------------------------

const sub = (a: P, b: P): P => [a[0] - b[0], a[1] - b[1]]
const add = (a: P, b: P): P => [a[0] + b[0], a[1] + b[1]]
const mul = (a: P, k: number): P => [a[0] * k, a[1] * k]
const len = (a: P) => Math.hypot(a[0], a[1])
const unit = (a: P): P => {
  const l = len(a) || 1
  return [a[0] / l, a[1] / l]
}
const dot = (a: P, b: P) => a[0] * b[0] + a[1] * b[1]
const perp = (a: P): P => [-a[1], a[0]]

function segHitsBox(a: P, b: P, r: Box) {
  // Liang-Barsky clip of the segment against the box.
  let t0 = 0
  let t1 = 1
  const dx = b[0] - a[0]
  const dy = b[1] - a[1]
  const tests: [number, number][] = [
    [-dx, a[0] - r.x],
    [dx, r.x + r.w - a[0]],
    [-dy, a[1] - r.y],
    [dy, r.y + r.h - a[1]],
  ]
  for (const [p, q] of tests) {
    if (p === 0) {
      if (q < 0) return false
    } else {
      const t = q / p
      if (p < 0) t0 = Math.max(t0, t)
      else t1 = Math.min(t1, t)
      if (t0 > t1) return false
    }
  }
  return true
}
const boxesHit = (a: Box, b: Box) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h

/**
 * The label placer: lines and taken boxes are obstacles; each label tries its
 * spots in order and takes the first clear one (or the least bad).
 */
class Placer {
  segs: [P, P][] = []
  boxes: Box[] = []
  out: string[] = []
  /** Labels that could only go somewhere touching a line or another label. */
  bad = 0
  line(a: P, b: P) {
    this.segs.push([a, b])
  }
  poly(pts: P[], closed = true) {
    for (let i = 0; i < pts.length - (closed ? 0 : 1); i++) this.line(pts[i], pts[(i + 1) % pts.length])
  }
  block(b: Box) {
    this.boxes.push(b)
  }
  private boxAt(c: P, w: number, h: number): Box {
    return { x: c[0] - w / 2, y: c[1] - h / 2, w, h }
  }
  private cost(b: Box) {
    const g = { x: b.x - 0.5, y: b.y - 0.4, w: b.w + 1, h: b.h + 0.8 }
    let c = 0
    for (const [a, z] of this.segs) if (segHitsBox(a, z, g)) c += 10
    for (const o of this.boxes) if (boxesHit(g, o)) c += 25
    return c
  }
  /** Place text centred on the first clear spot; returns the box used. */
  text(spots: P[], s: string, o: { size?: number; weight?: number } = {}) {
    if (!s) return null
    const size = o.size ?? FS
    const w = textW(s, size) + 0.6
    const h = size * 1.05
    let best: Box | null = null
    let bestC = Infinity
    for (const p of spots) {
      const b = this.boxAt(p, w, h)
      const c = this.cost(b)
      if (c < bestC) {
        best = b
        bestC = c
        if (c === 0) break
      }
    }
    if (!best) return null
    if (bestC > 0) this.bad++
    this.boxes.push(best)
    // A white halo knocks lines out behind the text, as books do, so a label
    // that has to sit near a line still reads cleanly.
    this.out.push(
      `<text x="${f(best.x + best.w / 2)}" y="${f(best.y + best.h / 2)}" font-size="${f(size)}" font-weight="${o.weight ?? 600}" text-anchor="middle" dominant-baseline="central" stroke="#fff" stroke-width="${f(size * 0.22)}" stroke-linejoin="round" paint-order="stroke">${esc(s)}</text>`
    )
    return best
  }
}

/** Spots around a point, nearest first, starting from a preferred direction. */
function ring(c: P, dir: P, radii: number[], steps = 16): P[] {
  const a0 = Math.atan2(dir[1], dir[0])
  const out: P[] = []
  for (const r of radii)
    for (let i = 0; i < steps; i++) {
      const k = i === 0 ? 0 : (i % 2 ? 1 : -1) * Math.ceil(i / 2)
      const a = a0 + (k * 2 * Math.PI) / steps
      out.push([c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)])
    }
  return out
}

/** Wrap drawn shapes and placed labels into one svg sized to its content, in mm. */
function finish(shapes: string[], pl: Placer, extra: P[] = []) {
  const xs: number[] = []
  const ys: number[] = []
  for (const [a, b] of pl.segs) xs.push(a[0], b[0]), ys.push(a[1], b[1])
  for (const b of pl.boxes) xs.push(b.x, b.x + b.w), ys.push(b.y, b.y + b.h)
  for (const p of extra) xs.push(p[0]), ys.push(p[1])
  if (!xs.length) return ''
  const pad = 1.5
  const x0 = Math.min(...xs) - pad
  const y0 = Math.min(...ys) - pad
  const w = Math.max(...xs) - x0 + pad
  const h = Math.max(...ys) - y0 + pad
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${f(x0)} ${f(y0)} ${f(w)} ${f(h)}" data-w="${f(w)}" data-h="${f(h)}" font-family="${esc(FONT)}" fill="#000" stroke-linecap="round" stroke-linejoin="round">${shapes.join('')}${pl.out.join('')}</svg>`
}

const L = (a: P, b: P, dash = false, sw = SW) =>
  `<line x1="${f(a[0])}" y1="${f(a[1])}" x2="${f(b[0])}" y2="${f(b[1])}" stroke="#000" stroke-width="${f(sw)}"${dash ? ' stroke-dasharray="1.6 1.2"' : ''}/>`
const PG = (pts: P[], fill = 'none', dash = false, sw = SW) =>
  `<polygon points="${pts.map((p) => `${f(p[0])},${f(p[1])}`).join(' ')}" fill="${fill}" stroke="#000" stroke-width="${f(sw)}"${dash ? ' stroke-dasharray="1.6 1.2"' : ''}/>`
const PATH = (d: string, fill = 'none', sw = SW, dash = false) => `<path d="${d}" fill="${fill}" stroke="#000" stroke-width="${f(sw)}"${dash ? ' stroke-dasharray="1.6 1.2"' : ''}/>`

/** The box a diagram may fill, by size, in mm. */
const BOX = { small: [62, 44], medium: [92, 60], large: [130, 82] } as const
type Size = keyof typeof BOX

// ---------------------------------------------------------------------------
// Geometry: named points, polygons, segments, marks, angles, lengths, circles
// ---------------------------------------------------------------------------

/**
 * A geometry figure, drawn bigger when its labels cannot all find a clear
 * spot: the text stays the same size, so the shape grows around it.
 */
function geometry(d: Record<string, unknown>, size: Size): string {
  // Growing helps only where labels are short of room, not in a narrow
  // corner, so keep a bigger size only when it really clears labels.
  let best = geometryAt(d, size, 1)
  for (const grow of [1.2, 1.4]) {
    if (!best.bad) break
    const next = geometryAt(d, size, grow)
    if (next.bad < best.bad) best = next
  }
  return best.svg
}

function geometryAt(d: Record<string, unknown>, size: Size, grow: number): { svg: string; bad: number } {
  const raw = (d.points && typeof d.points === 'object' ? d.points : {}) as Record<string, unknown>
  const names = Object.keys(raw).filter((n) => Array.isArray(raw[n]) && (raw[n] as unknown[]).length >= 2).slice(0, 200)
  const circles = arr<Record<string, unknown>>(d.circles)
  if (names.length < 2 && !circles.length) return { svg: '', bad: 0 }
  // Points come y-up (as in maths); the page is y-down.
  const src: Record<string, P> = {}
  for (const n of names) src[n] = [num((raw[n] as unknown[])[0]), -num((raw[n] as unknown[])[1])]
  const ext: P[] = Object.values(src)
  for (const c of circles) {
    const o = src[str(c.centre)]
    const r = num(c.r)
    if (o && r > 0) ext.push([o[0] - r, o[1] - r], [o[0] + r, o[1] + r])
  }
  const xs = ext.map((p) => p[0])
  const ys = ext.map((p) => p[1])
  const gw = Math.max(...xs) - Math.min(...xs) || 1
  const gh = Math.max(...ys) - Math.min(...ys) || 1
  const [bw, bh] = BOX[size]
  const k = Math.min(bw / gw, bh / gh) * grow
  const x0 = Math.min(...xs)
  const y0 = Math.min(...ys)
  const P: Record<string, P> = {}
  for (const n of names) P[n] = [(src[n][0] - x0) * k, (src[n][1] - y0) * k]
  const at = (n: string) => P[n]
  const pair = (s: string): [P, P] | null => {
    const m = s.replace(/\s/g, '')
    return m.length === 2 && at(m[0]) && at(m[1]) ? [at(m[0]), at(m[1])] : null
  }
  const tri = (s: string): [P, P, P] | null => {
    const m = s.replace(/\s/g, '')
    return m.length === 3 && at(m[0]) && at(m[1]) && at(m[2]) ? [at(m[0]), at(m[1]), at(m[2])] : null
  }

  const pl = new Placer()
  const shapes: string[] = []
  const all = Object.values(P)
  const centre: P = all.length ? [all.reduce((s, p) => s + p[0], 0) / all.length, all.reduce((s, p) => s + p[1], 0) / all.length] : [bw / 2, bh / 2]

  // shaded and plain polygons
  for (const pg of arr<Record<string, unknown> | string>(d.polygons).map((p) => (typeof p === 'string' ? { points: p } : p))) {
    const pts = [...str(pg.points).replace(/\s/g, '')].map(at).filter(Boolean)
    if (pts.length < 3) continue
    shapes.push(PG(pts, pg.shaded ? GREY : 'none', !!pg.dashed))
    pl.poly(pts)
  }
  // circles, arcs, semicircles and sectors
  for (const c of circles) {
    const o = at(str(c.centre))
    const r = num(c.r) * k
    if (!o || !(r > 0)) continue
    const a0 = num(c.from, 0)
    const a1 = num(c.to, 360)
    const pt = (deg: number): P => [o[0] + r * Math.cos((deg * Math.PI) / 180), o[1] - r * Math.sin((deg * Math.PI) / 180)]
    const span = ((a1 - a0) % 360 + 360) % 360 || 360
    let dd: string
    if (span >= 359.9) dd = `M ${f(o[0] - r)} ${f(o[1])} A ${f(r)} ${f(r)} 0 1 0 ${f(o[0] + r)} ${f(o[1])} A ${f(r)} ${f(r)} 0 1 0 ${f(o[0] - r)} ${f(o[1])} Z`
    else {
      const s = pt(a0)
      const e = pt(a0 + span)
      dd = `M ${f(s[0])} ${f(s[1])} A ${f(r)} ${f(r)} 0 ${span > 180 ? 1 : 0} 0 ${f(e[0])} ${f(e[1])}${c.sector ? ` L ${f(o[0])} ${f(o[1])} Z` : c.closed !== false ? ' Z' : ''}`
    }
    // "white" paints over shading: a hole cut out of a shaded shape.
    shapes.push(PATH(dd, c.shaded ? GREY : c.white ? '#fff' : 'none', SW, !!c.dashed))
    const n = Math.max(12, Math.round(span / 10))
    for (let i = 0; i < n; i++) pl.line(pt(a0 + (span * i) / n), pt(a0 + (span * (i + 1)) / n))
  }
  // segments, solid and dashed
  for (const s of arr<Record<string, unknown>>(d.segments)) {
    const p = pair(str(s.points))
    if (!p) continue
    shapes.push(L(p[0], p[1], !!s.dashed))
    pl.line(p[0], p[1])
  }
  // equal-side ticks and parallel arrows
  for (const m of arr<Record<string, unknown>>(d.ticks)) {
    const p = pair(str(m.side))
    if (!p) continue
    const mid = mul(add(p[0], p[1]), 0.5)
    const u = unit(sub(p[1], p[0]))
    const nrm = perp(u)
    const n = Math.max(1, Math.min(3, num(m.count, 1)))
    for (let j = 0; j < n; j++) {
      const c = add(mid, mul(u, (j - (n - 1) / 2) * 0.9))
      shapes.push(L(add(c, mul(nrm, 1.3)), sub(c, mul(nrm, 1.3))))
      pl.line(add(c, mul(nrm, 1.3)), sub(c, mul(nrm, 1.3)))
    }
  }
  for (const m of arr<Record<string, unknown>>(d.arrows)) {
    const p = pair(str(m.side))
    if (!p) continue
    const mid = mul(add(p[0], p[1]), 0.5)
    const u = unit(sub(p[1], p[0]))
    const nrm = perp(u)
    const n = Math.max(1, Math.min(3, num(m.count, 1)))
    for (let j = 0; j < n; j++) {
      const c = add(mid, mul(u, (j - (n - 1) / 2) * 1.3))
      const tip = add(c, mul(u, 0.9))
      const b = sub(c, mul(u, 0.5))
      shapes.push(`<polyline points="${f(add(b, mul(nrm, 1.1))[0])},${f(add(b, mul(nrm, 1.1))[1])} ${f(tip[0])},${f(tip[1])} ${f(sub(b, mul(nrm, 1.1))[0])},${f(sub(b, mul(nrm, 1.1))[1])}" fill="none" stroke="#000" stroke-width="${f(SW)}"/>`)
      pl.line(add(b, mul(nrm, 1.1)), tip)
      pl.line(tip, sub(b, mul(nrm, 1.1)))
    }
  }
  // right-angle squares
  for (const s of arr<string>(d.rightAngles)) {
    const t = tri(str(s))
    if (!t) continue
    const q = 2.4
    const u = mul(unit(sub(t[0], t[1])), q)
    const v = mul(unit(sub(t[2], t[1])), q)
    const a = add(t[1], u)
    const b = add(add(t[1], u), v)
    const c = add(t[1], v)
    shapes.push(`<polyline points="${f(a[0])},${f(a[1])} ${f(b[0])},${f(b[1])} ${f(c[0])},${f(c[1])}" fill="none" stroke="#000" stroke-width="${f(SW * 0.8)}"/>`)
    pl.poly([a, b, c], false)
  }
  // angle arcs: the arc first (an obstacle), labels placed later along the bisector
  const angleLabels: { at: P; mid: number; r: number; half: number; text: string }[] = []
  // Angles that meet at one point alternate between a near and a far arc, in
  // order around the point, so neighbours never run together into one arc.
  const level = new Map<Record<string, unknown>, number>()
  {
    const groups = new Map<string, { a: Record<string, unknown>; dir: number }[]>()
    for (const a of arr<Record<string, unknown>>(d.angles)) {
      const t = tri(str(a.angle))
      if (!t) continue
      const key = `${Math.round(t[1][0] / 1.5)},${Math.round(t[1][1] / 1.5)}`
      const mid = Math.atan2(t[0][1] - t[1][1] + t[2][1] - t[1][1], t[0][0] - t[1][0] + t[2][0] - t[1][0])
      groups.set(key, [...(groups.get(key) ?? []), { a, dir: mid }])
    }
    for (const g of groups.values()) {
      g.sort((x, y) => x.dir - y.dir)
      g.forEach((e, i) => level.set(e.a, g.length > 2 && g.length % 2 === 1 && i === g.length - 1 ? 2 : i % 2))
    }
  }
  for (const a of arr<Record<string, unknown>>(d.angles)) {
    const t = tri(str(a.angle))
    if (!t) continue
    const [A, O, B] = t
    const ta = Math.atan2(A[1] - O[1], A[0] - O[0])
    const tb = Math.atan2(B[1] - O[1], B[0] - O[0])
    let dlt = tb - ta
    while (dlt <= -Math.PI) dlt += 2 * Math.PI
    while (dlt > Math.PI) dlt -= 2 * Math.PI
    if (a.reflex) dlt = dlt > 0 ? dlt - 2 * Math.PI : dlt + 2 * Math.PI
    const r = Math.max(2.6, Math.min(5.5, 0.32 * Math.min(len(sub(A, O)), len(sub(B, O))))) + (level.get(a) ?? 0) * 1.5
    const p0: P = [O[0] + r * Math.cos(ta), O[1] + r * Math.sin(ta)]
    const p1: P = [O[0] + r * Math.cos(ta + dlt), O[1] + r * Math.sin(ta + dlt)]
    shapes.push(PATH(`M ${f(p0[0])} ${f(p0[1])} A ${f(r)} ${f(r)} 0 ${Math.abs(dlt) > Math.PI ? 1 : 0} ${dlt > 0 ? 1 : 0} ${f(p1[0])} ${f(p1[1])}`, 'none', SW * 0.85))
    const n = 10
    for (let i = 0; i < n; i++) {
      const s0 = ta + (dlt * i) / n
      const s1 = ta + (dlt * (i + 1)) / n
      pl.line([O[0] + r * Math.cos(s0), O[1] + r * Math.sin(s0)], [O[0] + r * Math.cos(s1), O[1] + r * Math.sin(s1)])
    }
    if (str(a.label)) angleLabels.push({ at: O, mid: ta + dlt / 2, r, half: Math.abs(dlt) / 2, text: str(a.label) })
  }
  // dots on points
  for (const n of arr<string>(d.dots)) if (at(str(n))) shapes.push(`<circle cx="${f(at(str(n))[0])}" cy="${f(at(str(n))[1])}" r="0.7" fill="#000"/>`)

  // Point names first, so every letter sits at its own corner: in the widest
  // open gap between the lines that meet there, never pushed off elsewhere.
  const hide = new Set(arr<string>(d.hide).map(str))
  // labels: { P: 'n' } puts a point's name on that side (n, s, e, w, ne, nw, se, sw).
  const COMPASS: Record<string, P> = { n: [0, -1], s: [0, 1], e: [1, 0], w: [-1, 0], ne: [0.71, -0.71], nw: [-0.71, -0.71], se: [0.71, 0.71], sw: [-0.71, 0.71] }
  const want = (d.labels && typeof d.labels === 'object' ? d.labels : {}) as Record<string, unknown>
  for (const n of names) {
    if (hide.has(n)) continue
    const p = P[n]
    pl.text(cornerSpots(p, pl.segs, COMPASS[str(want[n])] ?? (len(sub(p, centre)) > 0.01 ? unit(sub(p, centre)) : ([0, -1] as P))), n, { weight: 700 })
  }

  // Then angles, then lengths, then free text.
  for (const a of angleLabels) {
    const w = textW(a.text) + 0.6
    const rho = Math.hypot(w / 2, FS * 0.55)
    const clear = a.half < Math.PI / 2 ? (rho + 0.4) / Math.sin(Math.max(0.12, a.half)) : 0
    const base = Math.max(a.r + rho + 0.3, Math.min(clear, a.r + 9))
    const spots: P[] = []
    for (const dr of [0, 0.8, 1.6, 2.6, 3.8, 5.2]) for (const da of [0, 0.12, -0.12, 0.24, -0.24]) spots.push([a.at[0] + (base + dr) * Math.cos(a.mid + da), a.at[1] + (base + dr) * Math.sin(a.mid + da)])
    pl.text(spots, a.text)
  }
  for (const m of arr<Record<string, unknown>>(d.lengths)) {
    const p = pair(str(m.side))
    const text = str(m.label)
    if (!p || !text) continue
    const mid = mul(add(p[0], p[1]), 0.5)
    const u = unit(sub(p[1], p[0]))
    let nrm = perp(u)
    if (dot(nrm, sub(mid, centre)) < 0) nrm = mul(nrm, -1)
    const w = textW(text) + 0.6
    let need = Math.abs(nrm[0]) * (w / 2) + Math.abs(nrm[1]) * FS * 0.55 + 0.9
    const L2 = len(sub(p[1], p[0])) / 2
    if (m.dim) {
      // A measurement line beside the side, arrowheads at both ends, the label beyond it.
      const side = m.inside ? -1 : 1
      const off = mul(nrm, side * num(m.offset, 2.4))
      const a = add(p[0], off)
      const b = add(p[1], off)
      shapes.push(L(a, b, false, SW * 0.7))
      for (const [tip, dir] of [[a, u], [b, mul(u, -1)]] as [P, P][]) {
        const base = add(tip, mul(dir, 1.6))
        const q = perp(dir)
        shapes.push(PG([tip, add(base, mul(q, 0.55)), sub(base, mul(q, 0.55))], '#000', false, 0.01))
      }
      pl.line(a, b)
      need += num(m.offset, 2.4)
    }
    const spots: P[] = []
    for (const side of m.inside ? [-1, 1] : [1, -1])
      for (const dd of [0, 1, 2.2, 3.6])
        for (const sl of [0, 0.18, -0.18, 0.34, -0.34]) spots.push(add(add(mid, mul(u, sl * L2)), mul(nrm, side * (need + dd))))
    pl.text(spots, text)
  }
  for (const t of arr<Record<string, unknown>>(d.texts)) {
    const at0 = arr<number>(t.at)
    if (at0.length < 2 || !str(t.text)) continue
    const p: P = [(num(at0[0]) - x0) * k, (-num(at0[1]) - y0) * k]
    pl.text([p, ...ring(p, [0, -1], [2, 3.5, 5])], str(t.text))
  }
  return { svg: finish(shapes, pl), bad: pl.bad }
}

/**
 * Spots for a point's name: around the point, inside the widest gap between
 * the lines that leave it (the open corner), nearest first. `fallback` is the
 * direction to use when nothing meets there.
 */
function cornerSpots(p: P, segs: [P, P][], fallback: P): P[] {
  const dirs: number[] = []
  const near = (a: P, b: P) => Math.hypot(a[0] - b[0], a[1] - b[1]) < 0.15
  for (const [a, b] of segs) {
    if (near(a, p)) dirs.push(Math.atan2(b[1] - p[1], b[0] - p[0]))
    else if (near(b, p)) dirs.push(Math.atan2(a[1] - p[1], a[0] - p[0]))
    else {
      // p on the middle of a segment: both ways count
      const ab = sub(b, a)
      const t = dot(sub(p, a), ab) / (dot(ab, ab) || 1)
      if (t > 0.02 && t < 0.98 && len(sub(add(a, mul(ab, t)), p)) < 0.15) {
        dirs.push(Math.atan2(ab[1], ab[0]), Math.atan2(-ab[1], -ab[0]))
      }
    }
  }
  const radii = [2.5, 3.1, 3.8, 4.7]
  if (!dirs.length) return ring(p, fallback, radii)
  dirs.sort((x, y) => x - y)
  // gaps between neighbouring directions, widest first
  const gaps = dirs.map((d0, i) => {
    const d1 = i + 1 < dirs.length ? dirs[i + 1] : dirs[0] + 2 * Math.PI
    return { from: d0, width: d1 - d0 }
  }).sort((x, y) => y.width - x.width)
  const out: P[] = []
  for (const g of gaps.slice(0, 2)) {
    if (g.width < 0.35) continue
    const mid = g.from + g.width / 2
    const spread = g.width / 2 - 0.15
    for (const r of radii)
      for (const off of [0, 0.25, -0.25, 0.5, -0.5, 0.75, -0.75]) {
        const a = mid + off * spread
        out.push([p[0] + r * Math.cos(a), p[1] + r * Math.sin(a)])
      }
  }
  return out.length ? out : ring(p, fallback, radii)
}

// ---------------------------------------------------------------------------
// Cuboid tank: oblique view, hidden edges dashed, optional water level
// ---------------------------------------------------------------------------

function cuboid(d: Record<string, unknown>, size: Size): string {
  const l0 = num(d.length, 0)
  const b0 = num(d.breadth, 0)
  const h0 = num(d.height, 0)
  if (!(l0 > 0 && b0 > 0 && h0 > 0)) return ''
  const [bw, bh] = BOX[size]
  // Keep the shape readable: no edge drawn shorter than a third of the longest.
  const m = Math.max(l0, b0, h0)
  const cl = (v: number) => Math.max(v, m / 3)
  const l = cl(l0)
  const b = cl(b0)
  const h = cl(h0)
  const depth = 0.5
  const ang = (38 * Math.PI) / 180
  const dx = b * depth * Math.cos(ang)
  const dy = b * depth * Math.sin(ang)
  const k = Math.min((bw - 16) / (l + dx), (bh - 8) / (h + dy))
  const X = (x: number) => x * k
  const Y = (y: number) => y * k
  // front face corners (y down): bottom-left at (0, h+dy)
  const fbl: P = [0, Y(h + dy)]
  const fbr: P = [X(l), Y(h + dy)]
  const ftr: P = [X(l), Y(dy)]
  const ftl: P = [0, Y(dy)]
  const o: P = [X(dx), -Y(dy)]
  const bbl = add(fbl, o)
  const bbr = add(fbr, o)
  const btr = add(ftr, o)
  const btl = add(ftl, o)
  const pl = new Placer()
  const shapes: string[] = []
  const water = d.water === null || d.water === undefined ? null : num(d.water, NaN)
  if (water !== null && Number.isFinite(water) && water > 0) {
    const wh = Math.min(h, (water / h0) * h)
    const up: P = [0, -Y(wh)]
    const fwl = add(fbl, up)
    const fwr = add(fbr, up)
    shapes.push(PG([fbl, fbr, fwr, fwl], GREY, false, 0.01))
    shapes.push(PG([fbr, bbr, add(bbr, up), fwr], '#e6e6e6', false, 0.01))
    shapes.push(PG([fwl, fwr, add(fwr, o), add(fwl, o)], '#efefef', false, 0.01))
    shapes.push(L(fwl, fwr, true), L(fwr, add(fwr, o), true))
    pl.line(fwl, fwr)
    const wl = str(d.waterLabel)
    if (wl) {
      // A dimension line for the water height, just right of the side face.
      const x = Math.max(bbr[0], fbr[0]) + 3.5
      const top: P = [x, add(bbr, up)[1]]
      const bot: P = [x, bbr[1]]
      shapes.push(L(top, bot, false, SW * 0.7), L([x - 1, top[1]], [x + 1, top[1]], false, SW * 0.7), L([x - 1, bot[1]], [x + 1, bot[1]], false, SW * 0.7))
      pl.line(top, bot)
      const mid: P = [x + textW(wl) / 2 + 1.4, (top[1] + bot[1]) / 2]
      pl.text([mid, [mid[0], mid[1] - 3], [mid[0], mid[1] + 3]], wl)
    }
  }
  // visible edges
  shapes.push(PG([fbl, fbr, ftr, ftl]), PG([ftl, ftr, btr, btl]), PG([fbr, bbr, btr, ftr]))
  // hidden edges
  shapes.push(L(fbl, bbl, true), L(bbl, bbr, true), L(bbl, btl, true))
  pl.poly([fbl, fbr, ftr, ftl])
  pl.poly([ftl, ftr, btr, btl])
  pl.poly([fbr, bbr, btr, ftr])
  pl.line(fbl, bbl)
  pl.line(bbl, bbr)
  pl.line(bbl, btl)
  const labels = arr<string>(d.labels).map(str)
  const [ll, lb, lh] = [labels[0] ?? '', labels[1] ?? '', labels[2] ?? '']
  if (ll) pl.text([[(fbl[0] + fbr[0]) / 2, fbl[1] + 3.2], [(fbl[0] + fbr[0]) / 2, fbl[1] + 5]], ll)
  if (lh) {
    const w = textW(lh)
    pl.text([[fbl[0] - w / 2 - 1.8, (ftl[1] + fbl[1]) / 2], [fbl[0] - w / 2 - 3, (ftl[1] + fbl[1]) / 2]], lh)
  }
  if (lb) {
    const mid = mul(add(fbr, bbr), 0.5)
    const w = textW(lb)
    pl.text([[mid[0] + w / 2 + 2, mid[1] + 1.6], [mid[0] + w / 2 + 2.5, mid[1] + 3.4], [mid[0] + w / 2 + 4, mid[1]]], lb)
  }
  const name = str(d.name)
  if (name) pl.text([[(btl[0] + btr[0]) / 2, btl[1] - 3], [(btl[0] + btr[0]) / 2, btl[1] - 5]], name, { weight: 700 })
  return finish(shapes, pl)
}

// ---------------------------------------------------------------------------
// Bar model, the textbook way
// ---------------------------------------------------------------------------

function hBrace(x1: number, x2: number, y: number, dir: 1 | -1) {
  const h = Math.max(0.6, Math.min(1.8, (x2 - x1) / 4))
  const m = (x1 + x2) / 2
  return `M${f(x1)} ${f(y)} q 0 ${f(dir * h)} ${f(h)} ${f(dir * h)} H ${f(m - h)} q ${f(h)} 0 ${f(h)} ${f(dir * h)} q 0 ${f(-dir * h)} ${f(h)} ${f(-dir * h)} H ${f(x2 - h)} q ${f(h)} 0 ${f(h)} ${f(-dir * h)}`
}
function vBrace(x: number, y1: number, y2: number) {
  const h = Math.max(0.6, Math.min(2, (y2 - y1) / 4))
  const m = (y1 + y2) / 2
  return `M${f(x)} ${f(y1)} q ${f(h)} 0 ${f(h)} ${f(h)} V ${f(m - h)} q 0 ${f(h)} ${f(h)} ${f(h)} q ${f(-h)} 0 ${f(-h)} ${f(h)} V ${f(y2 - h)} q 0 ${f(h)} ${f(-h)} ${f(h)}`
}

function barModel(d: Record<string, unknown>, size: Size): string {
  const rows = arr<Record<string, unknown>>(d.rows).slice(0, 6)
  if (!rows.length) return ''
  const R = rows.map((r) => ({ name: str(r.name), parts: arr<Record<string, unknown>>(r.parts).slice(0, 12).map((p) => ({ w: Math.max(0.0001, num(p.size, 1)), label: str(p.label), dashed: !!p.dashed, gap: !!p.gap, shaded: !!p.shaded, units: Math.max(1, Math.min(12, Math.round(num(p.units, 1)))) })) }))
  const braces = arr<Record<string, unknown>>(d.braces)
    .map((b) => ({ row: num(b.row, 0), from: num(b.from, 0), to: num(b.to, num(b.from, 0)), label: str(b.label), below: !!b.below }))
    .filter((b) => R[b.row] && R[b.row].parts[b.from] && R[b.row].parts[b.to] && b.to >= b.from)
  const total = d.total && typeof d.total === 'object' ? (d.total as Record<string, unknown>) : null
  const ends = R.map((r) => {
    let a = 0
    return r.parts.map((p) => [a, (a += p.w)] as [number, number])
  })
  const max = Math.max(...ends.map((e) => (e.length ? e[e.length - 1][1] : 0)), 1e-9)
  const cuts = [...new Set(ends.flat().flat().map((v) => +v.toFixed(6)))].sort((a, b) => a - b)
  const idx = (v: number) => cuts.findIndex((c) => Math.abs(c - v) < 1e-6)
  const BW = BOX[size][0] * 0.78
  const widths = cuts.slice(1).map((c, i) => ((c - cuts[i]) / max) * BW)
  const need: { a: number; b: number; w: number }[] = []
  R.forEach((r, ri) =>
    r.parts.forEach((p, pi) => {
      need.push({ a: idx(ends[ri][pi][0]), b: idx(ends[ri][pi][1]), w: Math.max(4 * p.units, p.label ? (p.units > 1 ? p.units * (textW(p.label) + 2) : textW(p.label) + 2.4) : 4) })
    })
  )
  braces.forEach((b) => need.push({ a: idx(ends[b.row][b.from][0]), b: idx(ends[b.row][b.to][1]), w: textW(b.label) + 3 }))
  for (let pass = 0; pass < 4; pass++)
    for (const n of need.sort((x, y) => x.b - x.a - (y.b - y.a))) {
      const have = widths.slice(n.a, n.b).reduce((s, v) => s + v, 0)
      if (have < n.w) for (let i = n.a; i < n.b; i++) widths[i] += ((n.w - have) * (widths[i] || 1)) / (have || n.b - n.a)
    }
  const nameW = R.some((r) => r.name) ? Math.max(...R.map((r) => textW(r.name))) + 3 : 0
  const xs = cuts.map((_, i) => nameW + widths.slice(0, i).reduce((s, v) => s + v, 0))
  const X = (v: number) => xs[idx(v)]
  const BH = 7
  const BR = 3.6 + 1.2 + FS * 1.15 // brace depth, gap, text
  const ys: number[] = []
  let y = 0
  R.forEach((_, i) => {
    if (braces.some((b) => b.row === i && !b.below)) y += BR
    ys.push(y)
    y += BH + (braces.some((b) => b.row === i && b.below) ? BR : 0) + (i < R.length - 1 ? 3.5 : 0)
  })
  const pl = new Placer()
  const shapes: string[] = []
  R.forEach((r, ri) => {
    const top = ys[ri]
    const bot = top + BH
    if (r.name) pl.text([[nameW - 2 - textW(r.name) / 2, top + BH / 2]], r.name, { weight: 700 })
    r.parts.forEach((p, pi) => {
      const x1 = X(ends[ri][pi][0])
      const x2 = X(ends[ri][pi][1])
      const gap = p.gap
      const next = r.parts[pi + 1]
      shapes.push(`<rect x="${f(x1)}" y="${f(top)}" width="${f(x2 - x1)}" height="${BH}" fill="${p.shaded ? GREY : '#fff'}" stroke="none"/>`)
      for (let u = 1; u < p.units; u++) shapes.push(L([x1 + ((x2 - x1) * u) / p.units, top], [x1 + ((x2 - x1) * u) / p.units, bot]))
      shapes.push(L([x1, top], [x2, top], gap), L([x1, bot], [x2, bot], gap), L([x1, top], [x1, bot], p.dashed || gap))
      if (!next || next.gap) shapes.push(L([x2, top], [x2, bot], gap && !next))
      pl.block({ x: x1, y: top, w: x2 - x1, h: BH })
      // In a part split into units the name sits in the first unit, clear of the dividers.
      if (p.label) pl.out.push(`<text x="${f(p.units > 1 ? x1 + (x2 - x1) / p.units / 2 : (x1 + x2) / 2)}" y="${f(top + BH / 2)}" font-size="${FS}" font-weight="600" text-anchor="middle" dominant-baseline="central">${esc(p.label)}</text>`)
    })
  })
  for (const b of braces) {
    const x1 = X(ends[b.row][b.from][0])
    const x2 = X(ends[b.row][b.to][1])
    const edge = b.below ? ys[b.row] + BH + 0.8 : ys[b.row] - 0.8
    const dir = b.below ? 1 : -1
    shapes.push(PATH(hBrace(x1 + 0.4, x2 - 0.4, edge, dir), 'none', SW * 0.8))
    const depth = 2 * Math.max(0.6, Math.min(1.8, (x2 - x1 - 0.8) / 4))
    const ty = edge + dir * (depth + 1 + FS * 0.55)
    pl.text([[(x1 + x2) / 2, ty], [(x1 + x2) / 2, ty + dir * 1.5]], b.label)
  }
  if (total && str(total.label)) {
    const a = ys[Math.max(0, num(total.fromRow, 0))] ?? ys[0]
    const z = (ys[Math.min(R.length - 1, num(total.toRow, R.length - 1))] ?? ys[R.length - 1]) + BH
    const end = Math.max(...R.map((_, i) => (ends[i].length ? X(ends[i][ends[i].length - 1][1]) : nameW)))
    shapes.push(PATH(vBrace(end + 1.5, a, z), 'none', SW * 0.8))
    const t = str(total.label)
    const depth = 2 * Math.max(0.6, Math.min(2, (z - a) / 4))
    pl.text([[end + 1.5 + depth + 1.4 + textW(t) / 2, (a + z) / 2]], t)
  }
  return finish(shapes, pl, [[0, ys[0] - (braces.some((b) => b.row === 0 && !b.below) ? BR : 0)], [xs[xs.length - 1], y]])
}

// ---------------------------------------------------------------------------
// Graphs, pie, table, number line, squared grid
// ---------------------------------------------------------------------------

function niceStep(top: number) {
  const raw = top / 6
  const p = 10 ** Math.floor(Math.log10(raw || 1))
  return [1, 2, 2.5, 5, 10].map((m) => m * p).find((s) => s >= raw) ?? raw
}

function graph(d: Record<string, unknown>, size: Size, line: boolean): string {
  const cats = arr(d.categories).map(str).slice(0, 12)
  const values = arr(d.values).map((v) => num(v, 0)).slice(0, cats.length)
  if (cats.length < 2 || values.length !== cats.length) return ''
  const step0 = num(d.step, 0)
  const vmax = Math.max(...values, 0)
  const step = step0 > 0 && vmax / step0 <= 20 ? step0 : niceStep(vmax)
  const top = Math.max(step, Math.ceil(vmax / step) * step)
  const ticks = Math.round(top / step)
  const horizontal = !line && !!d.horizontal
  const [bw, bh] = BOX[size]
  const pl = new Placer()
  const shapes: string[] = []
  const title = str(d.title)
  const axis = str(d.axisLabel)
  const catAxis = str(d.categoryLabel)
  const show = !!d.showValues
  if (!horizontal) {
    const H = Math.min(bh - 14, 52)
    const W = Math.min(bw - 14, Math.max(cats.length * Math.max(9, ...cats.map((c) => textW(c) + 2)), 50))
    const colW = line ? W / (cats.length - 1) : W / cats.length
    const yv = (v: number) => H - (v / top) * H
    const xc = (i: number) => (line ? i * colW : i * colW + colW / 2)
    for (let i = 0; i <= ticks; i++) {
      shapes.push(`<line x1="0" x2="${f(W)}" y1="${f(yv(i * step))}" y2="${f(yv(i * step))}" stroke="#bdbdbd" stroke-width="0.2"/>`)
      const t = String(+(i * step).toFixed(2))
      // "The scale is not shown": gridlines stay, only the 0 is labelled.
      if (!d.hideScale || i === 0) pl.text([[-2.2 - textW(t, 3.2) / 2, yv(i * step)]], t, { size: 3.2 })
    }
    if (line) {
      for (let i = 0; i < cats.length; i++) shapes.push(`<line x1="${f(xc(i))}" x2="${f(xc(i))}" y1="0" y2="${f(H)}" stroke="#bdbdbd" stroke-width="0.2"/>`)
      shapes.push(`<polyline points="${values.map((v, i) => `${f(xc(i))},${f(yv(v))}`).join(' ')}" fill="none" stroke="#000" stroke-width="${f(SW * 1.3)}"/>`)
      values.forEach((v, i) => {
        shapes.push(`<circle cx="${f(xc(i))}" cy="${f(yv(v))}" r="0.9" fill="#000"/>`)
        if (i) pl.line([xc(i - 1), yv(values[i - 1])], [xc(i), yv(v)])
      })
    } else
      values.forEach((v, i) => {
        if (v <= 0) return
        const x = i * colW + colW * 0.2
        shapes.push(`<rect x="${f(x)}" y="${f(yv(v))}" width="${f(colW * 0.6)}" height="${f(H - yv(v))}" fill="${GREY}" stroke="#000" stroke-width="${f(SW * 0.8)}"/>`)
        pl.block({ x, y: yv(v), w: colW * 0.6, h: H - yv(v) })
      })
    cats.forEach((c, i) => pl.text([[xc(i), H + 3.4], [xc(i) + 1.2, H + 3.4], [xc(i), H + 6.4]], c, { size: 3.2 }))
    if (show) values.forEach((v, i) => pl.text([[xc(i), yv(v) - 2.6], [xc(i), yv(v) - 4.8], [xc(i) + 3.4, yv(v) - 2.6]], String(v), { size: 3.2, weight: 700 }))
    shapes.push(PATH(`M0 0V${f(H)}H${f(W + 1.5)}`, 'none', SW))
    pl.line([0, 0], [0, H])
    pl.line([0, H], [W, H])
    if (title) pl.text([[W / 2, -4.5], [W / 2, -7.5], [W / 2, -10.5]], title, { weight: 700 })
    if (catAxis) pl.text([[W / 2, H + 9.5], [W / 2, H + 12]], catAxis, { size: 3.2 })
    if (axis) {
      const w = Math.max(...Array.from({ length: ticks + 1 }, (_, i) => textW(String(+(i * step).toFixed(2)), 3.2)))
      const x = -w - 7
      pl.block({ x: x - 2, y: H / 2 - textW(axis, 3.2) / 2, w: 4, h: textW(axis, 3.2) })
      pl.out.push(`<text transform="translate(${f(x)} ${f(H / 2)}) rotate(-90)" font-size="3.2" font-weight="600" text-anchor="middle" dominant-baseline="central">${esc(axis)}</text>`)
    }
  } else {
    const rowH = 7
    const H = cats.length * rowH
    const W = Math.min(bw - 30, 70)
    const xv = (v: number) => (v / top) * W
    for (let i = 0; i <= ticks; i++) {
      shapes.push(`<line x1="${f(xv(i * step))}" x2="${f(xv(i * step))}" y1="0" y2="${f(H)}" stroke="#bdbdbd" stroke-width="0.2"/>`)
      pl.text([[xv(i * step), H + 2.6]], String(+(i * step).toFixed(2)), { size: 3 })
    }
    values.forEach((v, i) => {
      if (v > 0) {
        shapes.push(`<rect x="0" y="${f(i * rowH + 1.4)}" width="${f(xv(v))}" height="${f(rowH - 2.8)}" fill="${GREY}" stroke="#000" stroke-width="${f(SW * 0.8)}"/>`)
        pl.block({ x: 0, y: i * rowH + 1.4, w: xv(v), h: rowH - 2.8 })
      }
      pl.text([[-1.5 - textW(cats[i], 3) / 2, i * rowH + rowH / 2]], cats[i], { size: 3 })
      if (show) pl.text([[xv(v) + 1.5 + textW(String(v), 3) / 2, i * rowH + rowH / 2]], String(v), { size: 3, weight: 700 })
    })
    shapes.push(PATH(`M0 0V${f(H)}H${f(W + 1.5)}`, 'none', SW))
    if (title) pl.text([[W / 2, -4.5], [W / 2, -7.5]], title, { weight: 700 })
    if (axis) pl.text([[W / 2, H + 8]], axis, { size: 3.2 })
  }
  return finish(shapes, pl)
}

function pie(d: Record<string, unknown>, size: Size): string {
  const slices = arr<Record<string, unknown>>(d.slices).map((s) => ({ label: str(s.label), value: Math.max(0, num(s.value, 0)), show: str(s.show), right: !!s.rightAngle })).filter((s) => s.value > 0).slice(0, 8)
  if (slices.length < 2) return ''
  const total = slices.reduce((s, x) => s + x.value, 0)
  const R = Math.min(BOX[size][1] / 2 - 6, 24)
  const pl = new Placer()
  const shapes: string[] = []
  const P = (deg: number, r: number): P => [Math.sin((deg * Math.PI) / 180) * r, -Math.cos((deg * Math.PI) / 180) * r]
  let acc = 0
  const arcs = slices.map((s) => {
    const a0 = (acc / total) * 360
    acc += s.value
    return { ...s, a0, a1: (acc / total) * 360 }
  })
  arcs.forEach((s, i) => {
    const [x0, y0] = P(s.a0, R)
    const [x1, y1] = P(s.a1, R)
    shapes.push(PATH(`M0 0L${f(x0)} ${f(y0)}A${f(R)} ${f(R)} 0 ${s.a1 - s.a0 > 180 ? 1 : 0} 1 ${f(x1)} ${f(y1)}Z`, PIE_GREYS[i % PIE_GREYS.length], SW))
    pl.line([0, 0], [x0, y0])
    if (s.right) {
      const q = 2.4
      const a = P(s.a0, q)
      const b = P(s.a1, q)
      shapes.push(`<polyline points="${f(a[0])},${f(a[1])} ${f(a[0] + b[0])},${f(a[1] + b[1])} ${f(b[0])},${f(b[1])}" fill="none" stroke="#000" stroke-width="${f(SW * 0.8)}"/>`)
    }
  })
  for (let i = 0; i < 72; i++) pl.line(P(i * 5, R), P((i + 1) * 5, R))
  arcs.forEach((s) => {
    const mid = (s.a0 + s.a1) / 2
    const text = s.show ? `${s.label} ${s.show}` : s.label
    const inner = P(mid, R * 0.58)
    const outer = (r: number): P => {
      const p = P(mid, r)
      return [p[0] + (p[0] >= 0 ? 1 : -1) * (textW(text) / 2), p[1]]
    }
    pl.text([inner, P(mid, R * 0.45), P(mid, R * 0.7), outer(R + 3), outer(R + 5)], text)
  })
  const title = str(d.title)
  if (title) pl.text([[0, -R - 5], [0, -R - 8]], title, { weight: 700 })
  return finish(shapes, pl)
}

// A table cell may hold fractions written [a/b] or [w a/b]; they are drawn stacked.
const FRAC_RE = /(\[\d+(?: \d+)?\/\d+\])/
const cellParts = (cell: string) =>
  cell.split(FRAC_RE).filter(Boolean).map((t) => {
    const m = t.match(/^\[(?:(\d+) )?(\d+)\/(\d+)\]$/)
    if (!m) return { t, w: textW(t) }
    const whole = m[1] ?? ''
    const fw = Math.max(textW(m[2]), textW(m[3])) * 0.9 + 0.6
    return { whole, n: m[2], d: m[3], fw, w: (whole ? textW(whole) + 0.4 : 0) + fw }
  })
const cellW = (cell: string) => (/ink\s*bl[oa][bt]|covered/i.test(cell) ? 8 : cellParts(cell).reduce((s, p) => s + p.w, 0))
/** An ink blot: what a PSLE table shows over the numbers it hides. */
const BLOT_RE = /ink\s*bl[oa][bt]|covered|^\s*\(?\s*blot\s*\)?\s*$/i
function blotSvg(cx: number, cy: number, w: number, h: number): string {
  // A rounded splat that stays inside its cell: a lumpy body drawn as a smooth
  // closed curve, plus a few round drops.
  const rx = Math.min(w * 0.36, h * 0.62)
  const ry = h * 0.36
  const n = 14
  const pts: P[] = []
  for (let i = 0; i < n; i++) {
    const a = (i / n) * 2 * Math.PI
    const k = 0.82 + 0.12 * Math.sin(i * 2.3) + (i % 4 === 1 ? 0.16 : 0)
    pts.push([cx + rx * k * Math.cos(a), cy + ry * k * Math.sin(a)])
  }
  // Catmull-Rom through the points, as cubic Beziers
  let d = `M ${f(pts[0][0])} ${f(pts[0][1])}`
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n]
    const c1: P = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]
    const c2: P = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]
    d += ` C ${f(c1[0])} ${f(c1[1])} ${f(c2[0])} ${f(c2[1])} ${f(p2[0])} ${f(p2[1])}`
  }
  const drops = [
    [1.18, -0.7, 0.09],
    [-1.2, 0.62, 0.08],
    [0.45, 1.0, 0.065],
    [-0.62, -0.98, 0.06],
  ]
    .map(([dx, dy, rr]) => `<circle cx="${f(cx + dx * rx)}" cy="${f(cy + dy * ry)}" r="${f(rr * rx * 2)}" fill="#111"/>`)
    .join('')
  return `<path d="${d} Z" fill="#111"/>${drops}`
}

function cellSvg(cell: string, cx: number, cy: number, weight: number, w = 14, h = 7): string {
  if (BLOT_RE.test(cell)) return blotSvg(cx, cy, w, h)
  const parts = cellParts(cell)
  if (parts.every((p) => !('n' in p))) return `<text x="${f(cx)}" y="${f(cy)}" font-size="${FS}" font-weight="${weight}" text-anchor="middle" dominant-baseline="central">${esc(cell)}</text>`
  let x = cx - parts.reduce((s, p) => s + p.w, 0) / 2
  const out: string[] = []
  const T = (tx: number, ty: number, s: string, size = FS) => `<text x="${f(tx)}" y="${f(ty)}" font-size="${f(size)}" font-weight="${weight}" text-anchor="middle" dominant-baseline="central" xml:space="preserve">${esc(s)}</text>`
  for (const p of parts) {
    if ('n' in p && p.n) {
      if (p.whole) { out.push(T(x + textW(p.whole) / 2, cy, p.whole)); x += textW(p.whole) + 0.4 }
      const mx = x + p.fw / 2
      out.push(T(mx, cy - 2.1, p.n, FS * 0.9), T(mx, cy + 2.1, p.d, FS * 0.9), `<line x1="${f(x + 0.2)}" y1="${f(cy)}" x2="${f(x + p.fw - 0.2)}" y2="${f(cy)}" stroke="#000" stroke-width="0.3"/>`)
      x += p.fw
    } else { out.push(T(x + p.w / 2, cy, p.t ?? '')); x += p.w }
  }
  return out.join('')
}

function table(d: Record<string, unknown>): string {
  const rows = arr<unknown[]>(d.rows).map((r) => arr(r).map(str)).filter((r) => r.length).slice(0, 12)
  if (rows.length < 2) return ''
  const cols = Math.max(...rows.map((r) => r.length))
  const colW = Array.from({ length: cols }, (_, c) => Math.max(14, ...rows.map((r) => cellW(r[c] ?? '') + 5)))
  // rows with a stacked fraction are taller
  const rhs = rows.map((r) => (r.some((c) => FRAC_RE.test(c)) ? 10 : 7))
  const ys = rhs.map((_, i) => rhs.slice(0, i).reduce((s, v) => s + v, 0))
  const H = rhs.reduce((s, v) => s + v, 0)
  const xs = colW.map((_, i) => colW.slice(0, i).reduce((s, v) => s + v, 0))
  const W = colW.reduce((s, v) => s + v, 0)
  const pl = new Placer()
  const shapes: string[] = [`<rect x="0" y="0" width="${f(W)}" height="${f(rhs[0])}" fill="#e9e9e9"/>`]
  rows.forEach((r, ri) => r.forEach((cell, ci) => pl.out.push(cellSvg(cell, xs[ci] + colW[ci] / 2, ys[ri] + rhs[ri] / 2, ri ? 600 : 700, colW[ci], rhs[ri]))))
  for (let i = 0; i <= rows.length; i++) shapes.push(L([0, i < rows.length ? ys[i] : H], [W, i < rows.length ? ys[i] : H]))
  for (let c = 0; c <= cols; c++) {
    const x = c === cols ? W : xs[c]
    shapes.push(L([x, 0], [x, H]))
  }
  pl.line([0, 0], [W, H])
  const title = str(d.title)
  if (title) pl.text([[W / 2, -4]], title, { weight: 700 })
  return finish(shapes, pl)
}

function numberLine(d: Record<string, unknown>, size: Size): string {
  const min = num(d.min, 0)
  const max = num(d.max, 10)
  const step = num(d.step, 1)
  if (!(max > min) || !(step > 0) || (max - min) / step > 60) return ''
  const W = BOX[size][0] - 10
  const x = (v: number) => ((v - min) / (max - min)) * W
  const pl = new Placer()
  const shapes: string[] = [L([-2, 0], [W + 2, 0])]
  pl.line([-2, 0], [W + 2, 0])
  const every = Math.max(1, Math.round(num(d.labelEvery, 1)))
  const n = Math.round((max - min) / step)
  for (let i = 0; i <= n; i++) {
    const v = min + i * step
    const big = i % every === 0
    shapes.push(L([x(v), -(big ? 1.6 : 1)], [x(v), big ? 1.6 : 1]))
    if (big && d.showNumbers !== false) pl.text([[x(v), 4]], String(+v.toFixed(3)), { size: 3.2 })
  }
  for (const m of arr<Record<string, unknown>>(d.marks)) {
    const v = num(m.value, NaN)
    if (!Number.isFinite(v)) continue
    shapes.push(`<path d="M${f(x(v))} -1.8 l -1 -2.2 h 2 z" fill="#000"/>`)
    pl.text([[x(v), -6], [x(v), -8.5]], str(m.label), { weight: 700 })
  }
  return finish(shapes, pl, [[0, -9], [W, 6]])
}

function grid(d: Record<string, unknown>, size: Size): string {
  const cols = Math.max(1, Math.min(24, Math.round(num(d.cols, 6))))
  const rows = Math.max(1, Math.min(18, Math.round(num(d.rows, 4))))
  const cell = Math.min(BOX[size][0] / cols, BOX[size][1] / rows, 7)
  const on = new Set(arr(d.shaded).map((v) => Math.round(num(v, -1))))
  const pl = new Placer()
  const shapes: string[] = []
  for (let i = 0; i < rows; i++)
    for (let j = 0; j < cols; j++)
      shapes.push(`<rect x="${f(j * cell)}" y="${f(i * cell)}" width="${f(cell)}" height="${f(cell)}" fill="${on.has(i * cols + j) ? GREY : '#fff'}" stroke="#000" stroke-width="0.25"/>`)
  shapes.push(`<rect x="0" y="0" width="${f(cols * cell)}" height="${f(rows * cell)}" fill="none" stroke="#000" stroke-width="${f(SW)}"/>`)
  const line = arr<unknown>(d.symmetryLine)
  if (line.length === 4) shapes.push(L([num(line[0]) * cell, num(line[1]) * cell], [num(line[2]) * cell, num(line[3]) * cell], true, SW * 1.4))
  // Lines already drawn on the grid (x1, y1, x2, y2 at grid corners), and labelled corners, as in "complete the drawing" questions.
  for (const ln of arr<unknown>(d.lines)) {
    const v = arr<unknown>(ln).map((x) => num(x) * cell)
    if (v.length === 4) shapes.push(L([v[0], v[1]], [v[2], v[3]], false, SW * 2))
  }
  const pts = d.points && typeof d.points === 'object' ? Object.entries(d.points as Record<string, unknown>) : []
  const mid: P = [(cols * cell) / 2, (rows * cell) / 2]
  for (const [, at] of pts) {
    const v = arr<unknown>(at)
    if (v.length === 2) pl.line([num(v[0]) * cell - 0.1, num(v[1]) * cell], [num(v[0]) * cell + 0.1, num(v[1]) * cell])
  }
  for (const [name, at] of pts) {
    const v = arr<unknown>(at)
    if (v.length !== 2) continue
    const p: P = [num(v[0]) * cell, num(v[1]) * cell]
    shapes.push(`<circle cx="${f(p[0])}" cy="${f(p[1])}" r="0.6" fill="#000"/>`)
    const away = len(sub(p, mid)) > 0.01 ? unit(sub(p, mid)) : ([0, -1] as P)
    pl.text(ring(p, away, [2.4, 3.2, 4.2]), str(name), { weight: 700 })
  }
  pl.line([0, 0], [cols * cell, rows * cell])
  return finish(shapes, pl)
}

/** Cell colours for patterns: white, grey, dark, and '.' for no cell. */
const CELL: Record<string, string> = { w: '#fff', g: GREY, b: '#3a3a3a', d: '#8f8f8f' }

/**
 * Figures built from cells, as in pattern and "Figure 1, 2, 3…" questions:
 * a triangle grid (row r of a pyramid has 2r+1 small triangles, alternately
 * pointing up and down), a square grid, or dots. Each row is a string, one
 * letter per cell: w white, g grey, d dark grey, b black, '.' no cell.
 */
function pattern(d: Record<string, unknown>, size: Size): string {
  const kind = str(d.grid) || 'square'
  const rows = arr(d.rows)
    .map((r) => String(r ?? '').replace(/\s/g, '').slice(0, 40))
    .slice(0, 24)
    // In a triangle pyramid, a one-letter row is the whole row in that colour (row r has 2r + 1 triangles).
    .map((r, i) => (kind === 'triangle' && r.length === 1 && i > 0 ? r.repeat(2 * i + 1) : r))
  if (!rows.length || !rows.some((r) => /[^.\s]/.test(r))) return ''
  const longest = Math.max(...rows.map((r) => r.length))
  const pl = new Placer()
  const shapes: string[] = []
  const thin = SW * 0.75
  if (kind === 'triangle') {
    // Side s; a row with n cells is (n + 1) / 2 sides wide, centred on the widest row.
    const fitW = BOX[size][0] / ((longest + 1) / 2)
    const fitH = BOX[size][1] / (rows.length * 0.866)
    const s = Math.min(num(d.cell, 8), fitW, fitH, 12)
    const h = s * 0.866
    const W = ((longest + 1) / 2) * s
    rows.forEach((row, r) => {
      const x0 = (W - ((row.length + 1) / 2) * s) / 2
      const y = r * h
      ;[...row].forEach((c, i) => {
        if (c === '.' || c === ' ') return
        const x = x0 + (i * s) / 2
        const up = i % 2 === 0
        const pts: P[] = up ? [[x, y + h], [x + s, y + h], [x + s / 2, y]] : [[x, y], [x + s, y], [x + s / 2, y + h]]
        shapes.push(PG(pts, CELL[c] ?? '#fff', false, thin))
        pl.poly(pts)
      })
    })
  } else {
    const s = Math.min(num(d.cell, 7), BOX[size][0] / longest, BOX[size][1] / rows.length, 12)
    rows.forEach((row, r) =>
      [...row].forEach((c, i) => {
        if (c === '.' || c === ' ') return
        const x = i * s
        const y = r * s
        if (kind === 'dot') {
          shapes.push(`<circle cx="${f(x + s / 2)}" cy="${f(y + s / 2)}" r="${f(s * 0.2)}" fill="${c === 'w' ? '#fff' : '#000'}" stroke="#000" stroke-width="${f(thin)}"/>`)
          pl.block({ x: x + s * 0.3, y: y + s * 0.3, w: s * 0.4, h: s * 0.4 })
        } else {
          shapes.push(`<rect x="${f(x)}" y="${f(y)}" width="${f(s)}" height="${f(s)}" fill="${CELL[c] ?? '#fff'}" stroke="#000" stroke-width="${f(thin)}"/>`)
          pl.line([x, y], [x + s, y + s])
        }
      })
    )
  }
  return finish(shapes, pl)
}

/**
 * Several figures together: a row (or column) of figures with captions, such
 * as "Figure 1 … Figure 4" above a table. Each item is any other kind, with an
 * optional "caption" under it. Long rows wrap.
 */
function group(d: Record<string, unknown>, size: Size, depth: number): string {
  const items = arr<Record<string, unknown>>(d.items).slice(0, 12)
  if (!items.length) return ''
  const column = d.direction === 'column'
  const gap = 6
  const maxRow = BOX.large[0] + 20
  type Cell = { svg: string; w: number; h: number; caption: string }
  const cells: Cell[] = []
  for (const it of items) {
    const fig = (it?.figure && typeof it.figure === 'object' ? it.figure : it) as Record<string, unknown> | undefined
    const inner = fig && typeof fig === 'object' && fig.kind ? renderFigureAt(fig, str(fig.size) || size, depth + 1) : ''
    const m = /viewBox="([-\d.]+) ([-\d.]+) ([\d.]+) ([\d.]+)"/.exec(inner)
    const caption = str(it?.caption)
    if (!m) {
      if (caption) cells.push({ svg: '', w: textW(caption) + 2, h: 0, caption })
      continue
    }
    cells.push({ svg: inner, w: Math.max(Number(m[3]), caption ? textW(caption) + 2 : 0), h: Number(m[4]), caption })
  }
  if (!cells.length) return ''
  const capH = cells.some((c) => c.caption) ? FS + 2.5 : 0
  // Lay out in lines: a row wraps when it would get too wide; a column is one item per line.
  const lines: Cell[][] = []
  for (const c of cells) {
    const line = lines[lines.length - 1]
    const width = line ? line.reduce((s, x) => s + x.w + gap, 0) + c.w : Infinity
    if (!line || column || width > maxRow) lines.push([c])
    else line.push(c)
  }
  const lineW = lines.map((l) => l.reduce((s, x) => s + x.w, 0) + gap * (l.length - 1))
  const W = Math.max(...lineW)
  const out: string[] = []
  let y = 0
  lines.forEach((l, li) => {
    const H = Math.max(...l.map((c) => c.h))
    let x = (W - lineW[li]) / 2
    for (const c of l) {
      if (c.svg) {
        const vb = /viewBox="([-\d.]+) ([-\d.]+) ([\d.]+) ([\d.]+)"/.exec(c.svg)!
        const iw = Number(vb[3])
        // Bottom-aligned, centred in its slot.
        out.push(c.svg.replace('<svg ', `<svg x="${f(x + (c.w - iw) / 2)}" y="${f(y + H - c.h)}" width="${f(iw)}" height="${f(c.h)}" overflow="visible" `))
      }
      if (c.caption) out.push(`<text x="${f(x + c.w / 2)}" y="${f(y + H + 1.2 + FS * 0.8)}" font-size="${FS}" font-weight="700" text-anchor="middle">${esc(c.caption)}</text>`)
      x += c.w + gap
    }
    y += H + capH + (li < lines.length - 1 ? gap : 0)
  })
  const pad = 1.5
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${f(-pad)} ${f(-pad)} ${f(W + 2 * pad)} ${f(y + 2 * pad)}" data-w="${f(W + 2 * pad)}" data-h="${f(y + 2 * pad)}" font-family="${esc(FONT)}" fill="#000" stroke-linecap="round" stroke-linejoin="round">${out.join('')}</svg>`
}

// ---------------------------------------------------------------------------

/** Draw a diagram description; '' when it is not one we can draw. */
export function renderFigure(spec: unknown, sizeIn: string | undefined): string {
  return renderFigureAt(spec, sizeIn, 0)
}

function renderFigureAt(spec: unknown, sizeIn: string | undefined, depth: number): string {
  if (!spec || typeof spec !== 'object' || depth > 2) return ''
  const d = spec as Record<string, unknown>
  const size: Size = sizeIn === 'small' || sizeIn === 'large' ? sizeIn : 'medium'
  try {
    switch (d.kind) {
      case 'pattern':
        return pattern(d, size)
      case 'group':
        return group(d, size, depth)
      case 'geometry':
        return geometry(d, size)
      case 'cuboid':
        return cuboid(d, size)
      case 'barModel':
        return barModel(d, size)
      case 'barGraph':
        return graph(d, size, false)
      case 'lineGraph':
        return graph(d, size, true)
      case 'pie':
        return pie(d, size)
      case 'table':
        return table(d)
      case 'numberLine':
        return numberLine(d, size)
      case 'grid':
        return grid(d, size)
      default:
        return ''
    }
  } catch {
    return ''
  }
}
