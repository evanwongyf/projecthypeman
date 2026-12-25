import type { Config } from '@netlify/functions'
import { cleanParas, cleanSheet, text, type Reflection } from '../../src/lib/keepsakes/model.js'
import { requireSession } from './_shared/auth.js'
import { isId, listReflections, readReflection, removeReflection, saveReflection } from './_shared/keepsakes.js'
import { newId, nowIso } from './_shared/store.js'

/**
 * Typewritten reflections.
 *   GET    /api/reflections        the library
 *   POST   /api/reflections        { title?, paras?, sheet? }
 *   GET    /api/reflections/:id
 *   PUT    /api/reflections/:id    { title, paras, sheet }
 *   DELETE /api/reflections/:id
 */
export default async (req: Request, context: { params: { id?: string } }) => {
  const guard = await requireSession(req)
  if ('response' in guard) return guard.response
  const u = guard.session.username
  const { id } = context.params
  const headers = { 'Cache-Control': 'no-store' }

  if (!id) {
    if (req.method === 'GET') return Response.json(await listReflections(u), { headers })
    if (req.method !== 'POST') return Response.json({ error: 'Not supported.' }, { status: 405 })
    const body = (await req.json().catch(() => ({}))) as Record<string, unknown>
    const now = nowIso()
    const r: Reflection = {
      id: newId(),
      title: text(body.title, 160).trim(),
      paras: cleanParas(body.paras),
      sheet: cleanSheet(body.sheet),
      createdAt: now,
      updatedAt: now,
    }
    await saveReflection(u, r)
    return Response.json(r, { status: 201 })
  }

  const r = isId(id) ? await readReflection(u, id) : null
  if (!r) return Response.json({ error: 'Reflection not found.' }, { status: 404 })
  if (req.method === 'GET') return Response.json(r, { headers })
  if (req.method === 'DELETE') {
    await removeReflection(u, id)
    return Response.json({ ok: true })
  }
  if (req.method === 'PUT') {
    const body = (await req.json().catch(() => null)) as Record<string, unknown> | null
    if (!body || !Array.isArray(body.paras)) return Response.json({ error: 'That reflection did not arrive whole, so it was not saved.' }, { status: 400 })
    const next: Reflection = { ...r, title: text(body.title, 160).trim(), paras: cleanParas(body.paras), sheet: cleanSheet(body.sheet), updatedAt: nowIso() }
    await saveReflection(u, next)
    return Response.json(next)
  }
  return Response.json({ error: 'Not supported.' }, { status: 405 })
}

export const config: Config = { path: ['/api/reflections', '/api/reflections/:id'] }
