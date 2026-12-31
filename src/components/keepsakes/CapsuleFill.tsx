import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { capsules, reflections, type NewItem } from '../../lib/keepsakes/api'
import { ITEM_COLOURS } from '../../lib/keepsakes/capsule-scene'
import type { CapsuleItem, CapsuleView, ItemType, ReflectionSummary } from '../../lib/keepsakes/model'
import { shrinkImage } from '../../lib/image'
import { IconTrash } from '../Icons'

const KINDS: { type: ItemType; label: string }[] = [
  { type: 'reflection', label: 'Reflection' },
  { type: 'letter', label: 'Letter' },
  { type: 'photo', label: 'Photos' },
  { type: 'voice', label: 'Voice note' },
  { type: 'prediction', label: 'Prediction' },
]

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`

function describe(i: CapsuleItem): { title: string; note: string } {
  if (i.type === 'letter') return { title: i.title || 'Letter', note: i.text }
  if (i.type === 'reflection') return { title: i.doc.title || 'Untitled reflection', note: 'Reflection' }
  if (i.type === 'photo') return { title: i.caption || 'Photo', note: 'Photo' }
  if (i.type === 'voice') return { title: i.caption || 'Voice note', note: clock(i.seconds) }
  return { title: i.question, note: i.answer }
}

/** Runs one change against the capsule, and hands back the result. */
export type Act = (fn: () => Promise<CapsuleView>) => Promise<boolean>

/** Step two: what goes inside. */
export function CapsuleFill({ capsule, act, busy }: { capsule: CapsuleView; act: Act; busy: boolean }) {
  const [adding, setAdding] = useState<ItemType | null>(null)
  const [editing, setEditing] = useState<Extract<CapsuleItem, { type: 'letter' }> | null>(null)
  const items = capsule.items ?? []
  const close = () => {
    setAdding(null)
    setEditing(null)
  }
  /** A save that finishes late only closes its own form, never one opened since. */
  const closeOwn = (type: ItemType) => setAdding((now) => (now === type ? null : now))
  const add = async (item: NewItem) => {
    if (await act(() => capsules.add(capsule.id, item))) closeOwn(item.type)
  }

  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap gap-1.5">
        {KINDS.map((k) => (
          <button
            key={k.type}
            type="button"
            className="btn !px-3"
            aria-pressed={adding === k.type}
            style={adding === k.type ? { borderColor: 'var(--accent)' } : undefined}
            onClick={() => {
              setEditing(null)
              setAdding(adding === k.type ? null : k.type)
            }}
          >
            <span className="ks-dot" style={{ background: ITEM_COLOURS[k.type] }} />
            {k.label}
          </button>
        ))}
      </div>

      {adding === 'reflection' && <PickReflection inside={items} busy={busy} onPick={(reflectionId) => act(() => capsules.add(capsule.id, { type: 'reflection', reflectionId }))} />}
      {adding === 'letter' && <LetterForm key="new" busy={busy} onSave={(title, text) => add({ type: 'letter', title, text })} onCancel={close} />}
      {editing && (
        <LetterForm
          key={editing.id}
          busy={busy}
          start={editing}
          onCancel={close}
          onSave={async (title, text) => {
            const { id } = editing
            if (await act(() => capsules.editItem(capsule.id, id, { title, text }))) setEditing((now) => (now?.id === id ? null : now))
          }}
        />
      )}
      {adding === 'photo' && <PhotoForm busy={busy} onAdd={(blob, caption) => act(() => capsules.addMedia(capsule.id, blob, caption))} onDone={() => closeOwn('photo')} />}
      {adding === 'voice' && (
        <VoiceForm
          busy={busy}
          onAdd={async (blob, caption, seconds) => {
            if (await act(() => capsules.addMedia(capsule.id, blob, caption, seconds))) closeOwn('voice')
          }}
        />
      )}
      {adding === 'prediction' && <PredictionForm busy={busy} onSave={(question, answer) => add({ type: 'prediction', question, answer })} />}

      {!items.length && !adding && (
        <p className="py-3 text-sm" style={{ color: 'var(--ink-soft)' }}>
          Nothing inside yet. Each thing you add joins the lights circling the capsule.
        </p>
      )}
      <ul className="grid">
        {items.map((i) => {
          const d = describe(i)
          return (
            <li key={i.id} className="flex items-center gap-3 border-b py-2.5 hairline last:border-b-0">
              {i.type === 'photo' ? <img src={capsules.mediaUrl(capsule.id, i.mediaId)} alt="" className="h-9 w-9 shrink-0 object-cover" /> : <span className="ks-dot mx-3.5" style={{ background: ITEM_COLOURS[i.type] }} />}
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium">{d.title}</span>
                <span className="block truncate text-xs" style={{ color: 'var(--ink-faint)' }}>
                  {d.note}
                </span>
              </span>
              {i.type === 'letter' && (
                <button
                  type="button"
                  className="tw-tool"
                  onClick={() => {
                    setAdding(null)
                    setEditing(i)
                  }}
                >
                  Edit
                </button>
              )}
              {i.type === 'reflection' && (
                <Link className="tw-tool" to={`/personal/reflections/${i.reflectionId}`}>
                  Edit
                </Link>
              )}
              <button type="button" className="tw-tool" disabled={busy} aria-label={`Take out ${d.title}`} title="Take out" onClick={() => act(() => capsules.removeItem(capsule.id, i.id))}>
                <IconTrash />
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

const Box = ({ children }: { children: ReactNode }) => (
  <div className="grid gap-3 border p-3 hairline" style={{ background: 'var(--panel-2)' }}>
    {children}
  </div>
)

function PickReflection({ inside, busy, onPick }: { inside: CapsuleItem[]; busy: boolean; onPick: (id: string) => void }) {
  const [list, setList] = useState<ReflectionSummary[] | null>(null)
  const [error, setError] = useState<string | null>(null)
  useEffect(() => {
    reflections.list().then(setList, (e: Error) => setError(e.message))
  }, [])
  const has = new Set(inside.map((i) => (i.type === 'reflection' ? i.reflectionId : '')))
  return (
    <Box>
      {error && <p className="text-sm">{error}</p>}
      {!list && !error && <p className="label">loading…</p>}
      {list && (
        <ul className="max-h-72 overflow-y-auto">
          {list.map((r) => (
            <li key={r.id} className="flex items-center gap-3 py-1.5">
              <span className="h-10 w-8 shrink-0 border hairline" style={{ background: r.sheet.paper }} />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium">{r.title || 'Untitled'}</span>
                <span className="block truncate text-xs" style={{ color: 'var(--ink-faint)' }}>
                  {r.excerpt || 'Blank page'}
                </span>
              </span>
              <button type="button" className="btn !px-3" disabled={busy || has.has(r.id)} onClick={() => onPick(r.id)}>
                {has.has(r.id) ? 'Inside' : 'Add'}
              </button>
            </li>
          ))}
        </ul>
      )}
      <p className="text-xs" style={{ color: 'var(--ink-soft)' }}>
        A copy is taken when you seal, so later edits won’t change what’s inside.{' '}
        <Link to="/personal/reflections" className="underline">
          Open the typewriter
        </Link>
      </p>
    </Box>
  )
}

function LetterForm({ start, busy, onSave, onCancel }: { start?: { title: string; text: string }; busy: boolean; onSave: (title: string, text: string) => void; onCancel: () => void }) {
  const [title, setTitle] = useState(start?.title ?? '')
  const [text, setText] = useState(start?.text ?? '')
  return (
    <Box>
      <input className="field" placeholder="To me, later" aria-label="Letter title" maxLength={120} value={title} onChange={(e) => setTitle(e.target.value)} />
      <textarea className="field" rows={8} autoFocus placeholder="Dear future me," aria-label="Letter" value={text} onChange={(e) => setText(e.target.value)} />
      <div className="flex justify-end gap-2">
        <button type="button" className="btn btn-ghost" onClick={onCancel}>
          Cancel
        </button>
        <button type="button" className="btn btn-primary" disabled={busy || !text.trim()} onClick={() => onSave(title, text)}>
          {start ? 'Save letter' : 'Add letter'}
        </button>
      </div>
    </Box>
  )
}

function PredictionForm({ busy, onSave }: { busy: boolean; onSave: (q: string, a: string) => void }) {
  const [q, setQ] = useState('')
  const [a, setA] = useState('')
  return (
    <Box>
      <input className="field" autoFocus placeholder="Where will I be living?" aria-label="Question" maxLength={300} value={q} onChange={(e) => setQ(e.target.value)} />
      <textarea className="field" rows={3} placeholder="My guess" aria-label="Your prediction" maxLength={2000} value={a} onChange={(e) => setA(e.target.value)} />
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs" style={{ color: 'var(--ink-soft)' }}>
          You’ll mark whether it came true when it opens.
        </p>
        <button type="button" className="btn btn-primary" disabled={busy || !q.trim() || !a.trim()} onClick={() => onSave(q, a)}>
          Add
        </button>
      </div>
    </Box>
  )
}

function PhotoForm({ busy, onAdd, onDone }: { busy: boolean; onAdd: (blob: Blob, caption: string) => Promise<boolean>; onDone: () => void }) {
  const [caption, setCaption] = useState('')
  const [left, setLeft] = useState(0)
  return (
    <Box>
      <input className="field" placeholder="Caption (optional)" aria-label="Caption" maxLength={300} value={caption} onChange={(e) => setCaption(e.target.value)} />
      <label className="btn btn-primary cursor-pointer">
        {left ? `Adding, ${left} to go` : 'Choose photos'}
        <input
          type="file"
          accept="image/*"
          multiple
          className="sr-only"
          disabled={busy || left > 0}
          onChange={async (e) => {
            const files = [...(e.target.files ?? [])]
            e.target.value = ''
            for (const [n, f] of files.entries()) {
              setLeft(files.length - n)
              if (!(await onAdd(await shrinkImage(f, 2000), caption))) {
                setLeft(0)
                return
              }
            }
            setLeft(0)
            if (files.length) onDone()
          }}
        />
      </label>
    </Box>
  )
}

const LONGEST = 600

function VoiceForm({ busy, onAdd }: { busy: boolean; onAdd: (blob: Blob, caption: string, seconds: number) => void }) {
  const [caption, setCaption] = useState('')
  const [state, setState] = useState<'idle' | 'recording' | 'done'>('idle')
  const [seconds, setSeconds] = useState(0)
  const [error, setError] = useState<string | null>(null)
  const [take, setTake] = useState<{ blob: Blob; url: string } | null>(null)
  const rec = useRef<MediaRecorder | null>(null)

  // Leaving mid-recording lets go of the microphone.
  useEffect(() => () => rec.current?.stream.getTracks().forEach((t) => t.stop()), [])
  useEffect(() => () => void (take && URL.revokeObjectURL(take.url)), [take])
  useEffect(() => {
    if (state !== 'recording') return
    const from = Date.now()
    const t = setInterval(() => {
      const s = (Date.now() - from) / 1000
      setSeconds(s)
      if (s >= LONGEST) rec.current?.stop()
    }, 200)
    return () => clearInterval(t)
  }, [state])

  async function record() {
    setError(null)
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const mimeType = ['audio/webm;codecs=opus', 'audio/mp4', 'audio/ogg'].find((m) => MediaRecorder.isTypeSupported(m))
      const r = new MediaRecorder(stream, { mimeType, audioBitsPerSecond: 48_000 })
      const parts: Blob[] = []
      r.ondataavailable = (e) => parts.push(e.data)
      r.onstop = () => {
        stream.getTracks().forEach((t) => t.stop())
        const blob = new Blob(parts, { type: r.mimeType })
        setTake({ blob, url: URL.createObjectURL(blob) })
        setState('done')
      }
      rec.current = r
      r.start()
      setSeconds(0)
      setTake(null)
      setState('recording')
    } catch {
      setError('The microphone is blocked. Allow it for this site in your browser, then try again.')
    }
  }

  return (
    <Box>
      {error && (
        <p className="text-sm" role="alert" style={{ color: 'var(--overdue)' }}>
          {error}
        </p>
      )}
      <div className="flex items-center gap-3">
        {state === 'recording' ? (
          <button type="button" className="btn btn-delete" onClick={() => rec.current?.stop()}>
            Stop
          </button>
        ) : (
          <button type="button" className={`btn ${take ? '' : 'btn-primary'}`} onClick={record}>
            {take ? 'Record again' : 'Record'}
          </button>
        )}
        <span className="mono text-sm">{clock(seconds)}</span>
        {state === 'recording' && <span className="ks-dot ks-pulse" style={{ background: '#dc2626' }} />}
      </div>
      {take && (
        <>
          <audio controls src={take.url} className="w-full" />
          <input className="field" placeholder="Caption (optional)" aria-label="Caption" maxLength={300} value={caption} onChange={(e) => setCaption(e.target.value)} />
          <button type="button" className="btn btn-primary" disabled={busy} onClick={() => onAdd(take.blob, caption, seconds)}>
            Add voice note
          </button>
        </>
      )}
    </Box>
  )
}
