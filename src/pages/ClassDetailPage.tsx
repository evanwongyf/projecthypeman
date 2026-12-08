import { useMemo, useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { api } from '../lib/api'
import { useData } from '../lib/data-context'
import { age, displayName, nameKey } from '../lib/format'
import { formatPoints, pointsTone, totalsByStudent } from '../lib/points'
import { Avatar } from '../components/Avatar'
import { ClassFormModal } from '../components/ClassFormModal'
import { ConfirmModal } from '../components/ConfirmModal'
import { Fact, FactRow } from '../components/Facts'
import { IconEdit, IconEye, IconHomework, IconNetwork, IconPlus, IconSeating, IconStar, IconTrash } from '../components/Icons'
import { PageHeader } from '../components/PageHeader'
import { StudentFormModal } from '../components/StudentFormModal'

export function ClassDetailPage() {
  const { classId = '' } = useParams()
  const { data, loading, version, reload } = useData()
  const navigate = useNavigate()

  const [editing, setEditing] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [addingStudent, setAddingStudent] = useState(false)

  const cls = data.classes.find((c) => c.id === classId)

  const roster = useMemo(
    () =>
      data.students
        .filter((s) => s.classId === classId)
        .sort((a, b) => nameKey(a.fullName).localeCompare(nameKey(b.fullName))),
    [data.students, classId]
  )

  const totals = useMemo(() => totalsByStudent(data.awards), [data.awards])

  const homeworkCount = useMemo(() => data.homework.filter((h) => h.classId === classId).length, [data.homework, classId])

  if (loading) return <p className="label p-8">loading class…</p>
  if (!cls) return <Navigate to="/classes" replace />

  return (
    <>
      <PageHeader
        back={{ to: '/classes', label: 'All classes' }}
        title={cls.name}
        meta={
          <FactRow>
            {cls.school && <Fact label="school">{cls.school}</Fact>}
            {cls.subject && <Fact label="subject">{cls.subject}</Fact>}
            <Fact label="students">{roster.length}</Fact>
          </FactRow>
        }
        actions={
          <>
            <button type="button" className="btn btn-delete" onClick={() => setDeleting(true)}>
              <IconTrash />
              Delete
            </button>
            <button type="button" className="btn" onClick={() => setEditing(true)}>
              <IconEdit />
              Edit
            </button>
            <Link to={`/classes/${cls.id}/seating`} className="btn">
              <IconSeating />
              Seating
            </Link>
            <Link to={`/classes/${cls.id}/sociogram`} className="btn">
              <IconNetwork />
              Sociogram
            </Link>
            <Link to={`/classes/${cls.id}/points`} className="btn">
              <IconStar />
              Points
            </Link>
            <Link to={`/classes/${cls.id}/homework`} className="btn">
              <IconHomework />
              Homework
            </Link>
          </>
        }
      />

      <section className="p-5 sm:p-8">
        <div className="mb-3 flex items-center justify-between gap-4">
          <h2 className="label">students · {roster.length}</h2>
          <button type="button" className="btn" onClick={() => setAddingStudent(true)}>
            <IconPlus />
            Add student
          </button>
        </div>

        {roster.length === 0 ? (
          <div className="panel px-4 py-6">
            <p className="label">no students yet</p>
          </div>
        ) : (
          <ul className="panel divide-y" style={{ borderColor: 'var(--line-soft)' }}>
            {roster.map((s) => {
              const years = age(s.birthday)
              const pts = totals.get(s.id) ?? 0
              return (
                <li key={s.id} className="flex items-center gap-4 px-4 py-3">
                  <Avatar studentId={s.id} fullName={s.fullName} hasPhoto={s.hasPhoto} version={version} size="sm" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium">{displayName(s)}</p>
                    <p className="label truncate">{s.fullName}</p>
                  </div>
                  <span className="hidden w-16 text-sm sm:block" style={{ color: 'var(--ink-soft)' }}>
                    {years !== null ? `${years} yrs` : '-'}
                  </span>
                  <span className="mono w-12 text-right text-sm font-semibold" style={{ color: pointsTone(pts) }}>
                    {formatPoints(pts)}
                  </span>
                  <Link to={`/students/${s.id}`} className="eye-btn" aria-label={`View ${displayName(s)}`} title="View">
                    <IconEye />
                  </Link>
                </li>
              )
            })}
          </ul>
        )}
      </section>

      {editing && <ClassFormModal cls={cls} onClose={() => setEditing(false)} />}
      {addingStudent && <StudentFormModal defaultClassId={cls.id} onClose={() => setAddingStudent(false)} />}
      {deleting && (
        <ConfirmModal
          title={`Delete ${cls.name}?`}
          body={`Its ${homeworkCount} ${homeworkCount === 1 ? 'homework' : 'homeworks'} will be deleted. The ${roster.length} ${roster.length === 1 ? 'student' : 'students'} on the roster are kept and move to the unassigned pool.`}
          confirmLabel="Delete class"
          onConfirm={async () => {
            await api.deleteClass(cls.id)
            await reload()
            navigate('/classes', { replace: true })
          }}
          onClose={() => setDeleting(false)}
        />
      )}
    </>
  )
}
