import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { pbr, scatter, type Placement } from './assets'
import { laundry, signTexture, type PoleAt } from './props'
import { glowTexture, rng } from './util'

/**
 * Buildings, assembled from parts.
 *
 * Shells (walls, slabs, roofs) are merged per material into a few meshes;
 * the parts there are hundreds of — windows, doors, air-con units, lights —
 * are instanced across a whole estate. Boxes carry UVs in metres, so a
 * plaster or brick texture keeps its real scale on every wall.
 */

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z)

/** A box whose UVs are in metres on every face. */
export function mbox(w: number, h: number, d: number) {
  const g = new THREE.BoxGeometry(w, h, d)
  const uv = g.attributes.uv as THREE.BufferAttribute
  const dims: [number, number][] = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]]
  for (let f = 0; f < 6; f++) {
    for (let i = 0; i < 4; i++) {
      const k = f * 4 + i
      uv.setXY(k, uv.getX(k) * dims[f][0], uv.getY(k) * dims[f][1])
    }
  }
  return g
}

/** Collects geometry by material and merges it. */
export class Kit {
  private parts = new Map<string, THREE.BufferGeometry[]>()
  add(key: string, geo: THREE.BufferGeometry, m?: THREE.Matrix4) {
    let g = geo.index ? geo.toNonIndexed() : geo.clone()
    if (m) g.applyMatrix4(m)
    if (!g.attributes.uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2))
    if (!g.attributes.normal) g.computeVertexNormals()
    for (const n of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(n)) g.deleteAttribute(n)
    g = g as THREE.BufferGeometry
    if (!this.parts.has(key)) this.parts.set(key, [])
    this.parts.get(key)!.push(g)
    return this
  }
  /** A metre-UV box, centred at (x, y, z), turned `rot` about the vertical. */
  box(key: string, w: number, h: number, d: number, x: number, y: number, z: number, rot = 0, frame?: THREE.Matrix4) {
    const m = new THREE.Matrix4().compose(V(x, y, z), new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), rot), V(1, 1, 1))
    if (frame) m.premultiply(frame)
    return this.add(key, mbox(w, h, d), m)
  }
  meshes(mats: Record<string, THREE.Material>, shadows = true) {
    const out: THREE.Mesh[] = []
    for (const [k, list] of this.parts) {
      const mat = mats[k]
      if (!mat || !list.length) continue
      const g = mergeGeometries(list)
      if (!g) continue
      g.computeBoundingSphere()
      const mesh = new THREE.Mesh(g, mat)
      mesh.castShadow = shadows
      mesh.receiveShadow = true
      out.push(mesh)
    }
    return out
  }
}

/** Instances collected by kind across a whole estate, then built at once. */
class Batch {
  private lists = new Map<string, { m: THREE.Matrix4; c?: THREE.Color }[]>()
  put(key: string, m: THREE.Matrix4, c?: THREE.Color) {
    if (!this.lists.has(key)) this.lists.set(key, [])
    this.lists.get(key)!.push({ m, c })
  }
  build(parent: THREE.Object3D, key: string, geo: THREE.BufferGeometry, mat: THREE.Material, cast = true) {
    const list = this.lists.get(key)
    if (!list?.length) return null
    const mesh = new THREE.InstancedMesh(geo, mat, list.length)
    list.forEach((e, i) => {
      mesh.setMatrixAt(i, e.m)
      if (e.c) mesh.setColorAt(i, e.c)
    })
    mesh.castShadow = cast
    mesh.receiveShadow = true
    mesh.computeBoundingSphere()
    parent.add(mesh)
    return mesh
  }
}

/**
 * Glass that is lit from inside after dark. Each instance's colour is the
 * light in that room — warm, cool, the blue of a television, or none — and
 * `uLight` turns the whole lot up as the evening comes on.
 */
export function windowGlass(uLight: { value: number }, base = '#2a3238') {
  const m = new THREE.MeshPhysicalMaterial({ color: base, roughness: 0.06, metalness: 0.1, clearcoat: 1, envMapIntensity: 1.3 })
  const prev = m.onBeforeCompile
  m.onBeforeCompile = (shader, renderer) => {
    prev.call(m, shader, renderer)
    shader.uniforms.uLight = uLight
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform float uLight;')
      .replace('#include <color_fragment>', '')
      .replace(
        '#include <emissivemap_fragment>',
        `#if defined( USE_INSTANCING_COLOR ) || defined( USE_COLOR )\n totalEmissiveRadiance = vColor.rgb * uLight;\n#endif`,
      )
  }
  const key = m.customProgramCacheKey.bind(m)
  m.customProgramCacheKey = () => `${key()}|winglass`
  return m
}

const ROOM_LIGHTS = ['#ffd9a0', '#ffe6c0', '#fff3e0', '#e8f0ff', '#ffcf8a', '#bcd4ff']
function roomLight(r: () => number, lit = 0.55) {
  if (r() > lit) return new THREE.Color(0, 0, 0)
  const c = new THREE.Color(ROOM_LIGHTS[Math.floor(r() * ROOM_LIGHTS.length)])
  return c.multiplyScalar(0.6 + r() * 0.8)
}

// ---------------------------------------------------------------------------
// HDB estate
// ---------------------------------------------------------------------------

export type BlockSpec = {
  x: number
  z: number
  /** Turn, radians. Corridors face local +z. */
  rot: number
  floors: number
  units: number
  number: string
  scheme: number
}

const SCHEMES = [
  { wall: '#efe8da', accent: '#3d7aa3', band: '#d9d2c2' },
  { wall: '#f0e9dc', accent: '#c0663a', band: '#ded3c0' },
  { wall: '#e8eee6', accent: '#4f8f62', band: '#d3dbd0' },
  { wall: '#f3eee4', accent: '#d39a35', band: '#e2d8c6' },
  { wall: '#ebe9f0', accent: '#76689f', band: '#d6d3de' },
]

const UNIT_W = 7.2
const DEPTH = 9
const CORR = 1.9
const VOID = 3.4
const STOREY = 2.8

/** The height of a block's roof, for placing things relative to it. */
export const blockHeight = (floors: number) => VOID + floors * STOREY

/**
 * A neighbourhood of HDB slab blocks.
 *
 * Each block stands on its void deck — open, pillared, lit by tubes after
 * dark, with the letterboxes by the lift — and has a common corridor along
 * every floor behind a painted parapet, a lift core rising past the roof to
 * the motor room and water tank, the block number painted on the gable, and
 * on the back the bedroom windows, air-con units on their ledges and, under
 * the service-yard windows, bamboo poles with the washing out.
 */
export function hdbEstate(blocks: BlockSpec[], seed = 11) {
  const r = rng(seed)
  const group = new THREE.Group()
  const uLight = { value: 0 }
  const batch = new Batch()
  const poles: PoleAt[] = []
  const pots: Placement[] = []
  const kits = new Map<number, Kit>()
  const common = new Kit()
  const numberTextures: THREE.Texture[] = []
  const up = V(0, 1, 0)

  for (const b of blocks) {
    const kit = kits.get(b.scheme) ?? new Kit()
    kits.set(b.scheme, kit)
    const L = b.units * UNIT_W
    const top = blockHeight(b.floors)
    const frame = new THREE.Matrix4().compose(V(b.x, 0, b.z), new THREE.Quaternion().setFromAxisAngle(up, b.rot), V(1, 1, 1))
    const at = (x: number, y: number, z: number, rot = 0, s = V(1, 1, 1)) =>
      new THREE.Matrix4().compose(V(x, y, z), new THREE.Quaternion().setFromAxisAngle(up, rot), s).premultiply(frame)
    const box = (key: string, w: number, h: number, d: number, x: number, y: number, z: number) => (key === 'concrete' || key === 'floor' || key === 'roof' ? common : kit).box(key, w, h, d, x, y, z, 0, frame)

    // ---- shell ----
    box('wall', L, top - VOID, 0.22, 0, VOID + (top - VOID) / 2, -DEPTH - 0.11)
    box('wall', L, top - VOID, 0.2, 0, VOID + (top - VOID) / 2, -0.1)
    for (const s of [-1, 1]) box('wall', 0.3, top - VOID + 0.4, DEPTH + CORR + 0.3, s * (L / 2 + 0.15), VOID + (top - VOID) / 2 + 0.2, -DEPTH / 2 + CORR / 2)
    // Floors, corridor slabs and painted parapets, one per storey.
    for (let f = 0; f <= b.floors; f++) {
      const y = VOID + f * STOREY
      box('concrete', L, 0.28, DEPTH + CORR + 0.1, 0, y - 0.14, -DEPTH / 2 + CORR / 2)
      // A ledge round the back at every floor: the horizontal lines of a slab block.
      box('band', L + 0.3, 0.16, 0.36, 0, y - 0.08, -DEPTH - 0.3)
      if (f < b.floors) box(f % 2 ? 'accent' : 'band', L, 1.05, 0.16, 0, y + 0.52, CORR - 0.08)
    }
    // The roof, its parapet, the lift core with motor room and water tank.
    box('roof', L + 0.4, 0.35, DEPTH + CORR + 0.4, 0, top + 0.17, -DEPTH / 2 + CORR / 2)
    box('band', L + 0.4, 0.9, 0.18, 0, top + 0.8, CORR + 0.1)
    box('band', L + 0.4, 0.9, 0.18, 0, top + 0.8, -DEPTH - 0.1)
    box('accent', 3.4, top + 3.2, 2.8, 0, (top + 3.2) / 2, CORR + 1.4)
    box('concrete', 5.5, 2.6, 3.8, L * 0.3, top + 1.6, -DEPTH / 2)
    box('concrete', 3.2, 2.6, 3.2, 0, top + 4.5, CORR + 1.0)
    // Vertical fins between the units, front and back.
    for (let u = 0; u <= b.units; u++) {
      const x = -L / 2 + u * UNIT_W
      if (u % 2 === 0) box('accent', 0.45, top - VOID + 1.2, 0.5, x, VOID + (top - VOID) / 2 + 0.6, CORR + 0.05)
      box('band', 0.3, top - VOID, 0.42, x, VOID + (top - VOID) / 2, -DEPTH - 0.33)
    }

    // ---- void deck ----
    common.box('floor', L + 2, 0.16, DEPTH + CORR + 2, 0, 0.08, -DEPTH / 2 + CORR / 2, 0, frame)
    for (let u = 0; u <= b.units; u++) {
      for (const z of [-DEPTH + 0.4, -DEPTH / 2, -0.3, CORR - 0.3]) {
        batch.put('pillar', at(-L / 2 + u * UNIT_W, VOID / 2, z))
      }
    }
    for (let u = 0; u < b.units; u++) {
      for (const z of [-DEPTH * 0.72, -DEPTH * 0.28]) batch.put('tube', at(-L / 2 + (u + 0.5) * UNIT_W, VOID - 0.32, z))
    }
    // Letterboxes by the lift, a stone table with its stools.
    batch.put('letterbox', at(-3.2, 1.0, -0.45))
    const tx = L * 0.25
    batch.put('table', at(tx, 0.4, -DEPTH / 2))
    for (let k = 0; k < 4; k++) {
      const a = (k / 4) * Math.PI * 2 + 0.4
      batch.put('stool', at(tx + Math.cos(a) * 0.85, 0.22, -DEPTH / 2 + Math.sin(a) * 0.85))
    }

    // ---- the block number, on both gable ends ----
    const numTex = signTexture([`BLK ${b.number}`], { bg: SCHEMES[b.scheme].wall, fg: SCHEMES[b.scheme].accent, w: 256, h: 256, size: 70 })
    numberTextures.push(numTex)
    const numMat = new THREE.MeshStandardMaterial({ map: numTex, roughness: 0.9 })
    for (const s of [-1, 1]) {
      const plate = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 4.2), numMat)
      plate.applyMatrix4(at(s * (L / 2 + 0.31), top - 3.2, -DEPTH / 2 + CORR / 2, s * Math.PI / 2))
      group.add(plate)
    }

    // ---- per unit, per floor ----
    for (let f = 0; f < b.floors; f++) {
      const y = VOID + f * STOREY
      for (let u = 0; u < b.units; u++) {
        const x0 = -L / 2 + u * UNIT_W
        // Front: door with its gate, the kitchen window, a light on the corridor ceiling.
        batch.put('door', at(x0 + 1.6, y + 1.05, 0.02))
        batch.put('gate', at(x0 + 1.6, y + 1.05, 0.08))
        batch.put('frame', at(x0 + 4.4, y + 1.55, 0.03, 0, V(1.4, 1.0, 1)))
        batch.put('glass', at(x0 + 4.4, y + 1.55, 0.065, 0, V(1.3, 0.9, 1)), roomLight(r, 0.5))
        batch.put('grille', at(x0 + 4.4, y + 1.55, 0.12, 0, V(1.3, 0.9, 1)))
        batch.put('clight', at(x0 + 3.6, y + STOREY - 0.32, CORR / 2))
        if (r() < 0.3) pots.push({ ...worldAt(frame, x0 + 2.6 + r() * 1.5, y, CORR - 0.45), rot: r() * 6, scale: 0.7 + r() * 0.4 })
        // Back: living room, two bedrooms, the service yard.
        const rear = -DEPTH - 0.24
        const wins: [number, number, number][] = [[1.4, 1.5, 1.3], [3.3, 1.1, 1.2], [5.0, 1.1, 1.2]]
        for (const [wx, ww, wh] of wins) {
          batch.put('frame', at(x0 + wx, y + 1.6, rear, Math.PI, V(ww + 0.1, wh + 0.1, 1)))
          batch.put('glass', at(x0 + wx, y + 1.6, rear - 0.035, Math.PI, V(ww, wh, 1)), roomLight(r, 0.55))
          if (wx > 2 && r() < 0.6) {
            batch.put('ledge', at(x0 + wx, y + 0.62, rear - 0.35))
            batch.put('aircon', at(x0 + wx + (r() - 0.5) * 0.3, y + 0.98, rear - 0.33, Math.PI))
          }
        }
        // The service yard window, and the poles beneath it.
        batch.put('frame', at(x0 + 6.4, y + 1.8, rear, Math.PI, V(0.9, 0.9, 1)))
        batch.put('glass', at(x0 + 6.4, y + 1.8, rear - 0.035, Math.PI, V(0.8, 0.8, 1)), roomLight(r, 0.3))
        if (r() < 0.62) {
          const n = 2 + Math.floor(r() * 2)
          for (let k = 0; k < n; k++) {
            const p = worldAt(frame, x0 + 5.85 + k * 0.42, y + 1.12, rear - 0.05)
            poles.push({ ...p, dir: b.rot + Math.PI / 2, len: 2.2 + r() * 0.6 })
          }
        }
      }
    }
  }

  // ---- materials ----
  const plaster = (c: string) => {
    const m = pbr('plaster', { color: c, normalScale: 0.5, paint: 0.4 })
    for (const t of [m.map, m.normalMap, m.aoMap]) t?.repeat.set(1 / 3, 1 / 3)
    return m
  }
  // Gloss paint over the same render: the 'painted' scan is weathered green metal.
  const painted = (c: string) => {
    const m = pbr('plaster', { color: c, normalScale: 0.3, roughness: 0.75, paint: 0.25 })
    for (const t of [m.map, m.normalMap, m.aoMap]) t?.repeat.set(1 / 2.5, 1 / 2.5)
    return m
  }
  const concrete = pbr('concrete', { color: '#d8d4cc' })
  for (const t of [concrete.map, concrete.normalMap, concrete.aoMap]) t?.repeat.set(1 / 3, 1 / 3)
  const floorMat = pbr('voidfloor', { color: '#cfc9be' })
  for (const t of [floorMat.map, floorMat.normalMap, floorMat.aoMap]) t?.repeat.set(1 / 2, 1 / 2)
  for (const [scheme, kit] of kits) {
    const s = SCHEMES[scheme]
    for (const m of kit.meshes({ wall: plaster(s.wall), accent: painted(s.accent), band: painted(s.band) })) group.add(m)
  }
  for (const m of common.meshes({ concrete, floor: floorMat, roof: concrete })) group.add(m)

  const alu = new THREE.MeshStandardMaterial({ color: '#b9bcbf', metalness: 0.85, roughness: 0.35 })
  const glass = windowGlass(uLight)
  batch.build(group, 'frame', new THREE.BoxGeometry(1, 1, 0.06), alu, false)
  batch.build(group, 'glass', new THREE.PlaneGeometry(1, 1).rotateY(Math.PI).rotateY(Math.PI), glass, false)
  // A grille: thin bars over the kitchen window and in front of every door.
  const gc = document.createElement('canvas')
  gc.width = gc.height = 64
  const gg = gc.getContext('2d')!
  gg.strokeStyle = '#ffffff'
  gg.lineWidth = 3
  for (let i = 4; i < 64; i += 12) {
    gg.beginPath()
    gg.moveTo(i, 0)
    gg.lineTo(i, 64)
    gg.stroke()
  }
  gg.strokeRect(1, 1, 62, 62)
  const grilleTex = new THREE.CanvasTexture(gc)
  const grilleMat = new THREE.MeshStandardMaterial({ color: '#3a3d40', alphaMap: grilleTex, alphaTest: 0.5, metalness: 0.6, roughness: 0.5, side: THREE.DoubleSide })
  batch.build(group, 'grille', new THREE.PlaneGeometry(1, 1), grilleMat, false)
  batch.build(group, 'gate', new THREE.PlaneGeometry(1.05, 2.1), grilleMat, false)
  const doorMat = pbr('planks', { color: '#8a5a35', repeat: [1, 2] })
  batch.build(group, 'door', new THREE.BoxGeometry(1.0, 2.05, 0.05), doorMat, false)
  const lamp = new THREE.MeshStandardMaterial({ color: '#f4f4f0', emissive: '#f2f6ff', emissiveIntensity: 0 })
  batch.build(group, 'clight', new THREE.BoxGeometry(0.9, 0.06, 0.12), lamp, false)
  batch.build(group, 'tube', new THREE.BoxGeometry(1.2, 0.05, 0.1), lamp, false)
  batch.build(group, 'pillar', mbox(0.55, VOID, 0.55), concrete)
  const ledgeMat = concrete
  batch.build(group, 'ledge', mbox(1.2, 0.1, 0.6), ledgeMat)
  // The air-con condensers: a pale box with a dark round fan grille.
  const ac = document.createElement('canvas')
  ac.width = 128
  ac.height = 96
  const ag = ac.getContext('2d')!
  ag.fillStyle = '#e6e6e2'
  ag.fillRect(0, 0, 128, 96)
  ag.fillStyle = '#2b2d30'
  ag.beginPath()
  ag.arc(54, 48, 36, 0, Math.PI * 2)
  ag.fill()
  ag.strokeStyle = '#8f9396'
  ag.lineWidth = 2
  for (let rr = 8; rr < 36; rr += 7) {
    ag.beginPath()
    ag.arc(54, 48, rr, 0, Math.PI * 2)
    ag.stroke()
  }
  ag.fillStyle = '#cfcfca'
  ag.fillRect(100, 10, 20, 76)
  const acTex = new THREE.CanvasTexture(ac)
  acTex.colorSpace = THREE.SRGBColorSpace
  const acMat = [
    new THREE.MeshStandardMaterial({ color: '#dcdcd8', roughness: 0.5 }),
    new THREE.MeshStandardMaterial({ color: '#dcdcd8', roughness: 0.5 }),
    new THREE.MeshStandardMaterial({ color: '#e2e2de', roughness: 0.5 }),
    new THREE.MeshStandardMaterial({ color: '#a9a9a5', roughness: 0.6 }),
    new THREE.MeshStandardMaterial({ map: acTex, roughness: 0.5 }),
    new THREE.MeshStandardMaterial({ color: '#dcdcd8', roughness: 0.5 }),
  ]
  const acMesh = batch.build(group, 'aircon', new THREE.BoxGeometry(0.85, 0.6, 0.32), acMat[0])
  if (acMesh) (acMesh as THREE.Mesh).material = acMat
  const lbTex = signTexture([''], { bg: '#7b8794', w: 64, h: 64 })
  batch.build(group, 'letterbox', new THREE.BoxGeometry(2.4, 1.6, 0.4), new THREE.MeshStandardMaterial({ map: lbTex, color: '#8c97a3', metalness: 0.5, roughness: 0.45 }))
  const stone = pbr('stonetile', { color: '#bdb6aa' })
  batch.build(group, 'table', new THREE.CylinderGeometry(0.55, 0.3, 0.8, 18), stone)
  batch.build(group, 'stool', new THREE.CylinderGeometry(0.2, 0.17, 0.44, 12), stone)

  group.add(laundry(poles, seed + 1))
  void scatter(group, 'potted', pots, { whole: true, fit: 0.9 })

  return {
    group,
    blocks,
    setNight(k: number) {
      uLight.value = k * 1.7
      lamp.emissiveIntensity = k * 2.2
    },
    dispose() {
      for (const t of numberTextures) t.dispose()
      grilleTex.dispose()
      acTex.dispose()
    },
  }
}

/** A point in a block's frame, in the world. */
function worldAt(frame: THREE.Matrix4, x: number, y: number, z: number) {
  const p = V(x, y, z).applyMatrix4(frame)
  return { x: p.x, y: p.y, z: p.z }
}

// ---------------------------------------------------------------------------
// Kopitiam
// ---------------------------------------------------------------------------

/**
 * A neighbourhood coffee shop: a zinc-roofed pavilion on a terrazzo floor,
 * a row of stalls along the back each under its own lit signboard, round
 * marble tables with plastic chairs, ceiling fans turning, and the tube
 * lights coming on after dark.
 */
export function kopitiam(seed = 5) {
  const r = rng(seed)
  const g = new THREE.Group()
  const W = 18
  const D = 12
  const H = 3.6
  const kit = new Kit()
  // Floor, columns, the back wall, the roof.
  kit.box('floor', W, 0.2, D, 0, 0.1, 0)
  for (let i = 0; i <= 4; i++) for (const z of [-D / 2 + 0.3, D / 2 - 0.3]) kit.box('col', 0.45, H, 0.45, -W / 2 + 0.3 + i * ((W - 0.6) / 4), H / 2, z)
  kit.box('wall', W, H, 0.25, 0, H / 2, -D / 2 - 0.1)
  kit.box('tile', W, 1.2, 0.05, 0, 0.8, -D / 2 + 0.05)
  // A hipped roof of corrugated sheet.
  const roofGeo = new THREE.ConeGeometry(1, 1, 4, 1, true).rotateY(Math.PI / 4)
  roofGeo.scale((W + 2.4) * 0.707, 2.4, (D + 2.4) * 0.707)
  const uv = roofGeo.attributes.uv as THREE.BufferAttribute
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 20, uv.getY(i) * 4)
  kit.add('roof', roofGeo, new THREE.Matrix4().makeTranslation(0, H + 1.2, 0))
  kit.box('beam', W + 0.4, 0.35, 0.3, 0, H, D / 2 - 0.3)
  kit.box('beam', W + 0.4, 0.35, 0.3, 0, H, -D / 2 + 0.3)

  // Stalls along the back: a counter, a glass display, a lit signboard each.
  const stalls = ['KOPI · TEH · MILO', 'CHICKEN RICE', 'FISHBALL NOODLE', 'ZI CHAR', 'ROTI PRATA']
  const signMats: THREE.MeshStandardMaterial[] = []
  const textures: THREE.Texture[] = []
  const colours = ['#b3261e', '#1d5aa6', '#1f7a4a', '#c46a1c', '#6a2d8f']
  stalls.forEach((name, i) => {
    const x = -W / 2 + 1.8 + i * 3.6
    kit.box('steel', 3.2, 1.0, 0.7, x, 0.6, -D / 2 + 1.4)
    kit.box('glassbox', 1.4, 0.5, 0.6, x - 0.6, 1.35, -D / 2 + 1.4)
    kit.box('wall', 0.12, H - 0.6, 2.4, x + 1.75, (H - 0.6) / 2 + 0.1, -D / 2 + 1.2)
    const tex = signTexture([name], { bg: colours[i], fg: '#fff6d8', w: 512, h: 96 })
    textures.push(tex)
    const m = new THREE.MeshStandardMaterial({ map: tex, emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: 0.15, roughness: 0.5 })
    signMats.push(m)
    const sign = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.6, 0.12), m)
    sign.position.set(x, H - 0.45, -D / 2 + 0.95)
    g.add(sign)
  })
  const front = signTexture(['HUAT KEE COFFEESHOP'], { bg: '#f3e9cf', fg: '#a3221b', w: 1024, h: 128, border: '#a3221b' })
  textures.push(front)
  const frontMat = new THREE.MeshStandardMaterial({ map: front, emissive: '#ffffff', emissiveMap: front, emissiveIntensity: 0.1 })
  signMats.push(frontMat)
  const frontSign = new THREE.Mesh(new THREE.BoxGeometry(9, 0.9, 0.15), frontMat)
  frontSign.position.set(0, H + 0.55, D / 2 + 0.6)
  g.add(frontSign)

  const terrazzo = pbr('terrazzo', { color: '#d9d4ca' })
  for (const t of [terrazzo.map, terrazzo.normalMap, terrazzo.aoMap]) t?.repeat.set(0.5, 0.5)
  const cream = pbr('plaster', { color: '#efe6cf', normalScale: 0.4, paint: 0.3 })
  const roof = pbr('corrugated', { color: '#a9b0b3', metalness: 0.6, paint: 0.45 })
  roof.side = THREE.DoubleSide
  const st = new THREE.MeshStandardMaterial({ color: '#c6cacd', metalness: 1, roughness: 0.3 })
  const glassBox = new THREE.MeshPhysicalMaterial({ color: '#dde8ec', roughness: 0.05, transparent: true, opacity: 0.3, depthWrite: false })
  const tile = pbr('stonetile', { color: '#e9eef0' })
  for (const m of kit.meshes({ floor: terrazzo, col: cream, wall: cream, roof, beam: cream, steel: st, glassbox: glassBox, tile })) g.add(m)

  // Tables and chairs.
  const tablePlaces: [number, number][] = []
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) tablePlaces.push([-6 + i * 4 + (r() - 0.5) * 0.4, -1.2 + j * 2.8 + (r() - 0.5) * 0.4])
  const marble = new THREE.MeshStandardMaterial({ color: '#f1efea', roughness: 0.18 })
  const black = new THREE.MeshStandardMaterial({ color: '#1e1e1e', roughness: 0.5, metalness: 0.4 })
  const top = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.5, 0.5, 0.04, 24), marble, tablePlaces.length)
  const stem = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.05, 0.25, 0.72, 10), black, tablePlaces.length)
  const chairs: Placement[] = []
  tablePlaces.forEach(([x, z], i) => {
    top.setMatrixAt(i, new THREE.Matrix4().makeTranslation(x, 0.94, z))
    stem.setMatrixAt(i, new THREE.Matrix4().makeTranslation(x, 0.56, z))
    const n = 3 + Math.floor(r() * 2)
    for (let k = 0; k < n; k++) {
      const a = (k / n) * Math.PI * 2 + r()
      chairs.push({ x: x + Math.cos(a) * 0.85, y: 0.2, z: z + Math.sin(a) * 0.85, rot: -a - Math.PI / 2 + (r() - 0.5) * 0.5 })
    }
  })
  for (const m of [top, stem]) {
    m.castShadow = m.receiveShadow = true
    g.add(m)
  }
  void scatter(g, 'chair', chairs, { whole: true, fit: 0.85, tint: '#ffffff' })

  // Ceiling fans and tube lights.
  const fans: THREE.Group[] = []
  const tube = new THREE.MeshStandardMaterial({ color: '#f5f5f2', emissive: '#eef4ff', emissiveIntensity: 0 })
  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 2; j++) {
      const fan = new THREE.Group()
      for (let k = 0; k < 3; k++) {
        const blade = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.015, 0.11), black)
        blade.position.x = 0.32
        const arm = new THREE.Group()
        arm.rotation.y = (k / 3) * Math.PI * 2
        arm.add(blade)
        fan.add(arm)
      }
      fan.position.set(-6 + i * 4, H - 0.2, -0.5 + j * 3)
      fans.push(fan)
      g.add(fan)
      const light = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.05, 0.1), tube)
      light.position.set(-6 + i * 4 + 1.6, H - 0.12, -0.5 + j * 3)
      g.add(light)
    }
  }
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture('rgba(255,250,235,0.7)', 'rgba(255,240,210,0.15)'), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 }))
  glow.scale.set(26, 10, 1)
  glow.position.set(0, 2, 0)
  g.add(glow)

  return {
    group: g,
    update(dt: number) {
      for (const f of fans) f.rotation.y += dt * 5.5
    },
    setNight(k: number) {
      tube.emissiveIntensity = k * 2.5
      for (const m of signMats) m.emissiveIntensity = 0.15 + k * 1.1
      ;(glow.material as THREE.SpriteMaterial).opacity = k * 0.22
    },
    dispose() {
      for (const t of textures) t.dispose()
    },
  }
}

// ---------------------------------------------------------------------------
// Farmhouse and barn
// ---------------------------------------------------------------------------

/** A gable roof: two sloped planes with metre UVs, overhanging the walls. */
function gableRoof(kit: Kit, key: string, w: number, d: number, pitch: number, y: number, over: number, thick = 0.12) {
  const half = d / 2 + over
  const rise = Math.tan(pitch) * (d / 2)
  const slope = Math.hypot(half, rise + Math.tan(pitch) * over)
  const ridge = V(0, y + rise + thick / 2, 0)
  for (const s of [-1, 1]) {
    const g = mbox(w + over * 2, thick, slope)
    const dir = V(0, -Math.sin(pitch), s * Math.cos(pitch))
    const centre = ridge.clone().addScaledVector(dir, slope / 2)
    kit.add(key, g, new THREE.Matrix4().compose(centre, new THREE.Quaternion().setFromAxisAngle(V(1, 0, 0), s * pitch), V(1, 1, 1)))
  }
  return rise
}

/** The triangle of wall under a gable, with metre UVs. */
function gableWall(w: number, rise: number) {
  const s = new THREE.Shape()
  s.moveTo(-w / 2, 0)
  s.lineTo(w / 2, 0)
  s.lineTo(0, rise)
  s.closePath()
  return new THREE.ExtrudeGeometry(s, { depth: 0.2, bevelEnabled: false })
}

/**
 * A farmhouse that looks built: a stone footing, clapboard walls, a steep
 * gable roof of clay tiles with real eaves and bargeboards, a brick chimney,
 * framed sash windows with sills, mullions and shutters, a panelled front
 * door under a porch on turned posts, gutters and downpipes at the corners.
 * Windows light up warm in the evening.
 */
export function farmhouse(opts: { wall?: string; trim?: string; shutter?: string; roof?: string } = {}) {
  const g = new THREE.Group()
  const kit = new Kit()
  const W = 10
  const D = 7
  const H = 5.4
  const foot = 0.6
  const pitch = 0.72
  const over = 0.55
  // Footing and walls.
  kit.box('stone', W + 0.3, foot, D + 0.3, 0, foot / 2, 0)
  kit.box('siding', W, H, 0.22, 0, foot + H / 2, D / 2 - 0.11)
  kit.box('siding', W, H, 0.22, 0, foot + H / 2, -D / 2 + 0.11)
  kit.box('siding', 0.22, H, D, W / 2 - 0.11, foot + H / 2, 0)
  kit.box('siding', 0.22, H, D, -W / 2 + 0.11, foot + H / 2, 0)
  // Gable triangles at each end, under the roof.
  const rise = gableRoof(kit, 'roof', W, D, pitch, foot + H, over)
  for (const s of [-1, 1]) {
    const tri = gableWall(D, rise)
    kit.add('siding', tri, new THREE.Matrix4().compose(V(s * (W / 2 - 0.11), foot + H, 0), new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), Math.PI / 2), V(1, 1, 1)).multiply(new THREE.Matrix4().makeTranslation(0, 0, -0.1)))
  }
  // Ridge cap, fascia along the eaves, bargeboards up the gables.
  kit.box('trim', W + over * 2 + 0.1, 0.2, 0.32, 0, foot + H + rise + 0.2, 0)
  for (const s of [-1, 1]) {
    kit.box('trim', W + over * 2, 0.22, 0.06, 0, foot + H - Math.tan(pitch) * over + 0.05, s * (D / 2 + over))
    for (const e of [-1, 1]) {
      const len = Math.hypot(D / 2 + over, rise + Math.tan(pitch) * over)
      const m = new THREE.Matrix4().compose(
        V(e * (W / 2 + over), foot + H + rise / 2 - (Math.tan(pitch) * over) / 2 + 0.05, s * ((D / 2 + over) / 2)),
        new THREE.Quaternion().setFromAxisAngle(V(1, 0, 0), s * pitch),
        V(1, 1, 1),
      )
      kit.add('trim', mbox(0.06, 0.24, len), m)
    }
    // Gutters along each eave, downpipes at the corners.
    const gut = new THREE.CylinderGeometry(0.08, 0.08, W + over * 2, 10, 1, true, 0, Math.PI).rotateZ(Math.PI / 2)
    kit.add('metal', gut, new THREE.Matrix4().makeTranslation(0, foot + H - Math.tan(pitch) * over - 0.06, s * (D / 2 + over + 0.06)))
    for (const e of [-1, 1]) kit.add('metal', new THREE.CylinderGeometry(0.045, 0.045, foot + H - 0.3, 8), new THREE.Matrix4().makeTranslation(e * (W / 2 + 0.1), (foot + H) / 2, s * (D / 2 + 0.12)))
  }
  // Chimney at one gable end, through the roof.
  kit.box('brick', 1.0, H + rise + 1.6, 0.9, -W / 2 + 1.0, foot + (H + rise + 1.6) / 2, -0.6)
  kit.box('stone', 1.2, 0.18, 1.1, -W / 2 + 1.0, foot + H + rise + 1.65, -0.6)
  kit.box('metal', 0.32, 0.4, 0.32, -W / 2 + 0.85, foot + H + rise + 1.95, -0.55)

  // Windows: frame, sill, mullions, glass; shutters on the front ones.
  const uLight = { value: 0 }
  const glass = windowGlass(uLight, '#1e252b')
  const winGlass: { m: THREE.Matrix4; c: THREE.Color }[] = []
  const win = (x: number, y: number, z: number, rot: number, w = 1.1, h = 1.5, shutters = false) => {
    const q = new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), rot)
    const at = (dx: number, dy: number, dz: number) => V(dx, dy, dz).applyQuaternion(q).add(V(x, y, z))
    const put = (key: string, gw: number, gh: number, gd: number, dx: number, dy: number, dz: number) =>
      kit.add(key, mbox(gw, gh, gd), new THREE.Matrix4().compose(at(dx, dy, dz), q, V(1, 1, 1)))
    put('trim', w + 0.24, 0.14, 0.12, 0, h / 2 + 0.07, 0.06)
    put('trim', w + 0.36, 0.08, 0.24, 0, -h / 2 - 0.04, 0.1)
    put('trim', 0.12, h, 0.12, -w / 2 - 0.06, 0, 0.06)
    put('trim', 0.12, h, 0.12, w / 2 + 0.06, 0, 0.06)
    put('trim', w, 0.06, 0.07, 0, 0, 0.06)
    put('trim', 0.05, h, 0.07, 0, 0, 0.06)
    if (shutters) {
      for (const s of [-1, 1]) put('shutter', w * 0.55, h + 0.1, 0.05, s * (w / 2 + 0.12 + w * 0.275), 0, 0.05)
    }
    winGlass.push({ m: new THREE.Matrix4().compose(at(0, 0, 0.02), q, V(w, h, 1)), c: new THREE.Color('#ffc988').multiplyScalar(0.7 + Math.random() * 0.5) })
  }
  const front = D / 2
  for (const x of [-3.2, 3.2]) win(x, foot + 1.6, front, 0, 1.1, 1.5, true)
  for (const x of [-3.2, 0, 3.2]) win(x, foot + 4.0, front, 0, 1.0, 1.2, true)
  for (const x of [-3.2, 0, 3.2]) win(x, foot + 1.6, -front, Math.PI, 1.0, 1.4)
  for (const z of [-1.4, 1.4]) {
    win(W / 2, foot + 1.6, z, Math.PI / 2, 1.0, 1.4)
    win(-W / 2, foot + 1.6, z, -Math.PI / 2, 1.0, 1.4)
  }
  win(W / 2, foot + H + 0.8, 0, Math.PI / 2, 0.8, 1.0)
  // The front door, panelled, with a step and a fanlight.
  kit.box('door', 1.1, 2.2, 0.08, 0, foot + 1.1, front + 0.02)
  kit.box('trim', 1.4, 0.14, 0.14, 0, foot + 2.3, front + 0.06)
  kit.box('stone', 1.8, 0.2, 0.7, 0, foot - 0.1, front + 0.5)
  // The porch: a deck, posts, a lean-to roof and a rail.
  kit.box('deck', 6.2, 0.16, 2.4, 0, foot - 0.08, front + 1.2)
  for (const x of [-2.9, -1, 1, 2.9]) kit.add('trim', new THREE.CylinderGeometry(0.09, 0.11, 2.5, 12), new THREE.Matrix4().makeTranslation(x, foot + 1.25, front + 2.25))
  const porchRoof = mbox(6.8, 0.1, 2.9)
  kit.add('roof', porchRoof, new THREE.Matrix4().compose(V(0, foot + 2.7, front + 1.3), new THREE.Quaternion().setFromAxisAngle(V(1, 0, 0), 0.22), V(1, 1, 1)))
  kit.box('trim', 6.6, 0.2, 0.12, 0, foot + 2.45, front + 2.3)
  for (const s of [-1, 1]) {
    kit.box('trim', 2.0, 0.08, 0.08, s * 2.0, foot + 0.95, front + 2.25)
    for (let i = 0; i < 9; i++) kit.box('trim', 0.05, 0.8, 0.05, s * (1.15 + i * 0.2), foot + 0.55, front + 2.25)
  }

  const siding = pbr('siding', { color: opts.wall ?? '#f1ece2', repeat: 1 })
  for (const t of [siding.map, siding.normalMap, siding.aoMap]) t?.repeat.set(1 / 2.2, 1 / 2.2)
  const roofMat = pbr(opts.roof ?? 'rooftile', { color: '#ffffff' })
  for (const t of [roofMat.map, roofMat.normalMap, roofMat.aoMap]) t?.repeat.set(1 / 2.5, 1 / 2.5)
  const stone = pbr('stonewall', { color: '#c9c3b8' })
  for (const t of [stone.map, stone.normalMap, stone.aoMap]) t?.repeat.set(1 / 1.6, 1 / 1.6)
  const brick = pbr('brick')
  for (const t of [brick.map, brick.normalMap, brick.aoMap]) t?.repeat.set(1 / 1.2, 1 / 1.2)
  const deck = pbr('planks', { color: '#b59775' })
  for (const t of [deck.map, deck.normalMap, deck.aoMap]) t?.repeat.set(1 / 1.5, 1 / 1.5)
  const trim = new THREE.MeshStandardMaterial({ color: opts.trim ?? '#f6f4ef', roughness: 0.55 })
  const shutter = new THREE.MeshStandardMaterial({ color: opts.shutter ?? '#3f5a45', roughness: 0.6 })
  const door = pbr('planks', { color: '#6e2f25', repeat: [1, 1] })
  const metal = new THREE.MeshStandardMaterial({ color: '#8c8f90', metalness: 0.8, roughness: 0.4, side: THREE.DoubleSide })
  for (const m of kit.meshes({ siding, roof: roofMat, stone, brick, deck, trim, shutter, door, metal })) g.add(m)
  const gm = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), glass, winGlass.length)
  winGlass.forEach((w, i) => {
    gm.setMatrixAt(i, w.m)
    gm.setColorAt(i, w.c)
  })
  g.add(gm)
  // A porch lamp.
  const lampMat = new THREE.MeshBasicMaterial({ color: '#fff0cc' })
  const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), lampMat)
  lamp.position.set(0.9, foot + 2.2, front + 0.15)
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture('rgba(255,236,190,0.9)', 'rgba(255,190,110,0.25)'), color: '#ffc477', blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 }))
  halo.scale.setScalar(2.2)
  halo.position.copy(lamp.position)
  g.add(lamp, halo)
  return {
    group: g,
    /** Where smoke leaves the chimney, in the house's own space. */
    chimney: V(-W / 2 + 0.85, foot + H + rise + 2.2, -0.55),
    setNight(k: number) {
      uLight.value = k * 1.8
      ;(halo.material as THREE.SpriteMaterial).opacity = k * 0.85
      lampMat.color.setScalar(0.35 + k * 0.65)
    },
  }
}

/** A red barn with a corrugated roof and big double doors. */
export function barn() {
  const g = new THREE.Group()
  const kit = new Kit()
  const W = 12
  const D = 9
  const H = 4.6
  kit.box('stone', W + 0.2, 0.4, D + 0.2, 0, 0.2, 0)
  kit.box('wall', W, H, 0.22, 0, 0.4 + H / 2, D / 2)
  kit.box('wall', W, H, 0.22, 0, 0.4 + H / 2, -D / 2)
  kit.box('wall', 0.22, H, D, W / 2, 0.4 + H / 2, 0)
  kit.box('wall', 0.22, H, D, -W / 2, 0.4 + H / 2, 0)
  const rise = gableRoof(kit, 'roof', W, D, 0.62, 0.4 + H, 0.4, 0.08)
  for (const s of [-1, 1]) kit.add('wall', gableWall(D, rise), new THREE.Matrix4().compose(V(s * W / 2, 0.4 + H, 0), new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), Math.PI / 2), V(1, 1, 1)).multiply(new THREE.Matrix4().makeTranslation(0, 0, -0.1)))
  // Double doors with white cross-bracing.
  for (const s of [-1, 1]) {
    kit.box('door', 2.0, 3.4, 0.08, s * 1.05, 0.4 + 1.7, D / 2 + 0.12)
    kit.box('trim', 2.0, 0.14, 0.1, s * 1.05, 0.4 + 3.35, D / 2 + 0.17)
    kit.box('trim', 2.0, 0.14, 0.1, s * 1.05, 0.4 + 0.07, D / 2 + 0.17)
    const brace = mbox(0.12, Math.hypot(2, 3.3), 0.08)
    kit.add('trim', brace, new THREE.Matrix4().compose(V(s * 1.05, 0.4 + 1.7, D / 2 + 0.18), new THREE.Quaternion().setFromAxisAngle(V(0, 0, 1), s * Math.atan2(2, 3.3)), V(1, 1, 1)))
  }
  kit.box('trim', 1.4, 1.0, 0.1, 0, 0.4 + H + rise * 0.45, D / 2 + 0.12)
  const wall = pbr('siding', { color: '#9b3328' })
  for (const t of [wall.map, wall.normalMap, wall.aoMap]) t?.repeat.set(1 / 2.2, 1 / 2.2)
  const door = pbr('siding', { color: '#8a2b22' })
  const roof = pbr('corrugated', { color: '#9aa0a3', metalness: 0.7 })
  for (const t of [roof.map, roof.normalMap, roof.aoMap]) t?.repeat.set(1 / 2, 1 / 2)
  const stone = pbr('stonewall', { color: '#b9b2a6' })
  const trim = new THREE.MeshStandardMaterial({ color: '#f1efe9', roughness: 0.6 })
  for (const m of kit.meshes({ wall, door, roof, stone, trim })) g.add(m)
  return g
}

// ---------------------------------------------------------------------------
// Log cabin
// ---------------------------------------------------------------------------

/**
 * A log cabin built the way they are: round logs laid in courses, each course
 * on the side walls half a log higher than on the front and back so the
 * corners interlock, every log running past the corner. Openings are real —
 * the logs stop either side of each window and the door, with frames set in
 * the gaps. The gables are stacked logs too, shortening to the ridge. A
 * fieldstone chimney stands against one end; the roof carries a slab of snow
 * when asked; a porch, a lantern by the door and a stack of split wood.
 */
export function logCabin(opts: { snow?: boolean; seed?: number; /** Paint on the logs, for a Nordic red hut. */ paint?: THREE.ColorRepresentation } = {}) {
  const r = rng(opts.seed ?? 3)
  const g = new THREE.Group()
  const kit = new Kit()
  const W = 7.4
  const D = 5.6
  const LOG = 0.3
  const COURSES = 10
  const H = COURSES * LOG
  const pitch = 0.62
  const over = 0.7
  const foot = 0.35
  const front = D / 2
  // Openings on each wall: [centre along the wall, width, bottom, top] in metres.
  const openings: Record<string, [number, number, number, number][]> = {
    front: [[-2.2, 1.2, 0.9, 2.2], [0.6, 1.0, 0, 2.1], [2.4, 1.0, 0.9, 2.2]],
    back: [[0, 1.4, 0.9, 2.1]],
    left: [[0.4, 1.0, 0.9, 2.1]],
    right: [],
  }
  const log = (len: number, rad: number) => {
    const c = new THREE.CylinderGeometry(rad, rad * 1.04, len, 12, 1)
    c.rotateZ(Math.PI / 2)
    // Bark UVs: around the log by along it, in metres.
    const uv = c.attributes.uv as THREE.BufferAttribute
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * rad * 6.28, uv.getY(i) * len)
    return c
  }
  // One course of one wall, broken around the openings.
  const course = (wall: string, y: number, length: number, frame: THREE.Matrix4) => {
    let cuts = openings[wall].filter(([, , b, t]) => y > foot + b - LOG * 0.3 && y < foot + t + LOG * 0.3)
    cuts = cuts.sort((a, b) => a[0] - b[0])
    let start = -length / 2 - 0.32
    const end = length / 2 + 0.32
    const pieces: [number, number][] = []
    for (const [c, w] of cuts) {
      pieces.push([start, c - w / 2 - 0.06])
      start = c + w / 2 + 0.06
    }
    pieces.push([start, end])
    for (const [a, b] of pieces) {
      if (b - a < 0.05) continue
      const rad = LOG * 0.52 * (0.96 + r() * 0.08)
      const m = new THREE.Matrix4().compose(V((a + b) / 2, y, 0), new THREE.Quaternion(), V(1, 1, 1)).premultiply(frame)
      kit.add('logs', log(b - a, rad), m)
    }
  }
  const frames = {
    front: new THREE.Matrix4().makeTranslation(0, 0, front),
    back: new THREE.Matrix4().compose(V(0, 0, -front), new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), Math.PI), V(1, 1, 1)),
    left: new THREE.Matrix4().compose(V(-W / 2, 0, 0), new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), -Math.PI / 2), V(1, 1, 1)),
    right: new THREE.Matrix4().compose(V(W / 2, 0, 0), new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), Math.PI / 2), V(1, 1, 1)),
  }
  for (let i = 0; i < COURSES; i++) {
    const yFB = foot + LOG / 2 + i * LOG
    course('front', yFB, W, frames.front)
    course('back', yFB, W, frames.back)
    course('left', yFB + LOG / 2, D, frames.left)
    course('right', yFB + LOG / 2, D, frames.right)
  }
  // Gables: logs shortening towards the ridge.
  const top = foot + H + LOG / 2
  const rise = Math.tan(pitch) * (D / 2)
  for (const s of [-1, 1]) {
    for (let y = 0; y < rise - LOG * 0.4; y += LOG) {
      const len = (D - 0.1) * (1 - (y + LOG / 2) / rise)
      kit.add('logs', log(len, LOG * 0.5), new THREE.Matrix4().compose(V(s * W / 2, top + y + LOG / 2, 0), new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), Math.PI / 2), V(1, 1, 1)))
    }
  }
  // Roof: boards on purlins, a ridge log, and the snow on top.
  gableRoof(kit, 'roof', W + 0.6, D, pitch, top, over, 0.1)
  for (const s of [-1, 1]) {
    for (const k of [0.33, 0.66]) {
      const z = s * (D / 2) * (1 - k)
      kit.add('logs', log(W + 1.6, 0.11), new THREE.Matrix4().makeTranslation(0, top + rise * k - 0.08, z))
    }
  }
  kit.add('logs', log(W + 1.8, 0.14), new THREE.Matrix4().makeTranslation(0, top + rise + 0.02, 0))
  if (opts.snow) {
    const half = D / 2 + over
    const slope = Math.hypot(half, rise + Math.tan(pitch) * over)
    for (const s of [-1, 1]) {
      const slab = new THREE.BoxGeometry(W + 1.6, 0.22, slope * 0.98, 12, 1, 6)
      // A soft, rounded edge where it overhangs.
      const p = slab.attributes.position as THREE.BufferAttribute
      for (let i = 0; i < p.count; i++) {
        const z = p.getZ(i) / (slope * 0.49)
        const x = p.getX(i) / ((W + 1.6) / 2)
        if (p.getY(i) > 0) p.setY(i, p.getY(i) - Math.pow(Math.abs(z), 6) * 0.12 - Math.pow(Math.abs(x), 8) * 0.1)
      }
      slab.computeVertexNormals()
      const dir = V(0, -Math.sin(pitch), s * Math.cos(pitch))
      const centre = V(0, top + rise + 0.22, 0).addScaledVector(dir, slope / 2)
      kit.add('snow', slab, new THREE.Matrix4().compose(centre, new THREE.Quaternion().setFromAxisAngle(V(1, 0, 0), s * pitch), V(1, 1, 1)))
    }
  }
  // Fieldstone chimney against the right gable.
  const chH = top + rise + 1.2
  kit.box('stone', 1.2, chH, 1.0, W / 2 + 0.75, chH / 2, -0.6)
  kit.box('stone', 1.35, 0.16, 1.15, W / 2 + 0.75, chH + 0.08, -0.6)
  // Footing.
  kit.box('stone', W + 0.5, foot, D + 0.5, 0, foot / 2 - 0.05, 0)

  // Window and door frames set into the openings, glass behind.
  const uLight = { value: 0 }
  const glass = windowGlass(uLight, '#1b2228')
  const panes: { m: THREE.Matrix4; c: THREE.Color }[] = []
  for (const [wall, list] of Object.entries(openings)) {
    const frame = frames[wall as keyof typeof frames]
    for (const [c, w, b, t] of list) {
      const h = t - b
      const y = foot + b + h / 2
      const put = (key: string, bw: number, bh: number, bd: number, x: number, yy: number, z: number) =>
        kit.add(key, mbox(bw, bh, bd), new THREE.Matrix4().makeTranslation(x, yy, z).premultiply(frame))
      put('frame', w + 0.16, 0.12, 0.36, c, foot + t + 0.06, 0)
      put('frame', 0.1, h, 0.36, c - w / 2 - 0.03, y, 0)
      put('frame', 0.1, h, 0.36, c + w / 2 + 0.03, y, 0)
      if (b > 0) {
        put('frame', w + 0.3, 0.08, 0.5, c, foot + b - 0.04, 0.06)
        // Mullions: four lights.
        put('frame', w, 0.05, 0.06, c, y, 0.02)
        put('frame', 0.05, h, 0.06, c, y, 0.02)
        panes.push({ m: new THREE.Matrix4().compose(V(c, y, 0), new THREE.Quaternion(), V(w, h, 1)).premultiply(frame), c: new THREE.Color('#ffbe70').multiplyScalar(0.8 + r() * 0.4) })
      } else {
        // The door: planks with a Z brace and a small light.
        put('door', w, h, 0.08, c, y, -0.04)
        put('frame', w * 0.9, 0.1, 0.05, c, y + h * 0.3, 0.02)
        put('frame', w * 0.9, 0.1, 0.05, c, y - h * 0.3, 0.02)
        kit.add('frame', mbox(0.1, Math.hypot(w * 0.9, h * 0.6), 0.05), new THREE.Matrix4().compose(V(c, y, 0.02), new THREE.Quaternion().setFromAxisAngle(V(0, 0, 1), Math.atan2(w * 0.9, h * 0.6)), V(1, 1, 1)).premultiply(frame))
        panes.push({ m: new THREE.Matrix4().compose(V(c, y + h * 0.36, 0.01), new THREE.Quaternion(), V(w * 0.4, 0.3, 1)).premultiply(frame), c: new THREE.Color('#ffbe70') })
      }
    }
  }
  // Porch: a deck, two posts and a beam carrying a lean-to roof off the eave.
  kit.box('deck', W + 0.4, 0.12, 1.9, 0, foot - 0.02, front + 1.15)
  const eaveY = top - Math.tan(pitch) * 0.5
  const beamY = eaveY - 0.55
  for (const x of [-W / 2 + 0.3, W / 2 - 0.3]) {
    kit.add('logs', new THREE.CylinderGeometry(0.11, 0.12, beamY - foot, 10), new THREE.Matrix4().makeTranslation(x, (beamY + foot) / 2, front + 1.95))
  }
  kit.add('logs', log(W + 0.4, 0.12), new THREE.Matrix4().makeTranslation(0, beamY + 0.05, front + 1.95))
  const porchLen = Math.hypot(1.75, eaveY - beamY)
  kit.add('roof', mbox(W + 0.8, 0.08, porchLen + 0.2), new THREE.Matrix4().compose(V(0, (eaveY + beamY) / 2 + 0.2, front + 0.5 + 0.875 + 0.1), new THREE.Quaternion().setFromAxisAngle(V(1, 0, 0), Math.atan2(eaveY - beamY, 1.75)), V(1, 1, 1)))
  // A woodpile under the left eave: split logs stacked end-on.
  for (let row = 0; row < 5; row++) {
    for (let i = 0; i < 11; i++) {
      const rr = 0.09 + r() * 0.04
      const c = new THREE.CylinderGeometry(rr, rr, 0.55 + r() * 0.1, 7)
      c.rotateX(Math.PI / 2)
      kit.add('firewood', c, new THREE.Matrix4().makeTranslation(-W / 2 - 0.75, 0.12 + row * 0.2 + (i % 2) * 0.03, -1.9 + i * 0.22 + (row % 2) * 0.1))
    }
  }

  const logs = opts.paint ? pbr('planks', { color: opts.paint, repeat: [0.5, 1.2] }) : pbr('pinebark', { color: '#c7a37a', repeat: [0.6, 0.6] })
  const roofMat = pbr('planks', { color: '#6f5a48', repeat: 1 })
  for (const t of [roofMat.map, roofMat.normalMap, roofMat.aoMap]) t?.repeat.set(1 / 2, 1 / 2)
  const stone = pbr('stonewall', { color: '#b8b2a8' })
  for (const t of [stone.map, stone.normalMap, stone.aoMap]) t?.repeat.set(1 / 1.4, 1 / 1.4)
  const frameMat = pbr('planks', { color: '#5c4030' })
  const door = pbr('planks', { color: '#7a4a2c' })
  const deck = pbr('planks', { color: '#a88a68' })
  for (const t of [deck.map, deck.normalMap, deck.aoMap]) t?.repeat.set(1 / 1.5, 1 / 1.5)
  const firewood = pbr('bark', { color: '#b89870' })
  const snow = pbr('snow', { color: '#f4f8ff', roughness: 0.9 })
  for (const t of [snow.map, snow.normalMap, snow.aoMap]) t?.repeat.set(1 / 3, 1 / 3)
  for (const m of kit.meshes({ logs, roof: roofMat, stone, frame: frameMat, door, deck, firewood, snow })) g.add(m)
  const gm = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), glass, panes.length)
  panes.forEach((p, i) => {
    gm.setMatrixAt(i, p.m)
    gm.setColorAt(i, p.c)
  })
  g.add(gm)
  // A lantern by the door, and the warm light spilling out of the windows.
  const lampMat = new THREE.MeshBasicMaterial({ color: '#fff0cc', toneMapped: false })
  const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 8), lampMat)
  lamp.position.set(1.5, foot + 2.0, front + 0.25)
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture('rgba(255,236,190,0.9)', 'rgba(255,190,110,0.25)'), color: '#ffc477', blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 }))
  halo.scale.setScalar(1.8)
  halo.position.copy(lamp.position)
  const spill = new THREE.PointLight('#ffb060', 0, 9, 2)
  spill.position.set(0, foot + 1.5, front + 1.6)
  g.add(lamp, halo, spill)
  return {
    group: g,
    /** Where smoke leaves the chimney, in the cabin's own space. */
    chimney: V(W / 2 + 0.75, chH + 0.3, -0.6),
    setNight(k: number) {
      uLight.value = 0.15 + k * 1.9
      ;(halo.material as THREE.SpriteMaterial).opacity = k * 0.9
      lampMat.color.setScalar(0.3 + k * 0.7)
      spill.intensity = k * 6
    },
  }
}

// ---------------------------------------------------------------------------
// The Japanese garden: tea house, lanterns, bridge, wall
// ---------------------------------------------------------------------------

/**
 * A hip roof whose eaves sweep up at the corners: a grid lofted from the
 * ridge down to the eave line, lifted along the edges and most at the hips.
 */
function sweptHipRoof(w: number, d: number, rise: number, over: number, lift: number) {
  const N = 24
  const pos: number[] = []
  const uv: number[] = []
  const idx: number[] = []
  const W = w / 2 + over
  const D = d / 2 + over
  const ridge = Math.max(0.2, W - D)
  // Four faces, each a grid between the ridge (or apex) and its eave.
  const faces: [THREE.Vector3, THREE.Vector3, THREE.Vector3, THREE.Vector3][] = [
    [V(-W, 0, D), V(W, 0, D), V(ridge, rise, 0), V(-ridge, rise, 0)],
    [V(W, 0, -D), V(-W, 0, -D), V(-ridge, rise, 0), V(ridge, rise, 0)],
    [V(W, 0, D), V(W, 0, -D), V(ridge, rise, 0), V(ridge, rise, 0)],
    [V(-W, 0, -D), V(-W, 0, D), V(-ridge, rise, 0), V(-ridge, rise, 0)],
  ]
  for (const [a, b, c, dd] of faces) {
    const base = pos.length / 3
    for (let i = 0; i <= N; i++) {
      const u = i / N
      for (let j = 0; j <= N; j++) {
        const v = j / N
        const bottom = a.clone().lerp(b, u)
        const top = dd.clone().lerp(c, u)
        const p = bottom.clone().lerp(top, v)
        // A concave sweep: the slope flattens towards the eave...
        p.y = top.y * (1 - Math.pow(1 - v, 1.6))
        // ...and the corners turn up.
        const corner = Math.pow(Math.abs(u - 0.5) * 2, 4)
        p.y += lift * (1 - v) * (0.25 + corner)
        pos.push(p.x, p.y, p.z)
        uv.push(u * a.distanceTo(b), v * bottom.distanceTo(top))
      }
    }
    for (let i = 0; i < N; i++)
      for (let j = 0; j < N; j++) {
        const p = base + i * (N + 1) + j
        idx.push(p, p + N + 1, p + 1, p + 1, p + N + 1, p + N + 2)
      }
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2))
  g.setIndex(idx)
  g.computeVertexNormals()
  return g
}

/** Paper screens: a wooden lattice over paper that glows when the lamps are lit inside. */
function shojiTexture() {
  const c = document.createElement('canvas')
  c.width = 256
  c.height = 512
  const g = c.getContext('2d')!
  g.fillStyle = '#efe6d2'
  g.fillRect(0, 0, 256, 512)
  g.fillStyle = '#4a3324'
  for (let x = 0; x <= 256; x += 64) g.fillRect(x - 4, 0, 8, 512)
  for (let y = 0; y <= 512; y += 64) g.fillRect(0, y - 4, 256, 8)
  g.fillRect(0, 0, 256, 14)
  g.fillRect(0, 498, 256, 14)
  g.fillRect(0, 0, 12, 512)
  g.fillRect(244, 0, 12, 512)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 4
  return t
}

/**
 * A tea house: raised on posts over a stone footing, a veranda (engawa) of
 * polished boards on three sides, sliding paper screens between the posts,
 * and a tiled hip roof with deep eaves sweeping up at the corners. Lamps
 * behind the screens come on in the evening.
 */
export function teaHouse() {
  const g = new THREE.Group()
  const kit = new Kit()
  const W = 7.2
  const D = 5.4
  const floor = 0.7
  const H = 2.5
  const posts = [-W / 2, -W / 6, W / 6, W / 2]
  kit.box('stone', W + 2.6, 0.3, D + 2.6, 0, 0.15, 0)
  // Floor, veranda and steps.
  kit.box('deck', W + 2.0, 0.1, D + 2.0, 0, floor, 0)
  kit.box('stone', 1.4, 0.25, 0.6, 0, 0.42, D / 2 + 1.5)
  // Posts at the corners and between bays; more under the veranda's edge.
  for (const x of posts) for (const z of [-D / 2, D / 2]) kit.box('post', 0.18, H + floor, 0.18, x, (H + floor) / 2, z)
  for (const z of [-D / 6, D / 6]) for (const x of [-W / 2, W / 2]) kit.box('post', 0.18, H + floor, 0.18, x, (H + floor) / 2, z)
  for (const x of [-W / 2 - 1, W / 2 + 1]) for (const z of [-D / 2 - 1, 0, D / 2 + 1]) kit.box('post', 0.14, floor, 0.14, x, floor / 2, z)
  for (const x of [-W / 6 * 3 - 1, -W / 6, W / 6, W / 2 + 1]) kit.box('post', 0.14, floor, 0.14, x, floor / 2, D / 2 + 1)
  // Head beams and the frieze under the eaves.
  kit.box('post', W + 0.3, 0.22, 0.2, 0, floor + H, D / 2)
  kit.box('post', W + 0.3, 0.22, 0.2, 0, floor + H, -D / 2)
  kit.box('post', 0.2, 0.22, D + 0.3, W / 2, floor + H, 0)
  kit.box('post', 0.2, 0.22, D + 0.3, -W / 2, floor + H, 0)
  // Plastered back wall; screens on the other three sides.
  kit.box('plaster', W, H - 0.2, 0.12, 0, floor + (H - 0.2) / 2, -D / 2)
  const screens: THREE.Matrix4[] = []
  const bays = (len: number, n: number) => Array.from({ length: n }, (_, i) => -len / 2 + (i + 0.5) * (len / n))
  for (const x of bays(W, 6)) screens.push(new THREE.Matrix4().compose(V(x, floor + (H - 0.3) / 2 + 0.05, D / 2 - 0.05), new THREE.Quaternion(), V(W / 6 - 0.04, H - 0.3, 1)))
  for (const s of [-1, 1])
    for (const z of bays(D, 4))
      screens.push(new THREE.Matrix4().compose(V(s * (W / 2 - 0.05), floor + (H - 0.3) / 2 + 0.05, z), new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), s * Math.PI / 2), V(D / 4 - 0.04, H - 0.3, 1)))
  // The roof.
  const roofGeo = sweptHipRoof(W, D, 2.1, 1.4, 0.35)
  roofGeo.translate(0, floor + H + 0.1, 0)
  kit.add('roof', roofGeo)
  kit.add('post', new THREE.CylinderGeometry(0.12, 0.12, W - D + 0.6, 10).rotateZ(Math.PI / 2), new THREE.Matrix4().makeTranslation(0, floor + H + 2.25, 0))

  const deck = pbr('planks', { color: '#a27e5c' })
  for (const t of [deck.map, deck.normalMap, deck.aoMap]) t?.repeat.set(1 / 1.4, 1 / 1.4)
  const post = pbr('planks', { color: '#6a4a34' })
  const stone = pbr('stonetile', { color: '#b7b1a6' })
  const plaster = pbr('plaster', { color: '#efe7d8' })
  const roof = pbr('slate', { color: '#5a5f66' })
  for (const t of [roof.map, roof.normalMap, roof.aoMap]) t?.repeat.set(1 / 1.2, 1 / 1.2)
  roof.side = THREE.DoubleSide
  for (const m of kit.meshes({ deck, post, stone, plaster, roof })) g.add(m)

  const paper = shojiTexture()
  const uLamp = { value: 0 }
  const screenMat = new THREE.MeshStandardMaterial({ map: paper, roughness: 0.85, emissive: '#ffcf8a', emissiveMap: paper, emissiveIntensity: 0 })
  const sm = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), screenMat, screens.length)
  screens.forEach((m, i) => sm.setMatrixAt(i, m))
  sm.castShadow = true
  sm.receiveShadow = true
  g.add(sm)
  const inside = new THREE.PointLight('#ffc070', 0, 14, 2)
  inside.position.set(0, floor + 1.5, 0.5)
  g.add(inside)
  return {
    group: g,
    setNight(k: number) {
      uLamp.value = k
      screenMat.emissiveIntensity = 0.05 + k * 1.3
      inside.intensity = k * 5
    },
  }
}

/** A stone lantern (tōrō): base, shaft, a firebox with windows, a broad cap and a jewel on top. */
export function stoneLantern(scale = 1) {
  const g = new THREE.Group()
  const stone = pbr('stonewall', { color: '#a9a69e', repeat: [0.6, 0.6] })
  const parts: [THREE.BufferGeometry, number][] = [
    [new THREE.CylinderGeometry(0.42, 0.5, 0.22, 6), 0.11],
    [new THREE.CylinderGeometry(0.15, 0.2, 0.9, 12), 0.66],
    [new THREE.CylinderGeometry(0.4, 0.26, 0.18, 6), 1.2],
    [new THREE.CylinderGeometry(0.08, 0.5, 0.36, 6), 1.92],
    [new THREE.SphereGeometry(0.1, 10, 8), 2.18],
  ]
  for (const [geo, y] of parts) {
    const m = new THREE.Mesh(geo, stone)
    m.position.y = y
    m.castShadow = true
    m.receiveShadow = true
    g.add(m)
  }
  // The firebox: four posts around a glowing core.
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4
    const p = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.42, 0.1), stone)
    p.position.set(Math.cos(a) * 0.22, 1.5, Math.sin(a) * 0.22)
    p.castShadow = true
    g.add(p)
  }
  const glowMat = new THREE.MeshBasicMaterial({ color: '#ffcf8a', toneMapped: false })
  const core = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.34, 0.3), glowMat)
  core.position.y = 1.5
  g.add(core)
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture('rgba(255,230,180,0.9)', 'rgba(255,180,90,0.25)'), color: '#ffc27a', blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 }))
  halo.position.y = 1.5
  halo.scale.setScalar(1.6)
  g.add(halo)
  g.scale.setScalar(scale)
  return {
    group: g,
    setNight(k: number) {
      glowMat.color.set('#ffcf8a').multiplyScalar(0.08 + k * 1.6)
      ;(halo.material as THREE.SpriteMaterial).opacity = k * 0.9
    },
  }
}

/** A drum bridge (taiko-bashi): a lacquered red arch with railings and capped posts. */
export function archBridge(span = 9, rise = 1.4, width = 1.8) {
  const g = new THREE.Group()
  const kit = new Kit()
  const N = 22
  const at = (u: number) => V(-span / 2 + u * span, rise * Math.sin(u * Math.PI), 0)
  for (let i = 0; i < N; i++) {
    const a = at(i / N)
    const b = at((i + 1) / N)
    const mid = a.clone().add(b).multiplyScalar(0.5)
    const ang = Math.atan2(b.y - a.y, b.x - a.x)
    const len = a.distanceTo(b) + 0.02
    const q = new THREE.Quaternion().setFromAxisAngle(V(0, 0, 1), ang)
    kit.add('deck', mbox(len, 0.1, width), new THREE.Matrix4().compose(mid, q, V(1, 1, 1)))
    for (const s of [-1, 1]) {
      kit.add('red', mbox(len, 0.24, 0.1), new THREE.Matrix4().compose(mid.clone().add(V(0, -0.08, s * (width / 2 + 0.04))), q, V(1, 1, 1)))
      kit.add('red', mbox(len, 0.07, 0.08), new THREE.Matrix4().compose(mid.clone().add(V(0, 0.85, s * (width / 2 + 0.04))), q, V(1, 1, 1)))
      kit.add('red', mbox(len, 0.05, 0.06), new THREE.Matrix4().compose(mid.clone().add(V(0, 0.45, s * (width / 2 + 0.04))), q, V(1, 1, 1)))
    }
  }
  for (let i = 0; i <= 6; i++) {
    const p = at(i / 6)
    for (const s of [-1, 1]) {
      kit.box('red', 0.12, 1.0, 0.12, p.x, p.y + 0.45, s * (width / 2 + 0.04))
      if (i === 0 || i === 6) kit.add('brass', new THREE.SphereGeometry(0.09, 10, 8).scale(1, 1.4, 1), new THREE.Matrix4().makeTranslation(p.x, p.y + 1.02, s * (width / 2 + 0.04)))
    }
  }
  // Piers into the water.
  for (const u of [0.22, 0.78]) {
    const p = at(u)
    for (const s of [-1, 1]) kit.add('red', new THREE.CylinderGeometry(0.1, 0.1, p.y + 1.2, 10), new THREE.Matrix4().makeTranslation(p.x, (p.y - 1.2) / 2, s * width * 0.4))
  }
  const red = new THREE.MeshPhysicalMaterial({ color: '#b3261c', roughness: 0.42, clearcoat: 0.6, clearcoatRoughness: 0.35 })
  const deck = pbr('planks', { color: '#9a7a5c' })
  const brass = new THREE.MeshStandardMaterial({ color: '#c9a24a', metalness: 1, roughness: 0.3 })
  for (const m of kit.meshes({ red, deck, brass })) g.add(m)
  return g
}

/** A garden wall: a stone plinth, white plaster, a coping of dark tiles on a timber eave. */
export function gardenWall(points: [number, number][], ground: (x: number, z: number) => number, height = 2.2) {
  const kit = new Kit()
  for (let i = 0; i < points.length - 1; i++) {
    const [x0, z0] = points[i]
    const [x1, z1] = points[i + 1]
    const len = Math.hypot(x1 - x0, z1 - z0)
    const rot = -Math.atan2(z1 - z0, x1 - x0)
    const steps = Math.max(1, Math.round(len / 4))
    for (let s = 0; s < steps; s++) {
      const u = (s + 0.5) / steps
      const x = x0 + (x1 - x0) * u
      const z = z0 + (z1 - z0) * u
      const y = ground(x, z)
      const l = len / steps + 0.02
      kit.box('stone', l, 0.7, 0.55, x, y + 0.2, z, rot)
      kit.box('plaster', l, height - 0.7, 0.4, x, y + 0.55 + (height - 0.7) / 2, z, rot)
      kit.box('wood', l + 0.02, 0.12, 0.62, x, y + height + 0.04, z, rot)
      // The coping: a little gable of tiles.
      const m = new THREE.Matrix4().compose(V(x, y + height + 0.18, z), new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), rot), V(1, 1, 1))
      for (const side of [-1, 1]) {
        const tile = mbox(l + 0.1, 0.06, 0.55)
        tile.rotateX(side * 0.42)
        tile.translate(0, 0, side * 0.24)
        kit.add('tile', tile, m)
      }
    }
  }
  const stone = pbr('stonewall', { color: '#b2aca2' })
  const plaster = pbr('plaster', { color: '#f1ebe0' })
  for (const t of [plaster.map, plaster.normalMap, plaster.aoMap]) t?.repeat.set(1 / 2, 1 / 2)
  const wood = pbr('planks', { color: '#5a4030' })
  const tile = pbr('slate', { color: '#4e535a' })
  const g = new THREE.Group()
  for (const m of kit.meshes({ stone, plaster, wood, tile })) g.add(m)
  return g
}
