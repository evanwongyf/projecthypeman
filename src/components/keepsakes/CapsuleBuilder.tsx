import { useState } from 'react'
import { CORE_IDS, FINISH_IDS, SENDOFF_IDS, SHAPE_IDS, type Capsule, type CapsuleDesign, type CapsuleView } from '../../lib/keepsakes/model'
import { contents, longTime, toLocalField, until, useSecond } from '../../lib/keepsakes/time'
import { CapsuleFill, type Act } from './CapsuleFill'
import { CapsuleGlyph } from './CapsuleGlyph'
import { HoldButton } from './HoldButton'
import { Swatches } from './SheetPanel'

const SHAPES = { pod: 'Pod', orb: 'Orb', crystal: 'Crystal', monolith: 'Monolith' }
const FINISHES = { chrome: 'Chrome', obsidian: 'Obsidian', ceramic: 'Ceramic', brass: 'Brass' }
const CORES = { plasma: 'Plasma', galaxy: 'Galaxy', helix: 'Helix', gyro: 'Gyroscope' }
const SENDOFFS = { warp: 'Warp', cryo: 'Deep freeze', launch: 'Launch' }
const GLOWS = [
  { label: 'Ion', hex: '#3ee0ff' },
  { label: 'Violet', hex: '#a06bff' },
  { label: 'Rose', hex: '#ff5f9e' },
  { label: 'Ember', hex: '#ff8a3d' },
  { label: 'Gold', hex: '#ffd15c' },
  { label: 'Aurora', hex: '#4dffa6' },
  { label: 'Ice', hex: '#d8ecff' },
]
const LATER: [string, number][] = [
  ['1 month', 1],
  ['6 months', 6],
  ['1 year', 12],
  ['5 years', 60],
  ['10 years', 120],
]

export type Patch = Partial<Pick<Capsule, 'name' | 'design' | 'unlockAt' | 'strict'>>

const STEPS = ['Design', 'Fill', 'Time', 'Seal'] as const

/** Building a capsule: how it looks, what goes in, when it opens, then the seal. */
export function CapsuleBuilder({ capsule, patch, act, busy, onSeal }: { capsule: CapsuleView; patch: (p: Patch) => void; act: Act; busy: boolean; onSeal: () => void }) {
  const [step, setStep] = useState<(typeof STEPS)[number]>(capsule.items?.length ? 'Fill' : 'Design')
  const now = useSecond()
  const count = capsule.items?.length ?? 0
  const timeOk = !!capsule.unlockAt && Date.parse(capsule.unlockAt) > now
  const done = { Design: true, Fill: count > 0, Time: timeOk, Seal: false }
  const at = STEPS.indexOf(step)

  return (
    <div className="panel flex min-h-0 flex-col">
      <div className="flex border-b hairline" role="tablist" aria-label="Steps">
        {STEPS.map((s) => (
          <button key={s} type="button" role="tab" aria-selected={step === s} className="ks-step" onClick={() => setStep(s)}>
            {s}
            {s === 'Fill' && count > 0 && <span className="mono opacity-60">{count}</span>}
          </button>
        ))}
      </div>
      <div className="grid gap-5 p-4 sm:p-5">
        {step === 'Design' && <DesignStep capsule={capsule} patch={patch} />}
        {step === 'Fill' && <CapsuleFill capsule={capsule} act={act} busy={busy} />}
        {step === 'Time' && <TimeStep capsule={capsule} patch={patch} now={now} />}
        {step === 'Seal' && (
          <div className="grid gap-4">
            <dl className="grid gap-3 text-sm">
              <div>
                <dt className="label">Inside</dt>
                <dd className="mt-1">
                  {count ? (
                    contents(capsule.manifest)
                  ) : (
                    <button type="button" className="underline" onClick={() => setStep('Fill')}>
                      Nothing yet. Add something first.
                    </button>
                  )}
                </dd>
              </div>
              <div>
                <dt className="label">Opens</dt>
                <dd className="mt-1">
                  {timeOk ? (
                    `${longTime(capsule.unlockAt!)}, in ${until(now, Date.parse(capsule.unlockAt!))}`
                  ) : (
                    <button type="button" className="underline" onClick={() => setStep('Time')}>
                      Pick a time that is still ahead.
                    </button>
                  )}
                </dd>
              </div>
            </dl>
            <p className="text-sm" style={{ color: 'var(--ink-soft)' }}>
              {capsule.strict
                ? 'This one is time-locked. Once sealed, you can’t look inside, add to it or change the date, and there is no way to open it early.'
                : 'Once sealed, you can’t look inside, add to it or change the date. You can break the seal early, but the capsule will always say so.'}
            </p>
            <HoldButton disabled={!count || !timeOk || busy} onHeld={onSeal}>
              Hold to seal
            </HoldButton>
          </div>
        )}
      </div>
      {step !== 'Seal' && (
        <div className="flex justify-end border-t p-3 hairline">
          <button type="button" className={`btn ${done[step] ? 'btn-primary' : ''}`} onClick={() => setStep(STEPS[at + 1])}>
            Next: {STEPS[at + 1]}
          </button>
        </div>
      )}
    </div>
  )
}

function Options<T extends string>({ label, ids, names, value, onPick, glyph }: { label: string; ids: readonly T[]; names: Record<T, string>; value: T; onPick: (id: T) => void; glyph?: (id: T) => CapsuleDesign }) {
  return (
    <div role="group" aria-label={label}>
      <p className="label mb-2">{label}</p>
      <div className={glyph ? 'grid grid-cols-4 gap-1.5' : 'flex flex-wrap gap-1.5'}>
        {ids.map((id) => (
          <button key={id} type="button" className={glyph ? 'pick !p-2 text-center' : 'tw-tool ks-opt'} aria-pressed={value === id} onClick={() => onPick(id)}>
            {glyph && <CapsuleGlyph design={glyph(id)} className="mx-auto mb-1.5 h-12" />}
            <span className="text-xs">{names[id]}</span>
          </button>
        ))}
      </div>
    </div>
  )
}

function DesignStep({ capsule, patch }: { capsule: CapsuleView; patch: (p: Patch) => void }) {
  const d = capsule.design
  const set = (p: Partial<CapsuleDesign>) => patch({ design: { ...d, ...p } })
  return (
    <div className="grid gap-5" data-no-draft>
      <Options label="Shape" ids={SHAPE_IDS} names={SHAPES} value={d.shape} onPick={(shape) => set({ shape })} glyph={(shape) => ({ ...d, shape })} />
      <Options label="Finish" ids={FINISH_IDS} names={FINISHES} value={d.finish} onPick={(finish) => set({ finish })} glyph={(finish) => ({ ...d, finish })} />
      <div>
        <p className="label mb-2">Glow</p>
        <Swatches label="Glow" list={GLOWS} value={d.glow} onPick={(glow) => set({ glow })} />
      </div>
      <Options label="Core" ids={CORE_IDS} names={CORES} value={d.core} onPick={(core) => set({ core })} />
      <Options label="Send-off, once sealed" ids={SENDOFF_IDS} names={SENDOFFS} value={d.sendoff} onPick={(sendoff) => set({ sendoff })} />
      <label className="block">
        <span className="label mb-2 block">Engraving</span>
        <input className="field" maxLength={28} placeholder="Do not open until 2036" value={d.engraving} onChange={(e) => set({ engraving: e.target.value })} />
      </label>
    </div>
  )
}

function TimeStep({ capsule, patch, now }: { capsule: CapsuleView; patch: (p: Patch) => void; now: number }) {
  const past = capsule.unlockAt && Date.parse(capsule.unlockAt) <= now
  return (
    <div className="grid gap-5" data-no-draft>
      <div>
        <p className="label mb-2">Open in</p>
        <div className="flex flex-wrap gap-1.5">
          {LATER.map(([label, months]) => (
            <button
              key={label}
              type="button"
              className="tw-tool ks-opt"
              onClick={() => {
                const d = new Date()
                const day = d.getDate()
                d.setDate(1)
                d.setMonth(d.getMonth() + months)
                d.setDate(Math.min(day, new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate()))
                d.setSeconds(0, 0)
                patch({ unlockAt: d.toISOString() })
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <label className="block">
        <span className="label mb-2 block">Or on</span>
        <input
          type="datetime-local"
          className="field"
          value={toLocalField(capsule.unlockAt)}
          onChange={(e) => {
            const d = new Date(e.target.value)
            patch({ unlockAt: Number.isNaN(d.getTime()) ? null : d.toISOString() })
          }}
        />
      </label>
      {capsule.unlockAt && (
        <p className="text-sm" style={past ? { color: 'var(--overdue)' } : undefined}>
          {past ? 'That time has already passed.' : `Opens ${longTime(capsule.unlockAt)}, in ${until(now, Date.parse(capsule.unlockAt))}.`}
        </p>
      )}
      <label className="flex cursor-pointer items-start gap-3 text-sm">
        <input type="checkbox" className="mt-1" checked={capsule.strict} style={{ accentColor: 'var(--accent)' }} onChange={(e) => patch({ strict: e.target.checked })} />
        <span>
          Time-lock it
          <span className="block text-xs" style={{ color: 'var(--ink-soft)' }}>
            No opening it early, for any reason.
          </span>
        </span>
      </label>
    </div>
  )
}
