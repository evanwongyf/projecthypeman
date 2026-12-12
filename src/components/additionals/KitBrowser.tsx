import { useMemo, useState } from 'react'
import { openA4 } from '../../lib/print/a4'
import { kitDoc, type Kit } from '../../lib/print/kit'
import { A4Preview } from './A4Preview'

/** Any printable kit: pick templates, preview each A4 page, open or print. */
export function KitBrowser({ kit }: { kit: Kit }) {
  const fonts = [...new Set(kit.templates.map((t) => t.font).filter(Boolean))] as ('arial' | 'pixel')[]
  const [font, setFont] = useState<'all' | 'arial' | 'pixel'>('all')
  const shown = kit.templates.filter((t) => font === 'all' || t.font === font)
  const all = shown.map((t) => t.key)
  const [cls, setCls] = useState('')
  const [name, setName] = useState('')
  const [pick, setPick] = useState<string[]>(kit.templates.map((t) => t.key))
  const [error, setError] = useState<string | null>(null)
  const ctx = useMemo(() => ({ cls: cls.trim(), name: name.trim() }), [cls, name])
  const picked = pick.filter((k) => all.includes(k))
  const doc = useMemo(() => kitDoc(kit, picked, ctx), [kit, picked, ctx])
  const order = kit.templates.map((t) => t.key)
  const toggle = (k: string) => setPick((p) => (p.includes(k) ? p.filter((x) => x !== k) : order.filter((x) => x === k || p.includes(x))))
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
          {kit.askName && (
            <label className="min-w-[14rem] flex-1">
              <span className="label mb-1.5 block">student name (optional)</span>
              <input className="field" value={name} onChange={(e) => setName(e.target.value)} placeholder="Printed on the Name line" />
            </label>
          )}
          {fonts.length > 1 && (
            <div className="seg" aria-label="Style">
              {(['all', ...fonts] as const).map((f) => (
                <button key={f} type="button" className={font === f ? 'on' : ''} onClick={() => setFont(f)}>
                  {f === 'all' ? `All · ${kit.templates.length}` : `${f === 'arial' ? 'Arial' : 'Pixel'} · ${kit.templates.filter((t) => t.font === f).length}`}
                </button>
              ))}
            </div>
          )}
          <div className="flex flex-wrap gap-2">
            <button type="button" className="btn" onClick={() => setPick(picked.length === all.length ? pick.filter((k) => !all.includes(k)) : [...new Set([...pick, ...all])])}>
              {picked.length === all.length ? 'Select none' : 'Select all'}
            </button>
            <button type="button" className="btn" disabled={!picked.length} onClick={() => setError(openA4(doc, false))}>
              Open selected
            </button>
            <button type="button" className="btn btn-primary" disabled={!picked.length} onClick={() => setError(openA4(doc, true))}>
              Print {picked.length} page{picked.length === 1 ? '' : 's'} (A4)
            </button>
          </div>
        </div>
      </section>
      {error && <p className="text-sm" style={{ color: 'var(--overdue)' }}>{error}</p>}
      <div className="print-grid">
        {shown.map((t, i) => (
          <article key={t.key} className="panel print-card" style={{ opacity: pick.includes(t.key) ? 1 : 0.55 }}>
            <A4Preview html={kitDoc(kit, [t.key], ctx)} title={t.name} />
            <div className="print-card-foot" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
              <label className="flex cursor-pointer items-start gap-2">
                <input type="checkbox" className="mt-1" checked={pick.includes(t.key)} onChange={() => toggle(t.key)} />
                <span>
                  <b>
                    {i + 1}. {t.name}
                  </b>
                  {t.font && <span className="lib-chip ml-2">{t.font === 'arial' ? 'Arial' : 'Pixel'}</span>}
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
