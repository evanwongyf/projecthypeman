import type { Standing } from '../../components/navigation/Compass'

/**
 * Places on the sheet worth standing at: road junctions, the dam, the jetty.
 * You stand at these and sight the features — the trig points, the mast, the
 * lighthouse — which is the way round a resection actually works.
 */
export const STANDING: Standing[] = [
  { id: 'junction', label: 'Track junction above the river', at: [62.9, 33.9] },
  { id: 'dam', label: 'The dam, Merbau Reservoir', at: [64.0, 35.1] },
  { id: 'mrt', label: 'Merbau station', at: [63.0, 32.9] },
  { id: 'jetty', label: 'The jetty, Tg. Merbau', at: [66.1, 36.2] },
  { id: 'range', label: 'Rifle range', at: [60.8, 33.0] },
  { id: 'spot60', label: 'Spot height 60', at: [65.4, 33.2] },
  { id: 'tank', label: 'The water tank', at: [62.5, 34.0] },
]

export const standingOf = (id: string): Standing => STANDING.find((s) => s.id === id) ?? STANDING[0]
