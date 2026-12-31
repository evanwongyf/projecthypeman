import * as THREE from 'three'
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js'

// ── signed distance shapes ───────────────────────────────────────────────────

export type Sdf = (x: number, y: number, z: number) => number

/** Smooth union: two shapes melt together over a distance k, as flesh does. */
export const smin = (a: number, b: number, k: number) => {
  const h = Math.max(k - Math.abs(a - b), 0) / k
  return Math.min(a, b) - h * h * k * 0.25
}

export const ellipsoid = (cx: number, cy: number, cz: number, rx: number, ry: number, rz: number, tilt = 0): Sdf => {
  const c = Math.cos(tilt), s = Math.sin(tilt)
  return (x, y, z) => {
    const dx0 = x - cx, dy0 = y - cy, dz = (z - cz) / rz
    const dx = (dx0 * c + dy0 * s) / rx, dy = (-dx0 * s + dy0 * c) / ry
    const k0 = Math.hypot(dx, dy, dz)
    const k1 = Math.hypot(dx / rx, dy / ry, dz / rz)
    return k1 < 1e-6 ? -Math.min(rx, ry, rz) : (k0 * (k0 - 1)) / k1
  }
}

/** A capsule that tapers from ra to rb. */
export const limb = (a: [number, number, number], b: [number, number, number], ra: number, rb: number): Sdf => {
  const bx = b[0] - a[0], by = b[1] - a[1], bz = b[2] - a[2]
  const l2 = bx * bx + by * by + bz * bz
  return (x, y, z) => {
    const px = x - a[0], py = y - a[1], pz = z - a[2]
    const t = Math.min(1, Math.max(0, (px * bx + py * by + pz * bz) / l2))
    return Math.hypot(px - bx * t, py - by * t, pz - bz * t) - (ra + (rb - ra) * t)
  }
}

/** Turns a distance field into a smooth, watertight mesh (surface nets). */
export function polygonise(f: Sdf, min: THREE.Vector3Like, max: THREE.Vector3Like, step: number): THREE.BufferGeometry {
  const nx = Math.ceil((max.x - min.x) / step) + 1, ny = Math.ceil((max.y - min.y) / step) + 1, nz = Math.ceil((max.z - min.z) / step) + 1
  const v = new Float32Array(nx * ny * nz)
  const at = (i: number, j: number, k: number) => i + nx * (j + ny * k)
  for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) v[at(i, j, k)] = f(min.x + i * step, min.y + j * step, min.z + k * step)
  const id = new Int32Array(nx * ny * nz).fill(-1)
  const pos: number[] = [], idx: number[] = []
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    let sx = 0, sy = 0, sz = 0, n = 0
    const c = [v[at(i, j, k)], v[at(i + 1, j, k)], v[at(i, j + 1, k)], v[at(i + 1, j + 1, k)], v[at(i, j, k + 1)], v[at(i + 1, j, k + 1)], v[at(i, j + 1, k + 1)], v[at(i + 1, j + 1, k + 1)]]
    for (let a = 0; a < 8; a++) for (const bit of [1, 2, 4]) {
      if (a & bit) continue
      const b = a | bit
      if (c[a] < 0 === c[b] < 0) continue
      const t = c[a] / (c[a] - c[b])
      sx += (a & 1) + (bit === 1 ? t : 0); sy += ((a >> 1) & 1) + (bit === 2 ? t : 0); sz += ((a >> 2) & 1) + (bit === 4 ? t : 0); n++
    }
    if (!n) continue
    id[at(i, j, k)] = pos.length / 3
    pos.push(min.x + (i + sx / n) * step, min.y + (j + sy / n) * step, min.z + (k + sz / n) * step)
  }
  const quad = (a: number, b: number, c: number, d: number, flip: boolean) => {
    if (a < 0 || b < 0 || c < 0 || d < 0) return
    if (flip) idx.push(a, c, b, a, d, c)
    else idx.push(a, b, c, a, c, d)
  }
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const s = v[at(i, j, k)] < 0
    if (s !== v[at(i + 1, j, k)] < 0) quad(id[at(i, j - 1, k - 1)], id[at(i, j, k - 1)], id[at(i, j, k)], id[at(i, j - 1, k)], !s)
    if (s !== v[at(i, j + 1, k)] < 0) quad(id[at(i - 1, j, k - 1)], id[at(i - 1, j, k)], id[at(i, j, k)], id[at(i, j, k - 1)], !s)
    if (s !== v[at(i, j, k + 1)] < 0) quad(id[at(i - 1, j - 1, k)], id[at(i, j - 1, k)], id[at(i, j, k)], id[at(i - 1, j, k)], !s)
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  g.setIndex(idx)
  g.computeVertexNormals()
  return g
}

// ── cutting ──────────────────────────────────────────────────────────────────

export type Cut = { skin: THREE.BufferGeometry; caps: THREE.BufferGeometry | null }

/**
 * Cuts a closed mesh with the plane x = at (tilted by `slope` in y), giving the
 * two halves. The skin keeps its normals and UVs; each cut face is a fan of
 * rings whose UVs run from the middle to the rim, so a cross-section can be
 * painted on it whatever its outline.
 */
export function slice(src: THREE.BufferGeometry, at: number, slope = 0, oldCaps?: THREE.BufferGeometry | null): { left: Cut; right: Cut } {
  const g = src.index ? src.toNonIndexed() : src
  const P = g.attributes.position.array, N = g.attributes.normal.array, U = g.attributes.uv?.array
  const n = P.length / 3
  type Side = { p: number[]; n: number[]; u: number[] }
  const mk = (): Side => ({ p: [], n: [], u: [] })
  const sides: [Side, Side] = [mk(), mk()]
  const segs: number[][] = []
  const d = (x: number, y: number) => x - at - slope * y
  const vert = (i: number) => [P[i * 3], P[i * 3 + 1], P[i * 3 + 2], N[i * 3], N[i * 3 + 1], N[i * 3 + 2], U ? U[i * 2] : 0, U ? U[i * 2 + 1] : 0]
  const push = (s: Side, a: number[]) => { s.p.push(a[0], a[1], a[2]); s.n.push(a[3], a[4], a[5]); s.u.push(a[6], a[7]) }
  for (let i = 0; i < n; i += 3) {
    const t = [vert(i), vert(i + 1), vert(i + 2)]
    const e = t.map((q) => d(q[0], q[1]) || 1e-7)
    const out = e.map((q) => (q > 0 ? 1 : 0))
    const sum = out[0] + out[1] + out[2]
    if (sum === 0 || sum === 3) { for (const q of t) push(sides[sum ? 1 : 0], q); continue }
    // One corner is alone on its side.
    const lone = sum === 1 ? out.indexOf(1) : out.indexOf(0)
    const a = t[lone], b = t[(lone + 1) % 3], c = t[(lone + 2) % 3]
    const ea = e[lone], mix = (q: number[], eq: number) => a.map((x, k) => x + (q[k] - x) * (ea / (ea - eq)))
    const ab = mix(b, e[(lone + 1) % 3]), ac = mix(c, e[(lone + 2) % 3])
    const L = sides[out[lone]], O = sides[1 - out[lone]]
    push(L, a); push(L, ab); push(L, ac)
    push(O, ab); push(O, b); push(O, c); push(O, ab); push(O, c); push(O, ac)
    segs.push([ab[0], ab[1], ab[2], ac[0], ac[1], ac[2]])
  }
  const build = (s: Side) => {
    const o = new THREE.BufferGeometry()
    o.setAttribute('position', new THREE.Float32BufferAttribute(s.p, 3))
    o.setAttribute('normal', new THREE.Float32BufferAttribute(s.n, 3))
    o.setAttribute('uv', new THREE.Float32BufferAttribute(s.u, 2))
    return o
  }
  const loops = chain(segs)
  const capL = capOf(loops, 1, slope), capR = capOf(loops, -1, slope)
  const old: [THREE.BufferGeometry[], THREE.BufferGeometry[]] = [[], []]
  if (oldCaps?.attributes.position?.count) {
    // Caps from earlier cuts stay with whichever half they are on.
    const o = oldCaps.index ? oldCaps.toNonIndexed() : oldCaps
    const p = o.attributes.position.array, nn = o.attributes.normal.array, u = o.attributes.uv.array
    const s: [Side, Side] = [mk(), mk()]
    for (let i = 0; i < p.length / 3; i += 3) {
      const cx = (p[i * 3] + p[i * 3 + 3] + p[i * 3 + 6]) / 3, cy = (p[i * 3 + 1] + p[i * 3 + 4] + p[i * 3 + 7]) / 3
      const w = s[d(cx, cy) > 0 ? 1 : 0]
      for (let k = i; k < i + 3; k++) { w.p.push(p[k * 3], p[k * 3 + 1], p[k * 3 + 2]); w.n.push(nn[k * 3], nn[k * 3 + 1], nn[k * 3 + 2]); w.u.push(u[k * 2], u[k * 2 + 1]) }
    }
    s.forEach((q, i) => q.p.length && old[i].push(build(q)))
  }
  const join = (list: (THREE.BufferGeometry | null)[]) => {
    const l = list.filter((x): x is THREE.BufferGeometry => !!x)
    return l.length ? (l.length > 1 ? mergeGeometries(l) : l[0]) : null
  }
  return { left: { skin: build(sides[0]), caps: join([capL, ...old[0]]) }, right: { skin: build(sides[1]), caps: join([capR, ...old[1]]) } }
}

/** Joins loose edge segments into closed outlines. */
function chain(segs: number[][]): THREE.Vector3[][] {
  const key = (x: number, y: number, z: number) => `${Math.round(x * 2e4)},${Math.round(y * 2e4)},${Math.round(z * 2e4)}`
  const map = new Map<string, { p: THREE.Vector3; to: string[] }>()
  const node = (x: number, y: number, z: number) => {
    const k = key(x, y, z)
    if (!map.has(k)) map.set(k, { p: new THREE.Vector3(x, y, z), to: [] })
    return k
  }
  for (const s of segs) {
    const a = node(s[0], s[1], s[2]), b = node(s[3], s[4], s[5])
    if (a !== b) { map.get(a)!.to.push(b); map.get(b)!.to.push(a) }
  }
  const seen = new Set<string>(), loops: THREE.Vector3[][] = []
  for (const start of map.keys()) {
    if (seen.has(start)) continue
    const loop: THREE.Vector3[] = []
    let k: string | undefined = start
    while (k && !seen.has(k)) { seen.add(k); const v: { p: THREE.Vector3; to: string[] } = map.get(k)!; loop.push(v.p); k = v.to.find((t) => !seen.has(t)) }
    if (loop.length > 5) loops.push(loop)
  }
  return loops
}

const RINGS = [0.3, 0.55, 0.75, 0.9, 1]

function capOf(loops: THREE.Vector3[][], dir: 1 | -1, slope: number): THREE.BufferGeometry | null {
  const p: number[] = [], n: number[] = [], u: number[] = [], idx: number[] = []
  const nl = Math.hypot(1, slope), nx = dir / nl, ny = (-slope * dir) / nl
  for (const loop of loops) {
    let area = 0
    const c = new THREE.Vector3()
    for (let i = 0; i < loop.length; i++) {
      const a = loop[i], b = loop[(i + 1) % loop.length], w = a.y * b.z - b.y * a.z
      area += w; c.y += (a.y + b.y) * w; c.z += (a.z + b.z) * w
    }
    if (Math.abs(area) < 2e-4) continue
    c.y /= 3 * area; c.z /= 3 * area
    c.x = loop[0].x + slope * (c.y - loop[0].y)
    const pts = area > 0 === dir > 0 ? loop : [...loop].reverse()
    const o = p.length / 3, m = pts.length
    p.push(c.x, c.y, c.z); n.push(nx, ny, 0); u.push(0.5, 0.5)
    for (const r of RINGS) for (const q of pts) {
      p.push(c.x + (q.x - c.x) * r, c.y + (q.y - c.y) * r, c.z + (q.z - c.z) * r); n.push(nx, ny, 0)
      const th = Math.atan2(q.y - c.y, q.z - c.z)
      u.push(0.5 + 0.49 * r * Math.cos(th), 0.5 + 0.49 * r * Math.sin(th))
    }
    for (let i = 0; i < m; i++) {
      const j = (i + 1) % m
      idx.push(o, o + 1 + i, o + 1 + j)
      for (let r = 0; r < RINGS.length - 1; r++) {
        const a = o + 1 + r * m + i, b = o + 1 + r * m + j, e = a + m, f = b + m
        idx.push(a, e, f, a, f, b)
      }
    }
  }
  if (!idx.length) return null
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3))
  g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3))
  g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2))
  g.setIndex(idx)
  return g.toNonIndexed()
}

// ── shapes ───────────────────────────────────────────────────────────────────

/** A closed body along x with radius r(t) around a bent spine; t runs 0 to 1. */
export function spindle(len: number, r: (t: number, th: number) => number, bend: (t: number) => [number, number] = () => [0, 0], seg = 60, rad = 40): THREE.BufferGeometry {
  const p: number[] = [], idx: number[] = []
  for (let i = 0; i <= seg; i++) {
    const t = i / seg, [by, bz] = bend(t)
    for (let j = 0; j < rad; j++) {
      const th = (j / rad) * Math.PI * 2, q = Math.max(1e-4, r(t, th))
      p.push((t - 0.5) * len, by + Math.cos(th) * q, bz + Math.sin(th) * q)
    }
  }
  for (let i = 0; i < seg; i++) for (let j = 0; j < rad; j++) {
    const a = i * rad + j, b = i * rad + ((j + 1) % rad), c = a + rad, d = b + rad
    idx.push(a, b, d, a, d, c)
  }
  const a = p.length / 3
  p.push(-0.5 * len, bend(0)[0], bend(0)[1], 0.5 * len, bend(1)[0], bend(1)[1])
  for (let j = 0; j < rad; j++) { const k = (j + 1) % rad; idx.push(a, k, j, a + 1, seg * rad + j, seg * rad + k) }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3))
  g.setIndex(idx)
  g.computeVertexNormals()
  return g
}

/** A turned shape from an [r, y] outline, smoothed, for pots, bowls and plates. */
export function turned(outline: [number, number][], seg = 96, smooth = 6): THREE.BufferGeometry {
  const curve = new THREE.CatmullRomCurve3(outline.map(([r, y]) => new THREE.Vector3(r, y, 0)), false, 'centripetal')
  const pts = curve.getPoints(outline.length * smooth).map((q) => new THREE.Vector2(Math.max(0, q.x), q.y))
  return new THREE.LatheGeometry(pts, seg)
}

/** Knobbles a mesh along its normals. */
export function roughen(g: THREE.BufferGeometry, f: (x: number, y: number, z: number) => number): THREE.BufferGeometry {
  const w = mergeVertices(g.deleteAttribute('uv').deleteAttribute('normal'), 1e-4)
  w.computeVertexNormals()
  const p = w.attributes.position, n = w.attributes.normal
  for (let i = 0; i < p.count; i++) {
    const k = f(p.getX(i), p.getY(i), p.getZ(i))
    p.setXYZ(i, p.getX(i) + n.getX(i) * k, p.getY(i) + n.getY(i) * k, p.getZ(i) + n.getZ(i) * k)
  }
  w.computeVertexNormals()
  return w
}

/** Cheap smooth 3D noise, -1 to 1. */
export const wob = (x: number, y: number, z: number) =>
  (Math.sin(x * 1.7 + 1.3 * Math.sin(y * 1.1)) + Math.sin(y * 2.3 + 1.1 * Math.sin(z * 1.9)) + Math.sin(z * 1.9 + 1.7 * Math.sin(x * 1.3))) / 3
