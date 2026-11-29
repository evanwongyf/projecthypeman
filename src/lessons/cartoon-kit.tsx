import { memo, type CSSProperties } from 'react'
/**
 * The cartoon asset set: the same lesson objects as `pixel.tsx`, drawn as
 * smooth vector shapes instead of pixel grids.
 *
 * Every sprite is a short list of circles, ellipses, rounded rectangles,
 * polygons and paths in a 24 x 24 box (wider or taller where the thing is),
 * flat-filled and carrying one dark outline of the same weight. That is what
 * makes the set read as one hand: no sprite has a gradient, a thin detail or a
 * pale edge that disappears on a projector at the back of a room.
 *
 * `Sprite` in `pixel.tsx` picks between the two sets, so a deck never has to
 * know which one is on.
 */

/** The outline every shape carries unless it opts out with `s: null`. */
export const INK = '#15213b'

/** Flat fills, a touch brighter than the pixel palette so they hold up when projected. */
export const C = {
  ink: INK,
  black: '#1b1b22',
  white: '#ffffff',
  cream: '#fff4de',
  green: '#49c05d',
  greenD: '#2f8a42',
  lime: '#b7e86a',
  red: '#ef4a46',
  redD: '#b52b2f',
  pink: '#ff8cb6',
  pinkD: '#e2648f',
  yellow: '#ffd23f',
  yellowD: '#e3a21d',
  blue: '#3f81e8',
  blueD: '#2457a8',
  navy: '#24305e',
  cyan: '#78e4f5',
  cyanD: '#3cb6d4',
  orange: '#ff9a2e',
  orangeD: '#e06f16',
  brown: '#9a5f2f',
  brownD: '#6d3f1c',
  tan: '#d9a05b',
  purple: '#a565f0',
  purpleD: '#7a3fc0',
  grey: '#a5aec0',
  greyD: '#6b7689',
  skin: '#f6c89b',
  skinD: '#d79a68',
  hair: '#4a2c1a',
  silver: '#dde3ee',
} as const

type Opt = {
  /** Outline colour; `null` draws the shape without one (eyes, cheeks, shine). */
  s?: string | null
  /** Outline width; the set's default is 0.9 of a box unit. */
  sw?: number
  op?: number
  /** Degrees, about the shape's own centre, or about [x, y]. */
  rot?: number | [number, number, number]
}

export type Shape =
  | ({ k: 'c'; cx: number; cy: number; r: number; f: string } & Opt)
  | ({ k: 'e'; cx: number; cy: number; rx: number; ry: number; f: string } & Opt)
  | ({ k: 'r'; x: number; y: number; w: number; h: number; rr?: number; f: string } & Opt)
  | ({ k: 'p'; d: string; f: string } & Opt)
  | ({ k: 'g'; pts: string; f: string } & Opt)
  | ({ k: 'l'; d: string; s: string; sw?: number } & Omit<Opt, 's' | 'sw'>)

export type CartoonDef = {
  /** Box the shapes are drawn in; 24 x 24 unless the thing wants another shape. */
  box?: [number, number]
  s: Shape[]
}

// ---- shape builders -------------------------------------------------------
// Short names on purpose: a sprite should read as a drawing, not as a wall of
// property names.

export const ci = (cx: number, cy: number, r: number, f: string, o?: Opt): Shape => ({ k: 'c', cx, cy, r, f, ...o })
export const el = (cx: number, cy: number, rx: number, ry: number, f: string, o?: Opt): Shape => ({ k: 'e', cx, cy, rx, ry, f, ...o })
export const rc = (x: number, y: number, w: number, h: number, f: string, rr = 1.6, o?: Opt): Shape => ({ k: 'r', x, y, w, h, rr, f, ...o })
export const pa = (d: string, f: string, o?: Opt): Shape => ({ k: 'p', d, f, ...o })
export const po = (pts: string, f: string, o?: Opt): Shape => ({ k: 'g', pts, f, ...o })
export const ln = (d: string, s = INK, sw = 0.9): Shape => ({ k: 'l', d, s, sw })

/** A filled detail that carries no outline of its own. */
export const dot = (cx: number, cy: number, r: number, f: string): Shape => ci(cx, cy, r, f, { s: null })

/** One cartoon eye: white, outlined, with a dark pupil and a shine. */
export const eye = (cx: number, cy: number, r = 1.5): Shape[] => [
  ci(cx, cy, r, C.white, { sw: 0.55 }),
  dot(cx + r * 0.16, cy + r * 0.1, r * 0.52, C.black),
  dot(cx - r * 0.3, cy - r * 0.38, r * 0.22, C.white),
]

/** A pair of eyes. */
export const eyes = (x1: number, x2: number, cy: number, r = 1.5): Shape[] => [...eye(x1, cy, r), ...eye(x2, cy, r)]

/** Simple dark bead eyes, for the small things. */
export const beads = (x1: number, x2: number, cy: number, r = 0.85): Shape[] => [dot(x1, cy, r, C.black), dot(x2, cy, r, C.black), dot(x1 - r * 0.3, cy - r * 0.35, r * 0.3, C.white), dot(x2 - r * 0.3, cy - r * 0.35, r * 0.3, C.white)]

/** An upward curve, the set's one mouth. */
export const smile = (cx: number, cy: number, w = 2, drop = 0.9): Shape => ln(`M${cx - w} ${cy}Q${cx} ${cy + drop * 2} ${cx + w} ${cy}`, INK, 0.75)

/** The white shine every round thing gets, so it reads as a solid object. */
export const shine = (cx: number, cy: number, rx = 1.3, ry = 0.9, rot = -25): Shape => el(cx, cy, rx, ry, C.white, { s: null, op: 0.75, rot })

/** A stalk and leaf, for the fruit. */
export const stalk = (cx: number, top: number, lean = 1): Shape[] => [
  ln(`M${cx} ${top + 2.6}C${cx} ${top + 1} ${cx + 0.3 * lean} ${top + 0.6} ${cx + 0.8 * lean} ${top}`, C.brownD, 1.1),
  pa(`M${cx + 0.6 * lean} ${top + 1.1}c${2.2 * lean} -2 ${4.4 * lean} -1.2 ${4.4 * lean} -1.2c0 0 -1.6 3.2 -${4.4 * lean} 1.2z`, C.greenD, { sw: 0.7 }),
]

// ---- rendering ------------------------------------------------------------

function origin(sh: Shape): [number, number] {
  if (sh.k === 'c' || sh.k === 'e') return [sh.cx, sh.cy]
  if (sh.k === 'r') return [sh.x + sh.w / 2, sh.y + sh.h / 2]
  return [12, 12]
}

function spin(sh: Shape): string | undefined {
  const rot = 'rot' in sh ? sh.rot : undefined
  if (rot === undefined) return undefined
  if (Array.isArray(rot)) return `rotate(${rot[0]} ${rot[1]} ${rot[2]})`
  const [ox, oy] = origin(sh)
  return `rotate(${rot} ${ox} ${oy})`
}

function Piece({ sh }: { sh: Shape }) {
  const stroke = sh.k === 'l' ? sh.s : sh.s === null ? 'none' : (sh.s ?? INK)
  const common = {
    fill: sh.k === 'l' ? 'none' : sh.f,
    stroke,
    strokeWidth: stroke === 'none' ? undefined : (sh.sw ?? 0.9),
    strokeLinejoin: 'round' as const,
    strokeLinecap: 'round' as const,
    opacity: 'op' in sh ? sh.op : undefined,
    transform: spin(sh),
  }
  switch (sh.k) {
    case 'c':
      return <circle cx={sh.cx} cy={sh.cy} r={sh.r} {...common} />
    case 'e':
      return <ellipse cx={sh.cx} cy={sh.cy} rx={sh.rx} ry={sh.ry} {...common} />
    case 'r':
      return <rect x={sh.x} y={sh.y} width={sh.w} height={sh.h} rx={sh.rr} {...common} />
    case 'g':
      return <polygon points={sh.pts} {...common} />
    default:
      return <path d={sh.d} {...common} />
  }
}

export const CartoonSprite = memo(function CartoonSprite({
  def,
  size = 3,
  flip,
  className,
  style,
  title,
}: {
  def: CartoonDef
  /** Height in em, as in the pixel set. */
  size?: number
  flip?: boolean
  className?: string
  style?: CSSProperties
  title?: string
}) {
  const [w, h] = def.box ?? [24, 24]
  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      className={className}
      style={{ height: `${size}em`, width: `${(size * w) / h}em`, transform: flip ? 'scaleX(-1)' : undefined, display: 'block', overflow: 'visible', ...style }}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {def.s.map((sh, i) => (
        <Piece key={i} sh={sh} />
      ))}
    </svg>
  )
})

// ---- recolouring ----------------------------------------------------------
// Activities recolour sprites to carry meaning: comparing draws one set red
// and one blue, and a part-whole story greys out the part it is not talking
// about and then says "grey". The pixel set does that by overriding palette
// letters, which a vector sprite has none of, so the cartoon set shifts every
// fill it has by the same amount in hue, saturation and lightness. Shading
// stays shading, white stays white, and a grey target greys the whole thing.

function hex(c: string): [number, number, number] {
  const h = c.replace('#', '')
  const n = h.length === 3 ? h.split('').map((x) => x + x).join('') : h
  return [parseInt(n.slice(0, 2), 16), parseInt(n.slice(2, 4), 16), parseInt(n.slice(4, 6), 16)]
}

function toHsl(c: string): [number, number, number] {
  const [r, g, b] = hex(c).map((v) => v / 255)
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  const l = (max + min) / 2
  const d = max - min
  if (!d) return [0, 0, l]
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
  const h = (max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4) / 6
  return [h, s, l]
}

function toHex(h: number, s: number, l: number): string {
  const f = (n: number) => {
    const k = (n + h * 12) % 12
    const a = s * Math.min(l, 1 - l)
    const v = l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1))
    return Math.round(v * 255)
      .toString(16)
      .padStart(2, '0')
  }
  return `#${f(0)}${f(8)}${f(4)}`
}

/**
 * The extent of a path, by walking its commands and keeping the points it
 * passes through. Only a bounding box, which is all the main-colour guess
 * below needs -- but it does have to follow the relative commands, or a
 * sprite's body loses to its leaves and the recolour comes out the wrong hue.
 */
function pathArea(d: string): number {
  const parts = d.match(/[a-zA-Z]|-?\d*\.?\d+/g)
  if (!parts) return 60
  let x = 0
  let y = 0
  let cmd = 'M'
  let i = 0
  let minX = Infinity
  let minY = Infinity
  let maxX = -Infinity
  let maxY = -Infinity
  const at = (nx: number, ny: number) => {
    minX = Math.min(minX, nx)
    minY = Math.min(minY, ny)
    maxX = Math.max(maxX, nx)
    maxY = Math.max(maxY, ny)
  }
  const num = () => Number(parts[i++])
  while (i < parts.length) {
    if (/[a-zA-Z]/.test(parts[i])) cmd = parts[i++]
    if (i >= parts.length) break
    const rel = cmd === cmd.toLowerCase()
    const k = cmd.toUpperCase()
    if (k === 'Z') continue
    if (k === 'H') {
      x = rel ? x + num() : num()
    } else if (k === 'V') {
      y = rel ? y + num() : num()
    } else {
      // Every other command ends in a point; the ones before it are controls,
      // which sit inside the drawn shape closely enough for a box.
      const pairs = k === 'C' ? 3 : k === 'S' || k === 'Q' ? 2 : 1
      const skip = k === 'A' ? 5 : 0
      for (let s = 0; s < skip; s++) num()
      let px = x
      let py = y
      for (let p = 0; p < pairs; p++) {
        const dx = num()
        const dy = num()
        px = rel ? x + dx : dx
        py = rel ? y + dy : dy
        at(px, py)
      }
      x = px
      y = py
      if (k === 'M') cmd = rel ? 'l' : 'L'
    }
    at(x, y)
  }
  if (!isFinite(minX)) return 60
  // A drawn shape never fills its box, so discount it a little.
  return (maxX - minX) * (maxY - minY) * 0.7
}

/** Roughly how much of the box a shape covers, to find the sprite's main colour. */
function area(sh: Shape): number {
  if (sh.k === 'c') return Math.PI * sh.r * sh.r
  if (sh.k === 'e') return Math.PI * sh.rx * sh.ry
  if (sh.k === 'r') return sh.w * sh.h
  if (sh.k === 'l') return 0
  if (sh.k === 'g') {
    const pts = sh.pts.trim().split(/\s+/).map((p) => p.split(',').map(Number))
    let a = 0
    for (let i = 0; i < pts.length; i++) {
      const [x1, y1] = pts[i]
      const [x2, y2] = pts[(i + 1) % pts.length]
      a += x1 * y2 - x2 * y1
    }
    return Math.abs(a) / 2
  }
  return pathArea(sh.d)
}

/** The fill the sprite is mostly made of: what a recolour is relative to. */
function mainFill(def: CartoonDef): string | undefined {
  const by = new Map<string, number>()
  for (const sh of def.s) {
    if (sh.k === 'l') continue
    // Outline-only shapes and the neutrals say nothing about a sprite's colour.
    if (!sh.f.startsWith('#') || sh.f === C.white || sh.f === INK || sh.f === C.black) continue
    by.set(sh.f, (by.get(sh.f) ?? 0) + area(sh))
  }
  let best: string | undefined
  let most = 0
  for (const [f, a] of by) if (a > most) [best, most] = [f, a]
  return best
}

const tinted = new Map<string, CartoonDef>()

/** The same sprite with every fill shifted towards `target`. */
export function tintDef(key: string, def: CartoonDef, target: string): CartoonDef {
  const id = `${key}->${target}`
  const had = tinted.get(id)
  if (had) return had
  const base = mainFill(def)
  if (!base) return def
  const [bh, bs, bl] = toHsl(base)
  const [th, ts, tl] = toHsl(target)
  // A target with hardly any colour in it is a request to fade the whole
  // sprite, which is how a part-whole story shows the part it is not talking
  // about. Measured as chroma, so pale blue-greys count as grey too.
  const [tr, tg, tb] = hex(target).map((v) => v / 255)
  const fading = Math.max(tr, tg, tb) - Math.min(tr, tg, tb) < 0.22
  const move = (c: string) => {
    if (!c.startsWith('#')) return c
    const [h, s, l] = toHsl(c)
    // Outlines, white and the near-greys are structure, not colour.
    if (s < 0.1 && l < 0.35) return c
    if (c === C.white) return c
    // Otherwise recolour only what belongs to the sprite's own colour: asking
    // for yellow tulips should not turn their stems and leaves yellow too.
    const away = Math.abs(((h - bh + 1.5) % 1) - 0.5)
    if (!fading && away > 0.12) return c
    return toHex((((h - bh + th) % 1) + 1) % 1, Math.max(0, Math.min(1, s + (ts - bs))), Math.max(0, Math.min(1, l + (tl - bl))))
  }
  const out: CartoonDef = {
    box: def.box,
    s: def.s.map((sh) => (sh.k === 'l' ? { ...sh, s: move(sh.s) } : { ...sh, f: move(sh.f), ...(sh.s && sh.s !== INK ? { s: move(sh.s) } : null) })),
  }
  tinted.set(id, out)
  return out
}
