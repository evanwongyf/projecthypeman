import { useMemo, useState } from 'react'
import { api } from '../lib/api'
import { useData } from '../lib/data-context'
import type { Student } from '../lib/types'
import { Field } from './Field'
import { Modal } from './Modal'
import { Select } from './Select'
import { MAX_INDEX, indexClash } from '../lib/index-no'

export function StudentFormModal({
  student,
  defaultClassId,
  onClose,
}: {
  /** Omit to create. */
  student?: Student
  defaultClassId?: string | null
  onClose: () => void
}) {
  const { data, reload } = useData()
  const classes = [...data.classes].sort((a, b) => a.name.localeCompare(b.name))

  const [fullName, setFullName] = useState(student?.fullName ?? '')
  const [preferredName, setPreferredName] = useState(student?.preferredName ?? '')
  const [birthday, setBirthday] = useState(student?.birthday ?? '')
  const [classId, setClassId] = useState<string>(student ? (student.classId ?? '') : (defaultClassId ?? ''))
  // The number only means something in the class it was given in.
  const [indexNo, setIndexNo] = useState(student?.indexNo ? String(student.indexNo) : '')
  const sameClass = !student || (student.classId ?? '') === classId
  const num = indexNo.trim() ? Number(indexNo) : null
  const clash = useMemo(() => (classId ? indexClash(data.students, classId, num, student?.id) : null), [data.students, classId, num, student?.id])
  const taken = useMemo(
    () => new Set(data.students.filter((s) => s.classId === classId && s.id !== student?.id && s.indexNo).map((s) => s.indexNo!)),
    [data.students, classId, student?.id]
  )
  const free = useMemo(() => Array.from({ length: MAX_INDEX }, (_, i) => i + 1).find((n) => !taken.has(n)) ?? null, [taken])
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!fullName.trim()) {
      setError('A full name is required.')
      return
    }
    if (clash) {
      setError(clash)
      return
    }
    setBusy(true)
    setError(null)
    try {
      const body = {
        fullName: fullName.trim(),
        preferredName: preferredName.trim(),
        birthday: birthday.trim(),
        classId: classId || null,
        // Moving class without a new number drops the old one on the server.
        ...(classId && (num !== null || sameClass) ? { indexNo: num } : {}),
      }
      if (student) await api.updateStudent(student.id, body)
      else await api.createStudent(body)
      await reload()
      onClose()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save.')
      setBusy(false)
    }
  }

  return (
    <Modal
      eyebrow={student ? 'Edit student' : 'New student'}
      title={student ? student.fullName : 'Add a student'}
      onClose={onClose}
      footer={
        <>
          <button type="button" className="btn btn-ghost" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" form="student-form" className="btn btn-primary" disabled={busy || !!clash}>
            {busy ? 'Saving…' : student ? 'Save' : 'Add student'}
          </button>
        </>
      }
    >
      <form id="student-form" onSubmit={submit} className="space-y-4">
        <Field label="Full name" required>
          <input
            className="field"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            autoFocus
            required
          />
        </Field>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Preferred name" hint="optional">
            <input className="field" value={preferredName} onChange={(e) => setPreferredName(e.target.value)} />
          </Field>
          <Field label="Birthday" hint="optional">
            <input className="field mono" type="date" value={birthday} onChange={(e) => setBirthday(e.target.value)} />
          </Field>
        </div>

        <Field label="Class" hint="leave unassigned to keep them in the pool">
          <Select
            value={classId}
            onChange={setClassId}
            options={[
              { value: "", label: "no class" },
              ...classes.map((c) => ({ value: c.id, label: c.subject ? `${c.name} · ${c.subject}` : c.name })),
            ]}
          />
        </Field>

        {classId && (
          <Field label="Index number" hint={`optional · 1 to ${MAX_INDEX}${free ? ` · next free: ${free}` : ' · class is full'}`}>
            <input
              className="field mono"
              type="number"
              inputMode="numeric"
              min={1}
              max={MAX_INDEX}
              value={indexNo}
              onChange={(e) => {
                setIndexNo(e.target.value)
                setError(null)
              }}
              aria-invalid={!!clash}
              style={clash ? { borderColor: 'var(--overdue)' } : undefined}
            />
            {clash && (
              <p className="mt-1.5 flex flex-wrap items-center gap-2 font-mono text-xs" style={{ color: 'var(--overdue)' }}>
                ⚠ {clash}
                {free && (
                  <button type="button" className="underline" onClick={() => setIndexNo(String(free))}>
                    Use {free}
                  </button>
                )}
              </p>
            )}
          </Field>
        )}

        {error && error !== clash && (
          <p className="font-mono text-xs" style={{ color: 'var(--overdue)' }}>
            {error}
          </p>
        )}
        <p className="text-xs" style={{ color: 'var(--ink-faint)' }}>
          A photo, notes and incidents are added from the student's profile.
        </p>
      </form>
    </Modal>
  )
}
