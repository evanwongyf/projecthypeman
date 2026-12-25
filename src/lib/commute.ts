import { COMMUTE_MODES, WEEKDAYS, type Commute, type CommuteLeg, type CommuteMode, type Student } from './types'

export type Direction = 'arrival' | 'dismissal'

/** How each mode reads, coming to school and going home. */
export const MODE_LABEL: Record<CommuteMode, { arrival: string; dismissal: string; short: string }> = {
  parent: { arrival: 'Dropped off by parent / guardian', dismissal: 'Picked up by parent / guardian', short: 'Parent / guardian' },
  'school-bus': { arrival: 'School bus', dismissal: 'School bus', short: 'School bus' },
  'public-bus': { arrival: 'Public bus', dismissal: 'Public bus', short: 'Public bus' },
  mrt: { arrival: 'MRT', dismissal: 'MRT', short: 'MRT' },
  walk: { arrival: 'Walks to school', dismissal: 'Walks home', short: 'Walks' },
  cycle: { arrival: 'Cycles to school', dismissal: 'Cycles home', short: 'Cycles' },
  'student-care': { arrival: 'From student care', dismissal: 'Goes to student care', short: 'Student care' },
  private: { arrival: 'Private transport / van', dismissal: 'Private transport / van', short: 'Private transport' },
  other: { arrival: 'Other', dismissal: 'Other', short: 'Other' },
}

/** What a teacher might note for each mode, as a hint in the empty note box. */
export const NOTE_HINT: Record<CommuteMode, string> = {
  parent: 'e.g. Mum, black Honda SJA1234X, Gate B',
  'school-bus': 'e.g. Bus 12, uncle Lim 9123 4567',
  'public-bus': 'e.g. Bus 851 from the stop outside',
  mrt: 'e.g. Woodlands line, with older brother',
  walk: 'e.g. With neighbour, Blk 123',
  cycle: 'e.g. Parks at the bicycle bay',
  'student-care': 'e.g. Kids Haven, staff fetch at 1.30 pm',
  private: 'e.g. Van SGX 1234, driver 9876 5432',
  other: 'Say how',
}

export const DIRECTIONS: { id: Direction; label: string }[] = [
  { id: 'arrival', label: 'Arrival' },
  { id: 'dismissal', label: 'Dismissal' },
]

export const MODES = COMMUTE_MODES

export const emptyCommute = (): Commute => ({ arrival: [], dismissal: [] })

/** Whether a way is used on a weekday (0 Monday to 4 Friday); null means any day. */
export const usedOn = (leg: CommuteLeg, day: number | null) => day === null || !leg.days?.length || leg.days.includes(day)

/** The ways a student comes or goes on a weekday, or on any day when `day` is null. */
export const legsOn = (s: Student, dir: Direction, day: number | null) => (s.commute?.[dir] ?? []).filter((l) => usedOn(l, day))

/** Today as a weekday index, or null at the weekend. */
export function todayIndex(): number | null {
  const d = new Date().getDay()
  return d >= 1 && d <= 5 ? d - 1 : null
}

/** "Mon, Wed" for a way used on some days only; empty for every day. */
export const daysLabel = (leg: CommuteLeg) => (leg.days?.length ? leg.days.map((d) => WEEKDAYS[d].slice(0, 3)).join(', ') : '')
