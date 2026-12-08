/**
 * Additional V1: lessons built from the assessment books. The numbers are the
 * book's; names, things and diagrams are our own, and the working is set one
 * step per line. Teaching and practice are separate decks.
 */

/** One part of a question: (a), (b), … */
export type AvSub = { l: string; q: string; a: string; w: string[]; u?: string }

export type AvQ = {
  id: string
  n: number
  /** Book section: A multiple choice, B short answer, C problem sums ('' when the book has none). */
  s: string
  /** Marks. */
  m: number
  q: string
  /** Unit on the answer line, e.g. "$" or "cm". */
  u?: string
  /** Multiple-choice options, and which is right. */
  c?: string[]
  r?: number
  /** The options are pictures (drawn in the level's figure file as id + A…D). */
  cf?: boolean
  subs?: AvSub[]
  /** Final answer. */
  a: string
  /** Working, one step per line. "(reason)" at the end of a line is shown as its reason. */
  w: string[]
  /** How many figures the book question had (drawn in the level's figure file under the id). */
  f?: number
  skip?: boolean
}

/** A worked example from the notes, retold with new names. */
export type AvEx = { id: string; idea: string; q: string; w: string[]; a: string; f?: number }

export type AvTry = { q: string; a: string }

export type AvChapter = { n: number; title: string; qs: AvQ[]; ex: AvEx[]; ideas: { t: string; tries: AvTry[] }[] }

export type AvLevel = { level: string; chapters: AvChapter[]; exams: { code: string; title: string; qs: AvQ[] }[] }
