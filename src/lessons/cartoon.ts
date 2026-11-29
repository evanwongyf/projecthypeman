import { CARTOON_LIFE } from './cartoon-life'
import { CARTOON_THINGS } from './cartoon-things'
import type { CartoonDef } from './cartoon-kit'

/**
 * The whole cartoon set, keyed by the same names as the pixel set. This module
 * only gathers the two halves; the shapes live in `cartoon-life.ts` and
 * `cartoon-things.ts`, and the vocabulary they are drawn with in
 * `cartoon-kit.tsx`.
 *
 * Kept apart from the kit on purpose: the def files import the shape builders,
 * so a kit that also imported them back would be a cycle, and the builders
 * would still be undefined when the first sprite was drawn.
 */
export const CARTOON: Record<string, CartoonDef> = { ...CARTOON_LIFE, ...CARTOON_THINGS }

export { CartoonSprite, tintDef, type CartoonDef } from './cartoon-kit'
