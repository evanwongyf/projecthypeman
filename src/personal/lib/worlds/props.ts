import * as THREE from 'three'
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js'
import { fbm, glowTexture, rng } from './util'
import { windDepth, windify, windDirection, gustAt } from './wind'

/**
 * The things people leave around: cars, carts, laundry, lamps.
 *
 * Each kind is built once as a handful of merged geometries — one per
 * material — and then instanced, so a carpark of forty cars or a block's
 * worth of laundry is a few draw calls. Paint colours come in per instance.
 */

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z)

/**
 * A stone, built rather than loaded. A noisy sphere reads as a potato; real
 * rock is broken along planes. So the sphere is displaced by noise at two
 * scales and then cut by a handful of random planes, which leaves the flat,
 * sharp-edged faces of a split stone. The bottom is cut flat so it sits.
 * Size is the bounding box in metres: a tall narrow box is a standing stone,
 * a wide low one a slab.
 */
export function rockGeometry(size: [number, number, number], seed = 1, opts: { cuts?: number; lumpy?: number; detail?: number } = {}) {
  const r = rng(seed * 7919 + 13)
  const cuts = Array.from({ length: opts.cuts ?? 9 }, () => {
    const n = new THREE.Vector3(r() * 2 - 1, (r() * 2 - 1) * 0.8, r() * 2 - 1).normalize()
    return { n, d: 0.6 + r() * 0.25 }
  })
  cuts.push({ n: V(0, -1, 0), d: 0.55 })
  const lumpy = opts.lumpy ?? 1
  let geo: THREE.BufferGeometry = new THREE.IcosahedronGeometry(1, opts.detail ?? 5)
  geo.deleteAttribute('normal')
  geo.deleteAttribute('uv')
  geo = mergeVertices(geo)
  const pos = geo.attributes.position as THREE.BufferAttribute
  const v = V()
  const o = r() * 50
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i).normalize()
    let rad =
      1 +
      lumpy * 0.16 * fbm(v.x * 1.3 + v.z * 0.7 + o, v.y * 1.4 - v.z * 0.5 + o, 3) +
      lumpy * 0.05 * fbm(v.x * 5.1 + v.y * 2.3 + o, v.z * 5.3 - v.y * 1.9, 3)
    for (const c of cuts) {
      const k = v.dot(c.n)
      if (k > 0.01) rad = Math.min(rad, c.d / k)
    }
    v.multiplyScalar(rad)
    pos.setXYZ(i, (v.x * size[0]) / 2, ((v.y + 0.55) * size[1]) / 1.55, (v.z * size[2]) / 2)
  }
  geo.computeVertexNormals()
  geo.computeBoundingSphere()
  return geo
}

/** Text on a panel, for signs and shopfronts. */
export function signTexture(
  lines: string[],
  opts: { w?: number; h?: number; bg?: string; fg?: string; font?: string; border?: string; size?: number } = {},
) {
  const w = opts.w ?? 512
  const h = opts.h ?? 128
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const g = c.getContext('2d')!
  g.fillStyle = opts.bg ?? '#b3261e'
  g.fillRect(0, 0, w, h)
  if (opts.border) {
    g.strokeStyle = opts.border
    g.lineWidth = h * 0.06
    g.strokeRect(h * 0.05, h * 0.05, w - h * 0.1, h - h * 0.1)
  }
  g.fillStyle = opts.fg ?? '#ffe9a8'
  g.textAlign = 'center'
  g.textBaseline = 'middle'
  const size = opts.size ?? Math.floor((h / lines.length) * 0.62)
  g.font = opts.font ?? `800 ${size}px "Arial Black", "Helvetica Neue", Arial, sans-serif`
  lines.forEach((l, i) => g.fillText(l, w / 2, ((i + 0.5) / lines.length) * h))
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 8
  return t
}

let shadowTex: THREE.Texture | null = null
/** A soft dark patch under something heavy, so it sits on the ground instead of hovering. */
export function contactShadow(w: number, d: number, strength = 0.55) {
  if (!shadowTex) {
    const c = document.createElement('canvas')
    c.width = c.height = 128
    const g = c.getContext('2d')!
    const grad = g.createRadialGradient(64, 64, 6, 64, 64, 64)
    grad.addColorStop(0, 'rgba(0,0,0,1)')
    grad.addColorStop(0.55, 'rgba(0,0,0,0.6)')
    grad.addColorStop(1, 'rgba(0,0,0,0)')
    g.fillStyle = grad
    g.fillRect(0, 0, 128, 128)
    shadowTex = new THREE.CanvasTexture(c)
  }
  const m = new THREE.Mesh(
    new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, opacity: strength, depthWrite: false, color: '#000000', polygonOffset: true, polygonOffsetFactor: -2 }),
  )
  m.userData.noAO = true
  m.renderOrder = 1
  return m
}

// ---------------------------------------------------------------------------
// Cars
// ---------------------------------------------------------------------------

export type CarType = 'sedan' | 'hatch' | 'suv' | 'mpv' | 'taxi'
export type CarAt = { x: number; y: number; z: number; rot: number; type: CarType; color: THREE.ColorRepresentation }

type Profile = {
  len: number
  width: number
  /** Sill height: the bottom edge of the body between the wheels. */
  base: number
  /** The body outline from the front bottom corner, over the top, to the rear bottom corner. */
  upper: [number, number][]
  cabin: [number, number][]
  wheelR: number
  wheelX: [number, number]
  roof: number
}

const PROFILES: Record<Exclude<CarType, 'taxi'>, Profile> = {
  sedan: {
    len: 4.7, width: 1.8, base: 0.3, wheelR: 0.33, wheelX: [0.95, 3.75], roof: 1.44,
    upper: [[4.62, 0.3], [4.72, 0.48], [4.7, 0.72], [4.55, 0.82], [3.45, 0.98], [1.0, 0.99], [0.2, 0.96], [0.02, 0.82], [0, 0.5]],
    cabin: [[3.42, 0.96], [2.62, 1.4], [2.48, 1.44], [1.38, 1.44], [1.2, 1.4], [0.55, 0.98]],
  },
  hatch: {
    len: 4.1, width: 1.76, base: 0.3, wheelR: 0.31, wheelX: [0.78, 3.28], roof: 1.48,
    upper: [[4.02, 0.3], [4.12, 0.48], [4.1, 0.72], [3.95, 0.82], [3.0, 0.98], [0.3, 1.0], [0.05, 0.95], [0, 0.5]],
    cabin: [[2.98, 0.96], [2.22, 1.44], [2.08, 1.48], [0.55, 1.48], [0.28, 1.4], [0.18, 0.98]],
  },
  suv: {
    len: 4.65, width: 1.9, base: 0.4, wheelR: 0.38, wheelX: [0.98, 3.7], roof: 1.72,
    upper: [[4.55, 0.4], [4.66, 0.6], [4.64, 0.92], [4.48, 1.04], [3.5, 1.16], [0.3, 1.18], [0.05, 1.12], [0, 0.62]],
    cabin: [[3.46, 1.14], [2.8, 1.66], [2.62, 1.72], [0.55, 1.72], [0.3, 1.64], [0.2, 1.16]],
  },
  mpv: {
    len: 4.9, width: 1.85, base: 0.32, wheelR: 0.34, wheelX: [0.95, 3.95], roof: 1.86,
    upper: [[4.8, 0.32], [4.9, 0.52], [4.88, 0.8], [4.6, 0.95], [3.9, 1.08], [0.15, 1.1], [0.02, 1.0], [0, 0.55]],
    cabin: [[3.88, 1.06], [3.1, 1.8], [2.9, 1.86], [0.35, 1.86], [0.15, 1.78], [0.1, 1.08]],
  },
}

/** The whole side outline: sill and wheel arches along the bottom, then the upper outline. */
function bodyOutline(p: Profile): [number, number][] {
  const pts: [number, number][] = [[0.06, p.base]]
  const R = p.wheelR + 0.07
  for (const wx of p.wheelX) {
    const a0 = Math.asin(Math.min(1, Math.max(-1, (p.base - p.wheelR) / R)))
    for (let i = 0; i <= 8; i++) {
      const a = Math.PI - a0 - (i / 8) * (Math.PI - 2 * a0)
      pts.push([wx + Math.cos(a) * R, p.wheelR + Math.sin(a) * R])
    }
  }
  return [...pts, ...p.upper]
}

/** Extrudes an outline with every corner rounded, so nothing reads as a box. */
function extrude(points: [number, number][], depth: number, bevel: number, round = 0.1) {
  const P = points.map(([x, y]) => new THREE.Vector2(x, y))
  const n = P.length
  const s = new THREE.Shape()
  const start = P[0].clone().lerp(P[1], 0.5)
  s.moveTo(start.x, start.y)
  for (let i = 1; i <= n; i++) {
    const v = P[i % n]
    const prev = P[(i - 1) % n]
    const next = P[(i + 1) % n]
    const a = v.clone().lerp(prev, Math.min(0.45, round / Math.max(1e-3, v.distanceTo(prev))))
    const b = v.clone().lerp(next, Math.min(0.45, round / Math.max(1e-3, v.distanceTo(next))))
    s.lineTo(a.x, a.y)
    s.quadraticCurveTo(v.x, v.y, b.x, b.y)
  }
  s.closePath()
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 3, curveSegments: 4 })
  g.translate(0, 0, -depth / 2)
  return g
}

type CarParts = Record<'paint' | 'glass' | 'tyre' | 'rim' | 'trim' | 'head' | 'tail' | 'plate' | 'sign', THREE.BufferGeometry | null>

function carParts(type: CarType): CarParts {
  const p = PROFILES[type === 'taxi' ? 'sedan' : type]
  const L = p.len
  const W = p.width
  const parts: Record<string, THREE.BufferGeometry[]> = { paint: [], glass: [], tyre: [], rim: [], trim: [], head: [], tail: [], plate: [], sign: [] }
  const add = (k: string, g: THREE.BufferGeometry) => parts[k].push(g.index ? g.toNonIndexed() : g)

  const body = extrude(bodyOutline(p), W - 0.16, 0.08)
  add('paint', body)

  const cabin = extrude(p.cabin, W - 0.42, 0.06)
  add('glass', cabin)
  // The roof in paint, and the pillars between the windows.
  const roofLen = p.cabin[3][0] - p.cabin[2][0]
  const roof = new THREE.BoxGeometry(Math.abs(roofLen) + 0.25, 0.05, W - 0.4)
  roof.translate((p.cabin[2][0] + p.cabin[3][0]) / 2, p.roof + 0.03, 0)
  add('paint', roof)
  for (const side of [-1, 1]) {
    const pillar = new THREE.BoxGeometry(0.1, p.roof - p.cabin[0][1], 0.04)
    pillar.translate((p.cabin[2][0] + p.cabin[3][0]) / 2 + 0.05, (p.roof + p.cabin[0][1]) / 2, side * (W / 2 - 0.2))
    add('paint', pillar)
    // A chrome strip under the windows, and the mirror.
    const belt = new THREE.BoxGeometry(p.cabin[0][0] - p.cabin[5][0], 0.03, 0.02)
    belt.translate((p.cabin[0][0] + p.cabin[5][0]) / 2, p.cabin[0][1] + 0.01, side * (W / 2 - 0.2))
    add('rim', belt)
    const mirror = new THREE.BoxGeometry(0.16, 0.11, 0.2)
    mirror.translate(p.cabin[0][0] - 0.15, p.cabin[0][1] + 0.08, side * (W / 2 + 0.03))
    add('paint', mirror)
  }
  // Wheels.
  for (const wx of p.wheelX) {
    for (const side of [-1, 1]) {
      const tyre = new THREE.CylinderGeometry(p.wheelR, p.wheelR, 0.22, 22).rotateX(Math.PI / 2)
      tyre.translate(wx, p.wheelR, side * (W / 2 - 0.2))
      add('tyre', tyre)
      const rim = new THREE.CylinderGeometry(p.wheelR * 0.62, p.wheelR * 0.62, 0.225, 16).rotateX(Math.PI / 2)
      rim.translate(wx, p.wheelR, side * (W / 2 - 0.2))
      add('rim', rim)
      for (let s = 0; s < 5; s++) {
        const spoke = new THREE.BoxGeometry(0.05, p.wheelR * 1.1, 0.02)
        spoke.rotateZ((s / 5) * Math.PI)
        spoke.translate(wx, p.wheelR, side * (W / 2 - 0.085))
        add('trim', spoke)
      }
    }
  }
  // Lights, grille, plates.
  const front = p.upper[2][0]
  const headY = p.upper[2][1] - 0.04
  const rearY = p.upper[p.upper.length - 2][1] - 0.1
  for (const side of [-1, 1]) {
    const head = new THREE.BoxGeometry(0.1, 0.1, 0.38)
    head.translate(front + 0.02, headY, side * (W / 2 - 0.32))
    add('head', head)
    const tail = new THREE.BoxGeometry(0.1, 0.12, 0.42)
    tail.translate(-0.02, rearY, side * (W / 2 - 0.3))
    add('tail', tail)
  }
  const grille = new THREE.BoxGeometry(0.08, 0.16, W - 0.9)
  grille.translate(p.upper[1][0] + 0.02, p.upper[1][1] + 0.04, 0)
  add('trim', grille)
  const plateF = new THREE.BoxGeometry(0.04, 0.12, 0.5)
  plateF.translate(p.upper[1][0] + 0.06, p.base + 0.16, 0)
  add('plate', plateF)
  const plateR = new THREE.BoxGeometry(0.04, 0.12, 0.5)
  plateR.translate(-0.08, p.base + 0.22, 0)
  add('plate', plateR)
  if (type === 'taxi') {
    const sign = new THREE.BoxGeometry(0.28, 0.16, 0.8)
    sign.translate((p.cabin[2][0] + p.cabin[3][0]) / 2, p.roof + 0.14, 0)
    add('sign', sign)
  }

  const out = {} as CarParts
  for (const k of Object.keys(parts) as (keyof CarParts)[]) {
    const list = parts[k]
    if (!list.length) {
      out[k] = null
      continue
    }
    const merged = mergeGeometries(list.map((g) => {
      // Normalise attributes so everything merges: position, normal, uv.
      if (!g.attributes.uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2))
      for (const name of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(name)) g.deleteAttribute(name)
      return g
    }))!
    // Centre the car on its own footprint.
    merged.translate(-L / 2, 0, 0)
    merged.computeBoundingSphere()
    out[k] = merged
  }
  return out
}

/**
 * A carpark's worth of cars: sedans, hatchbacks, SUVs, people-movers and
 * taxis with their roof signs. Clear-coated paint picks up the sky; lights
 * come on with the dusk. Returns the group and a way to dim or brighten
 * the lamps.
 */
export function cars(list: CarAt[]) {
  const group = new THREE.Group()
  const paint = new THREE.MeshPhysicalMaterial({ color: '#ffffff', metalness: 0.55, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.05 })
  const glass = new THREE.MeshPhysicalMaterial({ color: '#0c1117', metalness: 0.1, roughness: 0.04, clearcoat: 1, envMapIntensity: 1.4 })
  const tyre = new THREE.MeshStandardMaterial({ color: '#141414', roughness: 0.92 })
  const rim = new THREE.MeshStandardMaterial({ color: '#c9ccd1', metalness: 1, roughness: 0.25 })
  const trim = new THREE.MeshStandardMaterial({ color: '#16181b', roughness: 0.55 })
  const head = new THREE.MeshStandardMaterial({ color: '#e8edf2', emissive: '#fff2d6', emissiveIntensity: 0, roughness: 0.1, metalness: 0.2 })
  const tail = new THREE.MeshStandardMaterial({ color: '#5a0f10', emissive: '#ff2a1a', emissiveIntensity: 0, roughness: 0.2 })
  const plate = new THREE.MeshStandardMaterial({ color: '#1a1a1a', roughness: 0.5 })
  const sign = new THREE.MeshStandardMaterial({ map: signTexture(['TAXI'], { bg: '#f4f1e8', fg: '#14325e', w: 256, h: 64 }), emissive: '#ffffff', emissiveMap: signTexture(['TAXI'], { bg: '#f4f1e8', fg: '#14325e', w: 256, h: 64 }), emissiveIntensity: 0.1 })
  const mats = { paint, glass, tyre, rim, trim, head, tail, plate, sign }

  const byType = new Map<CarType, CarAt[]>()
  for (const c of list) {
    if (!byType.has(c.type)) byType.set(c.type, [])
    byType.get(c.type)!.push(c)
  }
  const m4 = new THREE.Matrix4()
  const q = new THREE.Quaternion()
  const one = V(1, 1, 1)
  const col = new THREE.Color()
  for (const [type, cs] of byType) {
    const parts = carParts(type)
    for (const k of Object.keys(parts) as (keyof CarParts)[]) {
      const g = parts[k]
      if (!g) continue
      const mesh = new THREE.InstancedMesh(g, mats[k], cs.length)
      cs.forEach((c, i) => {
        q.setFromAxisAngle(V(0, 1, 0), c.rot)
        m4.compose(V(c.x, c.y, c.z), q, one)
        mesh.setMatrixAt(i, m4)
        if (k === 'paint') mesh.setColorAt(i, col.set(c.color))
      })
      mesh.castShadow = k === 'paint' || k === 'glass' || k === 'tyre'
      mesh.receiveShadow = true
      mesh.computeBoundingSphere()
      group.add(mesh)
    }
    for (const c of cs) {
      const s = contactShadow(5.4, 2.6, 0.6)
      s.position.set(c.x, c.y + 0.02, c.z)
      s.rotation.y = c.rot
      group.add(s)
    }
  }
  return {
    group,
    /** 0 by day, 1 at night: parked cars keep only a few lamps lit, and taxi signs glow. */
    setNight(k: number) {
      head.emissiveIntensity = k * 0.4
      tail.emissiveIntensity = k * 0.8
      sign.emissiveIntensity = 0.1 + k * 1.6
    },
  }
}

/** Random car colours in the proportions you actually see in a carpark. */
export function carColour(r: () => number) {
  const x = r()
  if (x < 0.3) return '#eceff1'
  if (x < 0.5) return '#1b1d20'
  if (x < 0.66) return '#9ea3a8'
  if (x < 0.76) return '#4a4f55'
  if (x < 0.83) return '#7a1820'
  if (x < 0.9) return '#1d3a66'
  if (x < 0.95) return '#c4b8a0'
  return '#2f4a3a'
}

export const TAXI_COLOURS = ['#1f5fbf', '#1f5fbf', '#f2c21b', '#141414', '#c8102e', '#9fb8c8']

// ---------------------------------------------------------------------------
// Carts
// ---------------------------------------------------------------------------

function steel() {
  return new THREE.MeshStandardMaterial({ color: '#c3c8cd', metalness: 1, roughness: 0.32 })
}

function bikeWheel(r: number, mat: THREE.Material, spokeMat: THREE.Material) {
  const g = new THREE.Group()
  const tyre = new THREE.Mesh(new THREE.TorusGeometry(r, 0.03, 8, 32), mat)
  g.add(tyre)
  for (let i = 0; i < 12; i++) {
    const s = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, r * 2, 4), spokeMat)
    s.rotation.z = (i / 12) * Math.PI
    g.add(s)
  }
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.1, 10).rotateX(Math.PI / 2), spokeMat)
  g.add(hub)
  return g
}

function umbrella(radius: number, colours: string[], height: number) {
  const c = document.createElement('canvas')
  c.width = 512
  c.height = 64
  const g2 = c.getContext('2d')!
  colours.forEach((col, i) => {
    g2.fillStyle = col
    g2.fillRect((i / colours.length) * 512, 0, 512 / colours.length + 1, 64)
  })
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  const g = new THREE.Group()
  const canopy = new THREE.Mesh(
    new THREE.ConeGeometry(radius, radius * 0.38, colours.length * 2, 4, true),
    new THREE.MeshStandardMaterial({ map: tex, side: THREE.DoubleSide, roughness: 0.8 }),
  )
  canopy.position.y = height
  canopy.castShadow = true
  // Fabric droops between the ribs: pull every vertex between them down a little.
  const pos = canopy.geometry.attributes.position as THREE.BufferAttribute
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i)
    const z = pos.getZ(i)
    const a = Math.atan2(z, x)
    const rr = Math.hypot(x, z)
    const between = Math.abs(Math.sin(a * colours.length))
    pos.setY(i, pos.getY(i) - between * 0.05 * (rr / radius))
  }
  canopy.geometry.computeVertexNormals()
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, height + 0.1, 8), new THREE.MeshStandardMaterial({ color: '#d8d8d8', metalness: 0.8, roughness: 0.3 }))
  pole.position.y = (height + 0.1) / 2
  g.add(canopy, pole)
  return g
}

export type Cart = { group: THREE.Group; update(dt: number, t: number): void; setNight(k: number): void; dispose(): void }

/** A little cloud of grill smoke that leans with the wind. */
function smoke(origin: THREE.Vector3, count = 14) {
  const tex = glowTexture('rgba(255,255,255,0.5)', 'rgba(255,255,255,0.12)')
  const puffs: { s: THREE.Sprite; age: number; life: number }[] = []
  const g = new THREE.Group()
  for (let i = 0; i < count; i++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color: '#d9d6d0', transparent: true, opacity: 0, depthWrite: false }))
    g.add(s)
    puffs.push({ s, age: (i / count) * 3, life: 3 })
  }
  return {
    group: g,
    /** `wind` in the smoke's own space; `gust` 0–1. */
    update(dt: number, wind: THREE.Vector3, gust: number) {
      for (const p of puffs) {
        p.age += dt
        if (p.age > p.life) p.age -= p.life
        const k = p.age / p.life
        p.s.position.set(
          origin.x + wind.x * k * (0.8 + gust * 1.4) + Math.sin(p.age * 2 + p.life) * 0.05,
          origin.y + k * 1.6,
          origin.z + wind.z * k * (0.8 + gust * 1.4),
        )
        p.s.scale.setScalar(0.25 + k * 0.9)
        ;(p.s.material as THREE.SpriteMaterial).opacity = Math.sin(k * Math.PI) * 0.22
      }
    },
    dispose() {
      tex.dispose()
    },
  }
}

/**
 * The sausage man's pushcart: a stainless steel box on bicycle wheels, a glass
 * case of buns, a hot plate of sausages under a striped umbrella, a gas bottle
 * slung underneath, and the smoke drifting off downwind.
 */
export function sausageCart(): Cart {
  const g = new THREE.Group()
  const st = steel()
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.82, 0.78), st)
  body.position.y = 0.82
  body.castShadow = body.receiveShadow = true
  const signTex = signTexture(['HOT SAUSAGE', 'BUN $2.50'], { bg: '#c0281e', fg: '#ffe9a8', w: 512, h: 160, border: '#ffe9a8' })
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.44), new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.6 }))
  sign.position.set(0, 0.86, 0.395)
  const sign2 = sign.clone()
  sign2.rotation.y = Math.PI
  sign2.position.z = -0.395
  // The glass case.
  const glass = new THREE.MeshPhysicalMaterial({ color: '#dfe9ee', roughness: 0.05, transparent: true, opacity: 0.22, depthWrite: false })
  const caseBox = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.42, 0.66), glass)
  caseBox.position.set(-0.42, 1.45, 0)
  const buns = new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.05, 0.14, 4, 8).rotateZ(Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#d9a35b', roughness: 0.7 }), 12)
  for (let i = 0; i < 12; i++) buns.setMatrixAt(i, new THREE.Matrix4().makeTranslation(-0.62 + (i % 4) * 0.13, 1.3 + Math.floor(i / 8) * 0.1, -0.2 + Math.floor((i % 8) / 4) * 0.2))
  // The hot plate and the sausages on it.
  const plate = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.04, 0.6), new THREE.MeshStandardMaterial({ color: '#202020', metalness: 0.6, roughness: 0.4 }))
  plate.position.set(0.42, 1.25, 0)
  const heat = new THREE.MeshStandardMaterial({ color: '#7a2d18', roughness: 0.35, emissive: '#ff5a1a', emissiveIntensity: 0.06 })
  const sausages = new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.028, 0.16, 4, 8).rotateZ(Math.PI / 2), heat, 10)
  for (let i = 0; i < 10; i++) sausages.setMatrixAt(i, new THREE.Matrix4().makeTranslation(0.3 + (i % 2) * 0.24, 1.3, -0.24 + Math.floor(i / 2) * 0.12))
  // Wheels, handle, leg, gas bottle.
  const tyre = new THREE.MeshStandardMaterial({ color: '#151515', roughness: 0.9 })
  for (const z of [-0.47, 0.47]) {
    const w = bikeWheel(0.32, tyre, st)
    w.position.set(0.35, 0.33, z)
    g.add(w)
  }
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.018, 6, 16, Math.PI), st)
  handle.rotation.set(0, Math.PI / 2, Math.PI / 2)
  handle.position.set(-0.95, 1.1, 0)
  const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.45, 6), st)
  leg.position.set(-0.7, 0.2, 0)
  const gas = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.3, 4, 12), new THREE.MeshStandardMaterial({ color: '#b5261e', roughness: 0.4, metalness: 0.2 }))
  gas.position.set(-0.3, 0.25, 0)
  // Ketchup and chilli.
  for (const [x, c] of [[0.82, '#c0261b'], [0.9, '#e0a21b']] as const) {
    const b = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.035, 0.18, 10), new THREE.MeshStandardMaterial({ color: c, roughness: 0.3 }))
    b.position.set(x, 1.32, 0.28)
    g.add(b)
  }
  const shade = umbrella(1.25, ['#c0281e', '#f3efe6', '#c0281e', '#f3efe6', '#c0281e', '#f3efe6', '#c0281e', '#f3efe6'], 2.35)
  shade.position.set(0.1, 0, -0.2)
  // A bare bulb under the umbrella for the evening trade.
  const bulbMat = new THREE.MeshBasicMaterial({ color: '#fff2d0' })
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.04, 10, 8), bulbMat)
  bulb.position.set(0.1, 2.05, -0.2)
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture('rgba(255,236,190,0.9)', 'rgba(255,190,110,0.25)'), color: '#ffc477', blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 }))
  halo.scale.setScalar(1.6)
  halo.position.copy(bulb.position)
  const ground = contactShadow(2.2, 1.4, 0.5)
  ground.position.y = 0.01
  g.add(body, sign, sign2, caseBox, buns, plate, sausages, handle, leg, gas, shade, bulb, halo, ground)
  g.traverse((o) => {
    if ((o as THREE.Mesh).isMesh && o !== ground && o !== caseBox) o.castShadow = true
  })
  const fumes = smoke(V(0.42, 1.35, 0))
  g.add(fumes.group)
  const inv = new THREE.Quaternion()
  const here = V()
  return {
    group: g,
    update(dt) {
      // The wind blows in world space; the smoke lives in the cart's.
      g.getWorldQuaternion(inv).invert()
      g.getWorldPosition(here)
      const w = windDirection()
      fumes.update(dt, V(w.x, 0, w.y).applyQuaternion(inv), gustAt(here.x, here.z))
    },
    setNight(k) {
      ;(halo.material as THREE.SpriteMaterial).opacity = k * 0.9
      bulbMat.color.setScalar(0.4 + k * 0.6)
      heat.emissiveIntensity = 0.06 + k * 0.25
    },
    dispose() {
      fumes.dispose()
      signTex.dispose()
    },
  }
}

/**
 * The ice-cream uncle: a motorbike with a freezer box for a sidecar, a big
 * rainbow umbrella, a stack of wafers and the rainbow bread.
 */
export function iceCreamCart(): Cart {
  const g = new THREE.Group()
  const red = new THREE.MeshStandardMaterial({ color: '#a8231f', metalness: 0.4, roughness: 0.35 })
  const chrome = steel()
  const black = new THREE.MeshStandardMaterial({ color: '#141414', roughness: 0.8 })
  // The bike.
  for (const x of [-0.65, 0.65]) {
    const w = bikeWheel(0.28, black, chrome)
    w.position.set(x, 0.28, 0)
    g.add(w)
  }
  const frame = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.25, 8).rotateZ(Math.PI / 2 - 0.15), chrome)
  frame.position.set(0, 0.55, 0)
  const tank = new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 10).scale(1.4, 0.7, 0.8), red)
  tank.position.set(0.18, 0.78, 0)
  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.08, 0.24), black)
  seat.position.set(-0.28, 0.8, 0)
  const fork = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.7, 6), chrome)
  fork.position.set(0.58, 0.62, 0)
  fork.rotation.z = -0.35
  const bars = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.62, 6).rotateX(Math.PI / 2), chrome)
  bars.position.set(0.48, 1.0, 0)
  const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.07, 12, 8), new THREE.MeshStandardMaterial({ color: '#f3f3f3', emissive: '#fff4da', emissiveIntensity: 0 }))
  lamp.position.set(0.66, 0.88, 0)
  const guard = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.04, 6, 16, Math.PI), red)
  guard.position.set(-0.65, 0.3, 0)
  // The freezer box sidecar.
  const boxTex = signTexture(['ICE CREAM', '$1.50 · $2'], { bg: '#f5f3ee', fg: '#1d4e9e', w: 512, h: 200, border: '#e23a2e' })
  const box = new THREE.Mesh(
    new THREE.BoxGeometry(0.95, 0.62, 0.62),
    [
      new THREE.MeshStandardMaterial({ color: '#f3f1ec', roughness: 0.45 }),
      new THREE.MeshStandardMaterial({ color: '#f3f1ec', roughness: 0.45 }),
      new THREE.MeshStandardMaterial({ color: '#2c5fad', roughness: 0.4 }),
      new THREE.MeshStandardMaterial({ color: '#d9d9d9', roughness: 0.5 }),
      new THREE.MeshStandardMaterial({ map: boxTex, roughness: 0.45 }),
      new THREE.MeshStandardMaterial({ map: boxTex, roughness: 0.45 }),
    ],
  )
  box.position.set(-0.05, 0.72, 0.68)
  const sideWheel = bikeWheel(0.22, black, chrome)
  sideWheel.position.set(-0.05, 0.22, 1.02)
  // Wafers, and the loaf of rainbow bread.
  const wafers = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.16, 0.1), new THREE.MeshStandardMaterial({ color: '#d7a35c', roughness: 0.8 }))
  wafers.position.set(0.25, 1.11, 0.62)
  const bread = new THREE.Group()
  ;['#e86a8c', '#f2d14a', '#6fc06f', '#f39a4a'].forEach((c, i) => {
    const s = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.035, 0.12), new THREE.MeshStandardMaterial({ color: c, roughness: 0.9 }))
    s.position.y = i * 0.036
    bread.add(s)
  })
  bread.position.set(-0.25, 1.05, 0.62)
  const shade = umbrella(1.15, ['#e23a2e', '#f39a1f', '#f6d62a', '#3fae49', '#2f7bd1', '#7b4bb8'], 2.3)
  shade.position.set(-0.05, 0.4, 0.68)
  const ground = contactShadow(2.4, 2.0, 0.45)
  ground.position.set(0, 0.01, 0.4)
  g.add(frame, tank, seat, fork, bars, lamp, guard, box, sideWheel, wafers, bread, shade, ground)
  g.traverse((o) => {
    if ((o as THREE.Mesh).isMesh && o !== ground) o.castShadow = true
  })
  return {
    group: g,
    update() {},
    setNight(k) {
      ;(lamp.material as THREE.MeshStandardMaterial).emissiveIntensity = k * 1.5
    },
    dispose() {
      boxTex.dispose()
    },
  }
}

// ---------------------------------------------------------------------------
// Laundry on bamboo poles
// ---------------------------------------------------------------------------

/** A pole sticking out of a wall: where it starts, which way it points, how long. */
export type PoleAt = { x: number; y: number; z: number; dir: number; len?: number }

let clothTex: THREE.DataTexture | null = null
/** Four garment cut-outs side by side: a shirt, a towel, trousers, a sarong. */
function clothAtlas() {
  if (clothTex) return clothTex
  const S = 512
  const c = document.createElement('canvas')
  c.width = S
  c.height = 128
  const g = c.getContext('2d')!
  g.fillStyle = '#ffffff'
  // Shirt.
  g.beginPath()
  g.moveTo(14, 6)
  g.lineTo(50, 0)
  g.lineTo(78, 0)
  g.lineTo(114, 6)
  g.lineTo(122, 40)
  g.lineTo(98, 44)
  g.lineTo(96, 120)
  g.lineTo(32, 120)
  g.lineTo(30, 44)
  g.lineTo(6, 40)
  g.closePath()
  g.fill()
  // Towel, with stripes.
  g.fillRect(134, 0, 116, 124)
  g.fillStyle = 'rgba(0,0,0,0.12)'
  g.fillRect(134, 96, 116, 8)
  g.fillRect(134, 108, 116, 4)
  g.fillStyle = '#ffffff'
  // Trousers.
  g.beginPath()
  g.moveTo(266, 0)
  g.lineTo(374, 0)
  g.lineTo(380, 126)
  g.lineTo(334, 126)
  g.lineTo(320, 40)
  g.lineTo(306, 126)
  g.lineTo(260, 126)
  g.closePath()
  g.fill()
  // Sarong, with a batik-ish print.
  g.fillRect(392, 0, 116, 110)
  g.fillStyle = 'rgba(0,0,0,0.16)'
  for (let i = 0; i < 18; i++) {
    g.beginPath()
    g.arc(400 + (i % 6) * 20, 14 + Math.floor(i / 6) * 34, 6, 0, Math.PI * 2)
    g.fill()
  }
  const img = g.getImageData(0, 0, S, 128)
  const out = new Uint8Array(S * 128 * 4)
  for (let y = 0; y < 128; y++) {
    for (let x = 0; x < S; x++) {
      const si = (y * S + x) * 4
      const di = ((127 - y) * S + x) * 4
      const a = img.data[si + 3]
      out[di] = a ? img.data[si] : 230
      out[di + 1] = a ? img.data[si + 1] : 230
      out[di + 2] = a ? img.data[si + 2] : 230
      out[di + 3] = a
    }
  }
  clothTex = new THREE.DataTexture(out, S, 128)
  clothTex.colorSpace = THREE.SRGBColorSpace
  clothTex.generateMipmaps = true
  clothTex.minFilter = THREE.LinearMipmapLinearFilter
  clothTex.magFilter = THREE.LinearFilter
  clothTex.needsUpdate = true
  return clothTex
}

/** One garment shape, hanging from its top edge, with folds; free to move towards its hem. */
function garment(kind: number, w: number, h: number) {
  const geo = new THREE.PlaneGeometry(w, h, 5, 6)
  geo.translate(0, -h / 2, 0)
  const pos = geo.attributes.position as THREE.BufferAttribute
  const uv = geo.attributes.uv as THREE.BufferAttribute
  const wind = new Float32Array(pos.count * 2)
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i)
    const y = pos.getY(i)
    // Soft folds hanging from the pole.
    pos.setZ(i, Math.sin((x / w) * Math.PI * 3) * 0.025 * (-y / h))
    uv.setX(i, (kind + uv.getX(i)) / 4)
    wind[i * 2] = Math.pow(-y / h, 1.2) * 0.9
    wind[i * 2 + 1] = kind * 1.3
  }
  geo.computeVertexNormals()
  geo.setAttribute('aWind', new THREE.BufferAttribute(wind, 2))
  return geo
}

const CLOTH_COLOURS = ['#f2f2ee', '#2f5ea8', '#d94d3f', '#f0c84a', '#3d8a5a', '#e98fb0', '#2b2b2e', '#9fc6e0', '#f5e6c8', '#7a5ba6', '#e57a2e', '#bcbcbc']

/**
 * Bamboo poles slotted into their holders under the windows, with the day's
 * washing threaded on: shirts, towels, trousers, sarongs, each pinned at the
 * pole and free at the hem, all lifting and flapping in the same gusts.
 */
export function laundry(poles: PoleAt[], seed = 3, fill = 0.85) {
  const r = rng(seed)
  const group = new THREE.Group()
  // Bamboo: pale green-gold with a darker ring at every node.
  const c = document.createElement('canvas')
  c.width = 16
  c.height = 256
  const g = c.getContext('2d')!
  g.fillStyle = '#c9b77a'
  g.fillRect(0, 0, 16, 256)
  for (let y = 0; y < 256; y += 64) {
    g.fillStyle = '#8f7a44'
    g.fillRect(0, y, 16, 5)
    g.fillStyle = '#ddd0a0'
    g.fillRect(0, y + 5, 16, 3)
  }
  const bambooTex = new THREE.CanvasTexture(c)
  bambooTex.colorSpace = THREE.SRGBColorSpace
  bambooTex.wrapT = THREE.RepeatWrapping
  bambooTex.repeat.set(1, 3)
  const poleMat = new THREE.MeshStandardMaterial({ map: bambooTex, roughness: 0.55 })
  const holderMat = new THREE.MeshStandardMaterial({ color: '#8a8d90', metalness: 0.7, roughness: 0.45 })
  const poleGeo = new THREE.CylinderGeometry(0.022, 0.026, 1, 8).rotateZ(Math.PI / 2).translate(0.5, 0, 0)
  const holderGeo = new THREE.CylinderGeometry(0.035, 0.035, 0.12, 8).rotateZ(Math.PI / 2)

  const poleList: THREE.Matrix4[] = []
  const holderList: THREE.Matrix4[] = []
  const clothes: { m: THREE.Matrix4; kind: number; col: string }[] = []
  const up = V(0, 1, 0)
  for (const p of poles) {
    const len = p.len ?? 2.6
    const q = new THREE.Quaternion().setFromAxisAngle(up, p.dir)
    poleList.push(new THREE.Matrix4().compose(V(p.x, p.y, p.z), q, V(len, 1, 1)))
    for (const along of [0.06, 0.9]) {
      const at = V(along, 0, 0).applyQuaternion(q).add(V(p.x, p.y - 0.01, p.z))
      holderList.push(new THREE.Matrix4().compose(at, q, V(1, 1, 1)))
    }
    if (r() > fill) continue
    // Garments along the pole, skipping the end by the wall.
    let at = 0.35
    while (at < len - 0.3) {
      const kind = Math.floor(r() * 4)
      const w = [0.55, 0.6, 0.45, 0.6][kind]
      if (at + w > len - 0.1) break
      const centre = V(at + w / 2, 0, 0).applyQuaternion(q).add(V(p.x, p.y - 0.02, p.z))
      const twist = new THREE.Quaternion().setFromAxisAngle(up, p.dir + (r() - 0.5) * 0.15)
      const s = 0.85 + r() * 0.3
      clothes.push({ m: new THREE.Matrix4().compose(centre, twist, V(s, s, s)), kind, col: CLOTH_COLOURS[Math.floor(r() * CLOTH_COLOURS.length)] })
      at += w * s + 0.06 + r() * 0.12
    }
  }
  const inst = (geo: THREE.BufferGeometry, mat: THREE.Material, ms: THREE.Matrix4[], cast = true) => {
    const mesh = new THREE.InstancedMesh(geo, mat, Math.max(1, ms.length))
    ms.forEach((m, i) => mesh.setMatrixAt(i, m))
    mesh.count = ms.length
    mesh.castShadow = cast
    mesh.receiveShadow = true
    mesh.computeBoundingSphere()
    group.add(mesh)
    return mesh
  }
  inst(poleGeo, poleMat, poleList)
  inst(holderGeo, holderMat, holderList, false)

  const atlas = clothAtlas()
  const clothMat = windify(
    new THREE.MeshStandardMaterial({ map: atlas, alphaTest: 0.5, alphaToCoverage: true, side: THREE.DoubleSide, roughness: 0.9 }),
    { mode: 'attr', scale: 0.32, flutter: 0.05 },
  )
  const depth = windDepth({ mode: 'attr', scale: 0.32, flutter: 0.05, map: atlas, alphaTest: 0.5 })
  const sizes: [number, number][] = [[0.55, 0.62], [0.6, 0.85], [0.45, 0.95], [0.6, 1.05]]
  for (let k = 0; k < 4; k++) {
    const mine = clothes.filter((cl) => cl.kind === k)
    if (!mine.length) continue
    const mesh = inst(garment(k, sizes[k][0], sizes[k][1]), clothMat, mine.map((cl) => cl.m))
    mine.forEach((cl, i) => mesh.setColorAt(i, new THREE.Color(cl.col)))
    mesh.customDepthMaterial = depth
  }
  return group
}
