import { useMemo, useState } from 'react'
import { useData } from '../lib/data-context'
import { studentCode } from '../lib/codes'
import { displayName, nameKey } from '../lib/format'
import { Avatar } from './Avatar'
import { SearchField } from './SearchField'

/**
 * Pick one student out of every class: type a name, class or student code.
 * Once picked it shows the student with a Change button.
 */
export function StudentPicker({ value, onChange, autoFocus }: { value: string; onChange: (id: string) => void; autoFocus?: boolean }) {
  const { data, version } = useData()
  const [q, setQ] = useState('')
  const className = (id: string | null) => data.classes.find((c) => c.id === id)?.name ?? 'No class'
  const picked = data.students.find((s) => s.id === value)

  const results = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean)
    if (!words.length) return []
    return data.students
      .filter((s) => words.every((w) => `${s.fullName} ${s.preferredName ?? ''} ${className(s.classId)} ${studentCode(s.id)}`.toLowerCase().includes(w)))
      .sort((a, b) => nameKey(a.fullName).localeCompare(nameKey(b.fullName)))
      .slice(0, 8)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q, data.students, data.classes])

  if (picked)
    return (
      <div className="field flex items-center gap-2.5 !py-1.5">
        <Avatar studentId={picked.id} fullName={picked.fullName} hasPhoto={picked.hasPhoto} version={version} size="sm" />
        <span className="min-w-0 flex-1 truncate">
          <span className="font-medium">{displayName(picked)}</span>
          <span className="text-xs" style={{ color: 'var(--ink-faint)' }}>
            {' '}
            · {className(picked.classId)} · <span className="mono">{studentCode(picked.id)}</span>
          </span>
        </span>
        <button type="button" className="text-xs underline" onClick={() => onChange('')}>
          Change
        </button>
      </div>
    )

  return (
    <div className="relative">
      <SearchField className="field" value={q} onChange={setQ} placeholder="Search a student by name, class or code…" aria-label="Student" autoFocus={autoFocus} />
      {results.length > 0 && (
        <ul className="member-results panel">
          {results.map((s) => (
            <li key={s.id}>
              <button
                type="button"
                onClick={() => {
                  onChange(s.id)
                  setQ('')
                }}
              >
                <Avatar studentId={s.id} fullName={s.fullName} hasPhoto={s.hasPhoto} version={version} size="sm" />
                <span className="min-w-0 flex-1 truncate text-left">{displayName(s)}</span>
                <span className="lib-chip">{className(s.classId)}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
      {q.trim() && results.length === 0 && (
        <p className="mt-1 text-xs" style={{ color: 'var(--ink-faint)' }}>
          No student matches.
        </p>
      )}
    </div>
  )
}
