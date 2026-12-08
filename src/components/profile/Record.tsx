import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useData } from '../../lib/data-context'
import { displayName, dueRelative, formatDate, formatStamp } from '../../lib/format'
import { formatPoints, pointsTone, recentAwards, tallyFor } from '../../lib/points'
import { STATE_CHIP, STATE_LABEL, STATE_WEIGHT, displayState } from '../../lib/status'
import type { Student } from '../../lib/types'
import { useNow } from '../../lib/useNow'
import { Select } from '../Select'
import { SeeAll } from './Journeys'

type Sort = 'due' | 'completion'

/** Every homework set for the student's class, with where they stand on it. */
export function useSubmissions(student: Student, sort: Sort = 'completion') {
  const { data } = useData()
  const now = useNow()
  return useMemo(() => {
    if (student.classId === null) return []
    return data.homework
      .filter((hw) => hw.classId === student.classId)
      .map((hw) => ({ hw, state: displayState(hw, student.id, now) }))
      .sort((a, b) =>
        sort === 'due'
          ? b.hw.dueDate.localeCompare(a.hw.dueDate)
          : STATE_WEIGHT[a.state] - STATE_WEIGHT[b.state] || b.hw.dueDate.localeCompare(a.hw.dueDate)
      )
  }, [student, data.homework, sort, now])
}

export function HomeworkSummary({ student, limit, seeAllTo }: { student: Student; limit?: number; seeAllTo?: string }) {
  const { data } = useData()
  const now = useNow()
  const [sort, setSort] = useState<Sort>('completion')
  const navigate = useNavigate()
  const submissions = useSubmissions(student, sort)
  const cls = student.classId ? data.classes.find((c) => c.id === student.classId) : undefined
  const collected = submissions.filter((s) => s.state === 'collected').length
  const overdue = submissions.filter((s) => s.state === 'overdue').length
  const pct = submissions.length ? Math.round((collected / submissions.length) * 100) : 0
  const list = limit ? submissions.slice(0, limit) : submissions

  return (
    <section className="panel">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b px-5 py-3 hairline">
        <div className="flex items-baseline gap-2.5">
          <h2 className="label">homework</h2>
          <span className="mono text-xs" style={{ color: 'var(--ink-faint)' }}>
            {collected}/{submissions.length}
          </span>
        </div>
        {!limit && submissions.length > 1 && (
          <Select
            fit
            ariaLabel="Sort by"
            value={sort}
            onChange={(v) => setSort(v as Sort)}
            options={[
              { value: 'completion', label: 'Sort: completion' },
              { value: 'due', label: 'Sort: due date' },
            ]}
          />
        )}
      </header>

      {submissions.length > 0 && (
        <div className="px-5 pt-3">
          <div className="meter" aria-label={`${pct}% handed in`}>
            <span style={{ width: `${pct}%`, background: 'var(--collected)' }} />
            <span style={{ width: `${submissions.length ? (overdue / submissions.length) * 100 : 0}%`, background: 'var(--overdue)' }} />
          </div>
          <p className="mono mt-1.5 text-[10px]" style={{ color: 'var(--ink-faint)' }}>
            {pct}% in · {overdue} overdue · {submissions.length - collected - overdue} open
          </p>
        </div>
      )}

      {student.classId === null ? (
        <p className="px-5 py-5 text-sm" style={{ color: 'var(--ink-faint)' }}>
          Homework belongs to a class. Assign {displayName(student)} to one to track submissions.
        </p>
      ) : submissions.length === 0 ? (
        <p className="px-5 py-5 text-sm" style={{ color: 'var(--ink-faint)' }}>
          No homework set for {cls?.name} yet.
        </p>
      ) : (
        <div className="mt-3 overflow-x-auto border-t hairline">
          <table className="data-table">
            <thead>
              <tr>
                <th>Homework</th>
                <th>Due</th>
                <th>Handed in</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {list.map(({ hw, state }) => (
                <tr key={hw.id} className="row-hover" onClick={() => navigate(`/homework/${hw.id}`)}>
                  <td>
                    <Link to={`/homework/${hw.id}`} className="font-medium" onClick={(e) => e.stopPropagation()}>
                      {hw.title}
                    </Link>
                  </td>
                  <td className="mono whitespace-nowrap">
                    {formatDate(hw.dueDate)} <span style={{ color: 'var(--ink-faint)' }}>· {dueRelative(hw.dueDate, now)}</span>
                  </td>
                  <td className="mono whitespace-nowrap">
                    {state === 'collected' && hw.collectedAt[student.id] ? formatStamp(hw.collectedAt[student.id]) : '-'}
                  </td>
                  <td>
                    <span className={STATE_CHIP[state]}>
                      <span className="chip-dot" />
                      {STATE_LABEL[state]}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {seeAllTo && limit && submissions.length > limit && <SeeAll to={seeAllTo} count={submissions.length} />}
    </section>
  )
}

export function PointsSummary({ student, limit, seeAllTo }: { student: Student; limit?: number; seeAllTo?: string }) {
  const { data } = useData()
  const points = useMemo(() => tallyFor(data.awards, student.id), [data.awards, student.id])
  const ledger = useMemo(() => recentAwards(data.awards, (a) => a.studentId === student.id, limit ?? 10_000), [data.awards, student.id, limit])
  const cls = student.classId ? data.classes.find((c) => c.id === student.classId) : undefined

  // The effects that come up most, good and bad: the pattern, not the ledger.
  const top = useMemo(() => {
    const by = new Map<string, { name: string; n: number; pts: number }>()
    for (const a of data.awards) {
      if (a.studentId !== student.id) continue
      const t = by.get(a.behaviourName) ?? { name: a.behaviourName, n: 0, pts: 0 }
      t.n += 1
      t.pts += a.points
      by.set(a.behaviourName, t)
    }
    return [...by.values()].sort((a, b) => b.n - a.n).slice(0, 3)
  }, [data.awards, student.id])

  const swing = points.positive - points.negative || 1

  return (
    <section className="panel">
      <header className="flex items-center justify-between gap-3 border-b px-5 py-3 hairline">
        <div className="flex items-baseline gap-2.5">
          <h2 className="label">points</h2>
          <span className="mono text-sm font-semibold" style={{ color: pointsTone(points.total) }}>
            {formatPoints(points.total)}
          </span>
        </div>
        {cls && (
          <Link to={`/classes/${cls.id}/points`} className="btn btn-ghost">
            Board
          </Link>
        )}
      </header>

      {points.entries === 0 ? (
        <p className="px-5 py-5 text-sm" style={{ color: 'var(--ink-faint)' }}>
          {cls ? 'No points awarded yet.' : 'Points belong to a class board.'}
        </p>
      ) : (
        <>
          <div className="px-5 pt-3">
            <div className="meter">
              <span style={{ width: `${(points.positive / swing) * 100}%`, background: 'var(--collected)' }} />
              <span style={{ width: `${(-points.negative / swing) * 100}%`, background: 'var(--overdue)' }} />
            </div>
            <p className="mono mt-1.5 text-[10px]" style={{ color: 'var(--ink-faint)' }}>
              {formatPoints(points.positive)} earned · {formatPoints(points.negative)} deducted · {points.entries} entries
            </p>
            {top.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {top.map((t) => (
                  <span key={t.name} className="chip" style={{ color: pointsTone(t.pts) }}>
                    {t.name} <span className="mono opacity-70">×{t.n}</span>
                  </span>
                ))}
              </div>
            )}
          </div>
          <div className="mt-3 overflow-x-auto border-t hairline">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Effect</th>
                  <th className="num">Points</th>
                </tr>
              </thead>
              <tbody>
                {ledger.map((a) => (
                  <tr key={a.id}>
                    <td className="mono w-40 whitespace-nowrap">{formatStamp(a.createdAt)}</td>
                    <td>{a.behaviourName}</td>
                    <td className="num mono font-semibold" style={{ color: pointsTone(a.points) }}>
                      {formatPoints(a.points)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
      {seeAllTo && limit && points.entries > limit && <SeeAll to={seeAllTo} count={points.entries} />}
    </section>
  )
}
