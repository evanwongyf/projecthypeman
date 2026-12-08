import { useMemo, useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { useData } from '../lib/data-context'
import { formatDate } from '../lib/format'
import { isOverdue, tally } from '../lib/status'
import { useNow } from '../lib/useNow'
import { Empty } from '../components/Empty'
import { Fact, FactRow } from '../components/Facts'
import { HomeworkFormModal } from '../components/HomeworkFormModal'
import { IconHomework, IconPlus } from '../components/Icons'
import { PageHeader } from '../components/PageHeader'

/** Every homework set for one class, with how much has come in. */
export function ClassHomeworkPage() {
  const { classId = '' } = useParams()
  const { data, loading } = useData()
  const [adding, setAdding] = useState(false)
  const now = useNow()
  const navigate = useNavigate()

  const cls = data.classes.find((c) => c.id === classId)
  const ids = useMemo(() => data.students.filter((s) => s.classId === classId).map((s) => s.id), [data.students, classId])
  const homework = useMemo(
    () =>
      data.homework
        .filter((h) => h.classId === classId)
        .sort((a, b) => b.dueDate.localeCompare(a.dueDate) || b.createdAt.localeCompare(a.createdAt)),
    [data.homework, classId]
  )

  if (loading) return <p className="label p-8">loading homework…</p>
  if (!cls) return <Navigate to="/classes" replace />

  const outstanding = homework.reduce((n, hw) => n + tally(hw, ids, now).outstanding, 0)
  const overdue = homework.filter((hw) => isOverdue(hw, now) && tally(hw, ids, now).outstanding > 0).length

  return (
    <>
      <PageHeader
        back={{ to: `/classes/${cls.id}`, label: cls.name }}
        title="Homework"
        meta={
          <FactRow>
            <Fact label="class">{cls.name}</Fact>
            {cls.subject && <Fact label="subject">{cls.subject}</Fact>}
            <Fact label="set">{homework.length}</Fact>
            <Fact label="outstanding" tone={outstanding ? 'var(--assigned)' : undefined}>
              {outstanding}
            </Fact>
            <Fact label="overdue" tone={overdue ? 'var(--overdue)' : undefined}>
              {overdue}
            </Fact>
          </FactRow>
        }
        actions={
          <button type="button" className="btn btn-primary" onClick={() => setAdding(true)}>
            <IconHomework />
            Set homework
          </button>
        }
      />

      <div className="p-5 sm:p-8">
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
