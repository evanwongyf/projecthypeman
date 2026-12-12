import * as THREE from 'three'
import type { Env } from './mood'
import { ATMO, AIR_GLSL } from './atmosphere'
import { WIND } from './wind'

/** How a world's sky is dressed: how much cloud, and what kind. */
export type CloudSpec = {
  /** 0 = clear, 1 = overcast. */
  cover?: number
  /** Thickness of each cloud: 0.3 wispy, 1 heavy cumulus. */
  density?: number
  /** World units the pattern spans; bigger is broader cloud. */
  scale?: number
  /** Drift speed multiplier. */
  speed?: number
}

/**
 * The sky: one inward-facing sphere drawn behind everything.
 *
 * It holds a gradient, the haze band at the horizon (the same air function the
 * land fades through, so the two meet without a seam), a sun or moon disc with
 * its halo, stars, and a layer of clouds. The clouds are noise projected onto a
 * plane high overhead, so they shrink and crowd together towards the horizon as
 * real ones do; each is lit by marching a couple of samples towards the sun,
 * which gives them dark bellies and bright rims when the sun is behind them,
 * and they drift downwind with the same wind that moves the trees.
 *
 * The same material, minus the twinkle, is rendered into the environment map
 * that lights every surface, so the water reflects the clouds that are really
 * there.
 */
export class Sky {
  readonly mesh: THREE.Mesh
  /** A copy that lives in its own scene, for baking the environment light. */
  readonly envMesh: THREE.Mesh
  readonly u = {
    uTop: { value: new THREE.Color('#2b5f9c') },
    uLow: { value: new THREE.Color('#cfe0ea') },
    uGlow: { value: new THREE.Color('#ffd7a3') },
    uSun: { value: new THREE.Vector3(0, 0.4, 1) },
    uSunCol: { value: new THREE.Color('#ffffff') },
    uStars: { value: 0 },
    uTime: { value: 0 },
    uCloud: { value: new THREE.Vector4(0.45, 0.7, 1, 1) },
    uCloudLit: { value: new THREE.Color('#ffffff') },
    uCloudDark: { value: new THREE.Color('#8b96a8') },
    fogColor: { value: new THREE.Color('#9fa8bb') },
    uWindDir: WIND.uWindDir,
    uWindTime: WIND.uWindTime,
    ...ATMO,
  }

  constructor(radius = 900) {
    const make = (env: boolean) =>
      new THREE.ShaderMaterial({
        uniforms: this.u,
        side: THREE.BackSide,
        depthWrite: false,
        // Alpha 0 marks sky pixels for the light-shafts pass.
        blending: THREE.NoBlending,
        fog: false,
        defines: env ? { ENV: 1 } : {},
        vertexShader: /* glsl */ `
          varying vec3 vDir;
          void main() {
            vDir = position;
            vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            gl_Position = p.xyww;
          }
        `,
        fragmentShader: /* glsl */ `
          uniform vec3 uTop;
          uniform vec3 uLow;
          uniform vec3 uGlow;
          uniform vec3 uSun;
          uniform vec3 uSunCol;
          uniform float uStars;
          uniform float uTime;
          uniform vec4 uCloud;
          uniform vec3 uCloudLit;
          uniform vec3 uCloudDark;
          uniform vec3 fogColor;
          uniform vec4 uAtmo;
          uniform vec3 uAtmoSun;
          uniform vec3 uAtmoSunCol;
          uniform vec2 uWindDir;
          uniform float uWindTime;
          varying vec3 vDir;

          float hash12(vec2 p) {
            vec3 q = fract(vec3(p.xyx) * 0.1031);
            q += dot(q, q.yzx + 33.33);
            return fract((q.x + q.y) * q.z);
          }
          float hash13(vec3 p) {
            p = fract(p * 0.1031);
            p += dot(p, p.yzx + 33.33);
            return fract((p.x + p.y) * p.z);
          }
          float vnoise(vec2 p) {
            vec2 i = floor(p);
            vec2 f = fract(p);
            vec2 u = f * f * (3.0 - 2.0 * f);
            return mix(mix(hash12(i), hash12(i + vec2(1, 0)), u.x), mix(hash12(i + vec2(0, 1)), hash12(i + vec2(1, 1)), u.x), u.y);
          }
          float fbm(vec2 p, int oct) {
            float s = 0.0;
            float a = 0.5;
            mat2 r = mat2(0.8, -0.6, 0.6, 0.8);
            for (int i = 0; i < 6; i++) {
              if (i >= oct) break;
              s += vnoise(p) * a;
              p = r * p * 2.03 + 11.7;
              a *= 0.5;
            }
            return s;
          }
          // Cloud density at a point on the cloud plane.
          float cloud(vec2 p, int oct) {
            float n = fbm(p, oct);
            // Big shapes: a slower, broader field decides where clouds may form.
            float shape = vnoise(p * 0.23 + 3.1) * 0.6 + vnoise(p * 0.11 - 7.0) * 0.4;
            float cover = uCloud.x;
            float c = n * 0.75 + shape * 0.45 - (1.0 - cover) * 0.75;
            return clamp(c * 2.6, 0.0, 1.0);
          }

          ${AIR_GLSL.replace('vec3 ro = cameraPosition;', 'vec3 ro = vec3(0.0, 8.0, 0.0);')}

          void main() {
            vec3 d = normalize(vDir);
            // Real skies turn blue quickly above the horizon: most of the
            // gradient happens in the first thirty degrees.
            float up = clamp(d.y, 0.0, 1.0);
            vec3 col = mix(uLow, uTop, pow(up, 0.5)) * (1.0 + 0.35 * (1.0 - uStars));

            float sd = max(dot(d, normalize(uSun)), 0.0);
            col += uGlow * pow(sd, 5.0) * 0.28;
            col += uGlow * pow(sd, 64.0) * 0.6;
            // The disc: hard-edged, bright enough to bloom.
            float disc = smoothstep(0.99935, 0.99965, sd);
            col += uGlow * disc * mix(9.0, 3.0, uStars);

            if (uStars > 0.002 && d.y > 0.0) {
              vec3 cell = floor(d * 340.0);
              float s = hash13(cell);
              #ifdef ENV
                float twinkle = 0.8;
              #else
                float twinkle = 0.55 + 0.45 * sin(uTime * 1.7 + s * 97.0);
              #endif
              float v = smoothstep(0.9975, 0.99995, s) * twinkle;
              v *= uStars * smoothstep(0.0, 0.3, d.y);
              col += vec3(v, v * 1.02, v * 1.18) * 2.6;
              // The faint band of the galaxy.
              float band = exp(-pow(dot(d, normalize(vec3(0.3, 0.55, -0.78))) * 3.2, 2.0));
              col += vec3(0.05, 0.055, 0.075) * band * uStars * (0.5 + fbm(d.xz * 9.0, 4));
            }

            // ---- clouds, on a plane 1.5 km up ----
            if (d.y > 0.0 && uCloud.x > 0.01) {
              vec2 drift = uWindDir * uWindTime * 0.0018 * uCloud.w;
              vec2 p = d.xz / (d.y + 0.06) * 0.55 * uCloud.z + drift;
              #ifdef ENV
                int oct = 4;
              #else
                int oct = 6;
              #endif
              float c = cloud(p, oct);
              if (c > 0.001) {
                // Two steps towards the sun: how much cloud the light passed through.
                vec2 toSun = normalize(uSun.xz + 1e-4) * 0.09;
                float occ = cloud(p + toSun, 4) * 0.6 + cloud(p + toSun * 2.4, 3) * 0.4;
                float light = exp(-occ * 2.4 * uCloud.y);
                float powder = 1.0 - exp(-c * 3.0);
                vec3 lit = mix(uCloudDark, uCloudLit, light * powder);
                // Silver lining: forward scattering round the sun.
                lit += uSunCol * pow(sd, 10.0) * (1.0 - c) * 1.6 * (1.0 - uStars * 0.7);
                lit += uGlow * pow(sd, 3.0) * 0.18;
                float alpha = c * uCloud.y * smoothstep(0.0, 0.12, d.y);
                col = mix(col, lit, clamp(alpha, 0.0, 1.0));
              }
            }

            // ---- the horizon: the land's air, carried on to infinity ----
            vec3 far = d * 6000.0 + vec3(0.0, 8.0, 0.0);
            vec4 air = airAlong(far, 0.0);
            float haze = exp(-max(d.y, 0.0) * 16.0);
            col = mix(col, air.rgb, haze * 0.85);
            // Below the horizon: the ground, as the environment light sees it.
            if (d.y < 0.0) col = mix(air.rgb, fogColor * 0.35, smoothstep(0.0, -0.4, d.y));

            gl_FragColor = vec4(col, 0.0);
          }
        `,
      })

    this.mesh = new THREE.Mesh(new THREE.SphereGeometry(radius, 48, 32), make(false))
    this.mesh.frustumCulled = false
    this.mesh.renderOrder = -1000
    this.mesh.userData.noAO = true

    this.envMesh = new THREE.Mesh(new THREE.SphereGeometry(50, 48, 32), make(true))
  }

  apply(env: Env, clouds: CloudSpec = {}) {
    const u = this.u
    u.uTop.value.copy(env.skyTop)
    u.uLow.value.copy(env.skyLow)
    u.uGlow.value.copy(env.sunGlow)
    u.uSun.value.copy(env.sunDir)
    u.uSunCol.value.copy(env.sunColor)
    u.uStars.value = env.mood.stars
    u.fogColor.value.copy(env.fog)
    u.uCloud.value.set(clouds.cover ?? 0.42, clouds.density ?? 0.75, 1 / (clouds.scale ?? 1), clouds.speed ?? 1)

    // Cloud colours from the light: lit sides take the sun, shaded sides the sky.
    const night = env.mood.stars
    const sunLow = 1 - THREE.MathUtils.smoothstep(env.mood.sunEl, 2, 30)
    u.uCloudLit.value
      .copy(env.sunColor)
      .multiplyScalar(0.9 + (1 - night) * 0.5)
      .lerp(env.skyLow, 0.25)
      .lerp(new THREE.Color('#ffffff'), (1 - sunLow) * (1 - night) * 0.45)
    u.uCloudDark.value
      .copy(env.skyTop)
      .lerp(env.fog, 0.45)
      .multiplyScalar(0.7 + (1 - night) * 0.25)
      .lerp(env.sunGlow, sunLow * 0.18)
    if (night > 0.5) {
      u.uCloudLit.value.multiplyScalar(0.35)
      u.uCloudDark.value.multiplyScalar(0.55)
    }
  }

  tick(t: number) {
    this.u.uTime.value = t
  }

  dispose() {
    this.mesh.geometry.dispose()
    ;(this.mesh.material as THREE.Material).dispose()
    this.envMesh.geometry.dispose()
    ;(this.envMesh.material as THREE.Material).dispose()
  }
}
