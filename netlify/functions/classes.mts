import type { Config } from '@netlify/functions'
import { requireSession } from './_shared/auth.js'
import { mutate, newId, nowIso } from './_shared/store.js'
import type { ClassRoom } from './_shared/types.js'

export default async (req: Request) => {
  const guard = await requireSession(req)
  if ('response' in guard) return guard.response

  const body = (await req.json()) as { name?: string; school?: string; subject?: string; baseClassId?: string; memberIds?: string[] }
  const name = body.name?.trim()
  if (!name) return Response.json({ error: 'A class name is required.' }, { status: 400 })

  const cls: ClassRoom = {
    id: newId(),
    name,
    school: body.school?.trim() ?? '',
    subject: body.subject?.trim() ?? '',
    createdAt: nowIso(),
  }

  const error = await mutate(guard.session.username, (data) => {
    // Same class, new subject: a roster of its own, starting from the base class's.
    if (body.baseClassId !== undefined || body.memberIds !== undefined) {
      if (body.baseClassId && !data.classes.some((c) => c.id === body.baseClassId)) return 'The base class no longer exists.'
      if (!cls.subject) return 'Give the subject this class is for.'
      const known = new Set(data.students.map((s) => s.id))
      cls.baseClassId = body.baseClassId || undefined
      cls.memberIds = [...new Set((body.memberIds ?? []).filter((id) => known.has(id)))]
    }
    data.classes.push(cls)
    return null
  })
  if (error) return Response.json({ error }, { status: 400 })
  return Response.json(cls, { status: 201 })
}

export const config: Config = { path: '/api/classes', method: 'POST' }
