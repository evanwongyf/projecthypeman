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
  /** The teacher's own form class, marked on its header and in the class list. */
  isFormClass?: boolean
  /** Duty roster: each task with the students on it for each school day. */
  duties?: Duty[]
  /** Leadership and roles: a role per row, the student optional so it can be filled in later. */
  roles?: ClassRole[]
}

export const WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'] as const

export type Duty = {
  id: string
  name: string
  /** Five lists of student ids, Monday to Friday. */
  days: string[][]
}

export type ClassRole = {
  id: string
  role: string
  studentId?: string
}

export const REMARK_TONES = ['Warm', 'Encouraging', 'Balanced', 'Formal', 'Firm'] as const
export const REMARK_COVERAGE = ['Academic', 'Effort', 'Conduct', 'Character', 'Leadership', 'CCA', 'Relationships', 'Next steps'] as const

/** A report-book remark for one student: drafts until one is submitted for the report book. */
export type Remark = {
  id: string
  studentId: string
  text: string
  status: 'draft' | 'submitted'
  tone?: string
  coverage?: string[]
  prompt?: string
  /** Earlier wordings, newest first, so a refine can be undone. */
  history?: { text: string; at: string; prompt?: string }[]
  createdAt: string
  updatedAt: string
}

/** A remark draft being written: one per student at a time. */
export type RemarkJob = { status: 'running' | 'error'; error?: string; startedAt: string; refineId?: string }

/** A draft cooked in the Remarks Studio's generator, not tied to a student. */
export type StudioDraft = { id: string; text: string; tone: string; coverage: string[]; prompt: string; codes: string[]; createdAt: string }

/** Jobs are keyed by student id; the studio generator's job is keyed 'studio'. */
export type RemarkStore = { remarks: Remark[]; jobs: Record<string, RemarkJob>; studio?: StudioDraft[] }

/** An example remark the admin keeps in the Remarks Studio for the AI to copy the style of. */
export type RemarkSample = {
  id: string
  text: string
  tone?: string
  /** Form teacher's remark or a subject teacher's. */
  kind?: 'form' | 'subject'
  note?: string
  createdAt: string
}

/** How a student gets to school or home. */
export const COMMUTE_MODES = ['parent', 'school-bus', 'public-bus', 'mrt', 'walk', 'cycle', 'student-care', 'private', 'other'] as const
export type CommuteMode = (typeof COMMUTE_MODES)[number]
/** One way a student comes or goes: the mode, the weekdays it is used on, and any notes such as a bus number. */
export type CommuteLeg = {
  id: string
  mode: CommuteMode
  /** Weekdays it is used on, 0 for Monday to 4 for Friday. Unset or empty: every day. */
  days?: number[]
  /** As many as needed: bus number, who picks up, a phone number, where to wait. */
  notes: string[]
}
/** How a student arrives at school and leaves it; more than one way when it differs by day. */
export type Commute = { arrival: CommuteLeg[]; dismissal: CommuteLeg[] }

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
  /** How they arrive at school and how they go home. */
  commute?: Commute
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
  /** A worksheet from the Worksheet Studio this homework hands out, and its name when linked. */
  worksheetId?: string
  worksheetName?: string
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
  /** When the school logo for worksheet headers was uploaded; unset when there is none. */
  logoAt?: string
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
  contactLogs: ContactLog[]
  timetable: TimetableEntry[]
  settings: Settings
}

export const ACTIVITY_TYPES = ['Class', 'Remedial', 'Meeting', 'Preparation', 'Recess', 'Lunch', 'CCA', 'Other'] as const

/** One block on the teacher's weekly timetable, in 15-minute steps. */
export type TimetableEntry = {
  id: string
  /** 0 = Monday … 4 = Friday. */
  day: number
  /** Minutes from midnight; end is exclusive. */
  start: number
  end: number
  type: (typeof ACTIVITY_TYPES)[number]
  /** For Other: what kind of activity it is. */
  otherType?: string
  /** Every type but Class has a name. */
  name?: string
  /** For Class (required) and Remedial (optional): which class, and so which subject. */
  classId?: string
  /** For Recess and Lunch: on duty during it. */
  duty?: boolean
}


export function emptyData(): TerminalData {
  return { classes: [], students: [], homework: [], behaviours: [], awards: [], seatingPlans: [], contactLogs: [], timetable: [], settings: {} }
}

export const CONTACT_METHODS = ['Call', 'Message', 'Email', 'Meeting', 'Other'] as const

/** One time the teacher got in touch with a student's family, with notes and any follow-up. */
export type ContactLog = {
  id: string
  studentId: string
  /** The guardian on the student's contacts; the name and relation are kept as they were at the time. */
  guardianId?: string
  contactName: string
  relation?: string
  method?: string
  /** The day of the contact, YYYY-MM-DD. */
  contactedAt: string
  details: string
  notes: Entry[]
  followUp?: { date: string; what: string; done?: boolean }
  createdAt: string
  updatedAt: string
}

export const MESSAGE_TOPICS = [
  'General update',
  'Academic progress',
  'Homework',
  'Behaviour',
  'Attendance',
  'Praise',
  'Health & wellbeing',
  'Upcoming event',
  'Meeting request',
  'Follow-up',
  'Other',
] as const
export const MESSAGE_TONES = ['Warm', 'Friendly', 'Neutral', 'Formal', 'Firm'] as const
export const MESSAGE_LENGTHS = ['Short', 'Medium', 'Long'] as const

/** A message to a parent or guardian: drafted with the wizard, refined, then marked sent. */
export type ParentMessage = {
  id: string
  studentId: string
  guardianId?: string
  contactName: string
  relation?: string
  /** "Hi Jude's mum", worked out from the contact's relation. */
  greeting: string
  topic: string
  tone: string
  length: string
  prompt: string
  signOff?: string
  text: string
  status: 'draft' | 'sent'
  sentAt?: string
  /** Earlier wordings, newest first, each with the prompt that replaced it. */
  versions: { text: string; at: string; prompt?: string }[]
  job?: { status: 'running' | 'error'; error?: string; startedAt: string }
  createdAt: string
  updatedAt: string
}
