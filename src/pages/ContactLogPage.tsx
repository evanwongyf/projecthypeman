import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { api, type ContactBody } from '../lib/api'
import { studentCode } from '../lib/codes'
import { useData } from '../lib/data-context'
import { displayName, formatDate, formatStamp, todayIso } from '../lib/format'
import { CONTACT_METHODS, type ContactLog, type Student } from '../lib/types'
import { useNow } from '../lib/useNow'
import { ConfirmModal } from '../components/ConfirmModal'
import { Field, FieldGroup } from '../components/Field'
import { IconCheck, IconClose, IconEdit, IconPlus, IconTrash } from '../components/Icons'
import { Modal } from '../components/Modal'
import { Fact, FactRow } from '../components/Facts'
import { PageHeader } from '../components/PageHeader'
import { SearchField } from '../components/SearchField'
import { Select } from '../components/Select'
import { StudentPicker } from '../components/StudentPicker'

/** Follow-ups show as reminders from this many days before they fall due. */
export const REMIND_DAYS = 30

const dayMs = 86_400_000
const daysUntil = (date: string, now: number) => {
  const [y, m, d] = date.split('-').map(Number)
  const today = new Date(now)
  today.setHours(0, 0, 0, 0)
  return Math.round((new Date(y, m - 1, d).getTime() - today.getTime()) / dayMs)
}
const dueText = (n: number) => (n < 0 ? `${-n} ${n === -1 ? 'day' : 'days'} overdue` : n === 0 ? 'due today' : n === 1 ? 'due tomorrow' : `due in ${n} days`)

/** Open follow-ups due within the reminder window (or already overdue), soonest first. */
export function dueFollowUps(logs: ContactLog[], now: number) {
  return logs
    .filter((l) => l.followUp && !l.followUp.done && daysUntil(l.followUp.date, now) <= REMIND_DAYS)
    .sort((a, b) => a.followUp!.date.localeCompare(b.followUp!.date))
}

/**
 * The parent contact log: every call, message, email and meeting with a
 * student's family, with notes and a follow-up date. Follow-ups start showing
 * as reminders a month before they fall due.
 */
export function ContactLogPage() {
  const { data, reload } = useData()
  const now = useNow()
  const [adding, setAdding] = useState(false)
  const [editing, setEditing] = useState<ContactLog | null>(null)
  const [deleting, setDeleting] = useState<ContactLog | null>(null)
  const [q, setQ] = useState('')
  const [onlyFollowUps, setOnlyFollowUps] = useState(false)

  const student = (id: string) => data.students.find((s) => s.id === id)
  const reminders = dueFollowUps(data.contactLogs, now)

  const shown = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean)
    return [...data.contactLogs]
      .filter((l) => !onlyFollowUps || (l.followUp && !l.followUp.done))
      .filter((l) => {
        if (!words.length) return true
        const s = data.students.find((x) => x.id === l.studentId)
        const hay = `${s?.fullName ?? ''} ${s?.preferredName ?? ''} ${s ? studentCode(s.id) : ''} ${l.contactName} ${l.relation ?? ''} ${l.details} ${l.notes.map((n) => n.text).join(' ')}`.toLowerCase()
        return words.every((w) => hay.includes(w))
      })
      .sort((a, b) => b.contactedAt.localeCompare(a.contactedAt) || b.createdAt.localeCompare(a.createdAt))
  }, [data.contactLogs, data.students, q, onlyFollowUps])

  return (
    <>
      <PageHeader
        title="Parent Contact Log"
        meta={
          <FactRow>
            <Fact label="contacts logged">{data.contactLogs.length}</Fact>
            <Fact label="follow-ups due" tone={reminders.length ? 'var(--accent)' : undefined}>
              {reminders.length}
            </Fact>
            <Fact label="students">{new Set(data.contactLogs.map((l) => l.studentId)).size}</Fact>
          </FactRow>
        }
        actions={
          <button type="button" className="btn btn-primary" onClick={() => setAdding(true)}>
            <IconPlus />
            Add details
          </button>
        }
      />

      <div className="space-y-6 p-5 sm:p-8">
        {reminders.length > 0 && (
          <section className="panel">
            <header className="border-b px-5 py-3 hairline">
              <h2 className="label">follow-ups coming up · next {REMIND_DAYS} days</h2>
            </header>
            <ul className="divide-line">
              {reminders.map((l) => {
                const n = daysUntil(l.followUp!.date, now)
                const s = student(l.studentId)
                return (
                  <li key={l.id} className="flex flex-wrap items-center gap-x-4 gap-y-1.5 px-5 py-3">
                    <span className={`followup-due${n < 0 ? ' late' : n <= 7 ? ' soon' : ''}`}>{dueText(n)}</span>
                    <span className="mono text-xs">{formatDate(l.followUp!.date)}</span>
                    <span className="min-w-0 flex-1">
                      <span className="font-medium">{s ? displayName(s) : 'Removed student'}</span>
                      <span style={{ color: 'var(--ink-soft)' }}>
                        {' '}
                        · {l.contactName}
                        {l.relation ? ` (${l.relation})` : ''}
                        {l.followUp!.what ? ` · ${l.followUp!.what}` : ''}
                      </span>
                    </span>
                    <button type="button" className="btn btn-ghost !py-1 text-xs" onClick={async () => (await api.updateContactLog(l.id, { followUp: { ...l.followUp!, done: true } }), reload())}>
                      <IconCheck />
                      Done
                    </button>
                  </li>
                )
              })}
            </ul>
          </section>
        )}

        <div className="flex flex-wrap items-center gap-3">
          <div className="min-w-[16rem] flex-1">
            <SearchField className="field" value={q} onChange={setQ} placeholder="Search by student, code, contact or what was said…" aria-label="Search the contact log" />
          </div>
          <button type="button" className={`remark-cover${onlyFollowUps ? ' on' : ''}`} onClick={() => setOnlyFollowUps(!onlyFollowUps)}>
            Open follow-ups only
          </button>
        </div>

        {shown.length === 0 ? (
          <p className="text-sm" style={{ color: 'var(--ink-soft)' }}>
            {data.contactLogs.length ? 'No entry matches.' : 'Nothing logged yet. Press Add details after a call, message or meeting with a parent.'}
          </p>
        ) : (
          <ul className="space-y-3">
            {shown.map((l) => (
              <ContactCard key={l.id} log={l} student={student(l.studentId)} now={now} onEdit={() => setEditing(l)} onDelete={() => setDeleting(l)} />
            ))}
          </ul>
        )}
      </div>

      {(adding || editing) && <ContactFormModal log={editing ?? undefined} onClose={() => (setAdding(false), setEditing(null))} />}
      {deleting && (
        <ConfirmModal
          title="Delete this entry?"
          body={`The contact with ${deleting.contactName} on ${formatDate(deleting.contactedAt)}, its ${deleting.notes.length} ${deleting.notes.length === 1 ? 'note' : 'notes'} and any follow-up are removed.`}
          confirmLabel="Delete entry"
          onConfirm={async () => {
            await api.deleteContactLog(deleting.id)
            await reload()
          }}
          onClose={() => setDeleting(null)}
        />
      )}
    </>
  )
}

function ContactCard({ log, student, now, onEdit, onDelete }: { log: ContactLog; student?: Student; now: number; onEdit: () => void; onDelete: () => void }) {
  const { reload } = useData()
  const [note, setNote] = useState('')
  const save = async (body: ContactBody) => {
    await api.updateContactLog(log.id, body)
    await reload()
  }
  const f = log.followUp
  const n = f ? daysUntil(f.date, now) : 0

  return (
    <li className="panel space-y-3 px-5 py-4">
      <div className="flex flex-wrap items-start gap-x-3 gap-y-1.5">
        <span className="mono text-sm font-semibold">{formatDate(log.contactedAt)}</span>
        {log.method && <span className="lib-chip">{log.method}</span>}
        <span className="min-w-0 flex-1">
          {student ? (
            <Link to={`/students/${student.id}/contacts`} className="font-semibold hover:underline">
              {displayName(student)}
            </Link>
          ) : (
            <span className="font-semibold">Removed student</span>
          )}
          <span style={{ color: 'var(--ink-soft)' }}>
            {' '}
            · {log.contactName}
            {log.relation ? ` (${log.relation})` : ''}
          </span>
        </span>
        <button type="button" className="btn btn-ghost !px-2" aria-label="Edit entry" onClick={onEdit}>
          <IconEdit />
        </button>
        <button type="button" className="btn btn-delete !px-2" aria-label="Delete entry" onClick={onDelete}>
          <IconTrash />
        </button>
      </div>

      {log.details && <p className="text-sm leading-relaxed whitespace-pre-wrap">{log.details}</p>}

      {log.notes.length > 0 && (
        <ul className="space-y-1.5">
          {log.notes.map((x) => (
            <li key={x.id} className="contact-note">
              <span className="min-w-0 flex-1 whitespace-pre-wrap">{x.text}</span>
              <span className="mono shrink-0 text-[10px]" style={{ color: 'var(--ink-faint)' }}>
                {formatStamp(x.createdAt)}
              </span>
              <button type="button" className="shrink-0" aria-label="Remove note" onClick={() => save({ removeNote: x.id })}>
                <IconClose className="h-3 w-3" />
              </button>
            </li>
          ))}
        </ul>
      )}
      <form
        className="flex gap-2"
        onSubmit={async (e) => {
          e.preventDefault()
          if (!note.trim()) return
          await save({ addNote: note })
          setNote('')
        }}
      >
        <input className="field !py-1.5" value={note} onChange={(e) => setNote(e.target.value)} placeholder="Add a note…" />
        <button type="submit" className="btn btn-ghost shrink-0" disabled={!note.trim()}>
          <IconPlus />
          Note
        </button>
      </form>

      {f && (
        <div className={`followup${f.done ? ' done' : ''}`}>
          <span className="label">follow-up</span>
          <span className="mono text-xs">{formatDate(f.date)}</span>
          {!f.done && <span className={`followup-due${n < 0 ? ' late' : n <= 7 ? ' soon' : ''}`}>{dueText(n)}</span>}
          <span className="min-w-0 flex-1 text-sm">{f.what || 'Follow up'}</span>
          <button type="button" className="btn btn-ghost !py-1 text-xs" onClick={() => save({ followUp: { ...f, done: !f.done } })}>
            {f.done ? 'Reopen' : (
              <>
                <IconCheck />
                Done
              </>
            )}
          </button>
        </div>
      )}
    </li>
  )
}

const OTHER = '__other'

/** Add details of a contact, or edit one. New entries can start with several notes. */
function ContactFormModal({ log, onClose }: { log?: ContactLog; onClose: () => void }) {
  const { data, reload } = useData()
  const [studentId, setStudentId] = useState(log?.studentId ?? '')
  const student = data.students.find((s) => s.id === studentId)
  const [guardianId, setGuardianId] = useState(log ? (log.guardianId ?? OTHER) : '')
  const [otherName, setOtherName] = useState(log && !log.guardianId ? log.contactName : '')
  const [otherRelation, setOtherRelation] = useState(log && !log.guardianId ? (log.relation ?? '') : '')
  const [method, setMethod] = useState(log?.method ?? 'Call')
  const [date, setDate] = useState(log?.contactedAt ?? todayIso())
  const [details, setDetails] = useState(log?.details ?? '')
  const [notes, setNotes] = useState<string[]>([''])
  const [follow, setFollow] = useState(Boolean(log?.followUp))
  const [followDate, setFollowDate] = useState(log?.followUp?.date ?? '')
  const [followWhat, setFollowWhat] = useState(log?.followUp?.what ?? '')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // A different student has different contacts.
  const pickStudent = (id: string) => {
    setStudentId(id)
    const s = data.students.find((x) => x.id === id)
    setGuardianId(s?.guardians[0]?.id ?? (id ? OTHER : ''))
  }

  async function submit() {
    setBusy(true)
    setError(null)
    const body: ContactBody = {
      studentId,
      guardianId: guardianId === OTHER ? null : guardianId,
      contactName: otherName,
      relation: otherRelation,
      method,
      contactedAt: date,
      details,
      followUp: follow ? { date: followDate, what: followWhat, done: log?.followUp?.done } : null,
    }
    try {
      if (log) await api.updateContactLog(log.id, body)
      else await api.createContactLog({ ...body, notes: notes.filter((n) => n.trim()) })
      await reload()
      onClose()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save.')
      setBusy(false)
    }
  }

  return (
    <Modal
      wide
      eyebrow="Parent contact log"
      title={log ? 'Edit contact' : 'Add details'}
      onClose={onClose}
      footer={
        <>
          <button type="button" className="btn btn-ghost" onClick={onClose}>
            Cancel
          </button>
          <button type="button" className="btn btn-primary" disabled={busy || !studentId || !guardianId || (follow && !followDate)} onClick={submit}>
            {busy ? 'Saving…' : log ? 'Save' : 'Add to log'}
          </button>
        </>
      }
    >
      <div className="space-y-4">
        <FieldGroup label="Student" required>
          <StudentPicker value={studentId} onChange={pickStudent} autoFocus={!log} />
        </FieldGroup>

        {student && (
          <FieldGroup label="Who you contacted" required>
            <Select
              ariaLabel="Who you contacted"
              value={guardianId}
              onChange={setGuardianId}
              options={[
                ...student.guardians.map((g) => ({ value: g.id, label: `${g.relation ? `${g.relation} · ` : ''}${g.name}${g.phone ? ` · ${g.phone}` : ''}` })),
                { value: OTHER, label: 'Someone else…' },
              ]}
            />
            {student.guardians.length === 0 && (
              <p className="mt-1.5 text-xs" style={{ color: 'var(--ink-faint)' }}>
                {displayName(student)} has no contacts yet. Add them on their{' '}
                <Link to={`/students/${student.id}/contacts`} className="underline" onClick={onClose}>
                  Contacts tab
                </Link>
                , or fill in who it was below.
              </p>
            )}
            {guardianId === OTHER && (
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                <input className="field" value={otherName} onChange={(e) => setOtherName(e.target.value)} placeholder="Name, e.g. Mrs Tan" />
                <input className="field" value={otherRelation} onChange={(e) => setOtherRelation(e.target.value)} placeholder="Relation, e.g. Aunt" />
              </div>
            )}
          </FieldGroup>
        )}

        <div className="grid gap-4 sm:grid-cols-[1fr_auto]">
          <FieldGroup label="How">
            <div className="flex flex-wrap gap-1.5">
              {CONTACT_METHODS.map((m) => (
                <button key={m} type="button" className={`remark-cover${method === m ? ' on' : ''}`} onClick={() => setMethod(m)}>
                  {m}
                </button>
              ))}
            </div>
          </FieldGroup>
          <Field label="Date" required>
            <input className="field mono" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </Field>
        </div>

        <Field label="Details">
          <textarea className="field" rows={3} value={details} onChange={(e) => setDetails(e.target.value)} placeholder="What it was about and what was agreed." />
        </Field>

        {!log && (
          <FieldGroup label="Notes" hint="as many as you need">
            <div className="space-y-2">
              {notes.map((n, i) => (
                <div key={i} className="flex gap-2">
                  <textarea className="field !min-h-[2.6rem]" rows={2} value={n} onChange={(e) => setNotes(notes.map((x, j) => (j === i ? e.target.value : x)))} placeholder={`Note ${i + 1}`} />
                  {notes.length > 1 && (
                    <button type="button" className="btn btn-ghost !px-2 self-start" aria-label={`Remove note ${i + 1}`} onClick={() => setNotes(notes.filter((_, j) => j !== i))}>
                      <IconClose />
                    </button>
                  )}
                </div>
              ))}
              <button type="button" className="btn btn-ghost" onClick={() => setNotes([...notes, ''])}>
                <IconPlus />
                Add another note
              </button>
            </div>
          </FieldGroup>
        )}

        <div className="space-y-2">
          <label className="flex cursor-pointer items-center gap-3">
            <button type="button" role="switch" aria-checked={follow} className="um-switch" data-on={follow} onClick={() => setFollow(!follow)}>
              <span className="um-switch-knob" />
            </button>
            <span className="text-sm font-semibold">Follow-up required</span>
            <span className="text-xs" style={{ color: 'var(--ink-faint)' }}>
              Reminders start a month before
            </span>
          </label>
          {follow && (
            <div className="grid gap-2 sm:grid-cols-[11rem_1fr]">
              <input className="field mono" type="date" value={followDate} onChange={(e) => setFollowDate(e.target.value)} aria-label="Follow-up date" />
              <input className="field" value={followWhat} onChange={(e) => setFollowWhat(e.target.value)} placeholder="What to follow up, e.g. call back after the mid-year exam" />
            </div>
          )}
        </div>

        {error && <p className="font-mono text-xs" style={{ color: 'var(--overdue)' }}>{error}</p>}
      </div>
    </Modal>
  )
}
