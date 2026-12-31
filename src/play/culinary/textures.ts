import * as THREE from 'three'
import { rng } from './materials'

const S = 512

/** Paints a round cross-section: the middle of the food at the centre, its rim at the edge, its top at the top. */
function paint(draw: (c: CanvasRenderingContext2D, r: () => number) => void, seed: number, srgb = true): THREE.CanvasTexture {
  const cv = document.createElement('canvas')
  cv.width = cv.height = S
  const c = cv.getContext('2d')!
  c.translate(S / 2, S / 2)
  c.scale(S / 2, S / 2)
  draw(c, rng(seed))
  const t = new THREE.CanvasTexture(cv)
  if (srgb) t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 8
  return t
}

const disc = (c: CanvasRenderingContext2D, r: number, fill: string | CanvasGradient) => { c.fillStyle = fill; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill() }
const radial = (c: CanvasRenderingContext2D, stops: [number, string][]) => { const g = c.createRadialGradient(0, 0, 0, 0, 0, 1); for (const [o, s] of stops) g.addColorStop(o, s); return g }
/** Fine flecks, so a flat colour never looks flat. */
const flecks = (c: CanvasRenderingContext2D, r: () => number, n: number, size: number, col: (k: number) => string, rMax = 1, stretch = 1) => {
  for (let i = 0; i < n; i++) {
    const a = r() * 6.283, d = Math.sqrt(r()) * rMax
    c.fillStyle = col(r())
    c.save(); c.translate(Math.cos(a) * d, Math.sin(a) * d); c.rotate(a)
    c.beginPath(); c.ellipse(0, 0, size * stretch * (0.4 + r()), size * (0.4 + r()), 0, 0, 7); c.fill(); c.restore()
  }
}

function capMaterial(map: THREE.Texture, bump: THREE.Texture, p: THREE.MeshPhysicalMaterialParameters = {}): THREE.MeshPhysicalMaterial {
  const m = new THREE.MeshPhysicalMaterial({ map, bumpMap: bump, bumpScale: 1.4, roughness: 0.28, clearcoat: 0.7, clearcoatRoughness: 0.16, ...p })
  // Thin slices let light through.
  m.emissive.set(0xffffff); m.emissiveMap = map; m.emissiveIntensity = 0.07
  return m
}

const cucumber = (relief: boolean) => (c: CanvasRenderingContext2D, r: () => number) => {
  disc(c, 1.5, relief ? '#777' : '#1d4a16')
  if (!relief) disc(c, 0.965, '#5d9438')
  disc(c, 0.94, relief ? '#8a8a8a' : radial(c, [[0, '#dbe7ae'], [0.45, '#d5e6a8'], [0.62, '#c6df97'], [0.8, '#d6eaae'], [1, '#9ec766']]))
  if (!relief) flecks(c, r, 2600, 0.012, (k) => (k > 0.5 ? 'rgba(255,255,240,.13)' : 'rgba(110,160,60,.13)'), 0.93, 1.8)
  // Three seed chambers, their gel darker and glassy.
  for (let i = 0; i < 3; i++) {
    c.save(); c.rotate(i * 2.0944 + 0.3)
    c.fillStyle = relief ? '#5c5c5c' : 'rgba(160,190,98,.62)'
    c.beginPath(); c.moveTo(0.05, 0); c.bezierCurveTo(0.22, -0.42, 0.62, -0.42, 0.6, 0); c.bezierCurveTo(0.62, 0.42, 0.22, 0.42, 0.05, 0); c.fill()
    for (let s = 0; s < 9; s++) {
      const a = -0.62 + (s / 8) * 1.24 + (r() - 0.5) * 0.08, d = 0.4 + (s % 2) * 0.11 + r() * 0.03
      c.save(); c.translate(Math.cos(a) * d, Math.sin(a) * d); c.rotate(a)
      c.fillStyle = relief ? '#d8d8d8' : '#eef0cf'; c.beginPath(); c.ellipse(0, 0, 0.075, 0.03, 0, 0, 7); c.fill()
      if (!relief) { c.strokeStyle = 'rgba(120,150,60,.75)'; c.lineWidth = 0.008; c.stroke(); c.fillStyle = 'rgba(255,255,235,.7)'; c.beginPath(); c.ellipse(-0.01, -0.006, 0.04, 0.01, 0, 0, 7); c.fill() }
      c.restore()
    }
    c.restore()
  }
  if (!relief) { c.strokeStyle = 'rgba(238,244,205,.8)'; c.lineWidth = 0.035; for (let i = 0; i < 3; i++) { const a = i * 2.0944 + 0.3 + 1.047; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * 0.6, Math.sin(a) * 0.6); c.stroke() } }
}

const ginger = (relief: boolean) => (c: CanvasRenderingContext2D, r: () => number) => {
  disc(c, 1.5, relief ? '#666' : '#9b7a4b')
  disc(c, 0.96, relief ? '#8a8a8a' : radial(c, [[0, '#f0d982'], [0.55, '#eed27a'], [0.8, '#e6c469'], [1, '#e2c67c']]))
  flecks(c, r, 1500, 0.012, (k) => (relief ? (k > 0.5 ? '#a5a5a5' : '#6c6c6c') : k > 0.5 ? 'rgba(255,246,190,.42)' : 'rgba(186,138,44,.32)'), 0.94)
  c.strokeStyle = relief ? '#4c4c4c' : 'rgba(170,124,44,.62)'; c.lineWidth = 0.014
  c.beginPath(); for (let i = 0; i <= 90; i++) { const a = (i / 90) * 6.283, d = 0.78 + 0.02 * Math.sin(a * 5) + 0.012 * Math.sin(a * 11); c.lineTo(Math.cos(a) * d, Math.sin(a) * d) } c.stroke()
  // Cut fibre ends.
  for (let i = 0; i < 130; i++) { const a = r() * 6.283, d = Math.sqrt(r()) * 0.74; c.fillStyle = relief ? '#ddd' : 'rgba(255,250,214,.85)'; c.beginPath(); c.arc(Math.cos(a) * d, Math.sin(a) * d, 0.009 + r() * 0.011, 0, 7); c.fill(); if (!relief) { c.strokeStyle = 'rgba(160,115,35,.4)'; c.lineWidth = 0.005; c.stroke() } }
}

const chilli = (relief: boolean) => (c: CanvasRenderingContext2D, r: () => number) => {
  disc(c, 1.5, relief ? '#aaa' : '#b3130a')
  if (!relief) disc(c, 0.93, radial(c, [[0, '#8e1408'], [0.68, '#d9401f'], [0.8, '#e0432a'], [1, '#b8150a']]))
  disc(c, 0.7, relief ? '#222' : radial(c, [[0, '#a8391b'], [0.5, '#7c1c0c'], [0.7, '#5a0f07']]))
  c.strokeStyle = relief ? '#888' : '#eeb489'; c.lineWidth = 0.09
  c.beginPath(); c.moveTo(-0.72, 0.05); c.quadraticCurveTo(0, 0.12, 0.72, -0.06); c.stroke()
  for (let i = 0; i < 9; i++) { const a = r() * 6.283, d = 0.22 + r() * 0.36; c.fillStyle = relief ? '#eee' : '#f1d58c'; c.beginPath(); c.ellipse(Math.cos(a) * d, Math.sin(a) * d, 0.12, 0.1, a, 0, 7); c.fill(); if (!relief) { c.strokeStyle = 'rgba(150,90,30,.6)'; c.lineWidth = 0.014; c.stroke() } }
}

const lime = (relief: boolean) => (c: CanvasRenderingContext2D, r: () => number) => {
  disc(c, 1.5, relief ? '#888' : '#5d8f24')
  disc(c, 0.95, relief ? '#aaa' : '#e9efc6')
  for (let i = 0; i < 10; i++) {
    c.save(); c.rotate((i / 10) * 6.283)
    const g = c.createRadialGradient(0, 0, 0.05, 0, 0, 0.85); g.addColorStop(0, '#d3e08a'); g.addColorStop(1, '#a9c94e')
    c.fillStyle = relief ? '#5a5a5a' : g
    c.beginPath(); c.moveTo(0.07, 0); c.lineTo(0.8, -0.235); c.quadraticCurveTo(0.91, 0, 0.8, 0.235); c.closePath(); c.fill()
    for (let k = 0; k < 26; k++) { const d = 0.25 + r() * 0.52, a = (r() - 0.5) * 0.48; c.fillStyle = relief ? (r() > 0.5 ? '#8c8c8c' : '#555') : r() > 0.5 ? 'rgba(228,240,160,.45)' : 'rgba(120,160,40,.28)'; c.beginPath(); c.ellipse(Math.cos(a) * d, Math.sin(a) * d, 0.085, 0.017, a, 0, 7); c.fill() }
    c.restore()
  }
}

/** The painted cut faces, made once per game. */
export function cutFaces() {
  const pair = (f: (relief: boolean) => (c: CanvasRenderingContext2D, r: () => number) => void, p?: THREE.MeshPhysicalMaterialParameters) => capMaterial(paint(f(false), 7), paint(f(true), 7, false), p)
  return {
    cucumber: pair(cucumber, { roughness: 0.16, clearcoat: 1 }),
    ginger: pair(ginger, { roughness: 0.38 }),
    chilli: pair(chilli),
    lime: pair(lime, { roughness: 0.14, clearcoat: 1 }),
  }
}

/** A folded cotton cloth's stripes. */
export function clothStripes(): THREE.CanvasTexture {
  const cv = document.createElement('canvas'); cv.width = cv.height = 512
  const c = cv.getContext('2d')!; c.fillStyle = '#efe9dc'; c.fillRect(0, 0, 512, 512)
  c.fillStyle = '#2f5d62'; for (const x of [40, 62, 200, 222, 360, 382]) c.fillRect(x, 0, 11, 512)
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t
}
