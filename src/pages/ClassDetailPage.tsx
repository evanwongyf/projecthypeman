import { useMemo, useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { api } from '../lib/api'
import { useData } from '../lib/data-context'
import { age, displayName, nameKey } from '../lib/format'
import { formatPoints, pointsTone, totalsByStudent } from '../lib/points'
import { Avatar } from '../components/Avatar'
import { ClassFormModal, EditMembersModal } from '../components/ClassFormModal'
import { ConfirmModal } from '../components/ConfirmModal'
import { IconEdit, IconEye, IconPlus, IconSort, IconTrash } from '../components/Icons'
import { ClassHeader } from '../components/ClassTabs'
import { StudentFormModal } from '../components/StudentFormModal'
import { IndexEditor } from '../components/IndexEditor'
import { byIndex } from '../lib/index-no'
import { rosterOf } from '../lib/roster'

export function ClassDetailPage() {
  const { classId = '' } = useParams()
  const { data, loading, version, reload } = useData()
  const navigate = useNavigate()

  const [editing, setEditing] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [addingStudent, setAddingStudent] = useState(false)
  const [arranging, setArranging] = useState(false)
  const [editingMembers, setEditingMembers] = useState(false)

  const cls = data.classes.find((c) => c.id === classId)

  const roster = useMemo(
    () =>
      rosterOf(cls, data.students)
        .sort((a, b) => byIndex(a, b, (x, y) => nameKey(x.fullName).localeCompare(nameKey(y.fullName)))),
    [data.students, cls]
  )
  const subjectClass = !!cls?.memberIds

  const totals = useMemo(() => totalsByStudent(data.awards.filter((a) => a.classId === classId)), [data.awards, classId])

  const homeworkCount = useMemo(() => data.homework.filter((h) => h.classId === classId).length, [data.homework, classId])

  if (loading) return <p className="label p-8">loading class…</p>
  if (!cls) return <Navigate to="/classes" replace />

  return (
    <>
      <ClassHeader
        cls={cls}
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
        </>
        }
      />

      <section className="p-5 sm:p-8">
        <div className="mb-3 flex items-center justify-between gap-4">
          <h2 className="label">{arranging ? 'index numbers · drag to arrange' : `students · ${roster.length}`}</h2>
          {!arranging && subjectClass && (
            <button type="button" className="btn" onClick={() => setEditingMembers(true)}>
              <IconEdit />
              Edit students
            </button>
          )}
          {!arranging && !subjectClass && (
            <div className="flex gap-2">
              {roster.length > 0 && (
                <button type="button" className="btn" onClick={() => setArranging(true)}>
                  <IconSort />
                  Edit numbers
                </button>
              )}
              <button type="button" className="btn" onClick={() => setAddingStudent(true)}>
                <IconPlus />
                Add student
              </button>
            </div>
          )}
        </div>

        {arranging ? (
          <IndexEditor classId={cls.id} roster={roster} onDone={() => setArranging(false)} />
        ) : roster.length === 0 ? (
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
                  <span className="idx-badge mono" title={s.indexNo ? `Index number ${s.indexNo}` : 'No index number'}>
                    {s.indexNo ? String(s.indexNo).padStart(2, '0') : '–'}
                  </span>
                  <Avatar studentId={s.id} fullName={s.fullName} hasPhoto={s.hasPhoto} version={version} size="sm" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium">{displayName(s)}</p>
                    <p className="label truncate">
                      {s.fullName}
                      {subjectClass && s.classId && s.classId !== cls.baseClassId && (
                        <span className="ml-1.5 normal-case" style={{ color: 'var(--accent)' }}>
                          · from {data.classes.find((c) => c.id === s.classId)?.name ?? 'another class'}
                        </span>
                      )}
                    </p>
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
      {editingMembers && <EditMembersModal cls={cls} onClose={() => setEditingMembers(false)} />}
      {addingStudent && <StudentFormModal defaultClassId={cls.id} onClose={() => setAddingStudent(false)} />}
      {deleting && (
        <ConfirmModal
          title={`Delete ${cls.name}?`}
          body={`Its ${homeworkCount} ${homeworkCount === 1 ? 'homework' : 'homeworks'} will be deleted. ${subjectClass ? `Its ${roster.length} ${roster.length === 1 ? 'student stays' : 'students stay'} in their own classes.` : `The ${roster.length} ${roster.length === 1 ? 'student' : 'students'} on the roster are kept and move to the unassigned pool.`}`}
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
