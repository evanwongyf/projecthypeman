import { ARCTIC } from './arctic'
import { GARDEN } from './garden'
import { LAKE } from './lake'
import { PINES } from './pines'
import { RURAL } from './rural'
import { SINGAPORE } from './singapore'
import type { WorldDef } from './engine'

/**
 * Every world the viewer can open, in the order they appear in the picker.
 * The gates standing inside each one are declared on its own `portals`, by id,
 * and resolved against this list when the world is built — so no world ever
 * has to import another.
 */
export const WORLDS: WorldDef[] = [LAKE, PINES, ARCTIC, GARDEN, RURAL, SINGAPORE]

export const worldById = (id: string): WorldDef => WORLDS.find((w) => w.id === id) ?? WORLDS[0]

export type { WorldDef }
