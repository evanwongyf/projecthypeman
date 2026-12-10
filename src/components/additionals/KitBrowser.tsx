import { useMemo, useState } from 'react'
import { openA4 } from '../../lib/print/a4'
import { kitDoc, type Kit } from '../../lib/print/kit'
import { A4Preview } from './A4Preview'

/** Any printable kit: pick templates, preview each A4 page, open or print. */
export function KitBrowser({ kit }: { kit: Kit }) {
  const all = kit.templates.map((t) => t.key)
  const [cls, setCls] = useState('')
  const [pick, setPick] = useState<string[]>(all)
  const [error, setError] = useState<string | null>(null)
  const ctx = useMemo(() => ({ cls: cls.trim() }), [cls])
  const doc = useMemo(() => kitDoc(kit, pick, ctx), [kit, pick, ctx])
  const toggle = (k: string) => setPick((p) => (p.includes(k) ? p.filter((x) => x !== k) : all.filter((x) => x === k || p.includes(x))))
  const one = (k: string, print: boolean) => setError(openA4(kitDoc(kit, [k], ctx), print))
  return (
    <div className="space-y-5">
      <section className="panel space-y-3 p-4">
        <p className="text-sm" style={{ color: 'var(--muted)' }}>{kit.blurb}</p>
        <div className="flex flex-wrap items-end gap-x-6 gap-y-3">
          <label className="min-w-[14rem] flex-1">
            <span className="label mb-1.5 block">class name (optional)</span>
            <input className="field" value={cls} onChange={(e) => setCls(e.target.value)} placeholder="e.g. 4 Integrity" />
          </label>
          <div className="flex flex-wrap gap-2">
            <button type="button" className="btn" onClick={() => setPick(pick.length === all.length ? [] : all)}>
              {pick.length === all.length ? 'Select none' : 'Select all'}
            </button>
            <button type="button" className="btn" disabled={!pick.length} onClick={() => setError(openA4(doc, false))}>
              Open selected
            </button>
            <button type="button" className="btn btn-primary" disabled={!pick.length} onClick={() => setError(openA4(doc, true))}>
              Print {pick.length} page{pick.length === 1 ? '' : 's'} (A4)
            </button>
          </div>
        </div>
      </section>
      {error && <p className="text-sm" style={{ color: 'var(--overdue)' }}>{error}</p>}
      <div className="print-grid">
        {kit.templates.map((t, i) => (
          <article key={t.key} className="panel print-card" style={{ opacity: pick.includes(t.key) ? 1 : 0.55 }}>
            <A4Preview html={kitDoc(kit, [t.key], ctx)} title={t.name} />
            <div className="print-card-foot" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
              <label className="flex cursor-pointer items-start gap-2">
                <input type="checkbox" className="mt-1" checked={pick.includes(t.key)} onChange={() => toggle(t.key)} />
                <span>
                  <b>
                    {i + 1}. {t.name}
                  </b>
                  <span className="block text-xs" style={{ color: 'var(--muted)' }}>
                    {t.note}
                  </span>
                </span>
              </label>
              <div className="mt-2 flex gap-2">
                <button type="button" className="btn" onClick={() => one(t.key, false)}>
                  Open
                </button>
                <button type="button" className="btn" onClick={() => one(t.key, true)}>
                  Print
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
