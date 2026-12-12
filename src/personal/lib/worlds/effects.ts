import * as THREE from 'three'
import { AIR_GLSL, airUniforms } from './atmosphere'
import { WIND } from './wind'
import { pbr, scatter } from './assets'
import { rng } from './util'

/**
 * Weather and fire: snowfall, smoke, flame. All of it is animated on the GPU
 * from a clock and a few seeds, so a column of smoke or a blizzard costs one
 * draw and no per-frame work in JavaScript.
 */

// ---------------------------------------------------------------------------
// Snowfall
// ---------------------------------------------------------------------------

/**
 * Flakes in a box that travels with the camera, so it is always snowing
 * wherever you look and however far you zoom. Each flake falls at its own
 * speed, tumbles side to side, and is carried downwind by the gusts.
 */
export function snowfall(opts: { count?: number; box?: number; size?: number; seed?: number } = {}) {
  const n = opts.count ?? 9000
  const B = opts.box ?? 60
  const r = rng(opts.seed ?? 5)
  const pos = new Float32Array(n * 3)
  const seed = new Float32Array(n * 2)
  for (let i = 0; i < n; i++) {
    pos[i * 3] = r() * B
    pos[i * 3 + 1] = r() * B
    pos[i * 3 + 2] = r() * B
    seed[i * 2] = 0.6 + r() * 0.8
    seed[i * 2 + 1] = r() * 6.28
  }
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  geo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 2))
  const u = {
    uTime: { value: 0 },
    uBox: { value: B },
    uSize: { value: opts.size ?? 0.05 },
    uScale: { value: 800 },
    uOpacity: { value: 0.9 },
    uColor: { value: new THREE.Color('#ffffff') },
    uWindDir: WIND.uWindDir,
    uWindStrength: WIND.uWindStrength,
  }
  const mat = new THREE.ShaderMaterial({
    uniforms: u,
    transparent: true,
    depthWrite: false,
    vertexShader: /* glsl */ `
      attribute vec2 aSeed;
      uniform float uTime, uBox, uSize, uScale;
      uniform vec2 uWindDir;
      uniform float uWindStrength;
      varying float vFade;
      void main() {
        float fall = 0.9 * aSeed.x;
        vec3 drift = vec3(uWindDir.x, 0.0, uWindDir.y) * uWindStrength * 2.2 * uTime;
        vec3 p = position + drift + vec3(sin(uTime * aSeed.x + aSeed.y) * 0.4, -fall * uTime, cos(uTime * 0.8 * aSeed.x + aSeed.y) * 0.4);
        // Wrap into a box centred on the camera.
        vec3 rel = mod(p - cameraPosition + uBox * 0.5, uBox) - uBox * 0.5;
        vec3 wp = cameraPosition + rel;
        vec4 mv = viewMatrix * vec4(wp, 1.0);
        gl_Position = projectionMatrix * mv;
        float d = -mv.z;
        // Fade in from the box's edge so the wrap never shows.
        vFade = (1.0 - smoothstep(uBox * 0.3, uBox * 0.5, length(rel))) * smoothstep(0.3, 1.5, d);
        gl_PointSize = max(1.0, uSize * uScale / d * (0.7 + aSeed.x * 0.5));
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      uniform float uOpacity;
      varying float vFade;
      void main() {
        float d = length(gl_PointCoord - 0.5) * 2.0;
        float a = (1.0 - smoothstep(0.4, 1.0, d)) * vFade * uOpacity;
        if (a < 0.01) discard;
        gl_FragColor = vec4(uColor, a);
      }
    `,
  })
  const points = new THREE.Points(geo, mat)
  points.frustumCulled = false
  points.userData.noAO = true
  return {
    points,
    u,
    update(t: number, viewportHeight: number) {
      u.uTime.value = t
      u.uScale.value = viewportHeight
    },
  }
}

// ---------------------------------------------------------------------------
// Smoke
// ---------------------------------------------------------------------------

export type SmokeOpts = {
  /** Where it leaves the chimney or the fire, in world space. */
  at: THREE.Vector3
  count?: number
  /** Seconds a puff lives. */
  life?: number
  /** Metres it climbs in that time, before the wind takes it. */
  rise?: number
  /** Starting and final puff sizes. */
  size?: [number, number]
  color?: THREE.ColorRepresentation
  opacity?: number
}

/**
 * A column of smoke: soft puffs that rise, swell, slow and are bent over by
 * the wind, thinning as they go. Lit from the sun's side, darker on the
 * other, and faded by the same air as everything else.
 */
export function smokeColumn(opts: SmokeOpts) {
  const n = opts.count ?? 40
  const base = new THREE.PlaneGeometry(1, 1)
  const geo = new THREE.InstancedBufferGeometry()
  geo.index = base.index
  geo.setAttribute('position', base.attributes.position)
  geo.setAttribute('uv', base.attributes.uv)
  const phase = new Float32Array(n)
  const spin = new Float32Array(n)
  for (let i = 0; i < n; i++) {
    phase[i] = i / n
    spin[i] = (Math.sin(i * 12.9898) * 43758.5453) % 1
  }
  geo.setAttribute('aPhase', new THREE.InstancedBufferAttribute(phase, 1))
  geo.setAttribute('aSpin', new THREE.InstancedBufferAttribute(spin, 1))
  geo.instanceCount = n
  const u = {
    ...airUniforms(),
    uTime: { value: 0 },
    uOrigin: { value: opts.at.clone() },
    uLife: { value: opts.life ?? 9 },
    uRise: { value: opts.rise ?? 7 },
    uSize: { value: new THREE.Vector2(...(opts.size ?? [0.5, 4])) },
    uColor: { value: new THREE.Color(opts.color ?? '#cfcac4') },
    uOpacity: { value: opts.opacity ?? 0.35 },
    uSunDir: { value: new THREE.Vector3(0, 1, 0) },
    uLight: { value: new THREE.Color('#ffffff') },
    uShade: { value: new THREE.Color('#888888') },
    uWindDir: WIND.uWindDir,
    uWindStrength: WIND.uWindStrength,
  }
  const mat = new THREE.ShaderMaterial({
    uniforms: u,
    transparent: true,
    depthWrite: false,
    fog: true,
    vertexShader: /* glsl */ `
      attribute float aPhase;
      attribute float aSpin;
      uniform float uTime, uLife, uRise;
      uniform vec3 uOrigin;
      uniform vec2 uSize;
      uniform vec2 uWindDir;
      uniform float uWindStrength;
      varying vec2 vUv;
      varying float vAge;
      varying vec3 vWorld;
      varying float vSpin;
      void main() {
        float age = fract(uTime / uLife + aPhase);
        vAge = age;
        vSpin = aSpin;
        // Rises fast at first, then slows and spreads; the wind leans it over.
        float up = uRise * (1.0 - exp(-age * 3.0)) / (1.0 - exp(-3.0)) + age * uRise * 0.25;
        vec2 wind = uWindDir * (0.6 + uWindStrength * 3.0) * uLife * pow(age, 1.4);
        float wob = sin(uTime * 0.7 + aSpin * 30.0) * age * 1.2;
        vec3 centre = uOrigin + vec3(wind.x + wob * uWindDir.y, up, wind.y - wob * uWindDir.x);
        float size = mix(uSize.x, uSize.y, pow(age, 0.7));
        vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
        vec3 upv = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
        float a = aSpin * 6.28 + uTime * 0.1 * (aSpin - 0.5);
        vec2 q = vec2(cos(a) * position.x - sin(a) * position.y, sin(a) * position.x + cos(a) * position.y);
        vec3 wp = centre + (right * q.x + upv * q.y) * size;
        vWorld = wp;
        vUv = uv;
        gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      uniform float uOpacity;
      uniform vec3 uSunDir;
      uniform vec3 uLight;
      uniform vec3 uShade;
      uniform vec3 fogColor;
      uniform vec4 uAtmo;
      uniform vec3 uAtmoSun;
      uniform vec3 uAtmoSunCol;
      varying vec2 vUv;
      varying float vAge;
      varying vec3 vWorld;
      varying float vSpin;
      float h21(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float vn(vec2 p) {
        vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y);
      }
      ${AIR_GLSL}
      void main() {
        vec2 c = vUv - 0.5;
        float r = length(c) * 2.0;
        // A billow, not a disc: noise eats into the edge.
        float n = vn(vUv * 4.0 + vSpin * 17.0) * 0.6 + vn(vUv * 9.0 - vSpin * 5.0) * 0.4;
        float puff = smoothstep(1.0, 0.25, r + (n - 0.5) * 0.7);
        float a = puff * sin(vAge * 3.14159) * (1.0 - vAge * 0.5) * uOpacity;
        if (a < 0.003) discard;
        // Lit on the side facing the sun.
        float lit = clamp(0.5 + dot(normalize(vec3(c.x, c.y, 0.4)), normalize(uSunDir)) * 0.5, 0.0, 1.0);
        vec3 col = uColor * mix(uShade, uLight, lit * (0.6 + n * 0.4));
        vec4 air = airAlong(vWorld, 0.0);
        col = mix(col, air.rgb, air.a);
        gl_FragColor = vec4(col, a * (1.0 - air.a * 0.6));
      }
    `,
  })
  const mesh = new THREE.Mesh(geo, mat)
  mesh.frustumCulled = false
  mesh.userData.noAO = true
  mesh.renderOrder = 5
  return {
    mesh,
    u,
    update(t: number) {
      u.uTime.value = t
    },
    /** Light the smoke for the time of day. */
    light(sunDir: THREE.Vector3, sun: THREE.Color, sky: THREE.Color, night: number) {
      u.uSunDir.value.copy(sunDir)
      u.uLight.value.copy(sun).multiplyScalar(0.9 - night * 0.6).add(sky.clone().multiplyScalar(0.3))
      u.uShade.value.copy(sky).multiplyScalar(0.55 - night * 0.3)
    },
  }
}

// ---------------------------------------------------------------------------
// Fire
// ---------------------------------------------------------------------------

/**
 * A campfire: a ring of stones, logs leaning into a cone, flames that lick
 * and tear (crossed sheets of animated noise, additive), embers glowing at the
 * base, sparks climbing and winking out, a flickering light that throws the
 * stones' shadows about, and smoke going up.
 */
export function campfire(at: THREE.Vector3, opts: { size?: number; seed?: number } = {}) {
  const S = opts.size ?? 1
  const r = rng(opts.seed ?? 9)
  const group = new THREE.Group()
  group.position.copy(at)

  // Stones, from the scanned set.
  const ring = Array.from({ length: 11 }, (_, i) => {
    const a = (i / 11) * Math.PI * 2 + r() * 0.2
    return { x: Math.cos(a) * 0.95 * S, y: 0.02, z: Math.sin(a) * 0.95 * S, rot: r() * 6.28, scale: (2.2 + r() * 1.2) * S, tilt: [(r() - 0.5) * 0.4, (r() - 0.5) * 0.4] as [number, number] }
  })
  void scatter(group, 'stone', ring)

  // Logs leaning into a cone, charred towards their tips.
  const bark = pbr('bark', { color: '#8a7058' })
  const char = new THREE.MeshStandardMaterial({ color: '#1a1512', roughness: 0.95, emissive: '#ff4a10', emissiveIntensity: 0 })
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + r() * 0.3
    const len = (0.9 + r() * 0.3) * S
    const logGroup = new THREE.Group()
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.07 * S, 0.09 * S, len * 0.65, 9), bark)
    body.position.y = -len * 0.175
    const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.05 * S, 0.07 * S, len * 0.35, 9), char)
    tip.position.y = len * 0.325
    logGroup.add(body, tip)
    logGroup.position.set(Math.cos(a) * 0.38 * S, 0.3 * S, Math.sin(a) * 0.38 * S)
    logGroup.lookAt(0, 1.4 * S, 0)
    logGroup.rotateX(Math.PI / 2)
    for (const m of [body, tip]) m.castShadow = true
    group.add(logGroup)
  }
  // Embers: a glowing bed in the middle.
  const embers = new THREE.Mesh(
    new THREE.CircleGeometry(0.45 * S, 24).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({ color: '#ff6a20', toneMapped: false, transparent: true, opacity: 0.9 }),
  )
  embers.position.y = 0.04
  group.add(embers)

  // Flames: three crossed sheets of noise rising through a teardrop.
  const fu = { uTime: { value: 0 }, uIntensity: { value: 1 } }
  const flameMat = new THREE.ShaderMaterial({
    uniforms: fu,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    toneMapped: false,
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uIntensity;
      varying vec2 vUv;
      float h21(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float vn(vec2 p) {
        vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y);
      }
      float fbm(vec2 p) { return vn(p) * 0.55 + vn(p * 2.1) * 0.3 + vn(p * 4.3) * 0.15; }
      void main() {
        vec2 p = vUv;
        float t = uTime;
        // Turbulence climbing upwards.
        float n = fbm(vec2(p.x * 4.0, p.y * 3.0 - t * 2.4));
        float n2 = fbm(vec2(p.x * 7.0 + 3.0, p.y * 5.0 - t * 3.6));
        float x = (p.x - 0.5) * 2.0 + (n - 0.5) * 0.7 * p.y;
        // Teardrop: wide at the base, tearing into tongues higher up.
        float width = (1.0 - pow(p.y, 0.8)) * 0.85 + 0.05;
        float body = smoothstep(width, width * 0.2, abs(x));
        float tongues = smoothstep(0.25, 0.7, n2 + (1.0 - p.y) * 0.55);
        float f = body * tongues * smoothstep(0.0, 0.08, p.y);
        // White-yellow core, orange body, red tips.
        vec3 col = mix(vec3(1.0, 0.22, 0.03), vec3(1.0, 0.6, 0.15), smoothstep(0.1, 0.6, f));
        col = mix(col, vec3(1.0, 0.92, 0.7), smoothstep(0.65, 1.0, f) * (1.0 - p.y));
        gl_FragColor = vec4(col * f * 2.6 * uIntensity, 1.0);
      }
    `,
  })
  const flames = new THREE.Group()
  for (let i = 0; i < 3; i++) {
    const q = new THREE.Mesh(new THREE.PlaneGeometry(1.1 * S, 1.7 * S), flameMat)
    q.position.y = 0.8 * S
    q.rotation.y = (i / 3) * Math.PI
    q.userData.noAO = true
    flames.add(q)
  }
  group.add(flames)

  // Sparks: GPU points on rising, wandering paths.
  const SP = 90
  const sp = new Float32Array(SP * 3)
  for (let i = 0; i < SP; i++) sp.set([r(), r(), r()], i * 3)
  const spGeo = new THREE.BufferGeometry()
  spGeo.setAttribute('position', new THREE.BufferAttribute(sp, 3))
  const su = { uTime: { value: 0 }, uScale: { value: 800 }, uWindDir: WIND.uWindDir, uWindStrength: WIND.uWindStrength }
  const sparks = new THREE.Points(
    spGeo,
    new THREE.ShaderMaterial({
      uniforms: su,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      toneMapped: false,
      vertexShader: /* glsl */ `
        uniform float uTime, uScale;
        uniform vec2 uWindDir;
        uniform float uWindStrength;
        varying float vLife;
        void main() {
          float life = 1.6 + position.y * 2.0;
          float age = fract(uTime / life + position.x * 7.0);
          vLife = age;
          float a = position.z * 6.28 + uTime * (0.5 + position.y);
          vec3 p = vec3(cos(a) * 0.25 * age, age * (2.5 + position.y * 2.5) * ${S.toFixed(2)} + 0.3, sin(a) * 0.25 * age);
          p.xz += uWindDir * age * age * (0.5 + uWindStrength * 2.0);
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = 0.05 * uScale / -mv.z * (1.0 - age);
        }
      `,
      fragmentShader: /* glsl */ `
        varying float vLife;
        void main() {
          float d = length(gl_PointCoord - 0.5) * 2.0;
          float a = (1.0 - d) * (1.0 - vLife);
          gl_FragColor = vec4(vec3(1.0, 0.55, 0.15) * a * 3.0, 1.0);
        }
      `,
    }),
  )
  sparks.frustumCulled = false
  sparks.userData.noAO = true
  group.add(sparks)

  const light = new THREE.PointLight('#ff8a3a', 6, 22 * S, 1.6)
  light.position.set(0, 0.9 * S, 0)
  group.add(light)

  const smoke = smokeColumn({ at: at.clone().add(new THREE.Vector3(0, 1.6 * S, 0)), count: 36, life: 10, rise: 9 * S, size: [0.5 * S, 5 * S], color: '#bfb8b0', opacity: 0.28 })

  let night = 0
  return {
    group,
    smoke,
    /** Seconds since start, the viewport height for the sparks. */
    update(t: number, viewportHeight: number) {
      fu.uTime.value = t
      su.uTime.value = t
      su.uScale.value = viewportHeight
      smoke.update(t)
      const flick = 0.82 + 0.1 * Math.sin(t * 9.1) + 0.06 * Math.sin(t * 23.7 + 1) + 0.05 * Math.sin(t * 4.3)
      light.intensity = (3 + night * 14) * flick * S
      light.position.x = Math.sin(t * 5.3) * 0.06
      light.position.z = Math.cos(t * 4.1) * 0.06
      fu.uIntensity.value = (0.75 + night * 0.4) * (0.9 + 0.1 * flick)
      char.emissiveIntensity = (0.4 + night * 1.3) * flick
      ;(embers.material as THREE.MeshBasicMaterial).color.setRGB(1.6 * flick, 0.45 * flick, 0.1)
    },
    setNight(k: number) {
      night = k
    },
  }
}
