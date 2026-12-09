import { useMemo, useState } from 'react'
import { api } from '../lib/api'
import { useData } from '../lib/data-context'
import { displayName } from '../lib/format'
import { MAX_INDEX } from '../lib/index-no'
import type { Student } from '../lib/types'
import { Avatar } from './Avatar'

/** Where a student sits while arranging: a register number, or the tray of the unnumbered. */
type Spot = number | null

/**
 * The class register as 42 numbered slots. Drag a student onto a number (or tap
 * the student, then the number); dropping on a taken number swaps the two.
 * Dragging back to the tray clears the number. Nothing is saved until Save.
 */
export function IndexEditor({ classId, roster, onDone }: { classId: string; roster: Student[]; onDone: () => void }) {
  const { reload, version } = useData()
  const [spots, setSpots] = useState<Map<string, Spot>>(() => new Map(roster.map((s) => [s.id, s.indexNo ?? null])))
  const [picked, setPicked] = useState<string | null>(null)
  const [over, setOver] = useState<Spot | 'tray' | undefined>(undefined)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const byId = useMemo(() => new Map(roster.map((s) => [s.id, s])), [roster])
  const atSlot = useMemo(() => {
    const m = new Map<number, string>()
    for (const [id, n] of spots) if (n !== null) m.set(n, id)
    return m
  }, [spots])
  const tray = roster.filter((s) => spots.get(s.id) === null)
  const changed = roster.some((s) => (s.indexNo ?? null) !== spots.get(s.id))

  function place(id: string, to: Spot) {
    setSpots((prev) => {
      const next = new Map(prev)
      const from = prev.get(id) ?? null
      if (to !== null) {
        const occupant = [...prev].find(([sid, n]) => n === to && sid !== id)?.[0]
        // A taken number swaps: the occupant takes the mover's old place.
        if (occupant) next.set(occupant, from)
      }
      next.set(id, to)
      return next
    })
    setPicked(null)
    setOver(undefined)
  }

  function fillInOrder() {
    // Numbers the tray from the first free slots, keeping everyone already placed.
    setSpots((prev) => {
      const next = new Map(prev)
      const used = new Set([...prev.values()].filter((n): n is number => n !== null))
      let n = 1
      for (const s of tray) {
        while (used.has(n) && n <= MAX_INDEX) n++
        if (n > MAX_INDEX) break
        next.set(s.id, n)
        used.add(n)
      }
      return next
    })
  }

  async function save() {
    setBusy(true)
    setError(null)
    try {
      await api.setIndexNumbers(classId, Object.fromEntries(spots))
      await reload()
      onDone()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save the index numbers.')
      setBusy(false)
    }
  }

  const drop = (to: Spot) => (e: React.DragEvent) => {
    e.preventDefault()
    const id = e.dataTransfer.getData('text/plain')
    if (byId.has(id)) place(id, to)
  }
  const target = (to: Spot | 'tray') => ({
    onDragOver: (e: React.DragEvent) => {
      e.preventDefault()
      e.dataTransfer.dropEffect = 'move'
      if (over !== to) setOver(to)
    },
    onDragLeave: () => setOver((o) => (o === to ? undefined : o)),
    onDrop: drop(to === 'tray' ? null : to),
  })

  const chip = (s: Student) => (
    <span
      key={s.id}
      draggable
      onDragStart={(e) => {
        e.dataTransfer.setData('text/plain', s.id)
        e.dataTransfer.effectAllowed = 'move'
      }}
      onDragEnd={() => setOver(undefined)}
      onClick={(e) => {
        e.stopPropagation()
        setPicked((p) => (p === s.id ? null : s.id))
      }}
      className={`idx-chip${picked === s.id ? ' picked' : ''}`}
      title="Drag to a number, or tap then tap a number"
    >
      <Avatar studentId={s.id} fullName={s.fullName} hasPhoto={s.hasPhoto} version={version} size="sm" />
      <span className="truncate">{displayName(s)}</span>
    </span>
  )

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm" style={{ color: 'var(--ink-soft)' }}>
          Drag a student onto a number, or tap the student then the number. A taken number swaps the two. Drag back to the tray to clear.
        </p>
        <div className="flex gap-2">
          <button type="button" className="btn btn-ghost" onClick={onDone} disabled={busy}>
            Cancel
          </button>
          <button type="button" className="btn btn-primary" onClick={save} disabled={busy || !changed}>
            {busy ? 'Saving…' : 'Save numbers'}
          </button>
        </div>
      </div>

      <div
        className={`idx-tray panel${over === 'tray' ? ' over' : ''}`}
        {...target('tray')}
        onClick={() => picked && place(picked, null)}
      >
        <div className="mb-2 flex items-center justify-between gap-3">
          <p className="label">no number · {tray.length}</p>
          {tray.length > 0 && (
            <button type="button" className="btn btn-ghost !py-1 text-xs" onClick={(e) => (e.stopPropagation(), fillInOrder())}>
              Fill empty numbers in order
            </button>
          )}
        </div>
        <div className="flex min-h-11 flex-wrap gap-2">
          {tray.length ? tray.map(chip) : <p className="label self-center">everyone has a number</p>}
        </div>
      </div>

      <ol className="idx-grid">
        {Array.from({ length: MAX_INDEX }, (_, i) => i + 1).map((n) => {
          const sid = atSlot.get(n)
          const s = sid ? byId.get(sid) : undefined
          return (
            <li
              key={n}
              className={`idx-slot${s ? ' filled' : ''}${over === n ? ' over' : ''}${picked ? ' armed' : ''}`}
              {...target(n)}
              onClick={() => picked && place(picked, n)}
            >
              <span className="idx-n mono">{String(n).padStart(2, '0')}</span>
              {s ? chip(s) : <span className="idx-empty">empty</span>}
            </li>
          )
        })}
      </ol>

      {error && (
        <p className="font-mono text-xs" style={{ color: 'var(--overdue)' }}>
          {error}
        </p>
      )}
    </div>
  )
}
