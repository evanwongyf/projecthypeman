import { useState } from 'react'
import { api } from '../lib/api'
import { useData } from '../lib/data-context'
import { formatStamp } from '../lib/format'
import type { Entry } from '../lib/types'
import { IconCheck } from './Icons'
import { Modal } from './Modal'

type Kind = NonNullable<Entry['kind']>
type Tone = NonNullable<Entry['tone']>

const TONE_COLOUR: Record<Tone, string> = {
  positive: 'var(--collected)',
  neutral: 'var(--ink-soft)',
  negative: 'var(--overdue)',
}
const TONE_LABEL: Record<Tone, string> = { positive: 'Positive', neutral: 'Neutral', negative: 'Negative' }
const TONE_MARK: Record<Tone, string> = { positive: '+', neutral: '•', negative: '−' }

/** "Positive note", "Negative incident"; old entries read as neutral notes. */
export function EntryBadge({ entry }: { entry: Entry }) {
  const kind: Kind = entry.kind ?? 'note'
  const tone: Tone = entry.tone ?? 'neutral'
  const c = TONE_COLOUR[tone]
  return (
    <span
      className="chip shrink-0"
      style={{ color: c, borderColor: `color-mix(in srgb, ${c} 45%, transparent)`, background: `color-mix(in srgb, ${c} 12%, var(--bg))` }}
    >
      <span className="mono font-bold">{TONE_MARK[tone]}</span>
      {TONE_LABEL[tone]} {kind === 'incident' ? 'incident' : 'note'}
    </span>
  )
}

/** A link's log: badge, then the text, then when. Newest first. */
export function LinkEntryList({ entries }: { entries: Entry[] }) {
  const list = [...entries].sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  if (!list.length) return <p className="text-xs" style={{ color: 'var(--ink-faint)' }}>Nothing logged yet.</p>
  return (
    <ul className="space-y-2">
      {list.map((n) => (
        <li key={n.id} className="border-l-2 pl-3" style={{ borderColor: TONE_COLOUR[n.tone ?? 'neutral'] }}>
          <div className="flex flex-wrap items-center gap-2">
            <EntryBadge entry={n} />
            <span className="mono text-[10px]" style={{ color: 'var(--ink-faint)' }}>
              {formatStamp(n.createdAt)}
            </span>
          </div>
          <p className="mt-1 text-sm leading-relaxed whitespace-pre-wrap">{n.text}</p>
        </li>
      ))}
    </ul>
  )
}

/** Log a note or an incident on a link, and say whether it was positive, neutral or negative. */
export function LinkEntryModal({ relId, title, onClose }: { relId: string; title: string; onClose: () => void }) {
  const { reload } = useData()
  const [kind, setKind] = useState<Kind>('note')
  const [tone, setTone] = useState<Tone>('neutral')
  const [text, setText] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!text.trim()) return setError('Write something first.')
    setBusy(true)
    setError(null)
    try {
      await api.addRelationshipNote(relId, text.trim(), kind, tone)
      await reload()
      onClose()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save that.')
      setBusy(false)
    }
  }

  return (
    <Modal
      eyebrow="Log on this link"
      title={title}
      onClose={onClose}
      footer={
        <>
          <button type="button" className="btn btn-ghost" onClick={onClose} disabled={busy}>
            Cancel
          </button>
          <button type="submit" form="link-entry" className="btn btn-primary" disabled={busy || !text.trim()}>
            <IconCheck />
            {busy ? 'Saving…' : `Log ${TONE_LABEL[tone].toLowerCase()} ${kind}`}
          </button>
        </>
      }
    >
      <form id="link-entry" onSubmit={submit} className="space-y-4">
        <div>
          <p className="label mb-1.5">type</p>
          <div className="seg" role="radiogroup" aria-label="Type">
            {(['note', 'incident'] as Kind[]).map((k) => (
              <button key={k} type="button" role="radio" aria-checked={kind === k} className={kind === k ? 'on' : ''} onClick={() => setKind(k)}>
                {k === 'note' ? 'Note' : 'Incident'}
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="label mb-1.5">tone</p>
          <div className="seg" role="radiogroup" aria-label="Tone">
            {(['positive', 'neutral', 'negative'] as Tone[]).map((t) => (
              <button
                key={t}
                type="button"
                role="radio"
                aria-checked={tone === t}
                className={tone === t ? 'on' : ''}
                style={tone === t ? { background: TONE_COLOUR[t], borderColor: TONE_COLOUR[t], color: '#fff' } : { color: TONE_COLOUR[t] }}
                onClick={() => setTone(t)}
              >
                <span className="mono font-bold">{TONE_MARK[t]}</span> {TONE_LABEL[t]}
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="label mb-1.5">{kind === 'note' ? 'what you noticed' : 'what happened'}</p>
          <textarea
            className="field"
            rows={4}
            value={text}
            onChange={(e) => setText(e.target.value)}
            autoFocus
            placeholder={kind === 'note' ? 'e.g. They helped each other through the group task.' : 'e.g. Argument at recess over a game; both spoken to.'}
          />
        </div>
        {error && (
          <p className="font-mono text-xs" style={{ color: 'var(--overdue)' }}>
            {error}
          </p>
        )}
      </form>
    </Modal>
  )
}
