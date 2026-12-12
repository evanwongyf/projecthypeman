import * as THREE from 'three'
import { Pass, FullScreenQuad } from 'three/addons/postprocessing/Pass.js'

/**
 * Light shafts.
 *
 * The sky is drawn with alpha 0 and everything else with alpha 1, so the
 * frame itself says which pixels are open sky. This pass marches from each
 * pixel towards the sun on screen, collecting the open sky it crosses —
 * weighted towards the sun — and adds it back as light. Where branches, towers
 * or ridges cut across the sun, the gaps between them throw beams through the
 * haze, which is what the eye reads as air with depth in it.
 */
export class RaysPass extends Pass {
  private quad: FullScreenQuad
  readonly u = {
    tDiffuse: { value: null as THREE.Texture | null },
    uSun: { value: new THREE.Vector2(0.5, 0.5) },
    uColor: { value: new THREE.Color('#ffd9a0') },
    uStrength: { value: 0 },
    uAspect: { value: 1 },
    uFrame: { value: 0 },
  }

  constructor() {
    super()
    this.quad = new FullScreenQuad(
      new THREE.ShaderMaterial({
        uniforms: this.u,
        depthTest: false,
        depthWrite: false,
        toneMapped: false,
        vertexShader: /* glsl */ `
          varying vec2 vUv;
          void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
        `,
        fragmentShader: /* glsl */ `
          #define STEPS 40
          uniform sampler2D tDiffuse;
          uniform vec2 uSun;
          uniform vec3 uColor;
          uniform float uStrength;
          uniform float uAspect;
          uniform float uFrame;
          varying vec2 vUv;

          float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233)) + uFrame * 0.618) * 43758.5453); }

          void main() {
            vec4 base = texture2D(tDiffuse, vUv);
            if (uStrength <= 0.001) { gl_FragColor = base; return; }
            vec2 delta = (uSun - vUv) / float(STEPS) * 0.85;
            vec2 uv = vUv + delta * hash(gl_FragCoord.xy);
            float sum = 0.0;
            float decay = 1.0;
            for (int i = 0; i < STEPS; i++) {
              vec4 s = texture2D(tDiffuse, uv);
              vec2 toSun = (uv - uSun) * vec2(uAspect, 1.0);
              float near = exp(-dot(toSun, toSun) * 9.0);
              float open = 1.0 - s.a;
              sum += open * near * decay * min(dot(s.rgb, vec3(0.3, 0.5, 0.2)), 4.0);
              decay *= 0.955;
              uv += delta;
            }
            sum /= float(STEPS);
            gl_FragColor = vec4(base.rgb + uColor * sum * uStrength, base.a);
          }
        `,
      }),
    )
    this.needsSwap = true
  }

  render(
    renderer: THREE.WebGLRenderer,
    writeBuffer: THREE.WebGLRenderTarget,
    readBuffer: THREE.WebGLRenderTarget,
  ) {
    this.u.tDiffuse.value = readBuffer.texture
    this.u.uFrame.value = (this.u.uFrame.value + 1) % 1000
    renderer.setRenderTarget(this.renderToScreen ? null : writeBuffer)
    this.quad.render(renderer)
  }

  /** Puts the shafts where the sun is on screen, and fades them when it is behind you. */
  aim(camera: THREE.PerspectiveCamera, sunDir: THREE.Vector3, strength: number, color: THREE.Color, aspect: number) {
    const fwd = camera.getWorldDirection(new THREE.Vector3())
    const facing = fwd.dot(sunDir)
    const p = camera.position.clone().addScaledVector(sunDir, 500).project(camera)
    this.u.uSun.value.set(p.x * 0.5 + 0.5, p.y * 0.5 + 0.5)
    const off = Math.max(Math.abs(p.x), Math.abs(p.y))
    const k = THREE.MathUtils.smoothstep(facing, 0.05, 0.45) * (1 - THREE.MathUtils.smoothstep(off, 1.1, 2.2))
    this.u.uStrength.value = strength * k
    this.u.uColor.value.copy(color)
    this.u.uAspect.value = aspect
    this.enabled = this.u.uStrength.value > 0.002
  }

  dispose() {
    this.quad.material.dispose()
    this.quad.dispose()
  }
}

/**
 * The finish: what a camera and a colourist do to a frame.
 *
 * Tone mapping (ACES, as before), then a gentle grade — shadows pulled towards
 * the sky's colour and highlights towards the sun's, a touch of saturation and
 * contrast — then the lens: a soft vignette and a hair of colour fringing at
 * the edges. Grain comes last, after edge smoothing, in its own pass.
 */
export class FinishPass extends Pass {
  private quad: FullScreenQuad
  readonly u = {
    tDiffuse: { value: null as THREE.Texture | null },
    toneMappingExposure: { value: 1 },
    uShadowTint: { value: new THREE.Color('#4060a0') },
    uHighTint: { value: new THREE.Color('#ffd0a0') },
    uGrade: { value: new THREE.Vector4(0.06, 1.06, 1.04, 0.22) },
    uFringe: { value: 0.0016 },
  }

  constructor() {
    super()
    this.quad = new FullScreenQuad(
      new THREE.ShaderMaterial({
        uniforms: this.u,
        depthTest: false,
        depthWrite: false,
        toneMapped: false,
        vertexShader: /* glsl */ `
          varying vec2 vUv;
          void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
        `,
        fragmentShader: /* glsl */ `
          #include <tonemapping_pars_fragment>
          uniform sampler2D tDiffuse;
          uniform vec3 uShadowTint;
          uniform vec3 uHighTint;
          uniform vec4 uGrade; // x: split-tone, y: saturation, z: contrast, w: vignette
          uniform float uFringe;
          varying vec2 vUv;

          void main() {
            vec2 c = vUv - 0.5;
            float r2 = dot(c, c);
            // Colour fringing grows towards the corners, as in a real lens.
            vec2 o = c * uFringe * r2 * 4.0;
            vec3 col;
            col.r = texture2D(tDiffuse, vUv - o).r;
            col.g = texture2D(tDiffuse, vUv).g;
            col.b = texture2D(tDiffuse, vUv + o).b;

            col = ACESFilmicToneMapping(col);

            float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
            // Split tone: cool shadows, warm highlights, in proportion to how dark or bright.
            vec3 shadowT = mix(vec3(1.0), uShadowTint / max(dot(uShadowTint, vec3(0.333)), 1e-3), uGrade.x);
            vec3 highT = mix(vec3(1.0), uHighTint / max(dot(uHighTint, vec3(0.333)), 1e-3), uGrade.x);
            col *= mix(shadowT, highT, smoothstep(0.05, 0.7, l));
            // Saturation and an S-curve round mid-grey.
            col = mix(vec3(l), col, uGrade.y);
            col = clamp(col, 0.0, 1.0);
            col = mix(col, col * col * (3.0 - 2.0 * col), uGrade.z - 1.0);

            col *= 1.0 - uGrade.w * smoothstep(0.08, 0.55, r2 * 1.6);

            gl_FragColor = sRGBTransferOETF(vec4(col, 1.0));
          }
        `,
      }),
    )
  }

  render(
    renderer: THREE.WebGLRenderer,
    writeBuffer: THREE.WebGLRenderTarget,
    readBuffer: THREE.WebGLRenderTarget,
  ) {
    this.u.tDiffuse.value = readBuffer.texture
    this.u.toneMappingExposure.value = renderer.toneMappingExposure
    renderer.setRenderTarget(this.renderToScreen ? null : writeBuffer)
    this.quad.render(renderer)
  }

  dispose() {
    this.quad.material.dispose()
    this.quad.dispose()
  }
}

/** Fine film grain, animated, applied last so edge smoothing never sees it. */
export class GrainPass extends Pass {
  private quad: FullScreenQuad
  readonly u = {
    tDiffuse: { value: null as THREE.Texture | null },
    uSeed: { value: 0 },
    uAmount: { value: 0.035 },
  }

  constructor() {
    super()
    this.quad = new FullScreenQuad(
      new THREE.ShaderMaterial({
        uniforms: this.u,
        depthTest: false,
        depthWrite: false,
        toneMapped: false,
        vertexShader: /* glsl */ `
          varying vec2 vUv;
          void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
        `,
        fragmentShader: /* glsl */ `
          uniform sampler2D tDiffuse;
          uniform float uSeed;
          uniform float uAmount;
          varying vec2 vUv;
          float hash(vec2 p) {
            vec3 q = fract(vec3(p.xyx) * 0.1031 + uSeed);
            q += dot(q, q.yzx + 33.33);
            return fract((q.x + q.y) * q.z);
          }
          void main() {
            vec4 c = texture2D(tDiffuse, vUv);
            float l = dot(c.rgb, vec3(0.333));
            // Grain shows most in the mid-tones, least in black and white.
            float g = (hash(gl_FragCoord.xy) + hash(gl_FragCoord.xy + 17.0) - 1.0) * uAmount * (0.35 + 4.0 * l * (1.0 - l));
            gl_FragColor = vec4(c.rgb + g, 1.0);
          }
        `,
      }),
    )
  }

  render(
    renderer: THREE.WebGLRenderer,
    writeBuffer: THREE.WebGLRenderTarget,
    readBuffer: THREE.WebGLRenderTarget,
  ) {
    this.u.tDiffuse.value = readBuffer.texture
    this.u.uSeed.value = Math.random()
    renderer.setRenderTarget(this.renderToScreen ? null : writeBuffer)
    this.quad.render(renderer)
  }

  dispose() {
    this.quad.material.dispose()
    this.quad.dispose()
  }
}
