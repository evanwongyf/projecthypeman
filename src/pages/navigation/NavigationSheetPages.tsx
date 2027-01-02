import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ConfirmModal } from '../../components/ConfirmModal'
import { Field } from '../../components/Field'
import { IconPlus, IconPrint, IconTrash } from '../../components/Icons'
import { PageHeader } from '../../components/PageHeader'
import { Select } from '../../components/Select'
import { SheetNote, Status, UnitToggle } from '../../components/navigation/shared'
import { SquareProtractor, newProtractor, type ProtractorState } from '../../components/navigation/Protractor'
import {
  GOING,
  LOAD,
  MAX_LEGS,
  SLOPE,
  formatAngle,
  formatMinutes,
  gridRef,
  loadLabel,
  sheetRows,
  sheetTotals,
  type DataSheet,
  type GoingId,
  type Leg,
  type LoadId,
  type SlopeId,
} from '../../lib/navigation/model'
import { nav, useNavigation, type SheetBody } from '../../lib/navigation/store'
import { MapSheet } from '../../personal/components/navigation/Sheet'
import { toX, toY } from '../../personal/lib/navigation/terrain'
import '../../navigation.css'

/** The route is drawn in a colour the sheet itself never uses: red is roads, blue water, brown relief, green vegetation, black cultural. */
const ROUTE = '#6d3bbf'

const bodyOf = (s: DataSheet): SheetBody => ({
  name: s.name,
  startName: s.startName,
  startE: s.startE,
  startN: s.startN,
  load: s.load,
  night: s.night,
  note: s.note,
  legs: s.legs,
})

/** Navigation → Data sheets: every route you have written up. */
export function NavigationSheetsPage() {
  const { book, error } = useNavigation()
  const navigate = useNavigate()
  const [busy, setBusy] = useState(false)
  const [problem, setProblem] = useState<string | null>(null)
  const sheets = useMemo(() => [...(book?.sheets ?? [])].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)), [book])

  async function add() {
    setBusy(true)
    setProblem(null)
    try {
      const next = await nav.saveSheet(null, {
        name: `Route ${(book?.sheets.length ?? 0) + 1}`,
        startName: 'Start',
        startE: 62.9,
        startN: 33.9,
        load: 'webbing',
        night: false,
        note: '',
        legs: [],
      })
      const made = next.sheets[next.sheets.length - 1]
      navigate(`/navigation/data-sheets/${made.id}`)
    } catch (e) {
      setProblem((e as Error).message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <>
      <PageHeader
        eyebrow="Navigation"
        title="Data sheets"
        meta={<p className="nav-sub">The sheet you carry: every leg with its bearing, its distance and its pace count, worked out once at the table so that nothing has to be worked out in the dark.</p>}
        actions={
          <button type="button" className="btn btn-primary" disabled={!book || busy} onClick={() => void add()}>
            <IconPlus />
            New data sheet
          </button>
        }
      />
      <div className="px-5 py-6 sm:px-8">
        <Status error={error} loading={!book} />
        {problem && (
          <p className="text-sm" role="alert" style={{ color: 'var(--overdue)' }}>
            {problem}
          </p>
        )}
        {book && !sheets.length && (
          <div className="panel mx-auto mt-6 max-w-md p-8 text-center">
            <h2 className="text-lg font-semibold">No data sheets yet</h2>
            <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--ink-soft)' }}>
              A data sheet is a start point and the legs out from it. Plot them on the map and the bearings, distances, pace counts and times fill themselves in from your own pace book.
            </p>
            <button type="button" className="btn btn-primary mt-5" onClick={() => void add()}>
              Write one
            </button>
          </div>
        )}
        {book && sheets.length > 0 && (
          <ul className="grid gap-3">
            {sheets.map((s) => {
              const rows = sheetRows(s, book)
              const t = sheetTotals(rows)
              return (
                <li key={s.id}>
                  <Link to={`/navigation/data-sheets/${s.id}`} className="panel flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 p-4 hover:border-[var(--ink-faint)]">
                    <span className="font-medium">{s.name}</span>
                    <span className="nav-sub" style={{ display: 'inline' }}>
                      {rows.length} {rows.length === 1 ? 'leg' : 'legs'} · {(t.metres / 1000).toFixed(2)} km · {Math.round(t.paces)} paces · {formatMinutes(t.minutes)}
                      {s.night ? ' · night' : ''}
                    </span>
                  </Link>
                </li>
              )
            })}
          </ul>
        )}
        <SheetNote />
      </div>
    </>
  )
}

/** Navigation → a data sheet: plot the route, and the sheet writes itself. */
export function NavigationSheetPage() {
  const { sheetId } = useParams()
  const navigate = useNavigate()
  const { book, error } = useNavigation()
  const sheet = book?.sheets.find((s) => s.id === sheetId)
  const [picking, setPicking] = useState<'leg' | 'start' | null>('leg')
  const [selected, setSelected] = useState<string | null>(null)
  const [plate, setPlate] = useState<ProtractorState | null>(null)
  const [removing, setRemoving] = useState(false)
  const [problem, setProblem] = useState<string | null>(null)
  const unit = book?.settings.unit ?? 'mils'

  const save = (patch: Partial<SheetBody>) => {
    if (!sheet) return
    setProblem(null)
    void nav.saveSheet(sheet.id, { ...bodyOf(sheet), ...patch }).catch((e: Error) => setProblem(e.message))
  }

  const rows = book && sheet ? sheetRows(sheet, book) : []
  const totals = sheetTotals(rows)
  const leaning = rows.some((r) => r.pace.source !== 'measured')

  function onMap(e: number, n: number) {
    if (!sheet) return
    if (picking === 'start') {
      save({ startE: Math.round(e * 1000) / 1000, startN: Math.round(n * 1000) / 1000 })
      setPicking('leg')
      return
    }
    if (selected) {
      save({ legs: sheet.legs.map((l) => (l.id === selected ? { ...l, toE: Math.round(e * 1000) / 1000, toN: Math.round(n * 1000) / 1000 } : l)) })
      return
    }
    if (picking !== 'leg') return
    if (sheet.legs.length >= MAX_LEGS) {
      setProblem(`A data sheet holds up to ${MAX_LEGS} legs.`)
      return
    }
    // Numbered from the highest already used, so deleting a leg cannot hand a new one its id.
    const taken = sheet.legs.map((l) => Number(/^leg-(\d+)$/.exec(l.id)?.[1] ?? 0))
    const leg: Leg = {
      id: `leg-${Math.max(0, ...taken) + 1}`,
      name: `CP ${sheet.legs.length + 1}`,
      toE: Math.round(e * 1000) / 1000,
      toN: Math.round(n * 1000) / 1000,
      going: 'open',
      slope: 'flat',
      note: '',
    }
    save({ legs: [...sheet.legs, leg] })
  }

  const editLeg = (id: string, patch: Partial<Leg>) => sheet && save({ legs: sheet.legs.map((l) => (l.id === id ? { ...l, ...patch } : l)) })
  const dropLeg = (id: string) => sheet && save({ legs: sheet.legs.filter((l) => l.id !== id) })

  if (book && !sheet)
    return (
      <>
        <PageHeader eyebrow="Navigation" title="Data sheet" back={{ to: '/navigation/data-sheets', label: 'Data sheets' }} />
        <p className="nav-none px-5 py-6 sm:px-8">That data sheet is no longer here.</p>
      </>
    )

  return (
    <>
      <PageHeader
        eyebrow="Navigation"
        title={sheet?.name ?? 'Data sheet'}
        back={{ to: '/navigation/data-sheets', label: 'Data sheets' }}
        meta={
          sheet && (
            <p className="nav-sub">
              {rows.length} {rows.length === 1 ? 'leg' : 'legs'} · {(totals.metres / 1000).toFixed(2)} km · {Math.round(totals.paces)} paces · {formatMinutes(totals.minutes)} · {loadLabel(sheet.load).toLowerCase()}
              {sheet.night ? ' · by night' : ''}
            </p>
          )
        }
        actions={
          <>
            <UnitToggle unit={unit} />
            <button type="button" className="btn btn-ghost" onClick={() => window.print()}>
              <IconPrint />
              Print
            </button>
            <button type="button" className="btn btn-ghost" onClick={() => setRemoving(true)}>
              <IconTrash />
              Delete
            </button>
          </>
        }
      />
      <div className="px-5 py-6 sm:px-8">
        <Status error={error} loading={!book} />
        {problem && (
          <p className="mb-3 text-sm" role="alert" style={{ color: 'var(--overdue)' }}>
            {problem}
          </p>
        )}
        {book && sheet && (
          <div className="space-y-6">
            <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_21rem]">
              <div className="nav-map nav-noprint">
                <MapSheet
                  window={[60.4, 30.6, 67.6, 37.4]}
                  height={520}
                  layers={{ relief: true, water: true, vegetation: true, cultural: true, grid: true, labels: true, heights: true }}
                  onPick={onMap}
                  ariaLabel="The sheet, with the route plotted on it"
                >
                  {rows.map((r) => (
                    <g key={r.leg.id}>
                      <line x1={toX(r.fromE)} y1={toY(r.fromN)} x2={toX(r.leg.toE)} y2={toY(r.leg.toN)} stroke="#fff" strokeWidth={6} opacity={0.75} />
                      <line
                        x1={toX(r.fromE)}
                        y1={toY(r.fromN)}
                        x2={toX(r.leg.toE)}
                        y2={toY(r.leg.toN)}
                        stroke={selected === r.leg.id ? '#c0392b' : ROUTE}
                        strokeWidth={3.4}
                      />
                      <circle
                        cx={toX(r.leg.toE)}
                        cy={toY(r.leg.toN)}
                        r={selected === r.leg.id ? 9 : 7}
                        fill="#fff"
                        stroke={selected === r.leg.id ? '#c0392b' : ROUTE}
                        strokeWidth={3}
                      />
                      <text x={toX(r.leg.toE) + 11} y={toY(r.leg.toN) - 9} fontSize={13} fontWeight={700} fill="var(--ink)" stroke="var(--panel)" strokeWidth={3.5} paintOrder="stroke">
                        {r.no}
                      </text>
                    </g>
                  ))}
                  <circle cx={toX(sheet.startE)} cy={toY(sheet.startN)} r={8} fill="#1baf7a" stroke="#fff" strokeWidth={3} />
                  {plate && <SquareProtractor state={plate} onChange={setPlate} />}
                </MapSheet>
              </div>

              <div className="space-y-4 nav-noprint">
                <div className="panel space-y-3 p-4">
                  <Field label="Name">
                    <input className="field" maxLength={80} defaultValue={sheet.name} key={`${sheet.id}-name`} onBlur={(e) => e.target.value.trim() && e.target.value !== sheet.name && save({ name: e.target.value.trim() })} />
                  </Field>
                  <Field label="Start point">
                    <input className="field" maxLength={60} defaultValue={sheet.startName} key={`${sheet.id}-start`} onBlur={(e) => e.target.value !== sheet.startName && save({ startName: e.target.value })} />
                  </Field>
                  <p className="nav-hint">
                    Grid {gridRef(sheet.startE, sheet.startN)}.{' '}
                    <button type="button" className="fin-link" onClick={() => (setPicking('start'), setSelected(null))}>
                      {picking === 'start' ? 'Click the map to place it' : 'Move it'}
                    </button>
                  </p>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <Field label="Load">
                      <Select value={sheet.load} onChange={(v) => save({ load: v as LoadId })} options={LOAD.map((l) => ({ value: l.id, label: l.label }))} ariaLabel="Load" />
                    </Field>
                    <label className="flex items-end gap-2 pb-2 text-sm">
                      <input type="checkbox" checked={sheet.night} onChange={(e) => save({ night: e.target.checked })} />
                      By night
                    </label>
                  </div>
                </div>

                <div className="panel p-4">
                  <h2 className="nav-title">Plotting</h2>
                  <p className="nav-sub mb-3">
                    {selected ? 'Click the map to move the selected leg’s end point.' : 'Click the map to add a leg ending there.'}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selected && (
                      <button type="button" className="btn btn-ghost" onClick={() => setSelected(null)}>
                        Done with that leg
                      </button>
                    )}
                    <button type="button" className="btn btn-ghost" onClick={() => setPlate(plate ? null : newProtractor(sheet.startE, sheet.startN))}>
                      {plate ? 'Put the protractor away' : 'Lay the protractor on'}
                    </button>
                  </div>
                </div>

                <div className="panel p-4">
                  <Field label="Remarks" hint="for the whole route">
                    <textarea className="field" rows={3} maxLength={400} defaultValue={sheet.note} key={`${sheet.id}-note`} onBlur={(e) => e.target.value !== sheet.note && save({ note: e.target.value })} />
                  </Field>
                </div>
              </div>
            </div>

            <section>
              <h2 className="nav-title">Navigation data sheet</h2>
              {!rows.length && <p className="nav-none">No legs yet. Click the map to put the first checkpoint down.</p>}
              {rows.length > 0 && (
                <div className="nav-nds-wrap panel p-4">
                  <table className="nav-nds">
                    <thead>
                      <tr>
                        <th>Leg</th>
                        <th>From</th>
                        <th>To</th>
                        <th>Grid ref</th>
                        <th>Grid</th>
                        <th>Magnetic</th>
                        <th>Back</th>
                        <th>Distance</th>
                        <th>Paces</th>
                        <th>Time</th>
                        <th>Going</th>
                        <th>Slope</th>
                        <th className="nav-noprint" aria-label="Remove" />
                      </tr>
                    </thead>
                    <tbody>
                      {rows.map((r) => (
                        <tr key={r.leg.id} data-on={selected === r.leg.id} onClick={() => setSelected(r.leg.id)}>
                          <td className="nav-mono">{r.no}</td>
                          <td>{r.fromName}</td>
                          <td>
                            <input
                              className="field nav-noprint"
                              style={{ minWidth: '7rem' }}
                              maxLength={60}
                              defaultValue={r.leg.name}
                              key={`${r.leg.id}-name`}
                              onBlur={(e) => e.target.value !== r.leg.name && editLeg(r.leg.id, { name: e.target.value })}
                            />
                          </td>
                          <td className="nav-mono">{gridRef(r.leg.toE, r.leg.toN)}</td>
                          <td className="nav-mono">{formatAngle(r.gridMils, unit)}</td>
                          <td className="nav-mono">{formatAngle(r.magneticMils, unit)}</td>
                          <td className="nav-mono">{formatAngle(r.backMils, unit)}</td>
                          <td className="nav-mono">{Math.round(r.metres)} m</td>
                          <td className="nav-mono">
                            {Math.round(r.paces)}
                            {r.pace.source !== 'measured' && <sup title="Worked out from an estimate, not from a run you walked"> ?</sup>}
                          </td>
                          <td className="nav-mono">{formatMinutes(r.minutes)}</td>
                          <td>
                            <Select value={r.leg.going} onChange={(v) => editLeg(r.leg.id, { going: v as GoingId })} options={GOING.map((g) => ({ value: g.id, label: g.label }))} ariaLabel={`Going on leg ${r.no}`} fit />
                          </td>
                          <td>
                            <Select value={r.leg.slope} onChange={(v) => editLeg(r.leg.id, { slope: v as SlopeId })} options={SLOPE.map((x) => ({ value: x.id, label: x.label }))} ariaLabel={`Slope on leg ${r.no}`} fit />
                          </td>
                          <td className="nav-noprint">
                            <button type="button" className="btn btn-ghost" onClick={(e) => (e.stopPropagation(), dropLeg(r.leg.id))} aria-label={`Remove leg ${r.no}`}>
                              <IconTrash />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot>
                      <tr>
                        <td colSpan={7}>Total</td>
                        <td className="nav-mono">{Math.round(totals.metres)} m</td>
                        <td className="nav-mono">{Math.round(totals.paces)}</td>
                        <td className="nav-mono">{formatMinutes(totals.minutes)}</td>
                        <td colSpan={3} />
                      </tr>
                    </tfoot>
                  </table>
                </div>
              )}
              {leaning && (
                <p className="nav-hint">
                  A paces figure marked <b>?</b> leans on an estimate rather than on a run you have walked. Record one on the pacing page and every sheet that crosses that going corrects itself.
                </p>
              )}
              {sheet.note && <p className="nav-hint" style={{ whiteSpace: 'pre-wrap' }}>{sheet.note}</p>}
            </section>
          </div>
        )}
        <SheetNote />
      </div>
      {removing && sheet && (
        <ConfirmModal
          title={`Delete ${sheet.name}?`}
          body="The route and its legs go. Your pace book and drill record are not touched."
          confirmLabel="Delete"
          onConfirm={async () => {
            await nav.remove('sheets', sheet.id)
            navigate('/navigation/data-sheets')
          }}
          onClose={() => setRemoving(false)}
        />
      )}
    </>
  )
}
