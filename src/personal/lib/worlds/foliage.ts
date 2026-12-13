import * as THREE from 'three'
import { cullInstances } from './cull'
import { pbr } from './assets'
import { rng } from './util'
import { windDepth, windify } from './wind'

/**
 * Trees, grown in code.
 *
 * A scanned tree is hundreds of megabytes; a convincing one can be grown in a
 * few milliseconds. Each species here is a recursive branching rule — how many
 * limbs leave the trunk and at what angle, how they taper, how gravity bends
 * them down and light pulls them up — producing a woody skeleton of tapered
 * tubes wrapped in real bark, and clusters of leaf cards at the twigs painted
 * in the browser.
 *
 * Every vertex carries how free it is to move and a phase, inherited down the
 * branches, so in a gust the trunk leans a little, the limbs swing, the twigs
 * whip and the leaves shiver — the hierarchy of motion that a single sway
 * cannot fake. Leaves let light through: looking towards the sun, a canopy
 * glows yellow-green the way real leaves do. Leaf cards are shaded darker
 * towards the inside of the crown, which is most of what makes a crown look
 * like a volume rather than a cloud of stickers.
 */

type V3 = THREE.Vector3
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z)
const UP = V(0, 1, 0)

class Builder {
  pos: number[] = []
  nrm: number[] = []
  uv: number[] = []
  wind: number[] = []
  col: number[] = []
  idx: number[] = []
  get count() {
    return this.pos.length / 3
  }
  vert(p: V3, n: V3, u: number, v: number, w: number, ph: number, shade = 1) {
    this.pos.push(p.x, p.y, p.z)
    this.nrm.push(n.x, n.y, n.z)
    this.uv.push(u, v)
    this.wind.push(w, ph)
    this.col.push(shade, shade, shade)
  }
  geometry(colors = false) {
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3))
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.nrm, 3))
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2))
    g.setAttribute('aWind', new THREE.Float32BufferAttribute(this.wind, 2))
    if (colors) g.setAttribute('color', new THREE.Float32BufferAttribute(this.col, 3))
    g.setIndex(this.idx)
    g.computeBoundingSphere()
    g.computeBoundingBox()
    return g
  }
}

/** A tapered tube along a polyline, with frames carried smoothly round its bends. */
function tube(b: Builder, pts: V3[], radii: number[], w: number[], ph: number[], sides: number, vScale = 1) {
  const base = b.count
  let t = pts[1].clone().sub(pts[0]).normalize()
  let n = Math.abs(t.y) < 0.95 ? V(0, 1, 0).cross(t).normalize() : V(1, 0, 0).cross(t).normalize()
  let len = 0
  const q = new THREE.Quaternion()
  for (let i = 0; i < pts.length; i++) {
    if (i > 0) {
      const nt = pts[Math.min(i + 1, pts.length - 1)].clone().sub(pts[i - 1]).normalize()
      q.setFromUnitVectors(t, nt)
      n.applyQuaternion(q)
      t = nt
      len += pts[i].distanceTo(pts[i - 1])
    }
    const bi = t.clone().cross(n).normalize()
    for (let s = 0; s <= sides; s++) {
      const a = (s / sides) * Math.PI * 2
      const dir = n.clone().multiplyScalar(Math.cos(a)).addScaledVector(bi, Math.sin(a))
      b.vert(pts[i].clone().addScaledVector(dir, radii[i]), dir, s / sides, (len / (radii[0] * Math.PI * 2 + 0.3)) * vScale, w[i], ph[i])
    }
  }
  const ring = sides + 1
  for (let i = 0; i < pts.length - 1; i++) {
    for (let s = 0; s < sides; s++) {
      const a = base + i * ring + s
      const c = a + ring
      b.idx.push(a, c, a + 1, a + 1, c, c + 1)
    }
  }
}

/** A leaf card standing out from `at` along `up`, `w` wide. */
function card(
  b: Builder,
  at: V3,
  up: V3,
  side: V3,
  w: number,
  h: number,
  normal: V3,
  wt: number,
  ph: number,
  shade: number,
  uvr: [number, number, number, number] = [0, 0, 1, 1],
) {
  const i = b.count
  const hw = side.clone().multiplyScalar(w / 2)
  const top = at.clone().addScaledVector(up, h)
  const [u0, v0, u1, v1] = uvr
  // The base of the card moves less than its tip.
  b.vert(at.clone().sub(hw), normal, u0, v0, wt, ph, shade)
  b.vert(at.clone().add(hw), normal, u1, v0, wt, ph, shade)
  b.vert(top.clone().add(hw), normal, u1, v1, wt + 0.12, ph, shade)
  b.vert(top.clone().sub(hw), normal, u0, v1, wt + 0.12, ph, shade)
  b.idx.push(i, i + 1, i + 2, i, i + 2, i + 3)
}

const randUnit = (r: () => number) => V(r() * 2 - 1, r() * 2 - 1, r() * 2 - 1).normalize()

// ---------------------------------------------------------------------------
// Leaf textures, painted
// ---------------------------------------------------------------------------

export type LeafKind = 'broad' | 'maple' | 'needle' | 'spray' | 'fine' | 'palm' | 'bamboo' | 'blossom'

const leafCache = new Map<string, THREE.DataTexture>()

/**
 * Paints a cluster of leaves on a canvas and turns it into a texture whose
 * transparent pixels still carry leaf colour — otherwise filtering pulls in
 * black from the empty canvas and every leaf gets a dark halo.
 */
export function leafTexture(kind: LeafKind, palette: string[], seed = 1): THREE.DataTexture {
  const key = `${kind}:${palette.join(',')}:${seed}`
  const hit = leafCache.get(key)
  if (hit) return hit
  const S = 512
  const c = document.createElement('canvas')
  c.width = c.height = S
  const g = c.getContext('2d')!
  const r = rng(seed * 977 + kind.length)
  const pick = () => palette[Math.floor(r() * palette.length)]
  const shade = (hex: string, k: number) => {
    const col = new THREE.Color(hex)
    col.offsetHSL((r() - 0.5) * 0.03, (r() - 0.5) * 0.1, k + (r() - 0.5) * 0.08)
    return `#${col.getHexString()}`
  }

  const leaf = (x: number, y: number, ang: number, len: number, wid: number, col: string, lobes = 0) => {
    g.save()
    g.translate(x, y)
    g.rotate(ang)
    g.beginPath()
    if (lobes) {
      // A palmate leaf: points round a circle, notched between.
      for (let i = 0; i <= lobes * 2; i++) {
        const a = -Math.PI / 2 + ((i / (lobes * 2)) - 0.5) * Math.PI * 1.7
        const rr = i % 2 ? len * 0.42 : len * (i === lobes ? 1 : 0.8)
        const px = Math.cos(a) * rr
        const py = Math.sin(a) * rr
        if (i === 0) g.moveTo(px, py)
        else g.lineTo(px, py)
      }
      g.lineTo(0, 0)
    } else {
      g.moveTo(0, 0)
      g.bezierCurveTo(wid, -len * 0.25, wid * 0.8, -len * 0.75, 0, -len)
      g.bezierCurveTo(-wid * 0.8, -len * 0.75, -wid, -len * 0.25, 0, 0)
    }
    // A zero-length gradient paints nothing, so palmate leaves (no width) span their length.
    const gw = Math.max(wid, len * 0.5)
    const grad = g.createLinearGradient(-gw, 0, gw, 0)
    grad.addColorStop(0, shade(col, -0.06))
    grad.addColorStop(0.5, shade(col, 0.04))
    grad.addColorStop(1, shade(col, -0.02))
    g.fillStyle = grad
    g.fill()
    g.strokeStyle = shade(col, 0.1)
    g.globalAlpha = 0.35
    g.lineWidth = Math.max(0.6, wid * 0.08)
    g.beginPath()
    g.moveTo(0, 0)
    g.lineTo(0, -len * 0.92)
    g.stroke()
    g.globalAlpha = 1
    g.restore()
  }
  const twig = (pts: [number, number][], width: number, col = '#4a3a2a') => {
    g.strokeStyle = col
    g.lineWidth = width
    g.lineCap = 'round'
    g.beginPath()
    g.moveTo(pts[0][0], pts[0][1])
    for (const [x, y] of pts.slice(1)) g.lineTo(x, y)
    g.stroke()
  }

  if (kind === 'broad' || kind === 'maple' || kind === 'blossom') {
    // A spray: a forked twig from the bottom centre, leaves along every fork.
    const forks = 7
    for (let f = 0; f < forks; f++) {
      const a = -Math.PI / 2 + (f / (forks - 1) - 0.5) * 1.9 + (r() - 0.5) * 0.2
      const L = S * (0.32 + r() * 0.16)
      const x0 = S / 2 + (r() - 0.5) * 30
      const y0 = S * 0.94 - r() * S * 0.12
      const x1 = x0 + Math.cos(a) * L
      const y1 = y0 + Math.sin(a) * L
      twig([[x0, y0], [x1, y1]], 2.4)
      const n = kind === 'maple' ? 8 : kind === 'blossom' ? 14 : 10
      for (let i = 0; i < n; i++) {
        const t = 0.25 + (i / n) * 0.8
        const px = x0 + (x1 - x0) * t
        const py = y0 + (y1 - y0) * t
        const side = i % 2 ? 1 : -1
        const la = a + Math.PI / 2 + side * (0.6 + r() * 0.5)
        if (kind === 'maple') leaf(px, py, la, 34 + r() * 18, 0, pick(), 3)
        else if (kind === 'blossom') {
          g.fillStyle = shade(pick(), 0.05)
          for (let k = 0; k < 5; k++) {
            g.beginPath()
            const ka = (k / 5) * Math.PI * 2 + r()
            g.ellipse(px + Math.cos(ka) * 7, py + Math.sin(ka) * 7, 7, 5, ka, 0, Math.PI * 2)
            g.fill()
          }
        } else leaf(px, py, la, 44 + r() * 26, 14 + r() * 7, pick())
      }
    }
  } else if (kind === 'needle' || kind === 'spray') {
    // Pine: tufts of long needles; fir/spruce: a flat frond of short ones.
    const long = kind === 'needle'
    const stems = long ? 9 : 5
    for (let s = 0; s < stems; s++) {
      const a = -Math.PI / 2 + (s / (stems - 1) - 0.5) * (long ? 1.6 : 1.2)
      const L = S * (long ? 0.38 : 0.44)
      const x0 = S / 2
      const y0 = S * 0.97
      const x1 = x0 + Math.cos(a) * L
      const y1 = y0 + Math.sin(a) * L
      twig([[x0, y0], [x1, y1]], 3, '#5a4632')
      const n = long ? 70 : 110
      for (let i = 0; i < n; i++) {
        const t = (long ? 0.45 : 0.1) + r() * (long ? 0.6 : 0.9)
        const px = x0 + (x1 - x0) * t
        const py = y0 + (y1 - y0) * t
        const na = a + (r() - 0.5) * (long ? 2.4 : 0.4) + (long ? 0 : (i % 2 ? 1 : -1) * 1.1)
        const nl = long ? 40 + r() * 40 : 14 + r() * 10
        g.strokeStyle = shade(pick(), (r() - 0.5) * 0.1)
        g.lineWidth = long ? 1.6 : 2.2
        g.beginPath()
        g.moveTo(px, py)
        g.lineTo(px + Math.cos(na) * nl, py + Math.sin(na) * nl)
        g.stroke()
      }
    }
  } else if (kind === 'fine') {
    // Rain tree: feather-compound leaves, rows of tiny leaflets.
    for (let f = 0; f < 9; f++) {
      const a = -Math.PI / 2 + (f / 8 - 0.5) * 2.2
      const L = S * (0.3 + r() * 0.15)
      const x0 = S / 2
      const y0 = S * 0.92
      const x1 = x0 + Math.cos(a) * L
      const y1 = y0 + Math.sin(a) * L
      twig([[x0, y0], [x1, y1]], 1.6, '#5d5a38')
      for (let i = 0; i < 18; i++) {
        const t = 0.15 + (i / 18) * 0.85
        const px = x0 + (x1 - x0) * t
        const py = y0 + (y1 - y0) * t
        leaf(px, py, a + Math.PI / 2 + 0.9, 15 + r() * 6, 6, pick())
        leaf(px, py, a + Math.PI / 2 - 0.9 + Math.PI, 15 + r() * 6, 6, pick())
      }
    }
  } else if (kind === 'palm') {
    // One frond along the card: a midrib up the middle, leaflets angled off both sides.
    twig([[S / 2, S], [S / 2, 0]], 7, '#7a7a3a')
    for (let i = 0; i < 46; i++) {
      const y = S - (i / 46) * S
      const len = S * 0.48 * Math.sin(Math.min(1, (i + 3) / 40) * Math.PI * 0.95) + 10
      for (const side of [-1, 1]) {
        const a = -Math.PI / 2 + side * (1.05 + r() * 0.12)
        g.strokeStyle = shade(pick(), (r() - 0.5) * 0.08)
        g.lineWidth = 9 - (i / 46) * 4
        g.lineCap = 'round'
        g.beginPath()
        g.moveTo(S / 2, y)
        g.quadraticCurveTo(S / 2 + Math.cos(a) * len * 0.6, y + Math.sin(a) * len * 0.5, S / 2 + Math.cos(a) * len, y + Math.sin(a) * len * 0.62 + len * 0.18)
        g.stroke()
      }
    }
  } else if (kind === 'bamboo') {
    for (let s = 0; s < 6; s++) {
      const x0 = S * (0.3 + s * 0.08)
      twig([[x0, S], [x0 + (r() - 0.5) * 120, S * 0.15]], 2, '#6b7a3a')
      for (let i = 0; i < 9; i++) {
        const y = S * (0.95 - i * 0.09)
        const side = i % 2 ? 1 : -1
        leaf(x0 + (r() - 0.5) * 40, y, side * (1.0 + r() * 0.6), 90 + r() * 40, 11 + r() * 4, pick())
      }
    }
  }

  // Bleed leaf colour into the empty pixels.
  const img = g.getImageData(0, 0, S, S)
  const d = img.data
  let rs = 0
  let gs = 0
  let bs = 0
  let n = 0
  for (let i = 0; i < d.length; i += 4) {
    if (d[i + 3] > 200) {
      rs += d[i]
      gs += d[i + 1]
      bs += d[i + 2]
      n++
    }
  }
  const avg = [rs / Math.max(1, n), gs / Math.max(1, n), bs / Math.max(1, n)]
  const out = new Uint8Array(S * S * 4)
  for (let y = 0; y < S; y++) {
    for (let x = 0; x < S; x++) {
      const si = (y * S + x) * 4
      const di = ((S - 1 - y) * S + x) * 4
      const a = d[si + 3]
      const k = a / 255
      out[di] = d[si] * k + avg[0] * (1 - k)
      out[di + 1] = d[si + 1] * k + avg[1] * (1 - k)
      out[di + 2] = d[si + 2] * k + avg[2] * (1 - k)
      out[di + 3] = a
    }
  }
  const t = new THREE.DataTexture(out, S, S)
  t.colorSpace = THREE.SRGBColorSpace
  t.generateMipmaps = true
  t.minFilter = THREE.LinearMipmapLinearFilter
  t.magFilter = THREE.LinearFilter
  t.anisotropy = 4
  t.needsUpdate = true
  leafCache.set(key, t)
  return t
}

// ---------------------------------------------------------------------------
// Materials
// ---------------------------------------------------------------------------

/**
 * Light through leaves: looking towards the sun, a leaf glows with the colour
 * of the light that passed through it. Added to the direct light after the
 * standard lighting has run.
 */
export function translucent<T extends THREE.MeshStandardMaterial>(m: T, amount = 0.9): T {
  const prev = m.onBeforeCompile
  m.onBeforeCompile = (shader, renderer) => {
    prev.call(m, shader, renderer)
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <lights_fragment_end>',
      /* glsl */ `
      #include <lights_fragment_end>
      #if NUM_DIR_LIGHTS > 0
      {
        vec3 vdir = normalize(vViewPosition);
        float back = saturate(dot(-vdir, directionalLights[0].direction));
        float trans = pow(back, 3.0) * 1.1 + 0.07;
        reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.05, 1.1, 0.7) * directionalLights[0].color * trans * ${amount.toFixed(3)};
      }
      #endif
      `,
    )
  }
  const key = m.customProgramCacheKey.bind(m)
  m.customProgramCacheKey = () => `${key()}|trans${amount}`
  return m
}

/**
 * Snow lying on whatever faces up. `amount` is shared, so a world can let it
 * melt or settle with the mood.
 */
export function snowy<T extends THREE.MeshStandardMaterial>(m: T, amount: { value: number }): T {
  const prev = m.onBeforeCompile
  m.onBeforeCompile = (shader, renderer) => {
    prev.call(m, shader, renderer)
    shader.uniforms.uSnow = amount
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform float uSnow;')
      .replace(
        '#include <normal_fragment_maps>',
        /* glsl */ `
        #include <normal_fragment_maps>
        {
          vec3 wn = normalize((vec4(normal, 0.0) * viewMatrix).xyz);
          float s = smoothstep(0.25, 0.65, wn.y + (diffuseColor.g - 0.3) * 0.2) * uSnow;
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.92, 0.95, 1.0), s);
        }
        `,
      )
  }
  const key = m.customProgramCacheKey.bind(m)
  m.customProgramCacheKey = () => `${key()}|snowy`
  return m
}

// ---------------------------------------------------------------------------
// Species
// ---------------------------------------------------------------------------

export type Species = 'broadleaf' | 'maple' | 'pine' | 'spruce' | 'palm' | 'raintree' | 'bamboo' | 'shrub' | 'blossom' | 'birch'

type Grown = { wood: THREE.BufferGeometry; leaves: THREE.BufferGeometry; height: number }

type Rule = {
  height: number
  trunkR: number
  /** Branches per level, after the trunk. */
  kids: number[]
  /** Angle from the parent, radians, per level. */
  angle: number[]
  /** Length relative to the parent, per level. */
  ratio: number[]
  /** Where along the parent children start, per level. */
  from: number[]
  /** Downward pull per metre, per level; negative pulls up. */
  droop: number[]
  /** Freedom gained along the branch, per level. */
  flex: number[]
  sides: number[]
  leafSize: number
  leavesPer: number
  /** The first level that carries leaves. */
  leafFrom: number
  /** Card shape: width to height. */
  leafAspect?: number
  wobble?: number
}

const RULES: Partial<Record<Species, Rule>> = {
  broadleaf: {
    height: 4.6, trunkR: 0.28, kids: [5, 5, 4], angle: [0.72, 0.68, 0.7], ratio: [0.62, 0.5, 0.48], from: [0.42, 0.25, 0.2],
    droop: [0.04, 0.12, 0.22], flex: [0.12, 0.35, 0.5, 0.6], sides: [10, 7, 5, 3], leafSize: 1.75, leavesPer: 6, leafFrom: 2, wobble: 0.22,
  },
  birch: {
    height: 7.5, trunkR: 0.17, kids: [9, 4, 3], angle: [0.6, 0.6, 0.6], ratio: [0.34, 0.5, 0.5], from: [0.3, 0.2, 0.2],
    droop: [0.1, 0.3, 0.45], flex: [0.2, 0.4, 0.55, 0.65], sides: [9, 5, 4, 3], leafSize: 1.15, leavesPer: 6, leafFrom: 2, wobble: 0.18,
  },
  maple: {
    height: 1.7, trunkR: 0.16, kids: [5, 4, 4], angle: [0.85, 0.75, 0.7], ratio: [1.35, 0.55, 0.5], from: [0.3, 0.3, 0.25],
    droop: [-0.05, 0.08, 0.15], flex: [0.15, 0.35, 0.5, 0.6], sides: [9, 6, 4, 3], leafSize: 1.1, leavesPer: 5, leafFrom: 2, wobble: 0.25,
  },
  blossom: {
    height: 1.9, trunkR: 0.17, kids: [4, 4, 4], angle: [0.8, 0.7, 0.7], ratio: [1.2, 0.55, 0.5], from: [0.35, 0.3, 0.25],
    droop: [0.0, 0.1, 0.2], flex: [0.15, 0.35, 0.5, 0.6], sides: [9, 6, 4, 3], leafSize: 1.0, leavesPer: 5, leafFrom: 2, wobble: 0.25,
  },
  raintree: {
    height: 3.2, trunkR: 0.55, kids: [5, 6, 5], angle: [1.05, 0.55, 0.6], ratio: [2.2, 0.45, 0.42], from: [0.7, 0.3, 0.25],
    droop: [0.1, 0.05, 0.1], flex: [0.08, 0.25, 0.45, 0.6], sides: [12, 8, 5, 3], leafSize: 2.2, leavesPer: 5, leafFrom: 2, wobble: 0.18,
  },
  shrub: {
    height: 0.15, trunkR: 0.05, kids: [7, 3], angle: [0.9, 0.6], ratio: [6, 0.45], from: [0.5, 0.3],
    droop: [0.15, 0.2], flex: [0.1, 0.4, 0.6], sides: [5, 3, 3], leafSize: 0.65, leavesPer: 5, leafFrom: 1, wobble: 0.3,
  },
}

/** Grows one tree of a branching species. */
function growBranching(rule: Rule, r: () => number, scale: number, lite = false): Grown {
  const wood = new Builder()
  const leaves = new Builder()
  const maxLevel = rule.kids.length
  const leafCards: { at: V3; dir: V3; w: number; ph: number; size: number }[] = []

  const grow = (p0: V3, dir: V3, len: number, rad: number, level: number, w0: number, ph0: number) => {
    const n = Math.max(3, Math.min(14, Math.ceil(len / (level === 0 ? 0.5 : 0.45))))
    const pts: V3[] = []
    const radii: number[] = []
    const ws: number[] = []
    const phs: number[] = []
    const p = p0.clone()
    const d = dir.clone().normalize()
    const ph1 = level === 0 ? ph0 : ph0 + (r() - 0.5) * 3
    const step = len / n
    const flex = rule.flex[level] ?? 0.6
    for (let i = 0; i <= n; i++) {
      const t = i / n
      pts.push(p.clone())
      radii.push(Math.max(0.006 * scale, rad * (1 - t * 0.72)))
      ws.push(w0 + t * flex * Math.min(1.5, len / (2.5 * scale)))
      phs.push(ph0 + (ph1 - ph0) * t)
      d.y -= (rule.droop[Math.min(level, rule.droop.length - 1)] ?? 0) * step / scale
      d.addScaledVector(randUnit(r), (rule.wobble ?? 0.2) * 0.35).normalize()
      p.addScaledVector(d, step)
    }
    // Far away, only the trunk and limbs are worth their triangles.
    if (!lite || level < 2) tube(wood, pts, radii, ws, phs, lite ? 4 : rule.sides[Math.min(level, rule.sides.length - 1)], 1)

    if (level >= rule.leafFrom) {
      for (let k = 0; k < rule.leavesPer; k++) {
        const t = 0.35 + (k / rule.leavesPer) * 0.65 + r() * 0.08
        const i = Math.min(n, Math.round(t * n))
        // Distant trees carry fewer, bigger clusters, so the crown still reads as a mass.
        leafCards.push({ at: pts[i], dir: d.clone(), w: ws[i], ph: phs[i], size: rule.leafSize * scale * (0.75 + r() * 0.5) * (lite ? 1.4 : 1) })
      }
    }
    if (level >= maxLevel) return
    const count = rule.kids[level]
    const golden = 2.39996
    let spin = r() * 6.28
    for (let k = 0; k < count; k++) {
      const t = rule.from[level] + (1 - rule.from[level]) * (count === 1 ? 1 : k / (count - 1)) * 0.92 + (r() - 0.5) * 0.06
      const i = Math.min(n, Math.max(1, Math.round(t * n)))
      spin += golden
      const along = pts[Math.min(n, i + 1)].clone().sub(pts[i - 1]).normalize()
      const perp = (Math.abs(along.y) < 0.9 ? UP : V(1, 0, 0)).clone().cross(along).normalize()
      perp.applyAxisAngle(along, spin)
      const ang = rule.angle[level] * (0.85 + r() * 0.3)
      const cdir = along.clone().applyAxisAngle(perp, ang)
      const clen = len * rule.ratio[level] * (1 - t * 0.35) * (0.8 + r() * 0.4)
      grow(pts[i], cdir, clen, radii[i] * 0.62, level + 1, ws[i], phs[i])
    }
  }
  const lean = V((r() - 0.5) * 0.12, 1, (r() - 0.5) * 0.12)
  grow(V(), lean, rule.height * scale, rule.trunkR * scale, 0, 0, r() * 6.28)

  // Leaf cards, shaded by how deep in the crown they sit.
  const box = new THREE.Box3().setFromArray(leafCards.flatMap((c) => [c.at.x, c.at.y, c.at.z]))
  const centre = box.getCenter(V())
  const reach = box.getSize(V()).length() / 2 || 1
  for (const c of leafCards) {
    for (let j = 0; j < 2; j++) {
      const out = c.at.clone().sub(centre)
      const depth = Math.min(1, out.length() / reach)
      const up = c.dir.clone().add(out.clone().normalize().multiplyScalar(0.6)).add(randUnit(r).multiplyScalar(0.5)).normalize()
      const side = up.clone().cross(randUnit(r)).normalize()
      const normal = out.clone().normalize().lerp(up.clone().cross(side).normalize(), 0.25).normalize()
      const shade = 0.42 + 0.58 * Math.pow(depth, 1.2) * (0.75 + 0.25 * Math.max(0, normal.y))
      const at = c.at.clone().addScaledVector(up, -c.size * 0.15)
      card(leaves, at, up, side, c.size * (rule.leafAspect ?? 1), c.size, normal, c.w, c.ph, shade)
    }
  }
  const height = box.max.y
  return { wood: wood.geometry(), leaves: leaves.geometry(true), height }
}

/** Conifers: a straight trunk, whorls of branches, needle sprays along them. */
function growConifer(r: () => number, scale: number, pine: boolean, lite = false): Grown {
  const wood = new Builder()
  const leaves = new Builder()
  const H = (pine ? 13 : 9) * scale
  const R = (pine ? 0.26 : 0.22) * scale
  const trunk: V3[] = []
  const radii: number[] = []
  const ws: number[] = []
  const phs: number[] = []
  const ph0 = r() * 6.28
  let x = 0
  let z = 0
  for (let i = 0; i <= 16; i++) {
    const t = i / 16
    x += (r() - 0.5) * 0.05 * scale
    z += (r() - 0.5) * 0.05 * scale
    trunk.push(V(x, t * H, z))
    radii.push(R * (1 - t * 0.88) + 0.01 * scale)
    ws.push(t * t * 0.28)
    phs.push(ph0)
  }
  tube(wood, trunk, radii, ws, phs, 10, 1)
  const at = (t: number) => {
    const f = t * 16
    const i = Math.min(15, Math.floor(f))
    return trunk[i].clone().lerp(trunk[i + 1], f - i)
  }
  const crownFrom = pine ? 0.55 : 0.12
  // Far off, fewer whorls of bigger sprays carry the same silhouette.
  const whorls = Math.round((pine ? 16 : 22) * (lite ? 0.55 : 1))
  let spin = r() * 6
  for (let wv = 0; wv < whorls; wv++) {
    const t = crownFrom + (1 - crownFrom) * (wv / whorls) * 0.97
    const base = at(t)
    const n = pine ? 3 + Math.floor(r() * 2) : 5 + Math.floor(r() * 2)
    // A spruce is a cone; a pine's crown is rounder and flatter-topped.
    const reach = pine ? H * 0.2 * Math.sin(Math.min(1, (1 - t) / (1 - crownFrom) * 1.3) * Math.PI * 0.85) + 0.4 * scale : H * 0.27 * Math.pow(1 - t, 0.95) + 0.25 * scale
    for (let k = 0; k < n; k++) {
      spin += 2.39996
      const a = spin + (r() - 0.5) * 0.4
      const out = V(Math.cos(a), 0, Math.sin(a))
      const tilt = pine ? 0.25 + r() * 0.3 : -0.25 - (1 - t) * 0.25
      const dir = out.clone().setY(tilt).normalize()
      const len = reach * (0.8 + r() * 0.35)
      const steps = 5
      const pts: V3[] = []
      const rr: number[] = []
      const bw: number[] = []
      const bp: number[] = []
      const p = base.clone()
      const d = dir.clone()
      const bph = ph0 + r() * 3
      const w0 = t * t * 0.28
      for (let i = 0; i <= steps; i++) {
        const u = i / steps
        pts.push(p.clone())
        rr.push(Math.max(0.008 * scale, R * 0.3 * (1 - t * 0.6) * (1 - u * 0.85)))
        bw.push(w0 + u * 0.6 * Math.min(1.3, len / (2 * scale)))
        bp.push(ph0 + (bph - ph0) * u)
        d.y += pine ? 0.05 : -0.09 * u
        d.normalize()
        p.addScaledVector(d, len / steps)
      }
      if (!lite) tube(wood, pts, rr, bw, bp, 4, 1)
      // Sprays along the branch, lying roughly flat, overlapping like shingles.
      const sprays = pine ? 4 : Math.max(3, Math.round(len / (0.45 * scale)))
      for (let s = 0; s < sprays; s++) {
        const u = pine ? 0.4 + s * 0.18 : 0.15 + (s / sprays) * 0.85
        const i = Math.min(steps, Math.round(u * steps))
        const along = (pts[Math.min(steps, i + 1)] ?? pts[i]).clone().sub(pts[Math.max(0, i - 1)]).normalize()
        const size = (pine ? 1.35 : 0.85 + (1 - t) * 0.5) * scale * (0.8 + r() * 0.4) * (lite ? 1.75 : 1)
        const side = along.clone().cross(UP).normalize()
        const sideways = side.clone().applyAxisAngle(along, (r() - 0.5) * 0.6)
        const up = pine ? along.clone().add(V(0, 0.8, 0)).add(randUnit(r).multiplyScalar(0.4)).normalize() : along.clone().add(V(0, -0.1, 0)).normalize()
        const nrm = pine ? up.clone().cross(sideways).normalize().lerp(out, 0.4).normalize() : V(out.x * 0.5, 1, out.z * 0.5).normalize()
        const depth = Math.min(1, pts[i].clone().sub(V(x, pts[i].y, z)).length() / Math.max(0.3, reach))
        const shade = 0.4 + 0.6 * depth * (0.8 + 0.2 * t)
        const p0 = pts[i].clone().addScaledVector(up, -size * 0.3)
        card(leaves, p0, up, sideways, size * (pine ? 1 : 0.9), size, nrm, bw[i], bp[i], shade)
        if (pine) card(leaves, p0, up, up.clone().cross(sideways).normalize(), size, size, nrm, bw[i], bp[i], shade * 0.95)
      }
    }
  }
  if (!pine) {
    // The leader at the very top.
    const tip = at(1)
    card(leaves, tip.clone().add(V(0, -0.6 * scale, 0)), UP, V(1, 0, 0), 0.7 * scale, 1.1 * scale, UP, 0.3, ph0, 0.9)
    card(leaves, tip.clone().add(V(0, -0.6 * scale, 0)), UP, V(0, 0, 1), 0.7 * scale, 1.1 * scale, UP, 0.3, ph0, 0.9)
  }
  return { wood: wood.geometry(), leaves: leaves.geometry(true), height: H }
}

/** A coconut palm: a curving ringed trunk and a crown of arching fronds. */
function growPalm(r: () => number, scale: number): Grown {
  const wood = new Builder()
  const leaves = new Builder()
  const H = (8 + r() * 4) * scale
  const pts: V3[] = []
  const radii: number[] = []
  const ws: number[] = []
  const phs: number[] = []
  const lean = r() * 6.28
  const bend = 0.12 + r() * 0.18
  const ph0 = r() * 6.28
  for (let i = 0; i <= 20; i++) {
    const t = i / 20
    const off = Math.pow(t, 1.6) * H * bend
    pts.push(V(Math.cos(lean) * off, t * H, Math.sin(lean) * off))
    // The swollen base and the rings left by fallen fronds.
    radii.push((0.2 + 0.1 * Math.exp(-t * 12) - t * 0.05) * scale * (1 + 0.04 * Math.sin(i * 2.7)))
    ws.push(t * t * 0.4)
    phs.push(ph0)
  }
  tube(wood, pts, radii, ws, phs, 9, 3)
  const top = pts[20]
  const fronds = 15
  for (let f = 0; f < fronds; f++) {
    const a = (f / fronds) * Math.PI * 2 + r() * 0.3
    const out = V(Math.cos(a), 0, Math.sin(a))
    const rise = 0.55 - (f % 3) * 0.35 + (r() - 0.5) * 0.3
    const L = (3.6 + r() * 1.2) * scale
    const segs = 9
    const fph = ph0 + r() * 2
    const base = leaves.count
    const side = V(-out.z, 0, out.x)
    let p = top.clone()
    let d = out.clone().setY(rise).normalize()
    for (let s = 0; s <= segs; s++) {
      const u = s / segs
      const w = (0.9 * Math.sin(Math.min(1, u * 1.1 + 0.08) * Math.PI) * 0.8 + 0.12) * scale
      // A V cross-section: the leaflets droop from the midrib.
      const droop = V(0, -w * 0.35, 0)
      const wt = 0.4 + u * 0.9
      const nrm = V(0, 1, 0).add(d.clone().multiplyScalar(-0.3)).normalize()
      leaves.vert(p.clone().addScaledVector(side, -w).add(droop), nrm, 0, u, wt, fph, 0.75 + u * 0.25)
      leaves.vert(p.clone(), nrm, 0.5, u, wt, fph, 0.85 + u * 0.15)
      leaves.vert(p.clone().addScaledVector(side, w).add(droop), nrm, 1, u, wt, fph, 0.75 + u * 0.25)
      d.y -= 0.17 + u * 0.08
      d.normalize()
      p = p.clone().addScaledVector(d, L / segs)
    }
    for (let s = 0; s < segs; s++) {
      const a0 = base + s * 3
      const b0 = a0 + 3
      leaves.idx.push(a0, b0, a0 + 1, a0 + 1, b0, b0 + 1, a0 + 1, b0 + 1, a0 + 2, a0 + 2, b0 + 1, b0 + 2)
    }
  }
  return { wood: wood.geometry(), leaves: leaves.geometry(true), height: H }
}

/** A clump of bamboo culms, each jointed, with leaf sprays near the top. */
function growBamboo(r: () => number, scale: number): Grown {
  const wood = new Builder()
  const leaves = new Builder()
  const culms = 7 + Math.floor(r() * 5)
  let H = 0
  for (let c = 0; c < culms; c++) {
    const a = r() * 6.28
    const rad = r() * 0.5 * scale
    const h = (5 + r() * 3.5) * scale
    H = Math.max(H, h)
    const lean = V(Math.cos(a) * (0.08 + r() * 0.1), 1, Math.sin(a) * (0.08 + r() * 0.1)).normalize()
    const pts: V3[] = []
    const radii: number[] = []
    const ws: number[] = []
    const phs: number[] = []
    const ph = r() * 6.28
    const p = V(Math.cos(a) * rad, 0, Math.sin(a) * rad)
    const d = lean.clone()
    const segs = 14
    for (let i = 0; i <= segs; i++) {
      const t = i / segs
      pts.push(p.clone())
      // A swelling at every node.
      radii.push((0.045 * (1 - t * 0.5)) * scale * (i % 2 ? 1 : 1.12))
      ws.push(t * t * 0.9)
      phs.push(ph)
      d.addScaledVector(V(Math.cos(a), 0, Math.sin(a)), 0.012).normalize()
      p.addScaledVector(d, h / segs)
    }
    tube(wood, pts, radii, ws, phs, 6, 2)
    for (let k = 0; k < 7; k++) {
      const i = Math.round(segs * (0.5 + k * 0.07))
      const at = pts[Math.min(segs, i)]
      const out = randUnit(r)
      out.y = Math.abs(out.y) * 0.4
      out.normalize()
      const side = out.clone().cross(UP).normalize()
      card(leaves, at, out.clone().add(V(0, 0.4, 0)).normalize(), side, 1.0 * scale, 1.3 * scale, out.clone().add(UP).normalize(), ws[Math.min(segs, i)], ph, 0.6 + 0.4 * (k / 7))
    }
  }
  return { wood: wood.geometry(), leaves: leaves.geometry(true), height: H }
}

function grow(species: Species, seed: number, scale = 1, lite = false): Grown {
  const r = rng(seed)
  if (species === 'pine' || species === 'spruce') return growConifer(r, scale, species === 'pine', lite)
  if (species === 'palm') return growPalm(r, scale)
  if (species === 'bamboo') return growBamboo(r, scale)
  return growBranching(RULES[species]!, r, scale, lite)
}

// ---------------------------------------------------------------------------
// Forests
// ---------------------------------------------------------------------------

export type TreeLook = {
  bark: string
  barkRepeat?: [number, number]
  barkTint?: THREE.ColorRepresentation
  leaf: LeafKind
  palette: string[]
  /** How far the gusts push: metres at full strength for a free twig. */
  sway?: number
  flutter?: number
  /** Leaves let the sun through. */
  translucency?: number
  /** A shared amount of lying snow. */
  snow?: { value: number }
}

export type TreeAt = { x: number; y: number; z: number; scale?: number; rot?: number }

const LOOKS: Record<Species, TreeLook> = {
  broadleaf: { bark: 'bark', leaf: 'broad', palette: ['#4f6b2c', '#5e7a32', '#435d26', '#6b8438'] },
  birch: { bark: 'bark', barkTint: '#e8e4dc', leaf: 'broad', palette: ['#7a9a3a', '#8aa848', '#6a8a30'] },
  maple: { bark: 'maplebark', leaf: 'maple', palette: ['#b8321e', '#cf4a22', '#a3241a', '#de6a2a', '#e08a30'] },
  blossom: { bark: 'maplebark', leaf: 'blossom', palette: ['#f2c4d0', '#f7d6de', '#e9aebf', '#fbe4ea'] },
  pine: { bark: 'pinebark', barkRepeat: [2, 1], leaf: 'needle', palette: ['#2f4a2a', '#3b5832', '#28402a', '#456238'] },
  spruce: { bark: 'pinebark', leaf: 'spray', palette: ['#1f3a2a', '#284634', '#1a3224', '#2e4e38'] },
  palm: { bark: 'bark', barkTint: '#b8ab92', barkRepeat: [2, 1], leaf: 'palm', palette: ['#5d7f2a', '#6f8f34', '#4f6e22', '#809a3c'], sway: 0.9 },
  raintree: { bark: 'bark', barkTint: '#8a8070', leaf: 'fine', palette: ['#3f6324', '#4d742c', '#365a1f', '#5a7f34'] },
  bamboo: { bark: 'bark', barkTint: '#8fa35a', leaf: 'bamboo', palette: ['#6f9440', '#7fa64a', '#5d8236'], sway: 1.2 },
  shrub: { bark: 'bark', leaf: 'broad', palette: ['#3e5a26', '#4a6a2c', '#36501f'] },
}

/**
 * Plants a stand of one species: a few distinct trees are grown, then each is
 * instanced across the given spots with its own turn and size. Two draw calls
 * per grown tree, whatever the count.
 */
export function forest(
  species: Species,
  spots: TreeAt[],
  opts: Partial<TreeLook> & { variants?: number; seed?: number; scale?: number; shadows?: boolean; /** Cheaper trees for the distance. */ lite?: boolean } = {},
) {
  const look = { ...LOOKS[species], ...opts }
  const group = new THREE.Group()
  if (!spots.length) return group
  const variants = Math.min(spots.length, opts.variants ?? 3)
  const sway = look.sway ?? 0.55
  const flutter = look.flutter ?? 0.05

  const leafTex = leafTexture(look.leaf, look.palette, (opts.seed ?? 1) + species.length)
  const leafMat = translucent(
    new THREE.MeshStandardMaterial({
      map: leafTex,
      alphaTest: 0.42,
      alphaToCoverage: true,
      side: THREE.DoubleSide,
      roughness: 0.72,
      vertexColors: true,
      envMapIntensity: 0.6,
    }),
    look.translucency ?? 0.9,
  )
  if (look.snow) snowy(leafMat, look.snow)
  windify(leafMat, { mode: 'attr', scale: sway, flutter })
  const barkMat = pbr(look.bark, { repeat: look.barkRepeat ?? [1, 1], color: look.barkTint ?? '#ffffff' })
  if (look.snow) snowy(barkMat, look.snow)
  windify(barkMat, { mode: 'attr', scale: sway })
  const leafDepth = windDepth({ mode: 'attr', scale: sway, flutter, map: leafTex, alphaTest: 0.42 })
  const barkDepth = windDepth({ mode: 'attr', scale: sway })

  const grown = Array.from({ length: variants }, (_, i) => grow(species, (opts.seed ?? 7) * 131 + i * 17, opts.scale ?? 1, opts.lite))
  const m4 = new THREE.Matrix4()
  const q = new THREE.Quaternion()
  const s = new THREE.Vector3()
  const p = new THREE.Vector3()
  for (let v = 0; v < variants; v++) {
    const mine = spots.filter((_, i) => i % variants === v)
    if (!mine.length) continue
    const wood = new THREE.InstancedMesh(grown[v].wood, barkMat, mine.length)
    const leaves = new THREE.InstancedMesh(grown[v].leaves, leafMat, mine.length)
    mine.forEach((t, i) => {
      q.setFromAxisAngle(UP, t.rot ?? (t.x * 1.7 + t.z * 2.3) % 6.28)
      s.setScalar(t.scale ?? 1)
      m4.compose(p.set(t.x, t.y, t.z), q, s)
      wood.setMatrixAt(i, m4)
      leaves.setMatrixAt(i, m4)
    })
    for (const mesh of [wood, leaves]) {
      mesh.instanceMatrix.needsUpdate = true
      mesh.computeBoundingSphere()
      mesh.castShadow = opts.shadows !== false
      mesh.receiveShadow = true
    }
    wood.customDepthMaterial = barkDepth
    leaves.customDepthMaterial = leafDepth
    group.add(wood, leaves)
    cullInstances([wood, leaves], { margin: 2 })
  }
  group.userData.leafMaterial = leafMat
  return group
}

/** The height a species grows to at scale 1, for placing things under it. */
export function speciesHeight(species: Species) {
  return grow(species, 1).height
}

// ---------------------------------------------------------------------------
// Grass
// ---------------------------------------------------------------------------

/** One clump: a handful of curved, tapered blades, darker at the root. */
function grassClump(blades: number, height: number, r: () => number, lean = 0.35) {
  const pos: number[] = []
  const nrm: number[] = []
  const col: number[] = []
  const tt: number[] = []
  const idx: number[] = []
  const SEG = 4
  for (let b = 0; b < blades; b++) {
    const a = r() * Math.PI * 2
    const rad = r() * 0.06
    const x0 = Math.cos(a) * rad
    const z0 = Math.sin(a) * rad
    const h = height * (0.55 + r() * 0.6)
    const bend = (0.15 + r() * lean) * h
    const face = r() * Math.PI * 2
    const fx = Math.cos(face)
    const fz = Math.sin(face)
    const w = 0.012 + r() * 0.01
    const start = pos.length / 3
    for (let s = 0; s <= SEG; s++) {
      const t = s / SEG
      const y = t * h
      const off = bend * t * t
      const cx = x0 + fx * off
      const cz = z0 + fz * off
      const ww = w * (1 - t * 0.9)
      // Across the blade, perpendicular to the way it bends.
      pos.push(cx - fz * ww, y, cz + fx * ww, cx + fz * ww, y, cz - fx * ww)
      // Normals mostly up: grass is lit like a surface, not like paper.
      const n = new THREE.Vector3(fx * 0.3, 1, fz * 0.3).normalize()
      nrm.push(n.x, n.y, n.z, n.x, n.y, n.z)
      const k = 0.35 + 0.65 * Math.pow(t, 0.8)
      col.push(k, k, k * 0.95, k, k, k * 0.95)
      tt.push(t, t)
    }
    for (let s = 0; s < SEG; s++) {
      const a0 = start + s * 2
      idx.push(a0, a0 + 1, a0 + 2, a0 + 1, a0 + 3, a0 + 2)
    }
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nrm, 3))
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3))
  g.setAttribute('aT', new THREE.Float32BufferAttribute(tt, 1))
  g.setIndex(idx)
  return g
}

export type GrassOpts = {
  /** Clumps to plant. */
  count: number
  /** Where: returns a point or null to skip. Called until `count` are placed or tries run out. */
  spot: (r: () => number) => { x: number; y: number; z: number } | null
  height?: number
  colors?: string[]
  /** Dry tips: blades fade to this towards the top. */
  tip?: string
  blades?: number
  sway?: number
  seed?: number
  shadows?: boolean
}

/** A field of grass clumps, all bending in the same wind. */
export function grass(opts: GrassOpts) {
  const r = rng(opts.seed ?? 5)
  const height = opts.height ?? 0.45
  const geo = grassClump(opts.blades ?? 9, height, r)
  const tip = new THREE.Color(opts.tip ?? '#c9c27a')
  const mat = translucent(
    new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.82, envMapIntensity: 0.5 }),
    0.6,
  )
  // Tips paler and drier than the roots.
  const prev = mat.onBeforeCompile
  mat.onBeforeCompile = (shader, renderer) => {
    prev.call(mat, shader, renderer)
    shader.uniforms.uTip = { value: tip }
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float aT;\nvarying float vT;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvT = aT;')
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform vec3 uTip;\nvarying float vT;')
      .replace(
        '#include <color_fragment>',
        '#include <color_fragment>\ndiffuseColor.rgb = mix(diffuseColor.rgb, uTip * (0.4 + 0.6 * vT), smoothstep(0.55, 1.0, vT) * 0.5);',
      )
  }
  windify(mat, { mode: 'height', height, scale: opts.sway ?? 0.22, flutter: 0.015 })
  const mesh = new THREE.InstancedMesh(geo, mat, opts.count)
  const colors = (opts.colors ?? ['#5b7a32', '#6b8a3a', '#4e6c2a', '#7a8f3e']).map((c) => new THREE.Color(c))
  const m4 = new THREE.Matrix4()
  const q = new THREE.Quaternion()
  const s = new THREE.Vector3()
  const p = new THREE.Vector3()
  const c = new THREE.Color()
  let placed = 0
  for (let tries = 0; placed < opts.count && tries < opts.count * 6; tries++) {
    const at = opts.spot(r)
    if (!at) continue
    q.setFromAxisAngle(UP, r() * 6.28)
    const k = 0.6 + r() * 0.8
    s.set(k, k * (0.7 + r() * 0.6), k)
    m4.compose(p.set(at.x, at.y, at.z), q, s)
    mesh.setMatrixAt(placed, m4)
    c.copy(colors[Math.floor(r() * colors.length)]).offsetHSL((r() - 0.5) * 0.02, 0, (r() - 0.5) * 0.06)
    mesh.setColorAt(placed, c)
    placed++
  }
  mesh.count = placed
  mesh.instanceMatrix.needsUpdate = true
  if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
  mesh.computeBoundingSphere()
  mesh.castShadow = opts.shadows ?? false
  mesh.receiveShadow = true
  if (mesh.castShadow) mesh.customDepthMaterial = windDepth({ mode: 'height', height, scale: opts.sway ?? 0.22 })
  cullInstances([mesh], { margin: height + 0.5 })
  return mesh
}
