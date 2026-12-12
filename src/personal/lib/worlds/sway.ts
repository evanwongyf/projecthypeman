import * as THREE from 'three'

/** Sway injected into a standard material, so grass and reeds bend without losing their lighting. */
export function swayable(material: THREE.MeshStandardMaterial, uTime: { value: number }, amount: number, speed = 1.1) {
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime
    shader.vertexShader = `uniform float uTime;\n${shader.vertexShader}`.replace(
      '#include <begin_vertex>',
      /* glsl */ `
        #include <begin_vertex>
        #ifdef USE_INSTANCING
          float seed = instanceMatrix[3][0] * 0.7 + instanceMatrix[3][2] * 0.43;
        #else
          float seed = 0.0;
        #endif
        float bend = sin(uTime * ${speed.toFixed(2)} + seed) + 0.4 * sin(uTime * 2.3 + seed * 1.7);
        float lean = pow(max(transformed.y, 0.0), 1.4) * ${amount.toFixed(3)};
        transformed.x += bend * lean;
        transformed.z += cos(uTime * ${(speed * 0.8).toFixed(2)} + seed) * lean * 0.6;
      `,
    )
  }
  material.customProgramCacheKey = () => `sway${amount}${speed}`
  return material
}
