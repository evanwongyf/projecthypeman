import { useMemo, useState } from 'react'
import { openA4 } from '../../lib/print/a4'
import { gratitudeDoc, type GratitudeBand } from '../../lib/print/gratitude'
import { A4Preview } from './A4Preview'

const PAGES = [
  ['labels', 'Jar labels + how it works'],
  ['slips', 'Gratitude slips'],
  ['prompts', '20 weekly prompts + Jar Friday'],
  ['tracker', 'Jar tracker'],
] as const
type PageKey = (typeof PAGES)[number][0]

/** Gratitude Jar kit: four A4 pages, for lower or upper primary. */
export function GratitudeJar() {
  const [band, setBand] = useState<GratitudeBand>('lower')
  const [cls, setCls] = useState('')
  const [pick, setPick] = useState<PageKey[]>(PAGES.map(([k]) => k))
  const [error, setError] = useState<string | null>(null)
  const kit = useMemo(() => gratitudeDoc(band, cls, pick), [band, cls, pick])
  const toggle = (k: PageKey) => setPick((p) => (p.includes(k) ? p.filter((x) => x !== k) : PAGES.map(([x]) => x).filter((x) => x === k || p.includes(x))))
  return (
    <div className="space-y-5">
      <section className="panel space-y-3 p-4">
        <div className="flex flex-wrap items-end gap-x-6 gap-y-3">
          <div>
            <p className="label mb-1.5">for</p>
            <div className="seg">
              <button type="button" className={band === 'lower' ? 'on' : ''} onClick={() => setBand('lower')}>
                P1–P3 (draw)
              </button>
              <button type="button" className={band === 'upper' ? 'on' : ''} onClick={() => setBand('upper')}>
                P4–P6 (write)
              </button>
            </div>
          </div>
          <label className="min-w-[14rem] flex-1">
            <span className="label mb-1.5 block">class name (optional)</span>
            <input className="field" value={cls} onChange={(e) => setCls(e.target.value)} placeholder="e.g. 2 Kindness" />
          </label>
        </div>
        <div className="flex flex-wrap gap-2">
          {PAGES.map(([k, name]) => (
            <label key={k} className="lib-chip cursor-pointer select-none" style={{ opacity: pick.includes(k) ? 1 : 0.5 }}>
              <input type="checkbox" className="mr-1.5" checked={pick.includes(k)} onChange={() => toggle(k)} />
              {name}
            </label>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" className="btn" disabled={!pick.length} onClick={() => setError(openA4(kit, false))}>
            Open kit
          </button>
          <button type="button" className="btn btn-primary" disabled={!pick.length} onClick={() => setError(openA4(kit, true))}>
            Print {pick.length} page{pick.length === 1 ? '' : 's'} (A4)
          </button>
        </div>
      </section>
      {error && <p className="text-sm" style={{ color: 'var(--overdue)' }}>{error}</p>}
      <div className="print-grid">
        {PAGES.map(([k, name]) => (
          <article key={k + band + cls} className="panel print-card">
            <A4Preview html={gratitudeDoc(band, cls, [k])} title={name} />
            <div className="print-card-foot">
              <b>{name}</b>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
