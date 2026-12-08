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
}
export type IndexEntry = { id: string; projectName: string; title: string; status: string; updatedAt: string }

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
  const entry: IndexEntry = { id: p.id, projectName: p.projectName, title: p.title, status: p.status, updatedAt: p.updatedAt }
  await writeJsonAt(indexKey(u), [entry, ...index.filter((e) => e.id !== p.id)].slice(0, 200))
}

export async function listProjects(u: string): Promise<IndexEntry[]> {
  return readJsonAt<IndexEntry[]>(indexKey(u), () => [])
}

export async function removeProject(u: string, id: string): Promise<void> {
  await deleteKey(projectKey(u, id)).catch(() => {})
  const index = await readJsonAt<IndexEntry[]>(indexKey(u), () => [])
  await writeJsonAt(indexKey(u), index.filter((e) => e.id !== id))
}
