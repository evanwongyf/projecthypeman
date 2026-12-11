import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../lib/api'
import { useData } from '../lib/data-context'
import { displayName, nameKey } from '../lib/format'
import { byIndex } from '../lib/index-no'
import { rosterOf } from '../lib/roster'
import type { ClassRoom, Student } from '../lib/types'
import { Avatar } from './Avatar'
import { Field } from './Field'
import { Modal } from './Modal'
import { SearchField } from './SearchField'

/**
 * Editing a class is one form. Making one starts with a choice: a brand new
 * class (the same form), or the same class for a new subject, which picks a
 * base class and then its students: cross out who isn't taking the subject,
 * add anyone joining from another class.
 */
export function ClassFormModal({ cls, onClose }: { cls?: ClassRoom; onClose: () => void }) {
  return cls ? <ClassDetailsForm cls={cls} onClose={onClose} /> : <NewClassFlow onClose={onClose} />
}

type Step = 'choose' | 'new' | 'base' | 'members'

function NewClassFlow({ onClose }: { onClose: () => void }) {
  const { data, reload, version } = useData()
  const navigate = useNavigate()
  const [step, setStep] = useState<Step>('choose')
  const [base, setBase] = useState<ClassRoom | null>(null)
  const [name, setName] = useState('')
  const [subject, setSubject] = useState('')
  const [members, setMembers] = useState<Set<string>>(new Set())
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const classes = useMemo(() => [...data.classes].sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true })), [data.classes])

  function pickBase(c: ClassRoom) {
    setBase(c)
    setName(c.name)
    setSubject('')
    setMembers(new Set(rosterOf(c, data.students).map((s) => s.id)))
    setError(null)
    setStep('members')
  }

  async function createSubjectClass() {
    if (!base) return
    if (!subject.trim()) return setError('Give the subject this class is for.')
    if (!name.trim()) return setError('Give the class a name.')
    setBusy(true)
    setError(null)
    try {
      const cls = await api.createClass({ name: name.trim(), school: base.school, subject: subject.trim(), baseClassId: base.id, memberIds: [...members] })
      await reload()
      onClose()
      navigate(`/classes/${cls.id}`)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not create the class.')
      setBusy(false)
    }
  }

  if (step === 'new') return <ClassDetailsForm onClose={onClose} onBack={() => setStep('choose')} />

  if (step === 'choose')
    return (
      <Modal eyebrow="New class" title="What kind of class?" onClose={onClose} wide>
        <div className="grid gap-3 sm:grid-cols-2">
          <button type="button" className="class-kind" onClick={() => setStep('new')}>
            <span className="class-kind-art" aria-hidden="true">
              ＋
            </span>
            <span className="font-semibold">Brand new class</span>
            <span className="text-xs" style={{ color: 'var(--ink-faint)' }}>
              A new class with its own students. Add them afterwards.
            </span>
          </button>
          <button type="button" className="class-kind" onClick={() => setStep('base')} disabled={!classes.length} title={classes.length ? undefined : 'Make a class first'}>
            <span className="class-kind-art" aria-hidden="true">
              ⇉
            </span>
            <span className="font-semibold">Same class, new subject</span>
            <span className="text-xs" style={{ color: 'var(--ink-faint)' }}>
              Start from an existing class's students, drop anyone not taking it, add anyone joining from another class.
            </span>
          </button>
        </div>
      </Modal>
    )

  if (step === 'base')
    return (
      <Modal
        eyebrow="Same class, new subject · step 1 of 2"
        title="Pick the base class"
        onClose={onClose}
        wide
        footer={
          <button type="button" className="btn btn-ghost mr-auto" onClick={() => setStep('choose')}>
            ← Back
          </button>
        }
      >
        <ul className="grid gap-2 sm:grid-cols-2">
          {classes.map((c) => {
            const n = rosterOf(c, data.students).length
            return (
              <li key={c.id}>
                <button type="button" className="class-kind !flex-row !items-center !gap-3 !p-3" onClick={() => pickBase(c)}>
                  <span className="min-w-0 flex-1 text-left">
                    <span className="block truncate font-semibold">{c.name}</span>
                    <span className="block truncate text-xs" style={{ color: 'var(--ink-faint)' }}>
                      {[c.subject, c.school].filter(Boolean).join(' · ') || 'No subject'}
                    </span>
                  </span>
                  <span className="lib-chip">{n} students</span>
                </button>
              </li>
            )
          })}
        </ul>
      </Modal>
    )

  // step === 'members'
  return (
    <Modal
      xl
      eyebrow={`Same class, new subject · step 2 of 2 · based on ${base?.name}`}
      title="Who's taking it?"
      onClose={onClose}
      footer={
        <>
          <button type="button" className="btn btn-ghost mr-auto" onClick={() => setStep('base')} disabled={busy}>
            ← Back
          </button>
          <button type="button" className="btn btn-ghost" onClick={onClose} disabled={busy}>
            Cancel
          </button>
          <button type="button" className="btn btn-primary" onClick={createSubjectClass} disabled={busy || !subject.trim() || !name.trim()}>
            {busy ? 'Creating…' : `Create class · ${members.size} ${members.size === 1 ? 'student' : 'students'}`}
          </button>
        </>
      }
    >
      <div className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Subject" required>
            <input className="field" value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="e.g. Higher Chinese, Science" autoFocus />
          </Field>
          <Field label="Class name" required>
            <input className="field" value={name} onChange={(e) => setName(e.target.value)} placeholder={base?.name} />
          </Field>
        </div>
        {base && <MembersPicker base={base} members={members} onChange={setMembers} students={data.students} classes={data.classes} version={version} />}
        {error && <p className="font-mono text-xs" style={{ color: 'var(--overdue)' }}>{error}</p>}
      </div>
    </Modal>
  )
}

/**
 * The base class's students, each with a cross to leave them out (crossed-out
 * rows can be brought back), and a search to add students from other classes.
 */
export function MembersPicker({
  base,
  members,
  onChange,
  students,
  classes,
  version,
}: {
  base: ClassRoom | null
  members: Set<string>
  onChange: (next: Set<string>) => void
  students: Student[]
  classes: ClassRoom[]
  version: number
}) {
  const [q, setQ] = useState('')
  const baseRoster = useMemo(
    () => (base ? rosterOf(base, students).sort((a, b) => byIndex(a, b, (x, y) => nameKey(x.fullName).localeCompare(nameKey(y.fullName)))) : []),
    [base, students]
  )
  const baseIds = useMemo(() => new Set(baseRoster.map((s) => s.id)), [baseRoster])
  const joining = students.filter((s) => members.has(s.id) && !baseIds.has(s.id)).sort((a, b) => nameKey(a.fullName).localeCompare(nameKey(b.fullName)))
  const className = (s: Student) => classes.find((c) => c.id === s.classId)?.name ?? 'No class'

  const results = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean)
    if (!words.length) return []
    return students
      .filter((s) => !baseIds.has(s.id) && !members.has(s.id))
      .filter((s) => words.every((w) => `${s.fullName} ${s.preferredName ?? ''} ${className(s)}`.toLowerCase().includes(w)))
      .slice(0, 8)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q, students, baseIds, members])

  const toggle = (id: string) => {
    const next = new Set(members)
    if (next.has(id)) next.delete(id)
    else next.add(id)
    onChange(next)
  }
  const out = baseRoster.filter((s) => !members.has(s.id)).length

  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_18rem]">
      <section>
        <div className="mb-2 flex items-center justify-between gap-2">
          <p className="label">
            from {base?.name ?? 'the base class'} · {baseRoster.length - out} of {baseRoster.length}
          </p>
          <div className="flex gap-2 text-xs">
            <button type="button" className="underline" onClick={() => onChange(new Set([...members, ...baseIds]))}>
              Keep all
            </button>
            <button type="button" className="underline" onClick={() => onChange(new Set([...members].filter((id) => !baseIds.has(id))))}>
              Cross out all
            </button>
          </div>
        </div>
        {baseRoster.length === 0 ? (
          <p className="text-sm" style={{ color: 'var(--ink-faint)' }}>
            This class has no students yet.
          </p>
        ) : (
          <ul className="member-list">
            {baseRoster.map((s) => {
              const on = members.has(s.id)
              return (
                <li key={s.id} className={`member${on ? '' : ' out'}`}>
                  <span className="idx-badge mono">{s.indexNo ? String(s.indexNo).padStart(2, '0') : '–'}</span>
                  <Avatar studentId={s.id} fullName={s.fullName} hasPhoto={s.hasPhoto} version={version} size="sm" />
                  <span className="min-w-0 flex-1 truncate">{displayName(s)}</span>
                  <button type="button" className={`member-x${on ? '' : ' undo'}`} onClick={() => toggle(s.id)} aria-label={on ? `Leave out ${displayName(s)}` : `Bring back ${displayName(s)}`} title={on ? 'Not taking this subject' : 'Bring back'}>
                    {on ? '✕' : '↺'}
                  </button>
                </li>
              )
            })}
          </ul>
        )}
      </section>

      <section className="space-y-2">
        <p className="label">joining from other classes · {joining.length}</p>
        <div className="relative">
          <SearchField className="field" value={q} onChange={setQ} placeholder="Search a student to add…" aria-label="Add a student from another class" />
          {results.length > 0 && (
            <ul className="member-results panel">
              {results.map((s) => (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => {
                      toggle(s.id)
                      setQ('')
                    }}
                  >
                    <Avatar studentId={s.id} fullName={s.fullName} hasPhoto={s.hasPhoto} version={version} size="sm" />
                    <span className="min-w-0 flex-1 truncate text-left">{displayName(s)}</span>
                    <span className="lib-chip">{className(s)}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
          {q.trim() && results.length === 0 && (
            <p className="mt-1 text-xs" style={{ color: 'var(--ink-faint)' }}>
              No other student matches.
            </p>
          )}
        </div>
        {joining.length > 0 ? (
          <ul className="member-list">
            {joining.map((s) => (
              <li key={s.id} className="member">
                <Avatar studentId={s.id} fullName={s.fullName} hasPhoto={s.hasPhoto} version={version} size="sm" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate">{displayName(s)}</span>
                  <span className="block truncate text-[11px]" style={{ color: 'var(--ink-faint)' }}>
                    from {className(s)}
                  </span>
                </span>
                <button type="button" className="member-x" onClick={() => toggle(s.id)} aria-label={`Remove ${displayName(s)}`}>
                  ✕
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-xs" style={{ color: 'var(--ink-faint)' }}>
            Some subjects take students from other classes. Search above to add them.
          </p>
        )}
      </section>
    </div>
  )
}

/** Name, school and subject: editing any class, or making a brand new one. */
function ClassDetailsForm({ cls, onClose, onBack }: { cls?: ClassRoom; onClose: () => void; onBack?: () => void }) {
  const { reload } = useData()
  const [name, setName] = useState(cls?.name ?? '')
  const [school, setSchool] = useState(cls?.school ?? '')
  const [subject, setSubject] = useState(cls?.subject ?? '')
  const [form, setForm] = useState(Boolean(cls?.isFormClass))
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim()) {
      setError('A class name is required.')
      return
    }
    setBusy(true)
    setError(null)
    try {
      const body = { name: name.trim(), school: school.trim(), subject: subject.trim() }
      if (cls) await api.updateClass(cls.id, { ...body, isFormClass: form })
      else {
        const made = await api.createClass(body)
        if (form) await api.updateClass(made.id, { isFormClass: true })
      }
      await reload()
      onClose()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save.')
      setBusy(false)
    }
  }

  return (
    <Modal
      eyebrow={cls ? 'Edit class' : 'New class · brand new'}
      title={cls ? cls.name : 'Create a class'}
      onClose={onClose}
      footer={
        <>
          {onBack && (
            <button type="button" className="btn btn-ghost mr-auto" onClick={onBack}>
              ← Back
            </button>
          )}
          <button type="button" className="btn btn-ghost" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" form="class-form" className="btn btn-primary" disabled={busy}>
            {busy ? 'Saving…' : cls ? 'Save' : 'Create class'}
          </button>
        </>
      }
    >
      <form id="class-form" onSubmit={submit} className="space-y-4">
        <Field label="Class name" required>
          <input className="field" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. P5 Resilience" autoFocus required />
        </Field>
        <Field label="School">
          <input className="field" value={school} onChange={(e) => setSchool(e.target.value)} placeholder="e.g. Maris Stella High" />
        </Field>
        <Field label="Subject">
          <input className="field" value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="e.g. Mathematics" />
        </Field>
        <label className="flex cursor-pointer items-center gap-3">
          <button type="button" role="switch" aria-checked={form} className="um-switch" data-on={form} onClick={() => setForm(!form)}>
            <span className="um-switch-knob" />
          </button>
          <span>
            <span className="block text-sm font-semibold">My form class</span>
            <span className="block text-xs" style={{ color: 'var(--ink-faint)' }}>
              Marked with a star. Only one class can be your form class.
            </span>
          </span>
        </label>

        {error && (
          <p className="font-mono text-xs" style={{ color: 'var(--overdue)' }}>
            {error}
          </p>
        )}
      </form>
    </Modal>
  )
}

/** Change who is in a subject class after it was made. */
export function EditMembersModal({ cls, onClose }: { cls: ClassRoom; onClose: () => void }) {
  const { data, reload, version } = useData()
  const base = cls.baseClassId ? (data.classes.find((c) => c.id === cls.baseClassId) ?? null) : null
  const [members, setMembers] = useState<Set<string>>(new Set(cls.memberIds ?? []))
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function save() {
    setBusy(true)
    setError(null)
    try {
      await api.updateClass(cls.id, { memberIds: [...members] })
      await reload()
      onClose()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save.')
      setBusy(false)
    }
  }

  return (
    <Modal
      xl
      eyebrow={`${cls.subject || 'Subject class'}${base ? ` · based on ${base.name}` : ''}`}
      title={`Students in ${cls.name}`}
      onClose={onClose}
      footer={
        <>
          <button type="button" className="btn btn-ghost" onClick={onClose} disabled={busy}>
            Cancel
          </button>
          <button type="button" className="btn btn-primary" onClick={save} disabled={busy}>
            {busy ? 'Saving…' : `Save · ${members.size} ${members.size === 1 ? 'student' : 'students'}`}
          </button>
        </>
      }
    >
      <MembersPicker base={base} members={members} onChange={setMembers} students={data.students} classes={data.classes} version={version} />
      {error && <p className="mt-2 font-mono text-xs" style={{ color: 'var(--overdue)' }}>{error}</p>}
    </Modal>
  )
}
