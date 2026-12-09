import type { Config } from '@netlify/functions'
import { requireSession } from './_shared/auth.js'
import { MAX_INDEX } from './_shared/index-no.js'
import { mutate } from './_shared/store.js'

/**
 * Saves a whole class register at once, from the drag-to-arrange editor:
 * { numbers: { studentId: 1..42 | null } } for students in the class.
 * Checked as a whole, so swapping two students never trips over itself.
 */
export default async (req: Request, context: { params: { id: string } }) => {
  const guard = await requireSession(req)
  if ('response' in guard) return guard.response
  const { id } = context.params

  const body = (await req.json().catch(() => ({}))) as { numbers?: Record<string, number | null> }
  const numbers = body.numbers && typeof body.numbers === 'object' ? body.numbers : null
  if (!numbers) return Response.json({ error: 'Send the index numbers.' }, { status: 400 })

  const result = await mutate(guard.session.username, (data) => {
    const cls = data.classes.find((c) => c.id === id)
    if (!cls) return { status: 404, error: 'Class not found.' }
    // Index numbers belong to a student's home class; a subject class shows those.
    if (cls.memberIds) return { status: 400, error: "Index numbers are set in each student's home class." }
    const roster = data.students.filter((s) => s.classId === id)
    const next = new Map<string, number | undefined>()
    for (const s of roster) next.set(s.id, Object.hasOwn(numbers, s.id) ? (numbers[s.id] ?? undefined) : s.indexNo)
    const seen = new Set<number>()
    for (const n of next.values()) {
      if (n === undefined) continue
      if (!Number.isInteger(n) || n < 1 || n > MAX_INDEX) return { status: 400, error: `Index numbers run from 1 to ${MAX_INDEX}.` }
      if (seen.has(n)) return { status: 409, error: `Two students have index number ${n}.` }
      seen.add(n)
    }
    for (const s of roster) {
      const n = next.get(s.id)
      if (n === undefined) delete s.indexNo
      else s.indexNo = n
    }
    return null
  })

  if (result) return Response.json({ error: result.error }, { status: result.status })
  return Response.json({ ok: true })
}

export const config: Config = { path: '/api/classes/:id/index-numbers', method: 'PUT' }
