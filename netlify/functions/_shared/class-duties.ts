import type { ClassRole, Duty } from './types.js'

const idOk = (v: unknown): v is string => typeof v === 'string' && /^[\w-]{1,64}$/.test(v)
const text = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

/** A clean duty roster: named tasks, five days each, only students that exist. */
export function cleanDuties(input: unknown, known: Set<string>): Duty[] | null {
  if (!Array.isArray(input)) return null
  return input.slice(0, 60).flatMap((d): Duty[] => {
    const raw = d as { id?: unknown; name?: unknown; days?: unknown }
    if (!idOk(raw?.id)) return []
    const days = Array.from({ length: 5 }, (_, i) => {
      const day = Array.isArray(raw.days) ? (raw.days as unknown[])[i] : []
      return Array.isArray(day) ? day.filter((s): s is string => typeof s === 'string' && known.has(s)).slice(0, 40) : []
    })
    return [{ id: raw.id, name: text(raw.name, 80), days }]
  })
}

/** Clean leadership rows: a role each, a student only if it exists. Repeated roles are fine. */
export function cleanRoles(input: unknown, known: Set<string>): ClassRole[] | null {
  if (!Array.isArray(input)) return null
  return input.slice(0, 80).flatMap((r): ClassRole[] => {
    const raw = r as { id?: unknown; role?: unknown; studentId?: unknown }
    if (!idOk(raw?.id)) return []
    const row: ClassRole = { id: raw.id, role: text(raw.role, 80) }
    if (typeof raw.studentId === 'string' && known.has(raw.studentId)) row.studentId = raw.studentId
    return [row]
  })
}
