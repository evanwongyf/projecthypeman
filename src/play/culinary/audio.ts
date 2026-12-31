/** Kitchen sounds, all made on the spot: no recordings to download. */
export class Sound {
  private ctx: AudioContext | null = null
  private out!: GainNode
  private noise!: AudioBuffer
  private beds = new Map<string, GainNode>()
  muted = false

  /** Browsers allow sound only after a click, so this is called from one. */
  wake() {
    if (this.ctx) { void this.ctx.resume(); return }
    try { this.ctx = new AudioContext() } catch { return }
    const c = this.ctx
    this.out = c.createGain(); this.out.gain.value = this.muted ? 0 : 0.8
    const comp = c.createDynamicsCompressor(); this.out.connect(comp).connect(c.destination)
    this.noise = c.createBuffer(1, c.sampleRate * 2, c.sampleRate)
    const d = this.noise.getChannelData(0)
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1
  }
  mute(on: boolean) { this.muted = on; if (this.ctx) this.out.gain.setTargetAtTime(on ? 0 : 0.8, this.ctx.currentTime, 0.05) }

  private hiss(freq: number, q: number, vol: number, dur: number, type: BiquadFilterType = 'bandpass', delay = 0) {
    const c = this.ctx; if (!c) return
    const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(), t = c.currentTime + delay
    s.buffer = this.noise; f.type = type; f.frequency.value = freq * (0.94 + Math.random() * 0.12); f.Q.value = q
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0008, t + dur)
    s.connect(f).connect(g).connect(this.out); s.start(t, Math.random()); s.stop(t + dur + 0.05)
  }
  private tone(freq: number, vol: number, dur: number, drop = 0.6, type: OscillatorType = 'sine', delay = 0) {
    const c = this.ctx; if (!c) return
    const o = c.createOscillator(), g = c.createGain(), t = c.currentTime + delay
    o.type = type; o.frequency.setValueAtTime(freq, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, freq * drop), t + dur)
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0008, t + dur)
    o.connect(g).connect(this.out); o.start(t); o.stop(t + dur + 0.05)
  }

  /** Crisp for vegetables, soft for meat, then the blade on wood. */
  chop(kind: 'crisp' | 'soft' | 'miss' = 'crisp') {
    if (kind === 'crisp') { this.hiss(3400, 1.1, 0.5, 0.055); this.hiss(1500, 2, 0.35, 0.04) }
    if (kind === 'soft') this.hiss(700, 0.9, 0.35, 0.11)
    this.tone(190 + Math.random() * 25, 0.5, 0.1, 0.5, 'triangle', 0.03); this.hiss(520, 1.6, 0.4, 0.06, 'bandpass', 0.03); this.tone(2900, 0.02, 0.18, 0.98, 'sine', 0.03)
  }
  thud() { this.tone(110, 0.8, 0.2, 0.4, 'triangle'); this.hiss(380, 0.8, 0.5, 0.13) }
  crunch() { this.hiss(1300, 0.7, 0.6, 0.16); this.hiss(3100, 1, 0.3, 0.09, 'bandpass', 0.03) }
  splash() { this.hiss(900, 0.5, 0.6, 0.5); this.hiss(2600, 0.7, 0.3, 0.7, 'bandpass', 0.05); for (let i = 0; i < 6; i++) this.tone(500 + Math.random() * 900, 0.07, 0.09, 1.7, 'sine', 0.1 + Math.random() * 0.4) }
  clink() { this.tone(2350, 0.13, 0.5, 0.995); this.tone(3720, 0.08, 0.35, 0.995); this.tone(5210, 0.04, 0.25, 0.995) }
  stone() { this.tone(330, 0.35, 0.09, 0.8, 'triangle'); this.hiss(1100, 2.5, 0.4, 0.06); this.hiss(500, 0.8, 0.4, 0.14, 'bandpass', 0.02) }
  tick() { this.tone(1200, 0.05, 0.04, 0.9) }
  grains() { for (let i = 0; i < 12; i++) this.hiss(4200 + Math.random() * 2500, 4, 0.12, 0.03, 'bandpass', Math.random() * 0.3) }
  good() { [523, 659, 784].forEach((f, i) => this.tone(f, 0.09, 0.5, 0.999, 'sine', i * 0.075)) }
  finish() { [392, 523, 659, 784, 1047].forEach((f, i) => { this.tone(f, 0.1, 1.1, 0.999, 'sine', i * 0.11); this.tone(f * 2, 0.03, 0.8, 0.999, 'sine', i * 0.11) }) }

  /** A steady sound underneath: set its loudness, 0 to stop. */
  bed(name: 'sizzle' | 'boil' | 'pour' | 'flame', vol: number) {
    const c = this.ctx; if (!c) return
    let g = this.beds.get(name)
    if (!g) {
      if (vol <= 0) return
      g = c.createGain(); g.gain.value = 0
      const s = c.createBufferSource(), f = c.createBiquadFilter(); s.buffer = this.noise; s.loop = true
      const [type, freq, q, rate, depth] = ({ sizzle: ['highpass', 3800, 0.4, 13, 0.4], boil: ['lowpass', 330, 5, 6.5, 0.6], pour: ['bandpass', 1150, 1.1, 9, 0.3], flame: ['lowpass', 210, 0.6, 3, 0.2] } as const)[name]
      f.type = type; f.frequency.value = freq; f.Q.value = q
      // A slow wobble on the loudness keeps it alive.
      const l = c.createBufferSource(), lf = c.createBiquadFilter(), lg = c.createGain(), am = c.createGain(); l.buffer = this.noise; l.loop = true; l.playbackRate.value = 0.02 * rate; lf.type = 'lowpass'; lf.frequency.value = rate * 4; lg.gain.value = depth * 4; am.gain.value = 1
      l.connect(lf).connect(lg).connect(am.gain); s.connect(f).connect(am).connect(g).connect(this.out); s.start(); l.start()
      this.beds.set(name, g)
    }
    g.gain.setTargetAtTime(vol, c.currentTime, 0.12)
  }
  hush() { for (const n of this.beds.keys()) this.bed(n as 'boil', 0) }
  pause(on: boolean) { if (this.ctx) void (on ? this.ctx.suspend() : this.ctx.resume()) }
  dispose() { void this.ctx?.close(); this.ctx = null }
}
