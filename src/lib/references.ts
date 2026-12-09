import { CHAPTERS } from './worksheet'

/** References: uploaded pages, and every question Claude found on them (mirrors netlify/functions/_shared/references.ts). */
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
  uid: string
  uploadId: string
  page: number
  number: string
  text: string
  options: string[]
  answer: string
  marks: number | null
  topic: string
  qtype: string
  hasDiagram: boolean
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

export const REF_LEVELS = ['P1', 'P2', 'P3', 'P4', 'P5', 'P6'] as const
export const REF_SUBJECTS = ['Maths', 'English', 'Social Studies'] as const
export const MAX_PAGES = 12

async function call<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, { credentials: 'same-origin', cache: 'no-store', ...init })
  const data = (await res.json().catch(() => ({}))) as T & { error?: string }
  if (!res.ok) throw new Error(data.error ?? `Request failed (${res.status}).`)
  return data
}
const json = (method: string, body: unknown): RequestInit => ({ method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })

export const refs = {
  list: () => call<RefIndex>('/api/references'),
  start: (body: { source: string; level: string; subject: string; pages: number }) => call<RefUpload>('/api/references', json('POST', body)),
  putPage: (id: string, n: number, blob: Blob) => call<{ ok: true }>(`/api/references/${id}/pages/${n}`, { method: 'PUT', headers: { 'Content-Type': blob.type || 'image/jpeg' }, body: blob }),
  analyse: async (id: string) => {
    const res = await fetch('/.netlify/functions/references-analyse-background', { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id }) })
    if (!res.ok && res.status !== 202) throw new Error('Could not start reading the pages.')
  },
  updateUpload: (id: string, body: { source?: string; level?: string; subject?: string }) => call<RefUpload>(`/api/references/${id}`, json('PATCH', body)),
  deleteUpload: (id: string) => call<{ ok: true }>(`/api/references/${id}`, { method: 'DELETE' }),
  updateQuestion: (uid: string, body: { topic?: string; qtype?: string; text?: string; answer?: string }) => call<RefQuestion>(`/api/references/questions/${uid}`, json('PATCH', body)),
  deleteQuestion: (uid: string) => call<{ ok: true }>(`/api/references/questions/${uid}`, { method: 'DELETE' }),
  pageUrl: (id: string, n: number) => `/api/references/${id}/pages/${n}`,
}

export const normUid = (s: string) => s.trim().toUpperCase().replace(/\s+/g, '')

/** Where a topic sits in the syllabus, so the bank reads in chapter order; unknown topics go last, by name. */
export function topicRank(level: string, subject: string, topic: string): number {
  if (!/math/i.test(subject)) return 999
  const list = (CHAPTERS as Record<string, string[]>)[level]
  const i = list ? list.indexOf(topic) : -1
  return i === -1 ? 999 : i
}

/** Bank order: subject, level, topic (syllabus order), question type, source, then question number. */
export function compareRefs(a: RefQuestion, b: RefQuestion): number {
  return (
    a.subject.localeCompare(b.subject) ||
    a.level.localeCompare(b.level, undefined, { numeric: true }) ||
    topicRank(a.level, a.subject, a.topic) - topicRank(b.level, b.subject, b.topic) ||
    a.topic.localeCompare(b.topic) ||
    a.qtype.localeCompare(b.qtype) ||
    a.source.localeCompare(b.source) ||
    a.page - b.page ||
    a.number.localeCompare(b.number, undefined, { numeric: true })
  )
}
