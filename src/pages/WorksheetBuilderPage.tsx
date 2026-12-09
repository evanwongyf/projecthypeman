import { useEffect, useMemo, useRef, useState } from 'react'
import { Field } from '../components/Field'
import { Fact, FactRow } from '../components/Facts'
import { IconPlus, IconTrash } from '../components/Icons'
import { PageHeader } from '../components/PageHeader'
import { Select } from '../components/Select'
import { formatStamp } from '../lib/format'
import {
  CHAPTERS,
  qtypes,
  type ProjectEntry,
  LEVELS,
  TYPE_LABEL,
  worksheetHtml,
  type Difficulty,
  type QType,
  type SpecPart,
  type SpecRow,
  type WorksheetJob,
  type WorksheetSpec,
} from '../lib/worksheet'

type Level = (typeof LEVELS)[number]
type Mode = WorksheetSpec['mode']

const MODES: [Mode, string, string][] = [
  ['topic', 'One topic', 'A full worksheet on one chapter'],
  ['mixed', 'Several topics', 'Questions spread across chapters'],
  ['custom', 'Question by question', 'Pick chapter, question type and format for each question'],
]
const DIFFS: (Difficulty | 'mixed')[] = ['easy', 'medium', 'hard', 'mixed']
const TYPES: (QType | 'mixed')[] = ['mcq', 'short', 'long', 'mixed']

const sectionName = (i: number) => `Section ${String.fromCharCode(65 + i)}`
const blankRow = (chapter: string): SpecRow => ({ chapter, chapterPart: '', concept: '', type: 'short', difficulty: 'medium' })


export function WorksheetBuilderPage() {
  const [projectName, setProjectName] = useState('')
  const [title, setTitle] = useState('')
  const [subtitle, setSubtitle] = useState('')
  const [level, setLevel] = useState<Level>('P6')
  const [mode, setMode] = useState<Mode>('topic')
  const [topic, setTopic] = useState(CHAPTERS.P6[0])
  const [topics, setTopics] = useState<string[]>([])
  const [difficulty, setDifficulty] = useState<Difficulty | 'mixed'>('medium')
  const [parts, setParts] = useState<SpecPart[]>([
    { label: 'Section A', type: 'short', count: 8, rows: [] },
    { label: 'Section B', type: 'long', count: 6, rows: [] },
  ])
  const [notes, setNotes] = useState('')

  const [job, setJob] = useState<WorksheetJob | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [projects, setProjects] = useState<ProjectEntry[]>([])
  const [draft, setDraft] = useState('')
  const poll = useRef<number | null>(null)

  const chapters = CHAPTERS[level]
  useEffect(() => {
    setTopic(CHAPTERS[level][0])
    setTopics([])
    setParts((ps) => ps.map((p) => ({ ...p, rows: p.rows.map((r) => ({ ...r, chapter: CHAPTERS[level][0], chapterPart: '' })) })))
  }, [level])
  useEffect(() => {
    loadProjects()
    return () => {
      if (poll.current) window.clearTimeout(poll.current)
    }
  }, [])

  async function loadProjects() {
    const res = await fetch('/api/worksheet-projects', { credentials: 'same-origin', cache: 'no-store' }).catch(() => null)
    if (res?.ok) setProjects((await res.json()) as ProjectEntry[])
  }

  // Question-by-question mode works on rows; seed each part with as many rows as its count.
  function switchMode(m: Mode) {
    setMode(m)
    if (m === 'custom')
      setParts((ps) => ps.map((p) => ({ ...p, rows: p.rows.length ? p.rows : Array.from({ length: Math.max(1, Math.min(p.count, 10)) }, () => ({ ...blankRow(chapters[0]), type: p.type === 'mixed' ? 'short' : p.type })) })))
  }

  const total = mode === 'custom' ? parts.reduce((n, p) => n + p.rows.length, 0) : parts.reduce((n, p) => n + p.count, 0)
  const ready = total > 0 && total <= 40 && (mode !== 'mixed' || topics.length >= 2)

  const spec: WorksheetSpec = useMemo(
    () => ({
      level,
      mode,
      topics: mode === 'topic' ? [topic] : mode === 'mixed' ? topics : [],
      difficulty,
      parts: parts.map((p) => (mode === 'custom' ? { ...p, count: p.rows.length } : { ...p, rows: [] })),
      notes,
    }),
    [level, mode, topic, topics, difficulty, parts, notes]
  )

  const updatePart = (i: number, patch: Partial<SpecPart>) => setParts((ps) => ps.map((p, j) => (j === i ? { ...p, ...patch } : p)))
  const updateRow = (i: number, r: number, patch: Partial<SpecRow>) =>
    setParts((ps) => ps.map((p, j) => (j === i ? { ...p, rows: p.rows.map((row, k) => (k === r ? { ...row, ...patch } : row)) } : p)))

  async function check(id: string) {
    try {
      const res = await fetch(`/api/worksheets/${id}`, { credentials: 'same-origin', cache: 'no-store' })
      const data = (await res.json()) as WorksheetJob
      if (!res.ok) throw new Error((data as { error?: string }).error ?? 'Could not check the worksheet.')
      setJob(data)
      if (data.status === 'pending' || data.status === 'running') poll.current = window.setTimeout(() => check(id), 3500)
      else loadProjects()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not check the worksheet.')
    }
  }

  async function generate() {
    setError(null)
    if (poll.current) window.clearTimeout(poll.current)
    const id = crypto.randomUUID()
    const t = title.trim() || (mode === 'topic' ? topic : 'Worksheet')
    const name = projectName.trim() || t
    setJob({ id, status: 'pending', task: 'generate', projectName: name, title: t, subtitle })
    const res = await fetch('/.netlify/functions/worksheet-generate-background', {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, projectName: name, title: t, subtitle: subtitle.trim(), spec }),
    })
    if (!res.ok && res.status !== 202) {
      setJob(null)
      return setError('Could not start the worksheet. Are you signed in?')
    }
    poll.current = window.setTimeout(() => check(id), 4000)
  }

  async function patch(body: Record<string, unknown>) {
    if (!job) return
    const res = await fetch(`/api/worksheets/${job.id}`, {
      method: 'PATCH',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
    if (res.ok) {
      setJob((await res.json()) as WorksheetJob)
      loadProjects()
    } else setError('Could not save that change.')
  }

  async function ask() {
    const message = draft.trim()
    if (!job || !message) return
    setDraft('')
    setError(null)
    setJob({ ...job, status: 'running', task: 'edit', chat: [...(job.chat ?? []), { role: 'user', text: message, at: new Date().toISOString() }] })
    const res = await fetch('/.netlify/functions/worksheet-edit-background', {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: job.id, message }),
    })
    if (!res.ok && res.status !== 202) return setError('Could not send that to the copilot.')
    poll.current = window.setTimeout(() => check(job.id), 4000)
  }

  async function remove(id: string) {
    if (!window.confirm('Delete this worksheet project? This cannot be undone.')) return
    await fetch(`/api/worksheets/${id}`, { method: 'DELETE', credentials: 'same-origin' })
    if (job?.id === id) setJob(null)
    loadProjects()
  }

  function openProject(id: string) {
    if (poll.current) window.clearTimeout(poll.current)
    setError(null)
    setJob({ id, status: 'pending' })
    check(id)
  }

  function open(j: WorksheetJob, print: boolean) {
    if (!j.worksheet) return
    const html = worksheetHtml(j.worksheet, j.title ?? 'Worksheet', j.subtitle ?? '', `${j.spec?.level ?? level} · MATHS`)
    const w = window.open('', '_blank')
    if (!w) return setError('Allow pop-ups for this site to open the worksheet.')
    w.document.write(html)
    w.document.close()
    // The page splits itself onto A4 sheets once its fonts load; print after that.
    if (print) {
      let tries = 0
      const go = () => (w.document.documentElement.dataset.paged || ++tries > 80 ? setTimeout(() => w.print(), 200) : setTimeout(go, 150))
      go()
    }
  }

  const busy = job?.status === 'pending' || job?.status === 'running'
  const editing = busy && job?.task === 'edit'
  const generating = busy && !editing
  const preview = job?.worksheet ? worksheetHtml(job.worksheet, job.title ?? '', job.subtitle ?? '', `${job.spec?.level ?? level} · MATHS`) : null

  return (
    <>
      <PageHeader
        title="Worksheet builder"
        meta={
          <FactRow>
            <Fact label="level">{level}</Fact>
            <Fact label="mode">{MODES.find((m) => m[0] === mode)![1]}</Fact>
            <Fact label="parts">{parts.length}</Fact>
            <Fact label="questions" tone={total > 40 ? 'var(--overdue)' : undefined}>
              {total}
            </Fact>
          </FactRow>
        }
        actions={
          <button type="button" className="btn btn-primary" onClick={generate} disabled={!ready || busy}>
            {generating ? 'Writing…' : 'Generate new worksheet'}
          </button>
        }
      />

      <div className="grid gap-6 p-5 sm:p-8 xl:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="space-y-6">
          {/* header items */}
          <section className="panel space-y-4 p-5">
            <h2 className="label">new worksheet</h2>
            <Field label="Project name" hint="only you see this; it names the saved project">
              <input className="field" value={projectName} onChange={(e) => setProjectName(e.target.value)} placeholder="e.g. 6E fractions homework week 3" />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Worksheet name" hint="shown in the title bar">
                <input className="field" value={title} onChange={(e) => setTitle(e.target.value)} placeholder={mode === 'topic' ? topic : 'e.g. Term 2 Revision'} />
              </Field>
              <Field label="Subtitle" hint="the line under the title">
                <input className="field" value={subtitle} onChange={(e) => setSubtitle(e.target.value)} placeholder="e.g. Short answer and word problems" />
              </Field>
            </div>
            <div>
              <p className="label mb-1.5">level</p>
              <div className="seg">
                {LEVELS.map((l) => (
                  <button key={l} type="button" className={level === l ? 'on' : ''} onClick={() => setLevel(l)}>
                    {l}
                  </button>
                ))}
              </div>
            </div>
            <p className="text-xs" style={{ color: 'var(--ink-faint)' }}>
              Name, class, date and score blanks are always printed under the title.
            </p>
          </section>

          {/* mode + topics */}
          <section className="panel space-y-4 p-5">
            <h2 className="label">what to cover</h2>
            <div className="grid gap-2 sm:grid-cols-3">
              {MODES.map(([m, label, hint]) => (
                <button key={m} type="button" className="pick !flex flex-col items-start gap-0.5 !p-3 text-left" aria-pressed={mode === m} onClick={() => switchMode(m)}>
                  <span className="font-semibold">{label}</span>
                  <span className="text-xs" style={{ color: 'var(--ink-faint)' }}>
                    {hint}
                  </span>
                </button>
              ))}
            </div>

            {mode === 'topic' && (
              <Field label="Chapter">
                <Select ariaLabel="Chapter" value={topic} onChange={setTopic} options={chapters.map((c, i) => ({ value: c, label: `${i + 1}. ${c}` }))} />
              </Field>
            )}
            {mode === 'mixed' && (
              <div>
                <p className="label mb-1.5">chapters · pick two or more</p>
                <div className="flex flex-wrap gap-2">
                  {chapters.map((c, i) => {
                    const on = topics.includes(c)
                    return (
                      <button
                        key={c}
                        type="button"
                        className="pick !inline-flex !w-auto !px-2.5 !py-1.5 text-xs"
                        aria-pressed={on}
                        onClick={() => setTopics((t) => (on ? t.filter((x) => x !== c) : [...t, c]))}
                      >
                        {i + 1}. {c}
                      </button>
                    )
                  })}
                </div>
              </div>
            )}
            {mode !== 'custom' && (
              <div>
                <p className="label mb-1.5">difficulty</p>
                <div className="seg">
                  {DIFFS.map((d) => (
                    <button key={d} type="button" className={difficulty === d ? 'on' : ''} onClick={() => setDifficulty(d)}>
                      {d[0].toUpperCase() + d.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </section>

          {/* parts */}
          <section className="panel space-y-4 p-5">
            <div className="flex items-center justify-between gap-3">
              <h2 className="label">parts · {parts.length}</h2>
              <button
                type="button"
                className="btn"
                onClick={() => setParts((ps) => [...ps, { label: sectionName(ps.length), type: 'short', count: 5, rows: mode === 'custom' ? [blankRow(chapters[0])] : [] }])}
                disabled={parts.length >= 6}
              >
                <IconPlus />
                Add part
              </button>
            </div>

            {parts.map((p, i) => (
              <div key={i} className="rounded border p-4" style={{ borderColor: 'var(--line)', background: 'var(--panel-2)' }}>
                <div className="flex flex-wrap items-end gap-3">
                  <Field label="Part name">
                    <input className="field w-40" value={p.label} onChange={(e) => updatePart(i, { label: e.target.value })} />
                  </Field>
                  {mode !== 'custom' && (
                    <>
                      <Field label="Question type">
                        <Select fit ariaLabel="Question type" value={p.type} onChange={(v) => updatePart(i, { type: v as SpecPart['type'] })} options={TYPES.map((t) => ({ value: t, label: TYPE_LABEL[t] }))} />
                      </Field>
                      <Field label="Questions">
                        <input className="field mono w-24" type="number" min={1} max={30} value={p.count} onChange={(e) => updatePart(i, { count: Math.max(0, Math.min(30, Number(e.target.value) || 0)) })} />
                      </Field>
                    </>
                  )}
                  <button type="button" className="btn btn-delete ml-auto !px-2" onClick={() => setParts((ps) => ps.filter((_, j) => j !== i))} disabled={parts.length <= 1} aria-label={`Remove ${p.label}`}>
                    <IconTrash className="h-3.5 w-3.5" />
                  </button>
                </div>

                {mode === 'custom' && (
                  <div className="mt-3 overflow-x-auto">
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th>#</th>
                          <th>Chapter</th>
                          <th>Question type</th>
                          <th>Extra detail</th>
                          <th>Format</th>
                          <th>Difficulty</th>
                          <th />
                        </tr>
                      </thead>
                      <tbody>
                        {p.rows.map((r, k) => (
                          <tr key={k}>
                            <td className="mono">{k + 1}</td>
                            <td className="min-w-[11rem]">
                              <Select ariaLabel="Chapter" value={r.chapter} onChange={(v) => updateRow(i, k, { chapter: v, chapterPart: '' })} options={chapters.map((c) => ({ value: c, label: c }))} />
                            </td>
                            <td className="min-w-[13rem] max-w-[18rem]">
                              <Select
                                ariaLabel="Question type"
                                value={r.chapterPart}
                                onChange={(v) => updateRow(i, k, { chapterPart: v })}
                                options={[{ value: '', label: 'Any type' }, ...qtypes(level, r.chapter).map((t) => ({ value: t.name, label: t.name }))]}
                              />
                              {r.chapterPart && (
                                <p className="mt-1 whitespace-normal text-[11px] leading-snug" style={{ color: 'var(--ink-faint)' }}>
                                  {qtypes(level, r.chapter).find((t) => t.name === r.chapterPart)?.description}
                                </p>
                              )}
                            </td>
                            <td>
                              <input className="field min-w-[9rem]" value={r.concept} onChange={(e) => updateRow(i, k, { concept: e.target.value })} placeholder="optional detail" />
                            </td>
                            <td>
                              <Select fit ariaLabel="Type" value={r.type} onChange={(v) => updateRow(i, k, { type: v as QType })} options={(['mcq', 'short', 'long'] as QType[]).map((t) => ({ value: t, label: TYPE_LABEL[t] }))} />
                            </td>
                            <td>
                              <Select fit ariaLabel="Difficulty" value={r.difficulty} onChange={(v) => updateRow(i, k, { difficulty: v as Difficulty })} options={(['easy', 'medium', 'hard'] as Difficulty[]).map((d) => ({ value: d, label: d[0].toUpperCase() + d.slice(1) }))} />
                            </td>
                            <td className="num">
                              <button type="button" className="btn btn-delete !px-2" onClick={() => updatePart(i, { rows: p.rows.filter((_, x) => x !== k) })} aria-label={`Remove question ${k + 1}`}>
                                <IconTrash className="h-3.5 w-3.5" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    <button type="button" className="btn mt-2" onClick={() => updatePart(i, { rows: [...p.rows, p.rows.length ? { ...p.rows[p.rows.length - 1] } : blankRow(chapters[0])] })}>
                      <IconPlus />
                      Add question
                    </button>
                  </div>
                )}
              </div>
            ))}
            {total > 40 && <p className="text-xs" style={{ color: 'var(--overdue)' }}>Keep it to 40 questions or fewer.</p>}
          </section>

          <section className="panel space-y-2 p-5">
            <Field label="Notes for the writer" hint="optional">
              <textarea className="field" rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="e.g. Use money contexts. Include one question on remainders. Keep numbers under 1000." />
            </Field>
          </section>
        </div>

        {/* the open project, the copilot, and every saved project */}
        <aside className="space-y-4">
          <section className="panel space-y-3 p-4">
            <h2 className="label">open project</h2>
            {!job && <p className="text-sm" style={{ color: 'var(--ink-faint)' }}>Set up a new worksheet on the left and press Generate, or open a saved project below.</p>}
            {job && job.status !== 'pending' && job.projectName !== undefined && (
              <div className="space-y-2">
                <Field label="Project name">
                  <input key={`${job.id}-p`} className="field" defaultValue={job.projectName} onBlur={(e) => e.target.value.trim() && e.target.value !== job.projectName && patch({ projectName: e.target.value })} />
                </Field>
                <Field label="Worksheet title">
                  <input key={`${job.id}-t-${job.title}`} className="field" defaultValue={job.title} disabled={busy} onBlur={(e) => e.target.value !== job.title && patch({ title: e.target.value })} />
                </Field>
                <Field label="Subtitle">
                  <input key={`${job.id}-s-${job.subtitle}`} className="field" defaultValue={job.subtitle} disabled={busy} onBlur={(e) => e.target.value !== job.subtitle && patch({ subtitle: e.target.value })} />
                </Field>
              </div>
            )}
            {generating && (
              <div className="space-y-2">
                <p className="text-sm font-medium">Writing “{job?.title}”…</p>
                <div className="hw-bar" style={{ background: 'var(--panel-3)' }}>
                  <div className="ws-progress" />
                </div>
                <p className="text-xs" style={{ color: 'var(--ink-faint)' }}>
                  Claude is writing the questions and checking every answer. It is saved as a project, so you can leave this page.
                </p>
              </div>
            )}
            {job?.status === 'error' && <p className="text-sm" style={{ color: 'var(--overdue)' }}>{job.error ?? 'Something went wrong.'}</p>}
            {job?.worksheet && (
              <div className="grid grid-cols-2 gap-2">
                <button type="button" className="btn btn-primary justify-center" onClick={() => open(job, true)} disabled={editing}>
                  Save PDF / print
                </button>
                <button type="button" className="btn justify-center" onClick={() => open(job, false)} disabled={editing}>
                  Open in tab
                </button>
              </div>
            )}
            {error && <p className="font-mono text-xs" style={{ color: 'var(--overdue)' }}>{error}</p>}
          </section>

          {job?.worksheet && (
            <section className="panel flex flex-col p-4">
              <div className="mb-2 flex items-center justify-between gap-2">
                <h2 className="label">copilot</h2>
                {!!job.versions?.length && (
                  <button type="button" className="btn btn-ghost !py-1 text-xs" disabled={busy} onClick={() => patch({ restore: 0 })} title={`Undo “${job.versions[0].note}”`}>
                    Undo last change
                  </button>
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
                {editing && <div className="ws-msg assistant ws-typing">Making that change…</div>}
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

          <section className="panel p-4">
            <h2 className="label mb-2">projects · {projects.length}</h2>
            {projects.length === 0 ? (
              <p className="text-xs" style={{ color: 'var(--ink-faint)' }}>Saved worksheets appear here.</p>
            ) : (
              <ul className="space-y-1">
                {projects.map((p) => (
                  <li key={p.id} className={`flex items-center gap-1 rounded ${job?.id === p.id ? 'ws-on' : ''}`}>
                    <button type="button" className="row-hover min-w-0 flex-1 rounded px-2 py-1.5 text-left" onClick={() => openProject(p.id)}>
                      <span className="block truncate text-sm font-medium">{p.projectName}</span>
                      <span className="block truncate text-[11px]" style={{ color: 'var(--ink-faint)' }}>
                        {p.title} · {p.status === 'done' ? formatStamp(p.updatedAt) : p.status}
                      </span>
                    </button>
                    <button type="button" className="btn btn-delete shrink-0 !px-2" onClick={() => remove(p.id)} aria-label={`Delete ${p.projectName}`}>
                      <IconTrash className="h-3.5 w-3.5" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </aside>

        {preview && (
          <section className="panel overflow-hidden xl:col-span-2">
            <div className="flex items-center justify-between border-b px-4 py-2 hairline">
              <h2 className="label">preview</h2>
              <span className="text-xs" style={{ color: 'var(--ink-faint)' }}>
                worksheet first, answer key after
              </span>
            </div>
            <iframe title="Worksheet preview" srcDoc={preview} className="block h-[80vh] w-full" style={{ background: '#e9e9e9' }} />
          </section>
        )}
      </div>
    </>
  )
}
