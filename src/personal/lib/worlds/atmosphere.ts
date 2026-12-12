import * as THREE from 'three'
import type { Env } from './mood'

/**
 * The air.
 *
 * Linear fog — a colour that fades in between two distances — is the single
 * biggest reason real-time scenes look like dioramas. Real air is densest at
 * the ground and thins with height, so valleys fill with haze while ridges
 * stand clear above it; and it scatters sunlight forward, so looking towards a
 * low sun the distance turns gold while the opposite horizon stays blue-grey.
 *
 * This replaces three's fog chunk, for every material at once, with the
 * analytic integral of exponential height fog along the view ray plus a
 * forward-scattering sun lobe. Every surface, sprite, particle and the water
 * fade through the same air, and the sky dome uses the same function at the
 * horizon, so distant land melts into the sky instead of being cut out against
 * it.
 */

export const ATMO = {
  /** x: density at the base height, y: falloff per metre, z: base height, w: sun scatter. */
  uAtmo: { value: new THREE.Vector4(0.012, 0.018, 0, 0.7) },
  uAtmoSun: { value: new THREE.Vector3(0, 0.3, 1).normalize() },
  uAtmoSunCol: { value: new THREE.Color('#ffd6a0') },
}

/** How a world's air behaves, on top of its moods' fog colours and distances. */
export type AirSpec = {
  /** Metres for the haze to halve going up. Low for misty valleys, high for clear open country. */
  halfHeight?: number
  /** Height of the haze floor, usually the water or the ground. */
  base?: number
  /** Multiplies the density the mood's fog distances imply. */
  density?: number
  /** How strongly the air glows towards the sun. */
  scatter?: number
}

let installed = false

/**
 * Swaps three's fog chunks for the atmosphere. Done once, before any material
 * compiles; every material that has `fog: true` (the default) picks it up.
 */
export function installAtmosphere() {
  if (installed) return
  installed = true

  THREE.ShaderChunk.fog_pars_vertex = /* glsl */ `
    #ifdef USE_FOG
      varying float vFogDepth;
      varying vec3 vFogWorld;
    #endif
  `
  // The world position is recovered from the view-space one with the inverse
  // of the view rotation (its transpose), which works for every kind of object
  // three draws — meshes, instances, sprites, points — without each needing a
  // world-position varying of its own.
  THREE.ShaderChunk.fog_vertex = /* glsl */ `
    #ifdef USE_FOG
      vFogDepth = - mvPosition.z;
      vFogWorld = transpose(mat3(viewMatrix)) * (mvPosition.xyz - viewMatrix[3].xyz);
    #endif
  `
  THREE.ShaderChunk.fog_pars_fragment = /* glsl */ `
    #ifdef USE_FOG
      uniform vec3 fogColor;
      varying float vFogDepth;
      varying vec3 vFogWorld;
      #ifdef FOG_EXP2
        uniform float fogDensity;
      #else
        uniform float fogNear;
        uniform float fogFar;
      #endif
      uniform vec4 uAtmo;
      uniform vec3 uAtmoSun;
      uniform vec3 uAtmoSunCol;
      ${AIR_GLSL}
    #endif
  `
  THREE.ShaderChunk.fog_fragment = /* glsl */ `
    #ifdef USE_FOG
      #ifdef FOG_EXP2
        float fogNearA = 0.0;
      #else
        float fogNearA = fogNear;
      #endif
      vec4 air = airAlong(vFogWorld, fogNearA);
      #ifndef FOG_EXP2
        // A material that never received the atmosphere's uniforms falls back to plain fog.
        if (uAtmo.x <= 0.0) air = vec4(fogColor, smoothstep(fogNear, fogFar, vFogDepth));
      #endif
      gl_FragColor.rgb = mix(gl_FragColor.rgb, air.rgb, air.a);
    #endif
  `

  // Every material gets the shared uniforms when it compiles. Materials that
  // set their own onBeforeCompile chain to this one (see wind.ts), or are
  // given it explicitly with `withAir`.
  const base = THREE.Material.prototype.onBeforeCompile
  THREE.Material.prototype.onBeforeCompile = function (shader, renderer) {
    base.call(this, shader, renderer)
    Object.assign(shader.uniforms, ATMO)
  }
}

/** The air function, shared by the fog chunk, the water and the sky. */
export const AIR_GLSL = /* glsl */ `
  // Colour of the air along a view ray, and how much of the far end it hides.
  vec4 airAlong(vec3 wp, float startDist) {
    vec3 ro = cameraPosition;
    vec3 rd = wp - ro;
    float dist = length(rd);
    rd /= max(dist, 1e-4);
    float d = max(dist - startDist, 0.0);
    float a = uAtmo.x;
    float b = uAtmo.y;
    // Height of the point where the fog starts, above the haze floor.
    float h0 = ro.y + rd.y * startDist - uAtmo.z;
    float k = b * rd.y * d;
    float shape = abs(k) > 1e-3 ? (1.0 - exp(-k)) / k : 1.0 - 0.5 * k;
    float depth = a * exp(-b * max(h0, -40.0)) * d * shape;
    float amount = 1.0 - exp(-depth);
    float s = max(dot(rd, uAtmoSun), 0.0);
    // Forward scattering: a broad warm lobe and a tighter bright one round the sun.
    vec3 col = fogColor + uAtmoSunCol * (pow(s, 5.0) * 0.38 + pow(s, 36.0) * 0.7) * uAtmo.w;
    return vec4(col, amount);
  }
`

/** Points the air at a mood. Called whenever the light changes. */
export function setAir(env: Env, spec: AirSpec = {}) {
  const m = env.mood
  // The palettes were tuned for linear fog between fogNear and fogFar; this
  // density puts about 94% of the haze in place by fogFar, at the haze floor.
  const span = Math.max(20, m.fogFar - m.fogNear)
  const density = (2.8 / span) * (spec.density ?? 1)
  const half = spec.halfHeight ?? 45
  ATMO.uAtmo.value.set(density, Math.LN2 / half, spec.base ?? 0, 0)
  // The air glows towards a low sun far more than a high one, and hardly at all by moonlight.
  const low = 1 - THREE.MathUtils.smoothstep(m.sunEl, 4, 40)
  const day = 1 - m.stars * 0.85
  ATMO.uAtmo.value.w = (spec.scatter ?? 1) * (0.35 + low * 0.9) * day
  ATMO.uAtmoSun.value.copy(env.sunDir)
  ATMO.uAtmoSunCol.value.copy(env.sunGlow).lerp(env.sunColor, 0.4)
}

/**
 * For a ShaderMaterial that draws its own fog: merges the fog uniforms three
 * refreshes from the scene with the atmosphere's shared ones.
 */
export function airUniforms() {
  return { ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog), ...ATMO }
}
