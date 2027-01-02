import { useState } from 'react'
import { SquareProtractor, newProtractor, protractorReadout, threadEnd, type ProtractorState } from '../../components/navigation/Protractor'
import { Readout, SheetNote, Status, UnitToggle } from '../../components/navigation/shared'
import { PageHeader } from '../../components/PageHeader'
import { MILS, backBearing, formatAngle, gridRef, gridToMagnetic, normMil } from '../../lib/navigation/model'
import { useNavigation } from '../../lib/navigation/store'
import { MapSheet } from '../../personal/components/navigation/Sheet'
import { toX, toY } from '../../personal/lib/navigation/terrain'
import '../../navigation.css'

/** Navigation → Protractor: the square protractor and its thread, over the sheet. */
export function NavigationProtractorPage() {
  const { book, error } = useNavigation()
  const [p, setP] = useState<ProtractorState>(() => newProtractor(62.9, 33.9))
  const unit = book?.settings.unit ?? 'mils'
  const gma = book?.settings.gmaMils ?? 9

  const r = protractorReadout(p)
  const end = threadEnd(p)
  const off = Math.min(normMil(p.rotation), MILS - normMil(p.rotation))

  return (
    <>
      <PageHeader
        eyebrow="Navigation"
        title="Square protractor"
        meta={<p className="nav-sub">Centre hole on where you are, zero on grid north, thread swung to where you are going. The figure the thread crosses is a grid bearing — always, and only if the plate is square to the grid.</p>}
        actions={
          <>
            <button type="button" className="btn btn-ghost" onClick={() => setP({ ...p, rotation: 0 })} disabled={off === 0}>
              Square to grid
            </button>
            <UnitToggle unit={unit} />
          </>
        }
      />
      <div className="px-5 py-6 sm:px-8">
        <Status error={error} loading={!book} />
        {book && (
          <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_20rem]">
            <div className="min-w-0 space-y-4">
              <div className="nav-map">
                <MapSheet
                  window={[60.4, 30.6, 67.6, 37.4]}
                  height={560}
                  layers={{ relief: true, water: true, vegetation: true, cultural: true, grid: true, labels: true, heights: true }}
                  ariaLabel="The sheet, with a square protractor lying on it"
                >
                  {/* Grid north through the centre hole: what the zero is supposed to lie along. */}
                  <line x1={toX(p.e)} y1={toY(p.n + 2.2)} x2={toX(p.e)} y2={toY(p.n - 2.2)} stroke="#2f6fb5" strokeWidth={2} strokeDasharray="9 6" opacity={0.85} />
                  <SquareProtractor state={p} onChange={setP} />
                </MapSheet>
              </div>
              <p className="nav-hint">
                Drag the plate to move the centre hole, the knob on its corner to turn it, and the red bead to swing the thread. The blue dashed line is grid north through the hole.
              </p>
            </div>

            <div className="space-y-4">
              <div className="nav-readouts">
                <Readout label="Off the card" value={formatAngle(r.card, unit)} tone={r.square ? undefined : 'warn'} />
                <Readout label="Grid bearing" value={formatAngle(r.grid, unit)} tone="go" />
                <Readout label="Magnetic to walk" value={formatAngle(gridToMagnetic(r.grid, gma), unit)} note={`grid − ${gma} mils`} />
                <Readout label="Back bearing" value={formatAngle(backBearing(r.grid), unit)} />
                <Readout label="Leg" value={`${Math.round(r.metres)} m`} />
              </div>

              <div className="nav-verdict" data-ok={r.square}>
                {r.square ? (
                  <>
                    The plate is square to the grid, so what the thread crosses <b>is</b> the grid bearing.
                  </>
                ) : (
                  <>
                    The plate is <b>{Math.round(off)} mils</b> off the grid. The card says <b>{formatAngle(r.card, unit)}</b> and the real grid bearing is <b>{formatAngle(r.grid, unit)}</b> — every leg measured like this is wrong by the same amount, which is why it survives a check against the other legs.
                  </>
                )}
              </div>

              <div className="panel p-4">
                <h2 className="nav-title">The two ends</h2>
                <dl className="grid gap-2 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt style={{ color: 'var(--ink-soft)' }}>Centre hole</dt>
                    <dd className="font-mono font-semibold">{gridRef(p.e, p.n)}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt style={{ color: 'var(--ink-soft)' }}>Thread end</dt>
                    <dd className="font-mono font-semibold">{gridRef(end[0], end[1])}</dd>
                  </div>
                </dl>
                <p className="nav-hint">Six figures: the hundred-metre square each end is in. The corner scales on a real plate are what save you estimating the tenths.</p>
              </div>

              <div className="panel p-4">
                <h2 className="nav-title">Two ways to be 3200 out</h2>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-soft)' }}>
                  Zero at the bottom of the sheet instead of the top, and measuring from the destination instead of the origin. Both give a clean, confident reading of the back bearing and neither looks wrong. Check the quadrant first: if the far end is north-east of the hole, the answer is between 0 and 1600.
                </p>
              </div>
            </div>
          </div>
        )}
        <SheetNote />
      </div>
    </>
  )
}
