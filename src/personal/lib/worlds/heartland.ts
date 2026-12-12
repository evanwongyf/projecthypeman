import * as THREE from 'three'
import type { WorldDef, WorldInstance } from './engine'
import type { Env, Mood } from './mood'
import { pbr, radialGround, scatter, terrainMaterial, type Placement } from './assets'
import { forest, grass, type TreeAt } from './foliage'
import { hdbEstate, kopitiam, mbox, Kit, type BlockSpec } from './buildings'
import { flock } from './life'
import { carColour, cars, iceCreamCart, sausageCart, TAXI_COLOURS, type CarAt, type CarType } from './props'
import { fbm, glowTexture, rng } from './util'

/**
 * Heartland: an HDB estate in the evening of a hot day.
 *
 * Slab blocks round a small plaza, the washing out on bamboo poles at the
 * back of every one; the kopitiam under its zinc roof with the stalls lit
 * and the fans turning; covered linkways out to each void deck; a
 * playground with swings; a surface carpark; the sausage man and the
 * ice-cream uncle at their carts. Out on the main road the traffic goes by
 * under the lamps. Rain trees over everything, palms down the estate road.
 */

const MOODS: Mood[] = [
  {
    name: 'morning',
    skyTop: '#4f8cc4', skyLow: '#efe2c8', sunGlow: '#ffe4b8',
    fog: '#d9d6c8', fogNear: 60, fogFar: 700,
    sunAz: 95, sunEl: 15, sunColor: '#ffdcae', sunInt: 2.4,
    hemiSky: '#cde0ec', hemiGround: '#6f6a55', hemiInt: 1.0,
    stars: 0.04, exposure: 1.0, bloom: 0.2, wind: 0.3, cloud: 0.45,
  },
  {
    name: 'noon',
    skyTop: '#3b7fc4', skyLow: '#dfe9ec', sunGlow: '#fff8e8',
    fog: '#d6dedd', fogNear: 80, fogFar: 950,
    sunAz: 160, sunEl: 72, sunColor: '#fff4e2', sunInt: 3.0,
    hemiSky: '#d2e6f2', hemiGround: '#7c7560', hemiInt: 1.15,
    stars: 0, exposure: 0.88, bloom: 0.1, wind: 0.5, cloud: 0.55,
  },
  {
    name: 'evening',
    skyTop: '#33477a', skyLow: '#f2a06e', sunGlow: '#ffbd86',
    fog: '#c7a594', fogNear: 50, fogFar: 650,
    sunAz: 275, sunEl: 7, sunColor: '#ffa868', sunInt: 2.6,
    hemiSky: '#9ea8c6', hemiGround: '#5a4534', hemiInt: 0.75,
    stars: 0.18, exposure: 1.05, bloom: 0.42, wind: 0.35, cloud: 0.45,
  },
  {
    name: 'night',
    skyTop: '#0a0d1c', skyLow: '#3a2e38', sunGlow: '#d9e1ff',
    fog: '#1e1c26', fogNear: 40, fogFar: 520,
    sunAz: 300, sunEl: 32, sunColor: '#aab5d8', sunInt: 0.35,
    hemiSky: '#2c3252', hemiGround: '#1a1614', hemiInt: 0.32,
    stars: 0.6, exposure: 1.22, bloom: 0.62, wind: 0.2, cloud: 0.3,
  },
]

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

export function heartGround(x: number, z: number) {
  const d = Math.hypot(x, z)
  return smooth(260, 900, d) * (fbm(x * 0.004, z * 0.004, 3) * 0.5 + 0.5) * 30
}

type Rect = { x0: number; x1: number; z0: number; z1: number }
const inR = (x: number, z: number, r: Rect, pad = 0) => x > r.x0 - pad && x < r.x1 + pad && z > r.z0 - pad && z < r.z1 + pad

const PLAZA: Rect = { x0: -18, x1: 10, z0: -16, z1: 8 }
const CARPARK: Rect = { x0: 18, x1: 40, z0: -24, z1: -4 }
const ESTATE_ROAD: Rect = { x0: 26, x1: 33, z0: -4, z1: 24 }
const MAIN_ROAD = { z: 28, half: 4.2 }
const PLAY = { x: -24, z: 12, w: 12, d: 9 }
const KOPI = { x: -4, z: -6 }

/** Footpaths: [ax, az, bx, bz, width]. */
const PATHS: [number, number, number, number, number][] = [
  [-4, -16, -4, -33, 3],
  [-18, -6, -46, -6, 3],
  [10, -8, 20, -8, 3],
  [-14, 6, -22, 10, 3],
  [2, 8, 2, 22, 3],
]
const segD = (x: number, z: number, [ax, az, bx, bz]: number[]) => {
  const dx = bx - ax
  const dz = bz - az
  const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz)))
  return Math.hypot(x - ax - dx * t, z - az - dz * t)
}
const onPath = (x: number, z: number, pad = 0) => PATHS.some((p) => segD(x, z, p) < p[4] / 2 + pad)

const BLOCKS: BlockSpec[] = [
  { x: -8, z: -42, rot: Math.PI, floors: 14, units: 8, number: '512', scheme: 0 },
  { x: -48, z: -8, rot: Math.PI / 2, floors: 12, units: 6, number: '510', scheme: 1 },
  { x: 46, z: -18, rot: -Math.PI / 2, floors: 11, units: 6, number: '514', scheme: 2 },
  { x: -78, z: -66, rot: 0, floors: 16, units: 6, number: '508', scheme: 3 },
  { x: 74, z: -74, rot: Math.PI / 2, floors: 15, units: 7, number: '516', scheme: 4 },
]

/** Rough footprint of a block, for keeping trees and grass off it. */
const footprintOf = (b: BlockSpec): Rect => {
  const L = b.units * 7.2
  const along = Math.abs(Math.cos(b.rot)) > 0.5
  const cx = b.x + (along ? 0 : -Math.sin(b.rot) * 3.5)
  const cz = b.z + (along ? -Math.cos(b.rot) * 3.5 : 0)
  const hw = along ? L / 2 + 2 : 7.5
  const hd = along ? 7.5 : L / 2 + 2
  return { x0: cx - hw, x1: cx + hw, z0: cz - hd, z1: cz + hd }
}
const footprints: Rect[] = BLOCKS.map(footprintOf)

/** A white line texture, for lane and bay markings. */
function markingTexture(draw: (g: CanvasRenderingContext2D, w: number, h: number) => void, w = 64, h = 512) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const g = c.getContext('2d')!
  g.clearRect(0, 0, w, h)
  draw(g, w, h)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  t.wrapS = t.wrapT = THREE.RepeatWrapping
  t.anisotropy = 8
  return t
}

/** A covered linkway along a straight run: posts both sides, a curved metal roof, lights beneath. */
function linkways(runs: [number, number, number, number][], uLamp: THREE.MeshStandardMaterial) {
  const kit = new Kit()
  const lamps: THREE.Matrix4[] = []
  const W = 3.4
  const H = 2.7
  for (const [ax, az, bx, bz] of runs) {
    const len = Math.hypot(bx - ax, bz - az)
    const rot = Math.atan2(-(bz - az), bx - ax)
    const frame = new THREE.Matrix4().compose(new THREE.Vector3(ax, 0, az), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), rot), new THREE.Vector3(1, 1, 1))
    const n = Math.max(1, Math.round(len / 4))
    for (let i = 0; i <= n; i++) {
      const x = (i / n) * len
      for (const s of [-1, 1]) kit.add('post', new THREE.CylinderGeometry(0.07, 0.07, H, 10), new THREE.Matrix4().makeTranslation(x, H / 2, s * (W / 2 - 0.1)).premultiply(frame))
      kit.box('beam', 0.12, 0.14, W, x, H, 0, 0, frame)
      if (i < n) lamps.push(new THREE.Matrix4().makeTranslation(x + len / n / 2, H + 0.02, 0).premultiply(frame))
    }
    // Eave beams along both sides and the curved roof sheet.
    for (const s of [-1, 1]) kit.box('beam', len + 0.4, 0.16, 0.1, len / 2, H + 0.02, s * (W / 2), 0, frame)
    const R = 4.2
    const arc = 2 * Math.asin((W / 2 + 0.3) / R)
    const roof = new THREE.CylinderGeometry(R, R, len + 0.6, 24, 1, true, -arc / 2, arc)
    // Axis along X, the arc on top.
    roof.rotateZ(Math.PI / 2)
    const uv = roof.attributes.uv as THREE.BufferAttribute
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 6, uv.getY(i) * (len / 1.2))
    const rise = R - Math.sqrt(R * R - (W / 2 + 0.3) ** 2)
    kit.add('roof', roof, new THREE.Matrix4().makeTranslation(len / 2, H + 0.1 - R + rise, 0).premultiply(frame))
  }
  const group = new THREE.Group()
  const roofMat = pbr('corrugated', { color: '#5e7480', metalness: 0.6, side: THREE.DoubleSide, paint: 0.4 })
  const post = new THREE.MeshStandardMaterial({ color: '#e8e4d8', roughness: 0.5, metalness: 0.2 })
  const beam = new THREE.MeshStandardMaterial({ color: '#56656c', roughness: 0.5, metalness: 0.5 })
  for (const m of kit.meshes({ roof: roofMat, post, beam })) group.add(m)
  const lampMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(0.9, 0.05, 0.12), uLamp, lamps.length)
  lamps.forEach((m, i) => lampMesh.setMatrixAt(i, m))
  group.add(lampMesh)
  return group
}

/** A playground on a rubber pad: a tower with a roof, a slide, a climbing net, swings. */
function playground() {
  const g = new THREE.Group()
  const kit = new Kit()
  // The rubber pad, in two colours.
  const pad = document.createElement('canvas')
  pad.width = 512
  pad.height = 384
  const pg = pad.getContext('2d')!
  pg.fillStyle = '#2f7a5a'
  pg.fillRect(0, 0, 512, 384)
  pg.fillStyle = '#d9762e'
  pg.beginPath()
  pg.ellipse(330, 190, 150, 120, 0.3, 0, Math.PI * 2)
  pg.fill()
  pg.fillStyle = '#e8c24a'
  pg.beginPath()
  pg.ellipse(120, 110, 70, 55, 0, 0, Math.PI * 2)
  pg.fill()
  // Grain of the rubber crumb.
  const r = rng(4)
  for (let i = 0; i < 26000; i++) {
    pg.fillStyle = `rgba(${r() < 0.5 ? '0,0,0' : '255,255,255'},${0.04 + r() * 0.08})`
    pg.fillRect(r() * 512, r() * 384, 1.5, 1.5)
  }
  const padTex = new THREE.CanvasTexture(pad)
  padTex.colorSpace = THREE.SRGBColorSpace
  padTex.anisotropy = 8
  const padMesh = new THREE.Mesh(new THREE.BoxGeometry(PLAY.w, 0.1, PLAY.d), new THREE.MeshStandardMaterial({ map: padTex, roughness: 0.95 }))
  padMesh.position.y = 0.05
  padMesh.receiveShadow = true
  g.add(padMesh)
  // Tower: four posts, a deck, side panels, a pyramid roof.
  const tx = 2
  const tz = -1
  for (const [x, z] of [[-0.9, -0.9], [0.9, -0.9], [0.9, 0.9], [-0.9, 0.9]]) kit.add('post', new THREE.CylinderGeometry(0.07, 0.07, 3.6, 10), new THREE.Matrix4().makeTranslation(tx + x, 1.8, tz + z))
  kit.box('deck', 2, 0.1, 2, tx, 1.5, tz)
  kit.box('panel', 2, 0.7, 0.05, tx, 1.95, tz - 0.95)
  kit.box('panel', 0.05, 0.7, 2, tx + 0.95, 1.95, tz)
  const roof = new THREE.ConeGeometry(1.6, 1.0, 4).rotateY(Math.PI / 4)
  kit.add('roof', roof, new THREE.Matrix4().makeTranslation(tx, 4.1, tz))
  // Steps up the front.
  for (let i = 0; i < 5; i++) kit.box('deck', 0.9, 0.06, 0.3, tx - 0.4, 0.3 * (i + 1), tz + 1.1 + (4 - i) * 0.3)
  // A slide down the side: a curved chute.
  const path = new THREE.CatmullRomCurve3([new THREE.Vector3(tx - 1.0, 1.55, tz), new THREE.Vector3(tx - 2.2, 1.1, tz - 0.2), new THREE.Vector3(tx - 3.4, 0.45, tz - 0.9), new THREE.Vector3(tx - 3.9, 0.3, tz - 1.6)])
  const chute = new THREE.TubeGeometry(path, 30, 0.42, 12, false)
  // Keep only the lower half of the tube: an open chute.
  const pos = chute.attributes.position as THREE.BufferAttribute
  const pts = path.getSpacedPoints(30)
  for (let i = 0; i < pos.count; i++) {
    const k = Math.floor(i / 13)
    const c = pts[Math.min(30, k)]
    const y = pos.getY(i)
    if (y > c.y) pos.setY(i, c.y + (y - c.y) * 0.25)
  }
  chute.computeVertexNormals()
  kit.add('slide', chute)
  // A climbing net frame on the other side.
  for (let i = 0; i <= 4; i++) {
    for (let j = 0; j <= 4; j++) {
      if (i < 4) kit.add('rope', new THREE.CylinderGeometry(0.02, 0.02, 0.45, 5).rotateZ(Math.PI / 2), new THREE.Matrix4().makeTranslation(tx + 1.2 + i * 0.4 + 0.2, 0.2 + j * 0.32, tz + 1.0 - j * 0.15))
    }
  }
  // Swings: an A-frame, a top bar, two seats on chains.
  const sx = -3.5
  const sz = 2
  for (const e of [-1.8, 1.8]) {
    for (const s of [-1, 1]) {
      const leg = new THREE.CylinderGeometry(0.06, 0.06, 2.9, 10)
      kit.add('post', leg, new THREE.Matrix4().compose(new THREE.Vector3(sx + e, 1.4, sz + s * 0.45), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), s * 0.33), new THREE.Vector3(1, 1, 1)))
    }
  }
  kit.add('post', new THREE.CylinderGeometry(0.06, 0.06, 3.8, 10).rotateZ(Math.PI / 2), new THREE.Matrix4().makeTranslation(sx, 2.75, sz))
  const mats = {
    post: new THREE.MeshStandardMaterial({ color: '#d13b2f', roughness: 0.45, metalness: 0.3 }),
    deck: new THREE.MeshStandardMaterial({ color: '#2d4f8c', roughness: 0.6 }),
    panel: new THREE.MeshStandardMaterial({ color: '#f2c234', roughness: 0.5 }),
    roof: new THREE.MeshStandardMaterial({ color: '#2a8a64', roughness: 0.5 }),
    slide: new THREE.MeshStandardMaterial({ color: '#f0b429', roughness: 0.35, side: THREE.DoubleSide }),
    rope: new THREE.MeshStandardMaterial({ color: '#3b3b3b', roughness: 0.8 }),
  }
  for (const m of kit.meshes(mats)) g.add(m)
  const swings: THREE.Group[] = []
  const chainMat = new THREE.MeshStandardMaterial({ color: '#9a9ea2', metalness: 0.9, roughness: 0.35 })
  const seatMat = new THREE.MeshStandardMaterial({ color: '#1e1e1e', roughness: 0.8 })
  for (const e of [-0.85, 0.85]) {
    const sw = new THREE.Group()
    sw.position.set(sx + e, 2.72, sz)
    for (const s of [-0.22, 0.22]) {
      const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 2.15, 5), chainMat)
      chain.position.set(s, -1.07, 0)
      sw.add(chain)
    }
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.05, 0.22), seatMat)
    seat.position.y = -2.15
    seat.castShadow = true
    sw.add(seat)
    swings.push(sw)
    g.add(sw)
  }
  return {
    group: g,
    update(t: number) {
      // One swinging high, one barely moving.
      swings[0].rotation.x = Math.sin(t * 1.95) * 0.55
      swings[1].rotation.x = Math.sin(t * 1.9 + 1) * 0.07
    },
    dispose() {
      padTex.dispose()
    },
  }
}

/** Streetlamps: a tapered pole, an arm over the road, an LED head that glows at night. */
function streetLamps(list: { x: number; z: number; rot: number }[]) {
  const kit = new Kit()
  const heads: THREE.Matrix4[] = []
  for (const l of list) {
    const frame = new THREE.Matrix4().compose(new THREE.Vector3(l.x, 0, l.z), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), l.rot), new THREE.Vector3(1, 1, 1))
    kit.add('pole', new THREE.CylinderGeometry(0.08, 0.14, 8.5, 10), new THREE.Matrix4().makeTranslation(0, 4.25, 0).premultiply(frame))
    kit.add('pole', new THREE.CylinderGeometry(0.22, 0.26, 0.6, 10), new THREE.Matrix4().makeTranslation(0, 0.3, 0).premultiply(frame))
    const arm = new THREE.CylinderGeometry(0.05, 0.06, 2.2, 8).rotateZ(Math.PI / 2 - 0.15)
    kit.add('pole', arm, new THREE.Matrix4().makeTranslation(1.05, 8.6, 0).premultiply(frame))
    kit.add('head', mbox(0.9, 0.14, 0.38), new THREE.Matrix4().makeTranslation(2.2, 8.72, 0).premultiply(frame))
    heads.push(new THREE.Matrix4().makeTranslation(2.2, 8.63, 0).premultiply(frame))
  }
  const group = new THREE.Group()
  const pole = new THREE.MeshStandardMaterial({ color: '#7d858a', metalness: 0.7, roughness: 0.45 })
  for (const m of kit.meshes({ pole, head: pole })) group.add(m)
  const led = new THREE.MeshStandardMaterial({ color: '#dfe6ea', emissive: '#f4f8ff', emissiveIntensity: 0 })
  const lens = new THREE.InstancedMesh(new THREE.BoxGeometry(0.7, 0.03, 0.26), led, heads.length)
  heads.forEach((m, i) => lens.setMatrixAt(i, m))
  group.add(lens)
  // A soft pool of light under each head, as an additive sprite.
  const glowMat = new THREE.SpriteMaterial({ map: glowTexture('rgba(255,250,240,0.9)', 'rgba(220,230,255,0.2)'), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 })
  for (const m of heads) {
    const s = new THREE.Sprite(glowMat)
    s.position.setFromMatrixPosition(m)
    s.scale.setScalar(3)
    group.add(s)
  }
  return {
    group,
    setNight(k: number) {
      led.emissiveIntensity = k * 3
      glowMat.opacity = k * 0.8
    },
  }
}

export const HEARTLAND: WorldDef = {
  id: 'heartland',
  name: 'Heartland',
  blurb: 'An HDB estate: washing out on the bamboo poles, the kopitiam lit up, the sausage man at his cart, kids on the swings and the traffic going by under the lamps.',
  tapHint: 'tap the ground to send the pigeons up',
  moods: MOODS,
  shadowSpan: 60,
  wind: [200, 0.3],
  clouds: { cover: 0.5, density: 0.8 },
  air: { halfHeight: 45, scatter: 1.1, density: 0.6 },
  sound: { city: 0.45, tropical: 0.75, cicadas: 0.45, crickets: 0.4, frogs: 0.25, leaves: 0.3, wind: 0.2, kopitiam: [KOPI.x, 1.5, KOPI.z] },
  camera: { az: 34, el: 15, dist: 62, target: [-6, 7, -12], minDist: 4, maxDist: 160, minEl: 2, maxEl: 75, drift: 0.7 },
  skyline: (u) => 0.22 + Math.max(0, Math.sin(u * 9.1) * 0.12) + (u > 0.6 && u < 0.7 ? 0.18 : 0),
  portals: [
    { to: 'garden', at: [-12, 2.0, 16], rotY: 28, scale: 1.6 },
    { to: 'arctic', at: [14, 2.0, 14], rotY: -28, scale: 1.6 },
  ],

  build(renderer): WorldInstance {
    const group = new THREE.Group()
    const r = rng(512)
    const g = heartGround
    const blocked = (x: number, z: number, pad = 0) =>
      footprints.some((f) => inR(x, z, f, pad)) ||
      inR(x, z, PLAZA, pad) || inR(x, z, CARPARK, pad) || inR(x, z, ESTATE_ROAD, pad) ||
      Math.abs(z - MAIN_ROAD.z) < MAIN_ROAD.half + 3 + pad ||
      inR(x, z, { x0: PLAY.x - PLAY.w / 2, x1: PLAY.x + PLAY.w / 2, z0: PLAY.z - PLAY.d / 2, z1: PLAY.z + PLAY.d / 2 }, pad) ||
      onPath(x, z, pad)

    // ---- ground: lawns, paved plaza and paths, asphalt under the roads ----
    const paint = (x: number, z: number): [number, number, number, number] => {
      const paved = inR(x, z, PLAZA) || onPath(x, z) || Math.abs(z - MAIN_ROAD.z) < MAIN_ROAD.half + 3 || footprints.some((f) => inR(x, z, f, -1)) ? 1 : 0
      const tar = inR(x, z, CARPARK) || inR(x, z, ESTATE_ROAD) || Math.abs(z - MAIN_ROAD.z) < MAIN_ROAD.half ? 1 : 0
      // Worn grass where people cut across.
      const worn = Math.max(0, fbm(x * 0.15, z * 0.15, 2)) * 0.5
      return [Math.max(paved, worn * 0.4), tar, 0, 1]
    }
    const ground = new THREE.Mesh(
      radialGround(1300, g, paint, { segs: 300 }),
      terrainMaterial({
        base: 'grass', baseScale: 2.2,
        soil: 'pavers', soilScale: 1.6,
        extra: 'asphalt', extraScale: 4,
        rock: 'concrete', rockScale: 6,
        tints: { base: '#8fbf58', soil: '#d8cfc2', extra: '#8a8a8a' },
      }),
    )
    ground.receiveShadow = true
    group.add(ground)

    // ---- the estate ----
    const far: BlockSpec[] = []
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 + r() * 0.3
      const d = 150 + r() * 120
      const x = Math.cos(a) * d
      const z = Math.sin(a) * d - 20
      far.push({ x, z, rot: Math.round(r() * 4) * (Math.PI / 2) + (r() - 0.5) * 0.3, floors: 13 + Math.floor(r() * 12), units: 5 + Math.floor(r() * 4), number: String(400 + i * 2), scheme: i % 5 })
    }
    const estate = hdbEstate([...BLOCKS, ...far], 11)
    group.add(estate.group)
    const farPrints = far.map(footprintOf)

    // ---- kopitiam ----
    const kopi = kopitiam(5)
    kopi.group.position.set(KOPI.x, 0.02, KOPI.z)
    group.add(kopi.group)
    const kopiLight = new THREE.PointLight('#fff3dc', 0, 26, 2)
    kopiLight.position.set(KOPI.x, 3.2, KOPI.z + 1)
    group.add(kopiLight)

    // ---- linkways ----
    const lampMat = new THREE.MeshStandardMaterial({ color: '#f4f4f0', emissive: '#f4f8ff', emissiveIntensity: 0 })
    group.add(linkways([[-4, -13, -4, -32], [-14, -6, -45, -6], [6, -8, 20, -8]], lampMat))

    // ---- playground ----
    const play = playground()
    play.group.position.set(PLAY.x, 0.01, PLAY.z)
    group.add(play.group)
    const playLight = new THREE.PointLight('#ffe9c8', 0, 16, 2)
    playLight.position.set(PLAY.x, 5, PLAY.z)
    group.add(playLight)

    // ---- carts ----
    const sausage = sausageCart()
    sausage.group.position.set(5, 0.02, 4.2)
    sausage.group.rotation.y = -0.4
    const ice = iceCreamCart()
    ice.group.position.set(-16.5, 0.02, 13)
    ice.group.rotation.y = 0.7
    group.add(sausage.group, ice.group)

    // ---- roads ----
    const asphalt = pbr('asphalt', { color: '#9a9a98' })
    for (const t of [asphalt.map, asphalt.normalMap, asphalt.aoMap]) t?.repeat.set(1, 1)
    const asphaltOf = (w: number, d: number) => {
      const m = asphalt.clone()
      for (const k of ['map', 'normalMap', 'aoMap', 'roughnessMap', 'metalnessMap'] as const) {
        const t = asphalt[k]
        if (t) {
          const c = t.clone()
          c.repeat.set(w / 5, d / 5)
          c.wrapS = c.wrapT = THREE.RepeatWrapping
          c.needsUpdate = true
          m[k] = c
        }
      }
      return m
    }
    const roadLen = 600
    const main = new THREE.Mesh(new THREE.PlaneGeometry(roadLen, MAIN_ROAD.half * 2).rotateX(-Math.PI / 2), asphaltOf(roadLen, MAIN_ROAD.half * 2))
    main.position.set(0, 0.03, MAIN_ROAD.z)
    main.receiveShadow = true
    // Lane lines: white edges, a dashed centre.
    const laneTex = markingTexture((c, w, h) => {
      c.fillStyle = 'rgba(245,245,240,0.92)'
      c.fillRect(2, 0, 3, h)
      c.fillRect(w - 5, 0, 3, h)
      for (let y = 0; y < h; y += 128) c.fillRect(w / 2 - 1.5, y, 3, 64)
    })
    laneTex.repeat.set(1, roadLen / 12)
    const laneMat = new THREE.MeshStandardMaterial({ map: laneTex, transparent: true, depthWrite: false, roughness: 0.6, polygonOffset: true, polygonOffsetFactor: -2 })
    const lanes = new THREE.Mesh(new THREE.PlaneGeometry(MAIN_ROAD.half * 2 - 0.4, roadLen).rotateX(-Math.PI / 2).rotateY(Math.PI / 2), laneMat)
    lanes.position.set(0, 0.04, MAIN_ROAD.z)
    lanes.receiveShadow = true
    group.add(main, lanes)
    const estateRoad = new THREE.Mesh(new THREE.PlaneGeometry(ESTATE_ROAD.x1 - ESTATE_ROAD.x0, ESTATE_ROAD.z1 - ESTATE_ROAD.z0).rotateX(-Math.PI / 2), asphaltOf(7, 28))
    estateRoad.position.set((ESTATE_ROAD.x0 + ESTATE_ROAD.x1) / 2, 0.035, (ESTATE_ROAD.z0 + ESTATE_ROAD.z1) / 2)
    estateRoad.receiveShadow = true
    const park = new THREE.Mesh(new THREE.PlaneGeometry(CARPARK.x1 - CARPARK.x0, CARPARK.z1 - CARPARK.z0).rotateX(-Math.PI / 2), asphaltOf(22, 20))
    park.position.set((CARPARK.x0 + CARPARK.x1) / 2, 0.035, (CARPARK.z0 + CARPARK.z1) / 2)
    park.receiveShadow = true
    group.add(estateRoad, park)
    // Kerbs along the main road and round the carpark.
    const kerb = pbr('concrete', { color: '#cfcac0' })
    const kerbKit = new Kit()
    for (const s of [-1, 1]) kerbKit.box('k', roadLen, 0.16, 0.25, 0, 0.08, MAIN_ROAD.z + s * (MAIN_ROAD.half + 0.12))
    kerbKit.box('k', 0.25, 0.16, CARPARK.z1 - CARPARK.z0, CARPARK.x0 - 0.12, 0.08, (CARPARK.z0 + CARPARK.z1) / 2)
    kerbKit.box('k', CARPARK.x1 - CARPARK.x0, 0.16, 0.25, (CARPARK.x0 + CARPARK.x1) / 2, 0.08, CARPARK.z0 - 0.12)
    for (const m of kerbKit.meshes({ k: kerb })) group.add(m)
    // Bay lines.
    const lineMat = new THREE.MeshStandardMaterial({ color: '#f2f1ea', roughness: 0.6, polygonOffset: true, polygonOffsetFactor: -2 })
    const bayLines: THREE.Matrix4[] = []
    const BAY = 2.5
    const bays = Math.floor((CARPARK.x1 - CARPARK.x0) / BAY)
    for (let i = 0; i <= bays; i++) {
      const x = CARPARK.x0 + i * BAY
      bayLines.push(new THREE.Matrix4().compose(new THREE.Vector3(x, 0.045, CARPARK.z0 + 2.6), new THREE.Quaternion(), new THREE.Vector3(1, 1, 5)))
      bayLines.push(new THREE.Matrix4().compose(new THREE.Vector3(x, 0.045, CARPARK.z1 - 2.6), new THREE.Quaternion(), new THREE.Vector3(1, 1, 5)))
    }
    const lineMesh = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.1, 1).rotateX(-Math.PI / 2), lineMat, bayLines.length)
    bayLines.forEach((m, i) => lineMesh.setMatrixAt(i, m))
    lineMesh.receiveShadow = true
    group.add(lineMesh)

    // ---- parked cars ----
    const types: CarType[] = ['sedan', 'sedan', 'hatch', 'suv', 'mpv', 'sedan', 'hatch']
    const parked: CarAt[] = []
    for (let i = 0; i < bays; i++) {
      const x = CARPARK.x0 + (i + 0.5) * BAY
      if (r() < 0.8) parked.push({ x, y: 0.04, z: CARPARK.z0 + 0.5, rot: -Math.PI / 2, type: types[Math.floor(r() * types.length)], color: carColour(r) })
      if (r() < 0.7) parked.push({ x, y: 0.04, z: CARPARK.z1 - 0.5, rot: Math.PI / 2, type: types[Math.floor(r() * types.length)], color: carColour(r) })
    }
    // A taxi waiting by the kopitiam, its sign on.
    parked.push({ x: 24.5, y: 0.04, z: 16, rot: Math.PI / 2, type: 'taxi', color: TAXI_COLOURS[0] })
    const parkedCars = cars(parked)
    group.add(parkedCars.group)

    // ---- traffic on the main road ----
    type Mover = { car: ReturnType<typeof cars>; speed: number; x: number; dir: number }
    const movers: Mover[] = []
    for (let i = 0; i < 10; i++) {
      const dir = i % 2 ? 1 : -1
      const type: CarType = r() < 0.3 ? 'taxi' : types[Math.floor(r() * types.length)]
      const car = cars([{ x: 0, y: 0, z: 0, rot: dir > 0 ? 0 : Math.PI, type, color: type === 'taxi' ? TAXI_COLOURS[Math.floor(r() * TAXI_COLOURS.length)] : carColour(r) }])
      group.add(car.group)
      movers.push({ car, speed: 9 + r() * 5, x: -roadLen / 2 + r() * roadLen, dir })
    }

    // ---- lamps ----
    const lampSpots: { x: number; z: number; rot: number }[] = []
    for (let x = -150; x <= 150; x += 26) {
      lampSpots.push({ x, z: MAIN_ROAD.z - MAIN_ROAD.half - 1.2, rot: -Math.PI / 2 })
      lampSpots.push({ x: x + 13, z: MAIN_ROAD.z + MAIN_ROAD.half + 1.2, rot: Math.PI / 2 })
    }
    for (let z = -2; z <= 20; z += 11) lampSpots.push({ x: ESTATE_ROAD.x1 + 1, z, rot: Math.PI })
    for (const [x, z] of [[CARPARK.x0 + 6, -14], [CARPARK.x1 - 5, -14]]) lampSpots.push({ x, z, rot: 0 })
    const lamps = streetLamps(lampSpots)
    group.add(lamps.group)
    const roadLights = [new THREE.PointLight('#e9eeff', 0, 22, 2), new THREE.PointLight('#e9eeff', 0, 22, 2)]
    roadLights[0].position.set(ESTATE_ROAD.x1 - 1, 8, 9)
    roadLights[1].position.set(CARPARK.x0 + 8, 8, -14)
    group.add(...roadLights)

    // ---- trees, shrubs, lawns ----
    const spot = (n: number, pad: number, area: Rect, scale: [number, number], extra?: (x: number, z: number) => boolean) => {
      const out: TreeAt[] = []
      for (let i = 0; out.length < n && i < n * 60; i++) {
        const x = area.x0 + r() * (area.x1 - area.x0)
        const z = area.z0 + r() * (area.z1 - area.z0)
        if (blocked(x, z, pad) || (extra && !extra(x, z)) || out.some((o) => Math.hypot(o.x - x, o.z - z) < pad * 2.2)) continue
        out.push({ x, y: g(x, z) - 0.05, z, scale: scale[0] + r() * (scale[1] - scale[0]), rot: r() * 6.28 })
      }
      return out
    }
    const rainTrees = [
      ...spot(34, 4, { x0: -90, x1: 70, z0: -70, z1: 50 }, [0.8, 1.15], (x, z) => Math.hypot(x - 23, z - 40) > 14),
      // Along the main road verges.
      ...Array.from({ length: 14 }, (_, i) => {
        const x = -170 + i * 26 + 6
        const z = MAIN_ROAD.z + (i % 2 ? 1 : -1) * (MAIN_ROAD.half + 5)
        return { x, y: g(x, z), z, scale: 0.9 + r() * 0.25, rot: r() * 6.28 }
      }).filter((t) => !inR(t.x, t.z, ESTATE_ROAD, 3)),
    ]
    const palms: TreeAt[] = []
    for (let z = -2; z <= 20; z += 6) {
      palms.push({ x: ESTATE_ROAD.x0 - 1.6, y: 0, z: z + 2, scale: 0.85 + r() * 0.2, rot: r() * 6.28 })
    }
    for (const [x, z] of [[-16, 6.5], [8, 6.5], [-16, -15], [8, -15]]) palms.push({ x, y: 0, z, scale: 0.75 + r() * 0.2, rot: r() * 6.28 })
    const shrubs = spot(110, 1.2, { x0: -60, x1: 45, z0: -50, z1: 22 }, [1.1, 1.8])
    group.add(
      forest('raintree', rainTrees, { variants: 4, seed: 61 }),
      forest('palm', palms, { variants: 3, seed: 62 }),
      forest('shrub', shrubs, { variants: 3, seed: 63, shadows: false, palette: ['#3f6a26', '#4c7a2c', '#355c20'] }),
    )
    // Trees round the far blocks, cheaper.
    const farTrees: TreeAt[] = []
    for (let i = 0; i < 900; i++) {
      const a = r() * Math.PI * 2
      const d = 90 + Math.sqrt(r()) * 420
      const x = Math.cos(a) * d
      const z = Math.sin(a) * d - 20
      if (blocked(x, z, 3) || farPrints.some((f) => inR(x, z, f, 3))) continue
      farTrees.push({ x, y: g(x, z) - 0.1, z, scale: 0.8 + r() * 0.5, rot: r() * 6.28 })
    }
    group.add(forest('raintree', farTrees, { variants: 3, seed: 64, lite: true, shadows: false }))
    const lawn = grass({
      count: 16000,
      seed: 65,
      height: 0.18,
      blades: 9,
      sway: 0.08,
      colors: ['#5d8f2e', '#6c9e36', '#4f7f28', '#77a83e'],
      tip: '#a9c86a',
      spot: (rr) => {
        const x = -70 + rr() * 130
        const z = -60 + rr() * 105
        if (blocked(x, z, 0.4)) return null
        return { x, y: g(x, z) - 0.02, z }
      },
    })
    group.add(lawn)
    // Benches round the plaza and the playground.
    const benches: Placement[] = [
      { x: -12, y: 0, z: 7.2, rot: Math.PI },
      { x: 0, y: 0, z: 7.2, rot: Math.PI },
      { x: -19, y: 0, z: 7, rot: Math.PI * 0.85 },
      { x: -30.8, y: 0, z: 12, rot: Math.PI / 2 },
      { x: 9, y: 0, z: -2, rot: -Math.PI / 2 },
    ]
    void scatter(group, 'bench', benches)

    // ---- life ----
    const mynas = flock({ count: 8, centre: [0, 18, -12], radius: 35, span: 0.42, color: '#2a2622', seed: 31, glide: 0.35 })
    const pigeons = flock({ count: 14, centre: [0, 0, 0], radius: 8, span: 0.6, color: '#7f848c', seed: 33, glide: 0.4 })
    pigeons.mesh.visible = false
    group.add(mynas.mesh, pigeons.mesh)
    let flush = -99
    let wantFlush = false
    const flushAt = new THREE.Vector3()

    let night = 0
    return {
      group,
      taps: [ground],
      update(dt, t) {
        kopi.update(dt)
        play.update(t)
        sausage.update(dt, t)
        ice.update(dt, t)
        mynas.update(dt, t)
        for (const m of movers) {
          m.x += m.dir * m.speed * dt
          if (m.x > roadLen / 2) m.x -= roadLen
          if (m.x < -roadLen / 2) m.x += roadLen
          m.car.group.position.set(m.x, 0.04, MAIN_ROAD.z - m.dir * 2)
        }
        if (wantFlush) {
          flush = t
          wantFlush = false
        }
        const age = t - flush
        if (age < 30) {
          pigeons.update(dt, t)
          const rise = 1 - Math.exp(-age * 0.7)
          pigeons.mesh.position.set(flushAt.x + age * 0.5, flushAt.y + 0.6 + rise * 11, flushAt.z - age * 0.3)
          pigeons.mesh.scale.setScalar(0.3 + 0.7 * rise)
          pigeons.mesh.visible = age < 28
        }
        kopiLight.intensity = night * 14
        playLight.intensity = night * 6
        for (const l of roadLights) l.intensity = night * 12
      },
      apply(env: Env) {
        night = env.mood.stars
        const dusk = Math.max(night, 0.55 * (1 - THREE.MathUtils.smoothstep(env.mood.sunEl, 3, 16)))
        estate.setNight(dusk)
        kopi.setNight(dusk)
        sausage.setNight(dusk)
        ice.setNight(dusk)
        lamps.setNight(Math.min(1, dusk * 1.3))
        lampMat.emissiveIntensity = dusk * 2.2
        parkedCars.setNight(night * 0.3)
        for (const m of movers) m.car.setNight(dusk)
        mynas.mesh.visible = night < 0.5
      },
      tap(point: THREE.Vector3) {
        flushAt.copy(point)
        wantFlush = true
        pigeons.mesh.visible = true
      },
      dispose() {
        estate.dispose()
        kopi.dispose()
        play.dispose()
        sausage.dispose()
        ice.dispose()
        laneTex.dispose()
        void renderer
      },
    }
  },
}
