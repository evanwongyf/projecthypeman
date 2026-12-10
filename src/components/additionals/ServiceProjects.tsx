import { useMemo, useState } from 'react'
import { pixelArt } from '../../lib/missions/pixel'
import { openA4 } from '../../lib/print/a4'
import { PROJECTS, serviceDoc } from '../../lib/print/service'
import { A4Preview } from './A4Preview'

/** In-school class service projects, each a printable A4 pack: plan, safety and progress, reflection. */
export function ServiceProjects() {
  const [key, setKey] = useState(PROJECTS[0].key)
  const [cls, setCls] = useState('')
  const [copies, setCopies] = useState(1)
  const [error, setError] = useState<string | null>(null)
  const p = PROJECTS.find((x) => x.key === key) ?? PROJECTS[0]
  const pack = useMemo(() => serviceDoc([key], cls, copies), [key, cls, copies])
  const preview = useMemo(() => serviceDoc([key], cls, 1), [key, cls])
  return (
    <div className="space-y-5">
      <div className="service-list">
        {PROJECTS.map((x, i) => (
          <button key={x.key} type="button" className={`panel service-item${x.key === key ? ' on' : ''}`} onClick={() => setKey(x.key)}>
            <img className="mission-art" src={`data:image/svg+xml;utf8,${encodeURIComponent(pixelArt(x.motif, 200 + i * 7))}`} alt="" width={48} height={48} />
            <span className="min-w-0 text-left">
              <b className="block">{x.name}</b>
              <span className="text-xs" style={{ color: 'var(--ink-faint)' }}>
                {x.levels} · {x.weeks} week{x.weeks === 1 ? '' : 's'}
              </span>
            </span>
          </button>
        ))}
      </div>

      <section className="panel space-y-3 p-4">
        <h3 className="text-lg font-semibold">{p.name}</h3>
        <p className="text-sm">{p.summary}</p>
        <div className="flex flex-wrap items-end gap-3">
          <label className="min-w-[12rem] flex-1">
            <span className="label mb-1.5 block">class name (optional)</span>
            <input className="field" value={cls} onChange={(e) => setCls(e.target.value)} placeholder="e.g. 5 Courage" />
          </label>
          <label>
            <span className="label mb-1.5 block">reflection sheets</span>
            <input className="field !w-24" type="number" min={1} max={45} value={copies} onChange={(e) => setCopies(Math.max(1, Math.min(45, Number(e.target.value) || 1)))} />
          </label>
          <button type="button" className="btn" onClick={() => setError(openA4(pack, false))}>
            Open pack
          </button>
          <button type="button" className="btn btn-primary" onClick={() => setError(openA4(pack, true))}>
            Print pack ({2 + copies} A4 pages)
          </button>
        </div>
        {error && <p className="text-sm" style={{ color: 'var(--overdue)' }}>{error}</p>}
      </section>

      <div className="print-grid">
        {['Project plan', 'Safety + progress log', 'Pupil reflection'].map((name, i) => (
          <article key={name + key + cls} className="panel print-card">
            <A4Preview html={preview} page={i} title={name} />
            <div className="print-card-foot">
              <b>{name}</b>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
