import type { Chapter, Deck } from '../decks'
import { buildLevel } from './build'
import { P1 } from './p1'
import { P2 } from './p2'
import { P3 } from './p3'
import { P4 } from './p4'
import { P5 } from './p5'
import { P6 } from './p6'

const built = [P1, P2, P3, P4, P5, P6].map(buildLevel)

export const AV1_CHAPTERS: Chapter[] = built.flatMap((b) => b.chapters)
export const AV1_DECKS: Deck[] = built.flatMap((b) => b.decks)
