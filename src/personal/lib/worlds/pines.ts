import * as THREE from 'three'
import type { WorldDef, WorldInstance } from './engine'
import type { Env, Mood } from './mood'
import { radialGround, scatter, terrainMaterial, type Placement } from './assets'
import { forest, snowy, type TreeAt } from './foliage'
import { logCabin } from './buildings'
import { campfire, smokeColumn, snowfall } from './effects'
import { aurora } from './aurora'
import { fbm, noise2, rng } from './util'

/**
 * Snow Pines: a clearing in a winter forest.
 *
 * A fire burns in a ring of stones with two logs drawn up to it; behind, a
 * log cabin with its lamps lit and smoke going straight up from the chimney
 * until the breeze takes it. Spruce and pine stand thick all round, loaded
 * with snow, thinning to a ragged line against the mountains. It snows. After
 * dark the fire throws its light across the clearing and the aurora comes out.
 */

const MOODS: Mood[] = [
  {
    name: 'blue hour',
    skyTop: '#1d3357', skyLow: '#9fb6cf', sunGlow: '#e8d2c4',
    fog: '#b4c3d4', fogNear: 30, fogFar: 520,
    sunAz: 128, sunEl: 8, sunColor: '#e6c9b4', sunInt: 1.6,
    hemiSky: '#9bb4d4', hemiGround: '#5b6a7d', hemiInt: 1.0,
    stars: 0.22, exposure: 1.02, bloom: 0.3, wind: 0.4, cloud: 0.45,
  },
  {
    name: 'bright day',
    skyTop: '#2b74c2', skyLow: '#d6e7f4', sunGlow: '#fff6e2',
    fog: '#d6e3ef', fogNear: 70, fogFar: 950,
    sunAz: 38, sunEl: 26, sunColor: '#fff3e0', sunInt: 2.6,
    hemiSky: '#cfe2f4', hemiGround: '#9aa6b4', hemiInt: 0.95,
    stars: 0, exposure: 0.92, bloom: 0.11, wind: 1, cloud: 0.3,
  },
  {
    name: 'alpenglow',
    skyTop: '#2a2a52', skyLow: '#f0a08a', sunGlow: '#ffc39a',
    fog: '#bfa2a8', fogNear: 50, fogFar: 700,
    sunAz: 206, sunEl: 6, sunColor: '#ffab84', sunInt: 2.4,
    hemiSky: '#8d8fb8', hemiGround: '#5d5566', hemiInt: 0.75,
    stars: 0.35, exposure: 0.96, bloom: 0.4, wind: 0.5, cloud: 0.4,
  },
  {
    name: 'starlight',
    skyTop: '#040914', skyLow: '#0e1b33', sunGlow: '#d6e2ff',
    fog: '#0d1727', fogNear: 30, fogFar: 480,
    sunAz: 235, sunEl: 34, sunColor: '#aebbe6', sunInt: 0.7,
    hemiSky: '#2a3a5e', hemiGround: '#141c2a', hemiInt: 0.45,
    stars: 1, exposure: 1.25, bloom: 0.66, wind: 0.3, cloud: 0.15,
  },
]

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

/** The lie of the land: a shallow clearing, wooded hills, mountains. */
export function pinesGround(x: number, z: number) {
  const r = Math.hypot(x, z + 10)
  const drifts = fbm(x * 0.05 + 2, z * 0.05 - 1, 4) * 0.7 + fbm(x * 0.17, z * 0.17, 2) * 0.12
  const bowl = -0.5 * (1 - smooth(6, 24, r))
  const hills = smooth(45, 260, r) * (12 + 55 * (fbm(x * 0.006 + 4, z * 0.006 - 9, 4) * 0.5 + 0.5))
  const crest = 1 - Math.abs(fbm(x * 0.0032 + 1, z * 0.0032 + 5, 5))
  const mount = smooth(280, 620, r) * (90 + 300 * Math.pow(crest, 1.7))
  return drifts + bowl + hills + mount
}

const CABIN = { x: -10, z: -13, rot: 0.55 }
const FIRE = new THREE.Vector3(0, 0, 0)
const EYE = new THREE.Vector2(7, 22)

export const PINES: WorldDef = {
  id: 'pines',
  name: 'Snow Pines',
  blurb: 'A clearing in a winter forest: a fire going, a cabin with its lamps lit, snow coming down, aurora once the stars are out.',
  tapHint: 'tap the snow to plant a young spruce',
  moods: MOODS,
  shadowSpan: 34,
  wind: [60, 0.3],
  clouds: { cover: 0.35, density: 0.8 },
  air: { halfHeight: 40, scatter: 0.9, density: 0.7 },
  sound: { wind: 0.7, leaves: 0.25, fire: [0, 0.5, 0], owl: 0.5, crows: 0.3 },
  skyline: (u) => {
    // A ragged tree line with a ridge behind it.
    const trees = Math.abs(((u * 26) % 1) - 0.5) * 0.5
    return 0.1 + trees + Math.max(0, Math.sin(u * 4.3 + 0.7) * 0.3)
  },
  portals: [
    { to: 'arctic', at: [-12, pinesGround(-12, 6) + 2.0, 6], rotY: 22, scale: 1.6 },
    { to: 'lake', at: [12, pinesGround(12, 6) + 2.0, 6], rotY: -22, scale: 1.6 },
  ],
  camera: { az: 18, el: 9, dist: 23, target: [0, 1.8, -2], minDist: 4, maxDist: 120, minEl: 2, maxEl: 60, drift: 0.9 },

  build(renderer): WorldInstance {
    const group = new THREE.Group()
    const r = rng(77)
    const snowAmt = { value: 0.8 }
    const g = pinesGround
    FIRE.y = g(0, 0)

    // ---- ground: snow, worn through to the forest floor round the fire and along the path ----
    const pathX = (z: number) => CABIN.x * Math.min(1, Math.max(0, -z / -CABIN.z)) * 0.85
    const paint = (x: number, z: number, y: number): [number, number, number, number] => {
      const rr = Math.hypot(x, z)
      const melt = 1 - smooth(1.4, 2.6, rr)
      // The trodden path from the cabin door to the fire.
      const onPath = z < 1 && z > CABIN.z + 2 ? 1 - smooth(0.4, 1.1, Math.abs(x - pathX(z))) : 0
      // Under the thickest trees the snow lies thinner.
      const under = smooth(26, 50, Math.hypot(x, z + 10)) * smooth(0.55, 0.75, noise2(x * 0.08, z * 0.08)) * 0.6
      const soil = Math.max(melt, onPath * 0.55, under)
      const rock = smooth(0.72, 0.86, noise2(x * 0.025 + 3, z * 0.025)) * smooth(40, 100, Math.hypot(x, z + 10))
      const canopy = smooth(30, 80, Math.hypot(x, z + 10)) * (1 - smooth(160, 230, y)) * 0.35
      return [soil, 0, rock, 1 - canopy]
    }
    const ground = new THREE.Mesh(
      radialGround(1100, g, paint, { cz: 6, segs: 288 }),
      terrainMaterial({
        base: 'snow', baseScale: 3.5,
        soil: 'forest', soilScale: 2.4,
        rock: 'snowrock', rockScale: 8, rockSlope: [0.8, 0.62],
        tints: { base: new THREE.Color(1.3, 1.33, 1.4), soil: '#8f8578', rock: '#c8ccd4' },
      }),
    )
    ground.receiveShadow = true
    ground.castShadow = true
    group.add(ground)

    // ---- the fire, and logs drawn up to it ----
    const fire = campfire(FIRE.clone(), { size: 1, seed: 4 })
    group.add(fire.group, fire.smoke.mesh)
    const benchAt = (a: number, d: number): Placement => {
      const x = Math.cos(a) * d
      const z = Math.sin(a) * d
      return { x, y: g(x, z) + 0.12, z, rot: -a + Math.PI / 2, scale: 0.85 }
    }
    void scatter(group, 'deadtrunk', [benchAt(0.4, 2.7), benchAt(2.5, 2.8)], { adjust: (m) => snowy(m, snowAmt) })
    void scatter(group, 'stump', [{ x: -2.4, y: g(-2.4, -2.2), z: -2.2, rot: 1, scale: 0.55 }], { adjust: (m) => snowy(m, snowAmt) })

    // ---- the cabin ----
    const cabin = logCabin({ snow: true, seed: 5 })
    cabin.group.position.set(CABIN.x, g(CABIN.x, CABIN.z) - 0.1, CABIN.z)
    cabin.group.rotation.y = CABIN.rot
    group.add(cabin.group)
    cabin.group.updateMatrixWorld(true)
    const chimney = cabin.chimney.clone().applyMatrix4(cabin.group.matrixWorld)
    const chimneySmoke = smokeColumn({ at: chimney, count: 34, life: 12, rise: 10, size: [0.4, 4.5], color: '#d4d0ca', opacity: 0.3 })
    group.add(chimneySmoke.mesh)
    const nearCabin = (x: number, z: number) => Math.hypot(x - CABIN.x, z - CABIN.z) < 9

    // ---- the forest ----
    const spots = (n: number, ok: (x: number, z: number, rr: number) => boolean, rMin: number, rMax: number, scale: [number, number]) => {
      const out: TreeAt[] = []
      for (let i = 0; out.length < n && i < n * 30; i++) {
        const a = r() * Math.PI * 2
        const rr = rMin + Math.sqrt(r()) * (rMax - rMin)
        const x = Math.cos(a) * rr
        const z = Math.sin(a) * rr - 10
        if (!ok(x, z, rr) || nearCabin(x, z)) continue
        // Keep the view from the clearing open towards the cabin and the hills.
        if (Math.hypot(x, z) < 19) continue
        if (Math.hypot(x - EYE.x, z - EYE.y) < 8) continue
        const y = g(x, z)
        if (y > 230) continue
        out.push({ x, y: y - 0.2, z, scale: scale[0] + r() * (scale[1] - scale[0]), rot: r() * 6.28 })
      }
      return out
    }
    const near = (_x: number, z: number) => z < 30
    group.add(
      forest('spruce', spots(260, near, 18, 75, [0.85, 1.35]), { variants: 4, seed: 3, snow: snowAmt }),
      forest('pine', spots(90, near, 22, 80, [0.9, 1.3]), { variants: 3, seed: 8, snow: snowAmt }),
      forest('spruce', spots(1600, () => true, 75, 420, [1.0, 1.7]), { variants: 3, seed: 13, snow: snowAmt, lite: true, shadows: false }),
      forest('pine', spots(700, () => true, 80, 420, [1.0, 1.6]), { variants: 3, seed: 17, snow: snowAmt, lite: true, shadows: false }),
    )
    // Young firs at the clearing's edge, boulders under snow.
    const sap: TreeAt[] = []
    for (let i = 0; i < 40; i++) {
      const a = r() * 6.28
      const d = 11 + r() * 12
      const x = Math.cos(a) * d
      const z = Math.sin(a) * d
      if (nearCabin(x, z) || Math.hypot(x - EYE.x, z - EYE.y) < 7) continue
      sap.push({ x, y: g(x, z) - 0.05, z, rot: r() * 6.28, scale: 0.22 + r() * 0.25 })
    }
    group.add(forest('spruce', sap, { variants: 3, seed: 23, snow: snowAmt }))
    const rocks: Placement[] = []
    for (let i = 0; i < 26; i++) {
      const a = r() * 6.28
      const d = 14 + r() * 50
      const x = Math.cos(a) * d
      const z = Math.sin(a) * d - 6
      if (nearCabin(x, z) || Math.hypot(x - EYE.x, z - EYE.y) < 16 || Math.abs(Math.abs(x) - 12) < 5) continue
      const s = 0.5 + r() * 1.1
      rocks.push({ x, y: g(x, z) - 0.35 * s, z, rot: r() * 6.28, scale: s, tilt: [(r() - 0.5) * 0.3, (r() - 0.5) * 0.3] })
    }
    void scatter(group, 'rockmoss2', rocks, { adjust: (m) => snowy(m, snowAmt) })

    // ---- weather and sky ----
    const snow = snowfall({ count: 9000, box: 60, size: 0.05 })
    group.add(snow.points)
    const lights = aurora({ radius: 700, y: 230 })
    group.add(lights.mesh)

    // ---- planted spruces ----
    const planted: THREE.Group[] = []
    const vp = new THREE.Vector2()
    let night = 0

    return {
      group,
      taps: [ground],
      update(_dt, t) {
        const h = renderer.getDrawingBufferSize(vp).y
        fire.update(t, h)
        chimneySmoke.update(t)
        snow.update(t, h)
        lights.uniforms.uTime.value = t
      },
      apply(env: Env) {
        night = env.mood.stars
        fire.setNight(night)
        cabin.setNight(Math.max(night, 0.35 * (1 - THREE.MathUtils.smoothstep(env.mood.sunEl, 4, 20))))
        fire.smoke.light(env.sunDir, env.sunColor, env.skyLow, night)
        chimneySmoke.light(env.sunDir, env.sunColor, env.skyLow, night)
        lights.uniforms.uOpacity.value = Math.max(0, night - 0.4) * 1.4
        snow.u.uOpacity.value = 0.65 + 0.3 * (1 - night)
        snow.u.uColor.value.set('#ffffff').lerp(env.skyLow, 0.2 + night * 0.4)
      },
      tap(point: THREE.Vector3) {
        if (Math.hypot(point.x, point.z) < 3) return
        const tree = forest('spruce', [{ x: point.x, y: point.y - 0.1, z: point.z, scale: 0.35 + r() * 0.3, rot: r() * 6.28 }], { variants: 1, seed: 40 + planted.length, snow: snowAmt })
        group.add(tree)
        planted.push(tree)
        if (planted.length > 24) {
          const old = planted.shift()!
          group.remove(old)
          old.traverse((o) => {
            const m = o as THREE.Mesh
            if (m.isMesh) m.geometry.dispose()
          })
        }
      },
      dispose() {
        snow.points.geometry.dispose()
      },
    }
  },
}
