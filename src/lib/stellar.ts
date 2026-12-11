import { blockHtml, blockText, esc, type EBlock } from './english.js'

/**
 * The STELLAR English learning sheets, by year and level: every sheet with its
 * WALT, notes, passages and parts, each question with an answer key (the sheets
 * print none, so the key was written when they were read, and says how sure it is),
 * and the printed pages. Built by scripts/stellar (src/data/stellar-<year>.json).
 */
export type StellarAnswerKind = 'exact' | 'model' | 'reader' | 'activity'

export type StellarQuestion = {
  uid: string
  number: string
  text: string
  options: string[]
  answer: string
  explanation: string
  kind: StellarAnswerKind
}

/** Shared material: the English blocks, plus a described picture. */
export type StellarBlock = EBlock | { t: 'pic'; text: string; title?: string; images?: string[] }

export type StellarPart = { label: string; instructions: string; blocks: StellarBlock[]; questions: StellarQuestion[] }

export type StellarSheet = {
  id: string
  year: number
  level: string
  /** P5 and P6 come in Standard and Foundation. */
  stream: 'Std' | 'Fdn' | null
  /** Book letter (A–D), null for a one-book level. */
  book: string | null
  /** Where its pages live: /stellar/<year>/<bookId>/p<n>.webp */
  bookId: string
  kind: 'learning-sheet' | 'vocabulary' | 'song' | 'text' | 'handwriting' | 'other'
  unit: number | null
  unitTitle: string
  skill: string
  code: string
  title: string
  walt: string[]
  instructions: string
  blocks: StellarBlock[]
  parts: StellarPart[]
  pages: number[]
}

let cache: Promise<StellarSheet[]> | null = null
/** Every year's sheets, loaded once (a separate chunk). */
export function loadStellar(): Promise<StellarSheet[]> {
  cache ??= Promise.all([import('../data/stellar-2026.json'), import('../data/stellar-2027.json')]).then((ms) =>
    ms.flatMap((m) => m.default as unknown as StellarSheet[]),
  )
  return cache
}

export const STELLAR_YEARS = [2026, 2027] as const
export const STELLAR_LEVELS = ['P1', 'P2', 'P3', 'P4', 'P5', 'P6'] as const
/** Levels whose sheets come in two streams. */
export const hasStreams = (level: string) => level === 'P5' || level === 'P6'

export const stellarQuestions = (s: StellarSheet) => s.parts.flatMap((p) => p.questions)

/** "STELLAR 2027 · P5 (Std) Book A" */
export function stellarBook(s: StellarSheet): string {
  return `STELLAR ${s.year} · ${s.level}${s.stream ? ` (${s.stream})` : ''}${s.book ? ` Book ${s.book}` : ''}`
}

export const stellarPage = (s: StellarSheet, n: number) => `/stellar/${s.year}/${s.bookId}/p${n}.webp`

/** Is this UID a STELLAR one (S27-P4A-03-05)? */
export const isStellarUid = (uid: string) => /^S\d\d-P\d/i.test(uid)

export function stellarBlockHtml(b: StellarBlock): string[] {
  if (b.t === 'pic') {
    const label = `<b>${esc(b.title || 'Picture')}:</b> ${esc(b.text)}`
    if (!b.images?.length) return [`<div class="st-pic">${label}</div>`]
    // The pictures as printed, cropped from the sheet; the description stays as alt text and caption.
    const imgs = b.images.map((src) => `<img src="${esc(src)}" alt="${esc(b.text)}" loading="lazy">`).join('')
    return [`<figure class="st-pic st-pic-img"><div class="st-pic-row">${imgs}</div><figcaption>${label}</figcaption></figure>`]
  }
  // Plain underlines ([[word]] with no number) after the English inline marks.
  return blockHtml(b).map(underline)
}

/** A sheet as plain text for the generator to copy: its material, pictures (as their descriptions) and questions with answers. */
export function stellarSheetText(s: StellarSheet, focus?: string): string {
  const block = (b: StellarBlock) => (b.t === 'pic' ? `[PICTURE${b.title ? ` "${b.title}"` : ''}: ${b.text}]` : blockText(b))
  const lines = [`${s.title} (${s.skill})`, s.walt.length ? `Learning goals: ${s.walt.join('; ')}` : '', s.instructions ? `Instructions: ${s.instructions}` : '', ...s.blocks.map(block)]
  for (const p of s.parts) {
    lines.push(`${p.label}${p.instructions ? `: ${p.instructions}` : ''}`, ...p.blocks.map(block))
    for (const q of p.questions) {
      lines.push(`${q.uid === focus ? '>>> ' : ''}Q${q.number}: ${q.text}${q.options.length ? ` Options: ${q.options.map((o, i) => `(${i + 1}) ${o}`).join(' ')}` : ''} ANSWER: ${q.answer}`)
    }
  }
  return lines.filter(Boolean).join('\n')
}

/** [[word]] → underlined, for text the English renderer leaves alone. */
export const underline = (html: string) => html.replace(/\[\[([^[\]\n]+?)\]\]/g, '<u>$1</u>')

/** Everything about one sheet as plain text, for search. */
export function stellarHay(s: StellarSheet): string {
  const blocks = (bs: StellarBlock[]) => bs.map((b) => ('text' in b ? b.text : 'items' in b ? b.items.join(' ') : 'rows' in b ? b.rows.flat().join(' ') : '')).join(' ')
  return `${s.id} ${s.code} ${s.skill} ${s.title} ${s.unitTitle} ${s.walt.join(' ')} ${s.instructions} ${blocks(s.blocks)} ${s.parts
    .map((p) => `${p.instructions} ${blocks(p.blocks)} ${p.questions.map((q) => `${q.uid} ${q.text} ${q.options.join(' ')} ${q.answer}`).join(' ')}`)
    .join(' ')}`.toLowerCase()
}

/** Does the sheet have pictures or diagrams (needs drawings on to copy as printed)? */
export const stellarHasPictures = (s: StellarSheet) => [...s.blocks, ...s.parts.flatMap((p) => p.blocks)].some((b) => b.t === 'pic' || b.t === 'img')

/**
 * The sheets a level can model a worksheet section on: those with questions, of
 * one skill if given, the latest year's copy when a sheet is in both years.
 */
export function stellarModels(all: StellarSheet[], level: string, skill?: string): StellarSheet[] {
  const seen = new Map<string, StellarSheet>()
  for (const s of all) {
    if (s.level !== level || (skill && s.skill !== skill) || !s.parts.some((p) => p.questions.length)) continue
    const key = `${s.id.slice(4)}|${s.title}`
    const had = seen.get(key)
    if (!had || had.year < s.year) seen.set(key, s)
  }
  return [...seen.values()].sort((a, b) => a.id.slice(4).localeCompare(b.id.slice(4)) || b.year - a.year)
}

/** The kinds of sheet a level has (Grammar, Vocabulary, Reading Comprehension…), most common first. */
export function stellarSkills(all: StellarSheet[], level: string): string[] {
  const n = new Map<string, number>()
  for (const s of stellarModels(all, level)) if (s.skill) n.set(s.skill, (n.get(s.skill) ?? 0) + 1)
  return [...n.keys()].sort((a, b) => n.get(b)! - n.get(a)! || a.localeCompare(b))
}
