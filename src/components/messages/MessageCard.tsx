import { useCallback, useEffect, useState } from 'react'
import { api } from '../../lib/api'
import { formatStamp } from '../../lib/format'
import type { ParentMessage } from '../../lib/types'
import { IconCheck, IconCopy, IconTrash, IconWand } from '../Icons'
import { VersionHistory } from '../VersionHistory'

/** Every parent message, kept fresh while any is being drafted. */
export function useMessages() {
  const [messages, setMessages] = useState<ParentMessage[] | null>(null)
  const [error, setError] = useState<string | null>(null)
  const refresh = useCallback(async () => {
    try {
      setMessages((await api.messages()).messages)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not load messages.')
    }
  }, [])
  useEffect(() => void refresh(), [refresh])
  const cooking = messages?.some((m) => m.job?.status === 'running')
  useEffect(() => {
    if (!cooking) return
    const t = window.setInterval(refresh, 3000)
    return () => window.clearInterval(t)
  }, [cooking, refresh])

  /** Show a message as drafting straight away; the job is written a moment after the request. */
  const markCooking = (id: string) =>
    setMessages((list) => list?.map((m) => (m.id === id ? { ...m, job: { status: 'running' as const, startedAt: new Date().toISOString() } } : m)) ?? null)
  const put = (m: ParentMessage) => setMessages((list) => (list?.some((x) => x.id === m.id) ? list.map((x) => (x.id === m.id ? m : x)) : [m, ...(list ?? [])]))

  return { messages, error, setError, refresh, markCooking, put }
}

/**
 * One message: edit it, prompt a rewrite, go back to any earlier version, copy
 * it, and mark it sent (or back to draft).
 */
export function MessageCard({
  message: m,
  studentName,
  onChanged,
  onCooking,
}: {
  message: ParentMessage
  /** Shown when the card is listed away from the student, as in the wizard. */
  studentName?: string
  onChanged: () => Promise<void>
  onCooking: (id: string) => void
}) {
  const [text, setText] = useState(m.text)
  const [ask, setAsk] = useState('')
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState<string | null>(null)
  useEffect(() => setText(m.text), [m.text])
  const cooking = m.job?.status === 'running'
  const sent = m.status === 'sent'

  async function act(fn: () => Promise<unknown>) {
    setError(null)
    try {
      await fn()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.')
    }
    await onChanged()
  }
  const save = () => text.trim() !== m.text && act(() => api.updateMessage(m.id, { text }))

  async function rewrite(e: React.FormEvent) {
    e.preventDefault()
    if (!ask.trim() || cooking) return
    setError(null)
    try {
      if (text.trim() !== m.text) await api.updateMessage(m.id, { text })
      await api.cookMessage(m.id, ask.trim())
      onCooking(m.id)
      setAsk('')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not start the rewrite.')
    }
  }

  return (
    <article className={`remark-card panel${sent ? ' on' : ''}`}>
      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
        <span className={sent ? 'chip chip-collected' : 'chip chip-assigned'}>{sent ? 'Sent' : 'Draft'}</span>
        {studentName && <span className="font-semibold">{studentName}</span>}
        <span style={{ color: 'var(--ink-soft)' }}>
          to {m.contactName}
          {m.relation ? ` (${m.relation})` : ''}
        </span>
        <span className="lib-chip">{m.topic}</span>
        <span className="lib-chip">
          {m.tone} · {m.length}
        </span>
        <span className="mono ml-auto" style={{ color: 'var(--ink-faint)' }}>
          {sent && m.sentAt ? `sent ${formatStamp(m.sentAt)}` : formatStamp(m.updatedAt)}
        </span>
      </div>

      {cooking && !m.text ? (
        <p className="remark-status">Drafting the message… This takes about half a minute.</p>
      ) : (
        <textarea className="remark-text" value={text} onChange={(e) => setText(e.target.value)} onBlur={save} rows={Math.max(3, text.split('\n').length + Math.ceil(text.length / 120))} placeholder="Write the message…" />
      )}
      {cooking && m.text && <p className="remark-status">Rewriting…</p>}
      {m.job?.status === 'error' && (
        <p className="remark-status bad">
          {m.job.error}{' '}
          <button type="button" className="underline" onClick={() => act(() => api.updateMessage(m.id, { dismissError: true }))}>
            Dismiss
          </button>
        </p>
      )}
      {m.prompt && (
        <p className="text-xs" style={{ color: 'var(--ink-faint)' }}>
          Asked for: “{m.prompt}”
        </p>
      )}

      <div className="flex flex-wrap items-center gap-2">
        {sent ? (
          <button type="button" className="btn btn-ghost" onClick={() => act(() => api.updateMessage(m.id, { text, status: 'draft' }))}>
            Back to draft
          </button>
        ) : (
          <button type="button" className="btn btn-primary" disabled={!text.trim() || cooking} onClick={() => act(() => api.updateMessage(m.id, { text, status: 'sent' }))}>
            <IconCheck />
            Mark sent
          </button>
        )}
        <button
          type="button"
          className="btn btn-ghost"
          disabled={!text.trim()}
          onClick={async () => {
            await navigator.clipboard.writeText(text.trim())
            setCopied(true)
            setTimeout(() => setCopied(false), 1500)
          }}
        >
          <IconCopy />
          {copied ? 'Copied' : 'Copy'}
        </button>
        <VersionHistory
          disabled={cooking}
          versions={m.versions.map((v) => ({ at: v.at, label: v.prompt ? `then “${v.prompt}”` : undefined, text: v.text }))}
          onRestore={(restore) => act(() => api.updateMessage(m.id, { restore }))}
        />
        <button type="button" className="btn btn-delete ml-auto !px-2" aria-label="Delete this message" onClick={() => act(() => api.deleteMessage(m.id))}>
          <IconTrash />
        </button>
      </div>
      <form className="flex gap-2" onSubmit={rewrite}>
        <input className="field" value={ask} onChange={(e) => setAsk(e.target.value)} placeholder="Prompt further, e.g. shorter, warmer, suggest a call on Thursday" />
        <button type="submit" className="btn btn-ghost shrink-0" disabled={cooking || !ask.trim()}>
          <IconWand />
          Rewrite
        </button>
      </form>
      {error && <p className="font-mono text-xs" style={{ color: 'var(--overdue)' }}>{error}</p>}
    </article>
  )
}
