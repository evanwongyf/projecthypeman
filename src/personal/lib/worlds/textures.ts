import * as THREE from 'three'
import { fbm } from './util'

/**
 * Surfaces, made in the browser.
 *
 * A flat colour is what makes real-time 3D read as a toy: real materials vary
 * from millimetre to metre, and the eye reads that variation as "a thing"
 * rather than "a polygon". There are no image files here to download, so every
 * map is drawn into a canvas at load from the same noise the geometry uses —
 * a colour map for the mottling, a normal map so light catches the roughness,
 * and a roughness map so a surface is not uniformly matte.
 *
 * All of them are cached: a world asks for `rockSet()` once and every rock in
 * it shares the maps.
 */

const cache = new Map<string, THREE.Texture>()

/**
 * Returns a clone each time. Clones share the uploaded image with the cached
 * original, so this costs nothing on the GPU, but each caller can set its own
 * repeat without stamping on anybody else's.
 */
function remember(key: string, make: () => THREE.Texture) {
  let hit = cache.get(key)
  if (!hit) {
    hit = make()
    cache.set(key, hit)
  }
  const copy = hit.clone()
  copy.needsUpdate = true
  return copy
}

/** Frees everything the worlds have built. Called when the viewer goes away. */
export function clearTextureCache() {
  for (const t of cache.values()) t.dispose()
  cache.clear()
}

type FieldOpts = {
  size?: number
  /** How many metres of surface the image covers, for choosing a repeat. */
  scale?: number
  octaves?: number
  seed?: number
}

/**
 * The height field everything else is derived from.
 *
 * Plain fbm does not tile, and sampling it round a torus turns two independent
 * 1D walks into a plaid. Instead the square is sampled four times, offset by
 * its own width, and the four are cross-faded by distance from each corner —
 * the standard way to make a seamless tile out of noise that has no period.
 * Opposite edges then hold identical values, so the texture repeats cleanly.
 */
function heightField({ size = 256, scale = 7, octaves = 5, seed = 0 }: FieldOpts) {
  const h = new Float32Array(size * size)
  const s = scale / size
  let lo = Infinity
  let hi = -Infinity
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size
      const v = y / size
      const fx = x * s + seed
      const fy = y * s - seed
      const w = scale
      const a = fbm(fx, fy, octaves)
      const b = fbm(fx - w, fy, octaves)
      const c = fbm(fx, fy - w, octaves)
      const d = fbm(fx - w, fy - w, octaves)
      const n =
        a * (1 - u) * (1 - v) + b * u * (1 - v) + c * (1 - u) * v + d * u * v
      h[y * size + x] = n
      if (n < lo) lo = n
      if (n > hi) hi = n
    }
  }
  // The cross-fade flattens the range, so stretch it back out to roughly -1..1.
  const span = hi - lo || 1
  for (let i = 0; i < h.length; i++) h[i] = ((h[i] - lo) / span) * 2 - 1
  return h
}

/** Turns a height field into a tangent-space normal map. */
function normalFrom(h: Float32Array, size: number, strength: number) {
  const data = new Uint8Array(size * size * 4)
  const at = (x: number, y: number) => h[((y + size) % size) * size + ((x + size) % size)]
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dx = (at(x + 1, y) - at(x - 1, y)) * strength
      const dy = (at(x, y + 1) - at(x, y - 1)) * strength
      // Normalise (-dx, -dy, 1) into the 0–255 range a normal map stores.
      const len = Math.hypot(dx, dy, 1)
      const i = (y * size + x) * 4
      data[i] = Math.round(((-dx / len) * 0.5 + 0.5) * 255)
      data[i + 1] = Math.round(((-dy / len) * 0.5 + 0.5) * 255)
      data[i + 2] = Math.round((1 / len * 0.5 + 0.5) * 255)
      data[i + 3] = 255
    }
  }
  const t = new THREE.DataTexture(data, size, size)
  t.wrapS = t.wrapT = THREE.RepeatWrapping
  t.minFilter = THREE.LinearMipmapLinearFilter
  t.magFilter = THREE.LinearFilter
  t.generateMipmaps = true
  t.anisotropy = 8
  t.needsUpdate = true
  return t
}

/** Turns a height field into a greyscale map, for roughness or for tinting. */
function greyFrom(h: Float32Array, size: number, lo: number, hi: number) {
  const data = new Uint8Array(size * size * 4)
  for (let i = 0; i < h.length; i++) {
    const v = Math.round(THREE.MathUtils.clamp(lo + (h[i] * 0.5 + 0.5) * (hi - lo), 0, 1) * 255)
    data[i * 4] = data[i * 4 + 1] = data[i * 4 + 2] = v
    data[i * 4 + 3] = 255
  }
  const t = new THREE.DataTexture(data, size, size)
  t.wrapS = t.wrapT = THREE.RepeatWrapping
  t.minFilter = THREE.LinearMipmapLinearFilter
  t.magFilter = THREE.LinearFilter
  t.generateMipmaps = true
  t.anisotropy = 8
  t.needsUpdate = true
  return t
}

/** A normal map of layered noise — the all-purpose "this is not a smooth plastic plane". */
export function bumpyNormal(key: string, opts: FieldOpts & { strength?: number } = {}) {
  return remember(`n:${key}`, () => {
    const size = opts.size ?? 192
    return normalFrom(heightField({ ...opts, size, octaves: opts.octaves ?? 4 }), size, opts.strength ?? 40)
  })
}

export function noiseRoughness(key: string, lo: number, hi: number, opts: FieldOpts = {}) {
  return remember(`r:${key}:${lo}:${hi}`, () => {
    const size = opts.size ?? 192
    return greyFrom(heightField({ ...opts, size, octaves: opts.octaves ?? 4 }), size, lo, hi)
  })
}

/** Mottled colour: the base, pushed around by noise and flecked. */
export function mottled(
  key: string,
  base: string,
  opts: { dark?: string; light?: string; scale?: number; flecks?: number; size?: number } = {},
) {
  return remember(`c:${key}`, () => {
    const size = opts.size ?? 192
    const c = document.createElement('canvas')
    c.width = c.height = size
    const g = c.getContext('2d')!
    g.fillStyle = base
    g.fillRect(0, 0, size, size)

    const h = heightField({ size, scale: opts.scale ?? 6, octaves: 4, seed: 3 })
    const img = g.getImageData(0, 0, size, size)
    const dark = new THREE.Color(opts.dark ?? base).multiplyScalar(0.72)
    const light = new THREE.Color(opts.light ?? base).multiplyScalar(1.22)
    const baseCol = new THREE.Color(base)
    const mix = new THREE.Color()
    for (let i = 0; i < h.length; i++) {
      const k = THREE.MathUtils.clamp(h[i] * 0.9 + 0.5, 0, 1)
      mix.copy(k < 0.5 ? dark : light).lerp(baseCol, 1 - Math.abs(k - 0.5) * 2 * 0.85)
      // THREE.Color holds linear values; the canvas stores sRGB bytes.
      mix.convertLinearToSRGB()
      img.data[i * 4] = mix.r * 255
      img.data[i * 4 + 1] = mix.g * 255
      img.data[i * 4 + 2] = mix.b * 255
    }
    g.putImageData(img, 0, 0)

    for (let i = 0; i < (opts.flecks ?? 0); i++) {
      const x = Math.random() * size
      const y = Math.random() * size
      g.fillStyle = Math.random() > 0.5 ? 'rgba(255,255,255,0.14)' : 'rgba(0,0,0,0.14)'
      g.beginPath()
      g.arc(x, y, 0.6 + Math.random() * 2.2, 0, 6.3)
      g.fill()
    }

    const t = new THREE.CanvasTexture(c)
    t.colorSpace = THREE.SRGBColorSpace
    t.wrapS = t.wrapT = THREE.RepeatWrapping
    t.anisotropy = 8
    return t
  })
}

/** Wood: grain along one axis, with knots. */
export function woodGrain(key: string, light: string, dark: string) {
  return remember(`w:${key}`, () => {
    const size = 256
    const c = document.createElement('canvas')
    c.width = c.height = size
    const g = c.getContext('2d')!
    g.fillStyle = light
    g.fillRect(0, 0, size, size)
    for (let y = 0; y < size; y++) {
      const wobble = fbm(y * 0.02, 0.5, 3) * 10
      for (let x = 0; x < size; x += 1) {
        const ring = Math.sin((x + wobble) * 0.5 + fbm(x * 0.01, y * 0.004, 2) * 6)
        const a = Math.max(0, ring) * 0.3 + Math.max(0, fbm(x * 0.08, y * 0.02, 3)) * 0.2
        g.fillStyle = dark
        g.globalAlpha = a * 0.55
        g.fillRect(x, y, 1, 1)
      }
    }
    g.globalAlpha = 1
    const t = new THREE.CanvasTexture(c)
    t.colorSpace = THREE.SRGBColorSpace
    t.wrapS = t.wrapT = THREE.RepeatWrapping
    t.anisotropy = 8
    return t
  })
}

/** Sets the repeat on a set of maps at once, since they have to agree. */
export function tile(repeat: number, ...maps: (THREE.Texture | null | undefined)[]) {
  for (const m of maps) if (m) m.repeat.set(repeat, repeat)
}

/**
 * The three maps a convincing solid surface needs, built from one noise field
 * and cached together. Pass the result straight into a MeshStandardMaterial.
 *
 * Note the colour stays white: the colour is in the map, and multiplying a
 * mid-grey map by a mid-grey `color` lands somewhere near black.
 */
export function surface(
  key: string,
  base: string,
  opts: {
    dark?: string
    light?: string
    repeat?: number
    bump?: number
    rough?: [number, number]
    flecks?: number
    scale?: number
  } = {},
) {
  const map = mottled(key, base, {
    dark: opts.dark,
    light: opts.light,
    scale: opts.scale ?? 7,
    flecks: opts.flecks ?? 500,
  })
  const normalMap = bumpyNormal(key, { scale: (opts.scale ?? 7) * 1.6, strength: opts.bump ?? 50 })
  const [lo, hi] = opts.rough ?? [0.7, 1]
  const roughnessMap = noiseRoughness(key, lo, hi, { scale: (opts.scale ?? 7) * 0.9 })
  tile(opts.repeat ?? 2, map, normalMap, roughnessMap)
  return { map, normalMap, roughnessMap }
}
