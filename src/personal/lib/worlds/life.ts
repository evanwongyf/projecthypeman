import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { pbr } from './assets'
import { mbox } from './buildings'
import { rng } from './util'

/**
 * Things that move on their own: birds wheeling overhead, fireflies, a boat
 * on its mooring, and the jetty it is tied to. A still world is a picture;
 * one where something is always going about its business is a place.
 */

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z)

// ---------------------------------------------------------------------------
// Birds
// ---------------------------------------------------------------------------

export type FlockOpts = {
  count?: number
  /** Centre of the circuit they fly. */
  centre: [number, number, number]
  radius?: number
  /** Metres from wingtip to wingtip. */
  span?: number
  color?: THREE.ColorRepresentation
  seed?: number
  /** Gulls glide more and flap slower; swallows the opposite. */
  glide?: number
}

/** One bird: a body and two wings, each wing vertex marked with how far out along the wing it sits. */
function birdGeometry() {
  const pos: number[] = []
  const wing: number[] = []
  const tri = (a: number[], b: number[], c: number[], wa: number, wb: number, wc: number) => {
    pos.push(...a, ...b, ...c)
    wing.push(wa, wb, wc)
  }
  // Wings: swept back a little, tapered.
  for (const s of [1, -1]) {
    tri([0, 0, 0.12], [s * 0.5, 0, -0.06], [0, 0, -0.1], 0, s, 0)
    tri([s * 0.5, 0, -0.06], [s * 0.22, 0, -0.14], [0, 0, -0.1], s, s * 0.45, 0)
  }
  // Body and tail.
  tri([0, 0.02, 0.24], [0.04, 0, 0], [-0.04, 0, 0], 0, 0, 0)
  tri([0.04, 0, 0], [0, 0, -0.3], [-0.04, 0, 0], 0, 0, 0)
  tri([0, 0, -0.22], [0.07, 0, -0.36], [-0.07, 0, -0.36], 0, 0, 0)
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  g.setAttribute('aWing', new THREE.Float32BufferAttribute(wing, 1))
  g.computeVertexNormals()
  return g
}

/**
 * A few birds on a lazy circuit: each follows its own wobbling orbit, banks
 * into the turn, and alternates flapping with gliding. The wingbeat is done
 * on the GPU from a per-bird phase; only the bodies move on the CPU.
 */
export function flock(opts: FlockOpts) {
  const n = opts.count ?? 7
  const r = rng(opts.seed ?? 11)
  const span = opts.span ?? 0.9
  const glide = opts.glide ?? 0.5
  const geo = birdGeometry()
  const phase = new Float32Array(n)
  const flap = new Float32Array(n)
  geo.setAttribute('aPhase', new THREE.InstancedBufferAttribute(phase, 1))
  geo.setAttribute('aFlap', new THREE.InstancedBufferAttribute(flap, 1))
  const uTime = { value: 0 }
  const mat = new THREE.MeshStandardMaterial({ color: opts.color ?? '#2b2a28', roughness: 0.9, side: THREE.DoubleSide })
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uBirdTime = uTime
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float aWing;\nattribute float aPhase;\nattribute float aFlap;\nuniform float uBirdTime;')
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        float beat = sin(uBirdTime * 11.0 + aPhase);
        // Flapping, or held slightly raised in a glide.
        float lift = mix(0.12, beat * 0.55, aFlap);
        transformed.y += abs(aWing) * lift;
        transformed.x *= 1.0 - abs(aWing) * abs(lift) * 0.25;`,
      )
  }
  mat.customProgramCacheKey = () => 'bird'
  const mesh = new THREE.InstancedMesh(geo, mat, n)
  mesh.castShadow = false
  mesh.frustumCulled = false
  mesh.userData.noAO = true

  const birds = Array.from({ length: n }, () => ({
    rad: (opts.radius ?? 40) * (0.6 + r() * 0.6),
    speed: (0.11 + r() * 0.05) * (r() < 0.5 ? 1 : 1),
    a: r() * Math.PI * 2,
    h: (r() - 0.5) * 8,
    wob: r() * 6.28,
    scale: span * (0.85 + r() * 0.3),
  }))
  birds.forEach((_, i) => (phase[i] = r() * 6.28))

  const [cx, cy, cz] = opts.centre
  const m4 = new THREE.Matrix4()
  const q = new THREE.Quaternion()
  const e = new THREE.Euler(0, 0, 0, 'YXZ')
  const s = V()
  const p = V()

  function update(dt: number, t: number) {
    uTime.value = t
    birds.forEach((b, i) => {
      b.a += (b.speed * 40 * dt) / b.rad
      const rr = b.rad * (1 + 0.25 * Math.sin(t * 0.07 + b.wob))
      const x = cx + Math.cos(b.a) * rr + Math.sin(t * 0.13 + b.wob) * 6
      const z = cz + Math.sin(b.a) * rr
      const y = cy + b.h + Math.sin(t * 0.21 + b.wob * 2) * 3
      // Facing along the orbit, banked into it.
      e.set(Math.sin(t * 0.3 + b.wob) * 0.1, -b.a, 0.35)
      q.setFromEuler(e)
      s.setScalar(b.scale)
      m4.compose(p.set(x, y, z), q, s)
      mesh.setMatrixAt(i, m4)
      // Bursts of flapping between glides.
      const want = Math.sin(t * (0.35 + i * 0.03) + b.wob) > glide * 1.2 - 0.6 ? 1 : 0
      flap[i] += (want - flap[i]) * Math.min(1, dt * 2)
    })
    mesh.instanceMatrix.needsUpdate = true
    ;(geo.attributes.aFlap as THREE.BufferAttribute).needsUpdate = true
  }
  update(0, 0)
  return { mesh, update }
}

// ---------------------------------------------------------------------------
// Fireflies
// ---------------------------------------------------------------------------

export type FireflyOpts = {
  count?: number
  /** Where each one hovers: return a point, or null to try again. */
  spot: (r: () => number) => [number, number, number] | null
  color?: THREE.ColorRepresentation
  size?: number
  seed?: number
}

/**
 * Fireflies, entirely on the GPU: each drifts round its home on slow
 * figure-eights and blinks on its own rhythm — a slow swell, a bright pulse,
 * then darkness for a few seconds.
 */
export function fireflies(opts: FireflyOpts) {
  const n = opts.count ?? 300
  const r = rng(opts.seed ?? 3)
  const pos: number[] = []
  const seed: number[] = []
  let tries = 0
  while (pos.length < n * 3 && tries++ < n * 8) {
    const at = opts.spot(r)
    if (!at) continue
    pos.push(...at)
    seed.push(r() * 100, 0.4 + r() * 0.8, r() * 6.28)
  }
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  geo.setAttribute('aSeed', new THREE.Float32BufferAttribute(seed, 3))
  const u = {
    uTime: { value: 0 },
    uOpacity: { value: 0 },
    uColor: { value: new THREE.Color(opts.color ?? '#d8ff8a') },
    uSize: { value: opts.size ?? 0.22 },
    uScale: { value: 800 },
  }
  const mat = new THREE.ShaderMaterial({
    uniforms: u,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    toneMapped: false,
    vertexShader: /* glsl */ `
      attribute vec3 aSeed;
      uniform float uTime, uSize, uScale;
      varying float vGlow;
      void main() {
        float t = uTime * aSeed.y;
        vec3 p = position + vec3(sin(t * 0.6 + aSeed.z) * 1.4, sin(t * 1.1 + aSeed.x) * 0.45, sin(t * 0.37 + aSeed.x) * cos(t * 0.5 + aSeed.z) * 1.4);
        // Blink: mostly dark, a swell and a flash every few seconds.
        float cyc = fract(uTime / (3.0 + aSeed.y * 3.0) + aSeed.x);
        vGlow = smoothstep(0.0, 0.12, cyc) * (1.0 - smoothstep(0.12, 0.38, cyc)) + 0.05;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = uSize * uScale / -mv.z * (0.6 + vGlow);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      uniform float uOpacity;
      varying float vGlow;
      void main() {
        float d = length(gl_PointCoord - 0.5) * 2.0;
        float a = exp(-d * d * 5.0) + exp(-d * d * 40.0);
        gl_FragColor = vec4(uColor * a * vGlow * uOpacity * 3.0, 1.0);
      }
    `,
  })
  const points = new THREE.Points(geo, mat)
  points.frustumCulled = false
  points.userData.noAO = true
  return {
    points,
    update(t: number, opacity: number, viewportHeight: number) {
      u.uTime.value = t
      u.uOpacity.value = opacity
      u.uScale.value = viewportHeight
      points.visible = opacity > 0.01
    },
    dispose() {
      geo.dispose()
      mat.dispose()
    },
  }
}

// ---------------------------------------------------------------------------
// A rowing boat
// ---------------------------------------------------------------------------

/**
 * A clinker-built rowing boat: a hull lofted from cross-sections, a transom
 * at the stern, two thwarts and a pair of oars shipped inside. Painted
 * outside, bare wood within.
 */
export function rowboat(opts: { length?: number; beam?: number; paint?: THREE.ColorRepresentation } = {}) {
  const L = opts.length ?? 4.2
  const B = opts.beam ?? 1.35
  const D = 0.5
  const NU = 28
  const NV = 18
  const half = (u: number) => (B / 2) * Math.pow(Math.sin(Math.PI * (0.16 + 0.84 * u)), 0.62)
  // The sheer: gunwales rise towards the bow.
  const top = (u: number) => 0.06 + 0.16 * Math.pow(u, 3) + 0.04 * Math.pow(1 - u, 2)
  const keel = (u: number) => -D * (1 - 0.5 * Math.pow(Math.max(0, u - 0.55) / 0.45, 2)) * (0.85 + 0.15 * Math.sin(Math.PI * u))
  const pos: number[] = []
  const uv: number[] = []
  const idx: number[] = []
  for (let i = 0; i <= NU; i++) {
    const u = i / NU
    const w = half(u)
    for (let j = 0; j <= NV; j++) {
      const v = (j / NV) * 2 - 1
      const av = Math.abs(v)
      // Strakes: the planks overlap, so the section steps outward a little at each one.
      const strake = Math.floor(av * 5) / 5
      const lap = (av * 5 - Math.floor(av * 5)) * 0.012
      const y = keel(u) + (top(u) - keel(u)) * Math.pow(av, 1.9)
      pos.push(-L / 2 + u * L, y, v * w * (1 + lap) + Math.sign(v) * strake * 0.004)
      uv.push(u * L, av * 1.2)
    }
  }
  for (let i = 0; i < NU; i++)
    for (let j = 0; j < NV; j++) {
      const a = i * (NV + 1) + j
      const b = a + NV + 1
      idx.push(a, b, a + 1, b, b + 1, a + 1)
    }
  const hull = new THREE.BufferGeometry()
  hull.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  hull.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2))
  hull.setIndex(idx)
  hull.computeVertexNormals()

  // Transom: the flat stern board.
  const tr: number[] = []
  const tu: number[] = []
  for (let j = 0; j <= NV; j++) {
    tr.push(pos[j * 3], pos[j * 3 + 1], pos[j * 3 + 2])
    tu.push(pos[j * 3 + 2], pos[j * 3 + 1])
  }
  tr.push(-L / 2, top(0), 0)
  tu.push(0, top(0))
  const ti: number[] = []
  for (let j = 0; j < NV; j++) ti.push(NV + 1, j + 1, j)
  const transom = new THREE.BufferGeometry()
  transom.setAttribute('position', new THREE.Float32BufferAttribute(tr, 3))
  transom.setAttribute('uv', new THREE.Float32BufferAttribute(tu, 2))
  transom.setIndex(ti)
  transom.computeVertexNormals()

  const paint = pbr('painted', { repeat: [0.6, 1.4], color: opts.paint ?? '#2f5f6e', side: THREE.FrontSide })
  const wood = pbr('planks', { repeat: [0.5, 0.8], color: '#c9b08a', side: THREE.BackSide })
  const woodFront = pbr('planks', { repeat: [0.5, 0.8], color: '#c9b08a' })
  const group = new THREE.Group()
  const outside = new THREE.Mesh(hull, paint)
  const inside = new THREE.Mesh(hull, wood)
  const stern = new THREE.Mesh(transom, new THREE.MeshStandardMaterial().copy(paint))
  ;(stern.material as THREE.MeshStandardMaterial).side = THREE.DoubleSide

  // Thwarts, a gunwale rail, the oars.
  const fittings: THREE.BufferGeometry[] = []
  for (const u of [0.3, 0.62]) {
    const w = half(u) * 2 * 0.94
    const g = mbox(0.24, 0.04, w)
    g.translate(-L / 2 + u * L, top(u) - 0.2, 0)
    fittings.push(g)
  }
  for (const s of [1, -1]) {
    const pts: THREE.Vector3[] = []
    for (let i = 0; i <= 20; i++) {
      const u = 0.005 + (i / 20) * 0.99
      pts.push(V(-L / 2 + u * L, top(u) + 0.015, s * half(u) * 1.01))
    }
    const rail = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.025, 5, false)
    fittings.push(rail.toNonIndexed())
  }
  for (const s of [1, -1]) {
    const shaft = new THREE.CylinderGeometry(0.025, 0.025, 2.4, 8)
    shaft.rotateZ(Math.PI / 2)
    const blade = mbox(0.5, 0.012, 0.14)
    blade.translate(1.25, 0, 0)
    const oar = mergeGeometries([shaft.toNonIndexed(), blade.toNonIndexed()])!
    oar.rotateY(s * 0.06)
    oar.translate(0.1, top(0.5) - 0.17, s * 0.32)
    fittings.push(oar)
  }
  const fit = mergeGeometries(fittings.map((g) => (g.index ? g.toNonIndexed() : g)).map((g) => {
    for (const n of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(n)) g.deleteAttribute(n)
    return g
  }))!
  const fitMesh = new THREE.Mesh(fit, woodFront)
  for (const m of [outside, inside, stern, fitMesh]) {
    m.castShadow = true
    m.receiveShadow = true
    group.add(m)
  }
  return group
}

// ---------------------------------------------------------------------------
// A jetty
// ---------------------------------------------------------------------------

export type JettyOpts = {
  /** Where it starts on the bank, and which way it runs out (degrees, 0 = towards −z). */
  x: number
  z: number
  dir?: number
  length: number
  width?: number
  deck: number
  /** The ground or lake bed under a point, so the piles reach it. */
  bed: (x: number, z: number) => number
  seed?: number
}

/**
 * A timber jetty: irregular weathered boards with gaps between, stringers
 * and cross-bracing below, piles driven into the bed in pairs, a ladder at
 * the end and a mooring post.
 */
export function jetty(opts: JettyOpts) {
  const r = rng(opts.seed ?? 4)
  const W = opts.width ?? 2.2
  const dir = ((opts.dir ?? 0) * Math.PI) / 180
  const fwd = V(-Math.sin(dir), 0, -Math.cos(dir))
  const side = V(Math.cos(dir), 0, -Math.sin(dir))
  const at = (along: number, across: number, y: number) =>
    V(opts.x + fwd.x * along + side.x * across, y, opts.z + fwd.z * along + side.z * across)
  const rotY = Math.atan2(-fwd.x, -fwd.z)

  const boards: THREE.BufferGeometry[] = []
  const frame: THREE.BufferGeometry[] = []
  const m4 = new THREE.Matrix4()
  const q = new THREE.Quaternion()
  const one = V(1, 1, 1)
  const put = (list: THREE.BufferGeometry[], g: THREE.BufferGeometry, p: THREE.Vector3, ry: number, rx = 0, rz = 0) => {
    q.setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ'))
    m4.compose(p, q, one)
    const ng = g.index ? g.toNonIndexed() : g
    ng.applyMatrix4(m4)
    list.push(ng)
  }

  // Deck boards: across the jetty, each a slightly different width and lie.
  let s = 0.05
  while (s < opts.length) {
    const bw = 0.16 + r() * 0.07
    const long = W + (r() - 0.5) * 0.08
    const g = mbox(long, 0.045, bw)
    // Every board is offset along its own length a touch, and a few have warped.
    put(boards, g, at(s + bw / 2, (r() - 0.5) * 0.06, opts.deck + (r() - 0.5) * 0.012), rotY + (r() - 0.5) * 0.02, (r() - 0.5) * 0.02)
    s += bw + 0.012 + r() * 0.012
  }
  // Stringers under the boards.
  for (const a of [-W * 0.38, 0, W * 0.38]) {
    const g = mbox(0.09, 0.16, opts.length)
    put(frame, g, at(opts.length / 2, a, opts.deck - 0.11), rotY)
  }
  // Piles in pairs every 2.4 m, with a cap beam across each pair and X-bracing.
  const piles: number[] = []
  for (let p = 0.4; p <= opts.length - 0.2; p += 2.4) piles.push(p)
  piles.push(opts.length - 0.15)
  for (const p of piles) {
    for (const a of [-W / 2 - 0.05, W / 2 + 0.05]) {
      const base = at(p, a, 0)
      const bed = opts.bed(base.x, base.z) - 0.3
      const h = opts.deck - bed + (p > opts.length - 0.3 ? 0.65 : 0.02)
      const g = new THREE.CylinderGeometry(0.1, 0.12, h, 14, 1)
      put(frame, g, at(p, a, bed + h / 2), r() * 6.28, (r() - 0.5) * 0.03, (r() - 0.5) * 0.03)
    }
    const cap = mbox(W + 0.35, 0.14, 0.14)
    put(frame, cap, at(p, 0, opts.deck - 0.26), rotY)
    const bed = Math.max(opts.bed(at(p, 0, 0).x, at(p, 0, 0).z), -2.5)
    const drop = opts.deck - 0.4 - bed
    if (drop > 0.6) {
      const len = Math.hypot(W, drop)
      const brace = mbox(0.06, len, 0.1)
      const ang = Math.atan2(W, drop)
      put(frame, brace, at(p, 0, opts.deck - 0.4 - drop / 2), rotY, 0, ang)
    }
  }
  // A ladder off the end.
  const end = opts.length
  for (const a of [-0.25, 0.25]) put(frame, mbox(0.05, 1.8, 0.07), at(end + 0.06, a, opts.deck - 0.85), rotY)
  for (let k = 0; k < 5; k++) put(frame, mbox(0.5, 0.035, 0.05), at(end + 0.06, 0, opts.deck - 0.2 - k * 0.33), rotY)

  const deckMat = pbr('planks', { repeat: [0.45, 0.45], color: '#e2d2b8' })
  const frameMat = pbr('planks', { repeat: [0.5, 0.5], color: '#8c7a62' })
  const clean = (gs: THREE.BufferGeometry[]) =>
    mergeGeometries(
      gs.map((g) => {
        for (const n of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(n)) g.deleteAttribute(n)
        return g
      }),
    )!
  const group = new THREE.Group()
  const deck = new THREE.Mesh(clean(boards), deckMat)
  const under = new THREE.Mesh(clean(frame), frameMat)
  for (const m of [deck, under]) {
    m.castShadow = true
    m.receiveShadow = true
    group.add(m)
  }
  return { group, end: at(end, 0, opts.deck), at, rotY }
}

// ---------------------------------------------------------------------------
// Koi
// ---------------------------------------------------------------------------

/**
 * Koi in a pond: each a tapered body with a fan of tail, swimming slow loops
 * under the surface, the tail beat travelling down the body. Patterned in the
 * classic colours — orange, white with red, gold, black — per fish.
 */
export function koi(opts: { count?: number; centre: [number, number]; radius: [number, number]; y: number; seed?: number }) {
  const n = opts.count ?? 9
  const r = rng(opts.seed ?? 21)
  const body = new THREE.SphereGeometry(1, 14, 10)
  body.scale(0.11, 0.075, 0.42)
  const tail = new THREE.BufferGeometry()
  tail.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, -0.36, 0.13, 0.02, -0.62, -0.13, 0.02, -0.62, 0, 0, -0.36, 0.13, -0.02, -0.62, -0.13, -0.02, -0.62], 3))
  const fins = new THREE.BufferGeometry()
  fins.setAttribute('position', new THREE.Float32BufferAttribute([0.08, -0.03, 0.12, 0.2, -0.05, 0.0, 0.08, -0.03, 0.0, -0.08, -0.03, 0.12, -0.2, -0.05, 0.0, -0.08, -0.03, 0.0], 3))
  const geo = mergeGeometries([body.toNonIndexed().deleteAttribute('uv') as THREE.BufferGeometry, tail, fins].map((g) => {
    if (g.attributes.normal) g.deleteAttribute('normal')
    return g
  }))!
  geo.computeVertexNormals()
  const phase = new Float32Array(n)
  for (let i = 0; i < n; i++) phase[i] = r() * 6.28
  geo.setAttribute('aPhase', new THREE.InstancedBufferAttribute(phase, 1))
  const uTime = { value: 0 }
  const mat = new THREE.MeshStandardMaterial({ roughness: 0.35, side: THREE.DoubleSide })
  const prev = mat.onBeforeCompile
  mat.onBeforeCompile = (shader, renderer) => {
    prev.call(mat, shader, renderer)
    shader.uniforms.uKoiTime = uTime
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float aPhase;\nuniform float uKoiTime;\nvarying vec3 vKoi;')
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        vKoi = position;
        // The beat starts behind the head and grows towards the tail.
        float back = clamp(-position.z / 0.62, 0.0, 1.0);
        transformed.x += sin(uKoiTime * 5.0 + aPhase - position.z * 7.0) * 0.07 * back * back;`,
      )
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vKoi;')
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        // Patches: the instance colour where noise says so, white elsewhere, paler belly.
        float koiSpot = sin(vKoi.z * 23.0 + vKoi.x * 31.0) * sin(vKoi.z * 11.0 - 2.0) + vKoi.y * 6.0;
        diffuseColor.rgb = mix(vec3(0.95, 0.93, 0.9), diffuseColor.rgb, smoothstep(-0.15, 0.15, koiSpot));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.97), smoothstep(-0.02, -0.06, vKoi.y));`,
      )
  }
  mat.customProgramCacheKey = () => 'koi'
  const mesh = new THREE.InstancedMesh(geo, mat, n)
  const palette = ['#f05a12', '#ff7a1a', '#e8e4dc', '#d8a830', '#c8281c', '#f08a28', '#222222']
  for (let i = 0; i < n; i++) mesh.setColorAt(i, new THREE.Color(palette[Math.floor(r() * palette.length)]))
  mesh.castShadow = false
  mesh.frustumCulled = false
  const fish = Array.from({ length: n }, () => ({ a: r() * 6.28, speed: 0.12 + r() * 0.1, k: 0.5 + r() * 0.45, wob: r() * 6.28, dir: r() < 0.5 ? 1 : -1 }))
  const m4 = new THREE.Matrix4()
  const q = new THREE.Quaternion()
  const p = V()
  const nxt = V()
  const pos = (f: (typeof fish)[number], a: number, t: number, out: THREE.Vector3) =>
    out.set(
      opts.centre[0] + Math.cos(a) * opts.radius[0] * f.k + Math.sin(a * 2 + f.wob) * 0.6,
      opts.y - 0.25 - 0.15 * Math.sin(t * 0.3 + f.wob),
      opts.centre[1] + Math.sin(a) * opts.radius[1] * f.k + Math.cos(a * 3 + f.wob) * 0.4,
    )
  return {
    mesh,
    update(dt: number, t: number) {
      uTime.value = t
      fish.forEach((f, i) => {
        f.a += f.dir * f.speed * dt * (1 + 0.4 * Math.sin(t * 0.5 + f.wob))
        pos(f, f.a, t, p)
        pos(f, f.a + f.dir * 0.05, t, nxt)
        q.setFromRotationMatrix(new THREE.Matrix4().lookAt(nxt, p, V(0, 1, 0)))
        m4.compose(p, q, V(1, 1, 1).multiplyScalar(0.9 + (i % 3) * 0.2))
        mesh.setMatrixAt(i, m4)
      })
      mesh.instanceMatrix.needsUpdate = true
    },
  }
}
