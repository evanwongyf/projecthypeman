/**
 * Dilemma Cards: short moral dilemmas for class discussion, 50 for each level
 * from P1 to P6, grouped by the value they draw out (Respect, Responsibility,
 * Resilience, Integrity, Care, Harmony).
 *
 * The data files hold one card per line:
 *   value|motif|Title|Scenario|choice; choice; choice|question; question; question|talking point; talking point
 * value: R respect, S responsibility, E resilience, I integrity, C care, H harmony. motif: a sprite in ../missions/pixel.
 */
import { pixelArt } from '../missions/pixel'
import { D1 } from './d1'
import { D2 } from './d2'
import { D3 } from './d3'
import { D4 } from './d4'
import { D5 } from './d5'
import { D6 } from './d6'

export const VALUES = {
  R: 'Respect',
  S: 'Responsibility',
  E: 'Resilience',
  I: 'Integrity',
  C: 'Care',
  H: 'Harmony',
} as const
export type ValueKey = keyof typeof VALUES
export const VALUE_ORDER: ValueKey[] = ['R', 'S', 'E', 'I', 'C', 'H']

export type Dilemma = {
  id: string
  level: string
  value: ValueKey
  motif: string
  title: string
  scenario: string
  choices: string[]
  questions: string[]
  points: string[]
  index: number
}

export const DILEMMA_LEVELS = ['P1', 'P2', 'P3', 'P4', 'P5', 'P6'] as const
const RAW: Record<string, string> = { P1: D1, P2: D2, P3: D3, P4: D4, P5: D5, P6: D6 }

const split = (s = '') =>
  s
    .split(';')
    .map((x) => x.trim())
    .filter(Boolean)

let cache: Dilemma[] | null = null

export function dilemmas(): Dilemma[] {
  if (cache) return cache
  const out: Dilemma[] = []
  let index = 0
  for (const level of DILEMMA_LEVELS) {
    const rows = RAW[level]
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean)
      .map((l) => {
        const [value, motif, title, scenario, choices, questions, points] = l.split('|')
        return { value: value as ValueKey, motif, title, scenario, choices: split(choices), questions: split(questions), points: split(points) }
      })
      .sort((a, b) => VALUE_ORDER.indexOf(a.value) - VALUE_ORDER.indexOf(b.value))
    rows.forEach((d, n) => out.push({ ...d, id: `D${level.slice(1)}-${String(n + 1).padStart(2, '0')}`, level, index: index++ }))
  }
  cache = out
  return out
}

/** Dilemma art carries a question-mark badge, so it never repeats a mission card. */
export const dilemmaArt = (d: Dilemma) => pixelArt(d.motif, d.index, 'dilemma')
