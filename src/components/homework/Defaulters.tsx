import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../../lib/api'
import { useData } from '../../lib/data-context'
import { displayName, nameKey } from '../../lib/format'
import { rosterOf } from '../../lib/roster'
import { displayState } from '../../lib/status'
import type { Homework, Student } from '../../lib/types'
import { useNow } from '../../lib/useNow'
import { IconCheck, IconCopy, IconNote } from '../Icons'

/** Repeat defaulters: this many overdue or late hand-ins, counted together. */
const REPEAT_AT = 3

function endOfDay(date: string) {
  const [y, m, d] = date.split('-').map(Number)
  return new Date(y, (m ?? 1) - 1, d ?? 1, 23, 59, 59, 999).getTime()
}
const daysOver = (hw: Homework, now: number) => Math.max(1, Math.ceil((now - endOfDay(hw.dueDate)) / 86_400_000))
const wasLate = (hw: Homework, sid: string) => hw.submissions[sid] === 'collected' && !!hw.collectedAt[sid] && Date.parse(hw.collectedAt[sid]) > endOfDay(hw.dueDate)

type Row = { student: Student; overdue: Homework[]; late: number }

/** Each student's outstanding homework out of a set, and how often they have been late before. */
function rowsFor(students: Student[], homework: Homework[], now: number): Row[] {
  return students
    .map((student) => {
      // As elsewhere, a student missing from a homework's map counts as assigned.
      return {
        student,
        overdue: homework.filter((h) => displayState(h, student.id, now) === 'overdue').sort((a, b) => a.dueDate.localeCompare(b.dueDate)),
        late: homework.filter((h) => wasLate(h, student.id)).length,
      }
    })
    .filter((r) => r.overdue.length)
    .sort((a, b) => b.overdue.length - a.overdue.length || nameKey(a.student.fullName).localeCompare(nameKey(b.student.fullName)))
}

const reminderText = (r: Row) => `Reminded to hand in: ${r.overdue.map((h) => h.title).join('; ')}.`

/**
 * The chase list: who still owes homework, what, and for how long. On a class
 * it covers that class's homework; on a student, every class they are in.
 * "Log reminder" writes a note on the student's profile, so the chasing is on record.
 */
export function Defaulters({ classId, student }: { classId?: string; student?: Student }) {
  const { data, reload } = useData()
  const now = useNow()
  const [logged, setLogged] = useState<Set<string>>(new Set())
  const [copied, setCopied] = useState(false)

  const rows = useMemo(() => {
    if (student) {
      const classIds = new Set(data.classes.filter((c) => rosterOf(c, [student]).length).map((c) => c.id))
      return rowsFor([student], data.homework.filter((h) => classIds.has(h.classId)), now)
    }
    const cls = data.classes.find((c) => c.id === classId)
    return rowsFor(rosterOf(cls, data.students), data.homework.filter((h) => h.classId === classId), now)
  }, [data, classId, student, now])

  const className = (id: string) => data.classes.find((c) => c.id === id)?.name ?? ''
  const items = rows.reduce((n, r) => n + r.overdue.length, 0)

  async function log(r: Row) {
    await api.addEntry(r.student.id, 'notes', reminderText(r))
    setLogged((s) => new Set(s).add(r.student.id))
    void reload()
  }

  async function copyAll() {
    const text = rows.map((r) => `${displayName(r.student)}: ${r.overdue.map((h) => h.title).join(', ')}`).join('\n')
    await navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <section className="panel">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b px-5 py-3 hairline">
        <div className="flex items-baseline gap-2.5">
          <h2 className="label">{student ? 'outstanding homework' : 'chase list'}</h2>
          <span className="mono text-xs" style={{ color: items ? 'var(--overdue)' : 'var(--ink-faint)' }}>
            {student ? `${items} overdue` : `${rows.length} ${rows.length === 1 ? 'student' : 'students'} · ${items} overdue`}
          </span>
        </div>
        {!student && rows.length > 0 && (
          <button type="button" className="btn btn-ghost !py-1 text-xs" onClick={copyAll}>
            <IconCopy />
            {copied ? 'Copied' : 'Copy list'}
          </button>
        )}
      </header>

      {rows.length === 0 ? (
        <p className="px-5 py-4 text-sm" style={{ color: 'var(--ink-faint)' }}>
          {student ? `${displayName(student)} has nothing overdue.` : 'Nothing overdue. Everyone is up to date.'}
        </p>
      ) : (
        <ul className="divide-line">
          {rows.map((r) => {
            const repeat = r.overdue.length + r.late >= REPEAT_AT
            return (
              <li key={r.student.id} className="flex flex-wrap items-start gap-x-4 gap-y-2 px-5 py-3">
                {!student && (
                  <div className="w-44 shrink-0">
                    <Link to={`/students/${r.student.id}/homework`} className="font-medium hover:underline">
                      {displayName(r.student)}
                    </Link>
                    <p className="mono mt-0.5 text-[10px]" style={{ color: 'var(--ink-faint)' }}>
                      {r.overdue.length} overdue{r.late ? ` · ${r.late} late before` : ''}
                    </p>
                  </div>
                )}
                <div className="flex min-w-0 flex-1 flex-wrap gap-1.5">
                  {r.overdue.map((h) => (
                    <Link key={h.id} to={`/homework/${h.id}`} className="defaulter-item">
                      {h.title}
                      {student && <span className="opacity-60"> · {className(h.classId)}</span>}
                      <span className="mono"> · {daysOver(h, now)}d</span>
                    </Link>
                  ))}
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  {repeat && <span className="lib-chip bad">repeat defaulter</span>}
                  {student && r.late > 0 && <span className="lib-chip">{r.late} late before</span>}
                  <button type="button" className="btn btn-ghost !py-1 text-xs" disabled={logged.has(r.student.id)} onClick={() => log(r)} title={reminderText(r)}>
                    {logged.has(r.student.id) ? <IconCheck /> : <IconNote />}
                    {logged.has(r.student.id) ? 'Logged' : 'Log reminder'}
                  </button>
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}
