import { P1 } from './remarks-p1'
import { P2 } from './remarks-p2'
import { P3 } from './remarks-p3'
import { P4 } from './remarks-p4'
import { P5 } from './remarks-p5'
import { P6 } from './remarks-p6'

/**
 * What the characters say on the teaching slides, by slide: one entry per beat
 * (Explain), per line of working and then the answer (Worked), for the wrong
 * way, the right way and the why (Watch out), per card (Remember) or per
 * question (Check). Key by slide id ("n-mil"), or "deck/slide" when two decks
 * share an id. Start a remark with "pip:", "bolt:", "jessie:" or "kai:" to
 * choose who says it.
 */
export const REMARKS: Record<string, (string | null | undefined | (string | null)[])[]> = { ...P1, ...P2, ...P3, ...P4, ...P5, ...P6 }
