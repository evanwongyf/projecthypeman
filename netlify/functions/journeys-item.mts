import type { Config } from '@netlify/functions'
import { requireSession } from './_shared/auth.js'
import { mutate } from './_shared/store.js'

/** Take one journey out of a student's log. */
export default async (req: Request, context: { params: { studentId: string; routeId: string } }) => {
  const guard = await requireSession(req)
  if ('response' in guard) return guard.response
  const { studentId, routeId } = context.params

  const ok = await mutate(guard.session.username, (data) => {
    const s = data.students.find((x) => x.id === studentId)
    if (!s) return false
    const before = s.routes.length
    s.routes = s.routes.filter((r) => r.id !== routeId)
    return s.routes.length !== before
  })
  if (!ok) return Response.json({ error: 'Journey not found.' }, { status: 404 })
  return Response.json({ ok: true })
}

export const config: Config = { path: '/api/journeys/:studentId/:routeId', method: 'DELETE' }
