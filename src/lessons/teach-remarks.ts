import { REMARKS_DEEP } from './remarks-deep'

/**
 * What the characters say on the teaching slides, by slide: one entry per beat
 * (Explain), per line of working and then the answer (Worked), for the wrong
 * way, the right way and the why (Watch out), per card (Remember) or per
 * question (Check). Key by slide id ("n-mil"), or "deck/slide" when two decks
 * share an id. Start a remark with "pip:", "bolt:", "jessie:" or "kai:" to
 * choose who says it.
 */
export const REMARKS: Record<string, (string | null | undefined | (string | null)[])[]> = { ...REMARKS_DEEP }
