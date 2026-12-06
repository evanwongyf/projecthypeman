import type { SlideDef } from './decks'
import { TEACH_1A } from './teach-1a'
import { TEACH_1B } from './teach-1b'
import { TEACH_2A } from './teach-2a'
import { TEACH_2B } from './teach-2b'
import { TEACH_3A } from './teach-3a'
import { TEACH_3B } from './teach-3b'
import { TEACH_4A } from './teach-4a'
import { TEACH_4B } from './teach-4b'
import { TEACH_5A } from './teach-5a'
import { TEACH_5B } from './teach-5b'
import { TEACH_6 } from './teach-6'

/** Teaching slides by section deck id; decks.tsx puts them before each section's activities. */
export const TEACH: Record<string, SlideDef[]> = { ...TEACH_1A, ...TEACH_1B, ...TEACH_2A, ...TEACH_2B, ...TEACH_3A, ...TEACH_3B, ...TEACH_4A, ...TEACH_4B, ...TEACH_5A, ...TEACH_5B, ...TEACH_6 }
