import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { normUid, refs, type RefQuestion } from '../../lib/references'
import { loadPsleArchive, psleAsRef } from '../../lib/psle'
import { Field } from '../Field'
import { IconPlus, IconTrash } from '../Icons'
import { Select } from '../Select'
import { useData } from '../../lib/data-context'
import { HeaderFieldsPicker } from './HeaderFields'
import {
  CHAPTERS,
  qtypes,
  LEVELS,
  TYPE_LABEL,
  WORKSHEET_FONTS,
  type HeaderFields,
  type WorksheetFont,
  type Difficulty,
  type QType,
  type SpecPart,
  type SpecRow,
  type WorksheetJob,
  type WorksheetSpec,
} from '../../lib/worksheet'
import { CookingModal } from './CookingModal'
import { EnglishSections, type EnPart } from './EnglishSections'
import { isTssUid, loadTss, type TssSection } from '../../lib/tss'
import { isStellarUid, loadStellar, stellarModels, type StellarSheet } from '../../lib/stellar'

type Level = (typeof LEVELS)[number]
type Mode = WorksheetSpec['mode']

const MODES: [Mode, string, string][] = [
  ['topic', 'One topic', 'A full worksheet on one chapter'],
  ['mixed', 'Several topics', 'Questions spread across chapters'],
  ['custom', 'Question by question', 'Pick chapter, question type and format for each question, or anchor it to a reference UID'],
]
const DIFFS: (Difficulty | 'mixed')[] = ['easy', 'medium', 'hard', 'mixed']
const TYPES: (QType | 'mixed')[] = ['mcq', 'short', 'long', 'mixed']

const sectionName = (i: number) => `Section ${String.fromCharCode(65 + i)}`
const blankRow = (chapter: string): SpecRow => ({ chapter, chapterPart: '', concept: '', type: 'short', difficulty: 'medium' })

/** What the generator tells the studio header: the summary facts and the Generate button. */
export type GeneratorSummary = { level: string; mode: string; parts: number; total: number; ready: boolean; busy: boolean }

/**
 * The worksheet set-up form. Pressing Generate locks the form (greyed, not
 * clickable) and opens the kitchen: a pixel chef cooks while the clock runs,
 * then serves the worksheet with a button to its project in the library.
 */
export function Generator({
  go,
  onSummary,
  onCooked,
  onOpenProject,
}: {
  /** Bumped by the studio header's Generate button. */
  go: number
  onSummary: (s: GeneratorSummary) => void
  /** A project was created or finished: refresh the library. */
  onCooked: () => void
  onOpenProject: (id: string) => void
}) {
  const [projectName, setProjectName] = useState('')
  const [title, setTitle] = useState('')
  const [subtitle, setSubtitle] = useState('')
  const [level, setLevel] = useState<Level>('P6')
  const [mode, setMode] = useState<Mode>('topic')
  const [topic, setTopic] = useState(CHAPTERS.P6[0])
  const [topics, setTopics] = useState<string[]>([])
  const [difficulty, setDifficulty] = useState<Difficulty | 'mixed'>('medium')
  // Several chapters or question by question: one difficulty for all, or one per chapter / per question (each Medium to start).
  const [modular, setModular] = useState(false)
  const [topicDiff, setTopicDiff] = useState<Record<string, Difficulty>>({})
  const [parts, setParts] = useState<SpecPart[]>([
    { label: 'Section A', type: 'short', count: 8, rows: [] },
    { label: 'Section B', type: 'long', count: 6, rows: [] },
  ])
  const [notes, setNotes] = useState('')
  const [diagrams, setDiagrams] = useState(true)
  const [marks, setMarks] = useState(true)
  const [font, setFont] = useState<WorksheetFont>('pixel')
  /** Unset until chosen: maths questions are boxed, English ones are not. */
  const [boxChoice, setBoxes] = useState<boolean | null>(null)
  const [showSubtitle, setShowSubtitle] = useState(true)
  const [fields, setFields] = useState<HeaderFields>({})
  const [logo, setLogo] = useState(true)
  const logoAt = useData().data.settings.logoAt
  // English worksheets are written section by section from the TSS books.
  const [subject, setSubject] = useState<'maths' | 'english'>('maths')
  const [tss, setTss] = useState<TssSection[]>([])
  const [stellar, setStellar] = useState<StellarSheet[]>([])
  const [enParts, setEnParts] = useState<EnPart[]>([])
  useEffect(() => {
    if (subject === 'english' && !tss.length) loadTss().then(setTss, () => {})
    if (subject === 'english' && !stellar.length) loadStellar().then(setStellar, () => {})
  }, [subject, tss.length, stellar.length])
  // A level's first sections when English opens (or the level changes) with none chosen yet.
  useEffect(() => {
    if (subject !== 'english' || !tss.length) return
    setEnParts((ps) => {
      // Keep the sections this level can still copy: its TSS chapters, its STELLAR sheet types.
      const fits = ps.filter((p) => (p.source === 'stellar' ? stellarModels(stellar, level, p.chapter).length > 0 || stellar.some((s) => s.level === level && s.id === p.ref) : tss.some((s) => s.level === level && s.chapter === p.chapter)))
      if (fits.length) return fits
      const first = tss.filter((s) => s.level === level && s.source === 'practice' && s.questions.length)
      const pick = (c: string) => first.find((s) => s.chapter === c)
      const chs = [...new Set(first.map((s) => s.chapter))].slice(0, 2)
      return chs.map((c, i) => ({ label: `Section ${String.fromCharCode(65 + i)}`, source: 'tss' as const, chapter: c, ref: '', count: pick(c)?.questions.length ?? 5 }))
    })
  }, [subject, tss, stellar, level])

  /** The worksheet being cooked, shown in the kitchen until it is closed. */
  const [job, setJob] = useState<WorksheetJob | null>(null)
  const [localStart, setLocalStart] = useState<number | null>(null)
  const [doneAt, setDoneAt] = useState<number | null>(null)
  const [error, setError] = useState<string | null>(null)
  const poll = useRef<number | null>(null)

  const chapters = CHAPTERS[level]

  // The teacher's reference questions, so a row can be anchored to one by its UID.
  const [refBank, setRefBank] = useState<Map<string, RefQuestion>>(new Map())
  useEffect(() => {
    // The PSLE past-year archive's UIDs work as anchors too.
    Promise.all([refs.list().catch(() => ({ questions: [] as RefQuestion[] })), loadPsleArchive().catch(() => [])])
      .then(([r, psle]) => setRefBank(new Map([...psle.map((x) => [x.uid, psleAsRef(x)] as const), ...r.questions.map((x) => [x.uid, x] as const)])))
      .catch(() => {})
  }, [])

  /** Anchors a row to a reference: fills its chapter and question type when they fit this level. */
  function anchorRow(i: number, k: number, raw: string) {
    const uid = normUid(raw)
    const ref = refBank.get(uid)
    const patch: Partial<SpecRow> = { uid: uid || undefined }
    if (ref && (CHAPTERS[level] as string[]).includes(ref.topic)) {
      patch.chapter = ref.topic
      patch.chapterPart = qtypes(level, ref.topic).some((t) => t.name === ref.qtype) ? ref.qtype : ''
    }
    if (ref) patch.type = ref.options.length ? 'mcq' : (ref.marks ?? 0) >= 3 ? 'long' : 'short'
    updateRow(i, k, patch)
  }

  // "Use in generator" from References: /worksheets/generator?uid=…, a new anchored row.
  const [params, setParams] = useSearchParams()
  const wantUid = params.get('uid')
  useEffect(() => {
    if (!wantUid || !isTssUid(wantUid.trim().toUpperCase())) return
    const uid = wantUid.trim().toUpperCase()
    loadTss().then((all) => {
      setTss(all)
      const sec = all.find((s) => s.questions.some((q) => q.uid === uid))
      if (!sec) return
      const next = new URLSearchParams(params)
      next.delete('uid')
      setParams(next, { replace: true })
      setSubject('english')
      setLevel(sec.level as Level)
      // The section the question is in, as a new worksheet section modelled on it.
      const whole = sec.questions[0]?.uid === uid
      window.setTimeout(() => setEnParts((ps) => [...ps.filter((p) => p.ref), { label: `Section ${String.fromCharCode(65 + ps.filter((p) => p.ref).length)}`, source: 'tss' as const, chapter: sec.chapter, ref: whole ? sec.id : uid, count: sec.questions.length }]), 0)
    }, () => {})
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [wantUid])
  // A STELLAR sheet (or one of its questions): a new English section modelled on the sheet.
  useEffect(() => {
    if (!wantUid || !isStellarUid(wantUid.trim())) return
    const uid = wantUid.trim().toUpperCase()
    loadStellar().then((all) => {
      const sheet = all.find((s) => s.id === uid) ?? all.find((s) => s.parts.some((p) => p.questions.some((q) => q.uid === uid)))
      const next = new URLSearchParams(params)
      next.delete('uid')
      setParams(next, { replace: true })
      if (!sheet) return
      setSubject('english')
      if ((LEVELS as readonly string[]).includes(sheet.level)) setLevel(sheet.level as Level)
      const count = sheet.parts.reduce((n, p) => n + p.questions.length, 0) || 5
      window.setTimeout(() => setEnParts((ps) => [...ps.filter((p) => p.ref), { label: `Section ${String.fromCharCode(65 + ps.filter((p) => p.ref).length)}`, source: 'stellar' as const, chapter: sheet.skill, ref: sheet.id === uid ? sheet.id : uid, count: Math.min(count, 40) }]), 0)
    }, () => {})
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [wantUid])
  useEffect(() => {
    if (!wantUid || !refBank.size || isTssUid(wantUid.trim().toUpperCase()) || isStellarUid(wantUid.trim())) return
    const ref = refBank.get(normUid(wantUid))
    const next = new URLSearchParams(params)
    next.delete('uid')
    setParams(next, { replace: true })
    if (!ref) return
    if ((LEVELS as readonly string[]).includes(ref.level) && ref.level !== level) setLevel(ref.level as Level)
    const lv = ((LEVELS as readonly string[]).includes(ref.level) ? ref.level : level) as Level
    const fits = (CHAPTERS[lv] as string[]).includes(ref.topic)
    const row: SpecRow = {
      chapter: fits ? ref.topic : CHAPTERS[lv][0],
      chapterPart: fits && qtypes(lv, ref.topic).some((t) => t.name === ref.qtype) ? ref.qtype : '',
      concept: '',
      type: ref.options.length ? 'mcq' : (ref.marks ?? 0) >= 3 ? 'long' : 'short',
      difficulty: 'medium',
      uid: ref.uid,
    }
    setMode('custom')
    // After the level change has reset the rows, add the anchored one to the first part.
    window.setTimeout(() => setParts((ps) => ps.map((p, i) => (i === 0 ? { ...p, rows: [...p.rows.filter((r) => r.uid || r.concept || r.chapterPart), row] } : p))), 0)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [wantUid, refBank])
  useEffect(() => {
    setTopic(CHAPTERS[level][0])
    setTopics([])
    setParts((ps) => ps.map((p) => ({ ...p, rows: p.rows.map((r) => ({ ...r, chapter: CHAPTERS[level][0], chapterPart: '' })) })))
  }, [level])
  useEffect(
    () => () => {
      if (poll.current) window.clearTimeout(poll.current)
    },
    []
  )

  // Question-by-question mode works on rows; seed each part with as many rows as its count.
  function switchMode(m: Mode) {
    setMode(m)
    if (m === 'custom')
      setParts((ps) => ps.map((p) => ({ ...p, rows: p.rows.length ? p.rows : Array.from({ length: Math.max(1, Math.min(p.count, 10)) }, () => ({ ...blankRow(chapters[0]), type: p.type === 'mixed' ? 'short' : p.type })) })))
  }

  const english = subject === 'english'
  const boxes = boxChoice ?? !english
  const total = english ? enParts.reduce((n, p) => n + p.count, 0) : mode === 'custom' ? parts.reduce((n, p) => n + p.rows.length, 0) : parts.reduce((n, p) => n + p.count, 0)
  const ready = english ? total > 0 && total <= 80 && enParts.every((p) => p.chapter || p.ref) : total > 0 && total <= 40 && (mode !== 'mixed' || topics.length >= 2)
  const busy = job?.status === 'pending' || job?.status === 'running'

  const spec: WorksheetSpec = useMemo(
    () =>
      english
        ? {
            level,
            mode: 'topic' as const,
            topics: [...new Set(enParts.map((p) => p.chapter))],
            difficulty,
            parts: enParts.map((p) => ({ label: p.label, type: 'mixed' as const, count: p.count, rows: [], source: p.source, chapter: p.chapter, ref: p.ref || undefined })),
            notes,
            diagrams,
            marks,
            font,
            boxes,
            showSubtitle,
            fields,
            logo,
            subject: 'english' as const,
          }
        : {
      level,
      mode,
      topics: mode === 'topic' ? [topic] : mode === 'mixed' ? topics : [],
      ...mathsDifficulty(),
      parts: parts.map((p, i) =>
        mode === 'custom'
          ? {
              ...p,
              count: p.rows.length,
              // One difficulty for every question unless set per question; "mixed" takes turns.
              rows: modular ? p.rows : p.rows.map((r, k) => ({ ...r, difficulty: difficulty === 'mixed' ? (['easy', 'medium', 'hard'] as Difficulty[])[(parts.slice(0, i).reduce((n, x) => n + x.rows.length, 0) + k) % 3] : difficulty })),
            }
          : { ...p, rows: [] }
      ),
      notes,
      diagrams,
      marks,
      font,
      boxes,
      showSubtitle,
      fields,
      logo,
          },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [english, enParts, level, mode, topic, topics, difficulty, modular, topicDiff, parts, notes, diagrams, marks, font, boxes, showSubtitle, fields, logo]
  )

  /** Several chapters with a difficulty each: those, and the overall one they add up to. */
  function mathsDifficulty(): Pick<WorksheetSpec, 'difficulty' | 'topicDifficulty'> {
    if (mode !== 'mixed' || !modular) return { difficulty }
    const each = Object.fromEntries(topics.map((t) => [t, topicDiff[t] ?? 'medium'])) as Record<string, Difficulty>
    const kinds = [...new Set(Object.values(each))]
    return { difficulty: kinds.length === 1 ? kinds[0] : 'mixed', topicDifficulty: each }
  }

  useEffect(() => {
    onSummary({ level: english ? `${level} English` : level, mode: english ? 'English sections' : MODES.find((m) => m[0] === mode)![1], parts: english ? enParts.length : parts.length, total, ready, busy })
  }, [english, enParts.length, level, mode, parts.length, total, ready, busy, onSummary])

  const updatePart = (i: number, patch: Partial<SpecPart>) => setParts((ps) => ps.map((p, j) => (j === i ? { ...p, ...patch } : p)))
  const updateRow = (i: number, r: number, patch: Partial<SpecRow>) =>
    setParts((ps) => ps.map((p, j) => (j === i ? { ...p, rows: p.rows.map((row, k) => (k === r ? { ...row, ...patch } : row)) } : p)))

  async function check(id: string) {
    try {
      const res = await fetch(`/api/worksheets/${id}`, { credentials: 'same-origin', cache: 'no-store' })
      const data = (await res.json()) as WorksheetJob
      if (!res.ok) throw new Error((data as { error?: string }).error ?? 'Could not check the worksheet.')
      // A job not yet written by the background function reads as pending with no title: keep ours.
      setJob((j) => (j && j.id === id ? { ...j, ...data, title: data.title ?? j.title, projectName: data.projectName ?? j.projectName } : j))
      if (data.status === 'pending' || data.status === 'running') poll.current = window.setTimeout(() => check(id), 2500)
      else {
        setDoneAt(Date.now())
        onCooked()
      }
    } catch {
      // A blip while polling: try again rather than abandon the cook.
      poll.current = window.setTimeout(() => check(id), 4000)
    }
  }

  async function generate() {
    if (!ready || busy) return
    setError(null)
    if (poll.current) window.clearTimeout(poll.current)
    const id = crypto.randomUUID()
    setLocalStart(Date.now())
    setDoneAt(null)
    const t = title.trim() || (english ? `${level} English` : mode === 'topic' ? topic : 'Worksheet')
    const name = projectName.trim() || t
    setJob({ id, status: 'pending', task: 'generate', projectName: name, title: t, subtitle })
    const res = await fetch('/.netlify/functions/worksheet-generate-background', {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, projectName: name, title: t, subtitle: subtitle.trim(), spec }),
    }).catch(() => null)
    if (!res || (!res.ok && res.status !== 202)) {
      setJob(null)
      setLocalStart(null)
      return setError('Could not start the worksheet. Are you signed in?')
    }
    onCooked()
    poll.current = window.setTimeout(() => check(id), 3000)
  }

  // The studio header's Generate button.
  const lastGo = useRef(go)
  useEffect(() => {
    if (go === lastGo.current) return
    lastGo.current = go
    generate()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [go])

  return (
    <>
      <div className="p-5 sm:p-8">
        {error && (
          <p className="mb-4 font-mono text-xs" style={{ color: 'var(--overdue)' }}>
            {error}
          </p>
        )}
        <div className={`mx-auto max-w-5xl space-y-6${job ? ' studio-locked' : ''}`} inert={job ? true : undefined} aria-busy={busy}>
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
              <p className="label mb-1.5">subject</p>
              <div className="seg">
                <button type="button" className={!english ? 'on' : ''} onClick={() => setSubject('maths')}>
                  Maths
                </button>
                <button type="button" className={english ? 'on' : ''} onClick={() => setSubject('english')}>
                  English
                </button>
              </div>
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
            <div className="flex flex-wrap gap-x-8 gap-y-4">
              <div>
                <p className="label mb-1.5">{english ? 'drawings' : 'diagrams'}</p>
                <div className="seg">
                  <button type="button" className={diagrams ? 'on' : ''} onClick={() => setDiagrams(true)}>
                    On
                  </button>
                  <button type="button" className={diagrams ? '' : 'on'} onClick={() => setDiagrams(false)}>
                    Off
                  </button>
                </div>
              </div>
              <div>
                <p className="label mb-1.5">marks</p>
                <div className="seg">
                  <button type="button" className={marks ? 'on' : ''} onClick={() => setMarks(true)}>
                    On
                  </button>
                  <button type="button" className={marks ? '' : 'on'} onClick={() => setMarks(false)}>
                    Off
                  </button>
                </div>
              </div>
              <div>
                <p className="label mb-1.5">question boxes</p>
                <div className="seg">
                  <button type="button" className={boxes ? 'on' : ''} onClick={() => setBoxes(true)}>
                    On
                  </button>
                  <button type="button" className={boxes ? '' : 'on'} onClick={() => setBoxes(false)}>
                    Off
                  </button>
                </div>
              </div>
              <div>
                <p className="label mb-1.5">subtitle in header</p>
                <div className="seg">
                  <button type="button" className={showSubtitle ? 'on' : ''} onClick={() => setShowSubtitle(true)}>
                    On
                  </button>
                  <button type="button" className={showSubtitle ? '' : 'on'} onClick={() => setShowSubtitle(false)}>
                    Off
                  </button>
                </div>
              </div>
              <div>
                <p className="label mb-1.5">school logo</p>
                {logoAt ? (
                  <div className="seg">
                    <button type="button" className={logo ? 'on' : ''} onClick={() => setLogo(true)}>
                      On
                    </button>
                    <button type="button" className={logo ? '' : 'on'} onClick={() => setLogo(false)}>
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
                    <button key={f.id} type="button" className={font === f.id ? 'on' : ''} onClick={() => setFont(f.id)}>
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div>
              <p className="label mb-1.5">header blanks</p>
              <HeaderFieldsPicker value={fields} marks={marks} onChange={setFields} />
            </div>
            <p className="text-xs" style={{ color: 'var(--ink-faint)' }}>
              Header blanks are the lines pupils fill in under the title; add your own, such as Register No. {english ? 'Drawings on: sections get pictures and diagrams where their model has them. Off: words, posters and tables only.' : 'Diagrams are drawn where a question needs one.'} With marks off, the score box and every question's marks are left out. Question boxes off prints each question open on the page; subtitle off leaves the header as just the title. All of these can be changed later on the project in the Library.
            </p>
          </section>

          {english && (
            <>
              <section className="panel space-y-3 p-5">
                <p className="label mb-1.5">difficulty</p>
                <div className="seg">
                  {DIFFS.map((d) => (
                    <button key={d} type="button" className={difficulty === d ? 'on' : ''} onClick={() => setDifficulty(d)}>
                      {d[0].toUpperCase() + d.slice(1)}
                    </button>
                  ))}
                </div>
              </section>
              <EnglishSections level={level} tss={tss} stellar={stellar} drawings={diagrams} parts={enParts} onChange={setEnParts} />
            </>
          )}
          {/* mode + topics */}
          {!english && <section className="panel space-y-4 p-5">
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
            {mode !== 'topic' && (
              <div>
                <p className="label mb-1.5">{mode === 'mixed' ? 'difficulty per chapter' : 'difficulty per question'}</p>
                <div className="seg">
                  <button type="button" className={modular ? '' : 'on'} onClick={() => setModular(false)}>
                    Off
                  </button>
                  <button type="button" className={modular ? 'on' : ''} onClick={() => setModular(true)}>
                    On
                  </button>
                </div>
              </div>
            )}
            {(mode === 'topic' || !modular) && (
              <div>
                <p className="label mb-1.5">{mode === 'topic' ? 'difficulty' : mode === 'mixed' ? 'difficulty · every chapter' : 'difficulty · every question'}</p>
                <div className="seg">
                  {DIFFS.map((d) => (
                    <button key={d} type="button" className={difficulty === d ? 'on' : ''} onClick={() => setDifficulty(d)}>
                      {d[0].toUpperCase() + d.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {mode === 'mixed' && modular && (
              <div className="space-y-2">
                <p className="label">difficulty · each chapter</p>
                {!topics.length && (
                  <p className="text-xs" style={{ color: 'var(--ink-faint)' }}>
                    Pick chapters above to set their difficulty.
                  </p>
                )}
                {chapters
                  .filter((c) => topics.includes(c))
                  .map((c) => (
                    <div key={c} className="flex flex-wrap items-center justify-between gap-2 rounded border px-3 py-2" style={{ borderColor: 'var(--line)', background: 'var(--panel-2)' }}>
                      <span className="text-sm">
                        {chapters.indexOf(c) + 1}. {c}
                      </span>
                      <div className="seg">
                        {(['easy', 'medium', 'hard'] as Difficulty[]).map((d) => (
                          <button key={d} type="button" className={(topicDiff[c] ?? 'medium') === d ? 'on' : ''} onClick={() => setTopicDiff((m) => ({ ...m, [c]: d }))}>
                            {d[0].toUpperCase() + d.slice(1)}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
              </div>
            )}
            {mode === 'custom' && modular && (
              <p className="text-xs" style={{ color: 'var(--ink-faint)' }}>
                Set each question's difficulty in its row below (each starts at Medium).
              </p>
            )}
          </section>}

          {/* parts */}
          {!english && <section className="panel space-y-4 p-5">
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
                          {modular && <th>Difficulty</th>}
                          <th title="A reference question's UID: the new question is a close variant of it">UID anchor</th>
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
                            {modular && <td>
                              <Select fit ariaLabel="Difficulty" value={r.difficulty} onChange={(v) => updateRow(i, k, { difficulty: v as Difficulty })} options={(['easy', 'medium', 'hard'] as Difficulty[]).map((d) => ({ value: d, label: d[0].toUpperCase() + d.slice(1) }))} />
                            </td>}
                            <td className="min-w-[9.5rem]">
                              <input
                                className="field mono !w-36 uppercase"
                                value={r.uid ?? ''}
                                onChange={(e) => updateRow(i, k, { uid: e.target.value.toUpperCase() || undefined })}
                                onBlur={(e) => anchorRow(i, k, e.target.value)}
                                placeholder="e.g. P6M-7KQ2MX"
                                aria-label={`UID anchor for question ${k + 1}`}
                                style={r.uid && refBank.size && !refBank.has(normUid(r.uid)) ? { borderColor: 'var(--overdue)' } : undefined}
                              />
                              {r.uid && (refBank.get(normUid(r.uid)) ? (
                                <p className="mt-1 max-w-[14rem] whitespace-normal text-[11px] leading-snug" style={{ color: 'var(--ink-soft)' }} title={refBank.get(normUid(r.uid))!.text}>
                                  ⚓ {refBank.get(normUid(r.uid))!.source}
                                  {refBank.get(normUid(r.uid))!.number ? ` · Q${refBank.get(normUid(r.uid))!.number}` : ''}: {refBank.get(normUid(r.uid))!.text.slice(0, 70)}
                                  {refBank.get(normUid(r.uid))!.text.length > 70 ? '…' : ''}
                                </p>
                              ) : (
                                refBank.size > 0 && (
                                  <p className="mt-1 text-[11px]" style={{ color: 'var(--overdue)' }}>
                                    No reference with this UID
                                  </p>
                                )
                              ))}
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
          </section>}

          <section className="panel space-y-2 p-5">
            <Field label="Notes for the writer" hint="optional">
              <textarea className="field" rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="e.g. Use money contexts. Include one question on remainders. Keep numbers under 1000." />
            </Field>
          </section>
          <div className="flex justify-end">
            <button type="button" className="btn btn-primary" onClick={generate} disabled={!ready || busy}>
              Generate worksheet
            </button>
          </div>
        </div>
      </div>

      {job && (
        <CookingModal
          job={job}
          localStart={localStart}
          doneAt={doneAt}
          onOpen={() => {
            const id = job.id
            setJob(null)
            onOpenProject(id)
          }}
          onClose={() => setJob(null)}
        />
      )}
    </>
  )
}
