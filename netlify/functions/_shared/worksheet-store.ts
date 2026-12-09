import { deleteKey, readJsonAt, writeJsonAt } from './store.js'

/** One worksheet project: the settings, the latest worksheet, the copilot chat and earlier versions. */
export type WorksheetProject = {
  id: string
  projectName: string
  title: string
  subtitle: string
  createdAt: string
  updatedAt: string
  status: 'pending' | 'running' | 'done' | 'error'
  /** What the running job is doing: writing from scratch or applying a copilot edit. */
  task?: 'generate' | 'edit'
  spec?: unknown
  worksheet?: unknown
  chat?: { role: 'user' | 'assistant'; text: string; at: string }[]
  versions?: { at: string; note: string; title: string; subtitle: string; worksheet: unknown }[]
  error?: string
  /** When the running job started and finished, for the timer on the page. */
  startedAt?: string
  finishedAt?: string
}
/** One line of the library: enough to search, filter and sort without opening every project. */
export type IndexEntry = {
  id: string
  projectName: string
  title: string
  subtitle?: string
  status: string
  updatedAt: string
  createdAt?: string
  level?: string
  subject?: string
  questions?: number
}

/** Every worksheet so far is maths; the field is there for the day it isn't. */
const SUBJECT = 'Maths'

function entryOf(p: WorksheetProject): IndexEntry {
  const spec = (p.spec ?? {}) as { level?: string; subject?: string }
  const ws = (p.worksheet ?? {}) as { parts?: { questions?: unknown[] }[] }
  const questions = ws.parts?.reduce((n, s) => n + (s.questions?.length ?? 0), 0)
  return {
    id: p.id,
    projectName: p.projectName,
    title: p.title,
    subtitle: p.subtitle,
    status: p.status,
    updatedAt: p.updatedAt,
    createdAt: p.createdAt,
    level: spec.level,
    subject: spec.subject ?? SUBJECT,
    questions: questions || undefined,
  }
}

const user = (u: string) => u.toLowerCase()
export const projectKey = (u: string, id: string) => ['worksheets', user(u), `${id}.json`]
const indexKey = (u: string) => ['worksheets', user(u), 'index.json']

export const validId = (id: unknown): id is string => typeof id === 'string' && /^[a-z0-9-]{8,64}$/i.test(id)

export async function readProject(u: string, id: string): Promise<WorksheetProject | null> {
  return readJsonAt<WorksheetProject | null>(projectKey(u, id), () => null)
}

/** Writes the project and keeps the index (the project list) in step. */
export async function saveProject(u: string, p: WorksheetProject): Promise<void> {
  await writeJsonAt(projectKey(u, p.id), p)
  const index = await readJsonAt<IndexEntry[]>(indexKey(u), () => [])
  const entry = entryOf(p)
  await writeJsonAt(indexKey(u), [entry, ...index.filter((e) => e.id !== p.id)].slice(0, 200))
}

export async function listProjects(u: string): Promise<IndexEntry[]> {
  const index = await readJsonAt<IndexEntry[]>(indexKey(u), () => [])
  // Entries written before the library had filters lack a level: fill them in once from the projects.
  const old = index.filter((e) => !e.subject)
  if (!old.length) return index
  const filled = new Map<string, IndexEntry>()
  await Promise.all(
    old.map(async (e) => {
      const p = await readProject(u, e.id).catch(() => null)
      filled.set(e.id, p ? entryOf(p) : { ...e, subject: SUBJECT })
    })
  )
  const next = index.map((e) => filled.get(e.id) ?? e)
  await writeJsonAt(indexKey(u), next).catch(() => {})
  return next
}

export async function removeProject(u: string, id: string): Promise<void> {
  await deleteKey(projectKey(u, id)).catch(() => {})
  const index = await readJsonAt<IndexEntry[]>(indexKey(u), () => [])
  await writeJsonAt(indexKey(u), index.filter((e) => e.id !== id))
}
