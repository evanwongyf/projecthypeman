import * as THREE from 'three'
import type { WorldDef, WorldInstance } from './engine'
import type { Env, Mood } from './mood'
import { Water } from './water'
import { pbr, radialGround, terrainMaterial, type Placement } from './assets'
import { forest, type TreeAt } from './foliage'
import { archBridge, gardenWall, stoneLantern, teaHouse } from './buildings'
import { koi } from './life'
import { rockGeometry } from './props'
import { WIND } from './wind'
import { fbm, rng } from './util'

/**
 * Raked Garden: a walled Japanese garden.
 *
 * Gravel raked into ripples that ring the standing stones and run straight
 * between them; a pond with koi under a red drum bridge; a tea house with
 * paper screens that glow at dusk; stone lanterns, stepping stones, moss,
 * maples letting go of their leaves, a stand of bamboo against the wall, and
 * a bamboo rocker by the water that fills, tips and clacks.
 */

const MOODS: Mood[] = [
  {
    name: 'morning',
    skyTop: '#4a86bd', skyLow: '#e8ddc6', sunGlow: '#ffe6bd',
    fog: '#ddd3c0', fogNear: 40, fogFar: 600,
    sunAz: 85, sunEl: 16, sunColor: '#ffe0b4', sunInt: 2.4,
    hemiSky: '#cfe0ea', hemiGround: '#6a5c48', hemiInt: 1.0,
    stars: 0.05, exposure: 1.0, bloom: 0.19, wind: 0.4, cloud: 0.3,
  },
  {
    name: 'high sun',
    skyTop: '#2d78bf', skyLow: '#d7e7ee', sunGlow: '#fff8e8',
    fog: '#dde6e6', fogNear: 70, fogFar: 900,
    sunAz: 170, sunEl: 58, sunColor: '#fff6e8', sunInt: 3.0,
    hemiSky: '#cfe4ef', hemiGround: '#7a6b52', hemiInt: 1.15,
    stars: 0, exposure: 0.9, bloom: 0.1, wind: 0.9,
  },
  {
    name: 'late gold',
    skyTop: '#2c3f67', skyLow: '#efa470', sunGlow: '#ffc187',
    fog: '#c2a493', fogNear: 40, fogFar: 600,
    sunAz: 262, sunEl: 7, sunColor: '#ffab6d', sunInt: 2.6,
    hemiSky: '#9aa6c0', hemiGround: '#55402f', hemiInt: 0.7,
    stars: 0.22, exposure: 1.06, bloom: 0.41, wind: 0.5, cloud: 0.4,
  },
  {
    name: 'lantern night',
    skyTop: '#05080f', skyLow: '#141d2e', sunGlow: '#d9e3ff',
    fog: '#0e1420', fogNear: 30, fogFar: 450,
    sunAz: 318, sunEl: 28, sunColor: '#b3bfe4', sunInt: 0.42,
    hemiSky: '#1d2740', hemiGround: '#0c0e14', hemiInt: 0.2,
    stars: 1, exposure: 1.28, bloom: 0.61, wind: 0.25, cloud: 0.2,
  },
]

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

const POND = { x: -14, z: -11, rx: 9, rz: 6.2, level: -0.28 }
const GRAVEL = { x: 2, z: 2, w: 22, d: 14 }
const WALL = 34

const pondD = (x: number, z: number) =>
  (Math.hypot((x - POND.x) / POND.rx, (z - POND.z) / POND.rz) - 1) * 6 + fbm(x * 0.2, z * 0.2, 2) * 1.2

export function gardenGround(x: number, z: number) {
  const inside = Math.max(Math.abs(x), Math.abs(z)) < WALL
  const p = pondD(x, z)
  if (p < 0) return Math.max(-1.3, -0.05 + p * 0.25)
  if (!inside) {
    const out = Math.max(Math.abs(x), Math.abs(z)) - WALL
    const hills = smooth(10, 220, out) * (14 + 60 * (fbm(x * 0.006 + 3, z * 0.006, 4) * 0.5 + 0.5))
    return 0.2 + hills + fbm(x * 0.05, z * 0.05, 3) * 0.6
  }
  // Moss mounds, kept off the gravel and the paths.
  const gx = Math.max(0, Math.abs(x - GRAVEL.x) - GRAVEL.w / 2)
  const gz = Math.max(0, Math.abs(z - GRAVEL.z) - GRAVEL.d / 2)
  const away = smooth(1.5, 6, Math.hypot(gx, gz)) * smooth(0.5, 3, p)
  const mounds = Math.max(0, fbm(x * 0.09 + 5, z * 0.09, 3)) * 1.4 * away
  return mounds + smooth(0, 3, p) * 0.05
}

/**
 * Raked gravel. The rake lines are computed per pixel: near a stone they ring
 * it, further off they run straight, and where the two meet the nearer one
 * wins, as a rake would leave them. The grooves tilt the surface normal and
 * gather shadow in their troughs.
 */
function rakedMaterial(rings: THREE.Vector4[]) {
  const m = pbr('raked', { repeat: [GRAVEL.w / 2.5, GRAVEL.d / 2.5], color: '#e6dccb' })
  const prev = m.onBeforeCompile
  m.onBeforeCompile = (shader, renderer) => {
    prev.call(m, shader, renderer)
    shader.uniforms.uRings = { value: rings }
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec2 vRakeP;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvRakeP = (modelMatrix * vec4(transformed, 1.0)).xz;')
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        varying vec2 vRakeP;
        uniform vec4 uRings[${rings.length}];
        float rakePhase; vec2 rakeDir;`,
      )
      .replace(
        '#include <map_fragment>',
        `#include <map_fragment>
        // Straight lines across the garden by default.
        rakePhase = vRakeP.y;
        rakeDir = vec2(0.0, 1.0);
        float best = 1e9;
        for (int i = 0; i < ${rings.length}; i++) {
          vec4 ring = uRings[i];
          if (ring.w <= 0.0) continue;
          vec2 d = vRakeP - ring.xy;
          float dist = length(d);
          float edge = dist - ring.z;
          if (edge < 0.0 && edge < best) {
            best = edge;
            rakePhase = dist;
            rakeDir = d / max(dist, 1e-3);
          }
        }
        float groove = sin(rakePhase / 0.11 * 6.2832);
        diffuseColor.rgb *= 0.86 + 0.14 * smoothstep(-0.8, 0.6, groove);`,
      )
      .replace(
        '#include <normal_fragment_maps>',
        `#include <normal_fragment_maps>
        {
          float slope = cos(rakePhase / 0.11 * 6.2832) * 0.55;
          vec3 tilt = vec3(rakeDir.x, 0.0, rakeDir.y) * slope;
          normal = normalize(normal + (viewMatrix * vec4(tilt, 0.0)).xyz);
        }`,
      )
  }
  const key = m.customProgramCacheKey.bind(m)
  m.customProgramCacheKey = () => `${key()}|raked${rings.length}`
  return m
}

const MAX_RINGS = 12

export const GARDEN: WorldDef = {
  id: 'garden',
  name: 'Raked Garden',
  blurb: 'A walled garden: raked gravel ringing the stones, koi under a red bridge, a tea house with glowing screens, maples letting go of their leaves.',
  tapHint: 'tap the gravel to rake a ring — or the pond for a ripple',
  moods: MOODS,
  shadowSpan: 34,
  wind: [110, 0.25],
  clouds: { cover: 0.3, density: 0.7 },
  air: { halfHeight: 35, scatter: 1, density: 0.5 },
  sound: { wind: 0.3, leaves: 0.5, birds: 0.7, chimes: [13, 3.6, -11.6], fountain: [-6.2, 0.4, -8.2], cicadas: 0.25, frogs: 0.4, crickets: 0.5 },
  skyline: (u) => 0.16 + (u > 0.55 && u < 0.72 ? 0.34 : 0) + Math.max(0, Math.sin(u * 3.7) * 0.2),
  portals: [
    { to: 'heartland', at: [-13, gardenGround(-13, 9) + 2.0, 9], rotY: 28, scale: 1.6 },
    { to: 'lake', at: [17, gardenGround(17, 8) + 2.0, 8], rotY: -28, scale: 1.6 },
  ],
  camera: { az: 32, el: 19, dist: 30, target: [0, 1.2, -2], minDist: 3, maxDist: 90, minEl: 3, maxEl: 75, drift: 0.8 },

  build(renderer): WorldInstance {
    const group = new THREE.Group()
    const r = rng(1212)
    const g = gardenGround

    // ---- ground: moss inside the walls, gravel paths, woods beyond ----
    const stepping: [number, number][] = []
    for (let i = 0; i < 14; i++) {
      const t = i / 13
      stepping.push([15.5 + Math.sin(t * 5) * 1.6, 16 - t * 26])
    }
    const paint = (x: number, z: number): [number, number, number] => {
      const p = pondD(x, z)
      const bank = 1 - smooth(-0.5, 1.2, p)
      // A gravel walk round the pond and up to the tea house.
      const walk = Math.abs(p - 2.4) < 0.9 ? 1 - smooth(0.5, 0.9, Math.abs(p - 2.4)) : 0
      const out = Math.max(Math.abs(x), Math.abs(z)) > WALL ? smooth(WALL, WALL + 4, Math.max(Math.abs(x), Math.abs(z))) : 0
      return [Math.max(bank, out * 0.5), walk, 0]
    }
    const ground = new THREE.Mesh(
      radialGround(900, g, paint, { segs: 256 }),
      terrainMaterial({
        base: 'grass', baseScale: 2.2,
        soil: 'mud', soilScale: 2.2,
        extra: 'gravel', extraScale: 2,
        rock: 'mossrock', rockScale: 5,
        wet: POND.level,
        tints: { base: '#86b05a', soil: '#9a8f78', extra: '#e0d8c8' },
      }),
    )
    ground.receiveShadow = true
    group.add(ground)

    // ---- the gravel bed, its kerb, the stones ----
    const stones: Placement[] = [
      { x: -4.5, y: 0, z: 0.5, rot: 0.3, scale: 1.25 },
      { x: -3.0, y: 0, z: 2.2, rot: 2.1, scale: 0.6 },
      { x: 5.5, y: 0, z: 4.5, rot: 1.2, scale: 0.95 },
      { x: 7.0, y: 0, z: -1.5, rot: 4.0, scale: 0.7 },
      { x: 1.0, y: 0, z: -2.8, rot: 5.1, scale: 0.5 },
    ]
    const rings = Array.from({ length: MAX_RINGS }, () => new THREE.Vector4(0, 0, 0, 0))
    stones.forEach((s, i) => rings[i].set(s.x, s.z, 1.3 + (s.scale ?? 1) * 1.8, 1))
    let nextRing = stones.length
    const gravelGeo = new THREE.PlaneGeometry(GRAVEL.w, GRAVEL.d, 1, 1).rotateX(-Math.PI / 2)
    const gravel = new THREE.Mesh(gravelGeo, rakedMaterial(rings))
    gravel.position.set(GRAVEL.x, 0.06, GRAVEL.z)
    gravel.receiveShadow = true
    group.add(gravel)
    // The stones themselves: a tall upright with two companions, then lower,
    // wider ones. Each is set a little into the gravel, as they are laid.
    const stoneMat = pbr('slate', { triplanar: 1.6, color: new THREE.Color(1.15, 1.15, 1.15), normalScale: 1.5 })
    const mossStone = pbr('mossrock', { triplanar: 1.1, color: new THREE.Color(1.0, 1.05, 1.0), normalScale: 1.2 })
    const shapes: [number, number, number][] = [[1.5, 2.3, 1.2], [1.1, 0.9, 0.9], [1.9, 1.0, 1.4], [1.3, 0.75, 1.0], [0.9, 0.5, 0.8]]
    stones.forEach((s, i) => {
      const k = s.scale ?? 1
      const [w, h, d] = shapes[i % shapes.length]
      const m = new THREE.Mesh(rockGeometry([w * k * 1.3, h * k * 1.3, d * k * 1.3], 31 + i * 7, { cuts: 12, lumpy: 0.7 }), i === 2 ? mossStone : stoneMat)
      m.position.set(s.x, 0.06 - 0.12 * k, s.z)
      m.rotation.y = s.rot ?? 0
      m.castShadow = true
      m.receiveShadow = true
      group.add(m)
      // Moss creeping up the foot of each stone.
      const foot = new THREE.Mesh(rockGeometry([w * k * 1.5, 0.16, d * k * 1.5], 77 + i, { lumpy: 2, cuts: 2 }), mossStone)
      foot.position.set(s.x, 0.02, s.z)
      foot.rotation.y = (s.rot ?? 0) + 0.4
      foot.receiveShadow = true
      group.add(foot)
    })
    // Kerb stones round the gravel.
    const kerb = pbr('stonewall', { color: '#a19c92', repeat: [2, 0.2] })
    for (const [w, d, x, z] of [
      [GRAVEL.w + 0.5, 0.25, GRAVEL.x, GRAVEL.z - GRAVEL.d / 2],
      [GRAVEL.w + 0.5, 0.25, GRAVEL.x, GRAVEL.z + GRAVEL.d / 2],
      [0.25, GRAVEL.d, GRAVEL.x - GRAVEL.w / 2, GRAVEL.z],
      [0.25, GRAVEL.d, GRAVEL.x + GRAVEL.w / 2, GRAVEL.z],
    ]) {
      const k = new THREE.Mesh(new THREE.BoxGeometry(w, 0.22, d), kerb)
      k.position.set(x, 0.08, z)
      k.castShadow = true
      k.receiveShadow = true
      group.add(k)
    }

    // ---- the pond, its koi and the bridge ----
    const water = new Water({ radius: 14, kind: 'pond', deep: '#1c3a30', shallow: '#4f7f60', murk: 1.6, foam: 0, reach: 25 })
    water.mesh.position.set(POND.x, POND.level, POND.z)
    group.add(water.mesh)
    const fish = koi({ count: 11, centre: [POND.x, POND.z], radius: [POND.rx * 0.7, POND.rz * 0.6], y: POND.level })
    group.add(fish.mesh)
    const bridge = archBridge(12.5, 1.5, 1.7)
    bridge.position.set(POND.x + 2.5, 0.05, POND.z)
    bridge.rotation.y = Math.PI / 2
    group.add(bridge)
    // Rocks along the pond's edge.
    const edge: Placement[] = []
    for (let i = 0; i < 26; i++) {
      const a = (i / 26) * Math.PI * 2 + r() * 0.2
      const x = POND.x + Math.cos(a) * POND.rx * 1.02
      const z = POND.z + Math.sin(a) * POND.rz * 1.02
      if (Math.abs(x - (POND.x + 2.5)) < 1.6) continue
      const s = 0.3 + r() * 0.5
      edge.push({ x, y: g(x, z) - 0.2 * s, z, rot: r() * 6.28, scale: s })
    }
    // A few shapes, instanced round the rim.
    const edgeGeos = [0, 1, 2, 3].map((k) => rockGeometry([1.6, 0.8, 1.2], 101 + k * 3, { detail: 4 }))
    edgeGeos.forEach((geo, k) => {
      const mine = edge.filter((_, i) => i % 4 === k)
      const im = new THREE.InstancedMesh(geo, k % 2 ? mossStone : stoneMat, mine.length)
      const m4 = new THREE.Matrix4()
      const q = new THREE.Quaternion()
      mine.forEach((e, i) => {
        q.setFromEuler(new THREE.Euler((r() - 0.5) * 0.25, e.rot ?? 0, (r() - 0.5) * 0.25))
        const sc = e.scale ?? 1
        m4.compose(new THREE.Vector3(e.x, e.y, e.z), q, new THREE.Vector3(sc, sc * (0.7 + r() * 0.6), sc))
        im.setMatrixAt(i, m4)
      })
      im.castShadow = true
      im.receiveShadow = true
      group.add(im)
    })

    // ---- the tea house ----
    const house = teaHouse()
    house.group.position.set(13, 0, -15)
    group.add(house.group)

    // ---- stepping stones, lanterns ----
    const stepMat = pbr('stonetile', { color: '#9d998f', repeat: 0.5 })
    for (const [x, z] of stepping) {
      const s = new THREE.Mesh(new THREE.CylinderGeometry(0.42 + r() * 0.12, 0.48, 0.14, 9), stepMat)
      s.position.set(x, g(x, z) + 0.04, z)
      s.rotation.y = r() * 6
      s.scale.set(1, 1, 0.8 + r() * 0.3)
      s.castShadow = true
      s.receiveShadow = true
      group.add(s)
    }
    const lanterns = [[-6.5, -5.5, 1], [-22, -4, 1.1], [8, -9.5, 0.9], [-8, 8, 0.85], [20, 2, 1]].map(([x, z, s]) => {
      const l = stoneLantern(s)
      l.group.position.set(x, g(x, z), z)
      l.group.rotation.y = r() * 6
      group.add(l.group)
      return l
    })
    const lampLight = new THREE.PointLight('#ffb766', 0, 10, 2)
    lampLight.position.set(-6.5, 1.6, -5.5)
    group.add(lampLight)

    // ---- the shishi-odoshi: a bamboo rocker that fills and tips ----
    const bambooMat = pbr('bark', { color: '#a8b060', repeat: [0.5, 1] })
    const rockerPivot = new THREE.Group()
    rockerPivot.position.set(-6.2, 0.55, -8.2)
    rockerPivot.rotation.y = 0.5
    const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 1.4, 12), bambooMat)
    tube.rotation.z = Math.PI / 2
    tube.position.x = 0.15
    tube.castShadow = true
    const rocker = new THREE.Group()
    rocker.add(tube)
    rockerPivot.add(rocker)
    for (const s of [-1, 1]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.75, 10), bambooMat)
      post.position.set(0, -0.2, s * 0.12)
      post.castShadow = true
      rockerPivot.add(post)
    }
    const spout = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.0, 10), bambooMat)
    spout.position.set(-0.9, 0.55, 0)
    spout.rotation.z = 1.1
    rockerPivot.add(spout)
    group.add(rockerPivot)

    // ---- trees ----
    const keep = (x: number, z: number) =>
      pondD(x, z) > 1.5 &&
      !(Math.abs(x - GRAVEL.x) < GRAVEL.w / 2 + 2 && Math.abs(z - GRAVEL.z) < GRAVEL.d / 2 + 2) &&
      Math.hypot(x - 13, z + 15) > 7 &&
      Math.hypot(x - 15, z - 18) > 9
    const at = (list: number[][]): TreeAt[] => list.filter(([x, z]) => keep(x, z)).map(([x, z, s]) => ({ x, y: g(x, z) - 0.1, z, scale: s, rot: r() * 6.28 }))
    const maples = at([[-21, -19, 1.1], [-5, -20, 1.2], [22, -5, 1.0], [-25, 3, 1.15], [4, -22, 0.95], [-2, 12, 0.8], [26, 14, 1.0]])
    const blossoms = at([[-26, -12, 1.0], [24, -22, 1.1]])
    const pines = at([[-10, 4, 0.45], [25, 22, 0.5], [-27, 22, 0.55]])
    const bamboo: TreeAt[] = []
    for (let i = 0; i < 26; i++) {
      const x = -31 + r() * 22
      const z = -31 + r() * 4
      if (keep(x, z)) bamboo.push({ x, y: g(x, z), z, scale: 0.9 + r() * 0.3, rot: r() * 6.28 })
    }
    const shrubs: TreeAt[] = []
    for (let i = 0; shrubs.length < 40 && i < 400; i++) {
      const x = (r() - 0.5) * 64
      const z = (r() - 0.5) * 64
      if (!keep(x, z) || Math.hypot(x - 18, z - 20) < 10) continue
      shrubs.push({ x, y: g(x, z), z, scale: 1.4 + r() * 1.0, rot: r() * 6.28 })
    }
    group.add(
      forest('maple', maples, { variants: 4, seed: 5 }),
      forest('blossom', blossoms, { variants: 2, seed: 9 }),
      forest('pine', pines, { variants: 2, seed: 3 }),
      forest('bamboo', bamboo, { variants: 4, seed: 6 }),
      forest('shrub', shrubs, { variants: 3, seed: 12, shadows: false }),
    )
    // Woods beyond the walls.
    const outside: TreeAt[] = []
    const outsideMaples: TreeAt[] = []
    for (let i = 0; i < 1400; i++) {
      const a = r() * 6.28
      const d = 40 + Math.sqrt(r()) * 300
      const x = Math.cos(a) * d
      const z = Math.sin(a) * d
      if (Math.max(Math.abs(x), Math.abs(z)) < WALL + 4) continue
      const s = { x, y: g(x, z) - 0.2, z, scale: 1 + r() * 0.5, rot: r() * 6.28 }
      if (r() < 0.2) outsideMaples.push(s)
      else outside.push(s)
    }
    group.add(
      forest('broadleaf', outside, { variants: 3, seed: 17, lite: true, shadows: false }),
      forest('maple', outsideMaples, { variants: 2, seed: 19, lite: true, shadows: false }),
    )

    // ---- the wall ----
    group.add(gardenWall([[-WALL, -WALL], [WALL, -WALL], [WALL, WALL], [-WALL, WALL], [-WALL, -WALL]], g))

    // ---- maple leaves coming down ----
    const LEAVES = 160
    const leafGeo = new THREE.InstancedBufferGeometry()
    const quad = new THREE.PlaneGeometry(0.09, 0.09)
    leafGeo.index = quad.index
    leafGeo.setAttribute('position', quad.attributes.position)
    leafGeo.setAttribute('normal', quad.attributes.normal)
    const seeds = new Float32Array(LEAVES * 4)
    const homes = new Float32Array(LEAVES * 3)
    const leafCols = new Float32Array(LEAVES * 3)
    const palette = ['#c0321e', '#d8541f', '#e0822a', '#a8241a'].map((c) => new THREE.Color(c))
    for (let i = 0; i < LEAVES; i++) {
      const tree = maples[i % maples.length] ?? { x: 0, y: 0, z: 0 }
      homes.set([tree.x + (r() - 0.5) * 5, tree.y + 3.5 + r() * 2, tree.z + (r() - 0.5) * 5], i * 3)
      seeds.set([r(), r() * 6.28, 0.5 + r(), r()], i * 4)
      const c = palette[i % palette.length]
      leafCols.set([c.r, c.g, c.b], i * 3)
    }
    leafGeo.setAttribute('aSeed', new THREE.InstancedBufferAttribute(seeds, 4))
    leafGeo.setAttribute('aHome', new THREE.InstancedBufferAttribute(homes, 3))
    leafGeo.setAttribute('aCol', new THREE.InstancedBufferAttribute(leafCols, 3))
    leafGeo.instanceCount = LEAVES
    const leafU = { uTime: { value: 0 }, uWindDir: WIND.uWindDir, uWindStrength: WIND.uWindStrength }
    const leafMat = new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: 0.7 })
    const prevLeaf = leafMat.onBeforeCompile
    leafMat.onBeforeCompile = (shader, rr) => {
      prevLeaf.call(leafMat, shader, rr)
      Object.assign(shader.uniforms, leafU)
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nattribute vec4 aSeed;\nattribute vec3 aHome;\nattribute vec3 aCol;\nuniform float uTime;\nuniform vec2 uWindDir;\nuniform float uWindStrength;\nvarying vec3 vLeafCol;')
        .replace(
          '#include <begin_vertex>',
          `#include <begin_vertex>
          vLeafCol = aCol;
          float life = 9.0 + aSeed.z * 6.0;
          float age = fract(uTime / life + aSeed.x);
          float spin = uTime * (2.0 + aSeed.w * 3.0) + aSeed.y;
          mat3 rx = mat3(1.0, 0.0, 0.0, 0.0, cos(spin), -sin(spin), 0.0, sin(spin), cos(spin));
          mat3 ry = mat3(cos(spin * 0.7), 0.0, sin(spin * 0.7), 0.0, 1.0, 0.0, -sin(spin * 0.7), 0.0, cos(spin * 0.7));
          transformed = ry * rx * transformed;
          float fall = age * aHome.y;
          vec3 p = aHome + vec3(sin(uTime * 1.3 + aSeed.y) * 0.5, -fall, cos(uTime * 1.1 + aSeed.y) * 0.5);
          p.xz += uWindDir * age * (1.0 + uWindStrength * 4.0);
          // Rest on the ground for the last part of the cycle, then vanish.
          p.y = max(p.y, 0.05);
          transformed += p;`,
        )
        .replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nobjectNormal = vec3(0.0, 1.0, 0.0);')
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vLeafCol;')
        .replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb = vLeafCol;')
    }
    leafMat.customProgramCacheKey = () => 'mapleleaves'
    const fallingLeaves = new THREE.Mesh(leafGeo, leafMat)
    fallingLeaves.frustumCulled = false
    group.add(fallingLeaves)

    // ---- tipping the rocker ----
    let cycle = 0
    let night = 0

    return {
      group,
      taps: [gravel, water.mesh],
      update(dt, t) {
        water.tick(t)
        fish.update(dt, t)
        leafU.uTime.value = t
        // Fills slowly, tips fast, clacks back.
        cycle = (cycle + dt) % 7
        const tip = cycle < 5.6 ? (cycle / 5.6) * 0.25 : cycle < 5.9 ? 0.25 + ((cycle - 5.6) / 0.3) * 0.45 : 0.7 * (1 - (cycle - 5.9) / 1.1) * Math.max(0, Math.cos((cycle - 5.9) * 9))
        rocker.rotation.z = -0.2 + tip
        if (cycle > 5.85 && cycle - dt <= 5.85) water.ripple(-6.2 + 1.0, -8.2 + 0.4, 0.5)
        lampLight.intensity = night * 3 * (0.92 + 0.08 * Math.sin(t * 6))
      },
      apply(env: Env) {
        water.apply(env)
        night = env.mood.stars
        const dusk = Math.max(night, 0.45 * (1 - THREE.MathUtils.smoothstep(env.mood.sunEl, 4, 18)))
        house.setNight(dusk)
        for (const l of lanterns) l.setNight(dusk)
      },
      tap(point: THREE.Vector3, _env: Env) {
        const inGravel = Math.abs(point.x - GRAVEL.x) < GRAVEL.w / 2 && Math.abs(point.z - GRAVEL.z) < GRAVEL.d / 2
        if (inGravel) {
          rings[nextRing].set(point.x, point.z, 1.6, 1)
          nextRing = nextRing + 1 >= MAX_RINGS ? stones.length : nextRing + 1
        } else water.ripple(point.x, point.z, 1)
      },
      dispose() {
        water.dispose()
        void renderer
      },
    }
  },
}
