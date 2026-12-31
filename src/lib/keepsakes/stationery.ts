import type { FontId, RuleId, Sheet, TextureId } from './model'

export const FONTS: Record<FontId, { label: string; note: string; family: string; hand?: boolean }> = {
  elite: { label: 'Special Elite', note: 'Worn office machine', family: "'Special Elite', 'Courier New', monospace" },
  courier: { label: 'Courier Prime', note: 'Clean manuscript', family: "'Courier Prime', 'Courier New', monospace" },
  cutive: { label: 'Cutive Mono', note: '1950s portable', family: "'Cutive Mono', 'Courier New', monospace" },
  plex: { label: 'Plex Mono', note: 'Electric golfball', family: "'IBM Plex Mono', 'Courier New', monospace" },
  apple: { label: 'Homemade Apple', note: 'Fountain pen', family: "'Homemade Apple', cursive", hand: true },
  aurore: { label: 'La Belle Aurore', note: 'Old letter', family: "'La Belle Aurore', cursive", hand: true },
  caveat: { label: 'Caveat', note: 'Quick pen', family: "'Caveat', cursive", hand: true },
  reenie: { label: 'Reenie Beanie', note: 'Biro scrawl', family: "'Reenie Beanie', cursive", hand: true },
}

const HREF =
  'https://fonts.googleapis.com/css2?family=Special+Elite&family=Courier+Prime:wght@400;700&family=Cutive+Mono&family=IBM+Plex+Mono:wght@400;700&family=Homemade+Apple&family=La+Belle+Aurore&family=Caveat:wght@400;700&family=Reenie+Beanie&display=swap'

/** Loads the typefaces once, the first time a page needs them. */
export function loadFonts() {
  if (document.querySelector('link[data-stationery]')) return
  const link = document.createElement('link')
  link.rel = 'stylesheet'
  link.href = HREF
  link.dataset.stationery = ''
  document.head.appendChild(link)
}

export const PAPERS = [
  { label: 'Ivory', hex: '#f3ead7' },
  { label: 'White', hex: '#fbfaf6' },
  { label: 'Cream', hex: '#f6e7bd' },
  { label: 'Kraft', hex: '#cfa877' },
  { label: 'Blush', hex: '#f3d8d3' },
  { label: 'Sage', hex: '#d5dfcc' },
  { label: 'Airmail', hex: '#d3e2ea' },
  { label: 'Slate', hex: '#a9adb0' },
  { label: 'Midnight', hex: '#1b2233' },
]

export const INKS = [
  { label: 'Black', hex: '#1d1a1c' },
  { label: 'Blue-black', hex: '#1c2a4a' },
  { label: 'Sepia', hex: '#4d2f1d' },
  { label: 'Violet', hex: '#46306e' },
  { label: 'White', hex: '#f1ede2' },
  { label: 'Gold', hex: '#d9b25f' },
]

/** The second ribbon: colours for chosen words. Red first, as on a two-tone ribbon. */
export const RED = '#b3202a'
export const ACCENTS = [
  { label: 'Red', hex: RED },
  { label: 'Blue', hex: '#24549c' },
  { label: 'Green', hex: '#2f6b3c' },
  { label: 'Orange', hex: '#c0601a' },
]

export const TEXTURES: Record<TextureId, string> = {
  smooth: 'Smooth',
  cotton: 'Cotton rag',
  laid: 'Laid',
  linen: 'Linen',
  crumpled: 'Crumpled',
  aged: 'Aged',
  kraft: 'Fibrous',
}

export const RULES: Record<RuleId, string> = { none: 'Blank', lined: 'Lined', grid: 'Grid', margin: 'Red margin' }

export const PROMPTS = [
  'What took more energy than it should have today?',
  'What did I handle better than I would have a year ago?',
  'Who made this week lighter, and do they know it?',
  'What am I pretending not to know?',
  'What would I like to remember about how life feels right now?',
  'What did I say yes to that I wish I had not?',
  'What small thing went right that nobody noticed?',
  'What am I looking forward to, and why that?',
  'If this month had a title, what would it be?',
  'What would I tell someone I love if they were in my place?',
  'What have I changed my mind about lately?',
  'What can I put down now?',
]

// ---- the sheet, in CSS px at 96 dpi ----
export const PAGE_W = 794
export const PAGE_H = 1123
const TOP = 92
export const SIDE = 92

export function metrics(sheet: Sheet) {
  const line = Math.round(sheet.size * sheet.leading)
  const rows = Math.floor((PAGE_H - TOP * 2) / line)
  return { line, rows, top: TOP, side: SIDE, pageText: rows * line }
}

export function isDark(hex: string) {
  const n = parseInt(hex.slice(1), 16)
  return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255 < 0.45
}

// ---- textures: lit noise, centred on mid grey so it can be laid over any colour ----

function lit(freq: string, scale: number, tile: number, octaves = 4, type = 'fractalNoise', extra = '') {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${tile}' height='${tile}'><filter id='f' x='0' y='0' width='100%' height='100%' color-interpolation-filters='sRGB'><feTurbulence type='${type}' baseFrequency='${freq}' numOctaves='${octaves}' seed='7' stitchTiles='stitch'/><feDiffuseLighting surfaceScale='${scale}' diffuseConstant='.61' lighting-color='#fff'><feDistantLight azimuth='50' elevation='55'/></feDiffuseLighting></filter><rect width='100%' height='100%' filter='url(#f)'/>${extra}</svg>`
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`
}

export const TEXTURE_CSS: Record<TextureId, string> = {
  smooth: lit('0.9', 0.35, 300),
  cotton: lit('0.7', 0.75, 400, 3),
  laid: `repeating-linear-gradient(90deg, rgba(0,0,0,.16) 0 1px, transparent 1px 96px), ${lit('0.012 0.42', 1.7, 400, 2)}`,
  linen: lit('0.018 0.75', 1.2, 400, 2),
  crumpled: lit('0.004', 13, 794, 3, 'turbulence'),
  aged: lit('0.5', 0.9, 400, 4),
  kraft: lit('0.09 0.5', 0.9, 500, 3),
}
/** Linen is two threads: this one crosses the other. */
export const LINEN_WEFT = lit('0.75 0.018', 1.2, 400, 2)
