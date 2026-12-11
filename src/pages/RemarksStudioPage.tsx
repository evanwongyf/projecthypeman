import { useCallback, useEffect, useMemo, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { api } from '../lib/api'
import { useAuth } from '../lib/auth-context'
import { REMARK_TONES, type RemarkSample } from '../lib/types'
import { Field, FieldGroup } from '../components/Field'
import { IconPlus, IconTrash } from '../components/Icons'
import { PageHeader } from '../components/PageHeader'
import { SearchField } from '../components/SearchField'
import { Select } from '../components/Select'

type Kind = '' | 'form' | 'subject'
const KINDS: { id: Kind; label: string }[] = [
  { id: '', label: 'Any' },
  { id: 'form', label: 'Form teacher' },
  { id: 'subject', label: 'Subject teacher' },
]

/**
 * The Remarks Studio: the sample remarks every teacher's drafts copy the style
 * of. Paste a batch (one remark per paragraph), tag the tone and who writes it,
 * and the remark writer picks the closest samples for each draft.
 */
export function RemarksStudioPage() {
  const { user } = useAuth()
  const [samples, setSamples] = useState<RemarkSample[] | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [paste, setPaste] = useState('')
  const [tone, setTone] = useState('')
  const [kind, setKind] = useState<Kind>('')
  const [note, setNote] = useState('')
  const [busy, setBusy] = useState(false)
  const [added, setAdded] = useState<string | null>(null)
  const [q, setQ] = useState('')
  const [toneFilter, setToneFilter] = useState('')

  const load = useCallback(async () => {
    try {
      setSamples((await api.remarkSamples()).samples)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not load the samples.')
    }
  }, [])
  useEffect(() => void load(), [load])

  // One remark per paragraph: blank lines split them; a leading "1." or "-" is dropped.
  const texts = useMemo(
    () =>
      paste
        .split(/\n\s*\n/)
        .map((t) => t.replace(/^\s*(?:\d+[.)]|[-•*])\s+/, '').replace(/\s+/g, ' ').trim())
        .filter((t) => t.length > 15),
    [paste]
  )

  const shown = useMemo(() => {
    const w = q.toLowerCase().split(/\s+/).filter(Boolean)
    return (samples ?? []).filter((s) => (!toneFilter || s.tone === toneFilter) && w.every((x) => `${s.text} ${s.note ?? ''}`.toLowerCase().includes(x)))
  }, [samples, q, toneFilter])

  if (user && user.role !== 'admin') return <Navigate to="/" replace />

  async function add() {
    setBusy(true)
    setError(null)
    try {
      const res = await api.addRemarkSamples({ texts, tone: tone || undefined, kind: kind || undefined, note: note.trim() || undefined })
      setAdded(`Added ${res.added}${res.skipped ? ` · ${res.skipped} already in the studio` : ''}.`)
      setPaste('')
      await load()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not add the samples.')
    }
    setBusy(false)
  }

  async function update(id: string, patch: Partial<RemarkSample>) {
    setSamples((list) => list?.map((s) => (s.id === id ? { ...s, ...patch } : s)) ?? null)
    try {
      await api.updateRemarkSample(id, patch)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save.')
      await load()
    }
  }

  async function remove(id: string) {
    setSamples((list) => list?.filter((s) => s.id !== id) ?? null)
    try {
      await api.deleteRemarkSample(id)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not delete.')
      await load()
    }
  }

  const counts = REMARK_TONES.map((t) => ({ t, n: (samples ?? []).filter((s) => s.tone === t).length }))

  return (
    <>
      <PageHeader eyebrow="Admin" title="Remarks Studio" meta={<span style={{ color: 'var(--ink-soft)' }}>Sample remarks the AI copies the style of when teachers cook report-book drafts.</span>} />
      <div className="grid gap-6 p-5 sm:p-8 xl:grid-cols-[minmax(0,26rem)_minmax(0,1fr)]">
        <section className="panel h-fit space-y-4 p-4 sm:p-5">
          <h2 className="text-lg font-semibold tracking-tight">Add samples</h2>
          <Field label="Remarks" hint="one per paragraph">
            <textarea
              className="field"
              rows={10}
              value={paste}
              onChange={(e) => (setPaste(e.target.value), setAdded(null))}
              placeholder={'Wei Ling is a cheerful and helpful pupil who…\n\nAhmad has shown steady progress in…'}
            />
          </Field>
          <FieldGroup label="Tone" hint="optional">
            <div className="flex flex-wrap gap-1.5">
              <button type="button" className={`remark-cover${tone === '' ? ' on' : ''}`} onClick={() => setTone('')}>
                Any
              </button>
              {REMARK_TONES.map((t) => (
                <button key={t} type="button" className={`remark-cover${tone === t ? ' on' : ''}`} onClick={() => setTone(t)}>
                  {t}
                </button>
              ))}
            </div>
          </FieldGroup>
          <FieldGroup label="Written by">
            <div className="seg">
              {KINDS.map((k) => (
                <button key={k.id} type="button" className={kind === k.id ? 'on' : ''} onClick={() => setKind(k.id)}>
                  {k.label}
                </button>
              ))}
            </div>
          </FieldGroup>
          <Field label="Note" hint="optional, e.g. P6 2025 batch">
            <input className="field" value={note} onChange={(e) => setNote(e.target.value)} />
          </Field>
          <div className="flex items-center gap-3">
            <button type="button" className="btn btn-primary" disabled={busy || !texts.length} onClick={add}>
              <IconPlus />
              {busy ? 'Adding…' : `Add ${texts.length || ''} ${texts.length === 1 ? 'sample' : 'samples'}`}
            </button>
            {added && <span className="text-sm" style={{ color: 'var(--collected)' }}>{added}</span>}
          </div>
          {error && <p className="font-mono text-xs" style={{ color: 'var(--overdue)' }}>{error}</p>}
        </section>

        <section className="min-w-0 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <p className="label mr-2">{samples ? `${samples.length} samples` : 'loading…'}</p>
            <button type="button" className={`remark-cover${toneFilter === '' ? ' on' : ''}`} onClick={() => setToneFilter('')}>
              All
            </button>
            {counts.map(({ t, n }) => (
              <button key={t} type="button" className={`remark-cover${toneFilter === t ? ' on' : ''}`} onClick={() => setToneFilter(toneFilter === t ? '' : t)}>
                {t} · {n}
              </button>
            ))}
          </div>
          <SearchField className="field" value={q} onChange={setQ} placeholder="Search samples…" aria-label="Search samples" />
          {samples && shown.length === 0 && (
            <p className="text-sm" style={{ color: 'var(--ink-soft)' }}>
              {samples.length ? 'No sample matches.' : 'No samples yet. Paste some on the left; until then drafts follow the built-in style.'}
            </p>
          )}
          <ul className="space-y-2">
            {shown.map((s) => (
              <SampleRow key={s.id} sample={s} onChange={(p) => update(s.id, p)} onDelete={() => remove(s.id)} />
            ))}
          </ul>
        </section>
      </div>
    </>
  )
}

function SampleRow({ sample, onChange, onDelete }: { sample: RemarkSample; onChange: (p: Partial<RemarkSample>) => void; onDelete: () => void }) {
  const [text, setText] = useState(sample.text)
  useEffect(() => setText(sample.text), [sample.text])
  return (
    <li className="remark-card panel">
      <textarea className="remark-text" value={text} rows={Math.max(2, Math.ceil(text.length / 140))} onChange={(e) => setText(e.target.value)} onBlur={() => text.trim() && text.trim() !== sample.text && onChange({ text: text.trim() })} />
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <Select
          fit
          className="studio-tag"
          ariaLabel="Tone"
          value={sample.tone ?? ''}
          options={[{ value: '', label: 'Any tone' }, ...REMARK_TONES.map((t) => ({ value: t, label: t }))]}
          onChange={(v) => onChange({ tone: v || undefined })}
        />
        <Select
          fit
          className="studio-tag"
          ariaLabel="Written by"
          value={sample.kind ?? ''}
          options={KINDS.map((k) => ({ value: k.id, label: k.id ? k.label : 'Any teacher' }))}
          onChange={(v) => onChange({ kind: (v || undefined) as RemarkSample['kind'] })}
        />
        {sample.note && <span className="lib-chip">{sample.note}</span>}
        <span className="mono" style={{ color: 'var(--ink-faint)' }}>
          {text.trim().split(/\s+/).length} words
        </span>
        <button type="button" className="btn btn-delete ml-auto !px-2" aria-label="Delete this sample" onClick={onDelete}>
          <IconTrash />
        </button>
      </div>
    </li>
  )
}
