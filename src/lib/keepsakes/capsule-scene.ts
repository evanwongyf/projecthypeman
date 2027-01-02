import * as THREE from 'three'
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js'
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js'
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js'
import type { CapsuleDesign, CoreId, FinishId, ItemType, ShapeId } from './model'
import { capsuleSound } from './sound'

/** The capsule at rest: hatch raised for loading, shut and shielded, or standing open. */
export type Pose = 'loading' | 'sealed' | 'open'
export type SealBeat = 'gather' | 'hatch' | 'shield' | 'engrave' | 'lock' | 'send'
export type OpenBeat = 'wake' | 'unlock' | 'shield' | 'bloom'

const FINISH: Record<FinishId, { color: string; metalness: number; roughness: number; clearcoat?: number }> = {
  chrome: { color: '#dfe7ee', metalness: 1, roughness: 0.16 },
  obsidian: { color: '#14161d', metalness: 0.7, roughness: 0.22, clearcoat: 1 },
  ceramic: { color: '#efeee8', metalness: 0, roughness: 0.35, clearcoat: 0.8 },
  brass: { color: '#c8954a', metalness: 1, roughness: 0.28 },
}

export const ITEM_COLOURS: Record<ItemType, string> = {
  letter: '#ffe2a8',
  reflection: '#ff9d6e',
  photo: '#8fd0ff',
  voice: '#c9a2ff',
  prediction: '#9dffc4',
}

type Profile = [r: number, y: number][]
/** Half outlines, spun round the long axis: the glass, then the cap above it. */
const SHAPES: Record<ShapeId, { sides: number; glass: Profile; cap: Profile; half: number; radius: number; turn?: number }> = {
  pod: { sides: 72, half: 0.8, radius: 0.72, glass: [[0.7, -0.8], [0.7, 0.8]], cap: [[0.7, 0], [0.76, 0.02], [0.76, 0.16], [0.7, 0.2], ...arc(0.7, 0.2, 0.62)] },
  orb: { sides: 72, half: 0.7, radius: 1.14, glass: curve(1.12, 0.7), cap: [[0.875, 0], [0.92, 0.02], [0.9, 0.12], [0.8, 0.16], ...arc(0.8, 0.16, 0.3)] },
  crystal: { sides: 6, half: 0.75, radius: 0.78, glass: [[0.76, -0.75], [0.76, 0.75]], cap: [[0.76, 0], [0.82, 0.03], [0.82, 0.13], [0.76, 0.17], [0, 1.05]] },
  monolith: { sides: 4, half: 0.95, radius: 0.88, turn: Math.PI / 4, glass: [[0.86, -0.95], [0.86, 0.95]], cap: [[0.86, 0], [0.92, 0.02], [0.92, 0.3], [0.86, 0.36], [0, 0.36]] },
}

function arc(r: number, y: number, h: number): Profile {
  return Array.from({ length: 14 }, (_, i) => {
    const a = ((i + 1) / 14) * (Math.PI / 2)
    return [Math.cos(a) * r, y + Math.sin(a) * h] as [number, number]
  })
}
function curve(r: number, half: number): Profile {
  return Array.from({ length: 25 }, (_, i) => {
    const y = -half + (i / 24) * half * 2
    return [Math.sqrt(r * r - y * y), y] as [number, number]
  })
}

/** Even spacing without repeats: the golden ratio's multiples never bunch up. */
const even = (i: number) => (i * 0.618034) % 1
const GOLDEN = Math.PI * (3 - Math.sqrt(5))
/** Turned this far, the engraving faces the viewer. It is cut twice, so half a turn on does too. */
const FRONT = -Math.PI / 2

/** What the metal reflects: a dark studio with a tall light either side and one overhead, so every highlight is a clean line. */
function studio(): THREE.Scene {
  const s = new THREE.Scene()
  s.background = new THREE.Color('#353c4b')
  const lamp = (w: number, h: number, power: number, x: number, y: number, z: number) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color('#e6eeff').multiplyScalar(power), side: THREE.DoubleSide }))
    m.position.set(x, y, z)
    m.lookAt(0, 0, 0)
    s.add(m)
  }
  lamp(2.2, 14, 5, -8, 1, 3.5)
  lamp(1.2, 14, 3.5, 8, 1, 2.5)
  lamp(9, 9, 1.6, 0, 10, 0)
  // Soft fill from the front and below, or a flat side facing the viewer has nothing to reflect.
  lamp(16, 12, 0.5, 0, 2, 10)
  lamp(12, 12, 0.35, 0, -10, 4)
  return s
}

const clamp = (n: number) => Math.min(1, Math.max(0, n))
/** Eased 0 to 1 as t goes from a to b. */
const ease = (t: number, a: number, b: number) => {
  const x = clamp((t - a) / (b - a))
  return x * x * (3 - 2 * x)
}

const POINT_VERT = /* glsl */ `
attribute float seed; uniform float time; uniform float size; uniform float gather; uniform float mode; uniform float stretch;
varying float vA;
void main() {
  vec3 p = position;
  float t = time * 0.45;
  if (mode < 0.5) { float a = t; p.xz = mat2(cos(a), -sin(a), sin(a), cos(a)) * p.xz; }
  else if (mode < 1.5) { float a = time * 0.9; p.xz = mat2(cos(a), -sin(a), sin(a), cos(a)) * p.xz; }
  else { p.y += sin(time + seed * 40.0) * 0.06; }
  p *= 1.0 - gather * 0.75;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = size * (0.7 + seed * 0.4) * (6.0 / -mv.z);
  vA = 0.35 + 0.65 * fract(seed * 7.0 + time * 0.12);
}`
const POINT_FRAG = /* glsl */ `
uniform vec3 color; uniform float power; varying float vA;
void main() { float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.0, d); gl_FragColor = vec4(mix(color, vec3(1.0), a * 0.35) * power, a * vA); }`

const PLASMA_VERT = /* glsl */ `
uniform float time; varying vec3 vN; varying vec3 vV; varying float vW;
float w(vec3 p) { return sin(p.x * 6.0 + time * 1.7) * sin(p.y * 5.0 - time * 1.3) * sin(p.z * 6.5 + time); }
void main() { float d = w(position) + 0.5 * w(position * 2.1 + 3.0); vW = d; vec3 p = position * (1.0 + d * 0.05);
  vec4 mv = modelViewMatrix * vec4(p, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }`
const PLASMA_FRAG = /* glsl */ `
uniform vec3 color; uniform float power; varying vec3 vN; varying vec3 vV; varying float vW;
// Held at zero: a negative base gives an invalid pixel, which the bloom would smear over everything.
void main() { float f = pow(max(0.0, 1.0 - abs(dot(normalize(vN), normalize(vV)))), 1.6); vec3 c = mix(color * 0.45, mix(color, vec3(1.0), 0.5), smoothstep(-0.5, 1.1, vW)); c = mix(c, color * 1.5, f); gl_FragColor = vec4(c * power, 0.92); }`

type Move = { from: number; len: number; step: (t: number) => void; beats: { at: number; run: () => void }[]; done: () => void }

/**
 * The time capsule in three dimensions. Every moving part follows a handful of
 * numbers (how far the hatch is raised, the shield closed, and so on), so the
 * poses and the sealing and opening sequences are the same model moved differently.
 */
export class CapsuleScene {
  private renderer: THREE.WebGLRenderer
  private composer: EffectComposer
  private bloom: UnrealBloomPass
  private scene = new THREE.Scene()
  private camera = new THREE.PerspectiveCamera(34, 1, 0.1, 200)
  private env: THREE.Texture
  private rig = new THREE.Group()
  private hull = new THREE.Group()
  private top = new THREE.Group()
  private coreGroup = new THREE.Group()
  private coreMats: { power: { value: number }; time: { value: number }; gather?: { value: number } }[] = []
  private gyro: THREE.Object3D[] = []
  private shield: THREE.Mesh | null = null
  private planes = [new THREE.Plane(), new THREE.Plane()]
  private metal = new THREE.MeshPhysicalMaterial()
  private glassMat = new THREE.MeshPhysicalMaterial()
  private glowMat = new THREE.MeshBasicMaterial({ toneMapped: false })
  private plateMat = new THREE.MeshBasicMaterial({ toneMapped: false })
  private rings: THREE.Mesh[] = []
  private scanner: THREE.Mesh
  private shock: THREE.Mesh
  private beam: THREE.Mesh
  private light: THREE.PointLight
  private stars: THREE.LineSegments
  private orbit: THREE.Mesh
  private motes: THREE.Points
  private moteData: { a: number; r: number; y: number; v: number }[] = []
  private pad = new THREE.Group()
  private items: { mesh: THREE.Mesh; type: ItemType; a: number; born: number }[] = []
  private round = 0
  private design: CapsuleDesign | null = null
  private clock = 0
  private last = 0
  private raf = 0
  private active = false
  private spin = FRONT
  private held = false
  private spinV = 0
  private move: Move | null = null
  private ro: ResizeObserver
  private host: HTMLElement
  private reduced: boolean

  /** What the parts are doing. */
  private s = { hatch: 1, shield: 0, engrave: 0, core: 1, gather: 0, lock: 0, scan: -1, shock: 0, warp: 0, rise: 0, frost: 0, flash: 0, zoom: 0, beam: 0, lift: 0, turn: 0 }

  constructor(host: HTMLElement, reduced: boolean) {
    this.host = host
    this.reduced = reduced
    this.renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' })
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75))
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping
    this.renderer.localClippingEnabled = true
    host.appendChild(this.renderer.domElement)
    this.scene.background = new THREE.Color('#05070d')
    this.scene.fog = new THREE.Fog('#05070d', 12, 60)

    const pm = new THREE.PMREMGenerator(this.renderer)
    this.env = pm.fromScene(studio(), 0.02).texture
    pm.dispose()
    this.scene.environment = this.env
    this.scene.environmentIntensity = 0.8

    const target = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 })
    this.composer = new EffectComposer(this.renderer, target)
    this.composer.addPass(new RenderPass(this.scene, this.camera))
    this.bloom = new UnrealBloomPass(new THREE.Vector2(4, 4), 0.4, 0.45, 1)
    this.composer.addPass(this.bloom)
    this.composer.addPass(new OutputPass())

    this.light = new THREE.PointLight('#fff', 6, 9, 1.6)
    const key = new THREE.DirectionalLight('#dfe8ff', 0.7)
    key.position.set(3, 5, 4)
    this.scene.add(this.rig, this.pad, key)
    this.rig.add(this.hull, this.light)

    const flat = (o: object = {}) => new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, toneMapped: false, ...o })
    this.scanner = new THREE.Mesh(new THREE.TorusGeometry(1.35, 0.012, 8, 96), flat())
    this.scanner.rotation.x = Math.PI / 2
    this.shock = new THREE.Mesh(new THREE.RingGeometry(0.97, 1, 128), flat())
    this.shock.rotation.x = -Math.PI / 2
    this.shock.position.y = -1.94
    this.beam = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.75, 14, 48, 1, true), flat())
    this.beam.position.y = 6
    this.rig.add(this.scanner, this.beam)
    this.scene.add(this.shock)
    this.orbit = new THREE.Mesh(new THREE.TorusGeometry(1, 0.0035, 6, 160), flat())
    this.orbit.rotation.x = Math.PI / 2
    this.rig.add(this.orbit)

    // The pad it floats above: rings and ticks of light.
    for (const [r, w] of [[1.5, 0.012], [1.95, 0.03]]) {
      const m = new THREE.Mesh(new THREE.RingGeometry(r, r + w, 128), flat({ opacity: 0.55 }))
      m.rotation.x = -Math.PI / 2
      this.pad.add(m)
    }
    const ticks: number[] = []
    for (let i = 0; i < 120; i++) {
      const a = (i / 120) * Math.PI * 2
      const b = i % 10 === 0 ? 2.36 : 2.18
      ticks.push(Math.cos(a) * 2.08, 0, Math.sin(a) * 2.08, Math.cos(a) * b, 0, Math.sin(a) * b)
    }
    const tg = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(ticks, 3))
    this.pad.add(new THREE.LineSegments(tg, new THREE.LineBasicMaterial({ transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending })))
    this.pad.position.y = -1.95

    // Each star is a short line, so going to warp only has to lengthen it.
    // Set out like seeds in a sunflower: evenly spread, never clumped.
    const n = 420
    const pos = new Float32Array(n * 6)
    for (let i = 0; i < n; i++) {
      const a = i * GOLDEN
      const r = 6 + Math.sqrt(i / n) * 32
      // Its own ratio: sharing the angle's would put every star at one depth on the same side.
      const z = -50 + ((i * 0.754878) % 1) * 56
      pos.set([Math.cos(a) * r, Math.sin(a) * r, z, Math.cos(a) * r, Math.sin(a) * r, z + 0.04], i * 6)
    }
    this.stars = new THREE.LineSegments(
      new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(pos, 3)),
      new THREE.LineBasicMaterial({ color: '#b9cdf5', transparent: true, opacity: 0.5, fog: false, blending: THREE.AdditiveBlending })
    )
    this.stars.frustumCulled = false
    this.scene.add(this.stars)

    // Dust rises in six even strands.
    const mn = 96
    const mg = new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array(mn * 3), 3))
    for (let i = 0; i < mn; i++) this.moteData.push({ a: ((i % 6) / 6) * Math.PI * 2 + Math.floor(i / 6) * 0.16, r: 1.95, y: Math.floor(i / 6) / 16, v: 1 })
    this.motes = new THREE.Points(mg, new THREE.PointsMaterial({ size: 0.028, transparent: true, opacity: 0.7, depthWrite: false, blending: THREE.AdditiveBlending }))
    this.motes.frustumCulled = false
    this.rig.add(this.motes)

    this.bindDrag()
    this.ro = new ResizeObserver(() => this.resize())
    this.ro.observe(host)
    this.resize()
  }

  private bindDrag() {
    const el = this.renderer.domElement
    let x: number | null = null
    el.style.touchAction = 'pan-y'
    el.style.cursor = 'grab'
    el.addEventListener('pointerdown', (e) => {
      x = e.clientX
      this.held = true
      el.setPointerCapture(e.pointerId)
      el.style.cursor = 'grabbing'
    })
    el.addEventListener('pointermove', (e) => {
      if (x === null) return
      this.spinV = (e.clientX - x) * 0.45
      this.spin += (e.clientX - x) * 0.009
      x = e.clientX
    })
    const up = () => {
      x = null
      this.held = false
      el.style.cursor = 'grab'
    }
    el.addEventListener('pointerup', up)
    el.addEventListener('pointercancel', up)
  }

  private resize() {
    const w = this.host.clientWidth
    const h = this.host.clientHeight
    if (!w || !h) return
    this.renderer.setSize(w, h)
    this.composer.setSize(w, h)
    this.camera.aspect = w / h
    this.camera.updateProjectionMatrix()
    this.draw(0)
  }

  private clearHull() {
    const keep = new Set<unknown>([this.metal, this.glassMat, this.glowMat, this.plateMat])
    this.hull.traverse((o) => {
      const m = o as THREE.Mesh
      m.geometry?.dispose()
      if (m.material && !keep.has(m.material)) (m.material as THREE.Material).dispose()
    })
    this.hull.clear()
    this.top = new THREE.Group()
    this.coreGroup = new THREE.Group()
    this.rings = []
    this.coreMats = []
    this.gyro = []
  }

  setDesign(d: CapsuleDesign) {
    const old = this.design
    this.design = d
    const glow = new THREE.Color(d.glow)
    if (!old || old.shape !== d.shape || old.finish !== d.finish || old.core !== d.core) this.build(d)
    if (!old || old.engraving !== d.engraving || old.shape !== d.shape || old.finish !== d.finish || old.core !== d.core || old.glow !== d.glow) this.engrave(d)
    this.glowMat.color.copy(glow).multiplyScalar(1.9)
    this.light.color.copy(glow)
    this.glassMat.color.copy(glow).lerp(new THREE.Color('#fff'), 0.7)
    for (const m of [this.scanner, this.shock, this.beam, this.orbit]) (m.material as THREE.MeshBasicMaterial).color.copy(glow)
    ;(this.motes.material as THREE.PointsMaterial).color.copy(glow).lerp(new THREE.Color('#fff'), 0.4)
    this.pad.children.forEach((c) => ((c as THREE.Mesh).material as THREE.MeshBasicMaterial).color.copy(glow).multiplyScalar(0.7))
    this.coreGroup.traverse((o) => {
      const u = ((o as THREE.Mesh).material as THREE.ShaderMaterial | undefined)?.uniforms
      if (u?.color) u.color.value.copy(glow)
    })
    this.draw(0)
  }

  private build(d: CapsuleDesign) {
    this.clearHull()
    const sh = SHAPES[d.shape]
    const f = FINISH[d.finish]
    const hard = sh.sides < 12
    this.metal.setValues({ color: f.color, metalness: f.metalness, roughness: f.roughness, clearcoat: f.clearcoat ?? 0, clearcoatRoughness: 0.12, side: THREE.DoubleSide, flatShading: hard })
    this.metal.needsUpdate = true
    this.glassMat.setValues({ transparent: true, opacity: 0.16, roughness: 0.04, metalness: 0, side: THREE.DoubleSide, depthWrite: false, clearcoat: 1, flatShading: hard })
    this.glassMat.needsUpdate = true
    const spin = (p: Profile) => {
      const g = new THREE.LatheGeometry(p.map(([r, y]) => new THREE.Vector2(r, y)), sh.sides)
      if (sh.turn) g.rotateY(sh.turn)
      return g
    }

    const glass = new THREE.Mesh(spin(sh.glass), this.glassMat)
    glass.renderOrder = 3
    this.hull.add(glass)

    const capGeo = spin(sh.cap)
    const rim = sh.cap[0][0]
    const upper = new THREE.Mesh(capGeo, this.metal)
    upper.position.y = sh.half
    this.top.add(upper)
    const lower = new THREE.Mesh(capGeo, this.metal)
    lower.position.y = -sh.half
    lower.rotation.x = Math.PI
    this.hull.add(this.top, lower)

    // A thread of light where each cap meets the glass.
    const seam = spin([[rim + 0.012, -0.018], [rim + 0.03, 0], [rim + 0.012, 0.018]])
    const s1 = new THREE.Mesh(seam, this.glowMat)
    s1.position.y = sh.half - 0.02
    this.top.add(s1)
    const s2 = new THREE.Mesh(seam, this.glowMat)
    s2.position.y = -sh.half + 0.02
    this.hull.add(s2)

    // The shield: a second skin, cut away in the middle until it closes.
    const shieldMat = this.metal.clone()
    shieldMat.clippingPlanes = this.planes
    shieldMat.clipIntersection = true
    shieldMat.roughness = Math.min(1, f.roughness + 0.12)
    this.shield = new THREE.Mesh(spin(sh.glass.map(([r, y]) => [r + 0.025, y])), shieldMat)
    this.hull.add(this.shield)

    // Locking rings, held off the hull until the end.
    for (const y of [-0.42, 0, 0.42]) {
      const at = y * sh.half * 1.35
      const r = (d.shape === 'orb' ? Math.sqrt(1.12 ** 2 - at ** 2) : sh.glass[0][0]) + 0.045
      const ring = new THREE.Mesh(spin([[r, -0.035], [r + 0.05, -0.035], [r + 0.05, 0.035], [r, 0.035], [r, -0.035]]), this.metal)
      const thread = new THREE.Mesh(spin([[r + 0.05, -0.009], [r + 0.058, 0], [r + 0.05, 0.009]]), this.glowMat)
      ring.add(thread)
      ring.position.y = at
      this.rings.push(ring)
      this.hull.add(ring)
    }

    this.coreGroup.add(...this.makeCore(d.core))
    this.hull.add(this.coreGroup)
  }

  private uniforms(extra: Record<string, { value: number }> = {}) {
    const u = { time: { value: 0 }, power: { value: 1 }, color: { value: new THREE.Color(this.design!.glow) }, ...extra }
    this.coreMats.push(u)
    return u
  }

  private makeCore(core: CoreId): THREE.Object3D[] {
    const points = (n: number, size: number, mode: number, at: (i: number) => [number, number, number]) => {
      const g = new THREE.BufferGeometry()
      g.setAttribute('position', new THREE.Float32BufferAttribute(Array.from({ length: n }, (_, i) => at(i)).flat(), 3))
      g.setAttribute('seed', new THREE.Float32BufferAttribute(Array.from({ length: n }, (_, i) => even(i)), 1))
      const m = new THREE.ShaderMaterial({
        vertexShader: POINT_VERT,
        fragmentShader: POINT_FRAG,
        uniforms: this.uniforms({ size: { value: size * this.renderer.getPixelRatio() }, gather: { value: 0 }, mode: { value: mode } }),
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
      const p = new THREE.Points(g, m)
      p.frustumCulled = false
      return p
    }
    const orb = (r: number) =>
      new THREE.Mesh(new THREE.IcosahedronGeometry(r, 24), new THREE.ShaderMaterial({ vertexShader: PLASMA_VERT, fragmentShader: PLASMA_FRAG, uniforms: this.uniforms(), transparent: true }))
    if (core === 'plasma') return [orb(0.36), points(180, 4, 0, (i) => {
      // A shell of sparks, evenly spaced over a sphere.
      const y = 1 - ((i + 0.5) / 180) * 2
      const r = Math.sqrt(1 - y * y) * 0.56
      return [Math.cos(i * GOLDEN) * r, y * 0.56, Math.sin(i * GOLDEN) * r]
    })]
    if (core === 'galaxy')
      return [
        points(2600, 4, 0, (i) => {
          const r = Math.sqrt((i + 0.5) / 2600) * 0.62
          // Three arms, each thickest along its middle.
          const off = even(i) * 2 - 1
          const a = r * 9 + (i % 3) * 2.094 + off * Math.abs(off) * 0.5
          return [Math.cos(a) * r, (even(i * 7) - 0.5) * 0.12 * (1 - r), Math.sin(a) * r]
        }),
        orb(0.1),
      ]
    if (core === 'helix')
      return [
        points(1500, 4.5, 1, (i) => {
          const y = (Math.floor(i / 2) / 750) * 1.4 - 0.7
          const a = y * 6 + (i % 2) * Math.PI
          // Every so often a rung joins the two strands.
          const k = Math.floor(i / 2) % 25
          const r = k < 5 ? ((k + 1) / 6) * 0.36 : 0.36
          return [Math.cos(a) * r, y, Math.sin(a) * r]
        }),
      ]
    const hoops = [0.52, 0.42, 0.32].map((r) => {
      const m = new THREE.Mesh(new THREE.TorusGeometry(r, 0.02, 12, 80), this.metal)
      const lit = new THREE.Mesh(new THREE.TorusGeometry(r, 0.007, 8, 80), this.glowMat)
      lit.scale.setScalar(1.06)
      const g = new THREE.Group()
      g.add(m, lit)
      this.gyro.push(g)
      return g
    })
    return [orb(0.14), ...hoops]
  }

  /** The words, on a dark nameplate round the foot of the hull: below the core, clear of the rings. */
  private engrave(d: CapsuleDesign) {
    const text = d.engraving.trim().toUpperCase()
    this.plateMat.map?.dispose()
    this.plateMat.map = null
    const old = this.hull.getObjectByName('plate') as THREE.Mesh | undefined
    old?.geometry.dispose()
    old?.removeFromParent()
    if (!text) return

    // A strip of the glass's own outline, so the plate follows the orb's curve too.
    const sh = SHAPES[d.shape]
    const from = -sh.half + 0.05
    const to = -sh.half * 0.567 - 0.05
    const edge = Array.from({ length: 9 }, (_, i) => {
      const y = from + ((to - from) * i) / 8
      return new THREE.Vector2((d.shape === 'orb' ? Math.sqrt(1.12 ** 2 - y * y) : sh.glass[0][0]) + 0.04, y)
    })
    const geo = new THREE.LatheGeometry(edge, sh.sides)
    if (sh.turn) geo.rotateY(sh.turn)

    const c = document.createElement('canvas')
    c.width = 4096
    // Drawn to the plate's true proportions, so the letters are never stretched.
    c.height = Math.round((4096 * (to - from)) / (Math.PI * 2 * edge[4].x))
    const g = c.getContext('2d')!
    g.fillStyle = '#0a0d15'
    g.fillRect(0, 0, c.width, c.height)
    g.fillStyle = new THREE.Color(d.glow).lerp(new THREE.Color('#fff'), 0.55).getStyle()
    g.fillRect(0, 0, c.width, 3)
    g.fillRect(0, c.height - 3, c.width, 3)
    g.font = `600 ${Math.round(c.height * 0.5)}px "Space Grotesk", "Segoe UI", sans-serif`
    g.textAlign = 'center'
    g.textBaseline = 'middle'
    if ('letterSpacing' in g) g.letterSpacing = `${Math.round(c.height * 0.05)}px`
    // Kept to what shows from the front: one face of a faceted hull, or a third of a round one.
    const room = sh.sides < 12 ? (4096 / sh.sides) * 0.86 : 4096 * 0.29
    const k = Math.min(1, room / g.measureText(text).width)
    // Cut on opposite sides, so it can be read from either.
    const at = sh.turn ? 0.125 : 0.25
    for (const x of [at, at + 0.5]) {
      g.save()
      g.translate(x * c.width, c.height * 0.53)
      g.scale(k, k)
      g.fillText(text, 0, 0)
      g.restore()
    }
    const map = new THREE.CanvasTexture(c)
    map.colorSpace = THREE.SRGBColorSpace
    map.anisotropy = 8
    this.plateMat.map = map
    this.plateMat.needsUpdate = true
    const plate = new THREE.Mesh(geo, this.plateMat)
    plate.name = 'plate'
    this.hull.add(plate)
  }

  /** One light circling the open capsule for each thing inside. New ones fly in. */
  setItems(types: ItemType[]) {
    const want = [...types]
    this.items = this.items.filter((it) => {
      const i = want.indexOf(it.type)
      if (i >= 0) {
        want.splice(i, 1)
        return true
      }
      it.mesh.geometry.dispose()
      ;(it.mesh.material as THREE.Material).dispose()
      it.mesh.removeFromParent()
      return false
    })
    const first = !this.items.length && want.length > 1
    for (const type of want) {
      const mesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.055), new THREE.MeshBasicMaterial({ color: new THREE.Color(ITEM_COLOURS[type]).multiplyScalar(1.15), toneMapped: false }))
      this.rig.add(mesh)
      this.items.push({ mesh, type, a: NaN, born: first ? this.clock - 5 : this.clock })
    }
    // Kinds sit together on the ring.
    const order = Object.keys(ITEM_COLOURS)
    this.items.sort((a, b) => order.indexOf(a.type) - order.indexOf(b.type))
    if (!first && want.length && this.pose === 'loading') capsuleSound.absorb()
    this.draw(0)
  }

  private pose: Pose = 'loading'
  setPose(p: Pose) {
    if (this.move) return
    this.pose = p
    const shut = p === 'sealed'
    Object.assign(this.s, { hatch: shut ? 0 : 1, shield: shut ? 1 : 0, engrave: 1, core: p === 'open' ? 1.5 : 1, gather: 0, lock: shut ? 1 : 0, scan: -1, shock: 0, warp: 0, rise: 0, frost: 0, flash: 0, zoom: 0, beam: p === 'open' ? 0.12 : 0, lift: shut ? 1 : 0, turn: 0 })
    this.draw(0)
  }

  private run(len: number, step: (t: number) => void, beats: { at: number; run: () => void }[], pose: Pose): Promise<void> {
    // Asked for less motion: the same steps, sooner, without the flying about.
    const rate = this.reduced ? 3 : 1
    return new Promise((resolve) => {
      this.move = {
        from: this.clock,
        len: len / rate,
        step: (t) => step(t * rate),
        beats: beats.map((b) => ({ ...b, at: b.at / rate })),
        done: () => {
          this.move = null
          this.setPose(pose)
          resolve()
        },
      }
    })
  }

  /** Loading to sealed. `onBeat` fires as each step begins. */
  seal(onBeat: (b: SealBeat) => void): Promise<void> {
    const s = this.s
    const off = this.design!.sendoff
    const fx = this.reduced ? 0 : 1
    return this.run(
      11.2,
      (t) => {
        s.gather = ease(t, 0, 1.6)
        // One full turn while it closes, ending with the engraving to the front.
        s.turn = fx * ease(t, 0, 4.5) * Math.PI * 2
        s.core = 1 + ease(t, 0, 1.8) * 1.4 - ease(t, 3.2, 4.6) * 1.2
        s.hatch = 1 - ease(t, 1.7, 2.7)
        s.shield = ease(t, 3, 4.4)
        s.scan = t > 4.6 && t < 6.5 ? ((t - 4.6) / 1.9) * 2 - 1 : -1
        s.engrave = 1 - ease(t, 2.8, 3.4) + ease(t, 4.9, 6.2)
        s.lock = ease(t, 6.6, 7.1)
        s.shock = t > 7.05 ? clamp((t - 7.05) / 1.3) : 0
        s.flash = fx * Math.max(0, 1 - Math.abs(t - 7.15) / 0.35) * 0.25
        const go = ease(t, 7.9, 9) * (1 - ease(t, 9.7, 11.1)) * fx
        s.warp = off === 'warp' ? go : off === 'launch' ? go * 0.12 : 0
        s.zoom = off === 'warp' ? go * 0.55 : ease(t, 4.4, 6) * (1 - ease(t, 9.7, 11.1)) * 0.15
        s.frost = off === 'cryo' ? ease(t, 7.5, 9) * (1 - ease(t, 10.2, 11.2)) : 0
        // Up and out of sight, then down into its place from above.
        s.rise = off === 'launch' && fx ? (t < 9.5 ? Math.pow(clamp((t - 7.8) / 1.6), 3) * 9 : (1 - ease(t, 9.5, 11.1)) * 6) : 0
        s.beam = off === 'launch' ? go : 0
        s.lift = ease(t, 9.7, 11.2)
      },
      [
        { at: 0, run: () => (onBeat('gather'), capsuleSound.hum(1.8)) },
        { at: 1.7, run: () => (onBeat('hatch'), capsuleSound.hiss(1)) },
        { at: 2.65, run: () => capsuleSound.clamp() },
        { at: 3, run: () => (onBeat('shield'), capsuleSound.hum(1.4)) },
        { at: 4.35, run: () => capsuleSound.clamp() },
        { at: 4.7, run: () => (onBeat('engrave'), capsuleSound.scan()) },
        { at: 6.7, run: () => onBeat('lock') },
        { at: 7, run: () => (capsuleSound.clamp(), capsuleSound.lock()) },
        { at: 7.9, run: () => (onBeat('send'), off === 'cryo' ? capsuleSound.hiss(2.2) : capsuleSound.warp()) },
      ],
      'sealed'
    )
  }

  /** Sealed to standing open. */
  open(onBeat: (b: OpenBeat) => void): Promise<void> {
    const s = this.s
    const fx = this.reduced ? 0 : 1
    return this.run(
      7.4,
      (t) => {
        s.lift = 1 - ease(t, 0, 1.6)
        s.core = 0.4 + ease(t, 0, 1.6) * 0.9 + ease(t, 4.4, 5.6) * 1.8 - ease(t, 6, 7.4) * 1.6
        s.scan = t < 1.5 ? 1 - (t / 1.5) * 2 : -1
        s.lock = 1 - ease(t, 1.6, 2.3)
        s.shield = 1 - ease(t, 2.6, 4.1)
        s.engrave = 1
        s.hatch = ease(t, 4.3, 5.5)
        s.shock = t > 5 ? clamp((t - 5) / 1.4) : 0
        s.flash = fx * Math.max(0, 1 - Math.abs(t - 5.4) / 0.7) * 0.2
        s.beam = ease(t, 4.5, 5.6) - ease(t, 6.2, 7.4) * 0.88
        s.zoom = (ease(t, 1, 4.6) - ease(t, 5.6, 7.4)) * 0.28 * fx
      },
      [
        { at: 0, run: () => (onBeat('wake'), capsuleSound.scan()) },
        { at: 1.6, run: () => (onBeat('unlock'), capsuleSound.clamp()) },
        { at: 2.6, run: () => (onBeat('shield'), capsuleSound.hum(1.6)) },
        { at: 4.3, run: () => (onBeat('bloom'), capsuleSound.hiss(1.6), capsuleSound.bloom()) },
      ],
      'open'
    )
  }

  /** Jumps to the end of whatever is playing. */
  skip() {
    if (!this.move) return
    this.move.beats = []
    this.move.from = -1e6
  }

  private warm = false
  /** Prepares the shaders off to the side, so the page never stalls; resolves when there is something to see. */
  async prepare(): Promise<void> {
    this.renderer.setRenderTarget(this.composer.renderTarget1)
    const ready = this.renderer.compileAsync(this.scene, this.camera)
    this.renderer.setRenderTarget(null)
    await ready.catch(() => {})
    this.warm = true
    this.draw(0)
  }

  setActive(on: boolean) {
    if (on === this.active) return
    this.active = on
    cancelAnimationFrame(this.raf)
    if (!on) return
    this.last = performance.now()
    const tick = (now: number) => {
      this.raf = requestAnimationFrame(tick)
      const dt = Math.min(0.1, (now - this.last) / 1000)
      this.last = now
      this.pace(dt)
      this.draw(dt)
    }
    this.raf = requestAnimationFrame(tick)
  }

  private slow = 0
  private quality = 1
  /** On a machine that can't keep up, draws fewer pixels rather than fewer frames. */
  private pace(dt: number) {
    this.slow = Math.max(0, this.slow + (dt > 0.034 ? 1 : -0.5))
    if (this.slow < 20 || this.quality <= 0.35) return
    this.slow = 0
    this.quality *= 0.75
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75) * this.quality)
    this.composer.setPixelRatio(this.renderer.getPixelRatio())
    if (this.quality < 0.6) this.bloom.enabled = false
  }

  private draw(dt: number) {
    if (!this.design || (!this.warm && !this.move)) return
    this.clock += dt
    const { s, clock } = this
    const mv = this.move
    if (mv) {
      const t = clock - mv.from
      while (mv.beats.length && mv.beats[0].at <= t) mv.beats.shift()!.run()
      mv.step(Math.min(t, mv.len))
      if (t >= mv.len) {
        mv.done()
        return
      }
    }
    const sh = SHAPES[this.design.shape]

    // Faces the viewer with a slow sway; a drag throws it, and it settles on its nearest front.
    this.spinV *= Math.pow(0.12, dt)
    const still = this.reduced ? 0 : 1
    this.spin += dt * this.spinV
    if (!this.held && Math.abs(this.spinV) < 0.6) {
      const front = FRONT + Math.round((this.spin - FRONT) / Math.PI) * Math.PI
      this.spin += (front - this.spin) * (1 - Math.exp(-dt * 1.8))
    }
    this.hull.rotation.y = this.spin + s.turn + Math.sin(clock * 0.45) * 0.14 * still
    this.rig.position.y = Math.sin(clock * 0.8) * 0.05 * still + s.rise

    this.top.position.y = s.hatch * 0.72
    // Faceted caps turn by exactly one face, so raised edges still line up.
    this.top.rotation.y = s.hatch * (sh.sides < 12 ? (Math.PI * 2) / sh.sides : 0.9)
    this.rig.updateMatrixWorld()
    const gap = (1 - s.shield) * sh.half * 1.02 + 0.011
    this.planes[0].set(new THREE.Vector3(0, 1, 0), -gap).applyMatrix4(this.hull.matrixWorld)
    this.planes[1].set(new THREE.Vector3(0, -1, 0), -gap).applyMatrix4(this.hull.matrixWorld)
    if (this.shield) this.shield.visible = s.shield > 0.01

    this.rings.forEach((r, i) => {
      r.scale.setScalar(1 + (1 - s.lock) * 0.75)
      r.scale.y = 1
      r.position.y = [-0.42, 0, 0.42][i] * sh.half * 1.35 + (1 - s.lock) * [-0.5, 0, 0.5][i]
      r.rotation.y = (1 - s.lock) * (i % 2 ? -1 : 1) * clock * 1.4
      r.visible = s.lock > 0.001
    })

    for (const u of this.coreMats) {
      u.time.value = clock * (1 + s.gather)
      u.power.value = s.core
      if (u.gather) u.gather.value = s.gather * 0.8
    }
    this.gyro.forEach((g, i) => g.rotation.set(clock * (0.7 + i * 0.35), clock * (0.9 - i * 0.3), i))
    this.coreGroup.visible = s.shield < 0.995
    this.light.intensity = (3 + s.core * 4) * (1 - s.shield * 0.8)
    this.glassMat.opacity = 0.16 + s.frost * 0.5
    this.metal.emissive.set('#bfe6ff').multiplyScalar(s.frost * 0.45)
    if (this.shield) (this.shield.material as THREE.MeshPhysicalMaterial).emissive.copy(this.metal.emissive)
    if (this.plateMat.map) this.plateMat.color.setScalar(s.engrave)

    const set = (m: THREE.Mesh, o: number) => {
      ;(m.material as THREE.MeshBasicMaterial).opacity = o
      m.visible = o > 0.004
    }
    this.scanner.position.y = s.scan * (sh.half + 0.5)
    this.scanner.scale.setScalar(sh.radius)
    set(this.scanner, s.scan > -1 ? 0.95 * (1 - Math.abs(s.scan) ** 6) : 0)
    this.shock.scale.setScalar(0.75 + s.shock * 1.6)
    set(this.shock, s.shock > 0 ? (1 - s.shock) * 0.8 : 0)
    set(this.beam, s.beam * 0.16)

    // Evenly spaced on one ring; when something joins or leaves, the rest close ranks.
    this.round += dt * 0.25 * still
    const ring = sh.radius + 0.55
    this.orbit.scale.set(ring * (1 - s.gather), ring * (1 - s.gather), 1)
    set(this.orbit, this.items.length && s.shield < 0.5 ? 0.35 * (1 - s.gather) : 0)
    this.items.forEach((it, i) => {
      const slot = (i / this.items.length) * Math.PI * 2
      it.a = Number.isNaN(it.a) ? slot : it.a + (slot - it.a) * (1 - Math.exp(-dt * 3))
      const age = clock - it.born
      const fly = 1 - ease(age, 0, 1.3)
      const a = it.a + this.round
      const r = (ring + fly * 4) * (1 - s.gather)
      it.mesh.position.set(Math.cos(a) * r, fly * 2 * (1 - s.gather), Math.sin(a) * r)
      it.mesh.rotation.set(0, clock * 0.8, 0)
      it.mesh.visible = s.gather < 0.98 && s.shield < 0.5
    })

    // Dust drifting up; it falls inwards while the capsule freezes.
    const mp = this.motes.geometry.attributes.position as THREE.BufferAttribute
    this.moteData.forEach((m, i) => {
      m.y = (m.y + dt * m.v * (0.06 + s.beam * 0.5) * still) % 1
      const r = m.r * (1 - s.frost * 0.4)
      mp.setXYZ(i, Math.cos(m.a + clock * 0.06) * r, m.y * 4.4 - 2.1, Math.sin(m.a + clock * 0.06) * r)
    })
    mp.needsUpdate = true
    const mm = this.motes.material as THREE.PointsMaterial
    mm.size = 0.026 + s.frost * 0.035

    const sp = this.stars.geometry.attributes.position as THREE.BufferAttribute
    const arr = sp.array as Float32Array
    const go = dt * (0.25 * still + s.warp * 62)
    for (let i = 0; i < arr.length; i += 6) {
      arr[i + 2] += go
      if (arr[i + 2] > 8) arr[i + 2] -= 58
      arr[i + 5] = arr[i + 2] + 0.05 + s.warp * 5
    }
    sp.needsUpdate = true

    this.pad.rotation.y = clock * 0.05 * still
    // Narrow stages step back so the whole capsule and its pad still fit.
    const far = Math.max(1, 1.08 / this.camera.aspect) * 8.6
    this.camera.position.set(0, 0.75 - s.lift * 0.3, far * (1 - s.zoom * 0.45))
    this.camera.lookAt(0, -0.12 + s.hatch * 0.3, 0)
    this.camera.fov = 34 + s.warp * 22
    this.camera.updateProjectionMatrix()
    this.bloom.strength = 0.36 + s.flash * 1.6
    this.renderer.toneMappingExposure = 1 + s.flash * 1.2
    this.composer.render()
  }

  dispose() {
    this.setActive(false)
    this.ro.disconnect()
    this.clearHull()
    this.scene.traverse((o) => {
      const m = o as THREE.Mesh
      m.geometry?.dispose()
      ;(m.material as THREE.Material | undefined)?.dispose?.()
    })
    this.plateMat.map?.dispose()
    for (const m of [this.metal, this.glassMat, this.glowMat, this.plateMat]) m.dispose()
    this.env.dispose()
    this.composer.dispose()
    this.renderer.dispose()
    this.renderer.forceContextLoss()
    this.renderer.domElement.remove()
  }
}
