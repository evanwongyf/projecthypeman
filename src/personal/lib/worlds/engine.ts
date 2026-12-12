import * as THREE from 'three'
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js'
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js'
import { SMAAPass } from 'three/addons/postprocessing/SMAAPass.js'
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js'
import { SkyLight } from './envmap'
import { Sky } from './sky'
import { Portal, type PortalSpec } from './portal'
import { moodAt, resolveEnv, type Env, type Mood } from './mood'

/** Where the camera starts, and how far a visitor may push it. */
export type CameraRig = {
  /** Compass angle and height of the camera, in degrees. */
  az: number
  el: number
  dist: number
  target: [number, number, number]
  minDist?: number
  maxDist?: number
  minEl?: number
  maxEl?: number
  /** Degrees per second the camera drifts on its own when nobody is touching it. */
  drift?: number
  fov?: number
}

/** One built, running world. The viewer owns the sky, lights and camera; this owns everything else. */
export type WorldInstance = {
  group: THREE.Group
  /** Objects a tap may land on. The hit point is handed to `tap`. */
  taps?: THREE.Object3D[]
  /** Every frame: `dt` seconds since the last, `t` seconds since the world was built. */
  update(dt: number, t: number, env: Env): void
  /** The light changed: re-tint anything that is not lit by the scene lights. */
  apply?(env: Env): void
  tap?(point: THREE.Vector3, env: Env): void
  dispose(): void
}

export type WorldDef = {
  id: string
  name: string
  /** One line under the title. */
  blurb: string
  /** What tapping the world does, for the hint line. */
  tapHint: string
  moods: Mood[]
  camera: CameraRig
  /** Half-width of the sun's shadow box, in world units. Omit for no shadows. */
  shadowSpan?: number
  /** The gates standing in this world, and which world each opens onto. */
  portals?: PortalSpec[]
  /** This world's horizon, 0–1 across the view: what its gates show of it from elsewhere. */
  skyline?: (u: number) => number
  build(renderer: THREE.WebGLRenderer): WorldInstance
}

/**
 * Ambient occlusion that leaves the see-through things alone.
 *
 * GTAO works from a depth and normal prepass, and that prepass swaps every
 * material in the scene for a flat one — which turns each glow sprite, lantern
 * pane and portal disc into an opaque slab floating in front of the world, and
 * paints a black rectangle of false occlusion behind it. The beauty pass has
 * already been rendered by the time this runs, so hiding those objects for the
 * duration costs nothing visible and fixes it.
 */
class SceneAO extends GTAOPass {
  private hidden: THREE.Object3D[] = []

  private seeThrough(o: THREE.Object3D): boolean {
    const any = o as THREE.Mesh & { isSprite?: boolean; isPoints?: boolean }
    if (any.isSprite || any.isPoints) return true
    const m = any.material
    if (!m) return false
    return Array.isArray(m) ? m.some((x) => x.transparent) : m.transparent === true
  }

  render(
    renderer: THREE.WebGLRenderer,
    writeBuffer: THREE.WebGLRenderTarget,
    readBuffer: THREE.WebGLRenderTarget,
    deltaTime: number,
    maskActive: boolean,
  ) {
    this.scene.traverse((o) => {
      if (o.visible && this.seeThrough(o)) {
        o.visible = false
        this.hidden.push(o)
      }
    })
    super.render(renderer, writeBuffer, readBuffer, deltaTime, maskActive)
    for (const o of this.hidden) o.visible = true
    this.hidden.length = 0
  }
}

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v))
const DEG = Math.PI / 180

/**
 * The viewer: one WebGL canvas that can hold any world, a camera you drag,
 * a slider's worth of light, and a render loop that stops when nobody is
 * looking. Worlds are built and thrown away through `load`; everything a world
 * allocates hangs off its own group so disposing it is total.
 */
export class Viewer {
  readonly renderer: THREE.WebGLRenderer
  readonly scene = new THREE.Scene()
  readonly camera: THREE.PerspectiveCamera

  private sky = new Sky()
  private hemi = new THREE.HemisphereLight('#ffffff', '#888888', 1)
  private sun = new THREE.DirectionalLight('#ffffff', 1)
  private composer: EffectComposer | null = null
  private bloom: UnrealBloomPass | null = null
  private renderPass: RenderPass | null = null
  private ao: GTAOPass | null = null
  private skyLight: SkyLight
  /** Set when the light has moved and the environment needs repainting. */
  private envDirty = true
  private envAt = 0

  private world: WorldInstance | null = null
  private def: WorldDef | null = null
  private portals: Portal[] = []
  private portalGroup = new THREE.Group()
  /** Every world the gates may point at, by id. Set with `setWorlds`. */
  private registry = new Map<string, WorldDef>()
  private hovered: Portal | null = null
  private env: Env
  private moodT = 0.5

  private rig: CameraRig = { az: 0, el: 12, dist: 20, target: [0, 0, 0] }
  private az = 0
  private el = 12
  private dist = 20
  private target = new THREE.Vector3()
  private idle = 0

  private raf = 0
  private last = 0
  private born = 0
  private running = false
  private size = { w: 1, h: 1 }
  private dprCap = 2
  private glow = true
  private calm = false
  /** Ambient occlusion, sharper shadows, water reflections, edge smoothing. */
  private detail = true
  private ray = new THREE.Raycaster()

  /** Fires after each world is built, so the UI can pick up its hint text. */
  onWorld?: (def: WorldDef) => void
  /** Fires when a gate is tapped. The page decides whether and when to travel. */
  onTeleport?: (id: string) => void

  private canvas: HTMLCanvasElement

  constructor(canvas: HTMLCanvasElement, opts?: { dprCap?: number; glow?: boolean; calm?: boolean; detail?: boolean }) {
    this.canvas = canvas
    this.dprCap = opts?.dprCap ?? 2
    this.glow = opts?.glow ?? true
    this.calm = opts?.calm ?? false
    this.detail = opts?.detail ?? true

    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' })
    this.renderer.setPixelRatio(Math.min(this.dprCap, window.devicePixelRatio || 1))
    this.renderer.shadowMap.enabled = true
    this.renderer.shadowMap.type = THREE.PCFShadowMap
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping
    this.renderer.outputColorSpace = THREE.SRGBColorSpace

    this.camera = new THREE.PerspectiveCamera(45, 1, 0.3, 2000)
    this.scene.add(this.sky.mesh, this.hemi, this.sun, this.sun.target, this.portalGroup)
    this.scene.fog = new THREE.Fog('#000000', 40, 400)

    this.sun.castShadow = true
    this.sun.shadow.mapSize.set(this.detail ? 4096 : 2048, this.detail ? 4096 : 2048)
    this.sun.shadow.bias = -0.00035
    this.sun.shadow.normalBias = 0.022

    this.skyLight = new SkyLight(this.renderer)

    this.env = resolveEnv(moodAt([FALLBACK], 0))
    this.bindPointer()
  }

  // ---------- worlds ----------

  /** Hands the viewer the full set of worlds, so gates can look into them. */
  setWorlds(defs: WorldDef[]) {
    this.registry = new Map(defs.map((d) => [d.id, d]))
  }

  load(def: WorldDef) {
    this.unload()
    this.def = def
    this.world = def.build(this.renderer)
    this.scene.add(this.world.group)

    this.rig = def.camera
    this.az = def.camera.az
    this.el = def.camera.el
    this.dist = def.camera.dist
    this.target.set(...def.camera.target)
    this.camera.fov = def.camera.fov ?? 45
    this.camera.updateProjectionMatrix()

    const span = def.shadowSpan ?? 0
    this.sun.castShadow = span > 0
    if (span > 0) {
      const cam = this.sun.shadow.camera
      cam.left = -span
      cam.right = span
      cam.top = span
      cam.bottom = -span
      cam.near = 0.5
      cam.far = span * 6
      cam.updateProjectionMatrix()
    }

    for (const spec of def.portals ?? []) {
      const dest = this.registry.get(spec.to)
      if (!dest || dest.id === def.id) continue
      const portal = new Portal(spec, dest)
      this.portals.push(portal)
      this.portalGroup.add(portal.group)
    }

    this.born = performance.now() / 1000
    this.applyMood()
    this.onWorld?.(def)
    this.renderOnce()
  }

  private unload() {
    for (const p of this.portals) {
      this.portalGroup.remove(p.group)
      p.dispose()
      disposeTree(p.group)
    }
    this.portals = []
    this.hovered = null
    this.canvas.style.cursor = 'grab'
    if (!this.world) return
    this.scene.remove(this.world.group)
    this.world.dispose()
    disposeTree(this.world.group)
    this.world = null
  }

  /** 0 = the world's first keyed mood, 1 = its last. */
  setMood(t: number) {
    this.moodT = clamp(t, 0, 1)
    this.applyMood()
    this.renderOnce()
  }

  get moodName() {
    return this.env.mood.name
  }

  private applyMood() {
    if (!this.def) return
    const mood = moodAt(this.def.moods, this.moodT)
    this.env = resolveEnv(mood)

    this.sky.apply(this.env)
    this.hemi.color.copy(new THREE.Color(mood.hemiSky))
    this.hemi.groundColor.copy(new THREE.Color(mood.hemiGround))
    this.hemi.intensity = mood.hemiInt
    this.sun.color.copy(this.env.sunColor)
    this.sun.intensity = mood.sunInt
    ;(this.scene.fog as THREE.Fog).color.copy(this.env.fog)
    ;(this.scene.fog as THREE.Fog).near = mood.fogNear
    ;(this.scene.fog as THREE.Fog).far = mood.fogFar
    // The sky now contributes ambient light the palettes were not tuned for.
    this.renderer.toneMappingExposure = mood.exposure * 0.82
    if (this.bloom) this.bloom.strength = mood.bloom
    // The sky lights the world as well as backing it; repainting is throttled
    // so dragging the slider does not rebuild it sixty times a second.
    this.envDirty = true
    for (const p of this.portals) p.setMood(this.moodT)
    this.world?.apply?.(this.env)
  }

  // ---------- camera ----------

  private bindPointer() {
    const c = this.canvas
    let drag: { x: number; y: number; moved: number; id: number } | null = null

    c.addEventListener('pointerdown', (e) => {
      drag = { x: e.clientX, y: e.clientY, moved: 0, id: e.pointerId }
      c.setPointerCapture(e.pointerId)
      this.idle = 0
    })
    c.addEventListener('pointermove', (e) => {
      if (!drag) {
        const over = this.portalUnder(e)
        if (over !== this.hovered) {
          this.hovered?.setHover(false)
          over?.setHover(true)
          this.hovered = over
          c.style.cursor = over ? 'pointer' : 'grab'
          this.renderOnce()
        }
        return
      }
      if (e.pointerId !== drag.id) return
      const dx = e.clientX - drag.x
      const dy = e.clientY - drag.y
      drag.x = e.clientX
      drag.y = e.clientY
      drag.moved += Math.abs(dx) + Math.abs(dy)
      this.az -= dx * 0.22
      this.el = clamp(this.el + dy * 0.16, this.rig.minEl ?? 1.5, this.rig.maxEl ?? 70)
      this.idle = 0
      this.renderOnce()
    })
    const end = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return
      const wasTap = drag.moved < 6
      drag = null
      if (c.hasPointerCapture(e.pointerId)) c.releasePointerCapture(e.pointerId)
      if (wasTap) this.pick(e)
    }
    c.addEventListener('pointerup', end)
    c.addEventListener('pointercancel', end)

    c.addEventListener(
      'wheel',
      (e) => {
        e.preventDefault()
        this.dist = clamp(this.dist * Math.exp(e.deltaY * 0.0012), this.rig.minDist ?? 3, this.rig.maxDist ?? 120)
        this.idle = 0
        this.renderOnce()
      },
      { passive: false },
    )
  }

  private aim(e: PointerEvent) {
    const r = this.canvas.getBoundingClientRect()
    this.ray.setFromCamera(
      new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1),
      this.camera,
    )
  }

  /** The gate under the pointer, if any. */
  private portalUnder(e: PointerEvent): Portal | null {
    if (!this.portals.length) return null
    this.aim(e)
    const hit = this.ray.intersectObjects(
      this.portals.map((p) => p.disc),
      false,
    )[0]
    return (hit?.object.userData.portal as Portal | undefined) ?? null
  }

  private pick(e: PointerEvent) {
    // A gate takes the tap before the ground does.
    const portal = this.portalUnder(e)
    if (portal) {
      this.onTeleport?.(portal.to)
      return
    }
    if (!this.world?.tap || !this.world.taps?.length) return
    this.aim(e)
    const hit = this.ray.intersectObjects(this.world.taps, true)[0]
    if (hit) {
      this.world.tap(hit.point, this.env)
      this.renderOnce()
    }
  }

  /** Puts the camera back where the world opened. */
  reset() {
    if (!this.def) return
    this.az = this.def.camera.az
    this.el = this.def.camera.el
    this.dist = this.def.camera.dist
    this.target.set(...this.def.camera.target)
    this.renderOnce()
  }

  private placeCamera(t: number) {
    const el = this.el * DEG
    const az = this.az * DEG
    const bob = this.calm ? 0 : Math.sin(t * 0.21) * 0.12 + Math.sin(t * 0.37) * 0.05
    this.camera.position.set(
      this.target.x + Math.cos(el) * Math.sin(az) * this.dist,
      this.target.y + Math.sin(el) * this.dist + bob,
      this.target.z + Math.cos(el) * Math.cos(az) * this.dist,
    )
    this.camera.lookAt(this.target)
    this.sky.mesh.position.copy(this.camera.position)

    // Keep the sun's shadow box over whatever the camera is looking at.
    this.sun.target.position.copy(this.target)
    this.sun.position.copy(this.target).addScaledVector(this.env.sunDir, (this.def?.shadowSpan ?? 40) * 2.2)
  }

  // ---------- loop ----------

  start() {
    if (this.running) return
    this.running = true
    this.last = performance.now()
    const step = () => {
      if (!this.running) return
      this.raf = requestAnimationFrame(step)
      const now = performance.now()
      const dt = Math.min(0.05, (now - this.last) / 1000)
      this.last = now
      const t = now / 1000 - this.born

      this.idle += dt
      const drift = this.rig.drift ?? 1.1
      if (!this.calm && this.idle > 4) this.az += drift * dt * Math.min(1, (this.idle - 4) / 3)

      if (this.envDirty && now - this.envAt > 90) this.refreshEnvironment(now)
      this.sky.tick(t)
      for (const p of this.portals) p.tick(t)
      this.world?.update(dt, t, this.env)
      this.placeCamera(t)
      this.draw()
    }
    this.raf = requestAnimationFrame(step)
  }

  stop() {
    this.running = false
    cancelAnimationFrame(this.raf)
  }

  private refreshEnvironment(now = performance.now()) {
    this.envDirty = false
    this.envAt = now
    this.scene.environment = this.skyLight.build(this.env)
    this.scene.environmentIntensity = 0.32
    // With the sky doing the ambient work, the fill light only has to help it.
    this.hemi.intensity = this.env.mood.hemiInt * 0.22
  }

  /** One frame, for when something changed while the loop is paused. */
  private renderOnce() {
    if (this.running) return
    if (this.envDirty) this.refreshEnvironment()
    this.placeCamera(performance.now() / 1000 - this.born)
    this.draw()
  }

  private draw() {
    if (this.composer) this.composer.render()
    else this.renderer.render(this.scene, this.camera)
  }

  // ---------- quality ----------

  setGlow(on: boolean) {
    this.glow = on
    this.buildComposer()
    this.renderOnce()
  }

  setDprCap(cap: number) {
    this.dprCap = cap
    this.renderer.setPixelRatio(Math.min(cap, window.devicePixelRatio || 1))
    this.resize(this.size.w, this.size.h)
  }

  /** Still camera, no bob, no drift — for anyone who would rather nothing moved. */
  setCalm(on: boolean) {
    this.calm = on
  }

  /**
   * The pass stack. Scene, then ambient occlusion (the soft darkening where
   * surfaces meet, which no light in the scene can produce on its own), then
   * bloom, then edge smoothing, then tone mapping. Everything but the scene
   * is optional, so a slower machine can drop to the plain render.
   */
  private buildComposer() {
    this.composer?.dispose()
    this.composer = null
    this.bloom = null
    this.renderPass = null
    this.ao = null
    if (!this.glow && !this.detail) return

    const c = new EffectComposer(this.renderer)
    // Multisampling on the first target: thin things (reeds, rails, spokes)
    // alias badly without it, and SMAA alone cannot recover them.
    c.renderTarget1.samples = this.detail ? 4 : 0
    c.renderTarget2.samples = this.detail ? 4 : 0

    this.renderPass = new RenderPass(this.scene, this.camera)
    c.addPass(this.renderPass)

    if (this.detail) {
      const ao = new SceneAO(this.scene, this.camera, this.size.w, this.size.h)
      ao.output = GTAOPass.OUTPUT.Default
      ao.updateGtaoMaterial({ radius: 0.9, distanceExponent: 1.4, thickness: 1.2, scale: 1.1, samples: 12 })
      this.ao = ao
      c.addPass(ao)
    }

    if (this.glow) {
      this.bloom = new UnrealBloomPass(new THREE.Vector2(this.size.w, this.size.h), this.env.mood.bloom, 0.6, 1.0)
      c.addPass(this.bloom)
    }

    if (this.detail) c.addPass(new SMAAPass())

    c.addPass(new OutputPass())
    c.setSize(this.size.w, this.size.h)
    this.composer = c
  }

  /** Ambient occlusion, soft shadows, reflections and edge smoothing. */
  setDetail(on: boolean) {
    this.detail = on
    this.sun.shadow.mapSize.set(on ? 4096 : 2048, on ? 4096 : 2048)
    this.sun.shadow.map?.dispose()
    this.sun.shadow.map = null
    this.buildComposer()
    this.renderOnce()
  }

  resize(w: number, h: number) {
    this.size = { w: Math.max(1, Math.floor(w)), h: Math.max(1, Math.floor(h)) }
    this.renderer.setSize(this.size.w, this.size.h, false)
    this.camera.aspect = this.size.w / this.size.h
    this.camera.updateProjectionMatrix()
    if (!this.composer) this.buildComposer()
    else {
      this.composer.setSize(this.size.w, this.size.h)
      this.ao?.setSize(this.size.w, this.size.h)
    }
    this.renderOnce()
  }

  dispose() {
    this.stop()
    this.unload()
    this.skyLight.dispose()
    this.sky.dispose()
    this.composer?.dispose()
    this.renderer.dispose()
  }
}

/** Walks a discarded world and frees every geometry, material and texture in it. */
export function disposeTree(root: THREE.Object3D) {
  root.traverse((o) => {
    const any = o as THREE.Mesh
    any.geometry?.dispose?.()
    const m = any.material
    for (const mat of Array.isArray(m) ? m : m ? [m] : []) {
      for (const v of Object.values(mat as unknown as Record<string, unknown>)) {
        if (v && (v as THREE.Texture).isTexture) (v as THREE.Texture).dispose()
      }
      mat.dispose()
    }
  })
}

/** Used only between construction and the first world. */
const FALLBACK: Mood = {
  name: 'dusk',
  skyTop: '#1b2a44',
  skyLow: '#e0a278',
  sunGlow: '#ffc98a',
  fog: '#9fa8bb',
  fogNear: 30,
  fogFar: 300,
  sunAz: 160,
  sunEl: 6,
  sunColor: '#ffb77a',
  sunInt: 1.6,
  hemiSky: '#8fa7c8',
  hemiGround: '#4a4034',
  hemiInt: 0.7,
  stars: 0.1,
  exposure: 1,
  bloom: 0.28,
}
