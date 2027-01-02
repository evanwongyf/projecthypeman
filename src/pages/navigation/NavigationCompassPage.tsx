import { useMemo, useState } from 'react'
import { PrismaticCompass } from '../../components/navigation/Compass'
import { Readout, SheetNote, Status, UnitToggle } from '../../components/navigation/shared'
import { Field } from '../../components/Field'
import { PageHeader } from '../../components/PageHeader'
import { Select } from '../../components/Select'
import { MILS, backBearing, bearingBetween, distanceBetween, formatAngle, magneticToGrid, normMil, pad4 } from '../../lib/navigation/model'
import { STANDING, standingOf } from '../../lib/navigation/places'
import { nav, useNavigation } from '../../lib/navigation/store'
import { MapSheet } from '../../personal/components/navigation/Sheet'
import { POINTS } from '../../personal/lib/navigation/sheet'
import { toX, toY } from '../../personal/lib/navigation/terrain'
import '../../navigation.css'

/** Navigation → Compass: sight a bearing, read it off the prism, and take it to the map. */
export function NavigationCompassPage() {
  const { book, error } = useNavigation()
  const [placeId, setPlaceId] = useState(STANDING[0].id)
  const [bearing, setBearing] = useState(1180)
  const place = standingOf(placeId)
  const settings = book?.settings
  const unit = settings?.unit ?? 'mils'
  const errorMils = settings?.compassErrorMils ?? 0
  const gma = settings?.gmaMils ?? 9

  const card = normMil(bearing + errorMils)
  const magnetic = bearing
  const grid = magneticToGrid(magnetic, gma)

  /** What the sighting wire is closest to, so the reading can be checked against something named. */
  const onTheWire = useMemo(() => {
    let best: { label: string; off: number; km: number; az: number } | null = null
    for (const p of POINTS) {
      if (!p.label) continue
      const az = bearingBetween(place.at[0], place.at[1], p.at[0], p.at[1])
      const off = Math.min(normMil(az - bearing), MILS - normMil(az - bearing))
      const km = distanceBetween(place.at[0], place.at[1], p.at[0], p.at[1]) / 1000
      if (!best || off < best.off) best = { label: p.label, off, km, az }
    }
    return best && best.off < 90 ? best : null
  }, [place, bearing])

  const rayKm = 9
  const rad = ((grid / MILS) * 2 * Math.PI)

  return (
    <>
      <PageHeader
        eyebrow="Navigation"
        title="Prismatic compass"
        meta={<p className="nav-sub">Turn until the wire is on the feature, then read the card through the prism. The view is computed from the same relief the contours are drawn from, so the bearing you read here is the bearing the protractor will give on the sheet.</p>}
        actions={<UnitToggle unit={unit} />}
      />
      <div className="px-5 py-6 sm:px-8">
        <Status error={error} loading={!book} />
        {book && (
          <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_21rem]">
            <div className="min-w-0 space-y-5">
              <PrismaticCompass at={place.at} bearing={bearing} onBearing={setBearing} errorMils={errorMils} unit={unit} />

              <div className="nav-readouts">
                <Readout label="Card reads" value={formatAngle(card, unit)} />
                <Readout label="Compass error" value={`${errorMils >= 0 ? '+' : '−'}${Math.abs(errorMils)}`} note="taken off the card" />
                <Readout label="Magnetic" value={formatAngle(magnetic, unit)} tone="go" />
                <Readout label="Grid" value={formatAngle(grid, unit)} note={`magnetic + ${gma} mils`} />
                <Readout label="Back bearing" value={formatAngle(backBearing(magnetic), unit)} />
              </div>

              <div className="panel p-4">
                <h2 className="nav-title">On the wire</h2>
                {onTheWire ? (
                  <p className="text-sm leading-relaxed">
                    <b>{onTheWire.label}</b>, {onTheWire.km.toFixed(2)} km away, bearing {formatAngle(onTheWire.az, unit)} magnetic.{' '}
                    {onTheWire.off <= 10 ? 'The wire is on it.' : `You are ${Math.round(onTheWire.off)} mils off it — at this range that is ${Math.round((onTheWire.off / MILS) * 2 * Math.PI * onTheWire.km * 1000)} m on the ground.`}
                  </p>
                ) : (
                  <p className="nav-sub">Nothing named within 90 mils of the wire. Turn until a feature comes under it.</p>
                )}
              </div>
            </div>

            <div className="space-y-5">
              <div className="panel p-4">
                <Field label="Standing at">
                  <Select value={placeId} onChange={setPlaceId} options={STANDING.map((s) => ({ value: s.id, label: s.label }))} ariaLabel="Standing at" />
                </Field>
                <p className="nav-hint">Grid {place.at[0].toFixed(2)} E, {place.at[1].toFixed(2)} N.</p>
              </div>

              <div className="nav-map">
                <MapSheet
                  window={[place.at[0] - 3.2, place.at[1] - 2.6, place.at[0] + 3.2, place.at[1] + 2.6]}
                  height={260}
                  layers={{ relief: true, water: true, vegetation: true, cultural: true, grid: true, labels: false, heights: true }}
                  ariaLabel="The sheet, with the line of sight drawn from where you stand"
                >
                  <line
                    x1={toX(place.at[0])}
                    y1={toY(place.at[1])}
                    x2={toX(place.at[0] + Math.sin(rad) * rayKm)}
                    y2={toY(place.at[1] + Math.cos(rad) * rayKm)}
                    stroke="#c0392b"
                    strokeWidth={3}
                    strokeDasharray="10 6"
                  />
                  <circle cx={toX(place.at[0])} cy={toY(place.at[1])} r={8} fill="#c0392b" stroke="#fff" strokeWidth={3} />
                </MapSheet>
              </div>
              <p className="nav-hint">The dashed line is the <b>grid</b> bearing — the magnetic one you just read, converted. Drawn on the map it should pass through whatever is on the wire.</p>

              <div className="panel p-4">
                <h2 className="nav-title">This compass</h2>
                <div className="grid gap-3">
                  <Field label="Compass error" hint="mils, + or −">
                    <input
                      type="number"
                      className="field"
                      value={errorMils}
                      step={10}
                      onChange={(e) => void nav.saveSettings({ compassErrorMils: Number(e.target.value) || 0 }).catch(() => {})}
                    />
                  </Field>
                  <Field label="Grid magnetic angle" hint="mils, magnetic east of grid">
                    <input
                      type="number"
                      className="field"
                      value={gma}
                      onChange={(e) => void nav.saveSettings({ gmaMils: Number(e.target.value) || 0 }).catch(() => {})}
                    />
                  </Field>
                </div>
                <p className="nav-hint">
                  Calibrate against a known line, write what it reads on masking tape on the back, and put it here: the instrument then shows the card with the error on it, exactly as the real one does, and the corrected figure beside it. Reading {pad4(card)} with {errorMils >= 0 ? 'a +' : 'a −'}
                  {Math.abs(errorMils)} error means {pad4(magnetic)}.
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
