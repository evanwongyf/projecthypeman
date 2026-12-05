import { createHash } from 'node:crypto'
import type { RouteLeg, TravelMode } from './types.js'

/**
 * OneMap (Singapore Land Authority) for addresses and journeys.
 *
 * Search and routing both want an access token, which OneMap issues for an
 * account's email and password and which lasts about three days. It is asked
 * for here, on the server, so the password never reaches a browser, and held
 * in memory for as long as the function instance lives.
 */

const BASE = 'https://www.onemap.gov.sg'

export class OneMapError extends Error {
  readonly status: number
  constructor(message: string, status = 502) {
    super(message)
    this.status = status
  }
}

let cached: { token: string; expires: number } | null = null

async function token(force = false): Promise<string> {
  if (!force && cached && cached.expires - Date.now() > 10 * 60_000) return cached.token
  const email = process.env.ONEMAP_EMAIL
  const password = process.env.ONEMAP_PASSWORD
  if (!email || !password) {
    throw new OneMapError('OneMap is not set up yet: add ONEMAP_EMAIL and ONEMAP_PASSWORD to the site’s environment.', 503)
  }
  const res = await fetch(`${BASE}/api/auth/post/getToken`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  })
  const body = (await res.json().catch(() => ({}))) as { access_token?: string; expiry_timestamp?: string | number; error?: string }
  if (!res.ok || !body.access_token) throw new OneMapError(`OneMap refused the sign-in${body.error ? `: ${body.error}` : '.'}`, 502)
  const exp = Number(body.expiry_timestamp)
  // The expiry comes in seconds; fall back to the documented three days.
  cached = { token: body.access_token, expires: Number.isFinite(exp) && exp > 0 ? exp * 1000 : Date.now() + 3 * 86_400_000 }
  return cached.token
}

/** Whether OneMap wants the token bare or as a Bearer credential; learnt once. */
let scheme: 'bare' | 'bearer' = 'bare'

/**
 * GET with the token. A refusal is tried once with the other way of sending
 * the token, then once more with a fresh token, before giving up.
 */
async function authed<T>(url: string): Promise<T> {
  const tries: { scheme: 'bare' | 'bearer'; fresh: boolean }[] = [
    { scheme, fresh: false },
    { scheme: scheme === 'bare' ? 'bearer' : 'bare', fresh: false },
    { scheme, fresh: true },
  ]
  for (const t of tries) {
    const tok = await token(t.fresh)
    const res = await fetch(url, { headers: { Authorization: t.scheme === 'bearer' ? `Bearer ${tok}` : tok } })
    if (res.status === 401 || res.status === 403) continue
    scheme = t.scheme
    const body = (await res.json().catch(() => null)) as (T & { error?: string }) | null
    if (!res.ok || !body) throw new OneMapError(body?.error ?? `OneMap answered ${res.status}.`)
    if (body.error) throw new OneMapError(body.error, 422)
    return body
  }
  cached = null
  throw new OneMapError('OneMap would not accept the access token.')
}

// ---- search ----------------------------------------------------------------

export type Place = { label: string; address: string; postal: string; lat: number; lng: number }

type RawResult = { SEARCHVAL?: string; ADDRESS?: string; POSTAL?: string; LATITUDE?: string; LONGITUDE?: string; BUILDING?: string }

export async function search(q: string): Promise<Place[]> {
  const url = `${BASE}/api/common/elastic/search?searchVal=${encodeURIComponent(q)}&returnGeom=Y&getAddrDetails=Y&pageNum=1`
  const body = await authed<{ results?: RawResult[] }>(url)
  return (body.results ?? [])
    .map((r) => ({
      label: titleCase(r.SEARCHVAL ?? r.BUILDING ?? r.ADDRESS ?? ''),
      address: titleCase(r.ADDRESS ?? ''),
      postal: r.POSTAL && r.POSTAL !== 'NIL' ? r.POSTAL : '',
      lat: Number(r.LATITUDE),
      lng: Number(r.LONGITUDE),
    }))
    .filter((p) => Number.isFinite(p.lat) && Number.isFinite(p.lng))
    .slice(0, 8)
}

/** OneMap shouts; an address on a profile should not. */
function titleCase(s: string): string {
  return s.toLowerCase().replace(/\b([a-z])/g, (m) => m.toUpperCase()).replace(/\bSingapore (\d{6})\b/i, 'Singapore $1')
}

// ---- routing ---------------------------------------------------------------

export type Journey = {
  travel: TravelMode
  durationS: number
  distanceM: number
  walkS?: number
  waitS?: number
  transfers?: number
  fare?: string
  legs: RouteLeg[]
}

type Pt = { lat: number; lng: number }

/** Singapore time, which is what OneMap plans public transport against. */
function sgNow() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Singapore',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).formatToParts(new Date())
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '00'
  return { date: `${get('month')}-${get('day')}-${get('year')}`, time: `${get('hour')}:${get('minute')}:${get('second')}` }
}

export async function route(from: Pt, to: Pt, travel: TravelMode, when?: { date?: string; time?: string }): Promise<Journey[]> {
  const start = `${from.lat},${from.lng}`
  const end = `${to.lat},${to.lng}`
  let url = `${BASE}/api/public/routingsvc/route?start=${start}&end=${end}`
  if (travel === 'pt' || travel === 'bus' || travel === 'rail') {
    const now = sgNow()
    const mode = travel === 'bus' ? 'BUS' : travel === 'rail' ? 'RAIL' : 'TRANSIT'
    url += `&routeType=pt&date=${when?.date ?? now.date}&time=${encodeURIComponent(when?.time ?? now.time)}&mode=${mode}&maxWalkDistance=1000&numItineraries=3`
    const body = await authed<PtBody>(url)
    const its = body.plan?.itineraries ?? []
    if (!its.length) throw new OneMapError('OneMap found no public transport journey between these two places.', 422)
    return its.map((it) => ptJourney(it, travel))
  }
  url += `&routeType=${travel}`
  const body = await authed<StreetBody>(url)
  return streetJourneys(body, travel)
}

// public transport -----------------------------------------------------------

type PtPlace = { name?: string; stopCode?: string; lat?: number; lon?: number }
type PtLeg = {
  mode?: string
  route?: string
  routeShortName?: string
  routeLongName?: string
  from?: PtPlace
  to?: PtPlace
  distance?: number
  duration?: number
  startTime?: number
  endTime?: number
  legGeometry?: { points?: string }
  intermediateStops?: unknown[]
  numIntermediateStops?: number
  steps?: { relativeDirection?: string; absoluteDirection?: string; streetName?: string; distance?: number }[]
}
type PtItinerary = {
  duration?: number
  walkTime?: number
  waitingTime?: number
  transfers?: number
  fare?: string | number
  walkDistance?: number
  legs?: PtLeg[]
}
type PtBody = { plan?: { itineraries?: PtItinerary[] } }

/** OTP reports some durations in seconds and timestamps in ms; take a leg's
 *  span from its clock times where it has them. */
function legSeconds(l: PtLeg): number {
  if (l.startTime && l.endTime && l.endTime > l.startTime) return Math.round((l.endTime - l.startTime) / 1000)
  return Math.round(Number(l.duration ?? 0))
}

const DIRECTION: Record<string, string> = {
  DEPART: 'Head',
  CONTINUE: 'Continue',
  LEFT: 'Turn left',
  RIGHT: 'Turn right',
  SLIGHTLY_LEFT: 'Bear left',
  SLIGHTLY_RIGHT: 'Bear right',
  HARD_LEFT: 'Turn sharp left',
  HARD_RIGHT: 'Turn sharp right',
  UTURN_LEFT: 'Make a U-turn',
  UTURN_RIGHT: 'Make a U-turn',
  CIRCLE_CLOCKWISE: 'Take the roundabout',
  CIRCLE_COUNTERCLOCKWISE: 'Take the roundabout',
  ELEVATOR: 'Take the lift',
}

function nice(name?: string): string {
  if (!name) return ''
  if (name === 'Origin') return 'Start'
  if (name === 'Destination') return 'Destination'
  return /[a-z]/.test(name) ? name : titleCase(name)
}

function ptJourney(it: PtItinerary, travel: TravelMode): Journey {
  const legs: RouteLeg[] = (it.legs ?? []).map((l) => {
    const mode = (l.mode ?? 'WALK').toUpperCase()
    const ride = mode !== 'WALK'
    const stops = l.numIntermediateStops ?? (Array.isArray(l.intermediateStops) ? l.intermediateStops.length : undefined)
    return {
      mode,
      line: ride ? (l.routeShortName || l.route || undefined) : undefined,
      lineName: ride ? (l.routeLongName || undefined) : undefined,
      from: nice(l.from?.name),
      to: nice(l.to?.name),
      fromCode: l.from?.stopCode || undefined,
      toCode: l.to?.stopCode || undefined,
      distanceM: Math.round(Number(l.distance ?? 0)),
      durationS: legSeconds(l),
      stops: ride && stops !== undefined ? stops + 1 : undefined,
      path: l.legGeometry?.points ?? '',
      steps: ride
        ? undefined
        : (l.steps ?? []).map((s) => ({
            text: `${DIRECTION[s.relativeDirection ?? ''] ?? 'Continue'}${s.streetName && !/^(path|road|service road|sidewalk|footbridge|steps|link)$/i.test(s.streetName) ? ` on ${nice(s.streetName)}` : ''}`,
            street: s.streetName ? nice(s.streetName) : undefined,
            distanceM: Math.round(Number(s.distance ?? 0)),
          })),
    }
  })
  const durationS = legs.reduce((t, l) => t + l.durationS, 0) || Math.round(Number(it.duration ?? 0))
  return {
    travel,
    durationS: Math.round(Number(it.duration ?? durationS)),
    distanceM: legs.reduce((t, l) => t + l.distanceM, 0),
    walkS: it.walkTime !== undefined ? Math.round(Number(it.walkTime)) : undefined,
    waitS: it.waitingTime !== undefined ? Math.round(Number(it.waitingTime)) : undefined,
    transfers: it.transfers !== undefined ? Number(it.transfers) : undefined,
    fare: it.fare !== undefined && it.fare !== '' ? String(it.fare) : undefined,
    legs,
  }
}

// walk, cycle, drive -----------------------------------------------------------

/** One instruction: [direction, street, metres, "lat,lng", seconds, "120m", ...]. */
type Instruction = [string?, string?, number?, string?, number?, ...unknown[]]
type StreetRoute = {
  route_geometry?: string
  route_instructions?: Instruction[]
  route_summary?: { total_time?: number; total_distance?: number; start_point?: string; end_point?: string }
}
type StreetBody = StreetRoute & { alternativeroute?: StreetRoute[]; phyroute?: StreetRoute }

const STREET_MODE: Record<string, string> = { walk: 'WALK', cycle: 'CYCLE', drive: 'DRIVE' }

const TURN: Record<string, string> = {
  Head: 'Head',
  Left: 'Turn left',
  Right: 'Turn right',
  SlightLeft: 'Bear left',
  SlightRight: 'Bear right',
  SharpLeft: 'Turn sharp left',
  SharpRight: 'Turn sharp right',
  Straight: 'Continue',
  Continue: 'Continue',
  Uturn: 'Make a U-turn',
  Roundabout: 'Take the roundabout',
}

function streetJourney(r: StreetRoute, travel: TravelMode): Journey | null {
  if (!r.route_geometry) return null
  const steps = (r.route_instructions ?? []).map((ins) => {
    const dir = String(ins[0] ?? 'Continue')
    const street = ins[1] ? nice(String(ins[1])) : undefined
    const verb = TURN[dir] ?? dir.replace(/([a-z])([A-Z])/g, '$1 $2')
    return { text: `${verb}${street ? ` on ${street}` : ''}`, street, distanceM: Math.round(Number(ins[2] ?? 0)) }
  })
  const durationS = Math.round(Number(r.route_summary?.total_time ?? 0))
  const distanceM = Math.round(Number(r.route_summary?.total_distance ?? steps.reduce((t, s) => t + s.distanceM, 0)))
  return {
    travel,
    durationS,
    distanceM,
    legs: [
      {
        mode: STREET_MODE[travel] ?? 'WALK',
        from: nice(r.route_summary?.start_point) || 'Start',
        to: nice(r.route_summary?.end_point) || 'Destination',
        distanceM,
        durationS,
        path: r.route_geometry,
        steps,
      },
    ],
  }
}

function streetJourneys(body: StreetBody, travel: TravelMode): Journey[] {
  const out = [body, ...(body.alternativeroute ?? [])].map((r) => streetJourney(r, travel)).filter((j): j is Journey => !!j)
  if (!out.length) throw new OneMapError('OneMap found no route between these two places.', 422)
  return out
}

// ---- polyline + signature -----------------------------------------------------

/** Google's encoded polyline, precision 5, which is what OneMap returns. */
export function decodePolyline(str: string): [number, number][] {
  const out: [number, number][] = []
  let i = 0
  let lat = 0
  let lng = 0
  while (i < str.length) {
    for (const axis of [0, 1]) {
      let shift = 0
      let result = 0
      let b: number
      do {
        b = str.charCodeAt(i++) - 63
        result |= (b & 0x1f) << shift
        shift += 5
      } while (b >= 0x20 && i < str.length)
      const d = result & 1 ? ~(result >> 1) : result >> 1
      if (axis === 0) lat += d
      else lng += d
    }
    out.push([lat / 1e5, lng / 1e5])
  }
  return out
}

/**
 * What makes two journeys the same path: the sequence of modes and lines, where each ride boards and alights, and the line on the
 * ground, rounded to about 10 m so the same road walked twice matches even if
 * OneMap's vertices wobble. The question asked is left out on purpose: the
 * same ride found by "any transport" and by "bus only" is one path.
 */
export function signature(legs: RouteLeg[]): string {
  const shape = legs.map((l) => {
    const pts = decodePolyline(l.path)
    const rounded: string[] = []
    for (const [a, b] of pts) {
      const key = `${a.toFixed(4)},${b.toFixed(4)}`
      if (rounded[rounded.length - 1] !== key) rounded.push(key)
    }
    return [l.mode, l.line ?? '', l.fromCode ?? l.from, l.toCode ?? l.to, rounded.join(';')].join('|')
  })
  return createHash('sha1').update(shape.join('#')).digest('hex').slice(0, 20)
}
