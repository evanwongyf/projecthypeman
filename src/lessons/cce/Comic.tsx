import { memo } from 'react'
import { CARTOON, CartoonSprite } from '../cartoon'
import { CAST } from './cast'
import { Backdrop } from './Backdrop'
import { Face } from './Face'
import type { Bubble, CastId, Emotion, Figure, Option, Panel, Spot } from './types'

/**
 * The comic page. A beat is drawn as a grid of panels that fill in one press at
 * a time: the live frame is in colour and lifted, the ones already read go grey,
 * and the ones still to come sit as empty outlines so the shape of the page is
 * visible from the start.
 *
 * Panels carry the point of view they are drawn from, because the whole method
 * of these episodes is showing the same moment from more than one side.
 */

const SPOT: Record<Spot, number> = { 'far-left': 12, left: 28, centre: 50, right: 72, 'far-right': 88 }

function Person({ f }: { f: Figure }) {
  const size = f.size ?? 0.62
  return (
    <div
      className={`cce-figure ${f.back ? 'is-back' : ''}`}
      style={{ left: `${SPOT[f.at]}%`, height: `${size * 100}%` }}
      data-emotion={f.emotion}
    >
      <span className="cce-figure-art">
        <Face who={f.who} emotion={f.emotion} full size={1} flip={f.flip} style={{ height: '100%', width: 'auto' }} />
      </span>
      {!f.back && <span className="cce-name">{CAST[f.who].name}</span>}
    </div>
  )
}

/**
 * A balloon sits over the person who said the line. `at` is where in the
 * panel the speaker is standing, so the balloon is laid out from there and
 * its tail drops onto them: the width is capped at 42% of the panel, the
 * left edge is held inside the frame, and the tail is placed back at the
 * speaker's own position within whatever width the words took.
 */
const BUBBLE_W = 42

function Speech({ b, i, at }: { b: Bubble; i: number; at: number }) {
  const left = Math.min(Math.max(at - BUBBLE_W / 2, 0), 100 - BUBBLE_W)
  const tail = ((at - left) / BUBBLE_W) * 100
  return (
    <div
      className={`cce-bubble ${b.tone === 'think' ? 'is-think' : 'is-say'}`}
      style={{ animationDelay: `${i * 0.12}s`, marginInlineStart: `${left}%`, ['--cce-tail' as string]: `${tail}%` }}
    >
      <span className="cce-bubble-who">{CAST[b.who].name}</span>
      <p>{b.text}</p>
    </div>
  )
}

export const ComicPanel = memo(function ComicPanel({
  panel,
  state,
}: {
  panel: Panel
  /** live: the frame being read. past: already read. next: not yet revealed. */
  state: 'live' | 'past' | 'next'
}) {
  if (state === 'next') {
    return (
      <div className={`cce-panel is-next ${panel.span === 2 ? 'is-wide' : ''} ${panel.tall ? 'is-tall' : ''}`} aria-hidden>
        <span className="cce-panel-ghost" />
      </div>
    )
  }
  return (
    <figure className={`cce-panel is-${state} ${panel.span === 2 ? 'is-wide' : ''} ${panel.tall ? 'is-tall' : ''} ${panel.drift ? `drift-${panel.drift}` : ''}`}>
      <Backdrop scene={panel.scene} />
      {panel.props?.map((p, i) =>
        CARTOON[p.sprite] ? (
          <span key={i} className="cce-prop" style={{ left: `${p.x}%`, top: `${p.y}%` }}>
            <CartoonSprite def={CARTOON[p.sprite]} size={p.size ?? 2.4} flip={p.flip} />
          </span>
        ) : null,
      )}
      <div className="cce-figures">{panel.figures?.map((f, i) => <Person key={`${f.who}-${i}`} f={f} />)}</div>
      {panel.sfx && <span className="cce-sfx">{panel.sfx}</span>}
      {(panel.caption || panel.bubbles) && (
        <div className="cce-words">
          {panel.caption && <p className="cce-caption">{panel.caption}</p>}
          {panel.bubbles && (
            <div className="cce-bubbles">
              {panel.bubbles.map((b, i) => (
                <Speech key={i} b={b} i={i} at={SPOT[panel.figures?.find((f) => f.who === b.who)?.at ?? 'centre']} />
              ))}
            </div>
          )}
        </div>
      )}
      {panel.pov && (
        <span className="cce-pov">
          <Face who={panel.pov} emotion="calm" size={1.6} />
          <b>{CAST[panel.pov].name}’s view</b>
        </span>
      )}
    </figure>
  )
})

/** Which row each panel lands on, laying them out left to right as the grid
    does, and from that a row template where unread rows are shorter. */
function rowTemplate(panels: Panel[], cols: number, shown: number) {
  if (panels.some((p) => p.tall)) return undefined
  const rowOf: number[] = []
  let row = 0
  let col = 0
  for (const p of panels) {
    const w = p.span === 2 ? cols : 1
    if (col + w > cols) {
      row += 1
      col = 0
    }
    rowOf.push(row)
    col += w
    if (col >= cols) {
      row += 1
      col = 0
    }
  }
  const rows = Math.max(...rowOf) + 1
  if (rows < 2) return undefined
  const live = new Set(rowOf.filter((_, i) => i < shown))
  return [...Array(rows)].map((_, r) => (live.has(r) ? '1fr' : '0.5fr')).join(' ')
}

export function ComicPage({ panels, shown }: { panels: Panel[]; shown: number }) {
  const cols = panels.length === 1 ? 1 : 2
  // Rows still to come are drawn half height, so the frames being read get
  // the space instead of the page sitting half empty. A beat with a panel
  // two rows tall keeps even rows, because then a row is not a unit.
  const template = rowTemplate(panels, cols, shown)
  return (
    <div className={`cce-page cols-${cols}`} style={template ? ({ ['--cce-rows' as string]: template }) : undefined}>
      {panels.map((p, i) => (
        <ComicPanel key={i} panel={p} state={i < shown - 1 ? 'past' : i === shown - 1 ? 'live' : 'next'} />
      ))}
    </div>
  )
}

export function ChoiceCards({
  prompt,
  who,
  options,
  onPick,
  chosen,
}: {
  prompt: string
  who: CastId
  options: Option[]
  onPick: (id: string) => void
  /** Set once a choice is made, so the picked card is visibly the picked one. */
  chosen?: string
}) {
  return (
    <div className="cce-choice">
      <div className="cce-choice-head">
        <Face who={who} emotion="thinking" size={3.6} />
        <div>
          <p className="cce-choice-kicker">{CAST[who].name} has to decide</p>
          <h3>{prompt}</h3>
          <p className="cce-choice-note">Every choice gains something and costs something. There is no right button.</p>
        </div>
      </div>
      <div className="cce-options">
        {options.map((o, i) => (
          <button
            key={o.id}
            type="button"
            className={`cce-option ${chosen === o.id ? 'is-chosen' : chosen ? 'is-passed' : ''}`}
            onClick={() => onPick(o.id)}
            disabled={!!chosen}
          >
            <span className="cce-option-key" aria-hidden>
              {String.fromCharCode(65 + i)}
            </span>
            <b>{o.label}</b>
            {o.detail && <span>{o.detail}</span>}
            {chosen === o.id && <span className="cce-option-tick" aria-hidden>✓ chosen</span>}
          </button>
        ))}
      </div>
    </div>
  )
}

/**
 * What the class decided, kept on screen for the whole consequence so nobody
 * has to remember which path they are watching.
 */
export function ChoiceBanner({ who, option }: { who: CastId; option: Option }) {
  return (
    <div className="cce-banner">
      <Face who={who} emotion="determined" size={3} />
      <div className="cce-banner-text">
        <span className="cce-banner-label">{CAST[who].name} chose</span>
        <b>{option.label}</b>
      </div>
      <span className="cce-banner-tick" aria-hidden>
        ✓
      </span>
    </div>
  )
}

export function Ripple({ items }: { items: NonNullable<Option['ripple']> }) {
  return (
    <div className="cce-ripple">
      <p className="cce-strip-head">Who else this lands on</p>
      <div className="cce-ripple-row">
        {items.map((r, i) => (
          <div key={i} className="cce-ripple-one" style={{ animationDelay: `${i * 0.15}s` }}>
            <Face who={r.who} emotion={r.emotion} size={8} />
            <b>{CAST[r.who].name}</b>
            <p>{r.text}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export function Ledger({ option }: { option: Option }) {
  return (
    <div className="cce-ledger">
      <div className="cce-ledger-cols">
        <div className="cce-ledger-col is-gain">
          <b>
            <span className="cce-ledger-sign" aria-hidden>
              +
            </span>
            What it gained
          </b>
          <ul>{option.gains.map((g, i) => <li key={i}>{g}</li>)}</ul>
        </div>
        <div className="cce-ledger-col is-cost">
          <b>
            <span className="cce-ledger-sign" aria-hidden>
              −
            </span>
            What it cost
          </b>
          <ul>{option.costs.map((c, i) => <li key={i}>{c}</li>)}</ul>
        </div>
      </div>
    </div>
  )
}

export function EmotionKey({ who, emotion }: { who: CastId; emotion: Emotion }) {
  return (
    <span className="cce-key">
      <Face who={who} emotion={emotion} size={2.4} />
      {CAST[who].name}
    </span>
  )
}
