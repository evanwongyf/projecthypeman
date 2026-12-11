import { useMemo, useState } from 'react'
import { DILEMMA_LEVELS, VALUES, VALUE_ORDER, dilemmaArt, dilemmas, type Dilemma, type ValueKey } from '../../lib/dilemmas'
import { SearchField } from '../SearchField'

const VALUE_NOTE: Record<ValueKey, string> = {
  R: 'Treating people, property and beliefs with regard.',
  S: 'Owning our duties, promises and mistakes.',
  E: 'Bouncing back from setbacks and trying again.',
  I: 'Doing the right thing, even when no one is watching.',
  C: 'Noticing others and acting with kindness.',
  H: 'Living, working and disagreeing well with others.',
}

/**
 * Dilemma Cards: moral dilemmas for class discussion, 50 per level, grouped
 * by value. Each card has a scenario, choices to vote on, questions to talk
 * about and talking points for the teacher.
 */
export function DilemmaCards() {
  const all = useMemo(() => dilemmas(), [])
  const [level, setLevel] = useState<string>('P1')
  const [value, setValue] = useState<ValueKey | 'all'>('all')
  const [q, setQ] = useState('')
  const [notes, setNotes] = useState(false)

  const shown = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean)
    return all.filter(
      (d) =>
        (level === 'all' || d.level === level) &&
        (value === 'all' || d.value === value) &&
        words.every((w) => `${d.id} ${d.title} ${d.scenario} ${d.choices.join(' ')} ${d.questions.join(' ')} ${VALUES[d.value]}`.toLowerCase().includes(w))
    )
  }, [all, level, value, q])

  return (
    <div className="space-y-5">
      <section className="panel space-y-3 p-4">
        <label className="lib-search">
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <circle cx="8.5" cy="8.5" r="5.5" />
            <path d="M13 13l4.5 4.5" />
          </svg>
          <SearchField className="field" value={q} onChange={setQ} placeholder="Search dilemmas…" aria-label="Search dilemmas" />
        </label>
        <div className="flex flex-wrap items-end gap-x-6 gap-y-3">
          <div>
            <p className="label mb-1.5">level</p>
            <div className="seg flex-wrap">
              {[...DILEMMA_LEVELS, 'all'].map((l) => (
                <button key={l} type="button" className={level === l ? 'on' : ''} onClick={() => setLevel(l)}>
                  {l === 'all' ? 'All' : l}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="label mb-1.5">value</p>
            <div className="seg flex-wrap">
              {(['all', ...VALUE_ORDER] as const).map((v) => (
                <button key={v} type="button" className={value === v ? 'on' : ''} onClick={() => setValue(v)}>
                  {v === 'all' ? 'All' : VALUES[v]}
                </button>
              ))}
            </div>
          </div>
          <button type="button" className="btn" onClick={() => setNotes((n) => !n)}>
            {notes ? 'Hide teacher notes' : 'Show teacher notes'}
          </button>
        </div>
      </section>

      <p className="label">
        {shown.length} dilemmas{level === 'all' ? ' · P1–P6' : ` · ${level}`}
      </p>

      {VALUE_ORDER.filter((v) => value === 'all' || value === v).map((v) => {
        const list = shown.filter((d) => d.value === v)
        if (!list.length) return null
        return (
          <section key={v} className="space-y-3">
            <div className="mission-tier">
              <span className={`value-badge v${v}`}>{VALUES[v]}</span>
              <span className="text-sm" style={{ color: 'var(--ink-faint)' }}>
                {VALUE_NOTE[v]} · {list.length}
              </span>
            </div>
            <div className="mission-grid">
              {list.map((d) => (
                <DilemmaCard key={d.id} d={d} showLevel={level === 'all'} notes={notes} />
              ))}
            </div>
          </section>
        )
      })}

      {!shown.length && (
        <div className="panel px-4 py-8 text-center text-sm" style={{ color: 'var(--ink-faint)' }}>
          No dilemmas match.
        </div>
      )}
    </div>
  )
}

function DilemmaCard({ d, showLevel, notes }: { d: Dilemma; showLevel: boolean; notes: boolean }) {
  const art = useMemo(() => `data:image/svg+xml;utf8,${encodeURIComponent(dilemmaArt(d))}`, [d])
  return (
    <article className="mission-card panel">
      <header className="mission-head">
        <img className="mission-art" src={art} alt="" width={72} height={72} />
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="ref-uid mono">{d.id}</span>
            {showLevel && <span className="lib-chip">{d.level}</span>}
            <span className={`value-badge v${d.value}`}>{VALUES[d.value]}</span>
          </div>
          <h3 className="mission-name">{d.title}</h3>
        </div>
      </header>
      <p className="mission-desc">{d.scenario}</p>
      <div>
        <p className="label mb-1">what would you do?</p>
        <ol className="dilemma-choices">
          {d.choices.map((x, i) => (
            <li key={x}>
              <b>{String.fromCharCode(65 + i)}</b>
              <span>{x}</span>
            </li>
          ))}
        </ol>
      </div>
      <div>
        <p className="label mb-1">talk about it</p>
        <ul className="mission-ideas">
          {d.questions.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      </div>
      {notes && (
        <div className="dilemma-notes">
          <p className="label mb-1">for the teacher</p>
          <ul className="mission-ideas">
            {d.points.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
      )}
    </article>
  )
}
