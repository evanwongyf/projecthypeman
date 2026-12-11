import type { Config } from '@netlify/functions'
import { requireSession } from './_shared/auth.js'
import { mutate } from './_shared/store.js'
import { applyContact, type ContactBody } from './_shared/contact-log.js'

/** Edit a contact log entry (its notes and follow-up included), or delete it. */
export default async (req: Request, context: { params: { id: string } }) => {
  const guard = await requireSession(req)
  if ('response' in guard) return guard.response
  const { id } = context.params

  if (req.method === 'DELETE') {
    const ok = await mutate(guard.session.username, (data) => {
      const n = data.contactLogs.length
      data.contactLogs = data.contactLogs.filter((l) => l.id !== id)
      return data.contactLogs.length < n
    })
    return ok ? Response.json({ ok: true }) : Response.json({ error: 'Entry not found.' }, { status: 404 })
  }

  const body = (await req.json().catch(() => ({}))) as ContactBody
  const out = await mutate(guard.session.username, (data) => {
    const i = data.contactLogs.findIndex((l) => l.id === id)
    if (i === -1) return { error: 'Entry not found.', status: 404 }
    // Changes go onto a copy, so a rejected edit leaves the entry as it was.
    const log = structuredClone(data.contactLogs[i])
    const error = applyContact(data, log, body)
    if (error) return { error, status: 400 }
    data.contactLogs[i] = log
    return { log }
  })
  if ('error' in out) return Response.json({ error: out.error }, { status: out.status })
  return Response.json(out.log)
}

export const config: Config = { path: '/api/contact-logs/:id', method: ['PATCH', 'DELETE'] }
