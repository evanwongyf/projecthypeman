/** Shapes shared by the API and the browser. Mirrored in src/lib/types.ts. */

export type Entry = {
  id: string
  /** Each note/incident is its own entry, stamped with the date + time it was logged. */
  text: string
  createdAt: string
  /** On a relationship: a note or an incident, and whether it was good, neutral or bad. */
  kind?: 'note' | 'incident'
  tone?: 'positive' | 'neutral' | 'negative'
}

export const RELATIONSHIP_KINDS = ['friend', 'close_friend', 'conflict', 'romance', 'sibling', 'other'] as const
export type RelationshipKind = (typeof RELATIONSHIP_KINDS)[number]

/** A parent, guardian or other contact for a student. */
export type Guardian = {
  id: string
  name: string
  /** Mother, Father, Grandmother, Guardian — free text, since families vary. */
  relation?: string
  phone?: string
  email?: string
  note?: string
  createdAt: string
}

/**
 * A relationship with another person. The other person is a student in the
 * terminal where possible, so the record shows on both profiles; otherwise it
 * is a plain name, for someone outside the class.
 */
export type Relationship = {
  id: string
  kind: RelationshipKind
  otherStudentId?: string
  otherName?: string
  /** Notes, newest first. One is written when the relationship is created. */
  notes: Entry[]
  createdAt: string
}

/** A named arrangement of one class across a grid of seats. */
export type SeatingPlan = {
  id: string
  classId: string
  name: string
  rows: number
  cols: number
  /**
   * "row,col" -> studentId, zero-indexed. A missing key is an empty seat, so
   * an empty plan costs nothing and resizing never has to rewrite the grid.
   */
  seats: Record<string, string>
  createdAt: string
  updatedAt: string
}

export const SEATING_MIN = 1
export const SEATING_MAX = 12
export const SEATING_DEFAULT_ROWS = 7
export const SEATING_DEFAULT_COLS = 7

/** Where a student lives. The postal code is what OneMap geocodes; the lines
 *  are kept as the teacher typed them. */
export type Address = {
  line1: string
  line2?: string
  postal: string
  /** Set when OneMap found the postal code. */
  lat?: number
  lng?: number
  /** OneMap's own name for the place, e.g. the block and road. */
  label?: string
}

/** How a journey was asked for: OneMap's public transport (any, bus only,
 *  train only), or a single street mode. */
export const TRAVEL_MODES = ['pt', 'bus', 'rail', 'walk', 'cycle', 'drive'] as const
export type TravelMode = (typeof TRAVEL_MODES)[number]

/** One stretch of a journey on one mode: a walk, a bus ride, a train ride. */
export type RouteLeg = {
  /** WALK, BUS, SUBWAY, TRAM (LRT), CYCLE or DRIVE. */
  mode: string
  /** Bus service number or MRT/LRT line code, e.g. "167" or "EW". */
  line?: string
  lineName?: string
  from: string
  to: string
  fromCode?: string
  toCode?: string
  distanceM: number
  durationS: number
  /** Stops passed on a ride, not counting where you board. */
  stops?: number
  /** Google-encoded polyline, precision 5. */
  path: string
  /** Turn-by-turn, for walks and street modes. */
  steps?: { text: string; street?: string; distanceM: number }[]
}

/** A journey OneMap returned, logged against the student. Two journeys with
 *  the same signature are the same path, so it is counted again, not stored
 *  twice. */
export type SavedRoute = {
  id: string
  signature: string
  travel: TravelMode
  fromLabel: string
  fromLat: number
  fromLng: number
  toLabel: string
  toLat: number
  toLng: number
  durationS: number
  distanceM: number
  walkS?: number
  waitS?: number
  transfers?: number
  fare?: string
  legs: RouteLeg[]
  createdAt: string
  /** How many times this exact path has come back from OneMap. */
  seen: number
  lastSeenAt: string
}

export type ClassRoom = {
  id: string
  name: string
  school: string
  subject: string
  createdAt: string
  /**
   * A subject class made from another class ("same class, new subject"): the
   * class it was based on, and its own roster. Members keep their home class
   * (Student.classId); this class's homework, points, seating and sociogram use
   * memberIds. A class without memberIds is a home class: its roster is every
   * student whose classId is this class.
   */
  baseClassId?: string
  memberIds?: string[]
}

export type Student = {
  id: string
  /** Full name is the only mandatory field. */
  fullName: string
  preferredName?: string
  birthday?: string
  /** null = kept in the student pool, not attached to any class. */
  classId: string | null
  /** Index number in the class register, 1 to 42; unique within the class. */
  indexNo?: number
  hasPhoto?: boolean
  /** Short tags, shown as chips on the profile. */
  ccas: string[]
  interests: string[]
  characteristics: string[]
  guardians: Guardian[]
  relationships: Relationship[]
  notes: Entry[]
  incidents: Entry[]
  address?: Address
  /** Journeys to the address, unique by path, newest first. */
  routes: SavedRoute[]
  createdAt: string
}

/** Stored state. 'overdue' is derived at read time from the due date, never stored. */
export type SubmissionState = 'assigned' | 'collected'

export type Homework = {
  id: string
  classId: string
  title: string
  description: string
  /** ISO date, YYYY-MM-DD. */
  dueDate: string
  createdAt: string
  /** studentId -> state. A student missing from the map is treated as 'assigned'. */
  submissions: Record<string, SubmissionState>
  /** studentId -> when it was marked collected. */
  collectedAt: Record<string, string>
  /**
   * Item analysis. Set once the teacher initialises the paper: one entry per
   * question with its full marks and, optionally, the concept it tests.
   */
  questions?: HomeworkQuestion[]
  itemsInitialisedAt?: string
  /** studentId -> one score per question, null where not yet marked. */
  scores?: Record<string, (number | null)[]>
}

export type HomeworkQuestion = {
  /** Full marks for the question; decimals allowed (2 places). */
  marks: number
  concept?: string
}

/** Limits shared by the browser and the API. */
export const ITEM_MAX_QUESTIONS = 100
export const ITEM_MAX_MARKS = 1000
export const ITEM_CONCEPT_MAX = 80

/** Free-form on purpose: the design catalogue lives in the browser, and the
 *  client normalises whatever it reads back, so adding an axis needs no
 *  server change and an old blob never breaks a new build. */
export type Settings = {
  design?: Record<string, string>
  /** Set once the starting effect catalogue has been written, so a teacher
   *  who deletes an effect does not get it handed back on the next read. */
  behavioursSeeded?: boolean
}

export type BehaviourKind = 'positive' | 'negative'

/** An "effect" a teacher can apply: a named reason worth some points. */
export type Behaviour = {
  id: string
  name: string
  kind: BehaviourKind
  /** Always a positive magnitude. The sign comes from `kind`. */
  points: number
  note?: string
  createdAt: string
}

/** One application of an effect to one student. The ledger is append-only
 *  apart from deletion, so a total is always the sum of its entries. */
export type Award = {
  id: string
  studentId: string
  classId: string
  behaviourId: string
  /** Snapshotted, so editing or deleting an effect never rewrites history. */
  behaviourName: string
  kind: BehaviourKind
  /** Signed: positive adds, negative deducts. */
  points: number
  createdAt: string
}

export type TerminalData = {
  classes: ClassRoom[]
  students: Student[]
  homework: Homework[]
  behaviours: Behaviour[]
  awards: Award[]
  seatingPlans: SeatingPlan[]
  settings: Settings
}

export function emptyData(): TerminalData {
  return { classes: [], students: [], homework: [], behaviours: [], awards: [], seatingPlans: [], settings: {} }
}
