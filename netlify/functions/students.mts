import type { Config } from '@netlify/functions'
import { requireSession } from './_shared/auth.js'
import { mutate, newId, nowIso } from './_shared/store.js'
import type { Student } from './_shared/types.js'
import { checkIndexNo } from './_shared/index-no.js'

export default async (req: Request) => {
  const guard = await requireSession(req)
  if ('response' in guard) return guard.response

  const body = (await req.json()) as {
    fullName?: string
    preferredName?: string
    birthday?: string
    classId?: string | null
    indexNo?: number | null
  }

  // Full name is the only mandatory field.
  const fullName = body.fullName?.trim()
  if (!fullName) return Response.json({ error: 'A full name is required.' }, { status: 400 })

  const student: Student = {
    id: newId(),
    fullName,
    preferredName: body.preferredName?.trim() || undefined,
    birthday: body.birthday?.trim() || undefined,
    classId: body.classId ?? null,
    indexNo: body.classId && body.indexNo != null ? body.indexNo : undefined,
    ccas: [],
    interests: [],
    characteristics: [],
    guardians: [],
    relationships: [],
    notes: [],
    incidents: [],
    routes: [],
    createdAt: nowIso(),
  }

  const result = await mutate(guard.session.username, (data) => {
    if (student.classId && !data.classes.some((c) => c.id === student.classId)) return 'Class not found.'
    const clash = checkIndexNo(data.students, student.classId, student.indexNo, student.id)
    if (clash) return clash
    data.students.push(student)
    return null
  })

  if (result) return Response.json({ error: result }, { status: result === 'Class not found.' ? 404 : 409 })
  return Response.json(student, { status: 201 })
}

export const config: Config = { path: '/api/students', method: 'POST' }
