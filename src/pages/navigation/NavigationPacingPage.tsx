import { useEffect, useMemo, useState } from 'react'
import { ConfirmModal } from '../../components/ConfirmModal'
import { Field } from '../../components/Field'
import { IconTrash, IconUndo } from '../../components/Icons'
import { PageHeader } from '../../components/PageHeader'
import { Select } from '../../components/Select'
import { SheetNote, Status } from '../../components/navigation/shared'
import {
  COUNT_STYLES,
  GOING,
  LOAD,
  SLOPE,
  goingLabel,
  loadLabel,
  pacesPer100,
  paceFor,
  slopeLabel,
  type GoingId,
  type LoadId,
  type PaceRun,
  type SlopeId,
} from '../../lib/navigation/model'
import { nav, useNavigation } from '../../lib/navigation/store'
import '../../navigation.css'

const today = () => new Date().toISOString().slice(0, 10)
const shortDay = (d: string) => new Date(`${d}T00:00:00`).toLocaleDateString(undefined, { day: 'numeric', month: 'short' })

/** Navigation → Pacing: count a measured distance, and keep what your pace actually is. */
export function NavigationPacingPage() {
  const { book, error } = useNavigation()
  const [count, setCount] = useState(0)
  const [distanceM, setDistanceM] = useState(100)
  const [going, setGoing] = useState<GoingId>('road')
  const [slope, setSlope] = useState<SlopeId>('flat')
  const [load, setLoad] = useState<LoadId>('light')
  const [night, setNight] = useState(false)
  const [note, setNote] = useState('')
  const [saving, setSaving] = useState(false)
  const [problem, setProblem] = useState<string | null>(null)
  const [removing, setRemoving] = useState<PaceRun | null>(null)

  // The space bar is the counter: in the field your eyes are not on the screen.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code !== 'Space') return
      const el = e.target as HTMLElement | null
      if (el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable || el.getAttribute('role') === 'combobox')) return
      e.preventDefault()
      setCount((c) => c + 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const per100 = count && distanceM ? (count / distanceM) * 100 : 0
  const runs = useMemo(() => [...(book?.paces ?? [])].sort((a, b) => b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt)), [book])

  async function record() {
    setProblem(null)
    setSaving(true)
    try {
      await nav.savePace(null, { date: today(), distanceM, paces: count, going, slope, load, night, note })
      setCount(0)
      setNote('')
    } catch (e) {
      setProblem((e as Error).message)
    } finally {
      setSaving(false)
    }
  }

  /** Your pace on each kind of going, under the conditions set on the left. */
  const table = book ? GOING.map((g) => ({ g, answer: paceFor(book, { going: g.id, slope, load, night }) })) : []

  return (
    <>
      <PageHeader
        eyebrow="Navigation"
        title="Pacing"
        meta={<p className="nav-sub">Your pace is not a constant and nobody else’s will do. Walk a measured distance, count it, and the data sheets take their paces column from what you counted rather than from a number out of a book.</p>}
      />
      <div className="px-5 py-6 sm:px-8">
        <Status error={error} loading={!book} />
        {book && (
          <div className="grid gap-6 xl:grid-cols-[22rem_minmax(0,1fr)]">
            <div className="space-y-4">
              <button type="button" className="nav-tap" onClick={() => setCount((c) => c + 1)} aria-label="Count a pace">
                <b>{count}</b>
                <span className="label">paces · tap or press space</span>
              </button>
              <div className="flex flex-wrap gap-2">
                <button type="button" className="btn btn-ghost" onClick={() => setCount((c) => Math.max(0, c - 1))} disabled={!count}>
                  <IconUndo />
                  Miscount
                </button>
                <button type="button" className="btn btn-ghost" onClick={() => setCount(0)} disabled={!count}>
                  Reset
                </button>
              </div>

              <div className="panel space-y-3 p-4">
                <div className="grid gap-3 sm:grid-cols-2">
                  <Field label="Distance walked" hint="metres">
                    <input type="number" className="field" min={10} max={10000} step={10} value={distanceM} onChange={(e) => setDistanceM(Number(e.target.value) || 0)} />
                  </Field>
                  <Field label="Going">
                    <Select value={going} onChange={(v) => setGoing(v as GoingId)} options={GOING.map((g) => ({ value: g.id, label: g.label }))} ariaLabel="Going" />
                  </Field>
                  <Field label="Slope">
                    <Select value={slope} onChange={(v) => setSlope(v as SlopeId)} options={SLOPE.map((s) => ({ value: s.id, label: s.label }))} ariaLabel="Slope" />
                  </Field>
                  <Field label="Load">
                    <Select value={load} onChange={(v) => setLoad(v as LoadId)} options={LOAD.map((l) => ({ value: l.id, label: l.label }))} ariaLabel="Load" />
                  </Field>
                </div>
                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" checked={night} onChange={(e) => setNight(e.target.checked)} />
                  Walked at night
                </label>
                <Field label="Note" hint="optional">
                  <input className="field" maxLength={200} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Along the canal bund" />
                </Field>
                {per100 > 0 && (
                  <p className="text-sm">
                    That is <b className="font-mono">{per100.toFixed(1)}</b> paces per 100 m.
                  </p>
                )}
                {problem && (
                  <p className="text-sm" role="alert" style={{ color: 'var(--overdue)' }}>
                    {problem}
                  </p>
                )}
                <button type="button" className="btn btn-primary w-full" disabled={!count || !distanceM || saving} onClick={() => void record()}>
                  Record this run
                </button>
              </div>

              <div className="panel p-4">
                <Field label="Counting" hint="what one pace means to you">
                  <Select
                    value={book.settings.countStyle}
                    onChange={(v) => void nav.saveSettings({ countStyle: v as 'single' | 'double' }).catch(() => {})}
                    options={COUNT_STYLES.map((c) => ({ value: c.id, label: `${c.label} — ${c.hint.toLowerCase()}` }))}
                    ariaLabel="Counting style"
                  />
                </Field>
                <p className="nav-hint">It makes no difference to the arithmetic, because a measured run defines the unit either way. It matters when you tell someone else your count.</p>
              </div>
            </div>

            <div className="min-w-0 space-y-6">
              <section>
                <h2 className="nav-title">Your pace, as things stand</h2>
                <div className="nav-nds-wrap panel p-4">
                  <table className="nav-nds">
                    <thead>
                      <tr>
                        <th>Going</th>
                        <th>Paces / 100 m</th>
                        <th>100 m</th>
                        <th>500 m</th>
                        <th>From</th>
                      </tr>
                    </thead>
                    <tbody>
                      {table.map(({ g, answer }) => (
                        <tr key={g.id}>
                          <td>{g.label}</td>
                          <td className="nav-mono">{answer.per100.toFixed(1)}</td>
                          <td className="nav-mono">{Math.round(answer.per100)}</td>
                          <td className="nav-mono">{Math.round(answer.per100 * 5)}</td>
                          <td className="nav-est">
                            {answer.source === 'measured'
                              ? `${answer.runs} measured run${answer.runs === 1 ? '' : 's'}`
                              : answer.source === 'near'
                                ? `adjusted from ${answer.runs} run${answer.runs === 1 ? '' : 's'} on this going`
                                : 'estimated — not walked yet'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="nav-hint">
                  For {slopeLabel(slope).toLowerCase()} ground in {loadLabel(load).toLowerCase()}{night ? ', at night' : ''}. A row that says <i>estimated</i> is the base count multiplied by a factor, and the data sheets mark any leg that leans on one.
                </p>
              </section>

              <section>
                <h2 className="nav-title">The pace book</h2>
                {!runs.length && <p className="nav-none">Nothing recorded yet. Walk 100 m you have measured, count it, and record it — that one run is worth more than every factor on this page.</p>}
                {runs.length > 0 && (
                  <div className="nav-nds-wrap panel p-4">
                    <table className="nav-nds">
                      <thead>
                        <tr>
                          <th>Date</th>
                          <th>Going</th>
                          <th>Conditions</th>
                          <th>Distance</th>
                          <th>Paces</th>
                          <th>/ 100 m</th>
                          <th aria-label="Remove" />
                        </tr>
                      </thead>
                      <tbody>
                        {runs.map((r) => (
                          <tr key={r.id}>
                            <td>{shortDay(r.date)}</td>
                            <td>{goingLabel(r.going)}</td>
                            <td className="nav-est">
                              {slopeLabel(r.slope)} · {loadLabel(r.load)}
                              {r.night ? ' · night' : ''}
                              {r.note ? ` · ${r.note}` : ''}
                            </td>
                            <td className="nav-mono">{r.distanceM} m</td>
                            <td className="nav-mono">{r.paces}</td>
                            <td className="nav-mono">{pacesPer100(r).toFixed(1)}</td>
                            <td>
                              <button type="button" className="btn btn-ghost" onClick={() => setRemoving(r)} aria-label={`Remove the run of ${shortDay(r.date)}`}>
                                <IconTrash />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            </div>
          </div>
        )}
        <SheetNote />
      </div>
      {removing && (
        <ConfirmModal
          title="Remove this run?"
          body={`The run of ${shortDay(removing.date)} over ${removing.distanceM} m. Your pace for ${goingLabel(removing.going).toLowerCase()} is worked out from the runs that are left.`}
          confirmLabel="Remove"
          onConfirm={async () => void (await nav.remove('paces', removing.id))}
          onClose={() => setRemoving(null)}
        />
      )}
    </>
  )
}
