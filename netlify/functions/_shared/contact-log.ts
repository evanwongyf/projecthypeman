import { newId, nowIso } from './store.js'
import type { ContactLog, Entry, TerminalData } from './types.js'

const text = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '')
const isDate = (v: unknown): v is string => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v)

export type ContactBody = {
  studentId?: string
  guardianId?: string | null
  contactName?: string
  relation?: string
  method?: string
  contactedAt?: string
  details?: string
  /** On create: the notes to start with. */
  notes?: string[]
  followUp?: { date?: string; what?: string; done?: boolean } | null
  addNote?: string
  editNote?: { id?: string; text?: string }
  removeNote?: string
}

/** Applies a create or edit body to a log entry. Returns an error message when it cannot. */
export function applyContact(data: TerminalData, log: ContactLog, body: ContactBody): string | null {
  if (body.studentId !== undefined) {
    if (!data.students.some((s) => s.id === body.studentId)) return 'Pick a student.'
    log.studentId = body.studentId
  }
  const student = data.students.find((s) => s.id === log.studentId)
  if (body.guardianId !== undefined) {
    const g = body.guardianId ? student?.guardians.find((x) => x.id === body.guardianId) : undefined
    if (g) {
      log.guardianId = g.id
      log.contactName = g.name
      log.relation = g.relation
    } else delete log.guardianId
  }
  if (body.contactName !== undefined && !log.guardianId) log.contactName = text(body.contactName, 120)
  if (body.relation !== undefined && !log.guardianId) log.relation = text(body.relation, 60) || undefined
  if (!log.contactName) return 'Pick who you contacted.'
  if (body.method !== undefined) log.method = text(body.method, 30) || undefined
  if (body.contactedAt !== undefined) {
    if (!isDate(body.contactedAt)) return 'Give the date of the contact.'
    log.contactedAt = body.contactedAt
  }
  if (body.details !== undefined) log.details = text(body.details, 4000)
  if (Array.isArray(body.notes)) for (const n of body.notes) addNote(log, n)
  if (body.addNote !== undefined) addNote(log, body.addNote)
  if (body.editNote?.id) {
    const n = log.notes.find((x) => x.id === body.editNote!.id)
    const t = text(body.editNote.text, 4000)
    if (n && t) n.text = t
  }
  if (body.removeNote) log.notes = log.notes.filter((n) => n.id !== body.removeNote)
  if (body.followUp === null) delete log.followUp
  else if (body.followUp) {
    if (!isDate(body.followUp.date)) return 'Give the follow-up date.'
    log.followUp = { date: body.followUp.date, what: text(body.followUp.what, 500), done: body.followUp.done ? true : undefined }
  }
  log.updatedAt = nowIso()
  return null
}

function addNote(log: ContactLog, raw: unknown) {
  const t = text(raw, 4000)
  if (!t) return
  const note: Entry = { id: newId(), text: t, createdAt: nowIso() }
  log.notes.push(note)
}
