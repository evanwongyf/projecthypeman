/**
 * What an account may open: the modes (teaching, running, personal, finance, play) and the
 * modules inside them. Shared by the app (to hide what is off) and the server
 * (to refuse it), so the two can never disagree.
 */
export type ModeKey = 'teaching' | 'running' | 'personal' | 'finance' | 'navigation' | 'play'

export type ModuleKey =
  | 'students'
  | 'classes'
  | 'worksheets'
  | 'references'
  | 'additionals'
  | 'drive'
  | 'lessons'
  | 'teachingArchive'
  | 'runs'
  | 'raceLab'
  | 'runningArchive'
  | 'personalArchive'
  | 'timeCapsule'
  | 'reflections'
  | 'financeTracker'
  | 'navigation'
  | 'culinary'

export type Permissions = { modes: Record<ModeKey, boolean>; modules: Record<ModuleKey, boolean> }

export const MODE_LIST: { id: ModeKey; label: string }[] = [
  { id: 'teaching', label: 'Teaching' },
  { id: 'running', label: 'Running' },
  { id: 'personal', label: 'Personal' },
  { id: 'finance', label: 'Finance' },
  { id: 'navigation', label: 'Navigation' },
  { id: 'play', label: 'Play' },
]

export const MODULE_LIST: { id: ModuleKey; mode: ModeKey; label: string }[] = [
  { id: 'students', mode: 'teaching', label: 'Students' },
  { id: 'classes', mode: 'teaching', label: 'Classes' },
  { id: 'worksheets', mode: 'teaching', label: 'Worksheet Studio' },
  { id: 'references', mode: 'teaching', label: 'References' },
  { id: 'additionals', mode: 'teaching', label: 'Additionals' },
  { id: 'drive', mode: 'teaching', label: 'Drive' },
  { id: 'lessons', mode: 'teaching', label: 'Lessons' },
  { id: 'teachingArchive', mode: 'teaching', label: 'Teaching Archive' },
  { id: 'runs', mode: 'running', label: 'Runs' },
  { id: 'raceLab', mode: 'running', label: 'Race Lab' },
  { id: 'runningArchive', mode: 'running', label: 'Running Archive' },
  { id: 'personalArchive', mode: 'personal', label: 'Personal Archive' },
  { id: 'timeCapsule', mode: 'personal', label: 'Time Capsules' },
  { id: 'reflections', mode: 'personal', label: 'Reflections' },
  { id: 'financeTracker', mode: 'finance', label: 'Financial Tracker' },
  { id: 'navigation', mode: 'navigation', label: 'Navigation' },
  { id: 'culinary', mode: 'play', label: 'Culinary Studio' },
]

/** A new account: teaching on with all of its modules, the other modes off. */
export function defaultPermissions(): Permissions {
  return {
    modes: { teaching: true, running: false, personal: false, finance: false, navigation: false, play: false },
    modules: Object.fromEntries(MODULE_LIST.map((m) => [m.id, true])) as Record<ModuleKey, boolean>,
  }
}

/** Everything on: the admin account. */
export function fullPermissions(): Permissions {
  return {
    modes: { teaching: true, running: true, personal: true, finance: true, navigation: true, play: true },
    modules: Object.fromEntries(MODULE_LIST.map((m) => [m.id, true])) as Record<ModuleKey, boolean>,
  }
}

/** Fills any gap from the defaults and drops unknown keys, so stored or posted values are always complete. */
export function normalisePermissions(p: unknown): Permissions {
  const base = defaultPermissions()
  const src = (p && typeof p === 'object' ? p : {}) as { modes?: Record<string, unknown>; modules?: Record<string, unknown> }
  for (const m of MODE_LIST) if (typeof src.modes?.[m.id] === 'boolean') base.modes[m.id] = src.modes[m.id] as boolean
  for (const m of MODULE_LIST) if (typeof src.modules?.[m.id] === 'boolean') base.modules[m.id] = src.modules[m.id] as boolean
  return base
}

export const modeOfModule = (id: ModuleKey): ModeKey => MODULE_LIST.find((m) => m.id === id)!.mode

/** A module is open when it and its mode are both on. */
export function canUse(p: Permissions, id: ModuleKey): boolean {
  return p.modes[modeOfModule(id)] && p.modules[id]
}

/** The module an app page belongs to; null for pages everyone has (settings, the home page). */
export function moduleForPath(path: string): ModuleKey | null {
  const p = path.split('?')[0]
  if (p.startsWith('/running/race-lab')) return 'raceLab'
  if (p.startsWith('/running/archive')) return 'runningArchive'
  if (p.startsWith('/running')) return 'runs'
  if (p.startsWith('/personal/time-capsule')) return 'timeCapsule'
  if (p.startsWith('/personal/reflections')) return 'reflections'
  if (p.startsWith('/personal')) return 'personalArchive'
  if (p === '/finance' || p.startsWith('/finance/')) return 'financeTracker'
  if (p === '/navigation' || p.startsWith('/navigation/')) return 'navigation'
  if (p === '/play' || p.startsWith('/play/')) return 'culinary'
  // The parent contact log and message wizard sit under Admin in the rail but work on students.
  if (p.startsWith('/admin/contact-log') || p.startsWith('/admin/message-wizard')) return 'students'
  if (p.startsWith('/admin/timetable')) return 'classes'
  if (p.startsWith('/students') || p.startsWith('/documents')) return 'students'
  if (p.startsWith('/classes') || p.startsWith('/homework')) return 'classes'
  if (p.startsWith('/worksheets')) return 'worksheets'
  if (p.startsWith('/references')) return 'references'
  if (p.startsWith('/additionals')) return 'additionals'
  if (p.startsWith('/drive')) return 'drive'
  if (p.startsWith('/lessons')) return 'lessons'
  if (p.startsWith('/archive')) return 'teachingArchive'
  return null
}

/** The module an API route serves; null for routes every signed-in account needs (data, settings, session). */
export function moduleForApi(pathname: string): ModuleKey | null {
  // Background functions are called by name: /.netlify/functions/worksheet-generate-background.
  const p = pathname.replace(/^\/api\//, '/').replace(/^\/\.netlify\/functions\//, '/')
  if (/^\/(students|guardians|relationships|journeys|behaviours|awards|onemap|documents)\b/.test(p)) return 'students'
  if (/^\/(classes|homework|seating-plans)\b/.test(p)) return 'classes'
  if (/^\/worksheet/.test(p)) return 'worksheets'
  if (/^\/references\b/.test(p)) return 'references'
  if (/^\/drive\b/.test(p)) return 'drive'
  if (/^\/capsules\b/.test(p)) return 'timeCapsule'
  if (/^\/reflections\b/.test(p)) return 'reflections'
  if (/^\/finance\b/.test(p)) return 'financeTracker'
  if (/^\/navigation\b/.test(p)) return 'navigation'
  return null
}
