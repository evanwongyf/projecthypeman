import * as THREE from 'three'

/** Noise shared by every food shader. */
export const NOISE = /* glsl */ `
float h13(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
vec3 h33(vec3 p){ p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.xxy+p.yxx)*p.zyx); }
float vn(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(mix(h13(i),h13(i+vec3(1,0,0)),f.x),mix(h13(i+vec3(0,1,0)),h13(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(h13(i+vec3(0,0,1)),h13(i+vec3(1,0,1)),f.x),mix(h13(i+vec3(0,1,1)),h13(i+vec3(1,1,1)),f.x),f.y),f.z); }
float fbm(vec3 p){ float a=.5,s=0.; for(int i=0;i<4;i++){ s+=a*vn(p); p=p*2.03+7.1; a*=.5; } return s; }
float cell(vec3 p){ vec3 i=floor(p),f=fract(p); float d=9.; for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)for(int z=-1;z<=1;z++){ vec3 o=vec3(x,y,z); vec3 r=o+h33(i+o)-f; d=min(d,dot(r,r)); } return sqrt(d); }
`

export type Uniforms = Record<string, THREE.IUniform>

type FoodSpec = THREE.MeshPhysicalMaterialParameters & {
  /** GLSL run per pixel: change `col` (linear), `rgh` and `hgt` (bump height, in world units) from the object-space point `p`. */
  surface?: string
  uniforms?: Uniforms
  /** Light passing through the flesh, 0 to 1. */
  glow?: number
}

/**
 * A physically based material whose colour, roughness and relief are worked out
 * per pixel from the object-space position, so food needs no UVs and stays
 * detailed however close the camera gets.
 */
export function food({ surface, uniforms = {}, glow = 0, ...params }: FoodSpec): THREE.MeshPhysicalMaterial {
  const m = new THREE.MeshPhysicalMaterial(params)
  m.userData.uniforms = uniforms
  const decl = Object.entries(uniforms)
    .map(([k, u]) => `uniform ${typeof u.value === 'number' ? 'float' : u.value instanceof THREE.Texture ? 'sampler2D' : u.value instanceof THREE.Vector3 || u.value instanceof THREE.Color ? 'vec3' : 'vec4'} ${k};`)
    .join('\n')
  // Foods with the same surface share one compiled shader.
  const key = `${surface ?? ''}|${decl}|${glow}`
  m.customProgramCacheKey = () => key
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, uniforms)
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vObj; varying vec3 vObjN; varying vec3 vWld;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvObj=position; vObjN=normal; vWld=(modelMatrix*vec4(position,1.)).xyz;')
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vObj; varying vec3 vObjN; varying vec3 vWld;\n${decl}\n${NOISE}
        void surf(vec3 p, vec3 nn, inout vec3 col, inout float rgh, inout float hgt){ ${surface ?? ''} }`)
      .replace('#include <color_fragment>', `#include <color_fragment>\nfloat fRgh=roughness; float fHgt=0.; surf(vObj, normalize(vObjN), diffuseColor.rgb, fRgh, fHgt);`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor*=clamp(fRgh/max(roughness,1e-3),0.,4.);')
      .replace(
        '#include <normal_fragment_maps>',
        `#include <normal_fragment_maps>
        { vec3 sx=dFdx(-vViewPosition), sy=dFdy(-vViewPosition); vec3 r1=cross(sy,normal), r2=cross(normal,sx); float det=dot(sx,r1);
          // Relief finer than a pixel is faded out, so it never shimmers.
          float px=length(fwidth(vObj)); vec2 dH=vec2(dFdx(fHgt),dFdy(fHgt))*(1.-smoothstep(.01,.035,px));
          vec3 g=sign(det)*(dH.x*r1+dH.y*r2); normal=normalize(abs(det)*normal-g); }`
      )
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\n{ float rim=1.-saturate(dot(normal,normalize(vViewPosition))); totalEmissiveRadiance+=diffuseColor.rgb*${glow.toFixed(3)}*(.35+.65*rim); }`)
  }
  return m
}

const rng = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}
export { rng }

/**
 * Sauce poured from above, painted into a map over the plate. The food's own
 * shader reads it, so the sauce runs over skin and cut meat as one glossy film.
 */
export class SauceMap {
  readonly half = 2.5
  readonly tex: THREE.DataTexture
  readonly at = new THREE.Vector3()
  private n = 256
  private a = new Float32Array(this.n * this.n)
  private b = new Uint8Array(this.n * this.n * 4)
  constructor() { this.tex = new THREE.DataTexture(this.b, this.n, this.n); this.tex.magFilter = this.tex.minFilter = THREE.LinearFilter; this.tex.needsUpdate = true }
  splat(x: number, z: number, r: number, k: number) {
    const { n, half } = this, s = n / (2 * half), cx = (x - this.at.x + half) * s, cz = (z - this.at.z + half) * s, R = r * s * 2
    for (let j = Math.max(0, Math.floor(cz - R)); j <= Math.min(n - 1, cz + R); j++) for (let i = Math.max(0, Math.floor(cx - R)); i <= Math.min(n - 1, cx + R); i++) {
      const d = ((i - cx) ** 2 + (j - cz) ** 2) / (r * s) ** 2, q = i + n * j
      this.a[q] = Math.min(1, this.a[q] + k * Math.exp(-d * 1.6)); this.b[q * 4] = this.a[q] * 255
    }
    this.tex.needsUpdate = true
  }
  uniforms(): Uniforms { return { sauce: { value: this.tex }, sauceAt: { value: this.at } } }
}
const SAUCED = `{ float m=texture2D(sauce,(vWld.xz-sauceAt.xz)/5.+.5).r; m=smoothstep(.16,.85,m+.10*(vn(vWld*22.)-.5)); col=mix(col,mix(col*vec3(.72,.36,.11),vec3(.13,.036,.007),m*m),smoothstep(0.,.5,m)*.92); hgt=mix(hgt,hgt*.25,m)+m*.016; rgh=mix(rgh,.07,m); }`

/** Chicken skin. `cook` takes it from raw pink to poached ivory; `wet` from matt to glossy; `salt` whitens it. */
export function chickenSkin(sauce?: SauceMap) {
  const uniforms: Uniforms = { ...sauce?.uniforms(), cook: { value: 0 }, wet: { value: 0 }, salt: { value: 0 } }
  return food({
    color: 0xffffff,
    roughness: 0.5,
    clearcoat: 0.85,
    clearcoatRoughness: 0.2,
    ior: 1.42,
    glow: 0.06,
    uniforms,
    surface: /* glsl */ `
      float big=fbm(p*2.1+3.), mid=fbm(p*6.3), fine=vn(p*34.);
      vec3 raw=mix(vec3(.80,.47,.36),vec3(.86,.62,.44),smoothstep(.3,.62,big));
      raw=mix(raw,vec3(.84,.36,.30),smoothstep(.5,.72,mid)*.5);
      raw=mix(raw,vec3(.90,.70,.42),smoothstep(.55,.75,fbm(p*3.4+9.))*.55);
      vec3 done=mix(vec3(.93,.75,.43),vec3(.97,.87,.62),smoothstep(.3,.65,big));
      done=mix(done,vec3(.90,.64,.28),smoothstep(.50,.74,mid)*.35); done=mix(done,vec3(.95,.87,.70),smoothstep(.55,.75,fbm(p*4.+31.))*.5);
      col=mix(raw,done,cook);
      float c=cell(p*31.+fbm(p*6.)*2.2), pore=smoothstep(.50,.08,c)*(.35+.65*smoothstep(.35,.6,vn(p*3.7+2.)));
      float wr=fbm(p*vec3(11.,14.,14.)+fbm(p*4.)*2.);
      col*=1.-.10*smoothstep(.5,.9,c)-.05*fine;
      col=mix(col,col*vec3(1.04,.92,.80),pore*.5);
      hgt=(pore*.0042+wr*.013+mid*.022)*mix(1.,.36,cook);
      float veins=smoothstep(.03,.0,abs(fbm(p*3.+20.)-.5))*(1.-cook); col=mix(col,vec3(.62,.32,.36),veins*.18);
      rgh=mix(.55,.20,wet)+.10*mid;
      float s=step(.80,h13(floor(p*62.)))*salt; col=mix(col,vec3(.95),s*.85); hgt+=s*.012; rgh=mix(rgh,.35,s);${sauce ? SAUCED : ''}`,
  })
}

/** The cut face of poached chicken: long fibres, faintly moist, a gel line under the skin. */
export const chickenMeat = (sauce?: SauceMap) =>
  food({
    color: 0xffffff, roughness: 0.42, clearcoat: 0.15, clearcoatRoughness: 0.3, glow: 0.55, uniforms: sauce?.uniforms(),
    surface: /* glsl */ `
      float a=vn(vec3(p.y*9.,p.z*15.,p.x*2.)), f=vn(vec3(p.y*28.+a*3.,p.z*48.,p.x*3.)), b=fbm(p*4.);
      col=mix(vec3(1.,.77,.47),vec3(1.,.90,.66),f*.6+a*.4); col=mix(col,vec3(.93,.76,.62),smoothstep(.55,.75,b)*.4);
      float seam=smoothstep(.035,.0,abs(fbm(vec3(p.y*3.,p.z*4.,1.))-.47)); col*=1.-seam*.05; hgt=f*.004+a*.003; rgh=.32+.2*f;${sauce ? SAUCED : ''}`,
  })

export const cucumberSkin = () =>
  food({
    color: 0xffffff, roughness: 0.36, clearcoat: 0.5, clearcoatRoughness: 0.25,
    surface: /* glsl */ `
      float th=atan(p.z,p.y); float st=vn(vec3(th*7.,p.x*.8,3.))*.6+vn(vec3(th*19.,p.x*2.,8.))*.4;
      col=mix(vec3(.018,.075,.016),vec3(.085,.20,.040),smoothstep(.38,.72,st));
      col=mix(col,vec3(.36,.46,.16),smoothstep(.72,.9,st)*.5);
      float c=cell(vec3(p.x*5.,p.y*8.,p.z*8.)); float w=smoothstep(.2,.03,c); col=mix(col,vec3(.30,.36,.18),w*.5);
      hgt=w*.018+st*.012+vn(p*50.)*.0016; rgh=.30+.2*vn(p*12.);`,
  })

export const chilliSkin = () =>
  food({
    color: 0xffffff, roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.08, glow: 0.05,
    surface: /* glsl */ `col=mix(vec3(.52,.008,.006),vec3(.78,.035,.012),fbm(p*3.)); hgt=fbm(p*vec3(3.,9.,9.))*.018; rgh=.2;`,
  })

export const stemGreen = () => food({ color: 0xffffff, roughness: 0.55, surface: `col=mix(vec3(.10,.22,.03),vec3(.26,.40,.08),fbm(p*9.)); hgt=vn(p*vec3(6.,40.,40.))*.008;` })

export const garlicSkin = () =>
  food({
    color: 0xffffff, roughness: 0.42, clearcoat: 0.3, glow: 0.08,
    surface: /* glsl */ `float s=vn(vec3(atan(p.z,p.y)*9.,p.x*2.,1.)); col=mix(vec3(.93,.87,.72),vec3(.97,.94,.85),s); col=mix(col,vec3(.72,.46,.50),smoothstep(.62,.9,s)*.22); hgt=s*.012; rgh=.42;`,
  })
export const garlicFlesh = () =>
  food({ color: 0xffffff, roughness: 0.32, clearcoat: 0.55, clearcoatRoughness: 0.2, glow: 0.22, surface: `float n=fbm(p*11.); col=mix(vec3(.90,.78,.47),vec3(.97,.90,.68),n); hgt=n*.014; rgh=.3;` })

export const leaf = () =>
  food({ color: 0xffffff, roughness: 0.5, clearcoat: 0.25, side: THREE.DoubleSide, glow: 0.05, surface: `col=mix(vec3(.05,.17,.02),vec3(.16,.36,.05),fbm(p*6.)); hgt=vn(p*30.)*.004;` })

/** Granite of the mortar. */
export const granite = () =>
  food({
    color: 0xffffff, roughness: 0.78,
    surface: `float n=fbm(p*5.),s=h13(floor(p*58.)); col=mix(vec3(.17,.17,.175),vec3(.31,.31,.305),n); col=mix(col,vec3(.52),step(.86,s)*.7); col=mix(col,vec3(.05),step(s,.12)*.7); hgt=(vn(p*46.)+cell(p*17.))*.011; rgh=.78;`,
  })

export const paste = () =>
  food({
    color: 0xffffff, roughness: 0.25, clearcoat: 0.9, clearcoatRoughness: 0.18, glow: 0.05,
    surface: /* glsl */ `float n=fbm(p*9.),c=cell(p*15.); col=mix(vec3(.58,.018,.004),vec3(.80,.075,.012),n);
      col=mix(col,vec3(.90,.72,.40),step(.80,h13(floor(p*21.)))*smoothstep(.45,.2,c)*.8); col=mix(col,vec3(.40,.01,.0),smoothstep(.5,.75,vn(p*18.))*.6); hgt=n*.05+(1.-c)*.022; rgh=.22+.2*n;`,
  })

/** Stainless steel with a turned grain. */
export const steel = (roughness = 0.24, color = 0xc9cbcc) =>
  food({ color, metalness: 1, roughness, surface: `float g=vn(vec3(p.y*90.,atan(p.z,p.x)*1.5,1.)); rgh=${roughness.toFixed(2)}*(.92+.2*g); hgt=g*.00022;` })

/** The blade: brushed along its length, with a brighter honed bevel at the edge. */
export const bladeSteel = () =>
  food({
    color: 0xffffff, metalness: 1, roughness: 0.2,
    surface: `float g=vn(vec3(p.x*160.,p.y*2.,1.))*.6+vn(vec3(p.x*50.,p.y*1.,4.))*.4; col=mix(vec3(.64,.65,.66),vec3(.78,.79,.80),g); float e=smoothstep(.10,.085,p.y); col=mix(col,vec3(.86),e); rgh=mix(.20+.12*g,.12,e); hgt=g*.0005*(1.-e);`,
  })

export const enamel = (color: THREE.ColorRepresentation) =>
  food({ color, side: THREE.DoubleSide, roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.06, surface: `hgt=fbm(p*3.)*.0012+vn(p*40.)*.0003;` })

export const porcelain = () =>
  food({ color: 0xf3f0ea, side: THREE.DoubleSide, roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.05, surface: `hgt=vn(p*7.)*.002;` })

/** Pale terrazzo, as in an old coffee shop. */
export const terrazzo = () =>
  food({
    color: 0xffffff, roughness: 0.3, clearcoat: 0.35, clearcoatRoughness: 0.15,
    surface: /* glsl */ `
      vec3 q=vec3(p.x*4.2,3.,p.z*4.2); vec2 i=floor(q.xz),f=fract(q.xz); float d=9.,d2=9.; vec2 id=i;
      for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){ vec2 o=vec2(x,y); vec2 r=o+h33(vec3(i+o,2.)).xy-f; float k=max(abs(r.x+r.y*.35),abs(r.y-r.x*.3)); if(k<d){d2=d;d=k;id=i+o;} else if(k<d2) d2=k; }
      float t=h13(vec3(id,9.)), sz=.13+.22*h13(vec3(id,4.)); float chip=smoothstep(sz+.02,sz-.02,d+.07*vn(vec3(q.xz*3.,1.)))*step(.0,d2-d-.06);
      vec3 base=mix(vec3(.60,.585,.55),vec3(.66,.645,.61),fbm(vec3(p.xz*3.,1.)));
      vec3 cc=t<.3?vec3(.30,.29,.28):t<.52?vec3(.80,.78,.74):t<.7?vec3(.47,.25,.17):t<.86?vec3(.55,.45,.32):vec3(.20,.27,.25);
      cc*=.85+.3*vn(vec3(q.xz*6.,2.)); col=mix(base,cc,chip*.85);
      float fine=step(.965,h13(floor(vec3(p.x*42.,1.,p.z*42.)))); col=mix(col,vec3(.33),fine*.4); col*=.74; rgh=.32+.1*vn(p*3.);`,
  })

/** Uncooked rice is glassy; cooked, it is soft and slightly yellow with chicken fat. */
export function riceGrain() {
  const uniforms: Uniforms = { cook: { value: 0 }, oil: { value: 0 } }
  return food({
    color: 0xffffff, roughness: 0.4, clearcoat: 0.35, clearcoatRoughness: 0.3, glow: 0.3, uniforms,
    surface: `float n=vn(p*60.); vec3 raw=mix(vec3(.80,.78,.70),vec3(.95,.94,.90),n); vec3 done=mix(vec3(.95,.83,.53),vec3(.98,.92,.70),n); col=mix(raw,done,max(cook,oil*.6)); rgh=mix(.45,.2,max(oil,cook*.7));`,
  })
}
