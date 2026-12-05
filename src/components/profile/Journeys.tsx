import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { api, type Place, type PlannedJourney } from '../../lib/api'
import { useData } from '../../lib/data-context'
import { formatStamp } from '../../lib/format'
import {
  TRAVEL,
  TRAVEL_LABEL,
  formatDistance,
  formatDuration,
  legColour,
  legTitle,
  rideSummary,
} from '../../lib/transit'
import type { RouteLeg, SavedRoute, Student, TravelMode } from '../../lib/types'
import { Field } from '../Field'
import { IconEdit, IconTrash } from '../Icons'
import { Modal } from '../Modal'
import { JourneyMap } from './JourneyMap'

// ---- mode chain ---------------------------------------------------------------

/** Walk 4 min › EW 6 stops › Walk › Bus 167 › Walk, as coloured chips. */
export function ModeChain({ legs, dense }: { legs: RouteLeg[]; dense?: boolean }) {
  return (
    <span className={`jr-chain ${dense ? 'is-dense' : ''}`}>
      {legs.map((l, i) => (
        <span key={i} className="jr-chain-item">
          {i > 0 && <span className="jr-chev" aria-hidden>›</span>}
          <span
            className={`jr-chip ${l.mode === 'WALK' ? 'is-walk' : ''}`}
            style={{ ['--c' as string]: legColour(l) }}
            title={`${legTitle(l)}, ${formatDuration(l.durationS)}`}
          >
            {l.mode === 'WALK' ? 'Walk' : l.mode === 'BUS' ? l.line ?? 'Bus' : l.mode === 'CYCLE' || l.mode === 'DRIVE' ? legTitle(l) : (l.line ?? 'MRT').toUpperCase()}
            {!dense && <small>{formatDuration(l.durationS)}</small>}
          </span>
        </span>
      ))}
    </span>
  )
}

// ---- step-by-step ----------------------------------------------------------------

/** The journey read top to bottom: every leg, every change, every turn. */
export function JourneySteps({ legs, fromLabel, toLabel }: { legs: RouteLeg[]; fromLabel: string; toLabel: string }) {
  return (
    <ol className="jr-steps">
      <li className="jr-stop is-end">
        <span className="jr-node" />
        <b>{fromLabel}</b>
      </li>
      {legs.map((l, i) => (
        <LegRow key={i} leg={l} last={i === legs.length - 1} />
      ))}
      <li className="jr-stop is-end is-home">
        <span className="jr-node" />
        <b>{toLabel}</b>
      </li>
    </ol>
  )
}

function LegRow({ leg, last }: { leg: RouteLeg; last: boolean }) {
  const [open, setOpen] = useState(false)
  const ride = leg.mode !== 'WALK' && leg.mode !== 'CYCLE' && leg.mode !== 'DRIVE'
  const steps = leg.steps?.filter((s) => s.distanceM > 0) ?? []
  return (
    <>
      <li className={`jr-leg ${leg.mode === 'WALK' ? 'is-walk' : ''}`} style={{ ['--c' as string]: legColour(leg) }}>
        <span className="jr-rail" />
        <div className="min-w-0">
          <p className="flex flex-wrap items-baseline gap-x-2">
            <b>{legTitle(leg)}</b>
            <span className="mono text-[11px]" style={{ color: 'var(--ink-soft)' }}>
              {formatDuration(leg.durationS)} · {formatDistance(leg.distanceM)}
              {ride && leg.stops ? ` · ${leg.stops} ${leg.stops === 1 ? 'stop' : 'stops'}` : ''}
            </span>
          </p>
          {ride ? (
            <p className="mt-0.5 text-xs" style={{ color: 'var(--ink-soft)' }}>
              Board at {leg.from}
              {leg.fromCode && <span className="jr-code">{leg.fromCode}</span>} · alight at {leg.to}
              {leg.toCode && <span className="jr-code">{leg.toCode}</span>}
              {leg.lineName && leg.mode === 'BUS' && <span className="block opacity-80">towards {leg.lineName.replace(/^.*?(?:-|to)\s*/i, '') || leg.lineName}</span>}
            </p>
          ) : (
            steps.length > 0 && (
              <>
                <button type="button" className="label mt-1 hover:text-[var(--ink)]" onClick={() => setOpen((v) => !v)}>
                  {steps.length} {steps.length === 1 ? 'turn' : 'turns'} {open ? '▲' : '▼'}
                </button>
                {open && (
                  <ul className="mt-1.5 space-y-1">
                    {steps.map((s, i) => (
                      <li key={i} className="flex gap-2 text-xs">
                        <span className="mono w-[6ch] shrink-0 text-right" style={{ color: 'var(--ink-faint)' }}>
                          {formatDistance(s.distanceM)}
                        </span>
                        <span>{s.text}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </>
            )
          )}
        </div>
      </li>
      {!last && (
        <li className="jr-stop">
          <span className="jr-node" style={{ ['--c' as string]: legColour(leg) }} />
          <span className="text-xs">
            {leg.to}
            {leg.toCode && <span className="jr-code">{leg.toCode}</span>}
          </span>
        </li>
      )}
    </>
  )
}

// ---- address ------------------------------------------------------------------------

export function AddressCard({ student, compact }: { student: Student; compact?: boolean }) {
  const [editing, setEditing] = useState(false)
  const a = student.address
  return (
    <div className={compact ? '' : 'panel'}>
      <div className={`flex items-start justify-between gap-3 ${compact ? '' : 'px-5 py-3.5'}`}>
        <div className="min-w-0">
          <p className="label">address</p>
          {a ? (
            <>
              <p className="mt-1 text-sm">{a.line1 || a.label}</p>
              {a.line2 && <p className="text-sm">{a.line2}</p>}
              <p className="mono mt-0.5 text-[11px]" style={{ color: 'var(--ink-soft)' }}>
                Singapore {a.postal}
                {a.lat === undefined && <span style={{ color: 'var(--assigned)' }}> · not on the map</span>}
              </p>
            </>
          ) : (
            <p className="mt-1 text-sm" style={{ color: 'var(--ink-faint)' }}>
              No address yet.
            </p>
          )}
        </div>
        <button type="button" className="btn btn-ghost shrink-0 !px-2" onClick={() => setEditing(true)} aria-label="Edit address">
          <IconEdit className="h-3.5 w-3.5" />
        </button>
      </div>
      {editing && <AddressForm student={student} onClose={() => setEditing(false)} />}
    </div>
  )
}

function AddressForm({ student, onClose }: { student: Student; onClose: () => void }) {
  const { reload } = useData()
  const [line1, setLine1] = useState(student.address?.line1 ?? '')
  const [line2, setLine2] = useState(student.address?.line2 ?? '')
  const [postal, setPostal] = useState(student.address?.postal ?? '')
  const [found, setFound] = useState<Place | null>(null)
  const [looking, setLooking] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Six digits is a whole postal code: look it up and offer OneMap's address.
  useEffect(() => {
    const code = postal.replace(/\D/g, '')
    if (code.length !== 6) {
      setFound(null)
      return
    }
    let live = true
    setLooking(true)
    api
      .searchPlaces(code)
      .then(({ results }) => live && setFound(results.find((r) => r.postal === code) ?? results[0] ?? null))
      .catch(() => live && setFound(null))
      .finally(() => live && setLooking(false))
    return () => {
      live = false
    }
  }, [postal])

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    const code = postal.replace(/\D/g, '')
    if (code && code.length !== 6) return setError('A Singapore postal code has six digits.')
    setBusy(true)
    setError(null)
    try {
      const res = await api.updateStudent(student.id, {
        address: !line1.trim() && !code ? null : { line1: line1.trim(), line2: line2.trim(), postal: code },
      })
      await reload()
      if (res.geocodeError) {
        setError(`Saved, but it is not on the map: ${res.geocodeError}`)
        setBusy(false)
        return
      }
      onClose()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save.')
      setBusy(false)
    }
  }

  return (
    <Modal
      eyebrow="Address"
      title={student.address ? 'Edit address' : 'Add an address'}
      onClose={onClose}
      footer={
        <>
          {student.address && (
            <button
              type="button"
              className="btn btn-ghost btn-danger mr-auto"
              onClick={async () => {
                await api.updateStudent(student.id, { address: null })
                await reload()
                onClose()
              }}
            >
              Remove
            </button>
          )}
          <button type="button" className="btn btn-ghost" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" form="address-form" className="btn btn-primary" disabled={busy}>
            {busy ? 'Saving…' : 'Save'}
          </button>
        </>
      }
    >
      <form id="address-form" onSubmit={submit} className="space-y-4">
        <Field label="Postal code" hint="six digits, looked up on OneMap">
          <input className="field mono" inputMode="numeric" maxLength={6} value={postal} onChange={(e) => setPostal(e.target.value)} placeholder="560123" autoFocus />
        </Field>
        {(looking || found) && (
          <div className="frame flex items-center justify-between gap-3 px-3 py-2 text-sm">
            <span className="min-w-0 truncate">{looking ? 'Looking it up…' : found?.address}</span>
            {found && !looking && (
              <button
                type="button"
                className="btn btn-ghost shrink-0"
                onClick={() => setLine1(found.address.replace(/\s*Singapore\s*\d{6}$/i, '').trim())}
              >
                Use this
              </button>
            )}
          </div>
        )}
        <Field label="Address line 1" hint="block, street">
          <input className="field" value={line1} onChange={(e) => setLine1(e.target.value)} placeholder="Blk 123 Ang Mo Kio Avenue 3" />
        </Field>
        <Field label="Address line 2" hint="unit, building, optional">
          <input className="field" value={line2} onChange={(e) => setLine2(e.target.value)} placeholder="#08-1234" />
        </Field>
        {error && (
          <p className="font-mono text-xs" style={{ color: 'var(--overdue)' }}>
            {error}
          </p>
        )}
      </form>
    </Modal>
  )
}

// ---- where from ------------------------------------------------------------------------

function PlaceSearch({ value, onPick }: { value: Place | null; onPick: (p: Place) => void }) {
  const [q, setQ] = useState(value?.label ?? '')
  const [results, setResults] = useState<Place[]>([])
  const [open, setOpen] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const typed = useRef(false)

  useEffect(() => {
    if (!typed.current) setQ(value?.label ?? '')
  }, [value])

  useEffect(() => {
    if (!typed.current || q.trim().length < 2) {
      setResults([])
      return
    }
    let live = true
    const t = setTimeout(() => {
      api
        .searchPlaces(q.trim())
        .then(({ results }) => {
          if (!live) return
          setResults(results)
          setError(null)
          setOpen(true)
        })
        .catch((err) => live && setError(err instanceof Error ? err.message : 'Search failed.'))
    }, 280)
    return () => {
      live = false
      clearTimeout(t)
    }
  }, [q])

  return (
    <div className="relative">
      <input
        className="field"
        value={q}
        onChange={(e) => {
          typed.current = true
          setQ(e.target.value)
        }}
        onFocus={() => results.length && setOpen(true)}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
        placeholder="A school, an MRT station, a postal code…"
      />
      {open && results.length > 0 && (
        <ul className="jr-results">
          {results.map((r, i) => (
            <li key={i}>
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => {
                  typed.current = false
                  onPick(r)
                  setQ(r.label)
                  setOpen(false)
                }}
              >
                <b>{r.label}</b>
                <span>{r.address}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
      {error && (
        <p className="mt-1 font-mono text-[11px]" style={{ color: 'var(--overdue)' }}>
          {error}
        </p>
      )}
    </div>
  )
}

// ---- planner -------------------------------------------------------------------------------

/** "2026-12-05T07:30" -> OneMap's MM-DD-YYYY and HH:MM. */
function oneMapWhen(local: string) {
  const m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}:\d{2})/.exec(local)
  return m ? { date: `${m[2]}-${m[3]}-${m[1]}`, time: m[4] } : {}
}

export function JourneyPlanner({ student, school }: { student: Student; school?: string }) {
  const { reload } = useData()
  const home = student.address
  const [from, setFrom] = useState<Place | null>(null)
  const [travel, setTravel] = useState<TravelMode>('pt')
  const [when, setWhen] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [results, setResults] = useState<PlannedJourney[]>([])
  const [pick, setPick] = useState(0)
  const [logged, setLogged] = useState<SavedRoute | null>(null)

  // Start from the school, since that is the journey a teacher asks about.
  useEffect(() => {
    if (!school || from) return
    let live = true
    api
      .searchPlaces(school)
      .then(({ results }) => live && results[0] && setFrom(results[0]))
      .catch(() => {})
    return () => {
      live = false
    }
  }, [school, from])

  const homePt = useMemo(
    () => (home?.lat !== undefined && home.lng !== undefined ? { lat: home.lat, lng: home.lng, label: home.label ?? home.line1 } : undefined),
    [home]
  )
  const fromPt = useMemo(
    () => (logged ? { lat: logged.fromLat, lng: logged.fromLng, label: logged.fromLabel } : from ? { lat: from.lat, lng: from.lng, label: from.label } : undefined),
    [logged, from]
  )

  const routes = useMemo(() => {
    if (logged) return [logged.legs]
    if (!results.length) return []
    const active = results[pick] ?? results[0]
    return [active.legs, ...results.filter((r) => r !== active).map((r) => r.legs)]
  }, [results, pick, logged])

  async function plan() {
    if (!from) return setError('Pick where the journey starts.')
    setBusy(true)
    setError(null)
    setLogged(null)
    try {
      const res = await api.planJourneys({ studentId: student.id, from: { lat: from.lat, lng: from.lng, label: from.label }, travel, ...oneMapWhen(when) })
      setResults(res.journeys.sort((a, b) => a.durationS - b.durationS))
      setPick(0)
      await reload()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not plan that.')
    } finally {
      setBusy(false)
    }
  }

  if (!homePt) {
    return (
      <section className="panel space-y-3 p-5">
        <p className="label">plan a journey</p>
        <p className="text-sm" style={{ color: 'var(--ink-soft)' }}>
          Add an address with a postal code OneMap can find, and journeys to it can be planned, drawn and logged here.
        </p>
        <AddressCard student={student} compact />
      </section>
    )
  }

  const active = results[pick]

  return (
    <div className="grid items-start gap-4 lg:grid-cols-[22rem_1fr]">
      <section className="panel min-w-0">
        <header className="border-b px-5 py-3 hairline">
          <h2 className="label">plan a journey home</h2>
        </header>
        <div className="space-y-3 p-5">
          <Field label="From">
            <PlaceSearch value={from} onPick={(p) => setFrom(p)} />
          </Field>
          <AddressCard student={student} compact />
          <div className="jr-travel" role="radiogroup" aria-label="How to travel">
            {TRAVEL.map((t) => (
              <button key={t.id} type="button" role="radio" aria-checked={travel === t.id} onClick={() => setTravel(t.id)} title={t.label}>
                {t.short}
              </button>
            ))}
          </div>
          {(travel === 'pt' || travel === 'bus' || travel === 'rail') && (
            <Field label="Leave at" hint="blank for now">
              <input className="field mono" type="datetime-local" value={when} onChange={(e) => setWhen(e.target.value)} />
            </Field>
          )}
          <button type="button" className="btn btn-primary w-full justify-center" onClick={plan} disabled={busy || !from}>
            {busy ? 'Asking OneMap…' : 'Plan journey'}
          </button>
          {error && (
            <p className="font-mono text-xs" style={{ color: 'var(--overdue)' }}>
              {error}
            </p>
          )}
        </div>

        {results.length > 0 && (
          <ul className="divide-y border-t hairline" style={{ borderColor: 'var(--line-soft)' }}>
            {results.map((j, i) => (
              <li key={j.routeId + i}>
                <button
                  type="button"
                  className={`jr-option ${i === pick && !logged ? 'is-active' : ''}`}
                  onClick={() => {
                    setLogged(null)
                    setPick(i)
                  }}
                >
                  <span className="flex items-baseline justify-between gap-2">
                    <b className="text-base">{formatDuration(j.durationS)}</b>
                    <span className={`jr-badge ${j.isNew ? 'is-new' : ''}`}>{j.isNew ? 'new path, logged' : `seen ${j.seen}×`}</span>
                  </span>
                  <ModeChain legs={j.legs} />
                  <span className="mono text-[10px]" style={{ color: 'var(--ink-faint)' }}>
                    {formatDistance(j.distanceM)}
                    {j.walkS !== undefined && ` · walk ${formatDuration(j.walkS)}`}
                    {j.transfers !== undefined && ` · ${j.transfers} ${j.transfers === 1 ? 'change' : 'changes'}`}
                    {j.fare && ` · $${j.fare}`}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <div className="min-w-0 space-y-4">
        <div className="panel overflow-hidden">
          <JourneyMap home={homePt} origin={fromPt} routes={routes} height="min(62vh, 560px)" />
        </div>
        {(logged || active) && (
          <section className="panel p-5">
            <p className="label mb-3">{logged ? `logged path · ${TRAVEL_LABEL[logged.travel]}` : 'step by step'}</p>
            <JourneySteps legs={logged ? logged.legs : active.legs} fromLabel={fromPt?.label ?? 'Start'} toLabel={homePt.label ?? 'Home'} />
          </section>
        )}
        <JourneyLog student={student} onShow={(r) => setLogged(r)} showing={logged?.id} />
      </div>
    </div>
  )
}

// ---- the log ---------------------------------------------------------------------------------

export function JourneyLog({
  student,
  limit,
  seeAllTo,
  onShow,
  showing,
}: {
  student: Student
  limit?: number
  seeAllTo?: string
  onShow?: (r: SavedRoute) => void
  showing?: string
}) {
  const { reload } = useData()
  const [removing, setRemoving] = useState<string | null>(null)
  const all = student.routes ?? []
  const list = limit ? all.slice(0, limit) : all

  return (
    <section className="panel">
      <header className="flex items-center justify-between gap-3 border-b px-5 py-3 hairline">
        <div className="flex items-baseline gap-2.5">
          <h2 className="label">logged paths</h2>
          <span className="mono text-xs" style={{ color: 'var(--ink-faint)' }}>
            {all.length}
          </span>
        </div>
        <span className="label normal-case">unique only</span>
      </header>
      {list.length === 0 ? (
        <p className="px-5 py-5 text-sm" style={{ color: 'var(--ink-faint)' }}>
          Every distinct path OneMap returns is logged here. The same path again is counted, not stored twice.
        </p>
      ) : (
        <ul className="divide-y" style={{ borderColor: 'var(--line-soft)' }}>
          {list.map((r) => (
            <li key={r.id} className={`group flex items-start gap-3 px-5 py-3 ${showing === r.id ? 'jr-showing' : ''}`}>
              <button type="button" className="min-w-0 flex-1 text-left" onClick={() => onShow?.(r)} disabled={!onShow}>
                <span className="flex flex-wrap items-baseline gap-x-2">
                  <b>{formatDuration(r.durationS)}</b>
                  <span className="text-sm">{rideSummary(r.legs)}</span>
                  <span className="label normal-case">{TRAVEL_LABEL[r.travel]}</span>
                </span>
                <span className="mt-1 block">
                  <ModeChain legs={r.legs} dense />
                </span>
                <span className="mono mt-1 block truncate text-[10px]" style={{ color: 'var(--ink-faint)' }}>
                  from {r.fromLabel} · {formatDistance(r.distanceM)} · seen {r.seen}× · last {formatStamp(r.lastSeenAt)}
                </span>
              </button>
              <button
                type="button"
                className="btn btn-ghost btn-danger shrink-0 !px-2 opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100"
                disabled={removing === r.id}
                aria-label="Remove this path from the log"
                onClick={async () => {
                  setRemoving(r.id)
                  try {
                    await api.deleteJourney(student.id, r.id)
                    await reload()
                  } finally {
                    setRemoving(null)
                  }
                }}
              >
                <IconTrash className="h-3.5 w-3.5" />
              </button>
            </li>
          ))}
        </ul>
      )}
      {seeAllTo && all.length > list.length && <SeeAll to={seeAllTo} count={all.length} />}
    </section>
  )
}

/** The footer every capped list ends with. */
export function SeeAll({ to, count, label = 'See all' }: { to: string; count: number; label?: string }) {
  return (
    <Link to={to} className="see-all">
      {label} <span className="mono">{count}</span> <span aria-hidden>→</span>
    </Link>
  )
}

/** A small map for the profile: home, and the most recent logged path. */
export function JourneyPreview({ student, to }: { student: Student; to: string }) {
  const a = student.address
  const latest = student.routes?.[0]
  const routes = useMemo(() => (latest ? [latest.legs] : []), [latest])
  const home = useMemo(() => (a?.lat !== undefined && a.lng !== undefined ? { lat: a.lat, lng: a.lng, label: a.label } : undefined), [a])
  const origin = useMemo(() => (latest ? { lat: latest.fromLat, lng: latest.fromLng, label: latest.fromLabel } : undefined), [latest])
  return (
    <section className="panel overflow-hidden">
      <header className="flex items-center justify-between gap-3 border-b px-5 py-3 hairline">
        <div className="flex items-baseline gap-2.5">
          <h2 className="label">home &amp; journeys</h2>
          <span className="mono text-xs" style={{ color: 'var(--ink-faint)' }}>
            {student.routes?.length ?? 0}
          </span>
        </div>
        <Link to={to} className="btn btn-ghost">
          Plan
        </Link>
      </header>
      <div className="grid sm:grid-cols-[1fr_15rem]">
        {home ? (
          <JourneyMap home={home} origin={origin} routes={routes} height={220} compact />
        ) : (
          <div className="flex h-[220px] items-center justify-center px-6 text-center text-sm" style={{ color: 'var(--ink-faint)', background: 'var(--line-soft)' }}>
            {a ? 'The postal code is not on OneMap yet.' : 'Add an address to see home on the map.'}
          </div>
        )}
        <div className="space-y-3 border-t p-4 hairline sm:border-t-0 sm:border-l">
          <AddressCard student={student} compact />
          {latest && (
            <div>
              <p className="label">latest path</p>
              <p className="mt-1 text-sm">
                <b>{formatDuration(latest.durationS)}</b> from {latest.fromLabel}
              </p>
              <span className="mt-1 block">
                <ModeChain legs={latest.legs} dense />
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
