/**
 * The navigation book: what your pace is, the data sheets you have written, and
 * what the drills have scored. Shared by the app and the server, so what is
 * checked on the way in is what is drawn.
 *
 * Angles are kept in mils everywhere — 6400 to the circle — because that is what
 * a prismatic compass and a military protractor are graduated in. Degrees exist
 * only for display and entry. Distances are whole metres, positions are grid
 * eastings and northings in kilometres, matching the sheet the mode draws on.
 */

export const MILS = 6400

export type Unit = 'mils' | 'degrees'

export const normMil = (m: number): number => ((m % MILS) + MILS) % MILS
export const degToMil = (d: number): number => (d / 360) * MILS
export const milToDeg = (m: number): number => (m / MILS) * 360
/** Four figures, the way an azimuth is written and said: 0050, 3200, 6350. */
export const pad4 = (m: number): string => String(Math.round(normMil(m)) % MILS).padStart(4, '0')
export const backBearing = (m: number): number => normMil(m + MILS / 2)

/** The smaller of the two ways round between two bearings, always 0 to 3200. */
export const angleGap = (a: number, b: number): number => {
  const d = Math.abs(normMil(a) - normMil(b))
  return Math.min(d, MILS - d)
}

export const formatAngle = (mils: number, unit: Unit): string =>
  unit === 'mils' ? `${pad4(mils)} mils` : `${milToDeg(normMil(mils)).toFixed(1)}°`

/**
 * The grid magnetic angle is magnetic north measured east of grid north, so:
 * magnetic bearing to grid, ADD it; grid bearing to magnetic, SUBTRACT it.
 * Both rules live here and nowhere else.
 */
export const gridToMagnetic = (grid: number, gma: number): number => normMil(grid - gma)
export const magneticToGrid = (magnetic: number, gma: number): number => normMil(magnetic + gma)

/** The grid bearing from one grid position to another, both in kilometres. */
export function bearingBetween(fromE: number, fromN: number, toE: number, toN: number): number {
  return normMil(degToMil((Math.atan2(toE - fromE, toN - fromN) * 180) / Math.PI))
}

/** Ground distance in metres between two grid positions in kilometres. */
export function distanceBetween(fromE: number, fromN: number, toE: number, toN: number): number {
  return Math.hypot(toE - fromE, toN - fromN) * 1000
}

// ---- the going ----

/**
 * What the ground does to a pace count. The factors are a starting estimate
 * only: the pace book replaces them with what you actually counted the moment
 * you have measured that combination, which is the whole point of keeping one.
 */
export const GOING = [
  { id: 'road', label: 'Road or track', factor: 1 },
  { id: 'open', label: 'Open ground', factor: 1.05 },
  { id: 'scrub', label: 'Scrub and lalang', factor: 1.25 },
  { id: 'forest', label: 'Forest', factor: 1.4 },
  { id: 'swamp', label: 'Swamp or mangrove', factor: 1.7 },
  { id: 'sand', label: 'Sand', factor: 1.3 },
] as const
export type GoingId = (typeof GOING)[number]['id']

export const SLOPE = [
  { id: 'flat', label: 'Flat', factor: 1 },
  { id: 'up', label: 'Uphill', factor: 1.2 },
  { id: 'steep-up', label: 'Steep uphill', factor: 1.45 },
  { id: 'down', label: 'Downhill', factor: 1.05 },
  { id: 'steep-down', label: 'Steep downhill', factor: 1.2 },
] as const
export type SlopeId = (typeof SLOPE)[number]['id']

export const LOAD = [
  { id: 'light', label: 'Light order', factor: 1 },
  { id: 'webbing', label: 'Webbing', factor: 1.05 },
  { id: 'full', label: 'Full pack', factor: 1.15 },
] as const
export type LoadId = (typeof LOAD)[number]['id']

/** Counting every step, or every time the same foot lands. A run defines it either way. */
export const COUNT_STYLES = [
  { id: 'double', label: 'Double paces', hint: 'Counted each time the same foot lands' },
  { id: 'single', label: 'Single paces', hint: 'Counted every step' },
] as const
export type CountStyle = (typeof COUNT_STYLES)[number]['id']

export const goingLabel = (id: GoingId) => GOING.find((g) => g.id === id)?.label ?? 'Open ground'
export const slopeLabel = (id: SlopeId) => SLOPE.find((s) => s.id === id)?.label ?? 'Flat'
export const loadLabel = (id: LoadId) => LOAD.find((l) => l.id === id)?.label ?? 'Light order'
const factorOf = <T extends { id: string; factor: number }>(list: readonly T[], id: string) => list.find((x) => x.id === id)?.factor ?? 1

// ---- what is stored ----

/** One calibration run: a known distance walked and counted. */
export type PaceRun = {
  id: string
  /** yyyy-mm-dd */
  date: string
  distanceM: number
  paces: number
  going: GoingId
  slope: SlopeId
  load: LoadId
  night: boolean
  note: string
  createdAt: string
}

/** One leg of a route: where it ends and what the ground is like getting there. */
export type Leg = {
  id: string
  /** What the point is called on the sheet, e.g. "CP 2 — the dam". */
  name: string
  toE: number
  toN: number
  going: GoingId
  slope: SlopeId
  note: string
}

/** A navigation data sheet: a start point and the legs out from it, in order. */
export type DataSheet = {
  id: string
  name: string
  startName: string
  startE: number
  startN: number
  load: LoadId
  night: boolean
  note: string
  legs: Leg[]
  createdAt: string
  updatedAt: string
}

export const DRILL_KINDS = [
  { id: 'prism', label: 'Read the prism', blurb: 'An azimuth under the hairline. Read it.' },
  { id: 'convert', label: 'Grid and magnetic', blurb: 'Convert with the sheet’s grid magnetic angle.' },
  { id: 'back', label: 'Back bearings', blurb: 'Turn a bearing round.' },
  { id: 'grid-ref', label: 'Grid references', blurb: 'Read a point off the sheet to six figures.' },
  { id: 'protractor', label: 'Off the protractor', blurb: 'Measure a leg drawn on the map.' },
  { id: 'paces', label: 'Distance to paces', blurb: 'Turn a leg into a pace count.' },
] as const
export type DrillKind = (typeof DRILL_KINDS)[number]['id']
export const drillLabel = (id: DrillKind) => DRILL_KINDS.find((d) => d.id === id)?.label ?? 'Drill'

/**
 * One answered question. No total is stored: a score is the sum of its entries,
 * the same rule the points board keeps, so a record can never drift out of step
 * with the attempts behind it.
 */
export type DrillEntry = {
  id: string
  kind: DrillKind
  correct: boolean
  /** How far out, in the drill's own unit — mils, metres or paces. */
  error: number
  at: string
}

export type NavSettings = {
  unit: Unit
  /** The sheet's grid magnetic angle, magnetic east of grid, in mils. */
  gmaMils: number
  /** What your compass reads when it should read zero. Added by the instrument, taken off by you. */
  compassErrorMils: number
  /** Paces per 100 m on a road in light order, until a run says otherwise. */
  basePacesPer100: number
  countStyle: CountStyle
  /** Map speed in kilometres an hour on good going, for the time column. */
  speedKmh: number
}

export type NavBook = {
  settings: NavSettings
  paces: PaceRun[]
  sheets: DataSheet[]
  drills: DrillEntry[]
}

/** The sheet this mode draws on has a small declination; its own value is the default. */
export const defaultSettings = (): NavSettings => ({
  unit: 'mils',
  gmaMils: 9,
  compassErrorMils: 0,
  basePacesPer100: 65,
  countStyle: 'double',
  speedKmh: 4,
})

export const emptyBook = (): NavBook => ({ settings: defaultSettings(), paces: [], sheets: [], drills: [] })

/** Past this many answers the oldest go, so the book cannot grow without end. */
export const MAX_DRILLS = 400

// ---- the pace book ----

export const pacesPer100 = (run: Pick<PaceRun, 'paces' | 'distanceM'>): number => (run.paces / run.distanceM) * 100

export type Conditions = { going: GoingId; slope: SlopeId; load: LoadId; night: boolean }

export type PaceAnswer = {
  /** Paces per 100 m. */
  per100: number
  /** measured: runs for exactly these conditions. near: runs for this going, adjusted. estimated: nothing measured yet. */
  source: 'measured' | 'near' | 'estimated'
  /** How many runs it was worked out from. */
  runs: number
}

/**
 * Your pace for a set of conditions. Runs that match exactly are averaged and
 * believed. Failing that, runs on the same going are adjusted for the slope and
 * load that differ. Failing that, the base count is multiplied out — and the
 * answer says so, because a guessed pace and a measured one are not the same
 * thing and the data sheet should not pretend they are.
 */
export function paceFor(book: Pick<NavBook, 'paces' | 'settings'>, c: Conditions): PaceAnswer {
  const mean = (runs: PaceRun[]) => runs.reduce((s, r) => s + pacesPer100(r), 0) / runs.length
  const exact = book.paces.filter((r) => r.going === c.going && r.slope === c.slope && r.load === c.load && r.night === c.night)
  if (exact.length) return { per100: mean(exact), source: 'measured', runs: exact.length }

  const sameGoing = book.paces.filter((r) => r.going === c.going)
  if (sameGoing.length) {
    // Take each run back to flat, light, day, then apply the conditions asked for.
    const flat = sameGoing.map((r) => pacesPer100(r) / (factorOf(SLOPE, r.slope) * factorOf(LOAD, r.load) * (r.night ? 1.1 : 1)))
    const base = flat.reduce((s, v) => s + v, 0) / flat.length
    return { per100: base * factorOf(SLOPE, c.slope) * factorOf(LOAD, c.load) * (c.night ? 1.1 : 1), source: 'near', runs: sameGoing.length }
  }

  const per100 = book.settings.basePacesPer100 * factorOf(GOING, c.going) * factorOf(SLOPE, c.slope) * factorOf(LOAD, c.load) * (c.night ? 1.1 : 1)
  return { per100, source: 'estimated', runs: 0 }
}

/** Minutes on the ground for a leg, slowed by what it crosses. */
export const legMinutes = (metres: number, going: GoingId, slope: SlopeId, speedKmh: number): number =>
  (metres / ((speedKmh * 1000) / 60)) * factorOf(GOING, going) * factorOf(SLOPE, slope)

export function formatMinutes(min: number): string {
  const m = Math.round(min)
  return m >= 60 ? `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, '0')} min` : `${m} min`
}

/** Everything a data sheet's row says, worked out from the leg before it. */
export type LegRow = {
  leg: Leg
  no: number
  fromName: string
  fromE: number
  fromN: number
  gridMils: number
  magneticMils: number
  backMils: number
  metres: number
  paces: number
  pace: PaceAnswer
  minutes: number
}

/** The whole sheet, leg by leg: the thing the NDS prints. */
export function sheetRows(sheet: DataSheet, book: Pick<NavBook, 'paces' | 'settings'>): LegRow[] {
  const rows: LegRow[] = []
  let fromE = sheet.startE
  let fromN = sheet.startN
  let fromName = sheet.startName || 'Start'
  sheet.legs.forEach((leg, i) => {
    const gridMils = bearingBetween(fromE, fromN, leg.toE, leg.toN)
    const metres = distanceBetween(fromE, fromN, leg.toE, leg.toN)
    const pace = paceFor(book, { going: leg.going, slope: leg.slope, load: sheet.load, night: sheet.night })
    rows.push({
      leg,
      no: i + 1,
      fromName,
      fromE,
      fromN,
      gridMils,
      magneticMils: gridToMagnetic(gridMils, book.settings.gmaMils),
      backMils: backBearing(gridMils),
      metres,
      paces: (metres / 100) * pace.per100,
      pace,
      minutes: legMinutes(metres, leg.going, leg.slope, book.settings.speedKmh),
    })
    fromE = leg.toE
    fromN = leg.toN
    fromName = leg.name || `CP ${i + 1}`
  })
  return rows
}

export const sheetTotals = (rows: LegRow[]) => ({
  metres: rows.reduce((s, r) => s + r.metres, 0),
  paces: rows.reduce((s, r) => s + r.paces, 0),
  minutes: rows.reduce((s, r) => s + r.minutes, 0),
})

// ---- grid references ----

/**
 * A grid reference at the asked-for number of figures. Eastings first, then
 * northings, each truncated rather than rounded: the reference names the square
 * you are in, and rounding up would name the one next door.
 */
export function gridRef(e: number, n: number, figures: 4 | 6 | 8 = 6): string {
  const per = figures / 2
  const cut = (v: number) => {
    // A tenth is truncated, not rounded — the reference names the square you are
    // in. The nudge is for binary fractions: 62.9 holds as 62.8999…, and without
    // it that reads as the square next door.
    const units = Math.floor(v + 1e-9)
    const frac = Math.max(0, v - units)
    const tens = String(((units % 100) + 100) % 100).padStart(2, '0')
    if (per === 2) return tens
    const extra = Math.min(10 ** (per - 2) - 1, Math.floor(frac * 10 ** (per - 2) + 1e-9))
    return tens + String(extra).padStart(per - 2, '0')
  }
  return cut(e) + cut(n)
}

/** Reads a reference back to the centre of the square it names. Null if it is not one. */
export function parseGridRef(ref: string, baseE: number, baseN: number): [number, number] | null {
  const digits = ref.replace(/\s+/g, '')
  if (!/^\d+$/.test(digits) || digits.length % 2 || digits.length < 4 || digits.length > 8) return null
  const per = digits.length / 2
  const half = (v: string) => {
    const tens = Number(v.slice(0, 2))
    const rest = v.slice(2)
    const frac = rest ? Number(rest) / 10 ** rest.length : 0
    const centre = rest ? 0.5 / 10 ** rest.length : 0.5
    return { tens, within: frac + centre }
  }
  const E = half(digits.slice(0, per))
  const N = half(digits.slice(per))
  // The sheet covers one hundred-kilometre square, so the hundreds come from where we are.
  const place = (tens: number, within: number, base: number) => {
    const hundreds = Math.floor(base / 100) * 100
    let v = hundreds + tens + within
    if (v - base > 50) v -= 100
    if (base - v > 50) v += 100
    return v
  }
  return [place(E.tens, E.within, baseE), place(N.tens, N.within, baseN)]
}

// ---- what comes in over the wire ----

type Body = Record<string, unknown>
type Checked<T> = { value: T } | { error: string }

const str = (v: unknown, max: number) => (typeof v === 'string' ? v.replace(/\s+/g, ' ').trim().slice(0, max) : '')
const num = (v: unknown): number | null => (typeof v === 'number' && Number.isFinite(v) ? v : null)
const oneOf = <T extends readonly { id: string }[]>(list: T, v: unknown, fallback: T[number]['id']): T[number]['id'] =>
  list.some((x) => x.id === v) ? (v as T[number]['id']) : fallback

export function isDay(v: unknown): v is string {
  if (typeof v !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(v)) return false
  const [y, m, d] = v.split('-').map(Number)
  return y >= 2000 && y <= 2100 && m >= 1 && m <= 12 && d >= 1 && d <= new Date(Date.UTC(y, m, 0)).getUTCDate()
}

export const MAX_DISTANCE_M = 10_000
export const MAX_PACES = 20_000
export const MAX_LEGS = 40

export function cleanSettings(b: Body, old: NavSettings): Checked<NavSettings> {
  const gma = num(b.gmaMils)
  if (gma !== null && Math.abs(gma) > 1600) return { error: 'A grid magnetic angle of more than 1600 mils is not a declination, it is a mistake.' }
  const err = num(b.compassErrorMils)
  if (err !== null && Math.abs(err) > 400) return { error: 'A compass more than 400 mils out is unserviceable, not calibratable.' }
  const base = num(b.basePacesPer100)
  if (base !== null && (base < 20 || base > 400)) return { error: 'Enter a base count between 20 and 400 paces per 100 m.' }
  const speed = num(b.speedKmh)
  if (speed !== null && (speed < 1 || speed > 12)) return { error: 'Enter a map speed between 1 and 12 km/h.' }
  return {
    value: {
      unit: b.unit === 'degrees' || b.unit === 'mils' ? b.unit : old.unit,
      gmaMils: gma === null ? old.gmaMils : Math.round(gma),
      compassErrorMils: err === null ? old.compassErrorMils : Math.round(err),
      basePacesPer100: base === null ? old.basePacesPer100 : Math.round(base),
      countStyle: oneOf(COUNT_STYLES, b.countStyle, old.countStyle),
      speedKmh: speed === null ? old.speedKmh : Math.round(speed * 10) / 10,
    },
  }
}

export function cleanPaceRun(b: Body): Checked<Omit<PaceRun, 'id' | 'createdAt'>> {
  const distanceM = num(b.distanceM)
  if (distanceM === null || distanceM < 10 || distanceM > MAX_DISTANCE_M) return { error: 'Enter the distance walked, from 10 m to 10 km.' }
  const paces = num(b.paces)
  if (paces === null || paces < 1 || paces > MAX_PACES) return { error: 'Enter the number of paces counted.' }
  if (!isDay(b.date)) return { error: 'Choose the date you walked it.' }
  return {
    value: {
      date: b.date,
      distanceM: Math.round(distanceM),
      paces: Math.round(paces),
      going: oneOf(GOING, b.going, 'road'),
      slope: oneOf(SLOPE, b.slope, 'flat'),
      load: oneOf(LOAD, b.load, 'light'),
      night: b.night === true,
      note: str(b.note, 200),
    },
  }
}

const cleanLeg = (v: unknown, i: number): Leg | string => {
  const b = (v && typeof v === 'object' ? v : {}) as Body
  const toE = num(b.toE)
  const toN = num(b.toN)
  if (toE === null || toN === null) return `Leg ${i + 1} has no end point on the sheet.`
  return {
    id: str(b.id, 40) || `leg-${i + 1}`,
    name: str(b.name, 60),
    toE: Math.round(toE * 1000) / 1000,
    toN: Math.round(toN * 1000) / 1000,
    going: oneOf(GOING, b.going, 'open'),
    slope: oneOf(SLOPE, b.slope, 'flat'),
    note: str(b.note, 200),
  }
}

export function cleanSheet(b: Body): Checked<Omit<DataSheet, 'id' | 'createdAt' | 'updatedAt'>> {
  const name = str(b.name, 80)
  if (!name) return { error: 'Give the data sheet a name.' }
  const startE = num(b.startE)
  const startN = num(b.startN)
  if (startE === null || startN === null) return { error: 'Put the start point on the sheet.' }
  const raw = Array.isArray(b.legs) ? b.legs : []
  if (raw.length > MAX_LEGS) return { error: `A data sheet holds up to ${MAX_LEGS} legs.` }
  const legs: Leg[] = []
  for (let i = 0; i < raw.length; i++) {
    const leg = cleanLeg(raw[i], i)
    if (typeof leg === 'string') return { error: leg }
    legs.push(leg)
  }
  return {
    value: {
      name,
      startName: str(b.startName, 60),
      startE: Math.round(startE * 1000) / 1000,
      startN: Math.round(startN * 1000) / 1000,
      load: oneOf(LOAD, b.load, 'webbing'),
      night: b.night === true,
      note: str(b.note, 400),
      legs,
    },
  }
}

export function cleanDrill(b: Body): Checked<Omit<DrillEntry, 'id' | 'at'>> {
  if (!DRILL_KINDS.some((d) => d.id === b.kind)) return { error: 'That is not a drill.' }
  const error = num(b.error)
  return { value: { kind: b.kind as DrillKind, correct: b.correct === true, error: error === null ? 0 : Math.round(Math.abs(error) * 10) / 10 } }
}

/** Fills in what an older or partial book has not got, so the app always reads a whole one. */
export function settleBook(book: Partial<NavBook>): NavBook {
  const base = emptyBook()
  return {
    settings: { ...base.settings, ...(book.settings && typeof book.settings === 'object' ? book.settings : {}) },
    paces: Array.isArray(book.paces) ? book.paces : [],
    sheets: Array.isArray(book.sheets) ? book.sheets : [],
    drills: Array.isArray(book.drills) ? book.drills.slice(-MAX_DRILLS) : [],
  }
}
