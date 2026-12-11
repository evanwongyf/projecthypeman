import { useEffect, useMemo, useState } from 'react'
import { SearchField } from '../SearchField'
import { loadPsleArchive, PAPER_LABEL, type PsleQuestion } from '../../lib/psle'
import { loadTss, type TssSection } from '../../lib/tss'
import { loadStellar, stellarBook, stellarQuestions, type StellarSheet } from '../../lib/stellar'
import type { RefQuestion } from '../../lib/references'

type Hit = { uid: string; tab: 'mine' | 'psle' | 'tss' | 'stellar'; source: string; where: string; text: string; answer: string }
const LIMIT = 60

/**
 * Every reference in one place: the teacher's uploads, the PSLE archive, the
 * TSS English books and the STELLAR learning sheets, searched together. A result opens in its own tab.
 */
export function AllReferences({ mine, onOpen }: { mine: RefQuestion[]; onOpen: (tab: Hit['tab'], uid: string) => void }) {
  const [psle, setPsle] = useState<PsleQuestion[]>([])
  const [tss, setTss] = useState<TssSection[]>([])
  const [stellar, setStellar] = useState<StellarSheet[]>([])
  const [q, setQ] = useState('')
  useEffect(() => {
    loadPsleArchive().then(setPsle, () => {})
    loadTss().then(setTss, () => {})
    loadStellar().then(setStellar, () => {})
  }, [])

  const hits = useMemo<Hit[]>(() => {
    const out: Hit[] = []
    for (const x of mine) out.push({ uid: x.uid, tab: 'mine', source: 'Uploaded', where: `${x.source} · ${x.level} ${x.subject} · ${x.topic}`, text: x.text, answer: x.answer })
    for (const x of psle) out.push({ uid: x.uid, tab: 'psle', source: 'PSLE', where: `PSLE ${x.year} · ${PAPER_LABEL[x.paper]} · ${x.topic}`, text: x.text, answer: x.answer })
    for (const s of tss)
      for (const x of s.questions)
        out.push({ uid: x.uid, tab: 'tss', source: 'TSS', where: `TSS ${s.level} · ${s.source === 'exam' ? s.paper ?? 'Exam' : s.chapter} · ${s.title}`, text: x.text, answer: x.answer })
    for (const s of stellar)
      for (const x of stellarQuestions(s))
        out.push({ uid: x.uid, tab: 'stellar', source: 'STELLAR', where: `${stellarBook(s)} · ${s.skill}${s.code ? ` ${s.code}` : ''} · ${s.title}`, text: x.text, answer: x.answer })
    return out
  }, [mine, psle, tss, stellar])

  const shown = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean)
    if (!words.length) return []
    return hits.filter((h) => words.every((w) => `${h.uid} ${h.where} ${h.text} ${h.answer}`.toLowerCase().includes(w)))
  }, [hits, q])

  const counts = { mine: mine.length, psle: psle.length, tss: tss.reduce((n, s) => n + s.questions.length, 0), stellar: stellar.reduce((n, s) => n + stellarQuestions(s).length, 0) }

  return (
    <div className="space-y-5">
      <section className="panel space-y-3 p-4">
        <label className="lib-search !max-w-none">
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <circle cx="8.5" cy="8.5" r="5.5" />
            <path d="M13 13l4.5 4.5" />
          </svg>
          <SearchField className="field" value={q} onChange={setQ} placeholder="Search every reference: words, topics, answers or a UID…" aria-label="Search all references" />
        </label>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {(
            [
              ['mine', 'Uploaded', 'your own pages, read by the app'],
              ['psle', 'PSLE', 'Mathematics past-year papers'],
              ['tss', 'TSS', 'English assessment books P1–P6'],
              ['stellar', 'STELLAR', 'English learning sheets 2026–2027, P1–P6'],
            ] as const
          ).map(([tab, name, hint]) => (
            <button key={tab} type="button" className="pick !flex flex-col items-start gap-0.5 !p-3 text-left" onClick={() => onOpen(tab, '')}>
              <span className="font-semibold">
                {name} <span className="lib-chip ml-1">{counts[tab]}</span>
              </span>
              <span className="text-xs" style={{ color: 'var(--ink-faint)' }}>
                {hint}
              </span>
            </button>
          ))}
        </div>
      </section>

      {q.trim() && (
        <p className="label">
          {shown.length} {shown.length === 1 ? 'match' : 'matches'}
          {shown.length > LIMIT ? ` · first ${LIMIT}` : ''}
        </p>
      )}
      <ul className="space-y-2">
        {shown.slice(0, LIMIT).map((h) => (
          <li key={`${h.tab}-${h.uid}`} className="panel ref-q">
            <div className="flex flex-wrap items-center gap-2">
              <span className="ref-uid mono">{h.uid}</span>
              <span className="lib-chip">{h.source}</span>
              <span className="min-w-0 truncate text-xs" style={{ color: 'var(--ink-faint)' }}>
                {h.where}
              </span>
              <button type="button" className="btn ml-auto !py-1 text-xs" onClick={() => onOpen(h.tab, h.uid)}>
                Open →
              </button>
            </div>
            <p className="mt-2 line-clamp-3 text-sm whitespace-pre-line">{h.text.replace(/\[\[(.+?)\]\]/g, '$1') || '(blank in a passage)'}</p>
            {h.answer && (
              <p className="mt-1 line-clamp-2 text-xs" style={{ color: 'var(--ink-soft)' }}>
                <b>Answer:</b> {h.answer}
              </p>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}
