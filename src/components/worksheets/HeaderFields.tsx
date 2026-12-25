import { useEffect, useState } from 'react'
import { EXTRA_FIELDS, EXTRA_FIELD_MAX, type HeaderFields } from '../../lib/worksheet'

const BUILT_IN = [
  ['name', 'Name'],
  ['class', 'Class'],
  ['date', 'Date'],
  ['score', 'Score'],
] as const

/**
 * The blanks a worksheet's header prints: name, class, date and score each on
 * or off, and up to three of the teacher's own, e.g. Register No. Typed
 * blanks are passed on when the box is left, so a project saves once per edit.
 */
export function HeaderFieldsPicker({ value, marks, onChange }: { value?: HeaderFields; marks: boolean; onChange: (next: HeaderFields) => void }) {
  const fields = value ?? {}
  const [extra, setExtra] = useState<string[]>(fields.extra ?? [])
  const saved = (fields.extra ?? []).join('\n')
  useEffect(() => setExtra(saved ? saved.split('\n') : []), [saved])

  const commit = (list: string[]) => {
    const clean = list.map((x) => x.trim()).filter(Boolean)
    if (clean.join('\n') !== saved) onChange({ ...fields, extra: clean })
  }

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-1.5">
        {BUILT_IN.map(([key, label]) => {
          const on = fields[key] !== false
          const disabled = key === 'score' && !marks
          return (
            <button
              key={key}
              type="button"
              className={`chip-toggle ${on && !disabled ? 'on' : ''}`}
              aria-pressed={on && !disabled}
              disabled={disabled}
              title={disabled ? 'The score box is printed only with marks on.' : undefined}
              onClick={() => onChange({ ...fields, [key]: !on })}
            >
              {label}
            </button>
          )
        })}
      </div>
      {extra.map((x, i) => (
        <div key={i} className="flex gap-1.5">
          <input
            className="field flex-1 !py-1.5 text-sm"
            value={x}
            maxLength={EXTRA_FIELD_MAX}
            placeholder="e.g. Register No."
            aria-label={`Extra header blank ${i + 1}`}
            onChange={(e) => setExtra(extra.map((y, j) => (j === i ? e.target.value : y)))}
            onBlur={() => commit(extra)}
            onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), commit(extra))}
          />
          <button
            type="button"
            className="btn btn-ghost !px-2 !py-1 text-xs"
            aria-label={`Remove ${x || 'this blank'}`}
            onClick={() => {
              const next = extra.filter((_, j) => j !== i)
              setExtra(next)
              commit(next)
            }}
          >
            ✕
          </button>
        </div>
      ))}
      {extra.length < EXTRA_FIELDS && (
        <button type="button" className="btn btn-ghost !py-1 text-xs" onClick={() => setExtra([...extra, ''])}>
          + Add a blank
        </button>
      )}
    </div>
  )
}
