/** Every sound here is made on the spot, so there is nothing to download. */
const KEY = 'hypeman.keepsakes.sound'
let ctx: AudioContext | null = null
let noise: AudioBuffer | null = null

export function soundOn(): boolean {
  try {
    return localStorage.getItem(KEY) !== 'off'
  } catch {
    return true
  }
}

export function setSound(on: boolean) {
  try {
    localStorage.setItem(KEY, on ? 'on' : 'off')
  } catch {
    /* it lasts for this visit only */
  }
}

/** The audio clock, once the browser allows sound; null while muted. */
function audio(): AudioContext | null {
  if (!soundOn()) return null
  try {
    ctx ??= new AudioContext()
    if (ctx.state === 'suspended') void ctx.resume()
    return ctx
  } catch {
    return null
  }
}

function hiss(c: AudioContext) {
  if (!noise) {
    noise = c.createBuffer(1, c.sampleRate, c.sampleRate)
    const d = noise.getChannelData(0)
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1
  }
  const s = c.createBufferSource()
  s.buffer = noise
  s.loop = true
  return s
}

/** Filtered noise with a fast attack: clicks, clunks, air. */
function burst(freq: number, q: number, vol: number, len: number, delay = 0, type: BiquadFilterType = 'bandpass', to = freq, attack = 0.002) {
  const c = audio()
  if (!c) return
  const t = c.currentTime + delay
  const s = hiss(c)
  const f = c.createBiquadFilter()
  const g = c.createGain()
  f.type = type
  f.Q.value = q
  f.frequency.setValueAtTime(freq, t)
  f.frequency.exponentialRampToValueAtTime(to, t + len)
  g.gain.setValueAtTime(0.0001, t)
  g.gain.exponentialRampToValueAtTime(vol, t + attack)
  g.gain.exponentialRampToValueAtTime(0.0001, t + len)
  s.connect(f).connect(g).connect(c.destination)
  s.start(t, Math.random() * 0.8)
  s.stop(t + len + 0.02)
}

function tone(freq: number, vol: number, len: number, delay = 0, to = freq, type: OscillatorType = 'sine', attack = 0.004) {
  const c = audio()
  if (!c) return
  const t = c.currentTime + delay
  const o = c.createOscillator()
  const g = c.createGain()
  o.type = type
  o.frequency.setValueAtTime(freq, t)
  o.frequency.exponentialRampToValueAtTime(to, t + len)
  g.gain.setValueAtTime(0.0001, t)
  g.gain.exponentialRampToValueAtTime(vol, t + attack)
  g.gain.exponentialRampToValueAtTime(0.0001, t + len)
  o.connect(g).connect(c.destination)
  o.start(t)
  o.stop(t + len + 0.02)
}

const vary = (n: number, by = 0.12) => n * (1 - by + Math.random() * by * 2)

export const typewriter = {
  key() {
    burst(vary(2600), 1.1, vary(0.16), 0.045)
    burst(vary(420), 1.6, vary(0.2), 0.06, 0.004)
  },
  space() {
    burst(vary(300), 1.2, 0.2, 0.08)
  },
  back() {
    burst(vary(1500), 2, 0.07, 0.05)
  },
  bell() {
    tone(2093, 0.1, 1.1)
    tone(4186 * 1.02, 0.035, 0.7)
  },
  carriage() {
    for (let i = 0; i < 9; i++) burst(vary(1700), 3, 0.06, 0.03, i * 0.024)
    burst(260, 1.2, 0.26, 0.12, 0.22)
  },
}

export const capsuleSound = {
  absorb() {
    tone(320, 0.08, 0.5, 0, 1200)
    tone(1760, 0.04, 0.6, 0.35)
  },
  hum(len: number) {
    tone(55, 0.12, len, 0, 150, 'sawtooth', len * 0.6)
    burst(200, 0.8, 0.05, len, 0, 'lowpass', 1800, len * 0.7)
  },
  clamp() {
    burst(180, 0.9, 0.5, 0.25)
    burst(2400, 4, 0.09, 0.12)
    tone(70, 0.3, 0.35, 0, 40)
  },
  hiss(len = 1.2) {
    burst(5200, 0.6, 0.1, len, 0, 'highpass', 2200, 0.05)
  },
  scan() {
    tone(600, 0.04, 1.3, 0, 1500, 'triangle', 0.3)
  },
  lock() {
    ;[523, 784, 1047, 1568].forEach((f, i) => tone(f, 0.06, 1.6 - i * 0.2, i * 0.09))
    tone(48, 0.4, 0.9, 0, 32)
  },
  warp() {
    burst(300, 0.7, 0.22, 1.8, 0, 'bandpass', 5200, 1.1)
  },
  bloom() {
    ;[262, 392, 523, 659, 784, 1047].forEach((f, i) => tone(f, 0.05, 2.6, i * 0.12, f, 'sine', 0.2))
  },
}
