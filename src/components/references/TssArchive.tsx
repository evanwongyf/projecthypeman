import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { IconCopy } from '../Icons'
import { NativeSelect } from '../NativeSelect'
import { SearchField } from '../SearchField'
import { blockHtml, englishCss, optionsHtml, questionTextHtml } from '../../lib/english'
import { loadTss, tssChapters, TSS_LEVELS, type TssQuestion, type TssSection } from '../../lib/tss'

const PAGE = 8
const STYLE = englishCss('.tss-paper')

/**
 * The TSS English assessment books, P1 to P6: every practice and exam section
 * as printed (passage, word box, picture), each question paired with its
 * answer and the book's explanation. Each question has a UID the generator
 * can base a new section on.
 */
export function TssArchive({ copied, onCopy, initialQuery = '' }: { copied: string | null; onCopy: (uid: string) => void; initialQuery?: string }) {
  const navigate = useNavigate()
  const [all, setAll] = useState<TssSection[] | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [level, setLevel] = useState('P6')
  const [chapter, setChapter] = useState('all')
  const [source, setSource] = useState<'all' | 'practice' | 'exam'>('all')
  const [q, setQ] = useState(initialQuery)
  const [limit, setLimit] = useState(PAGE)

  useEffect(() => {
    loadTss().then(setAll, () => setError('Could not load the TSS bank.'))
  }, [])
  useEffect(() => setChapter('all'), [level])
  useEffect(() => setLimit(PAGE), [level, chapter, source, q])

  const chapters = useMemo(() => (all ? tssChapters(all, level) : []), [all, level])
  const inScope = useMemo(() => (all ?? []).filter((s) => (level === 'all' || s.level === level) && (chapter === 'all' || s.chapter === chapter) && (source === 'all' || s.source === source)), [all, level, chapter, source])
  const shown = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean)
    if (!words.length) return inScope
    return inScope.filter((s) => {
      const hay = `${s.id} ${s.title} ${s.instructions} ${s.blocks.map((b) => ('text' in b ? b.text : 'items' in b ? b.items.join(' ') : 'alt' in b ? b.alt ?? '' : '')).join(' ')} ${s.questions.map((x) => `${x.uid} ${x.text} ${x.options.join(' ')} ${x.answer}`).join(' ')}`.toLowerCase()
      return words.every((w) => hay.includes(w))
    })
  }, [inScope, q])
  const nq = useMemo(() => shown.reduce((n, s) => n + s.questions.length, 0), [shown])
  const total = useMemo(() => (all ?? []).reduce((n, s) => n + s.questions.length, 0), [all])

  if (error) return <p className="font-mono text-xs" style={{ color: 'var(--overdue)' }}>{error}</p>
  if (!all) return <p className="label">loading the TSS books…</p>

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
            <SearchField className="field" value={q} onChange={setQ} placeholder="Search passages, questions, answers, UIDs…" aria-label="Search the TSS books" />
          </label>
          {level !== 'all' && (
            <NativeSelect className="field !w-auto min-w-[14rem]" value={chapter} onChange={(e) => setChapter(e.target.value)} aria-label="Chapter">
              <option value="all">All chapters</option>
              {chapters.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </NativeSelect>
          )}
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-3">
          <div>
            <p className="label mb-1.5">level</p>
            <div className="seg flex-wrap">
              {[...TSS_LEVELS, 'all'].map((l) => (
                <button key={l} type="button" className={level === l ? 'on' : ''} onClick={() => setLevel(l)}>
                  {l === 'all' ? 'All' : l}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="label mb-1.5">from</p>
            <div className="seg">
              {(['all', 'practice', 'exam'] as const).map((s) => (
                <button key={s} type="button" className={source === s ? 'on' : ''} onClick={() => setSource(s)}>
                  {s === 'all' ? 'All' : s === 'practice' ? 'Practice' : 'Exam papers'}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <p className="label">
        {shown.length} sections · {nq} of {total} questions · TSS English P1–P6
      </p>

      {shown.slice(0, limit).map((s) => (
        <SectionCard key={s.id} s={s} copied={copied} onCopy={onCopy} onUse={(uid) => navigate(`/worksheets/generator?uid=${encodeURIComponent(uid)}`)} />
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
          Nothing matches. Try another level, chapter or search.
        </div>
      )}
    </div>
  )
}

function SectionCard({ s, copied, onCopy, onUse }: { s: TssSection; copied: string | null; onCopy: (uid: string) => void; onUse: (uid: string) => void }) {
  const [open, setOpen] = useState(false)
  const blocks = useMemo(() => s.blocks.flatMap((b) => blockHtml(b)).join(''), [s])
  const marks = s.questions.reduce((n, q) => n + (q.marks ?? 0), 0)
  const passage = s.questions.some((q) => q.inPassage)
  return (
    <section className="panel ref-q space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <span className="ref-uid mono">{s.level}</span>
        <span className="lib-chip">{s.source === 'exam' ? s.paper ?? 'Exam' : s.chapter}</span>
        <span className="lib-chip">
          {s.questions.length} {s.questions.length === 1 ? 'question' : 'questions'}
        </span>
        {marks > 0 && <span className="lib-chip hot">{marks} marks</span>}
        <span className="ml-auto text-xs" style={{ color: 'var(--ink-faint)' }}>
          TSS {s.level} English · p.{s.pages[0]}
          {s.pages.length > 1 ? `–${s.pages[s.pages.length - 1]}` : ''}
        </span>
      </div>
      <div className="ref-paper tss-paper space-y-3">
        <div>
          <p className="font-bold">{s.title}</p>
          {s.instructions && <p className="mt-1 text-[0.9em] italic">{s.instructions}</p>}
        </div>
        {blocks && <div className="tss-blocks space-y-0" dangerouslySetInnerHTML={{ __html: blocks }} />}
        <ol className="space-y-2.5">
          {s.questions.map((q) => (
            <QuestionRow key={q.uid} q={q} open={open} compact={passage && !!q.inPassage} copied={copied === q.uid} onCopy={() => onCopy(q.uid)} onUse={() => onUse(q.uid)} />
          ))}
        </ol>
      </div>
      <div className="flex flex-wrap items-center gap-2 border-t pt-3 hairline">
        <button type="button" className="btn !py-1 text-xs" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
          {open ? 'Hide answers' : 'Show answers & explanations'}
        </button>
        <button type="button" className="btn ml-auto !py-1 text-xs" onClick={() => onUse(s.questions[0]?.uid ?? '')} disabled={!s.questions.length}>
          Use this section in generator →
        </button>
      </div>
    </section>
  )
}

function QuestionRow({ q, open, compact, copied, onCopy, onUse }: { q: TssQuestion; open: boolean; compact: boolean; copied: boolean; onCopy: () => void; onUse: () => void }) {
  const text = useMemo(() => questionTextHtml(q.text), [q.text])
  const opts = useMemo(() => optionsHtml(q.options), [q.options])
  return (
    <li className={`tss-q${copied ? ' is-copied' : ''}`}>
      <div className="e-q">
        <span className="n">{q.number}.</span>
        <div className="min-w-0">
          {compact ? <div className="text-[0.88em]" style={{ opacity: 0.75 }} dangerouslySetInnerHTML={{ __html: text }} /> : <div dangerouslySetInnerHTML={{ __html: text }} />}
          {q.imgs?.map((im) => (
            <img key={im.src} src={im.src} alt={im.alt ?? ''} className="my-1.5 h-auto max-w-full" style={{ width: `${Math.min(im.w, 120)}mm` }} />
          ))}
          {opts && <div dangerouslySetInnerHTML={{ __html: opts }} />}
        </div>
        <span className="m">{q.marks ? `[${q.marks}]` : ''}</span>
      </div>
      {open && (
        <div className="tss-ans">
          <p>
            <b>Answer:</b> {q.answer || <em>not in the book</em>}
          </p>
          {q.explanation && <p className="tss-why">
              <b>Why:</b> {q.explanation}
            </p>}
        </div>
      )}
      <div className="tss-tools">
        <button type="button" className="ref-uid mono" onClick={onCopy} title="Copy UID">
          {q.uid}
          <IconCopy className="h-3 w-3" />
        </button>
        <button type="button" className="underline" onClick={onUse}>
          use in generator
        </button>
      </div>
    </li>
  )
}
