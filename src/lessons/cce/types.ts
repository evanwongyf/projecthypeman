/**
 * Character and citizenship episodes: comic-strip lessons in which a situation
 * is seen from several points of view, the class chooses what a character does,
 * and the consequence plays out frame by frame on everyone it touches.
 *
 * Two rules the data model enforces on purpose:
 *   - a choice has `gains` as well as `costs`, so no option is the right one;
 *   - every episode ends in a debrief, because the discussion is the lesson.
 */

export type Emotion =
  | 'calm' | 'happy' | 'proud' | 'worried' | 'sad' | 'hurt' | 'angry'
  | 'ashamed' | 'surprised' | 'relieved' | 'thinking' | 'determined' | 'smug' | 'scared'

export type CastId =
  | 'mei' | 'arun' | 'siti' | 'daniel' | 'nadia' | 'ben' | 'priya' | 'teacher' | 'auntie'

export type CceScene =
  | 'classroom' | 'corridor' | 'canteen' | 'voiddeck' | 'playground' | 'busstop'
  | 'home' | 'shop' | 'library' | 'field' | 'phone' | 'night'

/** Where a character stands in a panel. */
export type Spot = 'far-left' | 'left' | 'centre' | 'right' | 'far-right'

export type Figure = {
  who: CastId
  at: Spot
  emotion: Emotion
  /** Height as a share of the panel, 0–1. Closer characters are larger. */
  size?: number
  flip?: boolean
  /** Dim this figure: they are present but not the focus. */
  back?: boolean
}

export type Bubble = {
  who: CastId
  text: string
  tone?: 'say' | 'think' | 'shout' | 'whisper'
}

export type Panel = {
  scene: CceScene
  /** Whose point of view this frame is from; shown as a tab on the panel. */
  pov?: CastId
  figures?: Figure[]
  /** Narration box at the top of the panel. */
  caption?: string
  bubbles?: Bubble[]
  /** A comic sound effect, drawn large across the panel. */
  sfx?: string
  /** Objects from the cartoon sprite set, placed in the panel. */
  props?: { sprite: string; x: number; y: number; size?: number; flip?: boolean }[]
  /** Panel width in grid columns (1 or 2) and whether it is a tall frame. */
  span?: 1 | 2
  tall?: boolean
  /** Slow camera drift, for a frame that should feel unsettled or calm. */
  drift?: 'in' | 'left' | 'right' | 'none'
}

export type Option = {
  id: string
  /** What the character does, in their words. */
  label: string
  /** The honest framing of the choice, shown under the label. */
  detail?: string
  /** What this gains. Every option gains something. */
  gains: string[]
  /** What it costs. Every option costs something. */
  costs: string[]
  /** The consequence, revealed one frame at a time. */
  frames: Panel[]
  /** Who else it lands on, shown as a row of faces after the frames. */
  ripple?: { who: CastId; emotion: Emotion; text: string }[]
  /** One line the teacher can use to open the discussion of this path. */
  hinge?: string
}

export type Choice = {
  /** The moment of decision, stated plainly. */
  prompt: string
  /** Whose decision it is. */
  who: CastId
  options: Option[]
}

export type Beat = {
  id: string
  title: string
  panels: Panel[]
  choice?: Choice
  /** Teacher notes for this beat. */
  notes?: string[]
}

export type Debrief = {
  /** Questions to ask, in order. The first should be answerable by everyone. */
  ask: string[]
  /** What to listen for in the answers. */
  listen?: string[]
  /** A short closing statement for the teacher, used only after the discussion. */
  close?: string
}

export type Episode = {
  id: string
  title: string
  blurb: string
  minutes: number
  /** The values or competencies this episode works on. */
  tags: string[]
  cast: CastId[]
  cover: { scene: CceScene; faces: { who: CastId; emotion: Emotion }[] }
  beats: Beat[]
  debrief: Debrief
  teacherNotes?: string[]
}

export type LessonRef = {
  id: string
  title: string
  blurb: string
  minutes: number
  /** Loaded on demand; a lesson without one shows as planned. */
  load?: () => Promise<Episode>
}

export type Topic = {
  id: string
  title: string
  blurb: string
  glyph: string
  tone: 'rose' | 'gold' | 'teal' | 'violet' | 'sky'
  lessons: LessonRef[]
}
