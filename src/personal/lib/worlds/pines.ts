import * as THREE from 'three'
import type { WorldDef, WorldInstance } from './engine'
import type { Env, Mood } from './mood'
import { fbm, glowTexture, ridge, rng, roughen, vary } from './util'
import { bumpyNormal, noiseRoughness, tile, woodGrain } from './textures'
import { aurora } from './aurora'

const MOODS: Mood[] = [
  {
    name: 'blue hour',
    skyTop: '#1d3357', skyLow: '#9fb6cf', sunGlow: '#e8d2c4',
    fog: '#b8c6d6', fogNear: 30, fogFar: 185,
    sunAz: 128, sunEl: 9, sunColor: '#e6c9b4', sunInt: 1.5,
    hemiSky: '#9bb4d4', hemiGround: '#5b6a7d', hemiInt: 1.0,
    stars: 0.22, exposure: 1.02, bloom: 0.3,
  },
  {
    name: 'bright day',
    skyTop: '#2b78c4', skyLow: '#d8e9f5', sunGlow: '#fff6e2',
    fog: '#dfeaf3', fogNear: 55, fogFar: 300,
    sunAz: 38, sunEl: 27, sunColor: '#fff3e0', sunInt: 2.3,
    hemiSky: '#cfe2f4', hemiGround: '#9aa6b4', hemiInt: 0.95,
    stars: 0, exposure: 0.84, bloom: 0.11,
  },
  {
    name: 'alpenglow',
    skyTop: '#2a2a52', skyLow: '#f0a08a', sunGlow: '#ffc39a',
    fog: '#c0a0a6', fogNear: 46, fogFar: 235,
    sunAz: 206, sunEl: 7, sunColor: '#ffab84', sunInt: 2.2,
    hemiSky: '#8d8fb8', hemiGround: '#5d5566', hemiInt: 0.75,
    stars: 0.35, exposure: 0.96, bloom: 0.4,
  },
  {
    name: 'starlight',
    skyTop: '#040914', skyLow: '#0e1b33', sunGlow: '#d6e2ff',
    fog: '#0d1727', fogNear: 20, fogFar: 150,
    sunAz: 235, sunEl: 34, sunColor: '#aebbe6', sunInt: 0.7,
    hemiSky: '#2a3a5e', hemiGround: '#141c2a', hemiInt: 0.45,
    stars: 1, exposure: 1.3, bloom: 0.66,
  },
]

const MAX_TREES = 260

export const PINES: WorldDef = {
  id: 'pines',
  name: 'Snow Pines',
  blurb: 'A clearing in a winter forest: falling snow, a fire going, aurora once the stars are out.',
  tapHint: 'tap the snow to plant a pine',
  moods: MOODS,
  shadowSpan: 30,
  skyline: (u) => {
    // A ragged tree line with a ridge behind it.
    const trees = Math.abs(((u * 26) % 1) - 0.5) * 0.5
    return 0.1 + trees + Math.max(0, Math.sin(u * 4.3 + 0.7) * 0.3)
  },
  portals: [
    { to: 'arctic', at: [-11, 2.0, 5], rotY: 22, scale: 1.6 },
    { to: 'lake', at: [11, 2.0, 5], rotY: -22, scale: 1.6 },
  ],
  camera: { az: 18, el: 9, dist: 23, target: [0, 2, 0], minDist: 4, maxDist: 90, minEl: 2, maxEl: 60, drift: 0.9 },

  build(): WorldInstance {
    const group = new THREE.Group()
    const r = rng(776867)

    // ---- snow ground, gently drifted ----
    const groundGeo = new THREE.PlaneGeometry(260, 260, 130, 130)
    groundGeo.rotateX(-Math.PI / 2)
    const gpos = groundGeo.attributes.position as THREE.BufferAttribute
    for (let i = 0; i < gpos.count; i++) {
      const x = gpos.getX(i)
      const z = gpos.getZ(i)
      const d = Math.hypot(x, z)
      const drift = fbm(x * 0.045, z * 0.045, 4) * 1.1 + fbm(x * 0.012, z * 0.012, 2) * 3.2
      // Keep the clearing itself flat enough to stand in.
      gpos.setY(i, drift * Math.min(1, Math.max(0, (d - 7) / 16)))
    }
    gpos.needsUpdate = true
    groundGeo.computeVertexNormals()
    const grain = (() => {
      const c = document.createElement('canvas')
      c.width = c.height = 256
      const g = c.getContext('2d')!
      g.fillStyle = '#ffffff'
      g.fillRect(0, 0, 256, 256)
      for (let i = 0; i < 9000; i++) {
        const v = Math.random() > 0.5 ? 255 : 232
        g.fillStyle = `rgba(${v},${v},${v + 4},0.22)`
        g.beginPath()
        g.arc(Math.random() * 256, Math.random() * 256, 1 + Math.random() * 3, 0, 6.3)
        g.fill()
      }
      const t = new THREE.CanvasTexture(c)
      t.colorSpace = THREE.SRGBColorSpace
      t.wrapS = t.wrapT = THREE.RepeatWrapping
      t.repeat.set(55, 55)
      t.anisotropy = 8
      return t
    })()
    const snowNormal = bumpyNormal('snow', { scale: 13, strength: 26, octaves: 4 })
    const snowRough = noiseRoughness('snow', 0.46, 0.8, { scale: 10 })
    tile(130, snowNormal, snowRough)
    const snowMat = new THREE.MeshStandardMaterial({
      color: '#bcc9d8',
      map: grain,
      // Snow is not matte: the crust takes a sheen, and the drift normals are
      // what make a white field read as a surface rather than a blank.
      normalMap: snowNormal,
      normalScale: new THREE.Vector2(0.2, 0.2),
      roughnessMap: snowRough,
      metalness: 0,
    })
    const ground = new THREE.Mesh(groundGeo, snowMat)
    ground.receiveShadow = true
    group.add(ground)

    // ---- pines: trunk, three foliage cones, a cap of snow — all instanced ----
    const trunkGeo = new THREE.CylinderGeometry(0.17, 0.26, 2.2, 14)
    trunkGeo.translate(0, 1.1, 0)
    const trunkBark = woodGrain('pinebark', '#6a5440', '#2a1f16')
    trunkBark.repeat.set(3, 1)
    const trunkMat = new THREE.MeshStandardMaterial({
      map: trunkBark,
      normalMap: bumpyNormal('pinebark', { scale: 24, strength: 60 }),
      roughness: 0.96,
    })
    const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, MAX_TREES)

    // A smooth cone is a party hat. Roughening the shared geometry gives every
    // tier a ragged edge and broken shading, which is what reads as needles.
    const coneGeo = roughen(new THREE.ConeGeometry(1, 1, 20, 5), 3.2, 0.052, 7)
    coneGeo.translate(0, 0.5, 0)
    const needleNormal = bumpyNormal('needle', { scale: 22, strength: 70 })
    tile(3, needleNormal)
    const needleMat = new THREE.MeshStandardMaterial({
      color: '#3a5e44',
      normalMap: needleNormal,
      roughness: 0.92,
    })
    const foliage = new THREE.InstancedMesh(coneGeo, needleMat, MAX_TREES * 3)
    const capMat = new THREE.MeshStandardMaterial({ color: '#c6d2e0', normalMap: needleNormal, roughness: 0.55 })
    const caps = new THREE.InstancedMesh(coneGeo, capMat, MAX_TREES * 3)

    for (const m of [trunks, foliage, caps]) {
      m.castShadow = true
      m.receiveShadow = true
      m.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
      group.add(m)
    }

    const needleBase = new THREE.Color('#3a5e44')
    const trees: { x: number; z: number; s: number; rot: number; grown: number }[] = []
    const m4 = new THREE.Matrix4()
    const q = new THREE.Quaternion()
    const hide = new THREE.Matrix4().makeScale(0, 0, 0)

    function groundY(x: number, z: number) {
      const d = Math.hypot(x, z)
      const drift = fbm(x * 0.045, z * 0.045, 4) * 1.1 + fbm(x * 0.012, z * 0.012, 2) * 3.2
      return drift * Math.min(1, Math.max(0, (d - 7) / 16))
    }

    function writeTree(i: number) {
      const tree = trees[i]
      if (!tree) {
        trunks.setMatrixAt(i, hide)
        for (let k = 0; k < 3; k++) {
          foliage.setMatrixAt(i * 3 + k, hide)
          caps.setMatrixAt(i * 3 + k, hide)
        }
        return
      }
      const s = tree.s * tree.grown
      const y = groundY(tree.x, tree.z) - 0.1
      q.setFromEuler(new THREE.Euler(0, tree.rot, 0))
      m4.compose(new THREE.Vector3(tree.x, y, tree.z), q, new THREE.Vector3(s, s, s))
      trunks.setMatrixAt(i, m4)
      // Three skirts of needles, widest at the bottom.
      const tiers = [
        { y: 1.1, w: 2.0, h: 2.6 },
        { y: 2.6, w: 1.5, h: 2.2 },
        { y: 3.9, w: 0.95, h: 1.8 },
      ]
      for (let k = 0; k < 3; k++) {
        const tier = tiers[k]
        m4.compose(
          new THREE.Vector3(tree.x, y + tier.y * s, tree.z),
          q,
          new THREE.Vector3(tier.w * s, tier.h * s, tier.w * s),
        )
        foliage.setMatrixAt(i * 3 + k, m4)
        // The snow sits as a slightly smaller, flatter cone riding each tier.
        m4.compose(
          new THREE.Vector3(tree.x, y + (tier.y + tier.h * 0.56) * s, tree.z),
          q,
          // Narrow and shallow, so it caps the tier rather than banding it.
          new THREE.Vector3(tier.w * 0.52 * s, tier.h * 0.3 * s, tier.w * 0.52 * s),
        )
        caps.setMatrixAt(i * 3 + k, m4)
      }
    }

    function plant(x: number, z: number, grown: number) {
      if (trees.length >= MAX_TREES) return
      trees.push({ x, z, s: 0.75 + r() * 0.9, rot: r() * 6.28, grown })
      const i = trees.length - 1
      const c = vary(needleBase, r, 0.04, 0.1)
      for (let k = 0; k < 3; k++) foliage.setColorAt(i * 3 + k, c)
      writeTree(i)
      trunks.instanceMatrix.needsUpdate = true
      foliage.instanceMatrix.needsUpdate = true
      caps.instanceMatrix.needsUpdate = true
      if (foliage.instanceColor) foliage.instanceColor.needsUpdate = true
    }

    for (let i = 0; i < MAX_TREES; i++) writeTree(i)
    // A ring of forest around the clearing, thickening with distance.
    for (let i = 0; i < 205; i++) {
      const a = r() * 6.28
      const d = 11 + Math.pow(r(), 0.55) * 112
      plant(Math.sin(a) * d, Math.cos(a) * d, 1)
    }

    // ---- a far ridge of forest, dissolving into the fog ----
    const ridgeNormal = bumpyNormal('ridge', { scale: 18, strength: 28 })
    ridgeNormal.repeat.set(46, 16)
    const ridgeMat = new THREE.MeshStandardMaterial({
      color: '#45574f',
      normalMap: ridgeNormal,
      normalScale: new THREE.Vector2(0.45, 0.45),
      roughness: 1,
    })
    for (let i = 0; i < 40; i++) {
      const a = (i / 40) * Math.PI * 2 + r() * 0.1
      const d = 150 + r() * 70
      const h = 18 + r() * 34
      const cone = new THREE.Mesh(ridge(h * (1.1 + r()), h, i + 4, 40, 12), ridgeMat)
      cone.position.set(Math.sin(a) * d, h / 2 - 6, Math.cos(a) * d)
      cone.rotation.y = r() * 6.28
      group.add(cone)
    }

    // ---- the fire: stones, logs, flame sprites, a flickering light ----
    const fire = new THREE.Group()
    const stoneNormal = bumpyNormal('firestone', { scale: 14, strength: 70 })
    tile(2, stoneNormal)
    const stoneMat = new THREE.MeshStandardMaterial({ color: '#6b6a68', normalMap: stoneNormal, roughness: 0.95 })
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2
      const s = new THREE.Mesh(roughen(new THREE.IcosahedronGeometry(0.3, 4), 1.2, 0.09, i + 2), stoneMat)
      s.position.set(Math.sin(a) * 1.15, 0.05, Math.cos(a) * 1.15)
      s.scale.set(1, 0.75, 1)
      s.castShadow = true
      s.receiveShadow = true
      fire.add(s)
    }
    const logMat = new THREE.MeshStandardMaterial({ color: '#3b2a1e', roughness: 0.95 })
    for (let i = 0; i < 4; i++) {
      const log = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 1.5, 14), logMat)
      log.position.set(0, 0.16, 0)
      log.rotation.set(Math.PI / 2 - 0.3, (i / 4) * Math.PI * 2, 0)
      log.castShadow = true
      fire.add(log)
    }
    const flameTex = glowTexture('rgba(255,236,170,0.98)', 'rgba(255,135,40,0.42)')
    const flames: THREE.Sprite[] = []
    for (let i = 0; i < 7; i++) {
      const sp = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: flameTex, color: i < 3 ? '#ffd089' : '#ff8a35', blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }),
      )
      sp.position.set((r() - 0.5) * 0.25, 0.4 + i * 0.18, (r() - 0.5) * 0.25)
      sp.scale.setScalar(1.7 - i * 0.1)
      flames.push(sp)
      fire.add(sp)
    }
    const fireLight = new THREE.PointLight('#ff9b45', 8, 38, 2)
    fireLight.position.set(0, 1.1, 0)
    fire.add(fireLight)
    group.add(fire)

    // Sparks lifting off the fire.
    const sparkN = 90
    const sparkPos = new Float32Array(sparkN * 3)
    const sparkSeed = new Float32Array(sparkN * 2)
    for (let i = 0; i < sparkN; i++) {
      sparkSeed[i * 2] = r()
      sparkSeed[i * 2 + 1] = 0.6 + r() * 1.5
    }
    const sparkGeo = new THREE.BufferGeometry()
    sparkGeo.setAttribute('position', new THREE.BufferAttribute(sparkPos, 3))
    const sparks = new THREE.Points(
      sparkGeo,
      new THREE.PointsMaterial({
        map: glowTexture('rgba(255,214,150,0.95)', 'rgba(255,140,50,0.3)'),
        size: 0.22,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        fog: false,
      }),
    )
    group.add(sparks)

    // ---- falling snow ----
    const snowN = 2600
    const snowPos = new Float32Array(snowN * 3)
    const snowSeed = new Float32Array(snowN * 2)
    for (let i = 0; i < snowN; i++) {
      snowPos[i * 3] = (r() - 0.5) * 150
      snowPos[i * 3 + 1] = r() * 44
      snowPos[i * 3 + 2] = (r() - 0.5) * 150
      snowSeed[i * 2] = 0.7 + r() * 1.5
      snowSeed[i * 2 + 1] = r() * 6.28
    }
    const snowGeo = new THREE.BufferGeometry()
    snowGeo.setAttribute('position', new THREE.BufferAttribute(snowPos, 3))
    const snowfallMat = new THREE.PointsMaterial({
      map: glowTexture('rgba(255,255,255,0.95)', 'rgba(255,255,255,0.3)'),
      size: 0.21,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      fog: true,
    })
    const snowfall = new THREE.Points(snowGeo, snowfallMat)
    group.add(snowfall)

    const sky = aurora()
    group.add(sky.mesh)

    const growing: number[] = []
    let night = 0

    return {
      group,
      taps: [ground],
      update(dt, t) {
        sky.uniforms.uTime.value = t

        // snow falls and wraps
        const sp = snowGeo.attributes.position as THREE.BufferAttribute
        for (let i = 0; i < snowN; i++) {
          const speed = snowSeed[i * 2]
          let y = sp.getY(i) - speed * dt * 1.5
          if (y < 0) y += 44
          sp.setXYZ(
            i,
            snowPos[i * 3] + Math.sin(t * 0.5 * speed + snowSeed[i * 2 + 1]) * 1.4,
            y,
            snowPos[i * 3 + 2] + Math.cos(t * 0.42 * speed + snowSeed[i * 2 + 1]) * 1.4,
          )
        }
        sp.needsUpdate = true

        // fire
        const flick = 0.82 + 0.18 * Math.sin(t * 9.3) + 0.1 * Math.sin(t * 21.7)
        fireLight.intensity = (4 + night * 16) * (0.8 + flick * 0.35)
        for (let i = 0; i < flames.length; i++) {
          const f = flames[i]
          const w = 1.5 - i * 0.11
          f.scale.setScalar(w * (0.85 + 0.25 * Math.sin(t * (6 + i) + i)) * flick)
          f.position.x = Math.sin(t * (2.1 + i * 0.3) + i) * 0.09
          f.position.z = Math.cos(t * (1.7 + i * 0.4) + i) * 0.09
          f.position.y = 0.42 + i * 0.2 + Math.sin(t * 3 + i) * 0.05
        }
        const spk = sparkGeo.attributes.position as THREE.BufferAttribute
        for (let i = 0; i < sparkN; i++) {
          const life = (t * sparkSeed[i * 2 + 1] * 0.35 + sparkSeed[i * 2]) % 1
          spk.setXYZ(
            i,
            Math.sin(t * 1.5 + i) * (0.2 + life * 1.6),
            0.4 + life * 6.5,
            Math.cos(t * 1.3 + i) * (0.2 + life * 1.6),
          )
        }
        spk.needsUpdate = true

        // trees planted by tapping come up over a second or so
        if (growing.length) {
          for (let n = growing.length - 1; n >= 0; n--) {
            const i = growing[n]
            const tree = trees[i]
            tree.grown = Math.min(1, tree.grown + dt * 0.9)
            writeTree(i)
            if (tree.grown >= 1) growing.splice(n, 1)
          }
          trunks.instanceMatrix.needsUpdate = true
          foliage.instanceMatrix.needsUpdate = true
          caps.instanceMatrix.needsUpdate = true
        }
      },
      apply(env: Env) {
        night = env.mood.stars
        sky.uniforms.uOpacity.value = Math.max(0, night - 0.25) * 0.9
        snowfallMat.opacity = 0.55 + 0.35 * (1 - night)
        for (const f of flames) (f.material as THREE.SpriteMaterial).opacity = 0.45 + night * 0.55
        // Snow takes the colour of whatever light is on it.
        snowMat.color.copy(new THREE.Color('#bcc9d8')).lerp(env.skyLow, 0.3)
        capMat.color.copy(new THREE.Color('#c6d2e0')).lerp(env.skyLow, 0.25)
      },
      tap(point: THREE.Vector3) {
        if (Math.hypot(point.x, point.z) < 2.4) return
        plant(point.x, point.z, 0.04)
        growing.push(trees.length - 1)
      },
      dispose() {
        grain.dispose()
        flameTex.dispose()
        ;(sky.mesh.material as THREE.Material).dispose()
      },
    }
  },
}
