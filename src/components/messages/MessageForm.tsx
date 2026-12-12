import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../../lib/api'
import { displayName } from '../../lib/format'
import { greetingFor } from '../../lib/greeting'
import { MESSAGE_LENGTHS, MESSAGE_TONES, MESSAGE_TOPICS, type ParentMessage, type Student } from '../../lib/types'
import { Field, FieldGroup } from '../Field'
import { IconWand } from '../Icons'
import { Select } from '../Select'

const OTHER = '__other'
const LENGTH_HINT: Record<string, string> = { Short: '2–3 sentences', Medium: 'one paragraph', Long: '2–3 paragraphs' }

/**
 * The message drafting form: which contact, the topic, tone and length, what to
 * say and the sign-off. Used by the Message Wizard and a student's Messages tab.
 */
export function MessageForm({
  student,
  put,
  markCooking,
  setError,
}: {
  student: Student | undefined
  put: (m: ParentMessage) => void
  markCooking: (id: string) => void
  setError: (e: string | null) => void
}) {
  const [guardianId, setGuardianId] = useState('')
  const [otherName, setOtherName] = useState('')
  const [otherRelation, setOtherRelation] = useState('')
  const [topic, setTopic] = useState<string>('General update')
  const [tone, setTone] = useState<string>(() => localStorage.getItem('msg-tone') ?? 'Friendly')
  const [length, setLength] = useState<string>(() => localStorage.getItem('msg-length') ?? 'Medium')
  const [signOff, setSignOff] = useState(() => localStorage.getItem('msg-signoff') ?? '')
  const [prompt, setPrompt] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => localStorage.setItem('msg-tone', tone), [tone])
  useEffect(() => localStorage.setItem('msg-length', length), [length])
  useEffect(() => localStorage.setItem('msg-signoff', signOff), [signOff])

  // A new student brings their own contacts; the first one is picked for you.
  useEffect(() => {
    setGuardianId(student?.guardians[0]?.id ?? (student ? OTHER : ''))
  }, [student?.id]) // eslint-disable-line react-hooks/exhaustive-deps

  const guardian = student?.guardians.find((g) => g.id === guardianId)
  const contact = guardian ? { name: guardian.name, relation: guardian.relation } : { name: otherName, relation: otherRelation }
  const greeting = student && (contact.name.trim() || contact.relation?.trim()) ? greetingFor(student, contact) : null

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
    </>
  )
}
