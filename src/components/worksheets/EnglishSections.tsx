import { useMemo } from 'react'
import { Field } from '../Field'
import { IconPlus, IconTrash } from '../Icons'
import { Select } from '../Select'
import { stellarHasPictures, stellarModels, stellarSkills, type StellarSheet } from '../../lib/stellar'
import { tssChapters, type TssSection } from '../../lib/tss'

/**
 * One English worksheet section: where it is copied from (a TSS book section or a
 * STELLAR learning sheet), its type (the TSS chapter, or the STELLAR sheet's skill),
 * the exact section or sheet (or any of that type), and how many questions.
 */
export type EnPart = { label: string; source: 'tss' | 'stellar'; chapter: string; ref: string; count: number }

const sectionName = (i: number) => `Section ${String.fromCharCode(65 + i)}`
const qCount = (s: StellarSheet | undefined) => (s ? s.parts.reduce((n, p) => n + p.questions.length, 0) : 0)
const tssHasPictures = (s: TssSection) => s.blocks.some((b) => b.t === 'img')

/** A STELLAR sheet's name in a list: its code and title, year and book. */
const sheetLabel = (s: StellarSheet) => `${s.code ? `${s.code} · ` : ''}${s.title.slice(0, 54)} (${s.year}${s.stream ? ` ${s.stream}` : ''}${s.book ? ` ${s.book}` : ''}, ${qCount(s)} q)`

export function EnglishSections({ level, tss, stellar, drawings, parts, onChange }: { level: string; tss: TssSection[]; stellar: StellarSheet[]; drawings: boolean; parts: EnPart[]; onChange: (p: EnPart[]) => void }) {
  const tssTypes = useMemo(() => tssChapters(tss, level), [tss, level])
  const stTypes = useMemo(() => stellarSkills(stellar, level), [stellar, level])
  const update = (i: number, patch: Partial<EnPart>) => onChange(parts.map((p, j) => (j === i ? { ...p, ...patch } : p)))
  const tssOf = (chapter: string) => tss.filter((s) => s.level === level && s.chapter === chapter && s.questions.length)
  const stOf = (skill: string) => stellarModels(stellar, level, skill)

  /** A fresh section of a source: its first type, any model of it. */
  function fresh(source: EnPart['source'], label: string): EnPart {
    if (source === 'stellar') {
      const chapter = stTypes[0] ?? ''
      return { label, source, chapter, ref: '', count: qCount(stOf(chapter)[0]) || 5 }
    }
    const chapter = tssTypes[Math.min(parts.length, tssTypes.length - 1)] ?? ''
    return { label, source, chapter, ref: '', count: tssOf(chapter)[0]?.questions.length ?? 5 }
  }

  return (
    <section className="panel space-y-4 p-5">
      <div className="flex items-center justify-between gap-3">
        <h2 className="label">sections · {parts.length}</h2>
        <button type="button" className="btn" onClick={() => onChange([...parts, fresh(parts[parts.length - 1]?.source ?? 'tss', sectionName(parts.length))])} disabled={parts.length >= 8 || !tssTypes.length}>
          <IconPlus />
          Add section
        </button>
      </div>
      <p className="text-xs" style={{ color: 'var(--ink-faint)' }}>
        Each section copies one kind of section from the TSS {level} book (a cloze with its word box, an editing passage, a comprehension, a visual text…) or one STELLAR {level} learning sheet, with a new passage, new questions and its answer key. Pick the type, then a particular section or sheet, or let it choose one of that type.
        {drawings
          ? ' Drawings are on: diagrams (Venn, clines, mind maps, sequences, cycles) are drawn fresh, and pictures come from the STELLAR picture library or are drawn as new line art.'
          : ' Drawings are off: no pictures or diagrams. Sections that need one are skipped when choosing, and a picked one is rewritten in words; posters, notices and tables still print.'}
      </p>
      {!tss.length && <p className="label">loading the TSS books…</p>}
      {parts.map((p, i) => {
        const st = p.source === 'stellar'
        const types = st ? stTypes : tssTypes
        const chosenTss = st ? undefined : tss.find((s) => s.id === p.ref || s.questions.some((q) => q.uid === p.ref))
        const chosenSt = st ? stellar.find((s) => s.id === p.ref || s.parts.some((x) => x.questions.some((q) => q.uid === p.ref))) : undefined
        const pictured = chosenSt ? stellarHasPictures(chosenSt) : chosenTss ? tssHasPictures(chosenTss) : false
        const options = st
          ? stOf(p.chapter)
              .filter((s) => drawings || !stellarHasPictures(s) || s.id === chosenSt?.id)
              .map((s) => ({ value: s.id, label: `${stellarHasPictures(s) ? '🖼 ' : ''}${sheetLabel(s)}` }))
          : tssOf(p.chapter)
              .filter((s) => drawings || !tssHasPictures(s) || s.id === chosenTss?.id)
              .map((s) => ({ value: s.id, label: `${tssHasPictures(s) ? '🖼 ' : ''}${s.title.slice(0, 60)} (${s.questions.length} q)` }))
        return (
          <div key={i} className="rounded border p-4" style={{ borderColor: 'var(--line)', background: 'var(--panel-2)' }}>
            <div className="flex flex-wrap items-end gap-3">
              <Field label="Section name">
                <input className="field w-32" value={p.label} onChange={(e) => update(i, { label: e.target.value })} />
              </Field>
              <div>
                <p className="label mb-1.5">copy from</p>
                <div className="seg">
                  <button type="button" className={!st ? 'on' : ''} onClick={() => st && update(i, fresh('tss', p.label))}>
                    TSS
                  </button>
                  <button type="button" className={st ? 'on' : ''} onClick={() => !st && update(i, fresh('stellar', p.label))} disabled={!stTypes.length}>
                    STELLAR
                  </button>
                </div>
              </div>
              <Field label={st ? 'Sheet type' : 'Section type'}>
                <Select
                  ariaLabel={st ? 'Sheet type' : 'Section type'}
                  value={p.chapter}
                  onChange={(v) => update(i, { chapter: v, ref: '', count: (st ? qCount(stOf(v)[0]) : tssOf(v)[0]?.questions.length) || p.count })}
                  options={(types.includes(p.chapter) || !p.chapter ? types : [p.chapter, ...types]).map((c) => ({ value: c, label: c }))}
                />
              </Field>
              <Field label={st ? 'Sheet' : 'Section'}>
                <Select
                  ariaLabel={st ? 'STELLAR sheet' : 'TSS section'}
                  value={st ? (chosenSt?.id ?? '') : chosenTss && chosenTss.chapter === p.chapter ? chosenTss.id : ''}
                  onChange={(v) => update(i, { ref: v, count: (v ? (st ? qCount(stellar.find((s) => s.id === v)) : tss.find((s) => s.id === v)?.questions.length) : 0) || p.count })}
                  options={[{ value: '', label: `Any ${st ? 'sheet' : 'section'} of this type` }, ...options]}
                />
              </Field>
              <Field label="Questions">
                <input className="field mono w-20" type="number" min={1} max={40} value={p.count} onChange={(e) => update(i, { count: Math.max(1, Math.min(40, Number(e.target.value) || 1)) })} />
              </Field>
              <button type="button" className="btn btn-delete ml-auto !px-2" onClick={() => onChange(parts.filter((_, j) => j !== i))} disabled={parts.length <= 1} aria-label={`Remove ${p.label}`}>
                <IconTrash className="h-3.5 w-3.5" />
              </button>
            </div>
            {(chosenTss || chosenSt) && (
              <p className="mt-2 text-[11px] leading-snug" style={{ color: 'var(--ink-soft)' }}>
                ⚓ {chosenSt ? `STELLAR ${chosenSt.id} · ${chosenSt.title}` : `${chosenTss!.id} · ${chosenTss!.title}`}
                {chosenSt && p.ref !== chosenSt.id ? ` · based on question ${p.ref}` : ''}
                {chosenTss && p.ref !== chosenTss.id ? ` · based on question ${p.ref}` : ''}
                {pictured && !drawings ? ' · drawings are off, so its pictures are written out in words' : ''}
              </p>
            )}
          </div>
        )
      })}
    </section>
  )
}
