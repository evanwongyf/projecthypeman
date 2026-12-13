import * as THREE from 'three'
import { cullInstances } from './cull'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'
import { windDepth, windify, type WindOpts } from './wind'

/**
 * Real surfaces and real objects.
 *
 * Textures are scanned PBR sets (CC0, Poly Haven), shipped as 1k WebP:
 * colour, a GL normal map, and an ARM map that packs ambient occlusion,
 * roughness and metalness into its three channels. Models are optimised GLB
 * (meshopt geometry, WebP textures). Everything is cached, so ten worlds
 * asking for the same bark share one upload.
 */

const ROOT = '/worlds'
const loader = new THREE.TextureLoader()
type TexSet = { map: THREE.Texture; normalMap: THREE.Texture; arm: THREE.Texture }
const sets = new Map<string, TexSet>()

/** Copies made before their image arrived, to be told when it does. */
const waiting = new WeakMap<THREE.Texture, THREE.Texture[]>()

function loadTex(url: string, srgb: boolean) {
  const t: THREE.Texture = loader.load(url, () => {
    for (const c of waiting.get(t) ?? []) c.needsUpdate = true
    waiting.delete(t)
  })
  t.wrapS = t.wrapT = THREE.RepeatWrapping
  t.anisotropy = 8
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace
  return t
}

/** The three maps of a scanned surface, shared. */
export function texSet(key: string): TexSet {
  let s = sets.get(key)
  if (!s) {
    s = {
      map: loadTex(`${ROOT}/tex/${key}/albedo.webp`, true),
      normalMap: loadTex(`${ROOT}/tex/${key}/normal.webp`, false),
      arm: loadTex(`${ROOT}/tex/${key}/arm.webp`, false),
    }
    sets.set(key, s)
  }
  return s
}

/** A copy that shares the uploaded image but carries its own repeat. */
function tiled(t: THREE.Texture, rx: number, ry: number) {
  const c = t.clone()
  c.repeat.set(rx, ry)
  const img = t.image as { width?: number } | undefined
  if (img && img.width) c.needsUpdate = true
  else {
    if (!waiting.has(t)) waiting.set(t, [])
    waiting.get(t)!.push(c)
  }
  return c
}

export type PbrOpts = {
  /** Tiles across the UV square. */
  repeat?: number | [number, number]
  /** Metres per tile, projected from three sides instead of using UVs. For rocks, cliffs and anything stretched. */
  triplanar?: number
  color?: THREE.ColorRepresentation
  normalScale?: number
  /** Multiplies the map's roughness. */
  roughness?: number
  metalness?: number
  side?: THREE.Side
  envMapIntensity?: number
  /**
   * Paint over the scan: `color` becomes the surface colour and the scan keeps
   * only this much of its own light and dark (0–1), relative to its average.
   * For cream plaster from a grey scan, or painted sheet from a rusty one.
   */
  paint?: number
}

/** A standard material dressed in a scanned surface. */
export function pbr(key: string, opts: PbrOpts = {}) {
  const s = texSet(key)
  const [rx, ry] = Array.isArray(opts.repeat) ? opts.repeat : [opts.repeat ?? 1, opts.repeat ?? 1]
  const tri = opts.triplanar
  const pick = (t: THREE.Texture) => (tri ? t : tiled(t, rx, ry))
  const arm = pick(s.arm)
  const m = new THREE.MeshStandardMaterial({
    map: pick(s.map),
    normalMap: pick(s.normalMap),
    normalScale: new THREE.Vector2(opts.normalScale ?? 1, opts.normalScale ?? 1),
    aoMap: arm,
    roughnessMap: arm,
    metalnessMap: arm,
    roughness: opts.roughness ?? 1,
    metalness: opts.metalness ?? 1,
    color: opts.color ?? '#ffffff',
    side: opts.side ?? THREE.FrontSide,
    envMapIntensity: opts.envMapIntensity ?? 1,
  })
  if (tri) triplanar(m, tri)
  if (opts.paint !== undefined) painted(m, opts.paint)
  return m
}

/** See `PbrOpts.paint`. The map's smallest mip is its average colour. */
function painted<T extends THREE.MeshStandardMaterial>(m: T, keep: number): T {
  const prev = m.onBeforeCompile
  m.onBeforeCompile = (shader, renderer) => {
    prev.call(m, shader, renderer)
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <color_fragment>',
      `#ifdef USE_MAP
      {
        const vec3 LUM = vec3(0.2126, 0.7152, 0.0722);
        float here = dot(diffuseColor.rgb, LUM) / max(dot(diffuse, LUM), 1e-4);
        float mean = dot(textureLod(map, vec2(0.5), 14.0).rgb, LUM);
        diffuseColor.rgb = diffuse * mix(1.0, clamp(here / max(mean, 1e-4), 0.25, 2.0), ${keep.toFixed(3)});
      }
      #endif
      #include <color_fragment>`,
    )
  }
  const key = m.customProgramCacheKey.bind(m)
  m.customProgramCacheKey = () => `${key()}|paint${keep.toFixed(3)}`
  return m
}

export const TRI_GLSL = /* glsl */ `
  vec4 triTex(sampler2D t, vec3 p, vec3 w) {
    return texture2D(t, p.zy) * w.x + texture2D(t, p.xz) * w.y + texture2D(t, p.xy) * w.z;
  }
  // Whiteout-style blend of three tangent-space normal maps onto a world normal.
  vec3 triNormal(sampler2D t, vec3 p, vec3 w, vec3 n, float s) {
    vec3 tx = texture2D(t, p.zy).xyz * 2.0 - 1.0;
    vec3 ty = texture2D(t, p.xz).xyz * 2.0 - 1.0;
    vec3 tz = texture2D(t, p.xy).xyz * 2.0 - 1.0;
    tx.xy *= s; ty.xy *= s; tz.xy *= s;
    vec3 sg = sign(n + 1e-5);
    tx = vec3(tx.xy + n.zy, abs(n.x) * sg.x);
    ty = vec3(ty.xy + n.xz, abs(n.y) * sg.y);
    tz = vec3(tz.xy + n.xy, abs(n.z) * sg.z);
    return normalize(tx.zyx * w.x + ty.xzy * w.y + tz.xyz * w.z);
  }
  vec3 triWeights(vec3 n) {
    vec3 w = pow(abs(n), vec3(4.0));
    return w / (w.x + w.y + w.z);
  }
`

const VERT_WORLD = /* glsl */ `
  #ifdef USE_INSTANCING
    vec4 triW4 = modelMatrix * instanceMatrix * vec4(transformed, 1.0);
    vTriNrm = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * objectNormal);
  #else
    vec4 triW4 = modelMatrix * vec4(transformed, 1.0);
    vTriNrm = normalize(mat3(modelMatrix) * objectNormal);
  #endif
  vTriPos = triW4.xyz;
`

/**
 * Projects a material's maps from the three world axes instead of its UVs, so a
 * boulder or a cliff has no seams and no stretching, and two rocks side by side
 * do not show the same patch.
 */
export function triplanar<T extends THREE.MeshStandardMaterial>(m: T, metresPerTile: number): T {
  const prev = m.onBeforeCompile
  const scale = (1 / metresPerTile).toFixed(5)
  m.onBeforeCompile = (shader, renderer) => {
    prev.call(m, shader, renderer)
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vTriPos;\nvarying vec3 vTriNrm;')
      .replace('#include <project_vertex>', `#include <project_vertex>\n${VERT_WORLD}`)
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vTriPos;\nvarying vec3 vTriNrm;\n${TRI_GLSL}`)
      .replace(
        '#include <map_fragment>',
        `vec3 triN = normalize(vTriNrm);\nvec3 triW = triWeights(triN);\nvec3 triP = vTriPos * ${scale};\n#ifdef USE_MAP\n diffuseColor *= triTex(map, triP, triW);\n#endif`,
      )
      .replace('#include <roughnessmap_fragment>', `float roughnessFactor = roughness;\n#ifdef USE_ROUGHNESSMAP\n roughnessFactor *= triTex(roughnessMap, triP, triW).g;\n#endif`)
      .replace('#include <metalnessmap_fragment>', `float metalnessFactor = metalness;\n#ifdef USE_METALNESSMAP\n metalnessFactor *= triTex(metalnessMap, triP, triW).b;\n#endif`)
      .replace('#include <aomap_fragment>', THREE.ShaderChunk.aomap_fragment.replace('texture2D( aoMap, vAoMapUv )', 'triTex( aoMap, triP, triW )'))
      .replace(
        '#include <normal_fragment_maps>',
        `#ifdef USE_NORMALMAP_TANGENTSPACE\n normal = normalize((viewMatrix * vec4(triNormal(normalMap, triP, triW, triN, normalScale.x), 0.0)).xyz);\n#endif`,
      )
  }
  const key = m.customProgramCacheKey.bind(m)
  m.customProgramCacheKey = () => `${key()}|tri${scale}`
  return m
}

// ---------------------------------------------------------------------------
// Terrain
// ---------------------------------------------------------------------------

export type TerrainSpec = {
  /** The ground everywhere, and metres per tile. */
  base: string
  baseScale?: number
  /** Painted with the red channel of the `splat` attribute. */
  soil?: string
  soilScale?: number
  /** Painted with the green channel. */
  extra?: string
  extraScale?: number
  /** Appears on steep ground by itself, and wherever blue is painted. */
  rock?: string
  rockScale?: number
  /** Normal-y at which rock starts to show, and where it has taken over. */
  rockSlope?: [number, number]
  /** Water level: the ground darkens and turns glossy just above it. */
  wet?: number
  /** Multiplies the base colour, for adjusting a scan to a world's palette. */
  tint?: THREE.ColorRepresentation
  /** Multiplies one layer's colour: a tan grass scan made green, a grey rock made warmer. */
  tints?: Partial<Record<'base' | 'soil' | 'extra' | 'rock', THREE.ColorRepresentation>>
}

/**
 * Ground that is several surfaces at once: grass that gives way to bare soil
 * where a path is painted, rock wherever the slope is too steep to hold soil,
 * and a wet dark band at the waterline. The flat layers are sampled from
 * above at two scales and broken up by large-scale noise so the tiling never
 * shows; the rock is projected from three sides so cliffs do not stretch.
 * Layers meet by height-blending — the grass gives way in the cracks of the
 * rock first — rather than a soft cross-fade.
 */
export function terrainMaterial(spec: TerrainSpec) {
  const m = new THREE.MeshStandardMaterial({ roughness: 1, metalness: 0, color: spec.tint ?? '#ffffff' })
  const defs: string[] = []
  const uniforms: Record<string, THREE.IUniform> = {}
  const layer = (name: string, key: string | undefined, scale: number) => {
    if (!key) return
    const s = texSet(key)
    uniforms[`t${name}A`] = { value: s.map }
    uniforms[`t${name}N`] = { value: s.normalMap }
    uniforms[`t${name}R`] = { value: s.arm }
    uniforms[`s${name}`] = { value: scale }
    uniforms[`c${name}`] = { value: new THREE.Color(spec.tints?.[name.toLowerCase() as 'base'] ?? '#ffffff') }
    defs.push(`#define HAS_${name.toUpperCase()}`)
  }
  layer('Base', spec.base, spec.baseScale ?? 3)
  layer('Soil', spec.soil, spec.soilScale ?? 3)
  layer('Extra', spec.extra, spec.extraScale ?? 3)
  layer('Rock', spec.rock, spec.rockScale ?? 6)
  const [r0, r1] = spec.rockSlope ?? [0.86, 0.72]
  uniforms.uRockSlope = { value: new THREE.Vector2(r0, r1) }
  uniforms.uWet = { value: spec.wet ?? -9999 }

  const decl = ['Base', 'Soil', 'Extra', 'Rock']
    .map((n) => `uniform sampler2D t${n}A; uniform sampler2D t${n}N; uniform sampler2D t${n}R; uniform float s${n}; uniform vec3 c${n};`)
    .join('\n')

  const prev = m.onBeforeCompile
  m.onBeforeCompile = (shader, renderer) => {
    prev.call(m, shader, renderer)
    Object.assign(shader.uniforms, uniforms)
    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        '#include <common>\nattribute vec4 splat;\nvarying vec4 vSplat;\nvarying vec3 vTriPos;\nvarying vec3 vTriNrm;',
      )
      .replace('#include <project_vertex>', `#include <project_vertex>\nvSplat = splat;\n${VERT_WORLD}`)
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        ${defs.join('\n')}
        ${decl}
        uniform vec2 uRockSlope;
        uniform float uWet;
        varying vec4 vSplat;
        varying vec3 vTriPos;
        varying vec3 vTriNrm;
        ${TRI_GLSL}
        float tHash(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
        float tNoise(vec2 p) {
          vec2 i = floor(p); vec2 f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(mix(tHash(i), tHash(i + vec2(1, 0)), u.x), mix(tHash(i + vec2(0, 1)), tHash(i + vec2(1, 1)), u.x), u.y);
        }
        // Breaking up the tiling: the texture is read twice with offsets that
        // change from patch to patch, and the two are blended, so no grid of
        // repeats ever lines up into rows. Gradients come from the unshifted
        // coordinates, so mipmapping stays seamless across patch edges.
        struct NT { vec2 a; vec2 b; float f; };
        NT ntSetup(vec2 uv) {
          float l = tNoise(uv * 0.13) * 8.0;
          float ia = floor(l);
          NT n;
          n.a = sin(vec2(3.0, 7.0) * ia);
          n.b = sin(vec2(3.0, 7.0) * (ia + 1.0));
          n.f = smoothstep(0.2, 0.8, fract(l));
          return n;
        }
        vec4 ntTex(sampler2D s, vec2 uv, NT n) {
          vec2 dx = dFdx(uv);
          vec2 dy = dFdy(uv);
          return mix(textureGrad(s, uv + n.a, dx, dy), textureGrad(s, uv + n.b, dx, dy), n.f);
        }
        vec3 terrArm;
        vec3 terrNormal;
        // Blends b over a by weight w, letting the brighter (higher) parts of b win first.
        float hblend(float w, float hb) { return smoothstep(0.0, 1.0, clamp((w - 0.5) * 2.2 + 0.5 + (hb - 0.5) * 0.9 * (1.0 - abs(w - 0.5) * 1.2), 0.0, 1.0)); }
        `,
      )
      .replace(
        '#include <map_fragment>',
        /* glsl */ `
        vec3 gN = normalize(vTriNrm);
        vec2 pg = vTriPos.xz;
        // Base, at two scales so no tile repeats, under broad noise so no field is uniform.
        vec2 ub = pg / sBase;
        vec2 ub2 = pg / (sBase * 3.71) + vec2(0.31, 0.77);
        NT nb = ntSetup(ub);
        NT nb2 = ntSetup(ub2 + 5.0);
        vec3 alb = mix(ntTex(tBaseA, ub, nb).rgb, ntTex(tBaseA, ub2, nb2).rgb, 0.38) * cBase;
        terrArm = mix(ntTex(tBaseR, ub, nb).rgb, ntTex(tBaseR, ub2, nb2).rgb, 0.38);
        vec2 slope = (ntTex(tBaseN, ub, nb).xy * 2.0 - 1.0) * 0.8 + (ntTex(tBaseN, ub2, nb2).xy * 2.0 - 1.0) * 0.4;
        float macro = tNoise(pg * 0.031) * 0.6 + tNoise(pg * 0.113 + 7.0) * 0.4;
        alb *= 0.78 + macro * 0.42;
        alb = mix(alb, alb * vec3(1.08, 1.0, 0.86), smoothstep(0.55, 0.8, tNoise(pg * 0.05 - 3.0)));
        #ifdef HAS_SOIL
        {
          vec2 us = pg / sSoil;
          NT ns = ntSetup(us + 11.0);
          vec3 a = ntTex(tSoilA, us, ns).rgb * cSoil;
          float w = hblend(vSplat.r, dot(a, vec3(0.33)) * 1.4);
          alb = mix(alb, a * (0.85 + macro * 0.3), w);
          terrArm = mix(terrArm, ntTex(tSoilR, us, ns).rgb, w);
          slope = mix(slope, ntTex(tSoilN, us, ns).xy * 2.0 - 1.0, w);
        }
        #endif
        #ifdef HAS_EXTRA
        {
          vec2 ue = pg / sExtra;
          NT ne = ntSetup(ue - 7.0);
          vec3 a = ntTex(tExtraA, ue, ne).rgb * cExtra;
          float w = hblend(vSplat.g, dot(a, vec3(0.33)) * 1.4);
          alb = mix(alb, a, w);
          terrArm = mix(terrArm, ntTex(tExtraR, ue, ne).rgb, w);
          slope = mix(slope, ntTex(tExtraN, ue, ne).xy * 2.0 - 1.0, w);
        }
        #endif
        terrNormal = normalize(vec3(gN.x - slope.x * 0.9, gN.y, gN.z - slope.y * 0.9));
        #ifdef HAS_ROCK
        {
          vec3 tw = triWeights(gN);
          vec3 tp = vTriPos / sRock;
          vec3 a = triTex(tRockA, tp, tw).rgb * cRock;
          float steep = 1.0 - smoothstep(uRockSlope.y, uRockSlope.x, gN.y);
          float w = hblend(max(steep, vSplat.b), dot(a, vec3(0.33)) * 1.5);
          alb = mix(alb, a, w);
          terrArm = mix(terrArm, triTex(tRockR, tp, tw).rgb, w);
          terrNormal = normalize(mix(terrNormal, triNormal(tRockN, tp, tw, gN, 1.0), w));
        }
        #endif
        // The waterline: soaked ground is darker and shines.
        float wet = 1.0 - smoothstep(uWet, uWet + 0.7, vTriPos.y);
        alb *= 1.0 - wet * 0.42;
        // The fourth channel darkens: the floor under a canopy, seen from afar.
        alb *= vSplat.a;
        terrArm.g *= 1.0 - wet * 0.65;
        diffuseColor.rgb *= alb;
        `,
      )
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = roughness * terrArm.g;')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = 0.0;')
      .replace(
        '#include <aomap_fragment>',
        /* glsl */ `
        float ambientOcclusion = mix(1.0, terrArm.r, 0.85);
        reflectedLight.indirectDiffuse *= ambientOcclusion;
        #if defined( USE_ENVMAP ) && defined( STANDARD )
          float dotNVt = saturate( dot( geometryNormal, geometryViewDir ) );
          reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNVt, ambientOcclusion, material.roughness );
        #endif
        `,
      )
      .replace('#include <normal_fragment_maps>', 'normal = normalize((viewMatrix * vec4(terrNormal, 0.0)).xyz);')
  }
  const key = m.customProgramCacheKey.bind(m)
  m.customProgramCacheKey = () => `${key()}|terrain:${defs.join(',')}`
  return m
}

/**
 * A ground mesh from a height function: a grid, displaced, with smooth
 * normals and a `splat` attribute painted by `paint` (red soil, green extra,
 * blue rock).
 */
export function heightfield(
  width: number,
  depth: number,
  segX: number,
  segZ: number,
  height: (x: number, z: number) => number,
  paint?: (x: number, z: number, y: number) => [number, number, number] | [number, number, number, number],
) {
  const geo = new THREE.PlaneGeometry(width, depth, segX, segZ)
  geo.rotateX(-Math.PI / 2)
  const pos = geo.attributes.position as THREE.BufferAttribute
  const splat = new Float32Array(pos.count * 4)
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i)
    const z = pos.getZ(i)
    const y = height(x, z)
    pos.setY(i, y)
    const p = paint ? paint(x, z, y) : [0, 0, 0]
    splat[i * 4] = p[0]
    splat[i * 4 + 1] = p[1]
    splat[i * 4 + 2] = p[2]
    splat[i * 4 + 3] = p[3] ?? 1
  }
  geo.setAttribute('splat', new THREE.BufferAttribute(splat, 4))
  geo.computeVertexNormals()
  // Tiled UVs in metres, for any material that wants them.
  const uv = geo.attributes.uv as THREE.BufferAttribute
  for (let i = 0; i < uv.count; i++) uv.setXY(i, pos.getX(i), -pos.getZ(i))
  return geo
}

// ---------------------------------------------------------------------------
// Models
// ---------------------------------------------------------------------------

export type ModelPart = { geometry: THREE.BufferGeometry; material: THREE.Material }
/** One plant or rock from a model file, standing on its own origin. */
export type Variant = { name: string; parts: ModelPart[]; size: THREE.Vector3 }

let gltf: GLTFLoader | null = null
const models = new Map<string, Promise<THREE.Group>>()

function loadScene(key: string) {
  let p = models.get(key)
  if (!p) {
    gltf ??= new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
    p = gltf.loadAsync(`${ROOT}/models/${key}.glb`).then((g) => g.scene)
    models.set(key, p)
  }
  return p
}

/** Foliage in these sets is alpha-blended; cut-outs sort correctly and anti-alias with MSAA. */
function tidy(m: THREE.Material) {
  const s = m as THREE.MeshStandardMaterial
  if (s.transparent || s.alphaTest > 0) {
    s.transparent = false
    s.alphaTest = 0.45
    s.alphaToCoverage = true
    s.side = THREE.DoubleSide
    s.depthWrite = true
  }
  return m
}

/**
 * The separate pieces of a model file, each re-centred to stand at the origin.
 * With `whole`, every piece is kept together as one.
 */
export async function variants(key: string, whole = false): Promise<Variant[]> {
  const scene = await loadScene(key)
  scene.updateMatrixWorld(true)
  const roots = whole ? [scene] : scene.children
  const out: Variant[] = []
  for (const root of roots) {
    const parts: ModelPart[] = []
    root.traverse((o) => {
      const mesh = o as THREE.Mesh
      if (!mesh.isMesh) return
      const g = mesh.geometry.clone().applyMatrix4(mesh.matrixWorld)
      parts.push({ geometry: g, material: tidy(mesh.material as THREE.Material) })
    })
    if (!parts.length) continue
    const box = new THREE.Box3()
    for (const p of parts) {
      p.geometry.computeBoundingBox()
      box.union(p.geometry.boundingBox!)
    }
    const c = box.getCenter(new THREE.Vector3())
    for (const p of parts) {
      p.geometry.translate(-c.x, -box.min.y, -c.z)
      p.geometry.computeBoundingBox()
      p.geometry.computeBoundingSphere()
    }
    out.push({ name: root.name, parts, size: box.getSize(new THREE.Vector3()) })
  }
  return out
}

export type Placement = {
  x: number
  y: number
  z: number
  /** Turn about the vertical, radians. */
  rot?: number
  scale?: number
  /** Which piece of the file; by default chosen from the placement's position. */
  variant?: number
  /** Lean, radians, about x and z. */
  tilt?: [number, number]
}

export type ScatterOpts = {
  /** Keep the model file in one piece instead of choosing among its parts. */
  whole?: boolean
  /** Scale every piece so the tallest one is this many metres. */
  fit?: number
  /** Only these pieces. */
  only?: number[]
  cast?: boolean
  receive?: boolean
  wind?: WindOpts
  /** Multiplies every material's colour. */
  tint?: THREE.ColorRepresentation
  /** Adjust a material after it is copied for this scatter. */
  adjust?: (m: THREE.MeshStandardMaterial) => void
}

/**
 * Plants a model file many times over as instanced meshes, one draw per piece
 * per material, however many copies. Resolves once they are in the scene; the
 * world goes on building without waiting.
 */
export async function scatter(parent: THREE.Object3D, key: string, items: Placement[], opts: ScatterOpts = {}) {
  if (!items.length) return
  const all = await variants(key, opts.whole)
  const pool = (opts.only ?? all.map((_, i) => i)).filter((i) => i < all.length)
  if (!pool.length) return
  const tallest = Math.max(...pool.map((i) => all[i].size.y)) || 1
  const fit = opts.fit ? opts.fit / tallest : 1

  const byVariant = new Map<number, Placement[]>()
  items.forEach((p, n) => {
    const v =
      p.variant !== undefined
        ? pool[p.variant % pool.length]
        : pool[Math.abs(Math.floor(p.x * 7.13 + p.z * 3.71 + n * 0.37)) % pool.length]
    if (!byVariant.has(v)) byVariant.set(v, [])
    byVariant.get(v)!.push(p)
  })

  const mats = new Map<THREE.Material, THREE.MeshStandardMaterial>()
  const matFor = (m: THREE.Material) => {
    let c = mats.get(m)
    if (!c) {
      c = (m as THREE.MeshStandardMaterial).clone()
      if (opts.tint) c.color.multiply(new THREE.Color(opts.tint))
      opts.adjust?.(c)
      if (opts.wind) windify(c, opts.wind)
      mats.set(m, c)
    }
    return c
  }

  const m4 = new THREE.Matrix4()
  const q = new THREE.Quaternion()
  const e = new THREE.Euler()
  const s = new THREE.Vector3()
  const v3 = new THREE.Vector3()
  for (const [vi, list] of byVariant) {
    const set: THREE.InstancedMesh[] = []
    for (const part of all[vi].parts) {
      const mat = matFor(part.material)
      const mesh = new THREE.InstancedMesh(part.geometry, mat, list.length)
      list.forEach((p, i) => {
        e.set(p.tilt?.[0] ?? 0, p.rot ?? 0, p.tilt?.[1] ?? 0)
        q.setFromEuler(e)
        s.setScalar((p.scale ?? 1) * fit)
        m4.compose(v3.set(p.x, p.y, p.z), q, s)
        mesh.setMatrixAt(i, m4)
      })
      mesh.instanceMatrix.needsUpdate = true
      mesh.computeBoundingSphere()
      mesh.castShadow = opts.cast ?? true
      mesh.receiveShadow = opts.receive ?? true
      if (opts.wind && mesh.castShadow) mesh.customDepthMaterial = windDepth({ ...opts.wind, map: mat.map, alphaTest: mat.alphaTest || undefined })
      parent.add(mesh)
      set.push(mesh)
    }
    if (set.length) cullInstances(set, { margin: 1 })
  }
}

/** A single copy of a whole model, as an ordinary object to place by hand. */
export async function place(parent: THREE.Object3D, key: string, at: Placement, opts: Omit<ScatterOpts, 'whole'> = {}) {
  return scatter(parent, key, [at], { ...opts, whole: true })
}

/**
 * Ground as a disc whose rings spread out with distance: centimetre detail
 * where the camera is, a few metres per vertex at the horizon, all one mesh.
 */
export function radialGround(
  radius: number,
  height: (x: number, z: number) => number,
  paint?: (x: number, z: number, y: number) => [number, number, number] | [number, number, number, number],
  opts: { cx?: number; cz?: number; segs?: number; first?: number; growth?: number } = {},
) {
  const cx = opts.cx ?? 0
  const cz = opts.cz ?? 0
  const segs = opts.segs ?? 256
  const rings: number[] = [0]
  let r = opts.first ?? 0.6
  while (r < radius) {
    rings.push(r)
    r = r * (opts.growth ?? 1.035) + 0.25
  }
  rings.push(radius)
  const pos: number[] = []
  const uv: number[] = []
  const splat: number[] = []
  const idx: number[] = []
  const vert = (x: number, z: number) => {
    const y = height(x, z)
    pos.push(x, y, z)
    uv.push(x, -z)
    const p = paint ? paint(x, z, y) : [0, 0, 0]
    splat.push(p[0], p[1], p[2], p[3] ?? 1)
  }
  vert(cx, cz)
  for (let i = 1; i < rings.length; i++) {
    // Stagger alternate rings half a step, so the triangles stay even.
    const off = (i % 2) * 0.5
    for (let s = 0; s < segs; s++) {
      const a = ((s + off) / segs) * Math.PI * 2
      vert(cx + Math.cos(a) * rings[i], cz + Math.sin(a) * rings[i])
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
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2))
  geo.setAttribute('splat', new THREE.Float32BufferAttribute(splat, 4))
  geo.setIndex(idx)
  geo.computeVertexNormals()
  geo.computeBoundingSphere()
  return geo
}
