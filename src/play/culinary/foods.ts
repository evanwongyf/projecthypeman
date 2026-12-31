import * as THREE from 'three'
import { chickenMeat, chickenSkin, chilliSkin, cucumberSkin, garlicSkin, leaf, stemGreen, type SauceMap } from './materials'
import { ellipsoid, limb, polygonise, slice, smin, spindle, wob, type Cut, type Sdf } from './geometry'
import { mesh } from './kitchen'

/** A whole dressed chicken, breast up, legs at -x. About 26 cm long. */
export function wholeChicken() {
  const flip = (f: Sdf): Sdf => (x, y, z) => f(x, y, Math.abs(z))
  const body = ellipsoid(0.02, 0.0, 0, 1.12, 0.6, 0.66, 0.05)
  const breast = flip(ellipsoid(0.24, 0.2, 0.25, 0.83, 0.47, 0.37, -0.1))
  const back = ellipsoid(-0.35, -0.14, 0, 0.75, 0.44, 0.6)
  const thigh = flip(ellipsoid(-0.52, -0.02, 0.62, 0.55, 0.42, 0.29, 0.35))
  const drum = flip(limb([-0.62, 0.06, 0.68], [-1.2, 0.24, 0.36], 0.27, 0.105))
  const knuckle = flip(ellipsoid(-1.28, 0.27, 0.32, 0.13, 0.12, 0.13))
  const upper = flip(limb([0.72, 0.1, 0.52], [0.2, -0.14, 0.83], 0.2, 0.14))
  const fore = flip(limb([0.2, -0.14, 0.83], [0.68, -0.2, 0.92], 0.135, 0.105))
  const tip = flip(limb([0.68, -0.2, 0.92], [0.98, -0.12, 0.8], 0.09, 0.05))
  const neck = limb([0.9, 0.05, 0], [1.24, 0.1, 0], 0.27, 0.17)
  const tail = limb([-0.98, 0.0, 0], [-1.26, 0.1, 0], 0.2, 0.07)
  const f: Sdf = (x, y, z) => {
    let d = smin(body(x, y, z), back(x, y, z), 0.3)
    d = smin(d, breast(x, y, z), 0.16)
    d = smin(d, thigh(x, y, z), 0.1)
    d = smin(d, neck(x, y, z), 0.22)
    d = smin(d, tail(x, y, z), 0.2)
    d = smin(d, smin(smin(drum(x, y, z), knuckle(x, y, z), 0.09), thigh(x, y, z), 0.18), 0.045)
    d = smin(d, upper(x, y, z), 0.09)
    d = smin(d, smin(fore(x, y, z), tip(x, y, z), 0.05), 0.04)
    // Slack skin, and the cleft along the breastbone.
    d += 0.012 * wob(x * 5, y * 5, z * 5) + 0.006 * wob(x * 13, y * 11, z * 12)
    d += 0.03 * Math.exp(-((z / 0.05) ** 2)) * Math.max(0, Math.min(1, y * 3)) * Math.max(0, 1 - Math.abs(x - 0.25) * 1.1)
    // Its own weight flattens the back where it sits.
    return -smin(-d, y + 0.44, 0.16)
  }
  const g = polygonise(f, new THREE.Vector3(-1.52, -0.75, -1.18), new THREE.Vector3(1.52, 0.86, 1.18), 0.03)
  const m = mesh(g, chickenSkin())
  g.computeBoundingBox()
  return { mesh: m, u: m.material.userData.uniforms as Record<'cook' | 'wet' | 'salt', THREE.IUniform<number>>, rest: -g.boundingBox!.min.y - 0.01 }
}

/** A boned, poached half breast with its skin on, to be carved across. */
export function boneless(sauce: SauceMap) {
  const a = ellipsoid(0, 0.25, 0, 1.28, 0.36, 0.6, 0.04), b = ellipsoid(0.35, 0.24, 0.1, 0.8, 0.4, 0.55), c = ellipsoid(-0.75, 0.2, -0.05, 0.62, 0.27, 0.45)
  const f: Sdf = (x, y, z) => {
    const d = smin(smin(a(x, y, z), b(x, y, z), 0.25), c(x, y, z), 0.25) + 0.012 * wob(x * 4, y * 5, z * 4) + 0.005 * wob(x * 12, y * 11, z * 12)
    // Flat underneath, where it sits on the board.
    const h = Math.max(0.08 - Math.abs(d + y), 0) / 0.08
    return Math.max(d, -y) + h * h * 0.02
  }
  return { geo: polygonise(f, new THREE.Vector3(-1.5, -0.1, -0.85), new THREE.Vector3(1.5, 0.8, 0.85), 0.034), skin: chickenSkin(sauce), meat: chickenMeat(sauce) }
}

export const cucumberGeometry = () => {
  const r = (t: number, th: number) => 0.235 * Math.pow(Math.sin(Math.PI * Math.min(1, Math.max(0, t * 0.985 + 0.0075))), 0.17) * (1 + 0.022 * Math.sin(th * 5) + 0.02 * Math.sin(t * 9 + th))
  return { geo: spindle(3.3, r, (t) => [0.02 * Math.sin(t * 3), 0.1 * Math.sin(t * 2.6)], 90, 60), skin: cucumberSkin() }
}

export function chilli(seed: number) {
  const L = 1.0 + 0.16 * Math.sin(seed * 5), r = (t: number, th: number) => (t < 0.03 ? 0.075 + t : 0.115 * Math.pow(1 - t, 0.42) * (1 + 0.05 * Math.sin(th * 3 + t * 8 + seed)))
  const bend = (t: number): [number, number] => [0.015, 0.22 * (t - 0.4) ** 2 * (seed % 2 ? 1 : -1)]
  const g = new THREE.Group(), geo = spindle(L, r, bend, 54, 26), skin = chilliSkin()
  const y0 = bend(0), c = new THREE.CatmullRomCurve3([new THREE.Vector3(-L / 2 + 0.02, y0[0], y0[1]), new THREE.Vector3(-L / 2 - 0.12, y0[0] + 0.02, y0[1] + 0.02), new THREE.Vector3(-L / 2 - 0.32, y0[0] + 0.09, y0[1] + 0.03)])
  const st = stemGreen(), cap = mesh(new THREE.SphereGeometry(0.088, 18, 10, 0, 6.2832, 0, 1.4).rotateZ(Math.PI / 2), st, -L / 2 + 0.02, y0[0], y0[1])
  g.add(mesh(geo, skin), mesh(new THREE.TubeGeometry(c, 14, 0.028, 8), st), cap)
  return { group: g, geo, skin }
}

/** One plump clove, papery and flat on one side. */
export const clove = () => {
  const r = (t: number, th: number) => 0.2 * Math.pow(Math.sin(Math.PI * Math.pow(Math.min(0.999, Math.max(0.001, t)), 0.72)), 0.62) * (1 + 0.1 * Math.cos(th)) * (1 - 0.18 * Math.max(0, -Math.cos(th)))
  return mesh(spindle(0.66, r, (t) => [0.05 * Math.sin(t * 3.1), 0], 44, 34), garlicSkin())
}

/** A leafy sprig of coriander. */
export function coriander() {
  const g = new THREE.Group(), st = stemGreen(), lf = leaf()
  const sh = new THREE.Shape(); sh.moveTo(0, 0)
  // A fan of three toothed lobes.
  const pts: [number, number][] = [[0.05, 0.05], [0.16, 0.06], [0.14, 0.12], [0.21, 0.17], [0.13, 0.19], [0.13, 0.27], [0.06, 0.24], [0, 0.33], [-0.06, 0.24], [-0.13, 0.27], [-0.13, 0.19], [-0.21, 0.17], [-0.14, 0.12], [-0.16, 0.06], [-0.05, 0.05]]
  for (let i = 0; i < pts.length; i++) { const [x, y] = pts[i], q = pts[Math.max(0, i - 1)]; sh.quadraticCurveTo((x + q[0]) / 2 * 1.12, (y + q[1]) / 2 * 1.06, x, y) }
  const lg = new THREE.ShapeGeometry(sh, 5), p = lg.attributes.position
  for (let i = 0; i < p.count; i++) p.setZ(i, 0.35 * p.getX(i) ** 2 * 3 - 0.5 * p.getY(i) ** 2 + 0.01 * Math.sin(p.getX(i) * 40))
  lg.computeVertexNormals()
  for (let k = 0; k < 6; k++) {
    const a = (k / 6) * 2.6 - 1.3, l = 0.42 + 0.2 * Math.sin(k * 7), end = new THREE.Vector3(Math.sin(a) * l, 0.1 + 0.12 * Math.cos(k * 3), -Math.cos(a) * l)
    g.add(mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(new THREE.Vector3(0, 0, 0.35), new THREE.Vector3(0, 0.12, 0), end), 12, 0.011, 6), st))
    for (let j = -1; j <= 1; j++) { const l1 = mesh(lg, lf); l1.position.copy(end); l1.rotation.set(-1.15 + 0.3 * Math.sin(k * 5 + j), -a - j * 0.85, 0.2 * j, 'YXZ'); l1.scale.setScalar(0.95 - 0.16 * Math.abs(j)); g.add(l1) }
  }
  return g
}

/** One piece of cut food: its skin and its cut faces, kept as one object. */
export class Piece {
  readonly obj = new THREE.Group()
  cut: Cut
  private skin: THREE.Mesh
  private caps: THREE.Mesh | null = null
  private capMat: THREE.Material
  constructor(cut: Cut, skinMat: THREE.Material, capMat: THREE.Material) {
    this.capMat = capMat; this.cut = cut
    this.skin = mesh(cut.skin, skinMat)
    this.obj.add(this.skin)
    this.set(cut)
  }
  set(cut: Cut) {
    if (this.cut !== cut) { this.skin.geometry.dispose(); this.caps?.geometry.dispose() }
    this.cut = cut
    this.skin.geometry = cut.skin
    if (cut.caps && !this.caps) { this.caps = mesh(cut.caps, this.capMat); this.obj.add(this.caps) }
    else if (cut.caps && this.caps) this.caps.geometry = cut.caps
    if (this.caps) this.caps.visible = !!cut.caps
  }
  box() { const b = new THREE.Box3().setFromBufferAttribute(this.cut.skin.attributes.position as THREE.BufferAttribute); return b }
  /** Cuts at x, keeps the left part, and returns the part that comes away on the right. */
  cutAt(x: number, slope = 0): Piece {
    const r = slice(this.cut.skin, x, slope, this.cut.caps)
    this.set(r.left)
    return new Piece(r.right, this.skin.material as THREE.Material, this.capMat)
  }
}
