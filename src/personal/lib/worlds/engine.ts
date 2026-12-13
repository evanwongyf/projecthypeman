import * as THREE from 'three'
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js'
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js'
import { SMAAPass } from 'three/addons/postprocessing/SMAAPass.js'
import { installAtmosphere, setAir, type AirSpec } from './atmosphere'
import { SkyLight } from './envmap'
import { Sky, type CloudSpec } from './sky'
import { Portal, type PortalSpec } from './portal'
import { moodAt, resolveEnv, type Env, type Mood } from './mood'
import { FinishPass, GrainPass, RaysPass } from './post'
import { setWind, tickWind } from './wind'
import type { Soundscape, SoundSpec } from './audio'
import { CULLERS, type CullView } from './cull'

// Before any material compiles: every surface fades through the same air.
installAtmosphere()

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
  /** The breeze: compass direction it blows towards, in degrees, and strength 0–1. */
  wind?: [number, number]
  clouds?: CloudSpec
  air?: AirSpec
  sound?: SoundSpec
  build(renderer: THREE.WebGLRenderer): WorldInstance
}

/** Anything that must render its own views of the scene before the frame, such as water. */
type Capture = {
  capture(renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.PerspectiveCamera, detail: boolean): void
}

/**
 * Ambient occlusion that leaves the see-through things alone.
 *
 * GTAO works from a depth and normal prepass, and that prepass swaps every
 * material in the scene for a flat one — which turns each glow sprite, lantern
 * pane and portal disc into an opaque slab floating in front of the world. The
 * beauty pass has already been rendered by the time this runs, so hiding those
 * objects for the duration costs nothing visible and fixes it.
 */
class SceneAO extends GTAOPass {
  private hidden: THREE.Object3D[] = []

  constructor(scene: THREE.Scene, camera: THREE.PerspectiveCamera, w: number, h: number) {
    super(scene, camera, w, h)
    // Occlusion is a near-field effect. Far off, depth precision runs out and
    // GTAO paints regular stripes down distant slopes, so it fades out by a
    // hundred metres.
    const m = this.gtaoMaterial
    m.fragmentShader = m.fragmentShader.replace(
      'ao = pow(ao, scale);',
      'ao = pow(ao, scale); ao = mix(ao, 1.0, smoothstep(40.0, 100.0, -viewPos.z));',
    )
    m.needsUpdate = true
  }

  /** Occlusion is soft by nature: half resolution costs a quarter and looks the same. */
  setSize(w: number, h: number) {
    super.setSize(Math.max(1, Math.floor(w / 2)), Math.max(1, Math.floor(h / 2)))
  }

  private seeThrough(o: THREE.Object3D): boolean {
    if (o.userData.noAO) return true
    const any = o as THREE.Mesh & { isSprite?: boolean; isPoints?: boolean }
    if (any.isSprite || any.isPoints) return true
    const m = any.material
    if (!m) return false
    // Cut-out leaves, grass cards and laundry are drawn whole by the prepass
    // (and without their sway), so they would occlude as dark rectangles.
    const skip = (x: THREE.Material) => x.transparent || x.alphaTest > 0 || x.alphaToCoverage
    return Array.isArray(m) ? m.some(skip) : skip(m)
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

/** Smooth 1D noise for the hand-held drift of the camera. */
const wander = (t: number, seed: number) =>
  Math.sin(t * 0.31 + seed) * 0.5 + Math.sin(t * 0.73 + seed * 2.1) * 0.3 + Math.sin(t * 1.37 + seed * 3.7) * 0.2

/**
 * The viewer: one WebGL canvas that can hold any world, a camera you drag,
 * a slider's worth of light, and a render loop that stops when nobody is
 * looking. Worlds are built and thrown away through `load`; everything a world
 * allocates hangs off its own group so disposing it is total.
 *
 * Each frame: the wind and the air advance; water renders its reflection and
 * refraction; then the scene goes through the pass stack — scene, light
 * shafts, ambient occlusion, bloom, grade and tone map, edge smoothing, grain.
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
  private rays: RaysPass | null = null
  private finish: FinishPass | null = null
  private ao: GTAOPass | null = null
  private skyLight: SkyLight
  private envDirty = true
  private envAt = 0
  private captures: Capture[] = []

  private world: WorldInstance | null = null
  private def: WorldDef | null = null
  private portals: Portal[] = []
  private portalGroup = new THREE.Group()
  private registry = new Map<string, WorldDef>()
  private hovered: Portal | null = null
  private env: Env
  private moodT = 0.5

  private rig: CameraRig = { az: 0, el: 12, dist: 20, target: [0, 0, 0] }
  private az = 0
  private el = 12
  private dist = 20
  private distGoal = 20
  private azVel = 0
  private elVel = 0
  private target = new THREE.Vector3()
  private idle = 0
  private dragging = false

  private raf = 0
  private last = 0
  private frame = 0
  /** Shadows are redrawn every few frames; this forces the next one. */
  private shadowsDirty = true
  /** Render resolution as a share of the display's, lowered while frames run slow. */
  private scale = 1
  private frameMs: number[] = []
  private scaleAt = 0
  private cullView: CullView = { frustum: new THREE.Frustum(), eye: new THREE.Vector3(), far: 1000, keep: new THREE.Vector3(), keepR: 60 }
  private projView = new THREE.Matrix4()
  private born = 0
  private running = false
  private size = { w: 1, h: 1 }
  private dprCap = 2
  private glow = true
  private calm = false
  private detail = true
  private ray = new THREE.Raycaster()
  private sound: Soundscape | null = null
  private soundOn = false

  /** Fires after each world is built, so the UI can pick up its hint text. */
  onWorld?: (def: WorldDef) => void
  /** Fires when a gate is tapped. The page decides whether and when to travel. */
  onTeleport?: (id: string) => void

  private canvas: HTMLCanvasElement

  constructor(canvas: HTMLCanvasElement, opts?: { dprCap?: number; glow?: boolean; calm?: boolean; detail?: boolean }) {
    this.canvas = canvas
    this.dprCap = opts?.dprCap ?? 1.5
    this.glow = opts?.glow ?? true
    this.calm = opts?.calm ?? false
    this.detail = opts?.detail ?? true

    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: 'high-performance' })
    this.renderer.setPixelRatio(this.pixelRatio())
    this.renderer.shadowMap.enabled = true
    this.renderer.shadowMap.type = THREE.PCFShadowMap
    // Shadows are drawn once per frame, not once per view (the water renders the scene twice more).
    this.renderer.shadowMap.autoUpdate = false
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping
    this.renderer.outputColorSpace = THREE.SRGBColorSpace

    this.camera = new THREE.PerspectiveCamera(45, 1, 0.3, 2400)
    this.scene.add(this.sky.mesh, this.hemi, this.sun, this.sun.target, this.portalGroup)
    this.scene.fog = new THREE.Fog('#000000', 40, 400)

    this.sun.castShadow = true
    this.sun.shadow.mapSize.set(this.detail ? 2048 : 1024, this.detail ? 2048 : 1024)
    this.sun.shadow.bias = -0.0003
    this.sun.shadow.normalBias = 0.03

    this.skyLight = new SkyLight(this.renderer, this.sky)

    this.env = resolveEnv(moodAt([FALLBACK], 0))
    this.bindPointer()
  }

  // ---------- worlds ----------

  setWorlds(defs: WorldDef[]) {
    this.registry = new Map(defs.map((d) => [d.id, d]))
  }

  load(def: WorldDef) {
    this.unload()
    this.def = def
    this.world = def.build(this.renderer)
    this.scene.add(this.world.group)
    this.captures = []
    this.world.group.traverse((o) => {
      const c = o.userData.capture as Capture | undefined
      if (c?.capture) this.captures.push(c)
    })

    this.rig = def.camera
    this.az = def.camera.az
    this.el = def.camera.el
    this.dist = this.distGoal = def.camera.dist
    this.azVel = this.elVel = 0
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

    this.sound?.setWorld(def.sound ?? {})
    this.born = performance.now() / 1000
    this.applyMood()
    this.onWorld?.(def)
    this.shadowsDirty = true
    this.frameMs = []
    this.scaleAt = performance.now() + 2500
    // Compile every shader now, so turning to face something new never stalls a frame.
    this.placeCamera(0, 0)
    this.renderer.compile(this.scene, this.camera)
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
    this.captures = []
    this.canvas.style.cursor = 'grab'
    CULLERS.clear()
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
    this.shadowsDirty = true
    if (!this.def) return
    const def = this.def
    const mood = moodAt(def.moods, this.moodT)
    this.env = resolveEnv(mood)
    const env = this.env

    const clouds = { ...def.clouds, cover: mood.cloud ?? def.clouds?.cover }
    this.sky.apply(env, clouds)
    setAir(env, def.air)
    const [deg, strength] = def.wind ?? [30, 0.45]
    setWind(deg, strength * (mood.wind ?? 1))

    this.hemi.color.set(mood.hemiSky)
    this.hemi.groundColor.set(mood.hemiGround)
    this.sun.color.copy(env.sunColor)
    // The sun dims as it nears the horizon, the way the air thickens in front of it.
    const horizon = THREE.MathUtils.smoothstep(mood.sunEl, -2, 12)
    this.sun.intensity = mood.sunInt * (0.35 + 0.65 * horizon)
    const fog = this.scene.fog as THREE.Fog
    fog.color.copy(env.fog)
    fog.near = mood.fogNear
    fog.far = mood.fogFar
    this.renderer.toneMappingExposure = mood.exposure * 1.05
    if (this.bloom) this.bloom.strength = mood.bloom * 0.85

    if (this.finish) {
      const u = this.finish.u
      u.uShadowTint.value.copy(env.skyTop).lerp(env.fog, 0.3)
      u.uHighTint.value.copy(env.sunColor)
      u.uGrade.value.set(0.07 + mood.stars * 0.04, 1.06, 1.05, 0.24)
    }

    this.envDirty = true
    this.sound?.setEnv(env)
    for (const p of this.portals) p.setMood(this.moodT)
    this.world?.apply?.(env)
  }

  // ---------- camera ----------

  private bindPointer() {
    const c = this.canvas
    const pointers = new Map<number, { x: number; y: number }>()
    let drag: { moved: number; id: number; last: number } | null = null
    let pinch = 0

    c.addEventListener('pointerdown', (e) => {
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY })
      c.setPointerCapture(e.pointerId)
      this.idle = 0
      if (pointers.size === 1) {
        drag = { moved: 0, id: e.pointerId, last: performance.now() }
        this.dragging = true
        this.azVel = this.elVel = 0
      } else if (pointers.size === 2) {
        const [a, b] = [...pointers.values()]
        pinch = Math.hypot(a.x - b.x, a.y - b.y)
        if (drag) drag.moved = 99
      }
    })
    c.addEventListener('pointermove', (e) => {
      const prev = pointers.get(e.pointerId)
      if (!prev) {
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
      const dx = e.clientX - prev.x
      const dy = e.clientY - prev.y
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY })
      this.idle = 0
      if (pointers.size === 2) {
        const [a, b] = [...pointers.values()]
        const d = Math.hypot(a.x - b.x, a.y - b.y)
        if (pinch > 0 && d > 0) this.zoom(pinch / d)
        pinch = d
        return
      }
      if (!drag || e.pointerId !== drag.id) return
      drag.moved += Math.abs(dx) + Math.abs(dy)
      const now = performance.now()
      const dt = Math.max(0.008, (now - drag.last) / 1000)
      drag.last = now
      const dAz = -dx * 0.22
      const dEl = dy * 0.16
      this.az += dAz
      this.el = clamp(this.el + dEl, this.rig.minEl ?? 1.5, this.rig.maxEl ?? 70)
      // Remember how fast the hand was moving, so letting go carries the turn on.
      this.azVel = this.azVel * 0.6 + (dAz / dt) * 0.4
      this.elVel = this.elVel * 0.6 + (dEl / dt) * 0.4
      this.renderOnce()
    })
    const end = (e: PointerEvent) => {
      pointers.delete(e.pointerId)
      if (c.hasPointerCapture(e.pointerId)) c.releasePointerCapture(e.pointerId)
      if (pointers.size < 2) pinch = 0
      if (!drag || e.pointerId !== drag.id) return
      const wasTap = drag.moved < 6
      // A hand that stopped before letting go does not fling.
      if (performance.now() - drag.last > 90) this.azVel = this.elVel = 0
      drag = null
      this.dragging = false
      if (wasTap) {
        this.azVel = this.elVel = 0
        this.pick(e)
      }
    }
    c.addEventListener('pointerup', end)
    c.addEventListener('pointercancel', end)

    c.addEventListener(
      'wheel',
      (e) => {
        e.preventDefault()
        this.zoom(Math.exp(e.deltaY * 0.0012))
        this.idle = 0
      },
      { passive: false },
    )
  }

  private zoom(k: number) {
    this.distGoal = clamp(this.distGoal * k, this.rig.minDist ?? 3, this.rig.maxDist ?? 120)
    if (!this.running) {
      this.dist = this.distGoal
      this.renderOnce()
    }
  }

  private aim(e: PointerEvent) {
    const r = this.canvas.getBoundingClientRect()
    this.ray.setFromCamera(
      new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1),
      this.camera,
    )
  }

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

  reset() {
    if (!this.def) return
    this.az = this.def.camera.az
    this.el = this.def.camera.el
    this.dist = this.distGoal = this.def.camera.dist
    this.azVel = this.elVel = 0
    this.target.set(...this.def.camera.target)
    this.renderOnce()
  }

  /**
   * The camera has weight: a flick keeps turning and slows, zoom eases in, and
   * when nobody is touching it there is the faint drift of a hand-held camera
   * — the difference between looking through a lens and looking at a render.
   */
  private placeCamera(t: number, dt: number) {
    if (!this.dragging && dt > 0) {
      this.az += this.azVel * dt
      this.el = clamp(this.el + this.elVel * dt, this.rig.minEl ?? 1.5, this.rig.maxEl ?? 70)
      const k = Math.exp(-dt * 3.2)
      this.azVel *= k
      this.elVel *= k
      if (Math.abs(this.azVel) < 0.02) this.azVel = 0
      if (Math.abs(this.elVel) < 0.02) this.elVel = 0
      this.dist += (this.distGoal - this.dist) * (1 - Math.exp(-dt * 14))
    }
    const el = this.el * DEG
    const az = this.az * DEG
    this.camera.position.set(
      this.target.x + Math.cos(el) * Math.sin(az) * this.dist,
      this.target.y + Math.sin(el) * this.dist,
      this.target.z + Math.cos(el) * Math.cos(az) * this.dist,
    )
    const look = this.target.clone()
    if (!this.calm) {
      const k = 0.022 * Math.sqrt(this.dist)
      this.camera.position.x += wander(t, 1) * k
      this.camera.position.y += wander(t, 2) * k * 0.7
      this.camera.position.z += wander(t, 3) * k
      look.x += wander(t * 0.8, 4) * k * 0.6
      look.y += wander(t * 0.8, 5) * k * 0.4
    }
    this.camera.lookAt(look)
    if (!this.calm) this.camera.rotateZ(wander(t * 0.6, 6) * 0.0025)
    this.camera.updateMatrixWorld()
    this.sky.mesh.position.copy(this.camera.position)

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
      this.adapt(now - this.last, now)
      this.last = now
      const t = now / 1000 - this.born

      this.idle += dt
      const drift = this.rig.drift ?? 1.1
      if (!this.calm && this.idle > 5 && !this.dragging) this.az += drift * dt * Math.min(1, (this.idle - 5) / 4)

      tickWind(t)
      if (this.envDirty && now - this.envAt > 120) this.refreshEnvironment(now)
      this.sky.tick(t)
      for (const p of this.portals) p.tick(t)
      this.world?.update(dt, t, this.env)
      this.placeCamera(t, dt)
      this.sound?.update(dt, this.camera)
      this.draw()
    }
    this.raf = requestAnimationFrame(step)
  }

  /**
   * Holds the frame rate: when frames run long the render resolution drops a
   * step, and when they have been comfortably quick for a while it climbs
   * back. Steps are a second or more apart so it never visibly hunts.
   */
  private adapt(ms: number, now: number) {
    if (document.hidden || ms > 250) return
    this.frameMs.push(ms)
    if (this.frameMs.length > 40) this.frameMs.shift()
    if (now < this.scaleAt || this.frameMs.length < 40) return
    const sorted = [...this.frameMs].sort((a, b) => a - b)
    const typical = sorted[Math.floor(sorted.length * 0.6)]
    let next = this.scale
    if (typical > 21) next = Math.max(0.5, this.scale * 0.82)
    else if (typical < 17.5 && this.scale < 1) next = Math.min(1, this.scale * 1.12)
    if (next !== this.scale) {
      const down = next < this.scale
      this.scale = next
      this.renderer.setPixelRatio(this.pixelRatio())
      this.resize(this.size.w, this.size.h)
      this.frameMs = []
      this.scaleAt = now + (down ? 1200 : 4000)
    } else this.scaleAt = now + 1000
  }

  private pixelRatio() {
    return Math.min(this.dprCap, window.devicePixelRatio || 1) * this.scale
  }

  /** Packs each instanced forest and field down to what this camera can see. */
  private cull() {
    const v = this.cullView
    this.projView.multiplyMatrices(this.camera.projectionMatrix, this.camera.matrixWorldInverse)
    v.frustum.setFromProjectionMatrix(this.projView)
    v.eye.copy(this.camera.position)
    const fog = this.scene.fog as THREE.Fog | null
    v.far = Math.min(this.camera.far, (fog?.far ?? this.camera.far) * 1.05)
    v.keep.copy(this.target)
    v.keepR = (this.def?.shadowSpan ?? 40) * 1.5
    for (const c of CULLERS) {
      // A model still loading for a world already left has no business here.
      let o: THREE.Object3D | null = c.mesh
      while (o && o !== this.scene) o = o.parent
      if (!o) continue
      c.cull(v)
    }
  }

  stop() {
    this.running = false
    cancelAnimationFrame(this.raf)
  }

  private refreshEnvironment(now = performance.now()) {
    this.envDirty = false
    this.envAt = now
    this.scene.environment = this.skyLight.build()
    this.scene.environmentIntensity = 0.62
    // The sky does the ambient work; the fill light only helps it in the shade.
    this.hemi.intensity = this.env.mood.hemiInt * 0.2
  }

  private renderOnce() {
    if (this.running) return
    if (this.envDirty) this.refreshEnvironment()
    this.placeCamera(performance.now() / 1000 - this.born, 0)
    this.draw()
  }

  private draw() {
    this.cull()
    // The sun does not move between frames; only swaying things change the
    // shadow map, so it is redrawn every third frame, or at once when asked.
    this.frame++
    if (this.shadowsDirty || !this.running || this.frame % 3 === 0) {
      this.renderer.shadowMap.needsUpdate = true
      this.shadowsDirty = false
    }
    for (const c of this.captures) c.capture(this.renderer, this.scene, this.camera, this.detail)
    if (this.rays) {
      const m = this.env.mood
      const low = 1 - THREE.MathUtils.smoothstep(m.sunEl, 5, 45)
      const strength = (0.5 + low * 1.1) * (1 - m.stars * 0.75) * (m.sunEl > -3 ? 1 : 0)
      this.rays.aim(this.camera, this.env.sunDir, strength, this.env.sunGlow, this.size.w / this.size.h)
    }
    if (this.composer) this.composer.render()
    else this.renderer.render(this.scene, this.camera)
  }

  // ---------- quality ----------

  setGlow(on: boolean) {
    this.glow = on
    this.buildComposer()
    this.applyMood()
    this.renderOnce()
  }

  setDprCap(cap: number) {
    this.dprCap = cap
    this.renderer.setPixelRatio(this.pixelRatio())
    this.resize(this.size.w, this.size.h)
  }

  setCalm(on: boolean) {
    this.calm = on
    if (on) this.azVel = this.elVel = 0
  }

  /** Ambient sound. Made on first use, since browsers allow audio only after a tap. */
  async setSound(on: boolean) {
    this.soundOn = on
    if (on && !this.sound) {
      const { Soundscape } = await import('./audio')
      this.sound = new Soundscape()
      this.sound.setWorld(this.def?.sound ?? {})
      this.sound.setEnv(this.env)
    }
    this.sound?.setEnabled(this.soundOn)
  }

  /**
   * The pass stack. Scene; light shafts through the gaps; ambient occlusion;
   * bloom; the finish (tone map and grade); edge smoothing; grain.
   */
  private buildComposer() {
    this.composer?.dispose()
    this.composer = null
    this.bloom = null
    this.rays = null
    this.ao = null
    this.finish = null

    const c = new EffectComposer(this.renderer)
    // No MSAA on the composer: it multiplies every pass's cost. SMAA smooths the edges.
    c.addPass(new RenderPass(this.scene, this.camera))

    if (this.glow) {
      this.rays = new RaysPass()
      c.addPass(this.rays)
    }
    if (this.detail) {
      const ao = new SceneAO(this.scene, this.camera, this.size.w, this.size.h)
      ao.output = GTAOPass.OUTPUT.Default
      ao.blendIntensity = 0.85
      ao.updateGtaoMaterial({ radius: 1.1, distanceExponent: 1.6, thickness: 1.4, scale: 1.0, samples: 8 })
      this.ao = ao
      c.addPass(ao)
    }
    if (this.glow) {
      this.bloom = new UnrealBloomPass(new THREE.Vector2(this.size.w, this.size.h), this.env.mood.bloom, 0.55, 0.92)
      c.addPass(this.bloom)
    }
    this.finish = new FinishPass()
    c.addPass(this.finish)
    c.addPass(new SMAAPass())
    c.addPass(new GrainPass())
    c.setSize(this.size.w, this.size.h)
    this.composer = c
  }

  setDetail(on: boolean) {
    this.detail = on
    this.sun.shadow.mapSize.set(on ? 2048 : 1024, on ? 2048 : 1024)
    this.sun.shadow.map?.dispose()
    this.sun.shadow.map = null
    this.buildComposer()
    this.applyMood()
    this.renderOnce()
  }

  resize(w: number, h: number) {
    this.size = { w: Math.max(1, Math.floor(w)), h: Math.max(1, Math.floor(h)) }
    this.renderer.setSize(this.size.w, this.size.h, false)
    this.camera.aspect = this.size.w / this.size.h
    this.camera.updateProjectionMatrix()
    if (!this.composer) {
      this.buildComposer()
      this.applyMood()
    } else {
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
    this.sound?.dispose()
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
