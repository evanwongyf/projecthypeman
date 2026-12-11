import { useEffect, useMemo, useState } from 'react'
import { NavLink, useParams } from 'react-router-dom'
import { api } from '../lib/api'
import { useData } from '../lib/data-context'
import { displayName, nameKey } from '../lib/format'
import { byIndex } from '../lib/index-no'
import { rosterOf } from '../lib/roster'
import { WEEKDAYS, type ClassRole, type ClassRoom, type Duty, type Student } from '../lib/types'
import { ClassHeader } from '../components/ClassTabs'
import { IconClose, IconPlus, IconPrint, IconTrash } from '../components/Icons'
import { Select } from '../components/Select'
import { NotFound } from './NotFound'

const DEFAULT_DUTIES = ['Floor sweeping', 'Whiteboard erasing', 'Rubbish disposal']
const DEFAULT_ROLES = ['Class Chairperson', 'Vice Chairperson']
const ROLE_IDEAS = [
  'Class Chairperson',
  'Vice Chairperson',
  'Treasurer',
  'Secretary',
  'English Representative',
  'Mathematics Representative',
  'Science Representative',
  'Mother Tongue Representative',
  'Environment Champion',
  'Health Ambassador',
  'IT Monitor',
  'Librarian',
]

const rid = () => crypto.randomUUID()
const emptyWeek = () => WEEKDAYS.map(() => [] as string[])

/** A class's duty roster and its leadership roles, as two sub-tabs. */
export function ResponsibilitiesPage() {
  const { classId = '', sub } = useParams()
  const { data, loading } = useData()
  const cls = data.classes.find((c) => c.id === classId)
  const roster = useMemo(
    () => (cls ? rosterOf(cls, data.students).sort((a, b) => byIndex(a, b, (x, y) => nameKey(x.fullName).localeCompare(nameKey(y.fullName)))) : []),
    [cls, data.students]
  )

  if (loading && !cls) return <p className="label p-8">loading class…</p>
  if (!cls) return <NotFound />
  const base = `/classes/${cls.id}/responsibilities`

  return (
    <>
      <ClassHeader cls={cls} />
      <div className="space-y-5 p-5 sm:p-8">
        <nav className="seg" aria-label="Responsibilities">
          <NavLink to={base} end className={({ isActive }) => (isActive ? 'on' : '')}>
            Duty roster
          </NavLink>
          <NavLink to={`${base}/roles`} className={({ isActive }) => (isActive ? 'on' : '')}>
            Leadership &amp; roles
          </NavLink>
        </nav>
        {sub === 'roles' ? <RolesTable key={cls.id} cls={cls} roster={roster} /> : <DutyRoster key={cls.id} cls={cls} roster={roster} />}
      </div>
    </>
  )
}

/** Saves a change straight away, keeping the screen ahead of the server. */
function useSaver<T>(initial: T, save: (next: T) => Promise<unknown>) {
  const { reload } = useData()
  const [value, setValue] = useState(initial)
  const [error, setError] = useState<string | null>(null)
  async function commit(next: T) {
    setValue(next)
    setError(null)
    try {
      await save(next)
      void reload()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save.')
    }
  }
  return { value, commit, error }
}

const studentOptions = (list: Student[], placeholder: string) => [{ value: '', label: placeholder }, ...list.map((s) => ({ value: s.id, label: displayName(s) }))]

/** Tasks down the side, Monday to Friday across, students in each cell. */
function DutyRoster({ cls, roster }: { cls: ClassRoom; roster: Student[] }) {
  const { value: duties, commit, error } = useSaver<Duty[]>(
    cls.duties ?? DEFAULT_DUTIES.map((name) => ({ id: rid(), name, days: emptyWeek() })),
    (next) => api.updateClass(cls.id, { duties: next })
  )
  const byId = useMemo(() => new Map(roster.map((s) => [s.id, s])), [roster])
  const onDuty = new Set(duties.flatMap((d) => d.days.flat()))
  const free = roster.filter((s) => !onDuty.has(s.id))

  const change = (id: string, fn: (d: Duty) => Duty) => commit(duties.map((d) => (d.id === id ? fn(d) : d)))
  const setDay = (d: Duty, i: number, ids: string[]) => change(d.id, (x) => ({ ...x, days: x.days.map((day, j) => (j === i ? ids : day)) }))

  function print() {
    const head = `<tr><th>Duty</th>${WEEKDAYS.map((w) => `<th>${w}</th>`).join('')}</tr>`
    const rows = duties
      .map((d) => `<tr><th>${esc(d.name || 'Untitled duty')}</th>${d.days.map((day) => `<td>${day.map((id) => esc(byId.get(id) ? displayName(byId.get(id)!) : '')).filter(Boolean).join('<br>')}</td>`).join('')}</tr>`)
      .join('')
    printSheet(`${cls.name} · Duty roster`, `<table>${head}${rows}</table>`)
  }

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm" style={{ color: 'var(--ink-soft)' }}>
          Add as many students to a day as the job needs. Changes save as you go.
        </p>
        <button type="button" className="btn btn-ghost" onClick={print}>
          <IconPrint />
          Print roster
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="duty-table">
          <thead>
            <tr>
              <th className="duty-name-col">Duty</th>
              {WEEKDAYS.map((w) => (
                <th key={w}>{w}</th>
              ))}
              <th aria-label="Actions" />
            </tr>
          </thead>
          <tbody>
            {duties.map((d) => (
              <tr key={d.id}>
                <th className="duty-name-col">
                  <TextCell value={d.name} placeholder="Name this duty" onSave={(name) => change(d.id, (x) => ({ ...x, name }))} />
                  {d.days[0].length > 0 && d.days.some((day) => day.join() !== d.days[0].join()) && (
                    <button type="button" className="duty-link" onClick={() => change(d.id, (x) => ({ ...x, days: x.days.map(() => [...x.days[0]]) }))}>
                      Same as Monday all week
                    </button>
                  )}
                </th>
                {d.days.map((day, i) => (
                  <td key={i}>
                    <div className="duty-cell">
                      {day.map((sid) => {
                        const s = byId.get(sid)
                        if (!s) return null
                        return (
                          <span key={sid} className="duty-chip">
                            {displayName(s)}
                            <button type="button" aria-label={`Take ${displayName(s)} off ${d.name} on ${WEEKDAYS[i]}`} onClick={() => setDay(d, i, day.filter((x) => x !== sid))}>
                              <IconClose className="h-2.5 w-2.5" />
                            </button>
                          </span>
                        )
                      })}
                      <Select
                        fit
                        className="duty-add"
                        value=""
                        ariaLabel={`Add a student to ${d.name} on ${WEEKDAYS[i]}`}
                        options={studentOptions(
                          roster.filter((s) => !day.includes(s.id)),
                          '+ Add'
                        )}
                        onChange={(sid) => sid && setDay(d, i, [...day, sid])}
                      />
                    </div>
                  </td>
                ))}
                <td className="duty-actions">
                  <button type="button" className="btn btn-delete !px-2" aria-label={`Delete ${d.name || 'this duty'}`} onClick={() => commit(duties.filter((x) => x.id !== d.id))}>
                    <IconTrash />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <button type="button" className="btn btn-ghost" onClick={() => commit([...duties, { id: rid(), name: '', days: emptyWeek() }])}>
        <IconPlus />
        Add duty
      </button>

      {roster.length > 0 && (
        <div className="panel space-y-2 px-4 py-3">
          <p className="label">no duty yet · {free.length}</p>
          {free.length ? (
            <div className="flex flex-wrap gap-1.5">
              {free.map((s) => (
                <span key={s.id} className="lib-chip">
                  {displayName(s)}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-sm" style={{ color: 'var(--ink-soft)' }}>
              Everyone in {cls.name} has a duty.
            </p>
          )}
        </div>
      )}
      {error && <p className="font-mono text-xs" style={{ color: 'var(--overdue)' }}>{error}</p>}
    </section>
  )
}

/** One role per row; the same role can repeat, and the student can be filled in later. */
function RolesTable({ cls, roster }: { cls: ClassRoom; roster: Student[] }) {
  const { value: roles, commit, error } = useSaver<ClassRole[]>(
    cls.roles ?? DEFAULT_ROLES.map((role) => ({ id: rid(), role })),
    (next) => api.updateClass(cls.id, { roles: next })
  )
  const byId = useMemo(() => new Map(roster.map((s) => [s.id, s])), [roster])
  const change = (id: string, patch: Partial<ClassRole>) =>
    commit(roles.map((r) => (r.id === id ? { ...r, ...patch, studentId: 'studentId' in patch ? patch.studentId || undefined : r.studentId } : r)))
  const open = roles.filter((r) => !r.studentId).length

  function print() {
    const rows = roles
      .map((r) => `<tr><th>${esc(r.role || 'Untitled role')}</th><td>${esc(r.studentId && byId.get(r.studentId) ? byId.get(r.studentId)!.fullName : '')}</td></tr>`)
      .join('')
    printSheet(`${cls.name} · Leadership & roles`, `<table><tr><th>Role</th><th>Student</th></tr>${rows}</table>`)
  }

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm" style={{ color: 'var(--ink-soft)' }}>
          {roles.length} {roles.length === 1 ? 'role' : 'roles'}
          {open > 0 && ` · ${open} still to fill`}
        </p>
        <button type="button" className="btn btn-ghost" onClick={print}>
          <IconPrint />
          Print roles
        </button>
      </div>

      <table className="duty-table roles-table">
        <thead>
          <tr>
            <th>Role</th>
            <th>Student</th>
            <th aria-label="Actions" />
          </tr>
        </thead>
        <tbody>
          {roles.map((r) => (
            <tr key={r.id}>
              <th>
                <TextCell value={r.role} placeholder="Name this role" onSave={(role) => change(r.id, { role })} />
              </th>
              <td>
                <Select
                  className={`w-full${r.studentId ? '' : ' role-empty'}`}
                  value={r.studentId && byId.has(r.studentId) ? r.studentId : ''}
                  ariaLabel={`Student for ${r.role || 'this role'}`}
                  options={studentOptions(roster, '— to be filled —')}
                  onChange={(studentId) => change(r.id, { studentId })}
                />
              </td>
              <td className="duty-actions">
                <button type="button" className="btn btn-delete !px-2" aria-label={`Delete ${r.role || 'this role'}`} onClick={() => commit(roles.filter((x) => x.id !== r.id))}>
                  <IconTrash />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="flex flex-wrap items-center gap-2">
        <button type="button" className="btn btn-ghost" onClick={() => commit([...roles, { id: rid(), role: '' }])}>
          <IconPlus />
          Add role
        </button>
        <span className="label ml-2">quick add</span>
        {ROLE_IDEAS.map((role) => (
          <button key={role} type="button" className="lib-chip row-hover" onClick={() => commit([...roles, { id: rid(), role }])}>
            + {role}
          </button>
        ))}
      </div>
      {error && <p className="font-mono text-xs" style={{ color: 'var(--overdue)' }}>{error}</p>}
    </section>
  )
}

/** An inline text box that saves when it loses focus or on Enter. */
function TextCell({ value, placeholder, onSave }: { value: string; placeholder: string; onSave: (v: string) => void }) {
  const [text, setText] = useState(value)
  useEffect(() => setText(value), [value])
  const done = () => text.trim() !== value && onSave(text.trim())
  return (
    <input
      className="duty-input"
      value={text}
      placeholder={placeholder}
      onChange={(e) => setText(e.target.value)}
      onBlur={done}
      onKeyDown={(e) => e.key === 'Enter' && (e.target as HTMLInputElement).blur()}
      autoFocus={!value}
    />
  )
}

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!)

/** A plain A4 sheet with the table, ready to print and pin up. */
function printSheet(title: string, body: string) {
  const w = window.open('', '_blank')
  if (!w) return
  w.document.write(`<!doctype html><html><head><title>${esc(title)}</title><style>
    @page { size: A4 landscape; margin: 14mm; }
    body { font-family: Arial, sans-serif; color: #111; }
    h1 { font-size: 20px; margin: 0 0 12px; }
    table { width: 100%; border-collapse: collapse; font-size: 14px; }
    th, td { border: 1.5px solid #111; padding: 8px 10px; text-align: left; vertical-align: top; }
    tr:first-child th { background: #eee; }
  </style></head><body><h1>${esc(title)}</h1>${body}<script>setTimeout(() => print(), 200)</script></body></html>`)
  w.document.close()
}
