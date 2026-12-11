import { useMemo, useState } from 'react'
import { openA4 } from '../../lib/print/a4'
import { POSTERS, posterDoc, postersDoc } from '../../lib/print/posters'
import { A4Preview } from './A4Preview'

/** Class values posters: six A4 posters in pixel type with a pixel comic each. */
export function ValuesPosters() {
  const [cls, setCls] = useState('')
  const [error, setError] = useState<string | null>(null)
  const docs = useMemo(() => Object.fromEntries(POSTERS.map((p) => [p.key, posterDoc(p.key, cls)])), [cls])
  const go = (html: string, print: boolean) => setError(openA4(html, print))
  return (
    <div className="space-y-5">
      <section className="panel flex flex-wrap items-end gap-3 p-4">
        <label className="min-w-[14rem] flex-1">
          <span className="label mb-1.5 block">class name (optional)</span>
          <input className="field" value={cls} onChange={(e) => setCls(e.target.value)} placeholder="e.g. 4 Integrity" />
        </label>
        <button type="button" className="btn" onClick={() => go(postersDoc(POSTERS.map((p) => p.key), cls), false)}>
          Open all 6
        </button>
        <button type="button" className="btn btn-primary" onClick={() => go(postersDoc(POSTERS.map((p) => p.key), cls), true)}>
          Print all 6 (A4)
        </button>
      </section>
      {error && <p className="text-sm" style={{ color: 'var(--overdue)' }}>{error}</p>}
      <div className="print-grid">
        {POSTERS.map((p) => (
          <article key={p.key} className="panel print-card">
            <A4Preview html={docs[p.key]} title={`${p.title} poster`} />
            <div className="print-card-foot">
              <b>{p.title.charAt(0) + p.title.slice(1).toLowerCase()}</b>
              <span className="flex gap-2">
                <button type="button" className="btn" onClick={() => go(docs[p.key], false)}>
                  Open
                </button>
                <button type="button" className="btn btn-primary" onClick={() => go(docs[p.key], true)}>
                  Print
                </button>
              </span>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
