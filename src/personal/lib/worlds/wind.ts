import * as THREE from 'three'

/**
 * One wind for the whole world.
 *
 * What gives fake foliage away is that every plant sways on its own sine wave:
 * nothing moves together, nothing is ever caught by a gust. Here there is a
 * single field — a steady breeze plus gusts that are blobs of noise carried
 * downwind — and every swaying thing samples it at its own position. A gust is
 * seen to arrive: the grass in front of you bends, then the reeds behind it,
 * then the trees, and the same number drives the rustle in the soundscape.
 *
 * The GPU and CPU evaluate the same function, so a flag, a lantern rope or the
 * audio can ask `gustAt` and agree with what the shaders are drawing.
 */

export const WIND = {
  uWindTime: { value: 0 },
  uWindDir: { value: new THREE.Vector2(0.86, 0.51) },
  /** Overall strength, 0 = still air, 1 = a stiff breeze. */
  uWindStrength: { value: 0.5 },
}

let strength = 0.5
let dirAngle = Math.atan2(0.51, 0.86)

/** Sets the world's breeze: compass direction in degrees, strength 0–1. */
export function setWind(deg: number, s: number) {
  dirAngle = (deg * Math.PI) / 180
  strength = s
  WIND.uWindDir.value.set(Math.cos(dirAngle), Math.sin(dirAngle))
  WIND.uWindStrength.value = s
}

export function tickWind(t: number) {
  WIND.uWindTime.value = t
}

// ---------- the field, in GLSL ----------

export const WIND_GLSL = /* glsl */ `
  uniform float uWindTime;
  uniform vec2 uWindDir;
  uniform float uWindStrength;

  float wHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float wNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(wHash(i), wHash(i + vec2(1.0, 0.0)), u.x), mix(wHash(i + vec2(0.0, 1.0)), wHash(i + vec2(1.0, 1.0)), u.x), u.y);
  }
  /** 0 in a lull, 1 in the heart of a gust. Gusts travel downwind at ~4 m/s. */
  float windGust(vec2 p) {
    vec2 q = p * 0.045 - uWindDir * uWindTime * 0.18;
    float g = wNoise(q) * 0.62 + wNoise(q * 2.7 + 13.1) * 0.38;
    return smoothstep(0.32, 0.86, g);
  }
  /**
   * How far a point bends. w = how free it is to move (0 root, 1 tip),
   * phase = a per-plant offset so neighbours do not oscillate in lockstep,
   * flutter = small fast motion for leaves and cloth.
   */
  vec3 windOffset(vec3 wp, float w, float phase, float flutter) {
    float g = windGust(wp.xz);
    float s = uWindStrength * (0.28 + 0.95 * g);
    // The lean: steady in the wind's direction, harder in a gust.
    vec2 lean = uWindDir * s * w;
    // The sway: plants rebound, faster and harder when the gust is on them.
    float k = uWindTime * (1.35 + g * 1.6) + phase + dot(wp.xz, vec2(0.21, 0.17));
    float osc = sin(k) * 0.55 + sin(k * 2.13 + 1.7) * 0.25;
    vec2 cross = vec2(-uWindDir.y, uWindDir.x);
    lean += (uWindDir * osc * 0.45 + cross * sin(k * 0.71 + 4.0) * 0.22) * s * w;
    vec3 off = vec3(lean.x, -0.18 * length(lean) * w, lean.y);
    // Leaves and cloth: a fast shiver that comes and goes with the gust.
    if (flutter > 0.0) {
      float f = uWindTime * 9.0 + phase * 7.0 + wp.x * 1.3 + wp.z * 1.1;
      off += vec3(sin(f), sin(f * 1.31 + 2.0), cos(f * 0.87)) * flutter * s * (0.35 + g);
    }
    return off;
  }
`

// ---------- the same field, on the CPU ----------

const fract = (x: number) => x - Math.floor(x)
const hash = (x: number, y: number) => fract(Math.sin(x * 127.1 + y * 311.7) * 43758.5453)
function noise(x: number, y: number) {
  const ix = Math.floor(x)
  const iy = Math.floor(y)
  const fx = x - ix
  const fy = y - iy
  const ux = fx * fx * (3 - 2 * fx)
  const uy = fy * fy * (3 - 2 * fy)
  const a = hash(ix, iy)
  const b = hash(ix + 1, iy)
  const c = hash(ix, iy + 1)
  const d = hash(ix + 1, iy + 1)
  return (a + (b - a) * ux) * (1 - uy) + (c + (d - c) * ux) * uy
}
const smoothstep = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

/** The gust at a point, 0–1, matching `windGust` in the shaders. */
export function gustAt(x: number, z: number, t = WIND.uWindTime.value) {
  const d = WIND.uWindDir.value
  const qx = x * 0.045 - d.x * t * 0.18
  const qz = z * 0.045 - d.y * t * 0.18
  const g = noise(qx, qz) * 0.62 + noise(qx * 2.7 + 13.1, qz * 2.7 + 13.1) * 0.38
  return smoothstep(0.32, 0.86, g)
}

/** Wind strength felt at a point right now, 0–1+. */
export function windAt(x: number, z: number, t?: number) {
  return strength * (0.28 + 0.95 * gustAt(x, z, t))
}

export function windDirection() {
  return WIND.uWindDir.value
}

// ---------- putting it on materials ----------

export type WindOpts = {
  /**
   * Where the bend weight comes from:
   *  - 'height': local y above the origin, squared, times `scale` (grass, reeds, poles)
   *  - 'attr':   the geometry's `aWind` attribute, x = weight, y = phase (trees built by the generator)
   */
  mode?: 'height' | 'attr'
  /** Metres of offset per unit of weight at full gust. */
  scale?: number
  /** For 'height': the local height that counts as the tip (weight 1). */
  height?: number
  /** Leaf and cloth shiver, metres. */
  flutter?: number
}

/**
 * Bends a standard material's vertices in the world wind, keeping all of its
 * lighting. The bend is applied in world space after instancing, so the gust a
 * plant feels depends on where it stands. Returns the same material.
 */
export function windify<T extends THREE.Material>(material: T, opts: WindOpts = {}): T {
  const mode = opts.mode ?? 'height'
  const scale = (opts.scale ?? 0.25).toFixed(4)
  const flutter = (opts.flutter ?? 0).toFixed(4)
  const height = (opts.height ?? 1).toFixed(4)
  const prev = material.onBeforeCompile
  material.onBeforeCompile = (shader, renderer) => {
    prev?.call(material, shader, renderer)
    Object.assign(shader.uniforms, WIND)
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>\n${WIND_GLSL}\n${mode === 'attr' ? 'attribute vec2 aWind;' : ''}`)
      .replace(
        '#include <project_vertex>',
        /* glsl */ `
        vec4 mvPosition = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          mvPosition = instanceMatrix * mvPosition;
          float wPhase = instanceMatrix[3][0] * 0.37 + instanceMatrix[3][2] * 0.61;
          float wSize = length(instanceMatrix[1].xyz);
        #else
          float wPhase = modelMatrix[3][0] * 0.37 + modelMatrix[3][2] * 0.61;
          float wSize = 1.0;
        #endif
        ${mode === 'attr' ? 'float wWeight = aWind.x; wPhase += aWind.y;' : `float wWeight = clamp(transformed.y / ${height}, 0.0, 1.6); wWeight *= wWeight;`}
        mvPosition = modelMatrix * mvPosition;
        wSize *= length(modelMatrix[1].xyz);
        mvPosition.xyz += windOffset(mvPosition.xyz, wWeight * ${scale} * wSize, wPhase, ${flutter} * wSize * clamp(wWeight * 4.0, 0.0, 1.0));
        mvPosition = viewMatrix * mvPosition;
        gl_Position = projectionMatrix * mvPosition;
      `,
      )
  }
  const key = material.customProgramCacheKey?.bind(material)
  material.customProgramCacheKey = () => `${key ? key() : ''}|wind:${mode}:${scale}:${flutter}:${height}`
  return material
}

/**
 * A matching shadow-caster, so the shadow of a swaying tree sways with it
 * instead of standing still on the ground beneath. Pass the colour map of a
 * cut-out (leaf cards, grass) so its shadow has holes in it too.
 */
export function windDepth(opts: WindOpts & { map?: THREE.Texture | null; alphaTest?: number } = {}) {
  const m = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking })
  if (opts.map) {
    m.map = opts.map
    m.alphaTest = opts.alphaTest ?? 0.5
  }
  return windify(m, opts)
}
