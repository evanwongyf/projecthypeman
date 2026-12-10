import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { IconCopy } from '../Icons'
import { Modal } from '../Modal'
import { NativeSelect } from '../NativeSelect'
import { loadPsleArchive, PAPER_LABEL, psleScanUrl, type PsleQuestion } from '../../lib/psle'
import { PSLE_TOPICS } from '../../lib/psle-topics'
import { questionPreviewHtml } from '../../lib/worksheet'

const PAGE = 30
const TOPIC_ORDER = Object.keys(PSLE_TOPICS)

/**
 * The PSLE past-year archive: every Mathematics question from the papers on
 * file, redrawn, with its marks, answer and worked solution, filed by topic
 * and concept. Shared by every teacher; each question has a UID the
 * generator can anchor to.
 */
export function PsleArchive({ copied, onCopy }: { copied: string | null; onCopy: (uid: string) => void }) {
  const navigate = useNavigate()
  const [all, setAll] = useState<PsleQuestion[] | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [year, setYear] = useState('all')
  const [paper, setPaper] = useState('all')
  const [topic, setTopic] = useState('all')
  const [concept, setConcept] = useState('all')
  const [by, setBy] = useState<'topic' | 'paper'>('topic')
  const [q, setQ] = useState('')
  const [limit, setLimit] = useState(PAGE)
  const [scan, setScan] = useState<{ q: PsleQuestion; page: number } | null>(null)

  useEffect(() => {
    loadPsleArchive().then(setAll, () => setError('Could not load the archive.'))
  }, [])
  useEffect(() => setLimit(PAGE), [year, paper, topic, concept, by, q])

  const years = useMemo(() => [...new Set((all ?? []).map((x) => x.year))].sort((a, b) => b - a).map(String), [all])
  const inScope = useMemo(() => (all ?? []).filter((x) => (year === 'all' || String(x.year) === year) && (paper === 'all' || x.paper === paper)), [all, year, paper])
  const concepts = useMemo(() => [...new Set(inScope.filter((x) => x.topic === topic).map((x) => x.concept))].sort(), [inScope, topic])

  const shown = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean)
    const order = { '1A': 0, '1B': 1, '2': 2 }
    const byPaper = (a: PsleQuestion, b: PsleQuestion) => b.year - a.year || order[a.paper] - order[b.paper] || Number(a.number) - Number(b.number)
    const t = (s: string) => (TOPIC_ORDER.indexOf(s) + 1 || 99)
    const c = (x: PsleQuestion) => (PSLE_TOPICS[x.topic]?.indexOf(x.concept) ?? -1) + 1 || 99
    return inScope
      .filter((x) => (topic === 'all' || x.topic === topic) && (concept === 'all' || x.concept === concept))
      .filter((x) => words.every((w) => `${x.uid} ${x.text} ${x.options.join(' ')} ${x.topic} ${x.concept} ${x.year} ${x.answer}`.toLowerCase().includes(w)))
      .sort((a, b) => (by === 'topic' ? t(a.topic) - t(b.topic) || c(a) - c(b) || byPaper(a, b) : byPaper(a, b)))
  }, [inScope, topic, concept, q, by])

  // Headings as the list runs: topic · concept, or year · paper.
  const groups = useMemo(() => {
    const out: { key: string; title: string; items: PsleQuestion[] }[] = []
    for (const x of shown.slice(0, limit)) {
      const key = by === 'topic' ? `${x.topic} · ${x.concept}` : `PSLE ${x.year} · ${PAPER_LABEL[x.paper]}`
      const last = out[out.length - 1]
      if (last?.key === key) last.items.push(x)
      else out.push({ key, title: key, items: [x] })
    }
    return out
  }, [shown, limit, by])
  const counts = useMemo(() => {
    const m = new Map<string, number>()
    for (const x of shown) {
      const key = by === 'topic' ? `${x.topic} · ${x.concept}` : `PSLE ${x.year} · ${PAPER_LABEL[x.paper]}`
      m.set(key, (m.get(key) ?? 0) + 1)
    }
    return m
  }, [shown, by])

  if (error) return <p className="font-mono text-xs" style={{ color: 'var(--overdue)' }}>{error}</p>
  if (!all) return <p className="label">loading the archive…</p>

  return (
    <div className="space-y-5">
      <section className="panel space-y-3 p-4">
        <div className="flex flex-wrap items-center gap-3">
          <label className="lib-search">
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <circle cx="8.5" cy="8.5" r="5.5" />
              <path d="M13 13l4.5 4.5" />
            </svg>
            <input className="field" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search questions, answers, UIDs…" aria-label="Search the archive" />
          </label>
          <NativeSelect className="field !w-auto min-w-[12rem]" value={topic} onChange={(e) => (setTopic(e.target.value), setConcept('all'))} aria-label="Topic">
            <option value="all">All topics</option>
            {TOPIC_ORDER.map((t) => (
              <option key={t} value={t}>
                {t} ({inScope.filter((x) => x.topic === t).length})
              </option>
            ))}
          </NativeSelect>
          {topic !== 'all' && (
            <NativeSelect className="field !w-auto min-w-[12rem]" value={concept} onChange={(e) => setConcept(e.target.value)} aria-label="Concept">
              <option value="all">All concepts</option>
              {concepts.map((c) => (
                <option key={c} value={c}>
                  {c} ({inScope.filter((x) => x.topic === topic && x.concept === c).length})
                </option>
              ))}
            </NativeSelect>
          )}
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-3">
          <Seg label="year" value={year} options={years} onChange={setYear} />
          <Seg label="paper" value={paper} options={['1A', '1B', '2']} names={{ '1A': 'P1 Booklet A', '1B': 'P1 Booklet B', '2': 'Paper 2' }} onChange={setPaper} />
          <div>
            <p className="label mb-1.5">sort by</p>
            <div className="seg">
              <button type="button" className={by === 'topic' ? 'on' : ''} onClick={() => setBy('topic')}>
                Topic &amp; concept
              </button>
              <button type="button" className={by === 'paper' ? 'on' : ''} onClick={() => setBy('paper')}>
                Year &amp; paper
              </button>
            </div>
          </div>
        </div>
      </section>

      <p className="label">
        {shown.length} of {all.length} questions · PSLE {years[years.length - 1]}–{years[0]}
      </p>

      {groups.map((g) => (
        <section key={g.key} className="space-y-2">
          <h2 className="ref-group">
            {g.title} <span>{counts.get(g.key)}</span>
          </h2>
          <ul className="space-y-2">
            {g.items.map((x) => (
              <ArchiveCard key={x.uid} q={x} copied={copied === x.uid} onCopy={() => onCopy(x.uid)} onScan={(page) => setScan({ q: x, page })} onUse={() => navigate(`/worksheets/generator?uid=${encodeURIComponent(x.uid)}`)} />
            ))}
          </ul>
        </section>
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
          Nothing matches. Try another year, paper, topic or search.
        </div>
      )}
      {scan && <ScanViewer q={scan.q} page={scan.page} onClose={() => setScan(null)} />}
    </div>
  )
}

/** Drawn figures that hold real pictures (cones, a bicycle, cupcakes, plants, map icons): these show the scan instead. */
const PICTURE_FIGS = new Set(['PSLE-9T5DJJ', 'PSLE-C5MQ88', 'PSLE-4WKDMD', 'PSLE-76AEWB', 'PSLE-EXSBDJ'])

function ArchiveCard({ q, copied, onCopy, onScan, onUse }: { q: PsleQuestion; copied: boolean; onCopy: () => void; onScan: (page: number) => void; onUse: () => void }) {
  const [open, setOpen] = useState(false)
  const html = useMemo(() => questionPreviewHtml({ ...q, number: q.number, figs: q.diagram && !PICTURE_FIGS.has(q.uid) ? undefined : q.figs }), [q])
  const working = useMemo(() => (q.working || q.workingDiagram ? questionPreviewHtml({ text: q.working + (q.workingDiagram ? '\n[FIGURE]' : ''), options: [], diagram: q.workingDiagram, diagramSize: q.workingDiagramSize }) : ''), [q])
  return (
    <li className={`panel ref-q${copied ? ' is-copied' : ''}`}>
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" className="ref-uid mono" onClick={onCopy} title="Copy UID">
          {q.uid}
          <IconCopy className="h-3 w-3" />
        </button>
        <span className="lib-chip">{q.concept}</span>
        {q.options.length > 0 && <span className="lib-chip">MCQ</span>}
        {q.hasDiagram && <span className="lib-chip">figure</span>}
        {q.marks != null && <span className="lib-chip hot">{q.marks} {q.marks === 1 ? 'mark' : 'marks'}</span>}
        <span className="ml-auto text-xs" style={{ color: 'var(--ink-faint)' }}>
          PSLE {q.year} · {PAPER_LABEL[q.paper]} · Q{q.number} ·{' '}
          {q.pages.map((p, i) => (
            <span key={p}>
              {i > 0 && ', '}
              <button type="button" className="underline" onClick={() => onScan(p)}>
                {i === 0 ? 'scan p.' : 'p.'}
                {p}
              </button>
            </span>
          ))}
        </span>
      </div>
      <div className="mt-2 space-y-1.5">
        <div className="ref-paper" dangerouslySetInnerHTML={{ __html: html }} />
        {q.hasDiagram && !q.diagram && !q.figs?.length && (
          <p className="text-xs" style={{ color: 'var(--ink-soft)' }}>
            <b>Figure:</b> {q.figure}{' '}
            <button type="button" className="underline" style={{ color: 'var(--accent)' }} onClick={() => onScan(q.pages[0])}>
              see it on the scan
            </button>
          </p>
        )}
      </div>
      <div className="mt-3 border-t pt-3 hairline">
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" className="btn !py-1 text-xs" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
            {open ? 'Hide answer' : 'Show answer & working'}
          </button>
          {!open && q.answer && (
            <span className="text-xs" style={{ color: 'var(--ink-faint)' }}>
              tap to reveal
            </span>
          )}
          <button type="button" className="btn ml-auto !py-1 text-xs" onClick={onUse}>
            Use in generator →
          </button>
        </div>
        {open && (
          <div className="mt-2 space-y-2">
            <p className="text-sm">
              <b>Answer:</b> {q.answer ? (q.options.length && /^\d$/.test(q.answer) ? `(${q.answer}) ${q.options[Number(q.answer) - 1] ?? ''}` : q.answer) : <em style={{ color: 'var(--ink-faint)' }}>not in the booklet</em>}
            </p>
            {working && <div className="ref-paper ref-working" dangerouslySetInnerHTML={{ __html: working }} />}
            {q.workingFigure && (
              <p className="text-xs" style={{ color: 'var(--ink-soft)' }}>
                <b>Model:</b> {q.workingFigure}
              </p>
            )}
          </div>
        )}
      </div>
    </li>
  )
}

function ScanViewer({ q, page, onClose }: { q: PsleQuestion; page: number; onClose: () => void }) {
  return (
    <Modal xl eyebrow={`PSLE ${q.year} · ${PAPER_LABEL[q.paper]}`} title={`Question ${q.number} · page ${page}`} onClose={onClose}>
      <img className="mx-auto max-h-[78vh] w-auto border hairline" src={psleScanUrl(q, page)} alt={`PSLE ${q.year} ${PAPER_LABEL[q.paper]} page ${page}`} />
    </Modal>
  )
}

function Seg({ label, value, options, names, onChange }: { label: string; value: string; options: string[]; names?: Record<string, string>; onChange: (v: string) => void }) {
  return (
    <div>
      <p className="label mb-1.5">{label}</p>
      <div className="seg flex-wrap">
        <button type="button" className={value === 'all' ? 'on' : ''} onClick={() => onChange('all')}>
          All
        </button>
        {options.map((o) => (
          <button key={o} type="button" className={value === o ? 'on' : ''} onClick={() => onChange(o)}>
            {names?.[o] ?? o}
          </button>
        ))}
      </div>
    </div>
  )
}
