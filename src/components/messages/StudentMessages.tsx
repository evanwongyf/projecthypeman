import { Link } from 'react-router-dom'
import { displayName } from '../../lib/format'
import type { Student } from '../../lib/types'
import { IconPlus } from '../Icons'
import { MessageCard, useMessages } from './MessageCard'

/** A student's parent messages: drafts to refine and those already sent. */
export function StudentMessages({ student }: { student: Student }) {
  const { messages, error, refresh, markCooking } = useMessages()
  const mine = (messages ?? []).filter((m) => m.studentId === student.id)
  const drafts = mine.filter((m) => m.status === 'draft')
  const sent = mine.filter((m) => m.status === 'sent')

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm" style={{ color: 'var(--ink-soft)' }}>
          {drafts.length} {drafts.length === 1 ? 'draft' : 'drafts'} · {sent.length} sent
        </p>
        <Link to={`/admin/message-wizard?student=${student.id}`} className="btn btn-primary">
          <IconPlus />
          New message
        </Link>
      </div>
      {error && <p className="font-mono text-xs" style={{ color: 'var(--overdue)' }}>{error}</p>}
      {messages === null ? (
        <p className="label">loading messages…</p>
      ) : mine.length === 0 ? (
        <p className="text-sm" style={{ color: 'var(--ink-soft)' }}>
          No messages to {displayName(student)}'s family yet. Draft one with the Message Wizard.
        </p>
      ) : (
        <>
          {drafts.length > 0 && (
            <section className="space-y-2">
              <p className="label">drafts · {drafts.length}</p>
              {drafts.map((m) => (
                <MessageCard key={m.id} message={m} onChanged={refresh} onCooking={markCooking} />
              ))}
            </section>
          )}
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
    </div>
  )
}
