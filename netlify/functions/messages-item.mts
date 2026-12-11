import type { Config } from '@netlify/functions'
import { requireSession } from './_shared/auth.js'
import { nowIso } from './_shared/store.js'
import { mutateMessages } from './_shared/messages.js'
import { MESSAGE_LENGTHS, MESSAGE_TONES, MESSAGE_TOPICS } from './_shared/types.js'

/**
 * One parent message: edit the wording or settings, mark it sent or back to
 * draft, go back to any earlier version (the current one is kept), dismiss a
 * failed draft, or delete it.
 */
export default async (req: Request, context: { params: { id: string } }) => {
  const guard = await requireSession(req)
  if ('response' in guard) return guard.response
  const u = guard.session.username
  const { id } = context.params

  if (req.method === 'DELETE') {
    const ok = await mutateMessages(u, (list) => {
      const i = list.findIndex((m) => m.id === id)
      if (i >= 0) list.splice(i, 1)
      return i >= 0
    })
    return ok ? Response.json({ ok: true }) : Response.json({ error: 'Message not found.' }, { status: 404 })
  }

  const body = (await req.json().catch(() => ({}))) as {
    text?: string
    status?: string
    restore?: number
    tone?: string
    length?: string
    topic?: string
    signOff?: string
    dismissError?: boolean
  }
  const out = await mutateMessages(u, (list) => {
    const m = list.find((x) => x.id === id)
    if (!m) return null
    if (typeof body.text === 'string' && body.text.trim() !== m.text) m.text = body.text.trim().slice(0, 6000)
    if (typeof body.restore === 'number' && m.versions[body.restore]) {
      const pick = m.versions[body.restore]
      m.versions = [{ text: m.text, at: m.updatedAt, prompt: 'Before going back to an earlier version' }, ...m.versions].slice(0, 50)
      m.text = pick.text
    }
    if (body.tone && (MESSAGE_TONES as readonly string[]).includes(body.tone)) m.tone = body.tone
    if (body.length && (MESSAGE_LENGTHS as readonly string[]).includes(body.length)) m.length = body.length
    if (body.topic && (MESSAGE_TOPICS as readonly string[]).includes(body.topic)) m.topic = body.topic
    if (typeof body.signOff === 'string') m.signOff = body.signOff.trim().slice(0, 80) || undefined
    if (body.status === 'sent') {
      m.status = 'sent'
      m.sentAt = nowIso()
    } else if (body.status === 'draft') {
      m.status = 'draft'
      delete m.sentAt
    }
    if (body.dismissError && m.job?.status === 'error') delete m.job
    m.updatedAt = nowIso()
    return m
  })
  return out ? Response.json(out) : Response.json({ error: 'Message not found.' }, { status: 404 })
}

export const config: Config = { path: '/api/messages/:id', method: ['PATCH', 'DELETE'] }
