import * as THREE from 'three'
import type { WorldDef, WorldInstance } from './engine'
import type { Env, Mood } from './mood'
import { Water } from './water'
import { radialGround, scatter, terrainMaterial, type Placement } from './assets'
import { forest, grass, type TreeAt } from './foliage'
import { fireflies, flock, jetty, rowboat } from './life'
import { fbm, glowTexture, noise2, rng } from './util'

/**
 * Still Lake: a glacial lake in a bowl of wooded hills, mountains beyond.
 *
 * The camera stands on the near bank by an old jetty. Reeds grow in the
 * shallows on either side, lily pads float in the coves, a rowing boat rides
 * its mooring line. Broadleaf and birch line the shore; conifers climb the
 * hills behind until the rock takes over. Everything is one terrain — the
 * lake bed, the banks, the hills and the far mountains — so the water meets
 * the land wherever they actually cross, with a wet margin and a foam line.
 */

const MOODS: Mood[] = [
  {
    name: 'first light',
    skyTop: '#2d4877', skyLow: '#f2b88f', sunGlow: '#ffd1a1',
    fog: '#c9b6ae', fogNear: 40, fogFar: 420,
    sunAz: 168, sunEl: 8, sunColor: '#ffc08a', sunInt: 2.2,
    hemiSky: '#8199c0', hemiGround: '#3b3730', hemiInt: 0.85,
    stars: 0.12, exposure: 1.0, bloom: 0.36, wind: 0.35, cloud: 0.35,
  },
  {
    name: 'afternoon',
    skyTop: '#2c6cb8', skyLow: '#cfe2ee', sunGlow: '#fff0d0',
    fog: '#c3d3de', fogNear: 80, fogFar: 900,
    sunAz: 150, sunEl: 44, sunColor: '#fff4e2', sunInt: 3.0,
    hemiSky: '#bcd6ea', hemiGround: '#4f4a3e', hemiInt: 1.05,
    stars: 0, exposure: 0.95, bloom: 0.12, wind: 1,
  },
  {
    name: 'dusk',
    skyTop: '#1c2846', skyLow: '#ea8a5c', sunGlow: '#ffb070',
    fog: '#a08a92', fogNear: 60, fogFar: 600,
    sunAz: 205, sunEl: 7, sunColor: '#ff9a5c', sunInt: 2.5,
    hemiSky: '#6f7fa8', hemiGround: '#39322c', hemiInt: 0.62,
    stars: 0.3, exposure: 0.98, bloom: 0.47, wind: 0.55, cloud: 0.5,
  },
  {
    name: 'night',
    skyTop: '#060b19', skyLow: '#152039', sunGlow: '#cfd9ff',
    fog: '#0f1627', fogNear: 40, fogFar: 520,
    sunAz: 232, sunEl: 32, sunColor: '#b9c6ef', sunInt: 0.55,
    hemiSky: '#2b3a5c', hemiGround: '#0b0d14', hemiInt: 0.36,
    stars: 1, exposure: 1.05, bloom: 0.55, wind: 0.3, cloud: 0.25,
  },
]

// ---------------------------------------------------------------------------
// The land
// ---------------------------------------------------------------------------

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

/** The lake's centre, and how far it reaches across and along. */
const LC = { x: 0, z: -58, rx: 88, rz: 70 }

/** Signed distance to the lake's edge in metres: negative over the water. */
function lakeD(x: number, z: number) {
  const dx = (x - LC.x) / LC.rx
  const dz = (z - LC.z) / LC.rz
  const e = Math.hypot(dx, dz)
  // Coves and points everywhere except the bank the camera stands on.
  const wild = smooth(12, 55, Math.hypot(x, z - 14))
  return (e - 1) * 72 + fbm(x * 0.016 + 3.1, z * 0.016 - 2.4, 4) * 26 * wild
}

/** Height of the ground (or the lake bed) anywhere. The water is at 0. */
export function lakeGround(x: number, z: number) {
  const d = lakeD(x, z)
  if (d < 0) {
    // The bed shelves gently, then drops away.
    const bed = 0.35 + d * 0.11 - Math.max(0, -d - 14) * 0.08
    return Math.max(-9, bed) + noise2(x * 0.3, z * 0.3) * 0.12
  }
  const bank = 0.35 + Math.min(d, 24) * 0.05
  // Wooded hills, rising steadily away from the water.
  const hill = smooth(18, 170, d) * (10 + 46 * (fbm(x * 0.0065 + 11, z * 0.0065 + 4, 4) * 0.5 + 0.5))
  // Mountains on the far side of everything: ridged noise, sharp crests.
  const rr = Math.hypot(x - LC.x, z - LC.z)
  const crest = 1 - Math.abs(fbm(x * 0.0034 - 7, z * 0.0034 + 2, 5))
  const mount = smooth(250, 560, rr) * (60 + 240 * Math.pow(crest, 1.6))
  // Hummocks, roots and lumps underfoot.
  const lumps = fbm(x * 0.09, z * 0.09, 3) * 0.35 * smooth(0, 8, d)
  return bank + hill + mount + lumps
}

/** Where the footpath runs, down through the trees to the jetty. */
const pathX = (z: number) => Math.sin(z * 0.055) * 5 - 1.5

/** Where the camera stands, and where it looks: kept clear of trees. */
const EYE = new THREE.Vector2(8, 26)
const LOOK = new THREE.Vector2(0, -50).sub(EYE).normalize()
function inView(x: number, z: number) {
  const vx = x - EYE.x
  const vz = z - EYE.y
  const d = Math.hypot(vx, vz)
  if (d > 110 || z > EYE.y + 2) return false
  return (vx * LOOK.x + vz * LOOK.y) / d > Math.cos(0.38)
}

// ---------------------------------------------------------------------------
// Lily pads and lilies
// ---------------------------------------------------------------------------

function padTexture() {
  const S = 256
  const c = document.createElement('canvas')
  c.width = c.height = S
  const g = c.getContext('2d')!
  const grd = g.createRadialGradient(S / 2, S / 2, 4, S / 2, S / 2, S / 2)
  grd.addColorStop(0, '#5f8f4a')
  grd.addColorStop(0.75, '#4c7a3c')
  grd.addColorStop(0.93, '#6a8a3c')
  grd.addColorStop(1, '#8a7a3a')
  g.fillStyle = grd
  g.fillRect(0, 0, S, S)
  // Veins from the centre.
  g.strokeStyle = 'rgba(160,200,120,0.35)'
  g.lineWidth = 1.5
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * Math.PI * 2
    g.beginPath()
    g.moveTo(S / 2, S / 2)
    g.quadraticCurveTo(S / 2 + Math.cos(a + 0.1) * 60, S / 2 + Math.sin(a + 0.1) * 60, S / 2 + Math.cos(a) * 126, S / 2 + Math.sin(a) * 126)
    g.stroke()
  }
  // Blemishes.
  const r = rng(9)
  for (let i = 0; i < 40; i++) {
    g.fillStyle = `rgba(${90 + r() * 60},${70 + r() * 40},30,${0.1 + r() * 0.2})`
    g.beginPath()
    g.arc(r() * S, r() * S, 2 + r() * 7, 0, Math.PI * 2)
    g.fill()
  }
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 4
  return t
}

/** A water lily: two rings of pointed petals round a yellow heart. */
function lilyGeometry() {
  const parts: THREE.BufferGeometry[] = []
  const ring = (n: number, len: number, lift: number, twist: number) => {
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + twist
      const pos: number[] = []
      const SU = 5
      for (let u = 0; u <= SU; u++) {
        const t = u / SU
        const w = Math.sin(Math.min(1, t * 1.25) * Math.PI) * 0.045 * (1 - t * 0.4)
        const reach = t * len
        const y = Math.sin(t * Math.PI * 0.5) * lift
        for (const s of [-1, 1]) pos.push(reach, y + Math.abs(s) * 0.004, s * w)
      }
      const idx: number[] = []
      for (let u = 0; u < SU; u++) {
        const p = u * 2
        idx.push(p, p + 2, p + 1, p + 1, p + 2, p + 3)
      }
      const g = new THREE.BufferGeometry()
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
      g.setIndex(idx)
      g.rotateY(-a)
      parts.push(g.toNonIndexed())
    }
  }
  ring(10, 0.13, 0.03, 0)
  ring(8, 0.11, 0.07, 0.3)
  ring(6, 0.08, 0.08, 0.6)
  const pos: number[] = []
  for (const p of parts) pos.push(...(p.attributes.position.array as Float32Array))
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  g.computeVertexNormals()
  return g
}

export const LAKE: WorldDef = {
  id: 'lake',
  name: 'Still Lake',
  blurb: 'A glacial lake in wooded hills: reeds, lilies, an old jetty, and paper lanterns that drift where you put them.',
  tapHint: 'tap the water to set a lantern adrift',
  moods: MOODS,
  shadowSpan: 40,
  wind: [35, 0.35],
  clouds: { cover: 0.4, density: 0.7 },
  air: { halfHeight: 30, scatter: 0.9, density: 0.55 },
  sound: { wind: 0.5, leaves: 0.6, water: 'lap', birds: 0.8, loon: 0.6, crickets: 0.8, frogs: 0.7, owl: 0.3 },
  skyline: (u) => 0.12 + Math.max(0, Math.sin(u * 7.4) * 0.5) * 0.7 + Math.max(0, Math.sin(u * 3.1 + 1) * 0.35),
  portals: [
    { to: 'pines', at: [-12, 1.9, -6], rotY: 22, scale: 1.5 },
    { to: 'garden', at: [12, 1.9, -6], rotY: -22, scale: 1.5 },
  ],
  camera: { az: 20, el: 7, dist: 24, target: [0, 1.4, 2], minDist: 3.5, maxDist: 140, minEl: 1.5, maxEl: 60, drift: 0.8 },

  build(renderer): WorldInstance {
    const group = new THREE.Group()
    const r = rng(20261212)
    const disposers: (() => void)[] = []

    // ---- water ----
    const water = new Water({ radius: 320, kind: 'lake', deep: '#1a4652', shallow: '#5a9a84', murk: 1.2, foam: 0.04 })
    group.add(water.mesh)

    // ---- the land: banks, bed, hills and mountains in one sheet ----
    const paint = (x: number, z: number, y: number): [number, number, number, number] => {
      const d = lakeD(x, z)
      // Mud at the waterline and on the bed; a worn path down to the jetty.
      let soil = 1 - smooth(0.25, 0.85, y)
      const onPath = z > 12 && z < 70 ? 1 - smooth(0.5, 1.4, Math.abs(x - pathX(z))) : 0
      soil = Math.max(soil, onPath * 0.95)
      // Leaf litter where the trees stand thick.
      const litter = smooth(10, 40, d) * smooth(0.35, 0.6, noise2(x * 0.04 + 5, z * 0.04) + smooth(30, 120, d) * 0.3)
      // Bare rock high up and in outcrops.
      const rock = Math.max(smooth(120, 190, y), smooth(0.7, 0.85, noise2(x * 0.03 - 9, z * 0.03 + 4)) * smooth(15, 40, d))
      // Under the forest on the hills the floor is in shade; seen from across
      // the lake that is what makes a hillside read as wooded.
      const canopy = smooth(35, 90, d) * (1 - smooth(150, 200, y)) * (0.55 + 0.45 * noise2(x * 0.02, z * 0.02))
      return [soil, litter * (1 - soil), rock, 1 - canopy * 0.55]
    }
    const groundGeo = radialGround(1100, lakeGround, paint, { cz: 18, segs: 288 })
    const groundMat = terrainMaterial({
      base: 'grass', baseScale: 3.2,
      soil: 'mud', soilScale: 2.6,
      extra: 'forest', extraScale: 3,
      rock: 'mossrock', rockScale: 7, rockSlope: [0.84, 0.66],
      wet: 0,
      tints: { base: '#a4c470', extra: '#d8d0c0', rock: '#d8dccc' },
    })
    const ground = new THREE.Mesh(groundGeo, groundMat)
    ground.receiveShadow = true
    ground.castShadow = true
    group.add(ground)

    // ---- the jetty and its boat ----
    const pier = jetty({ x: 0, z: 17, dir: 0, length: 19, width: 2.2, deck: 0.78, bed: lakeGround, seed: 6 })
    group.add(pier.group)
    const boat = rowboat({ paint: '#2f5f6e' })
    const boatHome = new THREE.Vector3(2.9, 0, 3.2)
    boat.position.copy(boatHome)
    boat.rotation.y = Math.PI / 2 + 0.12
    group.add(boat)
    // Mooring line from the bow to the jetty.
    const ropePts = Array.from({ length: 12 }, () => new THREE.Vector3())
    const ropeGeo = new THREE.BufferGeometry().setFromPoints(ropePts)
    const rope = new THREE.Line(ropeGeo, new THREE.LineBasicMaterial({ color: '#6b5a40' }))
    group.add(rope)

    // ---- trees ----
    const spots = (n: number, ok: (x: number, z: number, y: number, d: number) => boolean, area: [number, number, number, number], scale: [number, number], sink = 0.15) => {
      const out: TreeAt[] = []
      for (let i = 0; out.length < n && i < n * 40; i++) {
        const x = area[0] + r() * (area[1] - area[0])
        const z = area[2] + r() * (area[3] - area[2])
        const y = lakeGround(x, z)
        const d = lakeD(x, z)
        if (y < 0.4 || !ok(x, z, y, d) || inView(x, z)) continue
        if (Math.abs(x - pathX(z)) < 2.2 && z > 10 && z < 70) continue
        out.push({ x, y: y - sink, z, scale: scale[0] + r() * (scale[1] - scale[0]), rot: r() * 6.28 })
      }
      return out
    }
    const near = (x: number, z: number) => Math.hypot(x - 2, z - 10)
    const broad = spots(80, (x, z, _y, d) => d > 6 && d < 80 && near(x, z) < 190, [-200, 200, -250, 120], [0.8, 1.25])
    const birch = spots(36, (x, z, _y, d) => d > 3 && d < 32 && near(x, z) < 160, [-160, 160, -200, 80], [0.75, 1.1])
    const shrubs = spots(90, (x, z, _y, d) => d > 1.6 && d < 30 && near(x, z) < 140, [-140, 140, -200, 80], [0.6, 1.3], 0.1)
    const pinesNear = spots(50, (x, z, _y, d) => d > 22 && d < 90 && near(x, z) < 200, [-220, 220, -260, 140], [0.9, 1.3])
    const pinesFar = spots(1300, (_x, _z, y, d) => d > 50 && y < 175, [-480, 480, -560, 300], [0.9, 1.5])
    const sprucesFar = spots(900, (_x, _z, y, d) => d > 70 && y < 195, [-520, 520, -600, 320], [1.0, 1.6])
    group.add(
      forest('broadleaf', broad, { variants: 4, seed: 3 }),
      forest('birch', birch, { variants: 3, seed: 5, translucency: 1.1 }),
      forest('shrub', shrubs, { variants: 3, seed: 8, shadows: false }),
      forest('pine', pinesNear, { variants: 3, seed: 12 }),
      forest('pine', pinesFar, { variants: 3, seed: 21, lite: true, shadows: false }),
      forest('spruce', sprucesFar, { variants: 3, seed: 31, lite: true, shadows: false }),
    )

    // ---- grass on the bank, reeds in the shallows ----
    const bankGrass = grass({
      count: 18000,
      seed: 4,
      height: 0.34,
      blades: 10,
      spot: (rr) => {
        const a = rr() * Math.PI * 2
        // Thickest round the camera, thinning out with distance.
        const dist = Math.pow(rr(), 0.8) * 42
        const x = 2 + Math.cos(a) * dist
        const z = 22 + Math.sin(a) * dist
        const y = lakeGround(x, z)
        if (y < 0.45) return null
        if (Math.abs(x - pathX(z)) < 0.9 && z > 12) return null
        if (Math.abs(x) < 1.4 && z < 18) return null
        // Thinner under the trees, in tussocks elsewhere.
        if (noise2(x * 0.25, z * 0.25) < 0.22) return null
        return { x, y: y - 0.02, z }
      },
      colors: ['#5b7a32', '#6d8a3a', '#53702c', '#7f9142'],
      tip: '#cdbf7c',
    })
    const reeds = grass({
      count: 2200,
      seed: 9,
      height: 2.0,
      blades: 8,
      sway: 0.35,
      shadows: true,
      spot: (rr) => {
        const x = (rr() - 0.5) * 220
        const z = -150 + rr() * 175
        const y = lakeGround(x, z)
        if (y > 0.35 || y < -1.1) return null
        if (Math.abs(x) < 6 && z > -4) return null
        if (inView(x, z) && Math.hypot(x - 8, z - 26) < 40) return null
        // In beds, not evenly.
        if (noise2(x * 0.09 + 3, z * 0.09) < 0.5) return null
        return { x, y, z }
      },
      colors: ['#7f8a4a', '#8d9654', '#6f7a3e', '#9a9a5a'],
      tip: '#c2a96a',
    })
    group.add(bankGrass, reeds)

    // ---- stones, rocks, deadwood, ferns and flowers ----
    const along = (n: number, ok: (x: number, z: number, y: number, d: number) => boolean, area: [number, number, number, number], scale: [number, number], sink: number) => {
      const out: Placement[] = []
      for (let i = 0; out.length < n && i < n * 60; i++) {
        const x = area[0] + r() * (area[1] - area[0])
        const z = area[2] + r() * (area[3] - area[2])
        const y = lakeGround(x, z)
        if (!ok(x, z, y, lakeD(x, z))) continue
        if (Math.abs(x) < 2 && z > -2 && z < 19) continue
        // Nothing right under the lens where the view opens.
        if (Math.hypot(x - EYE.x, z - EYE.y) < 7) continue
        const s = scale[0] + r() * (scale[1] - scale[0])
        out.push({ x, y: y - sink * s, z, scale: s, rot: r() * 6.28, tilt: [(r() - 0.5) * 0.3, (r() - 0.5) * 0.3] })
      }
      return out
    }
    const shoreRocks = along(26, (_x, _z, y) => y > -0.8 && y < 0.6, [-120, 120, -160, 24], [0.35, 1.0], 0.35)
    const stones = along(160, (x, z, y) => y > -0.4 && y < 0.7 && Math.hypot(x - 2, z - 14) < 60, [-60, 60, -40, 40], [1.2, 3.5], 0.2)
    const boulders = along(14, (_x, _z, y, d) => y > 0.4 && d > 4 && d < 60, [-140, 140, -200, 80], [1.0, 2.2], 0.3)
    const bigRocks = along(18, (_x, _z, y, d) => d > 40 && y < 160, [-300, 300, -400, 160], [2.5, 5], 0.35)
    const ferns = along(220, (x, z, y, d) => y > 0.5 && d > 4 && Math.hypot(x - 2, z - 20) < 55 && !inView(x, z), [-55, 60, -30, 75], [1.6, 2.6], 0)
    const flowers = along(120, (x, z, y) => y > 0.5 && Math.hypot(x - 4, z - 22) < 26, [-24, 30, 4, 48], [1.4, 2.2], 0)
    const nettles = along(70, (x, z, y, d) => y > 0.5 && d < 14 && Math.hypot(x, z - 16) < 40, [-40, 40, -10, 50], [1.2, 2], 0)
    const saplings = along(40, (x, z, y, d) => y > 0.6 && d > 8 && d < 50 && !inView(x, z) && Math.hypot(x, z) < 90, [-90, 90, -90, 90], [0.8, 1.6], 0.05)
    const shade = (m: THREE.MeshStandardMaterial) => (m.envMapIntensity = 0.7)
    void scatter(group, 'rockmoss1', shoreRocks, { adjust: shade })
    void scatter(group, 'stone', stones, { cast: false })
    void scatter(group, 'boulder', boulders, { adjust: shade })
    void scatter(group, 'nboulder3', bigRocks, { cast: false })
    void scatter(group, 'fern', ferns, { wind: { mode: 'height', height: 0.5, scale: 0.12, flutter: 0.02 }, cast: false })
    void scatter(group, 'dandelion', flowers, { cast: false, wind: { mode: 'height', height: 0.3, scale: 0.08 } })
    void scatter(group, 'nettle', nettles, { cast: false, wind: { mode: 'height', height: 0.4, scale: 0.1 } })
    void scatter(group, 'pinesapling', saplings, { wind: { mode: 'height', height: 1.2, scale: 0.12 } })
    // A fallen trunk at the water's edge, an old stump or two.
    const gy = (x: number, z: number) => lakeGround(x, z)
    void scatter(group, 'deadtrunk', [{ x: -15, y: gy(-15, 9) - 0.25, z: 9, rot: 2.1, scale: 2.2, tilt: [0.05, 0.08] }])
    void scatter(group, 'stump', [
      { x: 14, y: gy(14, 20) - 0.1, z: 20, rot: 1, scale: 0.9 },
      { x: -22, y: gy(-22, 26) - 0.1, z: 26, rot: 4, scale: 1.1 },
    ])

    // ---- lily pads and lilies, riding the surface ----
    const padTex = padTexture()
    const padGeo = new THREE.CircleGeometry(0.5, 40, 0.1, Math.PI * 2 - 0.2)
    padGeo.rotateX(-Math.PI / 2)
    const padMat = new THREE.MeshStandardMaterial({ map: padTex, roughness: 0.42, envMapIntensity: 0.9 })
    type Pad = { x: number; z: number; rot: number; s: number }
    const padList: Pad[] = []
    const lilyList: Pad[] = []
    const coves = [[-26, -6], [22, -10], [-40, -30], [34, -40], [-12, -24], [48, -12]]
    for (const [cx, cz] of coves) {
      const n = 14 + Math.floor(r() * 12)
      for (let i = 0; i < n; i++) {
        const x = cx + (r() - 0.5) * 12
        const z = cz + (r() - 0.5) * 9
        const y = lakeGround(x, z)
        if (y > -0.2 || y < -3.5) continue
        padList.push({ x, z, rot: r() * 6.28, s: 0.55 + r() * 0.7 })
        if (r() < 0.14) lilyList.push({ x: x + (r() - 0.5) * 0.4, z: z + (r() - 0.5) * 0.4, rot: r() * 6.28, s: 0.9 + r() * 0.4 })
      }
    }
    const pads = new THREE.InstancedMesh(padGeo, padMat, padList.length)
    pads.receiveShadow = true
    const padCol = new THREE.Color()
    padList.forEach((_, i) => pads.setColorAt(i, padCol.setHSL(0.26 + (r() - 0.5) * 0.04, 0.4, 0.55 + (r() - 0.5) * 0.2)))
    const lilyMat = new THREE.MeshStandardMaterial({ color: '#fbf3f4', roughness: 0.5, side: THREE.DoubleSide, emissive: '#2a1a1c' })
    const lilies = new THREE.InstancedMesh(lilyGeometry(), lilyMat, Math.max(1, lilyList.length))
    lilies.count = lilyList.length
    lilyList.forEach((_, i) => lilies.setColorAt(i, padCol.set(r() < 0.5 ? '#ffffff' : '#f6c9d6')))
    group.add(pads, lilies)
    const m4 = new THREE.Matrix4()
    const q = new THREE.Quaternion()
    const e = new THREE.Euler()
    const sc = new THREE.Vector3()
    const pv = new THREE.Vector3()
    const floatAll = (t: number) => {
      padList.forEach((p, i) => {
        const h = water.heightAt(p.x, p.z, t)
        const sx = water.heightAt(p.x + 0.5, p.z, t) - h
        const sz = water.heightAt(p.x, p.z + 0.5, t) - h
        e.set(sz * 1.6, p.rot, -sx * 1.6)
        q.setFromEuler(e)
        m4.compose(pv.set(p.x, h + 0.012, p.z), q, sc.set(p.s, 1, p.s))
        pads.setMatrixAt(i, m4)
      })
      lilyList.forEach((p, i) => {
        const h = water.heightAt(p.x, p.z, t)
        q.setFromEuler(e.set(0, p.rot, 0))
        m4.compose(pv.set(p.x, h + 0.02, p.z), q, sc.setScalar(p.s))
        lilies.setMatrixAt(i, m4)
      })
      pads.instanceMatrix.needsUpdate = true
      lilies.instanceMatrix.needsUpdate = true
    }
    floatAll(0)
    pads.computeBoundingSphere()
    lilies.computeBoundingSphere()

    // ---- lanterns: a paper shade, a warm core and a halo ----
    const shadeGeo = new THREE.CylinderGeometry(0.26, 0.22, 0.4, 14, 1, true)
    const raftGeo = new THREE.CylinderGeometry(0.3, 0.3, 0.05, 12)
    const coreGeo = new THREE.SphereGeometry(0.08, 10, 8)
    const shadeMat = new THREE.MeshStandardMaterial({
      color: '#f6e3bd',
      emissive: new THREE.Color('#ffb55c'),
      emissiveIntensity: 1.4,
      roughness: 0.6,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.94,
    })
    const coreMat = new THREE.MeshBasicMaterial({ color: '#fff0c8', toneMapped: false })
    const raftMat = new THREE.MeshStandardMaterial({ color: '#8a6b45', roughness: 0.9 })
    const glowTex = glowTexture('rgba(255,236,190,0.95)', 'rgba(255,188,96,0.3)')
    type Lantern = { group: THREE.Group; x: number; z: number; vx: number; vz: number; phase: number; sprite: THREE.Sprite }
    const lanterns: Lantern[] = []
    const lanternRoot = new THREE.Group()
    group.add(lanternRoot)
    // A fixed few lights that follow the newest lanterns: adding a light to
    // the scene would recompile every material in it.
    const lights = Array.from({ length: 3 }, () => {
      const l = new THREE.PointLight('#ffb866', 0, 9, 2)
      lanternRoot.add(l)
      return l
    })
    function addLantern(x: number, z: number) {
      if (lanterns.length >= 24) {
        const old = lanterns.shift()!
        lanternRoot.remove(old.group)
        ;(old.sprite.material as THREE.SpriteMaterial).dispose()
      }
      const g = new THREE.Group()
      const shadeMesh = new THREE.Mesh(shadeGeo, shadeMat)
      shadeMesh.position.y = 0.26
      const core = new THREE.Mesh(coreGeo, coreMat)
      core.position.y = 0.22
      const raft = new THREE.Mesh(raftGeo, raftMat)
      raft.position.y = 0.03
      const sprite = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: glowTex, color: '#ffc477', blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }),
      )
      sprite.scale.setScalar(2.4)
      sprite.position.y = 0.3
      g.add(raft, shadeMesh, core, sprite)
      g.position.set(x, 0, z)
      lanternRoot.add(g)
      lanterns.push({ group: g, x, z, vx: 0, vz: 0, phase: r() * 6.28, sprite })
    }
    for (const [x, z] of [[-3.4, -1.5], [2.6, -6.6], [-1.6, -10.2], [5.2, -1.2], [-6.5, -7]] as const) addLantern(x, z)

    // ---- life: birds by day, fireflies by night, a fish now and then ----
    const birds = flock({ count: 6, centre: [-10, 34, -70], radius: 55, span: 1.1, seed: 4 })
    group.add(birds.mesh)
    const flies = fireflies({
      count: 360,
      seed: 7,
      spot: (rr) => {
        const x = (rr() - 0.5) * 110
        const z = -40 + rr() * 90
        const y = lakeGround(x, z)
        // Over the shallows and the bank, low down.
        if (y < -0.8) return null
        return [x, Math.max(y, 0) + 0.5 + rr() * 2.5, z]
      },
    })
    group.add(flies.points)
    let nextFish = 3

    // ---- mist, low on the water at dawn ----
    const mistTex = glowTexture('rgba(255,255,255,0.55)', 'rgba(255,255,255,0.18)')
    const mistMat = new THREE.MeshBasicMaterial({ map: mistTex, transparent: true, opacity: 0, depthWrite: false })
    const mists: THREE.Mesh[] = []
    for (let i = 0; i < 7; i++) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), mistMat)
      m.rotation.x = -Math.PI / 2
      m.position.set((r() - 0.5) * 90, 0.6 + i * 0.45, -20 - r() * 70)
      m.userData.noAO = true
      mists.push(m)
      group.add(m)
    }

    let night = 0
    let mistAmount = 0
    const vp = new THREE.Vector2()
    const bow = new THREE.Vector3()
    const cleat = pier.at(14.6, 1.0, 0.86)

    disposers.push(() => {
      water.dispose()
      glowTex.dispose()
      mistTex.dispose()
      padTex.dispose()
      flies.dispose()
    })

    return {
      group,
      taps: [water.mesh],
      update(dt, t) {
        water.tick(t)
        floatAll(t)
        birds.update(dt, t)
        flies.update(t, night * 0.95, renderer.getDrawingBufferSize(vp).y)

        // The boat rides the swell and pulls gently at its line.
        const bh = water.heightAt(boatHome.x, boatHome.z, t)
        const bf = water.heightAt(boatHome.x - 1.6, boatHome.z, t)
        const ba = water.heightAt(boatHome.x + 1.6, boatHome.z, t)
        boat.position.set(boatHome.x + Math.sin(t * 0.11) * 0.25, bh + 0.08, boatHome.z + Math.sin(t * 0.07 + 1) * 0.35)
        boat.rotation.set(Math.sin(t * 0.9) * 0.025, Math.PI / 2 + 0.12 + Math.sin(t * 0.05) * 0.06, (ba - bf) * 0.3)
        bow.set(2.1, 0.3, 0).applyEuler(boat.rotation).add(boat.position)
        const pts = ropePts
        for (let i = 0; i < pts.length; i++) {
          const k = i / (pts.length - 1)
          pts[i].lerpVectors(bow, cleat, k)
          pts[i].y -= Math.sin(k * Math.PI) * 0.35
        }
        ropeGeo.setFromPoints(pts)

        // Lanterns drift downwind, bob and flicker.
        const wd = new THREE.Vector2(Math.cos((35 * Math.PI) / 180), Math.sin((35 * Math.PI) / 180))
        for (const l of lanterns) {
          l.vx += (wd.x * 0.05 - l.vx) * dt * 0.2
          l.vz += (wd.y * 0.05 - l.vz) * dt * 0.2
          const nx = l.x + l.vx * dt
          const nz = l.z + l.vz * dt
          // They stop where the reeds or the shore catch them.
          if (lakeGround(nx, nz) < -0.6) {
            l.x = nx
            l.z = nz
          }
          const h = water.heightAt(l.x, l.z, t)
          l.group.position.set(l.x, h, l.z)
          l.group.rotation.z = Math.sin(t * 0.7 + l.phase) * 0.05
          l.group.rotation.x = Math.cos(t * 0.6 + l.phase) * 0.05
          const flicker = 0.88 + 0.12 * Math.sin(t * 7 + l.phase * 3) + 0.05 * Math.sin(t * 13.3 + l.phase)
          l.sprite.scale.setScalar((1.5 + night * 1.6) * flicker)
          ;(l.sprite.material as THREE.SpriteMaterial).opacity = 0.45 + night * 0.55
        }
        lights.forEach((light, i) => {
          const l = lanterns[lanterns.length - 1 - i]
          if (!l) return (light.intensity = 0)
          light.position.set(l.x, l.group.position.y + 0.4, l.z)
          light.intensity = (0.3 + night * 3.2) * (0.9 + 0.1 * Math.sin(t * 7 + l.phase * 3))
        })

        // A fish rises somewhere in view.
        if (t > nextFish) {
          nextFish = t + 2.5 + r() * 7
          const x = (r() - 0.5) * 70
          const z = -5 - r() * 60
          if (lakeGround(x, z) < -0.8) water.ripple(x, z, 0.35 + r() * 0.3)
        }

        for (let i = 0; i < mists.length; i++) {
          const m = mists[i]
          m.rotation.z = t * (0.004 + i * 0.0015) * (i % 2 ? -1 : 1)
          m.position.x += dt * 0.25
          if (m.position.x > 60) m.position.x = -60
        }
        mistMat.opacity = mistAmount
      },
      apply(env: Env) {
        water.apply(env)
        night = env.mood.stars
        birds.mesh.visible = night < 0.5
        // Mist belongs to the low sun: thick at dawn, gone by day, a trace at dusk.
        const low = 1 - THREE.MathUtils.smoothstep(env.mood.sunEl, 4, 22)
        mistAmount = 0.06 * low * (1 - night * 0.85)
        mistMat.color.copy(env.fog).lerp(new THREE.Color('#ffffff'), 0.25)
        lilyMat.emissive.set('#2a1a1c').multiplyScalar(1 - night)
      },
      tap(point: THREE.Vector3) {
        water.ripple(point.x, point.z, 1)
        addLantern(point.x, point.z)
      },
      dispose() {
        for (const d of disposers) d()
        for (const l of lights) l.dispose()
      },
    }
  },
}
