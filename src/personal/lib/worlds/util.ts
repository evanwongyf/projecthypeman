import * as THREE from 'three'

/** A small seeded generator, so a world looks the same every time it opens. */
export function rng(seed: number) {
  let s = seed >>> 0
  return () => {
    s = (s + 0x6d2b79f5) >>> 0
    let t = Math.imul(s ^ (s >>> 15), 1 | s)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const hash2 = (x: number, y: number) => {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453
  return n - Math.floor(n)
}

const smooth = (t: number) => t * t * (3 - 2 * t)

/** Value noise in 2D, roughly -1…1 after `fbm`. */
export function noise2(x: number, y: number) {
  const xi = Math.floor(x)
  const yi = Math.floor(y)
  const xf = smooth(x - xi)
  const yf = smooth(y - yi)
  const a = hash2(xi, yi)
  const b = hash2(xi + 1, yi)
  const c = hash2(xi, yi + 1)
  const d = hash2(xi + 1, yi + 1)
  return (a + (b - a) * xf) * (1 - yf) + (c + (d - c) * xf) * yf
}

/** Layered noise, centred on zero. */
export function fbm(x: number, y: number, octaves = 4) {
  let sum = 0
  let amp = 0.5
  let norm = 0
  for (let i = 0; i < octaves; i++) {
    sum += noise2(x, y) * amp
    norm += amp
    amp *= 0.5
    x *= 2.03
    y *= 2.07
  }
  return (sum / norm) * 2 - 1
}

/** A soft round blob: the sprite behind every lantern glow, firefly and snowflake. */
export function glowTexture(inner = 'rgba(255,255,255,1)', mid = 'rgba(255,255,255,0.35)') {
  const c = document.createElement('canvas')
  c.width = c.height = 128
  const g = c.getContext('2d')!
  const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64)
  grad.addColorStop(0, inner)
  grad.addColorStop(0.28, mid)
  grad.addColorStop(1, 'rgba(255,255,255,0)')
  g.fillStyle = grad
  g.fillRect(0, 0, 128, 128)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  return t
}

/** Nudges every vertex of a geometry by noise, for rocks, hills and ground. */
export function roughen(geo: THREE.BufferGeometry, scale: number, amount: number, seed = 1) {
  const pos = geo.attributes.position as THREE.BufferAttribute
  const v = new THREE.Vector3()
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i)
    const n = fbm(v.x * scale + seed * 10, v.z * scale - seed * 7, 3)
    const m = fbm(v.y * scale - seed * 3, v.x * scale + seed, 2)
    pos.setXYZ(i, v.x + n * amount, v.y + m * amount * 0.8, v.z + m * amount)
  }
  pos.needsUpdate = true
  geo.computeVertexNormals()
  return geo
}

/** Jitters a colour's lightness and hue a little, per instance. */
export function vary(base: THREE.Color, r: () => number, hue = 0.02, light = 0.08) {
  const c = base.clone()
  const hsl = { h: 0, s: 0, l: 0 }
  c.getHSL(hsl)
  c.setHSL(
    (hsl.h + (r() - 0.5) * hue + 1) % 1,
    THREE.MathUtils.clamp(hsl.s + (r() - 0.5) * 0.12, 0, 1),
    THREE.MathUtils.clamp(hsl.l + (r() - 0.5) * light, 0.02, 0.98),
  )
  return c
}

/**
 * A mountain. A cone is the right silhouette and the wrong surface: six flat
 * facets read as a paper model. This keeps the cone's mass but pushes every
 * vertex around with noise at three scales — big folds down the flanks, then
 * ridges, then grain — and shades it smoothly, so the shape comes from the
 * light rather than from the triangles.
 */
export function ridge(radius: number, height: number, seed = 1, segments = 48, rings = 16) {
  const geo = new THREE.ConeGeometry(radius, height, segments, rings)
  const pos = geo.attributes.position as THREE.BufferAttribute
  const v = new THREE.Vector3()
  const half = height / 2
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i)
    // Clamped: rounding can put the apex a hair past 1, and a fractional
    // power of a negative number is NaN, which poisons the whole geometry.
    const up = Math.min(1, Math.max(0, (v.y + half) / height)) // 0 base, 1 peak
    const a = Math.atan2(v.z, v.x)
    // Gullies running down the flanks: a function of the bearing alone, so
    // they stay continuous from peak to base instead of breaking into patches.
    const flank = fbm(Math.cos(a) * 2.2 + seed, Math.sin(a) * 2.2 - seed, 4)
    // Ridges and grain, in the vertex's own space.
    const fold = fbm(v.x * 0.055 + seed * 5, v.z * 0.055 - seed * 3, 4)
    const grain = fbm(v.x * 0.26 - seed, v.z * 0.26 + seed, 3)
    const out = 1 + flank * 0.22 * (1 - up * 0.65) + fold * 0.13
    const taper = Math.pow(1 - up, 0.55) // the peak keeps its point
    v.x *= out
    v.z *= out
    v.y += (fold * 0.16 + grain * 0.05) * height * taper
    pos.setXYZ(i, v.x, v.y, v.z)
  }
  pos.needsUpdate = true
  geo.computeVertexNormals()
  return geo
}
