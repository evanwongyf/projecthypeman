import * as THREE from 'three'

/**
 * A world's light. Each world keys three or four of these — dawn, day, dusk,
 * night — and the viewer's single slider walks continuously between them, so
 * every position on the slider is a hand-picked palette rather than a physical
 * sun model that happens to look muddy at 4pm.
 */
export type Mood = {
  name: string
  /** Sky dome: colour overhead, colour at the horizon, and the glow around the sun. */
  skyTop: string
  skyLow: string
  sunGlow: string
  fog: string
  fogNear: number
  fogFar: number
  /** Sun position in degrees: compass angle, then height above the horizon. */
  sunAz: number
  sunEl: number
  sunColor: string
  sunInt: number
  hemiSky: string
  hemiGround: string
  hemiInt: number
  /** 0 = no stars, 1 = full night sky. */
  stars: number
  exposure: number
  /** How hard lanterns, fireflies and other emissive things bloom. */
  bloom: number
  /** Multiplies the world's breeze. */
  wind?: number
  /** Overrides the world's cloud cover, 0–1. */
  cloud?: number
}

/** A mood with its colours and sun resolved into objects the shaders can take. */
export type Env = {
  mood: Mood
  skyTop: THREE.Color
  skyLow: THREE.Color
  sunGlow: THREE.Color
  fog: THREE.Color
  sunColor: THREE.Color
  /** Unit vector from the scene towards the sun. */
  sunDir: THREE.Vector3
}

const mixHex = (a: string, b: string, k: number, out: THREE.Color) =>
  out.setStyle(a).lerp(new THREE.Color(b), k)

const lerp = (a: number, b: number, k: number) => a + (b - a) * k

/** Blends two keyed moods. Angles are blended the short way round the compass. */
export function blendMood(a: Mood, b: Mood, k: number): Mood {
  const c = new THREE.Color()
  const hex = (x: string, y: string) => `#${mixHex(x, y, k, c).getHexString()}`
  let dAz = ((b.sunAz - a.sunAz + 540) % 360) - 180
  return {
    name: k < 0.5 ? a.name : b.name,
    skyTop: hex(a.skyTop, b.skyTop),
    skyLow: hex(a.skyLow, b.skyLow),
    sunGlow: hex(a.sunGlow, b.sunGlow),
    fog: hex(a.fog, b.fog),
    fogNear: lerp(a.fogNear, b.fogNear, k),
    fogFar: lerp(a.fogFar, b.fogFar, k),
    sunAz: a.sunAz + dAz * k,
    sunEl: lerp(a.sunEl, b.sunEl, k),
    sunColor: hex(a.sunColor, b.sunColor),
    sunInt: lerp(a.sunInt, b.sunInt, k),
    hemiSky: hex(a.hemiSky, b.hemiSky),
    hemiGround: hex(a.hemiGround, b.hemiGround),
    hemiInt: lerp(a.hemiInt, b.hemiInt, k),
    stars: lerp(a.stars, b.stars, k),
    exposure: lerp(a.exposure, b.exposure, k),
    bloom: lerp(a.bloom, b.bloom, k),
    wind: lerp(a.wind ?? 1, b.wind ?? 1, k),
    cloud: a.cloud === undefined && b.cloud === undefined ? undefined : lerp(a.cloud ?? 0.4, b.cloud ?? 0.4, k),
  }
}

/** Picks the pair of keys a 0–1 slider position falls between and blends them. */
export function moodAt(keys: Mood[], t: number): Mood {
  if (keys.length === 1) return keys[0]
  const x = Math.min(0.999999, Math.max(0, t)) * (keys.length - 1)
  const i = Math.floor(x)
  return blendMood(keys[i], keys[i + 1], x - i)
}

export function resolveEnv(mood: Mood): Env {
  const az = (mood.sunAz * Math.PI) / 180
  const el = (mood.sunEl * Math.PI) / 180
  return {
    mood,
    skyTop: new THREE.Color(mood.skyTop),
    skyLow: new THREE.Color(mood.skyLow),
    sunGlow: new THREE.Color(mood.sunGlow),
    fog: new THREE.Color(mood.fog),
    sunColor: new THREE.Color(mood.sunColor),
    sunDir: new THREE.Vector3(
      Math.cos(el) * Math.sin(az),
      Math.sin(el),
      Math.cos(el) * Math.cos(az),
    ).normalize(),
  }
}
