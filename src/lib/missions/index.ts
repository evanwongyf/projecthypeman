/**
 * Mission Central: cards of good deeds for pupils, 50 for each level from P1
 * to P6, sorted from simple to stretch. Each card has a name, its own pixel
 * art, a description, ideas to get started and success criteria.
 *
 * The data files hold one mission per line:
 *   tier|motif|Name|Description|idea; idea; idea|criterion; criterion; criterion
 * tier: 1 simple, 2 steady, 3 stretch. motif: a sprite in ./pixel.
 */
import { P1 } from './p1'
import { P2 } from './p2'
import { P3 } from './p3'
import { P4 } from './p4'
import { P5 } from './p5'
import { P6 } from './p6'
import { pixelArt } from './pixel'

export type MissionTier = 1 | 2 | 3
export type Mission = {
  id: string
  level: string
  tier: MissionTier
  motif: string
  name: string
  description: string
  ideas: string[]
  success: string[]
  /** Place in the whole set: picks the card's palette, background and badge. */
  index: number
}

export const MISSION_LEVELS = ['P1', 'P2', 'P3', 'P4', 'P5', 'P6'] as const
export const TIER_NAMES: Record<MissionTier, string> = { 1: 'Simple', 2: 'Steady', 3: 'Stretch' }

const RAW: Record<string, string> = { P1, P2, P3, P4, P5, P6 }

let cache: Mission[] | null = null

export function missions(): Mission[] {
  if (cache) return cache
  const out: Mission[] = []
  let index = 0
  for (const level of MISSION_LEVELS) {
    const rows = RAW[level]
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean)
      .map((l) => {
        const [tier, motif, name, description, ideas, success] = l.split('|')
        return { tier: Number(tier) as MissionTier, motif, name, description, ideas: split(ideas), success: split(success) }
      })
      .sort((a, b) => a.tier - b.tier)
    rows.forEach((m, n) => out.push({ ...m, id: `${level}-${String(n + 1).padStart(2, '0')}`, level, index: index++ }))
  }
  cache = out
  return out
}

const split = (s = '') =>
  s
    .split(';')
    .map((x) => x.trim())
    .filter(Boolean)

export const missionArt = (m: Mission) => pixelArt(m.motif, m.index)
