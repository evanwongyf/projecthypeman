import * as THREE from 'three'
import type { WorldDef, WorldInstance } from './engine'
import type { Env, Mood } from './mood'
import { Water } from './water'
import { aurora } from './aurora'
import { glowTexture, rng, roughen, vary } from './util'
import { bumpyNormal, noiseRoughness, tile } from './textures'

const MOODS: Mood[] = [
  {
    name: 'long dawn',
    skyTop: '#2b4a74', skyLow: '#e3b9a4', sunGlow: '#ffd3ac',
    fog: '#b9bfc6', fogNear: 40, fogFar: 260,
    sunAz: 178, sunEl: 4, sunColor: '#ffc39a', sunInt: 1.7,
    hemiSky: '#9db7d4', hemiGround: '#5d6a78', hemiInt: 0.95,
    stars: 0.25, exposure: 1.0, bloom: 0.38,
  },
  {
    name: 'pale noon',
    skyTop: '#3f7fb8', skyLow: '#d4e6ef', sunGlow: '#fdf2e0',
    fog: '#d3e0e8', fogNear: 60, fogFar: 340,
    sunAz: 40, sunEl: 22, sunColor: '#f6f0e4', sunInt: 2.3,
    hemiSky: '#cde2f0', hemiGround: '#8fa0ad', hemiInt: 1.1,
    stars: 0, exposure: 0.88, bloom: 0.13,
  },
  {
    name: 'ice blue hour',
    skyTop: '#182c4e', skyLow: '#6e8cab', sunGlow: '#c8d8f0',
    fog: '#7b8fa6', fogNear: 32, fogFar: 230,
    sunAz: 212, sunEl: 2, sunColor: '#9fb6d8', sunInt: 1.1,
    hemiSky: '#6d87a8', hemiGround: '#3d4a59', hemiInt: 0.6,
    stars: 0.55, exposure: 1.04, bloom: 0.5,
  },
  {
    name: 'polar night',
    skyTop: '#03060f', skyLow: '#0b1626', sunGlow: '#cfdcff',
    fog: '#091120', fogNear: 22, fogFar: 170,
    sunAz: 300, sunEl: 36, sunColor: '#9fb0dc', sunInt: 0.5,
    hemiSky: '#1d2a44', hemiGround: '#080c13', hemiInt: 0.3,
    stars: 1, exposure: 1.1, bloom: 0.66,
  },
]

export const ARCTIC: WorldDef = {
  id: 'arctic',
  name: 'Drift Ice',
  blurb: 'Black water, floes turning in it, bergs on the horizon and the lights out most of the year.',
  tapHint: 'tap the water to break out a new floe',
  moods: MOODS,
  shadowSpan: 34,
  camera: { az: 14, el: 7, dist: 30, target: [0, 1.5, 0], minDist: 4, maxDist: 110, minEl: 1.2, maxEl: 60, drift: 0.85 },
  skyline: (u) => {
    // Bergs: a few sharp ones, otherwise a low, flat horizon.
    const berg = Math.max(0, Math.sin(u * 9.1) * 0.55 - 0.18) + Math.max(0, Math.sin(u * 23 + 2) * 0.3 - 0.12)
    return Math.min(1, 0.07 + berg)
  },
  portals: [
    { to: 'pines', at: [-10, 1.9, 8], rotY: 24, scale: 1.5 },
    { to: 'singapore', at: [10, 1.9, 8], rotY: -24, scale: 1.5 },
  ],

  build(): WorldInstance {
    const group = new THREE.Group()
    const r = rng(90210)

    const water = new Water(420, 220, '#060e16')
    group.add(water.mesh)

    // ---- floes: flat irregular slabs that turn in the current ----
    // Sea ice: a pitted crust, polished in patches where meltwater has refrozen.
    const iceNormal = bumpyNormal('ice', { scale: 15, strength: 30, octaves: 5 })
    const iceRough = noiseRoughness('ice', 0.5, 0.74, { scale: 8 })
    tile(2.4, iceNormal, iceRough)
    const iceMat = new THREE.MeshStandardMaterial({
      color: '#cfdde8',
      normalMap: iceNormal,
      normalScale: new THREE.Vector2(0.3, 0.3),
      roughnessMap: iceRough,
      metalness: 0.04,
      emissive: new THREE.Color('#1b2a3c'),
      emissiveIntensity: 0,
    })
    const MAX_FLOES = 220
    const floeGeo = roughen(new THREE.CylinderGeometry(1, 0.86, 0.34, 26, 3), 0.6, 0.22, 11)
    const floes = new THREE.InstancedMesh(floeGeo, iceMat, MAX_FLOES)
    floes.castShadow = true
    floes.receiveShadow = true
    floes.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
    group.add(floes)

    const state: { x: number; z: number; s: number; spin: number; rot: number; phase: number; grown: number }[] = []
    const m4 = new THREE.Matrix4()
    const q = new THREE.Quaternion()
    const hide = new THREE.Matrix4().makeScale(0, 0, 0)
    const iceBase = new THREE.Color('#cfdde8')

    function addFloe(x: number, z: number, grown: number) {
      if (state.length >= MAX_FLOES) return
      state.push({ x, z, s: 1.2 + Math.pow(r(), 1.6) * 5.5, spin: (r() - 0.5) * 0.09, rot: r() * 6.28, phase: r() * 6.28, grown })
      floes.setColorAt(state.length - 1, vary(iceBase, r, 0.02, 0.07))
      if (floes.instanceColor) floes.instanceColor.needsUpdate = true
    }
    for (let i = 0; i < MAX_FLOES; i++) floes.setMatrixAt(i, hide)
    for (let i = 0; i < 150; i++) {
      const a = r() * 6.28
      const d = 7 + Math.pow(r(), 0.7) * 95
      addFloe(Math.sin(a) * d, Math.cos(a) * d, 1)
    }

    // ---- bergs ----
    const bergNormal = bumpyNormal('berg', { scale: 17, strength: 34, octaves: 5 })
    bergNormal.repeat.set(5, 3)
    const bergMat = new THREE.MeshStandardMaterial({
      color: '#dce9f2',
      normalMap: bergNormal,
      normalScale: new THREE.Vector2(0.3, 0.3),
      roughness: 0.46,
      metalness: 0.05,
    })
    for (let i = 0; i < 16; i++) {
      const a = r() * 6.28
      const d = 58 + r() * 110
      const h = 6 + Math.pow(r(), 1.5) * 26
      // Tabular, not conical: an iceberg is a broken-off slab, so the top is
      // broad and flat-ish and the sides are cliffs, with the noise only
      // chipping at them.
      const w = h * (0.7 + r() * 0.8)
      const berg = new THREE.Mesh(
        roughen(new THREE.CylinderGeometry(w * (0.55 + r() * 0.3), w, h, 7 + Math.floor(r() * 4), 3), 0.1, h * 0.14, i + 5),
        bergMat,
      )
      berg.position.set(Math.sin(a) * d, h * 0.4 - 1.6, Math.cos(a) * d)
      berg.rotation.set((r() - 0.5) * 0.2, r() * 6.28, (r() - 0.5) * 0.2)
      berg.castShadow = true
      group.add(berg)
    }

    // ---- the ice shelf, far off ----
    const shelf = new THREE.Mesh(
      new THREE.CylinderGeometry(215, 218, 16, 96, 1, true),
      new THREE.MeshStandardMaterial({ color: '#cbd9e4', roughness: 0.8, side: THREE.BackSide }),
    )
    shelf.position.y = 5
    group.add(shelf)

    // ---- snow and sea smoke ----
    const snowN = 1400
    const snowPos = new Float32Array(snowN * 3)
    const snowSeed = new Float32Array(snowN * 2)
    for (let i = 0; i < snowN; i++) {
      snowPos[i * 3] = (r() - 0.5) * 120
      snowPos[i * 3 + 1] = r() * 32
      snowPos[i * 3 + 2] = (r() - 0.5) * 120
      snowSeed[i * 2] = 0.5 + r() * 1.2
      snowSeed[i * 2 + 1] = r() * 6.28
    }
    const snowGeo = new THREE.BufferGeometry()
    snowGeo.setAttribute('position', new THREE.BufferAttribute(snowPos, 3))
    const snowMat = new THREE.PointsMaterial({
      map: glowTexture('rgba(255,255,255,0.9)', 'rgba(255,255,255,0.3)'),
      size: 0.24,
      transparent: true,
      opacity: 0.7,
      depthWrite: false,
    })
    group.add(new THREE.Points(snowGeo, snowMat))

    const smokeTex = glowTexture('rgba(255,255,255,0.45)', 'rgba(255,255,255,0.14)')
    const smoke: THREE.Mesh[] = []
    for (let i = 0; i < 4; i++) {
      const sheet = new THREE.Mesh(
        new THREE.PlaneGeometry(130, 130),
        new THREE.MeshBasicMaterial({ map: smokeTex, transparent: true, opacity: 0.07, depthWrite: false, fog: false }),
      )
      sheet.rotation.x = -Math.PI / 2
      sheet.position.set((r() - 0.5) * 40, 0.6 + i * 0.7, (r() - 0.5) * 40)
      smoke.push(sheet)
      group.add(sheet)
    }

    const sky = aurora({ low: '#39ffb0', high: '#4f7bff', y: 68 })
    group.add(sky.mesh)

    const growing: number[] = []
    let night = 0

    function write(i: number, t: number) {
      const f = state[i]
      if (!f) return
      const s = f.s * f.grown
      const y = water.heightAt(f.x, f.z, t) - 0.1
      q.setFromEuler(new THREE.Euler(Math.sin(t * 0.3 + f.phase) * 0.03, f.rot + f.spin * t, Math.cos(t * 0.26 + f.phase) * 0.03))
      m4.compose(new THREE.Vector3(f.x, y, f.z), q, new THREE.Vector3(s, 1 + f.s * 0.08, s))
      floes.setMatrixAt(i, m4)
    }

    return {
      group,
      taps: [water.mesh],
      update(dt, t) {
        water.tick(t)
        sky.uniforms.uTime.value = t

        for (let i = 0; i < state.length; i++) write(i, t)
        floes.instanceMatrix.needsUpdate = true

        if (growing.length) {
          for (let n = growing.length - 1; n >= 0; n--) {
            const f = state[growing[n]]
            f.grown = Math.min(1, f.grown + dt * 0.8)
            if (f.grown >= 1) growing.splice(n, 1)
          }
        }

        const sp = snowGeo.attributes.position as THREE.BufferAttribute
        for (let i = 0; i < snowN; i++) {
          let y = sp.getY(i) - snowSeed[i * 2] * dt * 1.1
          if (y < 0) y += 32
          sp.setXYZ(
            i,
            snowPos[i * 3] + Math.sin(t * 0.4 * snowSeed[i * 2] + snowSeed[i * 2 + 1]) * 2.4,
            y,
            snowPos[i * 3 + 2] + Math.cos(t * 0.33 * snowSeed[i * 2] + snowSeed[i * 2 + 1]) * 2.4,
          )
        }
        sp.needsUpdate = true

        for (let i = 0; i < smoke.length; i++) {
          smoke[i].rotation.z = t * (0.003 + i * 0.002) * (i % 2 ? -1 : 1)
          smoke[i].position.x = Math.sin(t * 0.02 + i) * 16
        }
      },
      apply(env: Env) {
        night = env.mood.stars
        water.apply(env)
        sky.uniforms.uOpacity.value = Math.max(0, night - 0.2) * 0.95
        iceMat.color.copy(new THREE.Color('#cfdde8')).lerp(env.skyLow, 0.2)
        iceMat.emissive.copy(env.skyLow)
        iceMat.emissiveIntensity = night * 0.45
        bergMat.color.copy(new THREE.Color('#dce9f2')).lerp(env.skyLow, 0.24)
        snowMat.opacity = 0.35 + 0.35 * (1 - night)
        for (const s of smoke) (s.material as THREE.MeshBasicMaterial).color.copy(env.fog).lerp(new THREE.Color('#ffffff'), 0.25)
      },
      tap(point: THREE.Vector3) {
        water.ripple(point.x, point.z, 1.1)
        addFloe(point.x, point.z, 0.05)
        growing.push(state.length - 1)
      },
      dispose() {
        water.dispose()
        smokeTex.dispose()
        ;(sky.mesh.material as THREE.Material).dispose()
      },
    }
  },
}
