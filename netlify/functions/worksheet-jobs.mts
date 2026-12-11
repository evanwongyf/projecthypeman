import type { Config } from '@netlify/functions'
import { requireSession } from './_shared/auth.js'
import { readProject, removeProject, saveProject, validId } from './_shared/worksheet-store.js'

/** One worksheet project: read it, rename it, change its header, restore an earlier version, or delete it. */
export default async (req: Request, context: { params: { id: string } }) => {
  const guard = await requireSession(req)
  if ('response' in guard) return guard.response
  const u = guard.session.username
  const { id } = context.params
  if (!validId(id)) return Response.json({ error: 'Bad id.' }, { status: 400 })

  if (req.method === 'DELETE') {
    await removeProject(u, id)
    return Response.json({ ok: true })
  }

  const p = await readProject(u, id)
  if (req.method === 'GET') return Response.json(p ?? { id, status: 'pending' }, { headers: { 'Cache-Control': 'no-store' } })
  if (!p) return Response.json({ error: 'Not found.' }, { status: 404 })

  const body = (await req.json().catch(() => ({}))) as { projectName?: string; title?: string; subtitle?: string; restore?: number; display?: { marks?: unknown; font?: unknown } }
  const next = { ...p, updatedAt: new Date().toISOString() }
  if (typeof body.projectName === 'string' && body.projectName.trim()) next.projectName = body.projectName.trim().slice(0, 120)
  if (typeof body.title === 'string') next.title = body.title.trim().slice(0, 120)
  if (typeof body.subtitle === 'string') next.subtitle = body.subtitle.trim().slice(0, 160)
  // Print options only change how the worksheet is drawn, so they are kept on the spec.
  if (body.display && typeof body.display === 'object') {
    const spec = { ...((p.spec ?? {}) as Record<string, unknown>) }
    if (typeof body.display.marks === 'boolean') spec.marks = body.display.marks
    if (body.display.font === 'pixel' || body.display.font === 'arial' || body.display.font === 'calibri') spec.font = body.display.font
    next.spec = spec
  }
  if (typeof body.restore === 'number' && p.versions?.[body.restore]) {
    const v = p.versions[body.restore]
    next.worksheet = v.worksheet
    next.title = v.title
    next.subtitle = v.subtitle
    // The version being left goes into the history too, so a restore can itself be undone.
    next.versions = [{ at: next.updatedAt, note: `before restoring an earlier version`, title: p.title, subtitle: p.subtitle, worksheet: p.worksheet }, ...p.versions].slice(0, 40)
    next.chat = [...(p.chat ?? []), { role: 'assistant', text: `Restored the version from before “${v.note}”. The version you left is saved in History.`, at: next.updatedAt }]
  }
  await saveProject(u, next)
  return Response.json(next)
}

export const config: Config = { path: '/api/worksheets/:id', method: ['GET', 'PATCH', 'DELETE'] }
