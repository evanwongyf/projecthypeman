import * as THREE from 'three'
import type { WorldDef, WorldInstance } from './engine'
import type { Env, Mood } from './mood'
import { fbm, glowTexture, rng, roughen, vary } from './util'
import { bumpyNormal, mottled, surface, tile, woodGrain } from './textures'
import { swayable } from './sway'

const MOODS: Mood[] = [
  {
    name: 'early',
    skyTop: '#4d82b5', skyLow: '#f0ddc0', sunGlow: '#ffe6bb',
    fog: '#dcd3bf', fogNear: 45, fogFar: 280,
    sunAz: 120, sunEl: 11, sunColor: '#ffdcae', sunInt: 2.2,
    hemiSky: '#cfe0ea', hemiGround: '#6b6246', hemiInt: 0.95,
    stars: 0.08, exposure: 1.0, bloom: 0.3,
  },
  {
    name: 'broad day',
    skyTop: '#3a7fc6', skyLow: '#dceaf0', sunGlow: '#fff7e4',
    fog: '#dbe6e4', fogNear: 70, fogFar: 380,
    sunAz: 55, sunEl: 52, sunColor: '#fff6e6', sunInt: 2.7,
    hemiSky: '#cfe4f2', hemiGround: '#7e7452', hemiInt: 1.1,
    stars: 0, exposure: 0.9, bloom: 0.13,
  },
  {
    name: 'harvest light',
    skyTop: '#2f4472', skyLow: '#f0a567', sunGlow: '#ffc180',
    fog: '#c0a383', fogNear: 40, fogFar: 260,
    sunAz: 206, sunEl: 6, sunColor: '#ffab62', sunInt: 2.6,
    hemiSky: '#9aa8c4', hemiGround: '#574427', hemiInt: 0.68,
    stars: 0.24, exposure: 1.0, bloom: 0.46,
  },
  {
    name: 'after dark',
    skyTop: '#050a16', skyLow: '#131e32', sunGlow: '#d7e1ff',
    fog: '#101827', fogNear: 25, fogFar: 180,
    sunAz: 290, sunEl: 30, sunColor: '#aab7de', sunInt: 0.5,
    hemiSky: '#222f4c', hemiGround: '#101209', hemiInt: 0.3,
    stars: 1, exposure: 1.1, bloom: 0.62,
  },
]

const groundY = (x: number, z: number) => fbm(x * 0.012, z * 0.012, 3) * 4.2 + fbm(x * 0.05, z * 0.05, 2) * 0.5

export const RURAL: WorldDef = {
  id: 'rural',
  name: 'Open Country',
  blurb: 'Fields going over in the wind, a farmhouse with its light on and a mill that never stops.',
  tapHint: 'tap the field to put up a flock of birds',
  moods: MOODS,
  shadowSpan: 36,
  camera: { az: 24, el: 15, dist: 40, target: [0, 4.5, -4], minDist: 4, maxDist: 120, minEl: 2, maxEl: 65, drift: 0.8 },
  skyline: (u) => 0.1 + Math.max(0, Math.sin(u * 5.2) * 0.14) + (u > 0.42 && u < 0.5 ? 0.3 : 0),
  portals: [
    { to: 'garden', at: [-15, groundY(-15, 2) + 2.3, 2], rotY: 24, scale: 1.8 },
    { to: 'singapore', at: [15, groundY(15, 2) + 2.3, 2], rotY: -24, scale: 1.8 },
  ],

  build(): WorldInstance {
    const group = new THREE.Group()
    const r = rng(1848)
    const uTime = { value: 0 }

    // ---- the land ----
    const landGeo = new THREE.PlaneGeometry(420, 420, 150, 150)
    landGeo.rotateX(-Math.PI / 2)
    const lp = landGeo.attributes.position as THREE.BufferAttribute
    for (let i = 0; i < lp.count; i++) lp.setY(i, groundY(lp.getX(i), lp.getZ(i)))
    lp.needsUpdate = true
    landGeo.computeVertexNormals()
    // Pasture, not felt: patchy colour and a grain normal, so the field has
    // somewhere for the light to catch between the blades.
    const landSurf = surface('pasture', '#8b9850', {
      dark: '#7b8845', light: '#a8b46a', repeat: 150, bump: 26, scale: 8, rough: [0.82, 1], flecks: 900,
    })
    const landMat = new THREE.MeshStandardMaterial({
      ...landSurf,
      normalScale: new THREE.Vector2(0.35, 0.35),
      roughness: 1,
    })
    const land = new THREE.Mesh(landGeo, landMat)
    land.receiveShadow = true
    group.add(land)

    // ---- the crop: clumps of blades, leaning together in the wind ----
    const blade = new THREE.ConeGeometry(0.055, 1, 3, 1, true)
    blade.translate(0, 0.5, 0)
    const cropMat = swayable(
      new THREE.MeshStandardMaterial({ color: '#9aa14e', roughness: 0.92, side: THREE.DoubleSide }),
      uTime,
      0.07,
      0.85,
    )
    const CROP = 30000
    const crop = new THREE.InstancedMesh(blade, cropMat, CROP)
    const m4 = new THREE.Matrix4()
    const q = new THREE.Quaternion()
    const cropBase = new THREE.Color('#9aa14e')
    for (let i = 0; i < CROP; i++) {
      const a = r() * 6.28
      const d = 2 + Math.pow(r(), 0.5) * 62
      const x = Math.sin(a) * d
      const z = Math.cos(a) * d
      const h = 0.45 + r() * 0.75
      q.setFromEuler(new THREE.Euler((r() - 0.5) * 0.25, r() * 6.28, (r() - 0.5) * 0.25))
      m4.compose(new THREE.Vector3(x, groundY(x, z) - 0.06, z), q, new THREE.Vector3(1, h, 1))
      crop.setMatrixAt(i, m4)
      crop.setColorAt(i, vary(cropBase, r, 0.07, 0.17))
    }
    group.add(crop)

    // ---- hedgerow trees ----
    const treeBark = woodGrain('treebark', '#6b5540', '#2c2116')
    treeBark.repeat.set(3, 1)
    const trunkMat = new THREE.MeshStandardMaterial({
      map: treeBark,
      normalMap: bumpyNormal('treebark', { scale: 24, strength: 58 }),
      roughness: 0.96,
    })
    const leafMat = swayable(
      new THREE.MeshStandardMaterial({
        color: '#4c6b34',
        // A leaf-scale normal map turns a smooth ball of foliage into a canopy.
        normalMap: (() => { const n = bumpyNormal('leafmass', { scale: 20, strength: 85 }); tile(3, n); return n })(),
        roughness: 0.93,
      }),
      uTime,
      0.006,
      0.55,
    )
    for (let i = 0; i < 22; i++) {
      const a = r() * 6.28
      const d = 26 + r() * 70
      const x = Math.sin(a) * d
      const z = Math.cos(a) * d
      const h = 3.5 + r() * 3.5
      const tree = new THREE.Group()
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.4, h, 14), trunkMat)
      trunk.position.y = h / 2
      trunk.castShadow = true
      tree.add(trunk)
      for (let k = 0; k < 3; k++) {
        const puff = new THREE.Mesh(roughen(new THREE.IcosahedronGeometry(1.5 + r() * 1.3, 3), 1.6, 0.22, i + 9), leafMat)
        puff.position.set((r() - 0.5) * 2, h + 0.3 + r() * 1.4, (r() - 0.5) * 2)
        puff.castShadow = true
        tree.add(puff)
      }
      tree.position.set(x, groundY(x, z), z)
      group.add(tree)
    }

    // ---- the farmhouse ----
    const farm = new THREE.Group()
    farm.position.set(-22, groundY(-22, -24), -24)
    const plasterSurf = surface('plaster', '#d9cdb2', {
      dark: '#c8bb9f', light: '#eae0c7', repeat: 3, bump: 18, scale: 7, rough: [0.78, 0.98], flecks: 600,
    })
    const wallMat = new THREE.MeshStandardMaterial({ ...plasterSurf, normalScale: new THREE.Vector2(0.3, 0.3), roughness: 0.95 })
    // Pantiles: a ridged normal map does the courses, so a flat cone of roof
    // stops reading as a single sheet of card.
    const tileNormal = bumpyNormal('pantile', { scale: 28, strength: 55 })
    tileNormal.repeat.set(10, 22)
    const roofMat = new THREE.MeshStandardMaterial({
      map: mottled('pantile', '#8a4232', { dark: '#6a3024', light: '#a7553f', scale: 9, flecks: 400 }),
      normalMap: tileNormal,
      normalScale: new THREE.Vector2(0.25, 0.25),
      roughness: 0.92,
    })
    const house = new THREE.Mesh(new THREE.BoxGeometry(9, 5, 6.5), wallMat)
    house.position.y = 2.5
    house.castShadow = true
    house.receiveShadow = true
    const roof = new THREE.Mesh(new THREE.ConeGeometry(7.1, 3.2, 4), roofMat)
    roof.position.y = 6.6
    roof.rotation.y = Math.PI / 4
    roof.scale.set(1, 1, 0.78)
    roof.castShadow = true
    const chimney = new THREE.Mesh(new THREE.BoxGeometry(0.9, 2.6, 0.9), roofMat)
    chimney.position.set(2.6, 7, 1.4)
    chimney.castShadow = true
    const windowMat = new THREE.MeshStandardMaterial({
      color: '#48403a',
      emissive: new THREE.Color('#ffb860'),
      emissiveIntensity: 0,
      roughness: 0.4,
    })
    const windows: THREE.Mesh[] = []
    for (const [x, y, z, ry] of [[-2.4, 2.6, 3.3, 0], [2.4, 2.6, 3.3, 0], [4.55, 2.8, 0, Math.PI / 2]] as const) {
      const w = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.7, 0.12), windowMat)
      w.position.set(x, y, z)
      w.rotation.y = ry
      windows.push(w)
      farm.add(w)
    }
    const lampTex = glowTexture('rgba(255,214,150,0.85)', 'rgba(255,170,80,0.25)')
    const porch = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: lampTex, color: '#ffc87d', blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 }),
    )
    porch.position.set(0, 3.4, 3.6)
    porch.scale.setScalar(9)
    const houseLight = new THREE.PointLight('#ffb866', 0, 26, 2)
    houseLight.position.set(0, 3, 4.2)
    farm.add(house, roof, chimney, porch, houseLight)
    group.add(farm)

    // ---- the barn ----
    const barn = new THREE.Group()
    barn.position.set(-34, groundY(-34, -12), -12)
    barn.rotation.y = 0.5
    const barnBoards = woodGrain('barn', '#9b4a3a', '#5c2a20')
    barnBoards.repeat.set(5, 2)
    const barnMat = new THREE.MeshStandardMaterial({
      map: barnBoards,
      normalMap: bumpyNormal('barn', { scale: 22, strength: 48 }),
      roughness: 0.94,
    })
    const barnBody = new THREE.Mesh(new THREE.BoxGeometry(11, 5.5, 7.5), barnMat)
    barnBody.position.y = 2.75
    barnBody.castShadow = true
    barnBody.receiveShadow = true
    const barnRoof = new THREE.Mesh(new THREE.ConeGeometry(5.6, 3.1, 4), roofMat)
    barnRoof.rotation.y = Math.PI / 4
    barnRoof.position.y = 7.05
    barnRoof.scale.set(1.42, 1, 0.96)
    barnRoof.castShadow = true
    barn.add(barnBody, barnRoof)
    group.add(barn)

    // ---- hay bales ----
    const bale = new THREE.CylinderGeometry(1.1, 1.1, 1.6, 28)
    const strawNormal = bumpyNormal('straw', { scale: 30, strength: 95 })
    strawNormal.repeat.set(7, 3)
    const baleMat = new THREE.MeshStandardMaterial({
      map: mottled('straw', '#c8ab5e', { dark: '#a28841', light: '#e0c87f', scale: 11, flecks: 1200 }),
      normalMap: strawNormal,
      roughness: 1,
    })
    for (let i = 0; i < 9; i++) {
      const x = -6 + r() * 42
      const z = 6 + r() * 34
      const b = new THREE.Mesh(bale, baleMat)
      b.rotation.z = Math.PI / 2
      b.rotation.x = r() * 6.28
      b.position.set(x, groundY(x, z) + 1.05, z)
      b.castShadow = true
      b.receiveShadow = true
      group.add(b)
    }

    // ---- the mill ----
    const mill = new THREE.Group()
    mill.position.set(38, groundY(38, -44), -44)
    const millSurf = surface('mill', '#cdc3ae', {
      dark: '#b8ae99', light: '#e4dbc6', repeat: 4, bump: 20, scale: 8, rough: [0.8, 1], flecks: 700,
    })
    const millMat = new THREE.MeshStandardMaterial({ ...millSurf, roughness: 0.95 })
    const tower = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 3.3, 12, 36), millMat)
    tower.position.y = 6
    tower.castShadow = true
    const cap = new THREE.Mesh(new THREE.ConeGeometry(2.6, 2.4, 28), roofMat)
    cap.position.y = 13
    cap.castShadow = true
    const sails = new THREE.Group()
    sails.position.set(0, 11.6, 3.1)
    const sailMat = new THREE.MeshStandardMaterial({
      map: woodGrain('sail', '#9b8868', '#5d4e38'),
      roughness: 0.9,
      side: THREE.DoubleSide,
    })
    for (let i = 0; i < 4; i++) {
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.22, 9, 0.14), sailMat)
      const cloth = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 7.6), sailMat)
      arm.position.y = 4.5
      cloth.position.set(0.95, 4.4, 0.02)
      const spoke = new THREE.Group()
      spoke.add(arm, cloth)
      spoke.rotation.z = (i / 4) * Math.PI * 2
      spoke.castShadow = true
      sails.add(spoke)
    }
    mill.add(tower, cap, sails)
    group.add(mill)

    // ---- the track, a pale ribbon through the crop ----
    const trackSurf = surface('track', '#9c8a66', {
      dark: '#7d6d4f', light: '#b5a583', repeat: 2, bump: 46, scale: 7, rough: [0.85, 1], flecks: 800,
    })
    const trackMat = new THREE.MeshStandardMaterial({ ...trackSurf, roughness: 1 })
    for (let i = 0; i < 70; i++) {
      const t = i / 70
      const x = -48 + t * 96
      const z = Math.sin(t * 3.2) * 26 - 4
      const slab = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.12, 2.6), trackMat)
      slab.position.set(x, groundY(x, z) + 0.06, z)
      slab.rotation.y = Math.cos(t * 3.2) * 0.6
      slab.receiveShadow = true
      group.add(slab)
      if (i % 6 === 0) {
        const post = new THREE.Mesh(
          new THREE.CylinderGeometry(0.09, 0.11, 1.3, 12),
          new THREE.MeshStandardMaterial({ color: '#6a573c', roughness: 0.95 }),
        )
        post.position.set(x + 2.6, groundY(x + 2.6, z + 1.8) + 0.65, z + 1.8)
        post.castShadow = true
        group.add(post)
      }
    }

    // ---- clouds ----
    const cloudTex = glowTexture('rgba(255,255,255,0.85)', 'rgba(255,255,255,0.35)')
    const clouds: THREE.Sprite[] = []
    for (let i = 0; i < 16; i++) {
      const c = new THREE.Sprite(new THREE.SpriteMaterial({ map: cloudTex, transparent: true, opacity: 0.5, depthWrite: false, fog: false }))
      c.position.set((r() - 0.5) * 260, 40 + r() * 36, (r() - 0.5) * 260)
      c.scale.set(50 + r() * 50, 16 + r() * 12, 1)
      clouds.push(c)
      group.add(c)
    }

    // ---- birds: a flock that goes up where you tap ----
    const BIRDS = 120
    const birdGeo = new THREE.BufferGeometry()
    const birdPos = new Float32Array(BIRDS * 3)
    birdGeo.setAttribute('position', new THREE.BufferAttribute(birdPos, 3))
    const birdMat = new THREE.PointsMaterial({ color: '#2c2a26', size: 0.6, transparent: true, opacity: 0, depthWrite: false, fog: true })
    const birds = new THREE.Points(birdGeo, birdMat)
    birds.frustumCulled = false
    group.add(birds)
    const flock = Array.from({ length: BIRDS }, () => ({ x: 0, y: -99, z: 0, vx: 0, vy: 0, vz: 0, phase: r() * 6.28 }))
    let flockUp = -99
    let clock = 0

    let night = 0

    return {
      group,
      taps: [land],
      update(dt, t) {
        clock = t
        uTime.value = t
        sails.rotation.z = t * 0.5

        for (let i = 0; i < clouds.length; i++) {
          clouds[i].position.x += dt * (1.2 + (i % 3) * 0.4)
          if (clouds[i].position.x > 150) clouds[i].position.x = -150
        }

        const age = t - flockUp
        if (age >= 0 && age < 14) {
          const p = birdGeo.attributes.position as THREE.BufferAttribute
          for (let i = 0; i < BIRDS; i++) {
            const b = flock[i]
            b.vy += (0.55 - b.vy) * dt * 0.6
            b.x += b.vx * dt
            b.y += (b.vy + Math.sin(t * 7 + b.phase) * 0.5) * dt
            b.z += b.vz * dt
            p.setXYZ(i, b.x, b.y, b.z)
          }
          p.needsUpdate = true
          birdMat.opacity = Math.min(1, age * 2) * Math.max(0, 1 - Math.max(0, age - 10) / 4)
        } else if (birdMat.opacity !== 0) {
          birdMat.opacity = 0
        }
      },
      apply(env: Env) {
        night = env.mood.stars
        const lit = Math.min(1, night * 1.3)
        for (const w of windows) (w.material as THREE.MeshStandardMaterial).emissiveIntensity = lit * 1.8
        ;(porch.material as THREE.SpriteMaterial).opacity = lit * 0.55
        houseLight.intensity = lit * 9
        landMat.color.copy(new THREE.Color('#6b7a3c')).lerp(env.fog, 0.12 + night * 0.2)
        for (const c of clouds) {
          const mat = c.material as THREE.SpriteMaterial
          mat.color.copy(env.skyLow).lerp(new THREE.Color('#ffffff'), 0.45 * (1 - night))
          mat.opacity = 0.18 + 0.35 * (1 - night)
        }
      },
      tap(point: THREE.Vector3) {
        flockUp = clock
        for (const b of flock) {
          const a = Math.random() * 6.28
          const d = Math.random() * 4
          b.x = point.x + Math.cos(a) * d
          b.y = point.y + 0.2 + Math.random() * 0.8
          b.z = point.z + Math.sin(a) * d
          b.vx = Math.cos(a) * (1.4 + Math.random() * 2.6)
          b.vz = Math.sin(a) * (1.4 + Math.random() * 2.6)
          b.vy = 2.6 + Math.random() * 2.4
        }
      },
      dispose() {
        cloudTex.dispose()
        lampTex.dispose()
      },
    }
  },
}
