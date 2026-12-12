import * as THREE from 'three'
import type { Env } from './mood'

/**
 * The sky: one inward-facing sphere with a gradient, a sun halo and stars that
 * fade in with the mood. It is drawn with depth writing off and sits in its own
 * render order, so it is always behind everything and never clips the horizon.
 */
export class Sky {
  readonly mesh: THREE.Mesh
  private uniforms = {
    uTop: { value: new THREE.Color('#2b5f9c') },
    uLow: { value: new THREE.Color('#cfe0ea') },
    uGlow: { value: new THREE.Color('#ffd7a3') },
    uSun: { value: new THREE.Vector3(0, 0.4, 1) },
    uStars: { value: 0 },
    uTime: { value: 0 },
    uHaze: { value: 0.75 },
  }

  constructor(radius = 900) {
    const material = new THREE.ShaderMaterial({
      uniforms: this.uniforms,
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      vertexShader: /* glsl */ `
        varying vec3 vDir;
        void main() {
          vDir = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uTop;
        uniform vec3 uLow;
        uniform vec3 uGlow;
        uniform vec3 uSun;
        uniform float uStars;
        uniform float uTime;
        uniform float uHaze;
        varying vec3 vDir;

        float hash13(vec3 p) {
          p = fract(p * 0.1031);
          p += dot(p, p.yzx + 33.33);
          return fract((p.x + p.y) * p.z);
        }

        void main() {
          vec3 d = normalize(vDir);
          float h = clamp(d.y * 0.5 + 0.5, 0.0, 1.0);
          vec3 col = mix(uLow, uTop, pow(smoothstep(0.42, 1.0, h), 0.9));
          // A band of haze just above the horizon, where the air is thickest.
          col = mix(col, uLow, uHaze * pow(1.0 - clamp(abs(d.y) * 3.2, 0.0, 1.0), 2.0) * 0.6);

          float sd = max(dot(d, normalize(uSun)), 0.0);
          col += uGlow * pow(sd, 6.0) * 0.35;
          col += uGlow * pow(sd, 90.0) * 0.9;
          col += uGlow * smoothstep(0.9985, 0.9995, sd) * 6.0;

          if (uStars > 0.002) {
            vec3 cell = floor(d * 320.0);
            float s = hash13(cell);
            float twinkle = 0.55 + 0.45 * sin(uTime * 1.7 + s * 97.0);
            float v = smoothstep(0.9977, 0.9999, s) * twinkle;
            v *= uStars * smoothstep(-0.02, 0.3, d.y);
            // Faint cool cast on the brighter ones.
            col += vec3(v, v * 1.02, v * 1.18) * 2.4;
          }

          gl_FragColor = vec4(col, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,
    })
    this.mesh = new THREE.Mesh(new THREE.SphereGeometry(radius, 48, 32), material)
    this.mesh.frustumCulled = false
    this.mesh.renderOrder = -1000
  }

  apply(env: Env) {
    this.uniforms.uTop.value.copy(env.skyTop)
    this.uniforms.uLow.value.copy(env.skyLow)
    this.uniforms.uGlow.value.copy(env.sunGlow)
    this.uniforms.uSun.value.copy(env.sunDir)
    this.uniforms.uStars.value = env.mood.stars
  }

  tick(t: number) {
    this.uniforms.uTime.value = t
  }

  dispose() {
    this.mesh.geometry.dispose()
    ;(this.mesh.material as THREE.Material).dispose()
  }
}
