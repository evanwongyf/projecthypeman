import { useMemo, useState, type ReactNode } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { api } from '../../lib/api'
import { useData } from '../../lib/data-context'
import { age, displayName, formatDate } from '../../lib/format'
import { formatPoints, pointsTone, tallyFor } from '../../lib/points'
import { resolveRelationships } from '../../lib/relationships'
import { displayState } from '../../lib/status'
import type { Student } from '../../lib/types'
import { useNow } from '../../lib/useNow'
import { studentCode } from '../../lib/codes'
import { ConfirmModal } from '../ConfirmModal'
import { IconEdit, IconTrash } from '../Icons'
import { PageHeader } from '../PageHeader'
import { PhotoPicker } from '../PhotoPicker'
import { StudentFormModal } from '../StudentFormModal'

/** The expanded pages a profile summary links out to, in tab order. */
export const SECTIONS = [
  { id: 'homework', label: 'Homework' },
  { id: 'points', label: 'Points' },
  { id: 'relationships', label: 'Relationships' },
  { id: 'contacts', label: 'Contacts' },
  { id: 'messages', label: 'Messages' },
  { id: 'remarks', label: 'Remarks' },
  { id: 'notes', label: 'Notes' },
  { id: 'incidents', label: 'Incidents' },
  { id: 'journeys', label: 'Journeys' },
] as const
export type SectionId = (typeof SECTIONS)[number]['id']

/** Days until the next birthday, and the age they turn. */
function nextBirthday(birthday: string | undefined, now: number) {
  if (!birthday) return null
  const [y, m, d] = birthday.split('-').map(Number)
  if (!y || !m || !d) return null
  const today = new Date(now)
  today.setHours(0, 0, 0, 0)
  let next = new Date(today.getFullYear(), m - 1, d)
  if (next < today) next = new Date(today.getFullYear() + 1, m - 1, d)
  return { days: Math.round((next.getTime() - today.getTime()) / 86_400_000), turns: next.getFullYear() - y }
}

/** The header every student page shares: who, the facts, and the tabs. */
export function StudentChrome({ student }: { student: Student; section?: SectionId }) {
  const { data, reload, version } = useData()
  const navigate = useNavigate()
  const now = useNow()
  const [editing, setEditing] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const cls = student.classId ? data.classes.find((c) => c.id === student.classId) : undefined
  const years = age(student.birthday, now)
  const bday = nextBirthday(student.birthday, now)
  const base = `/students/${student.id}`

  return (
    <>
      <PageHeader
        back={cls ? { to: `/classes/${cls.id}`, label: cls.name } : { to: '/students', label: 'All students' }}
        title={displayName(student)}
        media={<PhotoPicker compact studentId={student.id} fullName={student.fullName} hasPhoto={student.hasPhoto} version={version} />}
        meta={
          <div className="fact-boxes">
            <div className="fact-col">
              <Meta label="full name">{student.fullName}</Meta>
              {cls?.school && <Meta label="school">{cls.school}</Meta>}
              <div className="fact-row">
                <Meta label="class">{cls ? cls.name : 'Unassigned'}</Meta>
                <Meta label="code">
                  <span className="mono">{studentCode(student.id)}</span>
                </Meta>
              </div>
            </div>
            <div className="fact-col">
              {cls?.subject && <Meta label="subject">{cls.subject}</Meta>}
              <Meta label="birthday">
                {student.birthday ? `${formatDate(student.birthday)}${years !== null ? ` · ${years} yrs` : ''}` : '-'}
                {bday && bday.days <= 30 && (
                  <span style={{ color: 'var(--accent)' }}>{bday.days === 0 ? ' · today!' : ` · turns ${bday.turns} in ${bday.days}d`}</span>
                )}
              </Meta>
            </div>
          </div>
        }
        actions={
          <>
            <button type="button" className="btn btn-delete" onClick={() => setDeleting(true)}>
              <IconTrash />
              Delete
            </button>
            <button type="button" className="btn" onClick={() => setEditing(true)}>
              <IconEdit />
              Edit details
            </button>
          </>
        }
      />
      <nav className="profile-tabs border-b px-5 sm:px-8 hairline" aria-label="Profile sections">
        {SECTIONS.map((s) => (
          <NavLink key={s.id} to={`${base}/${s.id}`}>
            {s.label}
          </NavLink>
        ))}
      </nav>

      {editing && <StudentFormModal student={student} onClose={() => setEditing(false)} />}
      {deleting && (
        <ConfirmModal
          title={`Delete ${student.fullName}?`}
          body={`Their photo, ${student.notes.length} ${student.notes.length === 1 ? 'note' : 'notes'}, ${student.incidents.length} ${student.incidents.length === 1 ? 'incident' : 'incidents'} and ${student.routes?.length ?? 0} logged journeys are removed, along with their marks on every homework. This cannot be undone.`}
          confirmLabel="Delete student"
          onConfirm={async () => {
            await api.deleteStudent(student.id)
            await reload()
            navigate(cls ? `/classes/${cls.id}` : '/students', { replace: true })
          }}
          onClose={() => setDeleting(false)}
        />
      )}
    </>
  )
}

function Meta({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="fact-box">
      <span className="label">{label}</span>
      <span className="fact-value">{children}</span>
    </div>
  )
}

/** Eight numbers that say how a student is doing, each opening its page. */
export function StatStrip({ student }: { student: Student }) {
  const { data } = useData()
  const now = useNow()
  const base = `/students/${student.id}`

  const s = useMemo(() => {
    const hw = student.classId === null ? [] : data.homework.filter((h) => h.classId === student.classId)
    const states = hw.map((h) => displayState(h, student.id, now))
    const collected = states.filter((x) => x === 'collected').length
    const overdue = states.filter((x) => x === 'overdue').length
    const pts = tallyFor(data.awards, student.id)
    const rels = resolveRelationships(student, data.students)
    const friends = rels.filter((r) => r.kind === 'friend' || r.kind === 'close_friend').length
    const conflicts = rels.filter((r) => r.kind === 'conflict').length
    const routes = student.routes ?? []
    const fastest = routes.length ? Math.min(...routes.map((r) => r.durationS)) : null
    return { hw: hw.length, collected, overdue, pts, rels: rels.length, friends, conflicts, routes: routes.length, fastest }
  }, [student, data, now])

  const lastIncident = student.incidents[0]?.createdAt
  const tiles: { label: string; value: ReactNode; sub: string; to: string; tone?: string }[] = [
    { label: 'points', value: formatPoints(s.pts.total), sub: `${formatPoints(s.pts.positive)} / ${formatPoints(s.pts.negative)}`, to: 'points', tone: pointsTone(s.pts.total) },
    {
      label: 'homework in',
      value: s.hw ? `${Math.round((s.collected / s.hw) * 100)}%` : '-',
      sub: `${s.collected} of ${s.hw}`,
      to: 'homework',
      tone: s.hw && s.collected === s.hw ? 'var(--collected)' : undefined,
    },
    { label: 'overdue', value: s.overdue, sub: s.overdue ? 'needs chasing' : 'all clear', to: 'homework', tone: s.overdue ? 'var(--overdue)' : 'var(--ink-faint)' },
    { label: 'relationships', value: s.rels, sub: `${s.friends} friends · ${s.conflicts} conflicts`, to: 'relationships', tone: s.conflicts ? 'var(--assigned)' : undefined },
    { label: 'contacts', value: student.guardians.length, sub: student.guardians[0]?.relation || student.guardians[0]?.name || 'none yet', to: 'contacts' },
    { label: 'notes', value: student.notes.length, sub: student.notes[0] ? `last ${formatDate(student.notes[0].createdAt.slice(0, 10))}` : 'none yet', to: 'notes' },
    {
      label: 'incidents',
      value: student.incidents.length,
      sub: lastIncident ? `last ${formatDate(lastIncident.slice(0, 10))}` : 'none',
      to: 'incidents',
      tone: student.incidents.length ? 'var(--overdue)' : 'var(--ink-faint)',
    },
    { label: 'journeys', value: s.routes, sub: s.fastest ? `fastest ${Math.round(s.fastest / 60)} min` : 'none logged', to: 'journeys' },
  ]

  return (
    <div className="stat-strip">
      {tiles.map((t) => (
        <NavLink key={t.label} to={`${base}/${t.to}`} className="stat-tile">
          <span className="label">{t.label}</span>
          <span className="mono stat-value" style={t.tone ? { color: t.tone } : undefined}>
            {t.value}
          </span>
          <span className="stat-sub">{t.sub}</span>
        </NavLink>
      ))}
    </div>
  )
}
