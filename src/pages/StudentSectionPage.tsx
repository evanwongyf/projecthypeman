import { Navigate, useParams } from 'react-router-dom'
import { useData } from '../lib/data-context'
import { EntryLog } from '../components/EntryLog'
import { Guardians } from '../components/profile/Guardians'
import { Relationships } from '../components/profile/Relationships'
import { JourneyPlanner } from '../components/profile/Journeys'
import { HomeworkSummary, PointsSummary } from '../components/profile/Record'
import { StudentMessages } from '../components/messages/StudentMessages'
import { Defaulters } from '../components/homework/Defaulters'
import { StudentRemarksTab } from '../components/remarks/StudentRemarks'
import { SECTIONS, StudentChrome, type SectionId } from '../components/profile/StudentChrome'

/**
 * A student profile, one tab at a time. /students/:id opens the first tab.
 */
export function StudentSectionPage() {
  const { studentId = '', section = '' } = useParams()
  const { data, loading } = useData()
  const student = data.students.find((s) => s.id === studentId)

  if (loading) return <p className="label p-8">loading profile…</p>
  if (!student) return <Navigate to="/students" replace />
  // No overview page: a profile opens on its first tab.
  if (!SECTIONS.some((s) => s.id === section)) return <Navigate to={`/students/${studentId}/${SECTIONS[0].id}`} replace />
  const id = section as SectionId
  const cls = student.classId ? data.classes.find((c) => c.id === student.classId) : undefined

  return (
    <>
      <StudentChrome student={student} section={id} />
      <div className="p-5 sm:p-8">
        {id === 'homework' && (
          <div className="space-y-6">
            <Defaulters student={student} />
            <HomeworkSummary student={student} />
          </div>
        )}
        {id === 'points' && <PointsSummary student={student} />}
        {id === 'relationships' && <Relationships student={student} />}
        {id === 'contacts' && <Guardians studentId={student.id} guardians={student.guardians} />}
        {id === 'messages' && <StudentMessages student={student} />}
        {id === 'remarks' && <StudentRemarksTab student={student} />}
        {id === 'notes' && (
          <EntryLog
            studentId={student.id}
            kind="notes"
            entries={student.notes}
            title="notes"
            placeholder="Anything worth remembering, a strength, a struggle, a conversation with a parent."
          />
        )}
        {id === 'incidents' && (
          <EntryLog
            studentId={student.id}
            kind="incidents"
            entries={student.incidents}
            title="incidents"
            placeholder="What happened, when, who was involved, what was done about it."
            tone="var(--overdue)"
          />
        )}
        {id === 'journeys' && <JourneyPlanner student={student} school={cls?.school} />}
      </div>
    </>
  )
}
