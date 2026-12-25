import type { DocProject, DocSummary, DocValues } from './documents/types'
import type { Permissions } from './permissions'
import type {
  Award,
  Behaviour,
  BehaviourKind,
  ClassRoom,
  Entry,
  Guardian,
  Homework,
  HomeworkQuestion,
  Relationship,
  RelationshipKind,
  ContactLog,
  TimetableEntry,
  ParentMessage,
  Remark,
  RemarkSample,
  RemarkStore,
  RouteLeg,
  SeatingPlan,
  Student,
  TravelMode,
  SubmissionState,
  Commute,
  TerminalData,
} from './types'

/** Creating or editing a parent contact log entry. */
export type ContactBody = {
  studentId?: string
  guardianId?: string | null
  contactName?: string
  relation?: string
  method?: string
  contactedAt?: string
  details?: string
  notes?: string[]
  followUp?: { date: string; what: string; done?: boolean } | null
  addNote?: string
  editNote?: { id: string; text: string }
  removeNote?: string
}

/** A OneMap search hit. */
export type Place = { label: string; address: string; postal: string; lat: number; lng: number }

/** One journey OneMap returned, with where it sits in the student's log. */
export type PlannedJourney = {
  travel: TravelMode
  durationS: number
  distanceM: number
  walkS?: number
  waitS?: number
  transfers?: number
  fare?: string
  legs: RouteLeg[]
  routeId: string
  /** False when the same path was already logged; it was counted again instead. */
  isNew: boolean
  seen: number
}

async function send<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, init)
  if (!res.ok) {
    let message = `Request failed (${res.status})`
    try {
      const body = (await res.json()) as { error?: string }
      if (body.error) message = body.error
    } catch {
      /* keep the generic message */
    }
    throw new Error(message)
  }
  if (res.status === 204) return undefined as T
  return (await res.json()) as T
}

function json(method: string, body: unknown): RequestInit {
  return { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }
}

export const api = {
  data: () => send<TerminalData>('/api/data'),

  createClass: (body: { name: string; school: string; subject: string; baseClassId?: string; memberIds?: string[] }) =>
    send<ClassRoom>('/api/classes', json('POST', body)),
  updateClass: (id: string, body: Partial<Pick<ClassRoom, 'name' | 'school' | 'subject' | 'memberIds' | 'isFormClass' | 'duties' | 'roles'>>) =>
    send<ClassRoom>(`/api/classes/${id}`, json('PATCH', body)),
  deleteClass: (id: string) => send<{ ok: true }>(`/api/classes/${id}`, { method: 'DELETE' }),

  /** Saves a class register in one go: studentId -> index number, or null for none. */
  setIndexNumbers: (classId: string, numbers: Record<string, number | null>) =>
    send<{ ok: true }>(`/api/classes/${classId}/index-numbers`, json('PUT', { numbers })),

  createStudent: (body: { fullName: string; preferredName?: string; birthday?: string; classId: string | null; indexNo?: number | null }) =>
    send<Student>('/api/students', json('POST', body)),
  updateStudent: (
    id: string,
    body: Partial<{
      fullName: string
      preferredName: string
      birthday: string
      classId: string | null
      indexNo: number | null
      ccas: string[]
      interests: string[]
      characteristics: string[]
      /** null clears it; the server looks the postal code up on OneMap. */
      address: { line1: string; line2?: string; postal: string } | null
      /** null clears it. */
      commute: Commute | null
    }>
  ) => send<Student & { geocodeError?: string }>(`/api/students/${id}`, json('PATCH', body)),

  // ---- OneMap, through the server so the access token stays there ----
  searchPlaces: (q: string) => send<{ results: Place[] }>(`/api/onemap/search?q=${encodeURIComponent(q)}`),
  /** Plan journeys to a student's address; every distinct path is logged on their record. */
  planJourneys: (body: { studentId: string; from: { lat: number; lng: number; label: string }; travel: TravelMode; date?: string; time?: string }) =>
    send<{ journeys: PlannedJourney[] }>('/api/journeys', json('POST', body)),
  deleteJourney: (studentId: string, routeId: string) =>
    send<{ ok: true }>(`/api/journeys/${studentId}/${routeId}`, { method: 'DELETE' }),
  deleteStudent: (id: string) => send<{ ok: true }>(`/api/students/${id}`, { method: 'DELETE' }),

  addEntry: (studentId: string, kind: 'notes' | 'incidents', text: string) =>
    send<Entry>(`/api/students/${studentId}/${kind}`, json('POST', { text })),
  updateEntry: (studentId: string, kind: 'notes' | 'incidents', entryId: string, text: string) =>
    send<{ ok: true }>(`/api/students/${studentId}/${kind}/${entryId}`, json('PATCH', { text })),
  deleteEntry: (studentId: string, kind: 'notes' | 'incidents', entryId: string) =>
    send<{ ok: true }>(`/api/students/${studentId}/${kind}/${entryId}`, { method: 'DELETE' }),

  uploadPhoto: (studentId: string, file: File) =>
    send<{ ok: true }>(`/api/students/${studentId}/photo`, {
      method: 'PUT',
      headers: { 'Content-Type': file.type },
      body: file,
    }),
  deletePhoto: (studentId: string) => send<{ ok: true }>(`/api/students/${studentId}/photo`, { method: 'DELETE' }),

  /** The school logo printed in worksheet headers. */
  uploadLogo: (image: Blob) =>
    send<{ logoAt: string }>('/api/settings/logo', { method: 'PUT', headers: { 'Content-Type': image.type }, body: image }),
  deleteLogo: () => send<{ ok: true }>('/api/settings/logo', { method: 'DELETE' }),

  createHomework: (body: { classId: string; title: string; description: string; dueDate: string; worksheetId?: string | null; worksheetName?: string }) =>
    send<Homework>('/api/homework', json('POST', body)),
  updateHomework: (id: string, body: Partial<Pick<Homework, 'title' | 'description' | 'dueDate' | 'worksheetName'>> & { worksheetId?: string | null }) =>
    send<Homework>(`/api/homework/${id}`, json('PATCH', body)),
  deleteHomework: (id: string) => send<{ ok: true }>(`/api/homework/${id}`, { method: 'DELETE' }),
  setSubmission: (homeworkId: string, studentId: string, state: SubmissionState) =>
    send<{ ok: true }>(`/api/homework/${homeworkId}/status`, json('PATCH', { studentId, state })),
  /** Set up (or change) the questions for item analysis. `reset` clears marks already entered. */
  setHomeworkQuestions: (homeworkId: string, questions: HomeworkQuestion[], reset = false) =>
    send<{ ok: true }>(`/api/homework/${homeworkId}/items`, json('PUT', { questions, reset })),
  clearHomeworkQuestions: (homeworkId: string) =>
    send<{ ok: true }>(`/api/homework/${homeworkId}/items`, { method: 'DELETE' }),
  setHomeworkScores: (homeworkId: string, studentId: string, scores: (number | null)[]) =>
    send<{ ok: true }>(`/api/homework/${homeworkId}/scores`, json('PATCH', { studentId, scores })),

  addGuardian: (body: {
    studentId: string
    name: string
    relation?: string
    phone?: string
    email?: string
    note?: string
  }) => send<Guardian>('/api/guardians', json('POST', body)),
  updateGuardian: (id: string, body: Partial<Omit<Guardian, 'id' | 'createdAt'>>) =>
    send<Guardian>(`/api/guardians/${id}`, json('PATCH', body)),
  deleteGuardian: (id: string) => send<{ ok: true }>(`/api/guardians/${id}`, { method: 'DELETE' }),

  addRelationship: (body: {
    studentId: string
    kind: RelationshipKind
    otherStudentId?: string
    otherName?: string
    /** Required, a relationship starts with one note. */
    note: string
  }) => send<Relationship>('/api/relationships', json('POST', body)),
  updateRelationship: (id: string, body: { kind: RelationshipKind }) =>
    send<Relationship>(`/api/relationships/${id}`, json('PATCH', body)),
  deleteRelationship: (id: string) => send<{ ok: true }>(`/api/relationships/${id}`, { method: 'DELETE' }),
  addRelationshipNote: (id: string, text: string, kind: Entry['kind'] = 'note', tone: Entry['tone'] = 'neutral') =>
    send<Entry>(`/api/relationships/${id}/notes`, json('POST', { text, kind, tone })),
  deleteRelationshipNote: (id: string, noteId: string) =>
    send<{ ok: true }>(`/api/relationships/${id}/notes/${noteId}`, { method: 'DELETE' }),

  remarks: () => send<RemarkStore>('/api/remarks', { cache: 'no-store' }),
  createRemark: (body: { studentId: string; text?: string }) => send<Remark>('/api/remarks', json('POST', body)),
  updateRemark: (id: string, body: { text?: string; status?: Remark['status']; undo?: boolean; restore?: number }) =>
    send<Remark>(`/api/remarks/${id}`, json('PATCH', body)),
  deleteRemark: (id: string) => send<{ ok: true }>(`/api/remarks/${id}`, { method: 'DELETE' }),
  /** Dismisses a failed draft job for a student. */
  dismissRemarkJob: (studentId: string) => send<{ ok: true }>(`/api/remarks/job-${studentId}`, { method: 'DELETE' }),
  /** Starts writing drafts (or rewriting one) in the background; poll remarks() for the result. */
  cookRemarks: async (body: {
    /** Leave out (with studio: true) for the Remarks Studio's generator. */
    studentId?: string
    tone: string
    coverage: string[]
    prompt: string
    refineId?: string
    count?: number
    /** Up to 3 sample codes (RS-…) to follow closely. */
    sampleCodes?: string[]
    studio?: boolean
  }) => {
    const res = await fetch('/.netlify/functions/remarks-cook-background', { method: 'POST', credentials: 'same-origin', ...json('POST', body) })
    if (!res.ok && res.status !== 202) throw new Error('Could not start the drafts.')
  },
  remarkSamples: () => send<{ samples: RemarkSample[] }>('/api/admin/remark-samples', { cache: 'no-store' }),
  addRemarkSamples: (body: { texts: string[]; tone?: string; kind?: string; note?: string }) =>
    send<{ added: number; skipped: number }>('/api/admin/remark-samples', json('POST', body)),
  updateRemarkSample: (id: string, body: Partial<Pick<RemarkSample, 'text' | 'tone' | 'kind' | 'note'>>) =>
    send<RemarkSample>(`/api/admin/remark-samples/${id}`, json('PATCH', body)),
  deleteRemarkSample: (id: string) => send<{ ok: true }>(`/api/admin/remark-samples/${id}`, { method: 'DELETE' }),

  /** Replaces the whole weekly timetable. */
  saveTimetable: (entries: TimetableEntry[]) => send<{ timetable: TimetableEntry[] }>('/api/timetable', json('PUT', { entries })),
  createContactLog: (body: ContactBody) => send<ContactLog>('/api/contact-logs', json('POST', body)),
  updateContactLog: (id: string, body: ContactBody) => send<ContactLog>(`/api/contact-logs/${id}`, json('PATCH', body)),
  deleteContactLog: (id: string) => send<{ ok: true }>(`/api/contact-logs/${id}`, { method: 'DELETE' }),

  messages: () => send<{ messages: ParentMessage[] }>('/api/messages', { cache: 'no-store' }),
  createMessage: (body: { studentId: string; guardianId?: string; contactName?: string; relation?: string; topic: string; tone: string; length: string; prompt: string; signOff?: string; text?: string }) =>
    send<ParentMessage>('/api/messages', json('POST', body)),
  updateMessage: (id: string, body: { text?: string; status?: ParentMessage['status']; restore?: number; tone?: string; length?: string; topic?: string; signOff?: string; dismissError?: boolean }) =>
    send<ParentMessage>(`/api/messages/${id}`, json('PATCH', body)),
  deleteMessage: (id: string) => send<{ ok: true }>(`/api/messages/${id}`, { method: 'DELETE' }),
  /** Drafts the message, or rewrites it with a further prompt, in the background; poll messages() for the result. */
  cookMessage: async (id: string, refine?: string) => {
    const res = await fetch('/.netlify/functions/messages-cook-background', { credentials: 'same-origin', ...json('POST', { id, refine }) })
    if (!res.ok && res.status !== 202) throw new Error('Could not start the draft.')
  },

  createSeatingPlan: (body: { classId: string; name: string; rows?: number; cols?: number }) =>
    send<SeatingPlan>('/api/seating-plans', json('POST', body)),
  updateSeatingPlan: (id: string, body: Partial<Pick<SeatingPlan, 'name' | 'rows' | 'cols'>>) =>
    send<SeatingPlan>(`/api/seating-plans/${id}`, json('PATCH', body)),
  deleteSeatingPlan: (id: string) => send<{ ok: true }>(`/api/seating-plans/${id}`, { method: 'DELETE' }),
  /** Seat, move, swap or (with null) clear. The server resolves the rest. */
  setSeat: (id: string, seat: string, studentId: string | null) =>
    send<{ ok: true }>(`/api/seating-plans/${id}/seat`, json('PATCH', { seat, studentId })),

  createBehaviour: (body: { name: string; kind: BehaviourKind; points: number; note?: string }) =>
    send<Behaviour>('/api/behaviours', json('POST', body)),
  updateBehaviour: (id: string, body: Partial<Pick<Behaviour, 'name' | 'points' | 'note'>>) =>
    send<Behaviour>(`/api/behaviours/${id}`, json('PATCH', body)),
  deleteBehaviour: (id: string) => send<{ ok: true }>(`/api/behaviours/${id}`, { method: 'DELETE' }),

  /** Activate an effect against one or more students in the same class. */
  activate: (body: { studentIds: string[]; behaviourId: string; points: number; classId?: string }) =>
    send<{ awards: Award[] }>('/api/awards', json('POST', body)),
  undoAward: (id: string) => send<{ ok: true }>(`/api/awards/${id}`, { method: 'DELETE' }),

  // ---- document lab ----
  //
  // Projects live in their own R2 objects rather than the terminal blob, so
  // they are fetched on demand instead of arriving with every page load.
  documents: () => send<{ projects: DocSummary[] }>('/api/documents'),
  document: (id: string) => send<DocProject>(`/api/documents/${id}`),
  createDocument: (body: { templateId: string; name?: string; classId?: string | null; studentIds?: string[]; values?: DocValues }) =>
    send<DocProject>('/api/documents', json('POST', body)),
  updateDocument: (
    id: string,
    body: Partial<{ name: string; classId: string | null; studentIds: string[]; values: DocValues }>
  ) => send<DocProject>(`/api/documents/${id}`, json('PATCH', body)),
  deleteDocument: (id: string) => send<{ ok: true }>(`/api/documents/${id}`, { method: 'DELETE' }),
  /** Snapshot the draft as a numbered version. */
  saveDocumentVersion: (id: string, label?: string) =>
    send<DocProject>(`/api/documents/${id}/versions`, json('POST', { label })),
  /** Bring an old version back as a new one; the history is never rewritten. */
  restoreDocumentVersion: (id: string, n: number) =>
    send<DocProject>(`/api/documents/${id}/versions/${n}/restore`, { method: 'POST' }),

  /** Whether this terminal still has no account, so sign-up would work. */
  signupOpen: () => send<{ open: boolean }>('/api/auth/signup'),
  signup: (body: { name: string; email: string; password: string }) =>
    send<{ ok: true }>('/api/auth/signup', json('POST', body)),

  login: (email: string, password: string) => send<{ ok: true }>('/api/auth/login', json('POST', { email, password })),
  logout: () => send<{ ok: true }>('/api/auth/logout', { method: 'POST' }),

  // ---- user management (admin) ----
  adminUsers: () => send<{ users: AdminUser[]; invites: Invite[] }>('/api/admin/users'),
  createInvites: (body: { kind: 'single'; name: string; username: string; email: string; permissions: Permissions } | { kind: 'bulk'; count: number; permissions: Permissions }) =>
    send<{ invites: Invite[] }>('/api/admin/invites', json('POST', body)),
  updateInvite: (code: string, body: { action: 'revoke' } | { permissions: Permissions }) =>
    send<{ invite: Invite }>(`/api/admin/invites/${encodeURIComponent(code)}`, json('PATCH', body)),
  updateUser: (username: string, body: { permissions?: Permissions; disabled?: boolean }) =>
    send<{ user: AdminUser }>(`/api/admin/users/${encodeURIComponent(username)}`, json('PATCH', body)),

  // ---- the invitation page (no sign-in) ----
  verifyInvite: (code: string) => send<{ ok: true; invite: InviteView }>('/api/invite/verify', json('POST', { code })),
  registerInvite: (body: { code: string; name?: string; username?: string; email?: string; password: string }) =>
    send<{ ok: true; name: string; username: string }>('/api/invite/register', json('POST', body)),
}

/** Cache-busting photo URL, bumped whenever a student record changes. */
export function photoUrl(studentId: string, version: string | number = ''): string {
  return `/api/students/${studentId}/photo${version ? `?v=${version}` : ''}`
}

/** An account as the admin screen sees it. */
export type AdminUser = {
  id: number
  username: string
  email: string
  name: string
  role: 'admin' | 'user'
  disabled?: boolean
  createdAt: string
  permissions: Permissions
  inviteCode?: string
}

export type InviteEvent = { at: string; type: 'created' | 'opened' | 'registered' | 'revoked' | 'permissions'; note?: string }

/** An invitation code and what has happened to it. */
export type Invite = {
  code: string
  kind: 'single' | 'bulk'
  name?: string
  username?: string
  email?: string
  batch?: string
  permissions: Permissions
  status: 'pending' | 'opened' | 'registered' | 'revoked'
  createdAt: string
  createdBy: string
  openedAt?: string
  registeredAt?: string
  registeredUsername?: string
  events: InviteEvent[]
}

/** What the invitation page learns from a code. */
export type InviteView = { kind: 'single'; name: string; username: string; email: string } | { kind: 'bulk' }
