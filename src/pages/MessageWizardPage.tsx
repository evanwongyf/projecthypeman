import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { api } from '../lib/api'
import { useData } from '../lib/data-context'
import { displayName } from '../lib/format'
import { greetingFor } from '../lib/greeting'
import { MESSAGE_LENGTHS, MESSAGE_TONES, MESSAGE_TOPICS } from '../lib/types'
import { Field, FieldGroup } from '../components/Field'
import { IconWand } from '../components/Icons'
import { MessageCard, useMessages } from '../components/messages/MessageCard'
import { PageHeader } from '../components/PageHeader'
import { Select } from '../components/Select'
import { StudentPicker } from '../components/StudentPicker'

const OTHER = '__other'
const LENGTH_HINT: Record<string, string> = { Short: '2–3 sentences', Medium: 'one paragraph', Long: '2–3 paragraphs' }

/**
 * The Message Wizard: pick the student and which of their contacts, the topic,
 * tone and length, say what you want to say, and it drafts a message that
 * opens the right way ("Hi Jude's mum"). Drafts land on the student's Messages
 * tab too, to refine and mark sent.
 */
export function MessageWizardPage() {
  const { data } = useData()
  const [params, setParams] = useSearchParams()
  const [studentId, setStudentId] = useState(params.get('student') ?? '')
  const student = data.students.find((s) => s.id === studentId)
  const [guardianId, setGuardianId] = useState('')
  const [otherName, setOtherName] = useState('')
  const [otherRelation, setOtherRelation] = useState('')
  const [topic, setTopic] = useState<string>('General update')
  const [tone, setTone] = useState<string>(() => localStorage.getItem('msg-tone') ?? 'Friendly')
  const [length, setLength] = useState<string>(() => localStorage.getItem('msg-length') ?? 'Medium')
  const [signOff, setSignOff] = useState(() => localStorage.getItem('msg-signoff') ?? '')
  const [prompt, setPrompt] = useState('')
  const [busy, setBusy] = useState(false)
  const { messages, error, setError, refresh, markCooking, put } = useMessages()

  useEffect(() => localStorage.setItem('msg-tone', tone), [tone])
  useEffect(() => localStorage.setItem('msg-length', length), [length])
  useEffect(() => localStorage.setItem('msg-signoff', signOff), [signOff])

  // A new student brings their own contacts; the first one is picked for you.
  useEffect(() => {
    setGuardianId(student?.guardians[0]?.id ?? (student ? OTHER : ''))
    if (studentId !== (params.get('student') ?? '')) setParams(studentId ? { student: studentId } : {}, { replace: true })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [studentId, student?.id])

  const guardian = student?.guardians.find((g) => g.id === guardianId)
  const contact = guardian ? { name: guardian.name, relation: guardian.relation } : { name: otherName, relation: otherRelation }
  const greeting = student && (contact.name.trim() || contact.relation?.trim()) ? greetingFor(student, contact) : null
  const shown = (messages ?? []).filter((m) => !studentId || m.studentId === studentId).slice(0, studentId ? 50 : 12)
  const nameOf = (id: string) => {
    const s = data.students.find((x) => x.id === id)
    return s ? displayName(s) : 'Removed student'
  }

  async function draft() {
    if (!student) return
    setBusy(true)
    setError(null)
    try {
      const m = await api.createMessage({
        studentId: student.id,
        guardianId: guardian?.id,
        contactName: guardian ? undefined : otherName,
        relation: guardian ? undefined : otherRelation,
        topic,
        tone,
        length,
        prompt: prompt.trim(),
        signOff: signOff.trim() || undefined,
      })
      put(m)
      await api.cookMessage(m.id)
      markCooking(m.id)
      setPrompt('')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not start the draft.')
    }
    setBusy(false)
  }

  return (
    <>
      <PageHeader eyebrow="Admin" title="Message Wizard" meta={<span style={{ color: 'var(--ink-soft)' }}>Draft a message to a parent or guardian, refine it, then mark it sent.</span>} />
      <div className="grid gap-6 p-5 sm:p-8 xl:grid-cols-[minmax(0,27rem)_minmax(0,1fr)]">
        <section className="panel h-fit space-y-4 p-4 sm:p-5">
          <FieldGroup label="Student" required>
            <StudentPicker value={studentId} onChange={setStudentId} autoFocus={!studentId} />
          </FieldGroup>

          {student && (
            <FieldGroup label="To" required>
              <Select
                ariaLabel="Contact"
                value={guardianId}
                onChange={setGuardianId}
                options={[
                  ...student.guardians.map((g) => ({ value: g.id, label: `${g.relation ? `${g.relation} · ` : ''}${g.name}` })),
                  { value: OTHER, label: 'Someone else…' },
                ]}
              />
              {student.guardians.length === 0 && (
                <p className="mt-1.5 text-xs" style={{ color: 'var(--ink-faint)' }}>
                  No contacts saved for {displayName(student)}. Add them on the{' '}
                  <Link to={`/students/${student.id}/contacts`} className="underline">
                    Contacts tab
                  </Link>
                  , or fill in below.
                </p>
              )}
              {guardianId === OTHER && (
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  <input className="field" value={otherRelation} onChange={(e) => setOtherRelation(e.target.value)} placeholder="Relation, e.g. Aunt" />
                  <input className="field" value={otherName} onChange={(e) => setOtherName(e.target.value)} placeholder="Name (optional)" />
                </div>
              )}
              {greeting && (
                <p className="msg-greeting">
                  Opens with <strong>{greeting},</strong>
                </p>
              )}
            </FieldGroup>
          )}

          <FieldGroup label="Topic">
            <Select ariaLabel="Topic" value={topic} onChange={setTopic} options={MESSAGE_TOPICS.map((t) => ({ value: t, label: t }))} />
          </FieldGroup>

          <FieldGroup label="Tone">
            <div className="flex flex-wrap gap-1.5">
              {MESSAGE_TONES.map((t) => (
                <button key={t} type="button" className={`remark-cover${tone === t ? ' on' : ''}`} onClick={() => setTone(t)}>
                  {t}
                </button>
              ))}
            </div>
          </FieldGroup>

          <FieldGroup label="Length" hint={LENGTH_HINT[length]}>
            <div className="seg">
              {MESSAGE_LENGTHS.map((l) => (
                <button key={l} type="button" className={length === l ? 'on' : ''} onClick={() => setLength(l)}>
                  {l}
                </button>
              ))}
            </div>
          </FieldGroup>

          <Field label="What to say">
            <textarea
              className="field"
              rows={4}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g. Jude did really well in the maths test, thank them for the support at home, remind about the excursion form due Friday."
            />
          </Field>

          <Field label="Sign off as" hint="optional, kept for next time">
            <input className="field" value={signOff} onChange={(e) => setSignOff(e.target.value)} placeholder="e.g. Mr Wong (Form Teacher, 5 Resilience)" />
          </Field>

          <button type="button" className="btn btn-primary" disabled={busy || !student || !guardianId || (guardianId === OTHER && !otherRelation.trim() && !otherName.trim())} onClick={draft}>
            <IconWand />
            {busy ? 'Starting…' : 'Draft message'}
          </button>
          {error && <p className="font-mono text-xs" style={{ color: 'var(--overdue)' }}>{error}</p>}
        </section>

        <section className="min-w-0 space-y-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="label">{student ? `messages for ${displayName(student)} · ${shown.length}` : 'recent messages'}</p>
            {student && (
              <Link to={`/students/${student.id}/messages`} className="text-xs underline">
                Open {displayName(student)}'s Messages tab →
              </Link>
            )}
          </div>
          {messages === null ? (
            <p className="label">loading messages…</p>
          ) : shown.length === 0 ? (
            <p className="text-sm" style={{ color: 'var(--ink-soft)' }}>
              {student ? `No messages for ${displayName(student)} yet.` : 'No messages yet. Pick a student to start.'}
            </p>
          ) : (
            shown.map((m) => <MessageCard key={m.id} message={m} studentName={studentId ? undefined : nameOf(m.studentId)} onChanged={refresh} onCooking={markCooking} />)
          )}
        </section>
      </div>
    </>
  )
}
