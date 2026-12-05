import type { Config } from '@netlify/functions'
import { requireSession } from './_shared/auth.js'
import { OneMapError, route, signature } from './_shared/onemap.js'
import { mutate, newId, nowIso, readData } from './_shared/store.js'
import { TRAVEL_MODES, type SavedRoute, type TravelMode } from './_shared/types.js'

/** Most journeys kept per student; past this the one seen longest ago goes. */
const KEEP = 60

/**
 * Plan journeys from a starting point to a student's address, and log every
 * one OneMap returns. A path already in the log (same signature) is counted
 * again rather than stored twice, so the log only ever holds distinct paths.
 */
export default async (req: Request) => {
  const guard = await requireSession(req)
  if ('response' in guard) return guard.response
  const username = guard.session.username

  const body = (await req.json()) as {
    studentId?: string
    from?: { lat?: number; lng?: number; label?: string }
    travel?: string
    date?: string
    time?: string
  }
  const travel = body.travel as TravelMode
  if (!TRAVEL_MODES.includes(travel)) return Response.json({ error: 'Pick a way to travel.' }, { status: 400 })
  const fromLat = Number(body.from?.lat)
  const fromLng = Number(body.from?.lng)
  if (!Number.isFinite(fromLat) || !Number.isFinite(fromLng)) {
    return Response.json({ error: 'Pick where the journey starts.' }, { status: 400 })
  }
  // OneMap takes MM-DD-YYYY and HH:MM:SS; anything else falls back to now.
  const date = body.date && /^\d{2}-\d{2}-\d{4}$/.test(body.date) ? body.date : undefined
  const time = body.time && /^\d{2}:\d{2}(:\d{2})?$/.test(body.time) ? (body.time.length === 5 ? `${body.time}:00` : body.time) : undefined

  const data = await readData(username)
  const student = data.students.find((s) => s.id === body.studentId)
  if (!student) return Response.json({ error: 'Student not found.' }, { status: 404 })
  const home = student.address
  if (!home || home.lat === undefined || home.lng === undefined) {
    return Response.json({ error: 'Add an address OneMap can find first.' }, { status: 400 })
  }

  let journeys
  try {
    journeys = await route({ lat: fromLat, lng: fromLng }, { lat: home.lat, lng: home.lng }, travel, { date, time })
  } catch (err) {
    const status = err instanceof OneMapError ? err.status : 502
    return Response.json({ error: err instanceof Error ? err.message : 'OneMap could not plan that.' }, { status })
  }

  const fromLabel = (body.from?.label ?? '').trim().slice(0, 160) || `${fromLat.toFixed(5)}, ${fromLng.toFixed(5)}`
  const toLabel = home.label || [home.line1, home.postal].filter(Boolean).join(', ')
  const stamp = nowIso()

  const logged = await mutate(username, (fresh) => {
    const s = fresh.students.find((x) => x.id === student.id)
    if (!s) return null
    s.routes ??= []
    const out = journeys.map((j) => {
      const sig = signature(j.legs)
      const had = s.routes.find((r) => r.signature === sig)
      if (had) {
        had.seen += 1
        had.lastSeenAt = stamp
        return { ...j, routeId: had.id, isNew: false, seen: had.seen }
      }
      const saved: SavedRoute = {
        id: newId(),
        signature: sig,
        travel,
        fromLabel,
        fromLat,
        fromLng,
        toLabel,
        toLat: home.lat!,
        toLng: home.lng!,
        durationS: j.durationS,
        distanceM: j.distanceM,
        walkS: j.walkS,
        waitS: j.waitS,
        transfers: j.transfers,
        fare: j.fare,
        legs: j.legs,
        createdAt: stamp,
        seen: 1,
        lastSeenAt: stamp,
      }
      s.routes.unshift(saved)
      return { ...j, routeId: saved.id, isNew: true, seen: 1 }
    })
    if (s.routes.length > KEEP) {
      s.routes.sort((a, b) => b.lastSeenAt.localeCompare(a.lastSeenAt))
      s.routes.length = KEEP
    }
    return out
  })

  if (!logged) return Response.json({ error: 'Student not found.' }, { status: 404 })
  return Response.json({ journeys: logged })
}

export const config: Config = { path: '/api/journeys', method: 'POST' }
