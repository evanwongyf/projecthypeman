import type { SlideDef } from './decks'
import { Eq, md } from './teach'
import { STRIPS, Scrawl, example, oops } from './teach-comic'
import { EXTRA_1 } from './extra-1'
import { EXTRA_2 } from './extra-2'
import { EXTRA_3 } from './extra-3'
import { EXTRA_4 } from './extra-4'
import { EXTRA_5 } from './extra-5'
import { EXTRA_6 } from './extra-6'
import { DEEP_1A } from './deep-1a'
import { DEEP_1B } from './deep-1b'
import { DEEP_2A } from './deep-2a'
import { DEEP_2B } from './deep-2b'
import { DEEP_3A } from './deep-3a'
import { DEEP_3B } from './deep-3b'
import { DEEP_4A } from './deep-4a'
import { DEEP_4B } from './deep-4b'
import { DEEP_5A } from './deep-5a'
import { DEEP_5B } from './deep-5b'
import { DEEP_6 } from './deep-6'
import { TALK, type Talk } from './teach-talk'

type Who = 'pip' | 'jessie' | 'kai'
/** A worked example: [title, problem, steps of [who, says, maths line], payoff?]. */
export type Ex = [string, string, [Who, string, string][], string?]
/** A common mistake: [title, [Bolt says, his wrong working, note?], [the fix said, the right maths line], intro?]. */
export type Wo = [string, [string, string, string?], [string, string], string?]
export type Extras = Record<string, { ex?: Ex; wo?: Wo }>

const EXTRA: Extras = { ...EXTRA_1, ...EXTRA_2, ...EXTRA_3, ...EXTRA_4, ...EXTRA_5, ...EXTRA_6 }
/** "Why it works", "Where we see it" and "Two ways" slides, by section. */
const DEEP: Record<string, SlideDef[]> = { ...DEEP_1A, ...DEEP_1B, ...DEEP_2A, ...DEEP_2B, ...DEEP_3A, ...DEEP_3B, ...DEEP_4A, ...DEEP_4B, ...DEEP_5A, ...DEEP_5B, ...DEEP_6 }

const exSlide = ([title, problem, steps, payoff]: Ex) =>
  example('x-wk', title, problem, steps.map(([who, say, maths], i) => [who, say, <Eq key={i}>{maths}</Eq>, null, i % 2 ? { left: true } : { top: true }]), {
    payoff: payoff ? <span>{md(payoff)}</span> : undefined,
  })

const woSlide = ([title, [bad, wrong, note], [fix, right], intro]: Wo) =>
  oops('x-wo', title, [
    ['bolt', bad, <Scrawl key="a" note={note}>{wrong}</Scrawl>, 'wrong'],
    ['pip', fix, <Eq key="b">{right}</Eq>, 'right', { left: true }],
  ], { intro })

const PRACTICE = /-(chk|tf|match)$/

/** Which kind of teaching slide this is, so the teacher notes for that kind can go on it. */
function kindOf(s: SlideDef): keyof (typeof TALK)[string] {
  const strip = STRIPS.get(s)
  if (strip) return strip
  return PRACTICE.test(s.id) ? 'check' : 'recap'
}

const withTalk = (s: SlideDef, t?: Talk): SlideDef =>
  t ? { ...s, notes: [...(s.notes ?? []), ...(t.notes ?? [])], ask: [...(s.ask ?? []), ...(t.ask ?? [])] } : s

/**
 * Adds to each section's teaching slides: the reasoning, real-world and two-ways
 * slides and the extra worked examples and common mistakes, just after the last
 * learn, example or oops slide (before the reminders and the practice); and the
 * teacher notes and class questions, on the first slide of the kind they belong to.
 */
export function withExtras(teach: Record<string, SlideDef[]>): Record<string, SlideDef[]> {
  const out: Record<string, SlideDef[]> = {}
  for (const [id, slides0] of Object.entries(teach)) {
    const { ex, wo } = EXTRA[id] ?? {}
    const deep = DEEP[id] ?? []
    // The reasoning and real-world slides follow the learn slides; two ways and the extras follow the examples.
    const early = deep.filter((s) => /-(why|real)\d*$/.test(s.id))
    const late = [...deep.filter((s) => !early.includes(s)), ...(ex ? [exSlide(ex)] : []), ...(wo ? [woSlide(wo)] : [])]
    const atLearn = slides0.findLastIndex((s) => STRIPS.get(s) === 'learn') + 1
    const withEarly = [...slides0.slice(0, atLearn), ...early, ...slides0.slice(atLearn)]
    const at = withEarly.findLastIndex((s) => STRIPS.has(s) || early.includes(s)) + 1
    const slides = [...withEarly.slice(0, at), ...late, ...withEarly.slice(at)]
    const talk = TALK[id] ?? {}
    const given = new Set<string>()
    out[id] = slides.map((s) => {
      const k = kindOf(s)
      if (given.has(k) || DEEP[id]?.includes(s)) return s
      given.add(k)
      return withTalk(s, talk[k])
    })
    // Notes for a kind this section does not have go on its first slide.
    const spare = (Object.keys(talk) as (keyof typeof talk)[]).filter((k) => !given.has(k))
    if (spare.length && out[id].length) out[id][0] = spare.reduce((s, k) => withTalk(s, talk[k]), out[id][0])
  }
  if (import.meta.env.DEV) for (const id of [...Object.keys(EXTRA), ...Object.keys(DEEP)]) if (!teach[id]) console.warn(`[extra] no teaching slides for ${id}`)
  return out
}
