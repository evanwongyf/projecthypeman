import * as THREE from 'three'
import type { WorldDef, WorldInstance } from './engine'
import type { Env, Mood } from './mood'
import { Water } from './water'
import { radialGround, scatter, terrainMaterial, type Placement } from './assets'
import { snowy, translucent } from './foliage'
import { logCabin } from './buildings'
import { flock, rowboat } from './life'
import { smokeColumn, snowfall } from './effects'
import { aurora } from './aurora'
import { fbm, noise2, rng } from './util'
import { windDirection } from './wind'

/**
 * Drift Ice: the edge of the land at the top of the world.
 *
 * You stand on a snowbound rocky shore by a red hut, its stove going, a
 * dinghy turned over for the winter. Out on the black water floes turn and
 * nudge each other in the swell, drifting with the wind; bergs stand on the
 * horizon, glowing blue where the light comes through them. Gulls wheel
 * overhead by day; at night the aurora hangs over everything.
 */

const MOODS: Mood[] = [
  {
    name: 'long dawn',
    skyTop: '#2b4a74', skyLow: '#e3b9a4', sunGlow: '#ffd3ac',
    fog: '#b9bfc6', fogNear: 40, fogFar: 700,
    sunAz: 178, sunEl: 4, sunColor: '#ffc39a', sunInt: 1.9,
    hemiSky: '#9db7d4', hemiGround: '#5d6a78', hemiInt: 0.95,
    stars: 0.25, exposure: 1.0, bloom: 0.38, wind: 0.5, cloud: 0.35,
  },
  {
    name: 'pale noon',
    skyTop: '#3f7fb8', skyLow: '#d4e6ef', sunGlow: '#fdf2e0',
    fog: '#d3e0e8', fogNear: 70, fogFar: 1100,
    sunAz: 40, sunEl: 20, sunColor: '#f6f0e4', sunInt: 2.5,
    hemiSky: '#cde2f0', hemiGround: '#8fa0ad', hemiInt: 1.1,
    stars: 0, exposure: 0.9, bloom: 0.13, wind: 1, cloud: 0.22,
  },
  {
    name: 'ice blue hour',
    skyTop: '#182c4e', skyLow: '#6e8cab', sunGlow: '#c8d8f0',
    fog: '#7b8fa6', fogNear: 40, fogFar: 650,
    sunAz: 212, sunEl: 2, sunColor: '#9fb6d8', sunInt: 1.2,
    hemiSky: '#6d87a8', hemiGround: '#3d4a59', hemiInt: 0.6,
    stars: 0.55, exposure: 1.04, bloom: 0.5, wind: 0.6, cloud: 0.3,
  },
  {
    name: 'polar night',
    skyTop: '#03060f', skyLow: '#0b1626', sunGlow: '#cfdcff',
    fog: '#091120', fogNear: 30, fogFar: 520,
    sunAz: 300, sunEl: 36, sunColor: '#9fb0dc', sunInt: 0.5,
    hemiSky: '#1d2a44', hemiGround: '#080c13', hemiInt: 0.3,
    stars: 1, exposure: 1.1, bloom: 0.66, wind: 0.35, cloud: 0.1,
  },
]

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

/** How far inland a point is: negative out at sea. */
const coastD = (x: number, z: number) => z - (12 + fbm(x * 0.025 + 3, 1.7, 3) * 7 + Math.max(0, Math.abs(x) - 60) * 0.25)

export function arcticGround(x: number, z: number) {
  const d = coastD(x, z)
  if (d < 0) return Math.max(-14, 0.3 + d * 0.22) + noise2(x * 0.2, z * 0.2) * 0.3
  const rocky = fbm(x * 0.08, z * 0.08, 3) * 0.8 * smooth(0, 6, d)
  const hills = smooth(15, 120, d) * (10 + 45 * (fbm(x * 0.008 + 2, z * 0.008, 4) * 0.5 + 0.5))
  return 0.3 + Math.min(d, 20) * 0.1 + rocky + hills
}

/** An irregular slab of sea ice, white on top and blue at the broken edges. */
function floeGeometry(r: () => number, size: number) {
  const n = 10 + Math.floor(r() * 6)
  const shape = new THREE.Shape()
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2
    const rad = size * (0.7 + r() * 0.45)
    const x = Math.cos(a) * rad
    const y = Math.sin(a) * rad * (0.7 + r() * 0.3)
    if (i === 0) shape.moveTo(x, y)
    else shape.lineTo(x, y)
  }
  shape.closePath()
  const thick = 0.35 + r() * 0.3
  const g = new THREE.ExtrudeGeometry(shape, { depth: thick, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.12, bevelSegments: 2, curveSegments: 1 })
  g.rotateX(-Math.PI / 2)
  // Most of a floe rides under the surface.
  g.translate(0, -thick * 0.75, 0)
  g.computeVertexNormals()
  const pos = g.attributes.position as THREE.BufferAttribute
  const nrm = g.attributes.normal as THREE.BufferAttribute
  const col = new Float32Array(pos.count * 3)
  for (let i = 0; i < pos.count; i++) {
    // Lumps of snow on top; the sides glassy blue-green.
    if (nrm.getY(i) > 0.6) pos.setY(i, pos.getY(i) + noise2(pos.getX(i) * 1.3, pos.getZ(i) * 1.3) * 0.08)
    const top = THREE.MathUtils.smoothstep(nrm.getY(i), 0.2, 0.8)
    col[i * 3] = 0.55 + top * 0.42
    col[i * 3 + 1] = 0.78 + top * 0.2
    col[i * 3 + 2] = 0.86 + top * 0.12
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3))
  g.computeVertexNormals()
  return g
}

/** An iceberg: a broken tabular block, flat-topped, with cliffs and a blue core. */
function bergGeometry(r: () => number, w: number, h: number, tabular: boolean) {
  const g = new THREE.IcosahedronGeometry(1, 6)
  const pos = g.attributes.position as THREE.BufferAttribute
  const s1 = r() * 100
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i)
    let y = pos.getY(i)
    let z = pos.getZ(i)
    const n = fbm(x * 2.2 + s1, z * 2.2 + y * 1.7, 5)
    // Tabular: squash, then shear the top flat and the sides steep.
    x *= w * (1 + n * 0.35)
    z *= w * (0.6 + r() * 0.02) * (1 + n * 0.35)
    if (tabular) {
      y = Math.min(y, 0.55 + n * 0.12) * h
      if (y > h * 0.3) y = h * (0.45 + n * 0.08) + (y - h * 0.45) * 0.15
    } else {
      // Weathered: a dome or a leaning pinnacle, carved by the sea.
      const lean = Math.max(0, y) * 0.35
      x += lean * w * 0.4
      y = (y > 0 ? Math.pow(y, 0.8) * (1 + n * 0.6) : y * 0.5) * h
    }
    // Fluting: vertical grooves down the cliffs.
    const ang = Math.atan2(z, x)
    const flute = Math.sin(ang * 26 + s1) * 0.03 * w
    x += Math.cos(ang) * flute
    z += Math.sin(ang) * flute
    pos.setXYZ(i, x, y, z)
  }
  g.computeVertexNormals()
  const nrm = g.attributes.normal as THREE.BufferAttribute
  const col = new Float32Array(pos.count * 3)
  for (let i = 0; i < pos.count; i++) {
    const top = THREE.MathUtils.smoothstep(nrm.getY(i), 0.3, 0.85)
    const band = 0.5 + 0.5 * Math.sin(pos.getY(i) * 0.9 + noise2(pos.getX(i) * 0.1, pos.getZ(i) * 0.1) * 3)
    const blue = (1 - top) * (0.35 + band * 0.35)
    col[i * 3] = 0.97 - blue * 0.55
    col[i * 3 + 1] = 0.99 - blue * 0.25
    col[i * 3 + 2] = 1.0
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3))
  return g
}

const MAX_FLOES = 90
const HUT = { x: -9.5, z: 21.5, rot: -0.2 }

export const ARCTIC: WorldDef = {
  id: 'arctic',
  name: 'Drift Ice',
  blurb: 'A red hut on a frozen shore, floes turning on black water, bergs on the horizon and the lights out most of the year.',
  tapHint: 'tap the water to break out a new floe',
  moods: MOODS,
  shadowSpan: 38,
  wind: [250, 0.45],
  clouds: { cover: 0.25, density: 0.7, scale: 1.3 },
  air: { halfHeight: 50, scatter: 1.1, density: 0.6 },
  sound: { wind: 0.85, water: 'surf', waterLevel: 0.45, ice: 0.7 },
  camera: { az: 4, el: 7, dist: 30, target: [0, 1.5, 2], minDist: 4, maxDist: 140, minEl: 1.2, maxEl: 60, drift: 0.85 },
  skyline: (u) => {
    // Bergs: a few sharp ones, otherwise a low, flat horizon.
    const berg = Math.max(0, Math.sin(u * 9.1) * 0.55 - 0.18) + Math.max(0, Math.sin(u * 23 + 2) * 0.3 - 0.12)
    return Math.min(1, 0.07 + berg)
  },
  portals: [
    { to: 'pines', at: [-10, 1.9, 6], rotY: 24, scale: 1.5 },
    { to: 'heartland', at: [10, 1.9, 6], rotY: -24, scale: 1.5 },
  ],

  build(renderer): WorldInstance {
    const group = new THREE.Group()
    const r = rng(4242)
    const snowAmt = { value: 0.9 }
    const g = arcticGround

    const water = new Water({ radius: 700, kind: 'sea', deep: '#071820', shallow: '#2a6a74', murk: 0.8, foam: 0.5, reach: 120 })
    group.add(water.mesh)

    // ---- the shore ----
    const paint = (x: number, z: number, y: number): [number, number, number] => {
      const d = coastD(x, z)
      // Bare, wet rock at the tideline; scree where it is too steep for snow.
      const tide = 1 - smooth(-0.5, 1.2, y)
      const outcrop = smooth(0.62, 0.8, noise2(x * 0.06 + 1, z * 0.06)) * smooth(2, 8, d)
      return [0, 0, Math.max(tide, outcrop)]
    }
    const ground = new THREE.Mesh(
      radialGround(900, g, paint, { cz: 26, segs: 256 }),
      terrainMaterial({
        base: 'snow', baseScale: 3.5,
        rock: 'snowrock', rockScale: 5, rockSlope: [0.82, 0.6],
        wet: 0,
        tints: { base: new THREE.Color(1.25, 1.28, 1.36), rock: '#9da3ab' },
      }),
    )
    ground.receiveShadow = true
    ground.castShadow = true
    group.add(ground)
    // Shoreline boulders, and a scanned stretch of rocky coast at each side.
    const boulders: Placement[] = []
    for (let i = 0; boulders.length < 40 && i < 600; i++) {
      const x = (r() - 0.5) * 140
      const z = 4 + r() * 30
      const y = g(x, z)
      if (y < -1.2 || y > 1.4) continue
      if (Math.hypot(x - 2, z - 32) < 12 || Math.hypot(x - HUT.x, z - HUT.z) < 7) continue
      const s = 0.4 + r() * 1.2
      boulders.push({ x, y: y - 0.3 * s, z, rot: r() * 6.28, scale: s, tilt: [(r() - 0.5) * 0.4, (r() - 0.5) * 0.4] })
    }
    void scatter(group, 'boulder', boulders.filter((_, i) => i % 2 === 0), { adjust: (m) => snowy(m, snowAmt), tint: '#b8bcc2' })
    void scatter(group, 'nboulder2', boulders.filter((_, i) => i % 2 === 1).map((b) => ({ ...b, scale: (b.scale ?? 1) * 0.8 })), { adjust: (m) => snowy(m, snowAmt), tint: '#9fa4aa' })
    void scatter(group, 'coastrocks', [
      { x: -62, y: g(-62, 14) - 1.4, z: 14, rot: 0.3, scale: 0.7 },
      { x: 70, y: g(70, 18) - 1.4, z: 18, rot: 2.9, scale: 0.65 },
    ], { whole: true, adjust: (m) => snowy(m, snowAmt), tint: '#a9adb3' })

    // ---- the hut, its stove smoke, the boat laid up for winter ----
    const hut = logCabin({ snow: true, seed: 8, paint: '#8e2f25' })
    hut.group.position.set(HUT.x, g(HUT.x, HUT.z) - 0.05, HUT.z)
    hut.group.rotation.y = HUT.rot + Math.PI
    group.add(hut.group)
    hut.group.updateMatrixWorld(true)
    const stove = smokeColumn({ at: hut.chimney.clone().applyMatrix4(hut.group.matrixWorld), count: 30, life: 9, rise: 6, size: [0.4, 4], color: '#d6d4d0', opacity: 0.3 })
    group.add(stove.mesh)
    const dinghy = rowboat({ paint: '#d8d2c4', length: 3.6, beam: 1.2 })
    dinghy.traverse((o) => {
      const m = (o as THREE.Mesh).material as THREE.MeshStandardMaterial | undefined
      if (m && (o as THREE.Mesh).isMesh) snowy(m, snowAmt)
    })
    dinghy.position.set(-3, g(-3, 17) + 0.32, 17)
    dinghy.rotation.set(Math.PI, 0.6, 0.08)
    group.add(dinghy)
    // Mooring posts out into the shallows.
    const postMat = new THREE.MeshStandardMaterial({ color: '#4a3e34', roughness: 0.9 })
    snowy(postMat, snowAmt)
    for (const [x, z] of [[-3, 10], [-1.2, 6.5], [0.8, 3]] as const) {
      const bed = g(x, z)
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 2.2 - bed, 10), postMat)
      p.position.set(x, bed + (2.2 - bed) / 2 - 0.4, z)
      p.rotation.z = (r() - 0.5) * 0.15
      p.castShadow = true
      group.add(p)
    }

    // ---- icebergs on the horizon, and a few growlers closer in ----
    const bergMat = translucent(
      new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.32, clearcoat: 0.5, clearcoatRoughness: 0.4, envMapIntensity: 1.2 }),
      0.7,
    )
    const bergs: THREE.Mesh[] = []
    const bergAt = (a: number, d: number, w: number, h: number) => {
      const m = new THREE.Mesh(bergGeometry(r, w, h, r() < 0.55), bergMat)
      m.position.set(Math.sin(a) * d, -h * 0.12, -Math.cos(a) * d)
      m.rotation.y = r() * 6.28
      m.castShadow = true
      m.receiveShadow = true
      m.userData.phase = r() * 6.28
      group.add(m)
      bergs.push(m)
    }
    for (let i = 0; i < 9; i++) bergAt((r() - 0.5) * 2.4, 180 + r() * 320, 14 + r() * 30, 14 + r() * 28)
    for (let i = 0; i < 4; i++) bergAt((r() - 0.5) * 1.6, 45 + r() * 50, 3 + r() * 4, 3 + r() * 3)

    // ---- floes ----
    const iceMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, envMapIntensity: 0.9 })
    const KINDS = 6
    const per = Math.ceil(MAX_FLOES / KINDS)
    const floeMeshes = Array.from({ length: KINDS }, (_, k) => {
      const m = new THREE.InstancedMesh(floeGeometry(r, 1.2 + k * 0.45), iceMat, per)
      m.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
      m.castShadow = true
      m.receiveShadow = true
      m.frustumCulled = false
      group.add(m)
      return m
    })
    type Floe = { x: number; z: number; rot: number; spin: number; s: number; kind: number; slot: number; vx: number; vz: number }
    const floes: Floe[] = []
    const used = new Array(KINDS).fill(0)
    const hidden = new THREE.Matrix4().makeScale(0, 0, 0)
    for (const m of floeMeshes) for (let i = 0; i < per; i++) m.setMatrixAt(i, hidden)
    const addFloe = (x: number, z: number) => {
      const kind = Math.floor(r() * KINDS)
      let slot: number
      if (used[kind] < per) slot = used[kind]++
      else {
        // Reuse the oldest of this kind.
        const old = floes.findIndex((f) => f.kind === kind)
        slot = floes[old].slot
        floes.splice(old, 1)
      }
      floes.push({ x, z, rot: r() * 6.28, spin: (r() - 0.5) * 0.03, s: 0.7 + r() * 0.6, kind, slot, vx: 0, vz: 0 })
    }
    for (let i = 0; i < 60; i++) {
      const x = (r() - 0.5) * 130
      const z = -6 - r() * 120
      if (g(x, z) > -0.8) continue
      addFloe(x, z)
    }

    const gulls = flock({ count: 8, centre: [10, 22, -30], radius: 45, span: 1.3, color: '#eef0f2', seed: 9, glide: 0.8 })
    group.add(gulls.mesh)
    const snow = snowfall({ count: 3000, box: 60, size: 0.045 })
    group.add(snow.points)
    const lights = aurora({ radius: 800, y: 260, low: '#3fffa0', high: '#8a5cff' })
    group.add(lights.mesh)

    const m4 = new THREE.Matrix4()
    const q = new THREE.Quaternion()
    const e = new THREE.Euler()
    const sc = new THREE.Vector3()
    const pv = new THREE.Vector3()
    const vp = new THREE.Vector2()
    let night = 0

    return {
      group,
      taps: [water.mesh],
      update(dt, t) {
        water.tick(t)
        gulls.update(dt, t)
        stove.update(t)
        const h = renderer.getDrawingBufferSize(vp).y
        snow.update(t, h)
        lights.uniforms.uTime.value = t
        // Floes drift downwind, turn slowly, and ride the swell.
        const wd = windDirection()
        for (const f of floes) {
          f.vx += (wd.x * 0.18 - f.vx) * dt * 0.1
          f.vz += (wd.y * 0.18 - f.vz) * dt * 0.1
          f.x += f.vx * dt
          f.z += f.vz * dt
          f.rot += f.spin * dt
          // Grounded floes stop; ones that drift out of sight come back upwind.
          if (g(f.x, f.z) > -0.6) {
            f.x -= f.vx * dt
            f.z -= f.vz * dt
          }
          if (Math.abs(f.x) > 90 || f.z < -150 || f.z > 20) {
            f.x = -wd.x * 70 + (r() - 0.5) * 60
            f.z = -40 - r() * 80
          }
          const hy = water.heightAt(f.x, f.z, t)
          const sx = water.heightAt(f.x + 1, f.z, t) - hy
          const sz = water.heightAt(f.x, f.z + 1, t) - hy
          e.set(sz * 0.9, f.rot, -sx * 0.9, 'YXZ')
          q.setFromEuler(e)
          m4.compose(pv.set(f.x, hy, f.z), q, sc.setScalar(f.s))
          floeMeshes[f.kind].setMatrixAt(f.slot, m4)
        }
        for (const m of floeMeshes) m.instanceMatrix.needsUpdate = true
        for (const b of bergs) b.position.y += Math.sin(t * 0.2 + b.userData.phase) * 0.002
      },
      apply(env: Env) {
        water.apply(env)
        night = env.mood.stars
        hut.setNight(Math.max(night, 0.4 * (1 - THREE.MathUtils.smoothstep(env.mood.sunEl, 2, 16))))
        stove.light(env.sunDir, env.sunColor, env.skyLow, night)
        gulls.mesh.visible = night < 0.5
        lights.uniforms.uOpacity.value = Math.max(0, night - 0.3) * 1.5
        snow.u.uColor.value.set('#ffffff').lerp(env.skyLow, 0.2 + night * 0.4)
      },
      tap(point: THREE.Vector3) {
        water.ripple(point.x, point.z, 1.2)
        addFloe(point.x, point.z)
      },
      dispose() {
        water.dispose()
        snow.points.geometry.dispose()
      },
    }
  },
}
