import { GARDEN } from './garden'
import { LAKE } from './lake'
import { PINES } from './pines'
import type { WorldDef } from './engine'

/** Every world the viewer can open, in the order they appear in the picker. */
export const WORLDS: WorldDef[] = [LAKE, PINES, GARDEN]

export const worldById = (id: string): WorldDef => WORLDS.find((w) => w.id === id) ?? WORLDS[0]

export type { WorldDef }
