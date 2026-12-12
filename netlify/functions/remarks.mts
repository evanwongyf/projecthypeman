import type { Config } from '@netlify/functions'
import { requireSession } from './_shared/auth.js'
import { newId, nowIso, readData } from './_shared/store.js'
import { clip, mutateRemarks, readRemarks } from './_shared/remarks.js'
import type { Remark } from './_shared/types.js'

/** The teacher's report-book remarks: read them all, or start a blank draft to write by hand. */
export default async (req: Request) => {
  const guard = await requireSession(req)
  if ('response' in guard) return guard.response
  const u = guard.session.username

  if (req.method === 'GET') return Response.json(await readRemarks(u), { headers: { 'Cache-Control': 'no-store' } })

  const body = (await req.json().catch(() => ({}))) as { studentId?: string; text?: string }
  const data = await readData(u)
  if (!data.students.some((s) => s.id === body.studentId)) return Response.json({ error: 'Student not found.' }, { status: 404 })
  const remark: Remark = { id: newId(), studentId: body.studentId!, text: clip(body.text, 3000), status: 'draft', createdAt: nowIso(), updatedAt: nowIso() }
  await mutateRemarks(u, (s) => void s.remarks.unshift(remark))
  return Response.json(remark, { status: 201 })
}

export const config: Config = { path: '/api/remarks', method: ['GET', 'POST'] }
