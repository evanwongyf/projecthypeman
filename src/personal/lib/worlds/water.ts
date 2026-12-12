import * as THREE from 'three'
import type { Env } from './mood'
import { airUniforms } from './atmosphere'
import { WIND } from './wind'

const RIPPLES = 8
const WAVES = 6

/** A swell: compass direction in degrees, wavelength in metres, height in metres. */
type Wave = [number, number, number]

/** Wave sets by kind of water, longest first. */
const SEAS: Record<string, { waves: Wave[]; steep: number; chop: number }> = {
  pond: { waves: [[30, 3.2, 0.006], [110, 2.1, 0.004], [-40, 1.4, 0.003], [200, 4.5, 0.005], [75, 1.1, 0.002], [-120, 2.7, 0.003]], steep: 0.25, chop: 0.35 },
  lake: { waves: [[24, 16, 0.045], [-18, 9.5, 0.03], [61, 6.2, 0.022], [-57, 4.1, 0.014], [8, 2.6, 0.009], [95, 1.9, 0.006]], steep: 0.55, chop: 0.8 },
  bay: { waves: [[12, 24, 0.09], [-24, 14, 0.06], [40, 8.5, 0.045], [-50, 5.2, 0.03], [18, 3.1, 0.016], [80, 2.2, 0.01]], steep: 0.7, chop: 1.15 },
  sea: { waves: [[10, 48, 0.22], [-15, 27, 0.14], [32, 15, 0.08], [-40, 8.2, 0.045], [22, 4.6, 0.022], [70, 2.8, 0.012]], steep: 0.75, chop: 1.1 },
}

export type WaterOpts = {
  /** Radius of the sheet. */
  radius?: number
  kind?: keyof typeof SEAS
  /** The colour light picks up inside the water, at full daylight. */
  deep?: string
  /** The colour of thin water over a bright bed, for crests and the shallows. */
  shallow?: string
  /** How murky: 1 = a clear lake, 3 = a canal. */
  murk?: number
  /** Width in metres of the foam line along the shore. 0 for none. */
  foam?: number
  /** Real reflections and refraction. Off for small or secondary water. */
  capture?: boolean
  /** How far down through the water the capture looks. */
  reach?: number
}

/** A tileable normal map of fine capillary ripples, made from waves with whole-number periods. */
function rippleNormals(size = 256) {
  const data = new Uint8Array(size * size * 4)
  const waves: [number, number, number, number][] = []
  let seed = 7
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
  for (let i = 0; i < 40; i++) {
    const k = 2 + Math.floor(rnd() * 20)
    const a = rnd() * Math.PI * 2
    const kx = Math.round(Math.cos(a) * k)
    const ky = Math.round(Math.sin(a) * k)
    if (!kx && !ky) continue
    waves.push([kx, ky, 1 / Math.pow(Math.hypot(kx, ky), 1.25), rnd() * Math.PI * 2])
  }
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      let dx = 0
      let dy = 0
      const u = x / size
      const v = y / size
      for (const [kx, ky, amp, ph] of waves) {
        const c = Math.cos(Math.PI * 2 * (kx * u + ky * v) + ph) * amp
        dx += c * kx
        dy += c * ky
      }
      dx *= 0.06
      dy *= 0.06
      const len = Math.hypot(dx, dy, 1)
      const i = (y * size + x) * 4
      data[i] = Math.round((-dx / len * 0.5 + 0.5) * 255)
      data[i + 1] = Math.round((-dy / len * 0.5 + 0.5) * 255)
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

let sharedNormals: THREE.DataTexture | null = null

/**
 * A disc of mesh whose rings grow further apart with distance, so the swell
 * near the camera has vertices every few centimetres while the far water
 * costs almost nothing.
 */
function radialSheet(radius: number) {
  const segs = 192
  const rings: number[] = [0]
  let r = 0.35
  while (r < radius) {
    rings.push(r)
    r *= 1.045
    r += 0.08
  }
  rings.push(radius)
  const pos: number[] = []
  const idx: number[] = []
  pos.push(0, 0, 0)
  for (let i = 1; i < rings.length; i++) {
    for (let s = 0; s < segs; s++) {
      const a = (s / segs) * Math.PI * 2
      pos.push(Math.cos(a) * rings[i], 0, Math.sin(a) * rings[i])
    }
  }
  for (let s = 0; s < segs; s++) idx.push(0, 1 + ((s + 1) % segs), 1 + s)
  for (let i = 1; i < rings.length - 1; i++) {
    const a0 = 1 + (i - 1) * segs
    const b0 = 1 + i * segs
    for (let s = 0; s < segs; s++) {
      const s1 = (s + 1) % segs
      idx.push(a0 + s, a0 + s1, b0 + s, a0 + s1, b0 + s1, b0 + s)
    }
  }
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  geo.setIndex(idx)
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), radius)
  return geo
}

/**
 * Water.
 *
 * The surface is a sum of Gerstner waves — each one moves the water in little
 * circles, so crests sharpen and troughs flatten the way real swell does — with
 * the identical sum on the CPU for anything that floats. On top of that, three
 * scrolling layers of a tileable ripple map, pushed by the world's wind.
 *
 * What makes it read as water rather than as blue glass is everything under
 * and over it, so before each frame it captures two views at half resolution:
 *
 * - the scene with the water removed, with its depth, which gives refraction
 *   (the bed seen bent through the ripples), depth (light is absorbed red
 *   first, so shallows are clear and the deep goes teal then dark), caustics
 *   dancing on the bed, and foam where the water thins against the shore;
 * - the scene seen from below the surface, for a true mirror image of the
 *   banks and sky, broken up by the ripples.
 *
 * They are mixed by Fresnel, so you see into the water at your feet and see the
 * sky in it towards the horizon, and the sun lays down a glitter path.
 */
export class Water {
  readonly mesh: THREE.Mesh
  private next = 0
  private kind: (typeof SEAS)[string]
  private capturing: boolean
  private rtReflect: THREE.WebGLRenderTarget | null = null
  private rtRefract: THREE.WebGLRenderTarget | null = null
  private mirror = new THREE.PerspectiveCamera()
  private reach: number
  private material: THREE.ShaderMaterial
  private deepBase: THREE.Color
  private shallowBase: THREE.Color
  readonly u = {
    ...airUniforms(),
    uTime: { value: 0 },
    uWaves: { value: Array.from({ length: WAVES }, () => new THREE.Vector4()) },
    uSteep: { value: 0.5 },
    uChop: { value: 1 },
    uRipple: { value: Array.from({ length: RIPPLES }, () => new THREE.Vector4(0, 0, -99, 0)) },
    uNormalMap: { value: null as THREE.Texture | null },
    uReflect: { value: null as THREE.Texture | null },
    uRefract: { value: null as THREE.Texture | null },
    uDepth: { value: null as THREE.Texture | null },
    uReflMat: { value: new THREE.Matrix4() },
    uScreen: { value: new THREE.Vector2(1, 1) },
    uClip: { value: new THREE.Vector2(0.3, 150) },
    uCamFwd: { value: new THREE.Vector3(0, 0, -1) },
    uDeep: { value: new THREE.Color() },
    uShallow: { value: new THREE.Color() },
    uAbsorb: { value: new THREE.Vector3(0.42, 0.1, 0.075) },
    uSkyTop: { value: new THREE.Color() },
    uSkyLow: { value: new THREE.Color() },
    uSun: { value: new THREE.Vector3(0, 0.4, 1) },
    uSunCol: { value: new THREE.Color() },
    uAmbient: { value: new THREE.Color() },
    uFoam: { value: 0.6 },
    uNight: { value: 0 },
    uWindDir: WIND.uWindDir,
    uWindStrength: WIND.uWindStrength,
  }

  constructor(opts: WaterOpts = {}) {
    this.kind = SEAS[opts.kind ?? 'lake']
    this.capturing = opts.capture !== false
    this.reach = opts.reach ?? 140
    this.deepBase = new THREE.Color(opts.deep ?? '#0d2230')
    this.shallowBase = new THREE.Color(opts.shallow ?? '#3f8a8a')
    const murk = opts.murk ?? 1
    this.u.uAbsorb.value.set(0.42, 0.085, 0.07).multiplyScalar(murk)
    this.u.uFoam.value = opts.foam ?? 0.6
    this.u.uSteep.value = this.kind.steep
    this.u.uChop.value = this.kind.chop
    this.kind.waves.forEach(([deg, len, amp], i) => {
      const a = (deg * Math.PI) / 180
      this.u.uWaves.value[i].set(Math.cos(a), Math.sin(a), len, amp)
    })
    sharedNormals ??= rippleNormals()
    this.u.uNormalMap.value = sharedNormals

    this.material = new THREE.ShaderMaterial({
      uniforms: this.u,
      fog: true,
      defines: this.capturing ? { CAPTURE: 1 } : {},
      vertexShader: /* glsl */ `
        #define WAVES ${WAVES}
        #define RIPPLES ${RIPPLES}
        #include <fog_pars_vertex>
        uniform float uTime;
        uniform vec4 uWaves[WAVES];
        uniform float uSteep;
        uniform float uChop;
        uniform vec4 uRipple[RIPPLES];
        uniform mat4 uReflMat;
        varying vec3 vWorld;
        varying vec3 vNorm;
        varying float vCrest;
        varying vec4 vRefl;
        varying float vViewZ;

        void main() {
          vec4 w0 = modelMatrix * vec4(position, 1.0);
          vec2 p = w0.xz;
          float camDist = length(cameraPosition.xz - p);
          vec3 disp = vec3(0.0);
          vec3 n = vec3(0.0, 1.0, 0.0);
          for (int i = 0; i < WAVES; i++) {
            vec4 w = uWaves[i];
            float L = w.z;
            // Short waves fade out with distance before the mesh is too coarse to carry them.
            float fade = clamp(1.6 - camDist / (L * 14.0), 0.0, 1.0);
            float A = w.w * uChop * fade;
            float k = 6.2831853 / L;
            float c = sqrt(9.81 / k);
            float f = k * (dot(w.xy, p) - c * uTime);
            float s = sin(f);
            float co = cos(f);
            // The orbit's sideways reach: sharp crests, never looping over.
            float qa = min(uSteep / (float(WAVES) * k), A * 2.0) * fade;
            disp.x += w.x * qa * co;
            disp.z += w.y * qa * co;
            disp.y += A * s;
            n.x -= w.x * k * A * co;
            n.z -= w.y * k * A * co;
            n.y -= k * qa * s;
          }
          for (int i = 0; i < RIPPLES; i++) {
            vec4 r = uRipple[i];
            if (r.w <= 0.0) continue;
            float age = uTime - r.z;
            if (age < 0.0 || age > 9.0) continue;
            float d = length(p - r.xy);
            float front = age * 2.1;
            float env = exp(-abs(d - front) * 0.9) * exp(-age * 0.42) * r.w;
            disp.y += sin((d - front) * 4.4) * env * 0.12;
          }
          vec3 wp = w0.xyz + disp;
          vCrest = disp.y;
          vWorld = wp;
          vNorm = n;
          vRefl = uReflMat * vec4(wp, 1.0);
          vec4 mvPosition = viewMatrix * vec4(wp, 1.0);
          vViewZ = -mvPosition.z;
          gl_Position = projectionMatrix * mvPosition;
          #include <fog_vertex>
        }
      `,
      fragmentShader: /* glsl */ `
        #define RIPPLES ${RIPPLES}
        #include <fog_pars_fragment>
        uniform float uTime;
        uniform vec4 uRipple[RIPPLES];
        uniform sampler2D uNormalMap;
        uniform sampler2D uReflect;
        uniform sampler2D uRefract;
        uniform sampler2D uDepth;
        uniform vec2 uScreen;
        uniform vec2 uClip;
        uniform vec3 uCamFwd;
        uniform vec3 uDeep;
        uniform vec3 uShallow;
        uniform vec3 uAbsorb;
        uniform vec3 uSkyTop;
        uniform vec3 uSkyLow;
        uniform vec3 uSun;
        uniform vec3 uSunCol;
        uniform vec3 uAmbient;
        uniform float uFoam;
        uniform float uNight;
        uniform float uChop;
        uniform vec2 uWindDir;
        uniform float uWindStrength;
        varying vec3 vWorld;
        varying vec3 vNorm;
        varying float vCrest;
        varying vec4 vRefl;
        varying float vViewZ;

        float hash12(vec2 p) {
          vec3 q = fract(vec3(p.xyx) * 0.1031);
          q += dot(q, q.yzx + 33.33);
          return fract((q.x + q.y) * q.z);
        }
        float vnoise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(mix(hash12(i), hash12(i + vec2(1, 0)), u.x), mix(hash12(i + vec2(0, 1)), hash12(i + vec2(1, 1)), u.x), u.y);
        }
        vec2 slopeAt(vec2 uv) {
          vec3 t = texture2D(uNormalMap, uv).xyz * 2.0 - 1.0;
          return t.xy / max(t.z, 0.2);
        }
        float linearDepth(float d) {
          float z = d * 2.0 - 1.0;
          return 2.0 * uClip.x * uClip.y / (uClip.y + uClip.x - z * (uClip.y - uClip.x));
        }
        // Caustics: the bright web of focused light on a shallow bed.
        float caustic(vec2 p, float t) {
          float c = 0.0;
          vec2 q = p * 0.9;
          for (int i = 0; i < 3; i++) {
            q += vec2(sin(q.y * 1.7 + t * 0.9), cos(q.x * 1.5 - t * 0.7)) * 0.45;
            c += abs(sin(q.x * 2.1 + t) * sin(q.y * 2.3 - t * 0.8));
          }
          return pow(1.0 - clamp(c / 3.0, 0.0, 1.0), 6.0) * 4.0;
        }

        void main() {
          vec3 V = cameraPosition - vWorld;
          float dist = length(V);
          V /= dist;
          float near = exp(-dist * 0.016);

          // ---- the surface normal: swell, then three layers of ripples ----
          vec3 base = normalize(vNorm);
          vec2 slope = base.xz / base.y;
          vec2 wd = uWindDir;
          vec2 wc = vec2(-wd.y, wd.x);
          float rough = 0.55 + uWindStrength * 0.9;
          slope += slopeAt(vWorld.xz * 0.075 + wd * uTime * 0.03) * 0.55 * rough;
          slope += slopeAt(vWorld.xz * 0.19 - wc * uTime * 0.045 + 0.37) * 0.38 * rough * (0.35 + near * 0.65);
          slope += slopeAt(vWorld.xz * 0.47 + (wd + wc) * uTime * 0.07 + 0.71) * 0.22 * rough * near;
          slope *= uChop * 0.55 + 0.25;
          for (int i = 0; i < RIPPLES; i++) {
            vec4 r = uRipple[i];
            if (r.w <= 0.0) continue;
            float age = uTime - r.z;
            if (age < 0.0 || age > 9.0) continue;
            vec2 dv = vWorld.xz - r.xy;
            float d = length(dv) + 1e-3;
            float front = age * 2.1;
            float env = exp(-abs(d - front) * 0.9) * exp(-age * 0.42) * r.w;
            slope -= dv / d * cos((d - front) * 4.4) * 4.4 * env * 0.12;
          }
          vec3 N = normalize(vec3(-slope.x, 1.0, -slope.y));
          float NdotV = max(dot(N, V), 0.0);
          float F = 0.02 + 0.98 * pow(1.0 - NdotV, 5.0);

          // ---- what is reflected ----
          vec3 R = reflect(-V, N);
          vec3 skyR = mix(uSkyLow, uSkyTop, pow(clamp(R.y, 0.0, 1.0), 0.6));
          #ifdef CAPTURE
            vec2 ruv = vRefl.xy / vRefl.w + N.xz * 0.06 * (0.3 + near);
            vec3 refl = texture2D(uReflect, clamp(ruv, 0.001, 0.999)).rgb;
          #else
            vec3 refl = skyR;
          #endif

          // ---- what is seen through ----
          vec2 suv = gl_FragCoord.xy / uScreen;
          #ifdef CAPTURE
            vec2 off = N.xz * 0.035 * (0.4 + near);
            float sceneZ = linearDepth(texture2D(uDepth, suv + off).r);
            if (sceneZ < vViewZ) {
              off = vec2(0.0);
              sceneZ = linearDepth(texture2D(uDepth, suv).r);
            }
            float thick = max(sceneZ - vViewZ, 0.0);
            float cosA = max(dot(-V, uCamFwd), 0.15);
            float along = thick / cosA;
            if (sceneZ > uClip.y * 0.98) along = 400.0;
            vec3 floorPos = vWorld - V * along;
            float vdepth = max(vWorld.y - floorPos.y, 0.0);
            vec3 below = texture2D(uRefract, suv + off).rgb;
            float sunUp = clamp(uSun.y * 3.0, 0.0, 1.0) * (1.0 - uNight);
            below *= 1.0 + caustic(floorPos.xz, uTime * 1.3) * 0.45 * sunUp * exp(-vdepth * 0.7) * smoothstep(0.0, 0.25, vdepth);
            vec3 T = exp(-uAbsorb * along);
            vec3 water = below * T + uDeep * (1.0 - T);
          #else
            float vdepth = 4.0;
            vec3 water = uDeep * (0.85 + 0.3 * NdotV);
          #endif

          // Light passing through the thin tops of the swell.
          float sunBehind = pow(max(dot(-V, uSun), 0.0), 3.0);
          water += uShallow * max(vCrest, 0.0) * (1.2 + sunBehind * 3.0) * (1.0 - uNight * 0.8);

          vec3 col = mix(water, refl, F);

          // ---- the sun: a tight glint and a broad sheen ----
          vec3 H = normalize(uSun + V);
          float nh = max(dot(N, H), 0.0);
          float a1 = 0.006;
          float d1 = nh * nh * (a1 - 1.0) + 1.0;
          float a2 = 0.05;
          float d2 = nh * nh * (a2 - 1.0) + 1.0;
          float spec = a1 / (3.14159 * d1 * d1) * 0.6 + a2 / (3.14159 * d2 * d2) * 0.25;
          float horizon = smoothstep(-0.02, 0.06, uSun.y);
          col += uSunCol * spec * (0.02 + 0.98 * pow(1.0 - max(dot(H, V), 0.0), 5.0)) * horizon * 2.2;

          // ---- foam: along the shore, and on the steeper crests ----
          float fn = vnoise(vWorld.xz * 2.2 + wd * uTime * 0.25) * 0.6 + vnoise(vWorld.xz * 6.0 - uTime * 0.3) * 0.4;
          float shore = 1.0 - smoothstep(0.0, uFoam, vdepth);
          float bands = 0.5 + 0.5 * sin(vdepth / max(uFoam, 0.01) * 9.0 - uTime * 1.6);
          float foam = smoothstep(0.45, 0.75, fn * (0.6 + bands * 0.6) * shore * 1.4);
          foam += smoothstep(0.5, 0.9, fn) * smoothstep(0.06, 0.16, vCrest) * uChop * 0.6;
          foam = clamp(foam, 0.0, 1.0) * (uFoam > 0.0 ? 1.0 : 0.0);
          vec3 foamCol = uAmbient + uSunCol * max(uSun.y, 0.0) * 0.8;
          col = mix(col, foamCol, foam * 0.85);

          gl_FragColor = vec4(col, 1.0);
          #include <fog_fragment>
        }
      `,
    })

    this.mesh = new THREE.Mesh(radialSheet(opts.radius ?? 220), this.material)
    this.mesh.frustumCulled = false
    this.mesh.receiveShadow = false
    this.mesh.userData.capture = this
  }

  apply(env: Env) {
    const night = env.mood.stars
    const day = 1 - night
    const u = this.u
    u.uSkyLow.value.copy(env.skyLow)
    u.uSkyTop.value.copy(env.skyTop)
    u.uSun.value.copy(env.sunDir)
    u.uSunCol.value.copy(env.sunColor).multiplyScalar(env.mood.sunInt * 0.55)
    u.uNight.value = night
    // The water's own colour is light scattered back out of it: it dims with the day.
    const light = 0.08 + 0.92 * Math.pow(day, 1.4) * THREE.MathUtils.smoothstep(env.mood.sunEl, -4, 22)
    u.uDeep.value.copy(this.deepBase).lerp(env.skyTop, 0.12).multiplyScalar(0.35 + light * 0.9)
    u.uShallow.value.copy(this.shallowBase).multiplyScalar(0.15 * light)
    u.uAmbient.value.copy(env.skyLow).lerp(env.skyTop, 0.5).multiplyScalar(0.55 * (0.2 + day * 0.8))
  }

  tick(t: number) {
    this.u.uTime.value = t
  }

  /** Starts a ring spreading from a point on the surface. */
  ripple(x: number, z: number, strength = 1) {
    const slot = this.u.uRipple.value[this.next++ % RIPPLES]
    slot.set(x, z, this.u.uTime.value, strength)
  }

  /** The surface height the shader draws at a point, for anything that floats. */
  heightAt(x: number, z: number, t = this.u.uTime.value) {
    let h = this.mesh.position.y
    for (const [deg, len, amp] of this.kind.waves) {
      const a = (deg * Math.PI) / 180
      const k = (Math.PI * 2) / len
      const c = Math.sqrt(9.81 / k)
      h += amp * this.kind.chop * Math.sin(k * (Math.cos(a) * x + Math.sin(a) * z - c * t))
    }
    return h
  }

  /**
   * Renders the two views the surface needs. Called by the viewer before each
   * frame; `detail` off skips both and the shader falls back to the sky.
   */
  capture(renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.PerspectiveCamera, detail: boolean) {
    const want = this.capturing && detail
    if (want !== ('CAPTURE' in this.material.defines)) {
      if (want) this.material.defines.CAPTURE = 1
      else delete this.material.defines.CAPTURE
      this.material.needsUpdate = true
    }
    const size = renderer.getDrawingBufferSize(new THREE.Vector2())
    this.u.uScreen.value.copy(size)
    camera.getWorldDirection(this.u.uCamFwd.value)
    if (!want) return

    const w = Math.max(2, Math.floor(size.x / 2))
    const h = Math.max(2, Math.floor(size.y / 2))
    if (!this.rtRefract || this.rtRefract.width !== w || this.rtRefract.height !== h) {
      this.rtRefract?.dispose()
      this.rtReflect?.dispose()
      this.rtRefract = new THREE.WebGLRenderTarget(w, h, {
        type: THREE.HalfFloatType,
        depthTexture: new THREE.DepthTexture(w, h),
      })
      this.rtReflect = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType })
      this.u.uRefract.value = this.rtRefract.texture
      this.u.uDepth.value = this.rtRefract.depthTexture
      this.u.uReflect.value = this.rtReflect.texture
    }

    const prevTarget = renderer.getRenderTarget()
    this.mesh.visible = false

    // Through the water: the same camera, a shorter reach.
    const far = camera.far
    camera.far = Math.min(far, this.reach)
    camera.updateProjectionMatrix()
    this.u.uClip.value.set(camera.near, camera.far)
    renderer.setRenderTarget(this.rtRefract)
    renderer.clear()
    renderer.render(scene, camera)
    camera.far = far
    camera.updateProjectionMatrix()

    // In the water: the camera mirrored through the surface, clipped at it.
    if (this.mirrorCamera(camera)) {
      renderer.setRenderTarget(this.rtReflect)
      renderer.clear()
      renderer.render(scene, this.mirror)
    }

    this.mesh.visible = true
    renderer.setRenderTarget(prevTarget)
  }

  private mirrorCamera(camera: THREE.PerspectiveCamera) {
    const level = this.mesh.position.y
    const normal = new THREE.Vector3(0, 1, 0)
    const camPos = new THREE.Vector3().setFromMatrixPosition(camera.matrixWorld)
    if (camPos.y < level) return false
    const plane = new THREE.Vector3(camPos.x, level, camPos.z)

    const rot = new THREE.Matrix4().extractRotation(camera.matrixWorld)
    const look = new THREE.Vector3(0, 0, -1).applyMatrix4(rot).add(camPos)
    const view = plane.clone().sub(camPos).reflect(normal).negate().add(plane)
    const target = plane.clone().sub(look).reflect(normal).negate().add(plane)

    const m = this.mirror
    m.position.copy(view)
    m.up.set(0, 1, 0).applyMatrix4(rot).reflect(normal)
    m.lookAt(target)
    m.far = camera.far
    m.near = camera.near
    m.updateMatrixWorld()
    m.projectionMatrix.copy(camera.projectionMatrix)

    this.u.uReflMat.value
      .set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1)
      .multiply(m.projectionMatrix)
      .multiply(m.matrixWorldInverse)

    // Oblique near plane: nothing below the surface ends up in the reflection.
    const p = new THREE.Plane().setFromNormalAndCoplanarPoint(normal, new THREE.Vector3(0, level - 0.05, 0))
    p.applyMatrix4(m.matrixWorldInverse)
    const clip = new THREE.Vector4(p.normal.x, p.normal.y, p.normal.z, p.constant)
    const e = m.projectionMatrix.elements
    const q = new THREE.Vector4(
      (Math.sign(clip.x) + e[8]) / e[0],
      (Math.sign(clip.y) + e[9]) / e[5],
      -1,
      (1 + e[10]) / e[14],
    )
    clip.multiplyScalar(2 / clip.dot(q))
    e[2] = clip.x
    e[6] = clip.y
    e[10] = clip.z + 1
    e[14] = clip.w
    m.projectionMatrixInverse.copy(m.projectionMatrix).invert()
    return true
  }

  dispose() {
    this.mesh.geometry.dispose()
    this.material.dispose()
    this.rtRefract?.depthTexture?.dispose()
    this.rtRefract?.dispose()
    this.rtReflect?.dispose()
  }
}
