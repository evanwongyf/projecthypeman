import * as THREE from 'three'
import { moodAt, resolveEnv, type Mood } from './mood'
import { glowTexture } from './util'

/** Where a world hangs one of its gates, and which world it opens onto. */
export type PortalSpec = {
  /** The id of the world on the other side. */
  to: string
  at: [number, number, number]
  /** Degrees: which way the gate faces. */
  rotY?: number
  scale?: number
}

/** What a portal needs to know about the place it looks into. */
export type Destination = {
  id: string
  name: string
  moods: Mood[]
  /** The far edge of that world, as a height from 0 to 1 across the view. Drawn as a silhouette in the gate. */
  skyline?: (u: number) => number
}

const LABEL_W = 512
const LABEL_H = 128

function labelTexture(text: string) {
  const c = document.createElement('canvas')
  c.width = LABEL_W
  c.height = LABEL_H
  const g = c.getContext('2d')!
  g.clearRect(0, 0, LABEL_W, LABEL_H)
  g.font = '600 56px "Space Grotesk", ui-sans-serif, system-ui, sans-serif'
  g.textAlign = 'center'
  g.textBaseline = 'middle'
  g.shadowColor = 'rgba(0,0,0,0.75)'
  g.shadowBlur = 18
  g.fillStyle = '#ffffff'
  g.fillText(text, LABEL_W / 2, LABEL_H / 2)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  return t
}

/** The destination's horizon, baked into a strip the gate's shader can read. */
function skylineTexture(fn: (u: number) => number) {
  const n = 256
  const data = new Uint8Array(n * 4)
  for (let i = 0; i < n; i++) {
    const v = Math.max(0, Math.min(1, fn(i / n)))
    data[i * 4] = data[i * 4 + 1] = data[i * 4 + 2] = Math.round(v * 255)
    data[i * 4 + 3] = 255
  }
  const t = new THREE.DataTexture(data, n, 1)
  t.wrapS = THREE.RepeatWrapping
  t.minFilter = t.magFilter = THREE.LinearFilter
  t.needsUpdate = true
  return t
}

/**
 * A gate standing in one world that opens onto another. The disc inside the
 * frame is not a picture: it is the destination's own sky, lit by the
 * destination's own palette at whatever time of day the slider is set to, with
 * that world's horizon drawn into it. Walk the light from noon to midnight and
 * every gate in sight changes with it.
 */
export class Portal {
  readonly group = new THREE.Group()
  readonly disc: THREE.Mesh
  readonly to: string
  readonly name: string

  private dest: Destination
  private u = {
    uTime: { value: 0 },
    uTop: { value: new THREE.Color() },
    uLow: { value: new THREE.Color() },
    uGlow: { value: new THREE.Color() },
    uLand: { value: new THREE.Color() },
    uSun: { value: new THREE.Vector2(0.5, 0.7) },
    uSkyline: { value: null as THREE.Texture | null },
    uHover: { value: 0 },
    uStars: { value: 0 },
  }
  private ring: THREE.Mesh
  private halo: THREE.Sprite
  private label: THREE.Sprite
  private skylineTex: THREE.Texture
  private labelTex: THREE.Texture
  private haloTex: THREE.Texture
  private hover = 0

  constructor(spec: PortalSpec, dest: Destination) {
    this.to = dest.id
    this.name = dest.name
    this.dest = dest

    this.skylineTex = skylineTexture(dest.skyline ?? (() => 0.3))
    this.u.uSkyline.value = this.skylineTex

    const material = new THREE.ShaderMaterial({
      uniforms: this.u,
      transparent: true,
      side: THREE.DoubleSide,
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
        uniform vec3 uTop;
        uniform vec3 uLow;
        uniform vec3 uGlow;
        uniform vec3 uLand;
        uniform vec2 uSun;
        uniform sampler2D uSkyline;
        uniform float uHover;
        uniform float uStars;
        varying vec2 vUv;

        float hash12(vec2 p) {
          vec3 q = fract(vec3(p.xyx) * 0.1031);
          q += dot(q, q.yzx + 33.33);
          return fract((q.x + q.y) * q.z);
        }

        void main() {
          vec2 p = vUv * 2.0 - 1.0;
          float r = length(p);
          if (r > 1.0) discard;

          // The view through the gate breathes a little, as if seen through water.
          float swirl = sin(r * 7.0 - uTime * 1.1) * 0.010 * (1.0 - r);
          vec2 q = vUv + vec2(swirl, swirl * 0.6);

          vec3 col = mix(uLow, uTop, smoothstep(0.30, 1.05, q.y));
          // The sun or moon of the other place: a small disc with a short halo,
          // not a floodlight — the view is only a couple of metres across.
          float sd = distance(q, uSun);
          col += uGlow * exp(-sd * 15.0) * 0.30;
          col += uGlow * smoothstep(0.045, 0.028, sd) * 0.9;

          if (uStars > 0.01) {
            vec2 cell = floor(q * 190.0);
            float v = smoothstep(0.991, 1.0, hash12(cell)) * uStars;
            col += vec3(v) * (0.6 + 0.4 * sin(uTime * 2.0 + cell.x));
          }

          float h = texture2D(uSkyline, vec2(fract(q.x * 0.6 + uTime * 0.006), 0.5)).r * 0.42 + 0.06;
          col = mix(col, uLand, smoothstep(h + 0.004, h - 0.004, q.y) * 0.95);

          // The rim where the two worlds meet.
          float rim = smoothstep(0.82, 1.0, r);
          float shimmer = 0.5 + 0.5 * sin(uTime * 2.2 + r * 26.0);
          col += (uGlow * 0.5 + 0.5) * rim * (0.18 + 0.22 * shimmer + uHover * 0.5);

          // A gate at night still has to read as a window, so lift it off the black.
          col = col * 1.1 + 0.012;
          float alpha = 1.0 - smoothstep(0.97, 1.0, r);
          gl_FragColor = vec4(col, alpha);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,
    })

    this.disc = new THREE.Mesh(new THREE.CircleGeometry(1, 64), material)
    this.disc.userData.portal = this
    this.disc.renderOrder = 2

    this.ring = new THREE.Mesh(
      new THREE.TorusGeometry(1.03, 0.07, 10, 72),
      new THREE.MeshStandardMaterial({
        color: '#1d1a17',
        roughness: 0.4,
        metalness: 0.35,
        emissive: new THREE.Color('#ffffff'),
        emissiveIntensity: 0.25,
      }),
    )
    this.ring.castShadow = true

    this.haloTex = glowTexture('rgba(255,255,255,0.45)', 'rgba(255,255,255,0.1)')
    this.halo = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: this.haloTex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.18 }),
    )
    this.halo.scale.setScalar(2.9)

    this.labelTex = labelTexture(dest.name)
    this.label = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: this.labelTex, depthWrite: false, transparent: true, opacity: 0.9 }),
    )
    this.label.scale.set(2.2, 0.55, 1)
    this.label.position.y = 1.5

    // A low plinth, so the gate stands on something.
    const plinth = new THREE.Mesh(
      new THREE.CylinderGeometry(0.75, 0.95, 0.22, 12),
      new THREE.MeshStandardMaterial({ color: '#36302a', roughness: 0.9 }),
    )
    plinth.position.y = -1.14
    plinth.castShadow = true
    plinth.receiveShadow = true

    this.group.add(this.halo, this.disc, this.ring, this.label, plinth)
    const s = spec.scale ?? 1
    this.group.scale.setScalar(s)
    this.group.position.set(spec.at[0], spec.at[1], spec.at[2])
    this.group.rotation.y = ((spec.rotY ?? 0) * Math.PI) / 180
  }

  /** Re-lights the view through the gate for the slider's position. */
  setMood(t: number) {
    const env = resolveEnv(moodAt(this.dest.moods, t))
    this.u.uTop.value.copy(env.skyTop)
    this.u.uLow.value.copy(env.skyLow)
    this.u.uGlow.value.copy(env.sunGlow)
    this.u.uLand.value.copy(env.fog).lerp(new THREE.Color('#0a0c10'), 0.62)
    this.u.uSun.value.set(0.5 + env.sunDir.x * 0.3, 0.34 + env.sunDir.y * 0.55)
    this.u.uStars.value = env.mood.stars
    const frame = this.ring.material as THREE.MeshStandardMaterial
    frame.emissive.copy(env.sunGlow)
    frame.emissiveIntensity = 0.05 + env.mood.stars * 0.15
    const lit = 0.3 + (1 - env.mood.stars) * 0.35
    ;(this.halo.material as THREE.SpriteMaterial).color.copy(env.sunGlow).multiplyScalar(0.55)
    ;(this.halo.material as THREE.SpriteMaterial).opacity = lit * 0.45
  }

  tick(t: number) {
    this.u.uTime.value = t
    this.hover += ((this.u.uHover.value ? 1 : 0) - this.hover) * 0.2
    this.group.position.y += Math.sin(t * 0.9) * 0.0008
    const pulse = 1 + Math.sin(t * 1.3) * 0.012 + this.hover * 0.03
    this.disc.scale.setScalar(pulse)
    this.halo.scale.setScalar(2.9 * (1 + this.hover * 0.12) + Math.sin(t * 1.1) * 0.06)
  }

  setHover(on: boolean) {
    this.u.uHover.value = on ? 1 : 0
  }

  dispose() {
    this.skylineTex.dispose()
    this.labelTex.dispose()
    this.haloTex.dispose()
    ;(this.disc.material as THREE.Material).dispose()
    this.disc.geometry.dispose()
    this.ring.geometry.dispose()
    ;(this.ring.material as THREE.Material).dispose()
  }
}
