import { useMemo } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { useData } from '../lib/data-context'
import { formatStamp } from '../lib/format'
import { EntryLog } from '../components/EntryLog'
import { PhotoPicker } from '../components/PhotoPicker'
import { TagEditor } from '../components/profile/TagEditor'
import { Guardians } from '../components/profile/Guardians'
import { Relationships } from '../components/profile/Relationships'
import { JourneyLog, JourneyPreview } from '../components/profile/Journeys'
import { HomeworkSummary, PointsSummary } from '../components/profile/Record'
import { StatStrip, StudentChrome } from '../components/profile/StudentChrome'

/** How many entries each summary shows before "See all". */
const PEEK = 3

/**
 * The overview: everything about a student at a glance, every list cut to
 * its newest three, each with a way through to the whole of it.
 */
export function StudentProfilePage() {
  const { studentId = '' } = useParams()
  const { data, loading, version } = useData()
  const student = data.students.find((s) => s.id === studentId)

  // The last time anything was written about them, across the whole record.
  const lastActivity = useMemo(() => {
    if (!student) return null
    const stamps = [
      ...student.notes.map((n) => n.createdAt),
      ...student.incidents.map((n) => n.createdAt),
      ...student.relationships.flatMap((r) => r.notes.map((n) => n.createdAt)),
      ...data.awards.filter((a) => a.studentId === student.id).map((a) => a.createdAt),
      ...data.homework.map((h) => h.collectedAt[student.id]).filter(Boolean),
    ]
    return stamps.sort().at(-1) ?? null
  }, [student, data.awards, data.homework])

  if (loading) return <p className="label p-8">loading profile…</p>
  if (!student) return <Navigate to="/students" replace />

  const cls = student.classId ? data.classes.find((c) => c.id === student.classId) : undefined
  const base = `/students/${student.id}`

  return (
    <>
      <StudentChrome student={student} />

      <div className="space-y-5 p-5 sm:p-8">
        <StatStrip student={student} />

        <div className="grid gap-5 xl:grid-cols-[17rem_1fr]">
          {/* ---- identity ---- */}
          <div className="space-y-5">
            <section className="panel p-4">
              <PhotoPicker studentId={student.id} fullName={student.fullName} hasPhoto={student.hasPhoto} version={version} />
            </section>

            <section className="panel space-y-4 p-4">
              <TagEditor studentId={student.id} field="ccas" label="cca" placeholder="e.g. Basketball" values={student.ccas} />
              <TagEditor studentId={student.id} field="interests" label="interests" placeholder="e.g. Drawing" values={student.interests} />
              <TagEditor
                studentId={student.id}
                field="characteristics"
                label="characteristics"
                placeholder="e.g. Works best standing"
                values={student.characteristics}
              />
            </section>

            <section className="panel facts">
              <Fact label="class">
                {cls ? (
                  <Link to={`/classes/${cls.id}`} className="hover:underline">
                    {cls.name}
                  </Link>
                ) : (
                  <span style={{ color: 'var(--ink-faint)' }}>unassigned</span>
                )}
              </Fact>
              <Fact label="school">{cls?.school || '-'}</Fact>
              <Fact label="subject">{cls?.subject || '-'}</Fact>
              <Fact label="postal code">
                <span className="mono">{student.address?.postal || '-'}</span>
              </Fact>
              <Fact label="last activity">
                <span className="mono text-xs">{lastActivity ? formatStamp(lastActivity) : '-'}</span>
              </Fact>
              <Fact label="added">
                <span className="mono text-xs">{formatStamp(student.createdAt)}</span>
              </Fact>
              {cls && (
                <div className="flex flex-wrap gap-1.5 px-4 py-3">
                  <Link to={`/classes/${cls.id}/seating`} className="btn btn-ghost">
                    Seating
                  </Link>
                  <Link to={`/classes/${cls.id}/sociogram`} className="btn btn-ghost">
                    Sociogram
                  </Link>
                </div>
              )}
            </section>
          </div>

          {/* ---- the record, three of each ---- */}
          <div className="min-w-0 space-y-5">
            <JourneyPreview student={student} to={`${base}/journeys`} />

            <div className="grid gap-5 lg:grid-cols-2">
              <HomeworkSummary student={student} limit={PEEK} seeAllTo={`${base}/homework`} />
              <PointsSummary student={student} limit={PEEK} seeAllTo={`${base}/points`} />
              <Relationships student={student} limit={PEEK} seeAllTo={`${base}/relationships`} />
              <Guardians studentId={student.id} guardians={student.guardians} limit={PEEK} seeAllTo={`${base}/contacts`} />
              <EntryLog
                studentId={student.id}
                kind="notes"
                entries={student.notes}
                title="notes"
                placeholder="Anything worth remembering, a strength, a struggle, a conversation with a parent."
                limit={PEEK}
                seeAllTo={`${base}/notes`}
              />
              <EntryLog
                studentId={student.id}
                kind="incidents"
                entries={student.incidents}
                title="incidents"
                placeholder="What happened, when, who was involved, what was done about it."
                tone="var(--overdue)"
                limit={PEEK}
                seeAllTo={`${base}/incidents`}
              />
            </div>

            <JourneyLog student={student} limit={PEEK} seeAllTo={`${base}/journeys`} />
          </div>
        </div>
      </div>
    </>
  )
}

function Fact({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-3 px-4 py-2">
      <span className="label shrink-0">{label}</span>
      <span className="min-w-0 truncate text-right text-sm">{children}</span>
    </div>
  )
}
