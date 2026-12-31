import * as THREE from 'three'
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js'
import { HDRLoader } from 'three/addons/loaders/HDRLoader.js'

export const ASSETS = '/play/culinary'

const QUAD = `varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`
const DEPTH = `uniform sampler2D tDepth; uniform vec2 nf; float viewZ(vec2 uv){ float d=texture2D(tDepth,uv).x; return nf.x*nf.y/((nf.y-nf.x)*d-nf.y); }`

const pass = (frag: string, u: Record<string, unknown>) =>
  new FullScreenQuad(new THREE.ShaderMaterial({ vertexShader: QUAD, fragmentShader: frag, uniforms: Object.fromEntries(Object.entries(u).map(([k, value]) => [k, { value }])), depthTest: false, depthWrite: false, toneMapped: false }))
type Quad = ReturnType<typeof pass>
const uni = (q: Quad) => (q.material as THREE.ShaderMaterial).uniforms

export const ease = {
  io: (t: number) => t * t * (3 - 2 * t),
  in: (t: number) => t * t * t,
  out: (t: number) => 1 - (1 - t) ** 3,
  back: (t: number) => 1 + 2.2 * (t - 1) ** 3 + 1.2 * (t - 1) ** 2,
  line: (t: number) => t,
}
export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t

export type View = { at: [number, number, number]; look: [number, number, number]; fov?: number; blur?: number }

const LEVEL = 'hypeman.culinary.level'
const readLevel = () => { try { return clamp(Math.floor(Number(localStorage.getItem(LEVEL)) || 0) - 1, 0, 2) } catch { return 0 } }

/**
 * The renderer, camera and clock. The picture is drawn once into a
 * high-range buffer, then finished in a few cheap passes: contact shade,
 * depth of field, a little bloom, filmic colour. Quality steps down by
 * itself when frames run long, so it stays smooth on a school laptop.
 */
export class Engine {
  readonly gl: THREE.WebGLRenderer
  readonly scene = new THREE.Scene()
  readonly camera = new THREE.PerspectiveCamera(30, 1.6, 0.5, 60)
  readonly sun = new THREE.DirectionalLight(0xfff0d8, 2.7)
  time = 0
  running = false
  /** Pointer in screen space, -1 to 1. */
  readonly pointer = new THREE.Vector2()
  pointerDown = false

  private frames = new Set<(dt: number) => void>()
  private tweens = new Set<{ t: number; dur: number; fn: (k: number) => void; ease: (t: number) => number; done: () => void }>()
  private raf = 0
  private last = 0
  private size = new THREE.Vector2(1, 1)
  private dpr = 1
  /** 0 is best. 1 smooths edges with a filter; 2 redraws shadows every other frame; 3 is smaller, without contact shade. Starts one better than last time needed. */
  private level = readLevel()
  private odd = false
  private slow = 0
  private seen = 0
  private main!: THREE.WebGLRenderTarget
  private half!: THREE.WebGLRenderTarget
  private aoA!: THREE.WebGLRenderTarget
  private aoB!: THREE.WebGLRenderTarget
  private glowA!: THREE.WebGLRenderTarget
  private glowB!: THREE.WebGLRenderTarget
  private view: Required<View> = { at: [0, 4, 7], look: [0, 0.4, 0], fov: 30, blur: 1 }
  private pos = new THREE.Vector3(0, 4, 7)
  private look = new THREE.Vector3(0, 0.4, 0)
  private blur = 1
  private stiff = 2.6
  private shake = 0
  private orbit = 0
  private ray = new THREE.Raycaster()
  private host: HTMLElement
  private off: (() => void)[] = []

  private ao = pass(
    `varying vec2 vUv; uniform mat4 ip; uniform vec2 px; uniform float proj; ${DEPTH}
     vec3 vp(vec2 uv){ float z=viewZ(uv); vec4 c=ip*vec4(uv*2.-1.,0.,1.); return c.xyz/c.w*(z/(c.z/c.w)); }
     void main(){ vec3 p=vp(vUv); if(p.z<-40.){ gl_FragColor=vec4(1.); return; }
       vec3 r=vp(vUv+vec2(px.x,0.))-p,l=p-vp(vUv-vec2(px.x,0.)),u=vp(vUv+vec2(0.,px.y))-p,d=p-vp(vUv-vec2(0.,px.y));
       vec3 n=normalize(cross(abs(r.z)<abs(l.z)?r:l,abs(u.z)<abs(d.z)?u:d));
       float ig=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))), o=0.;
       float R=.42*proj/-p.z;
       for(int i=0;i<12;i++){ float a=ig*6.283+float(i)*2.39996, s=sqrt((float(i)+.5)/12.); vec2 q=vUv+vec2(cos(a),sin(a))*s*R*vec2(px.x/px.y,1.);
         vec3 v=vp(q)-p; float dd=dot(v,v); o+=max(0.,dot(v,n)-.012)/(dd+.012)*smoothstep(.5,.0,dd)*.42; }
       gl_FragColor=vec4(vec3(clamp(1.-o/12.*2.0,0.,1.)),1.); }`,
    { tDepth: null, nf: new THREE.Vector2(), ip: new THREE.Matrix4(), px: new THREE.Vector2(), proj: 1 }
  )
  private aoBlur = pass(
    `varying vec2 vUv; uniform sampler2D t; uniform vec2 px; ${DEPTH} void main(){ float z=viewZ(vUv),s=0.,w=0.; for(int x=-2;x<=2;x++)for(int y=-2;y<=2;y++){ vec2 q=vUv+vec2(x,y)*px; float k=exp(-abs(viewZ(q)-z)*14.); s+=texture2D(t,q).r*k; w+=k; } gl_FragColor=vec4(vec3(s/w),1.); }`,
    { t: null, tDepth: null, nf: new THREE.Vector2(), px: new THREE.Vector2() }
  )
  private dof = pass(
    `varying vec2 vUv; uniform sampler2D t; uniform vec2 px; uniform float focus,amt; ${DEPTH}
     float coc(float z){ return clamp(abs(1./focus-1./-z)*amt,0.,1.); }
     void main(){ float c0=coc(viewZ(vUv)); vec3 s=min(texture2D(t,vUv).rgb,vec3(9.)); float w=1.; float ig=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.283;
       for(int i=0;i<30;i++){ float a=ig*.3+float(i)*2.39996, r=sqrt((float(i)+.5)/30.); vec2 q=vUv+vec2(cos(a),sin(a))*r*px*15.*max(c0,.25); float c=coc(viewZ(q));
         float k=smoothstep(r-.25,r+.05,max(c,min(c0,c+.12))/max(c0,.25)); vec3 v=min(texture2D(t,q).rgb,vec3(9.)); k*=1.+max(v.r,v.g)*.25; s+=v*k; w+=k; }
       gl_FragColor=vec4(s/w,c0); }`,
    { t: null, tDepth: null, nf: new THREE.Vector2(), px: new THREE.Vector2(), focus: 7, amt: 1 }
  )
  private glow = pass(
    `varying vec2 vUv; uniform sampler2D t; uniform vec2 dir; uniform float cut; void main(){ vec3 s=vec3(0.); float w=0.; for(int i=-6;i<=6;i++){ float k=exp(-float(i*i)/14.); vec3 c=min(texture2D(t,vUv+dir*float(i)).rgb,vec3(8.)); s+=max(c-cut,0.)*k; w+=k; } gl_FragColor=vec4(s/w,1.); }`,
    { t: null, dir: new THREE.Vector2(), cut: 1.4 }
  )
  private finish = pass(
    `varying vec2 vUv; uniform sampler2D t,tDof,tAo,tGlow; uniform float time,fade,useAo,soft; uniform vec2 px;
     vec3 sq(vec2 uv){ vec3 c=texture2D(t,uv).rgb; return c/(1.+max(c.r,max(c.g,c.b))); }
     float lu(vec3 c){ return dot(c,vec3(.3,.59,.11)); }
     // Edges found by brightness and blended along their own direction.
     vec3 smoothEdge(){ vec3 m=sq(vUv); float a=lu(sq(vUv+vec2(-1.,-1.)*px)),b=lu(sq(vUv+vec2(1.,-1.)*px)),c=lu(sq(vUv+vec2(-1.,1.)*px)),d=lu(sq(vUv+px)),l=lu(m), lo=min(l,min(min(a,b),min(c,d))),hi=max(l,max(max(a,b),max(c,d)));
       if(hi-lo>max(.02,hi*.09)){ vec2 g=vec2(-((a+b)-(c+d)),(a+c)-(b+d)); float k=1./(min(abs(g.x),abs(g.y))+max((a+b+c+d)*.03,.008)); g=clamp(g*k,-8.,8.)*px;
         vec3 A=.5*(sq(vUv+g*(-.1667))+sq(vUv+g*.1667)), B=A*.5+.25*(sq(vUv-g*.5)+sq(vUv+g*.5)); float q=lu(B); m=q<lo||q>hi?A:B; }
       return m/max(1.-max(m.r,max(m.g,m.b)),.02); }
     vec3 aces(vec3 c){ const mat3 a=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777); const mat3 b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);
       c=a*(c/.6); vec3 x=c*(c+.0245786)-.000090537, y=c*(.983729*c+.432951)+.238081; return clamp(b*(x/y),0.,1.); }
     void main(){ vec3 c=soft>.5?smoothEdge():texture2D(t,vUv).rgb; vec4 d=texture2D(tDof,vUv);
       c=mix(c,d.rgb,smoothstep(.06,.30,d.a)); float ao=mix(1.,texture2D(tAo,vUv).r,useAo*(1.-smoothstep(2.,5.,max(c.r,c.g)))); c*=mix(vec3(ao),vec3(1.),vec3(.12,.05,.0)*(1.-ao));
       c+=texture2D(tGlow,vUv).rgb*.22; c=aces(c*.70);
       c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,1.16); c=mix(c,c*c*(3.-2.*c),.22); c*=mix(vec3(1.0,.985,.965),vec3(1.035,1.,.945),smoothstep(.1,.8,c.g));
       vec2 q=vUv-.5; c*=1.-dot(q,q)*.62; c=mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c));
       c+=(fract(sin(dot(gl_FragCoord.xy+fract(time)*61.,vec2(12.9898,78.233)))*43758.5453)-.5)*.016; gl_FragColor=vec4(c*fade,1.); }`,
    { t: null, tDof: null, tAo: null, tGlow: null, time: 0, fade: 0, useAo: 1, soft: 0, px: new THREE.Vector2() }
  )

  constructor(host: HTMLElement) {
    this.host = host
    this.gl = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance', stencil: false })
    this.gl.toneMapping = THREE.NoToneMapping
    this.gl.outputColorSpace = THREE.LinearSRGBColorSpace
    this.gl.shadowMap.enabled = true
    this.gl.shadowMap.type = THREE.PCFShadowMap
    host.appendChild(this.gl.domElement)

    this.sun.castShadow = true
    this.sun.shadow.mapSize.set(2048, 2048)
    this.sun.shadow.radius = 4.5
    this.sun.shadow.bias = -0.0004
    this.sun.shadow.normalBias = 0.018
    const s = this.sun.shadow.camera
    s.left = -4.6; s.right = 4.6; s.top = 4.6; s.bottom = -4.6; s.near = 1; s.far = 22
    this.scene.add(this.sun, this.sun.target)

    const ro = new ResizeObserver(() => this.resize())
    ro.observe(host)
    const el = this.gl.domElement
    const move = (e: PointerEvent) => { const r = el.getBoundingClientRect(); this.pointer.set(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2) }
    const down = (e: PointerEvent) => { move(e); this.pointerDown = true; el.setPointerCapture(e.pointerId); this.onDown?.() }
    const up = () => { if (this.pointerDown) { this.pointerDown = false; this.onUp?.() } }
    el.addEventListener('pointermove', move); el.addEventListener('pointerdown', down); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up)
    this.off.push(() => ro.disconnect())
    this.resize()
  }

  onDown: (() => void) | null = null
  onUp: (() => void) | null = null

  /** Light from a real room: soft window light and true reflections. */
  async environment() {
    const hdr = await new HDRLoader().loadAsync(`${ASSETS}/studio.hdr`)
    hdr.mapping = THREE.EquirectangularReflectionMapping
    const pm = new THREE.PMREMGenerator(this.gl)
    this.scene.environment = pm.fromEquirectangular(hdr).texture
    this.scene.environmentIntensity = 0.85
    this.scene.environmentRotation.y = 2.1
    pm.dispose(); hdr.dispose()
  }

  /** Weakens the room's reflection in one material: large flat mirrors would only show a white ceiling. */
  dim(m: THREE.MeshStandardMaterial, k: number) { m.envMap = this.scene.environment; m.envMapRotation.copy(this.scene.environmentRotation); m.envMapIntensity = k * this.scene.environmentIntensity; m.needsUpdate = true }

  private resize() {
    // Hidden behind another tab: keep the last size.
    if (this.main && !this.host.clientWidth) return
    const w = Math.max(2, this.host.clientWidth), h = Math.max(2, this.host.clientHeight)
    this.dpr = Math.min(window.devicePixelRatio || 1, [1.75, 1.35, 0.9, 0.75][this.level])
    // Never more than about 3.2 million pixels, whatever the screen.
    this.dpr = Math.min(this.dpr, Math.sqrt(3.2e6 / (w * h)))
    this.gl.setPixelRatio(this.dpr)
    this.gl.setSize(w, h)
    const W = Math.floor(w * this.dpr), H = Math.floor(h * this.dpr)
    this.size.set(W, H)
    for (const t of [this.main, this.half, this.aoA, this.aoB, this.glowA, this.glowB]) t?.dispose()
    const rt = (k: number, o: THREE.RenderTargetOptions = {}) => new THREE.WebGLRenderTarget(Math.max(1, Math.floor(W / k)), Math.max(1, Math.floor(H / k)), { type: THREE.HalfFloatType, depthBuffer: false, ...o })
    this.main = rt(1, { depthBuffer: true, samples: this.level < 1 ? 4 : 0, depthTexture: new THREE.DepthTexture(W, H, THREE.UnsignedIntType) })
    this.half = rt(2); this.aoA = rt(2, { type: THREE.UnsignedByteType }); this.aoB = rt(2, { type: THREE.UnsignedByteType }); this.glowA = rt(6); this.glowB = rt(6)
    this.camera.aspect = w / h
    this.camera.updateProjectionMatrix()
  }

  // ── clock ──
  frame(fn: (dt: number) => void) { this.frames.add(fn); return () => void this.frames.delete(fn) }
  tween(dur: number, fn: (k: number) => void, e = ease.io) { return new Promise<void>((done) => this.tweens.add({ t: 0, dur, fn, ease: e, done })) }
  wait(sec: number) { return this.tween(sec, () => undefined) }

  tick(dt: number) {
    this.time += dt
    for (const t of [...this.tweens]) {
      t.t += dt
      const k = clamp(t.t / t.dur)
      t.fn(t.ease(k))
      if (k >= 1) { this.tweens.delete(t); t.done() }
    }
    for (const f of [...this.frames]) f(dt)
  }

  /** Compiles the shaders and draws once behind the loading screen, so the first moments are smooth. */
  async warm() { await this.gl.compileAsync(this.scene, this.camera); this.draw(0.016) }

  start() {
    if (this.running) return
    this.running = true
    this.last = performance.now()
    const loop = (now: number) => {
      if (!this.running) return
      this.raf = requestAnimationFrame(loop)
      const real = (now - this.last) / 1000
      this.last = now
      this.tick(Math.min(real, 0.05))
      this.draw(Math.min(real, 0.05))
      this.adapt(real)
    }
    this.raf = requestAnimationFrame(loop)
  }
  stop() { this.running = false; cancelAnimationFrame(this.raf) }

  /** Steps the quality down after a second or two of slow frames; never back up, which would flicker. */
  private adapt(real: number) {
    if (real > 0.25 || ++this.seen < 40) return
    // One long frame is a hitch, not a slow computer, so it counts for little.
    this.slow = this.slow * 0.96 + Math.min(real, 0.034) * 0.04
    if (this.slow > 0.021 && this.level < 3 && this.seen > 110) { this.level++; this.seen = 0; this.slow = 0.012; this.resize(); try { localStorage.setItem(LEVEL, String(this.level)) } catch { /* it will adapt again next time */ } }
  }

  /** Draws something made of many small parts only while the camera is at its part of the counter. */
  near(o: THREE.Object3D, x: number) {
    let was = true
    this.frame(() => { const on = Math.abs(this.look.x - x) < 6; if (on === was) return; was = on; o.traverse((c) => c.layers.set(on ? 0 : 31)) })
  }

  // ── camera ──
  shot(v: View, stiff = 2.6) { this.view = { fov: 30, blur: 1, ...v }; this.stiff = stiff; this.orbit = 0 }
  cut(v: View) { this.shot(v); this.pos.set(...v.at); this.look.set(...v.look) }
  /** Set for people who ask for less motion: no shaking, no drifting camera. */
  calm = false
  bump(k: number) { if (this.calm) return; this.shake = Math.max(this.shake, k) }
  spin(on: boolean) { this.orbit = on && !this.calm ? 0.0001 : 0 }
  fade(to: number, dur = 0.8) { const f = uni(this.finish).fade, a = f.value as number; return this.tween(dur, (k) => (f.value = lerp(a, to, k))) }

  private aim(dt: number) {
    const k = 1 - Math.exp(-dt * this.stiff), v = this.view
    // On a tall, narrow screen step back so the food still fits.
    const back = Math.max(1, 1.45 / this.camera.aspect)
    const to = new THREE.Vector3(...v.at).sub(new THREE.Vector3(...v.look)).multiplyScalar(back)
    if (this.orbit) { this.orbit += dt * 0.16; to.applyAxisAngle(new THREE.Vector3(0, 1, 0), Math.sin(this.orbit) * 0.85) }
    to.add(new THREE.Vector3(...v.look))
    this.pos.lerp(to, k)
    this.look.lerp(new THREE.Vector3(...v.look), k)
    this.blur = lerp(this.blur, v.blur, k)
    const c = this.camera
    c.position.copy(this.pos)
    c.position.x += this.pointer.x * 0.1; c.position.y += this.pointer.y * 0.06
    this.shake *= Math.exp(-dt * 11)
    c.position.y += Math.sin(this.time * 95) * this.shake * 0.035
    c.lookAt(this.look)
    if (Math.abs(c.fov - v.fov) > 0.01) { c.fov = lerp(c.fov, v.fov, k); c.updateProjectionMatrix() }
    this.sun.target.position.set(this.look.x, 0, 0)
    this.sun.position.set(this.look.x - 4.6, 8.6, 3.4)
  }

  /** Where the pointer meets the level y = h. */
  hit(h: number, out = new THREE.Vector3()) {
    this.ray.setFromCamera(this.pointer, this.camera)
    const o = this.ray.ray.origin, d = this.ray.ray.direction, t = d.y < -1e-3 ? (h - o.y) / d.y : 20
    return out.copy(d).multiplyScalar(clamp(t, 0, 40)).add(o)
  }
  pick(list: THREE.Object3D[]) { this.ray.setFromCamera(this.pointer, this.camera); return this.ray.intersectObjects(list, true)[0] ?? null }
  project(p: THREE.Vector3) { const q = p.clone().project(this.camera); return { x: (q.x + 1) / 2, y: (1 - q.y) / 2 } }

  draw(dt: number) {
    this.aim(dt)
    const { gl, camera: c } = this, px = new THREE.Vector2(1 / this.size.x, 1 / this.size.y), nf = new THREE.Vector2(c.near, c.far), depth = this.main.depthTexture
    this.odd = !this.odd
    gl.shadowMap.autoUpdate = this.level < 2; gl.shadowMap.needsUpdate = this.odd
    gl.setRenderTarget(this.main); gl.render(this.scene, c)
    const run = (q: Quad, to: THREE.WebGLRenderTarget | null) => { gl.setRenderTarget(to); q.render(gl) }
    const half = px.clone().multiplyScalar(2), useAo = this.level < 3
    if (useAo) {
      const a = uni(this.ao); a.tDepth.value = depth; a.nf.value = nf; a.ip.value = c.projectionMatrixInverse; a.px.value = half; a.proj.value = c.projectionMatrix.elements[5] * 0.5; run(this.ao, this.aoA)
      const b = uni(this.aoBlur); b.t.value = this.aoA.texture; b.tDepth.value = depth; b.nf.value = nf; b.px.value = half; run(this.aoBlur, this.aoB)
    }
    const d = uni(this.dof); d.t.value = this.main.texture; d.tDepth.value = depth; d.nf.value = nf; d.px.value = new THREE.Vector2(1 / 900 / c.aspect, 1 / 900); d.focus.value = this.pos.distanceTo(this.look) * 0.97; d.amt.value = 7.5 * this.blur; run(this.dof, this.half)
    const g = uni(this.glow)
    g.t.value = this.half.texture; g.cut.value = 1.3; g.dir.value = new THREE.Vector2(0.0042 / c.aspect, 0); run(this.glow, this.glowA)
    g.t.value = this.glowA.texture; g.cut.value = 0; g.dir.value = new THREE.Vector2(0, 0.0042); run(this.glow, this.glowB)
    const f = uni(this.finish); f.t.value = this.main.texture; f.tDof.value = this.half.texture; f.tAo.value = this.aoB.texture; f.tGlow.value = this.glowB.texture; f.time.value = this.time; f.useAo.value = useAo ? 1 : 0; f.soft.value = this.level > 0 ? 1 : 0; f.px.value = px; run(this.finish, null)
  }

  dispose() {
    this.stop()
    this.frames.clear(); this.tweens.clear()
    this.off.forEach((f) => f())
    this.scene.traverse((o) => {
      const m = o as THREE.Mesh
      m.geometry?.dispose?.()
      for (const mat of Array.isArray(m.material) ? m.material : m.material ? [m.material] : []) { for (const v of Object.values(mat)) if (v instanceof THREE.Texture) v.dispose(); mat.dispose() }
    })
    this.scene.environment?.dispose()
    for (const t of [this.main, this.half, this.aoA, this.aoB, this.glowA, this.glowB]) t.dispose()
    for (const q of [this.ao, this.aoBlur, this.dof, this.glow, this.finish]) { (q.material as THREE.Material).dispose(); q.dispose() }
    this.gl.dispose(); this.gl.forceContextLoss(); this.gl.domElement.remove()
  }
}
