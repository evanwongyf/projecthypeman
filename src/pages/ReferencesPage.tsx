import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { ConfirmModal } from '../components/ConfirmModal'
import { Fact, FactRow } from '../components/Facts'
import { IconCopy, IconTrash, IconUpload } from '../components/Icons'
import { ChefCheer } from '../components/worksheets/ChefScene'
import { Modal } from '../components/Modal'
import { PageHeader } from '../components/PageHeader'
import { Elapsed } from '../components/worksheets/timer'
import { shrinkImage } from '../lib/image'
import { compareRefs, MAX_PAGES, REF_LEVELS, REF_SUBJECTS, refs, type RefIndex, type RefQuestion, type RefUpload } from '../lib/references'
import { formatStamp } from '../lib/format'
import { CHAPTERS, qtypes, questionPreviewHtml } from '../lib/worksheet'
import { NativeSelect } from '../components/NativeSelect'
import { PsleArchive } from '../components/references/PsleArchive'
import { SearchField } from '../components/SearchField'
import { AllReferences } from '../components/references/AllReferences'
import { TssArchive } from '../components/references/TssArchive'
import { StellarArchive } from '../components/references/StellarArchive'

const REF_PAGE = 60

type Section = 'all' | 'mine' | 'psle' | 'tss' | 'stellar'
const SECTIONS: [Section, string][] = [
  ['all', 'All'],
  ['mine', 'Uploaded'],
  ['psle', 'PSLE'],
  ['tss', 'TSS'],
  ['stellar', 'STELLAR'],
]

/**
 * References: photos and screenshots of worksheet pages go in; Claude reads
 * every question, files it under a topic and question type, and gives it a
 * UID. The bank is searchable by subject, level, topic and text, and any
 * question can anchor a new one in the Worksheet Studio generator.
 */
export function ReferencesPage() {
  const navigate = useNavigate()
  const [data, setData] = useState<RefIndex | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [adding, setAdding] = useState(false)
  const [subject, setSubject] = useState('all')
  const [level, setLevel] = useState('all')
  const [topic, setTopic] = useState('all')
  const [q, setQ] = useState('')
  // Long lists draw in pages, so a phone or iPad isn't redrawing hundreds of questions at once.
  const [limit, setLimit] = useState(REF_PAGE)
  const [page, setPage] = useState<{ upload: RefUpload; n: number } | null>(null)
  const [dropUpload, setDropUpload] = useState<RefUpload | null>(null)
  const [copied, setCopied] = useState<string | null>(null)
  // All references together, the teacher's own uploads, the PSLE archive, the TSS English books and the STELLAR sheets.
  const [params, setParams] = useSearchParams()
  const raw = params.get('section')
  const section: Section = raw === 'mine' || raw === 'psle' || raw === 'tss' || raw === 'stellar' ? raw : 'all'
  const lookFor = params.get('q') ?? ''
  const goSection = (s: Section, q = '') => setParams({ ...(s === 'all' ? {} : { section: s }), ...(q ? { q } : {}) }, { replace: true })
  // Opened from All with a UID: search for it.
  useEffect(() => {
    if (section === 'mine' && lookFor) setQ(lookFor)
  }, [section, lookFor])

  const reload = useCallback(async () => {
    try {
      setData(await refs.list())
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not load references.')
    }
  }, [])
  useEffect(() => {
    reload()
  }, [reload])

  // While pages are being read, check back every few seconds.
  const reading = data?.uploads.some((u) => u.status === 'running' || u.status === 'uploading')
  useEffect(() => {
    if (!reading) return
    const t = window.setInterval(reload, 3000)
    return () => window.clearInterval(t)
  }, [reading, reload])

  const all = useMemo(() => data?.questions ?? [], [data])
  const inScope = useMemo(() => all.filter((x) => (subject === 'all' || x.subject === subject) && (level === 'all' || x.level === level)), [all, subject, level])
  const topics = useMemo(() => [...new Set([...inScope].sort(compareRefs).map((x) => x.topic))], [inScope])

  const shown = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean)
    return inScope
      .filter((x) => topic === 'all' || x.topic === topic)
      .filter((x) => words.every((w) => `${x.uid} ${x.text} ${x.options.join(' ')} ${x.source} ${x.topic} ${x.qtype} ${x.number}`.toLowerCase().includes(w)))
      .sort(compareRefs)
  }, [inScope, topic, q])

  // A new search or filter starts from the top again.
  useEffect(() => setLimit(REF_PAGE), [inScope, topic, q])

  // Grouped for reading: subject · level · topic, then question type inside.
  const groups = useMemo(() => {
    const out: { key: string; title: string; items: RefQuestion[] }[] = []
    for (const x of shown.slice(0, limit)) {
      const key = `${x.subject}|${x.level}|${x.topic}`
      const last = out[out.length - 1]
      if (last?.key === key) last.items.push(x)
      else out.push({ key, title: `${x.subject} · ${x.level} · ${x.topic}`, items: [x] })
    }
    return out
  }, [shown, limit])

  const uploadsById = useMemo(() => new Map((data?.uploads ?? []).map((u) => [u.id, u])), [data])

  async function copy(uid: string) {
    await navigator.clipboard?.writeText(uid).catch(() => {})
    setCopied(uid)
    window.setTimeout(() => setCopied((c) => (c === uid ? null : c)), 5000)
  }

  async function patchQuestion(uid: string, body: { topic?: string; qtype?: string }) {
    setData((d) => d && { ...d, questions: d.questions.map((x) => (x.uid === uid ? { ...x, ...body } : x)) })
    await refs.updateQuestion(uid, body).catch(() => reload())
  }

  return (
    <>
      <PageHeader
        title="References"
        meta={
          <FactRow>
            <Fact label="questions">{all.length}</Fact>
            <Fact label="sources">{new Set(all.map((x) => x.source)).size}</Fact>
            <Fact label="topics">{new Set(all.map((x) => `${x.level}|${x.topic}`)).size}</Fact>
          </FactRow>
        }
        actions={
          section === 'mine' && <button type="button" className="btn btn-primary" onClick={() => setAdding(true)}>
            <IconUpload />
            Add pages
          </button>
        }
      />

      <div className="space-y-5 p-5 sm:p-8">
        <nav className="section-tabs" aria-label="Reference sections">
          {SECTIONS.map(([id, name]) => (
            <button key={id} type="button" className={section === id ? 'on' : ''} onClick={() => goSection(id)} aria-current={section === id ? 'page' : undefined}>
              {name}
            </button>
          ))}
        </nav>

        {section === 'all' ? (
          <AllReferences mine={all} onOpen={(tab, uid) => goSection(tab, uid)} />
        ) : section === 'tss' ? (
          <TssArchive key={lookFor} copied={copied} onCopy={copy} initialQuery={lookFor} />
        ) : section === 'stellar' ? (
          <StellarArchive key={lookFor} copied={copied} onCopy={copy} initialQuery={lookFor} />
        ) : section === 'psle' ? (
          <PsleArchive key={lookFor} copied={copied} onCopy={copy} initialQuery={lookFor} />
        ) : (
        <>
        {/* filters */}
        <section className="panel space-y-3 p-4">
          <div className="flex flex-wrap items-center gap-3">
            <label className="lib-search">
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <circle cx="8.5" cy="8.5" r="5.5" />
                <path d="M13 13l4.5 4.5" />
              </svg>
              <SearchField className="field" value={q} onChange={setQ} placeholder="Search questions, UIDs, sources…" aria-label="Search references" />
            </label>
            <NativeSelect className="field !w-auto min-w-[12rem]" value={topic} onChange={(e) => setTopic(e.target.value)} aria-label="Topic">
              <option value="all">All topics</option>
              {topics.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </NativeSelect>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-3">
            <Seg label="subject" value={subject} options={[...REF_SUBJECTS]} onChange={(v) => (setSubject(v), setTopic('all'))} />
            <Seg label="level" value={level} options={[...REF_LEVELS]} onChange={(v) => (setLevel(v), setTopic('all'))} />
          </div>
        </section>

        {/* recent uploads and their progress */}
        {!!data?.uploads.length && (
          <section>
            <div className="bookmarks">
              <span className="bookmark">Uploads</span>
              <span className="bookmark bookmark-count">
                {data.uploads.length} {data.uploads.length === 1 ? 'fragment' : 'fragments'}
              </span>
            </div>
            <div className="panel p-3">
            <ul className="ref-uploads">
              {data.uploads.slice(0, 12).map((u) => {
                const n = all.filter((x) => x.uploadId === u.id).length
                return (
                  <li key={u.id} className="ref-upload">
                    <button type="button" className="ref-thumb" onClick={() => setPage({ upload: u, n: 0 })} aria-label={`View ${u.source}`}>
                      {u.status !== 'uploading' && <img src={refs.pageUrl(u.id, 0)} alt="" loading="lazy" />}
                    </button>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{u.source}</p>
                      <p className="truncate text-xs" style={{ color: 'var(--ink-faint)' }}>
                        {u.subject} · {u.level} · {u.pages} {u.pages === 1 ? 'page' : 'pages'}
                      </p>
                      <p className="text-xs">
                        {u.status === 'running' || u.status === 'uploading' ? (
                          <span style={{ color: 'var(--accent)' }}>
                            {u.status === 'uploading' ? 'uploading…' : 'reading pages…'} <Elapsed job={{ id: u.id, status: 'running', startedAt: u.startedAt ?? u.createdAt }} localStart={null} />
                          </span>
                        ) : u.status === 'error' ? (
                          <span style={{ color: 'var(--overdue)' }}>
                            {u.error ?? 'failed'} ·{' '}
                            <button type="button" className="underline" onClick={async () => (await refs.analyse(u.id), reload())}>
                              try again
                            </button>
                          </span>
                        ) : (
                          <span style={{ color: 'var(--ink-soft)' }}>
                            {n} {n === 1 ? 'question' : 'questions'} · {formatStamp(u.createdAt)} ·{' '}
                            <button
                              type="button"
                              className="underline"
                              title="Read the pages again, drawing every figure as code. UIDs stay the same."
                              onClick={async () => {
                                setData((d) => d && { ...d, uploads: d.uploads.map((y) => (y.id === u.id ? { ...y, status: 'running', startedAt: new Date().toISOString() } : y)) })
                                await refs.analyse(u.id)
                                reload()
                              }}
                            >
                              re-read
                            </button>
                          </span>
                        )}
                      </p>
                    </div>
                    <button type="button" className="btn btn-delete !px-2" onClick={() => setDropUpload(u)} aria-label={`Delete ${u.source}`}>
                      <IconTrash className="h-3.5 w-3.5" />
                    </button>
                  </li>
                )
              })}
            </ul>
            </div>
          </section>
        )}

        {error && <p className="font-mono text-xs" style={{ color: 'var(--overdue)' }}>{error}</p>}

        {!data ? (
          <p className="label">loading references…</p>
        ) : all.length === 0 ? (
          <div className="panel px-4 py-10 text-center">
            <p className="font-medium">No references yet</p>
            <p className="mt-1 text-sm" style={{ color: 'var(--ink-faint)' }}>
              Add photos or screenshots of worksheet pages. Each question is read, filed by topic and question type, and given a UID.
            </p>
            <button type="button" className="btn btn-primary mt-4" onClick={() => setAdding(true)}>
              <IconUpload />
              Add pages
            </button>
          </div>
        ) : (
          <>
            <p className="label">
              {shown.length} of {all.length} questions
            </p>
            {groups.map((g) => (
              <section key={g.key} className="space-y-2">
                <h2 className="ref-group">
                  {g.title} <span>{g.items.length}</span>
                </h2>
                <ul className="space-y-2">
                  {g.items.map((x) => {
                    const up = uploadsById.get(x.uploadId)
                    const isMaths = /math/i.test(x.subject) && x.level in CHAPTERS
                    return (
                      <li key={x.uid} className={`panel ref-q${copied === x.uid ? ' is-copied' : ''}`}>
                        <div className="flex flex-wrap items-center gap-2">
                          <button type="button" className="ref-uid mono" onClick={() => copy(x.uid)} title="Copy UID">
                            {x.uid}
                            <IconCopy className="h-3 w-3" />
                          </button>
                          <span className="lib-chip">{x.qtype}</span>
                          {x.hasDiagram && <span className="lib-chip">figure</span>}
                          {x.marks != null && <span className="lib-chip">{x.marks} m</span>}
                          <span className="ml-auto text-xs" style={{ color: 'var(--ink-faint)' }}>
                            {x.source}
                            {x.number ? ` · Q${x.number}` : ''} ·{' '}
                            {up ? (
                              <button type="button" className="underline" onClick={() => setPage({ upload: up, n: x.page })}>
                                page {x.page + 1}
                              </button>
                            ) : (
                              `page ${x.page + 1}`
                            )}
                          </span>
                        </div>
                        <AssembledQuestion q={x} />
                        {x.answer && (
                          <p className="mt-2 text-xs" style={{ color: 'var(--ink-soft)' }}>
                            <b>Answer:</b> {x.answer}
                          </p>
                        )}
                        <div className="mt-3 flex flex-wrap items-center gap-2 border-t pt-3 hairline">
                          {isMaths ? (
                            <>
                              <NativeSelect className="field !w-auto !py-1 text-xs" value={x.topic} onChange={(e) => patchQuestion(x.uid, { topic: e.target.value, qtype: 'Other' })} aria-label="Topic">
                                {!(CHAPTERS as Record<string, string[]>)[x.level].includes(x.topic) && <option value={x.topic}>{x.topic}</option>}
                                {(CHAPTERS as Record<string, string[]>)[x.level].map((c) => (
                                  <option key={c} value={c}>
                                    {c}
                                  </option>
                                ))}
                              </NativeSelect>
                              <NativeSelect className="field !w-auto max-w-[16rem] !py-1 text-xs" value={x.qtype} onChange={(e) => patchQuestion(x.uid, { qtype: e.target.value })} aria-label="Question type">
                                {![...qtypes(x.level, x.topic).map((t) => t.name), 'Other'].includes(x.qtype) && <option value={x.qtype}>{x.qtype}</option>}
                                {qtypes(x.level, x.topic).map((t) => (
                                  <option key={t.name} value={t.name}>
                                    {t.name}
                                  </option>
                                ))}
                                <option value="Other">Other</option>
                              </NativeSelect>
                            </>
                          ) : (
                            <>
                              <InlineText value={x.topic} label="Topic" onSave={(v) => patchQuestion(x.uid, { topic: v })} />
                              <InlineText value={x.qtype} label="Question type" onSave={(v) => patchQuestion(x.uid, { qtype: v })} />
                            </>
                          )}
                          <button type="button" className="btn ml-auto !py-1 text-xs" onClick={() => navigate(`/worksheets/generator?uid=${encodeURIComponent(x.uid)}`)}>
                            Use in generator →
                          </button>
                          <button
                            type="button"
                            className="btn btn-delete !px-2 !py-1"
                            aria-label={`Delete ${x.uid}`}
                            onClick={async () => {
                              setData((d) => d && { ...d, questions: d.questions.filter((y) => y.uid !== x.uid) })
                              await refs.deleteQuestion(x.uid).catch(() => reload())
                            }}
                          >
                            <IconTrash className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </li>
                    )
                  })}
                </ul>
              </section>
            ))}
            {shown.length > limit && (
              <div className="text-center">
                <button type="button" className="btn" onClick={() => setLimit((l) => l + REF_PAGE)}>
                  Show {Math.min(REF_PAGE, shown.length - limit)} more · {shown.length - limit} left
                </button>
              </div>
            )}
            {shown.length === 0 && (
              <div className="panel px-4 py-8 text-center text-sm" style={{ color: 'var(--ink-faint)' }}>
                Nothing matches. Try another subject, level, topic or search.
              </div>
            )}
          </>
        )}
        </>
        )}
      </div>

      {adding && <AddPages onClose={() => setAdding(false)} onStarted={reload} />}
      {page && <PageViewer upload={page.upload} n={page.n} onClose={() => setPage(null)} />}
      {dropUpload && (
        <ConfirmModal
          title={`Delete “${dropUpload.source}”?`}
          body={`Its ${dropUpload.pages} ${dropUpload.pages === 1 ? 'page' : 'pages'} and ${all.filter((x) => x.uploadId === dropUpload.id).length} questions are removed. Worksheets already made from them are kept.`}
          confirmLabel="Delete upload"
          onConfirm={async () => {
            await refs.deleteUpload(dropUpload.id)
            await reload()
          }}
          onClose={() => setDropUpload(null)}
        />
      )}
      {copied && <CopiedModal uid={copied} key={copied} onClose={() => setCopied(null)} />}
    </>
  )
}

/** "Copied!": the chef holding up a spatula, with a bar that runs down over the five seconds it shows. */
function CopiedModal({ uid, onClose }: { uid: string; onClose: () => void }) {
  return (
    <div className="copied-veil" role="status" aria-live="polite" onClick={onClose}>
      <div className="copied-card panel">
        <div className="copied-chef">
          <ChefCheer />
        </div>
        <p className="text-lg font-semibold">Copied!</p>
        <p className="mono mt-0.5 text-sm" style={{ color: 'var(--ink-soft)' }}>
          {uid}
        </p>
        <div className="copied-bar">
          <span />
        </div>
      </div>
    </div>
  )
}

function Seg({ label, value, options, onChange }: { label: string; value: string; options: string[]; onChange: (v: string) => void }) {
  return (
    <div>
      <p className="label mb-1.5">{label}</p>
      <div className="seg flex-wrap">
        <button type="button" className={value === 'all' ? 'on' : ''} onClick={() => onChange('all')}>
          All
        </button>
        {options.map((o) => (
          <button key={o} type="button" className={value === o ? 'on' : ''} onClick={() => onChange(o)}>
            {o}
          </button>
        ))}
      </div>
    </div>
  )
}

function InlineText({ value, label, onSave }: { value: string; label: string; onSave: (v: string) => void }) {
  const [v, setV] = useState(value)
  useEffect(() => setV(value), [value])
  return <input className="field !w-auto !py-1 text-xs" aria-label={label} value={v} onChange={(e) => setV(e.target.value)} onBlur={() => v.trim() && v.trim() !== value && onSave(v.trim())} />
}

/** Pick pages, name the source, choose level and subject; pages are shrunk, uploaded, then read by Claude. */
function AddPages({ onClose, onStarted }: { onClose: () => void; onStarted: () => void }) {
  const [source, setSource] = useState('')
  const [level, setLevel] = useState<string>('P6')
  const [subject, setSubject] = useState<string>('Maths')
  const [files, setFiles] = useState<File[]>([])
  const [busy, setBusy] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const input = useRef<HTMLInputElement>(null)
  const urls = useMemo(() => files.map((f) => URL.createObjectURL(f)), [files])
  useEffect(() => () => urls.forEach((u) => URL.revokeObjectURL(u)), [urls])

  const addFiles = (list: File[]) => {
    const imgs = list.filter((f) => f.type.startsWith('image/'))
    setFiles((cur) => [...cur, ...imgs].slice(0, MAX_PAGES))
    if (imgs.length < list.length) setError('Only images can be read: photos or screenshots of the pages.')
  }

  async function go() {
    if (!source.trim()) return setError('Name the source, e.g. "Rosyth 2024 SA2 Paper 1".')
    if (!files.length) return setError('Add at least one page.')
    setError(null)
    try {
      setBusy('Preparing pages…')
      const blobs = await Promise.all(files.map((f) => shrinkImage(f)))
      const up = await refs.start({ source: source.trim(), level, subject, pages: blobs.length })
      let done = 0
      setBusy(`Uploading pages… 0/${blobs.length}`)
      await Promise.all(
        blobs.map(async (b, i) => {
          await refs.putPage(up.id, i, b)
          setBusy(`Uploading pages… ${++done}/${blobs.length}`)
        })
      )
      await refs.analyse(up.id)
      onStarted()
      onClose()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not upload the pages.')
      setBusy(null)
    }
  }

  return (
    <Modal
      wide
      eyebrow="References"
      title="Add pages"
      onClose={() => !busy && onClose()}
      footer={
        <>
          <button type="button" className="btn btn-ghost" onClick={onClose} disabled={!!busy}>
            Cancel
          </button>
          <button type="button" className="btn btn-primary" onClick={go} disabled={!!busy || !files.length}>
            {busy ?? `Read ${files.length || ''} ${files.length === 1 ? 'page' : 'pages'}`}
          </button>
        </>
      }
    >
      <div className="space-y-4">
        <label className="block">
          <span className="label mb-1 block">source name</span>
          <input className="field" value={source} onChange={(e) => setSource(e.target.value)} placeholder="e.g. Rosyth 2024 SA2 Paper 1, or Shaping Maths 6A Workbook" autoFocus />
        </label>
        <div className="flex flex-wrap gap-x-6 gap-y-3">
          <div>
            <p className="label mb-1.5">level</p>
            <div className="seg flex-wrap">
              {REF_LEVELS.map((l) => (
                <button key={l} type="button" className={level === l ? 'on' : ''} onClick={() => setLevel(l)}>
                  {l}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="label mb-1.5">subject</p>
            <div className="seg flex-wrap">
              {REF_SUBJECTS.map((s) => (
                <button key={s} type="button" className={subject === s ? 'on' : ''} onClick={() => setSubject(s)}>
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div
          className="ref-drop"
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault()
            addFiles([...e.dataTransfer.files])
          }}
          onPaste={(e) => addFiles([...e.clipboardData.files])}
          tabIndex={0}
        >
          {files.length === 0 ? (
            <button type="button" className="w-full py-6 text-center" onClick={() => input.current?.click()}>
              <IconUpload className="mx-auto mb-2 h-6 w-6" />
              <span className="block font-medium">Drop page images here, paste a screenshot, or click to choose</span>
              <span className="block text-xs" style={{ color: 'var(--ink-faint)' }}>
                Up to {MAX_PAGES} pages at a time · photos are shrunk before upload
              </span>
            </button>
          ) : (
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
              {files.map((_, i) => (
                <figure key={i} className="ref-pick">
                  <img src={urls[i]} alt={`Page ${i + 1}`} />
                  <figcaption>p.{i + 1}</figcaption>
                  <button type="button" onClick={() => setFiles((fs) => fs.filter((_, j) => j !== i))} aria-label={`Remove page ${i + 1}`}>
                    ×
                  </button>
                </figure>
              ))}
              {files.length < MAX_PAGES && (
                <button type="button" className="ref-pick add" onClick={() => input.current?.click()}>
                  + add
                </button>
              )}
            </div>
          )}
          <input
            ref={input}
            type="file"
            accept="image/*"
            multiple
            hidden
            onChange={(e) => {
              addFiles([...(e.target.files ?? [])])
              e.target.value = ''
            }}
          />
        </div>
        <p className="text-xs" style={{ color: 'var(--ink-faint)' }}>
          Claude reads every question on each page, files it under a topic and question type{subject === 'Maths' && /^P\d$/.test(level) ? ' from the PSLE syllabus' : ''}, and gives it a UID you can use in the generator. Pages are read side by side, so it takes about as long as one page.
        </p>
        {error && <p className="font-mono text-xs" style={{ color: 'var(--overdue)' }}>{error}</p>}
      </div>
    </Modal>
  )
}

function PageViewer({ upload, n, onClose }: { upload: RefUpload; n: number; onClose: () => void }) {
  const [i, setI] = useState(n)
  return (
    <Modal xl eyebrow={`${upload.subject} · ${upload.level}`} title={`${upload.source} · page ${i + 1} of ${upload.pages}`} onClose={onClose}>
      <div className="space-y-3">
        <img className="mx-auto max-h-[72vh] w-auto border hairline" src={refs.pageUrl(upload.id, i)} alt={`Page ${i + 1}`} />
        {upload.pages > 1 && (
          <div className="flex justify-center gap-2">
            <button type="button" className="btn" disabled={i === 0} onClick={() => setI(i - 1)}>
              ← Previous
            </button>
            <button type="button" className="btn" disabled={i >= upload.pages - 1} onClick={() => setI(i + 1)}>
              Next →
            </button>
          </div>
        )}
      </div>
    </Modal>
  )
}

/**
 * The question as Claude converted it, put together the way a worksheet
 * prints it: text with proper fractions, the figure redrawn from its diagram
 * code, then the options. Shows what the generator will build from.
 */
function AssembledQuestion({ q }: { q: RefQuestion }) {
  const html = useMemo(() => questionPreviewHtml(q), [q])
  const status = !q.hasDiagram ? null : q.diagram ? 'drawn' : q.diagram === undefined ? 'old' : 'image'
  return (
    <div className="mt-2 space-y-1.5">
      <div className="ref-paper" dangerouslySetInnerHTML={{ __html: html }} />
      {status === 'image' && (
        <p className="text-xs" style={{ color: 'var(--ink-soft)' }}>
          <b>Figure not drawn as code</b> (the kit can't draw it faithfully), so the generator is shown the original page instead. {q.figure}
        </p>
      )}
      {status === 'old' && (
        <p className="text-xs" style={{ color: 'var(--ink-soft)' }}>
          <b>Figure:</b> {q.figure} <em className="not-italic" style={{ color: 'var(--accent)' }}>· re-read this upload to draw it</em>
        </p>
      )}
    </div>
  )
}
