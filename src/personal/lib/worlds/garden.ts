import * as THREE from 'three'
import type { WorldDef, WorldInstance } from './engine'
import type { Env, Mood } from './mood'
import { Water } from './water'
import { glowTexture, rng, roughen, vary } from './util'
import { swayable } from './sway'
import { bumpyNormal, mottled, noiseRoughness, tile, woodGrain } from './textures'

const MOODS: Mood[] = [
  {
    name: 'morning',
    skyTop: '#4a86bd', skyLow: '#e8ddc6', sunGlow: '#ffe6bd',
    fog: '#ddd3c0', fogNear: 40, fogFar: 230,
    sunAz: 85, sunEl: 16, sunColor: '#ffe0b4', sunInt: 2.3,
    hemiSky: '#cfe0ea', hemiGround: '#6a5c48', hemiInt: 1.0,
    stars: 0.05, exposure: 1.0, bloom: 0.19,
  },
  {
    name: 'high sun',
    skyTop: '#2d78bf', skyLow: '#d7e7ee', sunGlow: '#fff8e8',
    fog: '#dde6e6', fogNear: 60, fogFar: 300,
    sunAz: 170, sunEl: 62, sunColor: '#fff6e8', sunInt: 3.0,
    hemiSky: '#cfe4ef', hemiGround: '#7a6b52', hemiInt: 1.15,
    stars: 0, exposure: 0.9, bloom: 0.1,
  },
  {
    name: 'late gold',
    skyTop: '#2c3f67', skyLow: '#efa470', sunGlow: '#ffc187',
    fog: '#c2a493', fogNear: 36, fogFar: 215,
    sunAz: 262, sunEl: 7, sunColor: '#ffab6d', sunInt: 2.5,
    hemiSky: '#9aa6c0', hemiGround: '#55402f', hemiInt: 0.7,
    stars: 0.22, exposure: 1.06, bloom: 0.41,
  },
  {
    name: 'lantern night',
    skyTop: '#05080f', skyLow: '#141d2e', sunGlow: '#d9e3ff',
    fog: '#0e1420', fogNear: 22, fogFar: 160,
    sunAz: 318, sunEl: 28, sunColor: '#b3bfe4', sunInt: 0.42,
    hemiSky: '#1d2740', hemiGround: '#0c0e14', hemiInt: 0.2,
    stars: 1, exposure: 1.28, bloom: 0.61,
  },
]

/** Raked sand, drawn once into a canvas: concentric arcs, with the grain showing through. */
function sandTexture() {
  const c = document.createElement('canvas')
  c.width = c.height = 1024
  const g = c.getContext('2d')!
  g.fillStyle = '#d9cdb4'
  g.fillRect(0, 0, 1024, 1024)

  // grain
  for (let i = 0; i < 26000; i++) {
    const x = Math.random() * 1024
    const y = Math.random() * 1024
    g.fillStyle = `rgba(${Math.random() > 0.5 ? '255,250,238' : '150,135,110'},${0.05 + Math.random() * 0.07})`
    g.fillRect(x, y, 2, 2)
  }
  // rake lines, in concentric rings around two centres
  g.lineWidth = 3
  for (const [cx, cy] of [[512, 512], [250, 760]] as const) {
    for (let rad = 26; rad < 760; rad += 17) {
      g.beginPath()
      for (let a = 0; a <= Math.PI * 2 + 0.1; a += 0.03) {
        const wobble = Math.sin(a * 5 + rad * 0.05) * 2.2
        const x = cx + Math.cos(a) * (rad + wobble)
        const y = cy + Math.sin(a) * (rad + wobble)
        if (a === 0) g.moveTo(x, y)
        else g.lineTo(x, y)
      }
      g.strokeStyle = 'rgba(116,99,74,0.30)'
      g.stroke()
      g.strokeStyle = 'rgba(255,252,240,0.34)'
      g.lineWidth = 1.5
      g.stroke()
      g.lineWidth = 3
    }
  }
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  t.wrapS = t.wrapT = THREE.RepeatWrapping
  t.repeat.set(1, 1)
  t.anisotropy = 8
  return t
}

export const GARDEN: WorldDef = {
  id: 'garden',
  name: 'Raked Garden',
  blurb: 'A walled courtyard: raked sand, standing stones, a maple letting go of its leaves.',
  tapHint: 'tap the sand to rake a ring — or the basin for a ripple',
  moods: MOODS,
  shadowSpan: 20,
  skyline: (u) => 0.16 + (u > 0.55 && u < 0.72 ? 0.34 : 0) + Math.max(0, Math.sin(u * 3.7) * 0.2),
  portals: [
    { to: 'rural', at: [-13, 2.0, 7], rotY: 28, scale: 1.6 },
    { to: 'lake', at: [13, 2.0, 7], rotY: -28, scale: 1.6 },
  ],
  camera: { az: 32, el: 19, dist: 27, target: [0, 1.2, 0], minDist: 3, maxDist: 70, minEl: 3, maxEl: 75, drift: 0.8 },

  build(): WorldInstance {
    const group = new THREE.Group()
    const r = rng(314159)
    const uTime = { value: 0 }

    // ---- sand ----
    const sandTex = sandTexture()
    // Sand: the raked pattern as colour, plus a grain normal so the ridges
    // actually catch the sun, plus roughness variation so it is not uniform.
    const sandNormal = bumpyNormal('sand', { scale: 26, strength: 14, octaves: 3 })
    const sandRough = noiseRoughness('sand', 0.78, 1, { scale: 9 })
    tile(6, sandNormal, sandRough)
    const sandMat = new THREE.MeshStandardMaterial({
      map: sandTex,
      normalMap: sandNormal,
      normalScale: new THREE.Vector2(0.1, 0.1),
      roughnessMap: sandRough,
      color: '#ffffff',
      roughness: 1,
      metalness: 0,
    })
    const sand = new THREE.Mesh(new THREE.CircleGeometry(30, 72), sandMat)
    sand.rotation.x = -Math.PI / 2
    sand.receiveShadow = true
    group.add(sand)

    // ground beyond the wall, so the horizon is not empty
    const mossNormal = bumpyNormal('moss', { scale: 14, strength: 22 })
    const mossMap = mottled('moss', '#5d7049', { dark: '#475a37', light: '#75895a', scale: 9, flecks: 400 })
    tile(22, mossNormal, mossMap)
    const mossMat = new THREE.MeshStandardMaterial({
      map: mossMap,
      normalMap: mossNormal,
      // Seen almost edge-on, so a strong normal map would just turn it black.
      normalScale: new THREE.Vector2(0.25, 0.25),
      roughness: 1,
    })
    const moss = new THREE.Mesh(new THREE.RingGeometry(29, 200, 64), mossMat)
    moss.rotation.x = -Math.PI / 2
    moss.position.y = -0.05
    group.add(moss)

    // ---- the wall: bamboo uprights with two rails ----
    const wall = new THREE.Group()
    const bambooGeo = new THREE.CylinderGeometry(0.075, 0.075, 2.5, 7)
    bambooGeo.translate(0, 1.25, 0)
    const bambooMap = woodGrain('bamboo', '#b9a26a', '#7d6a3c')
    bambooMap.repeat.set(1, 3)
    const bambooMat = new THREE.MeshStandardMaterial({ map: bambooMap, color: '#ffffff', roughness: 0.68 })
    const COUNT = 300
    const posts = new THREE.InstancedMesh(bambooGeo, bambooMat, COUNT)
    posts.castShadow = true
    posts.receiveShadow = true
    const m4 = new THREE.Matrix4()
    const q = new THREE.Quaternion()
    const bambooBase = new THREE.Color('#b9a26a')
    for (let i = 0; i < COUNT; i++) {
      const a = (i / COUNT) * Math.PI * 2
      q.setFromEuler(new THREE.Euler((r() - 0.5) * 0.03, a, (r() - 0.5) * 0.03))
      m4.compose(new THREE.Vector3(Math.sin(a) * 27, 0, Math.cos(a) * 27), q, new THREE.Vector3(1, 0.9 + r() * 0.2, 1))
      posts.setMatrixAt(i, m4)
      posts.setColorAt(i, vary(bambooBase, r, 0.03, 0.12))
    }
    wall.add(posts)
    for (const y of [0.7, 2.0]) {
      const rail = new THREE.Mesh(new THREE.TorusGeometry(27, 0.055, 6, 120), new THREE.MeshStandardMaterial({ color: '#4b3a26', roughness: 0.9 }))
      rail.rotation.x = Math.PI / 2
      rail.position.y = y
      wall.add(rail)
    }
    group.add(wall)

    // ---- hills past the wall, so the courtyard sits in a landscape ----
    const hillMat = new THREE.MeshStandardMaterial({ color: '#4c5a46', roughness: 1 })
    for (let i = 0; i < 26; i++) {
      const a = (i / 26) * Math.PI * 2 + r() * 0.2
      const d = 95 + r() * 60
      const h = 12 + r() * 26
      const hill = new THREE.Mesh(roughen(new THREE.ConeGeometry(h * (1.4 + r()), h, 14, 4), 0.04, h * 0.1, i + 11), hillMat)
      hill.position.set(Math.sin(a) * d, h / 2 - 5, Math.cos(a) * d)
      hill.rotation.y = r() * 6.28
      group.add(hill)
    }

    // ---- standing stones ----
    // Stones: smooth-shaded and pitted, rather than faceted.
    const stoneNormal = bumpyNormal('stone', { scale: 11, strength: 90, octaves: 5 })
    const stoneMap = mottled('stone', '#9b958b', { dark: '#6f6a63', light: '#b8b2a6', scale: 7, flecks: 700 })
    const stoneRough = noiseRoughness('stone', 0.62, 0.98, { scale: 6 })
    tile(2.4, stoneNormal, stoneMap, stoneRough)
    const stoneMat = new THREE.MeshStandardMaterial({
      map: stoneMap,
      normalMap: stoneNormal,
      normalScale: new THREE.Vector2(1.1, 1.1),
      roughnessMap: stoneRough,
      roughness: 1,
      metalness: 0,
    })
    const stones: { x: number; z: number; s: number }[] = [
      { x: -6.4, z: -2.4, s: 1.35 },
      { x: -3.6, z: 3.4, s: 0.72 },
      { x: 4.8, z: -4.6, s: 1.0 },
      { x: 7.6, z: 2.8, s: 0.55 },
      { x: -9.6, z: 6.2, s: 0.62 },
      { x: 1.6, z: 8.4, s: 0.85 },
    ]
    stones.forEach((s, i) => {
      const mesh = new THREE.Mesh(roughen(new THREE.IcosahedronGeometry(s.s, 4), 0.9, s.s * 0.2, i + 3), stoneMat)
      mesh.position.set(s.x, s.s * 0.42, s.z)
      mesh.scale.set(1, 0.85 + r() * 0.5, 0.92)
      mesh.rotation.y = r() * 6.28
      mesh.castShadow = true
      mesh.receiveShadow = true
      group.add(mesh)
      // a collar of moss where the stone meets the sand
      const collar = new THREE.Mesh(
        new THREE.CircleGeometry(s.s * 1.15, 18),
        new THREE.MeshStandardMaterial({ color: '#56693f', roughness: 1 }),
      )
      collar.rotation.x = -Math.PI / 2
      collar.position.set(s.x, 0.012, s.z)
      group.add(collar)
    })

    // ---- the maple ----
    const maple = new THREE.Group()
    maple.position.set(8.5, 0, -7)
    const barkMap = woodGrain('bark', '#5b4538', '#2e2219')
    barkMap.repeat.set(2, 1)
    const barkNormal = bumpyNormal('bark', { scale: 20, strength: 70 })
    barkNormal.repeat.set(2, 2)
    const barkMat = new THREE.MeshStandardMaterial({ map: barkMap, normalMap: barkNormal, color: '#ffffff', roughness: 0.92 })
    const leafGeo = new THREE.CircleGeometry(0.17, 5)
    const leafMat = swayable(
      new THREE.MeshStandardMaterial({ color: '#d4603a', roughness: 0.78, side: THREE.DoubleSide }),
      uTime,
      0.02,
      0.9,
    )
    const LEAVES = 2200
    const leaves = new THREE.InstancedMesh(leafGeo, leafMat, LEAVES)
    leaves.castShadow = false
    let leafAt = 0
    const leafBase = new THREE.Color('#d4603a')
    const tips: THREE.Vector3[] = []

    function branch(from: THREE.Vector3, dir: THREE.Vector3, len: number, rad: number, depth: number) {
      const to = from.clone().addScaledVector(dir, len)
      const geo = new THREE.CylinderGeometry(rad * 0.7, rad, len, 6)
      const seg = new THREE.Mesh(geo, barkMat)
      seg.position.copy(from).addScaledVector(dir, len / 2)
      seg.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize())
      seg.castShadow = true
      maple.add(seg)
      if (depth === 0) {
        tips.push(to)
        return
      }
      const kids = depth > 2 ? 2 : 2 + (r() > 0.55 ? 1 : 0)
      for (let i = 0; i < kids; i++) {
        const next = dir
          .clone()
          .applyAxisAngle(new THREE.Vector3(0, 1, 0), r() * 6.28)
          .applyAxisAngle(new THREE.Vector3(1, 0, 0), 0.4 + r() * 0.5)
          .normalize()
        next.y = Math.abs(next.y) * 0.8 + 0.25
        branch(to, next.normalize(), len * (0.68 + r() * 0.12), rad * 0.66, depth - 1)
      }
    }
    branch(new THREE.Vector3(0, 0, 0), new THREE.Vector3(0.05, 1, 0.03).normalize(), 2.6, 0.3, 4)

    for (const tip of tips) {
      const n = Math.floor(LEAVES / tips.length)
      for (let i = 0; i < n && leafAt < LEAVES; i++) {
        const p = tip
          .clone()
          .add(new THREE.Vector3((r() - 0.5) * 2.2, (r() - 0.5) * 1.8, (r() - 0.5) * 2.2))
        q.setFromEuler(new THREE.Euler(r() * 6.28, r() * 6.28, r() * 6.28))
        const s = 0.8 + r() * 0.7
        m4.compose(p, q, new THREE.Vector3(s, s, s))
        leaves.setMatrixAt(leafAt, m4)
        leaves.setColorAt(leafAt, vary(leafBase, r, 0.06, 0.16))
        leafAt++
      }
    }
    while (leafAt < LEAVES) leaves.setMatrixAt(leafAt++, new THREE.Matrix4().makeScale(0, 0, 0))
    maple.add(leaves)
    group.add(maple)

    // ---- falling leaves ----
    const petalN = 130
    const petals = new THREE.InstancedMesh(leafGeo, new THREE.MeshStandardMaterial({ color: '#dd7249', roughness: 0.8, side: THREE.DoubleSide }), petalN)
    const petalState = Array.from({ length: petalN }, () => ({
      x: 8.5 + (r() - 0.5) * 12,
      z: -7 + (r() - 0.5) * 12,
      y: r() * 6,
      spin: r() * 6.28,
      speed: 0.25 + r() * 0.5,
      sway: 0.5 + r() * 1.4,
    }))
    group.add(petals)

    // ---- stone basin with water ----
    const basin = new THREE.Group()
    basin.position.set(-8.6, 0, 3.4)
    basin.rotation.y = 0.22
    // A square stone trough, to match the square of water sitting in it.
    const bowl = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.9, 2.5), new THREE.MeshStandardMaterial({
      map: mottled('granite', '#8d8880', { dark: '#6a655e', light: '#a8a299', scale: 10, flecks: 900 }),
      normalMap: bumpyNormal('granite', { scale: 16, strength: 60, octaves: 5 }),
      roughness: 0.88,
    }))
    bowl.position.y = 0.45
    bowl.castShadow = true
    bowl.receiveShadow = true
    basin.add(bowl)
    const basinWater = new Water(2.0, 36, '#24424d')
    basinWater.mesh.position.y = 0.93
    basin.add(basinWater.mesh)
    group.add(basin)

    // ---- stone lantern ----
    const lantern = new THREE.Group()
    lantern.position.set(5.6, 0, 6.4)
    const greyNormal = bumpyNormal('granite', { scale: 16, strength: 60, octaves: 5 })
    const greyMap = mottled('granite', '#8d8880', { dark: '#6a655e', light: '#a8a299', scale: 10, flecks: 900 })
    tile(2, greyNormal, greyMap)
    const grey = new THREE.MeshStandardMaterial({ map: greyMap, normalMap: greyNormal, color: '#ffffff', roughness: 0.85 })
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.22, 1.5, 8), grey)
    shaft.position.y = 0.75
    const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.42, 0.14, 8), grey)
    plate.position.y = 1.56
    const box = new THREE.Mesh(
      new THREE.CylinderGeometry(0.42, 0.42, 0.52, 8, 1, true),
      new THREE.MeshStandardMaterial({ color: '#f3e3c2', emissive: new THREE.Color('#ffb257'), emissiveIntensity: 1.8, roughness: 0.6, side: THREE.DoubleSide }),
    )
    box.position.y = 1.9
    const roof = new THREE.Mesh(new THREE.ConeGeometry(0.72, 0.42, 8), grey)
    roof.position.y = 2.34
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 6), grey)
    cap.position.y = 2.58
    const halo = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: glowTexture('rgba(255,228,170,0.9)', 'rgba(255,170,80,0.3)'), color: '#ffc47a', blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }),
    )
    halo.position.y = 1.9
    halo.scale.setScalar(3)
    const lanternLight = new THREE.PointLight('#ffb866', 6, 18, 2)
    lanternLight.position.y = 1.9
    for (const o of [shaft, plate, box, roof, cap]) {
      o.castShadow = true
      o.receiveShadow = true
    }
    lantern.add(shaft, plate, box, roof, cap, halo, lanternLight)
    group.add(lantern)

    // ---- rake rings a tap leaves in the sand ----
    const ringMat = new THREE.MeshBasicMaterial({ color: '#8a7656', transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false })
    const rings = Array.from({ length: 7 }, () => {
      const mesh = new THREE.Mesh(new THREE.RingGeometry(0.88, 1, 60), ringMat.clone())
      mesh.rotation.x = -Math.PI / 2
      mesh.visible = false
      group.add(mesh)
      return { mesh, age: 99, x: 0, z: 0 }
    })
    let ringAt = 0

    let night = 0

    return {
      group,
      taps: [sand, basinWater.mesh],
      update(dt, t) {
        uTime.value = t
        basinWater.tick(t)

        for (let i = 0; i < petalN; i++) {
          const p = petalState[i]
          p.y -= p.speed * dt
          p.spin += dt * p.speed * 2.2
          if (p.y < 0.02) {
            p.y = 5 + r() * 2
            p.x = 8.5 + (r() - 0.5) * 12
            p.z = -7 + (r() - 0.5) * 12
          }
          q.setFromEuler(new THREE.Euler(p.spin, p.spin * 0.7, p.spin * 1.3))
          m4.compose(
            new THREE.Vector3(p.x + Math.sin(t * p.sway + i) * 0.9, p.y, p.z + Math.cos(t * p.sway * 0.8 + i) * 0.9),
            q,
            new THREE.Vector3(1, 1, 1),
          )
          petals.setMatrixAt(i, m4)
        }
        petals.instanceMatrix.needsUpdate = true

        for (const ring of rings) {
          if (ring.age > 4) continue
          ring.age += dt
          const s = 0.4 + ring.age * 2.4
          ring.mesh.scale.set(s, s, 1)
          const mat = ring.mesh.material as THREE.MeshBasicMaterial
          mat.opacity = Math.max(0, 0.5 * (1 - ring.age / 4))
          if (ring.age > 4) ring.mesh.visible = false
        }

        const flick = 0.9 + 0.1 * Math.sin(t * 5.5) + 0.04 * Math.sin(t * 17)
        halo.scale.setScalar((1.4 + night * 2.2) * flick)
        lanternLight.intensity = (0.6 + night * 7) * flick
      },
      apply(env: Env) {
        night = env.mood.stars
        basinWater.apply(env)
        mossMat.color.copy(new THREE.Color('#4a5a3c')).lerp(env.fog, 0.2 + night * 0.2)
        hillMat.color.copy(new THREE.Color('#4c5a46')).lerp(env.fog, 0.25 + night * 0.25)
      },
      tap(point: THREE.Vector3) {
        const local = point.clone().sub(basin.position)
        if (Math.hypot(local.x, local.z) < 1.8 && point.y > 0.6) {
          basinWater.ripple(local.x, local.z, 1.2)
          return
        }
        const ring = rings[ringAt++ % rings.length]
        ring.age = 0
        ring.mesh.position.set(point.x, 0.02, point.z)
        ring.mesh.visible = true
      },
      dispose() {
        basinWater.dispose()
        sandTex.dispose()
      },
    }
  },
}
