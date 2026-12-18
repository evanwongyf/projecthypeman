import * as THREE from 'three'
import { AREAS, LINES, POINTS } from './sheet'
import { E0, E1, LEVELS, N0, N1, U, contour, height } from './terrain'

// A small 3D studio for the sheet: the same height field the paper map is drawn from,
// lifted into a mesh, with the printed sheet itself drawn to a canvas and draped over it.
// The point of the thing is the sequence — grid, heights, contours, surface, drape, light —
// because that sequence is exactly the reasoning a reader does on flat paper.

export type Stage =
  | 'grid'
  | 'spots'
  | 'contours'
  | 'wire'
  | 'surface'
  | 'drape'
  | 'shade'

export const STAGES: { id: Stage; label: string; says: string }[] = [
  {
    id: 'grid',
    label: 'The grid',
    says: 'Flat, square, and carrying no information about the ground at all. The grid is a filing system for positions, not a description of terrain — which is why a grid reference tells a listener where you are and nothing whatever about what you can see.',
  },
  {
    id: 'spots',
    label: 'Spot heights',
    says: 'Surveyed points, each a single number. This is all the height data a sheet actually guarantees: the trig pillars, the spot heights and the bench marks. Everything else on the sheet is interpolated from these and from the photographs the survey was drawn off.',
  },
  {
    id: 'contours',
    label: 'Contours',
    says: 'Join the points of equal height and the numbers become lines. Each ring is a level slice through the ground, twenty metres apart on this sheet, and every index contour is labelled so you can count without guessing which way is up.',
  },
  {
    id: 'wire',
    label: 'Interpolate between them',
    says: 'The contours are a staircase; the ground is not. Filling between the rings is an assumption — that the slope runs evenly from one contour to the next — and it is wrong in exactly the places that matter, where a small cliff or a ditch sits between two contours and never gets drawn.',
  },
  {
    id: 'surface',
    label: 'The surface',
    says: 'Tinted by height alone, the way a layered relief map is. Compare it with the contour stage: the same information, read in one glance instead of counted. This is what your eye is supposed to build while looking at the flat sheet.',
  },
  {
    id: 'drape',
    label: 'Drape the sheet',
    says: 'The printed map, laid over the surface it describes. Roads climb, the river runs downhill, the forest wraps the spur. Nothing has been added — this is only the flat sheet with its third dimension put back.',
  },
  {
    id: 'shade',
    label: 'Light it',
    says: 'Hillshade from a low sun. Dead ground appears as shadow, and the slopes facing you are the ones that would be lit at that hour. Move the sun and watch which valleys go dark: that is the same calculation you do when you choose a route that stays off a skyline.',
  },
]

const KM = (E1 - E0) // sheet width in kilometres, equal to its height here
const RES = 160 // grid of samples across the sheet

/** Hypsometric tint: the convention of a layered relief map, sea through to bare summit. */
function tint(h: number): [number, number, number] {
  const stops: [number, number, number, number][] = [
    [-20, 0.18, 0.38, 0.58],
    [0, 0.30, 0.52, 0.68],
    [1, 0.84, 0.86, 0.72],
    [40, 0.69, 0.78, 0.55],
    [80, 0.80, 0.78, 0.52],
    [120, 0.78, 0.66, 0.44],
    [160, 0.70, 0.55, 0.40],
    [185, 0.84, 0.80, 0.76],
  ]
  for (let i = 0; i < stops.length - 1; i++) {
    const a = stops[i]
    const b = stops[i + 1]
    if (h <= b[0]) {
      const t = Math.max(0, Math.min(1, (h - a[0]) / (b[0] - a[0])))
      return [a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t, a[3] + (b[3] - a[3]) * t]
    }
  }
  const z = stops[stops.length - 1]
  return [z[1], z[2], z[3]]
}

/**
 * The sheet itself, drawn to a canvas at `size` pixels square so it can be used as a
 * texture. Deliberately the same drawing order as the paper: water and vegetation washes,
 * then contours, then the communications, then the point symbols.
 */
export function sheetTexture(size = 2048): HTMLCanvasElement {
  const c = document.createElement('canvas')
  c.width = c.height = size
  const g = c.getContext('2d')!
  const S = size / KM // pixels per kilometre
  const px = (e: number) => (e - E0) * S
  const py = (n: number) => (N1 - n) * S
  const poly = (pts: [number, number][]) => {
    g.beginPath()
    pts.forEach(([e, n], i) => (i ? g.lineTo(px(e), py(n)) : g.moveTo(px(e), py(n))))
    g.closePath()
  }
  const line = (pts: [number, number][]) => {
    g.beginPath()
    pts.forEach(([e, n], i) => (i ? g.lineTo(px(e), py(n)) : g.moveTo(px(e), py(n))))
  }

  // land and sea
  g.fillStyle = '#f3ece0'
  g.fillRect(0, 0, size, size)
  // the sea is wherever the field falls below zero, sampled rather than outlined
  const step = size / 220
  g.fillStyle = '#bcd7ea'
  for (let x = 0; x < size; x += step) {
    for (let y = 0; y < size; y += step) {
      const e = E0 + (x / size) * KM
      const n = N1 - (y / size) * KM
      if (height(e, n) < 0) g.fillRect(x, y, step + 1, step + 1)
    }
  }

  // vegetation and area washes
  const AREA_FILL: Record<string, string> = {
    'built-up': '#d8ccbc',
    'primary-forest': '#bcd9b8',
    'secondary-forest': '#cfe3c6',
    mangrove: '#a9ccb9',
    scrub: '#dce6cd',
    grassfield: '#e3e8cf',
    rubber: '#d2e0c4',
    'oil-palm': '#d2e0c4',
    reservoir: '#a9c9e2',
    'swamp-fresh': '#c3dbdd',
    cemetery: '#e6e0d2',
    sand: '#eee2c4',
  }
  for (const a of AREAS) {
    g.fillStyle = AREA_FILL[a.symbol] ?? '#e2dccd'
    poly(a.pts)
    g.fill()
    if (a.symbol === 'reservoir' || a.symbol === 'swamp-fresh') {
      g.strokeStyle = '#2f6fb5'
      g.lineWidth = S * 0.006
      g.stroke()
    }
  }

  // contours
  for (const lv of LEVELS) {
    const index = lv % 100 === 0
    g.strokeStyle = index ? '#8a5a22' : '#a9794a'
    g.lineWidth = S * (index ? 0.014 : 0.008)
    g.beginPath()
    for (const [x1, y1, x2, y2] of contour(lv, 200)) {
      g.moveTo((x1 / U) * S, (y1 / U) * S)
      g.lineTo((x2 / U) * S, (y2 / U) * S)
    }
    g.stroke()
  }

  // water lines
  for (const l of LINES) {
    if (l.symbol === 'river' || l.symbol === 'canal' || l.symbol === 'stream') {
      g.strokeStyle = '#2f6fb5'
      g.lineWidth = S * (l.symbol === 'stream' ? 0.007 : 0.014)
      line(l.pts)
      g.stroke()
    }
  }

  // communications
  const ROAD: Record<string, [string, number, string]> = {
    expressway: ['#c0392b', 0.022, '#7d2a1f'],
    'main-road': ['#d98b3a', 0.018, '#8a5a22'],
    'secondary-1': ['#e8cf9a', 0.009, '#8a5a22'],
    'secondary-2': ['#efe0bb', 0.007, '#8a5a22'],
    track: ['#8a5a22', 0.005, ''],
    footpath: ['#5a4a38', 0.0035, ''],
  }
  for (const l of LINES) {
    const r = ROAD[l.symbol]
    if (!r) continue
    const [fill, w, casing] = r
    if (casing) {
      g.strokeStyle = casing
      g.lineWidth = S * (w + 0.004)
      g.lineJoin = 'round'
      line(l.pts)
      g.stroke()
    }
    g.strokeStyle = fill
    g.lineWidth = S * w
    if (l.symbol === 'track') g.setLineDash([S * 0.03, S * 0.016])
    if (l.symbol === 'footpath') g.setLineDash([S * 0.014, S * 0.014])
    line(l.pts)
    g.stroke()
    g.setLineDash([])
  }
  // railway: black with ties
  for (const l of LINES) {
    if (l.symbol !== 'railway') continue
    g.strokeStyle = '#1d1d1b'
    g.lineWidth = S * 0.008
    line(l.pts)
    g.stroke()
    g.strokeStyle = '#f3ece0'
    g.lineWidth = S * 0.004
    g.setLineDash([S * 0.012, S * 0.012])
    line(l.pts)
    g.stroke()
    g.setLineDash([])
  }

  // grid
  g.strokeStyle = 'rgba(47,111,181,0.55)'
  g.lineWidth = S * 0.006
  for (let e = Math.ceil(E0); e <= E1; e++) {
    g.beginPath()
    g.moveTo(px(e), 0)
    g.lineTo(px(e), size)
    g.stroke()
  }
  for (let n = Math.ceil(N0); n <= N1; n++) {
    g.beginPath()
    g.moveTo(0, py(n))
    g.lineTo(size, py(n))
    g.stroke()
  }

  // point symbols, small and schematic
  g.fillStyle = '#1d1d1b'
  g.strokeStyle = '#1d1d1b'
  for (const p of POINTS) {
    const x = px(p.at[0])
    const y = py(p.at[1])
    const r = S * 0.012
    g.lineWidth = S * 0.004
    if (p.symbol === 'trig') {
      g.beginPath()
      g.moveTo(x, y - r * 1.4)
      g.lineTo(x + r * 1.2, y + r)
      g.lineTo(x - r * 1.2, y + r)
      g.closePath()
      g.stroke()
      g.beginPath()
      g.arc(x, y + r * 0.2, r * 0.3, 0, Math.PI * 2)
      g.fill()
    } else if (p.symbol === 'spot-height' || p.symbol === 'bench-mark') {
      g.beginPath()
      g.arc(x, y, r * 0.3, 0, Math.PI * 2)
      g.fill()
    } else {
      g.beginPath()
      g.rect(x - r * 0.6, y - r * 0.6, r * 1.2, r * 1.2)
      g.stroke()
    }
  }

  // height figures on the surveyed points
  g.fillStyle = '#5a4a38'
  g.font = `${S * 0.05}px ui-monospace, monospace`
  for (const p of POINTS) {
    if (p.h == null) continue
    g.fillText(String(p.h), px(p.at[0]) + S * 0.022, py(p.at[1]) - S * 0.016)
  }

  return c
}

export type Opts = { exaggerate: number; sun: number; stage: Stage }

export class Relief3D {
  readonly renderer: THREE.WebGLRenderer
  readonly scene = new THREE.Scene()
  readonly camera = new THREE.PerspectiveCamera(38, 1, 0.05, 120)
  private surface: THREE.Mesh
  private wire: THREE.LineSegments
  private gridPlane: THREE.Group
  private spots: THREE.Group
  private rings: THREE.Group
  private sun = new THREE.DirectionalLight(0xffffff, 1.5)
  private ambient = new THREE.AmbientLight(0xffffff, 0.55)
  private geom: THREE.PlaneGeometry
  private flatZ: Float32Array
  private tex: THREE.CanvasTexture
  private tintAttr: THREE.BufferAttribute
  az = 36
  el = 34
  dist = 12
  private opts: Opts = { exaggerate: 8, sun: 300, stage: 'grid' }

  constructor(canvas: HTMLCanvasElement) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true })
    this.renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1))
    this.scene.background = new THREE.Color('#e9e3d7')

    // the surface, a plane subdivided across the sheet and displaced by the height field
    this.geom = new THREE.PlaneGeometry(KM, KM, RES, RES)
    this.geom.rotateX(-Math.PI / 2)
    const pos = this.geom.attributes.position as THREE.BufferAttribute
    this.flatZ = new Float32Array(pos.count)
    const tints = new Float32Array(pos.count * 3)
    for (let i = 0; i < pos.count; i++) {
      const e = E0 + pos.getX(i) + KM / 2
      const n = N0 + pos.getZ(i) + KM / 2
      // plane z runs north-to-south after the rotation, so flip it back
      const nn = N1 - (pos.getZ(i) + KM / 2)
      const h = height(e, nn)
      this.flatZ[i] = h / 1000
      const [r, g2, b] = tint(h)
      tints[i * 3] = r
      tints[i * 3 + 1] = g2
      tints[i * 3 + 2] = b
      void n
    }
    this.tintAttr = new THREE.BufferAttribute(tints, 3)
    this.geom.setAttribute('color', this.tintAttr)

    this.tex = new THREE.CanvasTexture(sheetTexture())
    this.tex.colorSpace = THREE.SRGBColorSpace
    this.tex.anisotropy = 8

    this.surface = new THREE.Mesh(
      this.geom,
      new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, metalness: 0, flatShading: false }),
    )
    this.surface.castShadow = false
    this.scene.add(this.surface)

    this.wire = new THREE.LineSegments(
      new THREE.WireframeGeometry(new THREE.PlaneGeometry(KM, KM, 40, 40).rotateX(-Math.PI / 2)),
      new THREE.LineBasicMaterial({ color: 0x6b5a46, transparent: true, opacity: 0.5 }),
    )
    this.scene.add(this.wire)

    this.gridPlane = new THREE.Group()
    const gridMat = new THREE.LineBasicMaterial({ color: 0x2f6fb5, transparent: true, opacity: 0.7 })
    for (let k = 0; k <= KM; k++) {
      const a = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(-KM / 2 + k, 0, -KM / 2),
        new THREE.Vector3(-KM / 2 + k, 0, KM / 2),
      ])
      const b = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(-KM / 2, 0, -KM / 2 + k),
        new THREE.Vector3(KM / 2, 0, -KM / 2 + k),
      ])
      this.gridPlane.add(new THREE.Line(a, gridMat), new THREE.Line(b, gridMat))
    }
    this.scene.add(this.gridPlane)

    this.spots = new THREE.Group()
    this.scene.add(this.spots)
    this.rings = new THREE.Group()
    this.scene.add(this.rings)
    this.buildSpots()
    this.buildRings()

    this.sun.position.set(6, 9, 6)
    this.scene.add(this.sun, this.ambient)
    this.setStage('grid')
  }

  private wx(e: number) {
    return e - E0 - KM / 2
  }
  private wz(n: number) {
    return N1 - n - KM / 2
  }

  private buildSpots() {
    const mat = new THREE.MeshStandardMaterial({ color: 0x8a5a22, roughness: 0.8 })
    const dot = new THREE.MeshStandardMaterial({ color: 0x1d1d1b, roughness: 0.6 })
    for (const p of POINTS) {
      if (p.h == null) continue
      const h = p.h / 1000
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1, 8), mat)
      post.userData.h = h
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.045, 12, 10), dot)
      head.userData.h = h
      post.position.set(this.wx(p.at[0]), 0, this.wz(p.at[1]))
      head.position.set(this.wx(p.at[0]), 0, this.wz(p.at[1]))
      this.spots.add(post, head)
    }
  }

  private buildRings() {
    for (const lv of LEVELS) {
      const pts: THREE.Vector3[] = []
      for (const [x1, y1, x2, y2] of contour(lv, 170)) {
        pts.push(new THREE.Vector3(x1 / U - KM / 2, 0, y1 / U - KM / 2))
        pts.push(new THREE.Vector3(x2 / U - KM / 2, 0, y2 / U - KM / 2))
      }
      if (!pts.length) continue
      const g = new THREE.BufferGeometry().setFromPoints(pts)
      const seg = new THREE.LineSegments(
        g,
        new THREE.LineBasicMaterial({ color: lv % 100 === 0 ? 0x8a5a22 : 0xa9794a, linewidth: 1 }),
      )
      seg.userData.h = lv / 1000
      this.rings.add(seg)
    }
  }

  setStage(stage: Stage) {
    this.opts.stage = stage
    const i = STAGES.findIndex((s) => s.id === stage)
    this.gridPlane.visible = i === 0
    this.spots.visible = i >= 1 && i <= 2
    this.rings.visible = i >= 2 && i <= 3
    this.wire.visible = i === 3
    this.surface.visible = i >= 4
    const mat = this.surface.material as THREE.MeshStandardMaterial
    if (stage === 'drape' || stage === 'shade') {
      mat.map = this.tex
      mat.vertexColors = false
      mat.color.set(0xffffff)
    } else {
      mat.map = null
      mat.vertexColors = true
      mat.color.set(0xffffff)
    }
    this.ambient.intensity = stage === 'shade' ? 0.28 : 0.6
    this.sun.intensity = stage === 'shade' ? 2.1 : 1.1
    mat.needsUpdate = true
    this.apply()
  }

  setExaggeration(k: number) {
    this.opts.exaggerate = k
    this.apply()
  }

  setSun(deg: number) {
    this.opts.sun = deg
    this.apply()
  }

  /** Push the current vertical exaggeration into every object that carries a height. */
  private apply() {
    const k = this.opts.exaggerate
    const pos = this.geom.attributes.position as THREE.BufferAttribute
    for (let i = 0; i < pos.count; i++) pos.setY(i, this.flatZ[i] * k)
    pos.needsUpdate = true
    this.geom.computeVertexNormals()

    this.spots.children.forEach((o) => {
      const h = (o.userData.h as number) * k
      if ((o as THREE.Mesh).geometry instanceof THREE.CylinderGeometry) {
        o.scale.y = Math.max(0.001, h)
        o.position.y = h / 2
      } else {
        o.position.y = h
      }
    })
    this.rings.children.forEach((o) => {
      o.position.y = (o.userData.h as number) * k + 0.004
    })

    const a = (this.opts.sun * Math.PI) / 180
    const el = this.opts.stage === 'shade' ? 0.28 : 0.75
    this.sun.position.set(Math.cos(a) * 12, 12 * el + 1.5, Math.sin(a) * 12)
  }

  orbit(dx: number, dy: number) {
    this.az = (this.az + dx * 0.4) % 360
    this.el = Math.max(6, Math.min(82, this.el - dy * 0.3))
  }

  zoom(f: number) {
    this.dist = Math.max(7, Math.min(32, this.dist * f))
  }

  render(w: number, h: number) {
    this.renderer.setSize(w, h, false)
    this.camera.aspect = w / h
    const a = (this.az * Math.PI) / 180
    const e = (this.el * Math.PI) / 180
    this.camera.position.set(Math.cos(a) * Math.cos(e) * this.dist, Math.sin(e) * this.dist, Math.sin(a) * Math.cos(e) * this.dist)
    this.camera.lookAt(0, this.opts.exaggerate * 0.08, 0)
    this.camera.updateProjectionMatrix()
    this.renderer.render(this.scene, this.camera)
  }

  dispose() {
    this.geom.dispose()
    this.tex.dispose()
    this.renderer.dispose()
  }
}
