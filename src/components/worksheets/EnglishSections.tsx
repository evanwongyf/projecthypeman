import { useMemo } from 'react'
import { Field } from '../Field'
import { IconPlus, IconTrash } from '../Icons'
import { Select } from '../Select'
import { tssChapters, type TssSection } from '../../lib/tss'

/** One English worksheet section: a book chapter, the TSS section it is modelled on (or any), and how many questions. */
export type EnPart = { label: string; chapter: string; ref: string; count: number }

const sectionName = (i: number) => `Section ${String.fromCharCode(65 + i)}`

/** The sections of an English worksheet. Each is written as one piece (passage and questions) from a TSS model. */
export function EnglishSections({ level, tss, parts, onChange }: { level: string; tss: TssSection[]; parts: EnPart[]; onChange: (p: EnPart[]) => void }) {
  const chapters = useMemo(() => tssChapters(tss, level), [tss, level])
  const update = (i: number, patch: Partial<EnPart>) => onChange(parts.map((p, j) => (j === i ? { ...p, ...patch } : p)))
  const modelsOf = (chapter: string) => tss.filter((s) => s.level === level && s.chapter === chapter && s.questions.length)

  return (
    <section className="panel space-y-4 p-5">
      <div className="flex items-center justify-between gap-3">
        <h2 className="label">sections · {parts.length}</h2>
        <button
          type="button"
          className="btn"
          onClick={() => {
            const chapter = chapters[Math.min(parts.length, chapters.length - 1)] ?? ''
            onChange([...parts, { label: sectionName(parts.length), chapter, ref: '', count: modelsOf(chapter)[0]?.questions.length ?? 5 }])
          }}
          disabled={parts.length >= 8 || !chapters.length}
        >
          <IconPlus />
          Add section
        </button>
      </div>
      <p className="text-xs" style={{ color: 'var(--ink-faint)' }}>
        Each section copies the format of a section in the TSS {level} book (a cloze passage with its word box, an editing passage, a comprehension with its questions, a visual text…) with a new passage and new questions, and its answer key.
      </p>
      {!tss.length && <p className="label">loading the TSS books…</p>}
      {parts.map((p, i) => {
        const models = modelsOf(p.chapter)
        const chosen = tss.find((s) => s.id === p.ref || s.questions.some((q) => q.uid === p.ref))
        return (
          <div key={i} className="rounded border p-4" style={{ borderColor: 'var(--line)', background: 'var(--panel-2)' }}>
            <div className="flex flex-wrap items-end gap-3">
              <Field label="Section name">
                <input className="field w-36" value={p.label} onChange={(e) => update(i, { label: e.target.value })} />
              </Field>
              <Field label="Chapter">
                <Select
                  ariaLabel="Chapter"
                  value={p.chapter}
                  onChange={(v) => update(i, { chapter: v, ref: '', count: modelsOf(v)[0]?.questions.length ?? p.count })}
                  options={chapters.map((c) => ({ value: c, label: c }))}
                />
              </Field>
              <Field label="Model it on">
                <Select
                  ariaLabel="Model section"
                  value={chosen && chosen.chapter === p.chapter ? chosen.id : ''}
                  onChange={(v) => update(i, { ref: v, count: tss.find((s) => s.id === v)?.questions.length ?? p.count })}
                  options={[{ value: '', label: 'Any section of this chapter' }, ...models.map((s) => ({ value: s.id, label: `${s.title.slice(0, 60)} (${s.questions.length} q)` }))]}
                />
              </Field>
              <Field label="Questions">
                <input className="field mono w-20" type="number" min={1} max={40} value={p.count} onChange={(e) => update(i, { count: Math.max(1, Math.min(40, Number(e.target.value) || 1)) })} />
              </Field>
              <button type="button" className="btn btn-delete ml-auto !px-2" onClick={() => onChange(parts.filter((_, j) => j !== i))} disabled={parts.length <= 1} aria-label={`Remove ${p.label}`}>
                <IconTrash className="h-3.5 w-3.5" />
              </button>
            </div>
            {chosen && (
              <p className="mt-2 text-[11px] leading-snug" style={{ color: 'var(--ink-soft)' }}>
                ⚓ {chosen.id} · {chosen.title}
                {p.ref !== chosen.id ? ` · based on question ${p.ref}` : ''}
              </p>
            )}
          </div>
        )
      })}
    </section>
  )
}
