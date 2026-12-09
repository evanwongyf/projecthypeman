import { useMemo, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { useData } from '../lib/data-context'
import { displayName, nameKey } from '../lib/format'
import { formatPoints, pointsTone, tallyFor, totalsByStudent } from '../lib/points'
import type { Behaviour, Student } from '../lib/types'
import { Avatar } from '../components/Avatar'
import { Empty } from '../components/Empty'
import { IconStar, IconWand } from '../components/Icons'
import { ClassHeader } from '../components/ClassTabs'
import { ActivateModal } from '../components/points/ActivateModal'
import { EffectPicker } from '../components/points/EffectPicker'
import { Select } from '../components/Select'
import { rosterOf } from '../lib/roster'
import { byIndex } from '../lib/index-no'

type Sort = 'index' | 'name' | 'points'

/** The class points board: tap a student to award, or award the whole class. */
export function PointsPage() {
  const { classId = '' } = useParams()
  const { data, loading, version } = useData()

  const [sort, setSort] = useState<Sort>('index')
  /** Students the picker is aimed at, empty means nothing in flight. */
  const [target, setTarget] = useState<Student[] | null>(null)
  const [picked, setPicked] = useState<Behaviour | null>(null)
  const [toast, setToast] = useState<string | null>(null)

  const cls = data.classes.find((c) => c.id === classId)
  // This class's board only: a student in a subject class has a separate board there.
  const totals = useMemo(() => totalsByStudent(data.awards.filter((a) => a.classId === classId)), [data.awards, classId])

  const roster = useMemo(
    () =>
      rosterOf(cls, data.students)
        .sort((a, b) =>
          sort === 'index'
            ? byIndex(a, b, (x, y) => nameKey(x.fullName).localeCompare(nameKey(y.fullName)))
            : sort === 'name'
            ? nameKey(a.fullName).localeCompare(nameKey(b.fullName))
            : (totals.get(b.id) ?? 0) - (totals.get(a.id) ?? 0) ||
              nameKey(a.fullName).localeCompare(nameKey(b.fullName))
        ),
    [data.students, classId, sort, totals]
  )

  if (loading) return <p className="label p-8">loading board…</p>
  if (!cls) return <Navigate to="/classes" replace />

  const award = (students: Student[]) => setTarget(students)

  function show(message: string) {
    setToast(message)
    window.setTimeout(() => setToast((t) => (t === message ? null : t)), 4000)
  }

  return (
    <>
      <ClassHeader
        cls={cls}
        actions={
        roster.length > 0 && (
          <button type="button" className="btn btn-primary" onClick={() => award(roster)}>
            <IconStar />
            Whole class
          </button>
        )
        }
      />

      {toast && (
        <div
          className="border-b px-5 py-3 font-mono text-xs sm:px-8"
          style={{ borderColor: 'var(--line)', background: 'var(--panel-2)', color: 'var(--ink-soft)' }}
          role="status"
        >
          Activated, {toast}
        </div>
      )}

      <div className="p-5 sm:p-8">
        <section className="min-w-0">
          {roster.length === 0 ? (
            <Empty
              title="no students yet"
              body="Add students to this class and they appear here."
              action={
                <Link to={`/classes/${cls.id}`} className="btn btn-primary">
                  Back to the class
                </Link>
              }
            />
          ) : (
            <>
              {/* Kept left, beside the hint, so it reads as part of the board
                  rather than as a heading for the ledger column next to it. */}
              <div className="mb-4 flex flex-wrap items-end justify-end gap-x-5 gap-y-3">
                <div className="text-right">
                  <span className="label block">sort by</span>
                  <Select
                    className="mt-1.5"
                    ariaLabel="Sort by"
                    value={sort}
                    onChange={(v) => setSort(v as Sort)}
                    options={[
                      { value: 'index', label: 'Index number' },
                      { value: 'name', label: 'Name' },
                      { value: 'points', label: 'Points' },
                    ]}
                  />
                </div>
              </div>

              <div className="panel overflow-x-auto">
                <table className="data-table w-full">
                  <thead>
                    <tr>
                      <th className="w-14">Index</th>
                      <th>Student</th>
                      <th className="w-28 !text-center">Earned</th>
                      <th className="w-28 !text-center">Lost</th>
                      <th className="w-28 !text-center">Total</th>
                      <th className="w-28 !text-center">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {roster.map((s) => {
                      const t = tallyFor(data.awards, s.id)
                      return (
                        <tr key={s.id}>
                          <td className="mono" style={{ color: 'var(--ink-faint)' }}>
                            {s.indexNo ?? '–'}
                          </td>
                          <td>
                            <Link to={`/students/${s.id}/points`} className="flex items-center gap-3 hover:underline">
                              <Avatar studentId={s.id} fullName={s.fullName} hasPhoto={s.hasPhoto} version={version} />
                              <span className="truncate font-medium">{displayName(s)}</span>
                            </Link>
                          </td>
                          <td className="mono text-center" style={{ color: 'var(--collected)' }}>
                            {formatPoints(t.positive)}
                          </td>
                          <td className="mono text-center" style={{ color: 'var(--overdue)' }}>
                            {formatPoints(t.negative)}
                          </td>
                          <td className="mono text-center text-base font-bold" style={{ color: pointsTone(t.total) }}>
                            {formatPoints(t.total)}
                          </td>
                          <td className="text-center">
                            <button type="button" className="pts-wand" onClick={() => award([s])} aria-label={`Award points to ${displayName(s)}`} title="Award points">
                              <IconWand className="h-[1.1rem] w-[1.1rem]" />
                            </button>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </section>

      </div>

      {/* Step one: pick the effect. */}
      {target && !picked && (
        <EffectPicker
          title={target.length === 1 ? displayName(target[0]) : `${target.length} students`}
          subtitle={target.length === 1 ? 'Choose an effect' : `${cls.name} · choose an effect`}
          onPick={setPicked}
          onClose={() => setTarget(null)}
        />
      )}

      {/* Step two: set the points and confirm. */}
      {target && picked && (
        <ActivateModal
          behaviour={picked}
          students={target}
          classId={classId}
          onDone={show}
          onClose={() => {
            setPicked(null)
            setTarget(null)
          }}
        />
      )}
    </>
  )
}
