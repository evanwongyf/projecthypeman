import { useCallback, useMemo, useState } from 'react'
import { CardStrip } from '../../components/navigation/Compass'
import { SquareProtractor, newProtractor, type ProtractorState } from '../../components/navigation/Protractor'
import { Readout, SheetNote, Status, UnitToggle } from '../../components/navigation/shared'
import { PageHeader } from '../../components/PageHeader'
import {
  DRILL_KINDS,
  GOING,
  MILS,
  angleGap,
  backBearing,
  bearingBetween,
  degToMil,
  distanceBetween,
  drillLabel,
  formatAngle,
  goingLabel,
  gridRef,
  gridToMagnetic,
  magneticToGrid,
  milToDeg,
  pad4,
  paceFor,
  type DrillKind,
  type GoingId,
  type Unit,
} from '../../lib/navigation/model'
import { nav, useNavigation } from '../../lib/navigation/store'
import { MapSheet } from '../../personal/components/navigation/Sheet'
import { toX, toY } from '../../personal/lib/navigation/terrain'
import '../../navigation.css'

type Question =
  | { kind: 'prism'; reading: number }
  | { kind: 'convert'; from: 'grid' | 'magnetic'; bearing: number; gma: number }
  | { kind: 'back'; bearing: number }
  | { kind: 'grid-ref'; at: [number, number] }
  | { kind: 'protractor'; from: [number, number]; to: [number, number] }
  | { kind: 'paces'; metres: number; going: GoingId }

const rnd = (lo: number, hi: number) => lo + Math.random() * (hi - lo)
/** A window round the leg that stays on the sheet, so the extract never runs off its edge. */
function onSheet(a: [number, number], b: [number, number]): [number, number, number, number] {
  const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v))
  const e0 = clamp(Math.min(a[0], b[0]) - 2.4, 60, 68)
  const e1 = clamp(Math.max(a[0], b[0]) + 2.4, 60, 68)
  const n0 = clamp(Math.min(a[1], b[1]) - 2, 30, 38)
  const n1 = clamp(Math.max(a[1], b[1]) + 2, 30, 38)
  return [e0, n0, e1, n1]
}
const rndMil = () => Math.round(rnd(0, MILS) / 5) * 5
/** Somewhere on the sheet, clear of its very edge. */
const rndPoint = (): [number, number] => [Math.round(rnd(60.6, 67.4) * 100) / 100, Math.round(rnd(30.6, 37.4) * 100) / 100]

function make(kind: DrillKind): Question {
  switch (kind) {
    case 'prism':
      return { kind, reading: rndMil() }
    case 'convert':
      return { kind, from: Math.random() < 0.5 ? 'grid' : 'magnetic', bearing: rndMil(), gma: Math.round(rnd(20, 180) / 5) * 5 }
    case 'back':
      return { kind, bearing: rndMil() }
    case 'grid-ref':
      return { kind, at: rndPoint() }
    case 'protractor': {
      const from = rndPoint()
      const mils = rndMil()
      const km = rnd(0.9, 2.6)
      const rad = (milToDeg(mils) * Math.PI) / 180
      const to: [number, number] = [
        Math.min(67.4, Math.max(60.6, from[0] + Math.sin(rad) * km)),
        Math.min(37.4, Math.max(30.6, from[1] + Math.cos(rad) * km)),
      ]
      return { kind, from, to }
    }
    case 'paces':
      return { kind, metres: Math.round(rnd(150, 1400) / 25) * 25, going: GOING[Math.floor(Math.random() * GOING.length)].id }
  }
}

/** Navigation → Drills: the same questions the field asks, one at a time, and a reason with every answer. */
export function NavigationDrillsPage() {
  const { book, error } = useNavigation()
  const [kind, setKind] = useState<DrillKind | null>(null)
  const [q, setQ] = useState<Question | null>(null)
  const [typed, setTyped] = useState('')
  const [verdict, setVerdict] = useState<{ ok: boolean; says: string } | null>(null)
  const [plate, setPlate] = useState<ProtractorState>(() => newProtractor(62.9, 33.9))
  const unit: Unit = book?.settings.unit ?? 'mils'

  const next = useCallback(
    (k: DrillKind) => {
      const question = make(k)
      setKind(k)
      setQ(question)
      setTyped('')
      setVerdict(null)
      if (question.kind === 'protractor') setPlate(newProtractor(question.from[0], question.from[1]))
    },
    []
  )

  /** What this drill has scored, counted from its entries rather than kept as a total. */
  const tally = useMemo(() => {
    const out = new Map<DrillKind, { done: number; right: number }>()
    for (const d of book?.drills ?? []) {
      const t = out.get(d.kind) ?? { done: 0, right: 0 }
      t.done += 1
      if (d.correct) t.right += 1
      out.set(d.kind, t)
    }
    return out
  }, [book])

  function check() {
    if (!q || !book) return
    const asMils = (v: number) => (unit === 'mils' ? v : degToMil(v))
    const given = Number(typed.replace(/[^\d.-]/g, ''))
    const said = (mils: number) => formatAngle(mils, unit)
    let ok = false
    let says = ''
    let slip = 0

    if (q.kind === 'prism') {
      const want = q.reading
      slip = angleGap(asMils(given), want)
      ok = slip <= 20
      says = ok
        ? `${said(want)}. Within ${Math.round(slip)} mils — at 1 km that is ${Math.round((slip / MILS) * 2 * Math.PI * 1000)} m of error on the ground.`
        : `The hairline is on ${said(want)}. The figure under it is the hundreds — ${String(Math.floor(want / 100)).padStart(2, '0')} — and the 20-mil graduations carry the rest.`
    } else if (q.kind === 'convert') {
      const want = q.from === 'grid' ? gridToMagnetic(q.bearing, q.gma) : magneticToGrid(q.bearing, q.gma)
      slip = angleGap(asMils(given), want)
      ok = slip <= 2
      says = `${said(want)}. ${q.from === 'grid' ? 'Grid to magnetic: SUBTRACT the grid magnetic angle' : 'Magnetic to grid: ADD the grid magnetic angle'} — ${pad4(q.bearing)} ${q.from === 'grid' ? '−' : '+'} ${q.gma} = ${pad4(want)}.`
    } else if (q.kind === 'back') {
      const want = backBearing(q.bearing)
      slip = angleGap(asMils(given), want)
      ok = slip <= 2
      says = `${said(want)}. Add 3200 and take 6400 off if you go past it: ${pad4(q.bearing)} + 3200 = ${pad4(want)}.`
    } else if (q.kind === 'grid-ref') {
      const want = gridRef(q.at[0], q.at[1], 6)
      const cleaned = typed.replace(/\s+/g, '')
      ok = cleaned === want
      slip = ok ? 0 : 1
      says = ok
        ? `${want}. Eastings first, then northings.`
        : `${want}. Read the first vertical grid line to the LEFT of the point and the first horizontal line BELOW it, large figures only, then estimate the tenths. You wrote ${cleaned || '—'}.`
    } else if (q.kind === 'protractor') {
      const want = bearingBetween(q.from[0], q.from[1], q.to[0], q.to[1])
      slip = angleGap(asMils(given), want)
      ok = slip <= 30
      const metres = distanceBetween(q.from[0], q.from[1], q.to[0], q.to[1])
      says = ok
        ? `${said(want)}, over ${Math.round(metres)} m. Out by ${Math.round(slip)} mils.`
        : `${said(want)}. Centre hole on the red end, zero along a vertical grid line pointing to the top of the sheet, then read where the thread crosses. Out by ${Math.round(slip)} mils${angleGap(asMils(given), backBearing(want)) <= 30 ? ' — and that is the back bearing, so the plate or the ends were the wrong way round' : ''}.`
    } else {
      const answer = paceFor(book, { going: q.going, slope: 'flat', load: 'light', night: false })
      const want = (q.metres / 100) * answer.per100
      slip = Math.abs(given - want)
      ok = slip <= Math.max(5, want * 0.05)
      says = `${Math.round(want)} paces. ${answer.per100.toFixed(1)} per 100 m on ${goingLabel(q.going).toLowerCase()} × ${(q.metres / 100).toFixed(2)} hundred metres.${answer.source === 'estimated' ? ' That figure is an estimate — walk it and the drill marks you against your own count.' : ''}`
    }

    setVerdict({ ok, says })
    nav.logDrill(q.kind, ok, slip)
  }

  return (
    <>
      <PageHeader
        eyebrow="Navigation"
        title="Drills"
        meta={<p className="nav-sub">One question at a time, and a reason with every answer — including the right one. Nothing here is timed and nothing is kept as a score: the record below is the sum of the answers behind it.</p>}
        actions={<UnitToggle unit={unit} />}
      />
      <div className="px-5 py-6 sm:px-8">
        <Status error={error} loading={!book} />
        {book && !q && (
          <div className="nav-drill-grid">
            {DRILL_KINDS.map((d) => {
              const t = tally.get(d.id)
              return (
                <button key={d.id} type="button" className="panel" onClick={() => next(d.id)}>
                  <span className="font-semibold">{d.label}</span>
                  <span className="nav-sub">{d.blurb}</span>
                  <span className="nav-est">{t ? `${t.right} of ${t.done} right` : 'not attempted'}</span>
                </button>
              )
            })}
          </div>
        )}

        {book && q && kind && (
          <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_20rem]">
            <div className="min-w-0 space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <button type="button" className="btn btn-ghost" onClick={() => (setQ(null), setKind(null), setVerdict(null))}>
                  All drills
                </button>
                <h2 className="nav-title" style={{ margin: 0 }}>{drillLabel(kind)}</h2>
              </div>

              {q.kind === 'prism' && (
                <>
                  <p className="text-sm">Read the azimuth under the hairline.</p>
                  <CardStrip reading={q.reading} unit={unit} />
                </>
              )}

              {q.kind === 'convert' && (
                <p className="text-base leading-relaxed">
                  The declination diagram on this sheet gives a grid magnetic angle of <b className="font-mono">{q.gma} mils</b>, magnetic east of grid. You have a{' '}
                  <b>{q.from}</b> bearing of <b className="font-mono">{formatAngle(q.bearing, unit)}</b>. What is it as a <b>{q.from === 'grid' ? 'magnetic' : 'grid'}</b> bearing?
                </p>
              )}

              {q.kind === 'back' && (
                <p className="text-base leading-relaxed">
                  You walked out on <b className="font-mono">{formatAngle(q.bearing, unit)}</b>. What do you walk to come straight back?
                </p>
              )}

              {q.kind === 'grid-ref' && (
                <>
                  <p className="text-sm">Give the six-figure grid reference of the red point.</p>
                  <div className="nav-map">
                    <MapSheet
                      window={[q.at[0] - 1.6, q.at[1] - 1.3, q.at[0] + 1.6, q.at[1] + 1.3]}
                      height={380}
                      layers={{ relief: true, water: true, vegetation: true, cultural: true, grid: true, labels: true, heights: true }}
                      ariaLabel="A point marked on the sheet"
                    >
                      <circle cx={toX(q.at[0])} cy={toY(q.at[1])} r={9} fill="none" stroke="#c0392b" strokeWidth={4} />
                      <circle cx={toX(q.at[0])} cy={toY(q.at[1])} r={2.5} fill="#c0392b" />
                    </MapSheet>
                  </div>
                </>
              )}

              {q.kind === 'protractor' && (
                <>
                  <p className="text-sm">Measure the grid bearing of the red leg, from the solid end to the hollow one. The protractor is on the map — use it.</p>
                  <div className="nav-map">
                    <MapSheet
                      window={onSheet(q.from, q.to)}
                      height={460}
                      layers={{ relief: true, water: true, vegetation: false, cultural: true, grid: true, labels: false, heights: true }}
                      ariaLabel="A leg drawn on the sheet, with a protractor to measure it"
                    >
                      <line x1={toX(q.from[0])} y1={toY(q.from[1])} x2={toX(q.to[0])} y2={toY(q.to[1])} stroke="#c0392b" strokeWidth={3} />
                      <circle cx={toX(q.from[0])} cy={toY(q.from[1])} r={7} fill="#c0392b" stroke="#fff" strokeWidth={2} />
                      <circle cx={toX(q.to[0])} cy={toY(q.to[1])} r={7} fill="#fff" stroke="#c0392b" strokeWidth={3} />
                      <SquareProtractor state={plate} onChange={setPlate} />
                    </MapSheet>
                  </div>
                </>
              )}

              {q.kind === 'paces' && (
                <p className="text-base leading-relaxed">
                  The leg is <b className="font-mono">{q.metres} m</b> over <b>{goingLabel(q.going).toLowerCase()}</b>, flat, in light order. How many paces?
                </p>
              )}

              <div className="flex flex-wrap items-end gap-3">
                <label className="block">
                  <span className="label">{q.kind === 'grid-ref' ? 'Grid reference' : q.kind === 'paces' ? 'Paces' : unit === 'mils' ? 'Mils' : 'Degrees'}</span>
                  <input
                    className="field mt-1.5"
                    style={{ width: '11rem', fontFamily: 'var(--font-mono, monospace)' }}
                    inputMode="numeric"
                    value={typed}
                    autoFocus
                    disabled={!!verdict}
                    onChange={(e) => setTyped(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key !== 'Enter') return
                      e.preventDefault()
                      if (verdict) next(kind)
                      else if (typed.trim()) check()
                    }}
                  />
                </label>
                {verdict ? (
                  <button type="button" className="btn btn-primary" onClick={() => next(kind)}>
                    Next question
                  </button>
                ) : (
                  <button type="button" className="btn btn-primary" disabled={!typed.trim()} onClick={check}>
                    Check
                  </button>
                )}
              </div>

              {verdict && (
                <div className="nav-verdict" data-ok={verdict.ok}>
                  <b>{verdict.ok ? 'Right.' : 'Not that.'}</b> {verdict.says}
                </div>
              )}
            </div>

            <div className="space-y-4">
              <div className="nav-readouts">
                {DRILL_KINDS.filter((d) => d.id === kind).map((d) => {
                  const t = tally.get(d.id)
                  return <Readout key={d.id} label="This drill" value={t ? `${t.right}/${t.done}` : '0/0'} note="right, all time" />
                })}
              </div>
              <div className="panel p-4">
                <h2 className="nav-title">Other drills</h2>
                <ul className="grid gap-2">
                  {DRILL_KINDS.filter((d) => d.id !== kind).map((d) => (
                    <li key={d.id}>
                      <button type="button" className="fin-link" onClick={() => next(d.id)}>
                        {d.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
        <SheetNote />
      </div>
    </>
  )
}
