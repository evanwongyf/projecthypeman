import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useData } from '../lib/data-context'
import { displayName } from '../lib/format'
import { FieldGroup } from '../components/Field'
import { MessageCard, useMessages } from '../components/messages/MessageCard'
import { MessageForm } from '../components/messages/MessageForm'
import { Fact, FactRow } from '../components/Facts'
import { PageHeader } from '../components/PageHeader'
import { StudentPicker } from '../components/StudentPicker'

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
  const { messages, error, setError, refresh, markCooking, put } = useMessages()

  // Keep the picked student in the address, so the page can be linked to.
  useEffect(() => {
    if (studentId !== (params.get('student') ?? '')) setParams(studentId ? { student: studentId } : {}, { replace: true })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [studentId])

  const shown = (messages ?? []).filter((m) => !studentId || m.studentId === studentId).slice(0, studentId ? 50 : 12)
  const nameOf = (id: string) => {
    const s = data.students.find((x) => x.id === id)
    return s ? displayName(s) : 'Removed student'
  }

  return (
    <>
      <PageHeader
        title="Message Wizard"
        meta={
          <div className="space-y-2">
          <p style={{ color: 'var(--ink-soft)' }}>Draft a message to a parent or guardian, refine it, then mark it sent.</p>
          <FactRow>
            <Fact label="messages">{messages ? messages.length : '-'}</Fact>
            <Fact label="drafts">{messages ? messages.filter((m) => m.status === 'draft').length : '-'}</Fact>
            <Fact label="sent">{messages ? messages.filter((m) => m.status === 'sent').length : '-'}</Fact>
          </FactRow>
          </div>
        }
      />
      <div className="grid gap-6 p-5 sm:p-8 xl:grid-cols-[minmax(0,27rem)_minmax(0,1fr)]">
        <section className="panel h-fit space-y-4 p-4 sm:p-5">
          <FieldGroup label="Student" required>
            <StudentPicker value={studentId} onChange={setStudentId} autoFocus={!studentId} />
          </FieldGroup>

          <MessageForm student={student} put={put} markCooking={markCooking} setError={setError} />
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
