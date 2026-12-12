import * as THREE from 'three'
import type { Env } from './mood'

const RIPPLES = 8

/**
 * A sheet of water: three slow swells in the vertex shader, a fresnel mix
 * between the deep colour and the sky, one sun highlight, and up to eight
 * expanding ripples that a tap can start. Fog is applied by hand so the far
 * edge dissolves into the same haze as the sky.
 */
export class Water {
  readonly mesh: THREE.Mesh
  private next = 0
  private u = {
    uTime: { value: 0 },
    uDeep: { value: new THREE.Color('#10212c') },
    uSkyLow: { value: new THREE.Color('#cfe0ea') },
    uSkyTop: { value: new THREE.Color('#2b5f9c') },
    uSun: { value: new THREE.Vector3(0, 0.4, 1) },
    uSunCol: { value: new THREE.Color('#ffd7a3') },
    uFog: { value: new THREE.Color('#9fa8bb') },
    uFogNear: { value: 30 },
    uFogFar: { value: 300 },
    uChop: { value: 1 },
    uRipple: { value: Array.from({ length: RIPPLES }, () => new THREE.Vector4(0, 0, -99, 0)) },
  }

  constructor(size = 260, segments = 200, deep = '#10212c') {
    this.u.uDeep.value.set(deep)
    const geo = new THREE.PlaneGeometry(size, size, segments, segments)
    geo.rotateX(-Math.PI / 2)
    const material = new THREE.ShaderMaterial({
      uniforms: this.u,
      vertexShader: /* glsl */ `
        #define RIPPLES ${RIPPLES}
        uniform float uTime;
        uniform float uChop;
        uniform vec4 uRipple[RIPPLES];
        varying vec3 vWorld;
        varying vec3 vNorm;

        float wave(vec2 p, vec2 dir, float freq, float speed, float t) {
          return sin(dot(p, dir) * freq + t * speed);
        }

        float height(vec2 p) {
          float t = uTime;
          // Swells crossing at four angles, so the surface never reads as corduroy.
          float h = wave(p, vec2(0.93, 0.37), 0.20, 0.55, t) * 0.090;
          h += wave(p, vec2(-0.42, 0.91), 0.27, -0.44, t) * 0.070;
          h += wave(p, vec2(0.71, -0.70), 0.16, 0.31, t) * 0.050;
          h += wave(p, vec2(0.08, 0.99), 0.55, 0.90, t) * 0.016;
          h *= uChop;
          for (int i = 0; i < RIPPLES; i++) {
            vec4 r = uRipple[i];
            if (r.w <= 0.0) continue;
            float age = t - r.z;
            if (age < 0.0 || age > 9.0) continue;
            float d = length(p - r.xy);
            float front = age * 2.1;
            float env = exp(-abs(d - front) * 0.9) * exp(-age * 0.42) * r.w;
            h += sin((d - front) * 4.4) * env * 0.17;
          }
          return h;
        }

        void main() {
          vec3 p = position;
          vec2 xz = p.xz;
          float h = height(xz);
          float e = 0.35;
          float hx = height(xz + vec2(e, 0.0));
          float hz = height(xz + vec2(0.0, e));
          vNorm = normalize(vec3((h - hx) / e, 1.0, (h - hz) / e));
          p.y += h;
          vec4 world = modelMatrix * vec4(p, 1.0);
          vWorld = world.xyz;
          gl_Position = projectionMatrix * viewMatrix * world;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uDeep;
        uniform vec3 uSkyLow;
        uniform vec3 uSkyTop;
        uniform vec3 uSun;
        uniform vec3 uSunCol;
        uniform vec3 uFog;
        uniform float uFogNear;
        uniform float uFogFar;
        uniform float uTime;
        varying vec3 vWorld;
        varying vec3 vNorm;

        // Small ripples live here rather than in the mesh: at this plane's vertex
        // spacing they would alias badly as geometry, but as a per-pixel tilt of the
        // normal they give the surface its texture and its glitter.
        vec3 detail(vec2 p, float t) {
          vec2 slope = vec2(0.0);
          // Four small ripple trains, each tilting the normal along its own direction.
          vec2 d1 = vec2(0.86, 0.51); slope += d1 * (1.45 * cos(dot(p, d1) * 1.45 + t * 1.25) * 0.020);
          vec2 d2 = vec2(-0.55, 0.84); slope += d2 * (2.10 * cos(dot(p, d2) * 2.10 - t * 1.05) * 0.013);
          vec2 d3 = vec2(0.33, -0.94); slope += d3 * (3.10 * cos(dot(p, d3) * 3.10 + t * 1.95) * 0.008);
          vec2 d4 = vec2(-0.97, -0.26); slope += d4 * (4.60 * cos(dot(p, d4) * 4.60 - t * 2.60) * 0.004);
          return vec3(-slope.x, 1.0, -slope.y);
        }

        void main() {
          float dist = length(cameraPosition - vWorld);
          // Fade the fine detail out with distance, or it sparkles into noise.
          float near = exp(-dist * 0.03);
          vec3 n = normalize(vNorm + (detail(vWorld.xz, uTime) - vec3(0.0, 1.0, 0.0)) * near);
          vec3 v = normalize(cameraPosition - vWorld);
          float f = pow(1.0 - clamp(dot(n, v), 0.0, 1.0), 3.2);

          vec3 sky = mix(uSkyLow, uSkyTop, 0.45);
          vec3 col = mix(uDeep, sky, clamp(f * 1.25 + 0.06, 0.0, 1.0));

          vec3 s = normalize(uSun);
          vec3 hv = normalize(s + v);
          float spec = max(dot(n, hv), 0.0);
          col += uSunCol * pow(spec, 320.0) * 2.0;
          // Glitter on the small ripples, then the long smear across the chop.
          col += uSunCol * pow(spec, 60.0) * 0.38 * near;
          col += uSunCol * pow(spec, 14.0) * 0.06;

          col = mix(col, uFog, smoothstep(uFogNear, uFogFar, dist));
          gl_FragColor = vec4(col, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,
    })
    this.mesh = new THREE.Mesh(geo, material)
    this.mesh.receiveShadow = false
  }

  apply(env: Env) {
    this.u.uSkyLow.value.copy(env.skyLow)
    this.u.uSkyTop.value.copy(env.skyTop)
    this.u.uSun.value.copy(env.sunDir)
    this.u.uSunCol.value.copy(env.sunColor)
    this.u.uFog.value.copy(env.fog)
    this.u.uFogNear.value = env.mood.fogNear
    this.u.uFogFar.value = env.mood.fogFar
  }

  tick(t: number) {
    this.u.uTime.value = t
  }

  /** Starts a ring spreading from a point on the surface. */
  ripple(x: number, z: number, strength = 1) {
    const slot = this.u.uRipple.value[this.next++ % RIPPLES]
    slot.set(x, z, this.u.uTime.value, strength)
  }

  /** The surface height the vertex shader is drawing, for anything that floats. */
  heightAt(x: number, z: number, t: number) {
    return (
      Math.sin(x * 0.21 + t * 0.55) * 0.1 +
      Math.sin(z * 0.29 - t * 0.43) * 0.085 +
      Math.sin((x + z) * 0.12 + t * 0.31) * 0.06
    )
  }

  dispose() {
    this.mesh.geometry.dispose()
    ;(this.mesh.material as THREE.Material).dispose()
  }
}
