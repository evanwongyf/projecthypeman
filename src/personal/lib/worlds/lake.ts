import * as THREE from 'three'
import type { WorldDef, WorldInstance } from './engine'
import type { Env, Mood } from './mood'
import { Water } from './water'
import { glowTexture, ridge, rng, roughen, vary } from './util'
import { bumpyNormal, surface, tile, woodGrain } from './textures'
import { swayable } from './sway'

const MOODS: Mood[] = [
  {
    name: 'first light',
    skyTop: '#27406b', skyLow: '#f0b48c', sunGlow: '#ffd1a1',
    fog: '#c6b4ac', fogNear: 55, fogFar: 250,
    sunAz: 168, sunEl: 9, sunColor: '#ffc08a', sunInt: 2.0,
    hemiSky: '#7f9ac0', hemiGround: '#3b3730', hemiInt: 0.8,
    stars: 0.16, exposure: 1.0, bloom: 0.36,
  },
  {
    name: 'afternoon',
    skyTop: '#2f6fb5', skyLow: '#cfe4ef', sunGlow: '#fff0d0',
    fog: '#cdd9e0', fogNear: 70, fogFar: 330,
    sunAz: 150, sunEl: 46, sunColor: '#fff4e2', sunInt: 2.7,
    hemiSky: '#bcd6ea', hemiGround: '#4f4a3e', hemiInt: 1.05,
    stars: 0, exposure: 0.95, bloom: 0.12,
  },
  {
    name: 'dusk',
    skyTop: '#1b2742', skyLow: '#e8865a', sunGlow: '#ffb070',
    fog: '#9d8891', fogNear: 45, fogFar: 235,
    sunAz: 205, sunEl: 10, sunColor: '#ff9f63', sunInt: 2.3,
    hemiSky: '#6f7fa8', hemiGround: '#39322c', hemiInt: 0.62,
    stars: 0.32, exposure: 0.95, bloom: 0.47,
  },
  {
    name: 'night',
    skyTop: '#070c1a', skyLow: '#16203a', sunGlow: '#cfd9ff',
    fog: '#101728', fogNear: 28, fogFar: 185,
    sunAz: 232, sunEl: 30, sunColor: '#b9c6ef', sunInt: 0.6,
    hemiSky: '#2b3a5c', hemiGround: '#0b0d14', hemiInt: 0.38,
    stars: 1, exposure: 1.02, bloom: 0.5,
  },
]

export const LAKE: WorldDef = {
  id: 'lake',
  name: 'Still Lake',
  blurb: 'Open water, reeds, a jetty and paper lanterns that drift where you put them.',
  tapHint: 'tap the water to set a lantern adrift',
  moods: MOODS,
  shadowSpan: 26,
  skyline: (u) => 0.12 + Math.max(0, Math.sin(u * 7.4) * 0.5) * 0.7 + Math.max(0, Math.sin(u * 3.1 + 1) * 0.35),
  portals: [
    { to: 'pines', at: [-11, 1.9, -5], rotY: 22, scale: 1.5 },
    { to: 'garden', at: [11, 1.9, -5], rotY: -22, scale: 1.5 },
  ],
  camera: { az: 20, el: 6, dist: 22, target: [0, 1.2, 1], minDist: 3.5, maxDist: 95, minEl: 1.2, maxEl: 55, drift: 1.0 },

  build(): WorldInstance {
    const group = new THREE.Group()
    const r = rng(20261212)
    const uTime = { value: 0 }

    const water = new Water(300, 210, '#0d1e28')
    group.add(water.mesh)

    // ---- far hills: a ring of rough cones that the fog turns into layered ridges ----
    // Smooth-shaded and noise-carved: at this distance the fog does most of
    // the work, but a faceted cone still reads as cardboard through it.
    // No colour map: a cone's UVs stretch, and any pattern on them turns into
    // horizontal banding. The shape carries it, with a fine normal map for the
    // scree and a light enough base that the shaded flank is not a black hole.
    const hillNormal = bumpyNormal('hill', { scale: 18, strength: 30 })
    // Uneven repeat: a cone's UVs are stretched around the base, so an equal
    // repeat comes out as horizontal combing.
    hillNormal.repeat.set(46, 16)
    const hillMat = new THREE.MeshStandardMaterial({
      color: '#4a6150',
      normalMap: hillNormal,
      normalScale: new THREE.Vector2(0.45, 0.45),
      roughness: 1,
      metalness: 0,
    })
    for (let i = 0; i < 34; i++) {
      const a = (i / 34) * Math.PI * 2 + r() * 0.14
      const dist = 108 + r() * 46
      const h = 14 + r() * 30
      const geo = ridge(h * (1.3 + r() * 0.9), h, i + 1, 40, 12)
      const m = new THREE.Mesh(geo, hillMat)
      m.position.set(Math.sin(a) * dist, h / 2 - 3.5, Math.cos(a) * dist)
      m.rotation.y = r() * 6.28
      group.add(m)
    }

    // ---- the near bank, behind the jetty ----
    const bankSurf = surface('bank', '#44513a', { dark: '#303c29', light: '#58654a', repeat: 7, bump: 34, scale: 8 })
    const bankMat = new THREE.MeshStandardMaterial({ ...bankSurf, normalScale: new THREE.Vector2(0.4, 0.4), roughness: 1 })
    const bank = new THREE.Mesh(roughen(new THREE.SphereGeometry(22, 64, 32), 0.06, 1.6, 4), bankMat)
    bank.scale.set(1.8, 0.07, 1)
    bank.position.set(-2, -0.55, 46)
    bank.receiveShadow = true
    bank.castShadow = true
    group.add(bank)

    // ---- reeds: one tapered blade, instanced in clumps along the shallows ----
    const blade = new THREE.CylinderGeometry(0.05, 0.018, 1, 3, 2, true)
    blade.translate(0, 0.5, 0)
    const reedMat = swayable(
      new THREE.MeshStandardMaterial({ color: '#8b9455', roughness: 0.85, side: THREE.DoubleSide }),
      uTime,
      0.055,
    )
    const REEDS = 1100
    const reeds = new THREE.InstancedMesh(blade, reedMat, REEDS)
    reeds.castShadow = true
    const m4 = new THREE.Matrix4()
    const q = new THREE.Quaternion()
    const base = new THREE.Color('#8b9455')
    for (let i = 0; i < REEDS; i++) {
      // Clumps: pick a centre, then scatter a handful around it.
      // Clumps live in two arcs off to the sides, so the water ahead stays open.
      const clump = Math.floor(i / 16)
      const side = clump % 2 ? 1 : -1
      const ca = side * (0.9 + ((clump * 0.37) % 1.5))
      const cd = 21 + ((clump * 9.7) % 28)
      const x = Math.sin(ca) * cd + (r() - 0.5) * 4.2
      const z = Math.cos(ca) * cd + (r() - 0.5) * 4.2
      const h = 0.9 + r() * 1.7
      q.setFromEuler(new THREE.Euler((r() - 0.5) * 0.2, r() * 6.28, (r() - 0.5) * 0.2))
      m4.compose(new THREE.Vector3(x, -0.25, z), q, new THREE.Vector3(1, h, 1))
      reeds.setMatrixAt(i, m4)
      reeds.setColorAt(i, vary(base, r, 0.05, 0.13))
    }
    group.add(reeds)

    // ---- lily pads ----
    const padGeo = new THREE.CircleGeometry(0.5, 40, 0, Math.PI * 1.86)
    padGeo.rotateX(-Math.PI / 2)
    const padNormal = bumpyNormal('pad', { scale: 9, strength: 30 })
    tile(1, padNormal)
    const padMat = new THREE.MeshStandardMaterial({
      color: '#51804f',
      normalMap: padNormal,
      roughness: 0.62,
      side: THREE.DoubleSide,
    })
    const pads = new THREE.InstancedMesh(padGeo, padMat, 60)
    const padBase = new THREE.Color('#46704a')
    for (let i = 0; i < 60; i++) {
      const a = r() * 6.28
      const d = 6 + r() * 30
      const x = Math.sin(a) * d
      const z = Math.cos(a) * d
      q.setFromEuler(new THREE.Euler(0, r() * 6.28, 0))
      const s = 0.6 + r() * 0.75
      m4.compose(new THREE.Vector3(x, 0.04, z), q, new THREE.Vector3(s, 1, s))
      pads.setMatrixAt(i, m4)
      pads.setColorAt(i, vary(padBase, r, 0.04, 0.1))
    }
    group.add(pads)

    // ---- the jetty ----
    const jetty = new THREE.Group()
    // Weathered decking: grain along the plank, and enough roughness variation
    // that the boards do not all catch the sun identically.
    const plankMap = woodGrain('jetty', '#8a7152', '#4a3a26')
    plankMap.repeat.set(2, 1)
    const woodMat = new THREE.MeshStandardMaterial({
      map: plankMap,
      normalMap: bumpyNormal('jetty', { scale: 22, strength: 46 }),
      normalScale: new THREE.Vector2(0.7, 0.7),
      roughness: 0.92,
    })
    for (let i = 0; i < 16; i++) {
      const plank = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.09, 0.42), woodMat)
      plank.position.set(0, 0.62, 6 + i * 0.52)
      plank.rotation.y = (r() - 0.5) * 0.015
      plank.castShadow = true
      plank.receiveShadow = true
      jetty.add(plank)
    }
    for (const [x, z] of [[-1.05, 6.4], [1.05, 6.4], [-1.05, 10.5], [1.05, 10.5], [-1.05, 14], [1.05, 14]] as const) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 3.2, 20), woodMat)
      post.position.set(x, -0.55, z)
      post.castShadow = true
      jetty.add(post)
    }
    group.add(jetty)

    // ---- lanterns: a paper shade, a warm core and an additive halo ----
    const lanternShade = new THREE.CylinderGeometry(0.28, 0.24, 0.42, 12, 1, true)
    const glowTex = glowTexture('rgba(255,236,190,0.95)', 'rgba(255,188,96,0.3)')
    type Lantern = { group: THREE.Group; x: number; z: number; phase: number; sprite: THREE.Sprite; core: THREE.Mesh }
    const lanterns: Lantern[] = []
    const lanternRoot = new THREE.Group()
    group.add(lanternRoot)

    function addLantern(x: number, z: number) {
      if (lanterns.length >= 26) {
        const old = lanterns.shift()!
        lanternRoot.remove(old.group)
      }
      const g = new THREE.Group()
      const shade = new THREE.Mesh(
        lanternShade,
        new THREE.MeshStandardMaterial({
          color: '#f6e3bd',
          emissive: new THREE.Color('#ffb55c'),
          emissiveIntensity: 1.4,
          roughness: 0.6,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.95,
        }),
      )
      shade.position.y = 0.26
      const core = new THREE.Mesh(
        new THREE.SphereGeometry(0.1, 10, 8),
        new THREE.MeshBasicMaterial({ color: '#fff0c8' }),
      )
      core.position.y = 0.24
      const raft = new THREE.Mesh(
        new THREE.CylinderGeometry(0.3, 0.3, 0.05, 12),
        new THREE.MeshStandardMaterial({ color: '#8a6b45', roughness: 0.9 }),
      )
      raft.position.y = 0.03
      const sprite = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: glowTex, color: '#ffc477', blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }),
      )
      sprite.scale.setScalar(2.6)
      sprite.position.y = 0.3
      g.add(raft, shade, core, sprite)
      g.position.set(x, 0, z)
      lanternRoot.add(g)
      lanterns.push({ group: g, x, z, phase: r() * 6.28, sprite, core })
    }
    for (const [x, z] of [[-3.1, 1.2], [2.4, -2.6], [-1.4, -5.2], [4.6, 3.1], [0.6, 6.4]] as const) addLantern(x, z)

    // ---- fireflies over the water, awake only after dark ----
    const flyCount = 420
    const flyPos = new Float32Array(flyCount * 3)
    const flySeed = new Float32Array(flyCount * 3)
    for (let i = 0; i < flyCount; i++) {
      flySeed[i * 3] = r() * 6.28
      flySeed[i * 3 + 1] = 0.3 + r() * 0.9
      flySeed[i * 3 + 2] = r() * 6.28
      flyPos[i * 3] = (r() - 0.5) * 62
      flyPos[i * 3 + 1] = 0.4 + r() * 5
      flyPos[i * 3 + 2] = (r() - 0.5) * 62
    }
    const flyGeo = new THREE.BufferGeometry()
    flyGeo.setAttribute('position', new THREE.BufferAttribute(flyPos, 3))
    const flyMat = new THREE.PointsMaterial({
      map: glowTexture('rgba(216,255,170,0.95)', 'rgba(150,220,90,0.25)'),
      size: 0.34,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      fog: false,
    })
    const flies = new THREE.Points(flyGeo, flyMat)
    group.add(flies)

    // ---- mist: a few soft sheets that turn slowly just above the surface ----
    const mistTex = glowTexture('rgba(255,255,255,0.5)', 'rgba(255,255,255,0.18)')
    const mists: THREE.Mesh[] = []
    for (let i = 0; i < 5; i++) {
      const mesh = new THREE.Mesh(
        new THREE.PlaneGeometry(70, 70),
        new THREE.MeshBasicMaterial({ map: mistTex, transparent: true, opacity: 0.1, depthWrite: false, fog: false }),
      )
      mesh.rotation.x = -Math.PI / 2
      mesh.position.set((r() - 0.5) * 30, 0.5 + i * 0.5, (r() - 0.5) * 30)
      mists.push(mesh)
      group.add(mesh)
    }

    let night = 0

    return {
      group,
      taps: [water.mesh],
      update(_dt, t) {
        uTime.value = t
        water.tick(t)
        for (const l of lanterns) {
          const h = water.heightAt(l.x, l.z, t)
          l.group.position.y = h
          l.group.rotation.z = Math.sin(t * 0.7 + l.phase) * 0.05
          l.group.rotation.x = Math.cos(t * 0.6 + l.phase) * 0.05
          const flicker = 0.88 + 0.12 * Math.sin(t * 7 + l.phase * 3) + 0.05 * Math.sin(t * 13.3 + l.phase)
          l.sprite.scale.setScalar((1.9 + night * 1.6) * flicker)
          ;(l.core.material as THREE.MeshBasicMaterial).opacity = flicker
        }
        if (night > 0.01) {
          const p = flyGeo.attributes.position as THREE.BufferAttribute
          for (let i = 0; i < flyCount; i++) {
            const sx = flySeed[i * 3]
            const sp = flySeed[i * 3 + 1]
            const sz = flySeed[i * 3 + 2]
            p.setXYZ(
              i,
              flyPos[i * 3] + Math.sin(t * sp * 0.6 + sx) * 1.6,
              flyPos[i * 3 + 1] + Math.sin(t * sp + sz) * 0.5,
              flyPos[i * 3 + 2] + Math.cos(t * sp * 0.5 + sz) * 1.6,
            )
          }
          p.needsUpdate = true
        }
        for (let i = 0; i < mists.length; i++) {
          mists[i].rotation.z = t * (0.004 + i * 0.002) * (i % 2 ? -1 : 1)
          mists[i].position.x = Math.sin(t * 0.03 + i) * 12
        }
      },
      apply(env: Env) {
        water.apply(env)
        night = env.mood.stars
        flyMat.opacity = Math.min(0.9, night * 0.9)
        for (const m of mists) {
          const mat = m.material as THREE.MeshBasicMaterial
          mat.color.copy(env.fog).lerp(new THREE.Color('#ffffff'), 0.3)
          // Mist belongs to the low sun; at night it would only grey the water out.
          mat.opacity = 0.085 * (1 - night * 0.8)
        }
        hillMat.color.copy(new THREE.Color('#2e4035')).lerp(env.fog, 0.18 + night * 0.25)
      },
      tap(point: THREE.Vector3) {
        water.ripple(point.x, point.z, 1)
        addLantern(point.x, point.z)
      },
      dispose() {
        water.dispose()
        glowTex.dispose()
        mistTex.dispose()
      },
    }
  },
}
