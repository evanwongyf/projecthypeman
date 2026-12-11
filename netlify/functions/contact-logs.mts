import type { Config } from '@netlify/functions'
import { requireSession } from './_shared/auth.js'
import { mutate, newId, nowIso } from './_shared/store.js'
import { applyContact, type ContactBody } from './_shared/contact-log.js'
import type { ContactLog } from './_shared/types.js'

/** Log a contact with a student's family. */
export default async (req: Request) => {
  const guard = await requireSession(req)
  if ('response' in guard) return guard.response
  const body = (await req.json().catch(() => ({}))) as ContactBody
  const out = await mutate(guard.session.username, (data) => {
    const log: ContactLog = { id: newId(), studentId: '', contactName: '', contactedAt: nowIso().slice(0, 10), details: '', notes: [], createdAt: nowIso(), updatedAt: nowIso() }
    const error = applyContact(data, log, { ...body, studentId: body.studentId ?? '' })
    if (error) return { error }
    data.contactLogs.unshift(log)
    return { log }
  })
  if ('error' in out) return Response.json({ error: out.error }, { status: 400 })
  return Response.json(out.log, { status: 201 })
}

export const config: Config = { path: '/api/contact-logs', method: 'POST' }
