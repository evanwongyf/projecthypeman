import { useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useData } from '../lib/data-context'
import { displayName, nameKey } from '../lib/format'
import { byIndex } from '../lib/index-no'
import { rosterOf } from '../lib/roster'
import type { Remark, Student } from '../lib/types'
import { Avatar } from '../components/Avatar'
import { ClassHeader } from '../components/ClassTabs'
import { IconCheck, IconCopy } from '../components/Icons'
import { StudentRemarks, markCooking, useRemarkStore } from '../components/remarks/StudentRemarks'
import { NotFound } from './NotFound'

/**
 * Report-book remarks for a class: pick a student, set the tone, what to cover
 * and what to say, and cook drafts. Drafts can be edited by hand or prompted
 * further; the one marked submitted is the remark for the report book.
 */
export function RemarksPage() {
  const { classId = '' } = useParams()
  const { data, loading, version } = useData()
  const cls = data.classes.find((c) => c.id === classId)
  const roster = useMemo(
    () => (cls ? rosterOf(cls, data.students).sort((a, b) => byIndex(a, b, (x, y) => nameKey(x.fullName).localeCompare(nameKey(y.fullName)))) : []),
    [cls, data.students]
  )

  const { store, setStore, error, setError, refresh } = useRemarkStore()
  const [picked, setPicked] = useState<string | null>(null)
  const [view, setView] = useState<'write' | 'book'>('write')

  const student = roster.find((s) => s.id === picked) ?? roster[0]

  if (loading && !cls) return <p className="label p-8">loading class…</p>
  if (!cls) return <NotFound />

  const remarksOf = (sid: string) => store?.remarks.filter((r) => r.studentId === sid) ?? []
  const submittedCount = roster.filter((s) => remarksOf(s.id).some((r) => r.status === 'submitted')).length

  return (
    <>
      <ClassHeader cls={cls} />
      <div className="space-y-5 p-5 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="seg">
            <button type="button" className={view === 'write' ? 'on' : ''} onClick={() => setView('write')}>
              Write
            </button>
            <button type="button" className={view === 'book' ? 'on' : ''} onClick={() => setView('book')}>
              Report book · {submittedCount}/{roster.length}
            </button>
          </div>
          {error && <p className="font-mono text-xs" style={{ color: 'var(--overdue)' }}>{error}</p>}
        </div>

        {roster.length === 0 ? (
          <p className="text-sm" style={{ color: 'var(--ink-soft)' }}>
            Add students to {cls.name} to write their remarks.
          </p>
        ) : !store ? (
          <p className="label">loading remarks…</p>
        ) : view === 'book' ? (
          <ReportBook roster={roster} remarksOf={remarksOf} onOpen={(id) => (setPicked(id), setView('write'))} />
        ) : (
          <div className="remarks-grid">
            <ul className="remarks-list panel">
              {roster.map((s) => {
                const mine = remarksOf(s.id)
                const done = mine.some((r) => r.status === 'submitted')
                const job = store.jobs[s.id]
                return (
                  <li key={s.id}>
                    <button type="button" className={s.id === student?.id ? 'on' : ''} onClick={() => setPicked(s.id)}>
                      <span className="idx-badge mono">{s.indexNo ? String(s.indexNo).padStart(2, '0') : '–'}</span>
                      <Avatar studentId={s.id} fullName={s.fullName} hasPhoto={s.hasPhoto} version={version} size="sm" />
                      <span className="min-w-0 flex-1 truncate text-left">{displayName(s)}</span>
                      {job?.status === 'running' ? (
                        <span className="remark-dot cooking" title="Cooking drafts" />
                      ) : done ? (
                        <span className="remark-done" title="Submitted">
                          <IconCheck className="h-3 w-3" />
                        </span>
                      ) : mine.length ? (
                        <span className="lib-chip" title="Drafts">
                          {mine.length}
                        </span>
                      ) : null}
                    </button>
                  </li>
                )
              })}
            </ul>
            {student && (
              <StudentRemarks key={student.id} student={student} store={store} refresh={refresh} setError={setError} onCooking={(refineId) => markCooking(setStore, student.id, refineId)} />
            )}
          </div>
        )}
      </div>
    </>
  )
}

/** Every student's submitted remark, in register order, ready to copy into the report book. */
function ReportBook({ roster, remarksOf, onOpen }: { roster: Student[]; remarksOf: (id: string) => Remark[]; onOpen: (id: string) => void }) {
  const [copied, setCopied] = useState(false)
  const rows = roster.map((s) => ({ s, r: remarksOf(s.id).find((x) => x.status === 'submitted') }))
  async function copyAll() {
    await navigator.clipboard.writeText(rows.filter((x) => x.r).map((x) => `${x.s.indexNo ? `${x.s.indexNo}. ` : ''}${x.s.fullName}\n${x.r!.text}`).join('\n\n'))
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }
  return (
    <div className="space-y-3">
      <button type="button" className="btn btn-ghost" onClick={copyAll} disabled={!rows.some((x) => x.r)}>
        <IconCopy />
        {copied ? 'Copied' : 'Copy all submitted'}
      </button>
      <table className="duty-table">
        <thead>
          <tr>
            <th style={{ width: '3rem' }}>No.</th>
            <th style={{ width: '14rem' }}>Student</th>
            <th>Remark</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(({ s, r }) => (
            <tr key={s.id}>
              <td className="mono">{s.indexNo ?? '–'}</td>
              <th>
                <button type="button" className="text-left underline-offset-2 hover:underline" onClick={() => onOpen(s.id)}>
                  {s.fullName}
                </button>
              </th>
              <td className="text-sm">{r ? r.text : <span style={{ color: 'var(--ink-faint)' }}>Not submitted yet</span>}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
