import type { EBlock } from './english.js'

/**
 * The TSS English assessment books (P1 to P6): every practice and exam
 * section with its passage, word box or picture, and each question with its
 * answer and the book's explanation. Built by scripts/tss (src/data/tss-archive.json).
 */
export type TssQuestion = {
  uid: string
  number: string
  /** For a blank inside the passage, the sentence that holds it. */
  text: string
  options: string[]
  marks: number | null
  answer: string
  explanation: string
  imgs?: { src: string; w: number; h: number; alt?: string }[]
  /** The question is a numbered blank or underlined word in the section's passage. */
  inPassage?: boolean
}

export type TssSection = {
  id: string
  level: string
  chapterNo: number
  chapter: string
  source: 'practice' | 'exam'
  paper?: string | null
  title: string
  instructions: string
  blocks: EBlock[]
  questions: TssQuestion[]
  pages: number[]
}

let cache: Promise<TssSection[]> | null = null
/** The whole bank, loaded once (a separate chunk, so pages that never open it don't pay for it). */
export function loadTss(): Promise<TssSection[]> {
  cache ??= import('../data/tss-archive.json').then((m) => m.default as unknown as TssSection[])
  return cache
}

export const TSS_LEVELS = ['P1', 'P2', 'P3', 'P4', 'P5', 'P6'] as const

/** Chapters of one level's book, in book order, with the examination last. */
export function tssChapters(all: TssSection[], level: string): string[] {
  const seen = new Map<string, number>()
  for (const s of all) if (s.level === level && !seen.has(s.chapter)) seen.set(s.chapter, s.source === 'exam' ? 99 : s.chapterNo)
  return [...seen.entries()].sort((a, b) => a[1] - b[1]).map(([c]) => c)
}

/** "TSS P6 · Grammar Cloze · Section B" style source line. */
export const tssSource = (s: TssSection) => `TSS ${s.level} · ${s.source === 'exam' ? s.paper ?? 'Examination' : s.chapter}`

/** Is this UID a TSS one (T6-03-07)? */
export const isTssUid = (uid: string) => /^T[1-6]-/.test(uid)

/** Everything the generator needs to copy one section: its material and questions as plain text. */
export function tssSectionText(s: TssSection, focus?: string): string {
  const blocks = s.blocks
    .map((b) => (b.t === 'p' ? b.text : b.t === 'box' ? `[WORD BOX] ${b.items.join('  ')}` : b.t === 'img' ? `[PICTURE${b.alt ? `, its text: ${b.alt.replace(/\n/g, ' / ')}` : ''}]` : b.t === 'table' ? b.rows.map((r) => r.join(' | ')).join('\n') : b.text))
    .join('\n')
  const qs = s.questions
    .map((q) => `${q.uid === focus ? '>>> ' : ''}Q${q.number}${q.marks ? ` [${q.marks}]` : ''}: ${q.inPassage ? '(blank in the passage) ' : ''}${q.text}${q.options.length ? ` Options: ${q.options.map((o, i) => `(${i + 1}) ${o}`).join(' ')}` : ''} ANSWER: ${q.answer}${q.explanation ? ` (${q.explanation.split('\n')[0]})` : ''}`)
    .join('\n')
  return `${s.title}\nInstructions: ${s.instructions}\n${blocks}\n${qs}`
}
