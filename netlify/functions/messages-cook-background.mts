import { requireSession } from './_shared/auth.js'
import { nowIso, readData } from './_shared/store.js'
import { studentBrief } from './_shared/remarks.js'
import { mutateMessages, writeMessage } from './_shared/messages.js'
import { callName } from '../../src/lib/greeting.js'

/**
 * Drafts a parent message, or rewrites it with a further prompt, in the
 * background. The wording it replaces goes into the message's versions first,
 * so any draft can be gone back to. The browser polls /api/messages.
 */
export default async (req: Request) => {
  const guard = await requireSession(req)
  if ('response' in guard) return
  const u = guard.session.username
  const body = (await req.json().catch(() => null)) as { id?: string; refine?: string } | null
  if (!body?.id) return
  const refine = typeof body.refine === 'string' ? body.refine.trim().slice(0, 2000) : ''
  const startedAt = nowIso()

  const m = await mutateMessages(u, (list) => {
    const x = list.find((y) => y.id === body.id)
    if (x) x.job = { status: 'running', startedAt }
    return x ? structuredClone(x) : null
  })
  if (!m) return

  try {
    const data = await readData(u)
    const student = data.students.find((s) => s.id === m.studentId)
    if (!student) throw new Error('That student is no longer in your records.')
    const history = data.contactLogs
      .filter((l) => l.studentId === student.id)
      .slice(0, 4)
      .map((l) => `- ${l.contactedAt}, ${l.method ?? 'contact'} with ${l.contactName}: ${[l.details, ...l.notes.map((n) => n.text)].filter(Boolean).join(' ').slice(0, 400)}`)
      .join('\n')
    const brief = `Refer to the pupil as ${callName(student)}.
${studentBrief(data, student)}`
    const text = await writeMessage(m, brief, history, refine || undefined)
    await mutateMessages(u, (list) => {
      const x = list.find((y) => y.id === m.id)
      if (!x) return
      if (x.text.trim()) x.versions = [{ text: x.text, at: x.updatedAt, prompt: refine || x.prompt || undefined }, ...x.versions].slice(0, 50)
      x.text = text
      delete x.job
      x.updatedAt = nowIso()
    })
  } catch (err) {
    const error = err instanceof Error ? err.message : 'Could not write the message.'
    await mutateMessages(u, (list) => {
      const x = list.find((y) => y.id === m.id)
      if (x) x.job = { status: 'error', error, startedAt }
    })
  }
}
