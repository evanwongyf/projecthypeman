import * as THREE from 'three'
import type { Env } from './mood'
import { gustAt, windAt } from './wind'

/**
 * Sound, made on the spot.
 *
 * Half of what makes a place feel real is what it sounds like, and none of it
 * needs a recording. Every voice here is synthesised from noise and
 * oscillators: wind is filtered noise whose loudness and pitch follow the very
 * gusts bending the trees; leaves are its hiss; lapping water is low noise
 * breathing in and out; birds are chirps with sweeping pitch, crickets are
 * pulsed tones, cicadas are buzzing noise that swells and dies away. Calls are
 * placed around you in 3D, so a bird sings from the trees on the left and
 * passes behind you as the camera turns.
 *
 * Everything follows the light: birds at dawn and by day, crickets and frogs
 * after dark, the city quieter at night.
 */

export type SoundSpec = {
  /** Wind through open air, 0–1. */
  wind?: number
  /** Rustle of leaves in the gusts, 0–1. */
  leaves?: number
  water?: 'lap' | 'surf' | 'stream'
  waterLevel?: number
  /** Songbirds by day. */
  birds?: number
  /** Tropical birds: koels and bulbuls. */
  tropical?: number
  crows?: number
  crickets?: number
  frogs?: number
  cicadas?: number
  owl?: number
  loon?: number
  /** Distant traffic and the hum of a city. */
  city?: number
  /** Ice under strain. */
  ice?: number
  fire?: [number, number, number]
  chimes?: [number, number, number]
  fountain?: [number, number, number]
  /** Voices, cups and chairs at a coffee shop. */
  kopitiam?: [number, number, number]
}

type Voice = { gain: GainNode; stop(): void }

const rand = (a: number, b: number) => a + Math.random() * (b - a)

export class Soundscape {
  private ctx: AudioContext
  private master: GainNode
  private bus: GainNode
  private noise: AudioBuffer
  private spec: SoundSpec = {}
  private voices: Voice[] = []
  private timers: { at: number; fn: () => void; every: () => number }[] = []
  private windLow: Voice | null = null
  private windHigh: { gain: GainNode; filter: BiquadFilterNode } | null = null
  private leavesL: { gain: GainNode; filter: BiquadFilterNode } | null = null
  private leavesR: { gain: GainNode } | null = null
  private lap: { gain: GainNode; filter: BiquadFilterNode } | null = null
  private cicadas: { gain: GainNode } | null = null
  private cityHum: { gain: GainNode } | null = null
  private night = 0
  private dawn = 0
  private enabled = false
  private clock = 0
  private listenerPos = new THREE.Vector3()

  constructor() {
    const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    this.ctx = new Ctx({ latencyHint: 'playback' })
    this.master = this.ctx.createGain()
    this.master.gain.value = 0
    // A gentle compressor keeps chance pile-ups of calls from clipping.
    const comp = this.ctx.createDynamicsCompressor()
    comp.threshold.value = -18
    comp.ratio.value = 3
    this.master.connect(comp).connect(this.ctx.destination)
    this.bus = this.ctx.createGain()
    this.bus.connect(this.master)
    const len = this.ctx.sampleRate * 4
    this.noise = this.ctx.createBuffer(2, len, this.ctx.sampleRate)
    for (let c = 0; c < 2; c++) {
      const d = this.noise.getChannelData(c)
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1
    }
  }

  // ---------- building blocks ----------

  private noiseSource(rate = 1) {
    const s = this.ctx.createBufferSource()
    s.buffer = this.noise
    s.loop = true
    s.playbackRate.value = rate
    s.loopStart = Math.random() * 3
    s.start(0, Math.random() * 3)
    return s
  }

  private filter(type: BiquadFilterType, freq: number, q = 0.7) {
    const f = this.ctx.createBiquadFilter()
    f.type = type
    f.frequency.value = freq
    f.Q.value = q
    return f
  }

  private gain(v = 0) {
    const g = this.ctx.createGain()
    g.gain.value = v
    return g
  }

  /** A point in the world that sound comes from. */
  private panner(x: number, y: number, z: number, ref = 6) {
    const p = this.ctx.createPanner()
    p.panningModel = 'HRTF'
    p.distanceModel = 'inverse'
    p.refDistance = ref
    p.maxDistance = 400
    p.rolloffFactor = 1
    p.positionX.value = x
    p.positionY.value = y
    p.positionZ.value = z
    p.connect(this.bus)
    return p
  }

  /** A spot somewhere around the listener, for a call that has no fixed home. */
  private around(min = 10, max = 40, up = [1, 8] as [number, number]) {
    const a = Math.random() * Math.PI * 2
    const d = rand(min, max)
    const l = this.listenerPos
    const p = this.panner(l.x + Math.cos(a) * d, rand(up[0], up[1]), l.z + Math.sin(a) * d, 8)
    // One-off calls: let go of the panner once the call has had time to finish.
    window.setTimeout(() => p.disconnect(), 9000)
    return p
  }

  private every(fn: () => void, gap: () => number) {
    this.timers.push({ at: this.clock + gap() * Math.random(), fn, every: gap })
  }

  // ---------- voices ----------

  private buildWind(level: number) {
    const low = this.noiseSource(0.5)
    const lp = this.filter('lowpass', 380)
    const g = this.gain()
    low.connect(lp).connect(g).connect(this.bus)
    this.windLow = { gain: g, stop: () => low.stop() }
    this.voices.push(this.windLow)

    const hi = this.noiseSource(1)
    const bp = this.filter('bandpass', 800, 1.4)
    const g2 = this.gain()
    hi.connect(bp).connect(g2).connect(this.bus)
    this.windHigh = { gain: g2, filter: bp }
    this.voices.push({ gain: g2, stop: () => hi.stop() })
    void level
  }

  private buildLeaves() {
    const mk = (pan: number) => {
      const s = this.noiseSource(1)
      const hp = this.filter('highpass', 2600, 0.5)
      const peak = this.filter('peaking', 5200, 1)
      peak.gain.value = 4
      const g = this.gain()
      const p = this.ctx.createStereoPanner()
      p.pan.value = pan
      s.connect(hp).connect(peak).connect(g).connect(p).connect(this.bus)
      this.voices.push({ gain: g, stop: () => s.stop() })
      return { gain: g, filter: hp }
    }
    this.leavesL = mk(-0.6)
    this.leavesR = mk(0.6)
  }

  private buildWater(kind: 'lap' | 'surf' | 'stream') {
    const s = this.noiseSource(kind === 'surf' ? 0.7 : 0.55)
    const lp = this.filter('lowpass', kind === 'stream' ? 2200 : kind === 'surf' ? 900 : 520, 0.9)
    const g = this.gain()
    s.connect(lp).connect(g).connect(this.bus)
    this.lap = { gain: g, filter: lp }
    this.voices.push({ gain: g, stop: () => s.stop() })
    // Little plips of water against wood and stone.
    if (kind !== 'surf') this.every(() => this.plip(), () => rand(0.4, 2.2))
  }

  private plip() {
    const t = this.ctx.currentTime
    const o = this.ctx.createOscillator()
    o.type = 'sine'
    const f = rand(500, 1300)
    o.frequency.setValueAtTime(f * 1.8, t)
    o.frequency.exponentialRampToValueAtTime(f, t + 0.04)
    const g = this.gain()
    g.gain.setValueAtTime(0, t)
    g.gain.linearRampToValueAtTime(0.05 * (this.spec.waterLevel ?? 1), t + 0.004)
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.09)
    o.connect(g).connect(this.around(3, 12, [0, 1]))
    o.start(t)
    o.stop(t + 0.12)
  }

  private bird() {
    const day = (1 - this.night) * (0.5 + this.dawn)
    if (Math.random() > day * (this.spec.birds ?? 0)) return
    const out = this.around(12, 45, [3, 12])
    const t0 = this.ctx.currentTime + 0.05
    const kind = Math.floor(Math.random() * 3)
    const notes = kind === 0 ? 6 + Math.floor(Math.random() * 8) : kind === 1 ? 3 : 2 + Math.floor(Math.random() * 3)
    const base = rand(2400, 4200)
    let t = t0
    for (let i = 0; i < notes; i++) {
      const o = this.ctx.createOscillator()
      o.type = 'sine'
      const g = this.gain()
      const dur = kind === 0 ? rand(0.04, 0.08) : kind === 1 ? rand(0.18, 0.3) : rand(0.08, 0.14)
      const f0 = base * (kind === 1 ? 1 - i * 0.12 : 1 + rand(-0.25, 0.3))
      const f1 = f0 * (kind === 0 ? rand(0.7, 1.5) : kind === 1 ? 0.8 : 1.3)
      o.frequency.setValueAtTime(f0, t)
      o.frequency.exponentialRampToValueAtTime(f1, t + dur)
      g.gain.setValueAtTime(0, t)
      g.gain.linearRampToValueAtTime(0.07, t + dur * 0.15)
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
      o.connect(g).connect(out)
      o.start(t)
      o.stop(t + dur + 0.02)
      t += dur + (kind === 0 ? rand(0.01, 0.05) : rand(0.08, 0.2))
    }
  }

  /** The koel's rising "ko-EL", repeated, and bulbuls bubbling. */
  private tropicalBird() {
    if (Math.random() > (1 - this.night * 0.9) * (this.spec.tropical ?? 0)) return
    const out = this.around(15, 60, [4, 18])
    let t = this.ctx.currentTime + 0.05
    if (Math.random() < 0.45) {
      const reps = 3 + Math.floor(Math.random() * 5)
      for (let i = 0; i < reps; i++) {
        const pitch = 1 + i * 0.06
        for (const [f0, f1, d] of [[620, 760, 0.16], [760, 1180, 0.34]] as const) {
          const o = this.ctx.createOscillator()
          o.type = 'triangle'
          const g = this.gain()
          o.frequency.setValueAtTime(f0 * pitch, t)
          o.frequency.exponentialRampToValueAtTime(f1 * pitch, t + d)
          g.gain.setValueAtTime(0, t)
          g.gain.linearRampToValueAtTime(0.09, t + 0.03)
          g.gain.setValueAtTime(0.09, t + d * 0.7)
          g.gain.exponentialRampToValueAtTime(0.0001, t + d)
          o.connect(g).connect(out)
          o.start(t)
          o.stop(t + d + 0.02)
          t += d + 0.05
        }
        t += 0.45
      }
    } else {
      for (let i = 0; i < 5; i++) {
        const o = this.ctx.createOscillator()
        o.type = 'sine'
        const g = this.gain()
        const d = rand(0.07, 0.14)
        const f = rand(1500, 2600)
        o.frequency.setValueAtTime(f, t)
        o.frequency.linearRampToValueAtTime(f * rand(0.8, 1.3), t + d)
        g.gain.setValueAtTime(0, t)
        g.gain.linearRampToValueAtTime(0.06, t + 0.015)
        g.gain.exponentialRampToValueAtTime(0.0001, t + d)
        o.connect(g).connect(out)
        o.start(t)
        o.stop(t + d + 0.02)
        t += d + rand(0.02, 0.09)
      }
    }
  }

  private crow() {
    if (Math.random() > (1 - this.night) * (this.spec.crows ?? 0)) return
    const out = this.around(20, 60, [8, 25])
    let t = this.ctx.currentTime + 0.05
    const n = 2 + Math.floor(Math.random() * 3)
    for (let i = 0; i < n; i++) {
      const o = this.ctx.createOscillator()
      o.type = 'sawtooth'
      const bp = this.filter('bandpass', 1300, 3)
      const g = this.gain()
      o.frequency.setValueAtTime(rand(380, 460), t)
      o.frequency.linearRampToValueAtTime(rand(300, 340), t + 0.35)
      g.gain.setValueAtTime(0, t)
      g.gain.linearRampToValueAtTime(0.06, t + 0.04)
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.38)
      o.connect(bp).connect(g).connect(out)
      o.start(t)
      o.stop(t + 0.42)
      t += 0.55
    }
  }

  /** A cricket: a tone pulsed in threes, again and again, for a few seconds. */
  private cricket() {
    if (Math.random() > this.night * (this.spec.crickets ?? 0)) return
    const out = this.around(4, 22, [0, 1])
    const o = this.ctx.createOscillator()
    o.type = 'sine'
    o.frequency.value = rand(3900, 4700)
    const g = this.gain()
    o.connect(g).connect(out)
    let t = this.ctx.currentTime + 0.05
    const end = t + rand(2, 6)
    const rate = rand(0.38, 0.6)
    while (t < end) {
      for (let p = 0; p < 3; p++) {
        g.gain.setValueAtTime(0, t)
        g.gain.linearRampToValueAtTime(0.035, t + 0.006)
        g.gain.linearRampToValueAtTime(0, t + 0.022)
        t += 0.032
      }
      t += rate
    }
    o.start()
    o.stop(end + 0.1)
  }

  private frog() {
    if (Math.random() > this.night * (this.spec.frogs ?? 0)) return
    const out = this.around(6, 30, [0, 0.5])
    let t = this.ctx.currentTime + 0.05
    const f = rand(160, 320)
    for (let i = 0; i < 2 + Math.floor(Math.random() * 3); i++) {
      const o = this.ctx.createOscillator()
      o.type = 'sawtooth'
      const bp = this.filter('bandpass', f * 3, 4)
      const g = this.gain()
      o.frequency.setValueAtTime(f, t)
      o.frequency.linearRampToValueAtTime(f * 1.15, t + 0.12)
      g.gain.setValueAtTime(0, t)
      g.gain.linearRampToValueAtTime(0.08, t + 0.02)
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16)
      o.connect(bp).connect(g).connect(out)
      o.start(t)
      o.stop(t + 0.2)
      t += rand(0.22, 0.32)
    }
  }

  private owl() {
    if (Math.random() > this.night * (this.spec.owl ?? 0)) return
    const out = this.around(30, 70, [8, 16])
    let t = this.ctx.currentTime + 0.05
    for (const d of [0.32, 0.18, 0.55]) {
      const o = this.ctx.createOscillator()
      o.type = 'sine'
      const g = this.gain()
      o.frequency.setValueAtTime(410, t)
      o.frequency.linearRampToValueAtTime(380, t + d)
      g.gain.setValueAtTime(0, t)
      g.gain.linearRampToValueAtTime(0.12, t + 0.06)
      g.gain.setValueAtTime(0.12, t + d * 0.6)
      g.gain.exponentialRampToValueAtTime(0.0001, t + d)
      o.connect(g).connect(out)
      o.start(t)
      o.stop(t + d + 0.02)
      t += d + 0.2
    }
  }

  private loon() {
    if (Math.random() > (this.dawn + this.night * 0.6) * (this.spec.loon ?? 0)) return
    const out = this.around(60, 120, [0, 2])
    const t = this.ctx.currentTime + 0.05
    const o = this.ctx.createOscillator()
    o.type = 'sine'
    const vib = this.ctx.createOscillator()
    vib.frequency.value = 5
    const vg = this.gain(12)
    vib.connect(vg).connect(o.frequency)
    const g = this.gain()
    o.frequency.setValueAtTime(680, t)
    o.frequency.linearRampToValueAtTime(1120, t + 0.9)
    o.frequency.setValueAtTime(1120, t + 1.8)
    o.frequency.linearRampToValueAtTime(900, t + 2.6)
    g.gain.setValueAtTime(0, t)
    g.gain.linearRampToValueAtTime(0.1, t + 0.4)
    g.gain.setValueAtTime(0.1, t + 2.0)
    g.gain.exponentialRampToValueAtTime(0.0001, t + 2.8)
    o.connect(g).connect(out)
    o.start(t)
    vib.start(t)
    o.stop(t + 3)
    vib.stop(t + 3)
  }

  private buildCicadas() {
    const s = this.noiseSource(1)
    const bp = this.filter('bandpass', 5600, 4)
    const am = this.gain(0)
    const lfo = this.ctx.createOscillator()
    lfo.frequency.value = 110
    const depth = this.gain(0.5)
    lfo.connect(depth).connect(am.gain)
    const g = this.gain()
    s.connect(bp).connect(am).connect(g).connect(this.bus)
    lfo.start()
    this.cicadas = { gain: g }
    this.voices.push({ gain: g, stop: () => (s.stop(), lfo.stop()) })
  }

  private buildCity() {
    const s = this.noiseSource(0.35)
    const lp = this.filter('lowpass', 260, 0.6)
    const g = this.gain()
    s.connect(lp).connect(g).connect(this.bus)
    this.cityHum = { gain: g }
    this.voices.push({ gain: g, stop: () => s.stop() })
    this.every(() => this.carPass(), () => rand(3, 9))
  }

  private carPass() {
    const t = this.ctx.currentTime
    const d = rand(3, 6)
    const s = this.noiseSource(rand(0.6, 0.9))
    const bp = this.filter('bandpass', rand(300, 600), 1.2)
    bp.frequency.setValueAtTime(bp.frequency.value * 1.3, t)
    bp.frequency.linearRampToValueAtTime(bp.frequency.value * 0.8, t + d)
    const g = this.gain()
    const peak = 0.05 * (this.spec.city ?? 0) * (1 - this.night * 0.6)
    g.gain.setValueAtTime(0, t)
    g.gain.linearRampToValueAtTime(peak, t + d * 0.5)
    g.gain.linearRampToValueAtTime(0, t + d)
    const p = this.ctx.createStereoPanner()
    p.pan.setValueAtTime(-0.8, t)
    p.pan.linearRampToValueAtTime(0.8, t + d)
    s.connect(bp).connect(g).connect(p).connect(this.bus)
    s.stop(t + d + 0.1)
  }

  private buildFire([x, y, z]: [number, number, number]) {
    const out = this.panner(x, y, z, 3)
    const s = this.noiseSource(0.5)
    const lp = this.filter('lowpass', 420)
    const g = this.gain(0.18)
    s.connect(lp).connect(g).connect(out)
    this.voices.push({ gain: g, stop: () => s.stop() })
    this.every(() => {
      const t = this.ctx.currentTime
      for (let i = 0; i < 1 + Math.floor(Math.random() * 4); i++) {
        const b = this.ctx.createBufferSource()
        b.buffer = this.noise
        const hp = this.filter('highpass', rand(1200, 3000))
        const cg = this.gain()
        const at = t + i * rand(0.01, 0.06)
        cg.gain.setValueAtTime(rand(0.15, 0.5), at)
        cg.gain.exponentialRampToValueAtTime(0.0001, at + rand(0.006, 0.03))
        b.connect(hp).connect(cg).connect(out)
        b.start(at, Math.random() * 3)
        b.stop(at + 0.05)
      }
    }, () => rand(0.05, 0.4))
  }

  private chime([x, y, z]: [number, number, number]) {
    const g0 = windAt(x, z)
    if (Math.random() > g0 * 1.2) return
    const out = this.panner(x, y, z, 4)
    const t = this.ctx.currentTime + 0.02
    const scale = [523.25, 587.33, 659.25, 783.99, 880, 1046.5]
    const f = scale[Math.floor(Math.random() * scale.length)]
    const car = this.ctx.createOscillator()
    const mod = this.ctx.createOscillator()
    car.frequency.value = f
    mod.frequency.value = f * 3.52
    const mg = this.gain(f * 1.6)
    mg.gain.setValueAtTime(f * 1.6, t)
    mg.gain.exponentialRampToValueAtTime(1, t + 1.6)
    mod.connect(mg).connect(car.frequency)
    const g = this.gain()
    g.gain.setValueAtTime(0, t)
    g.gain.linearRampToValueAtTime(0.06, t + 0.004)
    g.gain.exponentialRampToValueAtTime(0.0001, t + 3.2)
    car.connect(g).connect(out)
    car.start(t)
    mod.start(t)
    car.stop(t + 3.3)
    mod.stop(t + 3.3)
  }

  private buildFountain([x, y, z]: [number, number, number]) {
    const out = this.panner(x, y, z, 3)
    const s = this.noiseSource(1)
    const bp = this.filter('bandpass', 1800, 0.6)
    const g = this.gain(0.22)
    s.connect(bp).connect(g).connect(out)
    this.voices.push({ gain: g, stop: () => s.stop() })
  }

  private iceCreak() {
    if (Math.random() > (this.spec.ice ?? 0)) return
    const out = this.around(30, 90, [0, 1])
    const t = this.ctx.currentTime + 0.05
    const o = this.ctx.createOscillator()
    o.type = 'sawtooth'
    const lp = this.filter('lowpass', 300, 6)
    const g = this.gain()
    const f = rand(40, 90)
    o.frequency.setValueAtTime(f, t)
    o.frequency.exponentialRampToValueAtTime(f * rand(1.5, 3), t + rand(0.8, 2))
    lp.frequency.setValueAtTime(150, t)
    lp.frequency.linearRampToValueAtTime(rand(400, 900), t + 1)
    g.gain.setValueAtTime(0, t)
    g.gain.linearRampToValueAtTime(0.09, t + 0.3)
    g.gain.exponentialRampToValueAtTime(0.0001, t + 2.2)
    o.connect(lp).connect(g).connect(out)
    o.start(t)
    o.stop(t + 2.4)
  }

  private buildKopitiam([x, y, z]: [number, number, number]) {
    const out = this.panner(x, y, z, 5)
    // Many conversations at once: formant-filtered noise, each with its own syllable rhythm.
    for (let i = 0; i < 4; i++) {
      const s = this.noiseSource(1)
      const bp = this.filter('bandpass', rand(500, 1400), 3)
      const am = this.gain(0)
      const lfo = this.ctx.createOscillator()
      lfo.frequency.value = rand(3, 6)
      const depth = this.gain(0.05)
      lfo.connect(depth).connect(am.gain)
      s.connect(bp).connect(am).connect(out)
      lfo.start()
      this.voices.push({ gain: am, stop: () => (s.stop(), lfo.stop()) })
    }
    this.every(() => {
      const t = this.ctx.currentTime + 0.02
      const o = this.ctx.createOscillator()
      o.type = 'sine'
      o.frequency.value = rand(2800, 5200)
      const g = this.gain()
      g.gain.setValueAtTime(0.04, t)
      g.gain.exponentialRampToValueAtTime(0.0001, t + rand(0.1, 0.35))
      o.connect(g).connect(out)
      o.start(t)
      o.stop(t + 0.4)
    }, () => rand(0.3, 2.5))
  }

  // ---------- control ----------

  setWorld(spec: SoundSpec) {
    for (const v of this.voices) {
      try {
        v.stop()
      } catch {
        /* already stopped */
      }
      v.gain.disconnect()
    }
    this.voices = []
    this.timers = []
    this.windLow = this.windHigh = this.leavesL = this.leavesR = this.lap = this.cicadas = this.cityHum = null
    this.spec = spec
    if (spec.wind) this.buildWind(spec.wind)
    if (spec.leaves) this.buildLeaves()
    if (spec.water) this.buildWater(spec.water)
    if (spec.cicadas) this.buildCicadas()
    if (spec.city) this.buildCity()
    if (spec.fire) this.buildFire(spec.fire)
    if (spec.fountain) this.buildFountain(spec.fountain)
    if (spec.kopitiam) this.buildKopitiam(spec.kopitiam)
    if (spec.birds) this.every(() => this.bird(), () => rand(1.2, 5))
    if (spec.tropical) this.every(() => this.tropicalBird(), () => rand(2.5, 8))
    if (spec.crows) this.every(() => this.crow(), () => rand(8, 25))
    if (spec.crickets) for (let i = 0; i < 3; i++) this.every(() => this.cricket(), () => rand(1.5, 4))
    if (spec.frogs) this.every(() => this.frog(), () => rand(1.5, 5))
    if (spec.owl) this.every(() => this.owl(), () => rand(14, 35))
    if (spec.loon) this.every(() => this.loon(), () => rand(20, 50))
    if (spec.ice) this.every(() => this.iceCreak(), () => rand(6, 18))
    if (spec.chimes) {
      const at = spec.chimes
      this.every(() => this.chime(at), () => rand(0.25, 1.2))
    }
  }

  setEnv(env: Env) {
    this.night = env.mood.stars
    this.dawn = Math.max(0, 1 - Math.abs(env.mood.sunEl - 8) / 14) * (1 - this.night)
  }

  setEnabled(on: boolean) {
    this.enabled = on
    const t = this.ctx.currentTime
    this.master.gain.cancelScheduledValues(t)
    this.master.gain.setValueAtTime(this.master.gain.value, t)
    this.master.gain.linearRampToValueAtTime(on ? 0.8 : 0, t + (on ? 1.6 : 0.4))
    if (on) void this.ctx.resume()
    else window.setTimeout(() => !this.enabled && void this.ctx.suspend(), 600)
  }

  get on() {
    return this.enabled
  }

  /** Every frame: follow the camera, and let the wind drive the wind. */
  update(dt: number, camera: THREE.Camera) {
    if (!this.enabled) return
    this.clock += dt
    const ctx = this.ctx
    const t = ctx.currentTime
    const L = ctx.listener
    const p = camera.position
    const f = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion)
    const u = new THREE.Vector3(0, 1, 0).applyQuaternion(camera.quaternion)
    this.listenerPos.copy(p)
    if (L.positionX) {
      L.positionX.setTargetAtTime(p.x, t, 0.05)
      L.positionY.setTargetAtTime(p.y, t, 0.05)
      L.positionZ.setTargetAtTime(p.z, t, 0.05)
      L.forwardX.setTargetAtTime(f.x, t, 0.05)
      L.forwardY.setTargetAtTime(f.y, t, 0.05)
      L.forwardZ.setTargetAtTime(f.z, t, 0.05)
      L.upX.setTargetAtTime(u.x, t, 0.05)
      L.upY.setTargetAtTime(u.y, t, 0.05)
      L.upZ.setTargetAtTime(u.z, t, 0.05)
    } else {
      L.setPosition(p.x, p.y, p.z)
      L.setOrientation(f.x, f.y, f.z, u.x, u.y, u.z)
    }

    const s = this.spec
    const gust = gustAt(p.x, p.z)
    const w = windAt(p.x, p.z)
    if (this.windLow) this.windLow.gain.gain.setTargetAtTime((s.wind ?? 0) * (0.05 + w * 0.32), t, 0.3)
    if (this.windHigh) {
      this.windHigh.gain.gain.setTargetAtTime((s.wind ?? 0) * Math.pow(gust, 2) * 0.05, t, 0.4)
      this.windHigh.filter.frequency.setTargetAtTime(600 + gust * 900, t, 0.5)
    }
    if (this.leavesL && this.leavesR) {
      const side = new THREE.Vector3().crossVectors(f, u).normalize()
      const gl = windAt(p.x - side.x * 15, p.z - side.z * 15)
      const gr = windAt(p.x + side.x * 15, p.z + side.z * 15)
      this.leavesL.gain.gain.setTargetAtTime((s.leaves ?? 0) * Math.pow(gl, 1.6) * 0.09, t, 0.25)
      this.leavesR.gain.gain.setTargetAtTime((s.leaves ?? 0) * Math.pow(gr, 1.6) * 0.09, t, 0.25)
    }
    if (this.lap) {
      // The water breathes: a swell every few seconds.
      const swell = s.water === 'surf' ? 0.5 + 0.5 * Math.sin(this.clock * 0.7) * Math.sin(this.clock * 0.23 + 1) : 0.6 + 0.4 * Math.sin(this.clock * 1.3) * Math.sin(this.clock * 0.47)
      const lvl = (s.waterLevel ?? 1) * (s.water === 'stream' ? 0.08 : 0.16) * swell
      this.lap.gain.gain.setTargetAtTime(lvl, t, 0.2)
    }
    if (this.cicadas) {
      const day = (1 - this.night) * (0.6 + 0.4 * Math.sin(this.clock * 0.09))
      this.cicadas.gain.gain.setTargetAtTime((s.cicadas ?? 0) * 0.05 * Math.max(0, day), t, 1.5)
    }
    if (this.cityHum) this.cityHum.gain.gain.setTargetAtTime((s.city ?? 0) * (0.14 - this.night * 0.06), t, 1)

    for (const tm of this.timers) {
      if (this.clock >= tm.at) {
        tm.at = this.clock + tm.every()
        tm.fn()
      }
    }
  }

  dispose() {
    this.setWorld({})
    void this.ctx.close()
  }
}
