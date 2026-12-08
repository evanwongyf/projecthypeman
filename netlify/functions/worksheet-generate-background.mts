import { requireSession } from './_shared/auth.js'
import { readProject, saveProject, validId, type WorksheetProject } from './_shared/worksheet-store.js'
import { SpecSchema, generateWorksheet } from './_shared/worksheet-ai.js'

/**
 * Background function (the "-background" name): writing a worksheet with its
 * answer key takes longer than a normal function may run. The page posts here,
 * gets 202 straight away, and polls /api/worksheets/:id for the result.
 */
export default async (req: Request) => {
  const guard = await requireSession(req)
  if ('response' in guard) return
  const u = guard.session.username
  const body = (await req.json().catch(() => null)) as { id?: string; projectName?: string; title?: string; subtitle?: string; spec?: unknown } | null
  if (!body || !validId(body.id)) return
  const now = new Date().toISOString()
  const title = (body.title ?? '').trim() || 'Worksheet'
  const p: WorksheetProject = {
    id: body.id,
    projectName: (body.projectName ?? '').trim() || title,
    title,
    subtitle: (body.subtitle ?? '').trim(),
    createdAt: now,
    updatedAt: now,
    status: 'running',
    task: 'generate',
    chat: [],
    versions: [],
  }
  const spec = SpecSchema.safeParse(body.spec)
  if (!spec.success) return saveProject(u, { ...p, status: 'error', error: 'The worksheet settings were not valid.' })
  p.spec = spec.data
  await saveProject(u, p)
  try {
    const worksheet = await generateWorksheet(spec.data)
    const latest = (await readProject(u, p.id)) ?? p
    await saveProject(u, { ...latest, status: 'done', task: undefined, worksheet, updatedAt: new Date().toISOString() })
  } catch (err) {
    const latest = (await readProject(u, p.id)) ?? p
    await saveProject(u, { ...latest, status: 'error', task: undefined, error: err instanceof Error ? err.message : 'Could not write the worksheet.' })
  }
}
