import { useEffect, useMemo, useState } from 'react'
import { asArranged, marksOf, type Arrangement, type Worksheet } from '../../lib/worksheet'

type Ref = [number, number]
type Spot = { part: number; index: number }

/** A question's first words, without markup, to tell it apart in the list. */
const gist = (text: string) =>
  text
    .replace(/<[^>]+>/g, ' ')
    .replace(/[$\\{}*_]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 90)

/**
 * The worksheet's questions, to drag to a new place (in their section or
 * another one) or remove. Nothing is saved until Save: every change shows in
 * the preview straight away through `onPreview`, and the answer key follows,
 * because it is printed from the same questions. Sections that share a passage
 * stay as they are.
 */
export function ArrangeQuestions({
  ws,
  disabled,
  onPreview,
  onSave,
}: {
  ws: Worksheet
  disabled?: boolean
  onPreview: (plan: Arrangement | null) => void
  onSave: (plan: Arrangement) => Promise<boolean>
}) {
  const start = useMemo(() => asArranged(ws), [ws])
  const [plan, setPlan] = useState<Arrangement>(start)
  const [drag, setDrag] = useState<Spot | null>(null)
  const [over, setOver] = useState<Spot | null>(null)
  const [saving, setSaving] = useState(false)
  // Each save of the project brings a fresh copy of the same worksheet: start
  // again only when its questions really changed (saved here, or by the copilot).
  const sig = useMemo(() => JSON.stringify(ws.parts), [ws])
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => setPlan(start), [sig])

  const dirty = JSON.stringify(plan) !== JSON.stringify(start)
  useEffect(() => onPreview(dirty ? plan : null), [plan, dirty, onPreview])

  const locked = (s: number) => !!ws.parts[s].stimulus?.length
  const editable = ws.parts.map((_, s) => s).filter((s) => !locked(s))
  const question = ([s, q]: Ref) => ws.parts[s].questions[q]

  // Everything that is left, counted the way the printout counts it.
  const kept = plan.flatMap((list, s) => (locked(s) ? ws.parts[s].questions.map((_, q) => [s, q] as Ref) : list))
  const totalMarks = kept.reduce((m, r) => m + marksOf(question(r)), 0)
  const removed = start.flat().filter(([s, q]) => !locked(s) && !kept.some(([a, b]) => a === s && b === q))

  /** Moves the question at `from` to stand before `to` (or at the end of `to.part` when index is its length). */
  function move(from: Spot, to: Spot) {
    setPlan((p) => {
      const next = p.map((l) => [...l])
      const [ref] = next[from.part].splice(from.index, 1)
      let index = to.index
      if (from.part === to.part && from.index < index) index--
      next[to.part].splice(index, 0, ref)
      return next
    })
  }

  /** One step up or down, crossing into the next section at either end. */
  function step(at: Spot, dir: -1 | 1) {
    const list = plan[at.part]
    if (dir === -1 && at.index > 0) return move(at, { part: at.part, index: at.index - 1 })
    if (dir === 1 && at.index < list.length - 1) return move(at, { part: at.part, index: at.index + 2 })
    const k = editable.indexOf(at.part) + dir
    if (k < 0 || k >= editable.length) return
    const part = editable[k]
    move(at, { part, index: dir === -1 ? plan[part].length : 0 })
  }

  const remove = (at: Spot) => setPlan((p) => p.map((l, s) => (s === at.part ? l.filter((_, i) => i !== at.index) : l)))
  const putBack = (ref: Ref) => setPlan((p) => p.map((l, s) => (s === ref[0] ? [...l, ref] : l)))

  const first = editable[0]
  const last = editable[editable.length - 1]
  let n = 0

  return (
    <div className="space-y-3">
      <p className="text-xs" style={{ color: 'var(--ink-faint)' }}>
        Drag a question to a new place, or use the arrows. Numbers, marks and the answer key follow.{' '}
        <span className="mono" style={{ color: 'var(--ink)' }}>
          {kept.length} questions · {Math.round(totalMarks * 100) / 100} marks
        </span>
      </p>
      {ws.parts.map((part, s) => {
        if (locked(s)) {
          const from = n + 1
          n += part.questions.length
          return (
            <div key={s} className="text-xs" style={{ color: 'var(--ink-faint)' }}>
              <p className="label">{part.label}</p>
              Q{from}–{n} stay with their passage.
            </div>
          )
        }
        const list = plan[s]
        return (
          <div
            key={s}
            className={`arr-sec ${drag && over?.part === s && over.index === list.length ? 'drop' : ''}`}
            onDragOver={(e) => {
              if (!drag) return
              e.preventDefault()
              if (e.target === e.currentTarget) setOver({ part: s, index: list.length })
            }}
            onDrop={(e) => {
              e.preventDefault()
              if (drag && over) move(drag, over)
              setDrag(null)
              setOver(null)
            }}
          >
            <p className="label mb-1">
              {part.label}
              {part.title ? ` · ${part.title}` : ''}
            </p>
            {!list.length && (
              <p className="px-1 py-2 text-xs" style={{ color: 'var(--ink-faint)' }}>
                Empty: this section is left out. Drop a question here to keep it.
              </p>
            )}
            {list.map((ref, i) => {
              const q = question(ref)
              const num = ++n
              const at = { part: s, index: i }
              return (
                <div
                  key={`${ref[0]}:${ref[1]}`}
                  className={`arr-q ${drag?.part === s && drag.index === i ? 'dragging' : ''} ${drag && over?.part === s && over.index === i ? 'over' : ''}`}
                  draggable={!disabled}
                  onDragStart={(e) => {
                    e.dataTransfer.effectAllowed = 'move'
                    e.dataTransfer.setData('text/plain', `${s}:${i}`)
                    setDrag(at)
                  }}
                  onDragEnd={() => {
                    setDrag(null)
                    setOver(null)
                  }}
                  onDragOver={(e) => {
                    if (!drag) return
                    e.preventDefault()
                    e.stopPropagation()
                    const r = e.currentTarget.getBoundingClientRect()
                    // Below the middle of a row drops after it.
                    setOver({ part: s, index: e.clientY > r.top + r.height / 2 ? i + 1 : i })
                  }}
                >
                  <span className="n">Q{num}</span>
                  <span className="t" title={gist(q.text)}>
                    {gist(q.text) || '(diagram)'}
                    <small>
                      {q.concept ? `${q.concept} · ` : ''}
                      {marksOf(q)} {marksOf(q) === 1 ? 'mark' : 'marks'}
                    </small>
                  </span>
                  <span className="act">
                    <button type="button" aria-label={`Move Q${num} up`} disabled={disabled || (s === first && i === 0)} onClick={() => step(at, -1)}>
                      ↑
                    </button>
                    <button type="button" aria-label={`Move Q${num} down`} disabled={disabled || (s === last && i === list.length - 1)} onClick={() => step(at, 1)}>
                      ↓
                    </button>
                    <button type="button" aria-label={`Remove Q${num}`} disabled={disabled || kept.length <= 1} onClick={() => remove(at)}>
                      ✕
                    </button>
                  </span>
                </div>
              )
            })}
          </div>
        )
      })}
      {!!removed.length && (
        <div>
          <p className="label mb-1">removed</p>
          {removed.map((ref) => (
            <div key={`${ref[0]}:${ref[1]}`} className="flex items-center justify-between gap-2 py-0.5 text-xs">
              <span className="truncate" style={{ color: 'var(--ink-faint)' }}>
                {gist(question(ref).text) || '(diagram)'}
              </span>
              <button type="button" className="btn btn-ghost !px-2 !py-0.5 text-xs" onClick={() => putBack(ref)}>
                Put back
              </button>
            </div>
          ))}
        </div>
      )}
      {dirty && (
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            className="btn btn-primary justify-center"
            disabled={disabled || saving}
            onClick={async () => {
              setSaving(true)
              await onSave(plan)
              setSaving(false)
            }}
          >
            {saving ? 'Saving…' : 'Save order'}
          </button>
          <button type="button" className="btn justify-center" disabled={saving} onClick={() => setPlan(start)}>
            Discard
          </button>
        </div>
      )}
    </div>
  )
}
