/**
 * Reflections and time capsules: the shapes, and the cleaning of anything posted.
 * Shared by the app and the server, so both agree on what a valid one looks like.
 */

// ---- reflections ----

export type Align = 'l' | 'c' | 'r'

/** A stretch of text struck the same way. */
export type Run = {
  t: string
  /** Ink colour, when it isn't the ribbon's own. */
  c?: string
  /** Struck twice: bold. */
  b?: 1
  u?: 1
  /** Typed over with x's. */
  x?: 1
}

export type Para = {
  runs: Run[]
  /** Left indent, in tab stops. */
  in?: number
  /** First line only: pushed in, or hanging out. */
  fl?: 'first' | 'hang'
  al?: Align
}

export const FONT_IDS = ['elite', 'courier', 'cutive', 'plex', 'apple', 'aurore', 'caveat', 'reenie'] as const
export type FontId = (typeof FONT_IDS)[number]
export const TEXTURE_IDS = ['smooth', 'cotton', 'laid', 'linen', 'crumpled', 'aged', 'kraft'] as const
export type TextureId = (typeof TEXTURE_IDS)[number]
export const RULE_IDS = ['none', 'lined', 'grid', 'margin'] as const
export type RuleId = (typeof RULE_IDS)[number]

/** How the page looks. */
export type Sheet = {
  font: FontId
  /** Type size, in CSS px on an A4 sheet 794 px wide. */
  size: number
  /** Line height as a multiple of the size. */
  leading: number
  paper: string
  texture: TextureId
  /** 0 to 100: how strongly the texture shows. */
  grain: number
  rule: RuleId
  deckle: boolean
  ring: boolean
  ink: string
  /** 0 to 100: how dry the ribbon is. */
  wear: number
  /** 0 to 100: how far the keys have drifted out of line. */
  drift: number
  /** 0 to 100: how much the ink spreads into the paper. */
  bleed: number
  /** Characters per tab stop. */
  tab: number
  /** Indent the first line of every paragraph. */
  autoIndent: boolean
}

export const DEFAULT_SHEET: Sheet = {
  font: 'elite',
  size: 18,
  leading: 1.7,
  paper: '#f3ead7',
  texture: 'cotton',
  grain: 55,
  rule: 'none',
  deckle: false,
  ring: false,
  ink: '#1d1a1c',
  wear: 35,
  drift: 40,
  bleed: 35,
  tab: 5,
  autoIndent: false,
}

export type Reflection = {
  id: string
  title: string
  paras: Para[]
  sheet: Sheet
  createdAt: string
  updatedAt: string
}

export type ReflectionSummary = {
  id: string
  title: string
  excerpt: string
  words: number
  sheet: Sheet
  createdAt: string
  updatedAt: string
}

// ---- time capsules ----

export const SHAPE_IDS = ['pod', 'orb', 'crystal', 'monolith'] as const
export type ShapeId = (typeof SHAPE_IDS)[number]
export const FINISH_IDS = ['chrome', 'obsidian', 'ceramic', 'brass'] as const
export type FinishId = (typeof FINISH_IDS)[number]
export const CORE_IDS = ['plasma', 'galaxy', 'helix', 'gyro'] as const
export type CoreId = (typeof CORE_IDS)[number]
export const SENDOFF_IDS = ['warp', 'cryo', 'launch'] as const
export type SendoffId = (typeof SENDOFF_IDS)[number]

export type CapsuleDesign = {
  shape: ShapeId
  finish: FinishId
  core: CoreId
  sendoff: SendoffId
  glow: string
  /** Cut into the hull. */
  engraving: string
}

export const DEFAULT_DESIGN: CapsuleDesign = {
  shape: 'pod',
  finish: 'chrome',
  core: 'plasma',
  sendoff: 'warp',
  glow: '#3ee0ff',
  engraving: '',
}

export type Outcome = 'yes' | 'partly' | 'no'

export type CapsuleItem = { id: string; addedAt: string } & (
  | { type: 'letter'; title: string; text: string }
  | { type: 'reflection'; reflectionId: string; doc: Reflection }
  | { type: 'photo'; mediaId: string; caption: string; contentType: string }
  | { type: 'voice'; mediaId: string; caption: string; contentType: string; seconds: number }
  | { type: 'prediction'; question: string; answer: string; outcome?: Outcome }
)
export type ItemType = CapsuleItem['type']
export type Manifest = Partial<Record<ItemType, number>>

export type Capsule = {
  id: string
  name: string
  status: 'draft' | 'sealed' | 'open'
  design: CapsuleDesign
  items: CapsuleItem[]
  /** When it may be opened. */
  unlockAt: string | null
  /** No early opening, whatever happens. */
  strict: boolean
  createdAt: string
  updatedAt: string
  sealedAt?: string
  openedAt?: string
  /** Opened before its date. */
  early?: boolean
}

/** What the library shows, and all anyone sees of a sealed capsule: counts, never contents. */
export type CapsuleSummary = Omit<Capsule, 'items'> & { manifest: Manifest }
/** One capsule from the API. `items` is absent while it is sealed. */
export type CapsuleView = CapsuleSummary & { items?: CapsuleItem[] }

export const MAX_ITEMS = 60
export const MAX_MEDIA_BYTES = 4 * 1024 * 1024

// ---- cleaning ----

type Obj = Record<string, unknown>
const obj = (v: unknown): Obj => (v && typeof v === 'object' && !Array.isArray(v) ? (v as Obj) : {})
const oneOf = <T extends string>(v: unknown, list: readonly T[], fallback: T): T => (list.includes(v as T) ? (v as T) : fallback)
const num = (v: unknown, lo: number, hi: number, fallback: number) =>
  typeof v === 'number' && Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : fallback
const bool = (v: unknown, fallback: boolean) => (typeof v === 'boolean' ? v : fallback)

/** Colours are only ever #rrggbb, since they end up in style attributes. */
export const isHex = (v: unknown): v is string => typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v)
const hex = (v: unknown, fallback: string) => (isHex(v) ? v.toLowerCase() : fallback)

export const text = (v: unknown, max: number) => (typeof v === 'string' ? v.slice(0, max) : '')

export function cleanSheet(v: unknown): Sheet {
  const s = obj(v)
  const d = DEFAULT_SHEET
  return {
    font: oneOf(s.font, FONT_IDS, d.font),
    size: num(s.size, 12, 34, d.size),
    leading: num(s.leading, 1.2, 3, d.leading),
    paper: hex(s.paper, d.paper),
    texture: oneOf(s.texture, TEXTURE_IDS, d.texture),
    grain: num(s.grain, 0, 100, d.grain),
    rule: oneOf(s.rule, RULE_IDS, d.rule),
    deckle: bool(s.deckle, d.deckle),
    ring: bool(s.ring, d.ring),
    ink: hex(s.ink, d.ink),
    wear: num(s.wear, 0, 100, d.wear),
    drift: num(s.drift, 0, 100, d.drift),
    bleed: num(s.bleed, 0, 100, d.bleed),
    tab: Math.round(num(s.tab, 2, 10, d.tab)),
    autoIndent: bool(s.autoIndent, d.autoIndent),
  }
}

const MAX_CHARS = 200_000

export function cleanParas(v: unknown): Para[] {
  if (!Array.isArray(v)) return [{ runs: [] }]
  let left = MAX_CHARS
  const out: Para[] = []
  for (const raw of v.slice(0, 5000)) {
    const p = obj(raw)
    const runs: Run[] = []
    for (const rr of Array.isArray(p.runs) ? p.runs : []) {
      const r = obj(rr)
      const t = text(r.t, left)
      if (!t) continue
      left -= t.length
      const run: Run = { t }
      if (isHex(r.c)) run.c = r.c.toLowerCase()
      if (r.b) run.b = 1
      if (r.u) run.u = 1
      if (r.x) run.x = 1
      runs.push(run)
    }
    const para: Para = { runs }
    const indent = Math.round(num(p.in, 0, 8, 0))
    if (indent) para.in = indent
    if (p.fl === 'first' || p.fl === 'hang') para.fl = p.fl
    if (p.al === 'c' || p.al === 'r') para.al = p.al
    out.push(para)
  }
  return out.length ? out : [{ runs: [] }]
}

export const paraText = (p: Para) => p.runs.map((r) => r.t).join('')
export const plainText = (paras: Para[]) => paras.map(paraText).join('\n')
export const countWords = (paras: Para[]) => plainText(paras).split(/\s+/).filter(Boolean).length

export function summarise(r: Reflection): ReflectionSummary {
  return {
    id: r.id,
    title: r.title,
    excerpt: plainText(r.paras).trim().slice(0, 420),
    words: countWords(r.paras),
    sheet: r.sheet,
    createdAt: r.createdAt,
    updatedAt: r.updatedAt,
  }
}

export function cleanDesign(v: unknown, base: CapsuleDesign = DEFAULT_DESIGN): CapsuleDesign {
  const d = obj(v)
  return {
    shape: oneOf(d.shape, SHAPE_IDS, base.shape),
    finish: oneOf(d.finish, FINISH_IDS, base.finish),
    core: oneOf(d.core, CORE_IDS, base.core),
    sendoff: oneOf(d.sendoff, SENDOFF_IDS, base.sendoff),
    glow: hex(d.glow, base.glow),
    engraving: typeof d.engraving === 'string' ? d.engraving.slice(0, 28) : base.engraving,
  }
}

export function manifestOf(items: CapsuleItem[]): Manifest {
  const m: Manifest = {}
  for (const i of items) m[i.type] = (m[i.type] ?? 0) + 1
  return m
}

export function summariseCapsule(c: Capsule): CapsuleSummary {
  const { items, ...rest } = c
  return { ...rest, manifest: manifestOf(items) }
}

/** What the API may send: a sealed capsule goes out without its contents. */
export function viewOf(c: Capsule): CapsuleView {
  return c.status === 'sealed' ? summariseCapsule(c) : { ...summariseCapsule(c), items: c.items }
}
