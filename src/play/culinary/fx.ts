import * as THREE from 'three'
import type { Engine } from './engine'
import { food, NOISE, rng, type Uniforms } from './materials'

const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), V = new THREE.Vector3(), S = new THREE.Vector3(), E = new THREE.Euler()

/** Steam: soft curls that rise, twist and thin out. Set `power` 0 to 1. */
export class Steam {
  readonly mesh: THREE.Mesh
  power = 0
  private now = 0
  private u: Uniforms
  constructor(g: Engine, x: number, y: number, z: number, w = 2, h = 3) {
    this.u = { time: { value: 0 }, power: { value: 0 }, seed: { value: x * 3.7 + z } }
    this.mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h).translate(0, h / 2, 0),
      new THREE.ShaderMaterial({
        uniforms: this.u, transparent: true, depthWrite: false, toneMapped: false,
        vertexShader: `varying vec2 vUv; varying float vZ; void main(){ vUv=uv; vec4 c=modelViewMatrix*vec4(0.,0.,0.,1.); vec3 up=(viewMatrix*vec4(0.,1.,0.,0.)).xyz; vec4 q=c+vec4(position.x,0.,0.,0.)+vec4(normalize(up)*position.y,0.); vZ=q.z; gl_Position=projectionMatrix*q; }`,
        fragmentShader: `varying vec2 vUv; uniform float time,power,seed; ${NOISE}
          void main(){ vec2 q=vUv; float t=time*.42; q.x+=(vn(vec3(q.y*2.2-t*1.2,seed,t*.4))-.5)*.42*q.y; vec2 w=vec2(fbm(vec3(q*vec2(3.,1.8)-vec2(0.,t),seed)),fbm(vec3(q*vec2(3.,1.8)-vec2(4.,t*1.1),seed+5.)));
            float n=fbm(vec3(q*vec2(4.2,2.)+w*1.9-vec2(0.,t*1.7),seed+t*.3)); float side=smoothstep(.5,.08,abs(q.x-.5)*(1.15-.25*q.y)); float a=smoothstep(.42,.80,n)*side*smoothstep(0.,.16,vUv.y)*smoothstep(1.,.25,vUv.y);
            gl_FragColor=vec4(vec3(1.05,1.04,1.02),a*power*.62); }`,
      })
    )
    this.mesh.position.set(x, y, z)
    this.mesh.renderOrder = 20
    this.mesh.frustumCulled = false
    g.scene.add(this.mesh)
    g.frame((dt) => { this.now += (this.power - this.now) * Math.min(1, dt * 1.6); this.u.time.value += dt; this.u.power.value = this.now; this.mesh.visible = this.now > 0.01 })
  }
}

type Bit = { p: THREE.Vector3; v: THREE.Vector3; life: number; size: number; floor: number; stay: boolean }

/** Drops, grains and crumbs thrown about: they fall, bounce once or stick, and fade. */
export class Particles {
  readonly mesh: THREE.InstancedMesh
  private bits: Bit[] = []
  private cap: number
  constructor(g: Engine, mat: THREE.Material, geo: THREE.BufferGeometry = new THREE.IcosahedronGeometry(1, 1), cap = 260) {
    this.cap = cap
    this.mesh = new THREE.InstancedMesh(geo, mat, cap)
    this.mesh.count = 0
    this.mesh.frustumCulled = false
    g.scene.add(this.mesh)
    g.frame((dt) => this.step(dt))
  }
  emit(at: THREE.Vector3, n: number, o: { spread?: number; up?: number; size?: number; floor?: number; life?: number; stay?: boolean; area?: number } = {}) {
    const { spread = 1, up = 2, size = 0.02, floor = -9, life = 0.9, stay = false, area = 0.05 } = o
    for (let i = 0; i < n; i++) {
      if (this.bits.length >= this.cap) this.bits.shift()
      const a = Math.random() * 6.283, r = Math.random()
      this.bits.push({ p: at.clone().add(V.set(Math.cos(a) * area * r, 0, Math.sin(a) * area * r)), v: new THREE.Vector3(Math.cos(a) * spread * r, up * (0.35 + Math.random() * 0.65), Math.sin(a) * spread * r), life: life * (0.6 + Math.random() * 0.8), size: size * (0.5 + Math.random()), floor, stay })
    }
  }
  clear() { this.bits = [] }
  private step(dt: number) {
    if (!this.bits.length && !this.mesh.count) return
    this.bits = this.bits.filter((b) => (b.life -= dt) > 0)
    this.bits.forEach((b, i) => {
      if (b.p.y > b.floor || b.v.y > 0) { b.v.y -= 11 * dt; b.p.addScaledVector(b.v, dt) }
      if (b.p.y <= b.floor) { b.p.y = b.floor; if (b.stay) b.v.set(0, 0, 0); else { b.v.multiplyScalar(0.25); b.v.y = 0 } }
      const s = b.size * Math.min(1, b.life * 5), sp = Math.min(1.8, 1 + b.v.length() * 0.12)
      Q.setFromUnitVectors(S.set(0, 1, 0), V.copy(b.v).lengthSq() > 0.01 ? V.normalize() : V.set(0, 1, 0))
      this.mesh.setMatrixAt(i, M.compose(b.p, Q, S.set(s, s * sp, s)))
    })
    this.mesh.count = this.bits.length
    this.mesh.instanceMatrix.needsUpdate = true
  }
}

/** The surface of a hot liquid: ripples, a rolling boil and bubbles that swell and burst. */
export class Broth {
  readonly mesh: THREE.Mesh
  readonly bubbles: THREE.InstancedMesh
  /** 0 still, 0.4 a gentle simmer, 1 a rolling boil. */
  boil = 0
  readonly u: Uniforms
  private r: number
  private b: { x: number; z: number; t: number; s: number; d: number }[] = []
  constructor(g: Engine, radius: number, color: THREE.ColorRepresentation, opacity: number) {
    this.r = radius
    this.u = { time: { value: 0 }, boil: { value: 0 } }
    const mat = food({
      color, roughness: 0.06, transparent: true, opacity, clearcoat: 1, clearcoatRoughness: 0.02, uniforms: this.u, depthWrite: false,
      surface: `float t=time; vec3 q=vec3(p.xz*3.2,t*.55); float w=vn(q)*.6+vn(q*2.3+4.)*.3; vec3 k=vec3(p.xz*5.5,t*1.7); float b=vn(k)*.6+vn(k*2.1)*.4; hgt=w*(.012+.03*boil)+b*b*.11*boil; float o=smoothstep(.60,.66,vn(vec3(p.xz*7.,t*.12))); hgt+=o*.004; col=mix(col,col*vec3(1.12,1.0,.72),o*.5); rgh=.05;`,
    })
    this.mesh = new THREE.Mesh(new THREE.CircleGeometry(radius, 64).rotateX(-Math.PI / 2), mat)
    g.dim(mat, 0.4)
    this.mesh.renderOrder = 5
    this.mesh.receiveShadow = true
    const film = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.03, transparent: true, opacity: 0.28, clearcoat: 1, depthWrite: false })
    this.bubbles = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 14, 7, 0, 6.2832, 0, 1.5), film, 90)
    this.bubbles.count = 0; this.bubbles.renderOrder = 6; this.bubbles.frustumCulled = false
    this.mesh.add(this.bubbles)
    g.scene.add(this.mesh)
    g.frame((dt) => this.step(dt))
  }
  private step(dt: number) {
    if (!this.mesh.visible) return
    this.u.time.value += dt * (0.7 + this.boil); this.u.boil.value += (this.boil - this.u.boil.value) * Math.min(1, dt * 3)
    const boil = this.u.boil.value as number
    if (this.b.length < 90 && Math.random() < boil * dt * 95) {
      const a = Math.random() * 6.283, d = Math.sqrt(Math.random()) * this.r * 0.95
      this.b.push({ x: Math.cos(a) * d, z: Math.sin(a) * d, t: 0, s: (0.025 + Math.random() ** 2 * 0.085) * (0.6 + boil * 0.7), d: 0.35 + Math.random() * 0.5 })
    }
    this.b = this.b.filter((q) => (q.t += dt) < q.d)
    Q.identity()
    this.b.forEach((q, i) => { const s = q.s * Math.min(1, (q.t / q.d) * 2.2); this.bubbles.setMatrixAt(i, M.compose(V.set(q.x, 0, q.z), Q, S.set(s, s * 0.75, s))) })
    this.bubbles.count = this.b.length; this.bubbles.instanceMatrix.needsUpdate = true
  }
}

/** A ring of gas flames under a pot. `heat` 0 to 1. */
export class Flames {
  heat = 0
  private now = 0
  constructor(g: Engine, x: number, y: number, z: number, radius: number) {
    const u: Uniforms = { time: { value: 0 }, heat: { value: 0 } }
    const n = 34, geo = new THREE.ConeGeometry(0.052, 0.3, 10, 6, true).translate(0, 0.15, 0)
    const m = new THREE.InstancedMesh(geo, new THREE.ShaderMaterial({
      uniforms: u, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, toneMapped: false,
      vertexShader: `uniform float time,heat; varying float vY; ${NOISE} void main(){ vY=position.y/.3; vec3 p=position; float id=float(gl_InstanceID); float f=vn(vec3(id*3.1,time*9.,0.)); p.y*=heat*(.75+.5*f); p.x+=(vn(vec3(id,time*7.,vY*2.))-.5)*.06*vY; gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(p,1.); }`,
      fragmentShader: `varying float vY; uniform float heat; void main(){ vec3 c=mix(vec3(.10,.32,1.5),vec3(.28,.62,1.9),smoothstep(.5,0.,vY)); c=mix(c,vec3(1.3,.55,.18),smoothstep(.62,1.,vY)*.6); gl_FragColor=vec4(c,(1.-vY)*.62*smoothstep(0.,.1,heat)); }`,
    }), n)
    for (let i = 0; i < n; i++) { const a = (i / n) * 6.283; m.setMatrixAt(i, M.compose(V.set(Math.cos(a) * radius, 0, Math.sin(a) * radius), Q.setFromEuler(E.set(Math.sin(a) * 0.75, 0, -Math.cos(a) * 0.75)), S.set(1, 1, 1))) }
    m.position.set(x, y, z); m.frustumCulled = false; m.renderOrder = 8
    g.scene.add(m)
    g.frame((dt) => { this.now += (this.heat - this.now) * Math.min(1, dt * 5); u.time.value += dt; u.heat.value = this.now; m.visible = this.now > 0.02 })
  }
}

/** A falling thread of liquid from one point to another, wobbling as it drops. */
export class Stream {
  readonly mesh: THREE.Mesh
  /** 0 off, 1 full flow. */
  flow = 0
  readonly from = new THREE.Vector3()
  readonly to = new THREE.Vector3()
  private now = 0
  constructor(g: Engine, color: THREE.ColorRepresentation, width: number, opacity = 0.7) {
    const seg = 22, rad = 10
    const geo = new THREE.CylinderGeometry(1, 1, 1, rad, seg, true)
    const base = geo.attributes.position.array.slice()
    this.mesh = new THREE.Mesh(geo, new THREE.MeshPhysicalMaterial({ color, roughness: 0.04, transparent: opacity < 1, opacity, clearcoat: 1, clearcoatRoughness: 0.02 }))
    g.dim(this.mesh.material as THREE.MeshPhysicalMaterial, 0.5)
    this.mesh.frustumCulled = false; this.mesh.renderOrder = 7
    g.scene.add(this.mesh)
    g.frame((dt) => {
      this.now += (this.flow - this.now) * Math.min(1, dt * 9)
      this.mesh.visible = this.now > 0.03
      if (!this.mesh.visible) return
      const p = geo.attributes.position
      for (let i = 0; i < p.count; i++) {
        const t = 0.5 - base[i * 3 + 1], w = width * this.now * (1.05 - 0.5 * Math.sqrt(t)) * (1 + 0.16 * Math.sin(t * 24 - g.time * 26) + 0.08 * Math.sin(t * 51 - g.time * 41))
        // Leaves sideways, then falls straight: a short parabola.
        const s = 1 - (1 - Math.min(1, t * 2.2)) ** 2
        p.setXYZ(i, this.from.x + (this.to.x - this.from.x) * s + base[i * 3] * w, this.from.y + (this.to.y - this.from.y) * t ** 1.25, this.from.z + (this.to.z - this.from.z) * s + base[i * 3 + 2] * w)
      }
      p.needsUpdate = true
      geo.computeVertexNormals()
    })
  }
}

/** A long grain of rice, blunt at both ends. */
export const grainGeometry = () => { const g = new THREE.CapsuleGeometry(0.019, 0.062, 2, 6); g.scale(1, 1, 0.82); return g }

export { rng, M, Q, V, S, E }
