import { useEffect, useLayoutEffect, useMemo, useRef, useState, type RefObject } from 'react'
import { api } from '../lib/api'
import { useData } from '../lib/data-context'
import { ACTIVITY_TYPES, type ClassRoom, type TimetableEntry } from '../lib/types'
import { Fact, FactRow } from '../components/Facts'
import { Field, FieldGroup } from '../components/Field'
import { IconClose, IconTrash } from '../components/Icons'
import { PageHeader } from '../components/PageHeader'
import { Select } from '../components/Select'
import { Switch } from '../components/users/PermissionsEditor'

type Activity = (typeof ACTIVITY_TYPES)[number]
type Draft = Omit<TimetableEntry, 'id' | 'day' | 'start' | 'end'>

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']
const FIRST = 6 * 60
const LAST = 18 * 60
const STEP = 15
const TIMES = Array.from({ length: (LAST - FIRST) / STEP }, (_, i) => FIRST + i * STEP)

const COLOR: Record<Activity, string> = {
  Class: '#e4572e',
  Remedial: '#c2185b',
  Meeting: '#3a7bd5',
  Preparation: '#2e9e6a',
  Recess: '#d9a400',
  Lunch: '#e08a1e',
  CCA: '#8e5bd8',
  Other: '#7a7a7a',
}
/** Breaks that can be on duty. */
const HAS_DUTY: Activity[] = ['Recess', 'Lunch']

const hhmm = (m: number) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`
const key = (day: number, min: number) => `${day}:${min}`
const classLabel = (c: ClassRoom) => (c.subject.trim() ? `${c.name} · ${c.subject}` : c.name)

/** Slots split into runs of back-to-back 15-minute steps, per day. */
function runs(slots: { day: number; min: number }[]) {
  const sorted = [...slots].sort((a, b) => a.day - b.day || a.min - b.min)
  const out: { day: number; start: number; end: number }[] = []
  for (const s of sorted) {
    const last = out[out.length - 1]
    if (last && last.day === s.day && last.end === s.min) last.end += STEP
    else out.push({ day: s.day, start: s.min, end: s.min + STEP })
  }
  return out
}

/**
 * The weekly timetable: Monday to Friday in 15-minute slots. Click or drag
 * across slots and a side panel opens beside them, over the days you are not
 * working on, to set the activity.
 */
export function TimetablePage() {
  const { data, reload } = useData()
  const [entries, setEntries] = useState<TimetableEntry[]>(data.timetable)
  useEffect(() => setEntries(data.timetable), [data.timetable])
  const [selected, setSelected] = useState<Set<string>>(new Set())
  const [anchorDay, setAnchorDay] = useState(0)
  const [dragging, setDragging] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const drag = useRef<'add' | 'remove' | null>(null)
  const area = useRef<HTMLDivElement>(null)

  // Which entry fills each slot.
  const filled = useMemo(() => {
    const m = new Map<string, TimetableEntry>()
    for (const e of entries) for (let t = e.start; t < e.end; t += STEP) m.set(key(e.day, t), e)
    return m
  }, [entries])

  useEffect(() => {
    const up = () => {
      drag.current = null
      setDragging(false)
    }
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setSelected(new Set())
    window.addEventListener('pointerup', up)
    window.addEventListener('keydown', esc)
    return () => {
      window.removeEventListener('pointerup', up)
      window.removeEventListener('keydown', esc)
    }
  }, [])

  const paint = (k: string, mode: 'add' | 'remove') =>
    setSelected((s) => {
      const n = new Set(s)
      if (mode === 'add') n.add(k)
      else n.delete(k)
      return n
    })

  const selectedSlots = [...selected].map((k) => {
    const [day, min] = k.split(':').map(Number)
    return { day, min }
  })
  const touched = [...new Set(selectedSlots.map((s) => filled.get(key(s.day, s.min))).filter((e) => e !== undefined))]
  // Working on Monday to Wednesday, the panel covers Thursday and Friday; otherwise Monday and Tuesday.
  const side: 'left' | 'right' = anchorDay <= 2 ? 'right' : 'left'
  // The panel opens level with the earliest selected slot.
  const firstMin = selectedSlots.length ? Math.min(...selectedSlots.map((s) => s.min)) : FIRST

  async function save(next: TimetableEntry[]) {
    setEntries(next)
    setError(null)
    try {
      await api.saveTimetable(next)
      await reload()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save the timetable.')
      setEntries(data.timetable)
    }
  }

  /** Take the selected slots out of every entry, keeping what is left of each as its own block(s). */
  function without(sel: Set<string>): TimetableEntry[] {
    const out: TimetableEntry[] = []
    for (const e of entries) {
      const left: { day: number; min: number }[] = []
      for (let t = e.start; t < e.end; t += STEP) if (!sel.has(key(e.day, t))) left.push({ day: e.day, min: t })
      runs(left).forEach((r, i) => out.push({ ...e, id: i === 0 ? e.id : crypto.randomUUID(), start: r.start, end: r.end }))
    }
    return out
  }

  function apply(a: Draft) {
    const made = runs(selectedSlots).map((r) => ({ ...a, id: crypto.randomUUID(), day: r.day, start: r.start, end: r.end }))
    void save([...without(selected), ...made])
    setSelected(new Set())
  }

  function clearSlots() {
    void save(without(selected))
    setSelected(new Set())
  }

  const hours = (...types: Activity[]) => entries.filter((e) => types.includes(e.type)).reduce((n, e) => n + (e.end - e.start), 0) / 60
  const className = (id?: string) => {
    const c = data.classes.find((x) => x.id === id)
    return c ? classLabel(c) : undefined
  }
  const label = (e: TimetableEntry) => (e.type === 'Class' ? (className(e.classId) ?? 'Removed class') : e.name || (e.type === 'Other' ? e.otherType || 'Other' : e.type))
  const sub = (e: TimetableEntry) =>
    [e.type === 'Class' ? '' : e.type === 'Other' ? e.otherType || 'Other' : e.type, e.type === 'Remedial' ? className(e.classId) : '']
      .filter(Boolean)
      .join(' · ')

  return (
    <>
      <PageHeader
        title="Timetable"
        meta={
          <div className="space-y-2">
            <p style={{ color: 'var(--ink-soft)' }}>Your week in 15-minute slots. Click or drag across slots to set an activity.</p>
            <FactRow>
              <Fact label="classes">{hours('Class')} h</Fact>
              <Fact label="remedial">{hours('Remedial')} h</Fact>
              <Fact label="meetings">{hours('Meeting')} h</Fact>
              <Fact label="preparation">{hours('Preparation')} h</Fact>
              <Fact label="CCA">{hours('CCA')} h</Fact>
              <Fact label="duties">{entries.filter((e) => e.duty).length}</Fact>
            </FactRow>
          </div>
        }
      />
      <div className="space-y-4 p-5 sm:p-8">
        <div className="tt-bar">
          {ACTIVITY_TYPES.map((t) => (
            <span key={t} className="tt-key" style={{ ['--c' as string]: COLOR[t] }}>
              {t}
            </span>
          ))}
        </div>
        {error && <p className="font-mono text-xs" style={{ color: 'var(--overdue)' }}>{error}</p>}

        <div className="tt-area" ref={area}>
          <div className="tt-wrap panel">
            <table className="tt-grid">
              <thead>
                <tr>
                  <th className="tt-time" />
                  {DAYS.map((d) => (
                    <th key={d}>{d}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {/* A little air under the day names, so the first time label isn't tucked under them. */}
                <tr className="tt-gap" aria-hidden="true">
                  <th className="tt-time" />
                  {DAYS.map((d) => (
                    <td key={d} />
                  ))}
                </tr>
                {TIMES.map((min) => (
                  <tr key={min} data-min={min} className={min % 60 === 0 ? 'hour' : undefined}>
                    <th className="tt-time mono">{min % 30 === 0 ? hhmm(min) : ''}</th>
                    {DAYS.map((_, day) => {
                      const k = key(day, min)
                      const e = filled.get(k)
                      const first = e && e.start === min
                      const last = e && e.end === min + STEP
                      const on = selected.has(k)
                      return (
                        <td
                          key={day}
                          className={`tt-cell${e ? ' fill' : ''}${first ? ' first' : ''}${last ? ' last' : ''}${on ? ' on' : ''}`}
                          style={e ? { ['--c' as string]: COLOR[e.type] } : undefined}
                          title={e ? `${label(e)} · ${hhmm(e.start)}–${hhmm(e.end)}` : hhmm(min)}
                          onPointerDown={(ev) => {
                            ev.preventDefault()
                            if (!selected.size) setAnchorDay(day)
                            drag.current = on ? 'remove' : 'add'
                            setDragging(true)
                            paint(k, drag.current)
                          }}
                          onPointerEnter={() => drag.current && paint(k, drag.current)}
                        >
                          {first && (
                            <span className="tt-label">
                              <strong>
                                {e.duty && <span className="tt-duty">Duty</span>}
                                {label(e)}
                              </strong>
                              <span className="mono">
                                {hhmm(e.start)}–{hhmm(e.end)}
                                {sub(e) ? ` · ${sub(e)}` : ''}
                              </span>
                            </span>
                          )}
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {selected.size > 0 && !dragging && (
            <ActivityPanel
              key={touched[0]?.id ?? 'new'}
              side={side}
              area={area}
              firstMin={firstMin}
              classes={data.classes}
              slots={runs(selectedSlots)}
              existing={touched}
              onClose={() => setSelected(new Set())}
              onSave={apply}
              onClear={touched.length ? clearSlots : undefined}
            />
          )}
        </div>
      </div>
    </>
  )
}

function ActivityPanel({
  side,
  area,
  firstMin,
  classes,
  slots,
  existing,
  onClose,
  onSave,
  onClear,
}: {
  side: 'left' | 'right'
  area: RefObject<HTMLDivElement | null>
  firstMin: number
  classes: ClassRoom[]
  slots: { day: number; start: number; end: number }[]
  existing: TimetableEntry[]
  onClose: () => void
  onSave: (a: Draft) => void
  onClear?: () => void
}) {
  // Selecting over a block you already filled starts from what it was.
  const from = existing[0]
  const [type, setType] = useState<Activity>(from?.type ?? 'Class')
  const [otherType, setOtherType] = useState(from?.otherType ?? '')
  const [name, setName] = useState(from?.name ?? '')
  const [classId, setClassId] = useState(from?.classId ?? '')
  const [duty, setDuty] = useState(!!from?.duty)
  const panel = useRef<HTMLElement>(null)
  const [top, setTop] = useState<number | null>(null)

  // Sit level with the first selected slot, but never past the bottom of the grid,
  // then bring the whole panel into view (clear of the tab bar above).
  useLayoutEffect(() => {
    const box = area.current
    const el = panel.current
    if (!box || !el) return
    const row = box.querySelector<HTMLElement>(`tr[data-min="${firstMin}"]`)
    const want = row ? row.getBoundingClientRect().top - box.getBoundingClientRect().top : 0
    setTop(Math.max(0, Math.min(want - 8, box.clientHeight - el.offsetHeight)))
  }, [area, firstMin, type])
  useEffect(() => {
    if (top !== null) panel.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
  }, [top])

  // A class taught for more than one subject shows once per subject.
  const options = [...classes]
    .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }) || a.subject.localeCompare(b.subject))
    .map((c) => ({ value: c.id, label: classLabel(c) }))

  const pick = (t: Activity) => {
    setType(t)
    // Breaks name themselves, so one click is enough.
    if ((t === 'Recess' || t === 'Lunch') && (!name.trim() || name === 'Recess' || name === 'Lunch')) setName(t)
  }

  const ok = type === 'Class' ? !!classId : !!name.trim() && (type !== 'Other' || !!otherType.trim())
  const save = () =>
    onSave(
      type === 'Class'
        ? { type, classId }
        : {
            type,
            name: name.trim(),
            ...(type === 'Other' ? { otherType: otherType.trim() } : {}),
            ...(type === 'Remedial' && classId ? { classId } : {}),
            ...(HAS_DUTY.includes(type) && duty ? { duty: true } : {}),
          }
    )

  return (
    <aside ref={panel} className={`tt-panel ${side}`} style={{ top: top ?? 0, visibility: top === null ? 'hidden' : undefined }} aria-label="Activity">
      <div className="tt-panel-inner panel">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h2 className="text-lg font-semibold tracking-tight">{from ? 'Edit activity' : 'New activity'}</h2>
            <p className="mt-0.5 text-sm" style={{ color: 'var(--ink-soft)' }}>
              {slots.map((s) => `${DAYS[s.day].slice(0, 3)} ${hhmm(s.start)}–${hhmm(s.end)}`).join(' · ')}
            </p>
          </div>
          <button type="button" className="btn btn-ghost !px-2" aria-label="Close" onClick={onClose}>
            <IconClose />
          </button>
        </div>

        <FieldGroup label="Activity type" required>
          <div className="flex flex-wrap gap-1.5">
            {ACTIVITY_TYPES.map((t) => (
              <button key={t} type="button" className={`remark-cover tt-type${type === t ? ' on' : ''}`} style={{ ['--c' as string]: COLOR[t] }} onClick={() => pick(t)}>
                {t}
              </button>
            ))}
          </div>
        </FieldGroup>

        {type === 'Other' && (
          <Field label="Specify" required>
            <input className="field" value={otherType} onChange={(e) => setOtherType(e.target.value)} placeholder="e.g. Assembly, Training" />
          </Field>
        )}

        {type === 'Class' || type === 'Remedial' ? (
          <FieldGroup label="Class" required={type === 'Class'} hint={type === 'Remedial' ? 'optional' : undefined}>
            {options.length ? (
              <Select ariaLabel="Class" value={classId} onChange={setClassId} options={[{ value: '', label: type === 'Class' ? 'Pick a class…' : 'No class' }, ...options]} />
            ) : (
              <p className="text-sm" style={{ color: 'var(--ink-soft)' }}>
                No classes yet. Add them in Classes first.
              </p>
            )}
          </FieldGroup>
        ) : null}

        {type !== 'Class' && (
          <Field label="Activity name" required>
            <input
              className="field"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={
                type === 'Meeting' ? 'e.g. Level meeting' : type === 'CCA' ? 'e.g. Choir' : type === 'Remedial' ? 'e.g. Maths remedial' : type === 'Preparation' ? 'e.g. Marking' : 'e.g. Canteen duty'
              }
            />
          </Field>
        )}

        {HAS_DUTY.includes(type) && (
          <div className="tt-duty-row">
            <span className="label">Duty</span>
            <Switch on={duty} onChange={setDuty} label={`On duty during ${type.toLowerCase()}`} />
          </div>
        )}

        <div className="flex flex-wrap items-center gap-2 pt-1">
          <button type="button" className="btn btn-primary" disabled={!ok} onClick={save}>
            Save
          </button>
          <button type="button" className="btn btn-ghost" onClick={onClose}>
            Cancel
          </button>
          {onClear && (
            <button type="button" className="btn btn-delete ml-auto" onClick={onClear}>
              <IconTrash />
              Clear slots
            </button>
          )}
        </div>
      </div>
    </aside>
  )
}
