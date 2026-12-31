import * as THREE from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { ASSETS, type Engine } from './engine'
import { bladeSteel, enamel, food, granite, porcelain, steel, terrazzo, type Uniforms } from './materials'
import { roughen, turned, wob } from './geometry'
import { clothStripes } from './textures'

export type Scans = Record<'ginger' | 'lime' | 'board' | 'spoon' | 'basket' | 'plant' | 'vase' | 'bowl', THREE.Group>

const FILES: Record<keyof Scans, string> = {
  ginger: 'food_ginger_01', lime: 'food_lime_01', board: 'wooden_cutting_board', spoon: 'wooden_spoon',
  basket: 'wicker_basket_02', plant: 'potted_plant_04', vase: 'ceramic_vase_01', bowl: 'wooden_bowl_02',
}

/** Loads the photo scans. One world unit is 10 cm, so metres are scaled by ten. */
export async function loadScans(onProgress: (k: number) => void): Promise<Scans> {
  const loader = new GLTFLoader()
  let n = 0
  const all = Object.entries(FILES)
  const got = await Promise.all(all.map(async ([k, f]) => {
    const g = (await loader.loadAsync(`${ASSETS}/${f}/${f}.gltf`)).scene
    g.scale.setScalar(10)
    g.updateMatrixWorld(true)
    g.traverse((o) => { if ((o as THREE.Mesh).isMesh) { o.castShadow = o.receiveShadow = true } })
    onProgress(++n / all.length)
    return [k, g] as const
  }))
  return Object.fromEntries(got) as Scans
}

/** A scan's own mesh, with its scaling baked in, ready to be cut. */
export function bake(g: THREE.Group): { geo: THREE.BufferGeometry; mat: THREE.MeshStandardMaterial } {
  let mesh: THREE.Mesh | undefined
  g.traverse((o) => { if (!mesh && (o as THREE.Mesh).isMesh) mesh = o as THREE.Mesh })
  const geo = mesh!.geometry.clone().applyMatrix4(mesh!.matrixWorld)
  for (const k of Object.keys(geo.attributes)) if (!['position', 'normal', 'uv'].includes(k)) geo.deleteAttribute(k)
  return { geo, mat: mesh!.material as THREE.MeshStandardMaterial }
}

export const mesh = (g: THREE.BufferGeometry, m: THREE.Material, x = 0, y = 0, z = 0) => {
  const o = new THREE.Mesh(g, m)
  o.castShadow = o.receiveShadow = true
  o.position.set(x, y, z)
  return o
}

/** Where each part of the counter is. */
export const AT = { board: 0, pot: 9, ice: 12.6, rice: 18, mortar: -7.5, plate: 27 }

export async function buildRoom(g: Engine, scans: Scans) {
  const tl = new THREE.TextureLoader()
  const tex = async (name: string, rx: number, ry: number, rot = 0) => {
    const [map, normalMap, arm] = await Promise.all(['diff', 'nor', 'arm'].map((s) => tl.loadAsync(`${ASSETS}/tex/${name}_${s}.webp`)))
    for (const t of [map, normalMap, arm]) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.rotation = rot; t.anisotropy = 8 }
    map.colorSpace = THREE.SRGBColorSpace
    return { map, normalMap, roughnessMap: arm, aoMap: arm }
  }
  const [tiles, oak, linen] = await Promise.all([tex('long_white_tiles', 9, 2), tex('oak_veneer_01', 6, 0.4), tex('rough_linen', 3, 3)])
  const S = g.scene
  S.background = new THREE.Color(0x4a443c)

  const wall = mesh(new THREE.PlaneGeometry(64, 14), new THREE.MeshStandardMaterial({ ...tiles, color: new THREE.Color(0.95, 0.97, 1.08), roughness: 0.55 }), 8, 7, -3.6)
  wall.castShadow = wall.receiveShadow = false
  const top = mesh(new THREE.BoxGeometry(64, 0.4, 8.2), terrazzo(), 8, -0.2, 0.5)
  top.castShadow = false
  const oakMat = new THREE.MeshStandardMaterial({ ...oak, roughness: 0.7 })
  const shelf = mesh(new RoundedBoxGeometry(60, 0.24, 1.5, 3, 0.04), oakMat, 8, 3.35, -2.85)
  shelf.castShadow = false
  S.add(wall, top, shelf)

  // Bits and pieces on the shelf and at the back of the counter, out of focus.
  const put = (o: THREE.Object3D, x: number, y: number, z: number, ry = 0, s = 1) => { const c = o.clone(); c.position.set(x, y, z); c.rotation.y = ry; c.scale.multiplyScalar(s); S.add(c); return c }
  const jar = (x: number, z: number, h: number, fill: number, col: number, y = 3.47) => {
    const r = 0.42
    S.add(mesh(turned([[0, 0.05], [r * 0.9, 0.05], [r * 0.93, 0.1], [r * 0.93, h * fill], [r * 0.5, h * fill + 0.03], [0, h * fill + 0.02]], 32), food({ color: col, roughness: 0.8, surface: 'float c=cell(p*24.); col*=.7+.5*c; hgt=c*.02;' }), x, y, z))
    const glass = mesh(turned([[0, 0], [r * 0.8, 0], [r, 0.08], [r, h * 0.8], [r * 0.8, h * 0.94], [r * 0.8, h]], 40), new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.04, transparent: true, opacity: 0.16, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false }), x, y, z)
    glass.castShadow = false; glass.renderOrder = 4
    S.add(glass, mesh(new THREE.CylinderGeometry(r * 0.86, r * 0.86, 0.17, 32), oakMat, x, y + h + 0.05, z))
  }
  for (const x of [-9, 6, 21]) {
    put(scans.plant, x + 1.2, 3.47, -2.9, x)
    put(scans.basket, x + 4.4, 3.47, -2.95, 0.4 + x, 0.8)
    jar(x + 6.6, -2.9, 1.25, 0.7, 0xb9a06a); jar(x + 7.6, -2.8, 1.0, 0.6, 0x5a2a18); jar(x + 8.6, -2.95, 1.35, 0.55, 0xd9cdb0)
    put(scans.vase, x + 10.4, 3.47, -2.9, 0, 0.5)
    put(scans.bowl, x + 12.4, 3.47, -2.8, 1 + x, 1.1)
  }
  put(scans.vase, -3.9, 0, -2.7, 0, 0.72)
  put(scans.plant, 4.1, 0, -2.6, 2)
  put(scans.basket, 5.8, 0, -2.4, 0.2)
  put(scans.vase, 22.6, 0, -2.6, 0, 0.8)
  put(scans.plant, 31.6, 0, -2.3, 1)
  // Bottles of soy sauce and sesame oil.
  const bottle = (x: number, z: number, col: number, s = 1) => {
    const b = mesh(turned([[0, 0], [0.3, 0], [0.34, 0.06], [0.34, 1.3], [0.27, 1.55], [0.12, 1.85], [0.115, 2.2], [0.14, 2.22], [0.14, 2.3], [0, 2.3]], 40), new THREE.MeshPhysicalMaterial({ color: col, roughness: 0.08, clearcoat: 1 }), x, 0, z)
    const cap = mesh(new THREE.CylinderGeometry(0.145, 0.145, 0.2, 24), new THREE.MeshStandardMaterial({ color: 0xb02a1c, roughness: 0.4 }), 0, 2.36, 0)
    const lab = mesh(new THREE.CylinderGeometry(0.345, 0.345, 0.75, 40, 1, true), new THREE.MeshStandardMaterial({ color: 0xeee2c4, roughness: 0.75 }), 0, 0.72, 0)
    b.add(cap, lab); b.scale.setScalar(s); S.add(b)
  }
  bottle(24.2, -2.5, 0x1a0a05); bottle(25.1, -2.7, 0x5a2c08, 0.85); bottle(-9.8, -2.4, 0x1a0a05)

  // The board, with a folded cloth beside it.
  const board = scans.board.clone(); board.position.set(AT.board, 0.005, 0.1); S.add(board)
  const cg = new THREE.PlaneGeometry(1.7, 2.3, 60, 70).rotateX(-Math.PI / 2), cp = cg.attributes.position
  for (let i = 0; i < cp.count; i++) { const x = cp.getX(i), z = cp.getZ(i); cp.setY(i, 0.05 + 0.035 * Math.sin(x * 5 + Math.sin(z * 1.4) * 1.4) + 0.025 * Math.sin(z * 4 + x * 2) + 0.05 * Math.exp(-(((x - 0.2) * 5) ** 2))) }
  cg.computeVertexNormals()
  const cloth = mesh(cg, new THREE.MeshStandardMaterial({ map: clothStripes(), normalMap: linen.normalMap, roughness: 0.95, side: THREE.DoubleSide }), -3.35, 0, 1.0)
  cloth.rotation.y = 0.16; S.add(cloth)
  return { board, oakMat }
}

/** Height of the board's top. */
export const BOARD_Y = 0.418

/** A Chinese cleaver. Its edge is at y = 0 with the blade along x; the handle is at +x. */
export function cleaver() {
  const L = 1.95, H = 0.86, nx = 48, ny = 14, p: number[] = [], idx: number[] = []
  const lo = (u: number) => 0.045 * (2 * u - 1) ** 2 + 0.10 * Math.max(0, 1 - u / 0.05) ** 2 + 0.03 * Math.max(0, (u - 0.96) / 0.04) ** 2
  const hi = (u: number) => H - 0.02 * u - 0.09 * Math.max(0, 1 - u / 0.07) ** 2
  const w = (v: number) => (v < 0.1 ? 0.0007 + v * 0.05 : 0.0057 + (v - 0.1) * 0.022)
  for (const s of [1, -1]) for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { const u = i / nx, v = (j / ny) ** 1.5, a = lo(u); p.push((u - 1) * L, a + (hi(u) - a) * v, s * w(v)) }
  const row = nx + 1, n = row * (ny + 1)
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = j * row + i, b = a + 1, c = a + row, d = c + 1; idx.push(a, b, d, a, d, c, n + a, n + d, n + b, n + a, n + c, n + d) }
  // Close the spine and both ends.
  for (let i = 0; i < nx; i++) { const a = ny * row + i; idx.push(a, a + 1, n + a + 1, a, n + a + 1, n + a) }
  for (let j = 0; j < ny; j++) for (const [i, f] of [[0, 1], [nx, 0]]) { const a = j * row + i, c = a + row; if (f) idx.push(a, c, n + c, a, n + c, n + a); else idx.push(a, n + c, c, a, n + a, n + c) }
  const bg = new THREE.BufferGeometry(); bg.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); bg.setIndex(idx); bg.computeVertexNormals()
  const g = new THREE.Group(), blade = mesh(bg, bladeSteel())
  const collar = mesh(new THREE.CylinderGeometry(0.085, 0.1, 0.24, 24).rotateZ(-Math.PI / 2), steel(0.3), 0.1, H * 0.62, 0)
  const wood = food({ color: 0xffffff, roughness: 0.55, clearcoat: 0.25, clearcoatRoughness: 0.4, surface: 'float r=vn(vec3(p.x*2.2,p.y*26.,p.z*26.)); float s=vn(vec3(p.x*7.,p.y*70.,p.z*70.)); col=mix(vec3(.09,.035,.014),vec3(.26,.11,.045),r); col*=.8+.35*s; hgt=s*.003; rgh=.5+.2*s;' })
  const handle = mesh(turned([[0, 0], [0.085, 0.005], [0.105, 0.12], [0.118, 0.5], [0.122, 0.85], [0.112, 1.05], [0.07, 1.13], [0, 1.14]], 28).rotateZ(-Math.PI / 2), wood, 0.2, H * 0.62, 0)
  handle.scale.z = 0.86
  const cap = mesh(new THREE.SphereGeometry(0.03, 14, 10), steel(0.25, 0xb08d57), 1.34, H * 0.62, 0)
  g.add(blade, collar, handle, cap)
  return g
}

/** A black glass hob with a cast-iron ring over the flames. */
export function hob(g: Engine, x: number) {
  const glass = mesh(new RoundedBoxGeometry(4.3, 0.12, 4.1, 4, 0.05), new THREE.MeshPhysicalMaterial({ color: 0x08090a, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.03 }), x, 0.05, 0)
  const iron = food({ color: 0x17181a, roughness: 0.72, surface: 'hgt=vn(p*40.)*.004+vn(p*90.)*.002; rgh=.66+.2*vn(p*9.);' })
  const o = new THREE.Group(); o.position.set(x, 0.11, 0)
  o.add(mesh(new THREE.CylinderGeometry(0.62, 0.7, 0.14, 48), steel(0.35, 0x8d8d8a), 0, 0.07, 0), mesh(new THREE.CylinderGeometry(0.56, 0.6, 0.07, 48), iron, 0, 0.17, 0))
  o.add(mesh(new THREE.TorusGeometry(1.42, 0.05, 12, 72).rotateX(Math.PI / 2), iron, 0, 0.12, 0))
  for (let i = 0; i < 4; i++) { const a = (i / 4) * 6.283 + 0.785, bar = mesh(new RoundedBoxGeometry(0.95, 0.13, 0.11, 3, 0.03), iron, Math.cos(a) * 1.08, 0.36, Math.sin(a) * 1.08); bar.rotation.y = -a; const leg = mesh(new RoundedBoxGeometry(0.1, 0.34, 0.1, 3, 0.03), iron, Math.cos(a) * 1.44, 0.2, Math.sin(a) * 1.44); leg.rotation.y = -a; o.add(bar, leg) }
  const knob = mesh(turned([[0, 0.2], [0.17, 0.19], [0.2, 0.15], [0.21, 0]], 36, 4), steel(0.3), 1.6, 0.0, 1.62)
  const mark = mesh(new THREE.BoxGeometry(0.02, 0.01, 0.15), new THREE.MeshBasicMaterial({ color: 0xff5a2a }), 0, 0.205, -0.08); knob.add(mark)
  o.add(knob)
  g.scene.add(glass, o)
  return { knob, top: 0.11 + 0.43 }
}

const loopHandle = (r: number, mat: THREE.Material) => {
  const c = new THREE.CatmullRomCurve3([[0, 0, -0.34], [0.2, 0.03, -0.33], [0.34, 0.05, -0.2], [0.36, 0.055, 0], [0.34, 0.05, 0.2], [0.2, 0.03, 0.33], [0, 0, 0.34]].map((q) => new THREE.Vector3(...q)))
  return mesh(new THREE.TubeGeometry(c, 48, r, 12), mat)
}

/** A tall stainless stockpot, open at the top. */
export function stockpot() {
  const m = steel(0.2), g = new THREE.Group(), R = 1.52, H = 1.75
  m.side = THREE.DoubleSide
  g.add(mesh(turned([[0, 0.02], [R - 0.15, 0], [R - 0.02, 0.05], [R, 0.18], [R, H - 0.1], [R + 0.05, H], [R + 0.03, H + 0.035], [R - 0.04, H], [R - 0.05, H - 0.12], [R - 0.05, 0.16], [R - 0.2, 0.07], [0, 0.07]], 110, 5), m))
  for (const s of [0, Math.PI]) { const h = loopHandle(0.055, m); h.position.set(Math.cos(s) * R, H - 0.32, 0); h.rotation.y = s; g.add(h) }
  return { group: g, R: R - 0.05, H }
}

/** An enamelled cast-iron pot and its lid. */
export function casserole() {
  const out = enamel(0x0d3b3a), inn = food({ color: 0x4b4a46, roughness: 0.42, clearcoat: 0.4, side: THREE.DoubleSide, surface: 'hgt=vn(p*30.)*.002; col*=.85+.3*fbm(p*4.);' }), g = new THREE.Group(), R = 1.6, H = 1.05
  g.add(mesh(turned([[0, 0], [R - 0.3, 0], [R - 0.08, 0.1], [R, 0.35], [R + 0.03, H - 0.05], [R + 0.05, H]], 110, 7), out), mesh(turned([[R + 0.05, H], [R - 0.02, H + 0.03], [R - 0.09, H - 0.02], [R - 0.11, 0.38], [R - 0.2, 0.16], [R - 0.42, 0.08], [0, 0.08]], 110, 7), inn))
  for (const s of [0, Math.PI]) { const h = loopHandle(0.085, out); h.position.set(Math.cos(s) * (R + 0.0), H - 0.17, 0); h.rotation.y = s; g.add(h) }
  const lid = new THREE.Group()
  lid.add(mesh(turned([[0, 0.42], [0.5, 0.39], [1.05, 0.28], [R - 0.12, 0.1], [R + 0.04, 0.03], [R + 0.06, 0], [R - 0.05, -0.01]], 110, 7), out), mesh(turned([[0, 0.72], [0.17, 0.7], [0.21, 0.62], [0.12, 0.52], [0.13, 0.4]], 40, 5), steel(0.22, 0xc9a869)))
  return { group: g, lid, R: R - 0.12, H }
}

/** The bowl for the ice bath. */
export function steelBowl() {
  const m = steel(0.16); m.side = THREE.DoubleSide
  const R = 1.75
  return { group: mesh(turned([[0, 0.02], [0.75, 0.0], [1.15, 0.12], [1.52, 0.55], [R, 1.05], [R + 0.07, 1.08], [R + 0.06, 1.12], [R - 0.03, 1.08], [1.48, 0.56], [1.1, 0.16], [0.7, 0.05], [0, 0.05]], 110, 6), m), R }
}

export function mortar() {
  const m = granite(), knobbly = (x: number, y: number, z: number) => wob(x * 9, y * 9, z * 9) * 0.008
  const bowl = mesh(roughen(turned([[0, 0], [0.62, 0], [0.68, 0.08], [0.6, 0.22], [0.86, 0.42], [1.08, 0.85], [1.1, 1.16], [1.04, 1.22], [0.92, 1.16], [0.84, 0.8], [0.6, 0.42], [0.3, 0.3], [0, 0.27]], 96, 6), knobbly), m)
  const pestle = mesh(roughen(turned([[0, 0], [0.2, 0.03], [0.29, 0.16], [0.3, 0.3], [0.2, 0.62], [0.15, 1.1], [0.17, 1.6], [0.2, 1.78], [0.12, 1.9], [0, 1.92]], 48, 6), knobbly), m)
  return { bowl, pestle }
}

/** Glazed crockery: a rimmed plate, with a fine blue line if asked. */
export function plate(R: number, extra: { uniforms: Uniforms; surface: string } = { uniforms: {}, surface: '' }) {
  const line = food({ uniforms: extra.uniforms, color: 0xf3f0ea, side: THREE.DoubleSide, roughness: 0.18, clearcoat: 1, clearcoatRoughness: 0.04, surface: `float r=length(p.xz); col=mix(col,vec3(.045,.12,.24),smoothstep(.016,.009,abs(r-${(R - 0.09).toFixed(3)}))+smoothstep(.009,.004,abs(r-${(R - 0.16).toFixed(3)}))); hgt=vn(p*6.)*.002; ${extra.surface}` })
  return mesh(turned([[0, 0.06], [R * 0.55, 0.06], [R * 0.64, 0.08], [R * 0.74, 0.17], [R * 0.95, 0.25], [R, 0.27], [R, 0.24], [R * 0.74, 0.12], [R * 0.62, 0.02], [R * 0.58, 0], [0, 0.01]], 128, 6), line)
}

export function ricebowl(R = 0.86) {
  const m = porcelain(); m.side = THREE.DoubleSide
  return mesh(turned([[0, 0.1], [R * 0.42, 0.1], [R * 0.44, 0], [R * 0.5, 0], [R * 0.52, 0.09], [R * 0.86, 0.42], [R * 1.02, 0.84], [R * 1.05, 0.86], [R * 1.0, 0.86], [R * 0.82, 0.45], [R * 0.45, 0.14], [0, 0.13]], 96, 6), m)
}

export function dish(R = 0.44) {
  return mesh(turned([[0, 0.05], [R * 0.6, 0.05], [R * 0.9, 0.17], [R, 0.24], [R * 1.04, 0.24], [R * 0.95, 0.13], [R * 0.62, 0], [0, 0]], 64, 6), porcelain())
}

/** A little steel jug for stock, its spout at +x. */
export function jug() {
  const m = steel(0.18); m.side = THREE.DoubleSide
  const geo = turned([[0, 0.02], [0.5, 0], [0.58, 0.06], [0.55, 0.5], [0.44, 1.05], [0.5, 1.3], [0.47, 1.3], [0.41, 1.05], [0.5, 0.5], [0.5, 0.08], [0, 0.06]], 72, 6), p = geo.attributes.position
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = Math.max(0, (y - 0.95) / 0.35) * Math.max(0, x / 0.5) ** 5; p.setX(i, x + k * 0.24); p.setY(i, y + k * 0.06); p.setZ(i, z * (1 - 0.25 * k)) }
  geo.computeVertexNormals()
  const g = new THREE.Group(), c = new THREE.CatmullRomCurve3([[-0.45, 1.18, 0], [-0.8, 1.2, 0], [-0.98, 0.95, 0], [-0.9, 0.5, 0], [-0.54, 0.32, 0]].map((q) => new THREE.Vector3(...q)))
  g.add(mesh(geo, m), mesh(new THREE.TubeGeometry(c, 40, 0.05, 12), m))
  return g
}
