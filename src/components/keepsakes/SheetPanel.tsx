import type { ReactNode } from 'react'
import { FONT_IDS, RULE_IDS, TEXTURE_IDS, type Sheet } from '../../lib/keepsakes/model'
import { FONTS, INKS, PAPERS, RULES, TEXTURES, TEXTURE_CSS, isDark } from '../../lib/keepsakes/stationery'

export function Swatches({ list, value, onPick, label }: { list: { label: string; hex: string }[]; value?: string; onPick: (hex: string) => void; label: string }) {
  const custom = !!value && !list.some((c) => c.hex === value)
  return (
    <div className="flex flex-wrap items-center gap-2" role="group" aria-label={label} data-no-draft>
      {list.map((c) => (
        <button key={c.hex} type="button" className="tw-swatch" style={{ background: c.hex }} aria-pressed={value === c.hex} aria-label={c.label} title={c.label} onClick={() => onPick(c.hex)} />
      ))}
      <span className="tw-swatch" aria-pressed={custom} title="Any colour" style={{ background: custom ? value : 'conic-gradient(#e55, #dc5, #5b6, #5ad, #86d, #e55)' }}>
        <input type="color" aria-label={`${label}: any colour`} value={value ?? '#888888'} onChange={(e) => onPick(e.target.value)} />
      </span>
    </div>
  )
}

export function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-b px-4 py-4 hairline last:border-b-0">
      <h3 className="label mb-3">{title}</h3>
      <div className="grid gap-3">{children}</div>
    </section>
  )
}

function Slide({ label, value, min = 0, max = 100, step = 1, show, onChange }: { label: string; value: number; min?: number; max?: number; step?: number; show?: string; onChange: (n: number) => void }) {
  return (
    <label className="block text-xs">
      <span className="mb-1 flex justify-between" style={{ color: 'var(--ink-soft)' }}>
        {label}
        <span className="mono">{show ?? value}</span>
      </span>
      <input type="range" className="ks-range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} />
    </label>
  )
}

function Check({ label, value, onChange }: { label: string; value: boolean; onChange: (on: boolean) => void }) {
  return (
    <label className="flex cursor-pointer items-center gap-2 text-sm">
      <input type="checkbox" checked={value} style={{ accentColor: 'var(--accent)' }} onChange={(e) => onChange(e.target.checked)} />
      {label}
    </label>
  )
}

/** Type, paper and ink. */
export function SheetPanel({ sheet, onChange }: { sheet: Sheet; onChange: (s: Sheet) => void }) {
  const set = (patch: Partial<Sheet>) => onChange({ ...sheet, ...patch })
  return (
    <div className="panel" data-no-draft>
      <Block title="Typeface">
        <div className="grid grid-cols-2 gap-1.5">
          {FONT_IDS.map((f) => (
            <button key={f} type="button" className="pick !p-2" aria-pressed={sheet.font === f} onClick={() => set({ font: f })}>
              <span className="block truncate" style={{ fontFamily: FONTS[f].family, fontSize: FONTS[f].hand ? 15 : 14, lineHeight: '22px', height: 22 }}>
                {FONTS[f].label}
              </span>
              <span className="block truncate text-[11px]" style={{ color: 'var(--ink-faint)' }}>
                {FONTS[f].note}
              </span>
            </button>
          ))}
        </div>
        <Slide label="Size" min={12} max={34} value={sheet.size} show={`${Math.round(sheet.size * 0.75)} pt`} onChange={(size) => set({ size })} />
        <Slide label="Line spacing" min={1.2} max={3} step={0.1} value={sheet.leading} show={sheet.leading.toFixed(1)} onChange={(leading) => set({ leading })} />
      </Block>
      <Block title="Indents">
        <Slide label="Tab stop" min={2} max={10} value={sheet.tab} show={`${sheet.tab} letters`} onChange={(tab) => set({ tab })} />
        <Check label="Indent every paragraph" value={sheet.autoIndent} onChange={(autoIndent) => set({ autoIndent })} />
      </Block>
      <Block title="Paper">
        <Swatches
          label="Paper colour"
          list={PAPERS}
          value={sheet.paper}
          onPick={(paper) => {
            // Dark paper needs light ink, and the other way round.
            const flip = isDark(paper) !== isDark(sheet.paper) && isDark(paper) === isDark(sheet.ink)
            set({ paper, ...(flip ? { ink: isDark(paper) ? '#f1ede2' : '#1d1a1c' } : {}) })
          }}
        />
        <div className="grid grid-cols-4 gap-1.5">
          {TEXTURE_IDS.map((t) => (
            <button key={t} type="button" className="pick !p-1 text-center" aria-pressed={sheet.texture === t} onClick={() => set({ texture: t })}>
              <span className="relative block h-9 overflow-hidden" style={{ background: sheet.paper, isolation: 'isolate' }}>
                <span className="tw-layer tw-tex" style={{ backgroundImage: TEXTURE_CSS[t], opacity: 0.9 }} />
                {t === 'aged' && <span className="tw-layer" style={{ boxShadow: 'inset 0 0 14px rgb(110 66 18 / .7)' }} />}
              </span>
              <span className="mt-1 block truncate text-[10px]">{TEXTURES[t]}</span>
            </button>
          ))}
        </div>
        <Slide label="Texture strength" value={sheet.grain} onChange={(grain) => set({ grain })} />
        <div className="flex flex-wrap gap-1.5">
          {RULE_IDS.map((r) => (
            <button key={r} type="button" className="tw-tool" aria-pressed={sheet.rule === r} onClick={() => set({ rule: r })}>
              {RULES[r]}
            </button>
          ))}
        </div>
        <Check label="Torn edges" value={sheet.deckle} onChange={(deckle) => set({ deckle })} />
        <Check label="Coffee ring" value={sheet.ring} onChange={(ring) => set({ ring })} />
      </Block>
      <Block title="Ink">
        <Swatches label="Ribbon colour" list={INKS} value={sheet.ink} onPick={(ink) => set({ ink })} />
        <Slide label="Ribbon wear" value={sheet.wear} onChange={(wear) => set({ wear })} />
        <Slide label="Crooked keys" value={sheet.drift} onChange={(drift) => set({ drift })} />
        <Slide label="Ink bleed" value={sheet.bleed} onChange={(bleed) => set({ bleed })} />
      </Block>
    </div>
  )
}
