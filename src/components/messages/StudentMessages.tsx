import { displayName } from '../../lib/format'
import type { Student } from '../../lib/types'
import { MessageCard, useMessages } from './MessageCard'
import { MessageForm } from './MessageForm'

/** A student's parent messages: draft a new one right here, refine drafts, and see those already sent. */
export function StudentMessages({ student }: { student: Student }) {
  const { messages, error, setError, refresh, markCooking, put } = useMessages()
  const mine = (messages ?? []).filter((m) => m.studentId === student.id)
  const drafts = mine.filter((m) => m.status === 'draft')
  const sent = mine.filter((m) => m.status === 'sent')

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,27rem)_minmax(0,1fr)]">
      <section className="panel h-fit space-y-4 p-4 sm:p-5">
        <h2 className="text-lg font-semibold tracking-tight">New message</h2>
        <MessageForm student={student} put={put} markCooking={markCooking} setError={setError} />
        {error && <p className="font-mono text-xs" style={{ color: 'var(--overdue)' }}>{error}</p>}
      </section>

      <section className="min-w-0 space-y-5">
        {messages === null ? (
          <p className="label">loading messages…</p>
        ) : mine.length === 0 ? (
          <p className="text-sm" style={{ color: 'var(--ink-soft)' }}>
            No messages to {displayName(student)}'s family yet. Draft one on the left.
          </p>
        ) : (
          <>
            <section className="space-y-2">
              <p className="label">drafts · {drafts.length}</p>
              {drafts.length === 0 ? (
                <p className="text-sm" style={{ color: 'var(--ink-soft)' }}>
                  No drafts.
                </p>
              ) : (
                drafts.map((m) => <MessageCard key={m.id} message={m} onChanged={refresh} onCooking={markCooking} />)
              )}
            </section>
            {sent.length > 0 && (
              <section className="space-y-2">
                <p className="label">sent · {sent.length}</p>
                {sent.map((m) => (
                  <MessageCard key={m.id} message={m} onChanged={refresh} onCooking={markCooking} />
                ))}
              </section>
            )}
          </>
        )}
      </section>
    </div>
  )
}
