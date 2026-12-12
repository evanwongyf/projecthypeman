/**
 * Printable kits: sets of A4 templates (Peace Corner, Time Capsule,
 * Shout-Out Board, Heritage Show-and-Tell, Community Helper Letters).
 * Each template is one A4 page; this file holds the shared building blocks
 * so every kit looks like one family.
 */
import { pixelArt, SPRITES } from '../missions/pixel'
import { a4Doc, esc, svgImg } from './a4'

export type Ctx = { cls: string; name?: string }
/** A template can ask for a plain Arial page instead of the kit's pixel look. */
export type Template = { key: string; name: string; note: string; font?: 'arial' | 'pixel'; group?: string; html: (c: Ctx) => string }
export type Theme = { main: string; dark: string; light: string; accent: string }
export type Kit = { key: string; name: string; blurb: string; theme: Theme; motif: string; templates: Template[]; askName?: boolean }

export { esc }

/** The kit's pixel icon, drawn in its palette. */
export function icon(motif: string, i: number, size = 14, cls = 'ic'): string {
  return svgImg(pixelArt(motif, i), cls, `width:${size}mm;height:${size}mm`)
}

/** A sprite in plain theme colours, for big decorative art. */
export function sprite(motif: string, t: Theme, size: number): string {
  const s = SPRITES[motif] ?? SPRITES.star
  const c: Record<string, string> = { k: '#1d1d1f', a: t.main, b: t.accent, d: t.light, w: '#ffffff' }
  const r: string[] = []
  s.forEach((row, y) => [...row].forEach((ch, x) => c[ch] && r.push(`<rect x="${x}" y="${y}" width="1" height="1" fill="${c[ch]}"/>`)))
  return svgImg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 12" shape-rendering="crispEdges">${r.join('')}</svg>`, 'ic', `width:${size}mm;height:${size}mm`)
}

// Pixel feelings faces: 12 × 12, eyes and mouth change with the feeling.
const FACE_BASE = ['...kkkkkk...', '..kffffffk..', '.kffffffffk.', 'kffffffffffk', 'kffffffffffk', 'kffffffffffk', 'kffffffffffk', 'kffffffffffk', 'kffffffffffk', '.kffffffffk.', '..kffffffk..', '...kkkkkk...']
const FEATURES: Record<string, [number, number, string][]> = {
  happy: [[3, 4, 'k'], [8, 4, 'k'], [3, 7, 'k'], [8, 7, 'k'], [4, 8, 'k'], [5, 8, 'k'], [6, 8, 'k'], [7, 8, 'k']],
  sad: [[3, 4, 'k'], [8, 4, 'k'], [4, 7, 'k'], [5, 7, 'k'], [6, 7, 'k'], [7, 7, 'k'], [3, 8, 'k'], [8, 8, 'k'], [3, 5, 'b']],
  angry: [[2, 3, 'k'], [3, 4, 'k'], [9, 3, 'k'], [8, 4, 'k'], [4, 8, 'k'], [5, 8, 'k'], [6, 8, 'k'], [7, 8, 'k'], [4, 7, 'k'], [7, 7, 'k']],
  scared: [[3, 4, 'k'], [8, 4, 'k'], [3, 3, 'k'], [8, 3, 'k'], [5, 7, 'k'], [6, 7, 'k'], [5, 8, 'k'], [6, 8, 'k'], [4, 8, 'k'], [7, 8, 'k']],
  worried: [[3, 4, 'k'], [8, 4, 'k'], [2, 3, 'k'], [9, 3, 'k'], [4, 8, 'k'], [5, 7, 'k'], [6, 8, 'k'], [7, 7, 'k']],
  excited: [[3, 3, 'k'], [3, 4, 'k'], [8, 3, 'k'], [8, 4, 'k'], [3, 6, 'k'], [8, 6, 'k'], [4, 7, 'k'], [5, 7, 'r'], [6, 7, 'r'], [7, 7, 'k'], [5, 8, 'k'], [6, 8, 'k']],
  calm: [[3, 4, 'k'], [4, 4, 'k'], [7, 4, 'k'], [8, 4, 'k'], [4, 7, 'k'], [5, 8, 'k'], [6, 8, 'k'], [7, 7, 'k']],
  tired: [[3, 5, 'k'], [4, 5, 'k'], [7, 5, 'k'], [8, 5, 'k'], [5, 8, 'k'], [6, 8, 'k'], [9, 2, 'b'], [10, 1, 'b']],
  frustrated: [[3, 4, 'k'], [8, 4, 'k'], [2, 3, 'k'], [9, 3, 'k'], [4, 8, 'k'], [5, 7, 'k'], [6, 8, 'k'], [7, 7, 'k'], [8, 8, 'k']],
  embarrassed: [[3, 4, 'k'], [8, 4, 'k'], [2, 6, 'r'], [3, 6, 'r'], [8, 6, 'r'], [9, 6, 'r'], [5, 8, 'k'], [6, 8, 'k']],
  proud: [[3, 4, 'k'], [4, 4, 'k'], [7, 4, 'k'], [8, 4, 'k'], [3, 7, 'k'], [4, 8, 'k'], [5, 8, 'k'], [6, 8, 'k'], [7, 8, 'k'], [8, 7, 'k']],
  lonely: [[3, 5, 'k'], [8, 5, 'k'], [5, 8, 'k'], [6, 8, 'k'], [8, 6, 'b']],
}
const FACE_COLOURS: Record<string, string> = {
  happy: '#ffd166', sad: '#8ecae6', angry: '#f28482', scared: '#cdb4db', worried: '#ffc8a2', excited: '#ffb703',
  calm: '#95d5b2', tired: '#bdb2ff', frustrated: '#f4a261', embarrassed: '#ffafcc', proud: '#ffe066', lonely: '#a2d2ff',
}
export const FEELINGS = Object.keys(FEATURES)

export function face(feeling: string, size = 16): string {
  const f = FACE_COLOURS[feeling] ?? '#ffd166'
  const grid = FACE_BASE.map((r) => [...r])
  for (const [x, y, c] of FEATURES[feeling] ?? []) grid[y][x] = c
  const col: Record<string, string> = { k: '#1d1d1f', f, r: '#e5383b', b: '#3a86ff' }
  const r: string[] = []
  grid.forEach((row, y) => row.forEach((ch, x) => col[ch] && r.push(`<rect x="${x}" y="${y}" width="1" height="1" fill="${col[ch]}"/>`)))
  return svgImg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 12" shape-rendering="crispEdges">${r.join('')}</svg>`, 'ic', `width:${size}mm;height:${size}mm`)
}

/** Header band: kicker, title, optional line under it, and art on the right. */
export function head(kicker: string, title: string, sub = '', art = ''): string {
  return `<header class="kh"><div class="kh-t"><div class="px kh-k">${esc(kicker)}</div><h1>${esc(title)}</h1>${sub ? `<p>${esc(sub)}</p>` : ''}</div>${art ? `<div class="kh-a">${art}</div>` : ''}</header>`
}

/** Writing lines: at least n, and more if the box has room (lines repeat at the same spacing). */
export const lines = (n: number, gap = 9) => `<div class="ln-set" style="--g:${gap}mm;min-height:${n * gap}mm"></div>`
export const field = (label: string, value = '') => `<div class="fd"><b>${esc(label)}</b><i>${esc(value)}</i></div>`
export const fields = (...labels: string[]) => `<div class="fds" style="grid-template-columns:repeat(${labels.length},1fr)">${labels.map((l) => field(l)).join('')}</div>`
export const card = (title: string, inner: string, cls = '') => `<div class="cd ${cls}">${title ? `<div class="px cd-h">${esc(title)}</div>` : ''}${inner}</div>`
export const draw = (label: string, h: number) => `<div class="dr" style="height:${h}mm"><span>${esc(label)}</span></div>`
export const bullets = (items: string[]) => `<ul class="bl">${items.map((x) => `<li>${x}</li>`).join('')}</ul>`
export const checks = (items: string[]) => `<ul class="ck">${items.map((x) => `<li><span></span>${x}</li>`).join('')}</ul>`
export const steps = (items: string[]) => `<ol class="st">${items.map((x, i) => `<li><span class="px">${i + 1}</span><div>${x}</div></li>`).join('')}</ol>`

/** A table with headers and empty (or given) rows. */
export function table(headers: string[], rows: number | string[][], widths: string[] = [], rowH = 10): string {
  const body = typeof rows === 'number' ? Array.from({ length: rows }, () => headers.map(() => '')) : rows
  return `<table class="tb"><thead><tr>${headers.map((h, i) => `<th style="${widths[i] ? `width:${widths[i]}` : ''}">${esc(h)}</th>`).join('')}</tr></thead><tbody>${body.map((r) => `<tr style="height:${rowH}mm">${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`
}

/** Cut-out cards in a grid that fills the rest of the page. */
export const cuts = (cols: number, rows: number, cells: string[]) =>
  `<div class="cuts" style="grid-template-columns:repeat(${cols},1fr);grid-template-rows:repeat(${rows},1fr)">${cells.map((c) => `<div class="cut cc">${c}</div>`).join('')}</div>`

/** A big poster title, pixel type. */
export const poster = (title: string, size = 30) => `<div class="px pt" style="font-size:${size}pt">${esc(title)}</div>`

const kitCss = (t: Theme) => `
.pg { position: absolute; inset: 0; padding: 11mm 12mm 10mm; display: flex; flex-direction: column; gap: 4mm; font-family: 'Trebuchet MS', Arial, sans-serif; font-size: 12pt; --m: ${t.main}; --dk: ${t.dark}; --lt: ${t.light}; --ac: ${t.accent}; }
.pg.pixel { font-family: 'Pixelify Sans', 'Trebuchet MS', sans-serif; }
.ic { display: inline-block; image-rendering: pixelated; vertical-align: middle; flex-shrink: 0; }
.grow { flex: 1; min-height: 0; }
.kh { display: flex; align-items: center; gap: 5mm; background: var(--m); color: #fff; border: 1mm solid var(--dk); box-shadow: 1.4mm 1.4mm 0 var(--dk); padding: 4.5mm 6mm; }
.kh-t { flex: 1; min-width: 0; }
.kh-k { font-size: 6.5pt; letter-spacing: 0.08em; opacity: 0.92; }
.kh h1 { margin: 1.8mm 0 0; font-family: 'Pixelify Sans', sans-serif; font-size: 22pt; line-height: 1.1; }
.kh p { margin: 1.6mm 0 0; font-size: 11.5pt; opacity: 0.95; }
.kh-a { background: #fff; border: 1mm solid var(--dk); padding: 1mm; line-height: 0; }
.ln-set { flex: 1 0 auto; background: repeating-linear-gradient(to bottom, transparent 0 calc(var(--g) - 0.35mm), #8a8a8a calc(var(--g) - 0.35mm) var(--g)); }
/* Boxes in a column share the page's spare height, so pages end at the bottom margin. */
.fill > .cd { flex: 1 1 auto; }
.fill > .cd.fix { flex: 0 0 auto; }
.fill > .st { flex: 1 1 auto; align-content: space-evenly; font-size: 13.5pt; }
.fds { display: grid; gap: 5mm; }
.fd { display: flex; align-items: flex-end; gap: 2mm; min-width: 0; }
.fd b { white-space: nowrap; font-size: 11.5pt; }
.fd i { flex: 1; border-bottom: 0.4mm solid #333; min-height: 6.5mm; font-style: normal; padding-left: 1mm; }
.cd { border: 0.8mm solid #1d1d1f; padding: 3.5mm 4.5mm; background: #fff; display: flex; flex-direction: column; gap: 2mm; }
.cd.soft { background: var(--lt); }
.cd.shadow { box-shadow: 1.2mm 1.2mm 0 var(--dk); }
.cd-h { line-height: 1.5; font-size: 7.5pt; color: var(--dk); letter-spacing: 0.04em; }
.dr { border: 0.6mm dashed #b5b5b5; border-radius: 2mm; display: grid; place-items: center; color: #aaa; font-size: 10.5pt; }
.bl, .ck, .st { margin: 0; padding: 0; list-style: none; display: grid; gap: 1.8mm; line-height: 1.35; }
.bl li { padding-left: 4.5mm; position: relative; }
.bl li::before { content: ''; position: absolute; left: 0; top: 0.5em; width: 2mm; height: 2mm; background: var(--m); }
.ck li { display: flex; gap: 2.4mm; align-items: flex-start; }
.ck li span { width: 4.5mm; height: 4.5mm; border: 0.5mm solid #1d1d1f; flex-shrink: 0; margin-top: 0.4mm; }
.st li { display: flex; gap: 3mm; align-items: flex-start; }
.st li > div { flex: 1; min-width: 0; }
.st li > span { width: 7mm; height: 7mm; flex-shrink: 0; background: var(--m); color: #fff; display: grid; place-items: center; font-size: 8pt; border: 0.6mm solid var(--dk); }
.tb { width: 100%; border-collapse: collapse; font-size: 10.5pt; }
.tb th, .tb td { border: 0.4mm solid #1d1d1f; padding: 1.4mm 2mm; text-align: left; vertical-align: top; }
.tb th { background: var(--lt); font-size: 9.5pt; }
.cuts { flex: 1; display: grid; gap: 3.5mm; min-height: 0; }
.cc { padding: 3.5mm 4mm; border-radius: 2mm; display: flex; flex-direction: column; gap: 1.8mm; overflow: hidden; }
.pt { text-align: center; line-height: 1.25; color: var(--dk); }
.center { text-align: center; }
.row { display: flex; gap: 4mm; align-items: stretch; }
.row > * { flex: 1; min-width: 0; }
.g2 { display: grid; grid-template-columns: 1fr 1fr; gap: 4mm; }
.g3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 4mm; }
.g4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 3mm; }
.muted { color: #666; font-size: 10.5pt; }
.small { font-size: 10.5pt; }
.big { font-size: 15pt; }
.tag { display: inline-block; background: var(--m); color: #fff; padding: 0.6mm 2.4mm; font-size: 9pt; font-weight: 700; }
.foot { text-align: center; font-size: 10pt; color: #777; }
/* Plain Arial pages: black on white, square, no pixel type. */
.pg.arial { font-family: Arial, Helvetica, sans-serif; font-size: 11.5pt; gap: 3.5mm; }
.pg.arial .px { font-family: Arial, Helvetica, sans-serif; font-weight: 700; }
.pg.arial .kh { background: #fff; color: #111; border: 0; border-bottom: 1.2mm solid #111; box-shadow: none; padding: 0 0 3mm; }
.pg.arial .kh-k { font-size: 9pt; letter-spacing: 0.12em; opacity: 1; color: var(--m); }
.pg.arial .kh h1 { font-family: Arial, Helvetica, sans-serif; font-weight: 700; font-size: 21pt; }
.pg.arial .kh p { font-size: 11pt; color: #444; }
.pg.arial .cd { border-width: 0.45mm; padding: 3mm 4mm; }
.pg.arial .cd.shadow { box-shadow: none; }
.pg.arial .cd.soft { background: #f4f4f4; }
.pg.arial .cd-h { font-size: 10pt; letter-spacing: 0.02em; color: #111; }
.pg.arial .cd-h em { font-style: normal; font-weight: 400; color: #555; }
.pg.arial .st li > span { font-size: 10pt; background: #111; border-color: #111; }
.pg.arial .tb th { background: #eee; }
.pg.arial .tag { background: #111; }
.pg.pixel .cd-h em { font-family: 'Pixelify Sans', sans-serif; font-style: normal; font-size: 10pt; letter-spacing: 0; color: #555; }
.hint { font-size: 9.5pt; color: #666; line-height: 1.3; }
.scale { display: flex; gap: 2mm; }
.scale span { flex: 1; border: 0.4mm solid #1d1d1f; text-align: center; padding: 1mm 0; font-size: 10pt; }
.sig { display: grid; gap: 6mm; }
/* Boxes beside a fixed piece of art take the rest of the row. */
.xrow > .cd { flex: 1 1 auto; min-width: 0; }
`

/** The printable document for some or all of a kit's templates. */
export function kitDoc(kit: Kit, keys: string[], c: Ctx): string {
  const pages = kit.templates.filter((t) => keys.includes(t.key)).map((t) => `<div class="pg${t.font ? ` ${t.font}` : ''}">${t.html(c)}</div>`)
  return a4Doc(kit.name, pages, kitCss(kit.theme))
}

/** "4 Integrity · " when a class is set. */
export const clsLine = (c: Ctx, rest: string) => (c.cls ? `${c.cls.toUpperCase()} · ${rest}` : rest)
