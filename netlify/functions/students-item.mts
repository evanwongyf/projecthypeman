import type { Config } from '@netlify/functions'
import { requireSession } from './_shared/auth.js'
import { search } from './_shared/onemap.js'
import { deletePhoto, mutate } from './_shared/store.js'
import { COMMUTE_MODES, type Address, type Commute, type CommuteLeg } from './_shared/types.js'
import { checkIndexNo } from './_shared/index-no.js'

/** At most this many ways each for arrival and dismissal, notes on each, and characters in a note. */
const MAX_LEGS = 6
const MAX_NOTES = 12
const NOTE_MAX = 120

/** One direction's ways, kept only where they make sense; null when it is not a list. */
function legsOf(raw: unknown): CommuteLeg[] | null {
  if (!Array.isArray(raw)) return null
  const legs: CommuteLeg[] = []
  for (const r of raw.slice(0, MAX_LEGS)) {
    if (!r || typeof r !== 'object') return null
    const { id, mode, days, notes } = r as Record<string, unknown>
    if (!COMMUTE_MODES.includes(mode as CommuteLeg['mode'])) return null
    const leg: CommuteLeg = {
      id: typeof id === 'string' && /^[\w-]{1,64}$/.test(id) ? id : crypto.randomUUID(),
      mode: mode as CommuteLeg['mode'],
      notes: Array.isArray(notes)
        ? notes
            .filter((n): n is string => typeof n === 'string')
            .map((n) => n.trim().slice(0, NOTE_MAX))
            .filter(Boolean)
            .slice(0, MAX_NOTES)
        : [],
    }
    const d = Array.isArray(days) ? [...new Set(days.filter((x): x is number => Number.isInteger(x) && x >= 0 && x <= 4))].sort() : []
    // Every weekday is the same as no days at all.
    if (d.length && d.length < 5) leg.days = d
    legs.push(leg)
  }
  return legs
}

export default async (req: Request, context: { params: { id: string } }) => {
  const guard = await requireSession(req)
  if ('response' in guard) return guard.response

  const { id } = context.params
  const username = guard.session.username

  if (req.method === 'DELETE') {
    const removed = await mutate(username, (data) => {
      const idx = data.students.findIndex((s) => s.id === id)
      if (idx === -1) return null
      const [student] = data.students.splice(idx, 1)
      // Drop the student from every homework's submission map.
      for (const hw of data.homework) {
        delete hw.submissions[id]
        delete hw.collectedAt[id]
      }
      // And from the points ledger.
      data.awards = data.awards.filter((a) => a.studentId !== id)
      // And out of every seating plan.
      for (const plan of data.seatingPlans) {
        for (const [seat, sid] of Object.entries(plan.seats)) {
          if (sid === id) delete plan.seats[seat]
        }
      }
      // And from every subject class they were in.
      for (const c of data.classes) if (c.memberIds) c.memberIds = c.memberIds.filter((sid) => sid !== id)
      // And their parent contact log.
      data.contactLogs = data.contactLogs.filter((l) => l.studentId !== id)
      // And off every duty roster and leadership role (the role stays, empty).
      for (const c of data.classes) {
        for (const d of c.duties ?? []) d.days = d.days.map((day) => day.filter((sid) => sid !== id))
        for (const r of c.roles ?? []) if (r.studentId === id) delete r.studentId
      }
      // And from anyone who recorded a relationship with them.
      for (const other of data.students) {
        other.relationships = other.relationships.filter((r) => r.otherStudentId !== id)
      }
      return student
    })
    if (!removed) return Response.json({ error: 'Student not found.' }, { status: 404 })
    if (removed.hasPhoto) await deletePhoto(username, id).catch(() => {})
    return Response.json({ ok: true })
  }

  const body = (await req.json()) as {
    fullName?: string
    preferredName?: string
    birthday?: string
    classId?: string | null
    /** null clears it. */
    indexNo?: number | null
    ccas?: string[]
    interests?: string[]
    characteristics?: string[]
    /** null clears it. */
    address?: { line1?: string; line2?: string; postal?: string } | null
    /** How they arrive and go home; null clears it. */
    commute?: { arrival?: unknown; dismissal?: unknown } | null
  }

  let commute: Commute | null | undefined
  if (body.commute === null) commute = null
  else if (body.commute !== undefined) {
    const arrival = legsOf(body.commute?.arrival ?? [])
    const dismissal = legsOf(body.commute?.dismissal ?? [])
    if (!arrival || !dismissal) return Response.json({ error: 'That way of getting to school or home could not be read.' }, { status: 400 })
    commute = arrival.length || dismissal.length ? { arrival, dismissal } : null
  }

  // An address is looked up before the write, so the slow call to OneMap
  // never holds the data blob open. A postal code OneMap cannot place is
  // still saved, just without a point on the map.
  let address: Address | null | undefined
  let geocodeError: string | undefined
  if (body.address === null) address = null
  else if (body.address) {
    const line1 = (body.address.line1 ?? '').trim().slice(0, 160)
    const line2 = (body.address.line2 ?? '').trim().slice(0, 160) || undefined
    const postal = (body.address.postal ?? '').replace(/\D/g, '')
    if (!line1 && !postal) address = null
    else {
      if (postal && postal.length !== 6) return Response.json({ error: 'A Singapore postal code has six digits.' }, { status: 400 })
      address = { line1, line2, postal }
      if (postal) {
        try {
          const hits = await search(postal)
          const hit = hits.find((h) => h.postal === postal) ?? hits[0]
          if (hit) Object.assign(address, { lat: hit.lat, lng: hit.lng, label: hit.address || hit.label })
          else geocodeError = `OneMap has no place for postal code ${postal}.`
        } catch (err) {
          geocodeError = err instanceof Error ? err.message : 'OneMap could not be reached.'
        }
      }
    }
  }

  /** Trimmed, de-duplicated, capped — these are chips, not prose. */
  const tags = (list: unknown): string[] =>
    Array.isArray(list)
      ? [...new Set(list.filter((t): t is string => typeof t === 'string').map((t) => t.trim()).filter(Boolean).map((t) => t.slice(0, 60)))].slice(0, 40)
      : []

  const result = await mutate(username, (data) => {
    const student = data.students.find((s) => s.id === id)
    if (!student) return { error: 'notfound' as const }

    if (body.fullName !== undefined) {
      const fullName = body.fullName.trim()
      if (!fullName) return { error: 'name' as const }
      student.fullName = fullName
    }
    if (body.preferredName !== undefined) student.preferredName = body.preferredName.trim() || undefined
    if (body.ccas !== undefined) student.ccas = tags(body.ccas)
    if (body.interests !== undefined) student.interests = tags(body.interests)
    if (body.characteristics !== undefined) student.characteristics = tags(body.characteristics)
    if (address === null) delete student.address
    else if (address) student.address = address
    if (commute === null) delete student.commute
    else if (commute) student.commute = commute
    if (body.birthday !== undefined) student.birthday = body.birthday.trim() || undefined
    if (body.classId !== undefined) {
      if (body.classId !== null && !data.classes.some((c) => c.id === body.classId)) return { error: 'class' as const }
      // Moving class clears the student from the old class's homework and
      // leaves their old points behind with it.
      if (body.classId !== student.classId) {
        for (const hw of data.homework) {
          if (hw.classId === student.classId) {
            delete hw.submissions[id]
            delete hw.collectedAt[id]
          }
        }
        data.awards = data.awards.filter((a) => !(a.studentId === id && a.classId === student.classId))
        for (const plan of data.seatingPlans) {
          if (plan.classId !== student.classId) continue
          for (const [seat, sid] of Object.entries(plan.seats)) {
            if (sid === id) delete plan.seats[seat]
          }
        }
      }
      // A new class has its own register: the old number goes unless a new one is given.
      if (body.classId !== student.classId && body.indexNo === undefined) delete student.indexNo
      student.classId = body.classId
    }
    if (body.indexNo !== undefined) {
      const clash = checkIndexNo(data.students, student.classId, body.indexNo ?? undefined, id)
      if (clash) return { error: 'index' as const, message: clash }
      if (body.indexNo == null || !student.classId) delete student.indexNo
      else student.indexNo = body.indexNo
    }
    return { student }
  })

  if ('error' in result) {
    if (result.error === 'notfound') return Response.json({ error: 'Student not found.' }, { status: 404 })
    if (result.error === 'class') return Response.json({ error: 'Class not found.' }, { status: 404 })
    if (result.error === 'index') return Response.json({ error: result.message }, { status: 409 })
    return Response.json({ error: 'A full name is required.' }, { status: 400 })
  }
  return Response.json(geocodeError ? { ...result.student, geocodeError } : result.student)
}

export const config: Config = { path: '/api/students/:id', method: ['PATCH', 'DELETE'] }
