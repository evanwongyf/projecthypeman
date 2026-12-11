import type { Config } from '@netlify/functions'
import { requireSession } from './_shared/auth.js'
import { newId, nowIso, readData } from './_shared/store.js'
import { mutateMessages, readMessages } from './_shared/messages.js'
import { MESSAGE_LENGTHS, MESSAGE_TONES, MESSAGE_TOPICS, type ParentMessage } from './_shared/types.js'
import { greetingFor } from '../../src/lib/greeting.js'

const text = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '')
const oneOf = (list: readonly string[], v: unknown, fallback: string) => (typeof v === 'string' && list.includes(v) ? v : fallback)

/** Parent messages: read them all, or start one from the Message Wizard (the drafting runs in the background). */
export default async (req: Request) => {
  const guard = await requireSession(req)
  if ('response' in guard) return guard.response
  const u = guard.session.username
  if (req.method === 'GET') return Response.json({ messages: await readMessages(u) }, { headers: { 'Cache-Control': 'no-store' } })

  const body = (await req.json().catch(() => ({}))) as Record<string, unknown>
  const data = await readData(u)
  const student = data.students.find((s) => s.id === body.studentId)
  if (!student) return Response.json({ error: 'Pick a student.' }, { status: 400 })
  const g = student.guardians.find((x) => x.id === body.guardianId)
  const contactName = g?.name ?? text(body.contactName, 120)
  const relation = g ? g.relation : text(body.relation, 60) || undefined
  if (!contactName && !relation) return Response.json({ error: 'Pick who the message is for.' }, { status: 400 })

  const m: ParentMessage = {
    id: newId(),
    studentId: student.id,
    guardianId: g?.id,
    contactName: contactName || relation || 'Parent',
    relation,
    greeting: greetingFor(student, { name: contactName, relation }),
    topic: oneOf(MESSAGE_TOPICS, body.topic, 'General update'),
    tone: oneOf(MESSAGE_TONES, body.tone, 'Friendly'),
    length: oneOf(MESSAGE_LENGTHS, body.length, 'Medium'),
    prompt: text(body.prompt, 2000),
    signOff: text(body.signOff, 80) || undefined,
    text: text(body.text, 6000),
    status: 'draft',
    versions: [],
    createdAt: nowIso(),
    updatedAt: nowIso(),
  }
  await mutateMessages(u, (list) => void list.unshift(m))
  return Response.json(m, { status: 201 })
}

export const config: Config = { path: '/api/messages', method: ['GET', 'POST'] }
