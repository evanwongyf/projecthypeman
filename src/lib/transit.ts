import type { RouteLeg, TravelMode } from './types'

/** The ways to ask OneMap for a journey, in the order the planner offers them. */
export const TRAVEL: { id: TravelMode; label: string; short: string }[] = [
  { id: 'pt', label: 'Public transport', short: 'Transit' },
  { id: 'bus', label: 'Bus only', short: 'Bus' },
  { id: 'rail', label: 'Train only', short: 'Train' },
  { id: 'walk', label: 'Walk', short: 'Walk' },
  { id: 'cycle', label: 'Cycle', short: 'Cycle' },
  { id: 'drive', label: 'Drive', short: 'Drive' },
]

export const TRAVEL_LABEL = Object.fromEntries(TRAVEL.map((t) => [t.id, t.label])) as Record<TravelMode, string>

/**
 * The official line colours, so a ride on the map reads the way it does on a
 * station map. Branches share their parent line's colour.
 */
const LINE_COLOUR: Record<string, string> = {
  EW: '#009645',
  CG: '#009645',
  NS: '#d42e12',
  NE: '#9900aa',
  CC: '#fa9e0d',
  CE: '#fa9e0d',
  DT: '#005ec4',
  TE: '#9d5b25',
  JR: '#0099aa',
  CR: '#97c616',
  BP: '#748477',
  SK: '#748477',
  SE: '#748477',
  SW: '#748477',
  PG: '#748477',
  PE: '#748477',
  PW: '#748477',
}

export const MODE_COLOUR: Record<string, string> = {
  WALK: '#5b6472',
  BUS: '#1f9e89',
  SUBWAY: '#d42e12',
  RAIL: '#d42e12',
  TRAM: '#748477',
  CYCLE: '#c2417a',
  DRIVE: '#2f5bd3',
}

export function legColour(leg: Pick<RouteLeg, 'mode' | 'line'>): string {
  if (leg.mode === 'SUBWAY' || leg.mode === 'RAIL' || leg.mode === 'TRAM') {
    const code = (leg.line ?? '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 2)
    if (LINE_COLOUR[code]) return LINE_COLOUR[code]
  }
  return MODE_COLOUR[leg.mode] ?? '#5b6472'
}

const LINE_NAME: Record<string, string> = {
  EW: 'East-West Line',
  CG: 'Changi Airport branch',
  NS: 'North-South Line',
  NE: 'North East Line',
  CC: 'Circle Line',
  CE: 'Circle Line',
  DT: 'Downtown Line',
  TE: 'Thomson-East Coast Line',
  BP: 'Bukit Panjang LRT',
  SK: 'Sengkang LRT',
  SE: 'Sengkang LRT',
  SW: 'Sengkang LRT',
  PG: 'Punggol LRT',
  PE: 'Punggol LRT',
  PW: 'Punggol LRT',
}

/** "Walk", "Bus 167", "EW Line", for chips and the timeline. */
export function legTitle(leg: Pick<RouteLeg, 'mode' | 'line' | 'lineName'>): string {
  switch (leg.mode) {
    case 'WALK':
      return 'Walk'
    case 'CYCLE':
      return 'Cycle'
    case 'DRIVE':
      return 'Drive'
    case 'BUS':
      return leg.line ? `Bus ${leg.line}` : 'Bus'
    default: {
      const code = (leg.line ?? '').toUpperCase().slice(0, 2)
      return LINE_NAME[code] ?? (leg.line ? `${leg.line} Line` : 'Train')
    }
  }
}

/** A one-letter glyph per mode for markers and chips. */
export function legGlyph(mode: string): string {
  switch (mode) {
    case 'WALK':
      return 'W'
    case 'BUS':
      return 'B'
    case 'CYCLE':
      return 'C'
    case 'DRIVE':
      return 'D'
    default:
      return 'M'
  }
}

export function formatDuration(seconds: number): string {
  const m = Math.max(1, Math.round(seconds / 60))
  if (m < 60) return `${m} min`
  const h = Math.floor(m / 60)
  return `${h} h ${m % 60 ? `${m % 60} min` : ''}`.trim()
}

export function formatDistance(metres: number): string {
  if (metres < 1000) return `${Math.round(metres / 10) * 10} m`
  return `${(metres / 1000).toFixed(metres < 10_000 ? 1 : 0)} km`
}

/** Google's encoded polyline, precision 5, as OneMap returns it. */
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

/** The walks folded away: "EW Line → Bus 167", or "Walk" for a walk. */
export function rideSummary(legs: RouteLeg[]): string {
  const rides = legs.filter((l) => l.mode !== 'WALK')
  if (!rides.length) return legs.length ? legTitle(legs[0]) : '-'
  return rides.map((l) => (l.mode === 'BUS' ? `Bus ${l.line ?? ''}`.trim() : l.mode === 'CYCLE' || l.mode === 'DRIVE' ? legTitle(l) : `${(l.line ?? 'MRT').toUpperCase()}`)).join(' → ')
}
