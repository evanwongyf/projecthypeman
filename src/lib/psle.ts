/** A question from the PSLE past-year archive (src/data/psle-archive.json, built by scripts/psle-build.ts). */
export type PsleQuestion = {
  uid: string
  year: number
  paper: '1A' | '1B' | '2'
  number: string
  /** Laid out like a reference question: one paragraph per line, [FIGURE] where the figure goes, parts "(a)", marks "[2]". */
  text: string
  options: string[]
  marks: number | null
  answer: string
  /** The worked solution, one step per line. */
  working: string
  workingDiagram?: string
  workingDiagramSize?: 'none' | 'small' | 'medium' | 'large'
  workingFigure?: string
  topic: string
  concept: string
  hasDiagram: boolean
  figure: string
  diagram: string
  diagramSize: 'none' | 'small' | 'medium' | 'large'
  /** The printed figure(s) cut from the scan, in print size (mm). Picture options come after the question's own figure. */
  figs?: PsleFig[]
  /** Page numbers in the printed booklet, from 1. */
  pages: number[]
}

/** A figure image under public/psle/fig. `at` puts it at that [FIGURE] marker (1 = first) instead of the default spread. */
export type PsleFig = { src: string; w: number; h: number; at?: number }

export const PAPER_LABEL: Record<PsleQuestion['paper'], string> = { '1A': 'Paper 1 Booklet A', '1B': 'Paper 1 Booklet B', '2': 'Paper 2' }

/** The scanned page a question is printed on. */
export const psleScanUrl = (q: Pick<PsleQuestion, 'year' | 'paper'>, page: number) => `/psle/${q.year}-${q.paper}-p${String(page).padStart(2, '0')}.webp`

let cache: Promise<PsleQuestion[]> | null = null
/** The whole archive, loaded once on first use (it is a separate chunk, so pages that never open it don't pay for it). */
export function loadPsleArchive(): Promise<PsleQuestion[]> {
  cache ??= import('../data/psle-archive.json').then((m) => m.default as PsleQuestion[])
  return cache
}

/**
 * Each figure written out as editable code (a "scene" diagram, or a "group" of them), by UID.
 * Built by scripts/psle-figs from the scans and checked against them. The page shows the scan
 * cut (figs); the code is what the generator edits to draw a new figure for its numbers.
 */
let scenes: Promise<Record<string, unknown>> | null = null
export function loadPsleScenes(): Promise<Record<string, unknown>> {
  scenes ??= import('../data/psle-scenes.json').then((m) => m.default as Record<string, unknown>)
  return scenes
}

/** An archive question in the shape of a reference question, so the generator can anchor to it by UID like any other. */
export function psleAsRef(q: PsleQuestion) {
  return {
    uid: q.uid,
    uploadId: 'psle',
    page: (q.pages[0] ?? 1) - 1,
    number: q.number,
    text: q.text,
    options: q.options,
    answer: q.answer,
    marks: q.marks,
    topic: q.topic,
    qtype: q.concept,
    hasDiagram: q.hasDiagram,
    figure: q.figure,
    diagram: q.diagram,
    diagramSize: q.diagramSize,
    source: `PSLE ${q.year} ${PAPER_LABEL[q.paper]}`,
    level: 'P6',
    subject: 'Maths',
    createdAt: '',
  }
}
