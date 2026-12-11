import { useMemo, useState } from 'react'
import { Link, Navigate, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { api } from '../lib/api'
import { useData } from '../lib/data-context'
import { displayName, dueRelative, formatDate, formatStamp, nameKey } from '../lib/format'
import { STATE_CHIP, STATE_LABEL, STATE_WEIGHT, displayState, isOverdue, tally } from '../lib/status'
import type { DisplayState } from '../lib/types'
import { useNow } from '../lib/useNow'
import { Avatar } from '../components/Avatar'
import { ConfirmModal } from '../components/ConfirmModal'
import { HomeworkFormModal } from '../components/HomeworkFormModal'
import { IconCheck, IconEdit, IconTrash, IconUndo } from '../components/Icons'
import { Fact, FactRow } from '../components/Facts'
import { PageHeader } from '../components/PageHeader'
import { Select } from '../components/Select'
import { ItemAnalysis } from '../components/homework/ItemAnalysis'
import { worksheetCode } from '../lib/codes'

type Sort = 'name' | 'completion'

export function HomeworkDetailPage() {
  const { homeworkId = '' } = useParams()
  const { data, loading, version, reload } = useData()
  const navigate = useNavigate()

  const [params, setParams] = useSearchParams()
  const tab = params.get('tab') === 'marks' ? 'marks' : 'submissions'
  const [sort, setSort] = useState<Sort>('completion')
  const [editing, setEditing] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [pending, setPending] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const hw = data.homework.find((h) => h.id === homeworkId)
  const now = useNow()

  const rows = useMemo(() => {
    if (!hw) return []
    return data.students
      .filter((s) => s.classId === hw.classId)
      .map((s) => ({ student: s, state: displayState(hw, s.id, now) }))
      .sort((a, b) =>
        sort === 'name'
          ? nameKey(a.student.fullName).localeCompare(nameKey(b.student.fullName))
          : // Completion: overdue, then assigned, then collected, outstanding work first.
            STATE_WEIGHT[a.state] - STATE_WEIGHT[b.state] ||
            nameKey(a.student.fullName).localeCompare(nameKey(b.student.fullName))
      )
  }, [hw, data.students, sort, now])

  if (loading) return <p className="label p-8">loading homework…</p>
  if (!hw) return <Navigate to="/homework" replace />

  const cls = data.classes.find((c) => c.id === hw.classId)
  const t = tally(hw, rows.map((r) => r.student.id), now)
  const late = isOverdue(hw, now)

  async function toggle(studentId: string, state: DisplayState) {
    setPending(studentId)
    setError(null)
    try {
      await api.setSubmission(hw!.id, studentId, state === 'collected' ? 'assigned' : 'collected')
      await reload()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not update that.')
    } finally {
      setPending(null)
    }
  }

  const counts: Record<DisplayState, number> = {
    collected: t.collected,
    overdue: t.overdue,
    assigned: t.total - t.collected - t.overdue,
  }

  return (
    <>
      <PageHeader
        back={{ to: cls ? `/classes/${cls.id}/homework` : '/homework', label: cls ? `${cls.name} homework` : 'All homework' }}
        title={hw.title}
        meta={
          <FactRow>
            {cls && <Fact label="class">{cls.name}</Fact>}
            {cls?.subject && <Fact label="subject">{cls.subject}</Fact>}
            <Fact label="assigned">{formatDate(hw.createdAt.slice(0, 10))}</Fact>
            <Fact label="due">
              {formatDate(hw.dueDate)}
              <span style={{ color: late && t.outstanding > 0 ? 'var(--overdue)' : 'var(--ink-faint)' }}> · {dueRelative(hw.dueDate, now)}</span>
            </Fact>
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
          </>
        }
      />

      <div className="p-5 sm:p-8">
        {hw.worksheetId && (
          <Link to={`/worksheets/library/${hw.worksheetId}`} className="panel row-hover mb-4 flex items-center gap-3 px-5 py-3">
            <span className="label">worksheet</span>
            <span className="lib-chip mono">{worksheetCode(hw.worksheetId)}</span>
            <span className="min-w-0 flex-1 truncate font-medium">{hw.worksheetName ?? 'Linked worksheet'}</span>
            <span className="text-xs" style={{ color: 'var(--ink-faint)' }}>
              Open in Worksheet Studio →
            </span>
          </Link>
        )}
        {hw.description && (
          <div className="panel mb-6 p-5">
            <p className="label mb-2">description</p>
            <p className="text-sm leading-relaxed whitespace-pre-wrap" style={{ color: 'var(--ink-soft)' }}>
              {hw.description}
            </p>
          </div>
        )}

        <div className="mb-6 flex gap-2" role="tablist" aria-label="Homework views">
          {(
            [
              ['submissions', 'Submissions'],
              ['marks', hw.questions?.length ? 'Marks and item analysis' : 'Item analysis'],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={tab === key}
              className="pick !inline-flex !w-auto !px-3 !py-1.5 text-sm"
              aria-pressed={tab === key}
              onClick={() => setParams(key === 'marks' ? { tab: 'marks' } : {}, { replace: true })}
            >
              {label}
            </button>
          ))}
        </div>

        {tab === 'marks' ? (
          <ItemAnalysis hw={hw} roster={[...rows.map((r) => r.student)].sort((a, b) => nameKey(a.fullName).localeCompare(nameKey(b.fullName)))} />
        ) : (
        <>
        {/* state counters, then how much is in */}
        <div className="mb-6 flex flex-wrap items-stretch gap-2">
          {(['assigned', 'overdue', 'collected'] as DisplayState[]).map((state) => (
            <div key={state} className="panel min-w-[6.5rem] px-3 py-2">
              <p className="label">{STATE_LABEL[state]}</p>
              <p
                className="mono mt-0.5 text-lg font-semibold"
                style={{
                  color:
                    counts[state] === 0
                      ? 'var(--ink-faint)'
                      : state === 'collected'
                        ? 'var(--collected)'
                        : state === 'overdue'
                          ? 'var(--overdue)'
                          : 'var(--assigned)',
                }}
              >
                {counts[state]}
              </p>
            </div>
          ))}
          <div className="panel min-w-[6.5rem] px-3 py-2">
            <p className="label">handed in</p>
            <p className="mono mt-0.5 text-lg font-semibold">
              {t.collected}/{t.total}
            </p>
          </div>
          <div className="panel min-w-[5rem] px-3 py-2">
            <p className="label">%</p>
            <p className="mono mt-0.5 text-lg font-semibold" style={{ color: t.total && t.collected === t.total ? 'var(--collected)' : undefined }}>
              {t.total ? `${Math.round((t.collected / t.total) * 100)}%` : '-'}
            </p>
          </div>
          <div className="panel flex min-w-[12rem] flex-1 flex-col justify-between px-3 py-2">
            <p className="label">completion</p>
            <div className="hw-bar mb-1.5" style={t.total ? undefined : { background: 'var(--panel-3)' }}>
              <div style={{ width: t.total ? `${(t.collected / t.total) * 100}%` : '0%' }} />
            </div>
          </div>
        </div>

        <div className="mb-3 flex flex-col items-start gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="label">students</h2>
          <div>
            <span className="label block">sort by</span>
            <Select
              className="mt-1.5"
              ariaLabel="Sort by"
              value={sort}
              onChange={(v) => setSort(v as Sort)}
              options={[
                { value: 'completion', label: 'Completion' },
                { value: 'name', label: 'Name' },
              ]}
            />
          </div>
        </div>

        {error && (
          <p className="mb-3 font-mono text-xs" style={{ color: 'var(--overdue)' }}>
            {error}
          </p>
        )}

        {rows.length === 0 ? (
          <div className="panel px-4 py-8 text-center">
            <p className="label">no students in this class</p>
          </div>
        ) : (
          <ul className="panel divide-y" style={{ borderColor: 'var(--line-soft)' }}>
            {rows.map(({ student, state }) => {
              const collectedStamp = hw.collectedAt[student.id]
              const busy = pending === student.id
              return (
                <li key={student.id} className="row-hover flex items-center gap-4 px-4 py-3">
                  <Avatar
                    studentId={student.id}
                    fullName={student.fullName}
                    hasPhoto={student.hasPhoto}
                    version={version}
                  />
                  <div className="min-w-0 flex-1">
                    <Link to={`/students/${student.id}`} className="block truncate font-medium hover:underline">
                      {displayName(student)}
                    </Link>
                    {/* Only say something the name hasn't already said. */}
                    {(state === 'collected' && collectedStamp) || student.preferredName ? (
                      <p className="mono mt-0.5 truncate text-[10px]" style={{ color: 'var(--ink-faint)' }}>
                        {state === 'collected' && collectedStamp
                          ? `collected ${formatStamp(collectedStamp)}`
                          : student.fullName}
                      </p>
                    ) : null}
                  </div>

                  <span className={`${STATE_CHIP[state]} shrink-0`}>
                    <span className="chip-dot" />
                    {STATE_LABEL[state]}
                  </span>

                  <button
                    type="button"
                    className={`btn shrink-0 ${state === 'collected' ? '' : 'btn-collect'}`}
                    onClick={() => toggle(student.id, state)}
                    disabled={busy}
                    aria-label={state === 'collected' ? `Mark ${student.fullName} not collected` : `Mark ${student.fullName} collected`}
                  >
                    {state === 'collected' ? <IconUndo /> : <IconCheck />}
                    <span className="hidden sm:inline">{busy ? '…' : state === 'collected' ? 'Undo' : 'Collect'}</span>
                  </button>
                </li>
              )
            })}
          </ul>
        )}
        </>
        )}
      </div>

      {editing && <HomeworkFormModal classId={hw.classId} homework={hw} onClose={() => setEditing(false)} />}
      {deleting && (
        <ConfirmModal
          title={`Delete "${hw.title}"?`}
          body="The homework and every collected mark on it are removed. The students themselves are untouched."
          confirmLabel="Delete homework"
          onConfirm={async () => {
            await api.deleteHomework(hw.id)
            await reload()
            navigate(cls ? `/classes/${cls.id}` : '/homework', { replace: true })
          }}
          onClose={() => setDeleting(false)}
        />
      )}
    </>
  )
}
