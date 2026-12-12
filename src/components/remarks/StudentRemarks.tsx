import { useCallback, useEffect, useMemo, useRef, useState, type Dispatch, type SetStateAction } from 'react'
import { api } from '../../lib/api'
import { useAuth } from '../../lib/auth-context'
import { useData } from '../../lib/data-context'
import { displayName } from '../../lib/format'
import { REMARK_COVERAGE, REMARK_TONES, type Remark, type RemarkSample, type RemarkStore, type Student } from '../../lib/types'
import { FieldGroup } from '../Field'
import { IconCheck, IconCopy, IconPlus, IconTrash, IconWand } from '../Icons'
import { VersionHistory } from '../VersionHistory'
import { RefCodes } from './RefCodes'

const words = (t: string) => t.trim().split(/\s+/).filter(Boolean).length

/** The teacher's remarks and jobs, checked every few seconds while anything is cooking. */
export function useRemarkStore() {
  const [store, setStore] = useState<RemarkStore | null>(null)
  const [error, setError] = useState<string | null>(null)
  const poll = useRef<number | undefined>(undefined)

  const refresh = useCallback(async () => {
    try {
      setStore(await api.remarks())
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not load remarks.')
    }
  }, [])
  useEffect(() => void refresh(), [refresh])

  const running = store ? Object.values(store.jobs).some((j) => j.status === 'running') : false
  useEffect(() => {
    if (!running) return
    poll.current = window.setInterval(refresh, 3000)
    return () => window.clearInterval(poll.current)
  }, [running, refresh])

  return { store, setStore, error, setError, refresh }
}

/** The job is written a moment after the request; show it straight away so polling starts. */
export function markCooking(setStore: Dispatch<SetStateAction<RemarkStore | null>>, key: string, refineId?: string) {
  setStore((s) => s && { ...s, jobs: { ...s.jobs, [key]: { status: 'running', startedAt: new Date().toISOString(), refineId } } })
}

/** Only the admin sees the Remarks Studio's samples, so only the admin can reference them by code. */
export function useSamplesForRefs(): RemarkSample[] | null {
  const { user } = useAuth()
  const [samples, setSamples] = useState<RemarkSample[]>([])
  useEffect(() => {
    if (user?.role !== 'admin') return
    api
      .remarkSamples()
      .then((r) => setSamples(r.samples))
      .catch(() => {})
  }, [user?.role])
  return user?.role === 'admin' ? samples : null
}

/** The subjects the teacher takes this student for, and whether they are the form teacher. */
function useTeaching(student: Student) {
  const { data } = useData()
  return useMemo(() => {
    const classes = data.classes.filter((c) => (c.memberIds ? c.memberIds.includes(student.id) : student.classId === c.id))
    return {
      subjects: [...new Set(classes.map((c) => c.subject.trim()).filter(Boolean))],
      form: classes.find((c) => c.isFormClass),
    }
  }, [data.classes, student])
}

export function StudentRemarks({
  student,
  store,
  refresh,
  setError,
  onCooking,
  split,
}: {
  /** Generator on the left, remarks on the right (the student's profile tab). */
  split?: boolean
  student: Student
  store: RemarkStore
  refresh: () => Promise<void>
  setError: (e: string | null) => void
  onCooking: (refineId?: string) => void
}) {
  const { subjects, form } = useTeaching(student)
  const [tone, setTone] = useState<string>(() => sessionStorage.getItem('remark-tone') ?? 'Balanced')
  const [coverage, setCoverage] = useState<string[]>(() => JSON.parse(sessionStorage.getItem('remark-coverage') ?? '[]'))
  const [count, setCount] = useState(3)
  const [prompt, setPrompt] = useState('')
  const [refs, setRefs] = useState<string[]>([])
  const samples = useSamplesForRefs()
  const job = store.jobs[student.id]
  const cooking = job?.status === 'running'
  const remarks = store.remarks.filter((r) => r.studentId === student.id)
  const submitted = remarks.find((r) => r.status === 'submitted')
  const drafts = remarks.filter((r) => r.status === 'draft')

  // The tone and coverage carry from student to student while writing a class.
  useEffect(() => sessionStorage.setItem('remark-tone', tone), [tone])
  useEffect(() => sessionStorage.setItem('remark-coverage', JSON.stringify(coverage)), [coverage])

  async function act(fn: () => Promise<unknown>) {
    setError(null)
    try {
      await fn()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.')
    }
    await refresh()
  }

  async function cook(refineId?: string, refinePrompt?: string) {
    setError(null)
    try {
      await api.cookRemarks({
        studentId: student.id,
        tone,
        coverage,
        prompt: refineId ? (refinePrompt ?? '') : prompt.trim(),
        refineId,
        count,
        sampleCodes: refs.length ? refs : undefined,
      })
      onCooking(refineId)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not start the drafts.')
    }
  }

  return (
    <section className={split ? 'grid items-start gap-6 xl:grid-cols-[minmax(0,30rem)_minmax(0,1fr)]' : 'min-w-0 space-y-5'}>
      <div className="panel space-y-4 p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <h2 className="text-xl font-semibold tracking-tight">{student.fullName}</h2>
          {subjects.length > 0 ? (
            subjects.map((s) => (
              <span key={s} className="lib-chip">
                {s}
              </span>
            ))
          ) : (
            <span className="lib-chip">no subject set</span>
          )}
          {form ? <span className="form-badge sm !mt-0">★ Form teacher</span> : <span className="lib-chip">subject teacher</span>}
        </div>

        <FieldGroup label="Tone">
          <div className="seg">
            {REMARK_TONES.map((t) => (
              <button key={t} type="button" className={tone === t ? 'on' : ''} onClick={() => setTone(t)}>
                {t}
              </button>
            ))}
          </div>
        </FieldGroup>

        <FieldGroup label="Coverage" hint="optional">
          <div className="flex flex-wrap gap-1.5">
            {REMARK_COVERAGE.map((c) => {
              const on = coverage.includes(c)
              return (
                <button key={c} type="button" className={`remark-cover${on ? ' on' : ''}`} aria-pressed={on} onClick={() => setCoverage(on ? coverage.filter((x) => x !== c) : [...coverage, c])}>
                  {c}
                </button>
              )
            })}
          </div>
        </FieldGroup>

        {samples && <RefCodes samples={samples} refs={refs} setRefs={setRefs} />}

        <label className="block">
          <span className="label">What to say</span>
          <textarea
            className="field mt-1.5"
            rows={3}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder={`e.g. ${displayName(student)} has grown in confidence this year, helps classmates in maths, needs to check work more carefully.`}
          />
        </label>

        <div className="flex flex-wrap items-center gap-3">
          <button type="button" className="btn btn-primary" disabled={cooking} onClick={() => cook()}>
            <IconWand />
            {cooking && !job.refineId ? 'Cooking…' : `Cook ${count} ${count === 1 ? 'draft' : 'drafts'}`}
          </button>
          <div className="seg" aria-label="How many drafts">
            {[1, 2, 3, 4].map((n) => (
              <button key={n} type="button" className={count === n ? 'on' : ''} onClick={() => setCount(n)}>
                {n}
              </button>
            ))}
          </div>
          <button type="button" className="btn btn-ghost" onClick={() => act(() => api.createRemark({ studentId: student.id }))}>
            <IconPlus />
            Write my own
          </button>
          <span className="text-xs" style={{ color: 'var(--ink-faint)' }}>
            Uses {displayName(student)}'s profile: characteristics, CCAs, notes, roles and points.
          </span>
        </div>

        {cooking && <p className="remark-status">{job.refineId ? 'Rewriting a draft…' : 'Cooking drafts…'} This takes about half a minute.</p>}
        {job?.status === 'error' && (
          <p className="remark-status bad">
            {job.error}{' '}
            <button type="button" className="underline" onClick={() => act(() => api.dismissRemarkJob(student.id))}>
              Dismiss
            </button>
          </p>
        )}
      </div>

      <div className="min-w-0 space-y-5">
      {submitted && (
        <div className="space-y-2">
          <p className="label">submitted · in the report book</p>
          <RemarkCard remark={submitted} busy={cooking} act={act} cook={cook} />
        </div>
      )}

      <div className="space-y-2">
        <p className="label">drafts · {drafts.length}</p>
        {drafts.length === 0 ? (
          <p className="text-sm" style={{ color: 'var(--ink-soft)' }}>
            No drafts yet. Cook some above, or write your own.
          </p>
        ) : (
          drafts.map((r) => <RemarkCard key={r.id} remark={r} busy={cooking} act={act} cook={cook} />)
        )}
      </div>
      </div>
    </section>
  )
}

function RemarkCard({
  remark,
  busy,
  act,
  cook,
}: {
  remark: Remark
  busy: boolean
  act: (fn: () => Promise<unknown>) => Promise<void>
  cook: (refineId?: string, prompt?: string) => Promise<void>
}) {
  const [text, setText] = useState(remark.text)
  const [ask, setAsk] = useState('')
  const [copied, setCopied] = useState(false)
  useEffect(() => setText(remark.text), [remark.text])
  const on = remark.status === 'submitted'

  const save = () => text.trim() !== remark.text && act(() => api.updateRemark(remark.id, { text }))
  const copy = async () => {
    await navigator.clipboard.writeText(text.trim())
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }
  const meta = [remark.tone, remark.coverage?.join(', '), remark.prompt && `“${remark.prompt}”`].filter(Boolean).join(' · ')

  return (
    <article className={`remark-card panel${on ? ' on' : ''}`}>
      <textarea className="remark-text" value={text} onChange={(e) => setText(e.target.value)} onBlur={save} rows={Math.max(2, Math.ceil(text.length / 130))} placeholder="Write the remark…" />
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs" style={{ color: 'var(--ink-faint)' }}>
        <span className="mono">{words(text)} words</span>
        {meta && <span className="min-w-0 truncate">{meta}</span>}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {on ? (
          <button type="button" className="btn btn-ghost" onClick={() => act(() => api.updateRemark(remark.id, { text, status: 'draft' }))}>
            Back to drafts
          </button>
        ) : (
          <button type="button" className="btn btn-primary" disabled={!text.trim()} onClick={() => act(() => api.updateRemark(remark.id, { text, status: 'submitted' }))}>
            <IconCheck />
            Submit
          </button>
        )}
        <button type="button" className="btn btn-ghost" onClick={copy}>
          <IconCopy />
          {copied ? 'Copied' : 'Copy'}
        </button>
        <VersionHistory
          disabled={busy}
          versions={(remark.history ?? []).map((h) => ({ at: h.at, label: h.prompt ? `“${h.prompt}”` : undefined, text: h.text }))}
          onRestore={(restore) => act(() => api.updateRemark(remark.id, { restore }))}
        />
        <button type="button" className="btn btn-delete ml-auto !px-2" aria-label="Delete this remark" onClick={() => act(() => api.deleteRemark(remark.id))}>
          <IconTrash />
        </button>
      </div>
      <form
        className="flex gap-2"
        onSubmit={async (e) => {
          e.preventDefault()
          if (!ask.trim() || busy) return
          if (text.trim() !== remark.text) await act(() => api.updateRemark(remark.id, { text }))
          await cook(remark.id, ask.trim())
          setAsk('')
        }}
      >
        <input className="field" value={ask} onChange={(e) => setAsk(e.target.value)} placeholder="Prompt further, e.g. shorter, mention her leadership as class chairperson" />
        <button type="submit" className="btn btn-ghost shrink-0" disabled={busy || !ask.trim()}>
          <IconWand />
          Rewrite
        </button>
      </form>
    </article>
  )
}


/** The Remarks tab on a student's profile: the same generator and drafts as the class's Remarks tab. */
export function StudentRemarksTab({ student }: { student: Student }) {
  const { store, setStore, error, setError, refresh } = useRemarkStore()
  return (
    <div className="space-y-3">
      {error && <p className="font-mono text-xs" style={{ color: 'var(--overdue)' }}>{error}</p>}
      {!store ? (
        <p className="label">loading remarks…</p>
      ) : (
        <StudentRemarks split student={student} store={store} refresh={refresh} setError={setError} onCooking={(refineId) => markCooking(setStore, student.id, refineId)} />
      )}
    </div>
  )
}
