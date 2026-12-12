import * as THREE from 'three'
import type { WorldDef, WorldInstance } from './engine'
import type { Env, Mood } from './mood'
import { Water } from './water'
import { glowTexture, rng, vary } from './util'
import { surface } from './textures'
import { swayable } from './sway'

const MOODS: Mood[] = [
  {
    name: 'morning haze',
    skyTop: '#5f9ac8', skyLow: '#e4e0d2', sunGlow: '#ffe9c4',
    fog: '#d8d8ce', fogNear: 60, fogFar: 420,
    sunAz: 150, sunEl: 14, sunColor: '#ffe3bb', sunInt: 2.2,
    hemiSky: '#cbdbe8', hemiGround: '#6d6a63', hemiInt: 1.0,
    stars: 0, exposure: 0.95, bloom: 0.2,
  },
  {
    name: 'afternoon',
    skyTop: '#2f7cc4', skyLow: '#cfe3ef', sunGlow: '#fff4dd',
    fog: '#cfdde6', fogNear: 80, fogFar: 520,
    sunAz: 205, sunEl: 58, sunColor: '#fff6e8', sunInt: 2.8,
    hemiSky: '#c6dcee', hemiGround: '#6f6c66', hemiInt: 1.1,
    stars: 0, exposure: 0.9, bloom: 0.14,
  },
  {
    name: 'golden hour',
    skyTop: '#2b4274', skyLow: '#f0a06a', sunGlow: '#ffc083',
    fog: '#b59a94', fogNear: 55, fogFar: 400,
    sunAz: 196, sunEl: 8, sunColor: '#ffa96a', sunInt: 2.4,
    hemiSky: '#93a3c4', hemiGround: '#4e4038', hemiInt: 0.68,
    stars: 0.2, exposure: 0.98, bloom: 0.42,
  },
  {
    name: 'bay at night',
    skyTop: '#07101f', skyLow: '#1b2c44', sunGlow: '#cfdcff',
    fog: '#121c2c', fogNear: 40, fogFar: 330,
    sunAz: 250, sunEl: 26, sunColor: '#aebbdf', sunInt: 0.45,
    hemiSky: '#2a3a58', hemiGround: '#101722', hemiInt: 0.3,
    stars: 0.9, exposure: 1.08, bloom: 0.72,
  },
]

/** A light's reflection: bright at the far end, breaking up as it comes towards you. */
function streakTexture() {
  const c = document.createElement('canvas')
  c.width = 64
  c.height = 256
  const g = c.getContext('2d')!
  g.clearRect(0, 0, 64, 256)
  for (let y = 0; y < 256; y++) {
    const down = 1 - y / 256
    const a = Math.pow(down, 1.6) * 0.9 * (0.72 + 0.28 * Math.sin(y * 0.55))
    for (let x = 0; x < 64; x++) {
      const across = Math.cos(((x / 64) * 2 - 1) * 1.45)
      g.fillStyle = `rgba(255,255,255,${Math.max(0, a * across * across)})`
      g.fillRect(x, y, 1, 1)
    }
  }
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  return t
}

/** Vertical ribs, so a supertree glows in lines rather than all over. */
function ribTexture() {
  const c = document.createElement('canvas')
  c.width = 32
  c.height = 4
  const g = c.getContext('2d')!
  g.fillStyle = '#000000'
  g.fillRect(0, 0, 32, 4)
  g.fillStyle = '#ffffff'
  for (let x = 0; x < 32; x += 4) g.fillRect(x, 0, 1.4, 4)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  t.wrapS = t.wrapT = THREE.RepeatWrapping
  return t
}

/** Lit windows, for the towers across the water. */
function windowTexture(seed: number) {
  const c = document.createElement('canvas')
  c.width = 64
  c.height = 128
  const g = c.getContext('2d')!
  g.fillStyle = '#0b0f16'
  g.fillRect(0, 0, 64, 128)
  const r = rng(seed)
  for (let y = 3; y < 128; y += 6) {
    for (let x = 3; x < 64; x += 6) {
      const on = r() > 0.66
      g.fillStyle = on ? (r() > 0.8 ? '#ffe9bd' : '#e8bd82') : '#12161f'
      g.fillRect(x, y, 3.2, 3.6)
    }
  }
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  t.wrapS = t.wrapT = THREE.RepeatWrapping
  return t
}

/**
 * The same tower by day. The lit-window map is black until dusk, which leaves
 * a bare grey box in the afternoon; this is the glass-and-mullion grid that
 * makes a façade read as a building at any hour — darker panes, a pale frame,
 * and a vertical gradient so the glass picks up more sky higher up.
 */
function facadeTexture(seed: number) {
  const c = document.createElement('canvas')
  c.width = 64
  c.height = 128
  const g = c.getContext('2d')!
  const r = rng(seed * 31 + 7)
  g.fillStyle = '#9aa3ad'
  g.fillRect(0, 0, 64, 128)
  for (let y = 3; y < 128; y += 6) {
    for (let x = 3; x < 64; x += 6) {
      const k = 0.66 + r() * 0.34
      const sky = 1 - y / 190 // higher panes catch more sky
      const v = Math.round(78 * k * (0.75 + sky * 0.5))
      g.fillStyle = `rgb(${v},${Math.round(v * 1.08)},${Math.round(v * 1.22)})`
      g.fillRect(x, y, 3.4, 3.8)
    }
  }
  // a few spandrel bands, so the tower has floors rather than a flat weave
  g.fillStyle = 'rgba(255,255,255,0.12)'
  for (let y = 0; y < 128; y += 24) g.fillRect(0, y, 64, 1.6)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  t.wrapS = t.wrapT = THREE.RepeatWrapping
  t.anisotropy = 8
  return t
}

export const SINGAPORE: WorldDef = {
  id: 'singapore',
  name: 'Marina Bay',
  blurb: 'The bay after the heat goes out of the day: towers, supertrees and the wheel across the water.',
  tapHint: 'tap the water for fireworks over the bay',
  moods: MOODS,
  shadowSpan: 40,
  camera: { az: 2, el: 9, dist: 100, target: [0, 26, -56], minDist: 10, maxDist: 260, minEl: 1.5, maxEl: 60, drift: 0.7 },
  skyline: (u) => {
    // A city across the water: a dense middle, the hotel's three towers to one side.
    const city = Math.max(0, Math.sin(u * 22) * 0.3 + Math.sin(u * 7.3 + 1.2) * 0.45 + 0.35)
    const hotel = u > 0.70 && u < 0.86 ? 0.95 : 0
    const wheel = u > 0.9 ? 0.7 : 0
    return Math.min(1, Math.max(city * (u < 0.65 ? 1 : 0.35), hotel, wheel))
  },
  portals: [
    { to: 'lake', at: [-42, 6.5, -30], rotY: 16, scale: 2.5 },
    { to: 'rural', at: [42, 6.5, -30], rotY: -16, scale: 2.5 },
  ],

  build(): WorldInstance {
    const group = new THREE.Group()
    const r = rng(65432)

    const water = new Water(460, 230, '#0a1724')
    group.add(water.mesh)

    // ---- the promenade the gates stand on ----
    const deckSurf = surface('promenade', '#6a655d', {
      dark: '#514d47', light: '#7d786f', repeat: 16, bump: 30, scale: 8, rough: [0.72, 0.96], flecks: 900,
    })
    const deckMat = new THREE.MeshStandardMaterial({ ...deckSurf, normalScale: new THREE.Vector2(0.4, 0.4), roughness: 0.92 })
    const deck = new THREE.Mesh(new THREE.BoxGeometry(120, 2, 46), deckMat)
    deck.position.set(0, 0.4, 32)
    deck.receiveShadow = true
    deck.castShadow = true
    group.add(deck)

    const railMat = new THREE.MeshStandardMaterial({ color: '#2b2824', roughness: 0.6, metalness: 0.3 })
    for (let i = -28; i <= 28; i++) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 1.2, 14), railMat)
      post.position.set(i * 2, 2, 9.2)
      post.castShadow = true
      group.add(post)
    }
    const rail = new THREE.Mesh(new THREE.BoxGeometry(116, 0.12, 0.12), railMat)
    rail.position.set(0, 2.6, 9.2)
    group.add(rail)

    // ---- palms along the promenade ----
    const palmTrunk = new THREE.CylinderGeometry(0.16, 0.3, 7, 16)
    palmTrunk.translate(0, 3.5, 0)
    const palmMat = new THREE.MeshStandardMaterial({ color: '#5c4a35', roughness: 0.9 })
    const frondGeo = new THREE.PlaneGeometry(5.5, 1.1, 4, 1)
    frondGeo.translate(2.75, 0, 0)
    const frondMat = swayable(
      new THREE.MeshStandardMaterial({ color: '#3f6b3c', roughness: 0.8, side: THREE.DoubleSide }),
      { value: 0 },
      0.01,
      0.7,
    )
    const uTime = { value: 0 }
    frondMat.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = uTime
      shader.vertexShader = `uniform float uTime;\n${shader.vertexShader}`.replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
         transformed.y -= pow(max(transformed.x, 0.0), 1.7) * 0.11;
         transformed.y += sin(uTime * 1.3 + transformed.x) * transformed.x * 0.012;`,
      )
    }
    for (let i = 0; i < 14; i++) {
      const palm = new THREE.Group()
      const trunk = new THREE.Mesh(palmTrunk, palmMat)
      trunk.castShadow = true
      palm.add(trunk)
      for (let f = 0; f < 7; f++) {
        const frond = new THREE.Mesh(frondGeo, frondMat)
        frond.position.y = 7
        frond.rotation.y = (f / 7) * Math.PI * 2 + r()
        frond.rotation.z = -0.25 - r() * 0.3
        palm.add(frond)
      }
      palm.position.set((i < 7 ? -64 + i * 7 : 22 + (i - 7) * 7) + (r() - 0.5) * 2, 1.4, 18 + (r() - 0.5) * 6)
      palm.rotation.y = r() * 6.28
      palm.scale.setScalar(0.85 + r() * 0.4)
      group.add(palm)
    }

    // ---- the city across the water ----
    const city = new THREE.Group()
    const towers: { x: number; z: number; w: number; d: number; h: number }[] = []
    for (let i = 0; i < 46; i++) {
      const x = -165 + r() * 290
      const z = -255 + r() * 70
      const h = 16 + Math.pow(r(), 1.8) * 72
      towers.push({ x, z, w: 7 + r() * 9, d: 7 + r() * 9, h })
    }
    // The far shore the city stands on.
    const shore = new THREE.Mesh(
      new THREE.BoxGeometry(620, 4, 170),
      new THREE.MeshStandardMaterial({ color: '#2a3038', roughness: 1 }),
    )
    shore.position.set(0, 0.6, -268)
    shore.receiveShadow = true
    group.add(shore)

    const windowTex = windowTexture(7)
    const towerMats: THREE.MeshStandardMaterial[] = []
    for (const t of towers) {
      const tex = windowTex.clone()
      tex.needsUpdate = true
      tex.repeat.set(Math.max(1, Math.round(t.w / 9)), Math.max(1, Math.round(t.h / 18)))
      const face = facadeTexture(Math.round(t.x * 7 + t.h))
      face.repeat.copy(tex.repeat)
      const mat = new THREE.MeshStandardMaterial({
        map: face,
        color: vary(new THREE.Color('#aab4bf'), r, 0.02, 0.06),
        roughness: 0.42,
        metalness: 0.3,
        emissiveMap: tex,
        emissive: new THREE.Color('#ffd79a'),
        emissiveIntensity: 0,
      })
      towerMats.push(mat)
      const box = new THREE.Mesh(new THREE.BoxGeometry(t.w, t.h, t.d), mat)
      box.position.set(t.x, t.h / 2, t.z)
      box.castShadow = true
      city.add(box)
      // A mast or crown on the taller ones.
      if (t.h > 55) {
        const mast = new THREE.Mesh(
          new THREE.CylinderGeometry(0.12, 0.3, 10, 14),
          new THREE.MeshStandardMaterial({ color: '#3a4350', roughness: 0.5 }),
        )
        mast.position.set(t.x, t.h + 5, t.z)
        city.add(mast)
      }
    }
    group.add(city)

    // ---- the hotel: three leaning towers under one deck ----
    const hotel = new THREE.Group()
    hotel.position.set(86, 0, -214)
    const hotelTex = windowTexture(21)
    hotelTex.repeat.set(1, 7)
    const hotelFace = facadeTexture(91)
    hotelFace.repeat.set(1, 7)
    const hotelMat = new THREE.MeshStandardMaterial({
      map: hotelFace,
      color: '#b6bfc8',
      roughness: 0.38,
      metalness: 0.22,
      emissiveMap: hotelTex,
      emissive: new THREE.Color('#ffd79a'),
      emissiveIntensity: 0,
    })
    const deckMat2 = new THREE.MeshStandardMaterial({ color: '#9aa6b2', roughness: 0.45, metalness: 0.25 })
    for (let i = 0; i < 3; i++) {
      const legA = new THREE.Mesh(new THREE.BoxGeometry(5, 56, 11), hotelMat)
      legA.position.set(i * 22 - 22, 28, 0)
      legA.rotation.z = 0.11
      legA.castShadow = true
      const legB = new THREE.Mesh(new THREE.BoxGeometry(5, 42, 11), hotelMat)
      legB.position.set(i * 22 - 22 + 7.4, 21, 0)
      legB.rotation.z = -0.1
      legB.castShadow = true
      hotel.add(legA, legB)
    }
    const skypark = new THREE.Mesh(new THREE.BoxGeometry(76, 2.6, 15), deckMat2)
    skypark.position.set(0, 58, 0)
    skypark.castShadow = true
    const prow = new THREE.Mesh(new THREE.CylinderGeometry(7.5, 7.5, 2.6, 24, 1, false, 0, Math.PI), deckMat2)
    prow.rotation.set(Math.PI / 2, 0, Math.PI / 2)
    prow.position.set(41, 58, 0)
    hotel.add(skypark, prow)
    group.add(hotel)

    // ---- the wheel ----
    const wheel = new THREE.Group()
    wheel.position.set(-112, 0, -196)
    const wheelMat = new THREE.MeshStandardMaterial({ color: '#4a5560', roughness: 0.5, metalness: 0.4 })
    const rim = new THREE.Mesh(new THREE.TorusGeometry(17, 0.5, 14, 110), wheelMat)
    rim.position.y = 22
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, 3, 24), wheelMat)
    hub.rotation.x = Math.PI / 2
    hub.position.y = 22
    const spin = new THREE.Group()
    spin.position.y = 22
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2
      const spoke = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 17, 10), wheelMat)
      spoke.position.set(Math.cos(a) * 8.5, Math.sin(a) * 8.5, 0)
      spoke.rotation.z = a - Math.PI / 2
      const pod = new THREE.Mesh(
        new THREE.SphereGeometry(0.95, 20, 14),
        new THREE.MeshStandardMaterial({ color: '#cfe4f2', emissive: new THREE.Color('#9fd4ff'), emissiveIntensity: 0, roughness: 0.3 }),
      )
      pod.position.set(Math.cos(a) * 17, Math.sin(a) * 17, 0)
      pod.userData.pod = true
      spin.add(spoke, pod)
    }
    for (const [x] of [[-13], [13]] as const) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 1.1, 26, 16), wheelMat)
      leg.position.set(x, 11, 0)
      leg.rotation.z = -x * 0.016
      wheel.add(leg)
    }
    wheel.add(rim, hub, spin)
    group.add(wheel)

    // ---- supertrees ----
    const supertrees: { glow: THREE.Sprite; canopy: THREE.Mesh }[] = []
    const treeGlowTex = glowTexture('rgba(190,150,255,0.9)', 'rgba(120,80,220,0.3)')
    const ribTex = ribTexture()
    for (let i = 0; i < 8; i++) {
      const h = 20 + r() * 16
      const tree = new THREE.Group()
      const trunk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.42, 1.25, h, 20),
        new THREE.MeshStandardMaterial({ color: '#4a4f44', roughness: 0.85 }),
      )
      trunk.position.y = h / 2
      trunk.castShadow = true
      // Ribs climbing the trunk, lit from within after dark.
      const ribs = new THREE.Mesh(
        new THREE.CylinderGeometry(0.62, 1.55, h, 20, 1, true),
        new THREE.MeshStandardMaterial({
          color: '#39323f',
          emissive: new THREE.Color('#8a5ae0'),
          emissiveMap: ribTex,
          emissiveIntensity: 0,
          roughness: 0.7,
          side: THREE.DoubleSide,
        }),
      )
      ribs.position.y = h / 2
      const canopy = new THREE.Mesh(
        new THREE.CylinderGeometry(4.6 + r() * 1.8, 2.6, 1.1, 36, 1, true),
        new THREE.MeshStandardMaterial({
          color: '#33462f',
          emissive: new THREE.Color('#5b3ca0'),
          emissiveIntensity: 0,
          roughness: 0.85,
          side: THREE.DoubleSide,
        }),
      )
      canopy.position.y = h + 0.6
      canopy.castShadow = true
      const glow = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: treeGlowTex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 }),
      )
      glow.position.y = h * 0.78
      glow.scale.setScalar(h * 0.42)
      tree.add(trunk, ribs, canopy, glow)
      tree.position.set(-62 + i * 15 + (r() - 0.5) * 7, 0, -124 + (r() - 0.5) * 26)
      group.add(tree)
      supertrees.push({ glow, canopy })
      ;(tree.userData as { ribs?: THREE.Mesh }).ribs = ribs
    }

    // ---- what the bright things leave on the water ----
    const reflectTex = streakTexture()
    const reflections: THREE.Mesh[] = []
    const reflectGeo = new THREE.PlaneGeometry(1, 1)
    const addReflection = (x: number, z: number, w: number, len: number, colour: string) => {
      const m = new THREE.Mesh(
        reflectGeo,
        new THREE.MeshBasicMaterial({ map: reflectTex, color: colour, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0, fog: false }),
      )
      // Flat on the water, running back towards the near shore.
      m.rotation.x = -Math.PI / 2
      m.scale.set(w, len, 1)
      m.position.set(x, 0.08, z + len * 0.5)
      reflections.push(m)
      group.add(m)
    }
    addReflection(86, -176, 64, 90, '#ffe2ae')
    addReflection(-112, -170, 30, 70, '#bfe2ff')
    for (let i = 0; i < 8; i++) addReflection(-62 + i * 15, -104, 11, 48, '#b58bff')
    for (let i = 0; i < 14; i++) addReflection(-150 + i * 23, -176, 24, 72, '#ffd9a0')

    const lampTex = glowTexture('rgba(255,235,190,0.8)', 'rgba(255,200,120,0.22)')

    // ---- bumboats ----
    const boats: { group: THREE.Group; a: number; speed: number; rad: number }[] = []
    for (let i = 0; i < 4; i++) {
      const boat = new THREE.Group()
      const hull = new THREE.Mesh(
        new THREE.BoxGeometry(4.5, 1, 1.7),
        new THREE.MeshStandardMaterial({ color: '#6b4f3a', roughness: 0.9 }),
      )
      const roof = new THREE.Mesh(
        new THREE.BoxGeometry(2.4, 0.9, 1.5),
        new THREE.MeshStandardMaterial({ color: '#8a3b32', roughness: 0.85 }),
      )
      roof.position.set(-0.4, 0.9, 0)
      const lamp = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: lampTex, color: '#ffce7a', blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.8 }),
      )
      lamp.position.set(1.6, 1.2, 0)
      lamp.scale.setScalar(3)
      boat.add(hull, roof, lamp)
      boat.position.y = 0.3
      group.add(boat)
      boats.push({ group: boat, a: r() * 6.28, speed: 0.012 + r() * 0.014, rad: 50 + r() * 55 })
    }

    // ---- fireworks, on tap ----
    const BURSTS = 4
    const PER = 160
    const fw = Array.from({ length: BURSTS }, () => {
      const pos = new Float32Array(PER * 3)
      const vel = new Float32Array(PER * 3)
      const geo = new THREE.BufferGeometry()
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
      const mat = new THREE.PointsMaterial({
        map: glowTexture('rgba(255,255,255,0.95)', 'rgba(255,220,160,0.35)'),
        size: 1.5,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        fog: false,
      })
      const points = new THREE.Points(geo, mat)
      points.frustumCulled = false
      group.add(points)
      return { points, geo, mat, pos, vel, born: -99, origin: new THREE.Vector3() }
    })
    let fwAt = 0

    function launch(x: number, z: number, t: number) {
      const b = fw[fwAt++ % BURSTS]
      b.born = t
      b.origin.set(x, 26 + r() * 16, z)
      const hue = r()
      b.mat.color.setHSL(hue, 0.75, 0.62)
      for (let i = 0; i < PER; i++) {
        // An even spread over the sphere, so the burst is round.
        const u = r() * 2 - 1
        const a = r() * 6.28
        const s = Math.sqrt(1 - u * u)
        const speed = 7 + r() * 9
        b.vel[i * 3] = Math.cos(a) * s * speed
        b.vel[i * 3 + 1] = u * speed
        b.vel[i * 3 + 2] = Math.sin(a) * s * speed
      }
    }

    let night = 0
    // The world's own clock, so a tap can time a burst the way `update` reads it.
    let clock = 0

    return {
      group,
      taps: [water.mesh],
      update(dt, t) {
        clock = t
        uTime.value = t
        water.tick(t)
        spin.rotation.z = t * 0.035

        for (const b of boats) {
          b.a += b.speed * dt
          const x = Math.sin(b.a) * b.rad
          const z = -75 + Math.cos(b.a) * b.rad * 0.55
          b.group.position.set(x, 0.3 + water.heightAt(x, z, t), z)
          b.group.rotation.y = -b.a + Math.PI / 2
          b.group.rotation.z = Math.sin(t * 0.8 + b.a) * 0.03
        }

        for (const b of fw) {
          const age = t - b.born
          if (age < 0 || age > 3.6) {
            if (b.mat.opacity !== 0) b.mat.opacity = 0
            continue
          }
          const p = b.geo.attributes.position as THREE.BufferAttribute
          for (let i = 0; i < PER; i++) {
            p.setXYZ(
              i,
              b.origin.x + b.vel[i * 3] * age,
              b.origin.y + b.vel[i * 3 + 1] * age - 4.2 * age * age,
              b.origin.z + b.vel[i * 3 + 2] * age,
            )
          }
          p.needsUpdate = true
          b.mat.opacity = Math.max(0, 1 - age / 3.6) ** 1.6
          b.mat.size = 1.5 + age * 0.4
        }
      },
      apply(env: Env) {
        night = env.mood.stars
        water.apply(env)
        const lit = Math.min(1, night * 1.25)
        for (const m of towerMats) m.emissiveIntensity = lit * 0.85
        hotelMat.emissiveIntensity = lit * 0.8
        for (const s of supertrees) {
          ;(s.canopy.material as THREE.MeshStandardMaterial).emissiveIntensity = lit * 0.45
          ;(s.glow.material as THREE.SpriteMaterial).opacity = lit * 0.22
        }
        for (const o of group.children) {
          const ribs = (o.userData as { ribs?: THREE.Mesh }).ribs
          if (ribs) (ribs.material as THREE.MeshStandardMaterial).emissiveIntensity = lit * 1.1
        }
        for (const sp of spin.children) {
          if ((sp.userData as { pod?: boolean }).pod) {
            ;((sp as THREE.Mesh).material as THREE.MeshStandardMaterial).emissiveIntensity = lit * 2
          }
        }
        for (const m of reflections) (m.material as THREE.MeshBasicMaterial).opacity = lit * 0.3
      },
      tap(point: THREE.Vector3) {
        water.ripple(point.x, point.z, 1)
        launch(point.x, point.z, clock)
      },
      dispose() {
        water.dispose()
        windowTex.dispose()
        hotelTex.dispose()
        treeGlowTex.dispose()
        ribTex.dispose()
        reflectTex.dispose()
        reflectGeo.dispose()
        lampTex.dispose()
      },
    }
  },
}
