import type { Kit } from '../kit'
import { CAPSULE } from './capsule'
import { HELPERS_KIT } from './helpers'
import { HERITAGE } from './heritage'
import { PEACE } from './peace'
import { REFLECT } from './reflect'
import { SHOUTOUT } from './shoutout'

export const KITS: Record<'reflect' | 'peace' | 'capsule' | 'shoutout' | 'heritage' | 'helpers', Kit> = {
  reflect: REFLECT,
  peace: PEACE,
  capsule: CAPSULE,
  shoutout: SHOUTOUT,
  heritage: HERITAGE,
  helpers: HELPERS_KIT,
}
export type KitKey = keyof typeof KITS
