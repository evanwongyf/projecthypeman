import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Navigate, useSearchParams } from 'react-router-dom'
import { api } from '../lib/api'
import { useAuth } from '../lib/auth-context'
import { copyCode, remarkSampleCode } from '../lib/codes'
import { useData } from '../lib/data-context'
import { REMARK_COVERAGE, REMARK_TONES, type RemarkSample, type RemarkStore } from '../lib/types'
import { Field, FieldGroup } from '../components/Field'
import { IconPlus, IconTrash } from '../components/Icons'
import { Fact, FactRow } from '../components/Facts'
import { PageHeader } from '../components/PageHeader'
import { SearchField } from '../components/SearchField'
import { Select } from '../components/Select'
import { StudentPicker } from '../components/StudentPicker'
import { MAX_REFS, RefCodes } from '../components/remarks/RefCodes'

type Kind = '' | 'form' | 'subject'
const KINDS: { id: Kind; label: string }[] = [
  { id: '', label: 'Any' },
  { id: 'form', label: 'Form teacher' },
  { id: 'subject', label: 'Subject teacher' },
]

type Tab = 'generator' | 'store'

/**
 * The Remarks Studio, in two tabs. The Generator cooks remark drafts, for a
 * student or with no student at all, and can follow up to 3 samples picked by
 * code. The Sample Store holds the sample remarks every teacher's drafts copy
 * the style of; each sample has a code (RS-…) to reference it by.
 */
export function RemarksStudioPage() {
  const { user } = useAuth()
  const [params, setParams] = useSearchParams()
  const tab: Tab = params.get('tab') === 'store' ? 'store' : 'generator'
  const setTab = (t: Tab) => setParams(t === 'store' ? { tab: 'store' } : {}, { replace: true })

  const [samples, setSamples] = useState<RemarkSample[] | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [refs, setRefs] = useState<string[]>([])

  const load = useCallback(async () => {
    try {
      setSamples((await api.remarkSamples()).samples)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not load the samples.')
    }
  }, [])
  useEffect(() => void load(), [load])

  if (user && user.role !== 'admin') return <Navigate to="/" replace />

  const useInGenerator = (code: string) => {
    setRefs((r) => (r.includes(code) || r.length >= MAX_REFS ? r : [...r, code]))
    setTab('generator')
  }

  return (
    <>
      <PageHeader
        title="Remarks Studio"
        meta={
          <div className="space-y-2">
          <p style={{ color: 'var(--ink-soft)' }}>Cook report-book remarks, and keep the sample remarks the AI copies the style of.</p>
          <FactRow>
            <Fact label="samples">{samples ? samples.length : '-'}</Fact>
            <Fact label="form teacher">{samples ? samples.filter((s) => s.kind === 'form').length : '-'}</Fact>
            <Fact label="subject teacher">{samples ? samples.filter((s) => s.kind === 'subject').length : '-'}</Fact>
            <Fact label="referenced">
              {refs.length} / {MAX_REFS}
            </Fact>
          </FactRow>
          </div>
        }
      />
      <div className="px-5 pt-5 sm:px-8">
        <div className="seg" role="tablist">
          <button type="button" role="tab" aria-selected={tab === 'generator'} className={tab === 'generator' ? 'on' : ''} onClick={() => setTab('generator')}>
            Generator
          </button>
          <button type="button" role="tab" aria-selected={tab === 'store'} className={tab === 'store' ? 'on' : ''} onClick={() => setTab('store')}>
            Sample Store{samples ? ` · ${samples.length}` : ''}
          </button>
        </div>
      </div>
      {error && (
        <p className="px-5 pt-3 font-mono text-xs sm:px-8" style={{ color: 'var(--overdue)' }}>
          {error}
        </p>
      )}
      {tab === 'generator' ? (
        <Generator samples={samples ?? []} refs={refs} setRefs={setRefs} />
      ) : (
        <SampleStore samples={samples} setSamples={setSamples} load={load} setError={setError} refs={refs} onUse={useInGenerator} />
      )}
    </>
  )
}

// ---- generator ----

function Generator({ samples, refs, setRefs }: { samples: RemarkSample[]; refs: string[]; setRefs: (fn: (r: string[]) => string[]) => void }) {
  const { data } = useData()
  const [studentId, setStudentId] = useState('')
  const [tone, setTone] = useState<string>('Balanced')
  const [coverage, setCoverage] = useState<string[]>([])
  const [count, setCount] = useState(3)
  const [prompt, setPrompt] = useState('')
  const [store, setStore] = useState<RemarkStore | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [starting, setStarting] = useState(false)
  const poll = useRef<number | undefined>(undefined)

  const student = data.students.find((s) => s.id === studentId)
  const key = student?.id ?? 'studio'

  const refresh = useCallback(async () => {
    try {
      setStore(await api.remarks())
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not load drafts.')
    }
  }, [])
  useEffect(() => void refresh(), [refresh])

  const job = store?.jobs[key]
  const running = job?.status === 'running'
  useEffect(() => {
    if (!running) return
    poll.current = window.setInterval(refresh, 3000)
    return () => window.clearInterval(poll.current)
  }, [running, refresh])

  async function cook() {
    setStarting(true)
    setError(null)
    try {
      await api.cookRemarks({
        studentId: student?.id,
        studio: !student,
        tone,
        coverage,
        prompt: prompt.trim(),
        count,
        sampleCodes: refs.length ? refs : undefined,
      })
      // Show it running straight away so polling starts.
      setStore((s) => (s ? { ...s, jobs: { ...s.jobs, [key]: { status: 'running', startedAt: new Date().toISOString() } } } : s))
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not start the drafts.')
    }
    setStarting(false)
  }

  async function act(fn: () => Promise<unknown>) {
    try {
      await fn()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.')
    }
    await refresh()
  }

  type Shown = { id: string; text: string; tone?: string; codes?: string[]; prompt?: string }
  const drafts: Shown[] = student
    ? (store?.remarks ?? []).filter((r) => r.studentId === student.id).map((r) => ({ id: r.id, text: r.text, tone: r.tone, prompt: r.prompt }))
    : (store?.studio ?? []).map((d) => ({ id: d.id, text: d.text, tone: d.tone, codes: d.codes, prompt: d.prompt }))

  const canCook = !running && !starting && (!!student || !!prompt.trim() || refs.length > 0)

  return (
    <div className="grid gap-6 p-5 sm:p-8 xl:grid-cols-[minmax(0,26rem)_minmax(0,1fr)]">
      <section className="panel h-fit space-y-4 p-4 sm:p-5">
        <h2 className="text-lg font-semibold tracking-tight">Cook remarks</h2>
        <FieldGroup label="Student" hint="optional">
          <StudentPicker value={studentId} onChange={setStudentId} />
          {!student && (
            <p className="mt-1 text-xs" style={{ color: 'var(--ink-faint)' }}>
              With no student, drafts use [Name] and only what your prompt says.
            </p>
          )}
        </FieldGroup>
        <FieldGroup label="Tone">
          <div className="flex flex-wrap gap-1.5">
            {REMARK_TONES.map((t) => (
              <button key={t} type="button" className={`remark-cover${tone === t ? ' on' : ''}`} onClick={() => setTone(t)}>
                {t}
              </button>
            ))}
          </div>
        </FieldGroup>
        <FieldGroup label="Cover" hint="optional">
          <div className="flex flex-wrap gap-1.5">
            {REMARK_COVERAGE.map((c) => (
              <button
                key={c}
                type="button"
                className={`remark-cover${coverage.includes(c) ? ' on' : ''}`}
                onClick={() => setCoverage((list) => (list.includes(c) ? list.filter((x) => x !== c) : [...list, c]))}
              >
                {c}
              </button>
            ))}
          </div>
        </FieldGroup>
        <RefCodes samples={samples} refs={refs} setRefs={setRefs} />
        <Field label="Prompt" hint={student ? 'optional' : 'what the remark should say'}>
          <textarea
            className="field"
            rows={4}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder={student ? 'e.g. mention how she has grown as a class monitor' : 'e.g. a quiet pupil who has grown in confidence in Maths and helps classmates'}
          />
        </Field>
        <FieldGroup label="Drafts">
          <div className="seg">
            {[1, 2, 3, 4].map((n) => (
              <button key={n} type="button" className={count === n ? 'on' : ''} onClick={() => setCount(n)}>
                {n}
              </button>
            ))}
          </div>
        </FieldGroup>
        <div className="flex flex-wrap items-center gap-3">
          <button type="button" className="btn btn-primary" disabled={!canCook} onClick={cook}>
            {running || starting ? 'Cooking…' : `Cook ${count} ${count === 1 ? 'draft' : 'drafts'}`}
          </button>
          {!student && !prompt.trim() && !refs.length && (
            <span className="text-xs" style={{ color: 'var(--ink-faint)' }}>
              Pick a student, write a prompt or add a reference.
            </span>
          )}
        </div>
        {error && <p className="font-mono text-xs" style={{ color: 'var(--overdue)' }}>{error}</p>}
      </section>

      <section className="min-w-0 space-y-3">
        <p className="label">{student ? `Drafts for ${student.preferredName || student.fullName}` : 'Studio drafts'}</p>
        {running && (
          <div className="remark-card panel">
            <p className="text-sm" style={{ color: 'var(--ink-soft)' }}>
              Cooking {count} {count === 1 ? 'draft' : 'drafts'}…
            </p>
          </div>
        )}
        {job?.status === 'error' && (
          <div className="remark-card panel">
            <p className="text-sm" style={{ color: 'var(--overdue)' }}>
              {job.error}{' '}
              <button type="button" className="underline" onClick={() => act(() => api.dismissRemarkJob(key))}>
                Dismiss
              </button>
            </p>
          </div>
        )}
        {store && !drafts.length && !running && (
          <p className="text-sm" style={{ color: 'var(--ink-soft)' }}>
            {student ? 'No drafts for this student yet.' : 'No studio drafts yet. Cooked drafts show here.'}
          </p>
        )}
        <ul className="space-y-2">
          {drafts.map((d) => (
            <DraftRow key={d.id} draft={d} onDelete={() => act(() => api.deleteRemark(d.id))} />
          ))}
        </ul>
        {student && drafts.length > 0 && (
          <p className="text-xs" style={{ color: 'var(--ink-faint)' }}>
            Edit, refine and submit these in the class's Remarks tab.
          </p>
        )}
      </section>
    </div>
  )
}

function DraftRow({ draft, onDelete }: { draft: { text: string; tone?: string; codes?: string[]; prompt?: string }; onDelete: () => void }) {
  const [copied, setCopied] = useState(false)
  return (
    <li className="remark-card panel">
      <p className="whitespace-pre-wrap text-[0.95rem] leading-relaxed">{draft.text}</p>
      <div className="flex flex-wrap items-center gap-2 text-xs">
        {draft.tone && <span className="lib-chip">{draft.tone}</span>}
        {draft.codes?.map((c) => (
          <span key={c} className="lib-chip mono" title="Referenced sample">
            {c}
          </span>
        ))}
        <span className="mono" style={{ color: 'var(--ink-faint)' }}>
          {draft.text.trim().split(/\s+/).length} words
        </span>
        {draft.prompt && (
          <span className="min-w-0 max-w-[24rem] truncate" style={{ color: 'var(--ink-faint)' }} title={draft.prompt}>
            “{draft.prompt}”
          </span>
        )}
        <button
          type="button"
          className="btn ml-auto !px-2.5 !py-1 text-xs"
          onClick={() => {
            void navigator.clipboard?.writeText(draft.text)
            setCopied(true)
            setTimeout(() => setCopied(false), 1500)
          }}
        >
          {copied ? 'Copied' : 'Copy'}
        </button>
        <button type="button" className="btn btn-delete !px-2" aria-label="Delete this draft" onClick={onDelete}>
          <IconTrash />
        </button>
      </div>
    </li>
  )
}

// ---- sample store ----

function SampleStore({
  samples,
  setSamples,
  load,
  setError,
  refs,
  onUse,
}: {
  samples: RemarkSample[] | null
  setSamples: (fn: (s: RemarkSample[] | null) => RemarkSample[] | null) => void
  load: () => Promise<void>
  setError: (e: string | null) => void
  refs: string[]
  onUse: (code: string) => void
}) {
  const [paste, setPaste] = useState('')
  const [tone, setTone] = useState('')
  const [kind, setKind] = useState<Kind>('')
  const [note, setNote] = useState('')
  const [busy, setBusy] = useState(false)
  const [added, setAdded] = useState<string | null>(null)
  const [q, setQ] = useState('')
  const [toneFilter, setToneFilter] = useState('')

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
    return (samples ?? []).filter(
      (s) => (!toneFilter || s.tone === toneFilter) && w.every((x) => `${remarkSampleCode(s.id)} ${s.text} ${s.note ?? ''}`.toLowerCase().includes(x))
    )
  }, [samples, q, toneFilter])

  async function add() {
    setBusy(true)
    setError(null)
    try {
      const res = await api.addRemarkSamples({ texts, tone: tone || undefined, kind: kind || undefined, note: note.trim() || undefined })
      setAdded(`Added ${res.added}${res.skipped ? ` · ${res.skipped} already in the store` : ''}.`)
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
        <SearchField className="field" value={q} onChange={setQ} placeholder="Search samples by text, note or code…" aria-label="Search samples" />
        {samples && shown.length === 0 && (
          <p className="text-sm" style={{ color: 'var(--ink-soft)' }}>
            {samples.length ? 'No sample matches.' : 'No samples yet. Paste some on the left; until then drafts follow the built-in style.'}
          </p>
        )}
        <ul className="space-y-2">
          {shown.map((s) => {
            const code = remarkSampleCode(s.id)
            return (
              <SampleRow
                key={s.id}
                sample={s}
                code={code}
                used={refs.includes(code)}
                full={refs.length >= MAX_REFS}
                onUse={() => onUse(code)}
                onChange={(p) => update(s.id, p)}
                onDelete={() => remove(s.id)}
              />
            )
          })}
        </ul>
      </section>
    </div>
  )
}

function SampleRow({
  sample,
  code,
  used,
  full,
  onUse,
  onChange,
  onDelete,
}: {
  sample: RemarkSample
  code: string
  used: boolean
  full: boolean
  onUse: () => void
  onChange: (p: Partial<RemarkSample>) => void
  onDelete: () => void
}) {
  const [text, setText] = useState(sample.text)
  const [copied, setCopied] = useState(false)
  useEffect(() => setText(sample.text), [sample.text])
  return (
    <li className="remark-card panel">
      <textarea className="remark-text" value={text} rows={Math.max(2, Math.ceil(text.length / 140))} onChange={(e) => setText(e.target.value)} onBlur={() => text.trim() && text.trim() !== sample.text && onChange({ text: text.trim() })} />
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <button
          type="button"
          className="mono studio-code"
          title="Copy the code"
          onClick={() => {
            copyCode(code)
            setCopied(true)
            setTimeout(() => setCopied(false), 1200)
          }}
        >
          {copied ? 'Copied' : code}
        </button>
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
        <button type="button" className="btn ml-auto !px-2.5 !py-1 text-xs" disabled={used || full} onClick={onUse} title={full && !used ? `Up to ${MAX_REFS} references` : undefined}>
          {used ? 'Referenced' : 'Use in generator'}
        </button>
        <button type="button" className="btn btn-delete !px-2" aria-label="Delete this sample" onClick={onDelete}>
          <IconTrash />
        </button>
      </div>
    </li>
  )
}
