import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { clamp, ease, Engine, lerp, type View } from './engine'
import { AT, BOARD_Y, bake, buildRoom, casserole, cleaver, dish, hob, jug, loadScans, mesh, mortar, plate, ricebowl, steelBowl, stockpot, type Scans } from './kitchen'
import { boneless, chilli, clove, coriander, cucumberGeometry, Piece, wholeChicken } from './foods'
import { food, garlicFlesh, paste, riceGrain, rng, SauceMap, steel } from './materials'
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js'
import { spindle, wob } from './geometry'
import { cutFaces } from './textures'
import { Broth, Flames, grainGeometry, Particles, Steam, Stream } from './fx'
import { Sound } from './audio'

export const STEPS = [
  { title: 'Slice the ginger', how: 'Move to aim, press to cut. Hold to keep chopping.', why: 'Thin, even coins perfume the stock.' },
  { title: 'Chop the spring onion', how: 'Hold and sweep to the left.', why: 'Some for the bird, some for the sauce.' },
  { title: 'Smash and mince the garlic', how: 'Press to smash each clove, then keep chopping.', why: 'Smashing slips the skin off and wakes the garlic up.' },
  { title: 'Slice the cucumber', how: 'Move to aim, press to cut. Hold to keep chopping.', why: 'Cool, crisp slices to sit under the chicken.' },
  { title: 'Salt and stuff the chicken', how: 'Hold and rub salt all over the skin.', why: 'Salt smooths the skin; ginger and spring onion go inside.' },
  { title: 'Poach it gently', how: 'Hold to lower it in, then keep the heat at a bare simmer.', why: 'A rolling boil toughens the meat. Aim for the green band.' },
  { title: 'Plunge into ice', how: 'Press to dunk. Three times.', why: 'The shock sets the skin silky, with a layer of jelly beneath.' },
  { title: 'Toast the rice', how: 'Hold and stir in circles. Don’t let it catch.', why: 'Every grain gets a coat of chicken fat, garlic and ginger.' },
  { title: 'Pour in the stock', how: 'Hold to pour. Stop at the line.', why: 'The poaching stock is what makes it chicken rice.' },
  { title: 'Pound the chilli sauce', how: 'Press to pound.', why: 'Red chilli, garlic, ginger and a squeeze of lime.' },
  { title: 'Carve the chicken', how: 'Move to aim, press to cut.', why: 'Clean strokes across the breast, skin still on.' },
  { title: 'Plate and dress', how: 'Hold and drizzle the soy and sesame over the chicken.', why: 'The last touch.' },
] as const

export type Hud = {
  step: number
  /** 0 to 1 through the present step. */
  progress: number
  /** A line that replaces the step's instructions for a while. */
  hint: string | null
  /** The stove's dial is in the player's hands. */
  heat: { temp: number; lo: number; hi: number } | null
  note: { text: string; good: boolean; id: number } | null
  scores: number[] | null
}
export type Tag = { x: number; y: number; text: string; good: boolean } | null

type Slice = { piece: Piece; at: THREE.Group; age: number; t: number }

const V3 = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z)

export class ChickenRice {
  readonly g: Engine
  readonly snd = new Sound()
  /** Does the present step by itself, to show how it goes. */
  auto = false
  heat = 0.62
  hud: Hud = { step: 0, progress: 0, hint: null, heat: null, note: null, scores: null }
  private onHud: (h: Hud) => void
  private onTag: (t: Tag) => void
  private scores: number[] = []
  private noteId = 0

  private scans!: Scans
  private caps!: ReturnType<typeof cutFaces>
  private knife = new THREE.Group()
  private knifeIn!: THREE.Group
  private bits!: Particles
  private drops!: Particles
  private salt!: Particles
  private prep: THREE.Mesh[] = []
  private gingerSlices: Slice[] = []
  private cucumberSlices: Slice[] = []
  private meatSlices: Slice[] = []
  private mince!: THREE.InstancedMesh
  private chick!: ReturnType<typeof wholeChicken>
  private hook!: THREE.Group
  private pot!: ReturnType<typeof stockpot>
  private potTop = 0
  private broth!: Broth
  private flames!: Flames
  private flames2!: Flames
  private potSteam!: Steam
  private riceSteam!: Steam
  private ice!: THREE.InstancedMesh
  private iceWater!: Broth
  private rice!: Rice
  private cass!: ReturnType<typeof casserole>
  private cassY = 0
  private spoon = new THREE.Group()
  private stream!: Stream

  constructor(host: HTMLElement, onHud: (h: Hud) => void, onTag: (t: Tag) => void) {
    this.g = new Engine(host)
    this.onHud = onHud
    this.onTag = onTag
  }

  private set(h: Partial<Hud>) { this.hud = { ...this.hud, ...h }; this.onHud(this.hud) }
  private progress(p: number) { p = Math.round(clamp(p) * 100) / 100; if (p !== this.hud.progress) this.set({ progress: p }) }
  private note(text: string, good = true) { this.set({ note: { text, good, id: ++this.noteId } }); if (good) this.snd.tick() }

  // ── setting up ──
  async load(onProgress: (k: number) => void) {
    const g = this.g, S = g.scene
    const [, scans] = await Promise.all([g.environment(), loadScans((k) => onProgress(k * 0.75))])
    this.scans = scans
    await buildRoom(g, scans)
    onProgress(0.85)
    await new Promise((r) => setTimeout(r))
    this.caps = cutFaces()

    this.knifeIn = cleaver()
    this.knifeIn.rotation.y = -Math.PI / 2
    this.knife.add(this.knifeIn)
    S.add(this.knife)
    this.layKnife()

    const wet = (color: number, opacity = 0.8) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.05, clearcoat: 1, transparent: true, opacity })
    this.bits = new Particles(g, food({ color: 0xe9e6b0, roughness: 0.4 }))
    this.drops = new Particles(g, wet(0xf6f4e6, 0.38))
    this.salt = new Particles(g, new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.25 }), new THREE.BoxGeometry(1, 1, 1), 420)

    for (let i = 0; i < 4; i++) { const b = ricebowl(0.7); b.position.set(-2.3 + i * 1.6, 0, -1.95); S.add(b); this.prep.push(b) }

    // The stove, pot and stock.
    const h1 = hob(g, AT.pot), h2 = hob(g, AT.rice)
    this.potTop = h1.top
    this.pot = stockpot(); this.pot.group.position.set(AT.pot, h1.top, 0); S.add(this.pot.group)
    this.broth = new Broth(g, this.pot.R, 0xd9b566, 0.5)
    this.broth.mesh.position.set(AT.pot, h1.top + 1.36, 0)
    this.flames = new Flames(g, AT.pot, 0.28, 0, 0.66); this.flames2 = new Flames(g, AT.rice, 0.28, 0, 0.66)
    this.potSteam = new Steam(g, AT.pot, h1.top + 1.3, 0.1, 3, 3.6)
    this.riceSteam = new Steam(g, AT.rice, h2.top + 0.3, 0.1, 3, 3.4)
    g.frame(() => { this.flames.heat = Math.max(0, this.flames.heat) })

    this.chick = wholeChicken()
    this.chick.mesh.visible = false
    S.add(this.chick.mesh)
    this.hook = new THREE.Group()
    const curve = new THREE.CatmullRomCurve3([V3(-0.16, -0.02, 0), V3(-0.1, -0.16, 0), V3(0.06, -0.14, 0), V3(0.08, 0.06, 0), V3(0, 0.3, 0), V3(0, 1.4, 0), V3(0, 4.4, 0)])
    this.hook.add(mesh(new THREE.TubeGeometry(curve, 80, 0.032, 10), steel(0.2)))
    this.hook.visible = false
    S.add(this.hook)

    this.buildIce()
    this.cass = casserole(); this.cassY = h2.top
    this.cass.group.position.set(AT.rice, h2.top, 0); S.add(this.cass.group)
    this.cass.lid.position.set(AT.rice + 4.25, 0.02, -1.1); S.add(this.cass.lid)
    this.rice = new Rice(g, this.cass.R)
    g.near(this.rice.mesh, AT.rice); g.near(this.ice, AT.ice)
    this.rice.mesh.position.set(AT.rice, h2.top + 0.1, 0)

    const sp = scans.spoon.clone(); sp.position.set(0, 0.05, -0.55)
    this.spoon.add(sp); this.spoon.quaternion.setFromUnitVectors(V3(0, 0, -1), V3(0.42, 1, 0.62).normalize()); this.spoon.visible = false; S.add(this.spoon)
    this.stream = new Stream(g, 0xe2c078, 0.1)
    onProgress(0.95)
    await g.warm()
    onProgress(1)
  }

  private buildIce() {
    const g = this.g, b = steelBowl()
    b.group.position.set(AT.ice, 0, 0.1); g.scene.add(b.group)
    this.iceWater = new Broth(g, 1.62, 0xcfe4ea, 0.32); this.iceWater.mesh.position.set(AT.ice, 0.86, 0.1)
    const n = 46, r = rng(4)
    this.ice = new THREE.InstancedMesh(new RoundedBoxGeometry(0.36, 0.32, 0.34, 4, 0.07), food({
      color: 0xffffff, roughness: 0.07, transparent: true, opacity: 0.62, clearcoat: 1, clearcoatRoughness: 0.03, ior: 1.31, envMapIntensity: 1.7,
      surface: 'float f=smoothstep(.22,.0,length(p+vec3(.01,.02,0.))+.06*vn(p*20.)); float k=smoothstep(.02,.0,abs(vn(p*9.)-.5)); col=mix(vec3(.58,.74,.80),vec3(.97,.99,1.),f+k*.35); hgt=vn(p*9.)*.012+vn(p*24.)*.003; rgh=.06+.2*k;',
    }), n)
    this.ice.frustumCulled = false; this.ice.castShadow = true; this.ice.renderOrder = 3
    const seat = Array.from({ length: n }, () => { const a = r() * 6.28, d = Math.sqrt(r()) * 1.38; return { a, d, q: new THREE.Quaternion().setFromEuler(new THREE.Euler(r() * 6, r() * 6, r() * 6)), ph: r() * 6, y: r() * 0.14 - 0.05 } })
    const m = new THREE.Matrix4(), p = V3(0, 0, 0), one = V3(1, 1, 1), q = new THREE.Quaternion(), e = new THREE.Euler()
    g.scene.add(this.ice)
    g.frame(() => {
      if (Math.abs(g.camera.position.x - AT.ice) > 7) return
      const k = 0.02 + this.slosh * 0.16, c = this.chick.mesh, near = c.visible && Math.abs(c.position.x - AT.ice) < 0.8 ? clamp((2.1 - c.position.y) / 1.1) : 0
      seat.forEach((s, i) => {
        const d = Math.min(1.5, lerp(s.d, 0.8 + s.d * 0.5, near)), z = Math.sin(s.a) * d
        p.set(AT.ice + Math.cos(s.a) * d, 0.84 + s.y + Math.sin(g.time * 2 + s.ph) * k, 0.1 + z)
        this.ice.setMatrixAt(i, m.compose(p, q.setFromEuler(e.set(Math.sin(g.time * 1.3 + s.ph) * k * 1.6, 0, Math.cos(g.time * 1.1 + s.ph) * k * 1.6)).multiply(s.q), one))
      })
      this.ice.instanceMatrix.needsUpdate = true
    })
    g.frame((dt) => { this.slosh *= Math.exp(-dt * 1.8); this.iceWater.boil = this.slosh * 0.5 })
  }
  private slosh = 0
  private sauceMap = new SauceMap()

  /** The knife at rest beside the board. */
  private layKnife() { this.shine(0.2); this.knife.position.set(3.7, 0.03, 1.5); this.knife.rotation.set(0, -0.32, Math.PI / 2, 'YXZ'); this.knifeIn.rotation.set(0, -Math.PI / 2, 0) }

  /** The opening view: everything laid out, camera drifting. */
  intro() {
    this.g.cut({ at: [3.4, 3.1, 7.6], look: [0.2, 0.75, -0.3], fov: 34 })
    const c = this.chick.mesh
    c.visible = true; c.position.set(0, BOARD_Y + this.chick.rest, 0.1); c.rotation.set(0, 0.42, 0)
    void this.g.fade(1, 1.4)
    this.g.spin(true)
  }

  // ── the recipe ──
  async cook(from = 0) {
    this.chick.mesh.visible = false
    const run = [this.ginger, this.scallion, this.garlic, this.cucumber, this.season, this.poach, this.chill, this.toast, this.steamRice, this.sauce, this.carve, this.dress]
    for (let i = 0; i < run.length; i++) {
      this.set({ step: i, progress: 0, hint: null, heat: null })
      const wasAuto = this.auto
      if (i < from) this.auto = true
      const s = clamp(await run[i].call(this))
      this.scores[i] = this.auto && i >= from ? Math.min(s, 0.8) : s
      if (i < from) this.auto = wasAuto; else this.auto = false
      this.onTag(null)
      this.progress(1)
      this.note(s > 0.86 ? 'Perfect' : s > 0.65 ? 'Lovely' : s > 0.4 ? 'Good enough' : 'It’ll do', s > 0.4)
      if (s > 0.65) this.snd.good()
    }
    await this.g.wait(0.6)
    this.snd.finish()
    this.set({ scores: this.scores })
  }

  /** Waits for a press; in auto, for a moment. */
  private press(autoAfter = 0.8) {
    return new Promise<void>((done) => {
      let t = 0
      const end = () => { off(); this.g.onDown = null; done() }
      const off = this.g.frame((dt) => { if (this.auto && (t += dt) > autoAfter) end() })
      this.g.onDown = end
    })
  }
  private held() { return this.g.pointerDown || this.auto }

  private thunk(kind: 'crisp' | 'soft' | 'miss', hard = 1) { this.snd.chop(kind); this.g.bump(hard) }

  /**
   * Cutting one food into slices. The knife follows the pointer, every press
   * brings it down wherever it is, and the mesh really is cut there; the slice
   * topples and nudges the ones before it along.
   */
  private async chop(o: { piece: Piece; x: number; z: number; count: number; ideal: number; view: View; kind: 'crisp' | 'soft'; gap: number; slope?: number; upright?: number; juice: number; tall: number }): Promise<{ score: number; slices: Slice[] }> {
    const g = this.g, { piece } = o, slope = o.slope ?? 0
    g.shot(o.view)
    piece.obj.position.set(o.x - 5, BOARD_Y, o.z)
    g.scene.add(piece.obj)
    const box0 = piece.box(), sink = -box0.min.y
    await Promise.all([
      g.tween(0.9, (k) => { piece.obj.position.set(o.x - 5 * (1 - k), BOARD_Y + sink + Math.sin(k * 3.14) * 0.5, o.z); piece.obj.rotation.x = (1 - k) * -5 }, ease.out),
      this.liftKnife(o.x + box0.max.x + 0.1, o.tall, slope),
    ])
    this.thunk('miss', 0.3)
    const slices: Slice[] = [], errs: number[] = [], kn = this.knife
    let busy = false, right = o.x + box0.max.x, t = 0, aim = right - o.ideal, done: () => void = () => undefined
    const hover = BOARD_Y + o.tall + 0.34, min = o.ideal * 0.32, left = o.x + box0.min.x + 0.35

    const cut = async () => {
      busy = true
      const y0 = kn.position.y
      let through = false
      const x = kn.position.x, th = right - x, ok = th > min && x > left
      await g.tween(ok ? 0.1 : 0.09, (k) => {
        kn.position.y = lerp(y0, BOARD_Y - 0.035, k); this.knifeIn.rotation.z = 0.05 * Math.sin(k * 3.14)
        if (!through && k > 0.55 && ok) {
          through = true
          const s = piece.cutAt(x - o.x, slope), b = s.box()
          for (const m of s.obj.children as THREE.Mesh[]) m.geometry.translate(-b.max.x, -b.min.y, 0)
          const at = new THREE.Group(); at.add(s.obj); at.position.set(o.x + b.max.x, BOARD_Y, o.z); g.scene.add(at)
          slices.forEach((q) => q.age++)
          slices.push({ piece: s, at, age: 0, t: b.max.x - b.min.x })
          right = x
          if (slices.length > 1) errs.push(Math.abs(th - o.ideal) / o.ideal)
          const good = slices.length > 1 && Math.abs(th - o.ideal) < o.ideal * 0.3
          ;((this.bits.mesh.material as THREE.MeshPhysicalMaterial).color).setHex(o.juice)
          this.bits.emit(V3(x, BOARD_Y + 0.12, o.z), o.kind === 'crisp' ? 7 : 3, { spread: 1.5, up: 1.7, size: 0.008, floor: BOARD_Y + 0.004, area: 0.2, life: 1.3 })
          this.progress(slices.length / o.count)
          if (good && slices.length % 4 === 0) this.note('Even!')
        }
      }, ease.in)
      this.thunk(ok ? o.kind : 'miss', ok ? 1 : 0.6)
      const y1 = kn.position.y
      await g.tween(0.12, (k) => (kn.position.y = lerp(y1, hover, k)), ease.out)
      busy = false
      if (slices.length >= o.count) done()
    }
    const off = g.frame((dt) => {
      t += dt
      // Slices settle against one another like a pushed-over row of books.
      for (const s of slices) {
        const rest = right + s.t + 0.06 + s.age * o.gap * (slices.length > 9 ? 9 / slices.length + 0.12 : 1)
        const a = o.upright ?? Math.PI / 2 - Math.asin(clamp((s.t / o.gap) * 1.05, 0.12, 1)), k = 1 - Math.exp(-dt * 13)
        s.at.position.x += (rest - s.at.position.x) * k
        s.at.rotation.z += (-(s.age === 0 ? a * 0.8 : a) - s.at.rotation.z) * k * 0.8
      }
      if (busy) return
      const p = g.hit(BOARD_Y + o.tall * 0.6)
      if (this.auto) { aim = right - o.ideal * (0.94 + 0.12 * Math.sin(slices.length * 7)); if (t > 0.3) { t = 0; kn.position.x = aim; void cut(); return } }
      else aim = clamp(p.x, left, right + 0.5)
      kn.position.x += (aim - kn.position.x) * Math.min(1, dt * 22)
      kn.position.y += (hover + Math.sin(g.time * 2.3) * 0.012 - kn.position.y) * Math.min(1, dt * 14)
      const th = right - kn.position.x, q = g.project(V3(kn.position.x, BOARD_Y + o.tall + 0.05, o.z + 0.3))
      this.onTag(th > 0.01 ? { ...q, text: `${(th * 100).toFixed(0)} mm`, good: slices.length === 0 || Math.abs(th - o.ideal) < o.ideal * 0.35 } : null)
      // Held down, the knife keeps going as you move along the food.
      if (g.pointerDown && !this.auto && th > o.ideal * 0.72) void cut()
    })
    g.onDown = () => { if (!busy) void cut() }
    await new Promise<void>((r) => (done = r))
    g.onDown = null; off(); this.onTag(null)
    const score = 1 - Math.min(0.9, (errs.reduce((a, b) => a + b, 0) / Math.max(1, errs.length)) * 1.15)
    await g.wait(0.25)
    return { score, slices }
  }

  private shine(k: number) { this.g.dim((this.knifeIn.children[0] as THREE.Mesh).material as THREE.MeshPhysicalMaterial, k) }
  private async liftKnife(x: number, tall: number, slope = 0) {
    this.shine(0.6)
    const k0 = this.knife.position.clone(), q0 = this.knife.quaternion.clone(), q1 = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, -Math.atan(slope)))
    const to = V3(x, BOARD_Y + tall + 0.34, 1.08)
    await this.g.tween(0.8, (k) => { this.knife.position.lerpVectors(k0, to, k); this.knife.position.y += Math.sin(k * 3.14) * 0.5; this.knife.quaternion.slerpQuaternions(q0, q1, k) })
  }
  private async restKnife() {
    const k0 = this.knife.position.clone(), q0 = this.knife.quaternion.clone()
    this.layKnife()
    const k1 = this.knife.position.clone(), q1 = this.knife.quaternion.clone()
    await this.g.tween(0.7, (k) => { this.knife.position.lerpVectors(k0, k1, k); this.knife.position.y += Math.sin(k * 3.14) * 0.7; this.knife.quaternion.slerpQuaternions(q0, q1, k) })
    this.snd.clink()
  }

  /** Tosses slices, one after another, into a bowl or anywhere else. */
  private async toss(list: Slice[], to: (i: number) => { p: THREE.Vector3; e: THREE.Euler; mid?: boolean }, each = 0.05, high = 1.1) {
    await Promise.all(list.map(async (s, i) => {
      await this.g.wait(i * each + 0.01)
      const p0 = s.at.position.clone(), q0 = s.at.quaternion.clone(), { p, e, mid } = to(i), q1 = new THREE.Quaternion().setFromEuler(e)
      // Measured from the slice's middle, not the corner it pivots on.
      if (mid) p.sub(s.piece.box().getCenter(V3(0, 0, 0)).applyQuaternion(q1))
      await this.g.tween(0.5, (k) => { s.at.position.lerpVectors(p0, p, k); s.at.position.y += Math.sin(k * 3.14) * high; s.at.quaternion.slerpQuaternions(q0, q1, k) })
      if (i % 2 === 0) this.snd.tick()
    }))
  }
  private intoBowl(b: number, r = 0.3) {
    const c = this.prep[b].position, rnd = rng(b * 31 + 5)
    return (i: number) => ({ mid: true, p: V3(c.x + (rnd() - 0.5) * r * 2, 0.33 + i * 0.03, c.z + (rnd() - 0.5) * r * 2), e: new THREE.Euler((rnd() - 0.5) * 1.1, rnd() * 6, -1.3 + (rnd() - 0.5) * 0.9) })
  }
  private async sweep(v: View = { at: [0.6, 4.6, 6.2], look: [0.1, 0.35, -0.6] }) { this.g.shot(v); await this.g.wait(0.35) }

  // 1
  private async ginger() {
    const { geo, mat } = bake(this.scans.ginger)
    // The scan stands on end: lay it down and bring it to life size.
    geo.center().scale(0.31, 0.31, 0.31).rotateZ(-Math.PI / 2 + 0.12)
    const p = new Piece({ skin: geo, caps: null }, mat, this.caps.ginger)
    const r = await this.chop({ piece: p, x: -0.55, z: 0.15, count: 9, ideal: 0.09, kind: 'crisp', gap: 0.19, juice: 0xe8d48a, tall: 0.42, view: { at: [1.7, 2.7, 3.9], look: [0.02, 0.55, 0.1], fov: 27 } })
    this.gingerSlices = r.slices
    void this.sweep()
    await Promise.all([this.restKnife(), this.toss(r.slices, this.intoBowl(0, 0.24)), this.away(p.obj)])
    return r.score
  }
  private async away(o: THREE.Object3D) { const x = o.position.x; await this.g.tween(0.6, (k) => (o.position.x = x - 6 * k), ease.in); o.visible = false }

  // 2
  private async scallion() {
    const g = this.g, n = 5, R = 0.085
    g.shot({ at: [1.5, 3.0, 4.1], look: [0, 0.5, 0.05], fov: 28 })
    const mat = food({
      color: 0xffffff, roughness: 0.38, clearcoat: 0.4, clearcoatRoughness: 0.3, side: THREE.DoubleSide, glow: 0.1,
      surface: 'float t=p.x+.10*vn(p*4.); float l=vn(vec3(p.x*1.2,p.y*60.,p.z*60.)); col=mix(vec3(.93,.94,.86),vec3(.62,.78,.38),smoothstep(-1.5,-.7,t)); col=mix(col,vec3(.13,.36,.07),smoothstep(-.9,.3,t)); col=mix(col,vec3(.055,.22,.035),smoothstep(.2,1.5,t)); col*=.82+.32*l; hgt=l*.004; rgh=.36;',
    })
    const stalks = Array.from({ length: n }, (_, i) => {
      const z = (i - 2) * 0.165 + 0.1, geo = spindle(3.5, (t, th) => R * (0.8 + 0.28 * Math.sin(i + 1)) * (1 + 0.55 * Math.max(0, 0.1 - t) * 10 * 0.4) * (1 + 0.04 * Math.sin(th * 3 + t * 9)), (t) => [0.012 * Math.sin(t * 5 + i), 0.07 * Math.sin(t * 2.4 + i * 1.7)], 110, 20)
      const m = mesh(geo, mat, 0, BOARD_Y + R + (i % 2) * 0.012, z)
      g.scene.add(m)
      return { m, z, base: (geo.attributes.position.array as Float32Array).slice() }
    })
    const wall: [number, number][] = [[0.062, -0.5], [0.079, -0.5], [0.081, 0], [0.079, 0.5], [0.062, 0.5], [0.06, 0], [0.062, -0.5]]
    const ring = new THREE.LatheGeometry(wall.flatMap(([a, b]) => [new THREE.Vector2(a, b), new THREE.Vector2(a, b * 0.999)]), 22)
    const rings = new THREE.InstancedMesh(ring, food({ color: 0xffffff, roughness: 0.5, clearcoat: 0.18, clearcoatRoughness: 0.4, side: THREE.DoubleSide, glow: 0.1, surface: 'float r=length(p.xz), f=vn(vec3(p.xz*70.,p.y*2.)); vec3 pale=mix(col,vec3(.72,.82,.48),.55); col=mix(pale,col,smoothstep(.062,.079,r)); col*=.75+.45*f; hgt=f*.004;' }), 170)
    rings.count = 0; rings.castShadow = rings.receiveShadow = true; rings.frustumCulled = false; g.scene.add(rings); g.near(rings, 0)
    type R1 = { p: THREE.Vector3; v: THREE.Vector3; e: THREE.Euler; w: number; len: number; down: boolean; s: number }
    const list: R1[] = [], m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = V3(1, 1, 1), kn = this.knife
    await Promise.all([g.tween(0.8, (k) => stalks.forEach((s) => (s.m.position.x = -6 * (1 - k))), ease.out), this.liftKnife(1.6, 0.25)])
    let right = 1.75, busy = false, t = 0
    const END = -0.75, col = new THREE.Color(), white = new THREE.Color(0.8, 0.86, 0.6), green = new THREE.Color(0.10, 0.30, 0.05)
    const cut = async () => {
      busy = true
      const x = kn.position.x, len = right - x, ok = len > 0.025, y0 = kn.position.y
      await g.tween(0.055, (k) => (kn.position.y = lerp(y0, BOARD_Y - 0.035, k)), ease.in)
      if (ok) {
        // Long pieces are cut into rings on the way, so nothing is left whole.
        const parts = Math.min(3, Math.max(1, Math.round(len / 0.1)))
        for (const s of stalks) {
          const p = s.m.geometry.attributes.position
          for (let i = 0; i < p.count; i++) p.setX(i, Math.min(s.base[i * 3], x))
          p.needsUpdate = true
          for (let k = 0; k < parts && list.length < 170; k++) {
            const cx = x + (len * (k + 0.5)) / parts
            rings.setColorAt(list.length, col.copy(white).lerp(green, clamp((cx + 0.9) / 1.7)).multiplyScalar(0.85 + Math.random() * 0.4))
            list.push({ p: V3(cx, BOARD_Y + R, s.z), v: V3(0.5 + Math.random() * 1.3, 0.5 + Math.random() * 1.2, (Math.random() - 0.5) * 1.1), e: new THREE.Euler(0, 0, Math.PI / 2), w: (Math.random() - 0.5) * 16, len: len / parts, down: false, s: 0.85 + Math.random() * 0.3 })
          }
        }
        if (rings.instanceColor) rings.instanceColor.needsUpdate = true
        right = x; this.progress((1.75 - right) / (1.75 - END))
        ;(this.bits.mesh.material as THREE.MeshPhysicalMaterial).color.setHex(0xa8c86a)
        this.bits.emit(V3(x, BOARD_Y + 0.1, 0.1), 5, { spread: 1.2, up: 1.4, size: 0.01, floor: BOARD_Y, area: 0.4 })
      }
      this.thunk(ok ? 'crisp' : 'miss', 0.7)
      const y1 = kn.position.y
      await g.tween(0.075, (k) => (kn.position.y = lerp(y1, BOARD_Y + 0.4, k)), ease.out)
      busy = false
    }
    const land = g.frame((dt) => {
      list.forEach((r, i) => {
        if (!r.down) {
          r.v.y -= 11 * dt; r.p.addScaledVector(r.v, dt); r.e.x += r.w * dt; r.e.z += r.w * 0.6 * dt
          const floor = BOARD_Y + r.len * 0.5 * r.s
          if (r.p.y < floor && r.v.y < 0) { r.down = true; r.p.y = floor + Math.random() * 0.05; r.e.set((Math.random() - 0.5) * 0.35, Math.random() * 6, (Math.random() - 0.5) * 0.35) }
        }
        rings.setMatrixAt(i, m4.compose(r.p, q.setFromEuler(r.e), sc.set(r.s * (0.8 + (i % 5) * 0.07), r.len, r.s)))
      })
      rings.count = list.length; rings.instanceMatrix.needsUpdate = true
    })
    const off = g.frame((dt) => {
      if (busy) return
      t += dt
      const aim = this.auto ? right - 0.105 : clamp(g.hit(BOARD_Y + 0.2).x, END - 0.1, 1.9)
      kn.position.x += (aim - kn.position.x) * Math.min(1, dt * 24)
      kn.position.y += (BOARD_Y + 0.4 - kn.position.y) * Math.min(1, dt * 12)
      if (this.held() && t > 0.06 && right > END && right - kn.position.x > 0.06) { t = 0; void cut() }
    })
    g.onDown = () => { if (!busy) void cut() }
    await new Promise<void>((r) => { const o2 = g.frame(() => { if (right <= END && !busy) { o2(); r() } }) })
    off(); g.onDown = null
    await g.wait(0.5)
    land()
    void this.sweep()
    const c = this.prep[1].position, rnd = rng(9), from = list.map((r) => ({ p: r.p.clone(), q: new THREE.Quaternion().setFromEuler(r.e) })), to = list.map((_, i) => { const a = rnd() * 6.28, d = Math.sqrt(rnd()) * 0.42 * Math.min(1, 0.55 + i / 200); return { p: V3(c.x + Math.cos(a) * d, 0.2 + (i / list.length) * 0.3 * (1.15 - d), c.z + Math.sin(a) * d), q: new THREE.Quaternion().setFromEuler(new THREE.Euler(rnd() * 6, rnd() * 6, rnd() * 6)) } })
    const p = V3(0, 0, 0)
    this.snd.grains()
    await Promise.all([this.restKnife(), ...stalks.map((s) => this.away(s.m)), g.tween(1.1, (k) => {
      list.forEach((r, i) => { const u = ease.io(clamp(k * 1.7 - (i / list.length) * 0.7)); p.lerpVectors(from[i].p, to[i].p, u); p.y += Math.sin(u * 3.14) * 0.9; rings.setMatrixAt(i, m4.compose(p, q.slerpQuaternions(from[i].q, to[i].q, u), sc.set(r.s, r.len, r.s))) })
      rings.instanceMatrix.needsUpdate = true
    }, ease.line)])
    return 0.95
  }

  // 3
  private async garlic() {
    const g = this.g, kn = this.knife
    g.shot({ at: [1.0, 2.9, 3.7], look: [0, 0.5, 0.1], fov: 27 })
    const flesh = garlicFlesh(), skinBit = food({ color: 0xf0e6d2, roughness: 0.5, side: THREE.DoubleSide, transparent: true, opacity: 0.92, surface: 'float s=vn(vec3(p.x*20.,p.y*3.,p.z*20.)); col=mix(col,vec3(.75,.55,.56),s*.25); hgt=s*.01;' })
    const cloves = Array.from({ length: 4 }, (_, i) => { const m = clove(); m.position.set(-1.02 + i * 0.68, BOARD_Y + 0.17, 0.1 + 0.12 * Math.sin(i * 2.4)); m.rotation.y = 0.5 + i * 0.9; m.castShadow = true; g.scene.add(m); return m })
    await Promise.all(cloves.map((m, i) => { const y = m.position.y; m.position.y = 6; return g.wait(i * 0.1).then(() => g.tween(0.45, (k) => { m.position.y = lerp(4, y, k); m.rotation.x = (1 - k) * 4 }, ease.in)).then(() => this.snd.tick()) }))
    // The blade turned flat, for smashing.
    const flat = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, Math.PI / 2)), q0 = kn.quaternion.clone(), k0 = kn.position.clone()
    await g.tween(0.8, (k) => { kn.position.lerpVectors(k0, V3(cloves[0].position.x + 0.42, BOARD_Y + 0.95, 1.1), k); kn.position.y += Math.sin(k * 3.14) * 0.5; kn.quaternion.slerpQuaternions(q0, flat, k) })
    const shells: THREE.Mesh[] = []
    for (let i = 0; i < cloves.length; i++) {
      const c = cloves[i], x0 = kn.position.x
      await g.tween(0.22, (k) => (kn.position.x = lerp(x0, c.position.x + 0.42, k)))
      await this.press(0.35)
      const y0 = kn.position.y
      await g.tween(0.07, (k) => (kn.position.y = lerp(y0, BOARD_Y + 0.2, k)), ease.in)
      this.snd.crunch(); this.thunk('miss', 1.5)
      c.material = flesh as never
      c.scale.set(1.2, 0.5, 1.45); c.position.y = BOARD_Y + 0.09
      ;(this.bits.mesh.material as THREE.MeshPhysicalMaterial).color.setHex(0xf4ecc8)
      this.bits.emit(V3(c.position.x, BOARD_Y + 0.1, c.position.z), 16, { spread: 2.2, up: 1.6, size: 0.022, floor: BOARD_Y + 0.01, life: 2.5, area: 0.2 })
      for (let j = 0; j < 3; j++) {
        const s = mesh(new THREE.SphereGeometry(0.22, 14, 10, j * 2, 1.7, 0.6, 1.7), skinBit); s.scale.set(1.35, 0.72, 0.9); s.position.copy(c.position); shells.push(s); g.scene.add(s)
        const a = j * 2.1 + i, p0 = s.position.clone(), p1 = V3(p0.x + Math.cos(a) * 0.55, BOARD_Y + 0.05, p0.z + Math.sin(a) * 0.5 + 0.1), r = [a * 3, a * 5, a]
        void g.tween(0.75, (k) => { s.position.lerpVectors(p0, p1, k); s.position.y += Math.sin(k * 3.14) * 0.45; s.rotation.set(r[0] * k, r[1] * k, r[2] * k) }, ease.out)
      }
      this.progress(((i + 1) / 4) * 0.4)
      await g.tween(0.28, (k) => (kn.position.y = lerp(BOARD_Y + 0.2, BOARD_Y + 0.95, k)), ease.out)
    }
    await g.wait(0.2)
    await Promise.all(shells.map((s) => { const p0 = s.position.clone(); return g.tween(0.55, (k) => { s.position.set(p0.x - 1.2 * k, p0.y + k * 1.2, p0.z + 5 * k); s.rotation.x += 0.1 }, ease.in).then(() => (s.visible = false)) }))

    // Mincing: each cut turns the lumps into more and smaller ones.
    this.set({ hint: 'Now mince it: hold and run the knife back and forth.' })
    const N = 420, r = rng(12), m4 = new THREE.Matrix4(), sc = V3(1, 1, 1), p = V3(0, 0, 0)
    const chunk = mergeVertices(new THREE.IcosahedronGeometry(0.62, 3).deleteAttribute('normal').deleteAttribute('uv')).scale(1.15, 0.7, 0.85), cp = chunk.attributes.position
    for (let i = 0; i < cp.count; i++) { const k = 1 + 0.3 * wob(cp.getX(i) * 4.5, cp.getY(i) * 4.5, cp.getZ(i) * 4.5); cp.setXYZ(i, cp.getX(i) * k, cp.getY(i) * k, cp.getZ(i) * k) }
    chunk.computeVertexNormals()
    const mince = (this.mince = new THREE.InstancedMesh(chunk, flesh, N)); mince.castShadow = mince.receiveShadow = true; mince.frustumCulled = false; g.scene.add(mince); g.near(mince, 0)
    const seeds = Array.from({ length: N }, () => { const c = cloves[Math.floor(r() * 4)].position, a = r() * 6.28, d = Math.sqrt(r()); return { x: c.x + Math.cos(a) * d * 0.3, z: c.z + Math.sin(a) * d * 0.24, q: new THREE.Quaternion().setFromEuler(new THREE.Euler(r() * 6, r() * 6, r() * 6)), s: 0.7 + r() * 0.6, h: r() } })
    let fine = 0
    const draw = () => { const cnt = Math.floor(lerp(26, N, fine ** 0.8)), size = lerp(0.24, 0.056, fine ** 0.5); seeds.forEach((s, i) => { if (i >= cnt) return; mince.setMatrixAt(i, m4.compose(p.set(s.x, BOARD_Y + size * 0.36 + s.h * 0.1 * fine, s.z), s.q, sc.setScalar(size * s.s))) }); mince.count = cnt; mince.instanceMatrix.needsUpdate = true }
    draw(); cloves.forEach((c) => (c.visible = false))
    await this.liftKnife(0.9, 0.2)
    let busy = false, t = 0
    const cut = async () => {
      busy = true; t = 0
      const y0 = kn.position.y, x = kn.position.x
      await g.tween(0.05, (k) => (kn.position.y = lerp(y0, BOARD_Y - 0.035, k)), ease.in)
      const near = seeds.filter((s) => Math.abs(s.x - x) < 0.22)
      if (near.length > 8) { fine = Math.min(1, fine + 0.036); near.forEach((s) => { s.x += (s.x - x) * 0.18 + (r() - 0.5) * 0.09 - s.x * 0.05; s.z += (r() - 0.5) * 0.09 - (s.z - 0.1) * 0.04; s.q.setFromEuler(new THREE.Euler(r() * 6, r() * 6, r() * 6)) }); draw(); this.bits.emit(V3(x, BOARD_Y + 0.08, 0.1), 4, { spread: 1, up: 1.2, size: 0.012, floor: BOARD_Y, area: 0.3 }); this.progress(0.4 + fine * 0.6) }
      this.thunk('crisp', 0.6)
      await g.tween(0.065, (k) => (kn.position.y = lerp(BOARD_Y - 0.035, BOARD_Y + 0.42, k)), ease.out)
      busy = false
    }
    g.onDown = () => { if (!busy) void cut() }
    const off = g.frame((dt) => { if (busy) return; t += dt; const aim = this.auto ? Math.sin(g.time * 2.4) * 1.0 : clamp(g.hit(BOARD_Y + 0.1).x, -1.5, 1.5); kn.position.x += (aim - kn.position.x) * Math.min(1, dt * 20); if (this.held() && t > 0.03 && fine < 1) void cut() })
    await new Promise<void>((res) => { const o2 = g.frame(() => { if (fine >= 1 && !busy) { o2(); res() } }) })
    off(); g.onDown = null
    void this.sweep()
    const c = this.prep[2].position, a0 = seeds.map((s) => V3(s.x, BOARD_Y + 0.02 + s.h * 0.1, s.z)), a1 = seeds.map((_, i) => { const a = r() * 6.28, d = Math.sqrt(r()) * 0.4; return V3(c.x + Math.cos(a) * d, 0.22 + (i / N) * 0.22 * (1.2 - d * 1.6), c.z + Math.sin(a) * d) })
    this.snd.grains()
    await Promise.all([this.restKnife(), g.tween(1, (k) => { seeds.forEach((s, i) => { const u = ease.io(clamp(k * 1.6 - (i / N) * 0.6)); p.lerpVectors(a0[i], a1[i], u); p.y += Math.sin(u * 3.14) * 0.8; mince.setMatrixAt(i, m4.compose(p, s.q, sc.setScalar(0.052 * s.s))) }); mince.instanceMatrix.needsUpdate = true }, ease.line)])
    return 0.95
  }

  // 4
  private async cucumber() {
    const { geo, skin } = cucumberGeometry()
    const r = await this.chop({ piece: new Piece({ skin: geo, caps: null }, skin, this.caps.cucumber), x: -1.0, z: 0.1, count: 13, ideal: 0.085, kind: 'crisp', gap: 0.2, juice: 0xdcebb4, tall: 0.48, view: { at: [1.9, 2.6, 3.8], look: [0.1, 0.55, 0.1], fov: 28 } })
    this.cucumberSlices = r.slices
    const rest = this.g.scene.children.find((o) => o.children.some((c) => (c as THREE.Mesh).material === skin) && o.position.x < 0)
    void this.sweep()
    await Promise.all([this.restKnife(), this.toss(r.slices, this.intoBowl(3, 0.26)), rest ? this.away(rest) : null])
    return r.score
  }

  // 5
  private async season() {
    const g = this.g, c = this.chick.mesh, u = this.chick.u
    c.visible = true; c.rotation.set(0, 0.42, 0)
    g.shot({ at: [1.2, 3.7, 5.2], look: [0, 0.95, 0], fov: 29 })
    await g.tween(0.75, (k) => c.position.set(0, BOARD_Y + this.chick.rest + 5 * (1 - k), 0.1), ease.in)
    this.snd.thud(); g.bump(1.6)
    await g.tween(0.35, (k) => c.scale.set(1 + 0.03 * Math.sin(k * 6.3) * (1 - k), 1 - 0.05 * Math.sin(k * 6.3) * (1 - k), 1 + 0.03 * Math.sin(k * 6.3) * (1 - k)))
    let done = 0, tick = 0
    const last = V3(9, 9, 9)
    await new Promise<void>((res) => {
      const off = g.frame((dt) => {
        if (this.auto) g.pointer.set(Math.sin(g.time * 3.1) * 0.24, 0.05 + Math.sin(g.time * 4.3) * 0.16)
        const h = this.held() ? g.pick([c]) : null
        if (h) {
          const moved = Math.min(0.2, h.point.distanceTo(last)); last.copy(h.point)
          done += moved * 0.045 + dt * 0.02; u.salt.value = done * 0.75
          this.salt.emit(h.point.clone().add(V3(0, 0.45, 0)), 3, { spread: 0.35, up: 0.2, size: 0.016, floor: h.point.y + 0.01, life: 0.8, area: 0.28 })
          // The skin gives a little under the hand.
          c.scale.y = 1 - 0.012 * Math.abs(Math.sin(g.time * 9)); c.rotation.z = Math.sin(g.time * 5) * 0.006
          if ((tick += dt) > 0.13) { tick = 0; this.snd.grains() }
          this.progress(done * 0.8)
        }
        if (done >= 1) { off(); res() }
      })
    })
    this.note('Well seasoned')
    this.set({ hint: 'Ginger and spring onion go inside.' })
    g.shot({ at: [-3.4, 2.6, 4.4], look: [-0.9, 0.9, 0.2], fov: 30 })
    await g.wait(0.7)
    const mouth = V3(-1.0, 0, 0).applyEuler(c.rotation).add(c.position)
    await this.toss(this.gingerSlices.slice(0, 6), (i) => ({ p: mouth.clone().add(V3(0.32, -0.05 + i * 0.01, 0)), e: new THREE.Euler(i, i, 1) }), 0.13, 1.2)
    this.gingerSlices.slice(0, 6).forEach((s) => (s.at.visible = false))
    this.progress(1)
    await g.tween(0.8, (k) => { u.salt.value = 0.75 * (1 - k); u.wet.value = 0.35 * k })
    return 0.95
  }

  /** Hangs the chicken from the hook, its neck end up by `tilt`. */
  private hang(x: number, y: number, z: number, tilt: number, sway = 0) {
    const c = this.chick.mesh
    c.position.set(x, y, z); c.rotation.set(sway, 0.3, tilt)
    const n = V3(1.16, 0.12, 0).applyEuler(c.rotation).add(c.position)
    this.hook.position.copy(n)
  }

  // 6
  private async poach() {
    const g = this.g, c = this.chick.mesh, u = this.chick.u, deep = this.potTop + 0.12 + this.chick.rest, high = this.potTop + 3.5
    const ch = { x: 0, y: BOARD_Y + this.chick.rest, t: 0 }
    this.hook.visible = true
    g.shot({ at: [AT.pot + 1.6, 6.1, 6.9], look: [AT.pot, 1.9, 0], fov: 33 }, 1.7)
    this.flames.heat = 0.7; this.snd.bed('flame', 0.12); this.potSteam.power = 0.45; this.broth.boil = 0.3; this.snd.bed('boil', 0.14)
    await g.tween(1.9, (k) => { const y = lerp(ch.y, high, Math.min(1, k * 1.8)); this.hang(lerp(0, AT.pot, ease.io(clamp(k * 1.5 - 0.5))), y, 0, 0.95 * Math.min(1, k * 2.4), Math.sin(k * 9) * 0.05) }, ease.line)
    let d = 0, wet = false
    await new Promise<void>((res) => {
      const off = g.frame((dt) => {
        if (this.held()) d = Math.min(1, d + dt * 0.62)
        this.hang(AT.pot, lerp(high, deep, ease.io(d)), 0, 0.95 * (1 - ease.io(clamp(d * 1.8 - 0.8))), Math.sin(g.time * 2.4) * 0.03 * (1 - d))
        if (!wet && c.position.y < this.broth.mesh.position.y + 0.75) { wet = true; this.snd.splash(); this.drops.emit(V3(AT.pot, this.broth.mesh.position.y, 0), 46, { spread: 2.1, up: 4.2, size: 0.024, floor: this.broth.mesh.position.y - 0.05, area: 1 }) }
        this.broth.mesh.position.y = this.potTop + 1.36 + 0.22 * clamp(d * 1.6 - 0.5)
        this.progress(d * 0.15)
        if (d >= 1) { off(); res() }
      })
    })
    const hy = this.hook.position.y
    void g.tween(0.7, (k) => (this.hook.position.y = hy + 6 * k), ease.in).then(() => (this.hook.visible = false))
    // Holding a bare simmer.
    let temp = 78, cooked = 0, good = 0, total = 0
    const lo = 82, hi = 91
    this.set({ hint: 'Turn the dial: keep the temperature in the green.', heat: { temp, lo, hi } })
    let shown = 0, warned = 0
    await new Promise<void>((res) => {
      const off = g.frame((dt) => {
        if (this.auto) this.heat = clamp(0.69 + (86.5 - temp) * 0.05)
        temp += (22 + this.heat * 92 - temp) * dt * 0.34 + Math.sin(g.time * 0.9) * dt * 1.1
        const boil = clamp((temp - 74) / 26)
        this.broth.boil = boil ** 1.5; this.flames.heat = 0.25 + this.heat * 0.95; this.potSteam.power = 0.25 + boil * 0.75
        this.snd.bed('boil', 0.05 + boil * 0.55)
        const inside = temp > lo && temp < hi
        total += dt; if (inside) good += dt
        if (temp > 74) cooked += dt * (inside ? 1 : 0.55)
        u.cook.value = ease.io(clamp(cooked / 13)); u.wet.value = 0.35 + 0.3 * clamp(cooked / 13)
        c.position.y = deep + Math.sin(g.time * 1.4) * 0.018 * (1 + boil * 2); c.rotation.x = Math.sin(g.time * 1.1) * 0.03 * boil
        if (boil > 0.85 && Math.random() < dt * 7) this.drops.emit(V3(AT.pot, this.broth.mesh.position.y + 0.05, 0), 3, { spread: 1.4, up: 2.4, size: 0.018, area: 1.1, floor: this.broth.mesh.position.y })
        if ((shown += dt) > 0.12) { shown = 0; this.set({ heat: { temp, lo, hi } }) }
        if (total > 4 && g.time - warned > 5 && !inside) { warned = g.time; this.note(temp >= hi ? 'Too fierce: turn it down' : 'Barely warm: turn it up', false) }
        this.progress(0.15 + 0.85 * (cooked / 15))
        if (cooked > 15) { off(); res() }
      })
    })
    this.set({ heat: null, hint: null })
    this.flames.heat = 0.2; this.broth.boil = 0.12; this.snd.bed('boil', 0.06)
    return 0.25 + 0.8 * (good / total)
  }

  // 7
  private async chill() {
    const g = this.g, u = this.chick.u, high = 3.3, from = this.chick.mesh.position.clone()
    this.hook.visible = true
    g.shot({ at: [AT.pot + 3.4, 5.2, 8.2], look: [AT.pot + 1.6, 1.9, 0], fov: 33 }, 1.8)
    await g.tween(1.4, (k) => { this.hang(AT.pot, lerp(from.y, this.potTop + 3.5, k), 0, 1.05 * k); if (Math.random() < 0.6) this.drops.emit(this.chick.mesh.position.clone().add(V3(-0.4, -0.9, 0)), 1, { spread: 0.1, up: 0.1, size: 0.022, area: 0.5, floor: this.broth.mesh.position.y }) })
    this.flames.heat = 0; this.snd.bed('flame', 0)
    this.potSteam.power = 0.15
    void g.wait(0.3).then(() => g.shot({ at: [AT.ice + 1.5, 4.3, 6.4], look: [AT.ice, 1.35, 0.1], fov: 32 }, 1.9))
    await g.tween(1.5, (k) => this.hang(lerp(AT.pot, AT.ice, k), lerp(this.potTop + 3.5, high, k), 0.1 * k, 1.05, Math.sin(k * 8) * 0.06))
    const steam = new Steam(g, AT.ice, 1.3, 0.1, 2.6, 2.8); steam.power = 0.5
    let d = 0, dips = 0
    const cd = this.chick.mesh
    const idle = g.frame(() => { this.hang(AT.ice, lerp(high, 1.42, d), 0.1, lerp(1.05, 0.2, d), Math.sin(g.time * 2.1) * 0.025 * (1 - d)); if (d < 0.1 && Math.random() < 0.25) this.drops.emit(cd.position.clone().add(V3(-0.35, -0.95, 0)), 1, { spread: 0.1, up: 0.1, size: 0.02, floor: 0.9, area: 0.4 }) })
    while (dips < 3) {
      await this.press(0.4)
      await g.tween(0.34, (k) => (d = k), ease.in)
      this.snd.splash(); this.slosh = 1; g.bump(0.8)
      this.drops.emit(V3(AT.ice, 0.95, 0.1), 60, { spread: 2.6, up: 4.6, size: 0.024, floor: 0.02, area: 1.1, life: 1.1 })
      const w = u.wet.value
      await g.tween(0.75, (k) => (u.wet.value = lerp(w, 0.65 + 0.12 * dips, k)))
      dips++; this.progress(dips / 3); steam.power = 0.5 - dips * 0.16
      if (dips < 3) await g.tween(0.55, (k) => (d = 1 - k), ease.out)
    }
    u.wet.value = 1
    this.note('Silky skin')
    await g.wait(0.7)
    idle()
    await g.tween(0.9, (k) => (this.hook.position.y += k * 0.3), ease.in)
    this.hook.visible = false; steam.power = 0
    return 1
  }

  /** The spoon's bowl at (x, z) in the rice pot, dipped into the grains. */
  private stirAt(x: number, y: number, z: number) { this.spoon.position.set(AT.rice + x, y, z) }

  // 8
  private async toast() {
    const g = this.g, floor = this.cassY + 0.1
    this.snd.bed('boil', 0)
    g.shot({ at: [AT.rice + 1.1, 5.0, 5.4], look: [AT.rice, 0.95, 0], fov: 31 }, 1.7)
    await g.wait(1.1)
    this.flames2.heat = 0.6; this.snd.bed('flame', 0.1)
    // Golden chicken fat spreads and shimmers.
    const oil = new Broth(g, 1.28, 0xf2b92c, 0.42); oil.mesh.position.set(AT.rice, floor + 0.012, 0); oil.boil = 0.12
    await g.tween(1.1, (k) => oil.mesh.scale.setScalar(Math.max(0.01, k)), ease.out)
    this.snd.bed('sizzle', 0.09); this.riceSteam.power = 0.25
    // Garlic goes in first.
    const b = this.prep[2]; b.position.set(AT.rice - 0.1, floor + 2.1, 0)
    const N = 420, r = rng(77), gar = new THREE.InstancedMesh(this.mince.geometry, food({ color: 0xffffff, roughness: 0.35, clearcoat: 0.6, glow: 0.1, surface: 'col=mix(vec3(.94,.84,.52),vec3(.80,.50,.16),fbm(p*2.)*.8);' }), N); gar.castShadow = true; gar.frustumCulled = false; g.scene.add(gar); g.near(gar, AT.rice)
    this.mince.visible = false; b.visible = false
    const at = Array.from({ length: N }, () => { const a = r() * 6.28, d = Math.sqrt(r()) * 1.1; return { x: Math.cos(a) * d, z: Math.sin(a) * d, s: 0.035 + r() * 0.03, q: new THREE.Quaternion().setFromEuler(new THREE.Euler(r() * 6, r() * 6, r() * 6)), l: r() } })
    const m4 = new THREE.Matrix4(), p = V3(0, 0, 0), sc = V3(1, 1, 1)
    await g.tween(1.0, (k) => { at.forEach((s, i) => { const u = clamp(k * 1.8 - s.l * 0.8); gar.setMatrixAt(i, m4.compose(p.set(AT.rice + s.x * (0.3 + 0.7 * u), lerp(floor + 2.6, floor + 0.03, u * u), s.z * (0.3 + 0.7 * u)), s.q, sc.setScalar(s.s))) }); gar.instanceMatrix.needsUpdate = true }, ease.line)
    this.snd.bed('sizzle', 0.3); this.snd.grains()
    const spit = g.frame((dt) => { if (Math.random() < dt * 26) { const a = Math.random() * 6.28, d = Math.sqrt(Math.random()) * 1.2; (this.drops.mesh.material as THREE.MeshPhysicalMaterial).color.setHex(0xf6d98a); this.drops.emit(V3(AT.rice + Math.cos(a) * d, floor + 0.06, Math.sin(a) * d), 1, { spread: 0.4, up: 1.5, size: 0.016, floor, life: 0.5 }) } })
    await g.wait(0.7)
    this.rice.pour()
    this.snd.grains(); const gr = setTicks(6, (i) => g.wait(i * 0.16).then(() => this.snd.grains())); void gr
    await g.wait(1.7)
    this.snd.bed('sizzle', 0.22)
    this.spoon.visible = true
    await g.tween(0.5, (k) => this.stirAt(0.5, lerp(floor + 3, floor + 0.2, k), 0.2), ease.out)
    let done = 0, idle = 0, worst = 0, scr = 0
    const pos = new THREE.Vector2(0.5, 0.2), prev = pos.clone(), to = new THREE.Vector2()
    await new Promise<void>((res) => {
      const off = g.frame((dt) => {
        if (this.auto) to.set(Math.cos(g.time * 4.2) * (0.5 + 0.4 * Math.sin(g.time * 0.9)), Math.sin(g.time * 4.2) * (0.5 + 0.4 * Math.sin(g.time * 0.9)))
        else { const h = g.hit(floor + 0.2); to.set(h.x - AT.rice, h.z); if (to.length() > 1.12) to.setLength(1.12) }
        const down = this.held()
        prev.copy(pos); if (down) pos.lerp(to, Math.min(1, dt * 11))
        const sp = pos.distanceTo(prev) / Math.max(dt, 1e-3)
        this.stirAt(pos.x, floor + (down ? 0.13 : 0.34) + 0.02 * Math.sin(g.time * 9) * Math.min(1, sp), pos.y)
        if (down && sp > 0.2) { this.rice.stir(pos.x, pos.y, (pos.x - prev.x) / dt, (pos.y - prev.y) / dt); done += Math.min(sp, 5) * dt * 0.032; idle = Math.max(0, idle - dt * 3); if ((scr += dt) > 0.2) { scr = 0; this.snd.grains() } }
        else idle += dt
        worst = Math.max(worst, idle)
        this.rice.u.oil.value = clamp(done)
        this.riceSteam.power = 0.25 + clamp(idle * 0.15) * 0.5
        this.snd.bed('sizzle', 0.16 + clamp(idle * 0.2) * 0.25)
        if (idle > 3 && idle - dt <= 3) this.note('Keep it moving!', false)
        this.progress(done)
        if (done >= 1) { off(); res() }
      })
    })
    spit()
    this.note('Glossy and fragrant')
    await g.tween(0.6, (k) => this.stirAt(pos.x, floor + 0.13 + 4 * k, pos.y), ease.in); this.spoon.visible = false
    this.garlicBits = gar; this.oil = oil
    return 1 - clamp((worst - 3) / 9) * 0.6
  }
  private garlicBits!: THREE.InstancedMesh
  private oil!: Broth

  // 9
  private async steamRice() {
    const g = this.g, floor = this.cassY + 0.1, stock = new Broth(g, this.cass.R - 0.02, 0xd8ac50, 0.55), lo = 0.5, hi = 0.6
    stock.mesh.position.set(AT.rice, floor, 0); stock.mesh.scale.set(0.8, 1, 0.8)
    g.shot({ at: [AT.rice + 0.7, 4.3, 5.6], look: [AT.rice, 1.15, 0], fov: 30 })
    const mark = new THREE.Mesh(new THREE.TorusGeometry(this.cass.R - 0.03, 0.013, 8, 96).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x9dffc0, transparent: true, opacity: 0.8 }))
    mark.position.set(AT.rice, floor + (lo + hi) / 2, 0); g.scene.add(mark)
    const j = jug(); g.scene.add(j)
    const top = floor + 1.75
    await g.tween(0.9, (k) => { j.position.set(AT.rice - 2.0 + 0.25 * k, top + 2 * (1 - k), 0.1) }, ease.out)
    let level = 0, tilt = 0
    await new Promise<void>((res) => {
      const off = g.frame((dt) => {
        const on = this.auto ? level < 0.545 : g.pointerDown
        tilt += ((on ? 1 : 0) - tilt) * Math.min(1, dt * 6)
        j.rotation.z = -1.12 * tilt
        const lip = V3(0.72, 1.36, 0).applyEuler(j.rotation).add(j.position)
        this.stream.flow = tilt > 0.72 ? (tilt - 0.72) / 0.28 : 0
        this.stream.from.copy(lip); this.stream.to.set(lip.x + 0.42, floor + Math.max(0.05, level), 0.1)
        if (this.stream.flow > 0.1) { level += dt * 0.135 * this.stream.flow; if (Math.random() < dt * 40) this.drops.emit(this.stream.to.clone(), 2, { spread: 0.8, up: 1.4, size: 0.022, floor: floor + level - 0.02 }) }
        stock.boil = 0.15 + this.stream.flow * 0.55
        const y = floor + level
        stock.mesh.position.y = y; const s = clamp(0.8 + level * 0.7, 0.8, 1); stock.mesh.scale.set(s, 1, s)
        this.rice.float(level)
        this.snd.bed('pour', this.stream.flow * 0.3); this.snd.bed('sizzle', 0.12 * (1 - clamp(level * 5)))
        this.riceSteam.power = 0.35 + this.stream.flow * 0.5
        ;(mark.material as THREE.MeshBasicMaterial).opacity = 0.45 + 0.4 * Math.sin(g.time * 5) ** 2
        this.progress((level / lo) * 0.5)
        if (level > hi + 0.16 || (!on && level > lo - 0.06 && tilt < 0.1)) { off(); res() }
      })
    })
    this.stream.flow = 0; this.snd.bed('pour', 0); this.snd.bed('sizzle', 0)
    const err = level < lo ? lo - level : level > hi ? level - hi : 0
    this.note(err === 0 ? 'Right on the line' : level > hi ? 'A little wet' : 'A little dry', err === 0)
    mark.visible = false
    void g.tween(0.7, (k) => (j.position.y = top + 4 * k), ease.in).then(() => (j.visible = false))
    // Lid on, low heat, and time runs on.
    const lid = this.cass.lid, l0 = lid.position.clone(), rim = this.cassY + this.cass.H + 0.03
    this.set({ hint: 'Lid on, low heat. Twenty minutes go by…' })
    await g.tween(1.1, (k) => { lid.position.set(lerp(l0.x, AT.rice, k), lerp(l0.y, rim, ease.in(k)) + Math.sin(k * 3.14) * 1.7, lerp(l0.z, 0, k)) })
    this.snd.clink(); g.bump(0.6); this.garlicBits.visible = false
    g.shot({ at: [AT.rice + 2.2, 2.9, 7.2], look: [AT.rice, 1.35, 0], fov: 29 }, 1.4)
    this.riceSteam.mesh.position.y = rim - 0.1; this.riceSteam.power = 0.55; this.snd.bed('boil', 0.3)
    await g.tween(4.2, (k) => { lid.position.y = rim + Math.max(0, Math.sin(g.time * 23)) * 0.018 * Math.sin(k * 3.14); lid.rotation.z = Math.sin(g.time * 19) * 0.006 * Math.sin(k * 3.14); this.flames2.heat = 0.6 - 0.45 * k; this.progress(0.5 + k * 0.4) }, ease.line)
    this.snd.bed('boil', 0); this.snd.bed('flame', 0); this.flames2.heat = 0
    stock.mesh.visible = false; this.oil.mesh.visible = false
    this.rice.cooked()
    this.set({ hint: 'Press to lift the lid.' })
    await this.press(0.7)
    g.shot({ at: [AT.rice + 0.8, 4.4, 4.6], look: [AT.rice, 1.0, 0], fov: 28 }, 1.8)
    this.riceSteam.power = 1; this.riceSteam.mesh.position.y = floor + 0.4
    await g.tween(1.2, (k) => { lid.position.set(AT.rice + 4.25 * ease.io(clamp(k * 1.4 - 0.4)), rim + Math.sin(k * 3.14) * 1.8 * (1 - 0) + (0.02 - rim) * ease.in(k), -1.1 * k); lid.rotation.z = -0.5 * Math.sin(k * 3.14) })
    this.snd.clink()
    this.progress(1)
    this.note('Fluffy, every grain apart')
    await g.wait(1.5)
    this.riceSteam.power = 0.4
    return 1 - clamp(err / 0.16) * 0.7
  }

  // 10
  private async sauce() {
    const g = this.g, X = AT.mortar, { bowl, pestle } = mortar(), rnd = rng(21)
    bowl.position.set(X, 0, 0); g.scene.add(bowl, pestle)
    pestle.position.set(X + 1.9, 0.27, 0.5); pestle.rotation.z = -1.5
    const pods = [0, 1, 2, 3, 4].map((i) => { const c = chilli(i + 1); c.group.position.set(X - 1.9 + (i % 2) * 0.25, 0.11, -0.7 + i * 0.36); c.group.rotation.y = 0.35 + i * 0.12; g.scene.add(c.group); return c })
    const { geo: lg, mat: lm } = bake(this.scans.lime); lg.center().rotateZ(Math.PI / 2)
    const lime = new Piece({ skin: lg, caps: null }, lm, this.caps.lime), limeR = lime.cutAt(0)
    lime.obj.position.set(X + 1.65, 0.27, 1.45); lime.obj.rotation.set(0, -0.5, 1.45); limeR.obj.position.set(X + 2.35, 0.27, 1.15); limeR.obj.rotation.set(0, 0.9, 0); g.scene.add(lime.obj, limeR.obj)
    g.shot({ at: [X + 0.7, 5.7, 4.1], look: [X + 0.1, 0.62, 0.12], fov: 28 }, 1.8)
    await g.wait(1.5)
    // The chillies are cut up and tipped in with garlic and ginger.
    const lumps: { o: THREE.Object3D; p: THREE.Vector3; s: number }[] = []
    const drop = async (o: THREE.Object3D, i: number) => {
      const a = rnd() * 6.28, d = 0.1 + rnd() * 0.38, p1 = V3(X + Math.cos(a) * d, 0.42 + d * 0.32 + rnd() * 0.16, Math.sin(a) * d), p0 = o.position.clone(), r0 = o.rotation.clone(), k1 = [rnd() * 5, rnd() * 5, rnd() * 5]
      await g.wait(i * 0.045)
      await g.tween(0.55, (k) => { o.position.lerpVectors(p0, p1, k); o.position.y += Math.sin(k * 3.14) * 1.5; o.rotation.set(r0.x + k1[0] * k, r0.y + k1[1] * k, r0.z + k1[2] * k) })
      if (i % 3 === 0) this.snd.tick()
      lumps.push({ o, p: p1, s: 1 })
    }
    const jobs: Promise<void>[] = []
    let n = 0
    for (const c of pods) {
      const pc = new Piece({ skin: c.geo.toNonIndexed(), caps: null }, c.skin, this.caps.chilli), parts: Piece[] = []
      for (const x of [0.32, 0.13, -0.06, -0.25]) parts.push(pc.cutAt(x))
      parts.push(pc)
      const e = c.group.rotation
      for (const q of parts) { const b = q.box(), cx = (b.min.x + b.max.x) / 2; for (const m of q.obj.children as THREE.Mesh[]) m.geometry.translate(-cx, 0, 0); q.obj.position.copy(V3(cx, 0, 0).applyEuler(e).add(c.group.position)); q.obj.rotation.copy(e); g.scene.add(q.obj); jobs.push(drop(q.obj, n++)) }
      c.group.visible = false
    }
    this.snd.chop()
    for (let i = 0; i < 4; i++) { const c = clove(); c.material = garlicFlesh() as never; c.scale.setScalar(0.72); c.position.set(X - 2.4, 0.2, -0.6 + i * 0.3); g.scene.add(c); jobs.push(drop(c, n++)) }
    for (const s of this.gingerSlices.slice(6, 9)) { s.at.visible = true; s.at.position.set(X - 2.6, 0.3, 0.6); jobs.push(drop(s.at, n++)) }
    await Promise.all(jobs)
    // The paste, rising as the lumps break down.
    const pm = paste(), pg = new THREE.SphereGeometry(0.62, 72, 30, 0, 6.2832, 0, 1.45), pp = pg.attributes.position, base = (pp.array as Float32Array).slice(), pa = mesh(pg, pm, X, 0.44, 0); pa.scale.set(0.01, 0.01, 0.01); g.scene.add(pa)
    const shape = (k: number) => { for (let i = 0; i < pp.count; i++) { const x = base[i * 3], y = base[i * 3 + 1], z = base[i * 3 + 2], w = 1 + 0.10 * wob(x * 9 + k * 5, y * 9, z * 9 + k * 3) + 0.05 * wob(x * 24, y * 24 + k * 9, z * 24); pp.setXYZ(i, x * w, y * w * 0.42 - 0.22 * Math.exp(-(x * x + z * z) * 9), z * w) } pp.needsUpdate = true; pg.computeVertexNormals() }
    shape(0)
    const p0 = pestle.position.clone(), rest = V3(X + 0.12, 1.45, 0.05)
    await g.tween(0.7, (k) => { pestle.position.lerpVectors(p0, rest, k); pestle.position.y += Math.sin(k * 3.14) * 0.6; pestle.rotation.z = lerp(-1.5, -0.2, k) })
    let done = 0
    const COUNT = 16
    ;(this.bits.mesh.material as THREE.MeshPhysicalMaterial).color.setHex(0xd23a14)
    while (done < COUNT) {
      await this.press(0.12)
      const a = done * 2.4, tx = X + Math.cos(a) * 0.16, tz = Math.sin(a) * 0.16, x0 = pestle.position.x, z0 = pestle.position.z
      await g.tween(0.1, (k) => { pestle.position.set(lerp(x0, tx, k), lerp(1.45, 0.42 + 0.1 * clamp(done / COUNT), k), lerp(z0, tz, k)) }, ease.in)
      done++; this.snd.stone(); g.bump(1.2)
      const k = done / COUNT
      this.bits.emit(V3(X, 0.75, 0), 9, { spread: 0.9, up: 2.2, size: 0.022, floor: 0.6, area: 0.3 })
      pa.scale.set(0.45 + 0.72 * k, 0.5 + 0.8 * k, 0.45 + 0.72 * k); shape(k)
      for (const l of lumps) { l.s = Math.max(0, 1 - Math.max(0, k * 1.35 - rnd() * 0.3)); l.o.scale.setScalar(Math.max(0.001, l.s)); l.o.position.set(l.p.x + (rnd() - 0.5) * 0.1, l.p.y - 0.04 * k, l.p.z + (rnd() - 0.5) * 0.1); l.o.rotation.x += rnd() * 2; l.o.visible = l.s > 0.08 }
      this.progress(k)
      await g.tween(0.15, (w) => (pestle.position.y = lerp(0.45, 1.45, w)), ease.out)
      if (done === 10) {
        // A squeeze of lime.
        this.set({ hint: 'A squeeze of lime…' })
        const o = lime.obj, q0 = o.position.clone(), r0 = o.rotation.z, px = pestle.position.x
        await g.tween(0.6, (u) => { o.position.lerpVectors(q0, V3(X - 0.2, 1.75, 0.25), u); o.rotation.set(0, 0, lerp(r0, -Math.PI / 2 + 0.25, u)); pestle.position.x = px + u * 1.1 })
        ;(this.drops.mesh.material as THREE.MeshPhysicalMaterial).color.setHex(0xe9f0b8)
        await g.tween(1.0, (u) => { const s = 0.75 + 0.25 * Math.cos(u * 6.28 * 2); o.scale.set(1, 1, s * 0.4 + 0.6); if (Math.random() < 0.55) this.drops.emit(o.position.clone().add(V3(0, -0.22, 0)), 1, { spread: 0.15, up: 0.05, size: 0.032, floor: 0.6, area: 0.12 }) }, ease.line)
        pm.clearcoatRoughness = 0.06
        await g.tween(0.5, (u) => { o.position.set(X - 0.2 + 3 * u, 1.75 + u * 2, 0.25); pestle.position.x = px + 1.1 * (1 - u) }); o.visible = false
        this.set({ hint: null })
      }
    }
    await g.tween(0.6, (k) => { pestle.position.set(lerp(pestle.position.x, X + 1.9, k), 1.45 + Math.sin(k * 3.14) * 0.5 - 1.18 * k, 0.5 * k); pestle.rotation.z = lerp(-0.2, -1.5, k) })
    await g.wait(0.7)
    return 1
  }

  // 11
  private async carve() {
    const b = boneless(this.sauceMap)
    const u = b.skin.userData.uniforms; u.cook.value = 1; u.wet.value = 1
    this.prep.forEach((p, i) => { p.visible = i === 3 || i === 1 })
    if (this.gingerSlices.length) this.gingerSlices.forEach((s) => (s.at.visible = false))
    const p = new Piece({ skin: b.geo.toNonIndexed(), caps: null }, b.skin, b.meat)
    const r = await this.chop({ piece: p, x: -0.55, z: 0.1, count: 10, ideal: 0.2, kind: 'soft', gap: 0.25, slope: -0.42, upright: 0, juice: 0xf0e0b0, tall: 0.66, view: { at: [2.2, 3.0, 4.3], look: [0.05, 0.65, 0.1], fov: 29 } })
    // What is left of the breast is the last slice.
    const bx = p.box(), at = new THREE.Group(); for (const m of p.obj.children as THREE.Mesh[]) m.geometry.translate(-bx.max.x, -bx.min.y, 0)
    at.position.set(p.obj.position.x + bx.max.x, BOARD_Y, p.obj.position.z); p.obj.position.set(0, 0, 0); at.add(p.obj); this.g.scene.add(at)
    this.meatSlices = [...r.slices, { piece: p, at, age: 0, t: bx.max.x - bx.min.x }]
    await this.restKnife()
    return r.score
  }

  // 12
  private async dress() {
    const g = this.g, X = AT.plate, S = g.scene, pool = { value: 0 }, pl = plate(2.45, {
      uniforms: { pool }, surface: 'if(pool>0.&&length(p.xz)<1.75){ vec2 q=(p.xz-vec2(.72,.12))/vec2(1.22,.86); float e=length(q)+.22*(fbm(vec3(p.xz*2.4,3.))-.5)+.05*(vn(vec3(p.xz*9.,1.))-.5); float m=smoothstep(pool,pool-.05,e), t=smoothstep(pool,pool-.5,e); col=mix(col,mix(vec3(.50,.20,.045),vec3(.11,.032,.006),t),m*.94); hgt+=m*.012; rgh=mix(rgh,.05,m); }',
    })
    this.sauceMap.at.set(X, 0, 0)
    pl.position.set(X, 0, 0); S.add(pl)
    g.shot({ at: [X + 1.4, 4.6, 6.1], look: [X, 0.45, 0], fov: 33 }, 1.6)
    const top = 0.075
    this.set({ hint: 'Press to turn out the rice.' })
    // A bowl packed with rice, turned over.
    const bowl = ricebowl(0.84); S.add(bowl)
    const rx = X - 1.08, rz = -0.35, hi = 2.1, dome = riceDome(); dome.visible = false; dome.position.set(rx, top, rz); S.add(dome)
    const pack = riceDome(); pack.rotation.x = Math.PI; pack.position.y = 0.84; bowl.add(pack)
    bowl.position.set(rx, hi, rz)
    await g.wait(1.2)
    await this.press(0.6)
    await g.tween(0.9, (k) => { bowl.rotation.z = Math.PI * ease.io(k); bowl.position.y = lerp(hi, top + 0.86, ease.in(k)) + Math.sin(k * 3.14) * 0.5 }, ease.line)
    this.snd.clink(); g.bump(0.7)
    await g.tween(0.35, (k) => (bowl.position.x = rx + Math.sin(k * 25) * 0.015))
    dome.visible = true; pack.visible = false
    await g.tween(1.0, (k) => { bowl.position.y = top + 0.86 + 2.8 * ease.in(k); bowl.position.x = rx - 2.5 * ease.in(k) }); bowl.visible = false
    const st = new Steam(g, rx, top + 0.45, rz, 2, 2.5); st.power = 0.7
    this.progress(0.25)
    this.note('A neat dome')
    // Cucumber, fanned out along the front; chicken on top.
    const cu = this.cucumberSlices
    cu.forEach((s, i) => { s.at.visible = true; s.at.position.set(X + 3 + i * 0.1, 1, 3) })
    await this.toss(cu, (i) => { const a = lerp(-0.25, 1.05, i / (cu.length - 1)); return { mid: true, p: V3(X + 0.1 + 1.55 * Math.sin(a) + 0.1, top + 0.03 + i * 0.012, 0.35 + 0.85 * Math.cos(a)), e: new THREE.Euler(0, -a * 0.6, -1.32, 'YXZ') } }, 0.05, 0.9)
    this.progress(0.4)
    // The end piece stays in the kitchen. Each slice leans on the one behind, its cut face up.
    const ms = this.meatSlices.slice(0, -1), K = 0.86, LEAN = 0.3, step = ms.map((s) => (s.t - 0.28) * K * 1.02 + 0.045), len = step.reduce((a, b) => a + b, 0)
    this.meatSlices[ms.length].at.visible = false
    let run = 0
    const spots = step.map((w) => { run += w; return len / 2 - run + w })
    ms.forEach((s, i) => { s.at.visible = true; s.at.scale.setScalar(K); s.at.position.set(X + 5 + spots[i], 2, 0) })
    await this.toss(ms, (i) => ({ p: V3(X + 0.98 + spots[i], top + 0.02 + Math.sin(LEAN) * Math.max(0, ms[i].t - 0.28) * K, 0.02 + 0.12 * spots[i] ** 2), e: new THREE.Euler(0, 0.16 * spots[i], LEAN, 'YXZ') }), 0.06, 0.7)
    this.snd.thud()
    this.progress(0.55)
    // Drizzling the sauce.
    this.set({ hint: null })
    g.shot({ at: [X + 1.3, 3.5, 4.3], look: [X + 0.45, 0.45, 0], fov: 30 }, 1.9)
    const j = jug(); j.scale.setScalar(0.5); S.add(j)
    const sm = new THREE.MeshPhysicalMaterial({ color: 0x2a0d03, roughness: 0.06, clearcoat: 1, clearcoatRoughness: 0.02 })
    g.dim(sm, 0.5)
    const thread = new Stream(g, 0x2a0d03, 0.022, 0.92), runs: { x: number; z: number; left: number; v: number }[] = []
    const targets = ms.map((s) => s.at), last = V3(9, 9, 9), jp = V3(X + 0.3, 2.4, 0.4)
    let done = 0
    await new Promise<void>((res) => {
      const off = g.frame((dt) => {
        if (this.auto) { const p = g.project(V3(X + 0.72 + Math.sin(g.time * 2.2) * 0.95, 0.65, Math.sin(g.time * 5) * 0.2)); g.pointer.set(p.x * 2 - 1, 1 - p.y * 2) }
        const h = g.pick(targets), aim = h?.point ?? g.hit(0.4)
        jp.lerp(V3(aim.x - 0.36, 2.0, aim.z), Math.min(1, dt * 9))
        const on = this.held()
        j.rotation.z += ((on ? -1.25 : -0.5) - j.rotation.z) * Math.min(1, dt * 8)
        j.position.copy(jp)
        const lip = V3(0.72, 1.36, 0).multiplyScalar(0.5).applyEuler(j.rotation).add(jp)
        thread.flow = on && j.rotation.z < -1.0 ? 1 : 0; thread.from.copy(lip); thread.to.set(lip.x, h ? h.point.y : top, lip.z)
        this.snd.bed('pour', thread.flow * 0.09)
        if (thread.flow && h && h.point.distanceTo(last) > 0.02) {
          last.copy(h.point)
          this.sauceMap.splat(h.point.x, h.point.z, 0.045 + Math.random() * 0.03, 0.42)
          // Some of it runs down towards the plate.
          if (Math.random() < 0.3) runs.push({ x: h.point.x, z: h.point.z, left: 0.25 + Math.random() * 0.45, v: h.point.z > 0 ? 1 : -1 })
          done += 0.0095
        } else if (thread.flow) done += dt * 0.05
        for (const d of runs) if (d.left > 0) { const m = dt * 0.34; d.left -= m; d.z += m * d.v; d.x += (Math.random() - 0.5) * 0.008; this.sauceMap.splat(d.x, d.z, 0.026, 0.42) }
        pool.value = clamp(done) ** 0.55 * 1.02
        this.progress(0.55 + 0.35 * done)
        if (done >= 1) { off(); res() }
      })
    })
    thread.flow = 0; this.snd.bed('pour', 0)
    void g.tween(0.7, (k) => { j.position.y = 2 + 4 * k; j.rotation.z = -0.5 }, ease.in).then(() => (j.visible = false))
    // Coriander, and the two sauces at the side.
    const co = coriander(); co.scale.setScalar(0.8); S.add(co)
    await g.tween(0.6, (k) => { co.position.set(X + 0.75, lerp(3, 0.66, k), 0.05); co.rotation.y = 1.2 + 2 * (1 - k) }, ease.in)
    const side = (x: number, z: number, m: THREE.Material, bump: number) => { const d = dish(0.46); const s = mesh(new THREE.SphereGeometry(0.4, 48, 16), m, 0, 0.14, 0); if (bump) { const p = s.geometry.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) * (1 + bump * wob(p.getX(i) * 14, 1, p.getZ(i) * 14))); s.geometry.computeVertexNormals() } s.scale.y = bump ? 0.24 : 0.12; d.add(s); d.position.set(x, 5, z); S.add(d); return g.tween(0.6, (k) => (d.position.y = 5 * (1 - k)), ease.in).then(() => this.snd.clink()) }
    await side(X - 2.55, 1.85, paste(), 0.5)
    await side(X - 1.45, 2.65, sm, 0)
    this.progress(1)
    g.shot({ at: [X + 1.0, 4.6, 6.7], look: [X + 0.4, 0.2, 0.5], fov: 32, blur: 1.25 }, 1.3)
    g.spin(true)
    await g.wait(1.4)
    return 1
  }

  dispose() { this.snd.dispose(); this.g.dispose() }
}

const setTicks = (n: number, f: (i: number) => Promise<unknown>) => Promise.all(Array.from({ length: n }, (_, i) => f(i)))

/** Cooked rice turned out of a bowl: a mound with grains standing proud all over it. */
function riceDome() {
  const R = 0.76, g = new THREE.Group(), mat = riceGrain()
  mat.userData.uniforms.cook.value = 1
  g.add(mesh(new THREE.SphereGeometry(R - 0.035, 48, 24, 0, 6.2832, 0, Math.PI / 2), food({ color: 0xf0d89a, roughness: 0.6, glow: 0.25, surface: 'float c=cell(p*24.); col*=.75+.4*c; hgt=(1.-c)*.02;' })))
  const n = 2900, r = rng(3), m = new THREE.InstancedMesh(grainGeometry(), mat, n), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), p = V3(0, 0, 0), t = V3(0, 0, 0), s = V3(1, 1, 1)
  for (let i = 0; i < n; i++) {
    const y = r() ** 0.9, a = i * 2.39996, d = Math.sqrt(1 - y * y), k = R + (r() - 0.45) * 0.045
    p.set(Math.cos(a) * d, y, Math.sin(a) * d)
    t.set(r() - 0.5, r() - 0.5, r() - 0.5).addScaledVector(p, -p.dot(t) * 0.75).normalize()
    m.setMatrixAt(i, m4.compose(p.multiplyScalar(k), q.setFromUnitVectors(V3(0, 1, 0), t), s.setScalar(1.25 + r() * 0.35)))
  }
  // The mound underneath throws the shadow for all of them.
  m.receiveShadow = true
  g.add(m)
  return g
}

/**
 * A pot of loose rice: a few thousand grains lying on a solid bed of the same
 * rice. Where they crowd they slide outwards until the heap is level, so a
 * spoon dragged through leaves a furrow that slowly fills.
 */
class Rice {
  readonly mesh: THREE.InstancedMesh
  readonly u: Record<string, THREE.IUniform>
  private bed: THREE.Mesh
  private n = 3800
  private R: number
  private x = new Float32Array(this.n); private y = new Float32Array(this.n); private z = new Float32Array(this.n)
  private vx = new Float32Array(this.n); private vz = new Float32Array(this.n); private vy = new Float32Array(this.n)
  private l = new Float32Array(this.n); private wait = new Float32Array(this.n)
  private q: THREE.Quaternion[] = []
  private live = false; private awake = 0; private lift = 0
  private N = 26; private cs: number
  private grid = new Float32Array(this.N * this.N); private soft = new Float32Array(this.N * this.N); private room = new Float32Array(this.N * this.N)

  constructor(g: Engine, R: number) {
    this.R = R - 0.1
    this.cs = (2 * this.R) / (this.N - 5)
    const mat = riceGrain()
    this.u = mat.userData.uniforms
    this.mesh = new THREE.InstancedMesh(grainGeometry(), mat, this.n)
    this.mesh.visible = false; this.mesh.frustumCulled = false; this.mesh.receiveShadow = true
    const r = rng(8)
    for (let i = 0; i < this.n; i++) { this.l[i] = r(); this.q.push(new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI / 2 + (r() - 0.5) * 0.7, r() * 6.28, 0, 'YXZ'))) }
    this.bed = mesh(new THREE.RingGeometry(0.001, this.R + 0.06, 72, 20).rotateX(-Math.PI / 2), food({
      color: 0xffffff, roughness: 0.5, clearcoat: 0.3, glow: 0.12, uniforms: this.u,
      surface: 'float a=cell(p*vec3(26.,9.,13.)), b=cell(p*vec3(12.,9.,25.)+5.); float c=min(a,b); vec3 raw=vec3(.86,.83,.73), done=vec3(.95,.84,.55); col=mix(raw,done,max(cook,oil*.6))*(1.06-.55*smoothstep(.15,.75,c)); hgt=(1.-c)*.022; rgh=.42;',
    }))
    this.bed.castShadow = false; this.bed.visible = false
    this.mesh.add(this.bed)
    // How much of each cell lies inside the pot, so its wall does not look like a hole to fall into.
    const { N, cs } = this
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { let c = 0; for (let k = 0; k < 16; k++) { const x = (i - 2 + ((k % 4) - 1.5) / 4) * cs - this.R, z = (j - 2 + (Math.floor(k / 4) - 1.5) / 4) * cs - this.R; if (Math.hypot(x, z) < this.R) c++ } this.grid[i + N * j] = c / 16 }
    this.blur(this.grid, this.room)
    g.scene.add(this.mesh)
    g.frame((dt) => this.step(Math.min(dt, 0.033)))
  }
  private blur(a: Float32Array, out: Float32Array) {
    const N = this.N
    for (let j = 1; j < N - 1; j++) for (let i = 1; i < N - 1; i++) { const k = i + N * j; out[k] = (a[k] * 4 + (a[k - 1] + a[k + 1] + a[k - N] + a[k + N]) * 2 + a[k - N - 1] + a[k - N + 1] + a[k + N - 1] + a[k + N + 1]) / 16 }
  }
  pour() {
    for (let i = 0; i < this.n; i++) {
      // The bowl travels round as it empties.
      const t = i / this.n, b = t * 9, a = Math.random() * 6.28, d = Math.sqrt(Math.random()) * 0.3
      this.x[i] = Math.cos(b) * 0.62 * t ** 0.4 + Math.cos(a) * d; this.z[i] = Math.sin(b) * 0.62 * t ** 0.4 + Math.sin(a) * d
      this.y[i] = 2.6 + Math.random() * 0.4; this.vx[i] = Math.cos(a) * Math.random(); this.vz[i] = Math.sin(a) * Math.random(); this.vy[i] = 0; this.wait[i] = t * 1.3
    }
    this.mesh.visible = this.bed.visible = true; this.live = true; this.awake = 6
  }
  stir(sx: number, sz: number, vx: number, vz: number) {
    this.awake = 1.5
    const sp = Math.min(6, Math.hypot(vx, vz)), nx = vx / (sp || 1), nz = vz / (sp || 1)
    for (let i = 0; i < this.n; i++) {
      const dx = this.x[i] - sx, dz = this.z[i] - sz, d2 = dx * dx + dz * dz
      if (d2 > 0.13) continue
      const d = Math.sqrt(d2) + 1e-3, k = (1 - d / 0.36) * sp * (0.4 + this.l[i])
      this.vx[i] += (nx * 0.2 + (dx / d) * 0.14) * k; this.vz[i] += (nz * 0.2 + (dz / d) * 0.14) * k
      if (this.l[i] > 0.5 && Math.random() < 0.06) this.vy[i] = 0.4 + Math.random() * 0.6 * k * 0.3
    }
  }
  /** Rising stock lifts the top grains a little. */
  float(level: number) { this.lift = Math.min(0.1, level * 0.2); this.awake = 0.4 }
  /** Swollen and fluffy: the pot is full, slightly mounded, grains lying every way. */
  cooked() {
    this.live = false
    this.u.cook.value = 1; this.u.oil.value = 0.4
    const r = rng(5), m = new THREE.Matrix4(), p = V3(0, 0, 0), s = V3(1, 1, 1), t = V3(0, 0, 0), up = V3(0, 1, 0), q = new THREE.Quaternion(), top = (x: number, z: number) => 0.46 + 0.07 * (1 - (x * x + z * z) / this.R ** 2) + 0.045 * wob(x * 3.1, 2, z * 3.1) + 0.02 * wob(x * 8, 5, z * 8), R = this.R + 0.1
    for (let i = 0; i < this.n; i++) {
      const a = i * 2.39996 + r() * 0.05, d = Math.sqrt((i + r()) / this.n) * R, x = Math.cos(a) * d, z = Math.sin(a) * d
      t.set(r() - 0.5, (r() - 0.5) * 0.7, r() - 0.5).normalize()
      this.mesh.setMatrixAt(i, m.compose(p.set(x, top(x, z) + (r() - 0.35) * 0.05, z), q.setFromUnitVectors(up, t), s.setScalar(1.35 + r() * 0.35)))
    }
    this.mesh.instanceMatrix.needsUpdate = true
    const b = this.bed.geometry.attributes.position, k = R / (this.R + 0.06)
    for (let i = 0; i < b.count; i++) { b.setX(i, b.getX(i) * k); b.setZ(i, b.getZ(i) * k); b.setY(i, top(b.getX(i), b.getZ(i)) - 0.03) }
    b.needsUpdate = true; this.bed.geometry.computeVertexNormals()
  }

  /** Depth of rice (grains to a cell) and its slope at one place. */
  private at(x: number, z: number, out: { h: number; gx: number; gz: number }) {
    const { N, cs, soft, room } = this, fx = clamp((x + this.R) / cs + 2, 1, N - 2.01), fz = clamp((z + this.R) / cs + 2, 1, N - 2.01), a = Math.floor(fx), b = Math.floor(fz), u = fx - a, w = fz - b, k = a + N * b
    const v = (i: number) => soft[i] / Math.max(0.12, room[i]), c00 = v(k), c10 = v(k + 1), c01 = v(k + N), c11 = v(k + N + 1)
    out.h = (c00 * (1 - u) + c10 * u) * (1 - w) + (c01 * (1 - u) + c11 * u) * w
    out.gx = (c10 - c00) * (1 - w) + (c11 - c01) * w; out.gz = (c01 - c00) * (1 - u) + (c11 - c10) * u
  }

  private step(dt: number) {
    if (!this.live || this.awake <= 0) return
    this.awake -= dt
    const { n, N, R, cs, grid, soft } = this
    grid.fill(0)
    for (let i = 0; i < n; i++) {
      if (this.wait[i] > 0 || this.y[i] > 0.9) continue
      const fx = (this.x[i] + R) / cs + 2, fz = (this.z[i] + R) / cs + 2, a = Math.floor(fx), b = Math.floor(fz), u = fx - a, w = fz - b, k = a + N * b
      grid[k] += (1 - u) * (1 - w); grid[k + 1] += u * (1 - w); grid[k + N] += (1 - u) * w; grid[k + N + 1] += u * w
    }
    this.blur(grid, soft)
    const drag = Math.exp(-dt * 9), m = new THREE.Matrix4(), p = V3(0, 0, 0), s = V3(1, 1, 1), dq = new THREE.Quaternion(), e = new THREE.Euler(), o = { h: 0, gx: 0, gz: 0 }
    for (let i = 0; i < n; i++) {
      if (this.wait[i] > 0) { this.wait[i] -= dt; p.set(0, -50, 0); this.mesh.setMatrixAt(i, m.compose(p, this.q[i], s)); continue }
      this.at(this.x[i], this.z[i], o)
      let sx = this.vx[i] * dt, sz = this.vz[i] * dt
      const g = Math.hypot(o.gx, o.gz)
      // Slides down the slope, never more than a third of a cell at once, and tumbles a little sideways.
      if (this.y[i] < 0.9 && g > 0.35) { const k = (Math.min(0.32, (0.3 * g) / (o.h + 1)) * cs) / g, j = k * g * 0.9; sx += -o.gx * k + (Math.random() - 0.5) * j; sz += -o.gz * k + (Math.random() - 0.5) * j }
      this.x[i] += sx; this.z[i] += sz
      const r = Math.hypot(this.x[i], this.z[i]); if (r > R) { const f = (R - Math.random() * 0.03) / r; this.x[i] *= f; this.z[i] *= f; this.vx[i] *= 0.3; this.vz[i] *= 0.3 }
      const floor = 0.02 + (0.35 + 0.65 * this.l[i]) * o.h * 0.017 + this.lift * this.l[i]
      if (this.y[i] > floor + 0.02 || this.vy[i] > 0) { this.vy[i] -= 11 * dt; this.y[i] += this.vy[i] * dt; if (this.y[i] < floor) { this.y[i] = floor; this.vy[i] = 0 } }
      else this.y[i] += (floor - this.y[i]) * Math.min(1, dt * 9)
      const sp = Math.hypot(sx, sz) / dt
      if (sp > 0.25) this.q[i].premultiply(dq.setFromEuler(e.set(sz * 1.6, (this.l[i] - 0.5) * sp * dt * 3, -sx * 1.6)))
      this.vx[i] *= drag; this.vz[i] *= drag
      this.mesh.setMatrixAt(i, m.compose(p.set(this.x[i], this.y[i], this.z[i]), this.q[i], s))
    }
    this.mesh.instanceMatrix.needsUpdate = true
    const b = this.bed.geometry.attributes.position
    for (let i = 0; i < b.count; i++) { this.at(b.getX(i), b.getZ(i), o); b.setY(i, -0.045 + 0.068 * Math.min(1, o.h / 4) + Math.max(0, o.h - 4) * 0.009) }
    b.needsUpdate = true; this.bed.geometry.computeVertexNormals()
  }
}
