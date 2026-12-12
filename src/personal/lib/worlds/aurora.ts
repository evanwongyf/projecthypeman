import * as THREE from 'three'

/**
 * A band of aurora: additive curtains on a tall cylinder around the scene,
 * fading in with the stars. Shared by the worlds that get a polar sky.
 */
export function aurora(opts?: { low?: string; high?: string; y?: number; radius?: number }) {
  const uniforms = {
    uTime: { value: 0 },
    uOpacity: { value: 0 },
    uLow: { value: new THREE.Color(opts?.low ?? '#3fffa0') },
    uHigh: { value: new THREE.Color(opts?.high ?? '#6b59ff') },
  }
  const radius = opts?.radius ?? 300
  const geo = new THREE.CylinderGeometry(radius, radius * 1.13, 220, 72, 24, true)
  const mesh = new THREE.Mesh(
    geo,
    new THREE.ShaderMaterial({
      uniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
      fog: false,
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        uniform float uOpacity;
        uniform vec3 uLow;
        uniform vec3 uHigh;
        varying vec2 vUv;

        float band(float x, float t, float freq, float drift) {
          return sin(x * freq + t * drift) * 0.5 + 0.5;
        }

        void main() {
          float t = uTime * 0.12;
          float curtain = band(vUv.x * 6.2831, t, 3.0, 1.0) * band(vUv.x * 6.2831, t, 7.0, -0.6);
          curtain = pow(curtain, 1.6);
          // Fine vertical rays, the way a real curtain is streaked.
          float ray = 0.6 + 0.4 * sin(vUv.x * 420.0 + sin(vUv.x * 40.0 + t) * 3.0);
          float up = smoothstep(0.05, 0.45, vUv.y) * (1.0 - smoothstep(0.45, 0.95, vUv.y));
          float a = curtain * ray * up * uOpacity;
          vec3 col = mix(uLow, uHigh, smoothstep(0.25, 0.95, vUv.y));
          gl_FragColor = vec4(col * a, a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,
    }),
  )
  mesh.position.y = opts?.y ?? 72
  mesh.renderOrder = -900
  return { mesh, uniforms }
}
