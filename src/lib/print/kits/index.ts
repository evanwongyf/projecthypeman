import type { Kit } from '../kit'
import { CAPSULE } from './capsule'
import { HELPERS_KIT } from './helpers'
import { HERITAGE } from './heritage'
import { PEACE } from './peace'
import { SHOUTOUT } from './shoutout'

export const KITS: Record<'peace' | 'capsule' | 'shoutout' | 'heritage' | 'helpers', Kit> = {
  peace: PEACE,
  capsule: CAPSULE,
  shoutout: SHOUTOUT,
  heritage: HERITAGE,
  helpers: HELPERS_KIT,
}
export type KitKey = keyof typeof KITS
