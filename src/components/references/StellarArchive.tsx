import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { IconCopy } from '../Icons'
import { NativeSelect } from '../NativeSelect'
import { SearchField } from '../SearchField'
import { englishCss, optionsHtml, questionTextHtml } from '../../lib/english'
import {
  hasStreams,
  loadStellar,
  STELLAR_LEVELS,
  STELLAR_YEARS,
  stellarBlockHtml,
  stellarBook,
  stellarHay,
  stellarPage,
  stellarQuestions,
  underline,
  type StellarAnswerKind,
  type StellarPart,
  type StellarQuestion,
  type StellarSheet,
} from '../../lib/stellar'

const PAGE = 8
const STYLE = englishCss('.st-paper')
const KIND_LABEL: Record<StellarAnswerKind, string> = { exact: '', model: 'model answer', reader: 'from the reader', activity: 'activity' }

/**
 * STELLAR English learning sheets: year, then level, then (P5 and P6) Standard
 * or Foundation. Each sheet as printed (WALT, notes, passages, parts), every
 * question with an answer key, and the printed pages one click away.
 */
export function StellarArchive({ copied, onCopy, initialQuery = '' }: { copied: string | null; onCopy: (uid: string) => void; initialQuery?: string }) {
  const [all, setAll] = useState<StellarSheet[] | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [year, setYear] = useState<number>(STELLAR_YEARS[STELLAR_YEARS.length - 1])
  const [level, setLevel] = useState('P1')
  const [stream, setStream] = useState<'Std' | 'Fdn'>('Std')
  const [book, setBook] = useState('all')
  const [unit, setUnit] = useState('all')
  const [skill, setSkill] = useState('all')
  const [q, setQ] = useState(initialQuery)
  const [limit, setLimit] = useState(PAGE)

  useEffect(() => {
    loadStellar().then(
      (s) => {
        setAll(s)
        // Opened with a UID: go to its level and stream.
        const hit = initialQuery && s.find((x) => x.id === initialQuery.toUpperCase() || stellarQuestions(x).some((y) => y.uid === initialQuery.toUpperCase()))
        if (hit) {
          setYear(hit.year)
          setLevel(hit.level)
          if (hit.stream) setStream(hit.stream)
        }
      },
      () => setError('Could not load the STELLAR sheets.')
    )
  }, [initialQuery])

  const inLevel = useMemo(() => (all ?? []).filter((s) => s.year === year && s.level === level && (!hasStreams(level) || s.stream === stream)), [all, year, level, stream])
  const books = useMemo(() => [...new Set(inLevel.map((s) => s.book).filter((b): b is string => !!b))].sort(), [inLevel])
  const inBook = useMemo(() => inLevel.filter((s) => book === 'all' || s.book === book), [inLevel, book])
  const units = useMemo(() => {
    const m = new Map<number, string>()
    for (const s of inBook) if (s.unit != null && !m.has(s.unit)) m.set(s.unit, s.unitTitle)
    return [...m.entries()].sort((a, b) => a[0] - b[0])
  }, [inBook])
  const skills = useMemo(() => [...new Set(inBook.map((s) => s.skill).filter(Boolean))].sort(), [inBook])

  useEffect(() => setBook('all'), [year, level, stream])
  useEffect(() => {
    setUnit('all')
    setSkill('all')
  }, [year, level, stream, book])

  const hays = useMemo(() => new Map((all ?? []).map((s) => [s.id, stellarHay(s)])), [all])
  const shown = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean)
    return inBook.filter((s) => (unit === 'all' || String(s.unit) === unit) && (skill === 'all' || s.skill === skill) && words.every((w) => hays.get(s.id)!.includes(w)))
  }, [inBook, unit, skill, q, hays])
  useEffect(() => setLimit(PAGE), [shown])

  const nq = useMemo(() => shown.reduce((n, s) => n + stellarQuestions(s).length, 0), [shown])

  if (error) return <p className="font-mono text-xs" style={{ color: 'var(--overdue)' }}>{error}</p>
  if (!all) return <p className="label">loading the STELLAR sheets…</p>

  return (
    <div className="space-y-5">
      <style>{STYLE}</style>
      <section className="panel space-y-3 p-4">
        <div className="flex flex-wrap items-center gap-3">
          <label className="lib-search">
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <circle cx="8.5" cy="8.5" r="5.5" />
              <path d="M13 13l4.5 4.5" />
            </svg>
            <SearchField className="field" value={q} onChange={setQ} placeholder="Search sheets, WALTs, questions, answers, UIDs…" aria-label="Search the STELLAR sheets" />
          </label>
          <NativeSelect className="field !w-auto min-w-[14rem]" value={unit} onChange={(e) => setUnit(e.target.value)} aria-label="Unit">
            <option value="all">All units</option>
            {units.map(([n, t]) => (
              <option key={n} value={String(n)}>
                Unit {n}
                {t ? `: ${t}` : ''}
              </option>
            ))}
          </NativeSelect>
          <NativeSelect className="field !w-auto min-w-[11rem]" value={skill} onChange={(e) => setSkill(e.target.value)} aria-label="Skill">
            <option value="all">All skills</option>
            {skills.map((k) => (
              <option key={k} value={k}>
                {k}
              </option>
            ))}
          </NativeSelect>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-3">
          <Seg label="year" value={String(year)} options={STELLAR_YEARS.map((y) => [String(y), String(y)])} onChange={(v) => setYear(Number(v))} />
          <Seg label="level" value={level} options={STELLAR_LEVELS.map((l) => [l, l])} onChange={setLevel} />
          {hasStreams(level) && (
            <Seg
              label="stream"
              value={stream}
              options={[
                ['Std', `${level} (Std)`],
                ['Fdn', `${level} (Fdn)`],
              ]}
              onChange={(v) => setStream(v as 'Std' | 'Fdn')}
            />
          )}
          {books.length > 1 && <Seg label="book" value={book} options={[['all', 'All'], ...books.map((b) => [b, `Book ${b}`] as [string, string])]} onChange={setBook} />}
        </div>
      </section>

      <p className="label">
        {shown.length} sheets · {nq} questions · STELLAR {year} {level}
        {hasStreams(level) ? ` (${stream})` : ''}
      </p>

      {shown.slice(0, limit).map((s) => (
        <SheetCard key={s.id} s={s} copied={copied} onCopy={onCopy} />
      ))}
      {shown.length > limit && (
        <div className="text-center">
          <button type="button" className="btn" onClick={() => setLimit((l) => l + PAGE)}>
            Show {Math.min(PAGE, shown.length - limit)} more · {shown.length - limit} left
          </button>
        </div>
      )}
      {shown.length === 0 && (
        <div className="panel px-4 py-8 text-center text-sm" style={{ color: 'var(--ink-faint)' }}>
          Nothing matches. Try another level, unit or search.
        </div>
      )}
    </div>
  )
}

function Seg({ label, value, options, onChange }: { label: string; value: string; options: [string, string][]; onChange: (v: string) => void }) {
  return (
    <div>
      <p className="label mb-1.5">{label}</p>
      <div className="seg flex-wrap">
        {options.map(([v, name]) => (
          <button key={v} type="button" className={value === v ? 'on' : ''} onClick={() => onChange(v)}>
            {name}
          </button>
        ))}
      </div>
    </div>
  )
}

const html = (bs: StellarSheet['blocks']) => bs.flatMap((b) => stellarBlockHtml(b)).join('')

function SheetCard({ s, copied, onCopy }: { s: StellarSheet; copied: string | null; onCopy: (uid: string) => void }) {
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const [scans, setScans] = useState(false)
  const blocks = useMemo(() => html(s.blocks), [s])
  const qs = stellarQuestions(s)
  const pages = s.pages.length > 1 ? `pp. ${s.pages[0]}–${s.pages[s.pages.length - 1]}` : `p. ${s.pages[0]}`
  return (
    <section className="panel ref-q space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <span className="ref-uid mono">{s.code || s.level}</span>
        {s.skill && <span className="lib-chip">{s.skill}</span>}
        {s.unit != null && (
          <span className="lib-chip">
            Unit {s.unit}
            {s.unitTitle ? `: ${s.unitTitle}` : ''}
          </span>
        )}
        {qs.length > 0 && (
          <span className="lib-chip">
            {qs.length} {qs.length === 1 ? 'question' : 'questions'}
          </span>
        )}
        <span className="ml-auto text-xs" style={{ color: 'var(--ink-faint)' }}>
          {stellarBook(s)} · {pages}
        </span>
      </div>
      <div className="ref-paper st-paper space-y-3">
        <p className="font-bold">
          {s.skill}
          {s.code ? ` ${s.code}` : ''}
          {s.title ? ` · ${s.title}` : ''}
        </p>
        {s.walt.length > 0 && (
          <div className="st-walt">
            <p className="font-semibold">We Are Learning To (WALT):</p>
            <ol>
              {s.walt.map((w, i) => (
                <li key={i} dangerouslySetInnerHTML={{ __html: underline(questionTextHtml(w)) }} />
              ))}
            </ol>
          </div>
        )}
        {s.instructions && <p className="text-[0.95em] font-semibold" dangerouslySetInnerHTML={{ __html: underline(questionTextHtml(s.instructions)) }} />}
        {blocks && <div className="space-y-2.5" dangerouslySetInnerHTML={{ __html: blocks }} />}
        {s.parts.map((p, i) => (
          <PartView key={i} p={p} open={open} copied={copied} onCopy={onCopy} />
        ))}
      </div>
      {scans && (
        <div className="st-scans">
          {s.pages.map((n) => (
            <a key={n} href={stellarPage(s, n)} target="_blank" rel="noreferrer" title={`Page ${n} as printed`}>
              <img src={stellarPage(s, n)} alt={`${s.code || s.title}, page ${n}`} loading="lazy" />
              <span>p. {n}</span>
            </a>
          ))}
        </div>
      )}
      <div className="flex flex-wrap items-center gap-2 border-t pt-3 hairline">
        {qs.length > 0 && (
          <button type="button" className="btn !py-1 text-xs" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
            {open ? 'Hide answers' : 'Show answers & explanations'}
          </button>
        )}
        <button type="button" className="btn !py-1 text-xs" onClick={() => setScans((o) => !o)} aria-expanded={scans}>
          {scans ? 'Hide printed pages' : `Printed ${s.pages.length === 1 ? 'page' : 'pages'}`}
        </button>
        {qs.length > 0 && (
          <button type="button" className="btn !py-1 text-xs" onClick={() => navigate(`/worksheets/generator?uid=${encodeURIComponent(s.id)}`)} title="Write a new section like this sheet, with new pictures and diagrams">
            Use this sheet in generator →
          </button>
        )}
        <button type="button" className="ref-uid mono ml-auto" onClick={() => onCopy(s.id)} title="Copy sheet ID">
          {s.id}
          <IconCopy className="h-3 w-3" />
        </button>
      </div>
    </section>
  )
}

function PartView({ p, open, copied, onCopy }: { p: StellarPart; open: boolean; copied: string | null; onCopy: (uid: string) => void }) {
  const blocks = useMemo(() => html(p.blocks), [p])
  return (
    <div className="space-y-2.5">
      {(p.label || p.instructions) && (
        <p className="st-part">
          {p.label && <b>{p.label}</b>}
          {p.instructions && <span dangerouslySetInnerHTML={{ __html: underline(questionTextHtml(p.instructions)) }} />}
        </p>
      )}
      {blocks && <div className="space-y-2.5" dangerouslySetInnerHTML={{ __html: blocks }} />}
      {p.questions.length > 0 && (
        <ol className="space-y-2.5">
          {p.questions.map((q) => (
            <QuestionRow key={q.uid} q={q} open={open} copied={copied === q.uid} onCopy={() => onCopy(q.uid)} />
          ))}
        </ol>
      )}
    </div>
  )
}

function QuestionRow({ q, open, copied, onCopy }: { q: StellarQuestion; open: boolean; copied: boolean; onCopy: () => void }) {
  const text = useMemo(() => underline(questionTextHtml(q.text)), [q.text])
  const opts = useMemo(() => underline(optionsHtml(q.options)), [q.options])
  return (
    <li className={`tss-q${copied ? ' is-copied' : ''}`}>
      <div className="e-q">
        <span className="n">{q.number ? (/^\w{1,4}$/.test(q.number) ? `${q.number}.` : '') : ''}</span>
        <div className="min-w-0">
          {q.number && !/^\w{1,4}$/.test(q.number) && <p className="font-semibold">{q.number}</p>}
          <div dangerouslySetInnerHTML={{ __html: text }} />
          {opts && <div dangerouslySetInnerHTML={{ __html: opts }} />}
        </div>
        <span className="m" />
      </div>
      {open && (
        <div className="tss-ans">
          <p className="st-ans">
            <b>Answer{KIND_LABEL[q.kind] ? ` (${KIND_LABEL[q.kind]})` : ''}:</b> {q.answer ? <span dangerouslySetInnerHTML={{ __html: underline(questionTextHtml(q.answer)) }} /> : <em>{q.kind === 'activity' ? 'pupil’s own work' : 'none'}</em>}
          </p>
          {q.explanation && (
            <p className="tss-why">
              <b>Why:</b> {q.explanation}
            </p>
          )}
        </div>
      )}
      <div className="tss-tools">
        <button type="button" className="ref-uid mono" onClick={onCopy} title="Copy UID">
          {q.uid}
          <IconCopy className="h-3 w-3" />
        </button>
      </div>
    </li>
  )
}
