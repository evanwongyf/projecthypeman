import { useMemo, useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { useData } from '../lib/data-context'
import { formatDate } from '../lib/format'
import { tally } from '../lib/status'
import { useNow } from '../lib/useNow'
import { Empty } from '../components/Empty'
import { HomeworkFormModal } from '../components/HomeworkFormModal'
import { IconHomework, IconPlus } from '../components/Icons'
import { ClassHeader } from '../components/ClassTabs'
import { rosterOf } from '../lib/roster'
import { worksheetCode } from '../lib/codes'
import { Defaulters } from '../components/homework/Defaulters'

/** Every homework set for one class, with how much has come in. */
export function ClassHomeworkPage() {
  const { classId = '' } = useParams()
  const { data, loading } = useData()
  const [adding, setAdding] = useState(false)
  const now = useNow()
  const navigate = useNavigate()

  const cls = data.classes.find((c) => c.id === classId)
  const ids = useMemo(() => rosterOf(cls, data.students).map((s) => s.id), [data.students, cls])
  const homework = useMemo(
    () =>
      data.homework
        .filter((h) => h.classId === classId)
        .sort((a, b) => b.dueDate.localeCompare(a.dueDate) || b.createdAt.localeCompare(a.createdAt)),
    [data.homework, classId]
  )

  if (loading) return <p className="label p-8">loading homework…</p>
  if (!cls) return <Navigate to="/classes" replace />


  return (
    <>
      <ClassHeader
        cls={cls}
        actions={
        <button type="button" className="btn btn-primary" onClick={() => setAdding(true)}>
          <IconHomework />
          Set homework
        </button>
        }
      />

      <div className="space-y-6 p-5 sm:p-8">
        {homework.length > 0 && <Defaulters classId={cls.id} />}
        {homework.length === 0 ? (
          <Empty
            title="nothing set"
            body="Set homework with a title, a description and a due date. Everyone on the roster starts out assigned."
            action={
              <button type="button" className="btn btn-primary" onClick={() => setAdding(true)}>
                <IconPlus />
                Set homework
              </button>
            }
          />
        ) : (
          <div className="panel overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Homework</th>
                  <th>Assigned</th>
                  <th className="num">Handed in</th>
                  <th className="num">%</th>
                  <th>Completion</th>
                </tr>
              </thead>
              <tbody>
                {homework.map((hw) => {
                  const t = tally(hw, ids, now)
                  const pct = t.total ? Math.round((t.collected / t.total) * 100) : 0
                  return (
                    <tr key={hw.id} className="row-hover" onClick={() => navigate(`/homework/${hw.id}`)}>
                      <td>
                        <Link to={`/homework/${hw.id}`} className="font-medium" onClick={(e) => e.stopPropagation()}>
                          {hw.title}
                        </Link>
                        {hw.worksheetId && (
                          <span className="lib-chip mono ml-2" title={hw.worksheetName}>
                            {worksheetCode(hw.worksheetId)}
                          </span>
                        )}
                      </td>
                      <td className="mono whitespace-nowrap">{formatDate(hw.createdAt.slice(0, 10))}</td>
                      <td className="num mono">
                        {t.collected}/{t.total}
                      </td>
                      <td className="num mono" style={{ color: t.total && pct === 100 ? 'var(--collected)' : undefined }}>
                        {t.total ? `${pct}%` : '-'}
                      </td>
                      <td className="w-[30%] min-w-[8rem]">
                        <div className="hw-bar" style={t.total ? undefined : { background: 'var(--panel-3)' }} aria-label={`${t.collected} of ${t.total} handed in`}>
                          <div style={{ width: t.total ? `${pct}%` : '0%' }} />
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {adding && <HomeworkFormModal classId={cls.id} onClose={() => setAdding(false)} />}
    </>
  )
}
