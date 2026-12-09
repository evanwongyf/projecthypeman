import { deleteKey, readJsonAt, writeJsonAt } from './store.js'

/**
 * References: pages of worksheets and documents the teacher uploads. Claude
 * reads each page, pulls out every question and files it under a topic and a
 * question type; every question gets a UID the worksheet generator can anchor
 * a new question to.
 */
export type RefUpload = {
  id: string
  source: string
  level: string
  subject: string
  pages: number
  status: 'uploading' | 'running' | 'done' | 'error'
  error?: string
  createdAt: string
  startedAt?: string
  finishedAt?: string
}
export type RefQuestion = {
  /** Short and unique, e.g. P6M-7KQ2MX: level, subject initial, then six letters and digits. */
  uid: string
  uploadId: string
  /** 0-based page of the upload the question is on. */
  page: number
  /** As printed: "3", "12(a)". */
  number: string
  text: string
  options: string[]
  answer: string
  marks: number | null
  topic: string
  qtype: string
  hasDiagram: boolean
  /** What the figure shows, in words, when there is one. */
  figure: string
  /** The figure as diagram kit code (JSON), drawn on the card and used as the base for anchored questions; '' when none or not drawable. */
  diagram?: string
  diagramSize?: 'none' | 'small' | 'medium' | 'large'
  source: string
  level: string
  subject: string
  createdAt: string
}
export type RefIndex = { uploads: RefUpload[]; questions: RefQuestion[] }

const user = (u: string) => u.toLowerCase()
const indexKey = (u: string) => ['refs', user(u), 'index.json']
export const pageKey = (u: string, uploadId: string, page: number) => ['refs', user(u), 'pages', uploadId, String(page)]

export const readRefs = (u: string) => readJsonAt<RefIndex>(indexKey(u), () => ({ uploads: [], questions: [] }))
export const writeRefs = (u: string, r: RefIndex) => writeJsonAt(indexKey(u), r)

export async function dropPages(u: string, up: RefUpload) {
  await Promise.all(Array.from({ length: up.pages }, (_, i) => deleteKey(pageKey(u, up.id, i)).catch(() => {})))
}

const ALPHABET = '23456789ABCDEFGHJKMNPQRSTUVWXYZ' // no 0/O, 1/I/L: easy to read aloud and type

/** A new UID not already in use. */
export function newUid(level: string, subject: string, taken: Set<string>): string {
  const lv = level.replace(/[^A-Za-z0-9]/g, '').toUpperCase().slice(0, 3) || 'X'
  const sj = (subject.trim()[0] ?? 'X').toUpperCase()
  for (;;) {
    let tail = ''
    const bytes = crypto.getRandomValues(new Uint8Array(6))
    for (const b of bytes) tail += ALPHABET[b % ALPHABET.length]
    const uid = `${lv}${sj}-${tail}`
    if (!taken.has(uid)) return taken.add(uid), uid
  }
}

/** UIDs as typed: upper case, no spaces. */
export const normUid = (s: unknown) => (typeof s === 'string' ? s.trim().toUpperCase().replace(/\s+/g, '') : '')
