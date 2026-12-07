import type { SlideDef } from './decks'
import { Eq, md } from './teach'
import { STRIPS, Scrawl, example, oops } from './teach-comic'
import { EXTRA_1 } from './extra-1'
import { EXTRA_2 } from './extra-2'
import { EXTRA_3 } from './extra-3'
import { EXTRA_4 } from './extra-4'
import { EXTRA_5 } from './extra-5'
import { EXTRA_6 } from './extra-6'

type Who = 'pip' | 'jessie' | 'kai'
/** A worked example: [title, problem, steps of [who, says, maths line], payoff?]. */
export type Ex = [string, string, [Who, string, string][], string?]
/** A common mistake: [title, [Bolt says, his wrong working, note?], [the fix said, the right maths line], intro?]. */
export type Wo = [string, [string, string, string?], [string, string], string?]
export type Extras = Record<string, { ex?: Ex; wo?: Wo }>

const EXTRA: Extras = { ...EXTRA_1, ...EXTRA_2, ...EXTRA_3, ...EXTRA_4, ...EXTRA_5, ...EXTRA_6 }

const exSlide = ([title, problem, steps, payoff]: Ex) =>
  example('x-wk', title, problem, steps.map(([who, say, maths], i) => [who, say, <Eq key={i}>{maths}</Eq>, null, i % 2 ? { left: true } : { top: true }]), {
    payoff: payoff ? <span>{md(payoff)}</span> : undefined,
  })

const woSlide = ([title, [bad, wrong, note], [fix, right], intro]: Wo) =>
  oops('x-wo', title, [
    ['bolt', bad, <Scrawl key="a" note={note}>{wrong}</Scrawl>, 'wrong'],
    ['pip', fix, <Eq key="b">{right}</Eq>, 'right', { left: true }],
  ], { intro })

/** Adds the extra worked examples and common mistakes to each section's teaching slides. */
export function withExtras(teach: Record<string, SlideDef[]>): Record<string, SlideDef[]> {
  const out = { ...teach }
  for (const [id, { ex, wo }] of Object.entries(EXTRA)) {
    const slides = out[id]
    if (!slides) {
      if (import.meta.env.DEV) console.warn(`[extra] no teaching slides for ${id}`)
      continue
    }
    const add = [...(ex ? [exSlide(ex)] : []), ...(wo ? [woSlide(wo)] : [])]
    // Just after the last learn, example or oops slide: before the reminders and the practice.
    const at = slides.findLastIndex((s) => STRIPS.has(s)) + 1
    out[id] = [...slides.slice(0, at), ...add, ...slides.slice(at)]
  }
  return out
}
