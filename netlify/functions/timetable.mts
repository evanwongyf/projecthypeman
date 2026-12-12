import type { Config } from '@netlify/functions'
import { requireSession } from './_shared/auth.js'
import { mutate, newId } from './_shared/store.js'
import { ACTIVITY_TYPES, type TimetableEntry } from './_shared/types.js'

const clip = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '')
const step = (v: unknown) => Math.round(Number(v) / 15) * 15

/** Replaces the teacher's weekly timetable: blocks Monday to Friday in 15-minute steps. */
export default async (req: Request) => {
  const guard = await requireSession(req)
  if ('response' in guard) return guard.response
  const body = (await req.json().catch(() => null)) as { entries?: unknown[] } | null
  if (!Array.isArray(body?.entries)) return Response.json({ error: 'entries is required.' }, { status: 400 })

  const saved = await mutate(guard.session.username, (data) => {
    const classIds = new Set(data.classes.map((c) => c.id))
    const out: TimetableEntry[] = []
    for (const raw of body.entries!.slice(0, 600)) {
      const e = raw as Partial<TimetableEntry>
      const day = Math.round(Number(e.day))
      const start = step(e.start)
      const end = step(e.end)
      const type = (ACTIVITY_TYPES as readonly string[]).includes(e.type ?? '') ? e.type! : null
      if (!type || !(day >= 0 && day <= 4) || !(start >= 0 && end <= 24 * 60 && end > start)) continue
      const entry: TimetableEntry = { id: clip(e.id, 40) || newId(), day, start, end, type }
      if (type === 'Class') {
        if (!e.classId || !classIds.has(e.classId)) continue
        entry.classId = e.classId
      } else {
        entry.name = clip(e.name, 80)
        if (type === 'Other') entry.otherType = clip(e.otherType, 40)
        if (type === 'Remedial' && e.classId && classIds.has(e.classId)) entry.classId = e.classId
        if ((type === 'Recess' || type === 'Lunch') && e.duty === true) entry.duty = true
      }
      out.push(entry)
    }
    data.timetable = out
    return out
  })
  return Response.json({ timetable: saved })
}

export const config: Config = { path: '/api/timetable', method: 'PUT' }
