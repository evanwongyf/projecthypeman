import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Field } from '../Field'
import { arrange, printOpts, worksheetHtml, WORKSHEET_FONTS, type Arrangement, type HeaderFields, type WorksheetFont, type WorksheetJob } from '../../lib/worksheet'
import { useData } from '../../lib/data-context'
import { ArrangeQuestions } from './ArrangeQuestions'
import { HeaderFieldsPicker } from './HeaderFields'
import { ChefScene } from './ChefScene'
import { clock, Elapsed, took } from './timer'
import { worksheetCode } from '../../lib/codes'
import { VersionHistory } from '../VersionHistory'

/**
 * One project, opened in the library: its header, print options, the time it
 * took, print and open buttons, the copilot for changes, and the A4 preview.
 */
export function ProjectPanel({ id, onChanged }: { id: string; onChanged: () => void }) {
  const [job, setJob] = useState<WorksheetJob | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [draft, setDraft] = useState('')
  const [localStart, setLocalStart] = useState<number | null>(null)
  // Questions moved or removed but not yet saved: the preview shows them.
  const [plan, setPlan] = useState<Arrangement | null>(null)
  const [arranging, setArranging] = useState(false)
  const logoAt = useData().data.settings.logoAt
  const poll = useRef<number | null>(null)
  const alive = useRef(true)

  const check = useCallback(
    async (pid: string) => {
      try {
        const res = await fetch(`/api/worksheets/${pid}`, { credentials: 'same-origin', cache: 'no-store' })
        const data = (await res.json()) as WorksheetJob
        if (!res.ok) throw new Error((data as { error?: string }).error ?? 'Could not open the project.')
        if (!alive.current) return
        setJob(data)
        if (data.status === 'pending' || data.status === 'running') poll.current = window.setTimeout(() => check(pid), 3000)
        else {
          setLocalStart(null)
          onChanged()
        }
      } catch (err) {
        if (alive.current) setError(err instanceof Error ? err.message : 'Could not open the project.')
      }
    },
    [onChanged]
  )

  useEffect(() => {
    alive.current = true
    setJob(null)
    setError(null)
    setPlan(null)
    setArranging(false)
    check(id)
    return () => {
      alive.current = false
      if (poll.current) window.clearTimeout(poll.current)
    }
  }, [id, check])

  async function patch(body: Record<string, unknown>): Promise<boolean> {
    const res = await fetch(`/api/worksheets/${id}`, {
      method: 'PATCH',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
    if (res.ok) {
      setJob((await res.json()) as WorksheetJob)
      onChanged()
      return true
    }
    const data = (await res.json().catch(() => ({}))) as { error?: string }
    setError(data.error ?? 'Could not save that change.')
    return false
  }

  async function ask() {
    const message = draft.trim()
    if (!job || !message) return
    setDraft('')
    setError(null)
    setLocalStart(Date.now())
    setJob({ ...job, status: 'running', task: 'edit', chat: [...(job.chat ?? []), { role: 'user', text: message, at: new Date().toISOString() }] })
    const res = await fetch('/.netlify/functions/worksheet-edit-background', {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, message }),
    })
    if (!res.ok && res.status !== 202) return setError('Could not send that to the copilot.')
    poll.current = window.setTimeout(() => check(id), 3500)
  }

  const look = printOpts(job?.spec, logoAt)
  const marks = look.marks !== false
  const font: WorksheetFont = look.font ?? 'pixel'
  const english = job?.spec?.subject === 'english' || job?.worksheet?.subject === 'english'
  // Unset, maths questions are boxed and English ones are not.
  const boxes = look.boxes ?? !english
  const showSubtitle = look.showSubtitle !== false
  const logo = job?.spec?.logo !== false
  const busy = job?.status === 'pending' || job?.status === 'running'
  const editing = busy && job?.task === 'edit'
  const tag = `${job?.spec?.level ?? 'P6'} · MATHS`
  const shown = job?.worksheet && plan ? arrange(job.worksheet, plan) : job?.worksheet
  const preview = shown ? worksheetHtml(shown, job?.title ?? '', job?.subtitle ?? '', tag, look) : null

  // Print options are applied straight away on screen and saved with the project.
  function setDisplay(next: { marks?: boolean; font?: WorksheetFont; boxes?: boolean; showSubtitle?: boolean; fields?: HeaderFields; logo?: boolean }) {
    if (!job) return
    setJob({ ...job, spec: { ...job.spec!, ...next } })
    patch({ display: next })
  }

  function open(print: boolean) {
    if (!job?.worksheet) return
    const w = window.open('', '_blank')
    if (!w) return setError('Allow pop-ups for this site to open the worksheet.')
    w.document.write(worksheetHtml(shown ?? job.worksheet, job.title ?? 'Worksheet', job.subtitle ?? '', tag, look))
    w.document.close()
    // The page splits itself onto A4 sheets once its fonts load; print after that.
    if (print) {
      let tries = 0
      const go = () => (w.document.documentElement.dataset.paged || ++tries > 80 ? setTimeout(() => w.print(), 200) : setTimeout(go, 150))
      go()
    }
  }

  if (!job) return <p className="label px-4 py-6">{error ?? 'opening project…'}</p>

  if (busy && job.task !== 'edit')
    return (
      <div className="grid items-center gap-4 p-4 sm:grid-cols-[14rem_1fr]">
        <div className="cook-stage cooking">
          <ChefScene state="cooking" />
        </div>
        <div className="space-y-1">
          <p className="font-semibold">Still cooking…</p>
          <p className="text-sm" style={{ color: 'var(--ink-soft)' }}>
            ⏱ <Elapsed job={job} localStart={null} /> so far. It opens here by itself when it's ready.
          </p>
        </div>
      </div>
    )

  const ms = took(job)

  return (
    <div className="grid gap-4 p-4 xl:grid-cols-[minmax(0,1fr)_22rem]">
      <div className="min-w-0 space-y-4">
        {job.status === 'error' && <p className="text-sm" style={{ color: 'var(--overdue)' }}>{job.error ?? 'Something went wrong.'}</p>}
        {preview ? (
          <section className="panel overflow-hidden">
            <div className="flex items-center justify-between border-b px-4 py-2 hairline">
              <h3 className="label">preview</h3>
              <span className="text-xs" style={{ color: plan ? 'var(--accent)' : 'var(--ink-faint)' }}>
                {plan ? 'new order, not saved yet' : 'worksheet first, answer key after'}
              </span>
            </div>
            <iframe title="Worksheet preview" srcDoc={preview} className="block h-[80vh] w-full" style={{ background: '#e9e9e9' }} />
          </section>
        ) : (
          job.status !== 'error' && <p className="label">no worksheet in this project yet</p>
        )}
      </div>

      <aside className="space-y-4">
        <section className="panel space-y-3 p-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="label">project</h3>
            {ms != null && (
              <span className="text-xs" style={{ color: 'var(--ink-faint)' }}>
                ⏱ {job.status === 'error' ? 'stopped after' : job.chat?.length ? 'last change took' : 'cooked in'} <span className="mono">{clock(ms)}</span>
              </span>
            )}
          </div>
          <p className="text-xs" style={{ color: 'var(--ink-faint)' }}>
            Worksheet code <span className="mono font-semibold" style={{ color: 'var(--ink)' }}>{worksheetCode(job.id)}</span>
          </p>
          <Field label="Project name">
            <input key={`${job.id}-p-${job.projectName}`} className="field" defaultValue={job.projectName} onBlur={(e) => e.target.value.trim() && e.target.value !== job.projectName && patch({ projectName: e.target.value })} />
          </Field>
          <Field label="Worksheet title">
            <input key={`${job.id}-t-${job.title}`} className="field" defaultValue={job.title} disabled={busy} onBlur={(e) => e.target.value !== job.title && patch({ title: e.target.value })} />
          </Field>
          <Field label="Subtitle">
            <input key={`${job.id}-s-${job.subtitle}`} className="field" defaultValue={job.subtitle} disabled={busy} onBlur={(e) => e.target.value !== job.subtitle && patch({ subtitle: e.target.value })} />
          </Field>
          <div className="flex flex-wrap gap-x-6 gap-y-3">
            <div>
              <p className="label mb-1.5">marks</p>
              <div className="seg">
                <button type="button" className={marks ? 'on' : ''} onClick={() => setDisplay({ marks: true })}>
                  On
                </button>
                <button type="button" className={marks ? '' : 'on'} onClick={() => setDisplay({ marks: false })}>
                  Off
                </button>
              </div>
            </div>
            <div>
              <p className="label mb-1.5">question boxes</p>
              <div className="seg">
                <button type="button" className={boxes ? 'on' : ''} onClick={() => setDisplay({ boxes: true })}>
                  On
                </button>
                <button type="button" className={boxes ? '' : 'on'} onClick={() => setDisplay({ boxes: false })}>
                  Off
                </button>
              </div>
            </div>
            <div>
              <p className="label mb-1.5">subtitle in header</p>
              <div className="seg">
                <button type="button" className={showSubtitle ? 'on' : ''} onClick={() => setDisplay({ showSubtitle: true })}>
                  On
                </button>
                <button type="button" className={showSubtitle ? '' : 'on'} onClick={() => setDisplay({ showSubtitle: false })}>
                  Off
                </button>
              </div>
            </div>
            <div>
              <p className="label mb-1.5">school logo</p>
              {logoAt ? (
                <div className="seg">
                  <button type="button" className={logo ? 'on' : ''} onClick={() => setDisplay({ logo: true })}>
                    On
                  </button>
                  <button type="button" className={logo ? '' : 'on'} onClick={() => setDisplay({ logo: false })}>
                    Off
                  </button>
                </div>
              ) : (
                <Link to="/settings?tab=worksheets" className="text-xs underline" style={{ color: 'var(--ink-soft)' }}>
                  Upload one in Settings
                </Link>
              )}
            </div>
            <div>
              <p className="label mb-1.5">font</p>
              <div className="seg">
                {WORKSHEET_FONTS.map((f) => (
                  <button key={f.id} type="button" className={font === f.id ? 'on' : ''} onClick={() => setDisplay({ font: f.id })}>
                    {f.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div>
            <p className="label mb-1.5">header blanks</p>
            <HeaderFieldsPicker value={job.spec?.fields} marks={marks} onChange={(fields) => setDisplay({ fields })} />
          </div>
          {job.worksheet && (
            <div className="grid grid-cols-2 gap-2">
              <button type="button" className="btn btn-primary justify-center" onClick={() => open(true)} disabled={editing}>
                Save PDF / print
              </button>
              <button type="button" className="btn justify-center" onClick={() => open(false)} disabled={editing}>
                Open in tab
              </button>
            </div>
          )}
          {error && <p className="font-mono text-xs" style={{ color: 'var(--overdue)' }}>{error}</p>}
        </section>

        {job.worksheet && (
          <section className="panel space-y-3 p-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="label">questions</h3>
              <button type="button" className="btn btn-ghost !py-1 text-xs" aria-expanded={arranging} onClick={() => {
                  // Closing leaves any unsaved order behind.
                  if (arranging) setPlan(null)
                  setArranging(!arranging)
                }}>
                {arranging ? 'Close' : 'Move or remove'}
              </button>
            </div>
            {arranging ? (
              <ArrangeQuestions ws={job.worksheet} disabled={busy} onPreview={setPlan} onSave={(p) => patch({ arrange: p })} />
            ) : (
              <p className="text-xs" style={{ color: 'var(--ink-faint)' }}>
                Reorder questions, move them between sections or take some out. The numbering, marks and answer key follow.
              </p>
            )}
          </section>
        )}

        {job.worksheet && (
          <section className="panel flex flex-col p-4">
            <div className="mb-2 flex items-center justify-between gap-2">
              <h3 className="label">copilot</h3>
              {!!job.versions?.length && (
                <div className="flex items-center gap-1">
                  <button type="button" className="btn btn-ghost !py-1 text-xs" disabled={busy} onClick={() => patch({ restore: 0 })} title={`Undo “${job.versions[0].note}”`}>
                    Undo last change
                  </button>
                  <VersionHistory disabled={busy} versions={job.versions.map((v) => ({ at: v.at, text: `Before “${v.note}”` }))} onRestore={(restore) => patch({ restore })} />
                </div>
              )}
            </div>
            <div className="max-h-[22rem] space-y-2 overflow-y-auto">
              {!job.chat?.length && (
                <p className="text-xs" style={{ color: 'var(--ink-faint)' }}>
                  Ask for any change: “make Q3 harder”, “swap the names to Malay names”, “add a Section C with 3 long questions on ratio”, “change all money to cents”.
                </p>
              )}
              {job.chat?.map((m, i) => (
                <div key={i} className={`ws-msg ${m.role}`}>
                  {m.text}
                </div>
              ))}
              {editing && (
                <div className="ws-msg assistant ws-typing">
                  Making that change… <Elapsed job={job} localStart={localStart} />
                </div>
              )}
            </div>
            <form
              className="mt-3 flex gap-2"
              onSubmit={(e) => {
                e.preventDefault()
                ask()
              }}
            >
              <textarea
                className="field min-h-[2.6rem] flex-1"
                rows={2}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault()
                    ask()
                  }
                }}
                placeholder="Tell the copilot what to change…"
                disabled={busy}
              />
              <button type="submit" className="btn btn-primary self-end" disabled={busy || !draft.trim()}>
                Send
              </button>
            </form>
          </section>
        )}
      </aside>
    </div>
  )
}
