import { useMemo, useState } from 'react'
import { MISSION_LEVELS, TIER_NAMES, missionArt, missions, type Mission, type MissionTier } from '../../lib/missions'
import { SearchField } from '../SearchField'

const TIERS: MissionTier[] = [1, 2, 3]
const TIER_NOTE: Record<MissionTier, string> = {
  1: 'One small act, done today.',
  2: 'A few days of effort, or helping someone directly.',
  3: 'A week or more, or leading others.',
}

/**
 * Mission Central: good-deed cards for pupils, 50 per level, sorted from
 * simple to stretch. Each card has its own pixel art, a description, ideas
 * and success criteria.
 */
export function MissionCentral() {
  const all = useMemo(() => missions(), [])
  const [level, setLevel] = useState<string>('P1')
  const [tier, setTier] = useState<MissionTier | 'all'>('all')
  const [q, setQ] = useState('')

  const shown = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean)
    return all.filter(
      (m) =>
        (level === 'all' || m.level === level) &&
        (tier === 'all' || m.tier === tier) &&
        words.every((w) => `${m.id} ${m.name} ${m.description} ${m.ideas.join(' ')} ${m.success.join(' ')}`.toLowerCase().includes(w))
    )
  }, [all, level, tier, q])

  return (
    <div className="space-y-5">
      <section className="panel space-y-3 p-4">
        <label className="lib-search">
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <circle cx="8.5" cy="8.5" r="5.5" />
            <path d="M13 13l4.5 4.5" />
          </svg>
          <SearchField className="field" value={q} onChange={setQ} placeholder="Search missions…" aria-label="Search missions" />
        </label>
        <div className="flex flex-wrap gap-x-6 gap-y-3 pt-3">
          <div>
            <p className="label mb-1.5">level</p>
            <div className="seg flex-wrap">
              {[...MISSION_LEVELS, 'all'].map((l) => (
                <button key={l} type="button" className={level === l ? 'on' : ''} onClick={() => setLevel(l)}>
                  {l === 'all' ? 'All' : l}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="label mb-1.5">complexity</p>
            <div className="seg flex-wrap">
              {(['all', ...TIERS] as const).map((t) => (
                <button key={t} type="button" className={tier === t ? 'on' : ''} onClick={() => setTier(t)}>
                  {t === 'all' ? 'All' : TIER_NAMES[t]}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <p className="label">
        {shown.length} missions{level === 'all' ? ' · P1–P6' : ` · ${level}`}
      </p>

      {TIERS.filter((t) => tier === 'all' || tier === t).map((t) => {
        const list = shown.filter((m) => m.tier === t)
        if (!list.length) return null
        return (
          <section key={t} className="space-y-3">
            <div className="mission-tier">
              <span className={`mission-badge t${t}`}>{TIER_NAMES[t]}</span>
              <span className="text-sm" style={{ color: 'var(--ink-faint)' }}>
                {TIER_NOTE[t]} · {list.length}
              </span>
            </div>
            <div className="mission-grid">
              {list.map((m) => (
                <MissionCard key={m.id} m={m} showLevel={level === 'all'} />
              ))}
            </div>
          </section>
        )
      })}

      {!shown.length && (
        <div className="panel px-4 py-8 text-center text-sm" style={{ color: 'var(--ink-faint)' }}>
          No missions match.
        </div>
      )}
    </div>
  )
}

function MissionCard({ m, showLevel }: { m: Mission; showLevel: boolean }) {
  const art = useMemo(() => `data:image/svg+xml;utf8,${encodeURIComponent(missionArt(m))}`, [m])
  return (
    <article className="mission-card panel">
      <header className="mission-head">
        <img className="mission-art" src={art} alt="" width={72} height={72} />
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="ref-uid mono">{m.id}</span>
            {showLevel && <span className="lib-chip">{m.level}</span>}
            <span className={`mission-badge t${m.tier}`}>{TIER_NAMES[m.tier]}</span>
          </div>
          <h3 className="mission-name">{m.name}</h3>
        </div>
      </header>
      <p className="mission-desc">{m.description}</p>
      <div>
        <p className="label mb-1">ideas</p>
        <ul className="mission-ideas">
          {m.ideas.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      </div>
      <div>
        <p className="label mb-1">success criteria</p>
        <ul className="mission-check">
          {m.success.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      </div>
    </article>
  )
}
